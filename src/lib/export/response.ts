import { buildExport, ALL } from "./build";
import { FORMAT_INFO, fileName, parseFileName, render } from "./render";
import { allow, clientKey, LIMITS, retryAfter } from "../rate-limit";

/**
 * Die Antwort für einen Download (ToDo 22.3), gemeinsam für den Gesamtbestand
 * (`/daten/<datei>`) und die Städte (`/daten/stadt/<datei>`).
 *
 * - **`ETag` und `Last-Modified` sagen, wann sich der Inhalt geändert hat** –
 *   nicht, wann die Datei zuletzt zusammengestellt wurde. Wer regelmäßig
 *   abruft, bekommt `304`, solange sich nichts geändert hat (Punkt 5a des
 *   Konzepts).
 * - **Unbekannte und gesperrte Städte antworten gleich: 404.** Dass Bremen
 *   oder Bottrop nicht zum Download stehen, steht auf `/daten`, nicht in einer
 *   Fehlermeldung, die man abfragen könnte.
 * - **Kein Cookie, keine Adresse im Protokoll.** Die Herkunft dient allein der
 *   Drosselung im Speicher (siehe `rate-limit.ts`).
 */

const NOT_FOUND = () => new Response("Nicht gefunden.", { status: 404 });

export function downloadResponse(request: Request, name: string, city: boolean): Response {
  const parsed = parseFileName(name);
  if (!parsed) return NOT_FOUND();
  // Der Gesamtbestand liegt unter /daten/, Städte unter /daten/stadt/.
  if (city === (parsed.scope === ALL)) return NOT_FOUND();

  if (!allow(`download:${clientKey(request)}`, LIMITS.download)) {
    return new Response("Zu viele Abrufe. Den Gesamtbestand gibt es in einer Datei: /daten", {
      status: 429,
      headers: retryAfter(LIMITS.download),
    });
  }

  const data = buildExport(parsed.scope);
  if (!data) return NOT_FOUND();

  const etag = `"${data.meta.dataVersion}-${parsed.format}"`;
  const lastModified = new Date(`${data.meta.lastChanged}T00:00:00Z`).toUTCString();
  const headers: Record<string, string> = {
    ETag: etag,
    "Last-Modified": lastModified,
    // Eine Stunde: Der Bestand ändert sich höchstens nachts; ein veralteter
    // Stand von einer Stunde ist hier unerheblich, und ein Zwischenspeicher
    // (Browser, Proxy) darf die Last abfangen.
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    "Access-Control-Allow-Origin": "*",
  };

  const noneMatch = request.headers.get("if-none-match");
  if (noneMatch && noneMatch.split(",").some((tag) => tag.trim().replace(/^W\//u, "") === etag)) {
    return new Response(null, { status: 304, headers });
  }

  const body = render(data, parsed.format);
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
