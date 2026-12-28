import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { dataDirectory, db } from "../db/sqlite";
import { dayKey } from "../visits";
import type { ExportData } from "./build";
import { toGeoJson } from "./geojson";

/**
 * Was die Downloads über sich selbst wissen müssen (ToDo 22.3): was sich
 * geändert hat, ältere Stände und wie oft abgerufen wird.
 *
 * **Nichts hier betrifft Personen.** Der Zähler kennt Tag und Art des Abrufs,
 * keine Adresse, keinen Browser; die Änderungsliste kennt Städte und Zahlen.
 *
 * **Wann eine Änderung auffällt.** Der Bestand ändert sich nur durch einen Neubau
 * (Importe liegen im Image) oder durch das Ausblenden von Plätzen. Beides
 * beginnt einen neuen Prozess bzw. ändert die Fassung (`dataVersion`). Der erste
 * Abruf danach trägt sie ein: Hat sich die Fassung gegenüber dem letzten
 * Eintrag geändert, wird je Standort verglichen. Das ist billig, weil der
 * Vergleich nur bei einer neuen Fassung läuft.
 */

export interface ChangeRow {
  changedOn: string;
  city: string;
  municipality: string;
  added: number;
  removed: number;
  changed: number;
}

export interface TrackResult {
  /** Erster Eintrag überhaupt: Es gibt nichts zu vergleichen. */
  baseline: boolean;
  changes: ChangeRow[];
}

/** Hash eines Standorts ohne `imported_at`: Ein erneuter Abruf derselben Quelle ist keine Änderung. */
function hashOf(record: ExportData["records"][number]): string {
  const { imported_at: _ignored, ...rest } = record;
  void _ignored;
  return createHash("sha1").update(JSON.stringify(rest)).digest("hex").slice(0, 16);
}

let trackedVersion: string | null = null;

/** Nur für Tests. */
export function resetTracking(): void {
  trackedVersion = null;
}

/**
 * Die Fassung eintragen, falls sie neu ist. Gibt `null` zurück, wenn nichts zu
 * tun war.
 */
export function trackExport(data: ExportData): TrackResult | null {
  if (trackedVersion === data.meta.dataVersion) return null;

  const connection = db();
  const known = connection.prepare("SELECT data_version FROM export_state WHERE id = 1").get() as
    { data_version: string } | undefined;
  if (known?.data_version === data.meta.dataVersion) {
    trackedVersion = data.meta.dataVersion;
    return null;
  }

  const today = dayKey();
  const baseline = !known;
  const old = new Map<string, { city: string; municipality: string; hash: string }>();
  for (const row of connection
    .prepare("SELECT id, city, municipality, hash FROM export_record")
    .all() as unknown as { id: string; city: string; municipality: string; hash: string }[]) {
    old.set(row.id, { city: row.city, municipality: row.municipality, hash: row.hash });
  }

  const perCity = new Map<string, ChangeRow>();
  const bump = (city: string, municipality: string, field: "added" | "removed" | "changed") => {
    let row = perCity.get(city);
    if (!row) {
      row = { changedOn: today, city, municipality, added: 0, removed: 0, changed: 0 };
      perCity.set(city, row);
    }
    row[field] += 1;
  };

  const upsert = connection.prepare(
    "INSERT OR REPLACE INTO export_record (id, city, municipality, hash) VALUES (?, ?, ?, ?)",
  );
  const remove = connection.prepare("DELETE FROM export_record WHERE id = ?");

  connection.exec("BEGIN");
  try {
    const seen = new Set<string>();
    for (const record of data.records) {
      seen.add(record.id);
      const hash = hashOf(record);
      const before = old.get(record.id);
      if (before?.hash === hash) continue;
      upsert.run(record.id, record.city, record.municipality, hash);
      if (!baseline) bump(record.city, record.municipality, before ? "changed" : "added");
    }
    if (!baseline) {
      for (const [id, before] of old) {
        if (seen.has(id)) continue;
        remove.run(id);
        bump(before.city, before.municipality, "removed");
      }
    }

    const insert = connection.prepare(
      `INSERT INTO export_change (changed_on, city, municipality, added, removed, changed)
       VALUES (?, ?, ?, ?, ?, ?)`,
    );
    for (const row of perCity.values()) {
      insert.run(row.changedOn, row.city, row.municipality, row.added, row.removed, row.changed);
    }
    connection
      .prepare(
        `INSERT INTO export_state (id, data_version, tracked_on) VALUES (1, ?, ?)
         ON CONFLICT(id) DO UPDATE SET data_version = excluded.data_version, tracked_on = excluded.tracked_on`,
      )
      .run(data.meta.dataVersion, today);
    connection.exec("COMMIT");
  } catch (error) {
    connection.exec("ROLLBACK");
    throw error;
  }

  trackedVersion = data.meta.dataVersion;
  const changes = [...perCity.values()];
  // Ein Stand, der sich geändert hat (oder der erste), kommt ins Archiv.
  try {
    writeArchive(data, today);
  } catch {
    // Das Archiv ist eine Zugabe; ein volles Laufwerk soll die Downloads nicht stoppen.
  }
  return { baseline, changes };
}

