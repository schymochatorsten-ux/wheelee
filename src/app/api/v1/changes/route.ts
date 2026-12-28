import { begin, envelope, preflight, problem, respond } from "@/lib/export/api";
import { readChanges } from "@/lib/export/state";
import { withLogging } from "@/lib/log";

/** Die Änderungsliste (ToDo 22.3): was sich je Stadt geändert hat. `limit` (höchstens 500), `since=JJJJ-MM-TT`. */
async function handler(request: Request) {
  const started = begin(request);
  if ("error" in started) return started.error;
  const { data } = started;

  const params = new URL(request.url).searchParams;
  const limit = Number(params.get("limit") ?? 100);
  if (!Number.isInteger(limit) || limit < 1 || limit > 500) {
    return problem(400, "limit erwartet eine ganze Zahl von 1 bis 500.");
  }
  const since = params.get("since");
  if (since !== null && !/^\d{4}-\d{2}-\d{2}$/u.test(since)) {
    return problem(400, "since erwartet ein Datum als JJJJ-MM-TT.");
  }

  const changes = readChanges(limit)
    .filter((row) => !since || row.changedOn >= since)
    .map((row) => ({
      date: row.changedOn,
      city: row.city,
      municipality: row.municipality,
      added: row.added,
      removed: row.removed,
      changed: row.changed,
    }));
  return respond(request, data, { meta: envelope(data), count: changes.length, changes });
}

export const GET = withLogging(handler);
export const OPTIONS = () => preflight();
