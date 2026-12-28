import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { closeDb } from "../db/sqlite";
import { ALL, buildExport, type ExportData } from "./build";
import {
  countDownload,
  listArchive,
  readArchive,
  readChanges,
  readDownloads,
  resetTracking,
  trackExport,
  unpackArchive,
} from "./state";

let folder: string;

beforeEach(() => {
  folder = fs.mkdtempSync(path.join(os.tmpdir(), "wheelee-export-"));
  process.env.WHEELEE_DB_PATH = path.join(folder, "test.sqlite");
  closeDb();
  resetTracking();
});

afterEach(() => {
  closeDb();
  delete process.env.WHEELEE_DB_PATH;
  fs.rmSync(folder, { recursive: true, force: true });
});

/** Ein kleiner Gesamtbestand aus echten Zeilen, damit der Vergleich auf echten Feldern läuft. */
function sample(): ExportData {
  const full = buildExport(ALL)!;
  const records = full.records.filter((record) => record.city === "berlin").slice(0, 6);
  return {
    ...full,
    records,
    meta: { ...full.meta, scope: ALL, dataVersion: "v1", count: records.length },
    outputs: new Map(),
  };
}

describe("Änderungsliste (ToDo 22.3)", () => {
  it("trägt den ersten Stand als Ausgangspunkt ein, ohne Änderungen zu erfinden", () => {
    const data = sample();
    const result = trackExport(data);
    expect(result?.baseline).toBe(true);
    expect(result?.changes).toEqual([]);
    expect(readChanges()).toEqual([]);
    // Dieselbe Fassung noch einmal: nichts zu tun.
    expect(trackExport(data)).toBeNull();
  });

  it("zählt neue, weggefallene und geänderte Standorte je Stadt", () => {
    const first = sample();
    trackExport(first);

    const [kept, edited, dropped, ...rest] = first.records;
    const second: ExportData = {
      ...first,
      records: [
        kept,
        { ...edited, note: "neuer Hinweis" },
        // `dropped` fällt weg, und einer kommt dazu:
        { ...rest[0], id: "berlin-neu-1" },
        ...rest,
      ],
      meta: { ...first.meta, dataVersion: "v2" },
    };
    expect(dropped.id).toBeTruthy();

    const result = trackExport(second);
    expect(result?.baseline).toBe(false);
    expect(result?.changes).toHaveLength(1);
    expect(result?.changes[0]).toMatchObject({ city: "berlin", added: 1, removed: 1, changed: 1 });
    expect(readChanges()[0]).toMatchObject({ city: "berlin", added: 1, removed: 1, changed: 1 });
  });

  it("zählt einen erneuten Abruf derselben Quelle (nur imported_at) nicht als Änderung", () => {
    const first = sample();
    trackExport(first);
    const second: ExportData = {
      ...first,
      records: first.records.map((record) => ({ ...record, imported_at: "2030-01-01" })),
      meta: { ...first.meta, dataVersion: "v2" },
    };
    expect(trackExport(second)?.changes).toEqual([]);
    expect(readChanges()).toEqual([]);
  });
});

describe("Archiv", () => {
  it("legt je geänderten Stand eine gepackte Datei ab, die sich wieder lesen lässt", () => {
    trackExport(sample());
    const entries = listArchive();
    expect(entries).toHaveLength(1);
    expect(entries[0].name).toMatch(/^wheelee-\d{4}-\d{2}-\d{2}\.geojson\.gz$/u);

    const packed = readArchive(entries[0].name)!;
    const json = JSON.parse(unpackArchive(packed).toString("utf8"));
    expect(json.type).toBe("FeatureCollection");
    expect(json.features).toHaveLength(6);
    expect(json.disclaimer).toMatch(/ohne Gewähr/u);
  });

  it("liest nur Namen im festen Muster, nie einen Pfad", () => {
    trackExport(sample());
    for (const name of [
      "../test.sqlite",
      "..\\test.sqlite",
      "wheelee-2026-12-28.geojson",
      "wheelee-2026-12-28.geojson.gz/../x",
      "test.sqlite",
      "",
    ]) {
      expect(readArchive(name), name).toBeNull();
    }
  });
});

describe("Abrufzähler", () => {
  it("zählt Tag und Art, mehr nicht", () => {
    countDownload("xlsx");
    countDownload("xlsx");
    countDownload("api");
    const stats = readDownloads();
    expect(stats.total).toBe(3);
    expect(stats.last30Days).toBe(3);
    expect(stats.byKind).toEqual([
      { kind: "xlsx", hits: 2 },
      { kind: "api", hits: 1 },
    ]);
  });
});
