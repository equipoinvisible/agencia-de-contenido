/* Agencia de contenido, en tu computadora.
     node server.mjs            la abre en http://127.0.0.1:4173 (la primera vez, con las marcas de ejemplo)
     node server.mjs --nuevo    guarda una copia de lo que tienes y empieza con la base vacía
     node server.mjs --sumar piezas/a.json    con la app abierta, le suma piezas escritas por un agente, como borrador
   Sin dependencias. Escucha solo en tu PC: nadie más de tu red puede entrar. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
const NOMBRE = /^(?!__proto__$|constructor$|prototype$)[\p{L}\p{N}_.+-]{1,120}$/u;
const TOPE = 6 * 1024 * 1024;

export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/* En el ejemplo las fechas van como "+3" (dentro de 3 días), para que siempre se vea al día. */
export function conFechas(x, hoy = new Date()) {
  const dia = n => iso(new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + Number(n)));
  if (Array.isArray(x)) return x.map(y => conFechas(y, hoy));
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k.replace(/\+(\d{1,3})$/, (_, n) => dia(n)), conFechas(v, hoy)]));
  return typeof x === "string" && /^\+\d{1,3}$/.test(x) ? dia(x.slice(1)) : x;
}

export function abrirBase(archivo, ejemplo) {
  const leer = f => JSON.parse(fs.readFileSync(f, "utf8"));
  const datos = fs.existsSync(archivo) ? leer(archivo) : ejemplo ? conFechas(leer(ejemplo)) : {};
  const versiones = {}, oyentes = new Set();
  for (const [c, docs] of Object.entries(datos)) for (const id of Object.keys(docs)) versiones[c + "/" + id] = 1;
  const guardar = () => {
    fs.mkdirSync(path.dirname(archivo), { recursive: true });
    fs.writeFileSync(archivo + ".tmp", JSON.stringify(datos, null, 1));
    fs.renameSync(archivo + ".tmp", archivo); // Entero o nada: si se corta la luz, queda el anterior.
  };
  return {
    datos, versiones, oyentes, guardar,
    escribir({ col, id, op, valor, si }) {
      const error = (code, m) => { throw Object.assign(new Error(m), { code }); };
      if (!NOMBRE.test(col ?? "") || !NOMBRE.test(id ?? "")) error("invalid", "Ese nombre no sirve.");
      if (op !== "delete" && (!valor || typeof valor !== "object" || Array.isArray(valor))) error("invalid", "Falta el contenido.");
      const clave = col + "/" + id, antes = Object.hasOwn(datos, col) && Object.hasOwn(datos[col], id) ? datos[col][id] : undefined;
      if (si !== undefined && si !== (versiones[clave] || 0)) error("conflict", "Alguien lo cambió antes que tú.");
      if (op === "update" && antes === undefined) error("not_found", "Ese documento ya no existe.");
      if (op === "set") (datos[col] ||= {})[id] = valor;
      else if (op === "update") datos[col][id] = { ...antes, ...valor };
      else if (op === "delete") { if (datos[col]) delete datos[col][id]; }
      else error("invalid", "Operación desconocida.");
      versiones[clave] = (versiones[clave] || 0) + 1;
      guardar();
      const cambio = { col, id, valor: datos[col]?.[id] ?? null, v: versiones[clave] };
      oyentes.forEach(o => o(cambio));
      return cambio;
    }
  };
}

