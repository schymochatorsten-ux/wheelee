import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

/**
 * Nutzungsbedingungen (ToDo 22.1).
 *
 * **Wozu es sie gibt:** wheelee soll seine Daten weitergeben dürfen – an
 * andere, die darauf eigene Werkzeuge bauen (Torsten, 2026-12-28). Das geht
 * nur, wenn auch Beiträge von Nutzer:innen weitergegeben werden dürfen, und das
 * wiederum nur, wenn sie es vorher zugesagt haben. Ohne diese Seite bliebe
 * jeder gemeldete Parkplatz vom Export ausgeschlossen. Wo die Zusage
 * eingeholt wird: `ReportSpotForm` und das Registrierformular verweisen
 * hierher, bevor etwas abgeschickt wird.
 *
 * **Was hier nicht steht:** Formate, Adressen, Preise – das steht auf `/daten`.
 * Es gibt noch keine Schnittstelle; der Text verspricht deshalb keine, sondern
 * nennt den Zweck. Der Abschnitt 4 trägt seit 2026-12-28 auch die Haftungs- und
 * Gewährhinweise für die Downloads (ToDo 22.4). Das Konzept steht in
 * `AAAPrivat/Datenbereitstellung.md`.
 *
 * **Keine Rechtsberatung.** Der Text sagt, was gewollt ist; ob er als
 * Lizenzeinräumung trägt, gehört einmal von jemandem angesehen, der das
 * beurteilen darf (ToDo 22.1).
 */

export const metadata: Metadata = {
  title: "Nutzungsbedingungen – wheelee",
  description:
    "Wofür wheelee gedacht ist, wie Beiträge und Daten weitergegeben werden dürfen und warum Rückmeldungen so wichtig sind.",
  alternates: { canonical: "/nutzungsbedingungen" },
};

