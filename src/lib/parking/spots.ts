import type { ParkingSpot, ParkingSpotWithDistance } from "../types";
import { sortByDistance, type LatLng } from "../geo";
import { attributionOf, licenseOf } from "./license";
import { confirmationOf, osmOnlySpots } from "./confirmation";
import { cellKey, cellSize } from "./grid";
import { seeds } from "./seeds.generated";
import { hiddenSpotIds, spotDecisions } from "../db/spot-state";
import { visibleUserSpots } from "../db/user-spots";

/**
 * Zugriff auf die Parkplatzdaten.
 *
 * Aktuell liest die App die versionierten Seed-Dateien des Imports. Die
 * Funktionen hier sind die einzige Stelle, die das weiß – wenn die Daten später
 * aus einer Datenbank kommen, ändert sich nur dieses Modul.
 */

export interface SeedFile {
  city: { slug: string; name: string; center: { lat: number; lng: number } };
  source: string;
  /** Lizenz der Quelle. Fehlt bei Dateien, die vor 2026-10-10 erzeugt wurden. */
  license?: string | null;
  /** Quellenvermerk im Wortlaut des Bereitstellers (ToDo 10.27), nur wo er einen verlangt. */
  sourceNote?: string | null;
  /** Verweis auf den Datensatz (Metadaten oder Dienst), wo die Lizenz ihn verlangt. */
  sourceUrl?: string | null;
  generatedAt: string;
  spots: ParkingSpot[];
}

export interface CityInfo {
  slug: string;
  name: string;
  /** Kartenmittelpunkt, wenn kein Nutzerstandort vorliegt. */
  center: { lat: number; lng: number };
  /**
   * Titel und Lizenz zusammengesetzt, wie sie in der Attribution steht. Die
   * rohe Quellenangabe steht bewusst nicht mehr hier: Sie steckt in der
   * Attribution schon drin und wurde für 648 Städte doppelt ins erste HTML
   * geschrieben (ToDo 19.9).
   */
  attribution: string;
  /** Lizenz im Klartext, `null` wenn die Quelle keine nennt. */
  license: string | null;
  /**
   * Verweis auf den Datensatz, nur bei amtlichen Quellen, deren Lizenz ihn
   * verlangt (ToDo 10.27). Fehlt sonst ganz, damit er nicht für jede Stadt
   * ins erste HTML geschrieben wird (vgl. 19.9).
   */
  sourceUrl?: string;
  /** Tag des Imports (ISO), damit niemand veraltete Daten für aktuell hält. */
  importedAt: string;
  /** Anzahl der Standorte dieser Stadt. */
  spotCount: number;
  /** Summe der Stellplätze, nicht nur der Standorte. */
  spaceCount: number;
  /**
   * Stammt die Liste von der Stadtverwaltung (vollständig) oder aus
   * OpenStreetMap (unvollständig)? Das muss die Oberfläche sagen können.
   */
  coverage: "official" | "crowdsourced";
}

export function getCities(): CityInfo[] {
  return seeds.map(({ seed, coverage }) => ({
    ...seed.city,
    attribution: attributionOf(seed),
    license: licenseOf(seed),
    ...(seed.sourceUrl ? { sourceUrl: seed.sourceUrl } : {}),
    importedAt: seed.generatedAt,
    spotCount: seed.spots.length,
    spaceCount: seed.spots.reduce((sum, spot) => sum + spot.spotCount, 0),
    coverage,
  }));
}

/** Die Stadt, auf die die Karte ohne Standort zentriert. */
export function getDefaultCity(): CityInfo {
  return getCities()[0];
}

/** Alle Parkplätze aller Städte, inklusive der nicht verorteten. */
export function getAllSpots(): ParkingSpot[] {
  return seeds.flatMap(({ seed }) => seed.spots);
}

/**
 * Alle Parkplätze, einmal je Prozess aufgebaut.
 *
 * `getAllSpots()` baut bei jedem Aufruf ein neues Array aus 187 Seed-Dateien
 * zusammen; für eine API, die pro Kartenbewegung antwortet, wäre das Verschwendung.
 *
 * **Hier wird auch das Ergebnis des Kreuzvergleichs angehängt** (ToDo 3.7).
 * Einmal beim Aufbau und nicht je Anfrage: Es ist ein Nachschlagen in einer
 * Map, aber bei 18.072 Standorten und einer Antwort je Kartenbewegung zählt
 * das. Die Seed-Dateien bleiben unberührt – `confirmation` ist kein Datum der
 * Quelle, sondern das Ergebnis einer Prüfung.
 */
