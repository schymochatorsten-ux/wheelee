import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";
import { parseSpotQuery, selectSpots, spotById } from "./api";
import { ALL, buildExport } from "./build";
import { BLOCKED_CITIES } from "./policy";
import { openApiDocument } from "./openapi";
import { render } from "./render";
import { STATES, stateOfCity, stateOfScope } from "./states";
import { STATE_OF_CITY } from "./states.generated";

describe("Bundesländer (ToDo 22.3)", () => {
  it("kennt zu jeder ausgelieferten Stadt ein Land", () => {
    const all = buildExport(ALL)!;
    const without = [...new Set(all.records.map((record) => record.city))].filter(
      (slug) => stateOfCity(slug) === null,
    );
    expect(without).toEqual([]);
    for (const code of Object.values(STATE_OF_CITY)) expect(code in STATES).toBe(true);
  });

  it("liefert für ein Land nur dessen Städte – und nie eine gesperrte", () => {
    const data = buildExport("land-hb");
    expect(data).not.toBeNull();
    expect(data!.records.length).toBeGreaterThanOrEqual(0);
    for (const record of data!.records) expect(stateOfCity(record.city)).toBe("hb");
    // Bremen steht in Bremen, ist aber gesperrt.
    expect(data!.records.some((record) => record.city === "bremen")).toBe(false);

    const nrw = buildExport("land-nw")!;
    expect(nrw.records.length).toBeGreaterThan(1000);
    for (const record of nrw.records) {
      expect(stateOfCity(record.city)).toBe("nw");
      expect(Object.keys(BLOCKED_CITIES)).not.toContain(record.city);
    }
  });

  it("erkennt Länder-Gebiete nur mit bekanntem Kürzel", () => {
    expect(stateOfScope("land-nw")).toBe("nw");
    expect(stateOfScope("land-xx")).toBeNull();
    expect(stateOfScope("koeln")).toBeNull();
    expect(buildExport("land-xx")).toBeNull();
  });
});

describe("Weitere Formate", () => {
  const berlin = buildExport("berlin")!;

  it("NDJSON: eine Zeile je Standort, jede ein Feature mit Hinweisen", () => {
    const lines = render(berlin, "ndjson").toString("utf8").trimEnd().split("\n");
    expect(lines).toHaveLength(berlin.records.length);
    const first = JSON.parse(lines[0]);
    expect(first.type).toBe("Feature");
    expect(first.geometry.type).toBe("Point");
    expect(first.properties.license).toBeTruthy();
    expect(first.terms).toContain("nutzungsbedingungen");
    expect(first.disclaimer).toMatch(/ohne Gewähr/u);
  });

  it("GPX: Wegpunkte, Urheberangabe und Haftungshinweis in den Metadaten", () => {
    const xml = render(berlin, "gpx").toString("utf8");
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml.match(/<wpt /gu)).toHaveLength(berlin.records.length);
    expect(xml).toContain("<copyright");
    expect(xml).toContain("Angaben ohne Gewähr");
  });

  it("KML: Placemarks mit Länge vor Breite und erweiterten Daten", () => {
    const xml = render(berlin, "kml").toString("utf8");
    expect(xml.match(/<Placemark>/gu)).toHaveLength(berlin.records.length);
    const record = berlin.records[0];
    expect(xml).toContain(`<coordinates>${Math.round(record.lng * 1e6) / 1e6},`);
    expect(xml).toContain('<Data name="license">');
    expect(xml).toContain("Angaben ohne Gewähr");
  });

  it("GeoPackage: gültiges SQLite mit den Pflichttabellen, Punkten und Hinweisen", () => {
    const buffer = render(berlin, "gpkg");
    expect(buffer.subarray(0, 15).toString("ascii")).toBe("SQLite format 3");
    // Kopf: application_id (Byte 68) „GPKG“, user_version (Byte 60) 10300.
    expect(buffer.readUInt32BE(68)).toBe(0x47504b47);
    expect(buffer.readUInt32BE(60)).toBe(10300);

    const file = path.join(os.tmpdir(), `wheelee-gpkg-test-${process.pid}.gpkg`);
    fs.writeFileSync(file, buffer);
    const database = new DatabaseSync(file, { readOnly: true });
    try {
      const tables = (
        database.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as {
          name: string;
        }[]
      ).map((row) => row.name);
      expect(tables).toEqual(
        expect.arrayContaining([
          "gpkg_spatial_ref_sys",
          "gpkg_contents",
          "gpkg_geometry_columns",
          "standorte",
          "hinweise",
        ]),
      );
      const count = database.prepare("SELECT COUNT(*) AS n FROM standorte").get() as { n: number };
      expect(count.n).toBe(berlin.records.length);

      const row = database
        .prepare("SELECT geom, id, license FROM standorte ORDER BY fid LIMIT 1")
        .get() as {
        geom: Uint8Array;
        id: string;
        license: string;
      };
      const blob = Buffer.from(row.geom);
      expect(blob.subarray(0, 2).toString("ascii")).toBe("GP");
      expect(blob.readInt32LE(4)).toBe(4326);
      expect(blob.readUInt32LE(9)).toBe(1); // WKB Point
      expect(blob.readDoubleLE(13)).toBeCloseTo(berlin.records[0].lng, 9);
      expect(blob.readDoubleLE(21)).toBeCloseTo(berlin.records[0].lat, 9);
      expect(row.license).toBe(berlin.records[0].license);

      const notes = database.prepare("SELECT text FROM hinweise").all() as { text: string }[];
      expect(notes.some((note) => /ohne Gewähr/u.test(note.text))).toBe(true);
    } finally {
      database.close();
      fs.rmSync(file, { force: true });
    }
  });
});