export default function Nutzungsbedingungen() {
  return (
    <LegalPage title="Nutzungsbedingungen" updated="2026-12-28">
      <section>
        <p className="rounded-xl bg-neutral-100/70 p-3 dark:bg-neutral-800/40">
          <strong>Das Wichtigste zuerst:</strong> wheelee ist kostenlos und werbefrei. Die Daten
          sollen nicht in dieser App eingesperrt bleiben, sondern auch anderen dienen – damit{" "}
          <strong>andere eigene Werkzeuge auf diesen Daten bauen können</strong>. Deshalb gilt: Was
          du hier meldest, darf weitergegeben werden, ohne dass dein Name oder dein Konto genannt
          wird.
        </p>
      </section>

      <section>
        <h2>1. Wofür das gedacht ist – und warum Rückmeldungen so wichtig sind</h2>
        <p>
          Wer auf einen Behindertenparkplatz angewiesen ist, braucht einen verlässlichen Bestand –
          und zwar überall, nicht nur in einer einzigen App. wheelee trägt dafür Listen von Städten
          und OpenStreetMap zusammen und möchte das Ergebnis{" "}
          <strong>für andere nutzbar machen</strong>: für Navigations- und Karten-Apps, für Vereine
          und Verbände, für Städte, für Forschung und für alle, die selbst etwas bauen wollen.
        </p>
        <p>
          Das ist <strong>einer der Gründe, warum jede Rückmeldung zählt.</strong> Eine Meldung
          verbessert nicht nur diese Karte. Jede Korrektur steckt in den Daten und wirkt in jedem
          Werkzeug weiter, das darauf aufbaut. Ein aufgehobener Parkplatz, der hier gemeldet wird,
          schickt anderswo niemanden mehr vergeblich los; ein fehlender, der hier eingetragen wird,
          fehlt auch dort nicht mehr. Die einzige Quelle, die solche Änderungen überhaupt bemerkt,
          sind Menschen, die vor Ort sind.
        </p>
      </section>

      <section>
        <h2>2. Die App benutzen</h2>
        <ul className="mt-2">
          <li>
            Karte, Standort, Zielsuche und Detailansicht sind ohne Konto und kostenlos nutzbar.
          </li>
          <li>
            Die Angaben sind eine Momentaufnahme fremder Quellen.{" "}
            <strong>Vor Ort gilt die Beschilderung</strong>; eine Gewähr für Richtigkeit und
            Aktualität gibt es nicht (siehe <Link href="/impressum">Impressum</Link>).
          </li>
          <li>
            Bitte nutze die App nicht, um sie zu stören – etwa durch massenhaftes, automatisiertes
            Abschicken von Meldungen oder durch absichtlich falsche Angaben. Dagegen gibt es
            Bremsen, und Konten, die so etwas tun, können gesperrt werden; unrichtige Beiträge
            können ausgeblendet oder entfernt werden.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Deine Beiträge</h2>
        <p>
          Beiträge sind die Parkplätze, die du meldest, deine Bewertungen („gibt es noch“ / „gibt es
          nicht mehr“) und Rückmeldungen in Textform.
        </p>
        <h3 className="mt-3">Parkplätze, die du meldest</h3>
        <ul className="mt-2">
          <li>
            Du bestätigst, dass die Angaben <strong>deine eigene Beobachtung</strong> sind. Bitte
            schreibe nichts aus anderen Karten oder Datenbanken ab (auch nicht aus Wheelmap, Google
            Maps oder Ähnlichem), denn dann könntest du es nicht weitergeben.
          </li>
          <li>
            Du erlaubst wheelee, deine Angaben zum Parkplatz – Stelle, Bezeichnung, Zahl der
            Stellplätze und Hinweis –{" "}
            <strong>zu speichern, anzuzeigen, zu verändern und an Dritte weiterzugeben</strong>,
            auch zusammen mit den übrigen Daten und auch für deren eigene Anwendungen. Die Erlaubnis
            gilt weltweit, unbefristet und ohne Vergütung; sie ist nicht ausschließlich, du darfst
            deine Beobachtung also weiter selbst verwenden.
          </li>
          <li>
            Die Weitergabe erfolgt unter einer offenen Lizenz, die die Nutzung durch andere erlaubt
            – auch für Anwendungen, die Geld kosten, aber immer mit Namensnennung der Quelle.
            Vorgesehen ist die Lizenz, unter der auch OpenStreetMap steht (Open Database License,
            ODbL 1.0).
          </li>
          <li>
            <strong>Dein Name und dein Konto werden nicht weitergegeben.</strong> Auch wheelee zeigt
            sie nirgends an. Schreibe deshalb keine persönlichen Angaben in die Felder „Bezeichnung“
            und „Hinweis“: Sie sind öffentlich.
          </li>
          <li>
            Du kannst einen Beitrag jederzeit zurückziehen oder dein Konto löschen (siehe{" "}
            <Link href="/datenschutz">Datenschutzerklärung</Link>, Abschnitt 11). Das wirkt für die
            Zukunft. Was schon an andere weitergegeben wurde, kann wheelee nicht zurückholen.
          </li>
        </ul>
        <h3 className="mt-3">Bewertungen</h3>
        <p>
          Anderen werden nur <strong>Summen</strong> angezeigt, nie, wer wie bewertet hat. Weiter
          gegeben werden dürfen ebenfalls nur Summen und daraus abgeleitete Angaben – keine
          einzelnen Konten.
        </p>
        <h3 className="mt-3">Rückmeldungen in Textform</h3>
        <p>
          Der Wortlaut deiner Rückmeldungen wird <strong>nicht weitergegeben</strong>, auch nicht
          deine Antwortadresse. Was sich aus ihnen ergibt – etwa ein berichtigter Parkplatz –, geht
          als Änderung am Bestand in die Daten ein und wird dann wie alle Daten weitergegeben.
        </p>
      </section>

      <section>
        <h2>4. Die Daten von wheelee weitergeben</h2>
        <p>
          wheelee stellt die Daten für andere bereit: <strong>zum Herunterladen</strong> (GeoJSON,
          CSV, Excel und weitere Formate) und über eine <strong>Schnittstelle</strong> (API), siehe{" "}
          <Link href="/daten">Daten herunterladen</Link>. Welche Quellen dahinterstehen, steht auf
          der Seite <Link href="/quellen">Quellen und Lizenzen</Link>. Wichtig:
        </p>
        <ul className="mt-2">
          <li>
            Die Daten stammen aus verschiedenen Quellen, jede mit eigener Lizenz. Bei jedem Standort
            stehen Quelle, Lizenz und der Vermerk, den die Quelle verlangt. Wer Daten
            weiterverwendet, <strong>führt diese Angaben mit</strong>.
          </li>
          <li>
            <strong>Nicht jede Quelle erlaubt die Weitergabe.</strong> Wo sie fehlt, wird der
            Standort nicht weitergegeben, auch wenn er auf der Karte steht.
          </li>
          <li>
            wheelee will für die Weitergabe <strong>nichts verlangen</strong>.
          </li>
          <li>
            Wer die Daten nutzt, weist bitte darauf hin, dass vor Ort die Beschilderung gilt und
            keine Gewähr für die Angaben besteht.
          </li>
          <li>
            <strong>Keine Gewähr, keine Zusage.</strong> Die Daten sind eine Momentaufnahme fremder
            Quellen und können veraltet, unvollständig oder falsch sein. wheelee haftet für ihre
            Richtigkeit, Vollständigkeit und Aktualität nicht und nicht für Schäden, die durch ihre
            Nutzung – auch in Werkzeugen anderer – entstehen, soweit das Gesetz es zulässt; die
            Haftung für Vorsatz, grobe Fahrlässigkeit, Verletzung von Leben, Körper und Gesundheit
            und nach zwingendem Recht bleibt unberührt. Auf Verfügbarkeit, Fortbestand und
            Unterstützung des Angebots besteht kein Anspruch; es kann jederzeit geändert,
            eingeschränkt oder eingestellt werden.
          </li>
          <li>
            Die Städte und Stellen, aus deren Daten dies entsteht, unterstützen weder wheelee noch
            die Weitergabe. Für Werkzeuge anderer, die auf den Daten aufbauen, ist wheelee nicht
            verantwortlich.
          </li>
          <li>
            Soll ein Eintrag nicht weitergegeben werden (etwa, weil er einen Ort betrifft, der nicht
            öffentlich sein soll, oder weil eine Quelle widerspricht), reicht eine Nachricht über
            das <Link href="/impressum">Impressum</Link>; er wird innerhalb von sieben Tagen aus den
            Downloads genommen. Was schon abgerufen wurde, kann wheelee nicht zurückholen.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Änderungen und Geltung</h2>
        <p>
          Ändern sich diese Bedingungen, ändert sich diese Seite mit; das Datum oben sagt, wann. Für
          Beiträge gilt der Text, der galt, als du sie gemacht hast. Es gilt deutsches Recht, soweit
          dem keine zwingenden Verbraucherrechte entgegenstehen.
        </p>
        <p>
          Fragen und Hinweise gern über die Kontaktangaben im{" "}
          <Link href="/impressum">Impressum</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
