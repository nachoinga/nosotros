# El cielo de esa noche — diseño corto

Fecha: 2026-11-29. Estado: aprobado por Ignacio en la conversación ("bajalos y seguí").

**Para qué:** mostrar el cielo de Santa Fe la madrugada del 10 de marzo de 2026,
cuando Florencia e Ignacio se hablaron por primera vez en una joda, más o menos
de la 1 a las 4.

**Qué se ve:** un círculo con el cielo tal como se veía (cenit al centro,
horizonte en el borde, norte arriba y este a la izquierda, como mirando para
arriba), con las estrellas visibles a simple vista, las líneas de las
constelaciones, la Luna con su fase y los planetas que estuvieran arriba.
Un **deslizador de 1:00 a 4:00** hace girar el cielo; abajo dice la hora.
Tocar cerca de una estrella conocida o un planeta muestra su nombre.

**Enfoques considerados:**
1. Calcular en la página con un catálogo incluido (elegido): único que permite
   el deslizador; fecha, hora y lugar quedan en el `CONFIG`.
2. Imagen fija calculada una vez: más liviana, sin deslizador.
3. Servicio externo de mapas de estrellas: descartado (estilo ajeno, dependencia).

**Datos:** d3-celestial (Olaf Frohn, BSD-3-Clause): estrellas hasta magnitud
4,6 (1.018) y líneas de las 89 constelaciones. `cielo/preparar.py` genera
`cielo/datos.js`; no se edita a mano. Nombres de estrellas y constelaciones en
castellano, puestos a mano en `preparar.py`.

**Cálculos (`cielo/calculos.js`, lógica pura con pruebas):** tiempo sidéreo,
paso a altura/azimut, Sol y Luna de baja precisión (Astronomical Almanac,
~0,3°), planetas con los elementos aproximados de JPL. No se corrige la
precesión de las estrellas (~0,35°, invisible a este tamaño).

**Aspecto:** la sección es siempre de noche (fondo oscuro propio), en rosa,
primavera, claro u oscuro. Va después de la historia.

**Contenido en el `CONFIG.cielo`:** textos, lugar (lat/lon), fecha, horas de
inicio y fin, zona horaria, y la frase de la hora.

**Lo decidió Claude:** la ciudad (Santa Fe capital), el lugar de la sección,
los textos de ejemplo (Ignacio los cambia), qué constelaciones llevan nombre.
