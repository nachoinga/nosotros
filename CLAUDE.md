# Nuestro 10 de marzo

Página de aniversario que Ignacio le hizo a Florencia. **Está terminada y en
producción.** Lo que viene de acá en adelante son retoques.

- **En vivo:** https://nachoinga.github.io/nosotros/
- **Repo:** `nachoinga/nosotros` (público, rama `main`, Pages desde la raíz)
- **Publicar:** `git add -A && git commit -m "..." && git push`. GitHub Pages
  tarda entre 1 y 7 minutos en reflejarlo. Verificar con
  `gh api repos/nachoinga/nosotros/pages/builds/latest --jq '.status + " " + .commit'`
  y comparar el commit, no sólo el estado.

## Cómo hablarle a Ignacio

Español rioplatense, con voseo. Los textos de la página son de él: no
"mejorarle" la redacción ni corregirle la ortografía salvo que lo pida. Si
algo que escribió tiene un error que se va a ver (una fecha mal, una palabra
cortada), avisarle en una línea y dejar que decida.

## La regla que ordena todo el archivo

`index.html` es **la página**: un solo archivo autocontenido, ~3.900 líneas. Desde
la app instalable hay además `sw.js`, `aviso-texto.js`, `manifest.webmanifest`
e `iconos/`, que **no tienen contenido editable**. Todo el
contenido vive en el objeto `CONFIG` de arriba de todo, con comentarios en
español. **Nada de contenido hardcodeado más abajo.** Si hay que agregar algo
que él vaya a editar, va al `CONFIG`.

El archivo tiene dos marcas, `<!--ARTIFACT-INICIO-->` y `<!--ARTIFACT-FIN-->`,
de cuando se publicaba como Artifact. Ya no se usa: el canal es GitHub Pages.

## Qué es cada archivo

| Archivo | Qué es |
|---|---|
| `index.html` | **Todo**: contenido, estilos y comportamiento. Es la página. |
| `CLAUDE.md` | Este archivo. Mantenerlo al día al agregar algo. |
| `PARA-VOS.md` | El manual de Ignacio, en criollo. **Actualizarlo también.** |
| `fotos/`, `musica/` | Las 6 polaroids y las dos canciones. Viajan en el repo. |
| `worker/borrar.js` | El código del worker de Cloudflare. Ver aviso abajo. |
| `worker/LEEME.md` | Cómo montar el worker y el KV desde cero. |
| `sw.js` | Service worker: recibe el aviso del día 10 y lo muestra. **Sin `fetch` ni caché, a propósito.** |
| `aviso-texto.js` | Lógica pura del texto del aviso (la usan `sw.js` y las pruebas). |
| `manifest.webmanifest`, `iconos/` | Lo que hace falta para instalar la página como app. `iconos/generar.mjs` dibuja los PNG. |
| `worker/aviso.test.mjs` | Pruebas del aviso: `node --test worker/aviso.test.mjs` (16 pruebas). |
| `cielo/calculos.js` | Astronomía del cielo de esa noche (tiempo sidéreo, alt/az, Sol, Luna, planetas). Lógica pura. |
| `cielo/datos.js` | Estrellas (mag ≤ 4,6) y líneas de constelaciones. **Generado** por `cielo/preparar.py`, no editar a mano. Datos de d3-celestial (BSD-3). |
| `cielo/cielo.test.mjs` | Pruebas del cielo: `node --test cielo/cielo.test.mjs` (10 pruebas). |
| `docs/superpowers/` | Diseño y plan de la app instalable y el aviso. |
| `respaldo.ps1` | Baja las fotos del álbum a `respaldo/`. Corre solo. |
| `limpiar-pruebas.ps1` | Borra de Cloudinary etiquetas de prueba. Pide credenciales por variable de entorno. |

