import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ALL, buildExport, excludedCityNames } from "@/lib/export/build";
import { FORMAT_INFO, fileName, type Format } from "@/lib/export/render";
import { ensureTracked } from "@/lib/export/response";
import { readDownloads } from "@/lib/export/state";
import { STATES } from "@/lib/export/states";

/**
 * Daten herunterladen (ToDo 22.3).
 *
 * Wie die anderen Rechtsseiten **deutsch** und im Rahmen von `LegalPage`: Sie
 * richtet sich an Menschen, die damit etwas bauen, und der Wortlaut (Lizenz,
 * Haftung) soll an einer Stelle stehen und nicht neunmal übersetzt werden.
 *
 * **Die Seite sagt, was es nicht gibt** (gemeldete Plätze, gesperrte Städte) –
 * ein Angebot, das mehr verspricht, als es hält, wäre schlimmer als ein kleines.
 */

export const metadata: Metadata = {
  title: "Daten herunterladen – wheelee",
  description:
    "Die Behindertenparkplätze von wheelee als GeoJSON, CSV, Excel und über eine Schnittstelle abrufen – kostenlos, mit Quelle und Lizenz je Eintrag, Änderungsliste und Datum der letzten Änderung.",
  alternates: { canonical: "/daten" },
};

const DOWNLOADS: readonly { format: Format; what: string }[] = [
  {
    format: "xlsx",
    what: "Für Excel und LibreOffice. Zahlen bleiben Zahlen; zweites Blatt „Hinweise“.",
  },
  {
    format: "csv-excel",
    what: "Für deutsches Excel zum Doppelklicken: Semikolon, Dezimalkomma, UTF-8 mit Markierung.",
  },
  { format: "csv", what: "Für alles andere: Komma, Dezimalpunkt, UTF-8 (RFC 4180)." },
  {
    format: "geojson",
    what: "Für Karten und Programme (RFC 7946): Koordinaten als [Länge, Breite].",
  },
  { format: "ndjson", what: "Ein GeoJSON-Feature je Zeile, zum Einlesen Zeile für Zeile." },
  { format: "gpkg", what: "Für QGIS, ArcGIS und ogr2ogr (GeoPackage 1.3, Tabelle „hinweise“)." },
  { format: "kml", what: "Für Google Earth und Karten-Apps." },
  { format: "gpx", what: "Wegpunkte für Navigationsgeräte und Wander-Apps." },
  {
    format: "zip",
    what: "GeoJSON, CSV, Excel-CSV und XLSX zusammen mit LIESMICH, LIZENZEN.txt und SOURCES.json.",
  },
];

const STATE_FORMATS: readonly Format[] = ["xlsx", "csv-excel", "csv", "geojson", "gpkg"];

const FIELDS: readonly [string, string][] = [
  ["id", "Beständige Kennung des Standorts"],
  ["city / municipality", "Adress-Kürzel und Name der Stadt oder Gemeinde"],
  ["label", "Bezeichnung des Standorts, wie die Quelle sie nennt"],
  ["street / house_number", "Straße und Hausnummer, soweit erkennbar"],
  ["note / district / time_restriction", "Hinweis, Stadtteil, zeitliche Beschränkung"],
  ["space_count", "Zahl der Stellplätze am Standort"],
  ["lat / lng", "Koordinate (WGS 84); im GeoJSON in der Geometrie"],
  ["geo_accuracy", "house, street oder approximate: wie genau die Koordinate ist"],
  [
    "origin",
    "import (amtliche Liste der Stadt), osm (OpenStreetMap) oder reported (von Nutzer:innen gemeldet)",
  ],
  [
    "certainty",
    "Wie sicher es den Platz gibt (z. B. von beiden Quellen bestätigt; reported / confirmed_by_users bei gemeldeten Plätzen)",
  ],
  ["source / source_url", "Wer die Daten bereitstellt und wo der Datensatz liegt"],
  ["license / license_url", "Lizenz dieses Eintrags und ihr Text"],
  ["attribution", "Der Quellenvermerk, den du mitführen musst – im Wortlaut"],
  ["modified", "true: wheelee hat die Daten bearbeitet (Hinweis steht im Vermerk)"],
  ["imported_at", "Tag, an dem die Quelle zuletzt geholt wurde"],
];

