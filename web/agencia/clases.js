(() => {
  "use strict";

  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "on" && typeof v === "object") {
        for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
      } else if (k === "class") {
        e.className = v;
      } else {
        e.setAttribute(k, v === true ? "" : String(v));
      }
    }
    for (const c of kids.flat(Infinity)) {
      if (c == null || c === false) continue;
      e.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
    return e;
  }

  const tipografia = s => String(s == null ? "" : s)
    .replace(/(\d) %/g, "$1\u00A0%")
    .replace(/(\d) ([ap])\. m\./g, "$1\u00A0$2.\u00A0m.");

  const varsPal = p => Object.entries(p || {}).map(([k, v]) => "--c-" + k + ":" + v).join(";");

  const VISTAS_LAMINA = {
    portada: x => [h("h2", null, tipografia(x.t)), x.s && h("p", { class: "ag-s" }, tipografia(x.s))],
    frase: x => [h("h2", null, tipografia(x.t)), x.s && h("p", { class: "ag-s" }, tipografia(x.s))],
    foco: x => [h("p", { class: "ag-s" }, tipografia(x.t)), h("h2", null, tipografia(x.s))],
    tachar: x => [
      h("h2", null, tipografia(x.t)),
      h("ul", { class: "ag-sala-ta" }, (x.items || []).map((it, j) => h("li", { style: "--i:" + j }, tipografia(it))))
    ],
    lista: x => [
      h("h2", null, tipografia(x.t)),
      h("ul", { class: "ag-sala-li" }, (x.items || []).map(y => [].concat(y)).map(it =>
        h("li", null, tipografia(it[0]), it[1] && h("span", null, tipografia(it[1])))
      ))
    ],
    llenar: x => [
      h("h2", null, tipografia(x.t)),
      h("ul", { class: "ag-sala-li" }, (x.items || []).map(it => h("li", null, tipografia(it))))
    ],
    semana: x => [
      h("h2", null, tipografia(x.t)),
      x.s && h("p", { class: "ag-s" }, tipografia(x.s)),
      h("div", { class: "ag-sala-se", "aria-hidden": "true" },
        ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d, i) =>
          h("div", { class: (x.on || []).includes(i) ? "ag-on" : "" }, d)
        )
      )
    ],
    cuenta: x => [
      h("h2", null, tipografia(x.t)),
      h("ul", { class: "ag-sala-cu2" }, (x.items || []).map(it => h("li", null, h("b", null, tipografia(it[0])), tipografia(it[1]))))
    ],
    tabla: x => [
      h("h2", null, tipografia(x.t)),
      h("div", { style: "overflow-x:auto" },
        h("table", { class: "ag-sala-tb" },
          h("thead", null, h("tr", null, (x.cols || []).map(c => h("th", { scope: "col" }, tipografia(c))))),
          h("tbody", null, (x.filas || []).map(f => h("tr", null, f.map(c => h("td", null, tipografia(c))))))
        )
      )
    ],
    numero: x => [
      h("h2", null, tipografia(x.t)),
      h("div", { class: "ag-sala-nu" }, tipografia(x.n)),
      x.s && h("p", { class: "ag-s" }, tipografia(x.s))
    ],
    dias: x => [
      h("h2", null, tipografia(x.t)),
      h("div", { class: "ag-sala-di" }, (x.filas || []).map(f => h("div", null, h("small", null, tipografia(f[0])), tipografia(f[1]))))
    ],
    oferta: x => [
      h("h2", null, tipografia(x.t)),
      h("div", { class: "ag-sala-of" }, (x.datos || []).map(d => h("div", null, h("b", null, tipografia(d[0])), h("span", null, tipografia(d[1])))))
    ],
    palabra: x => [
      h("p", { class: "ag-s" }, tipografia(x.t)),
      h("div", { class: "ag-sala-pw", style: "--l:" + String(x.w || "").length }, tipografia(x.w)),
      x.s && h("p", { class: "ag-s" }, tipografia(x.s))
    ],
    doble: x => [
      h("h2", null, tipografia(x.t)),
      h("div", { class: "ag-sala-dob" }, [x.a, x.b].filter(Boolean).map(d => h("div", null, h("b", null, tipografia(d[0])), h("span", null, tipografia(d[1])))))
    ]
  };

  const GRANDES = new Set(["portada", "frase", "foco", "palabra"]);

  function montar(el, { datos, seccion, avisar } = {}) {
    const lista = Array.isArray(datos) ? datos : [];
    let claseAct = null;
    let idx = 0;
    let conNotas = false;
    let t0 = 0;
    let tQuieto = 0;
    let salaEl = null;
    let relojEl = null;
    let prevOverflow = "";

    const fmtReloj = () => {
      const s = t0 ? Math.floor((Date.now() - t0) / 1000) : 0;
      return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    };

    function mueve() {
      if (!salaEl) return;
      salaEl.classList.remove("ag-lim");
      clearTimeout(tQuieto);
      if (!conNotas) {
        tQuieto = setTimeout(() => {
          if (claseAct && salaEl) salaEl.classList.add("ag-lim");
        }, 3500);
      }
    }

    function pintarSala() {
      if (!claseAct) return;
      if (!salaEl) {
        salaEl = h("div", {
          class: "ag-sala",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Presentación: " + claseAct.titulo
        });
        prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.body.append(salaEl);
      }

      const L = claseAct.laminas || [];
      const x = L[idx] || {};
      const g = (claseAct.guion || [])[x.i] || { min: "", parte: "", di: "" };

      salaEl.style.cssText = varsPal(claseAct.pal);
      salaEl.className = "ag-sala" + (conNotas ? " ag-cn" : "");

      const tipoFn = VISTAS_LAMINA[x.k] || VISTAS_LAMINA.frase;
      const clsLam = "ag-sala-lam " + (GRANDES.has(x.k) ? (x.k === "portada" ? "ag-port" : "") : "ag-co");
      const lam = h("div", { class: clsLam, on: { click: () => irLamina(1) } },
        tipoFn(x),
        x.p && h("p", { class: "ag-p" }, tipografia(x.p)),
        x.f && h("p", { class: "ag-f" }, tipografia(x.f))
      );

      relojEl = h("span", { class: "ag-sala-r" },
        (idx + 1) + "/" + L.length + " · " + (t0 ? fmtReloj() : "Sin empezar") + (g.min ? " · va en " + g.min : "")
      );

      const notasNodo = conNotas ? h("div", { class: "ag-sala-not", tabindex: "0" },
        h("p", null, h("b", null, "Minuto " + g.min + " · " + g.parte)),
        h("p", null, tipografia(g.di)),
        x.nota && h("p", null, h("b", null, "Ojo: "), tipografia(x.nota))
      ) : null;

      const barra = h("div", { class: "ag-sala-bar" },
        h("button", { type: "button", class: "ag-cl-btn", on: { click: cierra }, "aria-label": "Salir de la presentación" }, "Salir"),
        h("button", { type: "button", class: "ag-cl-btn", disabled: idx === 0, on: { click: () => irLamina(-1) }, "aria-label": "Lámina anterior" }, "←"),
        h("button", { type: "button", class: "ag-cl-btn ag-p", disabled: idx >= L.length - 1, on: { click: () => irLamina(1) }, "aria-label": "Lámina siguiente" }, "→"),
        h("button", { type: "button", class: "ag-cl-btn", on: { click: () => { t0 = t0 ? 0 : Date.now(); pintarSala(); } } }, t0 ? "Parar reloj" : "Empezar reloj"),
        h("button", { type: "button", class: "ag-cl-btn ag-tx", "aria-pressed": String(conNotas), on: { click: () => { conNotas = !conNotas; pintarSala(); } } }, conNotas ? "Ocultar notas" : "Ver notas"),
        h("button", {
          type: "button",
          class: "ag-cl-btn ag-tx",
          on: {
            click: () => {
              if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
              } else if (salaEl && salaEl.requestFullscreen) {
                salaEl.requestFullscreen().catch(() => {
                  if (typeof avisar === "function") avisar("No se pudo abrir pantalla completa");
                });
              }
            }
          }
        }, "Pantalla completa"),
        relojEl
      );

      salaEl.replaceChildren(
        h("div", { class: "ag-sala-pro", style: "width:" + ((idx + 1) / Math.max(1, L.length) * 100) + "%" }),
        lam,
        ...(notasNodo ? [notasNodo] : []),
        barra
      );

      mueve();
    }

    function irLamina(delta) {
      if (!claseAct) return;
      const L = claseAct.laminas || [];
      const m = Math.max(0, Math.min(L.length - 1, idx + delta));
      if (m !== idx) {
        idx = m;
        pintarSala();
      }
    }

    function abre(c, notasInicial) {
      claseAct = c;
      idx = 0;
      conNotas = Boolean(notasInicial);
      t0 = 0;
      pintarSala();
    }

    function cierra() {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      clearTimeout(tQuieto);
      if (salaEl) {
        salaEl.remove();
        salaEl = null;
        document.body.style.overflow = prevOverflow;
      }
      relojEl = null;
      claseAct = null;
    }

    const onMove = () => { if (claseAct) mueve(); };
    const onTouch = () => { if (claseAct) mueve(); };
    const onKey = e => {
      if (!claseAct || e.altKey || e.ctrlKey || e.metaKey) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key) && !(e.key === " " && e.target && e.target.tagName === "BUTTON")) {
        e.preventDefault();
        irLamina(1);
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        irLamina(-1);
      } else if (e.key.toLowerCase() === "n") {
        conNotas = !conNotas;
        pintarSala();
      } else if (e.key === "Escape" && !document.fullscreenElement) {
        cierra();
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("keydown", onKey);

    const tick = setInterval(() => {
      if (relojEl && claseAct && t0) {
        const L = claseAct.laminas || [];
        const x = L[idx] || {};
        const g = (claseAct.guion || [])[x.i] || { min: "" };
        relojEl.textContent = (idx + 1) + "/" + L.length + " · " + fmtReloj() + (g.min ? " · va en " + g.min : "");
      }
    }, 1000);

    // Pintar lobby
    const root = h("div", { class: "ag-mod" },
      h("header", { class: "ag-head" },
        h("div", { class: "ag-head-top" },
          h("div", null,
            h("h1", null, "Clases en vivo"),
            h("p", { class: "ag-head-sub" }, "Las láminas de tus clases. En la PC compartes esta pestaña por Google Meet: la sala tapa todo el menú. Teclas: flechas para pasar, N para ver tus notas, Esc para salir.")
          )
        )
      ),
      h("div", { class: "ag-cl-grid" }, lista.map(c =>
        h("article", { class: "ag-cl-card", style: varsPal(c.pal) },
          h("div", null,
            h("span", { class: "ag-cl-when" }, tipografia(c.cuando)),
            h("h2", null, tipografia(c.titulo)),
            h("p", null, tipografia(c.promesa))
          ),
          h("div", { style: "display:flex;flex-direction:column;gap:14px" },
            h("div", { class: "ag-cl-meta" }, c.usuario + " · " + (c.laminas || []).length + " láminas"),
            h("div", { class: "ag-cl-acts" },
              h("button", { type: "button", class: "ag-cl-btn ag-p", on: { click: () => abre(c, false) } }, "Presentar"),
              h("button", { type: "button", class: "ag-cl-btn", on: { click: () => abre(c, true) } }, "Ensayar con notas")
            ),
            Array.isArray(c.guion) && c.guion.length ? h("details", { class: "ag-cl-guion" },
              h("summary", null, "Ver guion (" + c.guion.length + " bloques)"),
              h("div", { class: "ag-cl-guion-list" }, c.guion.map(g =>
                h("div", { class: "ag-cl-guion-it" },
                  h("b", null, g.min),
                  h("div", null, h("strong", null, g.parte), h("span", null, tipografia(g.di)))
                )
              ))
            ) : null
          )
        )
      ))
    );

    el.replaceChildren(root);

    // Si alguien pide abrir una clase directa con seccion="presentar/<id>"
    const mPres = String(seccion || "").match(/^presentar\/([a-z0-9_-]+)$/i);
    if (mPres) {
      const target = lista.find(c => c.id === mPres[1]);
      if (target) abre(target, false);
    }

    return () => {
      cierra();
      clearInterval(tick);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("keydown", onKey);
      el.replaceChildren();
    };
  }

  globalThis.Agencia = globalThis.Agencia || {};
  globalThis.Agencia.clases = {
    secciones: [],
    montar
  };
})();
