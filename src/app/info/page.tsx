import type { Metadata } from "next";
import Link from "next/link";
import { localeTag, translator } from "@/i18n";
import { getLocale } from "@/i18n/server";
import { contactEmail } from "@/lib/legal/operator";
import { publicReach } from "@/lib/visits";

/**
 * Worum es bei wheelee geht (ToDo 19.11): kurz sagen, wofür die Seite da ist,
 * und um Rückmeldungen bitten – nur mit der Gemeinschaft entstehen aktuelle
 * Daten.
 *
 * Anders als Impressum und Datenschutzerklärung folgt der Text der Sprache der
 * Oberfläche (`info.*`, alle neun Sprachen), er ist also keine Ausnahme nach
 * D-08. Eigener Rahmen statt `LegalPage`, weil dessen Text fest auf Deutsch
 * steht und einen Hinweis „nur deutsch maßgeblich" trägt.
 */

/** Karte im Stil der Einstellungen (dasselbe Glas wie `SettingsPanel`). */
const CARD =
  "rounded-2xl border border-neutral-200/70 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900";

export async function generateMetadata(): Promise<Metadata> {
  const t = translator(await getLocale());
  return {
    title: `${t("settings.info")} – wheelee`,
    description: t("info.lead"),
    alternates: { canonical: "/info" },
  };
}

export default async function Info() {
  const locale = await getLocale();
  const t = translator(locale);
  const reach = publicReach();
  const kontakt = contactEmail();

  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto max-w-2xl px-4 py-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-blue-800 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:text-blue-300"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            ‹
          </span>{" "}
          {t("error.backToMap")}
        </Link>

        <h1 className="mt-3 text-[28px] leading-tight font-bold tracking-tight text-blue-800 dark:text-blue-200">
          {t("settings.info")}
        </h1>
        <p className="mt-3 text-lg leading-snug">{t("info.lead")}</p>
        {reach !== null && (
          <p className="mt-3 text-sm font-medium text-blue-800 dark:text-blue-300">
            {t("info.reach", { count: reach.toLocaleString(localeTag(locale)) })}
          </p>
        )}

        <div className="mt-6 space-y-6 text-sm leading-relaxed">
          <section className={CARD}>
            <h2 className="text-base font-semibold">{t("info.goal.title")}</h2>
            <p className="mt-1">{t("info.goal.text")}</p>
          </section>

          <section className={CARD}>
            <h2 className="text-base font-semibold">{t("info.how.title")}</h2>
            <ol className="mt-1 list-decimal space-y-1 pl-5">
              <li>{t("info.how.1")}</li>
              <li>{t("info.how.2")}</li>
              <li>{t("info.how.3")}</li>
            </ol>
          </section>

          <section className={CARD}>
            <h2 className="text-base font-semibold">{t("info.data.title")}</h2>
            <p className="mt-1">{t("info.data.text")}</p>
            {/*
              Verweis auf die Zahlen (ToDo 21.3). Wer das Projekt empfehlen
              soll – ein Verband, eine Redaktion –, fragt als Erstes „wie
              viele Städte?". Ohne diesen Weg steht die Antwort auf einer
              Seite, die von hier aus niemand findet. Der Text dafür gibt es
              schon als Beschriftung in den Einstellungen; ein neuer Satz in
              neun Sprachen wäre dafür zu viel.
            */}
            <p className="mt-2">
              <Link
                href="/abdeckung"
                className="font-medium text-blue-800 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:text-blue-300"
              >
                {t("settings.coverage")}
              </Link>
            </p>
          </section>

          <section className="rounded-2xl border border-blue-300/60 bg-blue-50/80 p-4 dark:border-blue-700/60 dark:bg-blue-950/60">
            <h2 className="text-base font-semibold">{t("info.help.title")}</h2>
            <p className="mt-1">{t("info.help.text")}</p>
          </section>

          <section className={CARD}>
            <h2 className="text-base font-semibold">{t("info.free.title")}</h2>
            <p className="mt-1">{t("info.free.text")}</p>
          </section>

          {/*
            Kontaktadresse (ToDo 21.3). **Nur hier und im Impressum, nicht an
            jedem Parkplatz:** Fehler zu einzelnen Standorten gehören in die
            Rückmeldung, die am Parkplatz hängt – eine Mail ohne diesen Bezug
            kostet eine Rückfrage. Diese Adresse ist für die, die das Projekt
            als Ganzes ansprechen: Verbände, Presse, Verwaltungen.

            Die Adresse kommt aus derselben Umgebungsvariable wie das
            Impressum. Fehlt sie, fehlt der Abschnitt – nie ein Platzhalter.
          */}
          {kontakt && (
            <section className={CARD}>
              <h2 className="text-base font-semibold">{t("info.contact.title")}</h2>
              <p className="mt-1">{t("info.contact.text")}</p>
              <p className="mt-2">
                <a
                  href={`mailto:${kontakt}`}
                  className="font-medium text-blue-800 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:text-blue-300"
                >
                  {kontakt}
                </a>
              </p>
            </section>
          )}
        </div>

        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-blue-700 px-4 text-sm font-medium text-white hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {t("info.toMap")}
        </Link>
      </div>
    </main>
  );
}
