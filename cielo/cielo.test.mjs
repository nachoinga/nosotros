// Pruebas de los cálculos del cielo.   Correr:  node --test cielo/cielo.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const C = require("./calculos.js");

const cerca = (a, b, tol, msg) =>
  assert.ok(Math.abs(a - b) <= tol, `${msg || ""} esperaba ${b} ± ${tol}, dio ${a}`);
const angulo = (a, b) => { const d = ((a - b) % 360 + 540) % 360 - 180; return Math.abs(d); };
const jd = (iso) => C.diaJuliano(new Date(iso));

test("día juliano de referencia", () => {
  cerca(jd("2000-01-01T12:00:00Z"), 2451545, 1e-6);
});

test("tiempo sidéreo de Greenwich en J2000", () => {
  cerca(C.tiempoSidereoLocal(2451545, 0), 280.46, 0.01);
});

test("momento arma la hora local con su zona", () => {
  assert.equal(C.momento("2026-03-10", "01:00", -3).toISOString(), "2026-03-10T04:00:00.000Z");
  assert.equal(C.momento("2026-03-10", "04:30", -3).toISOString(), "2026-03-10T07:30:00.000Z");
});

test("altura y azimut: una estrella sobre la cabeza y otra que nunca sale", () => {
  const z = C.aHorizontales(100, -31.6, 100, -31.6);
  cerca(z.alt, 90, 1e-6);
  const polar = C.aHorizontales(37.95, 89.26, 0, -31.6); // la estrella polar desde Santa Fe
  assert.ok(polar.alt < -25, "la polar no se ve desde el sur");
  const este = C.aHorizontales(90, 0, 0, 0);            // ecuador, 6 h antes de culminar
  cerca(este.alt, 0, 1e-6); cerca(este.az, 90, 1e-6);
});

test("proyección: cenit al centro, norte arriba, este a la izquierda", () => {
  const c = C.proyectar(90, 0, 100); cerca(c.x, 0, 1e-9); cerca(c.y, 0, 1e-9);
  const n = C.proyectar(0, 0, 100); cerca(n.x, 0, 1e-9); cerca(n.y, -100, 1e-9);
  const e = C.proyectar(0, 90, 100); cerca(e.x, -100, 1e-9); cerca(e.y, 0, 1e-9);
});

test("Sol en el equinoccio de marzo de 2026 (20/03 14:46 UTC)", () => {
  const s = C.posicionSol(jd("2026-03-20T14:46:00Z"));
  cerca(s.dec, 0, 0.1, "declinación");
  assert.ok(angulo(s.ra, 0) < 0.2, "ascensión recta cerca de 0: " + s.ra);
});

test("Luna: llena con el eclipse del 3/3/2026 y cuarto menguante el 11/3", () => {
  const llena = C.posicionLuna(jd("2026-03-03T11:38:00Z"));
  assert.ok(llena.iluminada > 0.97, "llena: " + llena.iluminada);
  const cuarto = C.posicionLuna(jd("2026-03-11T09:38:00Z"));
  cerca(cuarto.iluminada, 0.5, 0.06, "cuarto menguante");
  assert.equal(cuarto.creciente, false);
});

test("Júpiter en Géminis la madrugada del 10/3/2026", () => {
  const j = C.posicionPlaneta("jupiter", jd("2026-03-10T05:00:00Z"));
  assert.ok(j.ra > 6.5 * 15 && j.ra < 7.6 * 15, "ascensión recta " + j.ra / 15 + " h");
  assert.ok(j.dec > 21 && j.dec < 24, "declinación " + j.dec);
});

test("Saturno pegado al Sol en su conjunción (25/3/2026)", () => {
  const t = jd("2026-03-25T12:00:00Z");
  const sa = C.posicionPlaneta("saturno", t), so = C.posicionSol(t);
  const r = Math.PI / 180;
  const sep = Math.acos(Math.sin(sa.dec * r) * Math.sin(so.dec * r) +
    Math.cos(sa.dec * r) * Math.cos(so.dec * r) * Math.cos((sa.ra - so.ra) * r)) / r;
  assert.ok(sep < 5, "separación " + sep);
});

test("esa noche: Júpiter bajo en el oeste a la 1 y la Luna saliendo por el este", () => {
  const lat = -31.63, lon = -60.7;
  const t1 = jd("2026-03-10T04:00:00Z");
  const lst1 = C.tiempoSidereoLocal(t1, lon);
  const j = C.posicionPlaneta("jupiter", t1);
  const hj = C.aHorizontales(j.ra, j.dec, lst1, lat);
  assert.ok(hj.alt > -5 && hj.alt < 20, "Júpiter a la 1: " + hj.alt);
  assert.ok(hj.az > 270 && hj.az < 330, "Júpiter hacia el oeste-noroeste: " + hj.az);
  const t4 = jd("2026-03-10T07:00:00Z");
  const l = C.posicionLuna(t4);
  const hl = C.aHorizontales(l.ra, l.dec, C.tiempoSidereoLocal(t4, lon), lat);
  assert.ok(hl.alt > 0, "la Luna ya salió a las 4: " + hl.alt);
  assert.ok(hl.az > 60 && hl.az < 180, "por el este: " + hl.az);
});
