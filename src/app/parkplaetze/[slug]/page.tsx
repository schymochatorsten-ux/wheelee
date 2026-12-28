import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { translator } from "@/i18n";
import { getLocale } from "@/i18n/server";
import { cardSurface, primaryButton } from "@/components/ui/styles";
import { spotTitle } from "@/lib/parking/display";
import { getCities, spotsOfCity } from "@/lib/parking/spots";
import { isExportable } from "@/lib/export/build";
import { FORMAT_INFO, fileName, type Format } from "@/lib/export/render";

/** Was die Stadtseite zum Herunterladen anbietet (das Paket gibt es auf `/daten`). */
const CITY_DOWNLOADS: readonly Format[] = ["xlsx", "csv-excel", "csv", "geojson"];

/**
 * Eine Seite je Stadt (ToDo 19.12): „Behindertenparkplätze in Hamburg“.
 *
 * **Warum es sie gibt:** Die Karte ist eine einzige Seite ohne Text, den eine
 * Suchmaschine lesen könnte. Wer „Behindertenparkplatz Hamburg“ sucht, fände
 * wheelee nie. Diese Seiten geben jeder Stadt eine eigene Adresse mit Titel,
 * Beschreibung und der Liste der Standorte als echtem Text; die Karte öffnet
 * dieselbe Stadt (`/?stadt=<slug>`).
 *
 * Der Text folgt der Sprache der Oberfläche (`city.*`); Straßennamen und
 * Quellenangaben bleiben, wie sie in den Daten stehen (D-08).
 */

/** Mehr Zeilen als diese braucht niemand zu lesen; die Karte zeigt den Rest. */
const MAX_ROWS = 300;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = spotsOfCity(slug);
  if (!found) return { robots: { index: false } };
  const t = translator(await getLocale());
  const vars = {
    city: found.city.name,
    spots: found.city.spotCount,
    spaces: found.city.spaceCount,
  };
  const title = `${t("city.title", vars)} – wheelee`;
  const description = t("city.description", vars);
  return {
    title,
    description,
    alternates: { canonical: `/parkplaetze/${slug}` },
    // Eigene Vorschau beim Teilen – sonst erbt die Seite Titel und Text der
    // Startseite (SEO-Prüfung 2026-12-09).
    openGraph: {
      title,
      description,
      url: `/parkplaetze/${slug}`,
      siteName: "wheelee",
      type: "website",
    },
  };
}

/** Wie viele Nachbarstädte unter der Liste stehen. */
const NEARBY = 8;

/**
 * Die nächstgelegenen anderen Städte (SEO-Prüfung 2026-12-09).
 *
 * **Zwei Gründe, beide aus 19.13:** Jede Stadtseite hatte genau einen
 * eingehenden Verweis (vom Buchstaben im Verzeichnis) – für eine Suchmaschine
 * eine Sackgasse am Ende einer langen Kette. Und viele Seiten bestehen aus
 * einer Handvoll Zeilen; Google hat sie gefunden, aber nicht abgerufen. Die
 * Nachbarn verbinden die Seiten untereinander und sind für Menschen nützlich:
 * Wer in einem Dorf ohne Platz sucht, sucht als Nächstes im Nachbarort.
 *
 * Luftlinie über die Kartenmittelpunkte, mit Kosinus-Korrektur der Länge –
 * auf diese Entfernungen genau genug, um eine Reihenfolge zu bilden.
 */
function nearbyCities(slug: string, center: { lat: number; lng: number }) {
  const k = Math.cos((center.lat * Math.PI) / 180);
  return getCities()
    .filter((city) => city.slug !== slug)
    .map((city) => {
      const dLat = city.center.lat - center.lat;
      const dLng = (city.center.lng - center.lng) * k;
      return { city, d: dLat * dLat + dLng * dLng };
    })
    .sort((a, b) => a.d - b.d)
    .slice(0, NEARBY)
    .map((entry) => entry.city);
}

/**
 * Strukturierte Angaben für diese Stadt (ToDo 19.17).
 *
 * **Zwei Dinge, die eine Suchmaschine aus der Liste allein nicht liest:** wo
 * sie sich im Aufbau der Seite befindet (`BreadcrumbList` – Google zeigt den
 * Pfad im Suchergebnis an, statt nur die nackte Adresse) und dass es sich um
 * eine Sammlung von Orten handelt (`CollectionPage` mit `about`). `<` wird
 * maskiert, damit nichts den Skript-Block beenden kann – wie auf der
 * Startseite.
 */
