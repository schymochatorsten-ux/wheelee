import { expect, test } from "@playwright/test";
import { ansicht } from "./ansicht";

/**
 * Parkplatzdaten einer Stadt vorab laden (ToDo 16.1).
 *
 * Der erste Test läuft auch im Entwicklungsbetrieb (die Cache API gibt es
 * dort ebenfalls); der zweite braucht den Service Worker und überspringt sich
 * ohne ihn – siehe `offline.spec.ts`.
 */
async function openOfflineSection(page: import("@playwright/test").Page) {
  await page.goto("/");
  await ansicht(page, "Einstellungen");
  await expect(page.getByRole("heading", { name: "Ohne Netz" })).toBeVisible();
}

/**
 * Stadt eintippen und den Vorschlag antippen – seit 9.31 ist das der ganze
 * Weg: ein Feld, Vorschläge ab dem ersten Buchstaben, und der Vorschlag ist
 * der Knopf. Vorher waren es Suchfeld, Auswahlliste und „Vorab laden".
 */
async function stadtLaden(page: import("@playwright/test").Page, name: string, slug: string) {
  await page.getByRole("combobox", { name: "Stadt" }).fill(name);
  await page.getByTestId(`offline-vorschlag-${slug}`).click();
}

test("Stadt vorab laden, Größe und Alter sehen, wieder löschen", async ({ page }) => {
  await openOfflineSection(page);

  // Aus einem früheren Lauf könnte noch etwas liegen.
  await page.evaluate(() => caches.delete("wheelee-city"));
  await page.reload();
  await ansicht(page, "Einstellungen");
  await expect(page.getByText("Noch keine Stadt auf diesem Gerät gespeichert.")).toBeVisible();

  await stadtLaden(page, "Köln", "koeln");

  const entry = page.getByTestId("offline-koeln");
  await expect(entry).toBeVisible();
  await expect(entry).toContainText(/Standorte, \d+ KB belegt/);
  await expect(entry).toContainText("Stand der Daten:");
  await expect(entry).toContainText("Geladen am");
  await expect(page.getByText(/Zusammen belegt: \d+ KB/)).toBeVisible();

  await page.getByRole("button", { name: /Köln vom Gerät löschen/ }).click();
  await expect(page.getByText("Noch keine Stadt auf diesem Gerät gespeichert.")).toBeVisible();
  await expect(page.getByTestId("offline-message")).toContainText("gelöscht");
});

test("ohne Netz kommen auch ungesehene Ausschnitte aus den geladenen Daten", async ({
  page,
  context,
}) => {
  await page.goto("/");
  const active = await page
    .waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 8_000 })
    .then(() => true)
    .catch(() => false);
  test.skip(!active, "Kein Service Worker aktiv – vermutlich Entwicklungsbetrieb.");

  await openOfflineSection(page);
  await stadtLaden(page, "Köln", "koeln");
  await expect(page.getByTestId("offline-koeln")).toBeVisible();

  /*
   * **Verglichen werden die Standorte aus dem Bestand, nicht die gemeldeten**
   * (ToDo 12.22). Andere Testdateien laufen gleichzeitig und melden Plätze
   * mitten in Köln. Am 2026-12-10 fiel der Test einmal in vierzehn Läufen aus,
   * online 305 gegen offline 304; der Trace zeigt den Unterschied genau: eine
   * „Hinweisstraße …“ aus `unsicher.spec.ts`, gemeldet zwischen dem Vorabladen
   * (21:32:18,9) und der Online-Abfrage (21:32:19,2). Sie konnte im Stadtpaket
   * gar nicht stehen. Der Test prüft, dass offline dieselben Daten kommen wie
   * beim Laden – nicht, dass zwischendurch niemand etwas meldet.
   */
  const ausBestand = (spots: { id: string }[]) =>
    spots
      .filter((spot) => !spot.id.startsWith("gemeldet-"))
      .map((spot) => spot.id)
      .sort();

  // Ein Ausschnitt, den die Karte nie angefragt hat (Kommastellen gibt es sonst nirgends).
  const bbox = "6.9234567,50.9123457,6.9876543,50.9654321";
  const online = ausBestand(
    await page.evaluate(
      async (box) => (await (await fetch(`/api/spots?bbox=${box}&limit=2000`)).json()).spots,
      bbox,
    ),
  );
  expect(online.length).toBeGreaterThan(0);
  // Einen zweiten, anderen Ausschnitt nur offline abfragen.
  const bbox2 = "6.9234568,50.9123458,6.9876544,50.9654322";

  await context.setOffline(true);
  const offline = ausBestand(
    await page.evaluate(async (box) => {
      const response = await fetch(`/api/spots?bbox=${box}&limit=2000`);
      return (await response.json()).spots;
    }, bbox2),
  );
  const nearby = await page.evaluate(async () => {
    const response = await fetch("/api/spots?lat=50.94&lng=6.96&limit=5");
    return (await response.json()).spots.length as number;
  });
  await context.setOffline(false);

  expect(offline).toEqual(online);
  expect(nearby).toBe(5);

  await page.getByRole("button", { name: /Köln vom Gerät löschen/ }).click();
});
