import type { Messages } from "./index";

/**
 * Textos en español (ToDo 15.1) – **traducción automática**, revisada varias veces
 * de forma automática, no por hablantes nativos (D-08 y 15.6 en `Erledigt.md`).
 * Mismas claves que `de.ts`; el tipo obliga a que no falte ninguna y
 * `i18n.test.ts` comprueba que los marcadores coinciden.
 *
 * No están aquí: el aviso legal y la política de privacidad permanecen en
 * alemán (lista de excepciones de D-08), ni tampoco los nombres de calles ni
 * los datos. El aviso de responsabilidad sí está (`disclaimer.*`), traducido
 * automáticamente desde el 2026-10-24.
 *
 * Las comillas son tipográficas («…», “…”) a propósito: las comillas ASCII
 * cerrarían la cadena.
 */
export const es: Messages = {
  "theme.group": "Apariencia",
  "theme.dark": "Oscuro",
  "theme.light": "Claro",
  "theme.system": "Sistema",

  "offline.notice": "Sin conexión – se muestran los últimos datos cargados.",

  "restriction.nowApplies": "La restricción se aplica ahora",

  "share.title": "Plaza de aparcamiento para personas con discapacidad {name}",
  "share.text": "Plaza de aparcamiento para personas con discapacidad: {name}",
  "share.textCount":
    "Plaza de aparcamiento para personas con discapacidad: {name} ({count} plazas)",
  "share.copied": "Enlace copiado",
  "share.copyFailed": "No se pudo copiar",
  "share.share": "Compartir plaza",
  "share.copy": "Copiar enlace",

  "legend.target": "Destino de la barra de navegación",
  "legend.targetNote": "se muestra más grande: la más cercana o la que elijas",
  "legend.others": "Otras plazas ofrecidas",
  "legend.othersNote": "solo visibles mientras la selección está desplegada",
  "legend.exact": "Plaza, posición exacta",
  "legend.exactNote": "coordenada de la fuente",
  "legend.approx": "Plaza, posición aproximada",
  "legend.approxNote": "está en esta calle, el lugar exacto puede variar",
  "legend.title": "Qué significan los colores",
  "legend.clusters":
    "Los círculos con un número agrupan varias plazas; al acercar el mapa se muestran una a una.",
  "legend.close": "Cerrar leyenda",
  "legend.open": "Leyenda de los colores del mapa",

  "list.spacesOne": "{count} plaza",
  "list.spacesMany": "{count} plazas",
  "list.nearby": "Aparcamientos cercanos",
  "list.nearest": "Aparcamientos más cercanos",
  "list.noLocation":
    "Sin acceso a tu ubicación, la distancia se cuenta desde el centro de la ciudad.",
  "list.showDetails": "Mostrar detalles",
  "list.unlocated": "Sin posición exacta ({count})",
  "list.unlocatedNote":
    "Para estas plazas la fuente no indica una dirección que se pueda situar con certeza. Por eso no aparecen en el mapa.",
  "list.sources": "De dónde proceden los datos",
  "list.officialOne": "{count} ciudad ofrece una lista oficial ({spaces} plazas).",
  "list.officialMany": "{count} ciudades ofrecen una lista oficial ({spaces} plazas).",
  "list.crowdsourcedOne":
    "Para {count} ciudad más no existe ninguna; allí los datos proceden de OpenStreetMap.",
  "list.crowdsourcedMany":
    "Para {count} ciudades más no existe ninguna; allí los datos proceden de OpenStreetMap.",
  "list.osmCredit":
    "Representación del mapa y la mayoría de los datos de aparcamiento: {link}, Open Database License (ODbL). Las fuentes oficiales se indican abajo, una por ciudad.",
  "list.osmLink": "© colaboradores de OpenStreetMap",
  "list.bkgCredit": "Nombres y claves de municipios: © {bkg} (2026) {license}.",
  "list.osmNote":
    "Los datos de OpenStreetMap muestran sobre todo aparcamientos con plazas reservadas para personas con discapacidad, no plazas sueltas junto a la acera, y están incompletos: que falte una entrada no significa que no haya plaza para personas con discapacidad.",
  "list.allCities": "Las {count} ciudades con su fuente",
  "list.cityFilter": "Buscar una ciudad",
  "list.cityShown": "Se muestran {shown} de {count}: escribe un nombre para encontrar más.",
  "list.cityNone": "No se ha encontrado ninguna ciudad.",
  "list.cityCounts": ": {spots} ubicaciones, {spaces} plazas",
  "list.source": "Fuente: {source}",
  "list.licenseMissing": " · licencia no indicada",
  "list.dataFrom": "Datos del {date}",

  "details.city": "Ciudad",
  "details.district": "Barrio",
  "details.close": "Cerrar detalles",
  "details.note": "Nota",
  "details.spaces": "Plazas",
  "details.maxStay": "Estancia máxima",
  "details.only": "Solo",
  "details.distance": "Distancia",
  "details.noLocation": "Ubicación no compartida",
  "details.restrictionOff":
    "La restricción {strong}: la plaza se puede usar libremente ahora mismo.",
  "details.restrictionOffStrong": "no se aplica en este momento",
  "details.restrictionOn": "La restricción se aplica {strong}.",
  "details.restrictionOnStrong": "en este momento",
  "details.confirmed":
    "{strong}: el ayuntamiento y OpenStreetMap sitúan esta plaza en el mismo lugar.",
  "details.confirmedStrong": "Confirmada por dos fuentes",
  "details.osmOnly":
    "{strong} – la lista oficial de la ciudad no incluye este lugar. Puede ser nuevo o faltar allí; el dato no está verificado, compruébalo in situ.",
  "details.osmOnlyStrong": "Solo en OpenStreetMap",
  "details.approx":
    "La posición solo se conoce de forma aproximada: la plaza está en esta calle, el lugar exacto puede variar.",
  "details.uncertainTitle": "Plaza incierta: lea antes de ir",
  "details.uncertainLead":
    "Este dato no está confirmado: puede que la plaza no exista o que esté en otro lugar.",
  "details.uncertainReasonReported": "Comunicada por un usuario y aún sin confirmar por nadie más.",
  "details.uncertainReasonSource":
    "La fuente no aclaró si esta plaza existe realmente. Preferimos mostrarla con un aviso que no mostrarla.",
  "details.uncertainAsk":
    "Si ha estado allí: confirme la plaza o comunique que ya no existe. Las plazas inciertas desaparecen del mapa con pocos avisos.",
  "details.source": "Fuente: {source}",

  "report.open": "Comunicar plaza",
  "report.title": "Comunicar una plaza que falta",
  "report.lead":
    "El punto es el centro del mapa. Mueva el mapa hasta que el centro esté sobre la plaza.",
  "report.label": "Nombre o dirección",
  "report.labelPlaceholder": "p. ej. Bahnhofstraße 12",
  "report.spaces": "Plazas",
  "report.note": "Observación (opcional)",
  "report.position": "Punto: {lat}, {lng}",
  "report.positionMissing": "El mapa aún no se ha cargado; espere un momento.",
  "report.submit": "Comunicar",
  "report.sending": "Enviando …",
  "report.terms":
    "Al enviar aceptas las {link}: lo que indiques sobre la plaza puede compartirse con terceros, sin tu nombre ni tu cuenta.",
  "report.cancel": "Cancelar",
  "report.close": "Cerrar",
  "report.done":
    "Gracias. La plaza ya aparece en el mapa, marcada como incierta hasta que otros la confirmen.",
  "report.failed": "No ha funcionado. Inténtelo más tarde.",
  "report.needsAccount":
    "Para comunicar una plaza hace falta una cuenta. Solo así se puede atribuir un aviso a una persona.",
  "report.afterwards":
    "La plaza se ve de inmediato y queda marcada como incierta. Cuando suficientes cuentas la confirmen, pasa a ser una plaza normal.",

  "thresholds.title": "Cuándo desaparece una plaza",
  "thresholds.intro":
    "Se cuentan cuentas, y solo el excedente: avisos de que ya no existe menos confirmaciones.",
  "thresholds.uncertain": "Plazas inciertas",
  "thresholds.uncertainHint":
    "Comunicadas, solo en OpenStreetMap o con posición aproximada. En ellas está abierto desde el principio si son correctas; por eso es más bajo.",
  "thresholds.certain": "Plazas confirmadas",
  "thresholds.certainHint":
    "De una lista oficial, con posición exacta. Aquí un dato verificado se opone a los avisos; por eso es más alto.",
  "thresholds.coupledHint":
    "La segunda cifra vale también al contrario: tantas confirmaciones necesita una plaza comunicada para pasar a normal. Añadir debe ser más difícil que quitar.",
  "thresholds.save": "Guardar",
  "thresholds.saving": "Guardando …",
  "thresholds.saved": "Guardado.",
  "thresholds.loadFailed": "No se han podido cargar los umbrales.",
  "thresholds.saveFailed": "No se han podido guardar los umbrales.",

  "userSpots.title": "Plazas comunicadas",
  "userSpots.intro":
    "Añadidas por usuarios. Aparecen como inciertas en el mapa hasta que {count} cuentas las confirmen, o hasta que alguien decida aquí.",
  "userSpots.none": "Nada comunicado.",
  "userSpots.loadFailed": "No se ha podido cargar la lista.",
  "userSpots.decideFailed": "No se ha podido guardar la decisión.",
  "userSpots.approve": "Confirmar",
  "userSpots.reject": "Descartar",
  "userSpots.confirmations": "{count} de {needed} confirmaciones",
  "userSpots.place": "{city} · {spaces} plazas · {lat}, {lng}",
  "userSpots.status.offen": "abierta",
  "userSpots.status.bestaetigt": "confirmada",
  "userSpots.status.verworfen": "descartada",

  "reported.statusHidden": "oculta",
  "reported.statusKept": "mantenida a mano",
  "reported.uncertain": "incierta: un excedente de {count} avisos la retira",
  "reported.certain": "confirmada: un excedente de {count} avisos la retira",
  "reported.hide": "Ocultar",
  "reported.restore": "Recuperar",
  "reported.auto": "Automático",
  "reported.autoHint": "Deshacer la decisión manual; después vuelven a valer los umbrales.",
  "reported.decideFailed": "No se ha podido guardar la decisión.",

  "maps.auto": "Automático (según el dispositivo)",
  "maps.google.open": "Abrir en Google Maps",
  "maps.google.short": "Google Maps",
  "maps.apple.open": "Abrir en Apple Maps",
  "maps.apple.short": "Apple Maps",
  "maps.osm.open": "Abrir en OpenStreetMap",
  "maps.osm.short": "OpenStreetMap",
  "maps.here.open": "Abrir en HERE WeGo",
  "maps.here.short": "HERE WeGo",
  "maps.waze.open": "Abrir en Waze",
  "maps.waze.short": "Waze",
  "maps.geo.open": "Abrir en la aplicación de mapas predeterminada",
  "maps.geo.short": "App predeterminada",
  "maps.google.navigate": "Navegación: abrir Google Maps",
  "maps.apple.navigate": "Navegación: abrir Apple Maps",
  "maps.osm.navigate": "Navegación: abrir OpenStreetMap",
  "maps.here.navigate": "Navegación: abrir HERE WeGo",
  "maps.waze.navigate": "Navegación: abrir Waze",
  "maps.geo.navigate": "Navegación: abrir la aplicación de mapas predeterminada",
  "maps.fallback.navigate": "Navegación: abrir aplicación de mapas",
  "maps.fallback.open": "Abrir en aplicación de mapas",
  "maps.fallback.short": "App de mapas",

  "settings.location": "Ubicación",
  "settings.locationNote": "Tu ubicación se queda en el dispositivo.",
  "settings.locationOn": "Usar la ubicación",
  "settings.appearance": "Apariencia",
  "settings.language": "Idioma",
  "settings.languageChoose": "Elegir idioma",
  "settings.languageUnreviewed": "Traducción automática. Prevalece la versión alemana.",
  "settings.mapsApp": "Navegación",
  "settings.mapsAppAuto": "Automático ({detected})",
  "settings.mapsAppChoose": "Elegir aplicación de mapas",
  "offline.heading": "Sin red",
  "offline.note": "Los datos de una ciudad en el dispositivo. Sin red, solo el mapa queda gris.",
  "offline.suggestions": "Sugerencias",
  "offline.pick": "Escribe una ciudad",
  "offline.cityLabel": "Ciudad",
  "offline.download": "Descargar",
  "offline.downloading": "Cargando …",
  "offline.refresh": "Actualizar",
  "offline.remove": "Borrar",
  "offline.removeLabel": "Borrar {name} de este dispositivo",
  "offline.refreshLabel": "Actualizar {name}",
  "offline.saved": "{name} ya está guardada en este dispositivo.",
  "offline.removed": "{name} se ha borrado de este dispositivo.",
  "offline.failed": "No se pudo cargar. Inténtalo de nuevo cuando tengas conexión.",
  "offline.unsupported": "Este navegador no puede guardar datos para usar sin conexión.",
  "offline.none": "Aún no hay ninguna ciudad guardada en este dispositivo.",
  "offline.listLabel": "Guardadas en este dispositivo",
  "offline.entry": "{count} ubicaciones, {size} ocupados",
  "offline.dataDate": "Datos del: {date}",
  "offline.savedDate": "Descargado el {date}",
  "offline.staleData":
    "Los datos tienen más de seis meses. Las plazas pueden haber cambiado: compruébalo en el lugar.",
  "offline.staleCopy": "La copia tiene más de un mes. Actualízala cuando tengas conexión.",
  "offline.total": "Espacio ocupado en total: {size}",
  "settings.feedback": "Comentarios",
  "settings.account": "Cuenta",
  "settings.accountNote":
    "Opcional. La app funciona por completo sin cuenta, también para notificar errores. Una cuenta solo recuerda que tus comentarios van juntos.",
  "settings.legal": "Más",
  "settings.imprint": "Aviso legal (Impressum)",
  "settings.privacy": "Política de privacidad",
  "settings.terms": "Condiciones de uso",
  "settings.sources": "Fuentes y licencias",
  "settings.coverage": "Cobertura de datos",
  "settings.info": "Acerca de wheelee",
  "settings.cities": "Todas las ciudades",
  "city.synonyms":
    "También llamadas plazas PMR, aparcamiento para personas con discapacidad o plazas para silla de ruedas. Son plazas que requieren la tarjeta azul de estacionamiento de la UE.",
  "info.lead":
    "wheelee ayuda a las personas con movilidad reducida a encontrar rápidamente la plaza de aparcamiento para personas con discapacidad más cercana.",
  "info.reach": "Ya se ha abierto wheelee {count} veces para encontrar aparcamiento.",
  "info.goal.title": "De qué se trata",
  "info.goal.text":
    "Quien depende de una plaza para personas con discapacidad no puede dar vueltas por la ciudad esperando tener suerte. wheelee muestra en un mapa las plazas públicas de toda Alemania, destaca la más cercana a tu ubicación y abre la ruta en tu aplicación de mapas.",
  "info.how.title": "Cómo funciona",
  "info.how.1": "Permite el acceso a la ubicación. Se queda en tu dispositivo y no se guarda.",
  "info.how.2": "Se destaca la plaza más cercana, con su distancia.",
  "info.how.3": "Un toque abre la ruta en Google Maps o Apple Maps.",
  "info.data.title": "De dónde vienen los datos",
  "info.data.text":
    "Los datos proceden de listas oficiales de las ciudades y de OpenStreetMap. Están incompletos y pueden estar desactualizados. En caso de duda, valen las señales sobre el terreno.",
  "info.help.title": "Colabora",
  "info.help.text":
    "Solo con la comunidad podemos conseguir datos correctos y actualizados. Si una plaza no es correcta, ha desaparecido o falta, avísanos: confirma o desmiente una plaza con un toque (hace falta una cuenta gratuita) o notifica un error o una sugerencia, también sin cuenta. Leemos cada mensaje.",
  "info.free.title": "Gratis: para todos, para siempre",
  "info.free.text":
    "Nos comprometemos a que wheelee sea siempre gratuito para todos. No habrá funciones premium, ni niveles de pago, ni costes ocultos: quien busque aparcamiento nunca tendrá que pagar por ello.",
  "info.contact.title": "Contacto",
  "info.contact.text":
    "Las preguntas sobre el proyecto —de asociaciones, prensa o administraciones— van a esta dirección. Un fallo en una plaza concreta se comunica mejor desde la app: el aviso queda unido a esa plaza, un correo no.",
  "info.toMap": "Ir al mapa",

  "account.emailInvalid": "Esta dirección de correo no parece correcta.",
  "account.passwordTooShort": "La contraseña debe tener al menos {min} caracteres.",
  "account.failed": "No ha funcionado. Inténtalo de nuevo más tarde.",
  "account.offline": "Sin conexión. Inténtalo de nuevo más tarde.",
  "account.logoutFailed": "No se pudo cerrar la sesión: no hay conexión.",
  "account.signedInAs": "Sesión iniciada como {email}",
  "account.admin": "Administrador",
  "account.storedData":
    "Tu cuenta solo guarda la dirección de correo y la contraseña cifrada. Tu ubicación sigue sin guardarse, tampoco con cuenta.",
  "account.logout": "Cerrar sesión",
  "account.changePassword": "Cambiar contraseña",
  "account.oldPassword": "Contraseña actual",
  "account.newPassword": "Contraseña nueva",
  "account.changePasswordNote":
    "Se cerrará la sesión en todos los demás dispositivos. Este dispositivo seguirá con la sesión iniciada.",
  "account.passwordChanged": "Contraseña cambiada. Todas las demás sesiones se han cerrado.",
  "account.cancel": "Cancelar",
  "account.export": "Descargar mis datos",
  "account.exportNote":
    "Un archivo JSON con todo lo que se guarda de tu cuenta: dirección de correo, fecha de alta, valoraciones, plazas guardadas, tus propios comentarios y la elección de aplicación de mapas e idioma.",
  "myRatings.open": "Mis valoraciones",
  "myRatings.close": "Ocultar mis valoraciones",
  "myRatings.intro":
    "Los votos que has emitido, el más reciente primero. Retirar el voto lo quita del recuento.",
  "myRatings.none": "Aún no has valorado ninguna plaza.",
  "myRatings.loading": "Cargando …",
  "myRatings.loadFailed": "No se pudieron cargar tus valoraciones.",
  "myRatings.date": "el {date}",
  "myRatings.notInStock": "Ya no figura en los datos",
  "myRatings.notInStockNote": "No estaba en la última importación. Aun así puedes retirar tu voto.",
  "myRatings.hidden": "Oculta de momento",
  "myRatings.hiddenNoteOwn":
    "Notificada como inexistente, también por ti. No se ha borrado nada: si retiras tu voto, puede volver a aparecer.",
  "myRatings.hiddenNoteOthers":
    "Otras personas la notificaron como inexistente. No se ha borrado nada; puede volver a aparecer.",
  "myRatings.hiddenNoteAdmin": "Ocultada por la administración. Aun así puedes retirar tu voto.",
  "myRatings.showOnMap": "Mostrar en el mapa",
  "myRatings.withdraw": "Retirar",
  "myRatings.withdrawLabel": "Retirar el voto sobre {name}",
  "myRatings.withdrawFailed": "No se pudo retirar el voto.",
  "myRatings.showLabel": "Mostrar {name} en el mapa",
  "favorite.save": "Guardar plaza",
  "favorite.saved": "Guardada – quitar",
  "favorite.needAccount": "Para guardar necesitas una cuenta (Ajustes).",
  "favorite.failed": "No se pudo guardar la plaza.",
  "favorite.removeFailed": "No se pudo quitar la plaza.",
  "favorite.offline": "Sin conexión: el cambio no se ha guardado.",
  "myFavorites.open": "Plazas guardadas",
  "myFavorites.close": "Ocultar plazas guardadas",
  "myFavorites.intro":
    "Las plazas que has guardado, la última guardada primero. La distancia es en línea recta desde tu ubicación.",
  "myFavorites.none":
    "Aún no has guardado nada. En la vista de detalle de una plaza encontrarás el botón «Guardar plaza».",
  "myFavorites.loadFailed": "No se pudieron cargar tus plazas guardadas.",
  "myFavorites.distance": "a {distance}",
  "myFavorites.notInStock": "Ya no figura en los datos",
  "myFavorites.notInStockNote": "No estaba en la última importación. Puedes quitar la entrada.",
  "myFavorites.hidden": "Oculta de momento",
  "myFavorites.hiddenNoteVotes":
    "Se ha avisado de que ya no existe y por eso está oculta. No se ha borrado nada: la plaza puede volver a aparecer. Puedes conservar o quitar la entrada.",
  "myFavorites.hiddenNoteAdmin":
    "Ocultada por la administración. Puedes conservar o quitar la entrada.",
  "myFavorites.showOnMap": "Mostrar en el mapa",
  "myFavorites.showLabel": "Mostrar {name} en el mapa",
  "myFavorites.remove": "Quitar",
  "myFavorites.removeLabel": "Quitar {name} de las plazas guardadas",
  "account.delete": "Eliminar cuenta",
  "account.deleteWarning":
    "Se eliminarán la cuenta, todas las sesiones y tus valoraciones. Tus comentarios se conservan como avisos, pero pierden el vínculo contigo; la dirección de respuesta indicada en ellos se elimina. Esto no se puede deshacer.",
  "account.deletePassword": "Tu contraseña, para confirmar",
  "account.deleteConfirm": "Eliminar la cuenta definitivamente",
  "account.modeGroup": "Iniciar sesión o crear cuenta",
  "account.login": "Iniciar sesión",
  "account.register": "Crear cuenta",
  "account.email": "Dirección de correo",
  "account.emailOrName": "Correo electrónico o nombre de usuario",
  "account.mustChange":
    "Tu contraseña es provisional. Elige ahora una propia; hasta entonces no se activan los derechos de administración.",
  "account.password": "Contraseña",
  "account.terms": "Al crear una cuenta aceptas las {link}.",
  "account.passwordHelp":
    "Al menos {min} caracteres. La longitud cuenta más que los caracteres especiales: una frase que puedas recordar es mejor que {example}.",
  "account.forgotNote":
    "Una contraseña olvidada no se puede restablecer por ahora: todavía no hay envío de correo. Además, no hace falta una cuenta para usar la app.",

  "feedback.reportSpot": "Notificar un error sobre esta plaza",
  "feedback.reportOrSuggest": "Notificar un error o enviar una sugerencia",
  "feedback.title": "Comentarios",
  "feedback.close": "Cerrar comentarios",
  "feedback.intro":
    "Los comentarios son la única fuente que detecta cuándo una plaza ya no existe o está en el lugar equivocado.",
  "feedback.kind.fehler": "Notificar un error",
  "feedback.kind.vorschlag": "Sugerencia de mejora",
  "feedback.contactHint":
    "Solo podemos responderte si indicas una dirección: para preguntas o cuando el error esté corregido. Sin dirección tu aviso también ayuda, pero no sabrás nada de nosotros.",
  "feedback.contactPrivacy":
    "La dirección solo se usa para responder a este aviso, no se cede a terceros y se elimina junto con el aviso, como máximo a los dos años.",
  "feedback.errorKind": "Elige de qué se trata.",
  "feedback.errorMessageShort": "Describe con unas palabras qué no es correcto.",
  "feedback.errorMessageLong": "Por favor, acórtalo: como máximo {max} caracteres.",
  "feedback.errorEmail": "Esta dirección de correo no parece correcta. Si no, deja el campo vacío.",
  "feedback.offline": "Sin conexión. El aviso no se ha enviado; inténtalo de nuevo más tarde.",
  "feedback.thanks": "Gracias: el aviso ha llegado.",
  "feedback.willReply": "Lo revisaremos y te escribiremos por correo si hay algo que decir.",
  "feedback.noReply":
    "No has indicado ninguna dirección, así que no recibirás respuesta; tu aviso ayuda igualmente.",
  "feedback.again": "Notificar algo más",
  "feedback.done": "Listo",
  "feedback.whatAbout": "¿De qué se trata?",
  "feedback.kindGroup": "Tipo de comentario",
  "feedback.reportAbout": "Aviso sobre:",
  "feedback.yourSuggestion": "Tu sugerencia",
  "feedback.whatIsWrong": "¿Qué no es correcto?",
  "feedback.placeholderSuggestion": "Por ejemplo: sería útil poder elegir un radio de 2 km.",
  "feedback.placeholderError":
    "Por ejemplo: la plaza de Bahnhofstraße 4 ya no existe, ahora hay un punto de carga.",
  "feedback.charsLeft": "Quedan {count} caracteres.",
  "feedback.optional": "(opcional)",
  "feedback.emailPlaceholder": "nombre@example.com",
  "feedback.fromAccount": "Tomada de tu cuenta.",
  "feedback.sending": "Enviando …",
  "feedback.submit": "Enviar",
  "feedback.cancel": "Cancelar",

  "rating.saveFailed": "No se pudo guardar la valoración.",
  "rating.offline": "Sin conexión: la valoración no se ha guardado.",
  "rating.question": "¿Sigue existiendo esta plaza?",
  "rating.exists": "Existe",
  "rating.gone": "Ya no existe",
  "rating.lastConfirmed": "Última confirmación:",
  "rating.lastGone": "Último aviso de que ya no existe:",
  "rating.needAccount":
    "Para valorar necesitas una cuenta, en «Ajustes → Cuenta». Puedes ver los datos también sin ella.",
  "rating.voted": "Has valorado. Si vuelves a pulsar, se anula; el otro botón lo invierte.",
  "rating.votes": "{label}, {count} votos",

  "admin.unauthorized": "No has iniciado sesión o no tienes permiso.",
  "admin.noConnection": "Sin conexión.",
  "api.usernameTaken": "Este nombre de usuario ya está en uso.",
  "api.usernameInvalid":
    "Nombre de usuario: de 3 a 32 caracteres, solo letras, cifras, punto, guion bajo y guion.",
  "api.emailTaken": "Esta dirección de correo ya pertenece a una cuenta.",
  "api.invalidEmail": "Esta dirección de correo no parece correcta.",
  "api.passwordSelf":
    "La contraseña propia se cambia en los ajustes de la cuenta, allí con la anterior.",
  "users.edit": "Modificar",
  "users.editClose": "Listo",
  "users.username": "Nombre de usuario",
  "users.usernameNone": "sin nombre: se accede con la dirección",
  "users.email": "Dirección de correo",
  "users.emailNote":
    "Tras el cambio la dirección queda sin confirmar hasta que alguien la acredite.",
  "users.newPassword": "Nueva contraseña inicial",
  "users.newPasswordNote":
    "Se aplica de inmediato. En el próximo acceso la persona deberá elegir una propia; hasta entonces la cuenta no da permisos de administración. Todas las sesiones terminan.",
  "users.apply": "Aplicar",
  "users.saved": "Guardado.",
  "users.unverified": "Dirección sin confirmar",
  "users.startPassword": "Contraseña inicial",
  "users.created": "creada el {date}",
  "adminOperator.title": "Aviso legal",
  "adminOperator.intro":
    "Nombre y dirección tal como aparecen en el aviso legal. Solo se guardan en la base de datos.",
  "adminOperator.name": "Nombre",
  "adminOperator.address": "Dirección (un dato por línea)",
  "adminOperator.invalid": "Comprueba el nombre y la dirección.",
  "adminMail.title": "Envío de correo",
  "adminMail.intro":
    "Para «he olvidado mi contraseña» y el cambio de dirección de correo. Sin estos datos ambas funciones están ocultas.",
  "adminMail.notify": "Avisar de nuevos comentarios a",
  "adminMail.notifyNone": "sin aviso",
  "adminMail.notifyNote":
    "Cada nuevo fallo o sugerencia envía de inmediato un correo. Asunto: «Wheelee Fehler» o «Wheelee Verbesserungsvorschlag». Déjalo vacío para enviarlo a todas las cuentas de administración.",
  "adminMail.notifyInvalid": "La dirección para el aviso no parece correcta.",
  "adminMail.statusOn": "El envío está activo.",
  "adminMail.statusOff": "El envío está desactivado.",
  "adminMail.fromEnv": "Datos del entorno del servidor",
  "adminMail.fromDatabase": "Datos de esta página",
  "adminMail.envOverridden":
    "El entorno del servidor también contiene datos. Se aplican los guardados aquí.",
  "adminMail.host": "Servidor SMTP",
  "adminMail.port": "Puerto",
  "adminMail.secure": "TLS desde el principio (si no, solo en el puerto 465)",
  "adminMail.username": "Usuario (vacío si el servidor no exige identificación)",
  "adminMail.password": "Contraseña",
  "adminMail.passwordKept": "sin cambios",
  "adminMail.passwordNone": "ninguna guardada",
  "adminMail.passwordNote":
    "Dejarlo vacío significa sin cambios. La contraseña guardada nunca se muestra.",
  "adminMail.from": "Dirección del remitente",
  "adminMail.publicUrl": "Dirección de la aplicación",
  "adminMail.publicUrlNote": "Para los enlaces de los correos. Solo https (o localhost).",
  "adminMail.enabled": "Activar el envío",
  "adminMail.privacyNote":
    "En cuanto el envío funciona, la política de privacidad lo menciona por sí sola.",
  "adminMail.save": "Guardar",
  "adminMail.test": "Enviarme un correo de prueba",
  "adminMail.clear": "Descartar los datos",
  "adminMail.saved": "Guardado.",
  "adminMail.cleared":
    "Descartado. Vuelve a aplicarse lo que hay en el entorno del servidor, o nada.",
  "adminMail.loadFailed": "No se han podido cargar los datos.",
  "adminMail.saveFailed": "No se ha podido guardar.",
  "adminMail.testFailed": "El envío ha fallado.",
  "adminMail.testSent":
    "El servidor ha aceptado el correo a {email}. Si llega, solo lo muestra el buzón.",
  "adminMail.notConfigured": "El envío no está configurado.",
  "adminMail.invalid": "No se han podido leer los datos.",
  "adminMail.hostMissing": "Hace falta un servidor SMTP.",
  "adminMail.fromMissing": "Falta la dirección del remitente o no es una dirección.",
  "adminMail.portInvalid": "El puerto debe estar entre 1 y 65535.",
  "adminMail.urlInvalid":
    "La dirección de la aplicación debe empezar por https:// (salvo localhost).",
  "adminMail.testSubject": "wheelee: correo de prueba",
  "adminMail.testBody": "Este correo confirma que el envío desde wheelee está configurado.",
  "admin.reload": "Recargar",
  "admin.loading": "Cargando …",

  "reported.loadFailed": "No se pudo cargar la lista de revisión.",
  "reported.spotGone": "La plaza {id} ya no figura en los datos.",
  "reported.title": "Avisadas: «ya no existe»",
  "reported.introOne":
    "Plazas con al menos {count} aviso de cuentas distintas. Si los avisos superan lo suficiente a las confirmaciones, la aplicación oculta la plaza por sí sola; aquí puedes revisarla, ocultarla a mano o recuperarla.",
  "reported.introMany":
    "Plazas con al menos {count} avisos de cuentas distintas. Si los avisos superan lo suficiente a las confirmaciones, la aplicación oculta la plaza por sí sola; aquí puedes revisarla, ocultarla a mano o recuperarla.",
  "reported.minimum": "Desde cuántos avisos",
  "reported.minimumAll": "1 (todas)",
  "reported.none": "Ninguna plaza tiene tantos avisos. Esa es la buena noticia.",
  "reported.goneCount": "{count}× ya no existe",
  "reported.existsCount": "{count}× confirmada",
  "reported.reasonLabel": "Motivo",
  "reported.reason.lastThreeGone":
    "Los tres últimos votos: ya no existe, aunque pesen más confirmaciones antiguas.",
  "reported.reason.reports": "{count} cuentas han avisado de que ya no existe.",
  "reported.weighted": "Ponderado: {gone} ya no existe · {exists} confirmada",
  "reported.weightedHint":
    "Ponderado significa: los votos antiguos cuentan menos (una cuarta parte tras dos años) y las cuentas que a menudo coinciden con las demás, hasta el doble. Solo ordena; no cambia ningún dato.",
  "reported.notInStock": "Ya no figura en los datos",
  "reported.place": "Lugar",
  "reported.spaces": " · {count} plazas",
  "reported.lastReported": "Último aviso",
  "reported.lastConfirmed": "Última confirmación",
  "reported.showOnMap": "Plaza en el mapa",
  "reported.topTitle": "Valoraciones en total y las 10 más notificadas",
  "reported.topIntro":
    "Sin mínimo, ordenadas por diferencia (avisos menos confirmaciones). Aquí se puede ocultar o recuperar cada plaza a mano.",
  "reported.totals":
    "{votes} votos sobre {spots} plazas de {accounts} cuentas: {exists}× confirmada, {gone}× notificada como inexistente.",
  "reported.topNone": "Aún no se ha notificado ninguna plaza como inexistente.",
  "reported.confirmedGone": "No estaba en la última importación: el aviso queda así confirmado.",

  "feedback.status.neu": "Nuevo",
  "feedback.status.in_arbeit": "En curso",
  "feedback.status.umgesetzt": "Implementado",
  "feedback.status.verworfen": "Descartado",

  "feedbackAdmin.loadFailed": "No se pudieron cargar los comentarios.",
  "feedbackAdmin.changeFailed": "No se pudo cambiar.",
  "feedbackAdmin.noteFailed": "No se pudo guardar la nota.",
  "feedbackAdmin.confirmDelete": "¿Eliminar definitivamente el aviso n.º {id}?\n\n«{preview}…»",
  "feedbackAdmin.deleteFailed": "No se pudo eliminar.",
  "feedbackAdmin.title": "Comentarios",
  "feedbackAdmin.countsOne": "{total} aviso; nuevos: {neu}, implementados: {done}.",
  "feedbackAdmin.countsMany": "{total} avisos, de los cuales {neu} nuevos y {done} implementados.",
  "feedbackAdmin.filterKind": "Tipo",
  "feedbackAdmin.filterStatus": "Estado",
  "feedbackAdmin.all": "Todos",
  "feedbackAdmin.empty": "No hay avisos, al menos con este filtro.",
  "feedbackAdmin.replyTo": "Responder a",
  "feedbackAdmin.addressRemoved":
    "Dirección eliminada tras dos años ({date}): el aviso quedó sin tramitar todo ese tiempo.",
  "feedbackAdmin.account": "Cuenta",
  "feedbackAdmin.browser": "Navegador",
  "feedbackAdmin.changed": "Modificado",
  "feedbackAdmin.markDone": "Marcar como implementado",
  "feedbackAdmin.reopen": "Volver a «nuevo»",
  "feedbackAdmin.discard": "Descartar",
  "feedbackAdmin.delete": "Eliminar",
  "feedbackAdmin.addNote": "Añadir nota",
  "feedbackAdmin.note": "Nota interna",
  "feedbackAdmin.saveNote": "Guardar nota",

  "search.destination": "Destino:",
  "search.change": "Cambiar",
  "search.clearDestination": "Quitar destino",
  "search.where": "¿A dónde quieres ir?",
  "search.placeholder": "Dirección o lugar",
  "search.inputLabel": "Destino: dirección o lugar",
  "search.clearInput": "Borrar texto",
  "search.close": "Cerrar la búsqueda de destino",
  "search.searching": "Buscando …",
  "search.empty":
    "No se ha encontrado nada. Prueba a escribirlo de otra forma o añade la localidad.",
  "search.unavailable": "La búsqueda de lugares no está disponible ahora.",
  "search.moreLetters": "Unas letras más …",
  "search.retry": "Reintentar",
  "search.recent": "Búsquedas recientes",
  "search.suggestions": "Sugerencias",
  "search.unavailableLocal":
    "La búsqueda en línea no está disponible ahora. Se muestran coincidencias de nuestros datos y tus destinos recientes.",
  "search.forget": "Quitar de los destinos recientes",
  "search.kind.city": "Lugar",
  "search.kind.street": "Calle",

  "nearest.spaces": "{count} plazas",
  "nearest.approx": "posición aproximada",
  "nearest.backToMe": "Centrar el mapa en mi ubicación",
  "nearest.spotAt": "Plaza cerca de {place}",
  "nearest.nearest": "Plaza para personas con discapacidad más cercana",
  "nearest.chosen": "Destino elegido",
  "nearest.showOnMap": "Mostrar en el mapa",
  "nearest.closeSuggestion": "Cerrar la sugerencia y liberar el mapa",
  "nearest.details": "Detalles",
  "nearest.radius": "Radio",
  "nearest.nothingInRadius": "nada dentro del radio",
  "nearest.inRadius": "{count} dentro del radio",
  "nearest.closeSelection": "Cerrar la selección",
  "nearest.more": "Más plazas cercanas ({count})",
  "nearest.withinRadius": "Dentro del radio ({radius})",
  "nearest.beyond": "Más lejos",
  "nearest.chooseHint": "elegir como destino y mostrar en el mapa",

  // Kurz, weil der Titel in die Kopfzeile des Telefons passen muss; „plaza PMR“
  // wäre kürzer, ist aber nur Einheimischen geläufig.
  "app.title": "Aparcamiento adaptado",
  "view.map": "Mapa",
  "view.list": "Lista",
  "view.settings": "Ajustes",
  "view.feedback": "Comentarios",
  "view.choose": "Elegir vista",
  "view.menu": "Menú",
  "map.loading": "Cargando el mapa …",
  "map.locating": "Buscando tu ubicación …",
  "map.retryLocation": "Volver a intentar la ubicación",
  "map.hintCityLevel": "Acerca el mapa al tamaño de una ciudad para ver las plazas.",
  "map.hintTruncated": "No se han cargado todas las plazas: acerca más el mapa.",
  "map.hintCounts": "Las cifras muestran las plazas conocidas por zona.",

  "geo.denied":
    "Has rechazado el acceso a la ubicación. El mapa muestra el centro de la ciudad; todas las plazas siguen visibles.",
  "geo.unavailable":
    "Tu dispositivo no pudo determinar la ubicación. El mapa muestra el centro de la ciudad; todas las plazas siguen visibles.",
  "geo.timeout":
    "Determinar la ubicación ha tardado demasiado. Puedes volver a intentarlo o usar el mapa así.",

  "map.clusterOne": "{count} plaza en esta zona, toca para separarlas",
  "map.clusterMany": "{count} plazas en esta zona, toca para separarlas",
  "map.marker": "{label}, {spaces}",
  "map.markerTarget": "{label}, {spaces}, destino seleccionado",
  "map.markerCandidate": "{label}, {spaces}, ofrecida como opción",
  "map.label": "Mapa de plazas de aparcamiento para personas con discapacidad",
  "map.attribution":
    '&copy; colaboradores de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  "map.yourLocation": "Tu ubicación",
  "map.destination": "Destino: {label}",

  "meta.title": "wheelee – aparcamiento para personas con discapacidad",
  "meta.description":
    "Plazas de aparcamiento para personas con discapacidad de toda Alemania en un mapa: encuentra la más cercana, con distancia y navegación. Gratis, sin registro, para móvil.",
  "city.title": "Aparcamiento para personas con discapacidad en {city}",
  "city.intro": "{spots} ubicaciones con {spaces} plazas en {city}.",
  "city.official": "La lista procede de la administración municipal.",
  "city.crowd":
    "Los datos proceden de OpenStreetMap y están incompletos; que falte una entrada no significa que no haya plazas.",
  "city.list": "Ubicaciones en {city}",
  "city.openMap": "Abrir en el mapa",
  "city.nearby": "Localidades cercanas",
  "city.description":
    "Aparcamiento para personas con discapacidad en {city}: {spots} ubicaciones con {spaces} plazas en un mapa, con distancia y navegación. Gratis, sin registro.",

  "error.title": "Algo ha salido mal",
  "error.text":
    "La app no pudo construir esta vista. No es culpa tuya. A menudo basta con un segundo intento; los datos de aparcamiento no se ven afectados.",
  "error.retry": "Intentarlo de nuevo",
  "error.backToMap": "Volver al mapa",
  "globalError.title": "wheelee se ha bloqueado",
  "globalError.text":
    "La app no pudo iniciarse. No es culpa tuya. Si sigue igual tras un segundo intento, normalmente ayuda recargar la página.",

  "account.passwordTooLong": "La contraseña puede tener como máximo {max} caracteres.",
  "stay.minutes": "minutos",
  "stay.hour": "hora",
  "stay.hours": "horas",

  "legal.updated": "Fecha: {date}",
  "legal.dataFrom": "Datos del: {date}",
  "legal.lastRun": "Última actualización (ejecución nocturna): {date}",
  "legal.lastRunNever": "Última actualización (ejecución nocturna): aún no se ha ejecutado",

  "api.notSignedIn": "No has iniciado sesión.",
  "api.invalidRequest": "Solicitud no válida.",
  "api.unknownMapsApp": "Aplicación de mapas desconocida.",
  "api.unknownLanguage": "Idioma desconocido.",
  "api.invalidNumber": "Número no válido.",
  "api.unknownStatus": "Estado desconocido.",
  "api.notFoundOrNoChange": "No se ha encontrado o no hay nada que cambiar.",
  "api.notFound": "No se ha encontrado.",
  "api.tooManyLogins":
    "Demasiados intentos de inicio de sesión. Inténtalo de nuevo en unos minutos.",
  "api.credentialsRequired": "Introduce la dirección de correo y la contraseña.",
  "api.tooManyPasswordChanges":
    "Demasiados intentos de cambiar la contraseña. Inténtalo de nuevo en unos minutos.",
  "api.passwordRequired": "Introduce la contraseña.",
  "api.passwordWrong": "La contraseña no es correcta.",
  "api.oldPasswordRequired": "Introduce la contraseña actual.",
  "api.oldPasswordWrong": "La contraseña actual no es correcta.",
  "api.credentialsWrong": "La dirección de correo o la contraseña no son correctas.",
  "api.tooManyAttempts": "Demasiados intentos. Inténtalo de nuevo más tarde.",
  "api.accountExists": "Ya existe una cuenta con esta dirección. Inicia sesión con ella.",
  "api.searchUnavailable": "La búsqueda no está disponible ahora.",
  "api.unknownSpot": "ID de plaza desconocido.",
  "api.spotTooFar": "Este punto está demasiado lejos de cualquier municipio registrado.",
  "api.unknownCity": "Ciudad desconocida.",
  "api.ratingNeedsAccount": "Para valorar necesitas una cuenta.",
  "api.reportNeedsAccount": "Necesita una cuenta para comunicar una plaza.",
  "api.favoriteNeedsAccount": "Para guardar plazas necesitas una cuenta.",
  "api.tooManyFavorites": "Demasiados cambios en poco tiempo. Espera un momento.",
  "api.favoritesFull": "Has alcanzado el número máximo de plazas guardadas. Quita primero una.",
  "api.tooManyRatings": "Demasiadas valoraciones en poco tiempo. Espera un momento.",
  "api.unknownRating": "Valoración desconocida.",

  "legal.germanOnly":
    "El aviso legal (Impressum), la política de privacidad y las condiciones de uso solo existen en alemán, y la versión alemana es la que vale.",

  "disclaimer.short":
    "Sin garantía de exactitud: una plaza de aparcamiento puede haberse suprimido, trasladado o estar ocupada en este momento.",
  "disclaimer.stand": "Datos de esta ciudad actualizados a: {date}.",
  "disclaimer.heading": "Léelo antes de salir",
  "disclaimer.body":
    "Los datos proceden de listados oficiales y de OpenStreetMap y pueden estar desactualizados. Una plaza de aparcamiento puede haberse suprimido, trasladado o estar ocupada en este momento, y una restricción horaria puede haber cambiado.",
  "disclaimer.bodyStrong": "No te fíes solo de esta app",
  "disclaimer.bodyEnd": "– en el lugar rige la señalización.",
  "disclaimer.feedback":
    "Si algo no es correcto, un aviso ayuda más que nada: los avisos son la única fuente que llega a detectar estos cambios.",

  // Einladung annehmen (ToDo 18.2)
  "api.invitationInvalid": "La invitación no es válida, ha caducado o ya se ha usado.",
  "api.tooManyInvitations": "Demasiadas invitaciones en poco tiempo. Inténtalo más tarde.",
  "invitation.title": "Aceptar invitación",
  "invitation.intro": "Te han invitado a wheelee. Elige una contraseña para crear tu cuenta.",
  "invitation.password": "Contraseña",
  "invitation.submit": "Crear cuenta",
  "invitation.missing": "Este enlace no contiene ninguna invitación.",
  "invitation.failed": "No ha funcionado. Inténtalo de nuevo.",
  "invitation.done": "Tu cuenta está creada y has iniciado sesión.",
  "invitation.toApp": "Ir al mapa",

  // Benutzerverwaltung (ToDo 18.3)
  "api.adminCannotChange":
    "No es posible: debe quedar al menos una cuenta de administrador activa, y tu propia cuenta se elimina en los ajustes de la cuenta.",
  "api.lastAdminCannotDelete":
    "Tu cuenta es la última cuenta de administrador activa y no se puede eliminar. Nombra primero a otra persona como administradora.",
  "users.title": "Usuarios e invitaciones",
  "users.intro":
    "Los administradores gestionan las cuentas e invitan a otros administradores. La app no envía las invitaciones por correo: recibes un enlace que compartes tú mismo.",
  "users.inviteEmail": "Correo electrónico de la invitación",
  "users.inviteRole": "Rol",
  "users.role.admin": "Administrador",
  "users.role.user": "Usuario",
  "users.inviteSubmit": "Crear enlace de invitación",
  "users.inviteCreated":
    "Enlace de invitación para {email}. Solo se muestra ahora y es válido siete días: compártelo tú mismo.",
  "users.copy": "Copiar enlace",
  "users.copied": "Copiado",
  "users.accounts": "Cuentas",
  "users.invitations": "Invitaciones",
  "users.you": "tú",
  "users.disabled": "bloqueada",
  "users.lastLogin": "Último acceso: {date}",
  "users.never": "nunca ha iniciado sesión",
  "users.search": "Buscar cuentas (parte de la dirección de correo)",
  "users.count": "{shown} de {total} cuentas – primero administradores y bloqueadas",
  "users.noMatch": "Ninguna cuenta coincide con la búsqueda.",
  "users.more": "Mostrar más cuentas",
  "users.makeAdmin": "Hacer administrador",
  "users.makeUser": "Quitar derechos de administrador",
  "users.disable": "Bloquear",
  "users.enable": "Desbloquear",
  "users.delete": "Eliminar",
  "users.deleteConfirm":
    "¿Eliminar definitivamente la cuenta {email} con sus valoraciones y favoritos?",
  "users.state.open": "abierta",
  "users.state.used": "canjeada",
  "users.state.expired": "caducada",
  "users.state.revoked": "revocada",
  "users.expires": "válida hasta {date}",
  "users.revoke": "Revocar",
  "users.failed": "No ha funcionado.",

  // Cifras de visitantes en la administración (ToDo 20.1)
  "visits.title": "Visitantes",
  "visits.note":
    "Solo se cuentan personas que abrieron la página: ni buscadores, ni servicios de medición, ni vistas previas de enlaces. Quien tiene activado “No rastrear” no se cuenta, así que las cifras son un mínimo. Un visitante cuenta una vez al día, sin cookie y sin identificador guardado.",
  "visits.range": "Periodo",
  "visits.lastDays": "{count} días",
  "visits.today": "Hoy",
  "visits.inRange": "Visitantes, últimos {count} días",
  "visits.views": "Páginas vistas en el periodo",
  "visits.total": "Visitantes en total",
  "visits.totalSince": "Visitantes en total desde {date}",
  "visits.none": "Aún no se ha contado ninguna visita.",
  "visits.row": "{visitors} / {views}",
  "visits.loadFailed": "No se pudieron cargar las cifras de visitantes.",

  // Enlaces por correo: contraseña olvidada, cambiar correo (ToDo 11.1, 11.8)
  "api.mailLinkInvalid": "El enlace no es válido, ha caducado o ya se ha usado.",
  "api.emailSame": "Esa ya es la dirección de esta cuenta.",
  "mail.reset.subject": "wheelee: restablecer la contraseña",
  "mail.reset.body":
    "Hola,\n\ncon este enlace puedes establecer una nueva contraseña en wheelee. Es válido durante {minutes} minutos y solo una vez:\n\n{link}\n\nSi no lo has solicitado, ignora este correo: tu contraseña no cambia.\n",
  "mail.email.subject": "wheelee: confirma tu nueva dirección de correo",
  "mail.email.body":
    "Hola,\n\ncon este enlace confirmas esta dirección como el nuevo correo de tu cuenta de wheelee. Es válido durante {minutes} minutos y solo una vez:\n\n{link}\n\nSi no lo has solicitado, ignora este correo: no cambiará nada.\n",
  "mail.verify.subject": "wheelee: confirma tu dirección de correo",
  "mail.verify.body":
    "Hola,\n\ncon este enlace confirmas que esta dirección es tuya. Es válido durante {minutes} minutos y solo una vez:\n\n{link}\n\nSi no te has registrado, ignora este correo: no ocurre nada más.\n",
  "account.forgot": "¿Has olvidado la contraseña?",
  "account.forgotIntro": "Enviaremos un enlace para restablecerla a la dirección de tu cuenta.",
  "account.forgotSend": "Enviar enlace",
  "account.forgotSent":
    "Si existe una cuenta con esta dirección, hemos enviado un enlace. Es válido durante una hora.",
  "reset.title": "Establecer una nueva contraseña",
  "reset.intro":
    "Elige una nueva contraseña. Después se cerrará la sesión en todas partes y volverás a iniciarla con ella.",
  "reset.password": "Nueva contraseña",
  "reset.submit": "Guardar contraseña",
  "reset.missing": "Este enlace no contiene ningún token.",
  "reset.failed": "No ha funcionado. Inténtalo de nuevo.",
  "reset.done": "Tu contraseña ha cambiado. Ya puedes iniciar sesión con ella.",
  "emailChange.open": "Cambiar la dirección de correo",
  "emailChange.note":
    "Enviaremos un enlace a la nueva dirección. Solo se aplica cuando lo abras; hasta entonces sigue la actual.",
  "emailChange.newEmail": "Nueva dirección de correo",
  "emailChange.password": "Tu contraseña, para confirmar",
  "emailChange.submit": "Enviar enlace",
  "emailChange.sent":
    "Si la dirección está libre, le hemos enviado un enlace. Hasta que lo abras, sigue la dirección actual.",
  "confirmEmail.title": "Confirmar la dirección de correo",
  "confirmEmail.intro": "Con un clic, esta dirección pasa a ser el correo de tu cuenta.",
  "confirmEmail.submit": "Usar esta dirección",
  "confirmEmail.done": "Listo: tu cuenta pertenece ahora a {email}.",
  "confirmEmail.missing": "Este enlace no contiene ningún token.",
  "confirmEmail.failed": "No ha funcionado. Solicita un enlace nuevo.",
};
