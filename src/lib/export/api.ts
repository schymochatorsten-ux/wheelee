import { createHash } from "node:crypto";
import { distanceMeters } from "../geo";
import { allow, clientKey, LIMITS, retryAfter } from "../rate-limit";
import { ALL, buildExport, type ExportData } from "./build";
import type { ExportRecord } from "./fields";
import { DATABASE_LICENSE, DISCLAIMER, OSM_NOTICE, TERMS_URL, DATA_URL } from "./notices";
import { stateOfCity, STATES } from "./states";
import { countDownload } from "./state";
import { ensureTracked } from "./response";

/**
 * Die Schnittstelle `/api/v1` (ToDo 22.3, Fassung 2): dieselben Daten wie die
 * Downloads, abfragbar. Nur lesend, ohne Schlüssel, ohne Konto.
 *
 * **Dieselben Regeln wie die Downloads, weil derselbe Bestand:** Der Lizenzfilter
 * (`policy.ts`) liegt vor allem, was hier antwortet – es gibt keinen Weg an
 * `buildExport` vorbei. Jede Antwort trägt Lizenz, Hinweis und Stand im Umschlag
 * (`meta`), weil ein JSON-Schnipsel weitergereicht wird, ohne dass jemand die
 * Seite sieht, von der es kam.
 *
 * **Stabilität:** `/api/v1` bleibt in seinen Feldern unverändert (Schema 1);
 * Neues kommt als zusätzliches Feld. Brechendes gäbe es nur unter `/api/v2`.
 */

export const MAX_LIMIT = 1000;
export const DEFAULT_LIMIT = 100;

const COMMON = {
  "Access-Control-Allow-Origin": "*",
  "X-Content-Type-Options": "nosniff",
} as const;

/** Der Umschlag, der in jeder Antwort steht. */
export function envelope(data: ExportData) {
  return {
    license: DATABASE_LICENSE,
    attribution: `${OSM_NOTICE} Je Eintrag gelten Quelle und Lizenz in den Feldern source, license, license_url und attribution.`,
    disclaimer: DISCLAIMER,
    terms: TERMS_URL,
    documentation: DATA_URL,
    schema_version: data.meta.schemaVersion,
    last_changed: data.meta.lastChanged,
    data_version: data.meta.dataVersion,
  };
}

export function problem(status: number, message: string, extra?: HeadersInit): Response {
  return Response.json(
    { error: message },
    { status, headers: { ...COMMON, "Cache-Control": "no-store", ...extra } },
  );
}

/**
 * Gemeinsamer Anfang jeder Abfrage: Drosselung, Nachführen der Änderungsliste,
 * Bestand. `null` in `data` heißt: das ist schon eine fertige Fehlerantwort.
 */
export function begin(request: Request): { data: ExportData } | { error: Response } {
  if (!allow(`api:${clientKey(request)}`, LIMITS.api)) {
    return {
      error: problem(
        429,
        "Zu viele Abfragen. Der Gesamtbestand liegt als Datei auf /daten.",
        retryAfter(LIMITS.api),
      ),
    };
  }
  ensureTracked();
  const data = buildExport(ALL);
  if (!data) return { error: problem(503, "Daten nicht verfügbar.") };
  return { data };
}

/**
 * Antwort mit `ETag` je Fassung und Abfrage; `304`, wenn sich nichts geändert hat.
 * Der Tag hängt an der Fassung der Daten und an der Adresse mit Abfrage.
 */
