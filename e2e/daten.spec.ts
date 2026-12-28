import { inflateRawSync } from "node:zlib";
import { expect, test } from "@playwright/test";
import { ansicht } from "./ansicht";

/**
 * Die Downloads (ToDo 22.3): was ausgeliefert wird, was **nicht**, und was in den
 * Kopfzeilen steht. Der Lizenzfilter ist die Stelle, an der eine Lizenzverletzung
 * entstünde; deshalb prüft ein Test hier die **ausgelieferte** Datei und nicht nur
 * die Funktion dahinter.
 */

const GESPERRT = ["bremen", "bottrop", "mannheim"];

test.describe("Downloads", () => {
  test("der Gesamtbestand als GeoJSON: Hinweise im Kopf, Lizenz je Eintrag, keine gesperrte Stadt", async ({
    request,
  }) => {
    const response = await request.get("/daten/wheelee-deutschland.geojson");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/geo+json");
    expect(response.headers()["content-disposition"]).toContain(
      'attachment; filename="wheelee-deutschland.geojson"',
    );
    expect(response.headers()["etag"]).toMatch(/^"[0-9a-f]{16}-geojson"$/u);
    expect(response.headers()["last-modified"]).toBeTruthy();

    const json = await response.json();
    expect(json.type).toBe("FeatureCollection");
    expect(json.features.length).toBe(json.count);
    expect(json.features.length).toBeGreaterThan(20_000);
    expect(json.last_changed).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
    expect(json.disclaimer).toContain("ohne Gewähr");
    expect(json.attribution).toContain("OpenStreetMap");

    const cities = new Set<string>();
    for (const feature of json.features) {
      const p = feature.properties;
      cities.add(p.city);
      expect(p.license, feature.id).toBeTruthy();
      expect(p.attribution, feature.id).toBeTruthy();
    }
    for (const slug of GESPERRT) expect(cities.has(slug), slug).toBe(false);
    expect(cities.has("berlin")).toBe(true);
  });

  test("eine Stadt: CSV mit Kopfzeile, Excel-CSV mit Markierung und Semikolon", async ({
    request,
  }) => {
    const csv = await request.get("/daten/stadt/wheelee-berlin.csv");
    expect(csv.status()).toBe(200);
    expect(csv.headers()["content-type"]).toContain("text/csv");
    const text = await csv.text();
    expect(text.startsWith("id,city,municipality,label")).toBe(true);

    const excel = await request.get("/daten/stadt/wheelee-berlin-excel.csv");
    const bytes = await excel.body();
    expect([...bytes.subarray(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
    expect(bytes.toString("utf8").slice(1).startsWith("id;city;municipality;label")).toBe(true);
  });

  test("XLSX und Paket sind gültige ZIP-Dateien", async ({ request }) => {
    for (const name of ["wheelee-berlin.xlsx", "wheelee-berlin.zip"]) {
      const response = await request.get(`/daten/stadt/${name}`);
      expect(response.status(), name).toBe(200);
      const bytes = await response.body();
      expect(bytes.subarray(0, 4).toString("hex"), name).toBe("504b0304");
      // Das erste lokale Verzeichnis lässt sich entpacken.
      const nameLength = bytes.readUInt16LE(26);
      const extra = bytes.readUInt16LE(28);
      const packed = bytes.readUInt32LE(18);
      const start = 30 + nameLength + extra;
      expect(inflateRawSync(bytes.subarray(start, start + packed)).length, name).toBe(
        bytes.readUInt32LE(22),
      );
    }
  });

  test("gesperrte, unbekannte und ungültige Adressen antworten 404", async ({ request }) => {
    for (const slug of GESPERRT) {
      expect((await request.get(`/daten/stadt/wheelee-${slug}.geojson`)).status(), slug).toBe(404);
    }
    for (const url of [
      "/daten/stadt/wheelee-gibt-es-nicht.csv",
      "/daten/stadt/wheelee-berlin.exe",
      "/daten/stadt/berlin.csv",
      // Stadt unter dem Pfad des Gesamtbestands und umgekehrt.
      "/daten/wheelee-berlin.csv",
      "/daten/stadt/wheelee-deutschland.csv",
    ]) {
      expect((await request.get(url)).status(), url).toBe(404);
    }
  });

  test("ein unveränderter Bestand antwortet auf If-None-Match mit 304", async ({ request }) => {
    const first = await request.get("/daten/stadt/wheelee-berlin.geojson");
    const etag = first.headers()["etag"];
    const again = await request.get("/daten/stadt/wheelee-berlin.geojson", {
      headers: { "If-None-Match": etag },
    });
    expect(again.status()).toBe(304);
  });

  test("die Seite /daten nennt Stand, Downloads, Lizenzpflichten und was fehlt", async ({
    page,
  }) => {
    await page.goto("/daten");
    await expect(
      page.getByRole("heading", { name: "Daten herunterladen", level: 1 }),
    ).toBeVisible();
    await expect(page.getByText(/Stand: \d{4}-\d{2}-\d{2}/u)).toBeVisible();
    await expect(page.getByTestId("download-xlsx")).toHaveAttribute(
      "href",
      "/daten/wheelee-deutschland.xlsx",
    );
    await expect(page.getByTestId("download-geojson")).toHaveAttribute(
      "href",
      "/daten/wheelee-deutschland.geojson",
    );
    await expect(page.getByText("Angaben ohne Gewähr", { exact: false }).first()).toBeVisible();
    // Was es nicht gibt, steht da – und wer fehlt.
    await expect(page.getByText(/Schreibschnittstelle gibt es nicht/u)).toBeVisible();
    await expect(page.getByText(/Bottrop, Bremen, Mannheim/u)).toBeVisible();
    await expect(page.getByTestId("land-nw-xlsx")).toHaveAttribute(
      "href",
      "/daten/land/wheelee-land-nw.xlsx",
    );
  });

  test("Bundesländer: eigener Pfad, nur bekannte Kürzel, nie unter dem Pfad der Städte", async ({
    request,
  }) => {
    const nrw = await request.get("/daten/land/wheelee-land-nw.csv");
    expect(nrw.status()).toBe(200);
    expect((await nrw.text()).split("\r\n").length).toBeGreaterThan(1000);
    for (const url of [
      "/daten/land/wheelee-land-xx.csv",
      "/daten/stadt/wheelee-land-nw.csv",
      "/daten/wheelee-land-nw.csv",
      "/daten/land/wheelee-koeln.csv",
    ]) {
      expect((await request.get(url)).status(), url).toBe(404);
    }
  });

  test("weitere Formate: NDJSON, GPX, KML, GeoPackage", async ({ request }) => {
    const ndjson = await (await request.get("/daten/stadt/wheelee-berlin.ndjson")).text();
    expect(JSON.parse(ndjson.split("\n")[0]).type).toBe("Feature");

    const gpx = await (await request.get("/daten/stadt/wheelee-berlin.gpx")).text();
    expect(gpx).toContain('<gpx version="1.1"');
    expect(gpx).toContain("Angaben ohne Gewähr");

    const kml = await (await request.get("/daten/stadt/wheelee-berlin.kml")).text();
    expect(kml).toContain("<kml ");
    expect(kml).toContain("<Placemark>");

    const gpkg = await request.get("/daten/stadt/wheelee-berlin.gpkg");
    expect(gpkg.status()).toBe(200);
    expect((await gpkg.body()).subarray(0, 15).toString("ascii")).toBe("SQLite format 3");
  });
});

test.describe("Schnittstelle /api/v1", () => {
  test("der Einstieg nennt Stand, Hinweise und die Adressen der Abfragen", async ({ request }) => {
    const response = await request.get("/api/v1");
    expect(response.status()).toBe(200);
    expect(response.headers()["access-control-allow-origin"]).toBe("*");
    const json = await response.json();
    expect(json.meta.disclaimer).toMatch(/ohne Gewähr/u);
    expect(json.meta.license).toContain("ODbL");
    expect(json.meta.last_changed).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
    expect(json.links.spots).toBe("/api/v1/spots");
  });

  test("Städte und Länder: keine gesperrte Stadt, sechzehn Länder", async ({ request }) => {
    const json = await (await request.get("/api/v1/cities")).json();
    const slugs = json.cities.map((city: { slug: string }) => city.slug);
    for (const blocked of GESPERRT) expect(slugs, blocked).not.toContain(blocked);
    expect(slugs).toContain("berlin");
    expect(json.states).toHaveLength(16);
  });

  test("Standorte: Filter, Blättern, GeoJSON und Fehlermeldungen", async ({ request }) => {
    const page = await (await request.get("/api/v1/spots?city=berlin&limit=2")).json();
    expect(page.spots).toHaveLength(2);
    expect(page.total).toBeGreaterThan(2);
    expect(page.next).toContain("offset=2");
    expect(page.spots[0].license).toBeTruthy();
    expect(page.spots[0].attribution).toBeTruthy();

    const geo = await (
      await request.get("/api/v1/spots?city=berlin&limit=1&format=geojson")
    ).json();
    expect(geo.type).toBe("FeatureCollection");
    expect(geo.features[0].geometry.coordinates).toHaveLength(2);
    expect(geo.disclaimer).toMatch(/ohne Gewähr/u);

    const one = await (await request.get(`/api/v1/spots/${page.spots[0].id}`)).json();
    expect(one.spot.id).toBe(page.spots[0].id);

    for (const blocked of GESPERRT) {
      const empty = await (await request.get(`/api/v1/spots?city=${blocked}`)).json();
      expect(empty.total, blocked).toBe(0);
    }
    expect((await request.get("/api/v1/spots/gibt-es-nicht")).status()).toBe(404);
    for (const bad of ["limit=0", "bbox=1,2", "state=xx", "format=xml"]) {
      expect((await request.get(`/api/v1/spots?${bad}`)).status(), bad).toBe(400);
    }
  });

  test("ETag, 304 und Preflight für Browser-Anwendungen", async ({ request }) => {
    const first = await request.get("/api/v1/spots?city=berlin&limit=1");
    const etag = first.headers()["etag"];
    expect(etag).toBeTruthy();
    const again = await request.get("/api/v1/spots?city=berlin&limit=1", {
      headers: { "If-None-Match": etag },
    });
    expect(again.status()).toBe(304);

    const preflight = await request.fetch("/api/v1/spots", { method: "OPTIONS" });
    expect(preflight.status()).toBe(204);
    expect(preflight.headers()["access-control-allow-methods"]).toContain("GET");
  });

  test("die OpenAPI-Beschreibung nennt nur Pfade, die antworten", async ({ request }) => {
    const doc = await (await request.get("/api/v1/openapi.json")).json();
    expect(doc.openapi).toBe("3.1.0");
    for (const route of Object.keys(doc.paths)) {
      const url = route.replace("{id}", "gibt-es-nicht");
      const status = (await request.get(url)).status();
      // 404 nur für den unbekannten Standort, alles andere antwortet.
      expect(status === 200 || (route.includes("{id}") && status === 404), route).toBe(true);
    }
  });

  test("die Änderungsliste antwortet, die Seite zeigt Liste und Archiv", async ({
    page,
    request,
  }) => {
    const json = await (await request.get("/api/v1/changes?limit=5")).json();
    expect(Array.isArray(json.changes)).toBe(true);
    expect((await request.get("/api/v1/changes?since=gestern")).status()).toBe(400);

    await page.goto("/daten/aenderungen");
    await expect(
      page.getByRole("heading", { name: "Änderungen und Archiv", level: 1 }),
    ).toBeVisible();
    const link = page.getByTestId("archive-list").getByRole("link").first();
    await expect(link).toHaveAttribute(
      "href",
      /\/daten\/archiv\/wheelee-\d{4}-\d{2}-\d{2}\.geojson\.gz$/u,
    );
    const archived = await request.get((await link.getAttribute("href")) as string);
    expect(archived.status()).toBe(200);
    expect((await archived.body()).subarray(0, 2).toString("hex")).toBe("1f8b");
    expect((await request.get("/daten/archiv/wheelee-2000-01-01.geojson.gz")).status()).toBe(404);
    expect((await request.get("/daten/archiv/test.sqlite")).status()).toBe(404);
  });
});

test.describe("Downloads (Rest)", () => {
  test("die Stadtseite bietet den Download an, wo es erlaubt ist, und sonst nicht", async ({
    page,
  }) => {
    await page.goto("/parkplaetze/berlin");
    await expect(page.getByTestId("city-download-xlsx")).toHaveAttribute(
      "href",
      "/daten/stadt/wheelee-berlin.xlsx",
    );
    await page.goto("/parkplaetze/bremen");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByTestId("city-download-xlsx")).toHaveCount(0);
  });

  test("die Einstellungen führen zu den Downloads", async ({ page }) => {
    await page.goto("/");
    await page.addStyleTag({ content: "nextjs-portal { pointer-events: none; }" });
    await ansicht(page, "Einstellungen");
    await expect(
      page
        .getByRole("navigation", { name: "Mehr" })
        .getByRole("link", { name: "Daten herunterladen" }),
    ).toHaveAttribute("href", "/daten");
  });
});