let cached: ParkingSpot[] | null = null;

/**
 * Der statische Teil: Seed-Dateien plus Kreuzvergleich. Einmal je Prozess.
 *
 * **Was hier nicht hineingehört, ist alles aus der Datenbank** – gemeldete und
 * ausgeblendete Plätze. Die ändern sich im Betrieb, und ein Zwischenstand, der
 * sie enthielte, wäre bis zum nächsten Neustart falsch.
 */
function seedSpots(): ParkingSpot[] {
  cached ??= [
    ...getAllSpots().map((spot) => {
      const confirmation = confirmationOf(spot.id);
      return confirmation ? { ...spot, confirmation } : spot;
    }),
    // Nur in OpenStreetMap (ToDo 3.11): ergänzt, mit Kennzeichnung "nur_osm".
    ...osmOnlySpots().map((spot): ParkingSpot => ({
      id: spot.id,
      city: spot.city,
      label: spot.label,
      street: null,
      houseNumber: null,
      note: null,
      timeRestriction: null,
      district: "",
      spotCount: 1,
      lat: spot.lat,
      lng: spot.lng,
      geoAccuracy: "house",
      source: "OpenStreetMap",
      confirmation: "nur_osm",
    })),
  ];
  return cached;
}

/**
 * Der Bestand, wie die App ihn zeigt: Seed-Dateien **plus** gemeldete Plätze,
 * **minus** die ausgeblendeten (ToDo 8.11).
 *
 * **Warum der Datenbankteil nicht zwischengespeichert wird.** Er ist klein –
 * ein paar gemeldete Plätze, ein paar ausgeblendete – und er ändert sich,
 * während die App läuft. Ein Zwischenstand müsste bei jeder Stimme verworfen
 * werden; das wäre ein zweiter Mechanismus, der bei jedem Vergessen eine
 * falsche Karte ergibt.
 *
 * **Gemessen, nicht angenommen** (2026-11-13): `spotsInBounds` über den ganzen
 * Kölner Ausschnitt (479 Standorte im Ergebnis, Durchlauf über den gesamten
 * Bestand) braucht **1,4 ms** – samt den beiden Abfragen und dem Aufbau der
 * Liste. Zum Vergleich: Das gzip der Antwort allein wog 2,5 ms (12.16). Der
 * Zwischenspeicher für den **Seed-Teil** bleibt trotzdem, denn er spart das
 * Zusammensetzen von 187 Dateien.
 *
 * **Fehlt die Datenbank, gilt nur der Bestand aus den Dateien.** Kein Fehler,
 * sondern die einzige vertretbare Antwort: Eine Karte ohne gemeldete Plätze
 * ist unvollständig, eine Karte, die wegen der Datenbank gar nicht erscheint,
 * ist nutzlos. Dieselbe Richtung wie bei `validate` – nur dass dort das
 * Fehlen **benannt** wird, weil es ein Bericht ist.
 */
function allSpots(): ParkingSpot[] {
  let hidden: Set<string>;
  try {
    hidden = hiddenSpotIds();
  } catch {
    return withUserSpots();
  }

  const alle = withUserSpots();
  return hidden.size === 0 ? alle : alle.filter((spot) => !hidden.has(spot.id));
}

/**
 * Der Seed-Bestand für den Export (ToDo 22.3): Importe und „nur OSM“, **ohne**
 * gemeldete Plätze und **ohne** das Ausblenden – das tut der Export selbst, weil
 * er den Zeitpunkt der Entscheidung für das Änderungsdatum braucht.
 *
 * Gemeldete Plätze fehlen mit Absicht: Ihre Freitexte können Personenbezug
 * haben, und die Zusage zur Weitergabe gilt erst seit dem 2026-12-28.
 */
export function seedSpotsForExport(): ParkingSpot[] {
  return seedSpots();
}

let seedCityById: Map<string, string> | null = null;

/**
 * Welche Seed-Plätze ausgeblendet sind, mit Stadt und Zeitpunkt der
 * Entscheidung. Ohne Datenbank: leer (wie `allSpots`).
 */
