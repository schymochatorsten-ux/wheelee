import { db, now } from "./sqlite";
import type { RatingSummary, RatingVote } from "../types";
import {
  accountFactors,
  assessSpot,
  reportReasons,
  type ReportReason,
  type SpotAssessment,
  type VoteRecord,
} from "../ratings/trust";

/**
 * Bewertungen: „Existiert" und „Existiert nicht mehr" (ToDos 8.1–8.7).
 *
 * **Die Regel, festgelegt am 2026-10-19:**
 *
 * - **Sehen darf jede:r** – Zählerstände und Zeitpunkte stehen in der
 *   Detailansicht, auch ohne Konto.
 * - **Bewerten nur mit Konto**, und zwar in **beide** Richtungen.
 * - **Höchstens eine Stimme je Konto und Parkplatz**, entweder hoch oder
 *   runter.
 *
 * Das weicht von der ursprünglichen Festlegung vom 2026-10-09 ab, nach der
 * der Daumen hoch **ohne** Konto möglich sein sollte. Die Begründung für die
 * Änderung steht in `Erledigt.md`; hier steht sie, damit niemand die
 * Anmeldepflicht für eine Nachlässigkeit hält und „repariert".
 *
 * **Was hier bewusst fehlt: eine Gerätekennung.** Sie war nötig, solange
 * anonym bewertet werden durfte – mit Anmeldepflicht ist das Konto die
 * Zurechnungseinheit, und eine zweite, schwächere daneben wäre nur eine
 * weitere Spur ohne Nutzen (Abschnitt 10: Datensparsamkeit).
 */

/** Eine Stimme, wie die Oberfläche sie kennt. */
export interface OwnVote {
  vote: RatingVote;
  /** Wann zuletzt gesetzt oder geändert. */
  at: string;
}

interface CountRow {
  vote: RatingVote;
  anzahl: number;
  letzte: string | null;
}

const EMPTY = (spotId: string): RatingSummary => ({
  spotId,
  existsCount: 0,
  goneCount: 0,
  lastExistsAt: null,
  lastGoneAt: null,
});

/**
 * Zählerstände und Zeitpunkte zu einem Parkplatz.
 *
 * Maßgeblich ist `COALESCE(updated_at, created_at)` – wann die Stimme
 * **zuletzt gegolten** hat, nicht wann sie zuerst abgegeben wurde. Wer vor
 * einem Jahr bestätigt und gestern auf „existiert nicht mehr" gewechselt ist,
 * soll bei „zuletzt bestätigt am" nicht mit dem alten Datum erscheinen.
 */
export function ratingSummary(spotId: string): RatingSummary {
  const rows = db()
    .prepare(
      `SELECT vote, COUNT(*) AS anzahl, MAX(COALESCE(updated_at, created_at)) AS letzte
         FROM rating
        WHERE spot_id = ?
        GROUP BY vote`,
    )
    .all(spotId) as unknown as CountRow[];

  const summary = EMPTY(spotId);

  for (const row of rows) {
    if (row.vote === "exists") {
      summary.existsCount = Number(row.anzahl);
      summary.lastExistsAt = row.letzte;
    } else {
      summary.goneCount = Number(row.anzahl);
      summary.lastGoneAt = row.letzte;
    }
  }

  return summary;
}

/** Die eigene Stimme zu einem Parkplatz, oder `null`. */
export function ownVote(spotId: string, accountId: string): OwnVote | null {
  const row = db()
    .prepare(
      `SELECT vote, COALESCE(updated_at, created_at) AS at
         FROM rating WHERE spot_id = ? AND account_id = ?`,
    )
    .get(spotId, accountId) as { vote: RatingVote; at: string } | undefined;

  return row ? { vote: row.vote, at: row.at } : null;
}

/** Eine abgegebene Stimme mit Parkplatz – für die Übersicht im Konto (ToDo 11.4). */
export interface OwnRating extends OwnVote {
  spotId: string;
}

/**
 * Alle Stimmen **eines** Kontos, die jüngste zuerst.
 *
 * Der Parameter ist die Konto-Kennung aus der Sitzung, nie etwas aus der
 * Anfrage – es gibt keinen Weg, damit fremde Stimmen abzurufen.
 */