> **Aviso sobre el worker.** `worker/borrar.js` es sólo una copia. Cloudflare
> no lo lee del repo: hacer push **no despliega nada**. Si se toca ese
> archivo, hay que decirle a Ignacio que lo pegue a mano en Cloudflare
> (Workers & Pages → el worker → Edit code → Ctrl+A → pegar → Deploy).
> Para dárselo cómodo:
> `Get-Content "worker\borrar.js" -Raw | Set-Clipboard`
>
> El worker ahora también tiene **un disparo programado (cron)** y dos claves
> propias: secreto `VAPID_PRIVADA` y variable `VAPID_PUBLICA`. Ver "App instalable
> y aviso del día 10".

## Las piezas

| Sección | Qué hace |
|---|---|
| Portada | Tapa con una frase y el play. Al tocar entra Y arranca la música: ese toque es el gesto que el navegador exige para dejar sonar audio. |
| Contador | Segundos/minutos/horas/días/semanas/meses/años desde el 10/03/2026, con dígitos de ancho fijo. Meses y años por calendario real, no promedio. |
| Cinta métrica | Una marca por cada día 10. Se alarga sola dejando 2 meses de aire por delante; la aguja se mueve en vivo (~1 px cada 9 h). |
| Próximo diez | Cuenta regresiva al siguiente mes cumplido. |
| Historia | Línea de tiempo + "cosas sueltas" de una línea + un tramo abierto sin fecha de fin que cuenta días solo. Cada hito muestra qué día de lo nuestro fue. |
| Abrí cuando… | Después de "Cosas tuyas". Sobres con una carta de Ignacio para un momento (me extrañes, estés triste…). Al tocar uno se abre la carta en grande; los abiertos se recuerdan en el teléfono (`localStorage["sobres-abiertos"]`). Un sobre sin texto no aparece; sin ninguno, la sección tampoco. Todo en `CONFIG.abriCuando`. |
| El cielo de esa noche | Después de la historia. Círculo con el cielo de Santa Fe la madrugada del 10/03/2026 (cenit al centro, norte arriba, **este a la izquierda**), con un deslizador de 1:00 a 4:00 y un botón que hace pasar la noche en 9 s. Tocar una estrella brillante, la Luna o un planeta muestra el nombre. Siempre en colores de noche. Todo en `CONFIG.cielo`. |
| Cosas tuyas, Momentos, Planes | Las 6 polaroids son los destacados. Los planes se tildan y se guardan en el teléfono de quien mira. |
| El álbum | Sección aparte, se abre a pantalla completa. Todas las fotos en miniatura, con subida y borrado. |
| Próximos hitos | Dentro de "El próximo diez". Lista lo que viene con cuánto falta. Los cumpleaños se repiten solos cada año y lo que pasa desaparece. Acepta fecha o número de día ("Día 500"). |
| Mensajes | Los dos pueden escribir. Se guardan en un KV de Cloudflare vía el worker. Incluye el botón "Te extraño", un contador compartido: lo aprieta uno y el otro lo ve subir. |
| App y aviso del 10 | Tarjeta antes del cierre: instalar la página como app y activar el aviso. El día 10 a las 10:00 (Argentina) llega "+1 mes juntos" a cada teléfono activado. Ver abajo. |
| El cierre | Bloque final en rosa fuerte, con los días contados en vivo. |

`CONFIG.nube.quienes` es la lista de nombres, compartida por las fotos (quién
la subió) y los mensajes (quién escribe).

## Los gestos

Todos en modo rosa, sobre el mismo lienzo `#jardin`, que en rosa se pone por
encima del contenido y descansa cuando no queda nada que dibujar.

| Gesto | Qué hace |
|---|---|
| Tocar | Suelta 16 corazones que suben. |
| Mantener apretado | Infla uno que late; al soltar sale volando del tamaño que llegó. |
| Arrastrar | Deja un rastro de corazoncitos por donde pasa el dedo. |
| Tocar uno que flota | Lo explota. Sube uno cada 7 segundos, hasta 3 a la vez. |
| Sacudir el teléfono | Lluvia de 84 corazones en cinco tandas. |
| Inclinar el teléfono | Todos se van hacia ese lado. |

Los dos últimos usan sensores. **En iPhone el permiso de movimiento y el de
orientación son distintos**: se piden los dos juntos en el primer toque de la
pantalla, que es el único momento en que Safari lo permite.

