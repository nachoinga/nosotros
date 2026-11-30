# Arma cielo/datos.js a partir de los datos de d3-celestial
# (https://github.com/ofrohn/d3-celestial, licencia BSD-3-Clause, Olaf Frohn).
#
# Uso (una sola vez; el resultado se guarda en el repo):
#   python -I cielo/preparar.py <carpeta con stars.6.json y constellations.lines.json>
#
# Se queda con las estrellas visibles a simple vista (magnitud <= 4.6) y con
# las líneas de todas las constelaciones. Los nombres en castellano van acá.
import json, math, os, sys

MAG_MAX = 4.6

# Estrellas con nombre (número Hipparcos -> nombre en castellano)
NOMBRES = {
    32349: "Sirio", 30438: "Canopus", 71683: "Alfa Centauri", 69673: "Arturo",
    24436: "Rigel", 37279: "Proción", 27989: "Betelgeuse", 7588: "Achernar",
    68702: "Hadar", 60718: "Acrux", 61084: "Gacrux", 62434: "Mimosa",
    80763: "Antares", 65474: "Espiga", 37826: "Pólux", 36850: "Cástor",
    49669: "Régulo", 21421: "Aldebarán", 113368: "Fomalhaut", 24608: "Capella",
    25336: "Bellatrix", 45238: "Miaplacidus", 39953: "Naos", 41037: "Avior",
}

# Constelaciones con nombre en castellano (se rotulan si están arriba)
CONSTELACIONES = {
    "Ori": "Orión", "CMa": "Can Mayor", "Cru": "Cruz del Sur", "Sco": "Escorpio",
    "Leo": "Leo", "Vir": "Virgo", "Cen": "Centauro", "Gem": "Géminis",
    "Car": "Quilla", "Hya": "Hidra", "Boo": "Boyero", "Tau": "Tauro",
    "Crv": "Cuervo", "Lib": "Libra", "Sgr": "Sagitario", "Vel": "Vela",
}


def r2(x):
    return round(x, 2)


def ra360(ra):
    return ra + 360 if ra < 0 else ra


def centro(segmentos):
    """Promedio de los vértices como vectores (evita el salto de 0/360 en RA)."""
    x = y = z = 0.0
    for seg in segmentos:
        for ra, dec in seg:
            a, d = math.radians(ra), math.radians(dec)
            x += math.cos(d) * math.cos(a); y += math.cos(d) * math.sin(a); z += math.sin(d)
    ra = math.degrees(math.atan2(y, x)) % 360
    dec = math.degrees(math.atan2(z, math.hypot(x, y)))
    return [r2(ra), r2(dec)]


def main(carpeta):
    est = json.load(open(os.path.join(carpeta, "stars.6.json"), encoding="utf-8"))
    lin = json.load(open(os.path.join(carpeta, "constellations.lines.json"), encoding="utf-8"))

    estrellas, destacadas = [], []
    for f in est["features"]:
        mag = f["properties"]["mag"]
        ra, dec = f["geometry"]["coordinates"]
        if f["id"] in NOMBRES:
            destacadas.append([NOMBRES[f["id"]], r2(ra360(ra)), r2(dec)])
        if mag is None or mag > MAG_MAX:
            continue
        try:
            bv = float(f["properties"].get("bv") or 0.6)
        except ValueError:
            bv = 0.6
        estrellas.extend([r2(ra360(ra)), r2(dec), r2(mag), r2(bv)])

    lineas, rotulos = [], []
    for f in lin["features"]:
        segs = [[[r2(ra360(ra)), r2(dec)] for ra, dec in seg] for seg in f["geometry"]["coordinates"]]
        for seg in segs:
            lineas.append([c for punto in seg for c in punto])
        if f["id"] in CONSTELACIONES:
            rotulos.append([CONSTELACIONES[f["id"]]] + centro(segs))

    faltan = set(NOMBRES.values()) - {d[0] for d in destacadas}
    if faltan:
        sys.exit("No encontré: " + ", ".join(sorted(faltan)))

    datos = {"estrellas": estrellas, "destacadas": destacadas, "lineas": lineas, "rotulos": rotulos}
    js = ("/* Datos del cielo. GENERADO por cielo/preparar.py: no editar a mano.\n"
          "   Estrellas hasta magnitud %s y líneas de constelaciones de d3-celestial\n"
          "   (https://github.com/ofrohn/d3-celestial), (c) Olaf Frohn, licencia BSD-3-Clause.\n"
          "   estrellas: [ra, dec, magnitud, B-V] de corrido, en grados (J2000).\n"
          "   lineas: cada trazo es [ra, dec, ra, dec, ...]. */\n"
          "(function (raiz) {\n  var datos = %s;\n"
          "  if (typeof module !== \"undefined\" && module.exports) module.exports = datos;\n"
          "  else raiz.CieloDatos = datos;\n"
          "})(typeof self !== \"undefined\" ? self : this);\n") % (MAG_MAX, json.dumps(datos, ensure_ascii=False, separators=(",", ":")))
    destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), "datos.js")
    open(destino, "w", encoding="utf-8", newline="\n").write(js)
    print("estrellas:", len(estrellas) // 4, "| trazos:", len(lineas), "| destacadas:", len(destacadas),
          "| rótulos:", len(rotulos), "| bytes:", len(js.encode("utf-8")))


if __name__ == "__main__":
    main(sys.argv[1])
