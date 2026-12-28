import type { Messages } from "./index";

/**
 * Textes en français (ToDo 15.1) – **traduction automatique**, vérifiée
 * plusieurs fois de façon automatique, pas par des locuteurs natifs (D-08 et
 * 15.6 dans `Erledigt.md`). Mêmes clés que `de.ts` ; le type garantit qu'aucune
 * ne manque et `i18n.test.ts` vérifie que les marqueurs correspondent.
 *
 * Ne figurent pas ici : les mentions légales et la politique de
 * confidentialité restent en allemand (liste d'exceptions de D-08), pas plus
 * que les noms de rues ni les données. L'avertissement de non-responsabilité
 * est présent (`disclaimer.*`).
 *
 * Les guillemets sont typographiques (« … », “…”) à dessein : les guillemets
 * ASCII fermeraient la chaîne.
 */
export const fr: Messages = {
  "theme.group": "Affichage",
  "theme.dark": "Sombre",
  "theme.light": "Clair",
  "theme.system": "Système",

  "offline.notice": "Pas de réseau – les dernières données chargées sont affichées.",

  "restriction.nowApplies": "La restriction s'applique en ce moment",

  "share.title": "Place PMR {name}",
  "share.text": "Place de stationnement PMR : {name}",
  "share.textCount": "Place de stationnement PMR : {name} ({count} places)",
  "share.copied": "Lien copié",
  "share.copyFailed": "Copie impossible",
  "share.share": "Partager la place",
  "share.copy": "Copier le lien",

  "legend.target": "Destination de la barre de navigation",
  "legend.targetNote": "affichée plus grande – la plus proche ou celle que vous avez choisie",
  "legend.others": "Autres places proposées",
  "legend.othersNote": "visibles uniquement tant que la sélection est ouverte",
  "legend.exact": "Place, position exacte",
  "legend.exactNote": "coordonnées issues de la source",
  "legend.approx": "Place, position approximative",
  "legend.approxNote": "se trouve dans cette rue, l'emplacement exact peut différer",
  "legend.title": "Signification des couleurs",
  "legend.clusters":
    "Les cercles avec un nombre regroupent plusieurs places – zoomez pour les voir une à une.",
  "legend.close": "Fermer la légende",
  "legend.open": "Légende des couleurs de la carte",

  "list.spacesOne": "{count} place",
  "list.spacesMany": "{count} places",
  "list.nearby": "Places à proximité",
  "list.nearest": "Places les plus proches",
  "list.noLocation":
    "Sans autorisation de localisation, la distance est calculée à partir du centre-ville.",
  "list.showDetails": "Afficher les détails",
  "list.unlocated": "Sans position précise ({count})",
  "list.unlocatedNote":
    "Pour ces places, la source n'indique aucune adresse pouvant être localisée avec certitude. Elles n'apparaissent donc pas sur la carte.",
  "list.sources": "D'où viennent les données",
  "list.officialOne": "{count} ville fournit une liste officielle ({spaces} places).",
  "list.officialMany": "{count} villes fournissent une liste officielle ({spaces} places).",
  "list.crowdsourcedOne":
    "Pour {count} autre ville il n'y en a pas, les données proviennent d'OpenStreetMap.",
  "list.crowdsourcedMany":
    "Pour {count} autres villes il n'y en a pas, les données proviennent d'OpenStreetMap.",
  "list.osmCredit":
    "Affichage de la carte et la plupart des données de stationnement : {link}, Open Database License (ODbL). Les sources officielles sont indiquées ci-dessous pour chaque ville.",
  "list.osmLink": "© contributeurs d'OpenStreetMap",
  "list.bkgCredit": "Noms et codes des communes : © {bkg} (2026) {license}.",
  "list.osmNote":
    "Les données OpenStreetMap montrent surtout des parkings avec des places PMR signalées plutôt que des places isolées au bord de la rue, et elles sont incomplètes – une entrée manquante ne signifie pas qu'il n'y a pas de place PMR.",
  "list.allCities": "Les {count} villes avec leur source",
  "list.cityFilter": "Rechercher une ville",
  "list.cityShown": "{shown} sur {count} affichées : saisissez un nom pour en trouver d'autres.",
  "list.cityNone": "Aucune ville trouvée.",
  "list.cityCounts": " : {spots} emplacements, {spaces} places",
  "list.source": "Source : {source}",
  "list.licenseMissing": " · licence non indiquée",
  "list.dataFrom": "Données du {date}",

  "details.city": "Ville",
  "details.district": "Quartier",
  "details.close": "Fermer les détails",
  "details.note": "Remarque",
  "details.spaces": "Places",
  "details.maxStay": "Durée maximale de stationnement",
  "details.only": "Uniquement",
  "details.distance": "Distance",
  "details.noLocation": "Position non autorisée",
  "details.restrictionOff":
    "La restriction {strong} – la place est utilisable librement en ce moment.",
  "details.restrictionOffStrong": "ne s'applique pas actuellement",
  "details.restrictionOn": "La restriction s'applique {strong}.",
  "details.restrictionOnStrong": "actuellement",
  "details.confirmed":
    "{strong} – l'administration de la ville et OpenStreetMap indiquent cette place au même endroit.",
  "details.confirmedStrong": "Confirmé par deux sources",
  "details.osmOnly":
    "{strong} – la liste officielle de la ville ne comporte pas cet emplacement. Il peut être nouveau ou y manquer ; l’information n’est pas vérifiée, vérifiez sur place.",
  "details.osmOnlyStrong": "Uniquement dans OpenStreetMap",
  "details.approx":
    "La position n'est connue qu'approximativement – la place se trouve dans cette rue, l'emplacement exact peut différer.",
  "details.uncertainTitle": "Place incertaine – à lire avant de partir",
  "details.uncertainLead":
    "Cette information n'est pas confirmée : la place peut ne pas exister ou se trouver ailleurs.",
  "details.uncertainReasonReported":
    "Signalée par un utilisateur et encore confirmée par personne.",
  "details.uncertainReasonSource":
    "La source ne dit pas si cette place existe vraiment. Nous préférons l'afficher avec un avertissement que pas du tout.",
  "details.uncertainAsk":
    "Si vous y êtes allé : confirmez la place ou signalez qu'elle n'existe plus. Les places incertaines disparaissent de la carte après peu de signalements.",
  "details.source": "Source : {source}",

  "report.open": "Signaler une place",
  "report.title": "Signaler une place manquante",
  "report.lead":
    "L'emplacement est le centre de la carte. Déplacez la carte jusqu'à ce que le centre soit sur la place.",
  "report.label": "Nom ou adresse",
  "report.labelPlaceholder": "par ex. Bahnhofstraße 12",
  "report.spaces": "Places",
  "report.note": "Remarque (facultatif)",
  "report.position": "Emplacement : {lat}, {lng}",
  "report.positionMissing": "La carte n'est pas encore chargée – veuillez patienter.",
  "report.submit": "Signaler",
  "report.sending": "Envoi …",
  "report.terms":
    "En envoyant, vous acceptez les {link} : vos indications sur la place peuvent être transmises à des tiers, sans votre nom ni votre compte.",
  "report.cancel": "Annuler",
  "report.close": "Fermer",
  "report.done":
    "Merci. La place figure désormais sur la carte – signalée comme incertaine jusqu'à ce que d'autres la confirment.",
  "report.failed": "Cela n'a pas fonctionné. Veuillez réessayer plus tard.",
  "report.needsAccount":
    "Un compte est nécessaire pour signaler une place. C'est le seul moyen d'attribuer un signalement à une personne.",
  "report.afterwards":
    "La place est visible immédiatement et signalée comme incertaine. Lorsque suffisamment de comptes la confirment, elle devient une place ordinaire.",

  "thresholds.title": "Quand une place disparaît",
  "thresholds.intro":
    "Ce sont les comptes qui sont comptés, et seulement l'excédent : signalements de disparition moins confirmations.",
  "thresholds.uncertain": "Places incertaines",
  "thresholds.uncertainHint":
    "Signalées, présentes seulement dans OpenStreetMap ou position approximative. Pour elles, il est ouvert dès le départ si elles sont justes – d'où un seuil plus bas.",
  "thresholds.certain": "Places confirmées",
  "thresholds.certainHint":
    "Issues d'une liste officielle, avec position exacte. Ici une donnée vérifiée s'oppose aux signalements – d'où un seuil plus élevé.",
  "thresholds.coupledHint":
    "Le second nombre vaut aussi dans l'autre sens : il faut autant de confirmations pour qu'une place signalée devienne ordinaire. Ajouter doit être plus difficile que retirer.",
  "thresholds.save": "Enregistrer",
  "thresholds.saving": "Enregistrement …",
  "thresholds.saved": "Enregistré.",
  "thresholds.loadFailed": "Les seuils n'ont pas pu être chargés.",
  "thresholds.saveFailed": "Les seuils n'ont pas pu être enregistrés.",

  "userSpots.title": "Places signalées",
  "userSpots.intro":
    "Ajoutées par des utilisateurs. Elles apparaissent comme incertaines sur la carte jusqu'à ce que {count} comptes les confirment – ou qu'une décision soit prise ici.",
  "userSpots.none": "Rien de signalé.",
  "userSpots.loadFailed": "La liste n'a pas pu être chargée.",
  "userSpots.decideFailed": "La décision n'a pas pu être enregistrée.",
  "userSpots.approve": "Confirmer",
  "userSpots.reject": "Rejeter",
  "userSpots.confirmations": "{count} confirmations sur {needed}",
  "userSpots.place": "{city} · {spaces} places · {lat}, {lng}",
  "userSpots.status.offen": "ouverte",
  "userSpots.status.bestaetigt": "confirmée",
  "userSpots.status.verworfen": "rejetée",

  "reported.statusHidden": "masquée",
  "reported.statusKept": "conservée à la main",
  "reported.uncertain": "incertaine – un excédent de {count} signalements la retire",
  "reported.certain": "confirmée – un excédent de {count} signalements la retire",
  "reported.hide": "Masquer",
  "reported.restore": "Rétablir",
  "reported.auto": "Automatique",
  "reported.autoHint": "Annuler la décision manuelle – les seuils s'appliquent ensuite de nouveau.",
  "reported.decideFailed": "La décision n'a pas pu être enregistrée.",

  "maps.auto": "Automatique (selon l'appareil)",
  "maps.google.open": "Ouvrir dans Google Maps",
  "maps.google.short": "Google Maps",
  "maps.apple.open": "Ouvrir dans Plans d'Apple",
  "maps.apple.short": "Plans d'Apple",
  "maps.osm.open": "Ouvrir dans OpenStreetMap",
  "maps.osm.short": "OpenStreetMap",
  "maps.here.open": "Ouvrir dans HERE WeGo",
  "maps.here.short": "HERE WeGo",
  "maps.waze.open": "Ouvrir dans Waze",
  "maps.waze.short": "Waze",
  "maps.geo.open": "Ouvrir dans l'application de cartes par défaut",
  "maps.geo.short": "App par défaut",
  "maps.google.navigate": "Navigation : ouvrir Google Maps",
  "maps.apple.navigate": "Navigation : ouvrir Plans d'Apple",
  "maps.osm.navigate": "Navigation : ouvrir OpenStreetMap",
  "maps.here.navigate": "Navigation : ouvrir HERE WeGo",
  "maps.waze.navigate": "Navigation : ouvrir Waze",
  "maps.geo.navigate": "Navigation : ouvrir l'application de cartes par défaut",
  "maps.fallback.navigate": "Navigation : ouvrir l'application de cartes",
  "maps.fallback.open": "Ouvrir dans l'application de cartes",
  "maps.fallback.short": "App de cartes",

  "settings.location": "Position",
  "settings.locationNote": "Votre position reste sur l'appareil.",
  "settings.locationOn": "Utiliser la position",
  "settings.appearance": "Affichage",
  "settings.language": "Langue",
  "settings.languageChoose": "Choisir la langue",
  "settings.languageUnreviewed": "Traduction automatique. La version allemande fait foi.",
  "settings.mapsApp": "Navigation",
  "settings.mapsAppAuto": "Automatique ({detected})",
  "settings.mapsAppChoose": "Choisir l'application de cartes",
  "offline.heading": "Hors ligne",
  "offline.note":
    "Les données d'une ville sur l'appareil. Hors ligne, seul le fond de carte reste gris.",
  "offline.suggestions": "Suggestions",
  "offline.pick": "Saisir une ville",
  "offline.cityLabel": "Ville",
  "offline.download": "Charger à l'avance",
  "offline.downloading": "Chargement …",
  "offline.refresh": "Actualiser",
  "offline.remove": "Supprimer",
  "offline.removeLabel": "Supprimer {name} de l'appareil",
  "offline.refreshLabel": "Actualiser {name}",
  "offline.saved": "{name} est maintenant enregistrée sur cet appareil.",
  "offline.removed": "{name} a été supprimée de l'appareil.",
  "offline.failed": "Le chargement a échoué. Veuillez réessayer avec du réseau.",
  "offline.unsupported":
    "Ce navigateur ne peut pas stocker de données pour une utilisation hors réseau.",
  "offline.none": "Aucune ville n'est encore enregistrée sur cet appareil.",
  "offline.listLabel": "Enregistrées sur cet appareil",
  "offline.entry": "{count} emplacements, {size} utilisés",
  "offline.dataDate": "Date des données : {date}",
  "offline.savedDate": "Chargé le {date}",
  "offline.staleData":
    "Les données ont plus de six mois. Les places ont pu changer – veuillez vérifier sur place.",
  "offline.staleCopy": "La copie a plus d'un mois. Veuillez l'actualiser avec du réseau.",
  "offline.total": "Espace total utilisé : {size}",
  "settings.feedback": "Retour",
  "settings.account": "Compte",
  "settings.accountNote":
    "Facultatif. L'application fonctionne entièrement sans compte – y compris pour signaler des erreurs. Un compte retient seulement que vos retours vont ensemble.",
  "settings.legal": "Plus",
  "settings.imprint": "Mentions légales (Impressum)",
  "settings.privacy": "Politique de confidentialité",
  "settings.terms": "Conditions d’utilisation",
  "settings.data": "Télécharger les données",
  "settings.sources": "Sources et licences",
  "settings.coverage": "Couverture des données",
  "settings.info": "À propos de wheelee",
  "settings.cities": "Toutes les villes",
  "city.synonyms":
    "Aussi appelées places PMR, stationnement pour personnes handicapées ou places pour fauteuil roulant. Il s’agit de places nécessitant la carte européenne de stationnement.",
  "info.lead":
    "wheelee aide les personnes à mobilité réduite à trouver rapidement la place de stationnement handicapé la plus proche.",
  "info.reach": "wheelee a déjà été ouvert {count} fois pour trouver une place.",
  "info.goal.title": "De quoi s’agit-il",
  "info.goal.text":
    "Quand on dépend d’une place handicapé, on ne peut pas tourner en ville en espérant tomber sur une place libre. wheelee affiche sur une carte les places handicapé publiques de toute l’Allemagne, met en évidence la plus proche de votre position et ouvre l’itinéraire dans votre application de cartes.",
  "info.how.title": "Comment ça marche",
  "info.how.1":
    "Autorisez l’accès à la position. Elle reste sur votre appareil et n’est pas enregistrée.",
  "info.how.2": "La place la plus proche est mise en évidence, avec sa distance.",
  "info.how.3": "Un appui ouvre l’itinéraire dans Google Maps ou Apple Plans.",
  "info.data.title": "D’où viennent les données",
  "info.data.text":
    "Les données proviennent de listes officielles des villes et d’OpenStreetMap. Elles sont incomplètes et peuvent être périmées. En cas de doute, les panneaux sur place font foi.",
  "info.help.title": "Participez",
  "info.help.text":
    "Des données justes et à jour, nous ne les obtiendrons qu’avec la communauté. Si une place est erronée, a disparu ou manque, dites-le-nous : confirmez ou contestez une place d’un appui (un compte gratuit est nécessaire) ou signalez une erreur ou faites une suggestion, y compris sans compte. Chaque message est lu.",
  "info.free.title": "Gratuit – pour tous, pour toujours",
  "info.free.text":
    "Nous nous engageons à ce que wheelee reste toujours gratuit pour tout le monde. Il n’y aura ni fonctions premium, ni offres payantes, ni coûts cachés : personne ne devrait jamais avoir à payer pour trouver une place.",
  "info.contact.title": "Contact",
  "info.contact.text":
    "Les questions sur le projet – d’associations, de la presse ou d’administrations – vont à cette adresse. Pour une erreur sur une place précise, le signalement dans l’application vaut mieux : il reste lié à cette place, pas un courriel.",
  "info.toMap": "Vers la carte",

  "account.emailInvalid": "Cette adresse e-mail ne semble pas correcte.",
  "account.passwordTooShort": "Le mot de passe doit comporter au moins {min} caractères.",
  "account.failed": "Cela n'a pas fonctionné. Veuillez réessayer plus tard.",
  "account.offline": "Pas de connexion. Veuillez réessayer plus tard.",
  "account.logoutFailed": "La déconnexion a échoué – pas de connexion.",
  "account.signedInAs": "Connecté en tant que {email}",
  "account.admin": "Administrateur",
  "account.storedData":
    "Votre compte ne conserve que l'adresse e-mail et le mot de passe chiffré. Votre position n'est toujours pas enregistrée – même avec un compte.",
  "account.logout": "Se déconnecter",
  "account.changePassword": "Changer le mot de passe",
  "account.oldPassword": "Mot de passe actuel",
  "account.newPassword": "Nouveau mot de passe",
  "account.changePasswordNote":
    "Tous les autres appareils sur lesquels vous êtes connecté seront déconnectés. Cet appareil reste connecté.",
  "account.passwordChanged": "Mot de passe modifié. Toutes les autres sessions sont terminées.",
  "account.cancel": "Annuler",
  "account.export": "Télécharger mes données",
  "account.exportNote":
    "Un fichier JSON avec tout ce qui est enregistré pour votre compte : adresse e-mail, date de création, évaluations, places enregistrées, vos retours ainsi que le choix de l'application de cartes et de la langue.",
  "myRatings.open": "Mes évaluations",
  "myRatings.close": "Masquer mes évaluations",
  "myRatings.intro":
    "Vos votes, le plus récent en premier. Retirer un vote le supprime du décompte.",
  "myRatings.none": "Vous n'avez encore évalué aucune place.",
  "myRatings.loading": "Chargement …",
  "myRatings.loadFailed": "Vos évaluations n'ont pas pu être chargées.",
  "myRatings.date": "le {date}",
  "myRatings.notInStock": "Plus dans la base",
  "myRatings.notInStockNote":
    "N'était plus incluse lors du dernier import. Vous pouvez tout de même retirer votre vote.",
  "myRatings.hidden": "Masquée pour l’instant",
  "myRatings.hiddenNoteOwn":
    "Signalée comme n’existant plus, y compris par vous. Rien n’est supprimé : si vous retirez votre vote, elle peut réapparaître.",
  "myRatings.hiddenNoteOthers":
    "D’autres l’ont signalée comme n’existant plus. Rien n’est supprimé ; elle peut réapparaître.",
  "myRatings.hiddenNoteAdmin":
    "Masquée par l’administration. Vous pouvez tout de même retirer votre vote.",
  "myRatings.showOnMap": "Afficher sur la carte",
  "myRatings.withdraw": "Retirer",
  "myRatings.withdrawLabel": "Retirer le vote pour {name}",
  "myRatings.withdrawFailed": "Le vote n'a pas pu être retiré.",
  "myRatings.showLabel": "Afficher {name} sur la carte",
  "favorite.save": "Enregistrer la place",
  "favorite.saved": "Enregistrée – retirer",
  "favorite.needAccount": "Pour enregistrer, il faut un compte (Paramètres).",
  "favorite.failed": "La place n'a pas pu être enregistrée.",
  "favorite.removeFailed": "La place n'a pas pu être retirée.",
  "favorite.offline": "Pas de réseau – la modification n'a pas été enregistrée.",
  "myFavorites.open": "Places enregistrées",
  "myFavorites.close": "Masquer les places enregistrées",
  "myFavorites.intro":
    "Les places que vous avez mémorisées, la dernière enregistrée en premier. La distance est à vol d'oiseau depuis votre position.",
  "myFavorites.none":
    "Rien d'enregistré pour l'instant. Dans la vue détaillée d'une place, vous trouverez le bouton « Enregistrer la place ».",
  "myFavorites.loadFailed": "Vos places enregistrées n'ont pas pu être chargées.",
  "myFavorites.distance": "à {distance}",
  "myFavorites.notInStock": "Plus dans la base",
  "myFavorites.notInStockNote":
    "N'était plus incluse lors du dernier import. Vous pouvez supprimer l'entrée.",
  "myFavorites.hidden": "Masquée pour l’instant",
  "myFavorites.hiddenNoteVotes":
    "Signalée comme n’existant plus et donc masquée. Rien n’est supprimé : la place peut réapparaître. Vous pouvez garder ou retirer l’entrée.",
  "myFavorites.hiddenNoteAdmin":
    "Masquée par l’administration. Vous pouvez garder ou retirer l’entrée.",
  "myFavorites.showOnMap": "Afficher sur la carte",
  "myFavorites.showLabel": "Afficher {name} sur la carte",
  "myFavorites.remove": "Retirer",
  "myFavorites.removeLabel": "Retirer {name} des places enregistrées",
  "account.delete": "Supprimer le compte",
  "account.deleteWarning":
    "Le compte, toutes les sessions et vos évaluations seront supprimés. Vos retours sont conservés comme signalements, mais perdent le lien avec vous ; une adresse de réponse indiquée est supprimée. Cette action est irréversible.",
  "account.deletePassword": "Votre mot de passe pour confirmer",
  "account.deleteConfirm": "Supprimer définitivement le compte",
  "account.modeGroup": "Se connecter ou créer un compte",
  "account.login": "Se connecter",
  "account.register": "Créer un compte",
  "account.email": "Adresse e-mail",
  "account.emailOrName": "Adresse e-mail ou nom d’utilisateur",
  "account.mustChange":
    "Votre mot de passe est provisoire. Choisissez-en un dès maintenant ; d’ici là, les droits d’administration restent désactivés.",
  "account.password": "Mot de passe",
  "account.terms": "En créant un compte, vous acceptez les {link}.",
  "account.passwordHelp":
    "Au moins {min} caractères. La longueur compte plus que les caractères spéciaux – une phrase facile à retenir vaut mieux que {example}.",
  "account.forgotNote":
    "Un mot de passe oublié ne peut pas encore être réinitialisé soi-même – il n'y a pas encore d'envoi d'e-mails. Un compte n'est de toute façon pas nécessaire pour utiliser l'application.",

  "feedback.reportSpot": "Signaler une erreur pour cette place",
  "feedback.reportOrSuggest": "Signaler une erreur ou envoyer une suggestion",
  "feedback.title": "Retour",
  "feedback.close": "Fermer le retour",
  "feedback.intro":
    "Les retours sont la seule source qui remarque quand une place n'existe plus ou se trouve au mauvais endroit.",
  "feedback.kind.fehler": "Signaler une erreur",
  "feedback.kind.vorschlag": "Suggestion d'amélioration",
  "feedback.contactHint":
    "Nous ne pouvons vous répondre qu'avec une adresse – pour des questions ou lorsque l'erreur est corrigée. Sans adresse, votre signalement aide quand même, mais vous n'aurez pas de nouvelles de notre part.",
  "feedback.contactPrivacy":
    "L'adresse n'est utilisée que pour répondre à ce signalement, n'est pas transmise et est supprimée avec le signalement – au plus tard après deux ans.",
  "feedback.errorKind": "Veuillez choisir de quoi il s'agit.",
  "feedback.errorMessageShort": "Veuillez décrire en quelques mots ce qui ne va pas.",
  "feedback.errorMessageLong": "Veuillez raccourcir – {max} caractères au maximum.",
  "feedback.errorEmail":
    "Cette adresse e-mail ne semble pas correcte. Laissez sinon simplement le champ vide.",
  "feedback.offline":
    "Pas de connexion. Le signalement n'a pas été envoyé – veuillez réessayer plus tard.",
  "feedback.thanks": "Merci – le signalement est bien arrivé.",
  "feedback.willReply":
    "Nous l'examinons et vous répondons par e-mail s'il y a quelque chose à dire.",
  "feedback.noReply":
    "Vous n'avez pas indiqué d'adresse, vous ne recevrez donc pas de réponse – votre signalement aide quand même.",
  "feedback.again": "Signaler autre chose",
  "feedback.done": "Terminé",
  "feedback.whatAbout": "De quoi s'agit-il ?",
  "feedback.kindGroup": "Type de retour",
  "feedback.reportAbout": "Signalement concernant :",
  "feedback.yourSuggestion": "Votre suggestion",
  "feedback.whatIsWrong": "Qu'est-ce qui ne va pas ?",
  "feedback.placeholderSuggestion": "Par exemple : le choix du rayon pourrait proposer 2 km.",
  "feedback.placeholderError":
    "Par exemple : la place du 4 Bahnhofstraße est supprimée, il y a maintenant une borne de recharge.",
  "feedback.charsLeft": "Encore {count} caractères possibles.",
  "feedback.optional": "(facultatif)",
  "feedback.emailPlaceholder": "nom@example.com",
  "feedback.fromAccount": "Repris de votre compte.",
  "feedback.sending": "Envoi en cours …",
  "feedback.submit": "Envoyer",
  "feedback.cancel": "Annuler",

  "rating.saveFailed": "L'évaluation n'a pas pu être enregistrée.",
  "rating.offline": "Pas de réseau – l'évaluation n'a pas été enregistrée.",
  "rating.question": "Cette place existe-t-elle encore ?",
  "rating.exists": "Existe",
  "rating.gone": "N'existe plus",
  "rating.lastConfirmed": "Dernière confirmation :",
  "rating.lastGone": "Dernier signalement de suppression :",
  "rating.needAccount":
    "Pour évaluer, il faut un compte – sous « Paramètres → Compte ». Vous pouvez consulter les informations sans compte.",
  "rating.voted": "Vous avez évalué. Appuyer à nouveau annule, l'autre bouton inverse le vote.",
  "rating.votes": "{label}, {count} votes",

  "admin.unauthorized": "Non connecté ou sans autorisation.",
  "admin.noConnection": "Pas de connexion.",
  "api.usernameTaken": "Ce nom d’utilisateur est déjà pris.",
  "api.usernameInvalid":
    "Nom d’utilisateur : 3 à 32 caractères, uniquement lettres, chiffres, point, tiret bas et trait d’union.",
  "api.emailTaken": "Cette adresse e-mail appartient déjà à un compte.",
  "api.invalidEmail": "Cette adresse e-mail ne semble pas correcte.",
  "api.passwordSelf":
    "Son propre mot de passe se change dans les paramètres du compte – avec l’ancien.",
  "users.edit": "Modifier",
  "users.editClose": "Terminé",
  "users.username": "Nom d’utilisateur",
  "users.usernameNone": "sans nom – connexion avec l’adresse",
  "users.email": "Adresse e-mail",
  "users.emailNote":
    "Après la modification, l’adresse est considérée comme non confirmée jusqu’à preuve.",
  "users.newPassword": "Nouveau mot de passe initial",
  "users.newPasswordNote":
    "Appliqué aussitôt. À la prochaine connexion, la personne devra en choisir un ; jusque-là le compte ne donne aucun droit d’administration. Toutes les sessions prennent fin.",
  "users.apply": "Appliquer",
  "users.saved": "Enregistré.",
  "users.unverified": "Adresse non confirmée",
  "users.startPassword": "Mot de passe initial",
  "users.created": "créé le {date}",
  "adminOperator.title": "Mentions légales",
  "adminOperator.intro":
    "Nom et adresse tels qu’affichés dans les mentions légales. Enregistrés uniquement dans la base de données.",
  "adminOperator.name": "Nom",
  "adminOperator.address": "Adresse (un élément par ligne)",
  "adminOperator.invalid": "Vérifiez le nom et l’adresse.",
  "adminExport.title": "Téléchargements",
  "adminExport.intro": "Réglage pour la mise à disposition des données (téléchargements et API).",
  "adminExport.includeReported": "Inclure les places signalées par les utilisateurs",
  "adminExport.invalid": "Veuillez vérifier la valeur.",
  "adminMail.title": "Envoi de courriels",
  "adminMail.intro":
    "Pour « mot de passe oublié » et le changement d’adresse e-mail. Sans ces données, les deux fonctions sont masquées.",
  "adminMail.notify": "Notifier les nouveaux retours à",
  "adminMail.notifyNone": "aucune notification",
  "adminMail.notifyNote":
    "Chaque nouvelle erreur ou suggestion envoie aussitôt un courriel. Objet : « Wheelee Fehler » ou « Wheelee Verbesserungsvorschlag ». Laisser vide envoie à tous les comptes d’administration.",
  "adminMail.notifyInvalid": "L’adresse de notification ne semble pas correcte.",
  "adminMail.statusOn": "L’envoi fonctionne.",
  "adminMail.statusOff": "L’envoi est désactivé.",
  "adminMail.fromEnv": "Données de l’environnement du serveur",
  "adminMail.fromDatabase": "Données de cette page",
  "adminMail.envOverridden":
    "L’environnement du serveur contient aussi des données. Ce sont celles enregistrées ici qui s’appliquent.",
  "adminMail.host": "Serveur SMTP",
  "adminMail.port": "Port",
  "adminMail.secure": "TLS dès le début (sinon uniquement sur le port 465)",
  "adminMail.username": "Utilisateur (vide si le serveur n’exige pas d’identification)",
  "adminMail.password": "Mot de passe",
  "adminMail.passwordKept": "inchangé",
  "adminMail.passwordNone": "aucun enregistré",
  "adminMail.passwordNote":
    "Laisser vide signifie inchangé. Le mot de passe enregistré n’est jamais affiché.",
  "adminMail.from": "Adresse d’expéditeur",
  "adminMail.publicUrl": "Adresse de l’application",
  "adminMail.publicUrlNote": "Pour les liens dans les courriels. Uniquement https (ou localhost).",
  "adminMail.enabled": "Activer l’envoi",
  "adminMail.privacyNote":
    "Dès que l'envoi fonctionne, la politique de confidentialité le mentionne d'elle-même.",
  "adminMail.save": "Enregistrer",
  "adminMail.test": "M’envoyer un courriel de test",
  "adminMail.clear": "Supprimer les données",
  "adminMail.saved": "Enregistré.",
  "adminMail.cleared":
    "Supprimé. Ce qui se trouve dans l’environnement du serveur s’applique de nouveau – ou rien.",
  "adminMail.loadFailed": "Les données n’ont pas pu être chargées.",
  "adminMail.saveFailed": "L’enregistrement a échoué.",
  "adminMail.testFailed": "L’envoi a échoué.",
  "adminMail.testSent":
    "Le serveur a accepté le courriel vers {email}. Seule la boîte de réception dira s’il arrive.",
  "adminMail.notConfigured": "L’envoi n’est pas configuré.",
  "adminMail.invalid": "Les données n’ont pas pu être lues.",
  "adminMail.hostMissing": "Un serveur SMTP est indispensable.",
  "adminMail.fromMissing": "L’adresse d’expéditeur est absente ou n’est pas une adresse.",
  "adminMail.portInvalid": "Le port doit être compris entre 1 et 65535.",
  "adminMail.urlInvalid":
    "L’adresse de l’application doit commencer par https:// (sauf localhost).",
  "adminMail.testSubject": "wheelee : courriel de test",
  "adminMail.testBody": "Ce courriel confirme que l’envoi depuis wheelee est configuré.",
  "admin.reload": "Recharger",
  "admin.loading": "Chargement …",

  "reported.loadFailed": "La liste de contrôle n'a pas pu être chargée.",
  "reported.spotGone": "La place {id} n'existe plus dans la base.",
  "reported.title": "Signalé : « n'existe plus »",
  "reported.introOne":
    "Places avec au moins {count} signalement de comptes différents. Si les signalements l’emportent suffisamment sur les confirmations, l’application masque la place d’elle-même – ici, vous pouvez la vérifier, la masquer manuellement ou la rétablir.",
  "reported.introMany":
    "Places avec au moins {count} signalements de comptes différents. Si les signalements l’emportent suffisamment sur les confirmations, l’application masque la place d’elle-même – ici, vous pouvez la vérifier, la masquer manuellement ou la rétablir.",
  "reported.minimum": "À partir de combien de signalements",
  "reported.minimumAll": "1 (tous)",
  "reported.none": "Aucune place n'est signalée aussi souvent. C'est la bonne nouvelle.",
  "reported.goneCount": "{count}× supprimée",
  "reported.existsCount": "{count}× confirmée",
  "reported.reasonLabel": "Raison",
  "reported.reason.lastThreeGone":
    "Les trois derniers votes : supprimée – même si des confirmations plus anciennes dominent.",
  "reported.reason.reports": "{count} comptes l'ont signalée comme supprimée.",
  "reported.weighted": "Pondéré : {gone} supprimée · {exists} confirmée",
  "reported.weightedHint":
    "Pondéré signifie : les votes plus anciens comptent moins (un quart après deux ans), les comptes qui concordent souvent avec les autres jusqu'au double. Cela ne fait que classer – aucune donnée n'est modifiée.",
  "reported.notInStock": "Plus dans la base",
  "reported.place": "Lieu",
  "reported.spaces": " · {count} places",
  "reported.lastReported": "Dernier signalement",
  "reported.lastConfirmed": "Dernière confirmation",
  "reported.showOnMap": "Place sur la carte",
  "reported.topTitle": "Évaluations au total et les 10 plus signalées",
  "reported.topIntro":
    "Sans minimum, triées par écart (signalements moins confirmations). Chaque place peut être masquée ou rétablie à la main ici.",
  "reported.totals":
    "{votes} votes sur {spots} places de {accounts} comptes : {exists}× confirmée, {gone}× signalée comme n’existant plus.",
  "reported.topNone": "Aucune place n’a encore été signalée comme n’existant plus.",
  "reported.confirmedGone":
    "N'était plus incluse lors du dernier import – le signalement s'est donc confirmé.",

  "feedback.status.neu": "Nouveau",
  "feedback.status.in_arbeit": "En cours",
  "feedback.status.umgesetzt": "Réalisé",
  "feedback.status.verworfen": "Rejeté",

  "feedbackAdmin.loadFailed": "Les retours n'ont pas pu être chargés.",
  "feedbackAdmin.changeFailed": "La modification a échoué.",
  "feedbackAdmin.noteFailed": "La note n'a pas pu être enregistrée.",
  "feedbackAdmin.confirmDelete":
    "Supprimer définitivement le signalement #{id} ?\n\n« {preview}… »",
  "feedbackAdmin.deleteFailed": "La suppression a échoué.",
  "feedbackAdmin.title": "Retours",
  "feedbackAdmin.countsOne": "{total} signalement, dont {neu} nouveau(x) et {done} réalisé(s).",
  "feedbackAdmin.countsMany": "{total} signalements, dont {neu} nouveau(x) et {done} réalisé(s).",
  "feedbackAdmin.filterKind": "Type",
  "feedbackAdmin.filterStatus": "État",
  "feedbackAdmin.all": "Tous",
  "feedbackAdmin.empty": "Aucun signalement – avec ce filtre du moins.",
  "feedbackAdmin.replyTo": "Réponse à",
  "feedbackAdmin.addressRemoved":
    "Adresse supprimée après deux ans ({date}) – le signalement est resté sans suite jusque-là.",
  "feedbackAdmin.account": "Compte",
  "feedbackAdmin.browser": "Navigateur",
  "feedbackAdmin.changed": "Modifié",
  "feedbackAdmin.markDone": "Marquer comme réalisé",
  "feedbackAdmin.reopen": "Remettre sur « nouveau »",
  "feedbackAdmin.discard": "Rejeter",
  "feedbackAdmin.delete": "Supprimer",
  "feedbackAdmin.addNote": "Ajouter une note",
  "feedbackAdmin.note": "Note interne",
  "feedbackAdmin.saveNote": "Enregistrer la note",

  "search.destination": "Destination :",
  "search.change": "Modifier",
  "search.clearDestination": "Supprimer la destination",
  "search.where": "Où allez-vous ?",
  "search.placeholder": "Adresse ou lieu",
  "search.inputLabel": "Destination : adresse ou lieu",
  "search.clearInput": "Effacer la saisie",
  "search.close": "Fermer la recherche de destination",
  "search.searching": "Recherche en cours …",
  "search.empty": "Rien trouvé. Écrivez autrement ou ajoutez la ville.",
  "search.unavailable": "La recherche de lieux est actuellement indisponible.",
  "search.moreLetters": "Encore quelques lettres …",
  "search.retry": "Réessayer",
  "search.recent": "Recherches récentes",
  "search.suggestions": "Suggestions",
  "search.unavailableLocal":
    "La recherche en ligne est actuellement indisponible. Sont affichés les résultats de nos données et vos dernières destinations.",
  "search.forget": "Retirer des dernières destinations",
  "search.kind.city": "Lieu",
  "search.kind.street": "Rue",

  "nearest.spaces": "{count} places",
  "nearest.approx": "Position approximative",
  "nearest.backToMe": "Centrer la carte sur ma position",
  "nearest.spotAt": "Place près de {place}",
  "nearest.nearest": "Place PMR la plus proche",
  "nearest.chosen": "Destination choisie",
  "nearest.showOnMap": "Afficher sur la carte",
  "nearest.closeSuggestion": "Fermer la suggestion et libérer la carte",
  "nearest.details": "Détails",
  "nearest.radius": "Rayon",
  "nearest.nothingInRadius": "rien dans le rayon",
  "nearest.inRadius": "{count} dans le rayon",
  "nearest.closeSelection": "Fermer la sélection",
  "nearest.more": "Autres à proximité ({count})",
  "nearest.withinRadius": "Dans le rayon ({radius})",
  "nearest.beyond": "Au-delà",
  "nearest.chooseHint": "choisir comme destination et afficher sur la carte",

  "app.title": "Places de stationnement PMR",
  "view.map": "Carte",
  "view.list": "Liste",
  "view.settings": "Paramètres",
  "view.feedback": "Retours",
  "view.choose": "Choisir la vue",
  "view.menu": "Menu",
  "map.loading": "Chargement de la carte …",
  "map.locating": "Localisation en cours …",
  "map.retryLocation": "Réessayer la localisation",
  "map.hintCityLevel": "Zoomez au niveau de la ville pour voir les places.",
  "map.hintTruncated": "Toutes les places ne sont pas chargées – zoomez davantage.",
  "map.hintCounts": "Les nombres indiquent les places connues par zone.",

  "geo.denied":
    "Vous avez refusé l'accès à la position. La carte montre le centre-ville – toutes les places restent visibles.",
  "geo.unavailable":
    "Votre appareil n'a pas pu déterminer de position. La carte montre le centre-ville – toutes les places restent visibles.",
  "geo.timeout":
    "La localisation a pris trop de temps. Vous pouvez réessayer ou utiliser la carte ainsi.",

  "map.clusterOne": "{count} place dans cette zone, touchez pour la séparer",
  "map.clusterMany": "{count} places dans cette zone, touchez pour les séparer",
  "map.marker": "{label}, {spaces}",
  "map.markerTarget": "{label}, {spaces}, destination sélectionnée",
  "map.markerCandidate": "{label}, {spaces}, proposée au choix",
  "map.label": "Carte des places de stationnement PMR",
  "map.attribution":
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributeurs',
  "map.yourLocation": "Votre position",
  "map.destination": "Destination : {label}",

  "meta.title": "wheelee – places de stationnement PMR",
  "meta.description":
    "Les places de stationnement handicapé de toute l’Allemagne sur une carte : trouvez la plus proche, avec distance et navigation. Gratuit, sans inscription, pour mobile.",
  "city.title": "Places de stationnement handicapé à {city}",
  "city.intro": "{spots} emplacements avec {spaces} places à {city}.",
  "city.official": "La liste provient de l’administration municipale.",
  "city.crowd":
    "Les données proviennent d’OpenStreetMap et sont incomplètes ; une entrée manquante ne signifie pas qu’il n’y a pas de places.",
  "city.list": "Emplacements à {city}",
  "city.openMap": "Ouvrir sur la carte",
  "city.download": "Télécharger cette ville",
  "city.downloadHint": "Gratuit, avec source et licence pour chaque entrée.",
  "city.nearby": "Communes à proximité",
  "city.description":
    "Places de stationnement handicapé à {city} : {spots} emplacements avec {spaces} places sur une carte, avec distance et navigation. Gratuit, sans inscription.",

  "error.title": "Quelque chose s'est mal passé",
  "error.text":
    "L'application n'a pas pu afficher cette vue. Ce n'est pas de votre faute. Un deuxième essai suffit souvent – les données de stationnement ne sont pas concernées.",
  "error.retry": "Réessayer",
  "error.backToMap": "Retour à la carte",
  "globalError.title": "wheelee a planté",
  "globalError.text":
    "L'application n'a pas pu démarrer. Ce n'est pas de votre faute. Si le problème persiste après un deuxième essai, il suffit généralement de recharger la page.",

  "account.passwordTooLong": "Le mot de passe ne doit pas dépasser {max} caractères.",
  "stay.minutes": "minutes",
  "stay.hour": "heure",
  "stay.hours": "heures",

  "legal.updated": "Mise à jour : {date}",
  "legal.dataFrom": "Données du : {date}",
  "legal.lastRun": "Dernière mise à jour (exécution nocturne) : {date}",
  "legal.lastRunNever": "Dernière mise à jour (exécution nocturne) : pas encore exécutée",

  "legal.germanOnly":
    "Les mentions légales, la politique de confidentialité et les conditions d’utilisation n’existent qu’en allemand ; la version allemande fait foi.",

  "disclaimer.short":
    "Sans garantie : une place peut être supprimée, déplacée ou actuellement occupée.",
  "disclaimer.stand": "Date des données pour cette ville : {date}.",
  "disclaimer.heading": "À lire avant de partir",
  "disclaimer.body":
    "Les informations proviennent de listes officielles et d'OpenStreetMap et peuvent être périmées. Une place peut être supprimée, déplacée ou actuellement occupée, et une restriction horaire a pu changer.",
  "disclaimer.bodyStrong": "Ne vous fiez pas uniquement à cette application",
  "disclaimer.bodyEnd": "– sur place, c'est la signalisation qui prévaut.",
  "disclaimer.feedback":
    "Si quelque chose ne va pas, un retour aide plus que tout : les retours sont la seule source qui remarque de tels changements.",

  "api.notSignedIn": "Non connecté.",
  "api.invalidRequest": "Requête invalide.",
  "api.unknownMapsApp": "Application de cartes inconnue.",
  "api.unknownLanguage": "Langue inconnue.",
  "api.invalidNumber": "Numéro invalide.",
  "api.unknownStatus": "État inconnu.",
  "api.notFoundOrNoChange": "Introuvable ou rien à modifier.",
  "api.notFound": "Introuvable.",
  "api.tooManyLogins": "Trop de tentatives de connexion. Veuillez réessayer dans quelques minutes.",
  "api.credentialsRequired": "Veuillez saisir l'adresse e-mail et le mot de passe.",
  "api.tooManyPasswordChanges":
    "Trop de tentatives de changement de mot de passe. Veuillez réessayer dans quelques minutes.",
  "api.passwordRequired": "Veuillez indiquer le mot de passe.",
  "api.passwordWrong": "Le mot de passe est incorrect.",
  "api.oldPasswordRequired": "Veuillez indiquer le mot de passe actuel.",
  "api.oldPasswordWrong": "Le mot de passe actuel est incorrect.",
  "api.credentialsWrong": "L'adresse e-mail ou le mot de passe est incorrect.",
  "api.tooManyAttempts": "Trop de tentatives. Veuillez réessayer plus tard.",
  "api.accountExists": "Il existe déjà un compte pour cette adresse. Connectez-vous avec celui-ci.",
  "api.searchUnavailable": "Recherche momentanément indisponible.",
  "api.unknownSpot": "Identifiant de place inconnu.",
  "api.spotTooFar": "Ce point est trop éloigné de toute commune enregistrée.",
  "api.unknownCity": "Ville inconnue.",
  "api.ratingNeedsAccount": "Pour évaluer, il faut un compte.",
  "api.reportNeedsAccount": "Un compte est nécessaire pour signaler une place.",
  "api.favoriteNeedsAccount": "Pour enregistrer des places, il faut un compte.",
  "api.tooManyFavorites": "Trop de modifications en peu de temps. Veuillez patienter un peu.",
  "api.favoritesFull":
    "Vous avez atteint le nombre maximal de places enregistrées. Retirez-en d'abord une.",
  "api.tooManyRatings": "Trop d'évaluations en peu de temps. Veuillez patienter un peu.",
  "api.unknownRating": "Évaluation inconnue.",

  "api.invitationInvalid": "L'invitation est invalide, expirée ou déjà utilisée.",
  "api.tooManyInvitations": "Trop d'invitations en peu de temps. Veuillez réessayer plus tard.",
  "invitation.title": "Accepter l'invitation",
  "invitation.intro":
    "Vous avez été invité sur wheelee. Choisissez un mot de passe pour créer votre compte.",
  "invitation.password": "Mot de passe",
  "invitation.submit": "Créer le compte",
  "invitation.missing": "Ce lien ne contient aucune invitation.",
  "invitation.failed": "Cela n'a pas fonctionné. Veuillez réessayer.",
  "invitation.done": "Votre compte est créé, vous êtes connecté.",
  "invitation.toApp": "Vers la carte",

  "api.adminCannotChange":
    "Impossible : il doit rester au moins un compte administrateur actif, et vous supprimez votre propre compte dans les paramètres du compte.",
  "api.lastAdminCannotDelete":
    "Votre compte est le dernier compte administrateur actif et ne peut pas être supprimé. Nommez d'abord quelqu'un d'autre administrateur.",
  "users.title": "Utilisateurs et invitations",
  "users.intro":
    "Les administrateurs gèrent les comptes et invitent d'autres administrateurs. L'application n'envoie pas les invitations par e-mail : vous obtenez un lien que vous transmettez vous-même.",
  "users.inviteEmail": "Adresse e-mail de l'invitation",
  "users.inviteRole": "Rôle",
  "users.role.admin": "Admin",
  "users.role.user": "Utilisateur",
  "users.inviteSubmit": "Générer le lien d'invitation",
  "users.inviteCreated":
    "Lien d'invitation pour {email}. Il n'est affiché qu'une fois et est valable sept jours – transmettez-le vous-même.",
  "users.copy": "Copier le lien",
  "users.copied": "Copié",
  "users.accounts": "Comptes",
  "users.invitations": "Invitations",
  "users.you": "vous",
  "users.disabled": "bloqué",
  "users.lastLogin": "Dernière connexion : {date}",
  "users.never": "jamais connecté",
  "users.search": "Rechercher des comptes (partie de l'adresse e-mail)",
  "users.count": "{shown} sur {total} comptes – administrateurs et comptes bloqués d'abord",
  "users.noMatch": "Aucun compte ne correspond à la recherche.",
  "users.more": "Afficher d'autres comptes",
  "users.makeAdmin": "Nommer administrateur",
  "users.makeUser": "Retirer le droit d'administrateur",
  "users.disable": "Bloquer",
  "users.enable": "Débloquer",
  "users.delete": "Supprimer",
  "users.deleteConfirm":
    "Supprimer définitivement le compte {email} avec ses évaluations et ses favoris ?",
  "users.state.open": "ouverte",
  "users.state.used": "utilisée",
  "users.state.expired": "expirée",
  "users.state.revoked": "retirée",
  "users.expires": "valable jusqu'au {date}",
  "users.revoke": "Retirer",
  "users.failed": "Cela n'a pas fonctionné.",

  // Chiffres de visiteurs dans l'administration (ToDo 20.1)
  "visits.title": "Visiteurs",
  "visits.note":
    "Seules les personnes ayant ouvert le site sont comptées : ni moteurs de recherche, ni services de mesure, ni aperçus de liens. Qui a activé « Ne pas suivre » n'est pas compté, les chiffres sont donc un minimum. Un visiteur compte une fois par jour, sans cookie et sans identifiant enregistré.",
  "visits.range": "Période",
  "visits.lastDays": "{count} jours",
  "visits.today": "Aujourd'hui",
  "visits.inRange": "Visiteurs, {count} derniers jours",
  "visits.views": "Pages vues sur la période",
  "visits.total": "Visiteurs au total",
  "visits.totalSince": "Visiteurs au total depuis le {date}",
  "visits.none": "Aucune visite comptée pour l'instant.",
  "visits.row": "{visitors} / {views}",
  "visits.loadFailed": "Les chiffres de visiteurs n'ont pas pu être chargés.",

  // Liens par e-mail : mot de passe oublié, changer d'adresse (ToDo 11.1, 11.8)
  "api.mailLinkInvalid": "Le lien n'est pas valide, a expiré ou a déjà été utilisé.",
  "api.emailSame": "C'est déjà l'adresse de ce compte.",
  "mail.reset.subject": "wheelee : réinitialiser le mot de passe",
  "mail.reset.body":
    "Bonjour,\n\nce lien vous permet de définir un nouveau mot de passe sur wheelee. Il est valable {minutes} minutes et une seule fois :\n\n{link}\n\nSi vous ne l'avez pas demandé, ignorez cet e-mail : votre mot de passe reste inchangé.\n",
  "mail.email.subject": "wheelee : confirmer votre nouvelle adresse e-mail",
  "mail.email.body":
    "Bonjour,\n\nce lien confirme cette adresse comme nouvelle adresse e-mail de votre compte wheelee. Il est valable {minutes} minutes et une seule fois :\n\n{link}\n\nSi vous ne l'avez pas demandé, ignorez cet e-mail : rien ne change.\n",
  "mail.verify.subject": "wheelee : confirmez votre adresse e-mail",
  "mail.verify.body":
    "Bonjour,\n\nce lien confirme que cette adresse vous appartient. Il est valable {minutes} minutes et une seule fois :\n\n{link}\n\nSi vous ne vous êtes pas inscrit·e, ignorez ce message : rien d’autre ne se passe.\n",
  "account.forgot": "Mot de passe oublié ?",
  "account.forgotIntro": "Nous envoyons un lien de réinitialisation à l'adresse de votre compte.",
  "account.forgotSend": "Envoyer le lien",
  "account.forgotSent":
    "S'il existe un compte pour cette adresse, nous avons envoyé un lien. Il est valable une heure.",
  "reset.title": "Définir un nouveau mot de passe",
  "reset.intro":
    "Choisissez un nouveau mot de passe. Vous serez ensuite déconnecté partout et vous vous reconnecterez avec lui.",
  "reset.password": "Nouveau mot de passe",
  "reset.submit": "Enregistrer le mot de passe",
  "reset.missing": "Ce lien ne contient aucun jeton.",
  "reset.failed": "Cela n'a pas fonctionné. Veuillez réessayer.",
  "reset.done": "Votre mot de passe a été modifié. Vous pouvez maintenant vous connecter avec lui.",
  "emailChange.open": "Changer l'adresse e-mail",
  "emailChange.note":
    "Nous envoyons un lien à la nouvelle adresse. Elle n'est prise en compte qu'une fois le lien ouvert ; d'ici là, l'actuelle reste valable.",
  "emailChange.newEmail": "Nouvelle adresse e-mail",
  "emailChange.password": "Votre mot de passe, pour confirmer",
  "emailChange.submit": "Envoyer le lien",
  "emailChange.sent":
    "Si l'adresse est libre, nous y avons envoyé un lien. Tant que vous ne l'ouvrez pas, l'adresse actuelle reste valable.",
  "confirmEmail.title": "Confirmer l'adresse e-mail",
  "confirmEmail.intro": "En un clic, cette adresse devient l'adresse e-mail de votre compte.",
  "confirmEmail.submit": "Utiliser cette adresse",
  "confirmEmail.done": "C'est fait : votre compte est désormais associé à {email}.",
  "confirmEmail.missing": "Ce lien ne contient aucun jeton.",
  "confirmEmail.failed": "Cela n'a pas fonctionné. Veuillez demander un nouveau lien.",
};
