import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ALL, buildExport, excludedCityNames } from "@/lib/export/build";
import { FORMAT_INFO, fileName, type Format } from "@/lib/export/render";

/**
 * Daten herunterladen (ToDo 22.3).
 *
 * Wie die anderen Rechtsseiten **deutsch** und im Rahmen von `LegalPage`: Sie
 * richtet sich an Menschen, die damit etwas bauen, und der Wortlaut (Lizenz,
 * Haftung) soll an einer Stelle stehen und nicht neunmal übersetzt werden.
 *
 * **Die Seite sagt, was es noch nicht gibt** (Schnittstelle, Änderungsliste,
 * gemeldete Plätze, Bundesländer) – ein Angebot, das mehr verspricht, als es
 * hält, wäre schlimmer als ein kleines.
 */

export const metadata: Metadata = {
  title: "Daten herunterladen – wheelee",
  description:
    "Die Behindertenparkplätze von wheelee als GeoJSON, CSV und Excel herunterladen – kostenlos, mit Quelle und Lizenz je Eintrag und mit Datum der letzten Änderung.",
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
  { format: "zip", what: "Alle Formate zusammen mit LIESMICH, LIZENZEN.txt und SOURCES.json." },
];

const FIELDS: readonly [string, string][] = [
  ["id", "Beständige Kennung des Standorts"],
  ["city / municipality", "Adress-Kürzel und Name der Stadt oder Gemeinde"],
  ["label", "Bezeichnung des Standorts, wie die Quelle sie nennt"],
  ["street / house_number", "Straße und Hausnummer, soweit erkennbar"],
  ["note / district / time_restriction", "Hinweis, Stadtteil, zeitliche Beschränkung"],
  ["space_count", "Zahl der Stellplätze am Standort"],
  ["lat / lng", "Koordinate (WGS 84); im GeoJSON in der Geometrie"],
  ["geo_accuracy", "house, street oder approximate: wie genau die Koordinate ist"],
  ["origin", "import (amtliche Liste der Stadt) oder osm (OpenStreetMap)"],
  ["certainty", "Wie sicher es den Platz gibt (z. B. von beiden Quellen bestätigt)"],
  ["source / source_url", "Wer die Daten bereitstellt und wo der Datensatz liegt"],
  ["license / license_url", "Lizenz dieses Eintrags und ihr Text"],
  ["attribution", "Der Quellenvermerk, den du mitführen musst – im Wortlaut"],
  ["modified", "true: wheelee hat die Daten bearbeitet (Hinweis steht im Vermerk)"],
  ["imported_at", "Tag, an dem die Quelle zuletzt geholt wurde"],
];

export default function Daten() {
  const all = buildExport(ALL);
  const excluded = excludedCityNames();
  const stand = all?.meta.lastChanged;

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
        <h2>2. Eine einzelne Stadt</h2>
        <p>
          Auf der Seite jeder Stadt (<Link href="/parkplaetze">Alle Städte</Link>) steht ein Block
          „Diese Stadt herunterladen“. Die Adresse ist immer gleich aufgebaut, mit dem Kürzel der
          Stadt aus ihrer Seitenadresse:
        </p>
        <pre className="mt-2 rounded-lg bg-neutral-100 p-3 text-xs break-all whitespace-pre-wrap dark:bg-neutral-800">
          {`https://wheelee.de/daten/stadt/wheelee-<kürzel>.geojson
https://wheelee.de/daten/stadt/wheelee-<kürzel>.csv
https://wheelee.de/daten/stadt/wheelee-<kürzel>-excel.csv
https://wheelee.de/daten/stadt/wheelee-<kürzel>.xlsx
https://wheelee.de/daten/stadt/wheelee-<kürzel>.zip`}
        </pre>
        <p>
          Wer viele Städte braucht, nimmt den Gesamtbestand: Abrufe werden je Herkunft gedrosselt
          (60 in zehn Minuten).
        </p>
      </section>

      <section>
        <h2>3. Wie aktuell die Daten sind</h2>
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
          <code>last_changed</code> im GeoJSON, Blatt „Hinweise“ in Excel, LIESMICH im Paket) und in
          den Kopfzeilen <code>Last-Modified</code> und <code>ETag</code>: Wer regelmäßig abruft,
          bekommt <code>304</code>, solange sich nichts geändert hat.
        </p>
      </section>

      <section>
        <h2>4. Lizenz und Vermerk – was du tun musst</h2>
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
          <li>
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
        <h2>5. Was (noch) nicht dabei ist</h2>
        <ul className="mt-2">
          {excluded.length > 0 && (
            <li>
              <strong>{excluded.join(", ")}:</strong> Die Standorte stehen auf der Karte, dürfen
              aber nicht weitergegeben werden, solange die Stadt nicht zugestimmt hat. Die Anfragen
              laufen.
            </li>
          )}
          <li>
            <strong>Von Nutzer:innen gemeldete Parkplätze</strong> sind noch nicht enthalten (ihre
            Zusage gilt erst seit dem 28.12.2026).
          </li>
          <li>
            Es gibt noch <strong>keine Schnittstelle</strong> (API), keine Auswahl nach Bundesland,
            keine Änderungsliste und keine weiteren Formate (KML, GPX, GeoPackage). Das kommt, wenn
            es gebraucht wird – sag gern, was du brauchst (<Link href="/impressum">Impressum</Link>
            ).
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Die Felder</h2>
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
        <h2>7. Fehler melden</h2>
        <p>
          Findest du einen aufgehobenen, falschen oder fehlenden Parkplatz, melde ihn bitte in der
          App oder über das <Link href="/impressum">Impressum</Link> – <strong>nicht</strong> bei
          der Stadt. Jede Korrektur wirkt in allen Werkzeugen weiter, die auf den Daten aufbauen.
          Soll ein Eintrag aus den Downloads verschwinden, schreib uns; er wird innerhalb von sieben
          Tagen entfernt.
        </p>
      </section>
    </LegalPage>
  );
}