export default function Daten() {
  ensureTracked();
  const all = buildExport(ALL);
  const excluded = excludedCityNames();
  const stand = all?.meta.lastChanged;
  let stats: ReturnType<typeof readDownloads> | null = null;
  try {
    stats = readDownloads();
  } catch {
    stats = null;
  }

  return (
    <LegalPage title="Daten herunterladen" updated="2026-12-28">
      <section>
        <p className="rounded-xl bg-neutral-100/70 p-3 dark:bg-neutral-800/40">
          <strong>Kostenlos, ohne Anmeldung, ohne Schlüssel.</strong> Die Daten sind dafür gedacht,
          dass andere eigene Werkzeuge darauf bauen. Jeder Eintrag trägt seine Quelle und seine
          Lizenz; <strong>bitte führe sie mit</strong>. Es gelten die{" "}
          <Link href="/nutzungsbedingungen">Nutzungsbedingungen</Link>.
        </p>
        {all && (
          <p className="mt-3">
            Stand: <strong>{stand}</strong> (letzte inhaltliche Änderung) · {all.meta.count}{" "}
            Standorte mit {all.meta.spaces} Stellplätzen in {all.meta.cities} Städten und Gemeinden.
            Was sich geändert hat, steht in der{" "}
            <Link href="/daten/aenderungen">Änderungsliste</Link>; ältere Stände im{" "}
            <Link href="/daten/aenderungen#archiv">Archiv</Link>.
          </p>
        )}
      </section>

      <section>
        <h2>1. Alles auf einmal</h2>
        <table className="mt-2 w-full text-left text-sm">
          <caption className="sr-only">Downloads des Gesamtbestands</caption>
          <thead>
            <tr>
              <th scope="col" className="pr-3 pb-1">
                Format
              </th>
              <th scope="col" className="pb-1">
                Wofür
              </th>
            </tr>
          </thead>
          <tbody>
            {DOWNLOADS.map(({ format, what }) => (
              <tr key={format} className="align-top">
                <th scope="row" className="pr-3 pb-2 font-medium whitespace-nowrap">
                  <a
                    href={`/daten/${fileName(ALL, format)}`}
                    download
                    className="underline"
                    data-testid={`download-${format}`}
                  >
                    {FORMAT_INFO[format].label}
                  </a>
                </th>
                <td className="pb-2">{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm">
          Der Gesamtbestand ist groß: GeoJSON und CSV haben mehrere Dutzend Megabyte (der Browser
          überträgt sie komprimiert), Excel ist am kleinsten. Das erste Erzeugen nach einer Änderung
          kann einige Sekunden dauern.
        </p>
      </section>

      <section>
        <h2>2. Ein Bundesland oder eine Stadt</h2>
        <table className="mt-2 w-full text-left text-sm">
          <caption className="sr-only">Downloads je Bundesland</caption>
          <thead>
            <tr>
              <th scope="col" className="pr-3 pb-1">
                Bundesland
              </th>
              <th scope="col" className="pb-1">
                Formate
              </th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(STATES).map(([code, name]) => (
              <tr key={code} className="align-top">
                <th scope="row" className="pr-3 pb-1 font-medium">
                  {name}
                </th>
                <td className="pb-1">
                  {STATE_FORMATS.map((format, index) => (
                    <span key={format}>
                      {index > 0 ? " · " : ""}
                      <a
                        href={`/daten/land/${fileName(`land-${code}`, format)}`}
                        download
                        className="underline"
                        data-testid={`land-${code}-${format}`}
                      >
                        {FORMAT_INFO[format].label}
                      </a>
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3">
          Auf der Seite jeder Stadt (<Link href="/parkplaetze">Alle Städte</Link>) steht ein Block
          „Diese Stadt herunterladen“. Die Adresse ist immer gleich aufgebaut, mit dem Kürzel der
          Stadt aus ihrer Seitenadresse:
        </p>
        <pre className="mt-2 rounded-lg bg-neutral-100 p-3 text-xs break-all whitespace-pre-wrap dark:bg-neutral-800">
          {`https://wheelee.de/daten/stadt/wheelee-<kürzel>.geojson
https://wheelee.de/daten/stadt/wheelee-<kürzel>.csv
https://wheelee.de/daten/stadt/wheelee-<kürzel>-excel.csv
https://wheelee.de/daten/stadt/wheelee-<kürzel>.xlsx
https://wheelee.de/daten/land/wheelee-land-<land>.geojson`}
        </pre>
        <p>
          Dieselben Endungen gibt es für alle Formate der Tabelle oben. Abrufe werden je Herkunft
          gedrosselt (60 in zehn Minuten); wer viele Städte braucht, nimmt den Gesamtbestand oder
          die Schnittstelle.
        </p>
      </section>

      <section>
        <h2>3. Schnittstelle (API)</h2>
        <p>
          Für Werkzeuge, die gezielt abfragen: <code>/api/v1</code>, nur lesend, ohne Schlüssel, mit
          CORS (aus dem Browser anderer Seiten abrufbar). Antworten sind JSON; jede trägt Lizenz,
          Hinweis und Stand im Umschlag <code>meta</code>. Beschreibung nach OpenAPI 3.1:{" "}
          <a href="/api/v1/openapi.json" className="underline">
            /api/v1/openapi.json
          </a>
          .
        </p>
        <pre className="mt-2 rounded-lg bg-neutral-100 p-3 text-xs break-all whitespace-pre-wrap dark:bg-neutral-800">
          {`GET /api/v1/cities                      Städte, Länder, Adressen der Downloads
GET /api/v1/spots?city=koeln            Standorte einer Stadt
GET /api/v1/spots?state=nw&limit=500    Standorte eines Bundeslands, blätternd
GET /api/v1/spots?bbox=8.5,50.0,8.8,50.2&format=geojson
GET /api/v1/spots?near=50.11,8.68&radius=500
GET /api/v1/spots/{id}                  Ein Standort
GET /api/v1/changes?since=2026-12-01    Änderungsliste`}
        </pre>
        <p>
          Wie bei den Downloads antwortet die Schnittstelle mit <code>ETag</code> und{" "}
          <code>Last-Modified</code> (Datum der letzten inhaltlichen Änderung) und mit{" "}
          <code>304</code>, wenn sich nichts geändert hat. Abfragen werden je Herkunft gedrosselt
          (300 in zehn Minuten).
        </p>
      </section>

      <section>
        <h2>4. Wie aktuell die Daten sind</h2>
        <p>
          Was „aktuell“ heißt, hängt von der Quelle ab. wheelee prüft die Quellen so (jede Nacht
          gegen halb fünf):
        </p>
        <table className="mt-2 w-full text-left text-sm">
          <caption className="sr-only">Wie oft welche Quelle geprüft wird</caption>
          <thead>
            <tr>
              <th scope="col" className="pr-3 pb-1">
                Quelle
              </th>
              <th scope="col" className="pb-1">
                Prüfung
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="align-top">
              <th scope="row" className="pr-3 pb-1 font-medium">
                Amtliche Listen mit Änderungsdatum
              </th>
              <td className="pb-1">täglich (höchstens fünf Städte je Nacht)</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="pr-3 pb-1 font-medium">
                Von Hand gepflegte amtliche Listen
              </th>
              <td className="pb-1">nach spätestens 30 Tagen</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="pr-3 pb-1 font-medium">
                OpenStreetMap-Gemeinden
              </th>
              <td className="pb-1">nach spätestens 90 Tagen</td>
            </tr>
            <tr className="align-top">
              <th scope="row" className="pr-3 pb-1 font-medium">
                Ausgeblendete Plätze
              </th>
              <td className="pb-1">sofort</td>
            </tr>
          </tbody>
        </table>
        <p>
          Die Dateien ändern sich nur, wenn sich etwas geändert hat. Das Datum der letzten
          inhaltlichen Änderung steht oben auf dieser Seite, in jeder Datei (
          <code>last_changed</code> im GeoJSON und in der Schnittstelle, Blatt „Hinweise“ in Excel,
          LIESMICH im Paket) und in den Kopfzeilen <code>Last-Modified</code> und <code>ETag</code>.
          Das Datum rückt auch vor, wenn eine Quelle erneut abgerufen wurde, ohne dass sich Einträge
          geändert haben; was sich tatsächlich geändert hat, steht in der{" "}
          <Link href="/daten/aenderungen">Änderungsliste</Link>.
        </p>
      </section>

      <section>
        <h2>5. Lizenz und Vermerk – was du tun musst</h2>
        <ul className="mt-2">
          <li>
            <strong>Quelle und Lizenz mitführen.</strong> Jede Zeile nennt sie (
            <code>attribution</code>, <code>license</code>, <code>license_url</code>); die Pakete
            enthalten sie zusätzlich gesammelt in LIZENZEN.txt. Für OpenStreetMap-Daten gilt der
            Hinweis „© OpenStreetMap-Mitwirkende“ (ODbL).
          </li>
          <li>
            <strong>Bearbeitung kennzeichnen.</strong> wheelee hat die Daten der Städte bearbeitet
            (Straße und Hausnummer gelöst, Koordinaten ergänzt). Wo die Lizenz es verlangt, steht im
            Vermerk „Daten von wheelee.de bearbeitet“; lass ihn stehen.
          </li>
          <li>
            Die Zusammenstellung steht unter der{" "}
            <a href="https://opendatacommons.org/licenses/odbl/1-0/" className="underline">
              Open Database License (ODbL) 1.0
            </a>
            . Das heißt vor allem: Quelle nennen, und wer die Datenbank verändert und weitergibt,
            gibt sie unter derselben Lizenz weiter. Kommerzielle Nutzung ist erlaubt.
          </li>
          <li id="haftung">
            <strong>Angaben ohne Gewähr.</strong> Die Daten sind eine Momentaufnahme fremder Quellen
            und können veraltet oder unvollständig sein; ein Parkplatz kann aufgehoben, verlegt oder
            belegt sein. Vor Ort gilt die Beschilderung. Gib diesen Hinweis an die Nutzer:innen
            deines Werkzeugs weiter. wheelee haftet nur, soweit das Gesetz es zwingend verlangt; auf
            Verfügbarkeit, Fortbestand oder Unterstützung des Angebots besteht kein Anspruch.
          </li>
          <li>
            Die Städte und Ämter, aus deren Daten dies entsteht, unterstützen weder wheelee noch
            deine Nutzung. Nenne sie nur als Quelle, nicht als Partner.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Was (noch) nicht dabei ist</h2>
        <ul className="mt-2">
          {excluded.length > 0 && (
            <li>
              <strong>{excluded.join(", ")}:</strong> Die Standorte stehen auf der Karte, dürfen
              aber nicht weitergegeben werden, solange die Stadt nicht zugestimmt hat. Die Anfragen
              laufen.
            </li>
          )}
          <li>
            <strong>Von Nutzer:innen gemeldete Parkplätze</strong> sind enthalten (
            <code>origin = reported</code>), solange sie nicht verworfen wurden. Freitext, Konto und
            Stimmen bleiben draußen; Lage, Anschrift und Zahl der Stellplätze gehen unter der ODbL
            hinaus, wie die Nutzungsbedingungen es vorsehen.
          </li>
          <li>
            Eine Schreibschnittstelle gibt es nicht: Neue Parkplätze und Korrekturen kommen über die
            App.
          </li>
        </ul>
      </section>

      <section>
        <h2>7. Die Felder</h2>
        <p>
          Eine Zeile je Standort, in allen Formaten dieselben Namen. Felder werden in dieser Fassung
          (Schema 1) nicht umbenannt oder entfernt; Neues kommt als zusätzliche Spalte am Ende.
        </p>
        <table className="mt-2 w-full text-left text-sm">
          <caption className="sr-only">Die Felder der Downloads</caption>
          <thead>
            <tr>
              <th scope="col" className="pr-3 pb-1">
                Feld
              </th>
              <th scope="col" className="pb-1">
                Bedeutung
              </th>
            </tr>
          </thead>
          <tbody>
            {FIELDS.map(([name, meaning]) => (
              <tr key={name} className="align-top">
                <th scope="row" className="pr-3 pb-1 font-mono text-xs font-normal">
                  {name}
                </th>
                <td className="pb-1">{meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2>8. Fehler melden</h2>
        <p>
          Findest du einen aufgehobenen, falschen oder fehlenden Parkplatz, melde ihn bitte in der
          App oder über das <Link href="/impressum">Impressum</Link> – <strong>nicht</strong> bei
          der Stadt. Jede Korrektur wirkt in allen Werkzeugen weiter, die auf den Daten aufbauen.
          Soll ein Eintrag aus den Downloads verschwinden, schreib uns; er wird innerhalb von sieben
          Tagen entfernt, auch aus dem Archiv.
        </p>
        {stats && stats.total > 0 && (
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Wie oft abgerufen wird: {stats.last30Days} Abrufe in den letzten 30 Tagen, {stats.total}{" "}
            seit dem {stats.since}. Gezählt werden nur Tag und Art des Abrufs, nichts über die
            Abrufenden.
          </p>
        )}
      </section>
    </LegalPage>
  );
}
