import { NextResponse } from "next/server";
import { listFavorites } from "@/lib/db/favorites";
import { hiddenSpotSummary, spotSummary } from "@/lib/parking/spot-summary";
import { userFromRequest } from "@/lib/auth/session";
import { withLogging } from "@/lib/log";
import { t } from "@/i18n";

/**
 * Die eigenen gespeicherten Parkplätze (ToDo 11.5).
 *
 *     GET /api/account/favorites
 *
 * Wie `/api/account/ratings`: nur das angemeldete Konto, keine Kennung aus der
 * Anfrage. Ein Platz, den der Bestand nicht mehr kennt, bleibt mit
 * `spot: null` in der Liste und lässt sich entfernen.
 */
async function getHandler(request: Request) {
  const user = userFromRequest(request);
  if (!user) {
    return NextResponse.json({ error: t("api.notSignedIn") }, { status: 401 });
  }

  // `hidden` wie bei den Bewertungen (8.14/8.15): Ein ausgeblendeter Platz ist
  // nicht „nicht mehr im Bestand“, und der Grund soll stimmen.
  const favorites = listFavorites(user.id).map((favorite) => {
    const spot = spotSummary(favorite.spotId);
    return { ...favorite, spot, hidden: spot ? null : hiddenSpotSummary(favorite.spotId) };
  });

  return NextResponse.json({ favorites }, { headers: { "Cache-Control": "no-store" } });
}

export const GET = withLogging(getHandler);
