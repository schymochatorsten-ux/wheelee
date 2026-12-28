import { COLUMNS, type ExportRecord } from "./fields";
import type { ExportMeta } from "./build";
import { noticeLines } from "./notices";
import { zip } from "./zip";

/**
 * Eine Excel-Datei (XLSX) schreiben, ohne Bibliothek (ToDo 22.3).
 *
 * XLSX ist ein ZIP mit wenigen XML-Dateien. Gebraucht werden zwei Blätter –
 * die Standorte und die Hinweise –, eine fette Kopfzeile, eine fixierte
 * Kopfzeile mit Filter und Spaltenbreiten; mehr nicht. Das lässt sich in
 * hundert Zeilen schreiben, und eine Bibliothek brächte Abhängigkeiten mit,
 * deren Installationsskripte geprüft werden müssten.
 *
 * **Warum XLSX der empfohlene Weg für Excel ist** (und nicht CSV): Zahlen
 * bleiben Zahlen, Umlaute bleiben Umlaute, und es gibt keine Frage nach dem
 * Trennzeichen. Texte stehen als Zeichenketten: Eine Zelle, die mit `=`
 * beginnt, ist hier **kein** Formelaufruf (anders als in CSV).
 *
 * Nicht erlaubte Zeichen (Steuerzeichen) würden die Datei für Excel
 * beschädigt aussehen lassen; sie werden entfernt.
 */

const INVALID_XML = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/gu;

function escapeXml(text: string): string {
  return text
    .replace(INVALID_XML, "")
    .replace(/&/gu, "&amp;")
    .replace(/</gu, "&lt;")
    .replace(/>/gu, "&gt;")
    .replace(/"/gu, "&quot;");
}

/** Spaltenbuchstaben: 0 → A, 25 → Z, 26 → AA. */
export function columnName(index: number): string {
  let name = "";
  for (let n = index; n >= 0; n = Math.floor(n / 26) - 1) {
    name = String.fromCharCode(65 + (n % 26)) + name;
  }
  return name;
}

function textCell(ref: string, text: string, style?: number): string {
  const s = style ? ` s="${style}"` : "";
  return `<c r="${ref}" t="inlineStr"${s}><is><t xml:space="preserve">${escapeXml(text)}</t></is></c>`;
}

function numberCell(ref: string, value: number): string {
  return `<c r="${ref}"><v>${value}</v></c>`;
}

function dataSheet(records: readonly ExportRecord[]): string {
  const last = columnName(COLUMNS.length - 1);
  const rows: string[] = [];

  rows.push(
    `<row r="1">${COLUMNS.map((column, i) => textCell(`${columnName(i)}1`, column.key, 1)).join("")}</row>`,
  );
  records.forEach((record, index) => {
    const r = index + 2;
    const cells = COLUMNS.map((column, i) => {
      const ref = `${columnName(i)}${r}`;
      const value = record[column.key];
      if (value === null || value === undefined) return "";
      if (column.kind === "integer" || column.kind === "coordinate") {
        return numberCell(ref, value as number);
      }
      if (column.kind === "boolean") return textCell(ref, value ? "true" : "false");
      return textCell(ref, String(value));
    }).join("");
    rows.push(`<row r="${r}">${cells}</row>`);
  });

  const cols = COLUMNS.map(
    (column, i) => `<col min="${i + 1}" max="${i + 1}" width="${column.width}" customWidth="1"/>`,
  ).join("");

  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
    `<cols>${cols}</cols>` +
    `<sheetData>${rows.join("")}</sheetData>` +
    `<autoFilter ref="A1:${last}${records.length + 1}"/>` +
    `</worksheet>`
  );
}

function noticeSheet(meta: ExportMeta): string {
  const rows = noticeLines(meta).map((line, i) => {
    const heading = line !== "" && line === line.toUpperCase() && /^[A-ZÄÖÜ ]+$/u.test(line);
    return `<row r="${i + 1}">${line === "" ? "" : textCell(`A${i + 1}`, line, heading ? 1 : 0)}</row>`;
  });
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<cols><col min="1" max="1" width="140" customWidth="1"/></cols>` +
    `<sheetData>${rows.join("")}</sheetData></worksheet>`
  );
}

const STYLES =
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
  `<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>` +
  `<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>` +
  `<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>` +
  `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
  `<cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>` +
  `<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>` +
  `</styleSheet>`;

const CONTENT_TYPES =
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
  `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
  `<Default Extension="xml" ContentType="application/xml"/>` +
  `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
  `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
  `<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
  `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
  `</Types>`;

const ROOT_RELS =
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
  `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
  `</Relationships>`;

const WORKBOOK =
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
  `<sheets><sheet name="Standorte" sheetId="1" r:id="rId1"/><sheet name="Hinweise" sheetId="2" r:id="rId2"/></sheets>` +
  `</workbook>`;

const WORKBOOK_RELS =
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
  `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
  `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>` +
  `<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
  `</Relationships>`;

export function toXlsx(records: readonly ExportRecord[], meta: ExportMeta): Buffer {
  const text = (name: string, xml: string) => ({ name, data: Buffer.from(xml, "utf8") });
  return zip(
    [
      text("[Content_Types].xml", CONTENT_TYPES),
      text("_rels/.rels", ROOT_RELS),
      text("xl/workbook.xml", WORKBOOK),
      text("xl/_rels/workbook.xml.rels", WORKBOOK_RELS),
      text("xl/styles.xml", STYLES),
      text("xl/worksheets/sheet1.xml", dataSheet(records)),
      text("xl/worksheets/sheet2.xml", noticeSheet(meta)),
    ],
    new Date(meta.generatedAt),
  );
}