Todos los títulos y números se recalculan solos: la página no caduca.

## Modos

`CONFIG.primavera` decide cómo **arranca** cada día: `"auto"` (primavera sólo
el 21 de septiembre), `true` o `false`. El botón de la barra alterna en vivo
—colores, flores, sección, y hasta la canción— y lo que elija se guarda en
`localStorage` **sólo por ese día**.

**Claro / oscuro:** aparte de la primavera, la barra tiene un botón redondo
(luna/sol). Sin tocarlo manda el celular (`prefers-color-scheme`); al tocarlo
se pone `data-theme="light|dark"` en `<html>` y queda guardado en
`localStorage["tema"]` **sin vencer** (a diferencia de la primavera). Se
aplica en el mismo script previo al primer dibujado, para que no parpadee.
Se combina con la primavera: hay cuatro paletas.

En primavera suena `primaveraMusica` (Flores Amarillas) en vez de `musica`
(Puesto), con su propia frase de portada. Todo cuelga de la clase `primavera`
en `<html>`, que se pone **antes del primer dibujado** para que no parpadee.

## App instalable y aviso del día 10

- **Instalar:** `manifest.webmanifest` + `sw.js`. En Android sale un botón
  (evento `beforeinstallprompt`); en iPhone se explica "Compartir ▸ Agregar a
  inicio". Textos en `CONFIG.nube.app`.
- **El aviso viaja VACÍO.** El cron del worker (`0 13 10 * *`, o sea 13:00 UTC =
  10:00 en Argentina) manda un push sin contenido, firmado con VAPID (ES256,
  WebCrypto). El texto lo arma el propio teléfono en `sw.js` con
  `aviso-texto.js`. Si hoy no es día 10 muestra "Prueba del aviso del día 10".
  Si no hay datos guardados muestra uno genérico: **siempre muestra algo**,
  porque iPhone revoca el permiso si llega un push sin notificación.
- **Datos para el service worker:** la página los guarda en IndexedDB
  (`nosotros-aviso` / `datos` / `config`) en cada carga: `inicio`, `quien`,
  `nombres` y `textos`. Así los textos y la fecha siguen viviendo sólo en el
  `CONFIG`. Los dos lados abren la base con `onupgradeneeded` que crea el almacén.
- **Quién es quién:** la tarjeta es para ella; quien toca "Activar" queda anotada
  como `CONFIG.nombres.ella`. El de Ignacio ya está activado (anotado como
  `Ignacio`). Si cambia de celular hay que volver a activarlo (la tarjeta no
  deja elegir otro nombre).
- **Suscripciones:** `POST /suscribir` guarda en el KV `MENSAJES`, clave `avisos`
  (máx. 20, sin duplicar, sólo hosts de Apple/Google/Mozilla/Microsoft). Las
  vencidas (404/410) se borran solas al enviar.
- **Claves:** `VAPID_PUBLICA` está en el `CONFIG` (`nube.aviso.clavePublica`) y
  como variable del worker; `VAPID_PRIVADA` es secreto del worker y **no está en
  ningún archivo**. Si se cambia la pública, hay que reactivar en cada teléfono.
- **iPhone:** sólo con la app instalada, iOS 16.4+, y el permiso pedido dentro de
  un toque. En Android con Chrome anda sin instalar.
- **Probar:** programar en Cloudflare (Worker ▸ Settings ▸ Trigger events) un cron
  puntual y **dejar al menos 15 minutos de margen**: un cambio guardado con
  3 minutos de anticipación no salió. Después **volver a `0 13 10 * *`**; un cron
  de prueba diario se repetiría todos los días.
- **El panel del navegador del escritorio de Claude no soporta service workers**:
  `sw.js` sólo se prueba en un teléfono real (o con las pruebas de Node, que
  simulan el evento `push`).
- **Desplegar el worker:** el editor de Cloudflare no recibe `Ctrl+V` automático.
  Se copia con `Get-Content "worker\borrar.js" -Raw | Set-Clipboard` y lo pega
  una persona.

## Las fotos (Cloudinary)

