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
    await expect(page.getByText(/keine Schnittstelle/u)).toBeVisible();
    await expect(page.getByText(/Bottrop, Bremen, Mannheim/u)).toBeVisible();
  });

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
