import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { abrirBase, borrador, conFechas, servidor } from "../server.mjs";

const caja = fs.mkdtempSync(path.join(os.tmpdir(), "agencia-prueba-"));
let n = 0;
const nueva = (inicio = {}) => { const f = path.join(caja, `${++n}.json`); fs.writeFileSync(f, JSON.stringify(inicio)); return [abrirBase(f), f]; };
async function con(op, fn, inicio) {
  const [base, f] = nueva(inicio), s = servidor(base, op);
  await new Promise(r => s.listen(0, "127.0.0.1", r));
  const u = `http://127.0.0.1:${s.address().port}`;
  const mandar = (ruta, x, h = {}) => fetch(u + ruta, { method: "POST", headers: { "content-type": "application/json", "x-agencia": "1", ...h }, body: JSON.stringify(x) });
  try { await fn({ u, base, f, mandar, puerto: s.address().port }); } finally { s.closeAllConnections(); s.close(); }
}
test.after(() => fs.rmSync(caja, { recursive: true, force: true }));

test("las fechas del ejemplo se cuentan desde hoy, también en el nombre", () => {
  const x = conFechas({ historias: { "cafe-+0": { fecha: "+0" }, b: { fecha: "+3", t: "+3 ideas" } } }, new Date(2026, 11, 30));
  assert.deepEqual(x, { historias: { "cafe-2026-12-30": { fecha: "2026-12-30" }, b: { fecha: "2027-01-02", t: "+3 ideas" } } });
});
test("guarda, mezcla, borra y queda en el archivo", () => con({}, async ({ mandar, f }) => {
  await mandar("/api/guardar", { col: "piezas", id: "a", op: "set", valor: { t: 1, e: "idea" } });
  await mandar("/api/guardar", { col: "piezas", id: "a", op: "update", valor: { e: "listo" } });
  assert.deepEqual(JSON.parse(fs.readFileSync(f)).piezas.a, { t: 1, e: "listo" });
  await mandar("/api/guardar", { col: "piezas", id: "a", op: "delete" });
  assert.deepEqual(JSON.parse(fs.readFileSync(f)).piezas, {});
}));
test("dos cambios a la vez: el segundo se entera", () => con({}, async ({ mandar }) => {
  const r = await (await mandar("/api/guardar", { col: "piezas", id: "a", op: "set", valor: { t: 1 } })).json();
  assert.equal((await mandar("/api/guardar", { col: "piezas", id: "a", op: "update", valor: { t: 2 }, si: r.v })).status, 200);
  assert.equal((await mandar("/api/guardar", { col: "piezas", id: "a", op: "update", valor: { t: 3 }, si: r.v })).status, 409);
}));
test("no actualiza lo que no existe ni acepta nombres raros", () => con({}, async ({ mandar }) => {
  for (const x of [{ col: "piezas", id: "no", op: "update", valor: {} }, { col: "__proto__", id: "a", op: "set", valor: {} }, { col: "piezas", id: "../a", op: "set", valor: {} }, { col: "piezas", id: "a", op: "set", valor: [] }, { col: "piezas", id: "a", op: "otra", valor: {} }])
    assert.equal((await mandar("/api/guardar", x)).status, 400, JSON.stringify(x));
  assert.equal({}.polluted, undefined);
}));
test("otra web no puede escribir", () => con({}, async ({ u, mandar }) => {
  assert.equal((await mandar("/api/guardar", { col: "a", id: "b", op: "set", valor: {} }, { origin: "https://malo.example" })).status, 403);
  assert.equal((await fetch(u + "/api/guardar", { method: "POST", body: "{}" })).status, 403);
}));
test("otro dominio que apunte a tu PC no entra", () => con({}, async ({ puerto }) => {
  const r = await new Promise(ok => http.get({ port: puerto, host: "127.0.0.1", path: "/api/todo", headers: { host: "malo.example" } }, ok));
  assert.equal(r.statusCode, 403);
  r.resume();
}));
test("no sirve archivos de fuera ni tu base", () => con({}, async ({ puerto }) => {
  for (const ruta of ["/../server.mjs", "/%2e%2e/server.mjs", "/..%5cserver.mjs", "/datos/mio.json", "/carruseles/../server.mjs", "/carruseles/%2e%2e/package.json"]) {
    const r = await new Promise(ok => http.get({ port: puerto, host: "127.0.0.1", path: ruta }, ok));
    assert.equal(r.statusCode, 404, ruta);
    r.resume();
  }
}));
test("la página abre con los datos de la llamada adentro", () => con({}, async ({ u }) => {
  const t = await (await fetch(u + "/")).text(), j = t.match(/<script id="closing-data"[^>]*>([\s\S]*?)<\/script>/)[1];
  assert.ok(JSON.parse(j).marcas);
  for (const r of ["/config.js", "/claude-local.js", "/carruseles/laminas.js", "/carruseles/marcas.js", "/agencia/agencia.css", "/agencia/datos/clases.json"]) assert.equal((await fetch(u + r)).status, 200, r);
}));
test("la IA recibe el pedido y, si no hay, no se ofrece", async () => {
  await con({ ia: true, responder: async e => "eco: " + e }, async ({ mandar }) => assert.deepEqual(await (await mandar("/api/ia", { entrada: "hola" })).json(), { texto: "eco: hola" }));
  await con({}, async ({ mandar }) => assert.equal((await mandar("/api/ia", { entrada: "hola" })).status, 404));
});
test("los cambios llegan a las otras ventanas", () => con({}, async ({ u, mandar }) => {
  const r = await fetch(u + "/api/cambios"), l = r.body.getReader(), t = new TextDecoder();
  await l.read();
  await mandar("/api/guardar", { col: "piezas", id: "z", op: "set", valor: { t: "nueva" } });
  assert.match(t.decode((await l.read()).value), /"id":"z".*nueva/);
  await l.cancel();
}));
test("lo que escribe un agente entra como borrador y no pisa nada", () => con({}, async ({ mandar, base }) => {
  const x = { marca: "cafe", titulo: "a", gancho: "b", ganchoTexto: "c", formato: "carrusel", fecha: "2027-01-11", estado: "aprobado" };
  const p = borrador(x, "piezas/uno.json");
  assert.equal((await mandar("/api/guardar", p)).status, 200);
  assert.deepEqual([base.datos.piezas.uno.estado, base.datos.piezas.uno.formato, base.datos.piezas.uno.banco], ["listo", "Carrusel", "cafe"]);
  assert.equal((await mandar("/api/guardar", p)).status, 409);
  assert.throws(() => borrador({ titulo: "a" }, "x.json"), /marca, gancho.*fecha/);
}));

