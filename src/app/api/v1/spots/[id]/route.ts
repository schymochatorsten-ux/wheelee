import { begin, envelope, preflight, problem, respond, spotById } from "@/lib/export/api";
import { withLogging } from "@/lib/log";

/** Ein Standort nach Kennung (ToDo 22.3). Gesperrte und ausgeblendete antworten wie unbekannte: 404. */
async function handler(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const started = begin(request);
  if ("error" in started) return started.error;
  const { data } = started;
  const record = spotById(data, id);
  if (!record) return problem(404, "Unbekannter Standort.");
  return respond(request, data, { meta: envelope(data), spot: record });
}

export const GET = withLogging(handler);
export const OPTIONS = () => preflight();
