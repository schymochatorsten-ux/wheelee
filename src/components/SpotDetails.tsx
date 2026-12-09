"use client";

import { useEffect, useRef } from "react";
import type { ParkingSpot } from "@/lib/types";
import { formatDistance } from "@/lib/geo";
import { mapsLabel, mapsUrl, type MapsTarget } from "@/lib/navigation";
import { formatTimeRestriction, maxStay, restrictionState } from "@/lib/opening-hours";
import { spotTitle } from "@/lib/parking/display";
import { uncertaintyReasons } from "@/lib/parking/certainty";
import { DataDisclaimer } from "./DataDisclaimer";
import { primaryButton } from "./ui/styles";
import { FeedbackButton } from "./FeedbackButton";
import { RatingButtons } from "./RatingButtons";
import { FavoriteButton } from "./FavoriteButton";
import { ShareButton } from "./ShareButton";
import { useLocale, useT } from "@/i18n/context";
import type { Translate } from "@/i18n";
import { useRich } from "@/i18n/rich";

/**
 * Detailansicht eines Parkplatzes, auf dem Smartphone als Bottom-Sheet.
 *
 * Zeigt laut Konzept Adresse, Entfernung, den Link in die Karten-App und die
 * beiden Bewertungen.
 */

interface SpotDetailsProps {
  spot: ParkingSpot;
  /** Entfernung in Metern, falls ein Standort vorliegt. */
  distanceMeters: number | null;
  /** Name der Stadt, zu der der Parkplatz gehört. */
  cityName: string;
  /** Tag des Imports für diese Stadt (ISO), falls bekannt. */
  importedAt?: string | null;
  mapsTarget: MapsTarget;
  /** Adresse des angemeldeten Kontos – belegt das Rückmeldeformular vor. */
  accountEmail?: string | null;
  onClose: () => void;
}

/**
 * Beschriftung für das Ortsfeld.
 *
 * Nennt die Quelle keinen Stadtteil, setzt der Import den Stadtnamen ein.
 * „Stadtteil: Hamburg" wirkt dann wie ein Fehler. Die Angabe wegzulassen wäre
 * aber auch falsch – bei 84 Städten ist die Stadt eine nützliche Information.
 * Also richtig beschriften statt verstecken.
 */
/**
 * Quellenangabe für die Anzeige aufräumen.
 *
 * GovData nennt die Lizenz oft nicht, und der Import schreibt dann
 * „(nicht angegeben)" in die Quelle. In der Oberfläche ist das eine
 * Verwaltungsnotiz, die niemandem hilft – sie gehört in den Importbericht,
 * nicht vor die Nutzer:innen.
 */
function sourceText(source: string): string {
  return source.replace(/\s*\(nicht angegeben\)\s*$/u, "").trim();
}

function districtLabel(district: string, cityName: string, t: Translate): string {
  // Namen sind deutsch (D-08 / 15.4), also wird auch deutsch verglichen.
  const same = district.toLocaleLowerCase("de-DE") === cityName.toLocaleLowerCase("de-DE");
  return same ? t("details.city") : t("details.district");
}

