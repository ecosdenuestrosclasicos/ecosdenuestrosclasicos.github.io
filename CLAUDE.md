# Web de Ecos de nuestros clásicos · contexto para Claude Code

## Qué es
Web de **Ecos de nuestros clásicos**, proyecto independiente de divulgación sobre Grecia y Roma creado por **Isabel Sanz** (desde noviembre de 2026 quiere aparecer con su apellido) el 23 de noviembre de 2025. Quarto (website) + R, publicada en GitHub Pages con GitHub Actions (`.github/workflows/publicar.yml`: instala Quarto 1.6.42, R y los paquetes, ejecuta `quarto render` y publica `_site`). Isabel trabaja desde RStudio (`ecos.Rproj`) y GitHub Desktop. El README tiene las instrucciones para ella.

## Primeras tareas pendientes
1. **Nombre del repositorio.** Ahora se llama `ecosdenuestrosclasicos` y la web sale en `/ecosdenuestrosclasicos/`. Isabel va a renombrarlo a `ecosdenuestrosclasicos.github.io`. Si no lo ha hecho, recuérdaselo: `assets/miniodi.html` y `404.qmd` usan rutas absolutas (`/imagenes/...`, `/index.html`) que solo funcionan en la raíz. Actualiza el remoto de git si hace falta.
2. **Borrar `publicar.yml.txt`**: era una copia del workflow para subirlo a mano. Ya no hace falta.
3. **Probar `investigacion/confianza-gobierno.qmd` con R** (`quarto render`). Es la única página que no se pudo probar: se migró del repo antiguo `ecosdenuestrosclasicos/confianza_gov` y se corrigió la ruta a `../datos/Trust_in_gov.csv` (en Linux importan las mayúsculas). Paquetes: tidyverse, countrycode, scales, rio, janitor, knitr, rmarkdown.
4. Comprobar en la pestaña Actions de GitHub que la publicación sale en verde.

## Dominio
La web vive en **https://ecosdenuestrosclasicos.com** (comprado en DonDominio, noviembre de 2026; DNS: 4 registros A a GitHub Pages y `www` CNAME a ecosdenuestrosclasicos.github.io; dominio personalizado configurado en Settings → Pages). El repositorio sigue llamándose `ecosdenuestrosclasicos.github.io`.

## Estadísticas
GoatCounter (sin cookies), cuenta `ecosdenuestrosclasicos`: panel en https://ecosdenuestrosclasicos.goatcounter.com. El script está en `assets/cabecera.html`. Útil para dar cifras reales en la página de colaboraciones.

## Aniversario
Franja granate arriba del todo en todas las páginas, debajo del menú (`assets/aniversario.html`, incluida en `_quarto.yml`; estilos `.franja-aniversario` en `ecos.css`). Se ve del 9 al 30 de noviembre de 2026: antes del 23 cuenta los días que faltan, el 23 felicita y después enlaza al vídeo. Lleva la cita ἀρχὴ ἥμισυ παντός (Aristóteles, *Política* V, 1303b) · *Dimidium facti qui coepit habet* (Horacio, *Epístolas* I, 2, 40). Cuando esté el vídeo del domingo 22, cambiar la variable `VIDEO` del script por su enlace. Se puede cerrar con la ×; vuelve a salir en la siguiente visita.

## Palabras, efemérides y compartir
- `palabras.qmd`: «Las palabras del zurrón», las 14 palabras del mapa como entradas de diccionario (forma, genitivo y género según LSJ y *Cambridge Greek Lexicon*; latín según Lewis & Short), con citas en lengua original, traducción y fuentes. Cada palabra tiene un ancla (`#hybris`, `#nostos`…) y el mapa enlaza a ellas (tabla `ANCLA` en `assets/mapa-ruta.md`).
- `assets/tal-dia.md` + `assets/efemerides.js`: caja «Tal día como hoy» de la portada. Calcula la fecha romana y muestra la curiosidad del día (hay 366, una por día, con el 29 de febrero; solo Antigüedad grecorromana, nada moderno; si no hay hecho fechado, fiesta, costumbre «por estas fechas» o anécdota antigua), con enlace a `efemerides.qmd#d-MM-DD`. Cada entrada: anno, titulo, texto (corto, portada), mas (largo, página) y fuente. Solo fechas documentadas; si es tradicional o discutida, decirlo; las fiestas griegas van como «por estas fechas».
- `efemerides.qmd`: página «Tal día como hoy» (en Biblioteca) con las 366, por meses, buscador y anclas por día. Se pinta desde `efemerides.js`.
- `assets/palabras-dia.js` + `assets/palabra-dia.js`: palabra griega y latina del día (portada y página de efemérides). Rotan por día del año; para añadir, una línea más en cada lista.
- `assets/compartir.html`: botones de compartir (WhatsApp, Facebook, X, copiar enlace y el menú del móvil) al final de cada página, menos portada, enlaces y 404. Son enlaces simples, sin scripts de terceros.

