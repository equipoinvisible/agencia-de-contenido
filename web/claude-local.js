/* Los datos y la IA, en tu computadora. La página pide `claude.use("db")`, `sample` o `downloads`; aquí se responden
   con el servidor local (server.mjs). Nada sale de tu PC, salvo lo que tú le mandes a tu propia IA. */
globalThis.claude = (() => {
  const t = (es,en) => document.documentElement.lang === "es" ? es : en;
  const copia = x => x === undefined ? undefined : structuredClone(x);
  const cabeza = { "content-type": "application/json", "x-agencia": "1" };
  const fallo = (code, message) => Object.assign(new Error(message), { code });
  let datos = null, versiones = {}, estado = {};
  const oyentes = new Set();

  async function pedir(ruta, cuerpo, signal) {
    let r;
    try { r = await fetch(ruta, cuerpo ? { method: "POST", headers: cabeza, body: JSON.stringify(cuerpo), signal } : { cache: "no-store" }); }
    catch (e) { throw signal?.aborted ? fallo("aborted", t("Cancelado", "Canceled")) : fallo("unavailable", t("El servidor no responde. ¿Sigue prendido?", "The server is not responding. Is it running?")); }
    const x = await r.json().catch(() => ({}));
    if (!r.ok) throw fallo(x.code || "error", x.error || t("No se pudo.", "Request failed."));
    return x;
  }

  const lista = pedir("/api/todo").then(x => {
    datos = x.datos; versiones = x.versiones; estado = x.estado;
    const es = new EventSource("/api/cambios");
    es.onmessage = e => e.data === "null" ? location.reload() : aplicar(JSON.parse(e.data));
    es.onopen = () => { if (es.vista) pedir("/api/todo").then(y => { datos = y.datos; versiones = y.versiones; oyentes.forEach(o => o()); }).catch(() => {}); es.vista = true; };
  });

  function aplicar({ col, id, valor, v }) {
    const clave = col + "/" + id;
    if (v <= (versiones[clave] || 0)) return;
    versiones[clave] = v;
    datos[col] ||= {};
    if (valor === null) delete datos[col][id]; else datos[col][id] = valor;
    oyentes.forEach(o => o(col, id));
  }

  const foto = (col, id) => {
    const x = datos[col]?.[id];
    return { id, exists: x !== undefined, version: versiones[col + "/" + id] || 0, data: () => copia(x) };
  };
  const escuchar = (toca, dar, cb, err) => {
    const o = (c, i) => { if (c === undefined || toca(c, i)) try { cb(dar()); } catch (e) { console.error(e); } };
    let vivo = true;
    lista.then(() => { if (vivo) { oyentes.add(o); o(); } }, e => err?.(e));
    return () => { vivo = false; oyentes.delete(o); };
  };

  function doc(ruta) {
    const [col, id, ...mas] = String(ruta).split("/");
    if (!col || !id || mas.length) throw fallo("invalid", t("Ruta: coleccion/id", "Path: collection/id"));
    const escribir = async (op, valor, o) => { await lista; aplicar(await pedir("/api/guardar", { col, id, op, valor, si: o?.ifVersion })); };
    return {
      id,
      get: async () => { await lista; return foto(col, id); },
      set: (v, o) => escribir("set", v, o),
      update: (v, o) => escribir("update", v, o),
      delete: () => escribir("delete"),
      onSnapshot: (cb, err) => escuchar((c, i) => c === col && i === id, () => foto(col, id), cb, err)
    };
  }
  const collection = col => {
    const dar = () => { const docs = Object.keys(datos[col] || {}).map(id => foto(col, id)); return { docs, size: docs.length, empty: !docs.length }; };
    return {
      doc: id => doc(col + "/" + (id || crypto.randomUUID().replaceAll("-", "").slice(0, 20))),
      get: async () => { await lista; return dar(); },
      onSnapshot: (cb, err) => escuchar(c => c === col, dar, cb, err)
    };
  };

  async function sample(entrada, o = {}) {
    const { texto } = await pedir("/api/ia", { entrada }, o.signal);
    o.onText?.({ text: texto, delta: texto });
    return { text: texto, truncated: false };
  }
  sample.json = async (entrada, o) => {
    const { text } = await sample(entrada, o), a = text.indexOf("{"), b = text.lastIndexOf("}");
    try { return JSON.parse(text.slice(a, b + 1)); } catch { throw Object.assign(fallo("invalid_json", t("La IA no respondió en el formato pedido.", "The AI returned an unexpected format.")), { text }); }
  };

  const downloads = {
    async save({ filename, data }) {
      const u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data])), a = document.createElement("a");
      a.href = u; a.download = filename; a.click();
      setTimeout(() => URL.revokeObjectURL(u), 10000);
    }
  };

  return {
    async use(nombre) {
      if (nombre === "db") return { doc, collection };
      if (nombre === "downloads") return downloads;
      if (nombre === "sample") { await lista.catch(() => {}); return estado.ia ? sample : null; }
      return null;
    }
  };
})();
