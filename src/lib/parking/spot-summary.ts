import { hasCoordinates } from "@/lib/geo";
import { spotDecision } from "@/lib/db/spot-state";
import { spotTitle } from "./display";
import { spotById, spotByIdAny } from "./spots";

/**
 * Kurzangaben zu einem Parkplatz für die Listen im Konto (ToDos 11.4, 11.5).
 *
 * **`null`, wenn der Bestand den Parkplatz nicht mehr kennt.** Das ist kein
 * Fehlerfall: Eine Stimme oder ein Favorit auf einen Platz, der beim letzten
 * Import verschwunden ist, bleibt in der Liste stehen und sagt das – ihn
 * stillschweigend auszublenden ließe die Eintragung grundlos verschwinden
 * (wie bei der Prüfliste der Gemeldeten, 8.8).
 */
export interface SpotSummary {
  name: string;
  district: string;
  city: string;
  spotCount: number;
  /** Nur gesetzt, wenn die Koordinate brauchbar ist – für die Entfernung. */
  lat: number | null;
  lng: number | null;
}

export function spotSummary(spotId: string): SpotSummary | null {
  const spot = spotById(spotId);
  if (!spot) return null;

  const located = hasCoordinates(spot);
  return {
    name: spotTitle(spot),
    district: spot.district,
    city: spot.city,
    spotCount: spot.spotCount,
    lat: located ? spot.lat : null,
    lng: located ? spot.lng : null,
  };
}

/**
 * Ein Platz, den es gibt, der aber gerade ausgeblendet ist (ToDo 8.14).
 *
 * **`spotSummary` liefert für ihn `null` – genau wie für einen Platz, den der
 * Import nicht mehr kennt.** Für die Karte ist das richtig, für die Liste im
 * Konto nicht: Der eine Fall ist endgültig, der andere hängt an Stimmen und
 * ist oft mit einem Klick rückgängig. Seit der Schwelle 1 (8.12) blendet eine
 * einzige eigene Meldung einen unsicheren Platz aus, und dann stand dort
 * „Beim letzten Import nicht mehr enthalten" – ein erfundener Grund.
 *
 * `reason` sagt, wer entschieden hat: Bei `votes` kann eine zurückgezogene
 * Stimme den Platz zurückbringen, bei `admin` nicht (`spot-moderation.ts`).
 */
export interface HiddenSpotSummary {
  name: string;
  district: string;
  reason: "votes" | "admin";
}

export function hiddenSpotSummary(spotId: string): HiddenSpotSummary | null {
  const decision = spotDecision(spotId);
  if (decision?.status !== "hidden") return null;
  const spot = spotByIdAny(spotId);
  if (!spot) return null;
  return { name: spotTitle(spot), district: spot.district, reason: decision.reason };
}
