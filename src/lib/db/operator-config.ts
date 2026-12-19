import { db, now } from "./sqlite";

/**
 * Name und Anschrift für das Impressum, in der Verwaltung gepflegt (ToDo 10.2a).
 *
 * In der Datenbank und nicht im Quelltext: Die Anschrift ist eine Wohnadresse
 * und soll nicht in die Git-Historie. In der Datenbank und nicht nur in der
 * `.env`: An die kommt nur, wer Zugang zum NAS hat.
 */
export interface OperatorConfig {
  name: string;
  /** Zeilenweise, wie auf dem Briefumschlag. */
  address: string;
}

export function readOperatorConfig(): OperatorConfig | null {
  const row = db().prepare("SELECT name, address FROM operator_config WHERE id = 1").get();
  return row ? { name: String(row.name), address: String(row.address) } : null;
}

/** Beides leer verwirft die Zeile – dann gilt wieder die Umgebung. */
export function saveOperatorConfig(input: OperatorConfig, accountId: string | null): void {
  if (!input.name && !input.address) {
    db().prepare("DELETE FROM operator_config WHERE id = 1").run();
    return;
  }
  db()
    .prepare(
      `INSERT INTO operator_config (id, name, address, updated_at, updated_by)
       VALUES (1, ?, ?, ?, ?)
       ON CONFLICT (id) DO UPDATE SET
         name = excluded.name,
         address = excluded.address,
         updated_at = excluded.updated_at,
         updated_by = excluded.updated_by`,
    )
    .run(input.name, input.address, now(), accountId);
}