/** Die jüngsten Änderungen, neueste zuerst. */
export function readChanges(limit = 200): ChangeRow[] {
  const rows = db()
    .prepare(
      `SELECT changed_on, city, municipality, added, removed, changed
         FROM export_change ORDER BY changed_on DESC, id DESC LIMIT ?`,
    )
    .all(Math.min(Math.max(1, Math.floor(limit)), 2000)) as unknown as {
    changed_on: string;
    city: string;
    municipality: string;
    added: number;
    removed: number;
    changed: number;
  }[];
  return rows.map((row) => ({
    changedOn: row.changed_on,
    city: row.city,
    municipality: row.municipality,
    added: Number(row.added),
    removed: Number(row.removed),
    changed: Number(row.changed),
  }));
}

/* ------------------------------------------------------------------ Archiv */

/** Wie viele Stände das Archiv höchstens hält (je Tag einer). */
export const ARCHIVE_KEEP = 200;

const ARCHIVE_NAME = /^wheelee-\d{4}-\d{2}-\d{2}\.geojson\.gz$/u;

function archiveDirectory(): string {
  return path.join(dataDirectory(), "export-archiv");
}

/**
 * Einen Stand ablegen: das GeoJSON des Gesamtbestands, gepackt, je Tag eine
 * Datei (ein zweiter Stand am selben Tag ersetzt den ersten).
 *
 * **Wer eine Quelle entfernen lässt, muss auch das Archiv bereinigen.** Es hält
 * die Daten so, wie sie an dem Tag waren. Die Dateien liegen auf dem Volume im
 * Ordner `export-archiv/` und lassen sich dort löschen (siehe
 * `AAAPrivat/Datenpflege.md`).
 */
function writeArchive(data: ExportData, day: string): void {
  if (data.meta.scope !== "deutschland") return;
  const directory = archiveDirectory();
  fs.mkdirSync(directory, { recursive: true });
  const file = path.join(directory, `wheelee-${day}.geojson.gz`);
  fs.writeFileSync(file, gzipSync(toGeoJson(data.records, data.meta), { level: 9 }));

  const files = fs
    .readdirSync(directory)
    .filter((name) => ARCHIVE_NAME.test(name))
    .sort();
  for (const name of files.slice(0, Math.max(0, files.length - ARCHIVE_KEEP))) {
    fs.rmSync(path.join(directory, name), { force: true });
  }
}

export interface ArchiveEntry {
  name: string;
  day: string;
  bytes: number;
}

export function listArchive(): ArchiveEntry[] {
  const directory = archiveDirectory();
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((name) => ARCHIVE_NAME.test(name))
    .sort()
    .reverse()
    .map((name) => ({
      name,
      day: name.slice("wheelee-".length, "wheelee-".length + 10),
      bytes: fs.statSync(path.join(directory, name)).size,
    }));
}

/** Ein Archivstand, oder `null`. Der Name wird gegen das feste Muster geprüft, nie als Pfad benutzt. */
export function readArchive(name: string): Buffer | null {
  if (!ARCHIVE_NAME.test(name)) return null;
  const file = path.join(archiveDirectory(), name);
  return fs.existsSync(file) ? fs.readFileSync(file) : null;
}

/** Nur für Tests: den Inhalt eines Stands entpacken. */
export function unpackArchive(buffer: Buffer): Buffer {
  return gunzipSync(buffer);
}

/* ------------------------------------------------------------------ Zähler */

/**
 * Einen Abruf zählen: Tag und Art, mehr nicht. Fehler werden verschluckt – ein
 * Zähler darf keinen Download verhindern.
 */
export function countDownload(kind: string): void {
  try {
    db()
      .prepare(
        `INSERT INTO download_day (day, kind, hits) VALUES (?, ?, 1)
         ON CONFLICT(day, kind) DO UPDATE SET hits = hits + 1`,
      )
      .run(dayKey(), kind);
  } catch {
    // siehe oben
  }
}

export interface DownloadStats {
  last30Days: number;
  total: number;
  since: string | null;
  byKind: { kind: string; hits: number }[];
}

export function readDownloads(): DownloadStats {
  const connection = db();
  const total = connection
    .prepare("SELECT COALESCE(SUM(hits), 0) AS hits, MIN(day) AS since FROM download_day")
    .get() as { hits: number; since: string | null };
  const from = dayKey(new Date(Date.now() - 29 * 86_400_000));
  const recent = connection
    .prepare("SELECT COALESCE(SUM(hits), 0) AS hits FROM download_day WHERE day >= ?")
    .get(from) as { hits: number };
  const byKind = connection
    .prepare("SELECT kind, SUM(hits) AS hits FROM download_day GROUP BY kind ORDER BY hits DESC")
    .all() as unknown as { kind: string; hits: number }[];
  return {
    last30Days: Number(recent.hits),
    total: Number(total.hits),
    since: total.since,
    byKind: byKind.map((row) => ({ kind: row.kind, hits: Number(row.hits) })),
  };
}
