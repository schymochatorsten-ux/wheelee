# Validierung der Parkplatzdaten

Stand: 2026-12-19

Erzeugt von `npm run validate`. Das Skript ändert keine Daten – es benennt,
was ein Mensch ansehen sollte. Vorgehen siehe [Datenpflege.md](../Datenpflege.md).

## Überblick

| Kennzahl | Wert |
| --- | --- |
| geprüfte Städte | 2 |
| Standorte | 541 |
| Stellplätze | 783 |
| Städte mit Fehlern | 0 |
| Städte mit Verdachtsfällen | 2 |
| davon unsicher übernommen | 0 Standorte |

Bewertung: 🔴 Fehler – muss angesehen werden · 🟡 Verdacht – sollte angesehen werden · ⬜ Hinweis

## Städte mit Befund

### Bremen

290 Standorte, 531 Stellplätze · Quelle: Behindertenparkplätze (VMZ Bremen / Amt für Straßen und Verkehr) – Bremen (Nutzung mit Erlaubnis der VMZ Bremen)

- ⬜ **Dicht beieinander:** 5 Paare liegen zwischen 1.5 und 10 m auseinander. Das sind im Regelfall benachbarte Stellplätze, keine Dubletten.
  - Sonneberger Straße 2 ↔ Sonneberger Straße 1 (5.4 m)
  - Rembertiring 6 (Parkhaus Am Bahnhof) ↔ Breitenweg 3a (Parkhaus City-Gate) (7.5 m)
  - Kulenkampffallee 153 ↔ Kulenkampffallee 152 (6.3 m)
- 🟡 **Abgleich mit OpenStreetMap:** 27 von 290 Standorten (9 %) kennt auch OpenStreetMap; 263 nur amtlich, 87 nur in OpenStreetMap (114 OSM-Standorte, Toleranz 30 m).
  - nur OSM: Kundenparkplatz Sparkasse (53.20534, 8.52152) – fehlt in der amtlichen Liste?
  - nur OSM: (ohne Namen in OSM) (53.10603, 8.85540) – fehlt in der amtlichen Liste?
  - nur OSM: (ohne Namen in OSM) (53.08607, 8.90738) – fehlt in der amtlichen Liste?
  - nur OSM: (ohne Namen in OSM) (53.10601, 8.85548) – fehlt in der amtlichen Liste?
  - nur OSM: (ohne Namen in OSM) (53.07291, 8.84139) – fehlt in der amtlichen Liste?

### Mannheim

251 Standorte, 252 Stellplätze · Quelle: Barrierefreie Parkplätze (Stadt Mannheim, Geodatenmanagement) – Mannheim (nicht angegeben)

- ⬜ **Dicht beieinander:** 63 Paare liegen zwischen 1.5 und 10 m auseinander. Das sind im Regelfall benachbarte Stellplätze, keine Dubletten.
  - Rheinau Bahnhof ↔ Rheinau Bahnhof (3.4 m)
  - Gebweilerstraße P+R-Parkplatz ↔ Gebweilerstraße P+R-Parkplatz (6.5 m)
  - Strandbadweg Parkplatz ↔ Strandbadweg Prakplatz (3.3 m)
- ⬜ **Kein Stadtteil:** Bei allen Standorten steht der Stadtname als Stadtteil – die Quelle nennt keinen.
- 🟡 **Abgleich mit OpenStreetMap:** 30 von 251 Standorten (12 %) kennt auch OpenStreetMap; 221 nur amtlich, 63 nur in OpenStreetMap (93 OSM-Standorte, Toleranz 30 m).
  - nur OSM: N7 Cineplex (49.48344, 8.47189) – fehlt in der amtlichen Liste?
  - nur OSM: Willy-Brandt-Platz (49.47988, 8.47006) – fehlt in der amtlichen Liste?
  - nur OSM: Tiefgarage Klinikum (49.49112, 8.48667) – fehlt in der amtlichen Liste?
  - nur OSM: (ohne Namen in OSM) (49.46004, 8.47798) – fehlt in der amtlichen Liste?
  - nur OSM: (ohne Namen in OSM) (49.45405, 8.48281) – fehlt in der amtlichen Liste?

## Abgleich mit OpenStreetMap

Stand der Datei `data/_bestaetigt.json`: 2026-12-19, Toleranz 30 m.

**Drei Gruppen, und sie bedeuten Verschiedenes:**

- **bestätigt** – beide Quellen kennen den Standort. Die verlässlichste Angabe im Bestand.
- **nur amtlich** – in OpenStreetMap nicht erfasst. Kein Fehler, nur ungeprüft.
- **nur OSM** – fehlt in der amtlichen Liste. **Das ist die interessante Gruppe:** entweder neu hinzugekommen oder dort vergessen. Eine amtliche Liste gilt als vollständig, und genau deshalb sucht niemand in ihr nach Fehlendem.

