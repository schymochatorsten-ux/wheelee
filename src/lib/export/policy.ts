/**
 * Was in die Downloads darf (ToDo 22.3) – und was nicht.
 *
 * **Das ist die Stelle, an der eine Lizenzverletzung entstünde.** Eine Stadt, die
 * hier fälschlich durchkommt, wird an Dritte weitergegeben, ohne dass ihre
 * Lizenz es erlaubt, und niemand bemerkt es, bis die Stadt es tut. Deshalb
 * zwei Sperren, die sich ergänzen:
 *
 * 1. **Eine Positivliste der Lizenzen.** Nur was hier ausdrücklich steht, geht
 *    hinaus. Eine neue oder unbekannte Lizenz, eine fehlende Angabe – draußen,
 *    bis jemand sie gelesen hat.
 * 2. **Eine Sperrliste einzelner Städte**, deren Lizenz formal passt oder
 *    fehlt, deren Bedingungen die Weitergabe aber ausnehmen oder offenlassen.
 *
 * Auf der Karte bleiben gesperrte Städte stehen; gesperrt ist nur die
 * **Weitergabe**.
 */

/** Städte, die nicht in die Downloads dürfen, mit dem Grund (nicht öffentlich). */
export const BLOCKED_CITIES: Readonly<Record<string, string>> = {
  bremen:
    "Die Erlaubnis der VMZ gilt der Darstellung auf der Karte; die Seiten stehen unter CC BY-NC-ND (ToDo 22.2).",
  bottrop: "Lizenz ungeklärt, die Antwort der Stadt steht aus (ToDo 2d.15, 22.2).",
  mannheim:
    "Datenlizenz Deutschland, aber der Metadatensatz verlangt bei den Nutzungsbedingungen Absprache mit dem Ansprechpartner; Antwort steht aus (ToDo 22.2).",
};

/**
 * Lizenzen, die die Weitergabe an Dritte ausdrücklich erlauben:
 *
 * - ODbL (OpenStreetMap), unter der auch die Ausgabe steht,
 * - Datenlizenz Deutschland – Namensnennung und Zero, Version 2.0 (Absatz 1:
 *   „an Dritte übermittelt“; gelesen am 2026-12-28),
 * - Creative Commons Namensnennung 4.0 und CC0.
 */
const ALLOWED_LICENSES: readonly RegExp[] = [
  /\bODbL\b|Open Database License/u,
  /^Datenlizenz Deutschland – (Namensnennung|Zero) – Version 2\.0$/u,
  /^Creative Commons Namensnennung 4\.0/u,
  /^Creative Commons Zero|^CC0\b/u,
];

/**
 * Ab wann gemeldete Plätze weitergegeben werden dürfen: dem Tag, an dem die
 * Nutzungsbedingungen mit der Zusage online gingen (22.1). Was früher gemeldet
 * wurde, deckt sie nicht. Es gibt derzeit nichts davor (Torsten, 2026-12-28);
 * die Grenze bleibt als Sicherung.
 */
export const REPORTED_FROM = "2026-12-28T00:00:00.000Z";

/** Quellenvermerk und Lizenz der gemeldeten Plätze, wie die Nutzungsbedingungen sie vorsehen. */
export const REPORTED_SOURCE = "Meldung aus der App";
export const REPORTED_ATTRIBUTION =
  "Gemeldet von Nutzer:innen von wheelee.de (Open Database License (ODbL))";

export type ExportDecision = { allowed: true } | { allowed: false; reason: string };

/** Darf diese Stadt mit dieser Lizenz in die Downloads? */
export function exportDecision(slug: string, license: string | null): ExportDecision {
  const blocked = BLOCKED_CITIES[slug];
  if (blocked) return { allowed: false, reason: blocked };
  if (!license) return { allowed: false, reason: "Keine Lizenz angegeben." };
  if (!ALLOWED_LICENSES.some((pattern) => pattern.test(license))) {
    return { allowed: false, reason: `Lizenz „${license}“ nicht für die Weitergabe freigegeben.` };
  }
  return { allowed: true };
}

/** Die ODbL, einheitlich benannt (der Bestand kennt „ODbL“ und die Langform). */
export const ODBL_NAME = "Open Database License (ODbL)";

/** Lizenzname für die Ausgabe: ODbL in einer Schreibweise, alles andere unverändert. */
export function exportLicenseName(license: string): string {
  return /\bODbL\b|Open Database License/u.test(license) ? ODBL_NAME : license;
}
