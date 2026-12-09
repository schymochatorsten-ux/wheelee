import { describe, expect, it } from "vitest";
import { jsonCompressed } from "./json-compressed";

/**
 * JSON-Antworten der Schnittstellen (ToDo 12.16, seit 2026-12-09 ohne eigenes
 * gzip).
 *
 * **Was hier wirklich geprüft wird:** dass die Antwort **nie selbst gepackt**
 * ist. Seit Next 16.5.1 packt Next die Antworten der Route-Handler und streicht
 * ein eigenes `Content-Encoding` – ein zweites gzip käme beim Browser als
 * Kauderwelsch an (Begründung in `json-compressed.ts`). Ob Next tatsächlich
 * packt, prüft kein Unit-Test; das zeigt nur die Messung am Produktionsbau.
 */

const anfrage = (accept?: string) =>
  new Request("http://wheelee.test/api/spots", {
    headers: accept === undefined ? {} : { "accept-encoding": accept },
  });

const grosseDaten = {
  spots: Array.from({ length: 200 }, (_, i) => ({ id: `koeln-${i}`, lat: 50.9, lng: 6.9 })),
};

describe("jsonCompressed", () => {
  it("packt nicht selbst, auch wenn der Aufrufer gzip annimmt", async () => {
    for (const accept of [undefined, "gzip", "gzip, deflate, br"]) {
      const antwort = jsonCompressed(anfrage(accept), grosseDaten);
      expect(antwort.headers.get("Content-Encoding")).toBeNull();
      expect(await antwort.json()).toEqual(grosseDaten);
    }
  });

  /*
   * Next packt nur für Aufrufer, die gzip annehmen – ein Zwischenspeicher muss
   * die beiden Fassungen also auseinanderhalten. `/api/spots` trägt
   * `Cache-Control: public`.
   */
  it("nennt Accept-Encoding als Unterscheidung", () => {
    expect(jsonCompressed(anfrage("gzip"), grosseDaten).headers.get("Vary")).toContain(
      "Accept-Encoding",
    );
  });

  it("reicht Status und Kopfzeilen des Aufrufers durch", () => {
    const antwort = jsonCompressed(anfrage("gzip"), grosseDaten, {
      status: 404,
      headers: { "Cache-Control": "no-store" },
    });
    expect(antwort.status).toBe(404);
    expect(antwort.headers.get("Cache-Control")).toBe("no-store");
    expect(antwort.headers.get("Content-Type")).toBe("application/json; charset=utf-8");
  });
});