GitHub Pages sólo sirve archivos, no puede recibirlos. Por eso las fotos del
álbum van a Cloudinary: `cloudName: umxsjun3`, preset `nosotros` sin firma,
etiqueta `nosotros`. Se listan por `res.cloudinary.com/.../image/list/<tag>.json`
(404 = todavía no hay ninguna, no es un error).

Antes de subir, el navegador la achica a 1400 px y la recomprime con **techo
duro de peso**: si se pasa de 450 KB baja la calidad de a 0.1 hasta 0.5, y
recién después achica más. Así no importa qué celular la sacó. La grilla pide
miniaturas de 400×400; la grande sólo al abrir el visor.

**Borrar no se puede sin la clave secreta, y esa clave no puede ir en la
página porque es pública.** Por eso existe el worker, ya configurado en
`CONFIG.nube.borrarUrl`. La crucecita funciona.

Hoy el álbum tiene 8 fotos.

## Respaldo

`respaldo.ps1` baja a `respaldo/` las fotos que falten, leyendo el `cloudName`
del propio `index.html`. Corre solo todos los días a las 21:00 por el
Programador de tareas de Windows (tarea "Respaldo fotos nosotros"). Las
carpetas `respaldo/` y `fotos-originales/` están en `.gitignore`.

## Trampas que ya costaron caro

- **`<figure>` trae 40 px de margen lateral del navegador.** Las polaroids
  salían a 92 px en el celular sin que se notara. Está reseteado; no borrar
  `figure,figcaption{margin:0}`.
- **Al recomprimir hay que aplicar la rotación EXIF** o las fotos verticales
  quedan de costado.
- **El iPhone ignora `audio.volume` por software.** El código lo detecta y
  saltea el fundido en vez de quedar mudo.
- **El "día N" se calcula comparando fechas de calendario**, no restando
  horas: si no, el primer día da 2.
- **En el celular arrastrar es scrollear**, y ahí el navegador cancela el
  `pointermove`. Por eso el rastro se engancha por `touchmove` aparte.
- **Mantener apretado seleccionaba texto y tirar para abajo recargaba.** Lo
  frenan la clase `apretando` y `overscroll-behavior-y:contain`; no sacarlos.
- **En el panel del navegador no corre `requestAnimationFrame`** (ni las
  transiciones). Para probar animaciones, reemplazarlo en la consola por
  `setTimeout`; en un teléfono real anda normal.
- **Las capturas del panel del navegador mienten** (llegan a destiempo o
  recortadas). Para verificar, medir el DOM con JavaScript, no mirar la foto.
- Después de tocar el `<script>` principal, comprobar la sintaxis:
  `sed -n '/^(() => {$/,/^})();$/p' index.html > /tmp/m.js && node --check /tmp/m.js`

## Cómo hacer un cambio sin romper nada

Siete pasos, en orden. El 3 y el 6 son los que más veces salvaron la página.

1. **Ubicar dónde va.** Si es texto, una foto, una fecha o una canción, va en
   el `CONFIG`. Sólo bajar al CSS o al JavaScript si el cambio es de
   comportamiento o de aspecto, no de contenido.

2. **Editar.** El archivo es grande: preferir ediciones puntuales sobre
   anclas únicas antes que reescribir bloques enteros.

3. **Comprobar la sintaxis del JavaScript.** Un paréntesis de más deja la
   página en blanco sin ningún error visible:
   ```bash
   sed -n '/^(() => {$/,/^})();$/p' index.html > /tmp/m.js && node --check /tmp/m.js
   ```

4. **Probarlo local**, nunca directo en producción:
   ```bash
   python -m http.server 8123 --bind 127.0.0.1
   ```
   Abrir `http://127.0.0.1:8123/index.html`. **Verificar midiendo el DOM con
   JavaScript, no mirando capturas** (ver "trampas"). Cosas útiles de medir:
   `document.documentElement.scrollWidth > clientWidth` (desborde lateral),
   anchos reales de los elementos que se tocaron, y que no haya errores en la
   consola.

5. **Probar a 390×844** si se tocó cualquier cosa visual: es el tamaño del
   iPhone 13, que es donde la mira ella.

