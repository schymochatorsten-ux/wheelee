import { downloadResponse } from "@/lib/export/response";
import { withLogging } from "@/lib/log";

/** Der Gesamtbestand: `/daten/wheelee-deutschland.geojson` und die anderen Formate (ToDo 22.3). */
async function handler(request: Request, context: { params: Promise<{ datei: string }> }) {
  const { datei } = await context.params;
  return downloadResponse(request, datei, "all");
}

export const GET = withLogging(handler);
