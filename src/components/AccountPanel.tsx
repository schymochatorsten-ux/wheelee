"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useT } from "@/i18n/context";
import { useMailEnabled } from "@/hooks/useMailEnabled";
import { useRich } from "@/i18n/rich";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth/password-rules";
import { looksLikeEmail } from "@/lib/auth/email";
import type { PublicUser } from "@/lib/auth/user";
import type { ParkingSpot } from "@/lib/types";
import type { LatLng } from "@/lib/geo";
import { MyFavorites } from "./MyFavorites";
import { MyRatings } from "./MyRatings";
import { ListGroup, Row } from "./ui/List";
import {
  dangerButton,
  fieldClass,
  primaryButton,
  secondaryButton,
  segmentGroup,
  segmentItem,
} from "./ui/styles";

/**
 * Anmelden, Konto anlegen, abmelden (ToDos 11.1, 11.2).
 *
 * **Die App verlangt nirgends eine Anmeldung.** Karte, Zielsuche und das
 * Melden eines Fehlers funktionieren ohne Konto, und so muss es bleiben: Jede
 * zusätzliche Hürde trifft genau die Zielgruppe, der die App helfen soll.
 * Das Konto ist ein Angebot – es sorgt dafür, dass Rückmeldungen einem
 * wiederkehrenden Gegenüber zugeordnet sind, und es ist die Voraussetzung für
 * die Übersicht des Administrators.
 *
 * Es steht deshalb **in den Einstellungen** und nicht als eigener Reiter: Ein
 * dritter Reiter über der Karte kostet Platz für etwas, das die meisten nie
 * brauchen (vgl. 9.15).
 */

interface AccountPanelProps {
  user: PublicUser | null;
  /** Meldet die Änderung nach oben, damit Reiter und Vorbelegungen sofort stimmen. */
  onUserChange: (user: PublicUser | null) => void;
  /** Einen Parkplatz aus den eigenen Listen auf der Karte zeigen. */
  onShowSpot: (spot: ParkingSpot) => void;
  /** Eigener Standort, falls bekannt – für die Entfernung bei gespeicherten Parkplätzen. */
  position: LatLng | null;
}

/** Die Form der Felder steht seit 9.31 für die ganze App in `ui/styles.ts`. */
const FIELD = fieldClass;

type Mode = "anmelden" | "registrieren";

/**
 * Passwort ändern (ToDo 10.7). Der Server beendet dabei alle übrigen
 * Sitzungen; diese hier bleibt.
 */
function PasswordChange({ forced = false }: { forced?: boolean }) {
  const t = useT();
  const tr = useRich();
  // Bei einem Startpasswort (ToDo 18.7) ist das Formular von Anfang an offen und nicht zu schließen.
  const [open, setOpen] = useState(forced);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setError(t("account.passwordTooShort", { min: MIN_PASSWORD_LENGTH }));
      return;
    }

    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/account/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword, newPassword }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? t("account.failed"));
        return;
      }
      setOldPassword("");
      setNewPassword("");
      setOpen(false);
      setDone(true);
      // Nach dem Pflichtwechsel hat der Server die Verwaltungsrechte freigegeben; die
      // Seite neu laden, damit sie überall ankommen.
      if (forced) window.location.reload();
    } catch {
      setError(t("account.offline"));
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <div>
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setDone(false);
          }}
          className={secondaryButton}
        >
          {t("account.changePassword")}
        </button>
        {done && (
          <p role="status" className="mt-2 text-sm text-green-800 dark:text-green-400">
            {t("account.passwordChanged")}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <p className="text-xs text-neutral-500">{t("account.changePasswordNote")}</p>
      <div>
        <label htmlFor="konto-altes-passwort" className="text-sm font-medium">
          {t("account.oldPassword")}
        </label>
        <input
          id="konto-altes-passwort"
          type="password"
          autoComplete="current-password"
          required
          value={oldPassword}
          onChange={(event) => setOldPassword(event.target.value)}
          className={`${FIELD} mt-1`}
        />
      </div>
      <div>
        <label htmlFor="konto-neues-passwort" className="text-sm font-medium">
          {t("account.newPassword")}
        </label>
        <input
          id="konto-neues-passwort"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          aria-describedby="konto-neues-passwort-hilfe"
          className={`${FIELD} mt-1`}
        />
        <p id="konto-neues-passwort-hilfe" className="mt-1 text-xs text-neutral-500">
          {tr(
            "account.passwordHelp",
            { example: <code>Passwort1!</code> },
            { min: MIN_PASSWORD_LENGTH },
          )}
        </p>
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" disabled={busy} className={`${primaryButton} flex-1 text-sm`}>
          {busy ? "…" : t("account.changePassword")}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setError(null);
            setOldPassword("");
            setNewPassword("");
          }}
          className={secondaryButton}
        >
          {t("account.cancel")}
        </button>
      </div>
    </form>
  );
}

