import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createAccount } from "../db/accounts";
import { includeReportedSpots, setIncludeReportedSpots } from "../db/export-setting";
import { closeDb, db } from "../db/sqlite";
import { addUserSpot, decideUserSpot } from "../db/user-spots";
import { ALL, buildExport, resetExportCache } from "./build";
import { render } from "./render";

/**
 * Gemeldete Plätze in den Downloads (ToDo 22.3, Entscheidung Torsten 2026-12-28:
 * mitnehmen, mit Schalter). Gegen eine echte Datenbank: Der Schalter, die
 * Untergrenze des Datums und die Stimmen kommen aus ihr.
 */

let folder: string;

beforeEach(() => {
  folder = fs.mkdtempSync(path.join(os.tmpdir(), "wheelee-reported-"));
  process.env.WHEELEE_DB_PATH = path.join(folder, "test.sqlite");
  closeDb();
  resetExportCache();
});

afterEach(() => {
  closeDb();
  delete process.env.WHEELEE_DB_PATH;
  fs.rmSync(folder, { recursive: true, force: true });
});

function konto(): string {
  const account = createAccount("a@example.de", "ein gutes langes Passwort");
  if (!account) throw new Error("Konto konnte nicht angelegt werden");
  return account.id;
}

const EINGABE = {
  label: "Teststraße 12",
  street: "Teststraße",
  houseNumber: "12",
  note: "Name: Max Muster, Kennzeichen X-YZ 123",
  city: "berlin",
  lat: 52.52,
  lng: 13.4,
  spotCount: 2,
};

const reported = (scope = ALL) =>
  buildExport(scope)!.records.filter((record) => record.origin === "reported");

describe("gemeldete Plätze im Export", () => {
  it("nimmt sie mit Lizenz und Quelle auf, ohne Freitext, Konto und Stimmen", () => {
    const account = konto();
    const row = addUserSpot(account, EINGABE);

    const records = reported();
    expect(records).toHaveLength(1);
    const record = records[0];
    expect(record.id).toBe(`gemeldet-${row.id}`);
    expect(record.city).toBe("berlin");
    expect(record.certainty).toBe("reported");
    expect(record.license).toBe("Open Database License (ODbL)");
    expect(record.attribution).toMatch(/Nutzer:innen von wheelee\.de/u);
    expect(record.note).toBeNull();
    expect(record.modified).toBe(false);

    const text = JSON.stringify(buildExport(ALL)!.records);
    expect(text).not.toContain(account);
    expect(text).not.toContain("Kennzeichen");
    expect(text).not.toContain("Max Muster");
    expect(buildExport("berlin")!.sources.some((s) => /Nutzer:innen/u.test(s.attribution))).toBe(
      true,
    );
  });

  it("zeigt bestätigte als confirmed_by_users und lässt verworfene weg", () => {
    const account = konto();
    const a = addUserSpot(account, EINGABE);
    const b = addUserSpot(account, { ...EINGABE, label: "Zweite Straße 3", lat: 52.53 });
    decideUserSpot(a.id, "bestaetigt", account);
    decideUserSpot(b.id, "verworfen", account);

    const records = reported();
    expect(records).toHaveLength(1);
    expect(records[0].certainty).toBe("confirmed_by_users");
  });

  it("lässt sie weg, wenn der Schalter aus ist; Vorgabe ist an", () => {
    const account = konto();
    addUserSpot(account, EINGABE);
    expect(includeReportedSpots()).toBe(true);

    setIncludeReportedSpots(false, account);
    expect(includeReportedSpots()).toBe(false);
    expect(reported()).toHaveLength(0);

    setIncludeReportedSpots(true, account);
    expect(reported()).toHaveLength(1);
  });

  it("nimmt nichts auf, was vor der Zusage gemeldet wurde", () => {
    const account = konto();
    const row = addUserSpot(account, EINGABE);
    db()
      .prepare("UPDATE user_spot SET created_at = '2026-12-27T23:59:00.000Z' WHERE id = ?")
      .run(row.id);
    expect(reported()).toHaveLength(0);
  });

  it("nimmt nichts aus gesperrten oder unbekannten Städten auf", () => {
    const account = konto();
    addUserSpot(account, { ...EINGABE, city: "bremen" });
    addUserSpot(account, { ...EINGABE, label: "Anderswo 1", city: "gibt-es-nicht" });
    expect(reported()).toHaveLength(0);
  });

  it("entschärft feindliche Texte in jedem Format (Formel, Steuerzeichen, Markup)", () => {
    addUserSpot(konto(), {
      ...EINGABE,
      label: '=HYPERLINK("http://evil.example")\u0001 <b>&"x"</b>',
      street: "@Straße\u0007",
    });
    const data = buildExport(ALL)!;

    const csv = render(data, "csv")
      .toString("utf8")
      .split("\r\n")
      .find((line) => line.includes("evil.example"))!;
    expect(csv).toContain("\"'=HYPERLINK(");

    for (const format of ["gpx", "kml"] as const) {
      const xml = render(data, format).toString("utf8");
      expect(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/u.test(xml)).toBe(false);
      expect(xml).not.toContain("<b>&");
    }
    for (const line of render(data, "ndjson").toString("utf8").trim().split("\n")) JSON.parse(line);
    JSON.parse(render(data, "geojson").toString("utf8"));
    expect(render(data, "geojson").toString("utf8")).not.toContain("Kennzeichen");
  });

  it("gilt auch für Stadt und Land, nicht für fremde Gebiete", () => {
    addUserSpot(konto(), EINGABE);
    expect(reported("berlin")).toHaveLength(1);
    expect(reported("land-be")).toHaveLength(1);
    expect(reported("land-by")).toHaveLength(0);
  });
});
