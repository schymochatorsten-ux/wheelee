import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { ensureTracked } from "@/lib/export/response";
import { listArchive, readChanges } from "@/lib/export/state";

/**
 * Änderungsliste und Archiv der Downloads (ToDo 22.3).
 *
 * Beantwortet, was ein Datum nicht kann: **was** sich geändert hat. Je Tag und Stadt
 * stehen die Zahlen der neuen, weggefallenen und geänderten Standorte. Die erste
 * Zeile des Bestands ist der Ausgangsstand; Änderungen davor gibt es nicht
 * nachzuvollziehen.
 */

export const metadata: Metadata = {
  title: "Änderungen und Archiv der Daten – wheelee",
  description:
    "Was sich an den heruntergeladenen Daten geändert hat, und frühere Stände zum Herunterladen.",
  alternates: { canonical: "/daten/aenderungen" },
};

export default function Aenderungen() {
  ensureTracked();
  let changes: ReturnType<typeof readChanges> = [];
  let archive: ReturnType<typeof listArchive> = [];
  try {
    changes = readChanges(300);
    archive = listArchive();
  } catch {
    // Ohne Datenbank bleibt die Seite leer, sie fällt nicht aus.
  }

  return (
    <LegalPage title="Änderungen und Archiv" updated="2026-12-28">
      <section>
        <p>
          Hier steht, was sich an den <Link href="/daten">heruntergeladenen Daten</Link> geändert
          hat – nicht nur wann. Dieselben Angaben liefert die Schnittstelle unter{" "}
          <code>/api/v1/changes</code>.
        </p>
      </section>

      <section>
        <h2>Änderungen</h2>
        {changes.length === 0 ? (
          <p>
            Seit dem Ausgangsstand hat sich noch nichts geändert. Die Liste beginnt mit der ersten
            Änderung; früher gab es sie nicht.
          </p>
        ) : (
          <table className="mt-2 w-full text-left text-sm" data-testid="changes-table">
            <caption className="sr-only">Änderungen je Tag und Stadt</caption>
            <thead>
              <tr>
                <th scope="col" className="pr-3 pb-1">
                  Tag
                </th>
                <th scope="col" className="pr-3 pb-1">
                  Stadt
                </th>
                <th scope="col" className="pr-3 pb-1 text-right">
                  Neu
                </th>
                <th scope="col" className="pr-3 pb-1 text-right">
                  Weg
                </th>
                <th scope="col" className="pb-1 text-right">
                  Geändert
                </th>
              </tr>
            </thead>
            <tbody>
              {changes.map((row, index) => (
                <tr key={`${row.changedOn}-${row.city}-${index}`}>
                  <td className="pr-3 pb-1">{row.changedOn}</td>
                  <th scope="row" className="pr-3 pb-1 font-normal">
                    {row.municipality}
                  </th>
                  <td className="pr-3 pb-1 text-right">{row.added}</td>
                  <td className="pr-3 pb-1 text-right">{row.removed}</td>
                  <td className="pb-1 text-right">{row.changed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section id="archiv">
        <h2>Archiv</h2>
        <p>
          Frühere Stände des Gesamtbestands als GeoJSON, gepackt (gzip), je Tag mit einer Änderung
          einer; es werden höchstens die letzten 200 aufbewahrt. Zum Nachvollziehen älterer
          Auswertungen: Die Daten entsprechen dem Stand des jeweiligen Tages, mit den Lizenzen und
          Hinweisen jener Zeit.
        </p>
        {archive.length === 0 ? (
          <p>Noch kein Stand archiviert.</p>
        ) : (
          <ul className="mt-2 text-sm" data-testid="archive-list">
            {archive.map((entry) => (
              <li key={entry.name}>
                <a href={`/daten/archiv/${entry.name}`} download className="underline">
                  {entry.day}
                </a>{" "}
                ({(entry.bytes / 1024 / 1024).toFixed(1)} MB)
              </li>
            ))}
          </ul>
        )}
      </section>
    </LegalPage>
  );
}