/** Konto löschen (ToDo 11.7): Warnung und Passwort, erst dann der Aufruf. */
function DeleteAccount({ onDeleted }: { onDeleted: () => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? t("account.failed"));
        return;
      }
      onDeleted();
    } catch {
      setError(t("account.offline"));
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={dangerButton}>
        {t("account.delete")}
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <p role="note" className="text-sm">
        {t("account.deleteWarning")}
      </p>
      <div>
        <label htmlFor="konto-loeschen-passwort" className="text-sm font-medium">
          {t("account.deletePassword")}
        </label>
        <input
          id="konto-loeschen-passwort"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={`${FIELD} mt-1`}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" disabled={busy} className={`${dangerButton} flex-1`}>
          {busy ? "…" : t("account.deleteConfirm")}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setError(null);
            setPassword("");
          }}
          className={secondaryButton}
        >
          {t("account.cancel")}
        </button>
      </div>
    </form>
  );
}

/**
 * „Passwort vergessen" (ToDo 11.1). Nur sichtbar, wenn der Mailversand
 * eingerichtet ist (D-10); die Antwort ist immer dieselbe, ob es die Adresse
 * gibt oder nicht.
 */
function ForgotPassword() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();
    if (busy) return;
    if (!looksLikeEmail(email)) {
      setError(t("account.emailInvalid"));
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? t("account.failed"));
        return;
      }
      setSent(true);
    } catch {
      setError(t("account.offline"));
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <p role="status" className="text-sm text-green-800 dark:text-green-400">
        {t("account.forgotSent")}
      </p>
    );
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="text-sm underline">
        {t("account.forgot")}
      </button>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-neutral-500">{t("account.forgotIntro")}</p>
      <div>
        <label htmlFor="konto-vergessen-email" className="text-sm font-medium">
          {t("account.email")}
        </label>
        <input
          id="konto-vergessen-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          // Steht in der Anmeldemaske: Enter soll den Link anfordern, nicht
          // das Anmeldeformular absenden, und ein Pflichtfeld hier würde das
          // Anmelden blockieren.
          onKeyDown={(event) => {
            if (event.key === "Enter") submit(event);
          }}
          className={`${FIELD} mt-1`}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={submit}
          disabled={busy}
          className={`${primaryButton} flex-1 text-sm`}
        >
          {busy ? "…" : t("account.forgotSend")}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setError(null);
          }}
          className={secondaryButton}
        >
          {t("account.cancel")}
        </button>
      </div>
    </div>
  );
}

/**
 * E-Mail-Adresse ändern (ToDo 11.8). Passwort und neue Adresse; die Mail geht
 * an die **neue** Adresse, erst der Klick tauscht sie.
 */
function EmailChange() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!looksLikeEmail(newEmail)) {
      setError(t("account.emailInvalid"));
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/account/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, newEmail }),
      });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error ?? t("account.failed"));
        return;
      }
      setPassword("");
      setNewEmail("");
      setOpen(false);
      setSent(true);
    } catch {
      setError(t("account.offline"));
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <div>
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setSent(false);
          }}
          className={secondaryButton}
        >
          {t("emailChange.open")}
        </button>
        {sent && (
          <p role="status" className="mt-2 text-sm text-green-800 dark:text-green-400">
            {t("emailChange.sent")}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <p className="text-xs text-neutral-500">{t("emailChange.note")}</p>
      <div>
        <label htmlFor="konto-neue-email" className="text-sm font-medium">
          {t("emailChange.newEmail")}
        </label>
        <input
          id="konto-neue-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={newEmail}
          onChange={(event) => setNewEmail(event.target.value)}
          className={`${FIELD} mt-1`}
        />
      </div>
      <div>
        <label htmlFor="konto-email-passwort" className="text-sm font-medium">
          {t("emailChange.password")}
        </label>
        <input
          id="konto-email-passwort"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={`${FIELD} mt-1`}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <button type="submit" disabled={busy} className={`${primaryButton} flex-1 text-sm`}>
          {busy ? "…" : t("emailChange.submit")}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setError(null);
            setPassword("");
            setNewEmail("");
          }}
          className={secondaryButton}
        >
          {t("account.cancel")}
        </button>
      </div>
    </form>
  );
}

