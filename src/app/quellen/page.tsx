import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { licenseUrlOf } from "@/lib/parking/license";
import { getCities } from "@/lib/parking/spots";

/**
 * Quellen und Lizenzen auf einer Seite (ToDo 19.8).
 *
 * dl-de/by-2.0 und ODbL verlangen den Quellenvermerk. Er stand bisher nur in
 * der Städteliste, die in der Oberfläche ausgeblendet ist (9.11) – wer nach
 * der Herkunft der Daten fragt, fand nichts. Hier steht er gebündelt: eine
 * Zeile je Quelle, darunter die Städte, die sie liefert.
 *
 * Aus denselben Seed-Dateien gebaut wie die Karte, also nie älter als die
 * Daten. Deutsch, wie die übrigen Seiten für Rechtliches (D-08).
 */

export const metadata: Metadata = {
  title: "Quellen und Lizenzen – wheelee",
  description: "Woher die Parkplatzdaten stammen und unter welcher Lizenz.",
  alternates: { canonical: "/quellen" },
};

/**
 * Die Quellenangabe ohne die Lizenz am Ende (ToDo 10.26). `attribution` ist
 * „Titel (Lizenz)“, weil sie so unter der Karte steht; hier folgt die Lizenz
 * aber ohnehin nach dem Gedankenstrich – sonst stand sie zweimal da. Nicht
 * über `splitSource`: Lizenzen wie „… 4.0 (CC BY 4.0)“ tragen selbst Klammern.
 */
function ohneLizenz(attribution: string, license: string | null): string {
  const suffix = license ? ` (${license})` : "";
  return suffix && attribution.endsWith(suffix)
    ? attribution.slice(0, -suffix.length)
    : attribution;
}

/** Lizenzname, verlinkt auf den Lizenztext, wo er bekannt ist (ToDo 10.27). */
function Lizenz({ license }: { license: string | null }) {
  if (!license) return <>Lizenz nicht angegeben</>;
  const url = licenseUrlOf(license);
  return url ? <a href={url}>{license}</a> : <>{license}</>;
}

export default function Quellen() {
  const groups = new Map<
    string,
    { attribution: string; license: string | null; sourceUrl?: string; cities: string[] }
  >();
  for (const city of getCities()) {
    const key = `${city.attribution}\u0000${city.license ?? ""}\u0000${city.sourceUrl ?? ""}`;
    const group = groups.get(key) ?? {
      attribution: city.attribution,
      license: city.license,
      sourceUrl: city.sourceUrl,
      cities: [],
    };
    group.cities.push(city.name);
    groups.set(key, group);
  }
  const sorted = [...groups.values()].sort(
    (a, b) =>
      b.cities.length - a.cities.length || a.attribution.localeCompare(b.attribution, "de-DE"),
  );

  return (
    <LegalPage title="Quellen und Lizenzen" updated="2026-12-28">
      <section>
        <h2>Karte und Standorte</h2>
        <p>
          Kartendarstellung und der größte Teil der Parkplatzdaten:{" "}
          <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap-Mitwirkende</a>, Open
          Database License (ODbL). Gemeindenamen und -schlüssel: © Bundesamt für Kartographie und
          Geodäsie (2026), Datenlizenz Deutschland – Namensnennung – Version 2.0.
        </p>
      </section>

      <section>
        <h2>Bearbeitung der Daten</h2>
        <p>
          wheelee übernimmt die Daten der Städte nicht unverändert: Straße und Hausnummer werden aus
          der Bezeichnung gelöst, fehlende Koordinaten und Straßennamen ergänzt und die Felder
          vereinheitlicht. Wo die Lizenz es verlangt (Datenlizenz Deutschland – Namensnennung, CC
          BY), steht deshalb im Quellenvermerk „Daten von wheelee.de bearbeitet“. Die Daten stimmen
          nach der Bearbeitung nicht mehr in jedem Detail mit denen der Stadt überein; Fehler bitte
          an wheelee melden, nicht an die Stadt.
        </p>
        <p>
          Die Daten gibt es auch zum Herunterladen, mit Quelle, Lizenz und Vermerk je Eintrag:{" "}
          <Link href="/daten">Daten herunterladen</Link>.
        </p>
      </section>

      <section>
        <h2>Quellen je Stadt</h2>
        <p>
          Die Daten sind unvollständig und können veraltet sein; im Zweifel gelten die Schilder vor
          Ort. {sorted.length} Quellen, nach Zahl der Städte geordnet.
        </p>
        <ul>
          {sorted.map((group) => (
            <li key={`${group.attribution}${group.license}${group.sourceUrl}`}>
              <strong>
                {group.sourceUrl ? (
                  <a href={group.sourceUrl}>{ohneLizenz(group.attribution, group.license)}</a>
                ) : (
                  ohneLizenz(group.attribution, group.license)
                )}
              </strong>
              {" – "}
              <Lizenz license={group.license} /> (
              {group.cities.length === 1 ? "1 Stadt" : `${group.cities.length} Städte`}
              {group.cities.length <= 12 ? `: ${group.cities.join(", ")}` : ""})
            </li>
          ))}
        </ul>
      </section>
    </LegalPage>
  );
}
