/**
 * Erzeugt `src/lib/export/states.generated.ts` – welche Stadt in welchem
 * Bundesland liegt (ToDo 22.3, Auswahl nach Bundesland in den Downloads).
 *
 *     npm run import:states
 *
 * **Warum erzeugt und nicht zur Laufzeit gelesen:** Die App läuft als Image, in
 * dem `data/` nicht liegt; die Seed-Dateien sind deshalb in TypeScript
 * eingebunden (`seeds.generated.ts`). Dasselbe gilt hier. Die Zuordnung kommt
 * aus demselben amtlichen Verzeichnis wie die Slugs (`german-cities.mts`), also
 * stimmen Slug und Land überein, auch bei gleichnamigen Gemeinden.
 *
 * Städte, die dort nicht stehen (etwa Stadtteile als eigener Seed), bleiben ohne
 * Land und fehlen in den Länder-Downloads, nicht im Gesamtbestand. Der Test
 * `states.test.ts` schlägt an, wenn ein Seed ohne Land bleibt.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { projectRoot } from "./config.mjs";
import { allMunicipalities } from "./german-cities.mjs";

const CODE: Record<string, string> = {
  "Baden-Württemberg": "bw",
  Bayern: "by",
  Berlin: "be",
  Brandenburg: "bb",
  Bremen: "hb",
  Hamburg: "hh",
  Hessen: "he",
  "Mecklenburg-Vorpommern": "mv",
  Niedersachsen: "ni",
  "Nordrhein-Westfalen": "nw",
  "Rheinland-Pfalz": "rp",
  Saarland: "sl",
  Sachsen: "sn",
  "Sachsen-Anhalt": "st",
  "Schleswig-Holstein": "sh",
  Thüringen: "th",
};

async function main() {
  const dataDir = path.join(projectRoot, "data");
  const files = (await fs.readdir(dataDir)).filter(
    (file) =>
      file.endsWith(".json") &&
      !/^_|\.(overrides|parsed|report|line-fixups|zusatz)\.|^geocode-cache|^frankfurt-pdf-liste/u.test(
        file,
      ),
  );

  const seedSlugs: string[] = [];
  for (const file of files) {
    const content = JSON.parse(await fs.readFile(path.join(dataDir, file), "utf8")) as {
      city?: { slug?: string };
      spots?: unknown[];
    };
    if (content.city?.slug && Array.isArray(content.spots)) seedSlugs.push(content.city.slug);
  }

  const stateOf = new Map(allMunicipalities.map((city) => [city.slug, city.state]));
  const mapping: Record<string, string> = {};
  const missing: string[] = [];
  for (const slug of seedSlugs.sort()) {
    const state = stateOf.get(slug);
    const code = state ? CODE[state] : undefined;
    if (code) mapping[slug] = code;
    else missing.push(slug);
  }

  const lines = [
    "// Automatisch erzeugt von `npm run import:states` – nicht von Hand ändern.",
    "// Quelle: amtliches Gemeindeverzeichnis (`data/_gemeinden.json`), Slugs wie im Import.",
    "",
    "/** Stadt-Slug → Kürzel des Bundeslands (`nw`, `by`, …). */",
    "export const STATE_OF_CITY: Readonly<Record<string, string>> = {",
    ...Object.entries(mapping).map(([slug, code]) => `  ${JSON.stringify(slug)}: "${code}",`),
    "};",
    "",
  ];
  const target = path.join(projectRoot, "src", "lib", "export", "states.generated.ts");
  await fs.writeFile(target, lines.join("\n"), "utf8");

  console.log(
    `${Object.keys(mapping).length} von ${seedSlugs.length} Seeds einem Land zugeordnet.`,
  );
  if (missing.length > 0) console.log(`Ohne Land: ${missing.join(", ")}`);
}

await main();