export function ownRatings(accountId: string): OwnRating[] {
  const rows = db()
    .prepare(
      `SELECT spot_id AS spotId, vote, COALESCE(updated_at, created_at) AS at
         FROM rating WHERE account_id = ?
        ORDER BY COALESCE(updated_at, created_at) DESC, spot_id`,
    )
    .all(accountId) as unknown as OwnRating[];

  return rows.map((row) => ({ spotId: row.spotId, vote: row.vote, at: row.at }));
}

/**
 * Die eigene Stimme zurückziehen, in welche Richtung sie auch ging.
 *
 * Anders als `castVote` ohne Umschalten: Wer in der Übersicht „Zurückziehen"
 * tippt, will die Stimme los sein, nicht die Gegenrichtung abgeben.
 * Wirkungslos (`false`), wenn es keine gibt – so bleibt ein doppeltes
 * Antippen folgenlos.
 */
export function withdrawVote(spotId: string, accountId: string): boolean {
  const result = db()
    .prepare("DELETE FROM rating WHERE spot_id = ? AND account_id = ?")
    .run(spotId, accountId);
  return Number(result.changes) > 0;
}

/**
 * Stimme abgeben, umdrehen oder zurücknehmen.
 *
 * Der Rückgabewert sagt, was geschehen ist – die Oberfläche braucht das, um
 * den Knopf richtig zu zeichnen.
 *
 * **Dreimal dieselbe Richtung ist keine dreifache Stimme, sondern ein
 * Umschalter.** Das ist die einzige Bedienung, die sich erklären lässt: Wer
 * den schon gedrückten Daumen noch einmal antippt, will ihn zurücknehmen –
 * alles andere wäre ein Knopf, der beim zweiten Druck nichts tut.
 *
 * **Die Stimme lässt sich jederzeit ändern, und das ist kein Schlupfloch.**
 * Ein Parkplatz, den jemand vor einem Jahr bestätigt hat, kann heute
 * aufgehoben sein. Wäre die erste Stimme endgültig, könnte ausgerechnet die
 * Person, die am besten Bescheid weiß, die Korrektur nicht melden. Die Grenze
 * „höchstens eine" bleibt dabei gewahrt – es wird ersetzt, nicht ergänzt.
 */
export type VoteResult = "gesetzt" | "geaendert" | "zurueckgenommen";

export function castVote(spotId: string, accountId: string, vote: RatingVote): VoteResult {
  const existing = ownVote(spotId, accountId);

  if (existing?.vote === vote) {
    db().prepare("DELETE FROM rating WHERE spot_id = ? AND account_id = ?").run(spotId, accountId);
    return "zurueckgenommen";
  }

  if (existing) {
    db()
      .prepare("UPDATE rating SET vote = ?, updated_at = ? WHERE spot_id = ? AND account_id = ?")
      .run(vote, now(), spotId, accountId);
    return "geaendert";
  }

  db()
    .prepare("INSERT INTO rating (spot_id, account_id, vote, created_at) VALUES (?, ?, ?, ?)")
    .run(spotId, accountId, vote, now());
  return "gesetzt";
}

/**
 * Parkplätze, die mehrfach als „existiert nicht mehr" gemeldet wurden
 * (ToDo 8.9).
 *
 * **Gezählt werden Konten, nicht Stimmen** – das ist durch die
 * Eindeutigkeitsbedingung ohnehin dasselbe, und genau deshalb ist diese Liste
 * belastbar: Zehn Meldungen heißen zehn verschiedene Menschen, nicht
 * zehnmal dieselbe Person mit frisch geleertem Browser.
 *
 * Die Liste ändert **nichts** an den Daten (8.6). Sie sagt einem Menschen,
 * wo er nachsehen sollte.
 */
/** Ein Parkplatz der Prüfliste, mit gewichteten Summen und Begründung (ToDo 11.6). */
export interface ReportedSpot extends SpotAssessment {
  spotId: string;
  reasons: ReportReason[];
}

