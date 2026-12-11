import type { MetadataRoute } from "next";

/**
 * Was Suchmaschinen anfassen dürfen (ToDo 17.4).
 *
 * Die Karte selbst soll gefunden werden – darum geht es bei der App. Die
 * Endpunkte unter `/api/` nicht: Dort liegen die Rückmeldungen samt der
 * freiwillig angegebenen E-Mail-Adressen und die Anmeldung.
 *
 * **Das ist eine Bitte, kein Schutz.** `robots.txt` hält keinen ab, der nicht
 * will; der Zugang zu den Rückmeldungen hängt an der serverseitigen Prüfung in
 * `/api/admin/feedback`. Der Eintrag steht hier, damit die Adressen nicht über
 * einen Suchindex auffindbar werden, falls doch einmal etwas durchrutscht –
 * zwei Schlösser an einer Tür, von denen nur eines tragen muss.
 *
 * **`_rsc=` ist gesperrt, weil Google sonst dort sein Abrufbudget verbraucht**
 * (ToDo 19.19). Next.js lädt für jeden sichtbaren Verweis die Daten der
 * Zielseite vorab, unter `…?_rsc=<Kennung>`. Googlebot führt das beim Darstellen
 * mit aus: Am 2026-12-11 waren 74 % von 4.030 Abrufen solche Adressen, nur
 * 17 % HTML – bei einer Domain, deren Stadtseiten Google noch gar nicht
 * abgerufen hat. **Den Inhalt braucht dafür niemand:** Die Stadtseiten tragen
 * Überschrift, Anzahl, alle Adressen und die Verweise schon im HTML (ohne
 * JavaScript nachgesehen); `_rsc` ist nur für den Seitenwechsel im Browser.
 * `/*_rsc=` statt `/*?_rsc=`, weil die Kennung auch hinter anderen Parametern
 * steht (`/?stadt=…&_rsc=…`). Besucher merken davon nichts – `robots.txt` gilt
 * nur für Suchmaschinen.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    // Die Sitemap nennt auch die Seite je Stadt (ToDo 19.12).
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/*_rsc="] }],
    sitemap: "https://wheelee.de/sitemap.xml",
    host: "https://wheelee.de",
  };
}
