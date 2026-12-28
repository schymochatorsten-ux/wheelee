import type { ExportMeta } from "./build";
import type { ExportRecord } from "./fields";
import { DATABASE_LICENSE, DATA_URL, DISCLAIMER, OSM_NOTICE, TERMS_URL } from "./notices";
import { escapeXml } from "./xml";

/**
 * Weitere Formate für Karten und Geräte (ToDo 22.3): NDJSON, GPX und KML.
 * GeoPackage steht in `gpkg.ts`.
 *
 * Alle drei tragen Quelle, Lizenz und Haftungshinweis in der Datei selbst, so
 * weit das Format es zulässt (siehe `notices.ts`, warum).
 */

const SHORT_DISCLAIMER = "Angaben ohne Gewähr; vor Ort gilt die Beschilderung.";

/** Koordinate auf sechs Nachkommastellen (rund zehn Zentimeter), wie im GeoJSON. */
const r6 = (value: number): number => Math.round(value * 1e6) / 1e6;

/** Ein Standort als Titel: Bezeichnung, sonst Straße mit Hausnummer. */
function titleOf(record: ExportRecord): string {
  return (
    record.label || [record.street, record.house_number].filter(Boolean).join(" ") || "Parkplatz"
  );
}

/** Beschreibung in einem Satz-Block: Hinweis, Zeit, Stellplätze. */
function describe(record: ExportRecord): string {
  const parts = [
    record.note,
    record.time_restriction,
    record.space_count > 1 ? `${record.space_count} Stellplätze` : null,
    record.district,
  ].filter(Boolean);
  return parts.join(" · ");
}

/**
 * **NDJSON**: eine Zeile je Standort, jede ein vollständiges GeoJSON-Feature.
 * Liest sich Zeile für Zeile, ohne die ganze Datei im Speicher zu halten.
 *
 * Keine Kopfzeile mit Hinweisen: Ein Leser, der Zeile für Zeile Features
 * erwartet, scheiterte an ihr. Stattdessen trägt jedes Feature die Fremdelemente
 * `terms` und `disclaimer` (RFC 7946 erlaubt sie) – zusätzlich zu Quelle und
 * Lizenz in den Eigenschaften.
 */
export function toNdjson(records: readonly ExportRecord[]): Buffer {
  const round = (value: number) => Math.round(value * 1e6) / 1e6;
  const lines = records.map((record) => {
    const { lat, lng, ...properties } = record;
    return JSON.stringify({
      type: "Feature",
      id: record.id,
      geometry: { type: "Point", coordinates: [round(lng), round(lat)] },
      properties,
      terms: TERMS_URL,
      disclaimer: SHORT_DISCLAIMER,
    });
  });
  return Buffer.from(`${lines.join("\n")}\n`, "utf8");
}

/**
 * **GPX 1.1**: Wegpunkte für Navigationsgeräte und Wander-Apps. Das Format
 * kennt keine Felder für Lizenz und Haftung außer `copyright` und Freitext;
 * beides steht in den Metadaten, die Quelle je Wegpunkt in `src`.
 */
export function toGpx(records: readonly ExportRecord[], meta: ExportMeta): Buffer {
  const waypoints = records.map((record) => {
    const description = describe(record);
    return (
      `<wpt lat="${r6(record.lat)}" lon="${r6(record.lng)}">` +
      `<name>${escapeXml(titleOf(record))}</name>` +
      (description ? `<desc>${escapeXml(description)}</desc>` : "") +
      `<src>${escapeXml(record.attribution)}</src>` +
      `<type>${escapeXml("Behindertenparkplatz")}</type>` +
      `</wpt>`
    );
  });
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<gpx version="1.1" creator="wheelee.de" xmlns="http://www.topografix.com/GPX/1/1">` +
    `<metadata>` +
    `<name>${escapeXml(`wheelee – Behindertenparkplätze: ${meta.title}`)}</name>` +
    `<desc>${escapeXml(`${DATABASE_LICENSE} ${OSM_NOTICE} ${DISCLAIMER} Stand: ${meta.lastChanged}.`)}</desc>` +
    `<copyright author="wheelee.de und die genannten Quellen"><license>https://opendatacommons.org/licenses/odbl/1-0/</license></copyright>` +
    `<link href="${DATA_URL}"><text>wheelee – Daten herunterladen</text></link>` +
    `<time>${meta.generatedAt}</time>` +
    `</metadata>` +
    waypoints.join("") +
    `</gpx>`;
  return Buffer.from(xml, "utf8");
}

/**
 * **KML 2.2** für Google Earth und Karten-Apps. Lizenz und Hinweis stehen in der
 * Beschreibung des Dokuments; Quelle, Lizenz und Gewissheit je Standort in den
 * erweiterten Daten.
 */
export function toKml(records: readonly ExportRecord[], meta: ExportMeta): Buffer {
  const data = (name: string, value: string | number) =>
    `<Data name="${name}"><value>${escapeXml(String(value))}</value></Data>`;
  const placemarks = records.map((record) => {
    const description = describe(record);
    return (
      `<Placemark>` +
      `<name>${escapeXml(titleOf(record))}</name>` +
      (description ? `<description>${escapeXml(description)}</description>` : "") +
      `<Point><coordinates>${r6(record.lng)},${r6(record.lat)},0</coordinates></Point>` +
      `<ExtendedData>` +
      data("id", record.id) +
      data("space_count", record.space_count) +
      data("certainty", record.certainty) +
      data("license", record.license) +
      data("attribution", record.attribution) +
      `</ExtendedData>` +
      `</Placemark>`
    );
  });
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<kml xmlns="http://www.opengis.net/kml/2.2"><Document>` +
    `<name>${escapeXml(`wheelee – Behindertenparkplätze: ${meta.title}`)}</name>` +
    `<description>${escapeXml(`Stand ${meta.lastChanged}. ${DATABASE_LICENSE} ${OSM_NOTICE} ${DISCLAIMER} ${DATA_URL}`)}</description>` +
    placemarks.join("") +
    `</Document></kml>`;
  return Buffer.from(xml, "utf8");
}
