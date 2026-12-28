import { createHash } from "node:crypto";
import type { ParkingSpot } from "../types";
import { licenseUrlOf, requiresChangeNotice, splitSource } from "../parking/license";
import {
  getCities,
  hiddenSeedDecisions,
  seedSpotsForExport,
  type CityInfo,
} from "../parking/spots";
import { exportDecision, exportLicenseName } from "./policy";
import { STATES, stateOfCity, stateOfScope } from "./states";
import { SCHEMA_VERSION, type Certainty, type ExportRecord } from "./fields";

/**
 * Den ausgabefähigen Bestand zusammenstellen (ToDo 22.3).
 *
 * Aus denselben Seed-Dateien wie die Karte – nie älter als sie, kein zweiter
 * Bestand, der abweichen könnte. Dazu **der Lizenzfilter** (`policy.ts`) und das
 * Ausblenden von Plätzen, die gemeldet und von Hand oder durch Stimmen
 * entfernt wurden.
 *
 * **Nicht enthalten:** gemeldete Plätze (Freitexte mit möglichem Personenbezug,
 * Zusage erst seit 2026-12-28), Bewertungen, Konten, Rückmeldungen.
 */

/** Der Gesamtbestand heißt in Adressen und Dateinamen so. */
export const ALL = "deutschland";

export interface ExportMeta {
  /** `deutschland` oder der Stadt-Slug. */
  scope: string;
  /** Lesbarer Name des Gebiets. */
  title: string;
  schemaVersion: number;
  /** Wann diese Fassung zusammengestellt wurde. */
  generatedAt: string;
  /**
   * Wann sich der **Inhalt** zuletzt geändert hat (Tag). Nicht dasselbe wie
   * `generatedAt`: Ein Lauf ohne Änderung erzeugt kein neues Datum.
   */
  lastChanged: string;
  /** Kurzer Hash über den Inhalt; ändert er sich nicht, hat sich nichts geändert. */
  dataVersion: string;
  count: number;
  spaces: number;
  cities: number;
}

export interface SourceGroup {
  attribution: string;
  license: string;
  licenseUrl: string | null;
  sourceUrl: string | null;
  modified: boolean;
  cityCount: number;
  /** Die Städte der Quelle; bei großen Gruppen (OpenStreetMap) weggelassen. */
  cities: string[];
}

export interface ExportData {
  records: ExportRecord[];
  meta: ExportMeta;
  sources: SourceGroup[];
  /** Fertig erzeugte Dateien dieser Fassung, nach Format. */
  outputs: Map<string, Buffer>;
}

let cityIndex: Map<string, CityInfo> | null = null;
function cities(): Map<string, CityInfo> {
  cityIndex ??= new Map(getCities().map((city) => [city.slug, city]));
  return cityIndex;
}

/** Darf diese Stadt in die Downloads? (Auch für die Anzeige auf der Stadtseite.) */
export function isExportable(slug: string): boolean {
  const city = cities().get(slug);
  return city !== undefined && exportDecision(slug, city.license).allowed;
}

/** Namen der Städte, die auf der Karte stehen, aber nicht in den Downloads. */
export function excludedCityNames(): string[] {
  return [...cities().values()]
    .filter((city) => !exportDecision(city.slug, city.license).allowed)
    .map((city) => city.name)
    .sort((a, b) => a.localeCompare(b, "de"));
}

function certaintyOf(spot: ParkingSpot, city: CityInfo): Certainty {
  if (spot.unsicher) return "uncertain";
  switch (spot.confirmation) {
    case "bestaetigt":
      return "confirmed_by_osm";
    case "nur_osm":
      return "only_osm";
    case "nur_amtlich":
      return "official_only";
    default:
      return city.coverage === "official" ? "official" : "osm";
  }
}

function toRecord(spot: ParkingSpot, city: CityInfo, license: string): ExportRecord | null {
  // Ohne Koordinate lässt sich nichts weitergeben, was jemand auf eine Karte legen könnte.
  if (spot.lat === null || spot.lng === null) return null;
  const osm = city.coverage === "crowdsourced" || spot.confirmation === "nur_osm";
  return {
    id: spot.id,
    city: city.slug,
    municipality: city.name,
    label: spot.label,
    street: spot.street,
    house_number: spot.houseNumber,
    note: spot.note,
    district: spot.district || null,
    space_count: spot.spotCount,
    time_restriction: spot.timeRestriction,
    lat: spot.lat,
    lng: spot.lng,
    geo_accuracy: spot.geoAccuracy,
    origin: osm ? "osm" : "import",
    certainty: certaintyOf(spot, city),
    source: splitSource(spot.source).title,
    license,
    license_url: licenseUrlOf(license),
    attribution: city.attribution,
    source_url: city.sourceUrl ?? null,
    modified: requiresChangeNotice(license),
    imported_at: city.importedAt.slice(0, 10),
  };
}