export function AccountPanel({ user, onUserChange, onShowSpot, position }: AccountPanelProps) {
  const mailEnabled = useMailEnabled();
  const t = useT();
  const tr = useRich();
  const [mode, setMode] = useState<Mode>("anmelden");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;

    // Beim Anmelden darf es auch ein Benutzername sein (ToDo 18.7): Nur was ein „@“
    // enthält, wird als Adresse geprüft.
    if (
      mode === "registrieren" || email.includes("@") ? !looksLikeEmail(email) : email.trim() === ""
    ) {
      setError(t("account.emailInvalid"));
      emailRef.current?.focus();
      return;
    }
    if (mode === "registrieren" && password.length < MIN_PASSWORD_LENGTH) {
      setError(t("account.passwordTooShort", { min: MIN_PASSWORD_LENGTH }));
      return;
    }

    setError(null);
    setBusy(true);

    try {
      const response = await fetch(mode === "anmelden" ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await response.json()) as { user?: PublicUser; error?: string };

      if (!response.ok || !data.user) {
        setError(data.error ?? t("account.failed"));
        return;
      }

      setPassword("");
      setEmail("");
      onUserChange({
        email: data.user.email,
        isAdmin: data.user.isAdmin === true,
        // Die am Konto gewählte Karten-App kommt mit der Anmeldung zurück
        // (ToDo 11.3a); ohne sie gilt weiter, was im Browser steht.
        mapsPreference: data.user.mapsPreference ?? null,
        language: data.user.language ?? null,
        // Ebenso die Standortfreigabe (9.25): Wer sie auf dem Telefon
        // abgelehnt hat, soll nach der Anmeldung hier nicht erneut gefragt
        // werden.
        locationPreference: data.user.locationPreference ?? null,
        mustChangePassword: data.user.mustChangePassword === true,
      });
    } catch {
      setError(t("account.offline"));
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    setBusy(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      onUserChange(null);
    } catch {
      setError(t("account.logoutFailed"));
    } finally {
      setBusy(false);
    }
  };

  if (user?.mustChangePassword) {
    // Startpasswort: erst ein eigenes Passwort, bis dahin nichts anderes (ToDo 18.7).
    return (
      <div className="space-y-3">
        <p role="alert" className="text-sm font-medium text-amber-900 dark:text-amber-200">
          {t("account.mustChange")}
        </p>
        <PasswordChange forced />
        <button type="button" onClick={logout} disabled={busy} className={secondaryButton}>
          {busy ? "…" : t("account.logout")}
        </button>
      </div>
    );
  }

  if (user) {
    /*
     * **Das Konto als Gruppen von Zeilen** (ToDo 9.31), wie in den
     * Einstellungen und in den Systemapps: oben, wer angemeldet ist, darunter
     * je eine Gruppe für Passwort, Adresse, Daten und Löschen. Vorher war es
     * eine einzige Spalte aus Absätzen, Knöpfen und Trennlinien – zwölf
     * Elemente ohne erkennbare Zusammengehörigkeit, und das Löschen des
     * Kontos stand darin genauso beiläufig wie das Abmelden.
     */
    return (
      <div className="space-y-6">
        <ListGroup title={t("settings.account")} footer={t("account.storedData")} clip={false}>
          <Row
            label={tr("account.signedInAs", {
              email: <span className="font-medium">{user.email}</span>,
            })}
          >
            {user.isAdmin ? (
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-900 dark:bg-blue-950 dark:text-blue-200">
                {t("account.admin")}
              </span>
            ) : undefined}
          </Row>
          <Row>
            <button type="button" onClick={logout} disabled={busy} className={secondaryButton}>
              {busy ? "…" : t("account.logout")}
            </button>
          </Row>
          {error ? (
            <Row>
              <p role="alert" className="text-sm text-red-700 dark:text-red-400">
                {error}
              </p>
            </Row>
          ) : null}
        </ListGroup>

        <MyFavorites onShowSpot={onShowSpot} position={position} />
        <MyRatings onShowSpot={onShowSpot} />

        <ListGroup title={t("account.changePassword")} clip={false} plain>
          <Row>
            <PasswordChange />
          </Row>
        </ListGroup>

        {mailEnabled && (
          <ListGroup title={t("account.email")} clip={false} plain>
            <Row>
              <EmailChange />
            </Row>
          </ListGroup>
        )}

        <ListGroup title={t("account.export")} footer={t("account.exportNote")} clip={false} plain>
          <Row>
            <a href="/api/account/export" download className={`${secondaryButton} inline-flex`}>
              {t("account.export")}
            </a>
          </Row>
        </ListGroup>

        {/*
          **Das Löschen steht allein, ganz unten.** Es ist der einzige Schritt
          hier, den niemand zurücknehmen kann; zwischen Passwort und Daten
          wäre er ein Knopf unter Knöpfen.
        */}
        <ListGroup title={t("account.delete")} clip={false} plain>
          <Row>
            <DeleteAccount onDeleted={() => onUserChange(null)} />
          </Row>
        </ListGroup>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div role="radiogroup" aria-label={t("account.modeGroup")} className={segmentGroup}>
        {(["anmelden", "registrieren"] as Mode[]).map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={mode === option}
            onClick={() => {
              setMode(option);
              setError(null);
            }}
            className={segmentItem(mode === option)}
          >
            {option === "anmelden" ? t("account.login") : t("account.register")}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="konto-email" className="text-sm font-medium">
          {mode === "anmelden" ? t("account.emailOrName") : t("account.email")}
        </label>
        <input
          id="konto-email"
          ref={emailRef}
          // Beim Anmelden Text statt „email“: Ein Benutzername ohne „@“ würde vom Browser sonst abgewiesen.
          type={mode === "anmelden" ? "text" : "email"}
          inputMode={mode === "anmelden" ? "text" : "email"}
          autoComplete={mode === "anmelden" ? "username" : "email"}
          autoCapitalize="none"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={`${FIELD} mt-1`}
        />
      </div>

      <div>
        <label htmlFor="konto-passwort" className="text-sm font-medium">
          {t("account.password")}
        </label>
        <input
          id="konto-passwort"
          type="password"
          // „new-password" sagt dem Passwortspeicher, dass er eines
          // vorschlagen soll – beim Anmelden wäre das falsch, dort soll er das
          // gespeicherte einsetzen.
          autoComplete={mode === "registrieren" ? "new-password" : "current-password"}
          required
          minLength={mode === "registrieren" ? MIN_PASSWORD_LENGTH : undefined}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-describedby="konto-passwort-hilfe"
          className={`${FIELD} mt-1`}
        />
        {mode === "registrieren" && (
          <p id="konto-passwort-hilfe" className="mt-1 text-xs text-neutral-500">
            {tr(
              "account.passwordHelp",
              { example: <code>Passwort1!</code> },
              { min: MIN_PASSWORD_LENGTH },
            )}
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
          {error}
        </p>
      )}

      {/* Die Nutzungsbedingungen gelten ab dem Anlegen (ToDo 22.1) – deshalb vor dem Knopf. */}
      {mode === "registrieren" && (
        <p className="text-xs text-neutral-500">
          {tr("account.terms", {
            link: (
              // Neuer Tab: Das halb ausgefüllte Formular soll bleiben.
              <Link href="/nutzungsbedingungen" target="_blank" className="underline">
                {t("settings.terms")}
              </Link>
            ),
          })}
        </p>
      )}

      <button type="submit" disabled={busy} className={`${primaryButton} min-h-12 w-full`}>
        {busy ? "…" : mode === "anmelden" ? t("account.login") : t("account.register")}
      </button>

      {/*
        Ehrlich statt bequem: Ohne Mailversand gibt es keinen
        „Passwort vergessen"-Weg. Einen Knopf anzubieten, der nichts
        verschickt, wäre schlimmer als dieser Satz.
      */}
      {mailEnabled ? (
        mode === "anmelden" && <ForgotPassword />
      ) : (
        <p className="text-xs text-neutral-500">{t("account.forgotNote")}</p>
      )}
    </form>
  );
}
