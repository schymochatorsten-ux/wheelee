import { COLUMNS, type ExportRecord } from "./fields";

/**
 * CSV für zwei Leserschaften (ToDo 22.3).
 *
 * **Warum es zwei Fassungen gibt.** Deutsches Excel erwartet Semikolon als
 * Trenner und Komma als Dezimalzeichen, und es erkennt UTF-8 nur mit
 * Byte-Order-Mark. Ein „normales“ CSV (Komma, Punkt) öffnet dort als eine
 * einzige Spalte, mit zerstörten Umlauten und Koordinaten, die als Text oder
 * Datum erscheinen – ausgerechnet für die, die am wenigsten damit anfangen
 * können. Die Excel-Fassung ist deshalb ausdrücklich dafür gemacht; für alle
 * anderen gibt es die Fassung nach RFC 4180.
 *
 * **Formeln aus Freitext werden entschärft.** Eine Zelle, die mit `=`, `+`,
 * `-` oder `@` beginnt, führt Excel als Formel aus. Die Texte der Quellen und
 * der Nutzer:innen sind fremde Eingaben; ein führendes `'` macht sie zu Text.
 * (XLSX braucht das nicht: Dort sind es ausdrücklich Zeichenketten.)
 */

export interface CsvOptions {
  /** Semikolon, Dezimalkomma, Byte-Order-Mark. */
  excel?: boolean;
}

/** Eine Textzelle, die Excel nicht als Formel auslegt. */
export function neutralizeFormula(text: string): string {
  return /^[=+\-@\t\r]/u.test(text) ? `'${text}` : text;
}

function cell(value: string, delimiter: string): string {
  const needsQuotes = value.includes(delimiter) || /["\r\n]/u.test(value);
  return needsQuotes ? `"${value.replace(/"/gu, '""')}"` : value;
}

function format(record: ExportRecord, column: (typeof COLUMNS)[number], excel: boolean): string {
  const value = record[column.key];
  if (value === null || value === undefined) return "";
  switch (column.kind) {
    case "integer":
      return String(value);
    case "coordinate": {
      const text = String(value);
      return excel ? text.replace(".", ",") : text;
    }
    case "boolean":
      return value ? "true" : "false";
    case "text":
      return neutralizeFormula(String(value));
  }
}

export function toCsv(records: readonly ExportRecord[], options: CsvOptions = {}): Buffer {
  const excel = options.excel === true;
  const delimiter = excel ? ";" : ",";
  const lines = [COLUMNS.map((column) => column.key).join(delimiter)];
  for (const record of records) {
    lines.push(
      COLUMNS.map((column) => cell(format(record, column, excel), delimiter)).join(delimiter),
    );
  }
  const text = `${lines.join("\r\n")}\r\n`;
  return Buffer.from(excel ? `\uFEFF${text}` : text, "utf8");
}