export function respond(request: Request, data: ExportData, payload: unknown): Response {
  const query = new URL(request.url);
  const tag = `"${data.meta.dataVersion}-${createHash("sha1")
    .update(`${query.pathname}?${query.searchParams.toString()}`)
    .digest("hex")
    .slice(0, 10)}"`;
  const headers: Record<string, string> = {
    ...COMMON,
    ETag: tag,
    "Last-Modified": new Date(`${data.meta.lastChanged}T00:00:00Z`).toUTCString(),
    "Cache-Control": "public, max-age=300",
  };
  const noneMatch = request.headers.get("if-none-match");
  if (
    noneMatch &&
    noneMatch.split(",").some((value) => value.trim().replace(/^W\//u, "") === tag)
  ) {
    return new Response(null, { status: 304, headers });
  }
  countDownload("api");
  return Response.json(payload, { headers });
}

/** Antwort auf einen Preflight (`OPTIONS`) für Browser-Anwendungen anderer Herkunft. */
export function preflight(): Response {
  return new Response(null, {
    status: 204,
    headers: {
      ...COMMON,
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "If-None-Match",
      "Access-Control-Max-Age": "86400",
    },
  });
}

/* ----------------------------------------------------------------- Abfragen */

const numberOf = (value: string | null): number | null => {
  if (value === null || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export interface SpotQuery {
  city: string | null;
  state: string | null;
  bbox: [number, number, number, number] | null;
  near: { lat: number; lng: number; radius: number } | null;
  limit: number;
  offset: number;
  geojson: boolean;
}

/** Die Abfrage prüfen; gibt eine Fehlermeldung statt einer Abfrage zurück, wenn etwas nicht stimmt. */
export function parseSpotQuery(params: URLSearchParams): SpotQuery | string {
  const state = params.get("state")?.toLowerCase() ?? null;
  if (state !== null && !(state in STATES)) {
    return `Unbekanntes Bundesland „${state}“. Erlaubt: ${Object.keys(STATES).join(", ")}.`;
  }

  let bbox: SpotQuery["bbox"] = null;
  const bboxText = params.get("bbox");
  if (bboxText !== null) {
    const parts = bboxText.split(",").map((part) => numberOf(part));
    if (
      parts.length !== 4 ||
      parts.some((part) => part === null) ||
      (parts[0] as number) < -180 ||
      (parts[2] as number) > 180 ||
      (parts[1] as number) < -90 ||
      (parts[3] as number) > 90 ||
      (parts[0] as number) > (parts[2] as number) ||
      (parts[1] as number) > (parts[3] as number)
    ) {
      return "bbox erwartet westen,süden,osten,norden als Dezimalgrad (Länge, Breite, Länge, Breite).";
    }
    bbox = parts as [number, number, number, number];
  }

  let near: SpotQuery["near"] = null;
  const nearText = params.get("near");
  if (nearText !== null) {
    const parts = nearText.split(",").map((part) => numberOf(part));
    const radius = numberOf(params.get("radius")) ?? 1000;
    if (
      parts.length !== 2 ||
      parts.some((part) => part === null) ||
      Math.abs(parts[0] as number) > 90 ||
      Math.abs(parts[1] as number) > 180 ||
      radius <= 0 ||
      radius > 50_000
    ) {
      return "near erwartet Breite,Länge; radius in Metern, höchstens 50000.";
    }
    near = { lat: parts[0] as number, lng: parts[1] as number, radius };
  }

  const limit = numberOf(params.get("limit")) ?? DEFAULT_LIMIT;
  const offset = numberOf(params.get("offset")) ?? 0;
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) {
    return `limit erwartet eine ganze Zahl von 1 bis ${MAX_LIMIT}.`;
  }
  if (!Number.isInteger(offset) || offset < 0) return "offset erwartet eine ganze Zahl ab 0.";

  const format = params.get("format") ?? "json";
  if (format !== "json" && format !== "geojson") return "format ist json oder geojson.";

  return {
    city: params.get("city"),
    state,
    bbox,
    near,
    limit,
    offset,
    geojson: format === "geojson",
  };
}

/** Die passenden Standorte, in fester Reihenfolge (Stadt, Bezeichnung) oder – bei `near` – nach Entfernung. */
export function selectSpots(
  data: ExportData,
  query: SpotQuery,
): { rows: (ExportRecord & { distance_m?: number })[]; total: number } {
  let rows: (ExportRecord & { distance_m?: number })[] = data.records.filter((record) => {
    if (query.city && record.city !== query.city) return false;
    if (query.state && stateOfCity(record.city) !== query.state) return false;
    if (query.bbox) {
      const [west, south, east, north] = query.bbox;
      if (record.lng < west || record.lng > east || record.lat < south || record.lat > north) {
        return false;
      }
    }
    return true;
  });

  if (query.near) {
    const { lat, lng, radius } = query.near;
    rows = rows
      .map((record) => ({
        ...record,
        distance_m: Math.round(distanceMeters({ lat, lng }, record)),
      }))
      .filter((record) => record.distance_m <= radius)
      .sort((a, b) => a.distance_m - b.distance_m);
  }
  return { rows: rows.slice(query.offset, query.offset + query.limit), total: rows.length };
}

/** Standorte nach Kennung, einmal je Fassung aufgebaut. */
const byId = new WeakMap<ExportData, Map<string, ExportRecord>>();
export function spotById(data: ExportData, id: string): ExportRecord | null {
  let index = byId.get(data);
  if (!index) {
    index = new Map(data.records.map((record) => [record.id, record]));
    byId.set(data, index);
  }
  return index.get(id) ?? null;
}

/** Als GeoJSON-Feature (RFC 7946), Koordinate `[Länge, Breite]`. */
export function toFeature(record: ExportRecord & { distance_m?: number }) {
  const { lat, lng, ...properties } = record;
  return {
    type: "Feature",
    id: record.id,
    geometry: {
      type: "Point",
      coordinates: [Math.round(lng * 1e6) / 1e6, Math.round(lat * 1e6) / 1e6],
    },
    properties,
  };
}

/** Städte und Länder im Bestand mit den Adressen ihrer Downloads. */
export function citySummaries(data: ExportData) {
  const byCity = new Map<
    string,
    {
      slug: string;
      name: string;
      state: string | null;
      spots: number;
      spaces: number;
      license: string;
      license_url: string | null;
      imported_at: string;
    }
  >();
  for (const record of data.records) {
    const entry = byCity.get(record.city);
    if (entry) {
      entry.spots += 1;
      entry.spaces += record.space_count;
    } else {
      byCity.set(record.city, {
        slug: record.city,
        name: record.municipality,
        state: stateOfCity(record.city),
        spots: 1,
        spaces: record.space_count,
        license: record.license,
        license_url: record.license_url,
        imported_at: record.imported_at,
      });
    }
  }
  return [...byCity.values()].sort((a, b) => a.name.localeCompare(b.name, "de"));
}

export function stateSummaries(data: ExportData) {
  return Object.entries(STATES).map(([code, name]) => ({
    code,
    name,
    scope: `land-${code}`,
    ...(() => {
      let spots = 0;
      for (const record of data.records) if (stateOfCity(record.city) === code) spots += 1;
      return { spots };
    })(),
  }));
}
