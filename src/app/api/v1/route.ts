import { begin, envelope, preflight, respond } from "@/lib/export/api";
import { withLogging } from "@/lib/log";

/** Einstieg in die Schnittstelle: Stand und die Adressen der Abfragen (ToDo 22.3). */
async function handler(request: Request) {
  const started = begin(request);
  if ("error" in started) return started.error;
  const { data } = started;
  return respond(request, data, {
    meta: envelope(data),
    name: "wheelee – Behindertenparkplätze",
    version: 1,
    count: data.meta.count,
    spaces: data.meta.spaces,
    cities: data.meta.cities,
    links: {
      openapi: "/api/v1/openapi.json",
      cities: "/api/v1/cities",
      spots: "/api/v1/spots",
      spot: "/api/v1/spots/{id}",
      changes: "/api/v1/changes",
      downloads: "/daten",
    },
  });
}

export const GET = withLogging(handler);
export const OPTIONS = () => preflight();
