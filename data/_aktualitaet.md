# Aktualität der Quellen

Stand: 2026-12-10

Erzeugt von `npm run sources:check`. Der Lauf lädt **keine** Parkplatzdaten,
er fragt nur nach dem Änderungsdatum. Nicht von Hand bearbeiten.

„Geändert“ stützt sich bei GovData auf `metadata_modified`. Das Feld meldet
jede Änderung an den Metadaten, auch eine korrigierte Beschreibung – es
heißt also „sieh nach“, nicht „die Daten sind neu“.

## Überblick

| Befund | Städte |
| --- | ---: |
| 🔄 geändert | 11 |
| 💀 nicht mehr abrufbar | 0 |
| 🟡 amtliche Quelle ungenutzt | 6 |
| ✅ unverändert | 2 |
| ❔ nicht prüfbar | 1 |
| ⬜ kein Änderungsdatum | 3738 |

## Amtliche Quelle vorhanden, aber ungenutzt

Diese Städte kommen aus OpenStreetMap, obwohl ihre amtliche Quelle
antwortet. Ein erneuter Importversuch lohnt: Düsseldorf kam damit von
171 Standorten auf 340 (ToDo 2d.8a).

**Nicht jede davon ist ein Versäumnis.** „Erreichbar“ heißt nur, dass der
Dienst antwortet – nicht, dass er die richtigen Daten führt. Für Kiel,
Krefeld und Aachen hat die Untersuchung zu 2d.8 ergeben, dass ihre
Datensätze Anwohnerparken beschreiben; dass der Importer sie ablehnt, ist
richtig. Der Importvermerk in der Zeile sagt, was beim letzten Versuch
geschah.

```bash
npm run import:city -- bochum karlsruhe kiel rostock norderstedt viersen
```

- **Bochum** – amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet
- **Karlsruhe** – amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet
- **Kiel** – amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet
- **Rostock** – amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-10 · Importvermerk: amtliche Quelle „Rostocker Heide" lieferte nur 9 Stellplätze (9 Standorte) – verdächtig leer, OSM verwendet
- **Norderstedt** – amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet
- **Viersen** – amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet

## Neu zu importieren

```bash
npm run import:city -- berlin hamburg koeln frankfurt duesseldorf dortmund dresden bielefeld gelsenkirchen neuss ulm
npm run import:streets
npm run import:index
```

- **Berlin** – Quelle vom 2026-12-08, Import vom 2026-12-07
- **Hamburg** – Quelle vom 2026-12-09, Import vom 2026-12-08
- **Köln** – Quelle vom 2026-12-09, Import vom 2026-12-09
- **Frankfurt am Main** – Quelle vom 2026-12-09, Import vom 2026-12-09
- **Düsseldorf** – Quelle vom 2026-12-10, Import vom 2026-12-07
- **Dortmund** – Quelle vom 2026-12-09, Import vom 2026-12-08
- **Dresden** – Quelle vom 2026-12-09, Import vom 2026-12-09
- **Bielefeld** – Quelle vom 2026-12-10, Import vom 2026-12-08
- **Gelsenkirchen** – Quelle vom 2026-12-09, Import vom 2026-12-09
- **Neuss** – Quelle vom 2026-12-09, Import vom 2026-12-09
- **Ulm** – Quelle vom 2026-12-09, Import vom 2026-12-08

## Alle Städte