/* Lo que escribe un agente entra siempre como borrador: aprobar es de una persona. */
export function borrador(x, archivo) {
  const id = path.basename(archivo, ".json"), marca = x?.banco || x?.marca, falta = ["titulo", "gancho", "ganchoTexto", "formato"].filter(k => !x?.[k]);
  if (!marca) falta.unshift("marca");
  if (!/^\d{4}-\d\d-\d\d$/.test(x?.fecha || "")) falta.push("fecha (2027-01-31)");
  if (falta.length) throw new Error("Falta: " + falta.join(", "));
  return { col: "piezas", id, op: "set", si: 0, valor: { ...x, marca, banco: marca, formato: /^carrusel$/i.test(x.formato) ? "Carrusel" : x.formato, estado: "listo", creado: Date.now() } };
}
async function sumar(archivos, puerto) {
  let mal = 0;
  for (const a of archivos) try {
    const r = await fetch(`http://127.0.0.1:${puerto}/api/guardar`, { method: "POST", headers: { "content-type": "application/json", "x-agencia": "1" }, body: JSON.stringify(borrador(JSON.parse(fs.readFileSync(a, "utf8")), a)) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.code === "conflict" ? "ya está en la app. Cambia el nombre del archivo." : j.error);
    console.log("Sumada: " + a);
  } catch (e) { mal = 1; console.error(a + ": " + (e.cause?.code === "ECONNREFUSED" ? "abre primero la app con `node server.mjs`." : e.message)); }
  process.exitCode = mal;
}

/* La IA es la tuya: la que ya tengas instalada en la terminal. Recibe el pedido por la entrada y no puede usar herramientas,
   así que no lee tus archivos ni corre comandos. Otra IA: AGENCIA_IA="mi-comando --su-modo" node server.mjs */
const IA = process.env.AGENCIA_IA || 'claude -p --restricted --strict-mcp-config --tools ""';
const hayIA = () => !spawnSync(IA.split(" ")[0] + " --version", { shell: true, stdio: "ignore", timeout: 15000, windowsHide: true }).status;

function preguntar(entrada, res) {
  const texto = typeof entrada === "string" ? entrada : (Array.isArray(entrada) ? entrada : []).map(m => (m.role === "assistant" ? "TU RESPUESTA ANTERIOR:\n" : "") + String(m.content ?? "")).join("\n\n");
  const caja = fs.mkdtempSync(path.join(os.tmpdir(), "agencia-"));
  return new Promise((ok, no) => {
    const p = spawn(IA, { shell: true, cwd: caja, windowsHide: true });
    let sale = "", mal = "";
    const matar = () => process.platform === "win32" ? spawn("taskkill", ["/pid", String(p.pid), "/t", "/f"], { windowsHide: true, stdio: "ignore" }) : p.kill();
    const reloj = setTimeout(matar, 5 * 60000);
    res.on("close", () => { if (!res.writableEnded) matar(); });
    p.stdout.setEncoding("utf8").on("data", d => sale += d);
    p.stderr.setEncoding("utf8").on("data", d => mal += d);
    p.on("error", no);
    p.on("close", c => { clearTimeout(reloj); fs.rm(caja, { recursive: true, force: true }, () => {}); c ? no(new Error("Tu IA respondió con un error: " + (mal || sale).trim().slice(0, 300))) : ok(sale.trim()); });
    p.stdin.on("error", () => {});
    p.stdin.end(texto);
  });
}

export function servidor(base, { ia = false, responder = preguntar } = {}) {
  const json = (res, n, x) => res.writeHead(n, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }).end(JSON.stringify(x));
  const s = http.createServer(async (req, res) => {
    try {
      const puerto = s.address()?.port, casa = [`127.0.0.1:${puerto}`, `localhost:${puerto}`];
      // Solo la propia página: ni otra web abierta en tu navegador ni un dominio que apunte a tu PC.
      if (!casa.includes(req.headers.host)) return json(res, 403, { error: "Solo desde esta computadora." });
      const { pathname } = new URL(req.url, "http://x");
      if (req.method === "POST") {
        const de = req.headers.origin;
        if (req.headers["x-agencia"] !== "1" || (de && !casa.some(c => de === "http://" + c)) || !/^application\/json/.test(req.headers["content-type"] || "")) return json(res, 403, { error: "Pedido no permitido." });
        let n = 0; const partes = [];
        for await (const c of req) { if ((n += c.length) > TOPE) return json(res, 413, { error: "Es demasiado grande.", code: "quota_exceeded" }); partes.push(c); }
        let x; try { x = JSON.parse(Buffer.concat(partes).toString("utf8")); } catch { return json(res, 400, { error: "No es JSON." }); }
        if (pathname === "/api/guardar") { try { return json(res, 200, base.escribir(x)); } catch (e) { return json(res, e.code === "conflict" ? 409 : 400, { error: e.message, code: e.code }); } }
        if (pathname === "/api/ia" && ia) return json(res, 200, { texto: await responder(x.entrada, res) });
        return json(res, 404, { error: "No existe." });
      }
      if (req.method !== "GET") return json(res, 405, { error: "No se puede." });
      if (pathname === "/api/todo") return json(res, 200, { datos: base.datos, versiones: base.versiones, estado: { ia } });
      if (pathname === "/api/cambios") {
        res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store" }).write(":\n\n");
        const o = c => res.write(`data: ${JSON.stringify(c)}\n\n`);
        base.oyentes.add(o); req.on("close", () => base.oyentes.delete(o));
        return;
      }
      const pedido = decodeURIComponent(pathname === "/" ? "/index.html" : pathname);
      const [raiz, resto] = pedido.startsWith("/carruseles/") ? ["carruseles", pedido.slice(12)] : pedido === "/agencia/datos/clases.json" ? ["datos", "clases.json"] : ["web", pedido.slice(1)];
      const dir = path.join(AQUI, raiz), f = path.resolve(dir, resto), tipo = TIPOS[path.extname(f)];
      if (!f.startsWith(dir + path.sep) || !tipo || !fs.existsSync(f)) return json(res, 404, { error: "No existe." });
      let cuerpo = fs.readFileSync(f);
      if (pedido === "/index.html") cuerpo = cuerpo.toString("utf8").replace("/*CIERRE*/", () => fs.readFileSync(path.join(AQUI, "datos/closing.json"), "utf8").replaceAll("<", "\\u003c"));
      res.writeHead(200, { "content-type": tipo + "; charset=utf-8", "cache-control": "no-cache", "x-content-type-options": "nosniff", "x-frame-options": "DENY", "referrer-policy": "no-referrer" }).end(cuerpo);
    } catch (e) {
      console.error(e.message);
      if (!res.headersSent) json(res, 500, { error: String(e.message || "Algo falló.").slice(0, 300) });
    }
  });
  return s;
}