function cityJsonLd(name: string, slug: string, spots: number, description: string): string {
  const base = "https://wheelee.de";
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "wheelee", item: base },
          { "@type": "ListItem", position: 2, name: "Städte", item: `${base}/parkplaetze` },
          { "@type": "ListItem", position: 3, name, item: `${base}/parkplaetze/${slug}` },
        ],
      },
      {
        "@type": "CollectionPage",
        name: `Behindertenparkplätze in ${name}`,
        url: `${base}/parkplaetze/${slug}`,
        description,
        isPartOf: { "@type": "WebSite", name: "wheelee", url: base },
        about: { "@type": "Place", name },
        mainEntity: { "@type": "ItemList", numberOfItems: spots },
      },
    ],
  }).replace(/</gu, "\\u003c");
}

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const found = spotsOfCity(slug);
  if (!found) notFound();

  const { city, spots } = found;
  // Auch dieser Datenblock trägt die Nonce – die Inhaltsrichtlinie verlangt
  // sie für jedes `<script>` (10.7), wie auf der Startseite.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const t = translator(await getLocale());
  const vars = { city: city.name, spots: city.spotCount, spaces: city.spaceCount };
  const rows = spots.slice(0, MAX_ROWS);

  return (
    // `relative` aus dem Grund in 9.22: Ein `sr-only`-Element unterhalb des
    // sichtbaren Bereichs wäre sonst nicht vom `overflow` erfasst.
    <main className="relative min-h-0 flex-1 overflow-y-auto">
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: cityJsonLd(city.name, slug, city.spotCount, t("city.description", vars)),
        }}
      />
      <div className="mx-auto max-w-2xl px-4 py-6">
        {/* Der Weg zurück führt jetzt auch über das Verzeichnis: ein Verweis
            von jeder Stadtseite dorthin und von dort auf jede andere. */}
        <nav aria-label="Pfad" className="mt-1 text-xs text-neutral-500">
          <Link href="/parkplaetze" className="hover:underline">
            Alle Städte
          </Link>
        </nav>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-blue-800 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:text-blue-300"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            ‹
          </span>{" "}
          {t("error.backToMap")}
        </Link>

        <h1 className="mt-3 text-[32px] leading-tight font-bold tracking-tight text-blue-800 sm:text-[34px] dark:text-blue-200">
          {t("city.title", vars)}
        </h1>
        <p className="mt-3 text-lg leading-snug">{t("city.intro", vars)}</p>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          {city.coverage === "official" ? t("city.official") : t("city.crowd")}
        </p>
        {/*
          Die gebräuchlichen anderen Namen stehen im Text, nicht in einer
          Schlagwortliste (19.17). `meta keywords` wertet keine Suchmaschine
          mehr aus; was zählt, sind die Wörter, nach denen Menschen wirklich
          suchen – „Schwerbehindertenparkplatz" findet sonst niemand hier.
          Der Satz erklärt zugleich, was gemeint ist, und ist damit auch ohne
          Suchmaschine seinen Platz wert.
        */}
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{t("city.synonyms")}</p>

        <Link
          href={`/?stadt=${encodeURIComponent(slug)}`}
          className={`${primaryButton} mt-4 text-sm`}
        >
          {t("city.openMap")}
        </Link>

        <section className={`mt-6 p-5 ${cardSurface}`}>
          <h2 className="text-base font-semibold">{t("city.list", vars)}</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {rows.map((spot) => (
              <li key={spot.id}>
                {spotTitle(spot)}
                {spot.district ? ` · ${spot.district}` : ""}
                {spot.timeRestriction ? ` · ${spot.timeRestriction}` : ""}
              </li>
            ))}
          </ul>
        </section>

        {/*
          Der Download einer Stadt (22.3) – nur, wo die Stadt weitergegeben werden
          darf (Lizenzfilter in `lib/export/policy.ts`). Die Formate heißen überall
          gleich und werden nicht übersetzt.
        */}
        {isExportable(slug) && (
          <section className="mt-6" aria-labelledby="city-download">
            <h2 id="city-download" className="text-base font-semibold">
              {t("city.download")}
            </h2>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              {t("city.downloadHint")}{" "}
              <Link href="/daten" className="underline">
                {t("settings.data")}
              </Link>
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {CITY_DOWNLOADS.map((format) => (
                <li key={format}>
                  <a
                    href={`/daten/stadt/${fileName(slug, format)}`}
                    download
                    className="underline"
                    data-testid={`city-download-${format}`}
                  >
                    {FORMAT_INFO[format].label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-6">
          <h2 className="text-base font-semibold">{t("city.nearby")}</h2>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {nearbyCities(slug, city.center).map((other) => (
              <li key={other.slug}>
                <Link href={`/parkplaetze/${other.slug}`} className="underline">
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-4 text-xs text-neutral-500">{city.attribution}</p>
      </div>
    </main>
  );
}
