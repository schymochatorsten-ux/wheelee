import { downloadResponse } from "@/lib/export/response";
import { withLogging } from "@/lib/log";

/** Ein Bundesland: `/daten/land/wheelee-land-nw.csv` und die anderen Formate (ToDo 22.3). */
async function handler(request: Request, context: { params: Promise<{ datei: string }> }) {
  const { datei } = await context.params;
  return downloadResponse(request, datei, "land");
}

export const GET = withLogging(handler);
