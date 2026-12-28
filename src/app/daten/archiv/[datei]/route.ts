import { archiveResponse } from "@/lib/export/response";
import { withLogging } from "@/lib/log";

/** Ein älterer Stand: `/daten/archiv/wheelee-2026-12-28.geojson.gz` (ToDo 22.3). */
async function handler(request: Request, context: { params: Promise<{ datei: string }> }) {
  const { datei } = await context.params;
  return archiveResponse(request, datei);
}

export const GET = withLogging(handler);