| Stadt | bestätigt | nur amtlich | nur OSM | OSM gesamt | geprüft am |
| --- | ---: | ---: | ---: | ---: | --- |
| bottrop | 9 | 125 | 28 | 37 | 2026-10-29 |
| bremen | 27 | 263 | 87 | 114 | 2026-12-19 |
| bretten | 9 | 7 | 15 | 24 | 2026-10-29 |
| bruchsal | 6 | 30 | 22 | 28 | 2026-10-29 |
| dortmund | 32 | 336 | 164 | 196 | 2026-10-29 |
| dresden | 79 | 398 | 225 | 304 | 2026-10-29 |
| duesseldorf | 16 | 323 | 152 | 168 | 2026-10-29 |
| ettlingen | 6 | 21 | 17 | 23 | 2026-10-29 |
| frankfurt | 36 | 422 | 155 | 191 | 2026-10-29 |
| freiburg | 36 | 289 | 46 | 82 | 2026-10-29 |
| gaggenau | 1 | 4 | 13 | 14 | 2026-10-29 |
| gelsenkirchen | 14 | 205 | 22 | 36 | 2026-10-29 |
| germersheim | 1 | 5 | 11 | 12 | 2026-10-29 |
| hamburg | 0 | 935 | 10 | 10 | 2026-10-29 |
| heidelberg | 30 | 184 | 83 | 113 | 2026-10-29 |
| koeln | 103 | 342 | 752 | 855 | 2026-10-29 |
| landau | 6 | 83 | 14 | 20 | 2026-10-29 |
| mannheim | 30 | 221 | 63 | 93 | 2026-12-19 |
| neuss | 36 | 2 | 78 | 114 | 2026-10-29 |
| rastatt | 7 | 28 | 12 | 19 | 2026-10-29 |
| rheinstetten | 0 | 17 | 6 | 6 | 2026-10-29 |
| stutensee | 4 | 28 | 9 | 13 | 2026-10-29 |
| ulm | 39 | 9 | 32 | 71 | 2026-10-29 |
| waghaeusel | 3 | 0 | 50 | 53 | 2026-10-29 |

### Nur in OpenStreetMap: 2066 Standorte

Für jeden gilt die Frage: neu entstanden oder in der amtlichen Liste
vergessen? Das unterscheidet nur der Blick vor Ort oder eine Anfrage bei
der Stadt – und beides lohnt sich, weil hier ein Stellplatz steht, den die
App aus der amtlichen Quelle nicht kennt.

| Stadt | Bezeichnung | Lage |
| --- | --- | --- |
| bottrop | Parkhaus Finanzamt/Polizei | 51.52626, 6.93013 |
| bottrop | (ohne Namen in OSM) | 51.60258, 6.92196 |
| bottrop | (ohne Namen in OSM) | 51.53422, 6.98195 |
| bottrop | (ohne Namen in OSM) | 51.60654, 6.92093 |
| bottrop | (ohne Namen in OSM) | 51.60021, 6.92339 |
| bottrop | (ohne Namen in OSM) | 51.60405, 6.92024 |
| bottrop | (ohne Namen in OSM) | 51.53994, 6.88651 |
| bottrop | (ohne Namen in OSM) | 51.53993, 6.88644 |
| bottrop | (ohne Namen in OSM) | 51.53998, 6.88647 |
| bottrop | (ohne Namen in OSM) | 51.60394, 6.92038 |
| bottrop | (ohne Namen in OSM) | 51.60013, 6.92354 |
| bottrop | (ohne Namen in OSM) | 51.60016, 6.92353 |
| bottrop | (ohne Namen in OSM) | 51.53630, 6.93254 |
| bottrop | (ohne Namen in OSM) | 51.53633, 6.93255 |
| bottrop | (ohne Namen in OSM) | 51.53598, 6.93276 |
| bottrop | (ohne Namen in OSM) | 51.53630, 6.93235 |
| bottrop | (ohne Namen in OSM) | 51.60261, 6.92118 |
| bottrop | (ohne Namen in OSM) | 51.60669, 6.92086 |
| bottrop | (ohne Namen in OSM) | 51.60660, 6.92086 |
| bottrop | (ohne Namen in OSM) | 51.60868, 6.93337 |
| bottrop | (ohne Namen in OSM) | 51.60870, 6.93335 |
| bottrop | (ohne Namen in OSM) | 51.60809, 6.93418 |
| bottrop | (ohne Namen in OSM) | 51.60807, 6.93418 |
| bottrop | (ohne Namen in OSM) | 51.60804, 6.93418 |
| bottrop | (ohne Namen in OSM) | 51.60802, 6.93418 |
| bottrop | (ohne Namen in OSM) | 51.60799, 6.93418 |
| bottrop | (ohne Namen in OSM) | 51.60810, 6.93392 |
| bottrop | (ohne Namen in OSM) | 51.60809, 6.93388 |
| bremen | Kundenparkplatz Sparkasse | 53.20534, 8.52152 |
| bremen | (ohne Namen in OSM) | 53.10603, 8.85540 |
| bremen | (ohne Namen in OSM) | 53.08607, 8.90738 |
| bremen | (ohne Namen in OSM) | 53.10601, 8.85548 |
| bremen | (ohne Namen in OSM) | 53.07291, 8.84139 |
| bremen | MZH / Enrique-Schmidt-Straße | 53.10539, 8.85206 |
| bremen | (ohne Namen in OSM) | 53.04972, 8.79297 |
| bremen | IWT Badgasteiner Straße | 53.10937, 8.85651 |
| bremen | BIBA/ZARM Hochschulring | 53.11036, 8.85676 |
| bremen | (ohne Namen in OSM) | 53.05970, 8.90305 |
| bremen | (ohne Namen in OSM) | 53.07467, 8.94965 |
| bremen | Universum / Universitätsallee | 53.10540, 8.84807 |

Weitere 2026 in `data/_bestaetigt.json`.

## Als aufgehoben gemeldet

Geprüft, nichts gefunden: Kein Parkplatz ist von 2 oder mehr Konten als „existiert nicht mehr" gemeldet.

## Alle Städte

| Stadt | Standorte | Stellplätze | je 10.000 Einw. | von OSM bestätigt | Befunde |
| --- | ---: | ---: | ---: | ---: | --- |
| Bremen | 290 | 531 | 9.1 | 27 (9 %) | 🟡 |
| Mannheim | 251 | 252 | 7.9 | 30 (12 %) | 🟡 |
