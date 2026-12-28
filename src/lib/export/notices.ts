import { COLUMNS } from "./fields";
import type { ExportMeta, SourceGroup } from "./build";

/**
 * Die Hinweise, die mit den Daten wandern müssen (ToDo 22.3, 22.4).
 *
 * **Eine CSV-Datei hat keinen Platz für Lizenz und Haftungshinweis**, und eine
 * heruntergeladene Datei wird weitergereicht, ohne dass jemand die Seite sieht,
 * von der sie kam. Deshalb stehen dieselben Sätze an jeder Stelle, die ein
 * Format hergibt: GeoJSON-Kopf, zweites Blatt der XLSX, `LIESMICH.txt` im Paket.
 * Der Wortlaut steht an **einer** Stelle, hier.
 *
 * **Keine Rechtsberatung.** Die Sätze sagen, was gewollt ist; ob sie als
 * Haftungsbegrenzung tragen, gehört einmal von jemandem angesehen, der das
 * beurteilen darf (ToDo 22.1).
 */

export const SITE_URL = "https://wheelee.de";
export const DATA_URL = `${SITE_URL}/daten`;
export const TERMS_URL = `${SITE_URL}/nutzungsbedingungen`;

export const DATABASE_LICENSE =
  "Die Zusammenstellung (Datenbank) steht unter der Open Database License (ODbL) 1.0, https://opendatacommons.org/licenses/odbl/1-0/. Die einzelnen Einträge behalten die Lizenz ihrer Quelle (Feld license).";

export const OSM_NOTICE =
  "Contains information from OpenStreetMap, made available under the Open Database License (ODbL). © OpenStreetMap-Mitwirkende, https://www.openstreetmap.org/copyright.";

export const DISCLAIMER =
  "Angaben ohne Gewähr. Die Daten sind eine Momentaufnahme fremder Quellen und können veraltet oder unvollständig sein; ein Parkplatz kann aufgehoben, verlegt oder belegt sein. Vor Ort gilt die Beschilderung. Haftung nur, soweit gesetzlich zulässig. Die Quellen (Städte, Ämter, OpenStreetMap) unterstützen weder wheelee noch diese Weitergabe.";

/** Die Zeilen des Hinweisblatts: gleicher Inhalt wie `LIESMICH.txt`, in Zeilen zerlegt. */
export function noticeLines(meta: ExportMeta): string[] {
  return [
    `wheelee – Behindertenparkplätze: ${meta.title}`,
    `Stand der Daten (letzte inhaltliche Änderung): ${meta.lastChanged}`,
    `Erzeugt am: ${meta.generatedAt}`,
    `Fassung der Daten: ${meta.dataVersion} (ändert sich nur, wenn sich der Inhalt ändert)`,
    `Standorte: ${meta.count} · Stellplätze: ${meta.spaces} · Städte und Gemeinden: ${meta.cities}`,
    "",
    "LIZENZ",
    DATABASE_LICENSE,
    OSM_NOTICE,
    "Bei bearbeiteten Daten (Feld modified = true) verlangen die Lizenzen den Hinweis, dass die Daten geändert wurden; er steht im Feld attribution.",
    "Den Quellenvermerk (Feld attribution) und die Lizenz bitte bei jeder Weiterverwendung mitführen.",
    "",
    "HINWEIS",
    DISCLAIMER,
    "Wer die Daten in ein Produkt einbaut, gibt diesen Hinweis bitte an seine Nutzer:innen weiter.",
    "Das Angebot kann jederzeit geändert, eingeschränkt oder eingestellt werden; auf Verfügbarkeit oder Unterstützung besteht kein Anspruch.",
    "",
    "NUTZUNG",
    `Nutzungsbedingungen: ${TERMS_URL}`,
    `Alle Downloads und Erläuterungen: ${DATA_URL}`,
    "Fehler, fehlende oder aufgehobene Parkplätze bitte an wheelee melden (in der App oder über das Impressum), nicht an die Städte.",
    "",
    "FELDER",
    ...COLUMNS.map((column) => `- ${column.key}`),
  ];
}

export function readme(meta: ExportMeta, files: readonly string[]): string {
  return [
    ...noticeLines(meta),
    "",
    "DATEIEN IN DIESEM PAKET",
    ...files.map((file) => `- ${file}`),
    "",
  ].join("\r\n");
}

export function licensesText(sources: readonly SourceGroup[]): string {
  const lines = [
    "QUELLEN UND LIZENZEN",
    "",
    DATABASE_LICENSE,
    OSM_NOTICE,
    "Die Koordinaten einzelner Einträge wurden über OpenStreetMap-Dienste ergänzt (ODbL).",
    "",
  ];
  for (const group of sources) {
    lines.push(
      group.attribution,
      `  Lizenz: ${group.license}${group.licenseUrl ? ` – ${group.licenseUrl}` : ""}`,
      ...(group.sourceUrl ? [`  Datensatz: ${group.sourceUrl}`] : []),
      `  ${group.cityCount === 1 ? "1 Stadt" : `${group.cityCount} Städte`}`,
      "",
    );
  }
  return lines.join("\r\n");
}

export function sourcesJson(sources: readonly SourceGroup[]): string {
  return JSON.stringify(
    sources.map((group) => ({
      attribution: group.attribution,
      license: group.license,
      license_url: group.licenseUrl,
      source_url: group.sourceUrl,
      modified: group.modified,
      city_count: group.cityCount,
      cities: group.cities,
    })),
    null,
    2,
  );
}
