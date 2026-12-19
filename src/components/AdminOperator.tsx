"use client";

import { useEffect, useState } from "react";
import { useT } from "@/i18n/context";
import { SettingsSection } from "./SettingsSection";

/**
 * Name und Anschrift für das Impressum (ToDo 10.2a) – nur für Administratoren.
 * Die Zugangsprüfung steckt in `/api/admin/operator`.
 */
export function AdminOperator() {
  const t = useT();
  const [form, setForm] = useState<{ name: string; address: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const response = await fetch("/api/admin/operator");
        if (response.ok) setForm((await response.json()) as { name: string; address: string });
        else setError(t("admin.unauthorized"));
      } catch {
        setError(t("admin.noConnection"));
      }
    })();
  }, [t]);

  async function save() {
    setBusy(true);
    setNote(null);
    setError(null);
    try {
      const response = await fetch("/api/admin/operator", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { name: string; address: string; error?: string };
      if (!response.ok) {
        setError(data.error ?? t("adminMail.saveFailed"));
        return;
      }
      setForm(data);
      setNote(t("adminMail.saved"));
    } catch {
      setError(t("admin.noConnection"));
    } finally {
      setBusy(false);
    }
  }

  const field =
    "mt-1 w-full min-h-11 rounded-xl bg-neutral-200/80 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:bg-neutral-800/70";

  return (
    <SettingsSection title={t("adminOperator.title")} description={t("adminOperator.intro")}>
      {/* Erst nach dem Laden: Ein leeres Formular ließe sich sonst über die
          gespeicherten Angaben speichern. */}
      {form && (
        <div className="space-y-3">
          <label className="block text-sm">
            {t("adminOperator.name")}
            <input
              className={field}
              value={form.name}
              maxLength={200}
              autoComplete="off"
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label className="block text-sm">
            {t("adminOperator.address")}
            <textarea
              className={field}
              rows={3}
              value={form.address}
              maxLength={500}
              autoComplete="off"
              onChange={(event) => setForm({ ...form, address: event.target.value })}
            />
          </label>
          <button
            type="button"
            className="min-h-11 rounded-xl bg-neutral-200/80 px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-50 dark:bg-neutral-800"
            disabled={busy}
            onClick={() => void save()}
          >
            {t("adminMail.save")}
          </button>
        </div>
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