export function hiddenSeedDecisions(): { spotId: string; city: string; decidedAt: string }[] {
  let decisions;
  try {
    decisions = spotDecisions("hidden");
  } catch {
    return [];
  }
  seedCityById ??= new Map(seedSpots().map((spot) => [spot.id, spot.city]));
  const known = seedCityById;
  return decisions.flatMap((decision) => {
    const city = known.get(decision.spotId);
    return city ? [{ spotId: decision.spotId, city, decidedAt: decision.decidedAt }] : [];
  });
}

/** Seed-Bestand plus gemeldete Plätze, **ohne** das Ausblenden anzuwenden. */
function withUserSpots(): ParkingSpot[] {
  const base = seedSpots();
  try {
    return [...base, ...visibleUserSpots()];
  } catch {
    // Keine Datenbank erreichbar (Test, Skript, erster Start).
    return base;
  }
}

/**
 * Ein Parkplatz über seine ID – **auch wenn er ausgeblendet ist** (ToDo 8.11).
 *
 * Gebraucht von der Moderation und der Verwaltung. Beide müssen über einen
 * Platz entscheiden, der gerade nicht sichtbar ist: `spotById` findet ihn
 * nicht, und ohne den Standort wäre nicht zu erkennen, welche der beiden
 * Schwellen für ihn gilt – und ein zurückgezogene Stimme könnte ihn nicht
 * zurückholen.
 */
export function spotByIdAny(id: string): ParkingSpot | null {
  return withUserSpots().find((spot) => spot.id === id) ?? null;
}

export interface Bounds {
  minLat: number;
  minLng: number;
  maxLat: number;
  maxLng: number;
}

/**
 * Parkplätze im Kartenausschnitt (ToDo 5.4).
 *
 * Der Grund ist handfest: Alle Standorte in die Seite zu schreiben ergab
 * **6,3 MB HTML**. Im Mobilfunknetz ist das kein Ladeverhalten, das man
 * jemandem zumuten kann, der gerade einen Parkplatz sucht – und mit jeder
 * weiteren Ausbaustufe würde es schlimmer.
 *
 * `limit` ist eine Notbremse gegen einen weit herausgezoomten Ausschnitt. Wird
 * sie erreicht, sagt das Ergebnis es – die Oberfläche kann dann zum
 * Hineinzoomen auffordern, statt stillschweigend die Hälfte zu verschweigen.
 */
export function spotsInBounds(
  bounds: Bounds,
  limit = 2_000,
): { spots: ParkingSpot[]; truncated: boolean; total: number } {
  const found: ParkingSpot[] = [];
  let total = 0;

  for (const spot of allSpots()) {
    if (spot.lat === null || spot.lng === null) continue;
    if (spot.lat < bounds.minLat || spot.lat > bounds.maxLat) continue;
    if (spot.lng < bounds.minLng || spot.lng > bounds.maxLng) continue;

    total += 1;
    if (found.length < limit) found.push(spot);
  }

  return { spots: found, truncated: total > found.length, total };
}

/** Ein Zähler für ein Gebiet, wenn der Ausschnitt zu viele Standorte enthält. */
export interface SpotCluster {
  /** Schwerpunkt der enthaltenen Standorte, nicht die Mitte der Zelle. */
  lat: number;
  lng: number;
  count: number;
}

/**
 * Die Standorte eines Ausschnitts als Zähler je Gebiet (ToDo 9.20).
 *
 * Gebraucht, wenn `spotsInBounds` abschneiden müsste. Dann ist die Liste der
 * Einzelstandorte eine willkürliche Teilmenge in Seed-Reihenfolge – diese
 * Zahlen dagegen sind über **alle** Standorte des Ausschnitts gerechnet und
 * damit vollständig. Das ist der ganze Zweck: keine Karte, die stillschweigend
 * die Hälfte verschweigt, und keine, die ohne Not leer bleibt.
 *
 * **Der Punkt ist der Schwerpunkt, nicht die Zellmitte.** Eine Zelle reicht oft
 * über den Stadtrand hinaus; die Zellmitte läge dann auf freiem Feld, und der
 * Zähler zeigte auf eine Gegend, in der nichts ist.
 *
 * Derselbe eine Durchlauf über den Bestand wie bei `spotsInBounds`, nur mit
 * einer Map statt einer Liste.
 */
