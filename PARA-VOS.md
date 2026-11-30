# Nuestro 10 de marzo — cómo completarla

Todo se edita en **un solo lugar**: el bloque `CONFIG` que está arriba de todo
en `index.html`. No hace falta tocar nada más.

Abrí `index.html` con el Bloc de notas (o cualquier editor) y buscá `const CONFIG`.

## Cómo funciona el "modo borrador"

Cada cosa sin completar tiene esta línea:

    pendiente: true

Mientras esté ahí, se ve en gris punteado y aparece contada en el panel rosa
de abajo a la derecha, que te dice **cuánto te falta**. Ese panel lo ves solo vos.

Cuando completás algo, **borrá esa línea** y listo.

Al final, cambiá la última línea del bloque:

    modoBorrador: false

Con eso desaparece el panel y también todo lo que hayas dejado sin llenar.
Recién ahí pasale la página.

## Lo que conviene completar

1. **Los nombres** — `nombres: { ella: "", yo: "" }`. Sin esto no aparece la línea de nombres.
2. **La hora del primer mensaje** — si te acordás, cambiá `inicio` de
   `"2026-03-10T00:00:00"` a la hora real. El contador se vuelve exacto.
3. **La historia** — el 10 de marzo ya está. Agregá los otros días.
4. **Cosas tuyas** — seis detalles de ella. Es la sección que más pega.
5. **Las fotos** — metelas en la carpeta `fotos/` y poné el nombre del archivo
   en `src`. Por ejemplo: `src: "fotos/primera-cita.jpg"`.
6. **Los planes** — la lista de cosas para hacer juntos.
7. **El cierre** — el bloque `final`, lo último que lee. Son tres campos:
   `frase` (grande, en cursiva), `texto` (la aclaración, dos renglones) y
   `firma` (manuscrita). Corto a propósito: es un sello, no una carta.
   El número de días que aparece ahí se calcula solo, no lo toques.

## La historia: tres formas de contarla

La sección de historia tiene ahora tres piezas distintas, y ninguna tiene límite
de cantidad.

### 1. `historia` — los bloques con fecha

Los momentos importantes, cada uno con su fecha, título y texto. Para agregar
uno más, copiá y pegá un bloque entero:

    {
      fecha: "2026-04-22",
      titulo: "Título del momento",
      texto: "Lo que pasó ese día."
    },

Podés poner los que quieras. No hay tope.

### 2. `sueltos` — los de una línea

Para todo lo que no da para un bloque entero pero igual querés que esté.
Aparecen abajo de la línea de tiempo, en dos columnas, chiquitos:

    { texto: "Esa vez que nos reímos media hora de nada." },

Ideal para meter veinte o treinta cosas sin que la página se haga eterna.

### 3. `cierre` — el tramo abierto

Este es el que reemplazó a "el día que dijimos que sí". No tiene fecha de final:
arranca en `desde` y llega **hasta hoy**, contando los días solo. Es la forma de
decir "de acá en adelante pasaron un montón de cosas más" sin explicarlas una
por una.

    cierre: {
      desde: "2026-03-18",
      titulo: "Y de ahí en adelante, todo",
      texto: "..."
    },

Cambiá `desde` por la fecha real en que quedó todo claro entre ustedes.
El punto de la línea de tiempo se dibuja como un anillo abierto en vez de
relleno, y el hilo se desvanece abajo, porque la historia sigue.

El texto que tiene ahora lo escribí yo. Cambialo por lo tuyo.

## La canción

**Puesto, de Babasónicos**, ya está subida y andando. Todo se maneja desde el
bloque `musica` del `CONFIG`.

### La portada

Lo primero que ve al abrir el link: una pantalla con la frase y un botón
grande de play. Se edita en `musica > portada`:

    portada: {
      epigrafe: "Antes de empezar",
      frase:    "Esta canción da vueltas en mi cabeza cada vez que pienso en vos.",
      boton:    "Ponele play",
      saltar:   "entrar sin música"
    }

Acá está el truco: **ningún navegador deja que una página empiece a sonar
sola**, hace falta que la persona toque algo primero. La portada convierte
ese requisito en parte de la experiencia — el mismo toque con el que entra
es el que hace arrancar la canción. Así la música empieza junto con la
página, sin un botón suelto colgado por ahí.

Si prefiere entrar en silencio, tiene el "entrar sin música" abajo. En ese
caso el botón flotante queda latiendo para que lo toque cuando quiera.

Si borrás el bloque `portada` entero, la página abre directo y queda solo el
botón flotante.

### Para cambiar la canción

Poné el mp3 nuevo en `musica/`, escribí el nombre del archivo en `archivo` y
cambiá `titulo` y `artista`. Si el archivo no existe, ni la portada ni el
botón aparecen: la página nunca se ve rota.

**Detalle del iPhone:** si tiene puesto el switch de silencio, no se escucha
aunque le dé play.

## El modo primavera

**Arriba, en la barra, hay un botón para alternar rosa ⇄ primavera.** Ella lo
toca y cambia todo en el momento, sin recargar: colores, flores, la sección,
y hasta la canción (si estaba sonando una, sigue con la otra). Lo que elija
se recuerda **solo por ese día**; al día siguiente la página vuelve a
arrancar como diga el `CONFIG`.

