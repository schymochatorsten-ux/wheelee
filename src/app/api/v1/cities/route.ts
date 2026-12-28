import {
  begin,
  citySummaries,
  envelope,
  preflight,
  respond,
  stateSummaries,
} from "@/lib/export/api";
import { withLogging } from "@/lib/log";

/** Städte und Bundesländer im Bestand, mit den Adressen ihrer Downloads (ToDo 22.3). */
async function handler(request: Request) {
  const started = begin(request);
  if ("error" in started) return started.error;
  const { data } = started;
  const cities = citySummaries(data).map((city) => ({
    ...city,
    downloads: {
      xlsx: `/daten/stadt/wheelee-${city.slug}.xlsx`,
      csv: `/daten/stadt/wheelee-${city.slug}.csv`,
      geojson: `/daten/stadt/wheelee-${city.slug}.geojson`,
    },
  }));
  const states = stateSummaries(data).map((state) => ({
    ...state,
    downloads: {
      xlsx: `/daten/land/wheelee-${state.scope}.xlsx`,
      csv: `/daten/land/wheelee-${state.scope}.csv`,
      geojson: `/daten/land/wheelee-${state.scope}.geojson`,
    },
  }));
  return respond(request, data, { meta: envelope(data), states, count: cities.length, cities });
}

export const GET = withLogging(handler);
export const OPTIONS = () => preflight();