export function SpotDetails({
  spot,
  distanceMeters,
  cityName,
  importedAt = null,
  mapsTarget,
  accountEmail = null,
  onClose,
}: SpotDetailsProps) {
  const t = useT();
  const locale = useLocale();
  const tr = useRich();
  const closeButton = useRef<HTMLButtonElement>(null);
  const href = mapsUrl(spot, mapsTarget);
  // Die Gründe, warum dieser Platz als unsicher gilt – die Regel steht in
  // `parking/certainty.ts` und nicht hier, damit Oberfläche, Endpunkt und
  // Schwellenrechnung dieselbe benutzen.
  const reasons = uncertaintyReasons(spot);

  // „24/7“ und „von 00:00 Uhr bis 24:00 Uhr“ sind keine Beschränkungen –
  // als „Nur: 24/7“ gelesen wirken sie aber wie eine.
  const timeRestriction = formatTimeRestriction(spot.timeRestriction, locale);
  const parkingDuration = maxStay(spot.timeRestriction, locale);
  const state = restrictionState(spot.timeRestriction);

  // Fokus in das Sheet holen, damit Tastatur und Screenreader hier weiterarbeiten.
  useEffect(() => {
    closeButton.current?.focus();
  }, [spot.id]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  /*
   * **Blatt wie in den Systemapps von Apple** (ToDo 9.31): größerer Eckradius
   * und oben der Greifbalken, der sagt, dass dieses Blatt über der Karte liegt
   * und wieder weggeht. Er ist nur Zeichen, kein Bedienelement – gezogen wird
   * hier nichts, und ein Balken, der nach Griff aussieht, ohne einer zu sein,
   * bliebe ein Versprechen; geschlossen wird weiter mit dem × daneben.
   */
  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-labelledby="spot-details-title"
      className="pointer-events-auto absolute inset-x-0 bottom-0 z-[1000] max-h-[70vh] overflow-y-auto rounded-t-[1.75rem] bg-white p-5 pt-2 pb-6 shadow-[0_-10px_40px_-8px_rgba(20,16,70,0.35)] ring-1 ring-black/[0.05] sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-96 sm:rounded-[1.75rem] sm:pt-5 sm:shadow-[0_20px_50px_-12px_rgba(20,16,70,0.45)] dark:bg-neutral-900 dark:ring-white/10"
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-3 h-[5px] w-10 rounded-full bg-neutral-300 sm:hidden dark:bg-white/20"
      />
      <div className="flex items-start gap-3">
        <h2
          id="spot-details-title"
          className="flex-1 text-xl leading-snug font-bold tracking-tight"
        >
          {spotTitle(spot)}
        </h2>
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          aria-label={t("details.close")}
          // Gefülltes Rund wie das Schließzeichen der Systemapps (ToDo 9.31).
          className="press -mt-1 -mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-200/70 text-xl text-neutral-600 hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:bg-white/10 dark:text-neutral-300 dark:hover:bg-white/15"
        >
          ×
        </button>
      </div>

      {/*
        Die Angaben als eingelassene Gruppe wie in den Systemapps
        (2026-12-09): eine ruhige Fläche, in der Bezeichnung und Wert
        zusammenstehen, statt loser Zeilen auf dem Blatt.
      */}
      <dl className="mt-3 space-y-1.5 rounded-2xl bg-neutral-100/80 p-3.5 text-sm dark:bg-white/[0.05]">
        {spot.note && (
          <div className="flex gap-2">
            <dt className="text-neutral-500">{t("details.note")}</dt>
            <dd>{spot.note}</dd>
          </div>
        )}
        {spot.district && (
          <div className="flex gap-2">
            <dt className="text-neutral-500">{districtLabel(spot.district, cityName, t)}</dt>
            <dd>{spot.district}</dd>
          </div>
        )}
        <div className="flex gap-2">
          <dt className="text-neutral-500">{t("details.spaces")}</dt>
          <dd>{spot.spotCount}</dd>
        </div>
        {/*
          Höchstparkdauer und Zeitfenster sind zwei verschiedene Dinge:
          „2 Stunden" sagt, wie lange man stehen darf, „Mo-Fr 8-18 Uhr", wann
          die Regel gilt. Unter derselben Beschriftung „Nur" gelesen wären sie
          verwechselbar – und wer eine Höchstparkdauer für eine Öffnungszeit
          hält, bekommt ein Knöllchen.
        */}
        {parkingDuration && (
          <div className="flex gap-2">
            <dt className="text-neutral-500">{t("details.maxStay")}</dt>
            <dd>{parkingDuration}</dd>
          </div>
        )}
        {!parkingDuration && timeRestriction && (
          <div className="flex gap-2">
            <dt className="text-neutral-500">{t("details.only")}</dt>
            <dd>{timeRestriction}</dd>
          </div>
        )}
        <div className="flex gap-2">
          <dt className="text-neutral-500">{t("details.distance")}</dt>
          <dd>
            {distanceMeters === null
              ? t("details.noLocation")
              : formatDistance(distanceMeters, locale)}
          </dd>
        </div>
      </dl>

      {/*
        Ob die Beschränkung gerade greift, ist beim Losfahren wichtiger als
        die Öffnungszeit im Kleingedruckten. Wo sich die Angabe nicht sicher
        deuten lässt, steht hier bewusst nichts.
      */}
      {state === "gilt-nicht" && (
        <p className="mt-3 rounded-xl bg-emerald-50 p-2.5 text-sm text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
          {tr("details.restrictionOff", {
            strong: <strong>{t("details.restrictionOffStrong")}</strong>,
          })}
        </p>
      )}
      {state === "gilt" && (
        <p className="mt-3 rounded-xl bg-amber-50 p-2.5 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">
          {tr("details.restrictionOn", {
            strong: <strong>{t("details.restrictionOnStrong")}</strong>,
          })}
        </p>
      )}

      {/*
        **Von zwei Quellen bestätigt** (ToDo 3.7).

        Das ist die Angabe, die vor einer vergeblichen Fahrt schützt: Zwei
        unabhängige Quellen – die Liste der Stadtverwaltung und
        OpenStreetMap – kennen diesen Stellplatz an derselben Stelle.

        **Angezeigt wird nur der positive Fall, und das ist eine
        Entscheidung.** „Nur eine Quelle" steht an rund vier von fünf
        Standorten und wäre dort eine Warnung ohne Anlass: Eine amtliche Liste
        ist nicht schlechter, weil OpenStreetMap den Platz nicht kennt. Vor
        allem aber ließe sich „nicht bestätigt" nicht von „noch nie geprüft"
        unterscheiden – erst 23 von 209 Städten haben überhaupt eine zweite
        Quelle, und ein Hinweis bei allen anderen wäre eine Behauptung über
        Daten, die niemand angesehen hat. Das Fehlen dieses Felds ist deshalb
        **keine** Aussage.
      */}
      {spot.confirmation === "bestaetigt" && (
        <p className="mt-3 rounded-xl bg-emerald-50 p-2.5 text-sm text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
          {tr("details.confirmed", { strong: <strong>{t("details.confirmedStrong")}</strong> })}
        </p>
      )}

      {/*
        **Der Hinweis auf einen unsicheren Parkplatz, direkt über dem
        Navigationsknopf** (ToDo 8.11, Torsten am 2026-11-13: „KLAR vorm
        Navigieren davor sagen, der Parkplatz ist unsicher").

        **Warum ein Kasten statt drei.** Vorher standen hier bis zu drei
        getrennte Meldungen untereinander – „nur in OpenStreetMap", „Position
        ungefähr" und seit 8.11 auch „gemeldet". Drei gelbe Kästen liest
        niemand; der dritte entwertet den ersten. Jetzt ist es **eine** Aussage
        („dieser Platz ist unsicher") mit den Gründen darunter.

        **Und warum er hier steht und nicht weiter oben.** Die Reihenfolge
        folgt der Entscheidung: Wer bis zum Knopf „In Karten öffnen" gekommen
        ist, fährt im nächsten Moment los. Der Hinweis muss genau davor stehen,
        nicht über den Stellplatzzahlen, wo er schon weggescrollt ist.
      */}
      {reasons.length > 0 && (
        <section
          aria-labelledby="spot-uncertain-title"
          className="mt-4 rounded-xl border-2 border-amber-500 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-100"
        >
          <h3 id="spot-uncertain-title" className="font-semibold">
            {t("details.uncertainTitle")}
          </h3>
          <p className="mt-1">{t("details.uncertainLead")}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {reasons.map((reason) => (
              <li key={reason}>
                {reason === "gemeldet" && t("details.uncertainReasonReported")}
                {reason === "nur_osm" &&
                  tr("details.osmOnly", { strong: <strong>{t("details.osmOnlyStrong")}</strong> })}
                {reason === "lage" && t("details.approx")}
                {reason === "quelle" && t("details.uncertainReasonSource")}
              </li>
            ))}
          </ul>
          <p className="mt-2">{t("details.uncertainAsk")}</p>
        </section>
      )}

      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${primaryButton} mt-4 min-h-12! w-full`}
        >
          {mapsLabel(mapsTarget, locale)}
        </a>
      )}

      <div className="mt-2 space-y-2">
        <ShareButton spot={spot} />
        <FavoriteButton spotId={spot.id} signedIn={accountEmail !== null} />
        {/* Direkt am Parkplatz melden: Nur hier weiß die Meldung, worum es
            geht – die Parkplatz-ID geht mit und spart jede Rückfrage. Genau
            diese ID macht aus einer Meldung später eine Datenkorrektur
            (ToDo 17.1). */}
        <FeedbackButton spot={spot} accountEmail={accountEmail} variant="subtle" />
      </div>

      {/*
        Die Bewertungen (Abschnitt 8, gebaut 2026-10-19).

        **Unter dem Navigationsknopf und über dem Haftungshinweis.** Die
        Reihenfolge ist die der Entscheidung: zuerst hinfahren, dann die
        Frage „gibt es den noch", dann das Kleingedruckte. Wer schon
        losfährt, soll nicht erst an einer Umfrage vorbei.
      */}
      <RatingButtons spotId={spot.id} signedIn={accountEmail !== null} />

      {/* Direkt unter dem Navigationsknopf, nicht am Seitenende: Hier wird
          entschieden, ob jemand losfährt. */}
      <DataDisclaimer importedAt={importedAt} />

      <p className="mt-2 text-xs text-neutral-500">
        {t("details.source", { source: sourceText(spot.source) })}
      </p>
    </aside>
  );
}