/**
 * Die Prüfliste mit Vertrauensstufen (11.6).
 *
 * **Die Auswahl ist unverändert:** Wer mindestens `minimum` Meldungen hat,
 * steht drauf – die Gewichtung sortiert und erklärt nur, sie schließt nichts
 * aus. Alle Stimmen werden einmal gelesen, weil der Konto-Faktor aus der
 * Übereinstimmung über **alle** Parkplätze entsteht.
 *
 * Ändert nichts an den Parkplatzdaten (8.6).
 */
export function reportedSpots(minimum = 2, at: Date = new Date()): ReportedSpot[] {
  const rows = db()
    .prepare(
      `SELECT spot_id AS spotId, account_id AS accountId, vote,
              COALESCE(updated_at, created_at) AS at
         FROM rating`,
    )
    .all() as unknown as VoteRecord[];

  const factors = accountFactors(rows);
  const bySpot = new Map<string, VoteRecord[]>();
  for (const row of rows) {
    const list = bySpot.get(row.spotId);
    if (list) list.push(row);
    else bySpot.set(row.spotId, [row]);
  }

  const result: ReportedSpot[] = [];
  for (const [spotId, votes] of bySpot) {
    const assessment = assessSpot(votes, factors, at);
    if (assessment.goneCount < minimum) continue;
    result.push({ spotId, ...assessment, reasons: reportReasons(assessment, minimum) });
  }

  return result.sort((a, b) => b.goneCount - a.goneCount || a.spotId.localeCompare(b.spotId));
}

/**
 * Die am stärksten als aufgehoben gemeldeten Plätze (ToDo 8.17).
 *
 * **Unabhängig von der Mindestzahl der Prüfliste** – sie beantwortet eine
 * andere Frage: nicht „was hat die Schwelle erreicht?", sondern „wo sollte ich
 * zuerst von Hand entscheiden?". Sortiert nach dem **Überhang** (Meldungen
 * minus Bestätigungen), weil genau er über das Ausblenden entscheidet
 * (`spot-moderation.ts`); bei Gleichstand nach der Zahl der Meldungen.
 */
export function mostReportedSpots(limit = 10, at: Date = new Date()): ReportedSpot[] {
  const ueberhang = (entry: ReportedSpot) => entry.goneCount - entry.existsCount;
  return reportedSpots(1, at)
    .sort(
      (a, b) =>
        ueberhang(b) - ueberhang(a) ||
        b.goneCount - a.goneCount ||
        a.spotId.localeCompare(b.spotId),
    )
    .slice(0, limit);
}

/** Alle Stimmen zusammengezählt – für die Übersicht in der Verwaltung (8.17). */
export interface RatingTotals {
  votes: number;
  exists: number;
  gone: number;
  /** Wie viele verschiedene Parkplätze überhaupt eine Stimme haben. */
  spots: number;
  /** Wie viele verschiedene Konten abgestimmt haben. */
  accounts: number;
}

export function ratingTotals(): RatingTotals {
  const row = db()
    .prepare(
      `SELECT COUNT(*) AS votes,
              SUM(CASE WHEN vote = 'exists' THEN 1 ELSE 0 END) AS existsVotes,
              SUM(CASE WHEN vote = 'gone' THEN 1 ELSE 0 END) AS goneVotes,
              COUNT(DISTINCT spot_id) AS spots,
              COUNT(DISTINCT account_id) AS accounts
         FROM rating`,
    )
    .get() as {
    votes: number;
    existsVotes: number | null;
    goneVotes: number | null;
    spots: number;
    accounts: number;
  };
  // SUM über eine leere Tabelle ist NULL, nicht 0.
  return {
    votes: Number(row.votes),
    exists: Number(row.existsVotes ?? 0),
    gone: Number(row.goneVotes ?? 0),
    spots: Number(row.spots),
    accounts: Number(row.accounts),
  };
}

export function spotsReportedGone(minimum = 2): { spotId: string; goneCount: number }[] {
  const rows = db()
    .prepare(
      `SELECT spot_id AS spotId, COUNT(*) AS goneCount
         FROM rating
        WHERE vote = 'gone'
        GROUP BY spot_id
       HAVING COUNT(*) >= ?
        ORDER BY COUNT(*) DESC, spot_id`,
    )
    .all(minimum) as unknown as { spotId: string; goneCount: number }[];

  return rows.map((row) => ({ spotId: row.spotId, goneCount: Number(row.goneCount) }));
}
