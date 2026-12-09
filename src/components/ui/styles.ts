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
 * **Gestaltung 2026-12-09:** eine Haarlinie innen (`ring-inset`) statt nur
 * der Füllung – auf dem neuen, durchscheinenden Kartenhintergrund verlor sich
 * das Feld sonst. Im Dunkeln eine **tiefere** Fläche als die Gruppe darum,
 * wie die Felder im Vorbild: Man schreibt in eine Vertiefung.
 */
export const fieldClass =
  "min-h-11 w-full rounded-xl bg-neutral-100 px-3 py-2 text-base ring-1 ring-black/[0.06] ring-inset placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-60 motion-safe:transition-shadow dark:bg-neutral-950/70 dark:ring-white/10";

/**
 * Der eine Knopf, der die Sache abschließt: anmelden, absenden, navigieren.
 *
 * Ein Verlauf vom App-Violett ins tiefere Violett, wie „Alles speichern“ im
 * Vorbild. Weiße Schrift steht auf beiden Enden über 4,5 : 1 (#6d57f2 4,9 : 1,
 * #5b45e0 6,2 : 1). **Nicht `blue-800`:** Das ist im Dunkelmodus auf ein
 * helles Violett gedreht (`globals.css`) und trüge weiße Schrift nur mit
 * 3,3 : 1. **Der Schatten ist eng und dunkel, kein Schein** – ein leuchtender
 * Hof war in 9.29 der Grund für „sieht verwaschen aus“.
 */
export const primaryButton =
  "press inline-flex min-h-11 items-center justify-center rounded-xl bg-linear-to-b from-blue-600 to-blue-700 px-4 font-semibold text-white shadow-sm shadow-blue-950/25 hover:from-blue-700 hover:to-blue-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60 dark:focus-visible:ring-offset-neutral-950";

/** Alles daneben: abbrechen, aufklappen, zurückziehen. */
export const secondaryButton =
  "press inline-flex min-h-11 items-center justify-center rounded-xl bg-neutral-200/70 px-4 text-sm font-medium hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-60 dark:bg-white/10 dark:hover:bg-white/15";

/** Dasselbe, nur klein – für Knöpfe am Rand einer Zeile. */
export const smallButton =
  "press inline-flex min-h-9 items-center rounded-full bg-neutral-200/70 px-3 text-xs font-medium hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:opacity-50 dark:bg-white/10 dark:hover:bg-white/15";

/**
 * Löschen und Sperren. **Rot, aber nicht gefüllt:** Ein roter Block zieht den
 * Blick auf sich und wird dadurch öfter getroffen, als er sollte – bei einem
 * Konto, das danach weg ist, ist das die falsche Richtung.
 */
export const dangerButton =
  "inline-flex min-h-11 items-center justify-center rounded-xl bg-red-100 px-4 text-sm font-medium text-red-900 focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:outline-none disabled:opacity-60 dark:bg-red-950/60 dark:text-red-200";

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
export const segmentGroup = "flex gap-0.5 rounded-xl bg-neutral-200/70 p-0.5 dark:bg-black/30";

/**
 * **Im Dunkelmodus seit 2026-12-09 die hellere Kachel**, wie in iOS: Der
 * Schalter liegt als Vertiefung (`black/30`), die gewählte Stellung hebt sich
 * daraus heraus. `neutral-700` ist im Dunkelmodus #403d86 und trägt weiße
 * Schrift mit 9,4 : 1 – die 2,6 : 1 aus 9.7 betrafen das hellere Grau.
 */
export const segmentItem = (selected: boolean) =>
  `min-h-11 flex-1 rounded-[0.6rem] px-3 text-sm font-medium focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none motion-safe:transition-colors ${
    selected
      ? "bg-white text-neutral-900 shadow-sm shadow-black/10 dark:bg-neutral-700 dark:text-white"
      : "text-neutral-700 dark:text-neutral-300"
  }`;

/**
 * Die schwebenden Flächen über der Karte (Parkplatzvorschlag, Zielsuche,
 * Legende). **Eine Fassung für alle drei:** Sie liegen gleichzeitig im Bild,
 * und zwei verschiedene Eckradien nebeneinander sieht man sofort, ohne sagen
 * zu können, woran es liegt. `rounded-2xl` wie die Gruppen in den
 * Einstellungen und wie das Blatt der Detailansicht.
 *
 * **Deckend und ohne `backdrop-blur`** (ToDo 9.36, dieselbe Ursache wie 9.26
 * und 9.29). Ein Weichzeichner zwingt den Browser zu einer eigenen Ebene, und
 * auf der zeichnet er Schrift ohne Subpixel-Glättung: Die kleine Zeile oben
 * („Nächster Behindertenparkplatz“) wirkte auf dem iPhone verwaschen, während
 * die Schrift darunter scharf stand. Milchglas ist hübsch, aber es war hier
 * schon dreimal die Ursache für „sieht unscharf aus“.
 */
export const floatingPanel =
  "pointer-events-auto rounded-2xl bg-white shadow-[0_8px_28px_-8px_rgba(20,16,70,0.35),0_1px_3px_rgba(20,16,70,0.12)] ring-1 ring-black/[0.06] dark:bg-neutral-900 dark:shadow-[0_8px_28px_-8px_rgba(0,0,0,0.7)] dark:ring-white/10";

/**
 * Die Fläche einer Gruppe oder Karte auf den Seiten **ohne** Karte darunter
 * (Einstellungen, Konto, Verwaltung, Stadt- und Rechtsseiten) – Gestaltung
 * 2026-12-09 nach dem Vorbild, das Torsten gezeigt hat.
 *
 * **Leicht durchscheinend, aber ohne `backdrop-blur`.** Darunter liegt nur der
 * ruhige Farbverlauf des Hintergrunds; er schimmert durch und gibt den Gruppen
 * den Glas-Eindruck, ohne dass der Browser eine eigene Ebene anlegen muss. Die
 * Unschärfe der Schrift aus 9.26/9.36 kam vom Weichzeichner, nicht von der
 * Deckkraft. Über der Karte gilt weiter `floatingPanel`, deckend.
 */
export const cardSurface =
  "rounded-[1.25rem] bg-white/85 shadow-[0_1px_2px_rgba(20,16,70,0.05),0_10px_30px_-14px_rgba(40,30,120,0.22)] ring-1 ring-black/[0.05] dark:bg-neutral-900/55 dark:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.6)] dark:ring-white/[0.08]";

/** Beschriftung über einem Feld. */
export const labelClass = "text-sm font-medium";

/** Der erklärende Satz unter einem Feld oder einer Gruppe. */
export const hintClass = "text-xs leading-snug text-neutral-600 dark:text-neutral-400";
