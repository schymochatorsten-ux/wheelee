import { STATE_OF_CITY } from "./states.generated";

/**
 * Die Bundesländer für die Auswahl in den Downloads (ToDo 22.3).
 *
 * Die Kürzel sind dieselben wie in den Slugs gleichnamiger Gemeinden
 * (`german-cities.mts`). Die Zuordnung Stadt → Land steht in
 * `states.generated.ts` (`npm run import:states`).
 */
export const STATES: Readonly<Record<string, string>> = {
  bw: "Baden-Württemberg",
  by: "Bayern",
  be: "Berlin",
  bb: "Brandenburg",
  hb: "Bremen",
  hh: "Hamburg",
  he: "Hessen",
  mv: "Mecklenburg-Vorpommern",
  ni: "Niedersachsen",
  nw: "Nordrhein-Westfalen",
  rp: "Rheinland-Pfalz",
  sl: "Saarland",
  sn: "Sachsen",
  st: "Sachsen-Anhalt",
  sh: "Schleswig-Holstein",
  th: "Thüringen",
};

/** Das Gebiet „Bundesland“ heißt in Adressen und Dateinamen `land-<kürzel>`. */
export const LAND_PREFIX = "land-";

/** Das Kürzel, wenn dies ein Länder-Gebiet ist (`land-nw` → `nw`), sonst `null`. */
export function stateOfScope(scope: string): string | null {
  if (!scope.startsWith(LAND_PREFIX)) return null;
  const code = scope.slice(LAND_PREFIX.length);
  return code in STATES ? code : null;
}

/** In welchem Land liegt die Stadt? `null`, wenn die Zuordnung fehlt. */
export function stateOfCity(slug: string): string | null {
  return STATE_OF_CITY[slug] ?? null;
}
