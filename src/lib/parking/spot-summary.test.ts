import { afterEach, beforeEach, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { closeDb } from "@/lib/db/sqlite";
import { decideSpot, hideSpot } from "@/lib/db/spot-state";
import { hiddenSpotSummary, spotSummary } from "./spot-summary";
import { getAllSpots } from "./spots";

let folder: string;

beforeEach(() => {
  folder = fs.mkdtempSync(path.join(os.tmpdir(), "wheelee-spotsummary-"));
  process.env.WHEELEE_DB_PATH = path.join(folder, "test.sqlite");
  closeDb();
});

afterEach(() => {
  closeDb();
  delete process.env.WHEELEE_DB_PATH;
  fs.rmSync(folder, { recursive: true, force: true });
});

describe("spotSummary", () => {
  it("gibt null zurück, wenn der Bestand den Parkplatz nicht kennt", () => {
    // Daran hängt, dass Stimmen und Favoriten auf verschwundene Plätze in der
    // Liste bleiben, statt stillschweigend zu fehlen (ToDos 11.4, 11.5).
    expect(spotSummary("gibt-es-nicht-0000")).toBeNull();
  });
});

describe("hiddenSpotSummary (ToDo 8.14)", () => {
  /*
   * **Der Kern von 8.14:** Ausgeblendet und verschwunden liefern beide
   * `spotSummary === null`. Nur `hiddenSpotSummary` unterscheidet sie – und
   * nur damit nennt „Meine Bewertungen" den richtigen Grund.
   */
  it("nennt einen ausgeblendeten Platz mit Namen und Grund", () => {
    const spot = getAllSpots()[0];
    hideSpot(
      { spotId: spot.id, goneCount: 1, existsCount: 0, wasUnsicher: true },
      "votes",
    );

    expect(spotSummary(spot.id)).toBeNull();
    const hidden = hiddenSpotSummary(spot.id);
    expect(hidden?.reason).toBe("votes");
    expect(hidden?.district).toBe(spot.district);
    expect(hidden?.name).toBeTruthy();
  });

  it("unterscheidet die Entscheidung der Verwaltung", () => {
    const spot = getAllSpots()[0];
    decideSpot({ spotId: spot.id, goneCount: 0, existsCount: 0, wasUnsicher: false }, "hidden");
    expect(hiddenSpotSummary(spot.id)?.reason).toBe("admin");
  });

  it("gibt null für sichtbare und für unbekannte Plätze", () => {
    expect(hiddenSpotSummary(getAllSpots()[0].id)).toBeNull();
    // Unbekannt mit Ausblend-Zeile: Der Import hat ihn entfernt – das ist der
    // andere Fall, und er darf nicht als „ausgeblendet" erscheinen.
    hideSpot(
      { spotId: "gibt-es-nicht-0000", goneCount: 1, existsCount: 0, wasUnsicher: true },
      "votes",
    );
    expect(hiddenSpotSummary("gibt-es-nicht-0000")).toBeNull();
  });
});
