"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useT } from "@/i18n/context";
import type { ParkingSpot } from "@/lib/types";
import { FeedbackForm } from "./FeedbackForm";

/**
 * Knopf, der das Rückmeldeformular öffnet (ToDo 17.3).
 *
 * Vorher öffnete er das Mailprogramm. Das ist entfallen – die Begründung steht
 * in `src/lib/feedback.ts`. Was bleibt, ist der Ort: Der Knopf steht in den
 * Einstellungen **und** in der Detailansicht eines Parkplatzes, denn nur dort
 * weiß die Meldung, worum es geht.
 */

interface FeedbackButtonProps {
  /** Betroffener Parkplatz, falls die Meldung aus der Detailansicht kommt. */
  spot?: ParkingSpot | null;
  /** Adresse des angemeldeten Kontos, als Vorbelegung des Feldes. */
  accountEmail?: string | null;
  /** Unauffälligere Darstellung für die Detailansicht. */
  variant?: "primary" | "subtle";
}

export function FeedbackButton({
  spot = null,
  accountEmail = null,
  variant = "primary",
}: FeedbackButtonProps) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);

  /*
   * Fokus hinein und nach dem Schließen zurück auf den Knopf. Ohne das
   * springt die Tastaturbedienung an den Seitenanfang, und wer mit
   * Screenreader arbeitet, erfährt gar nicht, dass sich etwas geöffnet hat.
   */
  useEffect(() => {
    if (!open) return;
    dialog.current?.querySelector<HTMLElement>("button, textarea, input")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    /*
     * **Die Seite darunter steht still, solange das Formular offen ist**
     * (gemeldet am 2026-11-11: die Einstellungen scrollten hinter dem
     * Fenster weg). Beim Wischen über dem halbdurchsichtigen Hintergrund
     * scrollte die Liste darunter; man schloss das Fenster und stand an
     * einer anderen Stelle der Seite, als man es verlassen hatte. Das
     * Formular selbst scrollt weiter – es ist höher als ein Telefon.
     */
    const vorher = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = vorher;
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  const className =
    variant === "primary"
      ? "flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-700 px-4 text-center font-medium text-white hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
      : "flex min-h-12 w-full items-center justify-center rounded-xl bg-neutral-200/80 px-4 text-center font-medium focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:bg-neutral-800";

  return (
    <>
      <button ref={opener} type="button" onClick={() => setOpen(true)} className={className}>
        {spot ? t("feedback.reportSpot") : t("feedback.reportOrSuggest")}
      </button>

      {/*
        **Das Fenster hängt am `body`, nicht an seiner Stelle im Baum**
        (gemeldet am 2026-11-11: Es lag hinter der Liste darunter). Der Knopf
        steht in einer Gruppe mit `backdrop-blur`, und ein Weichzeichner
        eröffnet einen eigenen Stapelzusammenhang: Darin ist `z-[2000]` nur
        innerhalb der Gruppe groß, und jede später gezeichnete Gruppe liegt
        darüber. Ein noch größerer Wert hätte daran nichts geändert – das ist
        der Grund, warum „z-index hilft nicht“ hier kein Rätsel ist.
      */}
      {open &&
        createPortal(
          <div
            // Über allem, auch über der Detailansicht (z-[1000]) und der Karte:
            // Das Formular ist in diesem Moment die Hauptsache.
            className="fixed inset-0 z-[2000] flex items-end justify-center sm:items-center"
            role="presentation"
          >
            {/* Klick daneben schließt. Ein Formular, das nur über einen kleinen
              Knopf zu verlassen ist, fühlt sich wie eine Falle an. */}
            <div className="absolute inset-0 bg-black/40" onClick={close} aria-hidden="true" />

            <div
              ref={dialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby="feedback-dialog-titel"
              className="relative max-h-[90vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-white p-5 pb-6 shadow-[0_-10px_40px_-8px_rgba(20,16,70,0.4)] ring-1 ring-black/[0.05] sm:max-w-lg sm:rounded-[1.75rem] dark:bg-neutral-900 dark:ring-white/10"
            >
              <div className="flex items-start gap-3">
                <h2 id="feedback-dialog-titel" className="flex-1 text-lg font-semibold">
                  {t("feedback.title")}
                </h2>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t("feedback.close")}
                  className="-mt-1 -mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-200/70 text-xl text-neutral-600 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:bg-neutral-800 dark:text-neutral-300"
                >
                  ×
                </button>
              </div>

              <p className="mt-1 mb-4 text-sm text-neutral-600 dark:text-neutral-400">
                {t("feedback.intro")}
              </p>

              <FeedbackForm
                spot={spot}
                accountEmail={accountEmail}
                initialKind={spot ? "fehler" : undefined}
                onDone={close}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