`primavera` en el `CONFIG` decide cómo arranca cada día:

- `true` → la página entera se pone amarilla (dos amarillos: uno claro y uno
  color miel), aparece un jardín de flores de fondo, y arriba del contador
  sale la sección "Nuestra primera primavera juntos" con el botón
  **Feliz primavera**. Al tocarlo brota una flor y llueven pétalos.
- `false` → vuelven los rosas de siempre, tal cual estaban.
- `"auto"` → se enciende sola cada 21 de septiembre y se apaga al día
  siguiente. El año que viene florece de nuevo sin que toques nada, y el
  título pasa solo a "Nuestra **segunda** primavera juntos".

Los textos están en `primaveraTexto`. El título no se escribe: se calcula
contando cuántos 21 de septiembre pasaron desde el 10 de marzo de 2026.

Qué puede hacer ella en primavera:

- **Feliz primavera** hace brotar la flor grande. Después el botón pasa a
  **Plantá otra** y cada toque suma una flor más chica al cantero, hasta 14.
  Ahí dice "Ya es un jardín".
- **Tocar en cualquier lado de la página** planta una flor justo ahí, con un
  pop. Abajo de la sección se lleva la cuenta: "Plantaste N flores hoy".
- La portada de hoy dice otra frase (`primaveraMusica > frase`): "Hoy es un
  día especial, y esta canción te la dedico a vos." Al apagar la primavera
  vuelve la de siempre.

Mientras está encendido suena **Flores Amarillas** (bloque `primaveraMusica`)
en vez de Puesto. Al apagarlo vuelve Puesto sola, no hay que tocar nada.

Está en `"auto"`: hoy 21 de septiembre arranca en primavera, mañana arranca
en rosa, y el 21 de septiembre del año que viene florece de nuevo sola. El
botón de arriba queda siempre disponible para encenderla cualquier día.

## Claro y oscuro

Al lado del botón de primavera hay un botoncito redondo con una luna (o un
sol, si está en oscuro). Con eso ella elige cómo verla y **queda recordado en
su teléfono**, no vence. Si nunca lo toca, la página sigue el modo que tenga
el celular. No hay nada que configurar en el `CONFIG`.

## El cielo de esa noche

Después de la historia hay un círculo con **el cielo de Santa Fe la madrugada
del 10 de marzo de 2026**, de la 1 a las 4, mientras se hablaban. Se calcula
solo: están las estrellas que se ven a simple vista, las constelaciones, la
Luna (menguante, al 61 %, subiendo por el este) y Júpiter yéndose por el oeste.

- Ella mueve la barrita y el cielo gira; abajo dice "2:47, todavía hablando".
- El botón de play hace pasar toda la noche en 9 segundos.
- Tocando una estrella brillante, la Luna o Júpiter aparece el nombre.
- Está dibujado como si estuvieras acostado mirando para arriba: el norte
  arriba y el **este a la izquierda** (al revés que un mapa, a propósito).

Se edita en `cielo` del `CONFIG`: los textos, la frase de la hora (`{hora}`
se reemplaza sola), y si algún día querés otra noche, la fecha, las horas y el
lugar (por ejemplo Bariloche: `lat: -41.13, lon: -71.31`).

## Abrí cuando…

Siete sobres después de "Cosas tuyas": abrí cuando me extrañes, estés triste,
estés feliz, estés aburrida, te sientas insegura, quieras saber cuánto te amo
y tengas un mal día. Ella toca uno y se abre tu carta en grande, con letra
manuscrita y tu firma. Los que ya abrió quedan marcados con un tilde (se
recuerda en su teléfono), y los puede volver a abrir cuando quiera.

Se edita en `abriCuando` del `CONFIG`:

    { cuando: "me extrañes", texto: "Tu carta acá." },

- **Mientras `texto` esté vacío, ese sobre no aparece.** Así los podés ir
  completando de a uno sin que se vea nada a medias.
- Podés agregar más sobres copiando una línea, o cambiar el título de la
  sección (`titulo`, `texto`).
- La firma es la del cierre ("Con todo mi amor, tu Cosota"). Si querés otra
  sólo para las cartas, escribila en `firma`.

## Llevarla en el celu y el aviso del día 10

Hay una tarjeta antes del cierre rosa, "Llevala en el celu":

- **Instalarla.** En Android sale un botón "Instalar". En iPhone se hace a mano:
  tocar el botón Compartir y después "Agregar a inicio". Queda con su ícono y
  abre sin la barra del navegador. Los textos están en `nube > app`.
- **Activar el aviso.** Ya instalada, la tarjeta cambia a "El aviso del día 10"
  con un botón. Se toca una vez y se acepta el permiso. Desde ese momento, **el
  día 10 de cada mes a las 10 de la mañana** el celular muestra "+1 mes juntos".
  Los textos de ella y los tuyos están en `nube > aviso` (`ella` y `yo`); `{n}`
  se reemplaza solo por los meses. El tuyo ya está activado. **El de ella falta:**
  tiene que instalar la app y tocar el botón desde su celular.