## Newsletter semanal (Brevo)
- Sale cada lunes por la mañana. Contenido: lo que Isa escribe en `newsletter/notas.md` (secciones `## AAAA-MM-DD`), las efemérides de la semana con su fecha romana y la cuenta atrás al aniversario. Lo genera `scripts/newsletter.mjs` (vista previa: `node scripts/newsletter.mjs semanal --vista`).
- Lo envía `.github/workflows/newsletter.yml` (cron lunes 05:23 UTC) con la API de Brevo. Secreto de GitHub `BREVO_API_KEY`; variables `BREVO_REMITENTE` (newsletter@ecosdenuestrosclasicos.com) y `BREVO_LISTA_SEMANAL` (3). Pausa: archivo `newsletter/PAUSA`.
- Brevo gratis: 300 correos al día (contando confirmaciones). El script avisa a Isa por correo si la lista llega al 80 %.
- Dominio autenticado en Brevo con 4 registros en DonDominio (TXT brevo-code, CNAME brevo1/brevo2._domainkey, TXT _dmarc). No borrarlos.
- Página `suscribete.qmd`: formulario propio que envía a Brevo (atributo `data-destino` = URL del formulario de Brevo), doble confirmación. Enlazada en el menú Comunidad, el pie, la página de enlaces y la caja «Tal día como hoy».

## Estructura
- Páginas: `index.qmd` (portada, `page-layout: custom`, HTML en bloques `{=html}`), `proyecto`, `sobre-mi`, `biblioteca` (listado con buscador de investigacion/, lecturas/, cuadernos/ y videos/), `investigacion`, `lecturas`, `videos`, `comunidad`, `apoyame`, `colaboraciones`, `contacto`, `privacidad`, `404`.
- `assets/ecos.css`: todos los estilos. `assets/ecos.scss`: variables del tema. Las fuentes están alojadas en `assets/fuentes/`: IM Fell English para títulos, EB Garamond para el texto (incluye griego politónico) y Special Elite solo para las signaturas de las fichas y los sellos.
- `assets/mapa-ruta.md`: el mapa de la portada. Fondo `imagenes/mapa-ilustrado.jpg` (marco, adornos, monumentos y personajes recortados de la ilustración original de Isabel sobre un Mediterráneo real de Natural Earth) más una capa SVG con la ruta circular en barco, las escapadas a pie (Segovia, Guiza, Petra), los nombres y el barquito animado. Geografía rigurosa: cada monumento junto a su lugar real. Generado con `herramientas/mapa_mediterraneo.py`, `componer_mapa.py` y `capa_ruta.py`.
- `assets/miniodi.html`: Mini Odi dibujado se asoma al final de cada página; al hacer clic dice una frase.
- Plantillas: `videos/_plantilla-video.qmd` y `cuadernos/_plantilla-cuaderno.qmd`.
- Comentarios con giscus: ACTIVOS (Discussions activado, app giscus instalada solo en este repo, categoría «Comentarios» de tipo anuncio; repo-id R_kgDOVs3uXQ, category-id DIC_kwDOVs3uXc4DLIbd). Configurados en los `_metadata.yml` de cada carpeta y en la cabecera de `comunidad.qmd` y `lecturas.qmd`; tema en `assets/giscus-ecos.css`.

## Paleta
Granate `#652638`, burdeos `#421C2A`, marfil `#F6F0E5`, pergamino `#E8DCC7`, tinta `#282321`, bronce `#A78658`, oliva `#5F6152`.

## Reglas de contenido (importantes para Isabel)
- Español de España, con la voz de Isabel: cercana, curiosa, rigurosa, con humor cuando toca. Nada de frases hechas de IA («fascinante viaje», «sumérgete»…), enumeraciones simétricas, moralejas ni grandilocuencia.
- **No inventar** fuentes, traducciones, resultados, publicaciones, fechas, colaboraciones ni credenciales. Las citas clásicas, siempre con referencia precisa. Usar «a. n. e.» y «n. e.».
- **Patreon**: sin niveles ni precios. Enlace: https://www.patreon.com/cw/Ecosdenuestrosclasicos
- **El libro** (`libro.qmd` + diario en `libro/`): el título es secreto, no ponerlo. Todo el libro gira en torno a una palabra que Isabel revelará al publicarlo: **no escribirla NUNCA en ningún archivo del repositorio** (es público), ni siquiera en comentarios. En la web aparece tapada, con un formulario «¿Qué crees que es?».
- **Artículos en curso** (fichas en `investigacion.qmd`): «Ludus y bienestar emocional» y «Términos y condiciones de la paz». Solo se pueden dar los títulos: nada de contenido, universidad ni coautores. Cuando se publiquen, añadir el enlace para leerlos o comprar la edición. Poner el enlace cuando se publiquen.
- **PayPal**: activo en `apoyame.qmd`, botón a https://paypal.me/ecosclasicos (aportaciones puntuales). No usar la palabra «donativos».
- Formación: no decir que Filología Clásica quedó sin terminar; basta con «antes estudié Filología Clásica».
- No poner notas sobre ilustraciones hechas con IA.
- No publicar cifras de audiencia (en la página de colaboraciones pone «a petición»).
- La mascota se llama **Mini Odi** (no «Niodi»). Su foto real lleva logos de F1: no subirla nunca al repositorio; en la web solo se usa la versión dibujada.
- Formación de Isabel: graduada en Economía (Universitat de València, junio de 2026); antes estudió Filología Clásica (no decir que no la terminó); ahora cursa el Máster en Economía (UV) y Matemáticas en la UNED; da clase desde 2019. TFG: deterioro institucional de la República tardía en el *Bellum Catilinae* (resultados todavía no publicados).
- Correo público: ecosdenuestrosclasicos@gmail.com

