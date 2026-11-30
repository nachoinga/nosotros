/* Cálculos del cielo: dónde estaba cada cosa a una hora y en un lugar.
   Lógica pura (sin DOM): la usa index.html y las pruebas de Node
   (cielo/cielo.test.mjs). Todos los ángulos en grados.

   Precisión: Sol y Luna con las fórmulas de baja precisión del Astronomical
   Almanac (~0,3°); planetas con los elementos orbitales aproximados de JPL
   (válidos 1800–2050). Las estrellas no se corrigen por precesión (~0,35° en
   2026): a este tamaño no se nota. */
(function (raiz) {
  "use strict";

  var RAD = Math.PI / 180;
  var sen = function (g) { return Math.sin(g * RAD); };
  var cos = function (g) { return Math.cos(g * RAD); };
  var norm = function (g) { return ((g % 360) + 360) % 360; };

  function diaJuliano(fecha) {
    return fecha.getTime() / 864e5 + 2440587.5;
  }

  /* "2026-03-10", "01:00", -3  ->  Date en UTC */
  function momento(fecha, hora, zona) {
    var f = fecha.split("-").map(Number), h = hora.split(":").map(Number);
    return new Date(Date.UTC(f[0], f[1] - 1, f[2], h[0] - zona, h[1] || 0));
  }

  /* tiempo sidéreo local (grados), con la longitud positiva al este */
  function tiempoSidereoLocal(jd, lon) {
    var d = jd - 2451545, T = d / 36525;
    return norm(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T - T * T * T / 38710000 + lon);
  }

  /* ascensión recta y declinación -> altura y azimut (desde el norte, por el este) */
  function aHorizontales(ra, dec, lst, lat) {
    var H = lst - ra;
    var alt = Math.asin(sen(dec) * sen(lat) + cos(dec) * cos(lat) * cos(H)) / RAD;
    var az = Math.atan2(-cos(dec) * sen(H), sen(dec) * cos(lat) - cos(dec) * sen(lat) * cos(H)) / RAD;
    return { alt: alt, az: norm(az) };
  }

  /* al plano del dibujo: cenit al centro, horizonte en el borde, norte arriba
     y este a la izquierda (como mirando para arriba) */
  function proyectar(alt, az, radio) {
    var r = radio * (90 - alt) / 90;
    return { x: -r * sen(az), y: -r * cos(az) };
  }

  function eclipticaAEcuatorial(lon, lat, eps) {
    var ra = Math.atan2(sen(lon) * cos(eps) - Math.tan(lat * RAD) * sen(eps), cos(lon)) / RAD;
    var dec = Math.asin(sen(lat) * cos(eps) + cos(lat) * sen(eps) * sen(lon)) / RAD;
    return { ra: norm(ra), dec: dec };
  }

  function posicionSol(jd) {
    var n = jd - 2451545;
    var L = norm(280.460 + 0.9856474 * n), g = norm(357.528 + 0.9856003 * n);
    var lon = norm(L + 1.915 * sen(g) + 0.020 * sen(2 * g));
    var eps = 23.439 - 0.0000004 * n;
    var e = eclipticaAEcuatorial(lon, 0, eps);
    return { ra: e.ra, dec: e.dec, lon: lon };
  }

  function posicionLuna(jd) {
    var T = (jd - 2451545) / 36525;
    var lon = norm(218.32 + 481267.881 * T
      + 6.29 * sen(135.0 + 477198.87 * T) - 1.27 * sen(259.3 - 413335.36 * T)
      + 0.66 * sen(235.7 + 890534.22 * T) + 0.21 * sen(269.9 + 954397.74 * T)
      - 0.19 * sen(357.5 + 35999.05 * T) - 0.11 * sen(186.5 + 966404.03 * T));
    var lat = 5.13 * sen(93.3 + 483202.02 * T) + 0.28 * sen(228.2 + 960400.89 * T)
      - 0.28 * sen(318.3 + 6003.15 * T) - 0.17 * sen(217.6 - 407332.21 * T);
    var paralaje = 0.9508 + 0.0518 * cos(135.0 + 477198.87 * T) + 0.0095 * cos(259.3 - 413335.36 * T)
      + 0.0078 * cos(235.7 + 890534.22 * T) + 0.0028 * cos(269.9 + 954397.74 * T);
    var eps = 23.439 - 0.0000004 * (jd - 2451545);
    var e = eclipticaAEcuatorial(lon, lat, eps);
    var sol = posicionSol(jd);
    var elong = norm(lon - sol.lon);
    var cosPsi = cos(lat) * cos(elong);
    return {
      ra: e.ra, dec: e.dec, lon: lon, lat: lat, paralaje: paralaje,
      iluminada: (1 - cosPsi) / 2,      /* 0 = nueva, 1 = llena */
      creciente: elong < 180
    };
  }

  /* elementos orbitales aproximados de JPL: [valor en J2000, cambio por siglo]
     a (UA), e, I, L, longitud del perihelio, longitud del nodo */
  var ELEMENTOS = {
    mercurio: [[0.38709927, 0.00000037], [0.20563593, 0.00001906], [7.00497902, -0.00594749],
      [252.25032350, 149472.67411175], [77.45779628, 0.16047689], [48.33076593, -0.12534081]],
    venus: [[0.72333566, 0.00000390], [0.00677672, -0.00004107], [3.39467605, -0.00078890],
      [181.97909950, 58517.81538729], [131.60246718, 0.00268329], [76.67984255, -0.27769418]],
    tierra: [[1.00000261, 0.00000562], [0.01671123, -0.00004392], [-0.00001531, -0.01294668],
      [100.46457166, 35999.37244981], [102.93768193, 0.32327364], [0, 0]],
    marte: [[1.52371034, 0.00001847], [0.09339410, 0.00007882], [1.84969142, -0.00813131],
      [-4.55343205, 19140.30268499], [-23.94362959, 0.44441088], [49.55953891, -0.29257343]],
    jupiter: [[5.20288700, -0.00011607], [0.04838624, -0.00013253], [1.30439695, -0.00183714],
      [34.39644051, 3034.74612775], [14.72847983, 0.21252668], [100.47390909, 0.20469106]],
    saturno: [[9.53667594, -0.00125060], [0.05386179, -0.00050991], [2.48599187, 0.00193609],
      [49.95424423, 1222.49362201], [92.59887831, -0.41897216], [113.66242448, -0.28867794]]
  };

  function heliocentrico(nombre, T) {
    var el = ELEMENTOS[nombre].map(function (p) { return p[0] + p[1] * T; });
    var a = el[0], e = el[1], I = el[2], L = el[3], varpi = el[4], Om = el[5];
    var w = varpi - Om, M = norm(L - varpi);
    var E = M + (e / RAD) * sen(M);
    for (var i = 0; i < 8; i++) {
      E = E - (E - (e / RAD) * sen(E) - M) / (1 - e * cos(E));
    }
    var xp = a * (cos(E) - e), yp = a * Math.sqrt(1 - e * e) * sen(E);
    return {
      x: (cos(w) * cos(Om) - sen(w) * sen(Om) * cos(I)) * xp + (-sen(w) * cos(Om) - cos(w) * sen(Om) * cos(I)) * yp,
      y: (cos(w) * sen(Om) + sen(w) * cos(Om) * cos(I)) * xp + (-sen(w) * sen(Om) + cos(w) * cos(Om) * cos(I)) * yp,
      z: (sen(w) * sen(I)) * xp + (cos(w) * sen(I)) * yp
    };
  }

  function posicionPlaneta(nombre, jd) {
    var T = (jd - 2451545) / 36525;
    var p = heliocentrico(nombre, T), t = heliocentrico("tierra", T);
    var x = p.x - t.x, y = p.y - t.y, z = p.z - t.z;
    var eps = 23.43928;
    var ye = y * cos(eps) - z * sen(eps), ze = y * sen(eps) + z * cos(eps);
    return {
      ra: norm(Math.atan2(ye, x) / RAD),
      dec: Math.atan2(ze, Math.hypot(x, ye)) / RAD,
      distancia: Math.sqrt(x * x + y * y + z * z)
    };
  }

  var api = {
    diaJuliano: diaJuliano, momento: momento, tiempoSidereoLocal: tiempoSidereoLocal,
    aHorizontales: aHorizontales, proyectar: proyectar, posicionSol: posicionSol,
    posicionLuna: posicionLuna, posicionPlaneta: posicionPlaneta,
    PLANETAS: ["mercurio", "venus", "marte", "jupiter", "saturno"]
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.CieloCalc = api;
})(typeof self !== "undefined" ? self : this);
