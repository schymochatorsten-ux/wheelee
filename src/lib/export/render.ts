import type { ExportData } from "./build";
import { toCsv } from "./csv";
import { toGeoJson } from "./geojson";
import { licensesText, readme, sourcesJson } from "./notices";
import { toGeoPackage } from "./gpkg";
import { toGpx, toKml, toNdjson } from "./geo-formats";
import { toXlsx } from "./xlsx";
import { zip } from "./zip";

/**
 * Eine Datei eines Gebiets in einem Format erzeugen (ToDo 22.3).
 *
 * Das Ergebnis steht im Zwischenspeicher des Gebiets (`ExportData.outputs`),
 * bis der Bestand sich ändert: Die große XLSX braucht einige Sekunden, und
 * dieselbe Datei wird von allen abgerufen.
 */

export const FORMATS = [
  "geojson",
  "csv",
  "csv-excel",
  "xlsx",
  "zip",
  "ndjson",
  "gpx",
  "kml",
  "gpkg",
] as const;
export type Format = (typeof FORMATS)[number];

interface FormatInfo {
  extension: string;
  contentType: string;
  label: string;
}

export const FORMAT_INFO: Record<Format, FormatInfo> = {
  geojson: {
    extension: "geojson",
    contentType: "application/geo+json; charset=utf-8",
    label: "GeoJSON",
  },
  csv: { extension: "csv", contentType: "text/csv; charset=utf-8", label: "CSV" },
  "csv-excel": {
    extension: "csv",
    contentType: "text/csv; charset=utf-8",
    label: "CSV für deutsches Excel",
  },
  xlsx: {
    extension: "xlsx",
    contentType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    label: "Excel (XLSX)",
  },
  zip: { extension: "zip", contentType: "application/zip", label: "Paket (ZIP)" },
  ndjson: {
    extension: "ndjson",
    contentType: "application/x-ndjson; charset=utf-8",
    label: "NDJSON",
  },
  gpx: { extension: "gpx", contentType: "application/gpx+xml; charset=utf-8", label: "GPX" },
  kml: {
    extension: "kml",
    contentType: "application/vnd.google-earth.kml+xml; charset=utf-8",
    label: "KML",
  },
  gpkg: {
    extension: "gpkg",
    contentType: "application/geopackage+sqlite3",
    label: "GeoPackage",
  },
};

/** Dateiname ohne Endung: `wheelee-koeln`, `wheelee-deutschland`. */
export function baseName(scope: string): string {
  return `wheelee-${scope}`;
}

export function fileName(scope: string, format: Format): string {
  const suffix = format === "csv-excel" ? "-excel" : "";
  return `${baseName(scope)}${suffix}.${FORMAT_INFO[format].extension}`;
}

/**
 * Aus dem Dateinamen einer Adresse (`wheelee-koeln-excel.csv`) Gebiet und Format
 * lesen, oder `null`. Nimmt nur, was `fileName` selbst erzeugt – nichts
 * anderes erreicht die Erzeugung.
 */
export function parseFileName(name: string): { scope: string; format: Format } | null {
  const match = /^wheelee-([a-z0-9-]+?)(-excel)?\.([a-z]+)$/u.exec(name);
  if (!match) return null;
  const [, scope, excel, extension] = match;
  const format = FORMATS.find(
    (candidate) =>
      FORMAT_INFO[candidate].extension === extension && (candidate === "csv-excel") === !!excel,
  );
  return format ? { scope, format } : null;
}

export function render(data: ExportData, format: Format): Buffer {
  const cached = data.outputs.get(format);
  if (cached) return cached;

  const { records, meta, sources } = data;
  const base = baseName(meta.scope);
  let output: Buffer;
  switch (format) {
    case "geojson":
      output = toGeoJson(records, meta);
      break;
    case "csv":
      output = toCsv(records);
      break;
    case "csv-excel":
      output = toCsv(records, { excel: true });
      break;
    case "xlsx":
      output = toXlsx(records, meta);
      break;
    case "ndjson":
      output = toNdjson(records);
      break;
    case "gpx":
      output = toGpx(records, meta);
      break;
    case "kml":
      output = toKml(records, meta);
      break;
    case "gpkg":
      output = toGeoPackage(records, meta);
      break;
    case "zip": {
      // Das Paket trägt die Hinweise bei sich: In einer CSV-Datei ist dafür kein Platz.
      const files = [
        `${base}.geojson`,
        `${base}.csv`,
        `${base}-excel.csv`,
        `${base}.xlsx`,
        "LIZENZEN.txt",
        "SOURCES.json",
      ];
      output = zip(
        [
          { name: "LIESMICH.txt", data: Buffer.from(readme(meta, files), "utf8") },
          { name: files[0], data: render(data, "geojson") },
          { name: files[1], data: render(data, "csv") },
          { name: files[2], data: render(data, "csv-excel") },
          { name: files[3], data: render(data, "xlsx") },
          { name: files[4], data: Buffer.from(licensesText(sources), "utf8") },
          { name: files[5], data: Buffer.from(sourcesJson(sources), "utf8") },
        ],
        new Date(meta.generatedAt),
      );
      break;
    }
  }
  data.outputs.set(format, output);
  return output;
}