## Pendiente de Isabel
Revisar las traducciones de las tres citas de la portada; fecha real de la lectura de *Los doce césares* y del TFG (hay comentarios en los archivos); resultados del TFG; ilustración definitiva de Mini Odi (`ILUSTRACION-MINI-ODI.md`); activar los comentarios.

## El enigma del libro (libro.qmd)
- Pestaña principal «El enigma del libro». Pinta título, acertijo, ruta en el mapa y línea del tiempo con `assets/libro-juego.js` a partir de `assets/libro-datos.js`.
- `libro-datos.js` solo contiene lo YA DESVELADO: los puntos sellados llevan coordenadas/año y nada más. El plan completo está en el ordenador de Isa, fuera del repo (pregúntale). Nunca copiar nada de él al repo salvo lo que Isa pida desvelar.
- Para desvelar: poner `estado: "revelado"` y añadir `nombre`, `capitulo`, `texto` (lugares) o `etiqueta`, `titulo`, `texto` (fechas). Título: `estado` "sellado" → "parcial" (con `palabras`, "_" = casilla cerrada) → "revelado". Acertijo: objeto `{numero, fecha, texto, pista}` o `null`.

## Diciembre 2026: Adviento, Séneca y vídeos
- `assets/adviento.html` (en include-after-body): datos `ECOS_ADVIENTO` con los regalos de cada día (título, texto, enlace al reel de Instagram) y franja verde arriba del 1 al 25 de diciembre. Para cada día nuevo, añadir una entrada. La usan `saturnales.qmd` (calendario de 24 puertas + formulario de poemas por correo) y la portada.
- `assets/lectura-seneca.js`: lectura conjunta de Séneca, *De brevitate vitae*, un capítulo al día en Patreon (1-20 dic). Para cada capítulo publicado, rellenar url, titulo, frase, trad y pregunta. Página: `lecturas/brevedad-de-la-vida.qmd`.
- Portada: bloque «Ahora en Ecos» (Adviento, Séneca, enigma del libro), pintado con esos datos.
- `videos/*.qmd`: un archivo por vídeo (título, fecha, descripción, enlace al reel y fuentes). Al publicar un vídeo nuevo, añadir un archivo igual. Sin miniaturas (Instagram no permite enlazarlas de forma estable).
- En la página de Saturnales no se dice que los poemas se elijan al azar ni que no se lean: se dice que cada día se elige uno para abrir en stories.

## Juegos (diciembre 2026)
- Menú «Juegos»: `haiku.qmd`, `quien-lo-dijo.qmd`, `retrato.qmd` y `juegos.qmd` (índice). Motor: `assets/juegos.js`.
- `assets/juegos-haikus.js`: 75 haikus (día 0 = 4 dic 2026, luego se repite el ciclo). Regla: 5-7-5 sílabas métricas con sinalefa y todos los versos acabados en palabra llana. Cada uno con respuesta, respuestas aceptadas (sin tildes), dos pistas, explicación y fuente antigua.
- `assets/juegos-citas.js`: 70 citas con texto original, referencia exacta y nota. Traducciones propias. No incluir citas apócrifas como si fueran auténticas.
- `retrato.qmd`: preguntas sobre Isa sin respuesta correcta; se envían por correo (asunto «[Ecos · Retrato]») o en los comentarios de giscus de esa página.

## Navidad (24 dic 2026 - 6 ene 2027)
- `assets/navidad.html` (en include-after-body): datos `ECOS_NAVIDAD` (vídeo de Mini Odi y una curiosidad clásica por día con su fuente) y franja de felicitación del 24 de diciembre al 6 de enero. La franja del Adviento se apaga el 23.
- El vídeo está en `imagenes/navidad/` (comprimido a 720×1280). Cualquier `.ecos-estreno` lo muestra a partir del 25 de diciembre; antes, portada y cuenta atrás.
- Página `navidad.qmd`, ficha `videos/2026-12-25-mini-odi-ha-perdido-su-eco.qmd` y tarjeta en «Ahora en Ecos».
- Pasado Reyes se puede quitar `assets/navidad.html` de `_quarto.yml`; la página y el vídeo pueden quedarse.
