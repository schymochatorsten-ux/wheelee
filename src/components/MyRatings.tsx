"use client";

import { useCallback, useState } from "react";
import { useLocale, useT } from "@/i18n/context";
import type { ParkingSpot, RatingVote } from "@/lib/types";
import { formatDate } from "./DataDisclaimer";
import { ListGroup, Row } from "./ui/List";
import { secondaryButton } from "./ui/styles";

/**
 * Die eigenen Bewertungen einsehen und zurückziehen (ToDo 11.4).
 *
 * Steht im Konto-Bereich der Einstellungen und lädt erst beim Aufklappen: Die
 * meisten öffnen die Einstellungen, um etwas anderes zu tun.
 *
 * **Ein Parkplatz, den der Bestand nicht mehr kennt, bleibt in der Liste**
 * (wie in der Prüfliste der Gemeldeten, 8.8): Die Stimme gibt es, und sie soll
 * sich zurückziehen lassen. Nur der Knopf auf die Karte fehlt, denn es gibt
 * nichts zu zeigen.
 */

interface OwnRatingView {
  spotId: string;
  vote: RatingVote;
  at: string;
  spot: { name: string; district: string; city: string; spotCount: number } | null;
  /** Gesetzt, wenn der Platz nur ausgeblendet ist, nicht verschwunden (8.14). */
  hidden: { name: string; district: string; reason: "votes" | "admin" } | null;
}

/**
 * Warum ein ausgeblendeter Platz fehlt – und ob die eigene Stimme daran etwas
 * ändert (ToDo 8.14). Nur eine eigene Meldung kann ihn per Zurückziehen
 * zurückbringen, und auch nur, wenn die Automatik entschieden hat.
 */
function hiddenNoteKey(entry: OwnRatingView) {
  if (entry.hidden?.reason === "admin") return "myRatings.hiddenNoteAdmin" as const;
  return entry.vote === "gone"
    ? ("myRatings.hiddenNoteOwn" as const)
    : ("myRatings.hiddenNoteOthers" as const);
}

interface MyRatingsProps {
  /** Einen Parkplatz auf der Karte zeigen. */
  onShowSpot: (spot: ParkingSpot) => void;
}

// Seit 9.39 als Pille wie die übrigen Knöpfe; grau, weil sie in einem
// Eintrag stehen und nicht den Abschnitt tragen.
const SMALL_BUTTON =
  "press min-h-11 rounded-full bg-neutral-100 px-3.5 text-sm font-medium hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-60 dark:bg-neutral-800 dark:hover:bg-neutral-700";

export function MyRatings({ onShowSpot }: MyRatingsProps) {
  const t = useT();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [ratings, setRatings] = useState<OwnRatingView[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/account/ratings", { cache: "no-store" });
      if (!response.ok) {
        setError(t("myRatings.loadFailed"));
        return;
      }
      const data = (await response.json()) as { ratings: OwnRatingView[] };
      setRatings(data.ratings);
    } catch {
      setError(t("account.offline"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) void load();
  };

  const withdraw = async (spotId: string) => {
    setBusyId(spotId);
    setError(null);
    try {
      const response = await fetch(`/api/spots/${encodeURIComponent(spotId)}/ratings`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setError(data.error ?? t("myRatings.withdrawFailed"));
        return;
      }
      setRatings((current) => current?.filter((entry) => entry.spotId !== spotId) ?? current);
    } catch {
      setError(t("account.offline"));
    } finally {
      setBusyId(null);
    }
  };

  const showSpot = async (spotId: string) => {
    try {
      const response = await fetch(`/api/spots?id=${encodeURIComponent(spotId)}`);
      if (!response.ok) {
        setError(t("reported.spotGone", { id: spotId }));
        return;
      }
      const data = (await response.json()) as { spot: ParkingSpot };
      onShowSpot(data.spot);
    } catch {
      setError(t("account.offline"));
    }
  };

  return (
    // Dieselbe Gruppe wie bei den Favoriten (ToDo 9.31).
    <ListGroup title={t("myRatings.open")} clip={false} plain>
      <Row>
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="meine-bewertungen-liste"
          className={secondaryButton}
        >
          {open ? t("myRatings.close") : t("myRatings.open")}
        </button>
      </Row>

      {open && (
        <div id="meine-bewertungen-liste" className="space-y-3 px-4 py-3">
          <p className="text-xs text-neutral-500">{t("myRatings.intro")}</p>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
              {error}
            </p>
          )}

          {loading && <p className="text-sm text-neutral-500">{t("myRatings.loading")}</p>}

          {!loading && ratings?.length === 0 && !error && (
            <p className="text-sm text-neutral-500">{t("myRatings.none")}</p>
          )}

          <ul className="space-y-3">
            {ratings?.map((entry) => {
              const name = entry.spot?.name ?? entry.hidden?.name ?? entry.spotId;
              return (
                <li
                  key={entry.spotId}
                  className="rounded-xl bg-neutral-100/70 p-3 dark:bg-neutral-800/40"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`rounded px-1.5 py-0.5 font-medium ${
                        entry.vote === "exists"
                          ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
                          : "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200"
                      }`}
                    >
                      {entry.vote === "exists" ? t("rating.exists") : t("rating.gone")}
                    </span>
                    <span className="text-neutral-500">
                      {t("myRatings.date", { date: formatDate(entry.at.slice(0, 10), locale) })}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium">
                    {entry.spot || entry.hidden ? name : t("myRatings.notInStock")}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {entry.spot?.district ?? entry.hidden?.district ?? entry.spotId}
                  </p>
                  {entry.hidden && (
                    <p className="mt-1 text-xs text-neutral-500">
                      <span className="font-medium">{t("myRatings.hidden")}.</span>{" "}
                      {t(hiddenNoteKey(entry))}
                    </p>
                  )}
                  {!entry.spot && !entry.hidden && (
                    <p className="mt-1 text-xs text-neutral-500">{t("myRatings.notInStockNote")}</p>
                  )}

                  <div className="mt-2 flex flex-wrap gap-2">
                    {entry.spot && (
                      <button
                        type="button"
                        onClick={() => void showSpot(entry.spotId)}
                        aria-label={t("myRatings.showLabel", { name })}
                        className={SMALL_BUTTON}
                      >
                        {t("myRatings.showOnMap")}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void withdraw(entry.spotId)}
                      disabled={busyId === entry.spotId}
                      aria-label={t("myRatings.withdrawLabel", { name })}
                      className={SMALL_BUTTON}
                    >
                      {t("myRatings.withdraw")}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </ListGroup>
  );
}