export function spotClusters(
  bounds: Bounds,
  zoom: number | null,
): { clusters: SpotCluster[]; total: number } {
  const cell = cellSize(bounds, zoom);
  const buckets = new Map<string, { sumLat: number; sumLng: number; count: number }>();
  let total = 0;

  for (const spot of allSpots()) {
    if (spot.lat === null || spot.lng === null) continue;
    if (spot.lat < bounds.minLat || spot.lat > bounds.maxLat) continue;
    if (spot.lng < bounds.minLng || spot.lng > bounds.maxLng) continue;

    total += 1;
    const key = cellKey(spot.lat, spot.lng, cell);
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.sumLat += spot.lat;
      bucket.sumLng += spot.lng;
      bucket.count += 1;
    } else {
      buckets.set(key, { sumLat: spot.lat, sumLng: spot.lng, count: 1 });
    }
  }

  const clusters = [...buckets.values()].map(({ sumLat, sumLng, count }) => ({
    lat: sumLat / count,
    lng: sumLng / count,
    count,
  }));

  // Die größten zuerst: Leaflet zeichnet in Reihenfolge, und ein kleiner
  // Zähler soll nicht hinter einem großen verschwinden.
  clusters.sort((a, b) => b.count - a.count || a.lat - b.lat || a.lng - b.lng);

  return { clusters, total };
}

/**
 * Die nächstgelegenen Parkplätze zu einem Punkt.
 *
 * Für die Liste und die Navigationsleiste: Beide brauchen die nächsten
 * Standorte, nicht den Kartenausschnitt – wer am Rand der Karte steht, soll
 * trotzdem den nächsten Parkplatz genannt bekommen.
 */
export function nearestSpots(origin: LatLng, limit = 100): ParkingSpotWithDistance[] {
  return sortByDistance(allSpots(), origin).slice(0, limit);
}

/**
 * Alle Parkplätze einer Stadt, für das bewusste Vorabladen (ToDo 16.1).
 *
 * Gefiltert wird über die IDs der Seed-Datei und nicht über den Kartenausschnitt:
 * Ein Rechteck um die Stadtmitte nähme Nachbargemeinden mit und ließe Ränder aus.
 */
export function spotsOfCity(slug: string): { city: CityInfo; spots: ParkingSpot[] } | null {
  const index = seeds.findIndex(({ seed }) => seed.city.slug === slug);
  if (index === -1) return null;

  const ids = new Set(seeds[index].seed.spots.map((spot) => spot.id));
  // Die Standorte „nur OSM“ (3.11) gehören dazu: Offline soll die Karte
  // dasselbe zeigen wie online. Sie tragen den Stadt-Slug, aber keine Seed-ID.
  return {
    city: getCities()[index],
    spots: allSpots().filter(
      (spot) =>
        ids.has(spot.id) ||
        // Standorte, die keine Seed-ID haben, aber zur Stadt gehören: „nur OSM"
        // (3.11) und gemeldete Plätze (8.11). Offline soll die Karte dasselbe
        // zeigen wie online – auch das Unsichere, sonst fehlt genau der Platz,
        // den jemand gerade gemeldet hat.
        (spot.city === slug &&
          (spot.confirmation === "nur_osm" || spot.id.startsWith("gemeldet-"))),
    ),
  };
}

/**
 * Ein einzelner Parkplatz über seine ID.
 *
 * Gebraucht für die Übersicht der Rückmeldungen (ToDo 17.4): Eine Meldung
 * trägt die ID des gemeldeten Parkplatzes, und ohne diesen Weg müsste man ihn
 * von Hand zusammensuchen – genau die Arbeit, die den Unterschied macht, ob
 * eine Meldung zu einer Korrektur führt oder liegen bleibt.
 *
 * Lineare Suche über den Bestand: Das ist derselbe Durchlauf, den
 * `spotsInBounds` bei jeder Kartenbewegung macht, und er geschieht hier
 * höchstens beim Anklicken einer Meldung. Eine zusätzliche Map über 18.000
 * Einträge im Speicher zu halten, wäre für diesen Zweck verschenkt.
 */
export function spotById(id: string): ParkingSpot | null {
  return allSpots().find((spot) => spot.id === id) ?? null;
}
