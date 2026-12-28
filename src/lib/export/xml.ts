/**
 * Zeichen, die in XML nicht vorkommen dürfen (Steuerzeichen außer Tabulator,
 * Zeilenumbruch und Wagenrücklauf). Sie würden die Datei für Excel, QGIS und
 * jeden strengen Leser beschädigt aussehen lassen; sie werden entfernt.
 */
const INVALID_XML = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/gu;

export function escapeXml(text: string): string {
  return text
    .replace(INVALID_XML, "")
    .replace(/&/gu, "&amp;")
    .replace(/</gu, "&lt;")
    .replace(/>/gu, "&gt;")
    .replace(/"/gu, "&quot;");
}