6. **Publicar y confirmar que llegó.** El push no alcanza: hay que ver que el
   build terminó *y que es el commit correcto*:
   ```bash
   git add -A && git commit -m "..." && git push
   gh api repos/nachoinga/nosotros/pages/builds/latest --jq '.status + " " + .commit'
   ```
   Comparar contra `git rev-parse HEAD`. Puede tardar hasta 7 minutos.

7. **Dejar la documentación al día.** Si se agregó algo que Ignacio vaya a
   tocar, va a `PARA-VOS.md`; si es algo que conviene saber antes de tocar el
   código, va acá. Ya pasó de quedar media sesión sin documentar.

**Nunca romper:** `figure,figcaption{margin:0}` del reset; la clase
`primavera` que se pone antes del primer dibujado; el techo de peso al
comprimir; el cálculo de "día N" por fecha de calendario.

## Si se empieza en otra máquina

El proyecto no depende de ninguna cuenta de Claude: vive en este repo, en
GitHub Pages y en Cloudinary. Clonando alcanza, salvo dos cosas que están en
`.gitignore` a propósito y son locales:

```powershell
git clone https://github.com/nachoinga/nosotros.git
# volver a programar el respaldo diario:
$a = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"<RUTA>\respaldo.ps1`""
$t = New-ScheduledTaskTrigger -Daily -At 9pm
$s = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName "Respaldo fotos nosotros" -Action $a -Trigger $t -Settings $s -Force
```

`fotos-originales/` (los originales sin comprimir) y `respaldo/` (las fotos
bajadas de la nube) no están en el repo. Si importan, copiarlas a mano.

## Estado

Terminada y funcionando. Lo hecho hasta el 01/10/2026:

- Contador en vivo, cinta métrica, historia con tramo abierto, cosas tuyas,
  6 polaroids, planes tildables, cierre.
- Modo primavera con botón para alternar, canción propia y flores.
- Portada con música (Puesto / Flores Amarillas según el modo).
- Álbum: subir desde el celular con compresión con techo, ver en grande,
  descargar y borrar con confirmación.
- Próximos hitos, mensajes de los dos y botón "Te extraño" compartido.
- Seis gestos con corazones, incluidos sacudir e inclinar el teléfono.
- Borrado real vía worker de Cloudflare: `tight-water-2041.nachoingaramo.workers.dev`
  (guarda la clave secreta fuera de la página; sólo borra del álbum).
  El mismo worker sirve `/mensajes` y `/extrano`, guardados en un KV atado
  con el nombre de variable `MENSAJES`. Si el KV falta, responde 501 y esas
  secciones no aparecen: la página no se rompe.
- Respaldo diario a las 21:00 por el Programador de tareas de Windows.
- Botón claro/oscuro en la barra (se recuerda en el teléfono, sin vencer).
- App instalable y aviso del día 10 a las 10:00 (24/11/2026). Probado de punta
  a punta en el celular de Ignacio; el primer aviso real es el 10/12/2026.
  Falta que Florencia instale la app y active el aviso.
- El cielo de esa noche (29/11/2026): esa madrugada la Luna menguante al 61 %
  sube por el este, Júpiter se va por el oeste-noroeste a la 1 y la Cruz del
  Sur culmina cerca de las 2. Verificado con pruebas.
- "Abrí cuando…": 7 sobres (29/11/2026). Ignacio dicta los textos y se
  copian tal cual, sin corregir.

## Pendientes

Ninguno bloqueante. Opcionales:

- [ ] Que Florencia instale la app y active el aviso (sólo ella puede).
- Descartado el 24/11/2026: el mapa de lugares. Ignacio lo pensó y prefiere no
  hacerlo, porque sólo fueron a Bariloche. No volver a proponerlo salvo que él
  lo pida.

- [ ] Tildar "Return delete token" en el preset de Cloudinary. Daba el
      borrado de 10 minutos; ya no hace falta porque está el worker.
- [ ] Hay un typo suyo en la historia: "Mi cupleaños y tu regalo".
      Preguntarle antes de tocarlo.