- **En iPhone** el aviso sólo anda con la app instalada (iOS 16.4 o más nuevo).
  Si el celular tiene el switch de silencio, igual aparece la notificación.
- **Si cambiás el texto** del aviso, se actualiza solo en cuanto abran la app.
- **Si cambiás de celular**, hay que volver a activarlo ahí.
- **Si no le llega:** mirá que la app esté instalada y el permiso aceptado en los
  ajustes del celular. Los teléfonos a veces demoran un aviso unos minutos.
- **Para probarlo** hay que programar un disparo a mano en Cloudflare (ver
  `worker/LEEME.md`), y acordate de devolverlo al día 10 después.

## Lo que ella puede hacer en la página

- **Tocar una foto** y verla en grande, con el pie de foto. Se pasa de una a
  otra con las flechas, deslizando el dedo, o con las teclas ← →. Se cierra
  con la X o con Escape.
- **Tachar los planes.** Cada cosa de "Lo que falta hacer" se puede marcar y
  se tacha, con una barrita arriba que muestra cuántas van. Lo que marque
  queda guardado en su teléfono, así que lo ve igual cuando vuelve.
  El estado inicial sale del `hecho: true/false` del `CONFIG`.
- **Tocar en cualquier lado** y que suban corazones desde ahí.
- En la historia, cada momento muestra **qué número de día de lo nuestro
  fue**: el primer mensaje es el día 1, la primera vez que se juntaron el
  día 9. Se calcula solo.

## El álbum

Las 6 polaroids de "Momentos" son los destacados y siguen saliendo del
`CONFIG`. Aparte está **Nuestro álbum**, que se abre a pantalla completa con
todas las fotos en miniatura. Ahí adentro está el botón para subir.

Todo se maneja desde `nube` en el `CONFIG`:

- `cloudName`, `preset`, `etiqueta` → la conexión con Cloudinary.
- `album` → los textos de la sección.
- `foto` → cuánto se achican antes de subir (lado máximo, peso máximo y
  calidad). No importa que un celular saque mejores fotos que el otro: al
  servidor siempre llega lo mismo.
- `borrarUrl` → para poder borrar cualquier foto cuando sea (ver abajo).

### Borrar fotos

Cloudinary no deja borrar desde una página web sin la clave secreta, y esa
clave no puede estar en el código porque la página es pública. Hay dos
formas:

1. **Deshacer, hasta 10 minutos después de subirla.** Gratis. Solo hay que
   tildar "Return delete token" en el preset (Settings > Upload > tu preset >
   Advanced). Con eso, la crucecita aparece en las fotos recién subidas.
2. **Borrar cualquier foto, cuando sea.** Necesita un ayudante chiquito que
   guarde la clave fuera de la página. Cuando lo tengas, pegá su dirección
   en `borrarUrl` y la crucecita aparece en todas.

En los dos casos pregunta "¿Seguro que la querés borrar?" antes de hacer nada.

## Lo que viene (los hitos)

El bloque `hitos` del `CONFIG`. Cada uno puede ser:

    { titulo: "Tu cumpleaños", fecha: "2026-08-11", repite: "anual" }
    { titulo: "Nuestro primer año", fecha: "2027-03-10", repite: false }
    { titulo: "Día 500", dias: 500 }

Se ordenan solos por cercanía y muestran los cinco más próximos. Los que
tienen `repite: "anual"` saltan al año que viene cuando pasan; el resto
desaparece. El día que toca dice "es hoy".

## Los mensajes y el "te extraño"

Los dos están en la sección "De los dos" y necesitan el worker con el KV
(ver `worker/LEEME.md`). Si falta, no aparecen y no se rompe nada.

- **Mensajes:** eligen quién escribe y queda guardado para los dos. Se
  guardan los últimos 300.
- **Te extraño:** un contador compartido. Lo aprieta uno y el otro ve el
  número subir desde su teléfono. Se actualiza solo cada vez que vuelve a la
  página.

Los textos salen de `nube.mensajes` y `nube.extrano`. Los nombres, de
`nube.quienes`, que es la misma lista que usan las fotos.

## Los gestos

Nada que configurar, andan solos en modo rosa:

- **Tocar** la pantalla suelta corazones.
- **Mantener el dedo** infla uno grande que sale volando al soltar.
- **Arrastrar** deja un rastro, incluso mientras scrollea.
- Cada tanto **sube un corazón flotando**: si lo tocás, explota.
- **Sacudir el teléfono** larga una lluvia.
- **Inclinar el teléfono** manda todos los corazones para ese lado.

Los dos últimos solo andan en celular, y la primera vez el teléfono va a
pedir permiso para usar los sensores. Si no responde, cerrá la pestaña y
abrila de nuevo.

## Para verla

Doble click en `index.html`. Se abre en el navegador.

El contador arranca el 10 de marzo de 2026 y sube solo: si ella entra la semana
que viene, el número va a ser más grande. Los títulos también se actualizan
solos ("Cinco meses" → "Seis meses" → "Siete meses"), así que la página sigue
sirviendo el año que viene sin que la toques.
