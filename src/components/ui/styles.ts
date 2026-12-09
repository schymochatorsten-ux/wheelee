/**
 * Die Formen, die in der ganzen App gelten (ToDo 9.31) – Felder und Knöpfe
 * nach dem Vorbild der Apple-Systemapps.
 *
 * **Warum als gemeinsame Zeichenketten und nicht je Komponente.** Vor diesem
 * Schritt trug fast jede Ansicht ihre eigene Fassung: `AccountPanel` und
 * `FeedbackForm` je ein eigenes `FIELD` mit gleichem Inhalt, `AdminUsers` ein
 * `button`, die übrigen Verwaltungsansichten dieselben Klassen inline. Das ist
 * keine Frage des Geschmacks: Beim nächsten Mal weicht eine Fassung ab, und
 * dann sieht die Verwaltung anders aus als die Einstellungen – genau der
 * Zustand, den 9.21 schon einmal aufgeräumt hat.
 *
 * **Gefüllt statt umrandet.** Ein Eingabefeld ist eine Fläche, in die man
 * schreibt; ein Rahmen zeichnet dieselbe Aussage mit mehr Linien. Die Füllung
 * hebt sich in beiden Darstellungen vom Untergrund ab, ohne dass dafür eine
 * weitere Farbe nötig wäre.
 *
 * **44 px bleiben 44 px.** Jede Form hier hält die Mindestgröße aus 9.5; die
 * kleinen Knöpfe (`smallButton`) sind 36 px hoch und nur für Dinge gedacht,
 * die **neben** einer Zeile stehen, nie für den einzigen Weg weiter.
 */

/**
 * Eingabefeld, Textfeld, Auswahlfeld.
 *
 * Eine Haarlinie innen (`ring-inset`) statt nur der Füllung (9.37), damit
 * sich das Feld auf der weißen Gruppe abhebt. Im Dunkeln die nächsthellere
 * Graufläche wie das Suchfeld in Google Maps.
 */
export const fieldClass =
  "min-h-11 w-full rounded-xl bg-neutral-100 px-3 py-2 text-base ring-1 ring-black/[0.06] ring-inset placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-60 motion-safe:transition-shadow dark:bg-neutral-800 dark:ring-white/10";

/**
 * Der eine Knopf, der die Sache abschließt: anmelden, absenden, navigieren.
 *
 * **Seit 9.38 eine gefüllte Pille in Google-Blau** (#0b57d0, Weiß darauf
 * 6,4 : 1) statt des violetten Verlaufs aus 9.37 – so die Hauptknöpfe in
 * Google Maps. Beim Darüberfahren im Hellen dunkler, im Dunkeln **heller**
 * (`blue-600`, 4,5 : 1): `blue-800` ist dort auf helles Blau gedreht und trüge
 * Weiß nicht (`globals.css`). Der Schatten bleibt eng, kein Schein (9.29).
 */
export const primaryButton =
  "press inline-flex min-h-11 items-center justify-center rounded-full bg-blue-700 px-5 font-semibold text-white shadow-sm shadow-black/15 hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60 dark:hover:bg-blue-600 dark:focus-visible:ring-offset-neutral-950";

/**
 * Alles daneben: abbrechen, aufklappen, zurückziehen.
 *
 * **Getönt statt umrandet** (9.39): hellblaue Fläche mit dunkelblauer Schrift
 * (über 9 : 1), im Dunkeln ein blauer Schimmer mit hellblauer Schrift (über
 * 6 : 1) – der „Tonal Button“ von Google. 9.38 hatte ihn umrandet; in einer
 * Gruppe mit Rand ergab das zwei Linien ineinander, und daneben standen graue
 * Knöpfe ohne Rand. Jetzt hat kein Knopf mehr eine Linie.
 */
export const secondaryButton =
  "press inline-flex min-h-11 items-center justify-center rounded-full bg-blue-100 px-5 text-sm font-medium text-blue-900 hover:bg-blue-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-60 dark:bg-blue-200/15 dark:text-blue-300 dark:hover:bg-blue-200/25";

/** Klein und grau gefüllt – für Knöpfe am Rand einer Zeile. */
export const smallButton =
  "press inline-flex min-h-9 items-center rounded-full bg-neutral-100 px-3.5 text-xs font-medium hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-50 dark:bg-neutral-800 dark:hover:bg-neutral-700";

/**
 * Löschen und Sperren. **Rot, aber nicht gefüllt:** Ein roter Block zieht den
 * Blick auf sich und wird dadurch öfter getroffen, als er sollte – bei einem
 * Konto, das danach weg ist, ist das die falsche Richtung.
 */
