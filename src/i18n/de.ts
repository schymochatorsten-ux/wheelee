/**
 * Deutsche Beschriftungen der Oberfläche (ToDo 15.2) – die Vorlage für alle
 * weiteren Sprachen. Schlüssel: `<Bereich>.<Stelle>`, flach, damit sich jede
 * Beschriftung mit einer Suche finden lässt. `{name}` ist ein Platzhalter.
 *
 * Nicht hier: Impressum und Datenschutzerklärung (Ausnahme nach D-08) sowie
 * die Daten selbst. Der Haftungshinweis steht hier (`disclaimer.*`; seit
 * 2026-10-24 maschinell übersetzt, Erledigt.md 15.6).
 */
export const de = {
  "theme.group": "Darstellung",
  "theme.dark": "Dunkel",
  "theme.light": "Hell",
  "theme.system": "System",

  "offline.notice": "Kein Netz – angezeigt wird der zuletzt geladene Stand.",

  "restriction.nowApplies": "Beschränkung gilt jetzt",

  "share.title": "Behindertenparkplatz {name}",
  "share.text": "Behindertenparkplatz: {name}",
  "share.textCount": "Behindertenparkplatz: {name} ({count} Stellplätze)",
  "share.copied": "Link kopiert",
  "share.copyFailed": "Kopieren nicht möglich",
  "share.share": "Parkplatz teilen",
  "share.copy": "Link kopieren",

  "legend.target": "Ziel der Navigationsleiste",
  "legend.targetNote": "größer dargestellt – der nächste oder der selbst gewählte",
  "legend.others": "Weitere angebotene Parkplätze",
  "legend.othersNote": "nur sichtbar, solange die Auswahl aufgeklappt ist",
  "legend.exact": "Parkplatz, Position genau",
  "legend.exactNote": "Koordinate aus der Quelle",
  "legend.approx": "Parkplatz, Position ungefähr",
  "legend.approxNote": "liegt in dieser Straße, die genaue Stelle kann abweichen",
  "legend.title": "Was die Farben bedeuten",
  "legend.clusters":
    "Kreise mit Zahl fassen mehrere Parkplätze zusammen – hineinzoomen zeigt sie einzeln.",
  "legend.close": "Legende schließen",
  "legend.open": "Legende der Kartenfarben",

  "list.spacesOne": "{count} Stellplatz",
  "list.spacesMany": "{count} Stellplätze",
  "list.nearby": "Parkplätze in der Nähe",
  "list.nearest": "Nächste Parkplätze",
  "list.noLocation": "Ohne Standortfreigabe zählt die Entfernung ab der Stadtmitte.",
  "list.showDetails": "Einzelheiten anzeigen",
  "list.unlocated": "Ohne genaue Position ({count})",
  "list.unlocatedNote":
    "Für diese Parkplätze nennt die Quelle keine Adresse, die sich eindeutig verorten lässt. Sie erscheinen deshalb nicht auf der Karte.",
  "list.sources": "Woher die Daten kommen",
  "list.officialOne": "{count} Stadt stellt eine amtliche Liste bereit ({spaces} Stellplätze).",
  "list.officialMany": "{count} Städte stellen eine amtliche Liste bereit ({spaces} Stellplätze).",
  "list.crowdsourcedOne":
    "Für {count} weitere Stadt gibt es keine, dort stammen die Daten aus OpenStreetMap.",
  "list.crowdsourcedMany":
    "Für {count} weitere Städte gibt es keine, dort stammen die Daten aus OpenStreetMap.",
  "list.osmCredit":
    "Kartendarstellung und die meisten Parkplatzdaten: {link}, Open Database License (ODbL). Die amtlichen Quellen sind je Stadt unten einzeln genannt.",
  "list.osmLink": "© OpenStreetMap-Mitwirkende",
  "list.bkgCredit": "Gemeindenamen und -schlüssel: © {bkg} (2026) {license}.",
  "list.osmNote":
    "Die OpenStreetMap-Daten zeigen überwiegend Parkplätze mit ausgewiesenen Behindertenstellplätzen statt einzelner Stellplätze am Straßenrand und sind unvollständig – ein fehlender Eintrag heißt dort nicht, dass es keinen Behindertenparkplatz gibt.",
  "list.allCities": "Alle {count} Städte mit Quelle",
  "list.cityFilter": "Stadt suchen",
  "list.cityShown": "{shown} von {count} angezeigt – Suchbegriff eingeben, um weitere zu finden.",
  "list.cityNone": "Keine Stadt gefunden.",
  "list.cityCounts": ": {spots} Standorte, {spaces} Stellplätze",
  "list.source": "Quelle: {source}",
  "list.licenseMissing": " · Lizenz nicht angegeben",
  "list.dataFrom": "Daten vom {date}",

  "details.city": "Stadt",
  "details.district": "Stadtteil",
  "details.close": "Details schließen",
  "details.note": "Hinweis",
  "details.spaces": "Stellplätze",
  "details.maxStay": "Höchstparkdauer",
  "details.only": "Nur",
  "details.distance": "Entfernung",
  "details.noLocation": "Standort nicht freigegeben",
  "details.restrictionOff":
    "Die Beschränkung gilt {strong} – der Parkplatz ist jetzt frei nutzbar.",
  "details.restrictionOffStrong": "gerade nicht",
  "details.restrictionOn": "Die Beschränkung gilt {strong}.",
  "details.restrictionOnStrong": "gerade",
  "details.confirmed":
    "{strong} – die Stadtverwaltung und OpenStreetMap führen diesen Stellplatz an derselben Stelle.",
  "details.confirmedStrong": "Von zwei Quellen bestätigt",
  "details.osmOnly":
    "{strong} – die amtliche Liste der Stadt führt diesen Standort nicht. Er kann neu sein oder dort fehlen; die Angabe ist ungeprüft, bitte vor Ort nachsehen.",
  "details.osmOnlyStrong": "Nur in OpenStreetMap",
  "details.approx":
    "Die Position ist nur ungefähr bekannt – der Parkplatz liegt in dieser Straße, die genaue Stelle kann abweichen.",
  "details.uncertainTitle": "Unsicherer Parkplatz – bitte vor der Fahrt lesen",
  "details.uncertainLead":
    "Diese Angabe ist nicht gesichert: Es kann sein, dass es den Parkplatz nicht gibt oder dass er an einer anderen Stelle liegt.",
  "details.uncertainReasonReported":
    "Von einer Nutzerin oder einem Nutzer gemeldet und noch von niemandem bestätigt.",
  "details.uncertainReasonSource":
    "Die Quelle ließ offen, ob es diesen Parkplatz wirklich gibt. Wir zeigen ihn lieber mit Hinweis als gar nicht.",
  "details.uncertainAsk":
    "Wenn Sie dort waren: Bitte bestätigen Sie den Parkplatz oder melden Sie, dass es ihn nicht mehr gibt. Unsichere Parkplätze verschwinden schon nach wenigen Meldungen von der Karte.",
  "details.source": "Quelle: {source}",

  "report.open": "Parkplatz melden",
  "report.title": "Fehlenden Parkplatz melden",
  "report.lead":
    "Die Stelle ist die Mitte der Karte. Verschieben Sie die Karte, bis die Mitte auf dem Parkplatz liegt.",
  "report.label": "Bezeichnung oder Adresse",
  "report.labelPlaceholder": "z. B. Bahnhofstraße 12",
  "report.spaces": "Stellplätze",
  "report.note": "Hinweis (freiwillig)",
  "report.position": "Stelle: {lat}, {lng}",
  "report.positionMissing": "Die Karte ist noch nicht geladen – bitte kurz warten.",
  "report.submit": "Melden",
  "report.sending": "Wird gemeldet …",
  "report.terms":
    "Mit dem Melden stimmen Sie den {link} zu: Ihre Angaben zum Parkplatz dürfen weitergegeben werden – ohne Ihren Namen und ohne Ihr Konto.",
  "report.cancel": "Abbrechen",
  "report.close": "Schließen",
  "report.done":
    "Danke. Der Parkplatz steht ab jetzt auf der Karte – als unsicher gekennzeichnet, bis andere ihn bestätigen.",
  "report.failed": "Das hat nicht geklappt. Bitte später erneut versuchen.",
  "report.needsAccount":
    "Zum Melden eines Parkplatzes ist ein Konto nötig. Nur so lässt sich eine Meldung einer Person zuordnen.",
  "report.afterwards":
    "Der Parkplatz ist sofort sichtbar und als unsicher gekennzeichnet. Bestätigen genug Konten ihn, wird er ein gewöhnlicher Parkplatz.",

  "thresholds.title": "Wann ein Parkplatz verschwindet",
  "thresholds.intro":
    "Gezählt werden Konten, und zwar der Überhang: Meldungen über das Nicht-mehr-Vorhandensein minus Bestätigungen.",
  "thresholds.uncertain": "Unsichere Parkplätze",
  "thresholds.uncertainHint":
    "Gemeldet, nur in OpenStreetMap oder Lage nur ungefähr. Bei ihnen ist von Anfang an offen, ob sie stimmen – deshalb niedriger.",
  "thresholds.certain": "Gesicherte Parkplätze",
  "thresholds.certainHint":
    "Aus einer amtlichen Liste, mit genauer Lage. Hier steht eine geprüfte Angabe gegen die Meldungen – deshalb höher.",
  "thresholds.coupledHint":
    "Die zweite Zahl gilt auch in die andere Richtung: So viele Bestätigungen braucht ein gemeldeter Parkplatz, um ein gewöhnlicher zu werden. Aufnehmen soll schwerer sein als loswerden.",
  "thresholds.save": "Speichern",
  "thresholds.saving": "Wird gespeichert …",
  "thresholds.saved": "Gespeichert.",
  "thresholds.loadFailed": "Die Schwellen konnten nicht geladen werden.",
  "thresholds.saveFailed": "Die Schwellen konnten nicht gespeichert werden.",

  "userSpots.title": "Gemeldete Parkplätze",
  "userSpots.intro":
    "Von Nutzer:innen eingetragen. Sie stehen als unsicher auf der Karte, bis {count} Konten sie bestätigen – oder bis hier jemand entscheidet.",
  "userSpots.none": "Nichts gemeldet.",
  "userSpots.loadFailed": "Die Liste konnte nicht geladen werden.",
  "userSpots.decideFailed": "Die Entscheidung konnte nicht gespeichert werden.",
  "userSpots.approve": "Bestätigen",
  "userSpots.reject": "Verwerfen",
  "userSpots.confirmations": "{count} von {needed} Bestätigungen",
  "userSpots.place": "{city} · {spaces} Stellplätze · {lat}, {lng}",
  "userSpots.status.offen": "offen",
  "userSpots.status.bestaetigt": "bestätigt",
  "userSpots.status.verworfen": "verworfen",

  "maps.auto": "Automatisch (nach Gerät)",
  "maps.google.open": "In Google Maps öffnen",
  "maps.google.short": "Google Maps",
  "maps.apple.open": "In Apple Karten öffnen",
  "maps.apple.short": "Apple Karten",
  "maps.osm.open": "In OpenStreetMap öffnen",
  "maps.osm.short": "OpenStreetMap",
  "maps.here.open": "In HERE WeGo öffnen",
  "maps.here.short": "HERE WeGo",
  "maps.waze.open": "In Waze öffnen",
  "maps.waze.short": "Waze",
  "maps.geo.open": "In der Standard-Karten-App öffnen",
  "maps.geo.short": "Standard-App",
  "maps.google.navigate": "Navigation: Google Maps öffnen",
  "maps.apple.navigate": "Navigation: Apple Karten öffnen",
  "maps.osm.navigate": "Navigation: OpenStreetMap öffnen",
  "maps.here.navigate": "Navigation: HERE WeGo öffnen",
  "maps.waze.navigate": "Navigation: Waze öffnen",
  "maps.geo.navigate": "Navigation: die Standard-Karten-App öffnen",
  "maps.fallback.navigate": "Navigation: Karten-App öffnen",
  "maps.fallback.open": "In Karten-App öffnen",
  "maps.fallback.short": "Karten-App",

  "settings.location": "Standort",
  "settings.locationNote": "Der Standort bleibt auf dem Gerät.",
  "settings.locationOn": "Standort verwenden",
  "settings.appearance": "Darstellung",
  "settings.language": "Sprache",
  "settings.languageChoose": "Sprache wählen",
  "settings.languageUnreviewed": "Maschinell übersetzt. Maßgeblich ist die deutsche Fassung.",
  "settings.mapsApp": "Navigation",
  "settings.mapsAppAuto": "Automatisch ({detected})",
  "settings.mapsAppChoose": "Karten-App wählen",
  "offline.heading": "Ohne Netz",
  "offline.note": "Parkplatzdaten einer Stadt aufs Gerät. Ohne Netz bleibt nur die Karte grau.",
  "offline.suggestions": "Vorschläge",
  "offline.pick": "Stadt eingeben",
  "offline.cityLabel": "Stadt",
  "offline.download": "Vorab laden",
  "offline.downloading": "Wird geladen …",
  "offline.refresh": "Aktualisieren",
  "offline.remove": "Löschen",
  "offline.removeLabel": "{name} vom Gerät löschen",
  "offline.refreshLabel": "{name} aktualisieren",
  "offline.saved": "{name} ist jetzt auf diesem Gerät gespeichert.",
  "offline.removed": "{name} wurde vom Gerät gelöscht.",
  "offline.failed": "Das Laden hat nicht geklappt. Bitte bei Netz noch einmal versuchen.",
  "offline.unsupported": "Dieser Browser kann keine Daten für den Betrieb ohne Netz ablegen.",
  "offline.none": "Noch keine Stadt auf diesem Gerät gespeichert.",
  "offline.listLabel": "Auf diesem Gerät gespeichert",
  "offline.entry": "{count} Standorte, {size} belegt",
  "offline.dataDate": "Stand der Daten: {date}",
  "offline.savedDate": "Geladen am {date}",
  "offline.staleData":
    "Der Stand ist älter als ein halbes Jahr. Parkplätze können sich geändert haben – bitte vor Ort prüfen.",
  "offline.staleCopy": "Die Kopie ist über einen Monat alt. Mit Netz bitte aktualisieren.",
  "offline.total": "Zusammen belegt: {size}",
  "settings.feedback": "Rückmeldung",
  "settings.account": "Konto",
  "settings.accountNote":
    "Freiwillig. Die App funktioniert ohne Konto vollständig – auch das Melden von Fehlern. Ein Konto merkt sich nur, dass deine Rückmeldungen zusammengehören.",
  "settings.legal": "Mehr",
  "settings.imprint": "Impressum",
  "settings.privacy": "Datenschutzerklärung",
  "settings.terms": "Nutzungsbedingungen",
  "settings.sources": "Quellen und Lizenzen",
  "settings.coverage": "Datenabdeckung",
  "settings.info": "Über wheelee",
  "settings.cities": "Alle Städte",
  "city.synonyms":
    "Oft auch Schwerbehindertenparkplatz, Rollstuhl-Parkplatz oder Behindertenstellplatz genannt. Gemeint sind Stellplätze, für die ein blauer EU-Parkausweis nötig ist.",
  "info.lead":
    "wheelee hilft Menschen mit Gehbehinderung, schnell den nächsten Behindertenparkplatz zu finden.",
  "info.reach": "Schon {count} Mal haben Menschen wheelee geöffnet, um einen Parkplatz zu finden.",
  "info.goal.title": "Worum es geht",
  "info.goal.text":
    "Wer auf einen Behindertenparkplatz angewiesen ist, kann nicht auf gut Glück durch die Stadt kreisen. wheelee zeigt öffentliche Behindertenparkplätze in ganz Deutschland auf einer Karte, hebt den nächsten zu deinem Standort hervor und öffnet die Route in deiner Karten-App.",
  "info.how.title": "So funktioniert es",
  "info.how.1": "Erlaube den Standort. Er bleibt auf deinem Gerät und wird nicht gespeichert.",
  "info.how.2": "Der nächste Parkplatz wird mit Entfernung hervorgehoben.",
  "info.how.3": "Ein Tipp öffnet die Route in Google Maps oder Apple Karten.",
  "info.data.title": "Woher die Daten kommen",
  "info.data.text":
    "Die Angaben stammen aus amtlichen Listen der Städte und aus OpenStreetMap. Sie sind nicht vollständig und können veraltet sein. Im Zweifel gelten die Schilder vor Ort.",
  "info.help.title": "Hilf mit",
  "info.help.text":
    "Richtige und aktuelle Daten schaffen wir nur gemeinsam mit der Community. Stimmt ein Parkplatz nicht, ist er verschwunden oder fehlt einer, sag es uns: Bestätige oder bestreite einen Parkplatz mit einem Tipp (dafür brauchst du ein kostenloses Konto) oder melde einen Fehler oder Vorschlag – das geht auch ohne Konto. Jede Rückmeldung wird gelesen.",
  "info.free.title": "Kostenlos – für alle, für immer",
  "info.free.text":
    "Wir verpflichten uns, wheelee immer für alle kostenlos zu halten. Es wird keine Premium-Funktionen, keine Bezahlstufen und keine versteckten Kosten geben: Wer einen Parkplatz sucht, soll dafür nie bezahlen müssen.",
  "info.contact.title": "Kontakt",
  "info.contact.text":
    "Fragen zum Projekt – etwa von Verbänden, Presse oder Verwaltungen – gehen an diese Adresse. Fehler an einem einzelnen Parkplatz sind in der Rückmeldung besser aufgehoben: Sie hängt am Parkplatz, eine Mail nicht.",
  "info.toMap": "Zur Karte",

  "account.emailInvalid": "Diese E-Mail-Adresse sieht nicht richtig aus.",
  "account.passwordTooShort": "Das Passwort muss mindestens {min} Zeichen lang sein.",
  "account.failed": "Das hat nicht geklappt. Bitte später erneut versuchen.",
  "account.offline": "Keine Verbindung. Bitte später erneut versuchen.",
  "account.logoutFailed": "Abmelden hat nicht geklappt – keine Verbindung.",
  "account.signedInAs": "Angemeldet als {email}",
  "account.admin": "Administrator",
  "account.storedData":
    "Dein Konto speichert nur die E-Mail-Adresse und das verschlüsselte Passwort. Dein Standort wird weiterhin nicht gespeichert – auch nicht mit Konto.",
  "account.logout": "Abmelden",
  "account.changePassword": "Passwort ändern",
  "account.oldPassword": "Bisheriges Passwort",
  "account.newPassword": "Neues Passwort",
  "account.changePasswordNote":
    "Alle anderen Geräte, auf denen du angemeldet bist, werden dabei abgemeldet. Dieses Gerät bleibt angemeldet.",
  "account.passwordChanged": "Passwort geändert. Alle anderen Sitzungen sind beendet.",
  "account.cancel": "Abbrechen",
  "account.export": "Meine Daten herunterladen",
  "account.exportNote":
    "Eine JSON-Datei mit allem, was zu deinem Konto gespeichert ist: E-Mail-Adresse, Anlagedatum, Bewertungen, gespeicherte Parkplätze, eigene Rückmeldungen sowie Karten-App- und Sprachwahl.",
  "myRatings.open": "Meine Bewertungen",
  "myRatings.close": "Meine Bewertungen ausblenden",
  "myRatings.intro":
    "Deine abgegebenen Stimmen, die jüngste zuerst. Zurückziehen nimmt die Stimme aus der Zählung.",
  "myRatings.none": "Du hast noch keinen Parkplatz bewertet.",
  "myRatings.loading": "Wird geladen …",
  "myRatings.loadFailed": "Deine Bewertungen konnten nicht geladen werden.",
  "myRatings.date": "am {date}",
  "myRatings.notInStock": "Nicht mehr im Bestand",
  "myRatings.notInStockNote":
    "Beim letzten Import nicht mehr enthalten. Du kannst deine Stimme trotzdem zurückziehen.",
  // Ausgeblendet ist nicht verschwunden (ToDo 8.14).
  "myRatings.hidden": "Derzeit ausgeblendet",
  "myRatings.hiddenNoteOwn":
    "Als nicht mehr vorhanden gemeldet, auch von dir. Gelöscht ist nichts: Ziehst du deine Stimme zurück, kann der Platz wieder erscheinen.",
  "myRatings.hiddenNoteOthers":
    "Andere haben ihn als nicht mehr vorhanden gemeldet. Gelöscht ist nichts, der Platz kann wieder erscheinen.",
  "myRatings.hiddenNoteAdmin":
    "Von der Verwaltung ausgeblendet. Deine Stimme kannst du trotzdem zurückziehen.",
  "myRatings.showOnMap": "Auf der Karte zeigen",
  "myRatings.withdraw": "Zurückziehen",
  "myRatings.withdrawLabel": "Stimme zu {name} zurückziehen",
  "myRatings.withdrawFailed": "Die Stimme konnte nicht zurückgezogen werden.",
  "myRatings.showLabel": "{name} auf der Karte zeigen",
  "favorite.save": "Parkplatz speichern",
  "favorite.saved": "Gespeichert – entfernen",
  "favorite.needAccount": "Zum Speichern brauchst du ein Konto (Einstellungen).",
  "favorite.failed": "Der Parkplatz konnte nicht gespeichert werden.",
  "favorite.removeFailed": "Der Parkplatz konnte nicht entfernt werden.",
  "favorite.offline": "Kein Netz – die Änderung wurde nicht gespeichert.",
  "myFavorites.open": "Gespeicherte Parkplätze",
  "myFavorites.close": "Gespeicherte Parkplätze ausblenden",
  "myFavorites.intro":
    "Parkplätze, die du dir gemerkt hast, der zuletzt gespeicherte zuerst. Die Entfernung ist die Luftlinie von deinem Standort.",
  "myFavorites.none":
    "Noch nichts gespeichert. In der Detailansicht eines Parkplatzes findest du den Knopf „Parkplatz speichern“.",
  "myFavorites.loadFailed": "Deine gespeicherten Parkplätze konnten nicht geladen werden.",
  "myFavorites.distance": "{distance} entfernt",
  "myFavorites.notInStock": "Nicht mehr im Bestand",
  "myFavorites.notInStockNote":
    "Beim letzten Import nicht mehr enthalten. Du kannst den Eintrag entfernen.",
  "myFavorites.hidden": "Derzeit ausgeblendet",
  "myFavorites.hiddenNoteVotes":
    "Als nicht mehr vorhanden gemeldet und deshalb ausgeblendet. Gelöscht ist nichts, der Platz kann wieder erscheinen. Du kannst den Eintrag behalten oder entfernen.",
  "myFavorites.hiddenNoteAdmin":
    "Von der Verwaltung ausgeblendet. Du kannst den Eintrag behalten oder entfernen.",
  "myFavorites.showOnMap": "Auf der Karte zeigen",
  "myFavorites.showLabel": "{name} auf der Karte zeigen",
  "myFavorites.remove": "Entfernen",
  "myFavorites.removeLabel": "{name} aus den gespeicherten Parkplätzen entfernen",
  "account.delete": "Konto löschen",
  "account.deleteWarning":
    "Das Konto, alle Sitzungen und deine Bewertungen werden gelöscht. Deine Rückmeldungen bleiben als Hinweise erhalten, verlieren aber den Bezug zu dir; eine dort angegebene Antwortadresse wird entfernt. Das lässt sich nicht rückgängig machen.",
  "account.deletePassword": "Zur Bestätigung dein Passwort",
  "account.deleteConfirm": "Konto endgültig löschen",
  "account.modeGroup": "Anmelden oder Konto anlegen",
  "account.login": "Anmelden",
  "account.register": "Konto anlegen",
  "account.email": "E-Mail-Adresse",
  "account.emailOrName": "E-Mail-Adresse oder Benutzername",
  "account.mustChange":
    "Dein Passwort ist ein Startpasswort. Bitte vergib jetzt ein eigenes; bis dahin sind keine Verwaltungsrechte freigeschaltet.",
  "account.password": "Passwort",
  "account.terms": "Mit dem Anlegen eines Kontos gelten die {link}.",
  "account.passwordHelp":
    "Mindestens {min} Zeichen. Länge zählt mehr als Sonderzeichen – ein Satz, den du dir merken kannst, ist besser als {example}.",
  "account.forgotNote":
    "Ein vergessenes Passwort lässt sich derzeit nicht selbst zurücksetzen – es gibt noch keinen Mailversand. Ein Konto ist für die Nutzung der App auch nicht nötig.",

  "feedback.reportSpot": "Fehler zu diesem Parkplatz melden",
  "feedback.reportOrSuggest": "Fehler melden oder Vorschlag schicken",
  "feedback.title": "Rückmeldung",
  "feedback.close": "Rückmeldung schließen",
  "feedback.intro":
    "Rückmeldungen sind die einzige Quelle, die bemerkt, wenn ein Parkplatz nicht mehr existiert oder an der falschen Stelle liegt.",
  "feedback.kind.fehler": "Fehler melden",
  "feedback.kind.vorschlag": "Verbesserungsvorschlag",
  "feedback.contactHint":
    "Nur mit Adresse können wir dir antworten – bei Rückfragen oder wenn der Fehler behoben ist. Ohne Adresse hilft deine Meldung trotzdem, du hörst dann aber nichts von uns.",
  "feedback.contactPrivacy":
    "Die Adresse wird nur für die Antwort auf diese Meldung benutzt, nicht weitergegeben und mit der Meldung gelöscht – spätestens nach zwei Jahren.",
  "feedback.errorKind": "Bitte wähle aus, worum es geht.",
  "feedback.errorMessageShort": "Bitte beschreibe mit ein paar Worten, was nicht stimmt.",
  "feedback.errorMessageLong": "Bitte kürzer fassen – höchstens {max} Zeichen.",
  "feedback.errorEmail":
    "Diese E-Mail-Adresse sieht nicht richtig aus. Lass das Feld sonst einfach leer.",
  "feedback.offline": "Keine Verbindung. Die Meldung ist nicht abgeschickt – bitte später erneut.",
  "feedback.thanks": "Danke – die Meldung ist angekommen.",
  "feedback.willReply":
    "Wir sehen sie uns an und melden uns per E-Mail, wenn es etwas zu sagen gibt.",
  "feedback.noReply":
    "Du hast keine Adresse angegeben, deshalb bekommst du keine Antwort – deine Meldung hilft trotzdem.",
  "feedback.again": "Noch etwas melden",
  "feedback.done": "Fertig",
  "feedback.whatAbout": "Worum geht es?",
  "feedback.kindGroup": "Art der Rückmeldung",
  "feedback.reportAbout": "Meldung zu:",
  "feedback.yourSuggestion": "Dein Vorschlag",
  "feedback.whatIsWrong": "Was stimmt nicht?",
  "feedback.placeholderSuggestion": "Zum Beispiel: Die Umkreiswahl hätte gern 2 km.",
  "feedback.placeholderError":
    "Zum Beispiel: Der Parkplatz Bahnhofstraße 4 ist aufgehoben, dort ist jetzt eine Ladesäule.",
  "feedback.charsLeft": "Noch {count} Zeichen möglich.",
  "feedback.optional": "(freiwillig)",
  "feedback.emailPlaceholder": "name@example.com",
  "feedback.fromAccount": "Aus deinem Konto übernommen.",
  "feedback.sending": "Wird gesendet …",
  "feedback.submit": "Absenden",
  "feedback.cancel": "Abbrechen",

  "rating.saveFailed": "Die Bewertung konnte nicht gespeichert werden.",
  "rating.offline": "Kein Netz – die Bewertung wurde nicht gespeichert.",
  "rating.question": "Gibt es diesen Parkplatz noch?",
  "rating.exists": "Existiert",
  "rating.gone": "Existiert nicht mehr",
  "rating.lastConfirmed": "Zuletzt bestätigt:",
  "rating.lastGone": "Zuletzt als aufgehoben gemeldet:",
  "rating.needAccount":
    "Zum Bewerten brauchst du ein Konto – unter „Einstellungen → Konto“. Ansehen kannst du die Angaben auch ohne.",
  "rating.voted":
    "Du hast bewertet. Noch einmal antippen nimmt es zurück, der andere Knopf dreht es um.",
  "rating.votes": "{label}, {count} Stimmen",

  "admin.unauthorized": "Nicht angemeldet oder keine Berechtigung.",
  "admin.noConnection": "Keine Verbindung.",
  "api.usernameTaken": "Dieser Benutzername ist schon vergeben.",
  "api.usernameInvalid":
    "Benutzername: 3 bis 32 Zeichen, nur Buchstaben, Ziffern, Punkt, Unterstrich und Bindestrich.",
  "api.emailTaken": "Diese E-Mail-Adresse gehört schon zu einem Konto.",
  "api.invalidEmail": "Diese E-Mail-Adresse sieht nicht richtig aus.",
  "api.passwordSelf":
    "Das eigene Passwort wird in den Kontoeinstellungen geändert – dort mit dem bisherigen.",
  "users.edit": "Ändern",
  "users.editClose": "Fertig",
  "users.username": "Benutzername",
  "users.usernameNone": "kein Name – Anmeldung über die Adresse",
  "users.email": "E-Mail-Adresse",
  "users.emailNote":
    "Nach der Änderung gilt die Adresse als unbestätigt, bis sie jemand nachweist.",
  "users.newPassword": "Neues Startpasswort",
  "users.newPasswordNote":
    "Wird sofort gesetzt. Beim nächsten Anmelden muss die Person ein eigenes wählen; bis dahin gibt das Konto keine Verwaltungsrechte. Alle Sitzungen enden.",
  "users.apply": "Übernehmen",
  "users.saved": "Gespeichert.",
  "users.unverified": "Adresse unbestätigt",
  "users.startPassword": "Startpasswort",
  "users.created": "angelegt {date}",
  "adminOperator.title": "Impressum",
  "adminOperator.intro":
    "Name und Anschrift, wie sie im Impressum stehen sollen. Gespeichert nur in der Datenbank.",
  "adminOperator.name": "Name",
  "adminOperator.address": "Anschrift (je Zeile eine Angabe)",
  "adminOperator.invalid": "Bitte Name und Anschrift prüfen.",
  "adminMail.title": "Mailversand",
  "adminMail.intro":
    "Für „Passwort vergessen“ und das Ändern der E-Mail-Adresse. Ohne diese Angaben sind beide Funktionen ausgeblendet.",
  "adminMail.notify": "Benachrichtigung bei neuer Rückmeldung an",
  "adminMail.notifyNone": "keine Benachrichtigung",
  "adminMail.notifyNote":
    "Bei jedem neuen Fehler oder Vorschlag geht sofort eine Mail hinaus. Betreff: „Wheelee Fehler“ oder „Wheelee Verbesserungsvorschlag“. Leer lassen heißt: an alle Admin-Konten.",
  "adminMail.notifyInvalid": "Die Adresse für die Benachrichtigung sieht nicht richtig aus.",
  "adminMail.statusOn": "Der Versand läuft.",
  "adminMail.statusOff": "Der Versand ist aus.",
  "adminMail.fromEnv": "Angaben aus der Umgebung des Servers",
  "adminMail.fromDatabase": "Angaben von dieser Seite",
  "adminMail.envOverridden":
    "In der Umgebung des Servers stehen ebenfalls Angaben. Es gelten die hier gespeicherten.",
  "adminMail.host": "SMTP-Server",
  "adminMail.port": "Port",
  "adminMail.secure": "TLS von Anfang an (sonst nur bei Port 465)",
  "adminMail.username": "Benutzer (leer, wenn der Server keine Anmeldung verlangt)",
  "adminMail.password": "Passwort",
  "adminMail.passwordKept": "unverändert",
  "adminMail.passwordNone": "keines hinterlegt",
  "adminMail.passwordNote":
    "Leer lassen heißt: unverändert. Das gespeicherte Passwort wird nie angezeigt.",
  "adminMail.from": "Absenderadresse",
  "adminMail.publicUrl": "Adresse der App",
  "adminMail.publicUrlNote": "Für die Links in den Mails. Nur https (oder localhost).",
  "adminMail.enabled": "Versand einschalten",
  "adminMail.privacyNote":
    "Sobald der Versand läuft, nennt die Datenschutzerklärung ihn von selbst.",
  "adminMail.save": "Speichern",
  "adminMail.test": "Testmail an mich",
  "adminMail.clear": "Angaben verwerfen",
  "adminMail.saved": "Gespeichert.",
  "adminMail.cleared":
    "Verworfen. Es gilt wieder, was in der Umgebung des Servers steht – oder nichts.",
  "adminMail.loadFailed": "Die Angaben konnten nicht geladen werden.",
  "adminMail.saveFailed": "Speichern fehlgeschlagen.",
  "adminMail.testFailed": "Der Versand ist fehlgeschlagen.",
  "adminMail.testSent":
    "Der Server hat die Mail an {email} angenommen. Ob sie ankommt, zeigt erst das Postfach.",
  "adminMail.notConfigured": "Der Versand ist nicht eingerichtet.",
  "adminMail.invalid": "Die Angaben konnten nicht gelesen werden.",
  "adminMail.hostMissing": "Ohne SMTP-Server geht es nicht.",
  "adminMail.fromMissing": "Die Absenderadresse fehlt oder ist keine Adresse.",
  "adminMail.portInvalid": "Der Port muss zwischen 1 und 65535 liegen.",
  "adminMail.urlInvalid": "Die Adresse der App muss mit https:// beginnen (localhost ausgenommen).",
  "adminMail.testSubject": "wheelee: Testmail",
  "adminMail.testBody": "Diese Mail bestätigt, dass der Versand von wheelee eingerichtet ist.",
  "admin.reload": "Neu laden",
  "admin.loading": "Wird geladen …",

  "reported.loadFailed": "Die Prüfliste konnte nicht geladen werden.",
  "reported.spotGone": "Den Parkplatz {id} gibt es nicht mehr im Bestand.",
  "reported.title": "Gemeldet: „existiert nicht mehr“",
  "reported.introOne":
    "Parkplätze mit mindestens {count} Meldung aus verschiedenen Konten. Überwiegen die Meldungen genug, blendet die App den Platz von selbst aus – hier lässt er sich nachsehen, von Hand ausblenden oder zurückholen.",
  "reported.introMany":
    "Parkplätze mit mindestens {count} Meldungen aus verschiedenen Konten. Überwiegen die Meldungen genug, blendet die App den Platz von selbst aus – hier lässt er sich nachsehen, von Hand ausblenden oder zurückholen.",
  "reported.minimum": "Ab wie vielen Meldungen",
  "reported.minimumAll": "1 (alle)",
  "reported.none": "Kein Parkplatz ist so oft gemeldet. Das ist die gute Nachricht.",
  "reported.goneCount": "{count}× aufgehoben",
  "reported.existsCount": "{count}× bestätigt",
  "reported.reasonLabel": "Grund",
  "reported.reason.lastThreeGone":
    "Die letzten drei Stimmen: aufgehoben – auch wenn ältere Bestätigungen überwiegen.",
  "reported.reason.reports": "{count} Konten haben ihn als aufgehoben gemeldet.",
  "reported.weighted": "Gewichtet: {gone} aufgehoben · {exists} bestätigt",
  "reported.weightedHint":
    "Gewichtet heißt: ältere Stimmen zählen weniger (nach zwei Jahren ein Viertel), Konten, die oft mit den anderen übereinstimmen, bis doppelt. Das ordnet nur ein – es ändert keine Daten.",
  "reported.notInStock": "Nicht mehr im Bestand",
  "reported.place": "Ort",
  "reported.spaces": " · {count} Stellplätze",
  "reported.lastReported": "Zuletzt gemeldet",
  "reported.lastConfirmed": "Zuletzt bestätigt",
  "reported.showOnMap": "Parkplatz auf der Karte",
  // Übersicht unter der Prüfliste (ToDo 8.17)
  "reported.topTitle": "Bewertungen insgesamt und die 10 meistgemeldeten",
  "reported.topIntro":
    "Ohne Mindestzahl, sortiert nach Überhang (Meldungen minus Bestätigungen). Jeder Platz lässt sich hier von Hand ausblenden oder zurückholen.",
  "reported.totals":
    "{votes} Stimmen zu {spots} Parkplätzen von {accounts} Konten: {exists}× bestätigt, {gone}× als aufgehoben gemeldet.",
  "reported.topNone": "Noch kein Parkplatz ist als aufgehoben gemeldet.",
  "reported.statusHidden": "ausgeblendet",
  "reported.statusKept": "von Hand behalten",
  "reported.uncertain": "unsicher – {count} Meldungen Überhang entfernen ihn",
  "reported.certain": "gesichert – {count} Meldungen Überhang entfernen ihn",
  "reported.hide": "Ausblenden",
  "reported.restore": "Zurückholen",
  "reported.auto": "Automatik",
  "reported.autoHint": "Die Entscheidung von Hand aufheben – danach gelten wieder die Schwellen.",
  "reported.decideFailed": "Die Entscheidung konnte nicht gespeichert werden.",
  "reported.confirmedGone":
    "Beim letzten Import nicht mehr enthalten – die Meldung hat sich damit bestätigt.",

  "feedback.status.neu": "Neu",
  "feedback.status.in_arbeit": "In Arbeit",
  "feedback.status.umgesetzt": "Umgesetzt",
  "feedback.status.verworfen": "Verworfen",

  "feedbackAdmin.loadFailed": "Die Rückmeldungen konnten nicht geladen werden.",
  "feedbackAdmin.changeFailed": "Ändern hat nicht geklappt.",
  "feedbackAdmin.noteFailed": "Die Notiz konnte nicht gespeichert werden.",
  "feedbackAdmin.confirmDelete": "Meldung #{id} endgültig löschen?\n\n„{preview}…“",
  "feedbackAdmin.deleteFailed": "Löschen hat nicht geklappt.",
  "feedbackAdmin.title": "Rückmeldungen",
  "feedbackAdmin.countsOne": "{total} Meldung, davon {neu} neu und {done} umgesetzt.",
  "feedbackAdmin.countsMany": "{total} Meldungen, davon {neu} neu und {done} umgesetzt.",
  "feedbackAdmin.filterKind": "Art",
  "feedbackAdmin.filterStatus": "Stand",
  "feedbackAdmin.all": "Alle",
  "feedbackAdmin.empty": "Keine Meldungen – mit diesem Filter jedenfalls.",
  "feedbackAdmin.replyTo": "Antwort an",
  "feedbackAdmin.addressRemoved":
    "Adresse nach zwei Jahren entfernt ({date}) – die Meldung blieb so lange unbearbeitet.",
  "feedbackAdmin.account": "Konto",
  "feedbackAdmin.browser": "Browser",
  "feedbackAdmin.changed": "Geändert",
  "feedbackAdmin.markDone": "Als umgesetzt markieren",
  "feedbackAdmin.reopen": "Wieder auf „neu“",
  "feedbackAdmin.discard": "Verwerfen",
  "feedbackAdmin.delete": "Löschen",
  "feedbackAdmin.addNote": "Notiz hinzufügen",
  "feedbackAdmin.note": "Interne Notiz",
  "feedbackAdmin.saveNote": "Notiz speichern",

  "search.destination": "Ziel:",
  "search.change": "Ändern",
  "search.clearDestination": "Ziel aufheben",
  "search.where": "Wohin willst du?",
  "search.placeholder": "Adresse oder Ort",
  "search.inputLabel": "Ziel: Adresse oder Ort",
  "search.clearInput": "Eingabe löschen",
  "search.close": "Zielsuche schließen",
  "search.searching": "Wird gesucht …",
  "search.empty": "Nichts gefunden. Anders schreiben oder Ort ergänzen.",
  "search.unavailable": "Die Ortssuche ist gerade nicht erreichbar.",
  "search.moreLetters": "Noch ein paar Buchstaben …",
  "search.retry": "Erneut",
  "search.recent": "Zuletzt gesucht",
  "search.suggestions": "Vorschläge",
  "search.unavailableLocal":
    "Die Online-Suche ist gerade nicht erreichbar. Gezeigt werden Treffer aus unseren Daten und deine letzten Ziele.",
  "search.forget": "Aus den letzten Zielen entfernen",
  "search.kind.city": "Ort",
  "search.kind.street": "Straße",

  "nearest.spaces": "{count} Stellplätze",
  "nearest.approx": "Position ungefähr",
  "nearest.backToMe": "Karte auf meinen Standort zentrieren",
  "nearest.spotAt": "Parkplatz bei {place}",
  "nearest.nearest": "Nächster Behindertenparkplatz",
  "nearest.chosen": "Gewähltes Ziel",
  "nearest.showOnMap": "Auf der Karte zeigen",
  "nearest.closeSuggestion": "Vorschlag schließen und Karte freigeben",
  "nearest.details": "Details",
  "nearest.radius": "Umkreis",
  "nearest.nothingInRadius": "nichts im Umkreis",
  "nearest.inRadius": "{count} im Umkreis",
  "nearest.closeSelection": "Auswahl schließen",
  "nearest.more": "Weitere in der Nähe ({count})",
  "nearest.withinRadius": "Im Umkreis ({radius})",
  "nearest.beyond": "Darüber hinaus",
  "nearest.chooseHint": "als Ziel wählen und auf der Karte zeigen",

  "app.title": "Behindertenparkplätze",
  "view.map": "Karte",
  "view.list": "Liste",
  "view.settings": "Einstellungen",
  "view.feedback": "Rückmeldungen",
  "view.choose": "Ansicht wählen",
  "view.menu": "Menü",
  "map.loading": "Karte wird geladen …",
  "map.locating": "Standort wird ermittelt …",
  "map.retryLocation": "Standort erneut versuchen",
  "map.hintCityLevel": "Zoome auf Stadtgröße, um Parkplätze zu sehen.",
  "map.hintTruncated": "Nicht alle Parkplätze sind geladen – näher heranzoomen.",
  "map.hintCounts": "Zahlen zeigen bekannte Parkplätze je Gebiet.",

  "geo.denied":
    "Du hast den Standortzugriff abgelehnt. Die Karte zeigt die Stadtmitte – alle Parkplätze bleiben sichtbar.",
  "geo.unavailable":
    "Dein Gerät konnte keinen Standort ermitteln. Die Karte zeigt die Stadtmitte – alle Parkplätze bleiben sichtbar.",
  "geo.timeout":
    "Die Standortbestimmung hat zu lange gedauert. Du kannst es erneut versuchen oder die Karte so nutzen.",

  "map.clusterOne": "{count} Parkplatz in diesem Bereich, zum Aufteilen antippen",
  "map.clusterMany": "{count} Parkplätze in diesem Bereich, zum Aufteilen antippen",
  "map.marker": "{label}, {spaces}",
  "map.markerTarget": "{label}, {spaces}, ausgewähltes Ziel",
  "map.markerCandidate": "{label}, {spaces}, zur Auswahl angeboten",
  "map.label": "Karte mit Behindertenparkplätzen",
  "map.attribution":
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende',
  "map.yourLocation": "Dein Standort",
  "map.destination": "Ziel: {label}",

  "meta.title": "wheelee – Behindertenparkplätze",
  "meta.description":
    "Behindertenparkplätze in ganz Deutschland auf einer Karte: den nächsten Parkplatz für Menschen mit Gehbehinderung finden, mit Entfernung und Navigation. Kostenlos, ohne Anmeldung, mobil.",
  "city.title": "Behindertenparkplätze in {city}",
  "city.intro": "{spots} Standorte mit {spaces} Stellplätzen in {city}.",
  "city.official": "Die Liste stammt von der Stadtverwaltung.",
  "city.crowd":
    "Die Daten stammen aus OpenStreetMap und sind unvollständig; fehlende Einträge bedeuten nicht, dass es dort keine Plätze gibt.",
  "city.list": "Standorte in {city}",
  "city.openMap": "Auf der Karte öffnen",
  "city.nearby": "Städte in der Nähe",
  "city.description":
    "Behindertenparkplätze in {city}: {spots} Standorte mit {spaces} Stellplätzen auf der Karte, mit Entfernung und Navigation. Kostenlos, ohne Anmeldung.",

  "error.title": "Da ist etwas schiefgelaufen",
  "error.text":
    "Die App konnte diese Ansicht nicht aufbauen. Das liegt nicht an dir. Oft genügt ein zweiter Versuch – die Parkplatzdaten sind davon nicht betroffen.",
  "error.retry": "Noch einmal versuchen",
  "error.backToMap": "Zurück zur Karte",
  "globalError.title": "wheelee ist abgestürzt",
  "globalError.text":
    "Die App ließ sich nicht starten. Das liegt nicht an dir. Wenn es auch nach dem zweiten Versuch bleibt, hilft meist, die Seite neu zu laden.",

  "account.passwordTooLong": "Das Passwort darf höchstens {max} Zeichen lang sein.",
  "stay.minutes": "Minuten",
  "stay.hour": "Stunde",
  "stay.hours": "Stunden",

  "legal.updated": "Stand: {date}",
  "legal.dataFrom": "Daten vom: {date}",
  "legal.lastRun": "Zuletzt aktualisiert (nächtlicher Lauf): {date}",
  "legal.lastRunNever": "Zuletzt aktualisiert (nächtlicher Lauf): noch nicht gelaufen",

  // Nur in anderen Sprachen sichtbar (15.1): Hinweis, dass der Rechtstext
  // deutsch bleibt. Hier der Sinn, den jede Übersetzung treffen muss.
  "legal.germanOnly":
    "Impressum, Datenschutzerklärung und Nutzungsbedingungen gibt es nur auf Deutsch; maßgeblich ist die deutsche Fassung.",

  // Haftungshinweis (DataDisclaimer). Sinn, den jede Übersetzung treffen muss:
  // Die Daten können veraltet sein; vor Ort gilt die Beschilderung, nicht die App.
  "disclaimer.short":
    "Angaben ohne Gewähr: Ein Parkplatz kann aufgehoben, verlegt oder gerade belegt sein.",
  "disclaimer.stand": "Stand der Daten für diese Stadt: {date}.",
  "disclaimer.heading": "Bitte vor der Fahrt lesen",
  "disclaimer.body":
    "Die Angaben stammen aus amtlichen Listen und aus OpenStreetMap und können veraltet sein. Ein Parkplatz kann aufgehoben, verlegt oder gerade belegt sein, und eine Zeitbeschränkung kann sich geändert haben.",
  "disclaimer.bodyStrong": "Verlass dich nicht allein auf diese App",
  "disclaimer.bodyEnd": "– vor Ort gilt die Beschilderung.",
  "disclaimer.feedback":
    "Stimmt etwas nicht, hilft eine Rückmeldung mehr als alles andere: Rückmeldungen sind die einzige Quelle, die solche Änderungen überhaupt bemerkt.",

  "api.notSignedIn": "Nicht angemeldet.",
  "api.invalidRequest": "Ungültige Anfrage.",
  "api.unknownMapsApp": "Unbekannte Karten-App.",
  "api.unknownLanguage": "Unbekannte Sprache.",
  "api.invalidNumber": "Ungültige Nummer.",
  "api.unknownStatus": "Unbekannter Stand.",
  "api.notFoundOrNoChange": "Nicht gefunden oder nichts zu ändern.",
  "api.notFound": "Nicht gefunden.",
  "api.tooManyLogins": "Zu viele Anmeldeversuche. Bitte in einigen Minuten erneut probieren.",
  "api.credentialsRequired": "Bitte E-Mail-Adresse und Passwort eingeben.",
  "api.tooManyPasswordChanges":
    "Zu viele Versuche, das Passwort zu ändern. Bitte in einigen Minuten erneut probieren.",
  "api.passwordRequired": "Bitte das Passwort angeben.",
  "api.passwordWrong": "Das Passwort stimmt nicht.",
  "api.oldPasswordRequired": "Bitte das bisherige Passwort angeben.",
  "api.oldPasswordWrong": "Das bisherige Passwort stimmt nicht.",
  "api.credentialsWrong": "E-Mail-Adresse oder Passwort stimmt nicht.",
  "api.tooManyAttempts": "Zu viele Versuche. Bitte später erneut probieren.",
  "api.accountExists": "Für diese Adresse gibt es schon ein Konto. Melde dich damit an.",
  "api.searchUnavailable": "Suche gerade nicht erreichbar.",
  "api.unknownSpot": "Unbekannte Parkplatz-ID.",
  "api.spotTooFar": "Diese Stelle liegt zu weit von jeder erfassten Gemeinde entfernt.",
  "api.unknownCity": "Unbekannte Stadt.",
  "api.ratingNeedsAccount": "Zum Bewerten brauchst du ein Konto.",
  "api.reportNeedsAccount": "Zum Melden eines Parkplatzes brauchst du ein Konto.",
  "api.favoriteNeedsAccount": "Zum Speichern von Parkplätzen brauchst du ein Konto.",
  "api.tooManyFavorites": "Zu viele Änderungen in kurzer Zeit. Bitte etwas warten.",
  "api.favoritesFull":
    "Du hast die Höchstzahl gespeicherter Parkplätze erreicht. Entferne zuerst einen.",
  "api.tooManyRatings": "Zu viele Bewertungen in kurzer Zeit. Bitte etwas warten.",
  "api.unknownRating": "Unbekannte Bewertung.",

  // Einladung annehmen (ToDo 18.2)
  "api.invitationInvalid": "Die Einladung ist ungültig, abgelaufen oder schon benutzt.",
  "api.tooManyInvitations": "Zu viele Einladungen in kurzer Zeit. Bitte später erneut probieren.",
  "invitation.title": "Einladung annehmen",
  "invitation.intro":
    "Du wurdest zu wheelee eingeladen. Vergib ein Passwort, um dein Konto anzulegen.",
  "invitation.password": "Passwort",
  "invitation.submit": "Konto anlegen",
  "invitation.missing": "Dieser Link enthält keine Einladung.",
  "invitation.failed": "Das hat nicht geklappt. Bitte erneut versuchen.",
  "invitation.done": "Dein Konto ist angelegt, du bist angemeldet.",
  "invitation.toApp": "Zur Karte",

  // Benutzerverwaltung (ToDo 18.3)
  "api.adminCannotChange":
    "Das geht nicht: Es muss mindestens ein aktives Admin-Konto bleiben, und das eigene Konto löschst du in den Kontoeinstellungen.",
  "api.lastAdminCannotDelete":
    "Dein Konto ist das letzte aktive Admin-Konto und lässt sich nicht löschen. Ernenne zuerst jemand anderen zum Admin.",
  "users.title": "Benutzer und Einladungen",
  "users.intro":
    "Admins verwalten Konten und laden andere Admins ein. Einladungen versendet die App nicht per E-Mail: Du bekommst einen Link, den du selbst weitergibst.",
  "users.inviteEmail": "E-Mail-Adresse der Einladung",
  "users.inviteRole": "Rolle",
  "users.role.admin": "Admin",
  "users.role.user": "Nutzer",
  "users.inviteSubmit": "Einladungslink erzeugen",
  "users.inviteCreated":
    "Einladungslink für {email}. Er wird nur jetzt angezeigt und gilt sieben Tage – gib ihn selbst weiter.",
  "users.copy": "Link kopieren",
  "users.copied": "Kopiert",
  "users.accounts": "Konten",
  "users.invitations": "Einladungen",
  "users.you": "du",
  "users.disabled": "gesperrt",
  "users.lastLogin": "Zuletzt angemeldet: {date}",
  "users.never": "noch nie angemeldet",
  "users.search": "Konten suchen (Teil der E-Mail-Adresse)",
  "users.count": "{shown} von {total} Konten – Admins und gesperrte zuerst",
  "users.noMatch": "Kein Konto passt zur Suche.",
  "users.more": "Weitere Konten anzeigen",
  "users.makeAdmin": "Zum Admin machen",
  "users.makeUser": "Admin-Recht entziehen",
  "users.disable": "Sperren",
  "users.enable": "Entsperren",
  "users.delete": "Löschen",
  "users.deleteConfirm": "Konto {email} samt Bewertungen und Favoriten endgültig löschen?",
  "users.state.open": "offen",
  "users.state.used": "eingelöst",
  "users.state.expired": "abgelaufen",
  "users.state.revoked": "zurückgezogen",
  "users.expires": "gültig bis {date}",
  "users.revoke": "Zurückziehen",
  "users.failed": "Das hat nicht geklappt.",

  // Besucherzahlen in der Verwaltung (ToDo 20.1)
  "visits.title": "Besucher",
  "visits.note":
    "Gezählt werden nur Menschen, die die Seite geöffnet haben – keine Suchmaschinen, Messdienste oder Linkvorschauen. Wer „Do Not Track“ eingestellt hat, wird nicht gezählt; die Zahlen sind eine Untergrenze. Ein Besucher zählt je Tag einmal, ohne Cookie und ohne gespeicherte Kennung.",
  "visits.range": "Zeitraum",
  "visits.lastDays": "{count} Tage",
  "visits.today": "Heute",
  "visits.inRange": "Besucher, letzte {count} Tage",
  "visits.views": "Seitenaufrufe im Zeitraum",
  "visits.total": "Besucher insgesamt",
  "visits.totalSince": "Besucher insgesamt seit {date}",
  "visits.none": "Noch keine Besuche gezählt.",
  "visits.row": "{visitors} / {views}",
  "visits.loadFailed": "Die Besucherzahlen konnten nicht geladen werden.",

  // Mail-Links: Passwort vergessen, E-Mail ändern (ToDo 11.1, 11.8)
  "api.mailLinkInvalid": "Der Link ist ungültig, abgelaufen oder wurde schon benutzt.",
  "api.emailSame": "Das ist bereits die Adresse dieses Kontos.",
  "mail.reset.subject": "wheelee: Passwort zurücksetzen",
  "mail.reset.body":
    "Hallo,\n\nüber diesen Link kannst du bei wheelee ein neues Passwort setzen. Er gilt {minutes} Minuten und nur einmal:\n\n{link}\n\nWenn du das nicht angefordert hast, ignoriere diese Mail – dein Passwort bleibt unverändert.\n",
  "mail.email.subject": "wheelee: neue E-Mail-Adresse bestätigen",
  "mail.email.body":
    "Hallo,\n\nüber diesen Link bestätigst du bei wheelee diese Adresse als neue E-Mail-Adresse deines Kontos. Er gilt {minutes} Minuten und nur einmal:\n\n{link}\n\nWenn du das nicht angefordert hast, ignoriere diese Mail – es ändert sich nichts.\n",
  "mail.verify.subject": "wheelee: E-Mail-Adresse bestätigen",
  "mail.verify.body":
    "Hallo,\n\nüber diesen Link bestätigst du bei wheelee, dass diese Adresse dir gehört. Er gilt {minutes} Minuten und nur einmal:\n\n{link}\n\nWenn du dich nicht registriert hast, ignoriere diese Mail – es passiert nichts weiter.\n",
  "account.forgot": "Passwort vergessen?",
  "account.forgotIntro": "Wir schicken einen Link zum Zurücksetzen an die Adresse deines Kontos.",
  "account.forgotSend": "Link senden",
  "account.forgotSent":
    "Falls es zu dieser Adresse ein Konto gibt, haben wir einen Link geschickt. Er gilt eine Stunde.",
  "reset.title": "Neues Passwort setzen",
  "reset.intro":
    "Wähle ein neues Passwort. Danach bist du überall abgemeldet und meldest dich damit neu an.",
  "reset.password": "Neues Passwort",
  "reset.submit": "Passwort speichern",
  "reset.missing": "Dieser Link enthält kein Token.",
  "reset.failed": "Das hat nicht geklappt. Bitte versuche es noch einmal.",
  "reset.done": "Dein Passwort ist geändert. Du kannst dich jetzt damit anmelden.",
  "emailChange.open": "E-Mail-Adresse ändern",
  "emailChange.note":
    "Wir schicken einen Link an die neue Adresse. Erst wenn du ihn öffnest, wird sie übernommen; bis dahin gilt die bisherige.",
  "emailChange.newEmail": "Neue E-Mail-Adresse",
  "emailChange.password": "Dein Passwort, zur Bestätigung",
  "emailChange.submit": "Link senden",
  "emailChange.sent":
    "Falls die Adresse frei ist, haben wir einen Link dorthin geschickt. Bis du ihn öffnest, gilt die bisherige Adresse.",
  "confirmEmail.title": "E-Mail-Adresse bestätigen",
  "confirmEmail.intro": "Mit einem Klick wird diese Adresse zur E-Mail-Adresse deines Kontos.",
  "confirmEmail.submit": "Adresse übernehmen",
  "confirmEmail.done": "Fertig – dein Konto gehört jetzt zu {email}.",
  "confirmEmail.missing": "Dieser Link enthält kein Token.",
  "confirmEmail.failed": "Das hat nicht geklappt. Bitte fordere einen neuen Link an.",
} as const satisfies Record<string, string>;
