# "Abrí cuando…" — diseño corto

Fecha: 2026-11-29. Estado: aprobado por Ignacio en la conversación.

**Para qué:** sobres con un mensaje de Ignacio para momentos puntuales de
Florencia ("abrí cuando me extrañes", "cuando estés triste"…). Ella elige cuál
abrir según lo que le pase, sobre todo en un mal día.

**Sobres (7):** me extrañes · estés triste · estés feliz · estés aburrida ·
te sientas insegura · quieras saber cuánto te amo · tengas un mal día.

**Enfoques considerados:** (1) carta en grande sobre la página, tipo visor
(elegido: se lee mejor en el celular y se siente como abrir un sobre);
(2) el sobre se despliega dentro de la grilla (más apretado en 390 px).

**Diseño:**
- Sección después de "Cosas tuyas". Grilla de sobres (2 columnas en el celular).
- Tocar un sobre abre la carta en grande con la letra manuscrita; se cierra con
  la X, tocando afuera o con Escape.
- Los abiertos se marcan (tilde en el sello) y se recuerdan en el teléfono
  (`localStorage["sobres-abiertos"]`). Se pueden volver a abrir.
- Todo el texto en `CONFIG.abriCuando`. Un sobre sin texto no aparece; si no
  hay ninguno, la sección no aparece.
- Firma: `abriCuando.firma`; si está vacía, la del cierre (`final.firma`).
- No necesita worker ni nada de afuera: no hay nada que esconder, se abren
  cuando ella quiera.

**Fuera de alcance:** sobres por fecha (eso serían las "cartas del 10"), avisos.

**Lo decidió Claude:** el lugar exacto del sello y la animación; los textos de
encabezado de la sección (quedan en el `CONFIG` para que Ignacio los cambie).
