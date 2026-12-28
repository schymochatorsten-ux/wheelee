import {
  begin,
  envelope,
  parseSpotQuery,
  preflight,
  problem,
  respond,
  selectSpots,
  toFeature,
} from "@/lib/export/api";
import { withLogging } from "@/lib/log";

/**
 * Standorte abfragen (ToDo 22.3): nach Stadt (`city`), Bundesland (`state`),
 * Ausschnitt (`bbox`) oder Umkreis (`near`, `radius`); `limit` und `offset`
 * blättern, `format=geojson` liefert ein FeatureCollection.
 */
async function handler(request: Request) {
  const started = begin(request);
  if ("error" in started) return started.error;
  const { data } = started;

  const query = parseSpotQuery(new URL(request.url).searchParams);
  if (typeof query === "string") return problem(400, query);

  const { rows, total } = selectSpots(data, query);
  const next =
    query.offset + query.limit < total
      ? (() => {
          const url = new URL(request.url);
          url.searchParams.set("offset", String(query.offset + query.limit));
          return `${url.pathname}${url.search}`;
        })()
      : null;
  const paging = { total, limit: query.limit, offset: query.offset, next };

  if (query.geojson) {
    return respond(request, data, {
      type: "FeatureCollection",
      ...envelope(data),
      ...paging,
      features: rows.map(toFeature),
    });
  }
  return respond(request, data, { meta: envelope(data), ...paging, spots: rows });
}

export const GET = withLogging(handler);
export const OPTIONS = () => preflight();
