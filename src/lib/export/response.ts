import { buildExport, ALL } from "./build";
import { FORMAT_INFO, fileName, parseFileName, render } from "./render";
import { stateOfScope } from "./states";
import { countDownload, readArchive, trackExport } from "./state";
import { allow, clientKey, LIMITS, retryAfter } from "../rate-limit";

/**
 * Die Antwort für einen Download (ToDo 22.3): Gesamtbestand (`/daten/<datei>`),
 * Bundesland (`/daten/land/<datei>`), Stadt (`/daten/stadt/<datei>`) und Archiv
 * (`/daten/archiv/<datei>`).
 *
 * - **`ETag` und `Last-Modified` sagen, wann sich der Inhalt geändert hat** –
 *   nicht, wann die Datei zuletzt zusammengestellt wurde. Wer regelmäßig
 *   abruft, bekommt `304`, solange sich nichts geändert hat (Punkt 5a des
 *   Konzepts).
 * - **Unbekannte und gesperrte Städte antworten gleich: 404.** Dass Bremen
 *   oder Bottrop nicht zum Download stehen, steht auf `/daten`, nicht in einer
 *   Fehlermeldung, die man abfragen könnte.
 * - **Kein Cookie, keine Adresse im Protokoll.** Die Herkunft dient allein der
 *   Drosselung im Speicher (siehe `rate-limit.ts`); gezählt wird Tag und Art.
 */

export type DownloadKind = "all" | "land" | "stadt";

const NOT_FOUND = () => new Response("Nicht gefunden.", { status: 404 });

/** Gemeinsame Kopfzeilen: freigegeben für Browser-Anwendungen anderer, nur lesend. */
const COMMON = {
  "X-Content-Type-Options": "nosniff",
  "Access-Control-Allow-Origin": "*",
} as const;

/**
 * Den Gesamtbestand in die Änderungsliste eintragen, falls er sich geändert hat.
 * Fehler (etwa eine gesperrte Datenbank) dürfen keinen Download verhindern.
 */
export function ensureTracked(): void {
  try {
    const all = buildExport(ALL);
    if (all) trackExport(all);
  } catch {
    // siehe oben
  }
}

function throttled(request: Request): Response | null {
  if (allow(`download:${clientKey(request)}`, LIMITS.download)) return null;
  return new Response("Zu viele Abrufe. Den Gesamtbestand gibt es in einer Datei: /daten", {
    status: 429,
    headers: retryAfter(LIMITS.download),
  });
}

export function downloadResponse(request: Request, name: string, kind: DownloadKind): Response {
  const parsed = parseFileName(name);
  if (!parsed) return NOT_FOUND();

  const isAll = parsed.scope === ALL;
  const isState = stateOfScope(parsed.scope) !== null;
  // Jedes Gebiet liegt unter genau einem Pfad.
  if (kind === "all" ? !isAll : kind === "land" ? !isState : isAll || isState) return NOT_FOUND();

  const limited = throttled(request);
  if (limited) return limited;

  ensureTracked();
  const data = buildExport(parsed.scope);
  if (!data) return NOT_FOUND();

  const etag = `"${data.meta.dataVersion}-${parsed.format}"`;
  const lastModified = new Date(`${data.meta.lastChanged}T00:00:00Z`).toUTCString();
  const headers: Record<string, string> = {
    ...COMMON,
    ETag: etag,
    "Last-Modified": lastModified,
    // Eine Stunde: Der Bestand ändert sich höchstens nachts; ein veralteter
    // Stand von einer Stunde ist hier unerheblich, und ein Zwischenspeicher
    // (Browser, Proxy) darf die Last abfangen.
    "Cache-Control": "public, max-age=3600",
  };

  const noneMatch = request.headers.get("if-none-match");
  if (noneMatch && noneMatch.split(",").some((tag) => tag.trim().replace(/^W\//u, "") === etag)) {
    return new Response(null, { status: 304, headers });
  }

  const body = render(data, parsed.format);
  countDownload(parsed.format);
  return new Response(new Uint8Array(body), {
    status: 200,
    headers: {
      ...headers,
      "Content-Type": FORMAT_INFO[parsed.format].contentType,
      "Content-Length": String(body.length),
      "Content-Disposition": `attachment; filename="${fileName(parsed.scope, parsed.format)}"`,
    },
  });
}

/** Ein älterer Stand des Gesamtbestands: `wheelee-2026-12-28.geojson.gz`. */
export function archiveResponse(request: Request, name: string): Response {
  const limited = throttled(request);
  if (limited) return limited;
  const body = readArchive(name);
  if (!body) return NOT_FOUND();
  countDownload("archiv");
  return new Response(new Uint8Array(body), {
    status: 200,
    headers: {
      ...COMMON,
      // Ein archivierter Stand ändert sich nie.
      "Cache-Control": "public, max-age=86400, immutable",
      "Content-Type": "application/gzip",
      "Content-Length": String(body.length),
      "Content-Disposition": `attachment; filename="${name}"`,
    },
  });
}
