/**
 * Handgepflegte amtliche Quellen (ToDo 2d.8a).
 *
 * Was GovData nicht kennt, kann `sources:scan` nicht finden – und ein Eintrag
 * in `data/_quellen-status.json` würde beim nächsten Scan überschrieben, denn
 * die Datei wird erzeugt. München veröffentlicht seine Behindertenparkplätze
 * auf dem eigenen Open-Data-Portal, nicht bei GovData. Solche Quellen stehen
 * deshalb hier, im Quelltext, und der Importer stellt sie **vor** die
 * gefundenen.
 *
 * Eine Quelle hier muss belegt sein: Datensatzseite, Lizenz und Stand stehen im
 * Kommentar, und `Erledigt.md` begründet, warum sie genommen wurde.
 */

export interface ManualSource {
  title: string;
  license: string;
  resources: { format: string; url: string }[];
  /**
   * Zusatzhinweis je Feature (etwa „Baustelle“) – wird an den Hinweis des
   * Standorts gehängt. `null` heißt: nichts zu vermerken.
   */
  noteOf?: (properties: Record<string, unknown>) => string | null;
  /**
   * Stabile Kennung je Feature. Die laufende Nummer eines WFS
   * (`behindertenparkplaetze.17`) ändert sich, sobald ein Eintrag wegfällt –
   * und mit ihr die ID, an der Bewertungen hängen.
   */
  idOf?: (properties: Record<string, unknown>) => string | null;
  /**
   * Ergänzt oder übersetzt die Features nach dem Abruf, etwa um Angaben, die
   * die Quelle erst auf Detailseiten nennt. Wirft, statt halb zu ergänzen.
   */
  prepare?: (features: Feature[]) => Promise<void>;
}

interface Feature {
  properties?: Record<string, unknown> | null;
}

/** „20261211103557“ und „11.12.2026“ zu „11.12.2026“; sonst unverändert. */
function readDate(value: string): string {
  const compact = /^(\d{4})(\d{2})(\d{2})\d{0,6}$/u.exec(value);
  return compact ? `${compact[3]}.${compact[2]}.${compact[1]}` : value;
}

const text = (value: unknown): string | null => {
  const s = typeof value === "string" ? value.trim() : "";
  return s.length > 0 && s !== "null" ? s : null;
};

/**
 * München – Mobilitätsreferat der Landeshauptstadt, Datensatz
 * „Behindertenparkplätze“ auf opendata.muenchen.de, Datenlizenz Deutschland –
 * Namensnennung 2.0, laut Portal täglich aktualisiert (geprüft 2026-10-29).
 * WFS-Ebene `mor_wfs:behindertenparkplaetze`, GeoJSON, EPSG:25832.
 *
 * **Standorte im Status „Baustelle“ bleiben im Bestand**, mit Hinweis und
 * Zeitraum: Ausgeblendet wäre ein Platz, der nach der Baustelle wieder da ist,
 * für niemanden mehr zu finden (Entscheidung D-11 in `Erledigt.md`).
 */
const MUENCHEN: ManualSource = {
  title: "Behindertenparkplätze (Mobilitätsreferat München)",
  license: "Datenlizenz Deutschland – Namensnennung – Version 2.0",
  resources: [
    {
      format: "GEOJSON",
      url: "https://geoportal.muenchen.de/geoserver/mor_wfs/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=mor_wfs:behindertenparkplaetze&outputFormat=application/json",
    },
  ],
  noteOf: (properties) => {
    if (text(properties.status)?.toLowerCase() !== "baustelle") return null;
    const ende = text(properties.baustelle_ende);
    const bis = ende ? readDate(ende) : null;
    const hinweis = text(properties.hinweis);
    return [
      // Der Hinweis der Stadt sagt, was geändert ist („Standort befindet sich
      // vor Nr. 15“) – manche Plätze sind nur verlegt, nicht gesperrt. Deshalb
      // keine Behauptung „nicht nutzbar“, sondern die Angabe der Stadt.
      `Wegen einer Baustelle vorübergehend geändert${bis ? ` (bis ${bis})` : ""}`,
      hinweis,
    ]
      .filter(Boolean)
      .join(" – ");
  },
  idOf: (properties) => {
    const id = properties.parkplatz_id;
    return typeof id === "number" || typeof id === "string" ? `muenchen-${id}` : null;
  },
};

/**
 * Bielefeld – „Öffentliche Schwerbehindertenparkplätze in Bielefeld“ auf
 * open-data.bielefeld.de, CC BY 4.0 (geprüft 2026-10-30 über den Spiegel auf
 * ckan.open.nrw.de; Stand laut Portal 2026-10-29). Als CSV, GML, Shapefile und
 * WFS angeboten; `fetchGeoJson` löst die Ressourcenseite des CKAN selbst auf.
 * GovData führt den Datensatz, der Scan hatte ihn aber bei einem unerreichbaren
 * Portal verworfen (2d.8) – deshalb hier festgeschrieben.
 */
