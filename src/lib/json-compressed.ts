/**
 * Große JSON-Antworten komprimiert ausliefern (ToDo 12.16).
 *
 * **Der Anlass ist gemessen, nicht vermutet.** Am Produktionsbau
 * (`node .next/standalone/server.js`, 2026-11-09) ging über die Leitung:
 *
 * | Antwort                       | vorher   | gzip    |
 * | ----------------------------- | -------- | ------- |
 * | `/api/spots` (Stadtansicht)   | 429,2 KB | 41,2 KB |
 * | `/api/cities` (3.763 Städte)  | 591,2 KB | 84,1 KB |
 * | `/api/offline?city=koeln`     | 359,2 KB | 32,5 KB |
 *
 * **Next komprimiert HTML und statische Dateien, Route-Handler aber nicht.**
 * Gemessen mit `node:http` und `accept-encoding: gzip` – `fetch` packt
 * transparent aus und zeigt deshalb immer die Rohgröße, weshalb das lange
 * nicht auffiel: Die Startseite kam mit 12,1 KB statt 63,6 KB an (`gzip`,
 * `Vary: Accept-Encoding`), die Schnittstellen dagegen ohne
 * `Content-Encoding` und ohne `Vary` – die Kompression hatte sie gar nicht
 * angesehen. *In `Erledigt.md` stand zu 2e.6 Stufe 4 „87 KB gzip-komprimiert"
 * für `/api/cities`; diese Zahl war errechnet, nicht an der Antwort gemessen.
 * Sie stimmt (84,1 KB) – ausgeliefert wurden trotzdem 591 KB.*
 *
 * **Warum in der Anwendung und nicht im Nginx Proxy Manager** – dieselbe
 * Begründung wie bei den Sicherheits-Kopfzeilen (10.6): Im Proxy wäre es im
 * Entwicklungsbetrieb nicht da, also genau dort nicht, wo ein Rückschritt
 * auffallen müsste. Dazu kommt: Ob der NPM `gzip` für `application/json`
 * eingeschaltet hat, ist von hier **nicht nachzusehen** (kein Zugang). Eine
 * Verbesserung, die davon abhängt, wäre eine Vermutung; so trägt die App sie
 * selbst. Komprimiert der Proxy zusätzlich, passiert nichts – eine Antwort mit
 * `Content-Encoding` reicht er durch.
 *
 * **Stufe 6 (die Vorgabe von zlib), gemessen an der Stadtansicht:**
 *
 * | Stufe | Größe   | Zeit (Median) |
 * | ----- | ------- | ------------- |
 * | 1     | 47,4 KB | 1,0 ms        |
 * | 6     | 41,2 KB | 2,5 ms        |
 * | 9     | 39,4 KB | 4,7 ms        |
 *
 * Stufe 9 kostet das Doppelte für 1,8 KB; Stufe 1 spart 1,5 ms und gibt 6 KB
 * her. **Brotli wäre noch kleiner** (30,7 KB), rechnet aber deutlich länger –
 * bei 388 gesparten Kilobyte entscheidet nicht das letzte Zehntel, sondern
 * dass überhaupt komprimiert wird. Der N100 des NAS ist langsamer als der
 * Rechner, auf dem gemessen wurde; auch verdreifacht bleibt es ein
 * Bruchteil der Übertragungszeit im Mobilfunknetz.
 */

/**
 * **Seit Next 16.5.1 packt Next selbst – das eigene gzip ist wieder raus**
 * (Sicherheitsprüfung 2026-12-09).
 *
 * Das Update schließt GHSA-pc58-hwjq-p385 und streicht dafür
 * `Content-Encoding` aus jeder Antwort eines Route-Handlers. Die schon gepackten
 * Bytes liefen danach durch Nexts eigene Kompression und kamen **doppelt
 * gepackt** an, angekündigt war nur eine Stufe: Der Browser packte einmal aus
 * und fand Binärdaten statt JSON. Die Städteliste, die Vorschläge und das
 * Vorab-Laden fielen aus; zwölf E2E-Tests schlugen an. Gegenprobe am
 * Produktionsbau, `curl --compressed /api/cities`: unter 16.4.3 kam JSON
 * (`7b 22`), unter 16.5.1 ein zweites gzip (`1f 8b`).
 *
 * Die Messung oben bleibt richtig: **Ohne Kompression wäre es teuer.** Sie
 * geschieht jetzt nur an anderer Stelle – Next komprimiert die Antworten der
 * Route-Handler seit 16.5.1 wie seine Seiten (nachgemessen, siehe
 * `Erledigt.md`). Name und Aufruf bleiben, damit die drei Schnittstellen
 * unverändert bleiben und die Begründung an einem Ort steht.
 *
 * `Vary: Accept-Encoding` bleibt: `/api/spots` und `/api/cities` tragen
 * `Cache-Control: public`, und Next packt nur für Aufrufer, die gzip annehmen.
 */
export function jsonCompressed(
  _request: Request,
  data: unknown,
  init: { status?: number; headers?: Record<string, string> } = {},
): Response {
  const body = Buffer.from(JSON.stringify(data), "utf8");

  const headers = new Headers(init.headers);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.append("Vary", "Accept-Encoding");
  return new Response(body, { status: init.status ?? 200, headers });
}
