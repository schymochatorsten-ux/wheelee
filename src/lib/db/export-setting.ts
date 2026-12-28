import { db, now } from "./sqlite";

/**
 * Einstellungen der Downloads und der Schnittstelle, in der Verwaltung gepflegt
 * (ToDo 22.3).
 *
 * **Einzige Einstellung bisher: Werden von Nutzer:innen gemeldete Parkplätze
 * mit weitergegeben?** Vorgabe: ja (Torsten, 2026-12-28: Vor der Zusage ist
 * nichts gemeldet worden, also gilt sie für alle). Der Schalter ist da, damit
 * sich die Weitergabe ohne neuen Bau abschalten lässt, falls Meldungen
 * missbraucht werden oder jemand Entfernung verlangt.
 */

const REPORTED = "include_reported";

/** Sollen gemeldete Plätze in den Downloads stehen? Ohne gespeicherten Wert: ja. */
export function includeReportedSpots(): boolean {
  try {
    const row = db().prepare("SELECT value FROM export_setting WHERE key = ?").get(REPORTED) as
      { value: string } | undefined;
    return row ? row.value === "1" : true;
  } catch {
    // Keine Datenbank erreichbar (Test, Skript, erster Start): Vorgabe.
    return true;
  }
}

export function setIncludeReportedSpots(include: boolean, accountId: string | null): void {
  db()
    .prepare(
      `INSERT INTO export_setting (key, value, updated_at, updated_by) VALUES (?, ?, ?, ?)
       ON CONFLICT (key) DO UPDATE SET
         value = excluded.value,
         updated_at = excluded.updated_at,
         updated_by = excluded.updated_by`,
    )
    .run(REPORTED, include ? "1" : "0", now(), accountId);
}
