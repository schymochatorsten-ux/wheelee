import { inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { ALL, buildExport, excludedCityNames, isExportable } from "./build";
import { toCsv, neutralizeFormula } from "./csv";
import { COLUMNS, type ExportRecord } from "./fields";
import { toGeoJson } from "./geojson";
import { BLOCKED_CITIES, exportDecision } from "./policy";
import { FORMATS, fileName, parseFileName, render } from "./render";
import { columnName } from "./xlsx";
import { crc32, zip } from "./zip";

/** Ein ZIP lesen: genug, um zu prüfen, dass unsere Dateien wirklich gültig sind. */
function unzip(buffer: Buffer): Map<string, Buffer> {
  const entries = new Map<string, Buffer>();
  const end = buffer.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  expect(end).toBeGreaterThan(-1);
  const count = buffer.readUInt16LE(end + 10);
  let pointer = buffer.readUInt32LE(end + 16);
  for (let i = 0; i < count; i++) {
    expect(buffer.readUInt32LE(pointer)).toBe(0x02014b50);
    const crc = buffer.readUInt32LE(pointer + 16);
    const packed = buffer.readUInt32LE(pointer + 20);
    const size = buffer.readUInt32LE(pointer + 24);
    const nameLength = buffer.readUInt16LE(pointer + 28);
    const offset = buffer.readUInt32LE(pointer + 42);
    const name = buffer.toString("utf8", pointer + 46, pointer + 46 + nameLength);
    expect(buffer.readUInt32LE(offset)).toBe(0x04034b50);
    const start = offset + 30 + buffer.readUInt16LE(offset + 26) + buffer.readUInt16LE(offset + 28);
    const data = inflateRawSync(buffer.subarray(start, start + packed));
    expect(data.length).toBe(size);
    expect(crc32(data)).toBe(crc);
    entries.set(name, data);
    pointer += 46 + nameLength;
  }
  return entries;
}

const SAMPLE: ExportRecord = {
  id: "x-1",
  city: "beispiel",
  municipality: "Beispielstadt",
  label: 'Markt 1, "Rathaus"; Seite',
  street: "Markt",
  house_number: "1",
  note: '=HYPERLINK("http://example.org")',
  district: null,
  space_count: 2,
  time_restriction: null,
  lat: 50.123456,
  lng: 8.654321,
  geo_accuracy: "house",
  origin: "import",
  certainty: "official",
  source: "Beispiel",
  license: "Datenlizenz Deutschland – Zero – Version 2.0",
  license_url: "https://www.govdata.de/dl-de/zero-2-0",
  attribution: "Beispiel (Lizenz)",
  source_url: null,
  modified: false,
  imported_at: "2026-12-01",
};

describe("Lizenzfilter (ToDo 22.3) – hier entstünde eine Lizenzverletzung", () => {
  it("lässt die erlaubten Lizenzen durch", () => {
    for (const license of [
      "Open Database License (ODbL)",
      "ODbL",
      "Datenlizenz Deutschland – Namensnennung – Version 2.0",
      "Datenlizenz Deutschland – Zero – Version 2.0",
      "Creative Commons Namensnennung 4.0 International",
      "Creative Commons Namensnennung 4.0 (CC BY 4.0)",
      "Creative Commons Zero (CC0)",
    ]) {
      expect(exportDecision("irgendwo", license).allowed, license).toBe(true);
    }
  });

  it("schließt fehlende, unbekannte und nicht freigegebene Lizenzen aus", () => {
    expect(exportDecision("irgendwo", null).allowed).toBe(false);
    expect(exportDecision("irgendwo", "").allowed).toBe(false);
    expect(exportDecision("irgendwo", "Nutzung mit Erlaubnis der VMZ Bremen").allowed).toBe(false);
    expect(
      exportDecision("irgendwo", "Creative Commons Namensnennung – Nicht kommerziell").allowed,
    ).toBe(false);
    expect(exportDecision("irgendwo", "Alle Rechte vorbehalten").allowed).toBe(false);
  });

  it("sperrt Bremen, Bottrop und Mannheim, auch mit passender Lizenz", () => {
    expect(Object.keys(BLOCKED_CITIES).sort()).toEqual(["bottrop", "bremen", "mannheim"]);
    for (const slug of Object.keys(BLOCKED_CITIES)) {
      expect(
        exportDecision(slug, "Datenlizenz Deutschland – Namensnennung – Version 2.0").allowed,
      ).toBe(false);
    }
  });
});

describe("Zusammenstellung", () => {
  const all = buildExport(ALL);

  it("enthält keinen Platz einer gesperrten Stadt und keinen ohne Lizenz", () => {
    expect(all).not.toBeNull();
    const blocked = new Set(Object.keys(BLOCKED_CITIES));
    for (const record of all!.records) {
      expect(blocked.has(record.city), record.id).toBe(false);
      expect(record.license, record.id).toBeTruthy();
      expect(exportDecision(record.city, record.license).allowed, record.id).toBe(true);
      expect(record.attribution, record.id).toBeTruthy();
    }
  });

  it("hat eindeutige Kennungen, gültige Koordinaten und genaue Zählung", () => {
    const ids = new Set(all!.records.map((record) => record.id));
    expect(ids.size).toBe(all!.records.length);
    expect(all!.meta.count).toBe(all!.records.length);
    for (const record of all!.records) {
      expect(record.lat).toBeGreaterThan(46);
      expect(record.lat).toBeLessThan(56);
      expect(record.lng).toBeGreaterThan(5);
      expect(record.lng).toBeLessThan(16);
    }
  });

  it("trägt bei Lizenzen mit Namensnennung den Veränderungshinweis (ToDo 22.5)", () => {
    const named = all!.records.filter((record) => /Namensnennung/u.test(record.license));
    expect(named.length).toBeGreaterThan(0);
    for (const record of named) {
      expect(record.modified, record.id).toBe(true);
      expect(record.attribution, record.id).toContain("Daten von wheelee.de bearbeitet");
    }
    const zero = all!.records.filter((record) => /Zero/u.test(record.license));
    for (const record of zero) expect(record.modified, record.id).toBe(false);
  });

  it("gibt für gesperrte oder unbekannte Städte nichts heraus", () => {
    expect(buildExport("bremen")).toBeNull();
    expect(buildExport("bottrop")).toBeNull();
    expect(buildExport("mannheim")).toBeNull();
    expect(buildExport("gibt-es-nicht")).toBeNull();
    expect(isExportable("bremen")).toBe(false);
    expect(excludedCityNames()).toEqual(expect.arrayContaining(["Bremen", "Bottrop", "Mannheim"]));
  });

  it("liefert eine einzelne Stadt, dieselben Zeilen wie im Gesamtbestand", () => {
    const berlin = buildExport("berlin");
    expect(berlin).not.toBeNull();
    expect(berlin!.records.every((record) => record.city === "berlin")).toBe(true);
    const inAll = all!.records.filter((record) => record.city === "berlin");
    expect(berlin!.records.map((record) => record.id)).toEqual(inAll.map((record) => record.id));
  });

  it("ändert den Stand nicht von allein: gleicher Inhalt, gleiche Fassung", () => {
    const again = buildExport(ALL);
    expect(again!.meta.dataVersion).toBe(all!.meta.dataVersion);
    expect(again!.meta.lastChanged).toBe(all!.meta.lastChanged);
    expect(all!.meta.lastChanged).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
  });
});

describe("CSV", () => {
  it("entschärft Zellen, die Excel als Formel auslegen würde", () => {
    expect(neutralizeFormula("=1+1")).toBe("'=1+1");
    expect(neutralizeFormula("+49")).toBe("'+49");
    expect(neutralizeFormula("-x")).toBe("'-x");
    expect(neutralizeFormula("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(neutralizeFormula("Markt 1")).toBe("Markt 1");
  });

  it("schreibt RFC 4180: Komma, Anführungszeichen verdoppelt, Punkt als Dezimalzeichen", () => {
    const text = toCsv([SAMPLE]).toString("utf8");
    const [header, row] = text.split("\r\n");
    expect(header.split(",")).toEqual(COLUMNS.map((column) => column.key));
    expect(row).toContain('"Markt 1, ""Rathaus""; Seite"');
    expect(row).toContain("50.123456,8.654321");
    expect(row).toContain("\"'=HYPERLINK(");
    expect(text.charCodeAt(0)).not.toBe(0xfeff);
  });

  it("schreibt die Excel-Fassung: Markierung, Semikolon, Dezimalkomma", () => {
    const text = toCsv([SAMPLE], { excel: true }).toString("utf8");
    expect(text.charCodeAt(0)).toBe(0xfeff);
    const [header, row] = text.slice(1).split("\r\n");
    expect(header.split(";")).toEqual(COLUMNS.map((column) => column.key));
    expect(row).toContain("50,123456;8,654321");
    // Das Semikolon im Text zwingt zu Anführungszeichen, das Komma nicht mehr.
    expect(row).toContain('"Markt 1, ""Rathaus""; Seite"');
  });
});

describe("GeoJSON", () => {
  it("ist ein gültiges FeatureCollection mit [Länge, Breite] und den Hinweisen", () => {
    const meta = buildExport(ALL)!.meta;
    const json = JSON.parse(toGeoJson([SAMPLE], meta).toString("utf8"));
    expect(json.type).toBe("FeatureCollection");
    expect(json.features).toHaveLength(1);
    expect(json.features[0].geometry).toEqual({
      type: "Point",
      coordinates: [8.654321, 50.123456],
    });
    expect(json.features[0].properties.lat).toBeUndefined();
    expect(json.features[0].properties.license).toBe(SAMPLE.license);
    for (const field of [
      "license",
      "attribution",
      "disclaimer",
      "terms",
      "last_changed",
      "data_version",
    ]) {
      expect(json[field], field).toBeTruthy();
    }
    expect(json.disclaimer).toMatch(/ohne Gewähr/u);
  });
});

describe("ZIP und XLSX", () => {
  it("schreibt ein ZIP, das sich wieder lesen lässt, mit Umlauten im Namen", () => {
    const archive = zip([
      { name: "a.txt", data: Buffer.from("Hallo Welt") },
      { name: "Über/größe.txt", data: Buffer.from("x".repeat(10_000)) },
    ]);
    const entries = unzip(archive);
    expect(entries.get("a.txt")?.toString()).toBe("Hallo Welt");
    expect(entries.get("Über/größe.txt")?.length).toBe(10_000);
  });

  it("zählt Spaltenbuchstaben wie Excel", () => {
    expect(columnName(0)).toBe("A");
    expect(columnName(25)).toBe("Z");
    expect(columnName(26)).toBe("AA");
    expect(columnName(21)).toBe("V");
  });

  it("erzeugt eine XLSX mit Standorten und Hinweisblatt, Formeltext bleibt Text", () => {
    const berlin = buildExport("berlin")!;
    const entries = unzip(render(berlin, "xlsx"));
    expect([...entries.keys()]).toEqual(
      expect.arrayContaining([
        "[Content_Types].xml",
        "_rels/.rels",
        "xl/workbook.xml",
        "xl/styles.xml",
        "xl/worksheets/sheet1.xml",
        "xl/worksheets/sheet2.xml",
      ]),
    );
    const sheet1 = entries.get("xl/worksheets/sheet1.xml")!.toString("utf8");
    expect(sheet1).toContain('<c r="A1" t="inlineStr"');
    expect(sheet1.match(/<row /gu)).toHaveLength(berlin.records.length + 1);
    const sheet2 = entries.get("xl/worksheets/sheet2.xml")!.toString("utf8");
    expect(sheet2).toContain("Angaben ohne Gewähr");
    expect(sheet2).toContain("Open Database License");
    // Wohlgeformt: keine Steuerzeichen, die Excel zur Reparatur zwängen.
    expect(sheet1).not.toMatch(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/u);
  });

  it("legt ins Paket alle Formate und die Hinweise", () => {
    const berlin = buildExport("berlin")!;
    const entries = unzip(render(berlin, "zip"));
    expect([...entries.keys()].sort()).toEqual(
      [
        "LIESMICH.txt",
        "LIZENZEN.txt",
        "SOURCES.json",
        "wheelee-berlin-excel.csv",
        "wheelee-berlin.csv",
        "wheelee-berlin.geojson",
        "wheelee-berlin.xlsx",
      ].sort(),
    );
    expect(entries.get("LIESMICH.txt")!.toString()).toContain("Angaben ohne Gewähr");
    expect(JSON.parse(entries.get("SOURCES.json")!.toString())[0].license).toContain("Zero");
  });
});

describe("Dateinamen", () => {
  it("liest nur, was fileName selbst erzeugt", () => {
    for (const format of FORMATS) {
      for (const scope of ["deutschland", "koeln", "bad-homburg-v-d-hoehe"]) {
        expect(parseFileName(fileName(scope, format)), `${scope} ${format}`).toEqual({
          scope,
          format,
        });
      }
    }
  });

  it("weist alles andere ab", () => {
    for (const name of [
      "",
      "wheelee-.csv",
      "wheelee-../etc.csv",
      "wheelee-koeln.exe",
      "wheelee-koeln-excel.zip",
      "WHEELEE-koeln.csv",
      "koeln.csv",
      "wheelee-köln.csv",
    ]) {
      expect(parseFileName(name), name).toBeNull();
    }
  });
});