| | Stadt | Befund | Einzelheiten |
| --- | --- | --- | --- |
| 🔄 | Berlin | geändert | Quelle vom 2026-12-08, Import vom 2026-12-07 |
| 🔄 | Hamburg | geändert | Quelle vom 2026-12-09, Import vom 2026-12-08 |
| ⬜ | München | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 4 Tagen geholt |
| 🔄 | Köln | geändert | Quelle vom 2026-12-09, Import vom 2026-12-09 |
| 🔄 | Frankfurt am Main | geändert | Quelle vom 2026-12-09, Import vom 2026-12-09 |
| 🔄 | Düsseldorf | geändert | Quelle vom 2026-12-10, Import vom 2026-12-07 |
| ⬜ | Stuttgart | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Leipzig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🔄 | Dortmund | geändert | Quelle vom 2026-12-09, Import vom 2026-12-08 |
| ⬜ | Bremen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Essen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🔄 | Dresden | geändert | Quelle vom 2026-12-09, Import vom 2026-12-09 |
| ⬜ | Nürnberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hannover | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Duisburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🟡 | Bochum | amtliche Quelle ungenutzt | amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet |
| ⬜ | Wuppertal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🔄 | Bielefeld | geändert | Quelle vom 2026-12-10, Import vom 2026-12-08 |
| ⬜ | Bonn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Mannheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🟡 | Karlsruhe | amtliche Quelle ungenutzt | amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet |
| ⬜ | Münster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Augsburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Wiesbaden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🔄 | Gelsenkirchen | geändert | Quelle vom 2026-12-09, Import vom 2026-12-09 |
| ⬜ | Mönchengladbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Aachen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Braunschweig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🟡 | Kiel | amtliche Quelle ungenutzt | amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet |
| ⬜ | Chemnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 60 Tagen geholt |
| ⬜ | Magdeburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ✅ | Freiburg im Breisgau | unverändert | Quelle vom 2026-09-23 |
| ⬜ | Krefeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Halle (Saale) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Mainz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Erfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lübeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Oberhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🟡 | Rostock | amtliche Quelle ungenutzt | amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-10 · Importvermerk: amtliche Quelle „Rostocker Heide" lieferte nur 9 Stellplätze (9 Standorte) – verdächtig leer, OSM verwendet |
| ⬜ | Kassel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Potsdam | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Saarbrücken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hamm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Ludwigshafen am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Oldenburg (Oldb) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Mülheim an der Ruhr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Leverkusen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Darmstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Osnabrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Solingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Paderborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Herne | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ✅ | Heidelberg | unverändert | Quelle vom 2026-09-23 · 1 Ressource(n) mit Problem |
| 🔄 | Neuss | geändert | Quelle vom 2026-12-09, Import vom 2026-12-09 |
| ⬜ | Regensburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ingolstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Pforzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Würzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Offenbach am Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Fürth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Heilbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🔄 | Ulm | geändert | Quelle vom 2026-12-09, Import vom 2026-12-08 |
| ⬜ | Wolfsburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Göttingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Reutlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bremerhaven | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ❔ | Bottrop | nicht prüfbar | Quelle nennt kein Änderungsdatum |
| ⬜ | Erlangen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Recklinghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Remscheid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Koblenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bergisch Gladbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Jena | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Salzgitter | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Trier | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Siegen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Moers | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Gütersloh | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Kaiserslautern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hildesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Schwerin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hanau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Flensburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Esslingen am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Gera | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Cottbus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Düren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Ludwigsburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Tübingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Iserlohn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Witten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Villingen-Schwenningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Ratingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Gießen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Zwickau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Konstanz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Marl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Worms | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lünen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Minden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🟡 | Norderstedt | amtliche Quelle ungenutzt | amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Quelle vom 2026-12-09 · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet |
| ⬜ | Velbert | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Delmenhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Neumünster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| 🟡 | Viersen | amtliche Quelle ungenutzt | amtliche Quelle erreichbar, verwendet wird OpenStreetMap · Importvermerk: amtliche Quelle nicht nutzbar, OSM verwendet |
| ⬜ | Rheine | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bamberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Troisdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Wilhelmshaven | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Gladbeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Dessau-Roßlau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Dorsten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Arnsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lüneburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Detmold | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Brandenburg an der Havel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Marburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Castrop-Rauxel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bocholt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Aschaffenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bayreuth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Landshut | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lüdenscheid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lippstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Kempten (Allgäu) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Aalen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Herford | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Neuwied | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Dinslaken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Celle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Kerpen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Grevenbroich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Weimar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Rüsselsheim am Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Plauen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Fulda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Rosenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Schwäbisch Gmünd | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Dormagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Offenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Friedrichshafen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Neu-Ulm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hürth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bergheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Sindelfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Herten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Wesel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Neubrandenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Euskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Langenfeld (Rhld.) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Garbsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Göppingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Unna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hameln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Stolberg (Rhld.) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Eschweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Waiblingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Frankfurt (Oder) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Meerbusch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Nordhorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Baden-Baden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bad Homburg v.d.Höhe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Sankt Augustin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lingen (Ems) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Pulheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Greifswald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Görlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Hilden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Wetzlar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Schweinfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bad Kreuznach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Stralsund | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bad Salzuflen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Hattingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Passau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Kleve | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Neustadt an der Weinstraße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Ahlen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Wolfenbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Frechen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Menden (Sauerland) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Ibbenbüren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Böblingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lörrach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Elmshorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Gummersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Peine | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Lahr/Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Rastatt | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Ravensburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 62 Tagen geholt |
| ⬜ | Bad Oeynhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Heidenheim an der Brenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Gronau (Westf.) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 61 Tagen geholt |
| ⬜ | Cuxhaven | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leonberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergkamen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oranienburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Straubing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erftstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stade | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herzogenrath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Landau in der Pfalz | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Bornheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hennef (Sieg) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frankenthal (Pfalz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheda-Wiedenbrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dülmen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bruchsal | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Soest | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Singen (Hohentwiel) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neunkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dachau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fellbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Albstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberursel (Taunus) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Melle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gotha | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bünde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Filderstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaufbeuren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weinheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwerte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Falkensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rottenburg am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erkelenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rodgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wittenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pinneberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt am Rübenberge | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernau bei Berlin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lehrte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Memmingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seevetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erkrath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Monheim am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bietigheim-Bissingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wismar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaarst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heinsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gifhorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aurich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwäbisch Hall | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Amberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Siegburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weiden i.d.OPf. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kamen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchheim unter Teck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nettetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laatzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buchholz in der Nordheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dreieich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schorndorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freiberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eberswalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wunstorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hückelhoven | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leinfelden-Echterdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bensheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neumarkt i.d.OPf. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Coburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Völklingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Germering | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buxtehude | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwabach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Löhne | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nürtingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nordhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eisenach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ansbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königswinter | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ahaus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Würselen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pirna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lemgo | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ostfildern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pirmasens | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kehl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mettmann | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königs Wusterhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freital | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hofheim am Taunus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Maintal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ilmenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Backnang | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langen (Hessen) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ettlingen | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Niederkassel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Coesfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kamp-Lintfort | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Greven | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haltern am See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wesseling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weißenfels | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neu-Isenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Halberstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stendal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Warendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saarlouis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bautzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fürstenfeldbruck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Papenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beckum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tuttlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sinsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winsen (Luhe) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meppen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bitterfeld-Wolfen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cloppenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Porta Westfalica | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlhausen/Thüringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emsdetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Vilbel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Limburg a.d.Lahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Crailsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Voerde (Niederrhein) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Balingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dietzenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Datteln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | St. Ingbert | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lage | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Deggendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ingelheim am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geldern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wedel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Goch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jülich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Suhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinfelden (Baden) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Korschenbroich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biberach an der Riß | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ahrensburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Viernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Merseburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wermelskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seelze | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herrenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kempen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leer (Ostfriesland) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kornwestheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barsinghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stuhr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwedt/Oder | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vechta | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geesthacht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zweibrücken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Forchheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Radebeul | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Nauheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Achim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uelzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Itzehoe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nienburg (Weser) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lampertheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weil am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wernigerode | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Delbrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fürstenwalde/Spree | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuruppin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Naumburg (Saale) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emmerich am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Radolfzell am Bodensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Merzig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mörfelden-Walldorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ganderkesee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oer-Erkenschwick | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Georgsmarienhütte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geestland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walsrode | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernburg (Saale) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohmar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weyhe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kreuztal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Hersfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hoyerswerda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rendsburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönebeck (Elbe) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedberg (Hessen) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bretten | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Werne | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Idar-Oberstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Taunusstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuburg a.d.Donau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haan | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rietberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Andernach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gevelsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwandorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winnenden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wedemark | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Einbeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osterholz-Scharmbeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Zwischenahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meschede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Werl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gaggenau | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Ludwigsfelde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emmendingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ennepetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Riesa | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Griesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Landsberg am Lech | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tönisvorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baesweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlheim am Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mechernich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waltrop | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blankenfelde-Mahlow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saalfeld/Saale | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Güstrow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vaihingen an der Enz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meißen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rödermark | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rösrath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Springe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Arnstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geilenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unterschleißheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hattersheim am Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wangen im Allgäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zeitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Henstedt-Ulzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Garmisch-Partenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kevelaer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reinbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bramsche | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kelkheim (Taunus) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Höxter | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohne (Oldenburg) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wegberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leichlingen (Rhld.) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Neuenahr-Ahrweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwelm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baunatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königsbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heppenheim (Bergstraße) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geislingen an der Steige | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ehingen (Donau) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiesloch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Strausberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Teltow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sundern (Sauerland) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grimma | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Northeim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Olching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukirchen-Vluyn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Verden (Aller) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weinstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Werder (Havel) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Butzbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfaffenhofen a.d.Ilm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hamminkeln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leimen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohen Neuendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lübbecke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlacker | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Achern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hennigsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Overath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kulmbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weiterstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unterhaching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neckarsulm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schloß Holte-Stukenbrock | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heiligenhaus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zirndorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Remseck am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauf a.d.Pegnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wetter (Ruhr) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geretsried | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Selm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Delitzsch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nordenham | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedrichsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lindau (Bodensee) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Verl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldkraiburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Öhringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Horb am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aschersleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rinteln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Espelkamp | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Harsewinkel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | St. Wendel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salzkotten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brilon | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfungstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sangerhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Groß-Gerau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bingen am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schleswig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Petershagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markkleeberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bedburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obertshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zittau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Syke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lüdinghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stutensee | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Norden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiehl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Helmstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rathenow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Honnef | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldshut-Tiengen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meiningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Calw | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ellwangen (Jagst) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Warstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rottweil | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vaterstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weingarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meckenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rudolstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Oldesloe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schmallenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Varel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eisenhüttenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Olpe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wandlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Starnberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freudenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mosbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plettenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haren (Ems) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Übach-Palenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lennestadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herzogenaurach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sprockhövel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leutkirch im Allgäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Köthen (Anhalt) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Husum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Isernhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Mergentheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Westerstede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jüchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nagold | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Döbeln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ronnenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alfter | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Limbach-Oberfrohna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Senden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Attendorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neu Wulmstorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaltenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hann.Münden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Senftenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sehnde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gersthofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Moormerland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gelnhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weilheim i.OB | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Warburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Kissingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Staßfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Metzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Riedstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Quedlinburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rotenburg (Wümme) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Soden am Taunus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vreden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Netphen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dillenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salzwedel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kitzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neusäß | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Korbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rastede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wertheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sonneberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laupheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ottobrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Apolda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herdecke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Überlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Rappenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ditzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eppingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadthagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallenhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Karben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Salzungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lengerich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Quickborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Soltau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eisleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühldorf a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waghäusel | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Büdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eschborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eislingen/Fils | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aichach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rees | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gauting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gardelegen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Donaueschingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zülpich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwetzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Krozingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mössingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sonthofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Germersheim | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Hockenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lindlar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wipperfürth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osterode am Harz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Büren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Radevormwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eckernförde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dillingen/Saar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Versmold | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldkirch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glauchau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadtallendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Günzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zossen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Karlsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Halle (Westf.) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schifferstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Flörsheim am Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seligenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinstetten | kein Änderungsdatum | amtliche Quelle von Hand gepflegt, zuletzt vor 1 Tagen geholt |
| ⬜ | Groß-Umstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Xanten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wildeshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Panketal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Spremberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Westoverledingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zerbst/Anhalt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neufahrn b.Freising | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Luckenwalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schortens | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadtlohn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geseke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sondershausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Traunstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Puchheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Senden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Waldsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dingolfing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wülfrath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Enger | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schramberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Werdau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bruchköbel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fröndenberg/Ruhr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lichtenfels | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Coswig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wachtberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haßloch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ochtrup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgwedel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Traunreut | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Duderstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nördlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schopfheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neunkirchen-Seelscheid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waren (Müritz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blieskastel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustrelitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hörstel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lilienthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nidderau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Müllheim im Markgräflerland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Telgte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uetze | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wilnsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wittmund | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kürten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meinerzhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Moosburg a.d.Isar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Torgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Donauwörth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Giengen an der Brenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leinefelde-Worbis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Schwartau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwanewede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schenefeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Friedrichshall | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberkirch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ennigerloh | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Tölz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hechingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dillingen a.d.Donau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichenbach im Vogtland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldbröl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Greiz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfullingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Engelskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Pyrmont | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mayen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nauen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rhede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hiddenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolfratshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Korntal-Münchingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mölln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Windeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Harzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alzey | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lebach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wenden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sarstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzbach-Rosenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gröbenzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weil der Stadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schmalkalden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heusenstamm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kleinmachnow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burscheid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenhagen bei Berlin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eitorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Dürkheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönefeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haldensleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kolbermoor | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Driburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gilching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wittlich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schneverdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weilerswist | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blankenburg (Harz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemmingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prenzlau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holzminden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haiger | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aue-Bad Schlema | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oschersleben (Bode) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwalmtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Annaberg-Buchholz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohe Börde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eschwege | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lahnstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichshof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Radeberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kronberg im Taunus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seesen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sachsenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergneustadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marktoberdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Swisttal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hessisch Oldendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Renningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sömmerda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Aibling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Illertissen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heusweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hochheim am Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwalmstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Segeberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gerlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörth am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Südbrookmerland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Püttlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weißenburg i.Bay. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vlotho | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rhauderfehn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Münstereifel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Reichenhall | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Crimmitschau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heilbad Heiligenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buchen (Odenwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hoppegarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großenhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfinztal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kreuzau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Taufkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vechelde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Konz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwalbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ismaning | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vilshofen an der Donau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Halstenbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alzenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wadgassen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alfeld (Leine) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bobingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Parchim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Saulgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schrobenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bexbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Säckingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bönen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Babenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pohlheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vellmar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Garching b.München | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Diepholz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberasbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stockach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frankenberg (Eder) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freilassing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Remagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holzwickede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nümbrecht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Damme | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trossingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cham | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gescher | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Wildungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freudenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Horn-Bad Meinberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Auerbach/Vogtl. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eutin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Münder am Deister | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sinzig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Lippspringe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oerlinghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leopoldshöhe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Forst (Lausitz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marktredwitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kelheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nidda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wittenberge | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eltville am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Penzberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Finnentrop | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarzenbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schmelz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hünfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Wörishofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kamenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Künzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sigmaringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hövelhof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bentheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eggenstein-Leopoldshafen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thale | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brackenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wurster Nordseeküste | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bruckmühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Langensalza | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heidenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königstein im Taunus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gunzenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eppelborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kelsterbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altena | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kronach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Simmerath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bassum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Poing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blaustein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eilenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Losheim am See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Preetz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reinheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ginsheim-Gustavsburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breisach am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wardenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Straelen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wadern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kierspe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wendelstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herzebrock-Clarholz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pocking | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seeheim-Jugenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oyten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzbach/Saar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Künzelsau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchlengern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Halver | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Regenstauf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holzkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erwitte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stockelsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Drensteinfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hille | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bargteheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wurzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brüggen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rahden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markranstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brakel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walldorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marienberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stahnsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Arolsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Karlsbad | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Petersberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Loxstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hude (Oldb) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wendlingen am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt in Holstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erlensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kernen im Remstal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rüdersdorf bei Berlin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großostheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ascheberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schiffweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dieburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Guben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Odenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lübbenau/Spreewald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Boppard | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schlüchtern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Usingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zeulenroda-Triebes | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eppelheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadtbergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großenkneten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Templin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bitburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mindelheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ratekau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freiberg am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Finsterwalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blomberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altdorf b.Nürnberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grenzach-Wyhlen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarzenberg/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marbach am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baiersbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwalbach am Taunus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beckingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bramstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Neustadt a.d.Saale | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Petershagen/Eggersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebersbach an der Fils | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Michelstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königslutter am Elm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ribnitz-Damgarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sandhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gehrden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Raunheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Füssen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwabmünchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mainburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weener | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schriesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brake (Unterweser) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlenbecker Land | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mering | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Garrel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Isny im Allgäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Witzenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grefrath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ober-Ramstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Abensberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederzier | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ratzeburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rellingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weißwasser/O.L. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohr a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langerwehe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Montabaur | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malsch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberndorf am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ritterhude | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münster (Hessen) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Landau a.d.Isar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Harsefeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt a.d.Donau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jever | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Landsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münsingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Selb | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Karlstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eberbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Homberg (Efze) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Olsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Büttelborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pattensen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langwedel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fredersdorf-Vogelsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederkrüchten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bissendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kraichtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langelsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schiffdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tornesch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wilsdruff | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lengede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burglengenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Much | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gründau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sassenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Murrhardt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kalkar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fritzlar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plochingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aßlar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hückeswagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eckental | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Löbau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hainburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenselbold | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hofgeismar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ahrensfelde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grünstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hilchenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gernsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Immenstadt i.Allgäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saterland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niedernhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neu-Anspach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tostedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Remshalden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neubiberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Löningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uhingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Riegelsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lorsch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eggenfelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Camberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ottweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wennigsen (Deister) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Angermünde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neutraubling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holzgerlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oschatz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauda-Königshofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krumbach (Schwaben) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sendenhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sylt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freigericht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markgröningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leuna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sandersdorf-Brehna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwentinental | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rommerskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bovenden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauchhammer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rosengarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großefehn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lübben (Spreewald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Quakenbrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Melsungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | St. Leon-Rot | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Maisach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zeven | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühltal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafing b.München | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dippoldiswalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Clausthal-Zellerfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eichstätt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beelitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohfelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haßfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friesenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mittweida | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buchloe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenstein-Ernstthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barßel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lotte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obersulm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Philippsburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meckenbeuren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wanzleben-Börde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ettenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Denzlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Soden-Salmünster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Feucht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Spaichingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Michendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grünberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hünxe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pegnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frankenberg/Sa. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hilpoltstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Linnich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Asperg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markt Schwaben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jessen (Elster) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saarwellingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bedburg-Hau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Schönborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Solms | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schleiden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meerane | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schüttorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schmölln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uslar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haselünne | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schermbeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gräfelfing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergen auf Rügen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Östringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tauberbischofsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfullendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lappersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Genthin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wentorf bei Hamburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gangelt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mutterstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchheim b.München | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schneeberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marienheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neckargemünd | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberhaching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hüllhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barsbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt a.d.Aisch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hagen am Teutoburger Wald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weinsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kalletal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fehmarn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brieselang | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kerken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ubstadt-Weiher | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Olfen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winterberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Twistringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plattling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Treuchtlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Dürrheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Laasphe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Peißenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altötting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wehr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ketsch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöneiche bei Berlin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roßdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bohmte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hadamar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Doberan | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eppstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauterbach (Hessen) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hösbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Manching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Teutschenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Salzdetfurth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oebisfelde-Weferlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weilburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bischofsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biedenkopf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wietmarschen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bebra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rotenburg a.d.Fulda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gärtringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jüterbog | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ladenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cremlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Quierschied | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulz am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaufungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trebur | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Titisee-Neustadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herzberg am Harz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Fallingbostel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hettstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weeze | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfarrkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fuldatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Urach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wächtersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Velten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blaubeuren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bretzfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neunkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brunsbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dossenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenburg am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Velen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beverungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mettlach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Möckern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolfhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schongau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Feuchtwangen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Abbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röthenbach a.d.Pegnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alpen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhausen auf den Fildern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emstek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Linkenheim-Hochstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gaimersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rödental | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Graben-Neudorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Windsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Preußisch Oldendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hirschaid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Issum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laichingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Wünnenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gladenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebersberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niefern-Öschelbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Monschau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ense | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ihlow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wasserburg a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hersbruck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hessisch Lichtenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolmirstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meitingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tamm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | St. Georgen im Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heddesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zetel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Edemissen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osterhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oftersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borken (Hessen) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rielasingen-Worblingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Besigheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dinkelsbühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salem | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rosdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vilsbiburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kronshagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wernau (Neckar) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Sassendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauffen am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gundelfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glienicke/Nordbahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zella-Mehlis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberkrämer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geeste | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Apen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leutenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wettenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hagenow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Perleberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gaildorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Welver | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Essenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Murnau a.Staffelsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stelle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ludwigslust | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hallbergmoos | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Billerbeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uplengen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Anklam | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Drolshagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sassenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinheim an der Murr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ostrhauderfehn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Teningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lippetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Freienwalde (Oder) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lehre | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unterföhring | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberschleißheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eichenzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöneck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt in Sachsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Peiting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Remchingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Durmersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rangsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Scharbeutz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jork | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberderdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Nenndorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Limburgerhof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwaigern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kissing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauenburg/Elbe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mettingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erkner | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leingarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wickede (Ruhr) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hildburghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walldürn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sinzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Korb | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lindenberg i.Allgäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Miesbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geisenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bopfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Handewitt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rudersberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gerstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eichenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Muldestausee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Schwalbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ammerbuch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Dürrenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauingen (Donau) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eningen unter Achalm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ostbevern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgthann | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dautphetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oestrich-Winkel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zeuthen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Diez | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marktheidenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krummhörn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geisenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Straubenhardt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rothenburg ob der Tauber | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zwönitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kriftel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Recke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trostberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwieberdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Drochtersen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Engen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kranenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Möhnesee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Welzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rutesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Isselburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cadolzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Balve | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ochsenfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mömbris | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Südheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kall | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grünwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Riedlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Raubling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mülheim-Kärlich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wittingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Coswig (Anhalt) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stollberg/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bannewitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Belzig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niestetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herrsching a.Ammersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herxheim bei Landau/Pfalz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Denkendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gengenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rodenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Werther (Westf.) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Boizenburg/Elbe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Braunfels | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Höhenkirchen-Siegertsbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wustermark | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Regen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Planegg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgkirchen a.d.Alz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolgast | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lichtenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langgöns | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Egelsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eisenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oelsnitz/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebersbach-Neugersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haigerloch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prien a.Chiemsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ruppichteroth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dallgow-Döberitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lichtenstein/Sa. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hasbergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gottmadingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malente | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kleinblittersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinbach (Taunus) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mandelbachtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Staffelstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Adendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafschaft | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schkopau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fürth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lorch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Selfkant | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Möglingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herbolzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nideggen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nordkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kenzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Feldkirchen-Westerham | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwielowsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wildau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hagen im Bremischen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Diedorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Karlsdorf-Neuthard | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meßstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dießen am Ammersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weinböhla | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Iburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Taufkirchen (Vils) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Böhl-Iggelheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plankstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schorfheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bischofswerda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Donzdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emsbüren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stephanskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Morsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hüttenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Morbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Felsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weingarten (Baden) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gronau (Leine) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönwalde-Glien | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nauheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nossen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schalksmühle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wald-Michelbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bogen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenzenn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aulendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Büdelsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Wildbad | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klipphausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Werlte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hünstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Appenweier | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Betzdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Braunsbedra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schauenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchseeon | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Goldenstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Anröchte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rüthen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markt Indersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedeburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenberge | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchzarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Simbach a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mörlenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinfeld (Oldenburg) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schleusingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Birkenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lollar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tangermünde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königsbach-Stein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wendeburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirkel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinau an der Straße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Flöha | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niebüll | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grevesmühlen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchlinteln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mengen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meuselwitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bestwig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lenggries | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Willstätt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tangerhütte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Merchweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gommern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hilter am Teutoburger Wald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rödinghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oelsnitz/Vogtl. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bobenheim-Roxheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Ems | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwaikheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nordwalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Querfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blumberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dettingen an der Erms | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ammersbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ohrdruf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wildberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weil im Schönbuch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münchberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaufering | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Olbernhau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nohfelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rehburg-Loccum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Orb | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tutzing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gudensberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuried | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ottendorf-Okrilla | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walzbachtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biebertal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rüdesheim am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elchingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenholz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niddatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Südlohn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Goldbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emmerthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nersingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ilsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pliezhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hünfelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eschenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kösching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Everswinkel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plüderhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Höchst i.Odw. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Visbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erlenbach a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Frankenhausen/Kyffhäuser | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oldenburg in Holstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nieder-Olm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trebbin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klötze | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laubach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heilsbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Linsengericht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Veitshöchheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roßtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brandis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osthofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hirschberg an der Bergstraße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schotten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altlandsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Breisig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aichtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Demmin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Birkenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberhausen-Rheinhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Höchberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schulzendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wettin-Löbejün | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberharz am Brocken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Runkel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kißlegg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Magstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bisingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Perl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Töging a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wertingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heiligenhafen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großhansdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bockenem | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Visselhövede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zorneding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberzent | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sebnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wilkau-Haßlau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wölfersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Höhr-Grenzhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ilsenburg (Harz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ehringshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Werneuchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Giesen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nuthetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osterburg (Altmark) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ochsenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Essen (Oldenburg) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Miltenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großbeeren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kandel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laufenburg (Baden) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Worpswede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallerfangen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schmitten im Taunus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | March | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zwenkau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Liebenzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberstdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ehningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Urbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alsbach-Hähnlein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wehrheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mücke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kolkwitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salzhemmendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lügde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elsenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kemberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenmölsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebsdorfergrund | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ilvesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Luckau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frickenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hilzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hürtgenwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Storkow (Mark) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gäufelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lüchow (Wendland) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenbeken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bleckede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aschheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wangerland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nittenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dassel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinbach-Hallenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Adelsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schaafheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reinfeld (Holstein) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tecklenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Florstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dielheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gomaringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biblis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fehrbellin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vallendar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zwiesel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Titz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rehau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Schussenried | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mendig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weißenthurm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kusterdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuötting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Gandersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grünheide (Mark) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bruchhausen-Vilsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wunsiedel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niesky | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Griesbach i.Rottal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nittendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obernkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nettersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Torgelow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Laer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sassnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Liederbach am Taunus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gerstungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Lauchstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elze | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wetter (Hessen) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kabelsketal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenkirchen-Vörden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bockhorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borgholzhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzbach (Taunus) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plön | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Südharz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breckerfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kappeln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brand-Erbisdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuried | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roetgen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hallstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obertraubling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Naunhof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ueckermünde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwaig b.Nürnberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zschopau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldenbuch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rimbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langweid a.Lech | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dörverden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herzberg (Elster) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kressbronn am Bodensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bergzabern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eslohe (Sauerland) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großenlüder | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kandern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemmoor | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bellheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Keltern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Efringen-Kirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Möckmühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sinntal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wissen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meßkirch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rauenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weilmünster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Untergruppenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gleichen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Furth im Wald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sande | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pullach i.Isartal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sülzetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obernburg a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schladen-Werla | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fürstenzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schnaittach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Allersberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörrstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Volkach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biederitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dornburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geratal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schleiz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dietmannsried | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Garching a.d.Alz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nonnweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fuldabrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seegebiet Mansfelder Land | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rülzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhaus am Rennweg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Staufen im Breisgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kahl a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Doberlug-Kirchhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blankenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ortenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ballenstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Furtwangen im Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schierling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Möser | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Woltersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Rothenfelde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heikendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichenbach an der Fils | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Viechtach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kleinostheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großräschen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Landstuhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederwerrn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Timmendorfer Strand | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Siegsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadtilm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herrieden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Staufenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meine | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heroldsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Willebadessen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unterwellenborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hainichen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Colditz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lützen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarzenbruck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biebergemünd | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kuppenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bersenbrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Moritzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wachtendonk | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hermsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uhldingen-Mühlhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Feilnbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Simmern/Hunsrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dornstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mücheln (Geiseltal) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lahnau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauter-Bernsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aspach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hausham | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenbürg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Sooden-Allendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuendettelsau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauchringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zell am Harmersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Helmbrechts | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bönnigheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Endorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schieder-Schwalenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kühlungsborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Forst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nierstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sauerlach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hüfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Teublitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Penig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Premnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neunkirchen a.Brand | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Lausick | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Amt Wachsenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meinersen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haibach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jettingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Sulza | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beeskow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oranienbaum-Wörlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Füssing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lenningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dannenberg (Elbe) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neresheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salzbergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nessetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Birkenwerder | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Endbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Loßburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Postbauer-Heng | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Medebach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weikersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemmingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saulheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baiersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Althengstett | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Drei Gleichen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Könnern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aldingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bordesholm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krailling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hellenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Georgenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altomünster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Parsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barby | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ehrenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hengersberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Asbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erzhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Illingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Untermeitingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gundelfingen a.d.Donau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Feldkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heuchelheim a.d.Lahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elsteraue | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bühlertal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jesteburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberkochen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bützow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weissach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Grund (Harz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nörten-Hardenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sögel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grasberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Düben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Teuchern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lastrup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berchtesgaden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Küps | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Herrenalb | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Löffingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emlichheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfronten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Wimpfen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elsterwerda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Liebenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bismark (Altmark) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Algermissen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberstaufen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schweich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ramstein-Miesenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vetschau/Spreewald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schonungen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seefeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Calau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Inden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schömberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Radeburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Daun | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rimpar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Renchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münnerstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großmehring | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vohenstrauß | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weissach im Tal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oederan | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seeland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gettorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Treuenbrietzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberstenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Allstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dörentrup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Horstmar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jockgrim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenargen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dittelbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elzach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Otterndorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ahnatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saarburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Kötzting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dannstadt-Schauernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Flintbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Söhlde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Naila | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lugau/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sontra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bunde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gundelsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klettgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heidenrod | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leipheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Flein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schellerten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzbach a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Türkheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heidesee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Berka | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großkarolinenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hasselroth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baienfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Edermünde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Belgern-Schildau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burkardroth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Allensbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedrichroda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pleinfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laufen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sinzing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ortenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwülper | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mittenwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfaffenhofen a.d.Roth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Harzgerode | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Harztor | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klingenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfalzgrafenweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zwingenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wabern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alfdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hardegsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pulsnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weimar (Lahn) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Enkenbach-Alsenborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ampfing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Am Mellensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Sachsa | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haslach im Kinzigtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nortorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwanstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meldorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neulußheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Annweiler am Trifels | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bindlach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Greding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgebrach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roßwein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukieritzsch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Scheßlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwendi | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Namborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stolzenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freyung | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Immenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Maxdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tuntenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oppenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ostrach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Birkenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roßleben-Wiehe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markneukirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bischofswiesen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berne | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöppingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königsbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sonnenbühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pöttmes | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Am Ettersberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reinsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waging a.See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reppenstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lemwerder | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Esens | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jettingen-Scheppach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lautertal (Odenwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ilshofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Homberg (Ohm) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geiselhöring | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nobitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichelsheim (Wetterau) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eiterfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schallstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Durach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lichtenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lambsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grassau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lengenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Georgensgmünd | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ladbergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saerbeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Höchstädt a.d.Donau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Murg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Edenkoben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dermbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bakum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geithain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dettelbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berglen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernau a.Chiemsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukirchen/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Putzbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dietenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Auenwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Müncheberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Horneburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grömitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bonndorf im Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hardheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eberdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dinkelscherben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eibenstock | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erndtebrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Böhlen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mutlangen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadtroda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dettenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lathen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malchin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenkirchen (Westerwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gröditz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Büchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leegebruch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernkastel-Kues | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niedere Börde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mallersdorf-Pfaffenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebermannstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ketzin/Havel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hermeskeil | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Polch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heringen (Werra) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kupferzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brannenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zusmarshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tiefenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osterburken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schelklingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gau-Algesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bardowick | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mitterteich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weisendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wöllstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schliersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöffengrund | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klingenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Immendingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grasbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Huy | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Murr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pegau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heitersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laudenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bispingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jerichow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt-Glewe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Sobernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fockbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Greifenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nattheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Machern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blankenhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Moringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Metelen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Volkmarsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salzweg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sanitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haag i.OB | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinmünster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt (Wied) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hage | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biebesheim am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kiefersfelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hartha | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gerbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cölbe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sinn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sottrum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kalbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Brückenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buttstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bietigheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgkunstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Artern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Maulbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheurdt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röhrmoos | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Immenstaad am Bodensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uffenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eppertshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eggolsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glashütte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wassertrüdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beilstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mainleus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thannhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burghaun | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Güglingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zellingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Römhild | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vilseck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unstrut-Hainich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Hönningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hanstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Petershausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ottersweier | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldachtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eichwalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Saarow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hachenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Satow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neumarkt-Sankt Veit | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hutthurm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Benningen am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Otzberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brechen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altlußheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sohland a.d.Spree | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Veitsbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwabhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ihringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glücksburg (Ostsee) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rodenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kämpfelbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bammental | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wutha-Farnroda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Linz am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trochtelfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laage | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Havelberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vogtsburg im Kaiserstuhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bondorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ingersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dornhan | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aarbergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Deißlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erdweg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönberg (Holstein) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zell im Wiesental | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schliengen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolfschlugen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dierdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Edertal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Adelebsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Rodach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ilmtal-Weinstraße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nachrodt-Wiblingwerde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dötlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gammertingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dußlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niedergörsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dettingen unter Teck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uder | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eutingen im Gäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebersdorf b.Coburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alpirsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Windsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klingenberg a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuffen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Muggensturm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Marienberg (Westerwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gochsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Riedenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nieheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Falkenberg/Elster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Billigheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hüttlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lachendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt a.d.Waldnaab | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dudenhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bickenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Isenbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dohna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nesse-Apfelstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchheim am Neckar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plaidt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Westerburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Allershausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hörselberg-Hainich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rohrbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schlangenbad | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Spangenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Butjadingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malchow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königsfeld im Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plau am See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meersburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thalheim/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stockstadt am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchardt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burkhardtsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langquaid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schlüsselfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenlockstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uelsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hebertshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mudersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lübz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Faßberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tarp | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großbreitenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | An der Schmücke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Boostedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldbrunn (Westerwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jade | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schäftlarn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dasing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beselich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tittmoning | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geltendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elztal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gmund a.Tegernsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nufringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodelshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waibstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bredstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heringsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bräunlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Löchgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dietenhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sontheim an der Brenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarmstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nottertal-Heilinger Höhen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fürstenberg/Havel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kalefeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hirschau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neubulach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ober-Mörlen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bruckberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herrnhut | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wirges | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Böhmenkirch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Willingen (Upland) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Odelzhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münzenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberboihingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tacherting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kleinwallstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Giebelstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weischlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebensfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mengerskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beratzhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gemmingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pöcking | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Merzhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aying | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hambrücken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Affing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dietramszell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolfach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großpösna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leutershausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tegernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Limeshain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fischbachau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaltennordheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönenberg-Kübelberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rochlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wesendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laboe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dettenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seelow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zeil a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wartenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rot am See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heimsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mellrichstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baltmannsweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Lobenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Küssaberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weßling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blaichach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Igersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Büchenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mügeln | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ingelfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wernberg-Köblitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchentellinsfurt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rechberghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baar-Ebenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aschau i.Chiemgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lamspringe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vöhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walddorfhäslach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ahlerstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Drebkau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brunnthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eschede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rottach-Egern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stolpen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frankenblick | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenwestedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Triftern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bessenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grabfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ovelgönne | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzbach an der Murr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Traben-Trarbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dörpen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Forchtenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rehfelde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rottendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ertingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ludwigsau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rockenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Gottleuba-Berggießhübel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernhardswald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wackersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Külsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grebenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nackenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sasbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gersfeld (Rhön) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wannweil | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stühlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Guxhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Norderney | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchdorf a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ranstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nünchritz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kusel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörthsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dietzhölztal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uhlstädt-Kirchhasel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schechen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönau a.Königssee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tiefenbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zarrentin am Schaalsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rosengarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Angelbachtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meckesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seubersdorf i.d.OPf. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jestetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laaber | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Calberlah | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebstorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldems | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prüm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergrheinfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöppenstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jahnsdorf/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erdmannhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Süderbrarup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ühlingen-Birkendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mahlberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pommelsbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ellrich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Iffezheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großschirma | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Adelsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lenzkirch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oettingen i.Bay. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörth a.d.Donau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pottenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichertshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Diemelstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Himmelpforten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burg Stargard | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lonsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tharandt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steyerberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erlenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Karlskron | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wermsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kitzscher | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bellingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steißlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberammergau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ruhla | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hofheim i.UFr. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldmohr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Achstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Boll | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großschönau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ötigheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Büsum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sundhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Modautal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gadebusch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glonn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heiningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laufach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trappenkamp | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Espenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Deggingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lensahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mammendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiggensbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Igensdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Hindelang | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Driedorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oerlenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unkel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heroldsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Binz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Engstingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marxzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Illerkirchberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weitramsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krauchenwies | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zschorlau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lichtenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großheubach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Übersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Windorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Petersaurach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Halsbrücke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hügelsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinzabern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altentreptow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fronreute | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emmelshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Windischeschenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohsa | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwaan | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Abstatt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Molfsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Arnsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Todtnau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberthulba | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cochem | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Naumburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldbüttelbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zapfendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederstotzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberviechtach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kröpelin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lenting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vacha | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hartheim am Rhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiesentheid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winhöring | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rust | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stetten am kalten Markt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauchheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emmingen-Liptingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stavenhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brachttal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Drebach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hammersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadecken-Elsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Braunlage | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodman-Ludwigshafen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eriskirch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aglasterhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Inning a.Ammersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krayenberggemeinde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malschwitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhausen/Spree | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tönning | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eggesin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kruft | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seddiner See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uttenreuth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Chieming | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörth a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Iphofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Asbach-Bäumenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vellberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gablingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Uchte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rückersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mietingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukirch/Lausitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herbertingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lommatzsch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Maselheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bocklet | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hilders | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Raschau-Markersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hochspeyer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hesel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederwiesa | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geisa | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Inzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Börnsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jahnatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wildeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bellenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aindling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buchholz (Westerwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenstadt a.d.Waldnaab | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heideck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röbel/Müritz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Otterfing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Duingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königsbrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neunkirchen a.Sand | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vierkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eisingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leidersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wilthen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hörsel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lähden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kreischa | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röttenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Müllrose | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bodenteich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gutach im Breisgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marklohe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nastätten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Scheinfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eberhardzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichenbach/O.L. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Striegistal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hitzacker (Elbe) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oy-Mittelberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Forbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krautheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bönningstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bubenreuth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aßling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Böbingen an der Rems | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Limbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freden (Leine) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ober-Olm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heimbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marlow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breitengüßbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rhede (Ems) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rennerod | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rauschenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vöhringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinbreitbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ummendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Creglingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Adorf/Vogtl. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gerabronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buggingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Knüllwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Putbus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grebenhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oppenweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freyburg (Unstrut) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mittelbiberach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Scheidegg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Maikammer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wachenheim an der Weinstraße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dahlem | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Liebenwalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stegen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hartenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Albershausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breitungen/Werra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchberg i.Wald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nehren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Güntersleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hartmannsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Augustusburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Suderburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münsing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Starzach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Poppenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Untereisesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zell a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rabenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Donaustauf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenlonsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hankensbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heiligengrabe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dornum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Contwig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Surwold | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ehrenfriedersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eurasburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Feldafing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Offingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grabenstätt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röhrnbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mögglingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Feldberger Seenlandschaft | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Edling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kranzberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schnaittenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wilster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Peitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gößweinstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Badbergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rheinböllen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reinhardshagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dransfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Triefenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Metten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Olbersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Strasburg (Uckermark) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Empfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baumholder | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neufahrn i.NB | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grettstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neureichenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wachau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldfischbach-Burgalben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarzenbach a.Wald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aichhalden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuzelle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodenwöhr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Twistetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pressath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nienstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Messel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederdorfelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sennfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Amstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dietingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neckarbischofsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bürgstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchberg (Hunsrück) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Loitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elmenhorst/Lichtenhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niedernhall | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winkelhaid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiesenburg/Mark | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vogtei | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burg (Spreewald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weinbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wietzendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lindhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rockenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gondelsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baruth/Mark | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eging a.See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bruck i.d.OPf. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bermatingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gräfenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zaberfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dahlen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchberg an der Murr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stammham | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenmarkt a.d.Alz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Graal-Müritz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Selbitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tessin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöllkrippen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederfischbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wyk auf Föhr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buchenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baunach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fronhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfaffing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwebheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kochel a.See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Escheburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mauer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geringswalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friolzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sörup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neckarwestheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlhausen-Ehingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walkenried | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lichtenfels | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rothenburg/O.L. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gelenau/Erzgeb. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Graben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gars a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kraiburg a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kreßberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Otterbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ellhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gau-Odernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lambrecht (Pfalz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hasloh | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mertingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seckach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldalgesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Tabarz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hattorf am Harz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kritzmow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sprendlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Zwesten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Guntersblum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hütschenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schefflenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rosenbach/Vogtl. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Philippsthal (Werra) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukloster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dassow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cadenberge | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiesau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eschau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Süderholz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Amorbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marschacht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wäschenbeuren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gensingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Helmstadt-Bargen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafrath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lunzenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kiedrich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hoya | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolfegg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Germaringen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hamm (Sieg) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Welden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pressig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neckartailfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Billigheim-Ingenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Andechs | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neckarsteinach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Allendorf (Lumda) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wasserburg (Bodensee) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eigeltingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | St. Blasien | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Loiching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marklkofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kyffhäuserland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heßdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Regis-Breitingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schonach im Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biberach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Groß Grönau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aukrug | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Göllheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nesselwang | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eppendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eichstetten am Kaiserstuhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lorch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schondorf am Ammersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rimsting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neudrossenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hollenstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Warngau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Döhlau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zinnowitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rickenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolkenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukirchen/Pleiße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wahrenholz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trebsen/Mulde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Albersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bergtheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Letschin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sigmaringendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ruhland | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sankt Peter-Ording | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Michelfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buttenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vettelschoß | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Icking | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bevern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Markersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Kleinen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Liebenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Forstern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Speicher | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Benediktbeuern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hechthausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pürgen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenenslingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kraftsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodenmais | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unterwössen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Salzschlirf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Deidesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gechingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Türkenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freudenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kleinheubach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Triptis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klein-Winternheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eystrup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beuren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Amtsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Orsingen-Nenzingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bentwisch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hildrizhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Muskau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Farchant | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sexau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tegernsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grainau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aiterhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sailauf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marktrodach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Elster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dörfles-Esbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zornheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Happurg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Parthenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hauenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seifhennersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ronneburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schiltach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stromberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgbernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jemgum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lalendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwindegg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Straßkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sankt Michaelisdonn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heimenkirch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ölbronn-Dürrn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hirschhorn (Neckar) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sasbach am Kaiserstuhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malsch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neustadt (Dosse) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malterdingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lucka | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beindersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berge | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafenrheinfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ulmen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Moos | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Owen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Spreenhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gößnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Angelburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Klosterlausnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Valley | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baierbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kranichfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Karlshafen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Urmitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ohlsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenhorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hoppstädten-Weiersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Illerrieden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erolzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Poppenricht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Volkertshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Randersacker | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Schandau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenlinden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Spraitbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gaienhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Offenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wilhelmsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bischofsmais | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Colbitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leutersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Michelbach an der Bilz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Auma-Weidatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krakow am See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ohlstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarzatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlberg/Elbe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bempflingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tuningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marzling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plate | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Staig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Scharnebeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leinach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berkheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Deckenpfronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchenthumbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saalburg-Ebersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tüßling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwegenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwangau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgbrohl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elchesheim-Illingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unterbreizbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haina (Kloster) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaisersesch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geyer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Warin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lorup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münchhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Steben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hunderdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodnegg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Harthausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Simmelsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gosen-Neu Zittau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Irschenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Teinach-Zavelstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obermichelbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörth a.d.Isar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hillesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bischoffen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vörstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stephansposching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glattbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dorf Mecklenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wangen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alteglofsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hammah | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Buckenhof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fischen i.Allgäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eicklingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seeshaupt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohnstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Birkenheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hülben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauscha | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hirrlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Babensham | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchenlamitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfatter | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cleebronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gimbsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Margetshöchheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mommenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hodenhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Priestewitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klein Offenseth-Sparrieshoop | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Maroldsweisach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Radibor | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | St. Egidien | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vogtareuth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großenaspe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ludwigsstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seeg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sand a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgberg i.Allgäu | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hettenleidelheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kammerstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Föhren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Werther | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gailingen am Hochrhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pampow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hanerau-Hademarschen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jesewitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klütz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenroda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aitrach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glauburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hahnstätten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herschbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuental | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bayerisch Gmain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schafflund | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klosterlechfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aidenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bischweier | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Braubach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rengsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eitensheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kalchreuth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohmen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frasdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wesenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münster-Sarmsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Binzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dirmstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kobern-Gondorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodolz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Memmingerberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Horgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großharthau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berglern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nebra (Unstrut) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Adenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heroldstatt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sigmarszell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarzach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mönsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lindow (Mark) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meißner | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beetzendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Undenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Claußnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Euerbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kenn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fichtenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lambrechtshagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schopfloch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Huglfing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hatzenbühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchweidach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weißenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dollnstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wildflecken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aichstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heidgraben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wischhafen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dömitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zemmer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lengerich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemmingstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzemoos | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blender | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sollstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Offenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Simmozheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eggstätt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ringgau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elfershausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zingst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marktleuthen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schenefeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marktl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kallmünz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roxheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Detern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Embsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haste | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Käbschütztal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frankenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reinsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Landesbergen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tonna | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lehrensteinsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rieseby | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenglan | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bretzenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wertach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Iffeldorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lengdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münchweiler an der Rodalb | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sontheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weyhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eschelbronn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederzissen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | St. Peter | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kutzenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thaleischweiler-Fröschen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fischbachtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenkammer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rositz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waigolshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Möttingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Roggenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhaus a.d.Pegnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Probstzella | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedewald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erxleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Themar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elstra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thüngersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberelsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ringsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großweitzschen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kist | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prittriching | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hanhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herleshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kefenrod | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Adelsried | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nordendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burkau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dieblich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pfaffenhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lam | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Peterstal-Griesbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leimersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lentföhrden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schluchsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rosenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wohltorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönwald im Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nußdorf a.Inn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzbach-Laufen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erpel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brohl-Lützing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hetzerath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kinding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ostelsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eime | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Helmstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freihung | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Puderbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berghaupten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Salmtal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiesenttal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sasbachwalden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wasbek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dernbach (Westerwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Igling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwörstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eimeldingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gägelow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schleusegrund | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberwolfach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heede | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauenbrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geldersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wustrow (Wendland) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hausen b.Würzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ehrenberg (Rhön) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rötgesbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Wilsnack | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sellin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hinterzarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Insel Poel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Halbe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hessigheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mönchberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Chamerau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Eilsen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hillerse | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Edesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eitelborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hollenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eichenbühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gaiberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beimerstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königshain-Wiederau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Straßberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Braunsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberpframmern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Papendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ellerstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Golßen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weitersburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Friedrichskoog | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gyhum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Epfenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hergatz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elmstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ohorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Muhr a.See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borstel-Hohenraden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Boltenhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weiding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seehausen a.Staffelsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernried am Starnberger See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röderaue | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wees | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weisenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Handeloh | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ziesar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hürup | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kummerfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hochdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wegeleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hausen im Wiesental | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pöhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bockenheim an der Weinstraße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolpertshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breklum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Viöl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lobbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Husby | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mehring | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Köditz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gartz (Oder) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nordstrand | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Monsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Menslage | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Arrach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lottstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gelting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heidenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Süderlügum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchgellersen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neumagen-Dhron | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zwiefalten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dobel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöpstal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Egmating | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Taura | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brieskow-Finkenheerd | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gutach (Schwarzwaldbahn) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ronshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neckargerach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rehden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Remlingen-Semmenstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lindberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Suhlendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dogern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dollern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gruibingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohnhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erfde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Radbruch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mainbernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elxleben | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ahorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Chorin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ottrau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Iggensbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dienheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großenbrode | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bilshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borkheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grosselfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaltenengers | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ducherow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Insheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mespelbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wangels | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Delingsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Garz/Rügen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rerik | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reit im Winkl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reichartshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bärenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königstein/Sächs.Schw. | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kröv | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jatznick | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cavertitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Albertshofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heimbuchenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Balzheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breitenfelde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Colmberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frittlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zeltingen-Rachtig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Treis-Karden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Illschwang | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Westerstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Egloffstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Egenhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Merklingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sipplingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Melsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Felde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brücken (Pfalz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Geiselbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hüffenhardt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klostermansfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jembke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirrweiler (Pfalz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eresing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meyenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weißbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zandt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weilbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berghülen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nellingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuensalz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bordelum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fleckeby | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obergriesbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuhäusel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hagelstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waffenbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Busdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rieschweiler-Mühlbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ortrand | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Masserberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erkenbrechtsweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lautenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lauterecken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rümmingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krün | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oderberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berg (Pfalz) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rechtsupweg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reckendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Feldberg (Schwarzwald) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kriebstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röthenbach (Allgäu) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ottenhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stapel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebergötzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neusorg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wirsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöngeising | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dormitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ehingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dammbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Todtmoos | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ottensoos | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schmalfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberwiesenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Immenreuth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vrees | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rullstorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leutenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Teupitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Müglitztal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neufra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ringelai | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glaubitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Meudt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchheim an der Weinstraße | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tiefenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kelberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rieneck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hamberge | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gebhardshain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hofstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebrach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rechlin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hausen (Wied) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eurasburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wasbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wolfstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sankt Englmar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Droyßig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wörnitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brunnen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Arzberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Drakenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bernau im Schwarzwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nortmoor | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grünendeich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fichtelberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erlenmoos | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wittighausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wulften am Harz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freudenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jünkerath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Scheden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Widdern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberottmarshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eydelstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Borgstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niederalteich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nonnenhorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Obermeitingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weibersbrunn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Röllbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Untersteinach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Harbke | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jagsthausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beesten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kalkhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grabenstetten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Walchum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiemersdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thiersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wechselburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ornbau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dorfprozelten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rhumspringe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Irrel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Postau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Starkenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ramsau b.Berchtesgaden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Presseck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ranis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sankt Martin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breitenbach a.Herzberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenleuba-Niederhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lalling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Siegelsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weidenthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kollmar | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Börgerende-Rethwisch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eching am Ammersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Höfen an der Enz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Krummesse | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schondra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bayrischzell | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vierkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenahr | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schornsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Himmelstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberhof | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberuckersee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grünenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gommersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kaiserpfalz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rammingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rasdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Crossen an der Elster | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langballig | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Saal a.d.Saale | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallmerod | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gablenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Damp | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadtkyll | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Etzenricht | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frauenneuharting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grafenwiesen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | List auf Sylt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schellhorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gundersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bornheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Koserow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ellerhoop | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hüttisheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wulkenzin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rosenthal-Bielatal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sukow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zerf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heiligenstedten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mellingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Flossenbürg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dierhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberostendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schaufling | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Euerdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Velgast | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rammelsbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Siehdichum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sierksdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Heiligenroth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Breitbrunn a.Chiemsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Staudernheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönecken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Strande | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kleinsendelbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Büsingen am Hochrhein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Böttingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Manderscheid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Suthfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ziltendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberschwarzach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Beckedorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winterhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wollbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Neualbenreuth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jonsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bollingstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seebach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ponitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hagnau am Bodensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwenningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Etzelwang | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hornbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Agathenburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gillenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenhahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hornstorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marktschorgast | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trabitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiltingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Riol | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dürrholz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Udenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sachsenkam | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mogendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Biendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Binau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rammenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Göhren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Balgheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bartenshagen-Parkentin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ebernhahn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Düngenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schöfweg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mönchhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schafstedt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oybin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bayersoien | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holtsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waake | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oldenswort | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prerow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dennheritz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lembruch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Longuich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rammingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Aufseß | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stolpe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Züssow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stadelhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sulzfeld a.Main | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gingst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Enzklösterle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Leupoldsgrün | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Müssen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Todendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lieser | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herforst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönwald | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiesenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Raitenbuch | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Essel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rieden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hauptstuhl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Freisbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Berlingerode | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pellworm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Münchweiler an der Alsenz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Plötzkau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weißenohe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hunding | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neukirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wust-Fischbeck | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eppelsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Seelingstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemsbünde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glan-Münchweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wustrow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prosselsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dannewerk | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Herzhorn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Groß Sarau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühl Rosin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stechlin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Garlstorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Longkamp | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Guderhandviertel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eisenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glött | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Polle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nahrendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Klüsserath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Groß Nemerow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Thaining | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bastorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prötzel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altenkrempe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nister | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reuth b.Erbendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lürschau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trittenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mesekenhagen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlhausen im Täle | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bimöhlen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Unterroth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gielow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Malberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bettingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schinkel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Weinsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nordheim v.d.Rhön | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gutenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Marienrachdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hirschfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodenrode-Westhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Frankenheim/Rhön | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gattendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ückeritz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Arenshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bad Bertrich | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bockhorst | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Born a.Darß | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pösing | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schönbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erharting | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brokdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Emtmannsberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Guckheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kapellen-Drusweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Martinsheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glowe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ober-Hilbersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Riethnordhausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wilgartswiesen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bayerisch Eisenstein | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Greimerath | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wiek | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Harsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mauchenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Müschenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Baabe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuharlingersiel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohnsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hasselberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Großbardorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pelm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gerolfingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vierhöfen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tiste | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Fischbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wahlrod | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dagebüll | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nebel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Spangdahlem | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tautenhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hörden am Harz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mühlenfließ | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zempin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Waldlaubersheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rathmannsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lichterfeld-Schacksdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dittweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eldetal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Göhren-Lebbin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gebenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Noer | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Abtswind | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Deutschneudorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winterspelt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pleisweiler-Oberhofen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Steinberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Konken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hörnum (Sylt) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brinkum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohmen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rabenstein/Fläming | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Nemsdorf-Göhrendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wollin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stemmen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Loissin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neuleiningen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burrweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mündersbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brest | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kempfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schülldorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Trassenheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gallmersgarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenfelde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vogelsang | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wittdün auf Amrum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Erlenbach bei Kandel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohen-Sülzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenstadt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Pruchten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Milda | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dörrebach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rüdenau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Königsfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Greimersburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dillstädt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lohheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rehlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alken | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ettal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Brahlstorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Langenfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rinnthal | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Haschbach am Remigiusberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reinsdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Boden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Damscheid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zirkow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zettlitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stein-Bockenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Tonndorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Zotzenheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kargow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ziegenrück | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kanzem | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ahrenshoop | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Prinzhöfte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Philippsreut | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Braunichswalde | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schuld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Auw bei Prüm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kirchgandern | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Niedergebra | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Holzbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Cursdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Matzenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Siemz-Niendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mittelstenahe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Welgesheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dätgen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Korswandt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dornheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bodelwitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Glees | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neunkirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dümpelfeld | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dörth | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hainspitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kratzeburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Laasdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alleshausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bandenitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ermershausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Norddorf auf Amrum | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Perasdorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Jesendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohen Wangelin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schwarzburg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Alt Bukow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dobbin-Linstow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Parsteinsee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Remmels | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kampen (Sylt) | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Bärenbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Gondenbrett | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Insul | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oberweid | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hüffler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Einhaus | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenzieritz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schleifreisen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kapellendorf | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Dobitschen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Schaprode | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Altwarp | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osterrade | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Wallenborn | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hahn am See | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Barweiler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Härtlingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Blankenberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kluis | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenfelden | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Vogelsang-Warsin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reitzenhain | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Elbingen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Neddemin | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ettinghausen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Eisenschmitt | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Ockholm | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Stolpe | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rathen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Reipoltskirchen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Görkwitz | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Rothemühl | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hemmelzen | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Udler | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grinau | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Oldenbüttel | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kronsgaard | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Winkelbach | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Lietzow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grödersby | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Burgsponheim | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Mähren | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Osterheide | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Putgarten | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Grammow | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Hohenwarte | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Sosberg | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
| ⬜ | Kudensee | kein Änderungsdatum | OpenStreetMap, zuletzt vor 41 Tagen geholt |
