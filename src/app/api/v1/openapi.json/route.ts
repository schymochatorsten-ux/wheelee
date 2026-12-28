import { openApiDocument } from "@/lib/export/openapi";
import { preflight } from "@/lib/export/api";

/** Die Beschreibung der Schnittstelle nach OpenAPI 3.1 (ToDo 22.3). */
export function GET() {
  return Response.json(openApiDocument(), {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export const OPTIONS = () => preflight();
