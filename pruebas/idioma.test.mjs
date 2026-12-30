import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const ctx = {};
vm.runInNewContext(fs.readFileSync(new URL("../web/idioma.js",import.meta.url),"utf8"), ctx);

test("traduce etiquetas completas y conserva texto libre", () => {
  const t = ctx.traductor({"Ver historias de @demo":"View stories by @demo", "Semana":"Week"});
  assert.equal(t(" Semana "), " Week ");
  assert.equal(t("Ver historias de @otra"), "View stories by @otra");
  assert.equal(t("mié, 30 dic."), "Wed, Dec 30");
  assert.equal(t("mar, 4 mar."), "Tue, Mar 4");
  assert.equal(t("31 dic – 6 ene"), "Dec 31 – Jan 6");
  assert.equal(t("falta 1 reel · faltan 3 carruseles"), "1 reel missing · 3 carousels missing");
  assert.equal(t("2 carruseles"), "2 carousels");
  assert.equal(t("Mi Semana de 2 carruseles"), "Mi Semana de 2 carruseles");
});

test("el diccionario publicado funciona completo", () => {
  const dic = JSON.parse(fs.readFileSync(new URL("../web/idioma/en.json", import.meta.url)));
  const t = ctx.traductor(dic);
  for (const [es,en] of Object.entries(dic)) assert.equal(t(es),en,es);
});