test("el idioma cambia los recursos y conserva la base", () => con({lang:"en"}, async ({u,f}) => {
  const antes = fs.readFileSync(f);
  for (const lang of ["en","es"]) {
    const get = ruta => fetch(u+ruta, lang === "es" ? {headers:{cookie:"agencia_lang=es"}} : {}).then(r => r.text());
    assert.ok((await get("/")).includes(`<html lang="${lang}">`));
    const suf = lang === "en" ? ".en" : "";
    assert.equal(await get("/config.js"), fs.readFileSync(new URL(`../web/config${suf}.js`, import.meta.url),"utf8"));
    assert.equal(JSON.parse(await get("/api/todo")).datos.piezas.a.t, "Semana");
  }
  assert.deepEqual(fs.readFileSync(f), antes);
}, {piezas:{a:{t:"Semana"}}}));

test("al guardar por primera vez se conserva el ejemplo elegido", () => con({
  lang:"es", ejemplo:() => nueva({piezas:{a:{t:"Week"}}})[0]
}, async ({u,mandar}) => {
  const headers = {cookie:"agencia_lang=en"};
  assert.equal((await mandar("/api/guardar", {col:"piezas", id:"a", op:"update", valor:{x:1}}, headers)).status, 200);
  assert.deepEqual((await (await fetch(u+"/api/todo")).json()).datos.piezas.a, {t:"Week",x:1});
}));