describe("Abfragen der Schnittstelle", () => {
  const params = (query: string) => new URLSearchParams(query);

  it("prüft die Parameter und nennt, was falsch ist", () => {
    for (const bad of [
      "state=xx",
      "bbox=1,2,3",
      "bbox=10,50,5,51",
      "bbox=a,b,c,d",
      "near=50",
      "near=91,8",
      "near=50,8&radius=99999",
      "limit=0",
      "limit=1001",
      "limit=1.5",
      "offset=-1",
      "format=xml",
    ]) {
      expect(typeof parseSpotQuery(params(bad)), bad).toBe("string");
    }
    expect(typeof parseSpotQuery(params("city=koeln&limit=10&offset=5&format=geojson"))).toBe(
      "object",
    );
  });

  it("filtert nach Stadt, Land, Ausschnitt und Umkreis, und blättert", () => {
    const data = buildExport(ALL)!;
    const run = (query: string) => {
      const parsed = parseSpotQuery(params(query));
      if (typeof parsed === "string") throw new Error(parsed);
      return selectSpots(data, parsed);
    };

    const berlin = run("city=berlin&limit=1000");
    expect(berlin.rows.every((row) => row.city === "berlin")).toBe(true);
    expect(berlin.total).toBe(data.records.filter((record) => record.city === "berlin").length);

    const page = run("city=berlin&limit=3&offset=2");
    expect(page.rows.map((row) => row.id)).toEqual(berlin.rows.slice(2, 5).map((row) => row.id));

    const first = berlin.rows[0];
    const near = run(`near=${first.lat},${first.lng}&radius=200&limit=1000`);
    expect(near.rows[0].distance_m).toBeLessThanOrEqual(near.rows.at(-1)!.distance_m!);
    expect(near.rows.every((row) => row.distance_m! <= 200)).toBe(true);
    expect(near.rows.some((row) => row.id === first.id)).toBe(true);

    const box = run(
      `bbox=${first.lng - 0.01},${first.lat - 0.01},${first.lng + 0.01},${first.lat + 0.01}&limit=1000`,
    );
    expect(box.rows.some((row) => row.id === first.id)).toBe(true);

    const hb = run("state=hb&limit=1000");
    expect(hb.rows.every((row) => stateOfCity(row.city) === "hb")).toBe(true);
    expect(hb.rows.some((row) => row.city === "bremen")).toBe(false);
  });

  it("findet nur Standorte, die auch ausgeliefert werden", () => {
    const data = buildExport(ALL)!;
    expect(spotById(data, data.records[0].id)).not.toBeNull();
    expect(spotById(data, "bremen-gibt-es-nicht")).toBeNull();
  });
});

describe("OpenAPI-Beschreibung", () => {
  it("ist ein 3.1-Dokument und nennt jeden Pfad der Schnittstelle", () => {
    const doc = openApiDocument();
    expect(doc.openapi).toBe("3.1.0");
    expect(Object.keys(doc.paths).sort()).toEqual([
      "/api/v1",
      "/api/v1/changes",
      "/api/v1/cities",
      "/api/v1/spots",
      "/api/v1/spots/{id}",
    ]);
  });
});
