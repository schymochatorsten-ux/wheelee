/**
 * Quellenangabe und Lizenz je Stadt.
 *
 * Für eine veröffentlichte Karte ist die Lizenz keine Formsache: OpenStreetMap
 * steht unter ODbL und verlangt die Namensnennung, und jede amtliche Quelle
 * bringt eigene Bedingungen mit. Wer die Daten weitergibt, ohne sie zu nennen,
 * verletzt die Lizenz – deshalb muss die Oberfläche sie zeigen können.
 *
 * Der Importer schreibt die Lizenz seit 2026-10-10 als eigenes Feld. Ältere
 * Seed-Dateien führen sie nur eingebettet in der Quellenangabe
 * („Titel – Stadt (Lizenz)"); für die zerlegt `splitSource` den Text. Lieber
 * hier an einer Stelle zerlegen als 187 Dateien umschreiben – und wenn eine
 * Stadt neu importiert wird, kommt das Feld ohnehin sauber aus der Quelle.
 */

export interface SourceInfo {
  /** Titel des Datensatzes, ohne angehängte Lizenz. */
  title: string;
  /**
   * Lizenz im Klartext, oder `null`, wenn die Quelle keine nennt.
   *
   * `null` ist ein echtes Ergebnis und kein Fehler: GovData führt bei vielen
   * Datensätzen keine Lizenz. Das zu verschweigen wäre schlechter, als es
   * offen „nicht angegeben" zu nennen.
   */
  license: string | null;
}

/** Formulierungen, mit denen Portale „keine Lizenz hinterlegt" ausdrücken. */
const UNKNOWN = /^(nicht angegeben|unbekannt|keine angabe|none|null)$/iu;

/**
 * Quellenangabe in Titel und Lizenz zerlegen.
 *
 * Erwartet wird die Form, die der Importer schreibt: `Titel – Stadt (Lizenz)`.
 * Alles andere bleibt unverändert als Titel stehen – im Zweifel lieber die
 * Rohangabe zeigen als einen falsch zerlegten Text.
 */
export function splitSource(source: string): SourceInfo {
  const text = source.trim();

  // OpenStreetMap trägt die Lizenz im selben Format, ist aber immer ODbL.
  const match = /^(?<title>.*?)\s*\((?<license>[^()]*)\)\s*$/u.exec(text);
  if (!match?.groups) return { title: text, license: null };

  const license = match.groups.license.trim();
  return {
    title: match.groups.title.trim(),
    license: license.length === 0 || UNKNOWN.test(license) ? null : license,
  };
}

/**
 * Lizenz einer Stadt bestimmen – aus dem eigenen Feld, sonst aus der
 * Quellenangabe.
 */
export function licenseOf(seed: { source: string; license?: string | null }): string | null {
  if (seed.license && !UNKNOWN.test(seed.license.trim())) return seed.license.trim();
  return splitSource(seed.source).license;
}

/**
 * Attributionszeile für eine Stadt: Titel, Quellenvermerk und Lizenz, so wie
 * sie unter der Karte und in der Quellenliste stehen soll.
 *
 * `sourceNote` ist der Quellenvermerk im Wortlaut, den der Bereitsteller
 * verlangt (ToDo 10.27) – die Datenlizenz Deutschland – Namensnennung macht
 * ihn zur Bedingung, wenn er angegeben ist („Bezeichnung des Bereitstellers
 * nach dessen Maßgabe“). Er steht in `data/<stadt>.overrides.json` und wird
 * beim Import in die Seed-Datei übernommen.
 */
export function attributionOf(seed: {
  source: string;
  license?: string | null;
  sourceNote?: string | null;
}): string {
  const { title } = splitSource(seed.source);
  const note = seed.sourceNote?.trim();
  const named = note ? `${title} – ${note}` : title;
  const license = licenseOf(seed);
  // Der Veränderungshinweis steht **vor** der Lizenz: `quellen/page.tsx` schneidet
  // die Lizenz am Ende ab und setzt sie selbst dahinter.
  const changed = requiresChangeNotice(license) ? ` – ${CHANGE_NOTICE}` : "";
  return license ? `${named}${changed} (${license})` : named;
}

/** Der Hinweis, den eine Lizenz mit Namensnennung für bearbeitete Daten verlangt. */
export const CHANGE_NOTICE = "Daten von wheelee.de bearbeitet";

/**
 * Verlangt die Lizenz, Änderungen im Quellenvermerk kenntlich zu machen
 * (ToDo 22.5)?
 *
 * **Die Datenlizenz Deutschland – Namensnennung 2.0 sagt es in Absatz 3**
 * („Veränderungen, Bearbeitungen, neue Gestaltungen oder sonstige Abwandlungen
 * sind im Quellenvermerk mit dem Hinweis zu versehen, dass die Daten geändert
 * wurden“; gelesen am 2026-12-28 auf govdata.de/dl-de/by-2-0), CC BY 4.0 in
 * Abschnitt 3 a) 1. B). wheelee bearbeitet: Straße und Hausnummer werden aus der
 * Bezeichnung gelöst, Koordinaten und Straßennamen ergänzt, Felder
 * vereinheitlicht. **Bis zum 2026-12-28 stand das nirgends.**
 *
 * Nicht betroffen: Zero und CC0 (keine Bedingung) und ODbL (verlangt es für die
 * Weitergabe der Datenbank, nicht für den Vermerk; OpenStreetMap bekommt seinen
 * eigenen).
 */
export function requiresChangeNotice(license: string | null): boolean {
  return license !== null && /Namensnennung|\bCC BY\b/u.test(license);
}

/**
 * Lizenztexte der Lizenzen, die im Bestand vorkommen. Die Datenlizenz
 * Deutschland – Namensnennung verlangt ausdrücklich den „Verweis auf den
 * Lizenztext“; für die übrigen ist der Link schlicht hilfreich. Unbekannte
 * Lizenzen bekommen keinen Link statt eines geratenen.
 */
const LICENSE_URLS: [RegExp, string][] = [
  [
    /Datenlizenz Deutschland – Namensnennung – Version 2\.0/u,
    "https://www.govdata.de/dl-de/by-2-0",
  ],
  [/Datenlizenz Deutschland – Zero – Version 2\.0/u, "https://www.govdata.de/dl-de/zero-2-0"],
  [/Creative Commons Namensnennung 4\.0/u, "https://creativecommons.org/licenses/by/4.0/deed.de"],
  [/Creative Commons Zero|CC0/u, "https://creativecommons.org/publicdomain/zero/1.0/deed.de"],
  [/Open Database License|ODbL/u, "https://opendatacommons.org/licenses/odbl/"],
];

/** Adresse des Lizenztextes, oder `null`, wenn die Lizenz nicht bekannt ist. */
export function licenseUrlOf(license: string | null): string | null {
  if (!license) return null;
  return LICENSE_URLS.find(([pattern]) => pattern.test(license))?.[1] ?? null;
}
