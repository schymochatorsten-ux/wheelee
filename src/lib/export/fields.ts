import type { GeoAccuracy } from "../types";

/**
 * Das Schema der Ausgabe, Version 1 (ToDo 22.3).
 *
 * **Eine Zeile je Standort, flach, in jedem Format dieselben Namen.** Englisch
 * und in `snake_case`, weil die Werkzeuge, die darauf bauen, es lesen müssen –
 * die Oberfläche ist deutsch, die Schnittstelle ist es nicht.
 *
 * **Versprechen:** Felder werden nicht umbenannt und nicht entfernt, solange es
 * Version 1 heißt; Neues kommt als zusätzliche Spalte am Ende. Das ist eine
 * Absicht, keine Zusage (siehe Hinweise auf `/daten`).
 */

export const SCHEMA_VERSION = 1;

export type Certainty =
  /** Amtliche Liste, mit OpenStreetMap abgeglichen und dort wiedergefunden. */
  | "confirmed_by_osm"
  /** Amtliche Liste, in OpenStreetMap nicht gefunden. */
  | "official_only"
  /** Amtliche Liste, nicht abgeglichen. */
  | "official"
  /** Nur in OpenStreetMap, obwohl die Stadt eine amtliche Liste hat. */
  | "only_osm"
  /** Aus OpenStreetMap-Daten einer Stadt ohne amtliche Liste. */
  | "osm"
  /** Die Quelle ließ offen, ob es den Platz gibt. */
  | "uncertain"
  /** Von Nutzer:innen gemeldet, noch nicht von weiteren bestätigt. */
  | "reported"
  /** Von Nutzer:innen gemeldet und von weiteren bestätigt. */
  | "confirmed_by_users";

export interface ExportRecord {
  id: string;
  /** Stadt-Slug, entspricht der Adresse `/parkplaetze/<slug>`. */
  city: string;
  municipality: string;
  label: string;
  street: string | null;
  house_number: string | null;
  note: string | null;
  district: string | null;
  space_count: number;
  time_restriction: string | null;
  lat: number;
  lng: number;
  geo_accuracy: GeoAccuracy;
  origin: "import" | "osm" | "reported";
  certainty: Certainty;
  source: string;
  license: string;
  license_url: string | null;
  /** Der Quellenvermerk im Wortlaut, einschließlich Lizenz und Veränderungshinweis. */
  attribution: string;
  source_url: string | null;
  /** Die Daten wurden von wheelee bearbeitet (und die Lizenz verlangt den Hinweis). */
  modified: boolean;
  imported_at: string;
}

type Kind = "text" | "integer" | "coordinate" | "boolean";

/** Reihenfolge, Name und Art der Spalten – für CSV und XLSX. */
export const COLUMNS: readonly { key: keyof ExportRecord; kind: Kind; width: number }[] = [
  { key: "id", kind: "text", width: 22 },
  { key: "city", kind: "text", width: 18 },
  { key: "municipality", kind: "text", width: 22 },
  { key: "label", kind: "text", width: 36 },
  { key: "street", kind: "text", width: 28 },
  { key: "house_number", kind: "text", width: 10 },
  { key: "note", kind: "text", width: 30 },
  { key: "district", kind: "text", width: 20 },
  { key: "space_count", kind: "integer", width: 8 },
  { key: "time_restriction", kind: "text", width: 26 },
  { key: "lat", kind: "coordinate", width: 11 },
  { key: "lng", kind: "coordinate", width: 11 },
  { key: "geo_accuracy", kind: "text", width: 12 },
  { key: "origin", kind: "text", width: 8 },
  { key: "certainty", kind: "text", width: 18 },
  { key: "source", kind: "text", width: 40 },
  { key: "license", kind: "text", width: 36 },
  { key: "license_url", kind: "text", width: 40 },
  { key: "attribution", kind: "text", width: 60 },
  { key: "source_url", kind: "text", width: 40 },
  { key: "modified", kind: "boolean", width: 9 },
  { key: "imported_at", kind: "text", width: 12 },
];
