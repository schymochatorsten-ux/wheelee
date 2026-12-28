"use client";

import { useEffect, useState } from "react";
import { useT } from "@/i18n/context";
import { SettingsSection } from "./SettingsSection";

/**
 * Einstellung der Downloads (ToDo 22.3): Werden von Nutzer:innen gemeldete
 * Parkplätze mitgegeben? Nur für Administratoren; die Prüfung steckt in
 * `/api/admin/export`.
 */
export function AdminExport() {
  const t = useT();
  const [include, setInclude] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/admin/export");
        if (response.ok) {
          setInclude(((await response.json()) as { includeReported: boolean }).includeReported);
        } else setError(t("admin.unauthorized"));
      } catch {
        setError(t("admin.noConnection"));
      }
    })();
  }, [t]);

  async function change(next: boolean) {
    setBusy(true);
    setNote(null);
    setError(null);
    try {
      const response = await fetch("/api/admin/export", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ includeReported: next }),
      });
      const data = (await response.json()) as { includeReported?: boolean; error?: string };
      if (!response.ok || typeof data.includeReported !== "boolean") {
        setError(data.error ?? t("adminMail.saveFailed"));
        return;
      }
      setInclude(data.includeReported);
      setNote(t("adminMail.saved"));
    } catch {
      setError(t("admin.noConnection"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <SettingsSection title={t("adminExport.title")} description={t("adminExport.intro")}>
      {/* Erst nach dem Laden: Sonst ließe sich ein unbekannter Stand überschreiben. */}
      {include !== null && (
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input
            type="checkbox"
            className="size-5"
            checked={include}
            disabled={busy}
            onChange={(event) => void change(event.target.checked)}
          />
          {t("adminExport.includeReported")}
        </label>
      )}
      {note && (
        <p role="status" className="mt-3 text-sm text-green-700 dark:text-green-400">
          {note}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </SettingsSection>
  );
}