if (process.argv[2] === "--sumar" && import.meta.url === pathToFileURL(process.argv[1]).href) await sumar(process.argv.slice(3), Number(process.env.PORT) || 4173);
else if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mio = path.join(AQUI, "datos/mio.json"), nuevo = process.argv.includes("--nuevo");
  if (nuevo) {
    if (fs.existsSync(mio)) { const c = mio.replace(".json", `-${Date.now()}.json`); fs.renameSync(mio, c); console.log("Copia de lo anterior: " + path.relative(AQUI, c)); }
    fs.writeFileSync(mio, "{}");
  }
  const base = abrirBase(mio, path.join(AQUI, "datos/ejemplo.json")), ia = hayIA(), puerto = Number(process.env.PORT) || 4173;
  base.guardar();
  servidor(base, { ia }).listen(puerto, "127.0.0.1", () => console.log(`Agencia de contenido: http://127.0.0.1:${puerto}\nIA: ${ia ? "conectada (" + IA.split(" ")[0] + ")" : "no encontré `claude` en la terminal. Todo funciona igual, menos rehacer piezas y proponer ideas."}\nPara cerrar: Ctrl + C`))
    .on("error", e => { console.error(e.code === "EADDRINUSE" ? `El puerto ${puerto} está ocupado. Prueba con otro: PORT=4180 node server.mjs` : e.message); process.exit(1); });
}