export const dangerButton =
  "press inline-flex min-h-11 items-center justify-center rounded-full bg-red-100 px-4 text-sm font-medium text-red-900 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:outline-none disabled:opacity-60 dark:bg-red-950/60 dark:text-red-200";

/**
 * Zwei oder drei gleichrangige Stellungen in **einer** Fläche – die Form, die
 * `Segmented` in `ui/List.tsx` zeichnet, für Stellen, die ihre Knöpfe selbst
 * bauen müssen (eigene Rollen, eigene Zustände).
 *
 * **Die gewählte Stellung ist weiß, nicht blau.** Innerhalb der Fläche trägt
 * schon die erhobene Kachel die Auswahl; blau wäre ein zweites Signal für
 * dieselbe Sache. Im Dunkelmodus ist sie dunkler statt heller – die Palette
 * dieses Projekts dreht die Grauwerte (`globals.css`), helles Grau trüge
 * weiße Schrift unter dem Kontrast, den 9.7 verlangt.
 */
export const segmentGroup =
  "flex gap-0.5 rounded-xl bg-neutral-100 p-0.5 ring-1 ring-black/[0.05] ring-inset dark:bg-black/30 dark:ring-white/[0.06]";

/**
 * **Im Dunkelmodus seit 2026-12-09 die hellere Kachel**, wie in iOS: Der
 * Schalter liegt als Vertiefung (`black/30`), die gewählte Stellung hebt sich
 * daraus heraus. `neutral-700` ist seit 9.38 #3c4043 und trägt weiße Schrift
 * mit über 10 : 1 – die 2,6 : 1 aus 9.7 betrafen ein helleres Grau.
 */
export const segmentItem = (selected: boolean) =>
  `min-h-11 flex-1 rounded-[0.6rem] px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none motion-safe:transition-colors ${
    selected
      ? "bg-white text-neutral-900 shadow-sm shadow-black/10 dark:bg-neutral-700 dark:text-white"
      : "text-neutral-700 dark:text-neutral-300"
  }`;

/**
 * Die schwebenden Flächen über der Karte (Parkplatzvorschlag, Zielsuche,
 * Legende, Reiter). **Eine Fassung für alle:** Sie liegen gleichzeitig im
 * Bild, und zwei verschiedene Schatten nebeneinander sieht man sofort.
 *
 * **Seit 9.38 der Schatten von Google Maps** – zwei Lagen, eng und grau statt
 * weit und farbig –, weiß und deckend.
 *
 * **Deckend und ohne `backdrop-blur`** (ToDo 9.36, dieselbe Ursache wie 9.26
 * und 9.29). Ein Weichzeichner zwingt den Browser zu einer eigenen Ebene, und
 * auf der zeichnet er Schrift ohne Subpixel-Glättung: Die kleine Zeile oben
 * („Nächster Behindertenparkplatz“) wirkte auf dem iPhone verwaschen, während
 * die Schrift darunter scharf stand. Milchglas ist hübsch, aber es war hier
 * schon dreimal die Ursache für „sieht unscharf aus“.
 */
export const floatingPanel =
  "pointer-events-auto rounded-2xl bg-white shadow-[0_1px_2px_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)] dark:bg-neutral-900 dark:shadow-[0_1px_3px_rgba(0,0,0,0.6),0_4px_8px_3px_rgba(0,0,0,0.3)] dark:ring-1 dark:ring-white/10";

/**
 * Die Fläche einer Gruppe oder Karte auf den Seiten **ohne** Karte darunter
 * (Einstellungen, Konto, Verwaltung, Stadt- und Rechtsseiten).
 *
 * **Seit 9.38 deckend weiß** auf hellgrauem Grund, mit dem flachen Schatten
 * der Google-Karten. Das Durchscheinen aus 9.37 brauchte den farbigen
 * Hintergrund, und der ist mit dem neuen Farbschema weg. Im Dunkeln die
 * nächsthellere Graustufe mit Haarlinie statt Schatten – Schatten sieht man
 * auf fast Schwarz nicht.
 */
export const cardSurface =
  "rounded-[1.25rem] bg-white shadow-[0_1px_2px_rgba(60,64,67,0.12),0_1px_4px_1px_rgba(60,64,67,0.08)] dark:bg-neutral-900 dark:ring-1 dark:ring-white/[0.06]";

/** Beschriftung über einem Feld. */
export const labelClass = "text-sm font-medium";

/** Der erklärende Satz unter einem Feld oder einer Gruppe. */
export const hintClass = "text-xs leading-snug text-neutral-600 dark:text-neutral-400";
