import type { ExportRecord } from "./fields";
import type { ExportMeta } from "./build";
import { DATABASE_LICENSE, DISCLAIMER, OSM_NOTICE, TERMS_URL } from "./notices";

/**
 * GeoJSON nach RFC 7946 (ToDo 22.3).
 *
 * Koordinaten in WGS 84 und in der Reihenfolge **`[Länge, Breite]`** – die
 * häufigste Fehlerquelle, wenn man es zum ersten Mal einliest. Auf sechs
 * Nachkommastellen gerundet (rund zehn Zentimeter): Die Quellen sind nicht
 * genauer, und es spart ein Drittel der Größe.
 *
 * **Die Hinweise stehen in der Datei selbst** (`license`, `attribution`,
 * `disclaimer`, `terms`): Eine GeoJSON-Datei wird weitergereicht, ohne dass
 * jemand die Seite sieht, von der sie kam. RFC 7946 erlaubt zusätzliche
 * Mitglieder im obersten Objekt.
 */
export function toGeoJson(records: readonly ExportRecord[], meta: ExportMeta): Buffer {
  const round = (value: number) => Math.round(value * 1e6) / 1e6;
  const collection = {
    type: "FeatureCollection",
    name: `wheelee-${meta.scope}`,
    license: DATABASE_LICENSE,
    attribution: `${OSM_NOTICE} Je Eintrag gelten Quelle und Lizenz in den Feldern source, license, license_url und attribution.`,
    disclaimer: DISCLAIMER,
    terms: TERMS_URL,
    schema_version: meta.schemaVersion,
    generated_at: meta.generatedAt,
    last_changed: meta.lastChanged,
    data_version: meta.dataVersion,
    count: records.length,
    features: records.map((record) => {
      const { lat, lng, ...properties } = record;
      return {
        type: "Feature",
        id: record.id,
        geometry: { type: "Point", coordinates: [round(lng), round(lat)] },
        properties,
      };
    }),
  };
  return Buffer.from(JSON.stringify(collection), "utf8");
}
