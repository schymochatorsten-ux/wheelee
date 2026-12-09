"use client";

import { useCallback, useState } from "react";
import { useLocale, useT } from "@/i18n/context";
import { distanceMeters, formatDistance, type LatLng } from "@/lib/geo";
import type { ParkingSpot } from "@/lib/types";
import { ListGroup, Row } from "./ui/List";
import { secondaryButton } from "./ui/styles";

/**
 * Gespeicherte Parkplätze im Konto-Bereich (ToDo 11.5).
 *
 * Wie `MyRatings`: lädt erst beim Aufklappen, ein nicht mehr bekannter Platz
 * bleibt mit Hinweis in der Liste (nur ohne Kartenknopf), und ein Eintrag führt
 * über `onShowSpot` auf die Karte. Die Entfernung ist die Luftlinie vom
 * Standort – und fehlt einfach, wenn keiner vorliegt.
 */

interface FavoriteView {
  spotId: string;
  createdAt: string;
  spot: {
    name: string;
    district: string;
    city: string;
    spotCount: number;
    lat: number | null;
    lng: number | null;
  } | null;
  /**
   * Gesetzt, wenn der Platz nach Meldungen oder von der Verwaltung
   * ausgeblendet ist (ToDo 8.15) – dann ist er im Bestand, nur nicht sichtbar,
   * und „Beim letzten Import nicht mehr enthalten“ wäre der falsche Grund.
   */
  hidden: { name: string; district: string; reason: "votes" | "admin" } | null;
}

interface MyFavoritesProps {
  onShowSpot: (spot: ParkingSpot) => void;
  /** Eigener Standort, falls bekannt. */
  position: LatLng | null;
}

// Seit 9.39 als Pille wie die übrigen Knöpfe; grau, weil sie in einem
// Eintrag stehen und nicht den Abschnitt tragen.
const SMALL_BUTTON =
  "press min-h-11 rounded-full bg-neutral-100 px-3.5 text-sm font-medium hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-60 dark:bg-neutral-800 dark:hover:bg-neutral-700";

export function MyFavorites({ onShowSpot, position }: MyFavoritesProps) {
  const t = useT();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteView[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/account/favorites", { cache: "no-store" });
      if (!response.ok) {
        setError(t("myFavorites.loadFailed"));
        return;
      }
      const data = (await response.json()) as { favorites: FavoriteView[] };
      setFavorites(data.favorites);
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

  const remove = async (spotId: string) => {
    setBusyId(spotId);
    setError(null);
    try {
      const response = await fetch(`/api/spots/${encodeURIComponent(spotId)}/favorite`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setError(data.error ?? t("favorite.removeFailed"));
        return;
      }
      setFavorites((current) => current?.filter((entry) => entry.spotId !== spotId) ?? current);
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
    /*
      **Als Gruppe wie alles andere** (ToDo 9.31). Die Überschrift war
      `sr-only` und der Knopf trug den Namen doppelt; jetzt steht der Name
      einmal über der Gruppe, und der Knopf sagt nur noch, was er tut.
    */
    <ListGroup title={t("myFavorites.open")} clip={false} plain>
      <Row>
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="meine-favoriten-liste"
          className={secondaryButton}
        >
          {open ? t("myFavorites.close") : t("myFavorites.open")}
        </button>
      </Row>

      {open && (
        <div id="meine-favoriten-liste" className="space-y-3 px-4 py-3">
          <p className="text-xs text-neutral-500">{t("myFavorites.intro")}</p>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
              {error}
            </p>
          )}

          {loading && <p className="text-sm text-neutral-500">{t("myRatings.loading")}</p>}

          {!loading && favorites?.length === 0 && !error && (
            <p className="text-sm text-neutral-500">{t("myFavorites.none")}</p>
          )}

          <ul className="space-y-3">
            {favorites?.map((entry) => {
              const name = entry.spot?.name ?? entry.hidden?.name ?? entry.spotId;
              const distance =
                position && entry.spot && entry.spot.lat !== null && entry.spot.lng !== null
                  ? formatDistance(
                      distanceMeters(position, { lat: entry.spot.lat, lng: entry.spot.lng }),
                      locale,
                    )
                  : null;
              return (
                <li
                  key={entry.spotId}
                  className="rounded-xl bg-neutral-100/70 p-3 dark:bg-neutral-800/40"
                >
                  <p className="text-sm font-medium">
                    {entry.spot || entry.hidden ? name : t("myFavorites.notInStock")}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {entry.spot?.district ?? entry.hidden?.district ?? entry.spotId}
                    {distance && ` · ${t("myFavorites.distance", { distance })}`}
                  </p>
                  {entry.hidden && (
                    <p className="mt-1 text-xs text-neutral-500">
                      <strong className="font-medium">{t("myFavorites.hidden")}.</strong>{" "}
                      {entry.hidden.reason === "admin"
                        ? t("myFavorites.hiddenNoteAdmin")
                        : t("myFavorites.hiddenNoteVotes")}
                    </p>
                  )}
                  {!entry.spot && !entry.hidden && (
                    <p className="mt-1 text-xs text-neutral-500">
                      {t("myFavorites.notInStockNote")}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap gap-2">
                    {entry.spot && (
                      <button
                        type="button"
                        onClick={() => void showSpot(entry.spotId)}
                        aria-label={t("myFavorites.showLabel", { name })}
                        className={SMALL_BUTTON}
                      >
                        {t("myFavorites.showOnMap")}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void remove(entry.spotId)}
                      disabled={busyId === entry.spotId}
                      aria-label={t("myFavorites.removeLabel", { name })}
                      className={SMALL_BUTTON}
                    >
                      {t("myFavorites.remove")}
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
