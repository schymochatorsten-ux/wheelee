import { COLUMNS } from "./fields";
import { STATES } from "./states";
import { DISCLAIMER, TERMS_URL } from "./notices";

/**
 * Die Beschreibung der Schnittstelle nach OpenAPI 3.1 (ToDo 22.3), abrufbar unter
 * `/api/v1/openapi.json`. Wer ein Werkzeug darauf baut, kann daraus Clients
 * erzeugen. Ein Test hält sie mit den Routen zusammen: Jeder Pfad hier muss
 * antworten.
 */

const SPOT_PROPERTIES = Object.fromEntries(
  COLUMNS.map((column) => [
    column.key,
    column.kind === "integer"
      ? { type: "integer" }
      : column.kind === "coordinate"
        ? { type: "number" }
        : column.kind === "boolean"
          ? { type: "boolean" }
          : { type: ["string", "null"] },
  ]),
);

const META = {
  type: "object",
  description:
    "Lizenz, Quellenhinweis, Haftungshinweis, Nutzungsbedingungen, Stand und Fassung der Daten. Steht in jeder Antwort.",
  properties: {
    license: { type: "string" },
    attribution: { type: "string" },
    disclaimer: { type: "string" },
    terms: { type: "string", format: "uri" },
    documentation: { type: "string", format: "uri" },
    schema_version: { type: "integer" },
    last_changed: { type: "string", format: "date" },
    data_version: { type: "string" },
  },
};

const RESPONSES = {
  "200": { description: "Erfolg" },
  "304": { description: "Unverändert (If-None-Match)" },
  "400": { description: "Ungültige Abfrage" },
  "429": { description: "Zu viele Abfragen (Retry-After)" },
};

const query = (name: string, description: string, schema: object) => ({
  name,
  in: "query",
  required: false,
  description,
  schema,
});

export function openApiDocument() {
  return {
    openapi: "3.1.0",
    info: {
      title: "wheelee – Behindertenparkplätze",
      version: "1",
      summary: "Behindertenparkplätze in Deutschland, offen und ohne Schlüssel.",
      description: [
        "Nur lesend, ohne Konto und ohne Schlüssel. Die Daten stammen aus amtlichen Listen der Städte und aus OpenStreetMap; jeder Eintrag nennt Quelle, Lizenz und den Vermerk, den du mitführen musst (Felder `source`, `license`, `license_url`, `attribution`).",
        `Hinweis: ${DISCLAIMER}`,
        `Nutzungsbedingungen: ${TERMS_URL}`,
        "Die Felder von Version 1 werden nicht umbenannt oder entfernt; Neues kommt als zusätzliches Feld.",
      ].join("\n\n"),
      license: {
        name: "ODbL 1.0 (Zusammenstellung); je Eintrag die Lizenz der Quelle",
        url: "https://opendatacommons.org/licenses/odbl/1-0/",
      },
    },
    servers: [{ url: "https://wheelee.de" }],
    paths: {
      "/api/v1": {
        get: { summary: "Einstieg: Stand und Adressen", responses: RESPONSES },
      },
      "/api/v1/cities": {
        get: {
          summary: "Städte und Bundesländer mit den Adressen ihrer Downloads",
          responses: RESPONSES,
        },
      },
      "/api/v1/spots": {
        get: {
          summary: "Standorte abfragen",
          parameters: [
            query("city", "Kürzel der Stadt, wie in der Adresse `/parkplaetze/<kürzel>`", {
              type: "string",
            }),
            query("state", "Kürzel des Bundeslands", { type: "string", enum: Object.keys(STATES) }),
            query("bbox", "Ausschnitt `westen,süden,osten,norden` in Dezimalgrad", {
              type: "string",
              examples: ["8.5,50.0,8.8,50.2"],
            }),
            query("near", "Umkreissuche `Breite,Länge`; sortiert nach Entfernung (`distance_m`)", {
              type: "string",
              examples: ["50.11,8.68"],
            }),
            query("radius", "Radius in Metern für `near` (Vorgabe 1000, höchstens 50000)", {
              type: "number",
            }),
            query("limit", "Anzahl je Seite (Vorgabe 100, höchstens 1000)", { type: "integer" }),
            query(
              "offset",
              "Wie viele Treffer übersprungen werden (Blättern; `next` nennt die Adresse)",
              {
                type: "integer",
              },
            ),
            query("format", "`json` (Vorgabe) oder `geojson` (FeatureCollection)", {
              type: "string",
              enum: ["json", "geojson"],
            }),
          ],
          responses: RESPONSES,
        },
      },
      "/api/v1/spots/{id}": {
        get: {
          summary: "Ein Standort nach Kennung",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { ...RESPONSES, "404": { description: "Unbekannter Standort" } },
        },
      },
      "/api/v1/changes": {
        get: {
          summary: "Änderungsliste: was sich je Stadt geändert hat",
          parameters: [
            query("limit", "Höchstens 500", { type: "integer" }),
            query("since", "Nur Änderungen ab diesem Tag (JJJJ-MM-TT)", {
              type: "string",
              format: "date",
            }),
          ],
          responses: RESPONSES,
        },
      },
    },
    components: {
      schemas: {
        Meta: META,
        Spot: {
          type: "object",
          description: "Ein Standort. Eine Zeile je Standort, in allen Formaten dieselben Namen.",
          properties: SPOT_PROPERTIES,
        },
      },
    },
  };
}
