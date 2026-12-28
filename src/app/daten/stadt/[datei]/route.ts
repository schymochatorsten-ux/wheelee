import { downloadResponse } from "@/lib/export/response";
import { withLogging } from "@/lib/log";

/** Eine Stadt: `/daten/stadt/wheelee-koeln.csv` und die anderen Formate (ToDo 22.3). */
async function handler(request: Request, context: { params: Promise<{ datei: string }> }) {
  const { datei } = await context.params;
  return downloadResponse(request, datei, "stadt");
}

export const GET = withLogging(handler);