function compare(a: ExportRecord, b: ExportRecord): number {
  if (a.city !== b.city) return a.city < b.city ? -1 : 1;
  if (a.label !== b.label) return a.label < b.label ? -1 : 1;
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

function sha(text: string, length: number): string {
  return createHash("sha256").update(text).digest("hex").slice(0, length);
}

const cache = new Map<string, ExportData>();
const MAX_ENTRIES = 40;

/**
 * Die Daten eines Gebiets, oder `null`, wenn es das nicht gibt oder die Stadt
 * nicht weitergegeben werden darf.
 *
 * **Zwischengespeichert je Gebiet und Stand der Ausblendungen.** Der Seed-Teil
 * ändert sich nur mit einem Neubau (dann beginnt der Prozess neu); der
 * Datenbankteil ist die Liste der ausgeblendeten Plätze – ändert sie sich,
 * ändert sich der Schlüssel, und die alte Fassung fällt irgendwann heraus.
 */
export function buildExport(scope: string): ExportData | null {
  const hidden = hiddenSeedDecisions();
  const fingerprint = sha(
    hidden
      .map((entry) => `${entry.spotId}@${entry.decidedAt}`)
      .sort()
      .join("|"),
    8,
  );
  const key = `${scope}|${fingerprint}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const index = cities();
  const all = scope === ALL;
  const state = stateOfScope(scope);
  // Ein Gebiet ist der Gesamtbestand, ein Bundesland oder eine einzelne, freigegebene Stadt.
  if (!all && !state && !isExportable(scope)) return null;
  const inScope = (city: string): boolean =>
    all || (state ? stateOfCity(city) === state : city === scope);

  const hiddenIds = new Set(hidden.map((entry) => entry.spotId));
  const records: ExportRecord[] = [];
  const included = new Set<string>();
  const groups = new Map<string, SourceGroup>();

  for (const spot of seedSpotsForExport()) {
    if (!inScope(spot.city)) continue;
    if (hiddenIds.has(spot.id)) continue;
    const city = index.get(spot.city);
    if (!city || !exportDecision(city.slug, city.license).allowed || !city.license) continue;

    const license = exportLicenseName(city.license);
    const record = toRecord(spot, city, license);
    if (!record) continue;
    records.push(record);
    included.add(city.slug);

    const groupKey = `${city.attribution}\u0000${license}\u0000${city.sourceUrl ?? ""}`;
    let group = groups.get(groupKey);
    if (!group) {
      group = {
        attribution: city.attribution,
        license,
        licenseUrl: licenseUrlOf(license),
        sourceUrl: city.sourceUrl ?? null,
        modified: record.modified,
        cityCount: 0,
        cities: [],
      };
      groups.set(groupKey, group);
    }
    if (!group.cities.includes(city.slug)) {
      group.cities.push(city.slug);
      group.cityCount += 1;
    }
  }
  records.sort(compare);

  // Das Datum der letzten Änderung: jüngster Import der beteiligten Städte oder
  // jüngste Ausblendung in ihnen.
  const dates = [...included].map((slug) => (index.get(slug) as CityInfo).importedAt.slice(0, 10));
  for (const entry of hidden) {
    if (included.has(entry.city) || (!all && inScope(entry.city))) {
      dates.push(entry.decidedAt.slice(0, 10));
    }
  }
  const lastChanged = dates.sort().at(-1) ?? "1970-01-01";

  const meta: ExportMeta = {
    scope,
    title: all ? "Deutschland" : state ? STATES[state] : (index.get(scope) as CityInfo).name,
    schemaVersion: SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),
    lastChanged,
    dataVersion: sha(`${SCHEMA_VERSION}\n${JSON.stringify(records)}`, 16),
    count: records.length,
    spaces: records.reduce((sum, record) => sum + record.space_count, 0),
    cities: included.size,
  };

  const sources = [...groups.values()]
    .map((group) => (group.cityCount > 50 ? { ...group, cities: [] } : group))
    .sort((a, b) => b.cityCount - a.cityCount || a.attribution.localeCompare(b.attribution, "de"));

  const data: ExportData = { records, meta, sources, outputs: new Map() };
  // Vom Gesamtbestand genügt die jüngste Fassung; die älteren wiegen mehrere Megabyte.
  if (all) {
    for (const oldKey of [...cache.keys()]) {
      if (oldKey.startsWith(`${ALL}|`)) cache.delete(oldKey);
    }
  }
  if (cache.size >= MAX_ENTRIES) {
    // Den ältesten Eintrag eines **Stadt**-Gebiets verwerfen; der Gesamtbestand bleibt.
    for (const oldKey of cache.keys()) {
      if (!oldKey.startsWith(`${ALL}|`)) {
        cache.delete(oldKey);
        break;
      }
    }
  }
  cache.set(key, data);
  return data;
}

/** Nur für Tests: den Zwischenspeicher leeren. */
export function resetExportCache(): void {
  cache.clear();
}