const BIELEFELD: ManualSource = {
  title: "Öffentliche Schwerbehindertenparkplätze in Bielefeld (Stadt Bielefeld)",
  license: "Creative Commons Namensnennung 4.0 International",
  resources: [
    {
      // Die Ressourcenseiten des Portals sind Katalogseiten (HTML) und die
      // WFS-Anfragen über das Portal antworten mit HTTP 500. Der eigentliche
      // Dienst steht auf der Ressourcenseite als Download-Link (2026-10-30
      // gefunden): WFS bei bielefeld01.de, CSV mit WKT in EPSG:25832.
      format: "CSV",
      url: "https://www.bielefeld01.de/md/WFS/schwerbehindertenparkplatze/01?SERVICE=WFS&VERSION=1.1.0&REQUEST=GetFeature&TYPENAME=parken_schwerbehinderte_p&SRSNAME=EPSG:25832&OUTPUTFORMAT=text/csv",
    },
  ],
};

/** Die Angaben einer Detailseite der VMZ: „Anzahl Stellplätze: 2“ und so weiter. */
export function parseVmzDetail(html: string): {
  anzahl: string;
  stadtteil: string | null;
  zeiten: string | null;
} {
  const plain = html.replace(/<[^>]+>/gu, " ").replace(/\s+/gu, " ");
  const anzahl = /Anzahl Stellpl(?:ä|&auml;)tze: ?(\d+)/u.exec(plain)?.[1];
  if (!anzahl) throw new Error("Detailseite ohne Stellplatzzahl");
  const dauer = /Maximale Parkdauer: ?(.+?) ?Anzahl Stell/u.exec(plain)?.[1]?.trim();
  return {
    anzahl,
    stadtteil: /Bremen \/ (.+?) Koordinaten:/u.exec(plain)?.[1]?.trim() ?? null,
    zeiten: dauer && dauer !== "unbegrenzt" ? `Höchstparkdauer ${dauer}` : null,
  };
}

/**
 * Bremen – Karte der Verkehrs-Management-Zentrale
 * (vmz.bremen.de/parken/behindertenparken). Die Seiten stehen unter
 * CC BY-NC-ND; **die Darstellung auf wheelee hat die VMZ am 14.12.2026
 * schriftlich erlaubt**, mit Hinweis auf Herkunft und mögliche Abweichungen.
 * Die Stellplatzzahl steht nur auf der Detailseite je Standort.
 */
const BREMEN: ManualSource = {
  title: "Behindertenparkplätze (VMZ Bremen / Amt für Straßen und Verkehr)",
  license: "Nutzung mit Erlaubnis der VMZ Bremen",
  resources: [
    { format: "GEOJSON", url: "https://vmz.bremen.de/geojson/pois-handicapped-parking.geojson" },
  ],
  noteOf: () => "Angabe der VMZ Bremen – Abweichungen möglich, etwa durch Baustellen oder Umbauten",
  prepare: async (features) => {
    for (const feature of features) {
      const properties = feature.properties ?? {};
      const url = String(properties.detailsUrl ?? "");
      const response = await fetch(url, { headers: { "User-Agent": "wheelee-import" } });
      if (!response.ok) throw new Error(`Detailseite: HTTP ${response.status}`);
      const detail = parseVmzDetail(await response.text());
      feature.properties = { name: properties.name, ...detail };
      await new Promise((done) => setTimeout(done, 300));
    }
  },
};

/**
 * Mannheim – WFS „Barrierefreie Parkplätze“ (Nr. 5011 der OGC-Dienste), von der
 * Stadt am 15.12.2026 als Bezugsweg genannt. Der Dienst meldet
 * „AccessConstraints: none“, eine Lizenz nennt er nicht. `a06_Anzahl` ist die
 * Stellplatzzahl (1 oder 2; `a07_Anzahl` ist überall 1).
 *
 * **Lizenz belegt am 2026-12-22**: Der Dienst selbst nennt keine, wohl aber
 * der Metadatensatz (`mod_metadata/ajax/gethtml.php?id=60`, Herkunft 76.33
 * Verkehrsausstattung): „Datenlizenz Deutschland Namensnennung 2.0“. Auf diesen
 * Satz verwies Herr Krämer am 2026-12-21 („aus den Metadaten können Sie alles
 * erfahren“). Der Quellenvermerk steht in `data/mannheim.overrides.json`.
 */
const MANNHEIM: ManualSource = {
  title: "Barrierefreie Parkplätze (Stadt Mannheim, Geodatenmanagement)",
  license: "Datenlizenz Deutschland – Namensnennung – Version 2.0",
  resources: [
    {
      format: "WFS",
      url: "https://www.gis-mannheim.de/mannheim/mod_ogc/wfs_getmap.php?mapfile=barrierefrei_parken",
    },
  ],
  idOf: (properties) => text(properties.pk),
  prepare: async (features) => {
    for (const feature of features) {
      const p = feature.properties ?? {};
      feature.properties = {
        pk: p.pk,
        // Der Dienst liefert Anführungszeichen doppelt maskiert (`&quot;`).
        bezeichnung: text(p.a05_Oertli)
          ?.replace(/&quot;/gu, '"')
          .replace(/&amp;/gu, "&"),
        anzahl: String(Math.round(Number(p.a06_Anzahl))),
        zeiten: [text(p.a03_Zeit1), text(p.a04_Zeit2)].filter(Boolean).join(", "),
      };
    }
  },
};

export const MANUAL_SOURCES: Record<string, ManualSource[]> = {
  muenchen: [MUENCHEN],
  bielefeld: [BIELEFELD],
  bremen: [BREMEN],
  mannheim: [MANNHEIM],
};

export function manualSourcesFor(slug: string): ManualSource[] {
  return MANUAL_SOURCES[slug] ?? [];
}
