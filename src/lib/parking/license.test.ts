import { describe, expect, it } from "vitest";
import {
  attributionOf,
  licenseOf,
  licenseUrlOf,
  requiresChangeNotice,
  splitSource,
} from "./license";

/**
 * Die geprüften Fälle stammen aus echten Seed-Dateien des Bestands, nicht aus
 * Erfundenem – einschließlich der Kölner Angabe, bei der GovData keine Lizenz
 * führt.
 */
describe("splitSource", () => {
  it("trennt Titel und Lizenz", () => {
    expect(
      splitSource("Behindertenstellplätze – Hamburg (Datenlizenz Deutschland – Zero 2.0)"),
    ).toEqual({
      title: "Behindertenstellplätze – Hamburg",
      license: "Datenlizenz Deutschland – Zero 2.0",
    });
  });

  it("erkennt OpenStreetMap", () => {
    expect(splitSource("OpenStreetMap-Mitwirkende (ODbL)")).toEqual({
      title: "OpenStreetMap-Mitwirkende",
      license: "ODbL",
    });
  });

  it('wertet „nicht angegeben" als fehlende Lizenz, nicht als Lizenznamen', () => {
    expect(splitSource("Behindertenparkplätze in Köln – Köln (nicht angegeben)")).toEqual({
      title: "Behindertenparkplätze in Köln – Köln",
      license: null,
    });
  });

  it("lässt eine Angabe ohne Klammer unverändert", () => {
    expect(splitSource("Stadt Musterstadt, Straßenverkehrsbehörde")).toEqual({
      title: "Stadt Musterstadt, Straßenverkehrsbehörde",
      license: null,
    });
  });

  it("greift nur die letzte Klammer, nicht eine im Titel", () => {
    expect(splitSource("Parken (Behinderte) – Musterstadt (CC BY 4.0)")).toEqual({
      title: "Parken (Behinderte) – Musterstadt",
      license: "CC BY 4.0",
    });
  });
});

describe("licenseOf", () => {
  it("bevorzugt das eigene Feld vor der eingebetteten Angabe", () => {
    expect(licenseOf({ source: "Titel (ODbL)", license: "CC BY 4.0" })).toBe("CC BY 4.0");
  });

  it("fällt auf die Quellenangabe zurück, wenn das Feld fehlt", () => {
    expect(licenseOf({ source: "Titel (ODbL)" })).toBe("ODbL");
  });

  it("behandelt ein leeres Feld wie ein fehlendes", () => {
    expect(licenseOf({ source: "Titel (ODbL)", license: "nicht angegeben" })).toBe("ODbL");
  });

  it("gibt null zurück, wenn nirgends eine Lizenz steht", () => {
    expect(licenseOf({ source: "Titel", license: null })).toBeNull();
  });
});

describe("attributionOf", () => {
  it("setzt Titel und Lizenz wieder zusammen", () => {
    expect(attributionOf({ source: "OpenStreetMap-Mitwirkende (ODbL)" })).toBe(
      "OpenStreetMap-Mitwirkende (ODbL)",
    );
  });

  it("nennt nur den Titel, wenn keine Lizenz bekannt ist", () => {
    expect(
      attributionOf({ source: "Behindertenparkplätze in Köln – Köln (nicht angegeben)" }),
    ).toBe("Behindertenparkplätze in Köln – Köln");
  });

  it("nimmt den verlangten Quellenvermerk wörtlich auf (ToDo 10.27)", () => {
    expect(
      attributionOf({
        source: "Behindertenparkplätze in Freiburg i. Br. – Freiburg im Breisgau (nicht angegeben)",
        license: "Datenlizenz Deutschland – Namensnennung – Version 2.0",
        sourceNote: "Datengrundlage: Stadt Freiburg, www.freiburg.de",
      }),
    ).toBe(
      "Behindertenparkplätze in Freiburg i. Br. – Freiburg im Breisgau – Datengrundlage: Stadt Freiburg, www.freiburg.de – Daten von wheelee.de bearbeitet (Datenlizenz Deutschland – Namensnennung – Version 2.0)",
    );
  });

  it("endet immer mit der Lizenz, weil die Quellenseite sie dort abschneidet (ToDo 22.5)", () => {
    const attribution = attributionOf({
      source: "Parken – Musterstadt (CC BY 4.0)",
      license: "Creative Commons Namensnennung 4.0 International",
    });
    expect(attribution.endsWith(" (Creative Commons Namensnennung 4.0 International)")).toBe(true);
    expect(attribution).toContain("Daten von wheelee.de bearbeitet");
  });
});

describe("requiresChangeNotice (ToDo 22.5)", () => {
  it("verlangt den Hinweis bei Lizenzen mit Namensnennung", () => {
    expect(requiresChangeNotice("Datenlizenz Deutschland – Namensnennung – Version 2.0")).toBe(
      true,
    );
    expect(requiresChangeNotice("Creative Commons Namensnennung 4.0 International")).toBe(true);
    expect(requiresChangeNotice("Creative Commons Namensnennung 4.0 (CC BY 4.0)")).toBe(true);
  });

  it("verlangt ihn nicht, wo die Lizenz keine Bedingung stellt", () => {
    expect(requiresChangeNotice("Datenlizenz Deutschland – Zero – Version 2.0")).toBe(false);
    expect(requiresChangeNotice("Creative Commons Zero (CC0)")).toBe(false);
    expect(requiresChangeNotice("Open Database License (ODbL)")).toBe(false);
    expect(requiresChangeNotice(null)).toBe(false);
  });
});

describe("licenseUrlOf", () => {
  it("verweist bei dl-de/by auf den Lizenztext, den die Lizenz verlangt", () => {
    expect(licenseUrlOf("Datenlizenz Deutschland – Namensnennung – Version 2.0")).toBe(
      "https://www.govdata.de/dl-de/by-2-0",
    );
  });

  it("rät bei unbekannten Lizenzen keinen Link", () => {
    expect(licenseUrlOf("Eigene Nutzungsbedingungen")).toBeNull();
    expect(licenseUrlOf(null)).toBeNull();
  });
});
