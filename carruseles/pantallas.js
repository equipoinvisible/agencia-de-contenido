/* Dibujos de interfaz para carruseles (1080 × 1350, canvas 2D puro, sin imágenes ni librerías).
   globalThis.Pantallas = { TIPOS, dibujar(c, v, z, m, s) }
   Estilo alineado con laminas.js: tinta gruesa, color plano, sombra dura 14 px, Bricolage Grotesque. */
globalThis.Pantallas = (() => {
  const FT = "'Bricolage Grotesque','Archivo Narrow',sans-serif";
  const f = (px, peso = 800, fam = FT) => `${peso} ${Math.round(px)}px ${fam}`;
  const mezcla = (a, b, q) => {
    const h = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16));
    const A = h(a), B = h(b);
    return "#" + A.map((v, i) => Math.round(v * (1 - q) + B[i] * q).toString(16).padStart(2, "0")).join("");
  };
  const azar = s => () => (((s = Math.imul(s ^ (s >>> 15), 2246822507) + 0x9e3779b9 | 0) >>> 0) / 4294967296);
  const limpio = t => String(t ?? "")
    .replace(/"([^"\n]+)"/g, "“$1”")
    .replace(/(\d) (%|kg|g|kcal|km|min|cm|h|años|horas|minutos|semanas)(?![\p{L}])/giu, "$1\u00a0$2")
    .replace(/\s+$/, "")
    .trim();

  /* Copiadas de laminas.js */
  function anillo(c, x, y, rx, ry, color, s = 7, g = 8) {
    const r = azar(s);
    c.save();
    c.strokeStyle = color;
    c.lineWidth = g;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    const a0 = -2.4 + r() * 0.5, vu = Math.PI * 2 * 1.12;
    for (let k = 0; k <= 70; k++) {
      const q = k / 70, a = a0 + vu * q, e = 1 + 0.05 * Math.sin(q * 7 + r() * 0.2) + (q - 0.5) * 0.07;
      const px = x + Math.cos(a) * rx * e, py = y + Math.sin(a) * ry * e;
      k ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.stroke();
    c.restore();
  }

  function subraya(c, x, y, w, color, s = 3, g = 9) {
    const r = azar(s);
    c.save();
    c.strokeStyle = color;
    c.lineWidth = g;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x + w * 0.3, y - 8 - r() * 6, x + w * 0.6, y + 8, x + w, y - 6);
    c.stroke();
    c.restore();
  }

  function tachaLinea(c, x, y, w, color, s = 5, g = 7) {
    const r = azar(s);
    c.save();
    c.strokeStyle = color;
    c.lineWidth = g;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - 6, y + 3 - r() * 4);
    c.bezierCurveTo(x + w * 0.32, y - 5 + r() * 4, x + w * 0.68, y + 5 - r() * 4, x + w + 6, y - 2 + r() * 4);
    c.stroke();
    c.restore();
  }

  /* ---- Primitivas de trazo y geometría ---- */
  function rr(c, x, y, w, h, r) {
    const a = Array.isArray(r) ? r : [r, r, r, r];
    const lim = Math.max(0, Math.min(w / 2, h / 2));
    const [tl, tr, br, bl] = a.map(q => Math.max(0, Math.min(q, lim)));
    c.beginPath();
    c.moveTo(x + tl, y);
    c.lineTo(x + w - tr, y);
    if (tr) c.quadraticCurveTo(x + w, y, x + w, y + tr);
    c.lineTo(x + w, y + h - br);
    if (br) c.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
    c.lineTo(x + bl, y + h);
    if (bl) c.quadraticCurveTo(x, y + h, x, y + h - bl);
    c.lineTo(x, y + tl);
    if (tl) c.quadraticCurveTo(x, y, x + tl, y);
    c.closePath();
  }

  function caja(c, x, y, w, h, r, fill, stroke, lw = 5, som = 14, somColor) {
    if (som > 0 && stroke) {
      rr(c, x + som, y + som, w, h, r);
      c.fillStyle = somColor || stroke;
      c.fill();
    }
    rr(c, x, y, w, h, r);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke && lw > 0) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.lineJoin = "round";
      c.stroke();
    }
  }

  function trama(c, x, y, w, h, r, color, paso = 16, lw = 2.5) {
    c.save();
    rr(c, x, y, w, h, r);
    c.clip();
    c.strokeStyle = color;
    c.lineWidth = lw;
    for (let k = -h; k < w + h; k += paso) {
      c.beginPath();
      c.moveTo(x + k, y + h);
      c.lineTo(x + k + h, y);
      c.stroke();
    }
    c.restore();
  }

  function puntosBarra(c, x, y, m, claro = false) {
    const cols = claro ? [m.m, m.c, "#FFFFFF"] : [m.m, m.c, m.p];
    cols.forEach((col, i) => {
      c.beginPath();
      c.arc(x + i * 26, y, 8.5, 0, Math.PI * 2);
      c.fillStyle = col;
      c.fill();
      c.strokeStyle = m.t;
      c.lineWidth = 3;
      c.stroke();
    });
  }

  function cursor(c, x, y, m, esc = 1) {
    const pts = [
      [0, 0], [0, 44], [11, 34], [19, 50], [27, 46], [19, 30], [33, 30]
    ];
    c.save();
    c.translate(x, y);
    c.scale(esc, esc);
    const trace = (ox, oy) => {
      c.beginPath();
      pts.forEach(([px, py], i) => (i ? c.lineTo(px + ox, py + oy) : c.moveTo(px + ox, py + oy)));
      c.closePath();
    };
    trace(6, 6);
    c.fillStyle = m.t;
    c.fill();
    trace(0, 0);
    c.fillStyle = "#FFFFFF";
    c.fill();
    c.strokeStyle = m.t;
    c.lineWidth = 4.5;
    c.lineJoin = "round";
    c.stroke();
    c.restore();
  }

  function silueta(c, cx, cy, r, fill, stroke, lw = 4.5, variante = 0) {
    c.save();
    c.fillStyle = fill;
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.lineJoin = "round";
    const hr = r * (variante ? 0.34 : 0.36);
    const hy = cy - r * (variante ? 0.24 : 0.22);
    /* hombros */
    c.beginPath();
    c.moveTo(cx - r * 0.68, cy + r * 0.92);
    c.quadraticCurveTo(cx - r * 0.66, cy + r * 0.14, cx, cy + r * 0.14);
    c.quadraticCurveTo(cx + r * 0.66, cy + r * 0.14, cx + r * 0.68, cy + r * 0.92);
    c.closePath();
    c.fill();
    if (stroke && lw > 0) c.stroke();
    /* cabeza */
    c.beginPath();
    c.arc(cx, hy, hr, 0, Math.PI * 2);
    c.fill();
    if (stroke && lw > 0) c.stroke();
    if (variante === 1) {
      /* gafas geométricas sutiles para distinguir la segunda persona */
      const gw = hr * 0.44, gh = hr * 0.28, gy = hy - hr * 0.04;
      c.strokeStyle = !stroke || fill === stroke ? "#FFFFFF" : stroke;
      c.lineWidth = Math.max(3, lw * 0.72);
      c.strokeRect(cx - gw - 3, gy - gh / 2, gw, gh);
      c.strokeRect(cx + 3, gy - gh / 2, gw, gh);
      c.beginPath();
      c.moveTo(cx - 3, gy);
      c.lineTo(cx + 3, gy);
      c.stroke();
    }
    c.restore();
  }

  /* ---- Motor tipográfico estricto (30 px base, mínimo 26 px, nunca desborda, siempre "…") ---- */
  function truncarLinea(c, txt, maxW) {
    if (maxW <= 0) return "";
    if (c.measureText(txt).width <= maxW) return txt;
    const el = "…";
    let lo = 0, hi = txt.length;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      const cand = txt.slice(0, mid).replace(/\s+$/, "") + el;
      if (c.measureText(cand).width <= maxW) lo = mid;
      else hi = mid - 1;
    }
    return lo > 0 ? txt.slice(0, lo).replace(/\s+$/, "") + el : el;
  }

  function envolverPalabras(c, txt, maxW) {
    const out = [];
    let cortoPalabra = false;
    for (const par of txt.split("\n")) {
      const ws = par.split(/\s+/).filter(Boolean);
      if (!ws.length) { out.push(""); continue; }
      let cur = "";
      for (const w of ws) {
        const cand = cur ? cur + " " + w : w;
        if (c.measureText(cand).width <= maxW) {
          cur = cand;
        } else if (!cur) {
          cortoPalabra = true;
          out.push(truncarLinea(c, w, maxW));
          cur = "";
        } else {
          out.push(cur);
          if (c.measureText(w).width <= maxW) {
            cur = w;
          } else {
            cortoPalabra = true;
            out.push(truncarLinea(c, w, maxW));
            cur = "";
          }
        }
      }
      if (cur) out.push(cur);
    }
    return { lines: out.length ? out : [""], cortoPalabra };
  }

  function ajustarTexto(c, raw, o) {
    const txt = limpio(raw);
    const maxW = Math.max(40, o.maxW);
    const maxH = Math.max(26, o.maxH);
    const max = o.max || 34;
    const min = Math.max(26, o.min || 26);
    const prefMin = Math.max(min, o.prefMin || 30);
    const peso = o.peso || 600;
    const lhMul = o.lh || 1.18;
    const maxLines = o.maxLines || 99;
    if (!txt) return { lines: [], px: max, lh: max * lhMul, h: 0, w: 0, peso };

    const probar = px => {
      c.font = f(px, peso);
      const r = envolverPalabras(c, txt, maxW);
      const lh = px * lhMul;
      const cabe = !r.cortoPalabra && r.lines.length <= maxLines && r.lines.length * lh <= maxH + 1;
      return { lines: r.lines, px, lh, h: r.lines.length * lh, peso, cabe };
    };

    let res = null;
    for (let px = max; px >= prefMin; px -= 2) {
      res = probar(px);
      if (res.cabe) break;
    }
    if (!res || !res.cabe) {
      for (let px = Math.min(max, prefMin - 1); px >= min; px -= 1) {
        res = probar(px);
        if (res.cabe) break;
      }
    }
    if (!res.cabe) {
      const px = min;
      c.font = f(px, peso);
      const lh = px * lhMul;
      const cap = Math.max(1, Math.min(maxLines, Math.floor((maxH + 1) / lh)));
      const r = envolverPalabras(c, txt, maxW);
      let lines = r.lines;
      if (lines.length > cap) {
        const rest = lines.slice(cap - 1).join(" ");
        lines = lines.slice(0, cap - 1);
        lines.push(truncarLinea(c, rest, maxW));
      } else {
        lines = lines.map(l => truncarLinea(c, l, maxW));
      }
      res = { lines, px, lh, h: lines.length * lh, peso, cabe: false };
    }
    c.font = f(res.px, peso);
    res.w = Math.max(0, ...res.lines.map(l => c.measureText(l).width));
    return res;
  }

  function dibujarTexto(c, box, x, y, color, align = "left", boxW = 0) {
    if (!box.lines.length) return y;
    c.save();
    c.font = f(box.px, box.peso);
    c.fillStyle = color;
    c.textBaseline = "alphabetic";
    c.textAlign = align;
    const ax = align === "center" ? x + boxW / 2 : align === "right" ? x + boxW : x;
    box.lines.forEach((l, i) => {
      c.fillText(l, ax, y + box.px * 0.82 + i * box.lh);
    });
    c.restore();
    return y + box.h;
  }

  function unaLinea(c, raw, x, y, o) {
    const txt = limpio(raw);
    if (!txt) return 0;
    const maxW = Math.max(20, o.maxW || 900);
    const max = o.max || 34;
    const min = Math.max(26, o.min || 26);
    const peso = o.peso || 700;
    let px = max;
    c.font = f(px, peso);
    while (px > min && c.measureText(txt).width > maxW) {
      px -= 1;
      c.font = f(px, peso);
    }
    const fin = truncarLinea(c, txt, maxW);
    c.save();
    c.font = f(px, peso);
    c.fillStyle = o.color;
    c.textAlign = o.align || "left";
    c.textBaseline = o.base || "alphabetic";
    c.fillText(fin, x, y);
    const w = c.measureText(fin).width;
    c.restore();
    return w;
  }

  /* Calcula una caja centrada segura dentro de z respetando giro + sombra dura + borde. */
  function cajaSegura(z, ang, som = 14, pad = 10) {
    const sa = Math.abs(Math.sin(ang));
    const ca = Math.cos(ang);
    const exX = Math.ceil((z.h * sa) / 2) + pad + 4;
    const exY = Math.ceil((z.w * sa) / 2) + pad + 4;
    const w = Math.max(200, (z.w - som - exX * 2) / Math.max(0.95, ca));
    const h = Math.max(200, (z.h - som - exY * 2) / Math.max(0.95, ca));
    const x = z.x + (z.w - som - w) / 2;
    const y = z.y + (z.h - som - h) / 2;
    return { x, y, w, h };
  }

  function conGiro(c, cx, cy, ang, fn) {
    c.save();
    c.translate(cx, cy);
    c.rotate(ang);
    c.translate(-cx, -cy);
    fn();
    c.restore();
  }

  function telefonoMarco(c, x, y, w, h, m, r = 38, som = 14) {
    const bisel = mezcla("#FFFFFF", m.t, 0.08);
    /* botones laterales */
    c.fillStyle = m.t;
    rr(c, x - 6, y + 96, 8, 52, 4); c.fill();
    rr(c, x - 6, y + 164, 8, 52, 4); c.fill();
    rr(c, x + w - 2, y + 128, 8, 76, 4); c.fill();
    /* cuerpo del teléfono */
    caja(c, x, y, w, h, r, bisel, m.t, 6, som);
    /* pantalla interna */
    const b = 15, topB = 34, botB = 18;
    const sx = x + b, sy = y + topB, sw = w - b * 2, sh = h - topB - botB;
    /* altavoz superior */
    rr(c, x + w / 2 - 44, y + 13, 88, 10, 5);
    c.fillStyle = m.t;
    c.fill();
    c.beginPath();
    c.arc(x + w / 2 + 60, y + 18, 5.5, 0, Math.PI * 2);
    c.fill();
    /* fondo pantalla */
    caja(c, sx, sy, sw, sh, Math.max(18, r - 14), "#FFFFFF", m.t, 4, 0);
    return { x: sx, y: sy, w: sw, h: sh, r: Math.max(18, r - 14) };
  }

  /* ============================================================================
     14 TIPOS DE PANTALLAS
     ============================================================================ */

  /* Extrae el marcador destacado sin chocar con v.k cuando v.k nombra el tipo */
  function focoDe(v) {
    if (v.k != null && !DIBUJOS[v.k]) return v.k;
    return v.sel ?? v.foco ?? v.dest ?? v.en ?? v.celda ?? v.parte ?? v.anillo ?? v.i ?? v.f ?? null;
  }

  /* 1. CHAT */
  function chat(c, v, z, m, s) {
    const r = azar(s + 11);
    const corta = v.corta === true;
    const ang = -0.024 - r() * 0.01; /* ~ -1.4° a -2.0° */
    const pw = Math.min(z.w - 54, corta ? 720 : 660);
    const ph = corta ? z.h + 120 : Math.min(z.h - 34, 566);
    const px = z.x + (z.w - 14 - pw) / 2;
    const py = corta ? z.y + 18 : z.y + (z.h - 14 - ph) / 2;

    conGiro(c, px + pw / 2, py + Math.min(ph, z.h) / 2, ang, () => {
      const sc = telefonoMarco(c, px, py, pw, ph, m, 38, 14);
      const visBot = corta ? Math.min(sc.y + sc.h - 18, z.y + z.h - 22) : sc.y + sc.h - 12;

      c.save();
      rr(c, sc.x, sc.y, sc.w, sc.h, sc.r);
      c.clip();

      /* cabecera */
      const hayTit = !!limpio(v.titulo);
      const hh = hayTit ? (corta ? 82 : 70) : 24;
      if (hayTit) {
        c.fillStyle = m.c;
        c.fillRect(sc.x, sc.y, sc.w, hh);
        c.strokeStyle = m.t;
        c.lineWidth = 4.5;
        c.beginPath();
        c.moveTo(sc.x, sc.y + hh);
        c.lineTo(sc.x + sc.w, sc.y + hh);
        c.stroke();

        const ax = sc.x + 44, ay = sc.y + hh / 2, ar = corta ? 24 : 21;
        c.save();
        c.beginPath();
        c.arc(ax, ay, ar, 0, Math.PI * 2);
        c.fillStyle = "#FFFFFF";
        c.fill();
        c.clip();
        silueta(c, ax, ay + 4, ar * 0.92, m.t, null, 0, 0);
        c.restore();
        c.beginPath();
        c.arc(ax, ay, ar, 0, Math.PI * 2);
        c.strokeStyle = m.t;
        c.lineWidth = 4;
        c.stroke();

        unaLinea(c, v.titulo, ax + ar + 16, sc.y + hh / 2 + 11, {
          maxW: sc.w - (ax - sc.x + ar + 34),
          max: corta ? 36 : 34, min: 26, peso: 800, color: m.t
        });
      }

      /* zona de mensajes y aviso */
      const msgs = Array.isArray(v.d) ? v.d : [];
      const aviso = limpio(v.aviso);
      const avH = aviso ? (corta ? 60 : 54) : 0;
      const topY = sc.y + hh + (corta ? 18 : 12);
      const botY = visBot - (aviso ? avH + (corta ? 16 : 10) : 6);
      const availH = Math.max(80, botY - topY);
      const maxBW = sc.w * 0.84;

      let gap = corta ? 16 : 12, padX = 18, padY = corta ? 14 : 10, maxPx = corta ? 32 : 30;
      let layout = [];

      for (let intento = 0; intento < 8; intento++) {
        layout = msgs.map(item => {
          const quien = item[0] === "yo" ? "yo" : "ellos";
          const txt = limpio(item[1]);
          const hora = limpio(item[2]);
          const box = ajustarTexto(c, txt, {
            maxW: maxBW - padX * 2,
            maxH: Math.max(54, availH / Math.max(1, msgs.length) - padY * 2 + 12),
            max: maxPx, prefMin: Math.min(maxPx, 28), min: 26, peso: 600, lh: 1.14,
            maxLines: msgs.length > 3 ? 2 : 3
          });
          let horaW = 0, lastW = 0;
          if (hora) {
            c.font = f(26, 600);
            horaW = c.measureText(hora).width;
            c.font = f(box.px, box.peso);
            lastW = box.lines.length ? c.measureText(box.lines[box.lines.length - 1]).width : 0;
          }
          const inlineHora = hora && (lastW + 16 + horaW <= maxBW - padX * 2);
          const needW = inlineHora ? Math.max(box.w, lastW + 16 + horaW) : Math.max(box.w, horaW);
          const bw = Math.min(maxBW, needW + padX * 2);
          const bh = box.h + padY * 2 + (hora && !inlineHora ? 26 : 0);
          return { quien, box, hora, horaW, inlineHora, bw, bh };
        });
        const totH = layout.reduce((a, b) => a + b.bh, 0) + gap * Math.max(0, layout.length - 1);
        if (totH <= availH) break;
        if (maxPx > 26) maxPx = Math.max(26, maxPx - 2);
        else if (gap > 8) gap = Math.max(8, gap - 2);
        else padY = Math.max(7, padY - 1);
      }

      const totH = layout.reduce((a, b) => a + b.bh, 0) + gap * Math.max(0, layout.length - 1);
      let cy = topY + Math.max(0, Math.min(20, (availH - totH) / 2));

      for (const it of layout) {
        if (cy + it.bh > botY + 6) break;
        const bx = it.quien === "yo" ? sc.x + sc.w - 20 - it.bw : sc.x + 20;
        const rad = it.quien === "yo" ? [20, 20, 6, 20] : [20, 20, 20, 6];
        const fill = it.quien === "yo" ? m.c : mezcla("#FFFFFF", m.t, 0.06);
        caja(c, bx, cy, it.bw, it.bh, rad, fill, m.t, 4, 5);
        dibujarTexto(c, it.box, bx + padX, cy + padY, m.t);
        if (it.hora) {
          const hCol = it.quien === "yo" ? mezcla(m.c, m.t, 0.78) : mezcla("#FFFFFF", m.t, 0.62);
          const hy = it.inlineHora
            ? cy + padY + (it.box.lines.length - 1) * it.box.lh + it.box.px * 0.82
            : cy + it.bh - padY + 2;
          unaLinea(c, it.hora, bx + it.bw - padX, hy, {
            maxW: it.bw - padX * 2, max: 26, min: 26, peso: 600, color: hCol, align: "right"
          });
        }
        cy += it.bh + gap;
      }

      /* pastilla de aviso al final */
      if (aviso) {
        c.font = f(30, 800);
        const tw = c.measureText(aviso).width;
        const aw = Math.min(sc.w - 40, tw + 68);
        const ax = sc.x + (sc.w - aw) / 2;
        const ay = visBot - avH;
        caja(c, ax, ay, aw, avH, 28, m.m, m.t, 4, 6);
        c.beginPath();
        c.arc(ax + 26, ay + avH / 2, 7.5, 0, Math.PI * 2);
        c.fillStyle = m.c;
        c.fill();
        unaLinea(c, aviso, ax + 44, ay + avH / 2 + 10, {
          maxW: aw - 60, max: 30, min: 26, peso: 800, color: "#FFFFFF"
        });
      }

      c.restore();
      /* reafirma borde interno de pantalla */
      rr(c, sc.x, sc.y, sc.w, sc.h, sc.r);
      c.strokeStyle = m.t;
      c.lineWidth = 4;
      c.stroke();
    });
  }

  /* 2. FLUJO */
  function flechaCurva(c, x0, y0, cx1, cy1, cx2, cy2, x1, y1, color) {
    c.save();
    c.strokeStyle = color;
    c.fillStyle = color;
    c.lineWidth = 6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x0, y0);
    c.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
    c.stroke();

    const ang = Math.atan2(y1 - cy2, x1 - cx2);
    const L = 20;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x1 - L * Math.cos(ang - 0.48), y1 - L * Math.sin(ang - 0.48));
    c.lineTo(x1 - L * Math.cos(ang + 0.48), y1 - L * Math.sin(ang + 0.48));
    c.closePath();
    c.fill();
    c.restore();
  }

  function flujo(c, v, z, m, s) {
    const r = azar(s + 23);
    const pasos = Array.isArray(v.d) ? v.d.slice(0, 6) : [];
    const n = pasos.length;
    if (!n) return;
    const padX = 32, padY = 30;
    const W = z.w - padX * 2 - 14;
    const H = z.h - padY * 2 - 14;
    const ox = z.x + padX, oy = z.y + padY;

    /* Geometrías en escalera o zigzag según cantidad de pasos */
    let rects = [];
    if (n <= 3) {
      const cw = Math.min(410, W * 0.46), ch = Math.min(182, H * 0.34);
      for (let i = 0; i < n; i++) {
        const q = n === 1 ? 0.5 : i / (n - 1);
        rects.push({
          x: ox + q * (W - cw),
          y: oy + q * (H - ch),
          w: cw, h: ch,
          ang: (i % 2 === 0 ? -1 : 1) * (0.018 + r() * 0.014)
        });
      }
    } else if (n === 4) {
      const cw = Math.min(430, (W - 92) / 2), ch = Math.min(198, (H - 86) / 2);
      const pos = [
        [ox, oy],
        [ox + W - cw, oy + 30],
        [ox + W - cw - 12, oy + H - ch - 26],
        [ox + 12, oy + H - ch]
      ];
      rects = pos.map(([x, y], i) => ({
        x, y, w: cw, h: ch,
        ang: (i % 2 === 0 ? -1 : 1) * (0.018 + r() * 0.015)
      }));
    } else {
      /* 5 o 6 pasos en serpentina 3 arriba + 2/3 abajo */
      const topN = 3, botN = n - topN;
      const gap1 = 62;
      const cw1 = (W - gap1 * 2) / 3, ch = Math.min(195, (H - 86) / 2);
      for (let i = 0; i < topN; i++) {
        rects.push({
          x: ox + i * (cw1 + gap1),
          y: oy + (i === 1 ? 24 : 0),
          w: cw1, h: ch,
          ang: (i % 2 === 0 ? -1 : 1) * (0.015 + r() * 0.012)
        });
      }
      const gap2 = botN === 2 ? 96 : gap1;
      const cw2 = botN === 2 ? Math.min(368, (W - gap2 - 40) / 2) : cw1;
      const row2W = botN * cw2 + (botN - 1) * gap2;
      const start2 = ox + (W - row2W) / 2;
      for (let j = 0; j < botN; j++) {
        /* orden derecha → izquierda para mantener zigzag continuo */
        const col = botN - 1 - j;
        rects.push({
          x: start2 + col * (cw2 + gap2),
          y: oy + H - ch - (j === 0 ? 18 : 0),
          w: cw2, h: ch,
          ang: (j % 2 === 0 ? 1 : -1) * (0.015 + r() * 0.012)
        });
      }
    }

    /* Flechas entre pasos */
    for (let i = 0; i < n - 1; i++) {
      const a = rects[i], b = rects[i + 1];
      const acx = a.x + a.w / 2, acy = a.y + a.h / 2;
      const bcx = b.x + b.w / 2, bcy = b.y + b.h / 2;
      const dx = bcx - acx, dy = bcy - acy;
      let x0, y0, x1, y1, cx1, cy1, cx2, cy2;
      if (Math.abs(dy) > a.h * 0.72 && Math.abs(dx) < a.w * 0.65) {
        /* hacia abajo */
        x0 = acx + 12; y0 = a.y + a.h + 14;
        x1 = bcx + 12; y1 = b.y - 10;
        cx1 = x0 + 26; cy1 = (y0 + y1) / 2;
        cx2 = x1 + 26; cy2 = (y0 + y1) / 2;
      } else if (dx > 0 && dy > a.h * 0.5) {
        /* escalera diagonal: sale por derecha, entra por arriba */
        x0 = a.x + a.w + 14; y0 = acy;
        x1 = bcx; y1 = b.y - 10;
        cx1 = x1; cy1 = y0;
        cx2 = x1; cy2 = y0 + (y1 - y0) * 0.5;
      } else if (dx > 0) {
        /* hacia la derecha */
        x0 = a.x + a.w + 16; y0 = acy;
        x1 = b.x - 10; y1 = bcy;
        const mx = (x0 + x1) / 2;
        cx1 = mx; cy1 = y0 - 8;
        cx2 = mx; cy2 = y1 + 8;
      } else {
        /* hacia la izquierda */
        x0 = a.x - 10; y0 = acy;
        x1 = b.x + b.w + 22; y1 = bcy;
        const mx = (x0 + x1) / 2;
        cx1 = mx; cy1 = y0 + 10;
        cx2 = mx; cy2 = y1 - 10;
      }
      flechaCurva(c, x0, y0, cx1, cy1, cx2, cy2, x1, y1, m.t);
    }

    /* Tarjetas de cada paso */
    const destIdx = focoDe(v);
    rects.forEach((rc, i) => {
      const dest = destIdx != null && Number(destIdx) === i;
      conGiro(c, rc.x + rc.w / 2, rc.y + rc.h / 2, rc.ang, () => {
        if (dest) {
          /* Tarjeta destacada en tinta oscura con borde claro para que destaque la sombra 14 px */
          caja(c, rc.x, rc.y, rc.w, rc.h, 24, "#FFFFFF", m.t, 5, 14);
          caja(c, rc.x + 6, rc.y + 6, rc.w - 12, rc.h - 12, 18, m.t, m.t, 2, 0);
        } else {
          caja(c, rc.x, rc.y, rc.w, rc.h, 24, "#FFFFFF", m.t, 5, 14);
        }
        /* Insignia numérica arriba a la izquierda */
        const bx = rc.x + 28, by = rc.y + 8, br = 24;
        c.beginPath();
        c.arc(bx + 4, by + 4, br, 0, Math.PI * 2);
        c.fillStyle = m.t;
        c.fill();
        c.beginPath();
        c.arc(bx, by, br, 0, Math.PI * 2);
        c.fillStyle = dest ? m.c : m.c;
        c.fill();
        c.strokeStyle = m.t;
        c.lineWidth = 4;
        c.stroke();
        unaLinea(c, String(i + 1), bx, by + 11, {
          maxW: 36, max: 30, min: 26, peso: 800, color: m.t, align: "center"
        });
        if (dest) {
          anillo(c, bx, by, br + 11, br + 9, m.m, s + i * 7, 6.5);
        }

        const box = ajustarTexto(c, pasos[i], {
          maxW: rc.w - 46,
          maxH: rc.h - 54,
          max: n >= 5 ? 32 : 36,
          prefMin: 30, min: 26,
          peso: dest ? 800 : 700,
          lh: 1.15, maxLines: 3
        });
        const ty = rc.y + 38 + Math.max(0, (rc.h - 50 - box.h) / 2);
        dibujarTexto(c, box, rc.x + 24, ty, dest ? "#FFFFFF" : m.t);
      });
    });
  }

  /* 3. BANDEJA */
  function bandeja(c, v, z, m, s) {
    const r = azar(s + 37);
    const items = Array.isArray(v.d) ? v.d : [];
    const n = items.length;
    if (!n) return;
    const padX = 48, padTop = 26, padBot = 28;
    const availH = z.h - padTop - padBot - 14;
    const cw = Math.min(z.w - padX * 2 - 44, 830);
    const gap = n > 4 ? 14 : 20;
    const ch = Math.max(98, Math.min(156, (availH - gap * (n - 1)) / n));
    const totH = n * ch + (n - 1) * gap;
    const startY = z.y + padTop + Math.max(0, (availH - totH) / 2);

    items.forEach((it, i) => {
      const tit = limpio(it[0]);
      const det = limpio(it[1]);
      const pend = !!it[2];
      const jit = (i % 2 === 0 ? -1 : 1) * (14 + r() * 14);
      const ang = (i % 2 === 0 ? -1 : 1) * (0.016 + r() * 0.022);
      const cx = z.x + (z.w - 14 - cw) / 2 + jit;
      const cy = startY + i * (ch + gap);

      conGiro(c, cx + cw / 2, cy + ch / 2, ang, () => {
        caja(c, cx, cy, cw, ch, 24, "#FFFFFF", m.t, 5, 14);

        /* banda izquierda sutil dentro de la tarjeta */
        c.save();
        rr(c, cx, cy, cw, ch, 24);
        c.clip();
        c.fillStyle = pend ? m.c : mezcla("#FFFFFF", m.t, 0.08);
        c.fillRect(cx, cy, 22, ch);
        c.strokeStyle = m.t;
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(cx + 22, cy);
        c.lineTo(cx + 22, cy + ch);
        c.stroke();
        c.restore();
        /* reafirma contorno */
        rr(c, cx, cy, cw, ch, 24);
        c.strokeStyle = m.t;
        c.lineWidth = 5;
        c.stroke();

        /* indicador de pendiente */
        const dotX = cx + 56, dotY = cy + ch / 2;
        if (pend) {
          c.beginPath();
          c.arc(dotX, dotY, 13, 0, Math.PI * 2);
          c.fillStyle = m.m;
          c.fill();
          c.strokeStyle = m.t;
          c.lineWidth = 4;
          c.stroke();
        } else {
          c.beginPath();
          c.arc(dotX, dotY, 10.5, 0, Math.PI * 2);
          c.fillStyle = "#FFFFFF";
          c.fill();
          c.strokeStyle = mezcla("#FFFFFF", m.t, 0.45);
          c.lineWidth = 3.5;
          c.stroke();
        }

        const tx = cx + 88;
        const tw = cw - 114;
        if (det) {
          const tPx = ch < 112 ? 32 : 36;
          const dPx = ch < 112 ? 28 : 30;
          const tY = cy + ch * 0.42;
          unaLinea(c, tit, tx, tY, { maxW: tw, max: tPx, min: 26, peso: 800, color: m.t });
          unaLinea(c, det, tx, cy + ch * 0.77, {
            maxW: tw, max: dPx, min: 26, peso: 500, color: mezcla("#FFFFFF", m.t, 0.7)
          });
        } else {
          const box = ajustarTexto(c, tit, { maxW: tw, maxH: ch - 28, max: 36, prefMin: 30, min: 26, peso: 800, maxLines: 2 });
          dibujarTexto(c, box, tx, cy + (ch - box.h) / 2, m.t);
        }
      });
    });
  }

  /* 4. PANEL */
  function panel(c, v, z, m, s) {
    const r = azar(s + 41);
    const corta = v.corta === true;
    const ang = -0.02 - r() * 0.01;
    const safe = cajaSegura(z, ang, 14, 10);
    const wx = safe.x;
    const wy = corta ? z.y + 22 : safe.y;
    const ww = safe.w;
    const wh = corta ? z.h + 44 : safe.h;

    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, ang, () => {
      caja(c, wx, wy, ww, wh, 26, "#FFFFFF", m.t, 5, 14);
      const visH = corta ? Math.min(wh, z.y + z.h - wy - 16) : wh;

      /* barra superior oscura */
      const th = 66;
      c.save();
      rr(c, wx, wy, ww, wh, 26);
      c.clip();
      c.fillStyle = m.t;
      c.fillRect(wx, wy, ww, th);
      c.restore();
      rr(c, wx, wy, ww, wh, 26);
      c.strokeStyle = m.t;
      c.lineWidth = 5;
      c.stroke();

      puntosBarra(c, wx + 36, wy + th / 2, m, true);
      if (limpio(v.titulo)) {
        unaLinea(c, v.titulo, wx + 124, wy + th / 2 + 11, {
          maxW: ww - 152, max: 32, min: 26, peso: 800, color: "#FFFFFF"
        });
      }

      const kpis = Array.isArray(v.d) ? v.d.slice(0, 4) : [];
      const barras = Array.isArray(v.barras) && v.barras.length ? v.barras : null;
      const ix = wx + 24, iy = wy + th + 22, iw = ww - 48, ih = visH - th - 44;

      const drawKpi = (item, x, y, w, h, idx) => {
        const nom = limpio(item[0]);
        const cif = limpio(item[1]);
        const dest = !!item[2];
        caja(c, x, y, w, h, 20, dest ? m.c : mezcla("#FFFFFF", m.t, 0.04), m.t, dest ? 5 : 4, dest ? 8 : 5);
        const nb = ajustarTexto(c, nom, {
          maxW: w - 32, maxH: Math.max(36, h * 0.44), max: 30, prefMin: 28, min: 26, peso: 600, lh: 1.08, maxLines: 2
        });
        dibujarTexto(c, nb, x + 18, y + 12, m.t);
        const maxFig = Math.min(68, Math.max(38, h * 0.4));
        const figW = unaLinea(c, cif, x + 18, y + h - 18, {
          maxW: w - 36, max: maxFig, min: 30, peso: 800, color: m.t
        });
        if (dest) {
          subraya(c, x + 16, y + h - 8, Math.min(figW + 6, w - 34), m.m, s + idx * 5, 6);
        }
      };

      const drawBars = (x, y, w, h) => {
        caja(c, x, y, w, h, 20, m.p, m.t, 4, 0);
        const padL = 22, padR = 22, padT = 26, padB = 22;
        const bwA = w - padL - padR, bhA = h - padT - padB;
        const mx = Math.max(1, ...barras.map(Number));
        const baseY = y + padT + bhA;

        /* líneas guía */
        c.strokeStyle = mezcla(m.p, m.t, 0.16);
        c.lineWidth = 2;
        for (let g = 1; g <= 3; g++) {
          const gy = y + padT + (bhA * g) / 4;
          c.beginPath();
          c.moveTo(x + padL, gy);
          c.lineTo(x + w - padR, gy);
          c.stroke();
        }
        const n = barras.length;
        const gap = Math.max(10, Math.min(20, bwA * 0.05));
        const barW = (bwA - gap * (n - 1)) / n;
        const maxIdx = barras.indexOf(Math.max(...barras));

        barras.forEach((val, i) => {
          const bh = Math.max(14, (Number(val) / mx) * bhA);
          const bx = x + padL + i * (barW + gap);
          const by = baseY - bh;
          const esMax = i === maxIdx;
          caja(c, bx, by, barW, bh, [10, 10, 0, 0], esMax ? m.c : mezcla("#FFFFFF", m.t, 0.12), m.t, 4, 0);
          if (!esMax) trama(c, bx, by, barW, bh, [10, 10, 0, 0], mezcla("#FFFFFF", m.t, 0.36), 14, 2);
          if (esMax) {
            c.beginPath();
            c.arc(bx + barW / 2, Math.max(y + 13, by - 12), 6, 0, Math.PI * 2);
            c.fillStyle = m.m;
            c.fill();
          }
        });
        c.strokeStyle = m.t;
        c.lineWidth = 4.5;
        c.beginPath();
        c.moveTo(x + padL - 6, baseY);
        c.lineTo(x + w - padR + 6, baseY);
        c.stroke();
      };

      if (barras) {
        if (kpis.length >= 4) {
          /* 2×2 izquierda + barras derecha */
          const leftW = Math.round(iw * 0.58);
          const rightW = iw - leftW - 20;
          const g = 16;
          const cw = (leftW - g) / 2, ch = (ih - g) / 2;
          kpis.forEach((it, i) => {
            drawKpi(it, ix + (i % 2) * (cw + g), iy + Math.floor(i / 2) * (ch + g), cw, ch, i);
          });
          drawBars(ix + leftW + 20, iy, rightW, ih);
        } else {
          /* fila de KPIs arriba + barras abajo */
          const kpiH = Math.min(200, Math.round(ih * 0.45));
          const g = 18;
          if (kpis.length) {
            const cw = (iw - g * (kpis.length - 1)) / kpis.length;
            kpis.forEach((it, i) => drawKpi(it, ix + i * (cw + g), iy, cw, kpiH, i));
          }
          drawBars(ix, iy + (kpis.length ? kpiH + 20 : 0), iw, ih - (kpis.length ? kpiH + 20 : 0));
        }
      } else if (kpis.length >= 4) {
        const g = 20, cw = (iw - g) / 2, ch = (ih - g) / 2;
        kpis.forEach((it, i) => drawKpi(it, ix + (i % 2) * (cw + g), iy + Math.floor(i / 2) * (ch + g), cw, ch, i));
      } else if (kpis.length) {
        const g = 20, cw = (iw - g * (kpis.length - 1)) / kpis.length;
        kpis.forEach((it, i) => drawKpi(it, ix + i * (cw + g), iy, cw, ih, i));
      }
    });
  }

  /* 5. AGENDA */
  function agenda(c, v, z, m, s) {
    const r = azar(s + 53);
    const corta = v.corta === true;
    const dias = Array.isArray(v.dias) && v.dias.length ? v.dias : null;
    const bloques = Array.isArray(v.d) ? v.d : [];
    const maxDia = bloques.reduce((a, b) => Math.max(a, Number(b[0]) || 0), 0);
    const cols = Math.max(1, Math.min(7, dias ? dias.length : Math.max(5, maxDia + 1)));

    const ang = cols >= 6 ? 0.012 + r() * 0.005 : 0.018 + r() * 0.01;
    const safe = cajaSegura(z, ang, 14, cols >= 6 ? 4 : 10);
    const wx = safe.x, ww = safe.w;
    const wy = corta ? z.y + 22 : safe.y;
    const wh = corta ? z.h + 50 : safe.h;

    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, ang, () => {
      caja(c, wx, wy, ww, wh, 26, "#FFFFFF", m.t, 5, 14);
      const visBot = corta ? Math.min(wy + wh - 16, z.y + z.h - 14) : wy + wh - 14;

      c.save();
      rr(c, wx, wy, ww, wh, 26);
      c.clip();

      const railW = cols >= 6 ? 12 : 28;
      const gx = wx + railW, gw = ww - railW - 6;
      const colW = gw / cols;
      const hh = dias ? 68 : 22;

      if (dias) {
        c.fillStyle = m.c;
        c.fillRect(wx, wy, ww, hh);
        c.strokeStyle = m.t;
        c.lineWidth = 4.5;
        c.beginPath();
        c.moveTo(wx, wy + hh);
        c.lineTo(wx + ww, wy + hh);
        c.stroke();

        for (let i = 0; i < cols; i++) {
          unaLinea(c, dias[i] || "", gx + (i + 0.5) * colW, wy + hh / 2 + 12, {
            maxW: colW - 8, max: 34, min: 26, peso: 800, color: m.t, align: "center"
          });
        }
      }

      const gy = wy + hh + 12;
      const gh = Math.max(120, visBot - gy);

      /* líneas horizontales sutiles + marcas en el borde izquierdo */
      for (let h = 1; h <= 4; h++) {
        const ly = gy + (gh * h) / 5;
        c.strokeStyle = mezcla("#FFFFFF", m.t, 0.12);
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(gx, ly);
        c.lineTo(wx + ww, ly);
        c.stroke();
        c.strokeStyle = m.t;
        c.lineWidth = 3.5;
        c.beginPath();
        c.moveTo(wx + 6, ly);
        c.lineTo(wx + railW - 4, ly);
        c.stroke();
      }
      /* divisores verticales de columnas */
      for (let i = 0; i < cols; i++) {
        const lx = gx + i * colW;
        c.strokeStyle = mezcla("#FFFFFF", m.t, i === 0 ? 0.35 : 0.18);
        c.lineWidth = i === 0 ? 3 : 2.5;
        c.beginPath();
        c.moveTo(lx, wy + hh);
        c.lineTo(lx, wy + wh);
        c.stroke();
      }

      /* bloques de agenda */
      for (const b of bloques) {
        const dia = Math.max(0, Math.min(cols - 1, Number(b[0]) || 0));
        const ini = Math.max(0, Math.min(0.92, Number(b[1]) || 0));
        const alt = Math.max(0.08, Math.min(1 - ini, Number(b[2]) || 0.18));
        const txt = limpio(b[3]);
        const dest = !!b[4];

        const mg = cols >= 6 ? 3 : 7;
        const bx = gx + dia * colW + mg;
        const bw = colW - mg * 2;
        let by = gy + ini * gh;
        let bh = Math.max(txt ? 54 : 34, alt * gh);
        if (by + bh > gy + gh) {
          by = Math.max(gy, gy + gh - bh);
          bh = Math.min(bh, gy + gh - by);
        }

        const fill = dest ? m.c : (txt ? "#FFFFFF" : mezcla("#FFFFFF", m.t, 0.08));
        caja(c, bx, by, bw, bh, 15, fill, m.t, 4, dest ? 6 : 0);
        if (!dest && !txt) {
          trama(c, bx, by, bw, bh, 15, mezcla("#FFFFFF", m.t, 0.34), 14, 2);
        }
        if (dest) {
          c.save();
          rr(c, bx, by, bw, bh, 15);
          c.clip();
          c.fillStyle = m.m;
          c.fillRect(bx, by, 6, bh);
          c.restore();
          rr(c, bx, by, bw, bh, 15);
          c.strokeStyle = m.t;
          c.lineWidth = 4;
          c.stroke();
        }
        if (txt) {
          const padL = dest ? 10 : 5;
          const padR = 4;
          const box = ajustarTexto(c, txt, {
            maxW: bw - padL - padR,
            maxH: bh - 12,
            max: cols >= 6 ? 27 : 30, prefMin: 26, min: 26,
            peso: dest ? 700 : 600,
            lh: 1.08, maxLines: bh > 86 ? 3 : 2
          });
          dibujarTexto(c, box, bx + padL, by + Math.max(6, (bh - box.h) / 2), m.t);
        }
      }

      c.restore();
      rr(c, wx, wy, ww, wh, 26);
      c.strokeStyle = m.t;
      c.lineWidth = 5;
      c.stroke();
    });
  }

  /* 6. TERMINAL */
  function terminal(c, v, z, m, s) {
    const r = azar(s + 61);
    const corta = v.corta === true;
    const ang = -0.02 - r() * 0.012;
    const safe = cajaSegura(z, ang, 14, 10);
    const wx = safe.x, ww = safe.w;
    const wy = corta ? z.y + 22 : safe.y;
    const wh = corta ? z.h + 50 : safe.h;

    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, ang, () => {
      /* Marco claro fino + contorno tinta + sombra dura tinta para que la ventana oscura no se funda con su sombra */
      caja(c, wx, wy, ww, wh, 26, "#FFFFFF", m.t, 5, 14);
      const inset = 7;
      const ix = wx + inset, iy = wy + inset, iw = ww - inset * 2, ih = wh - inset * 2;
      caja(c, ix, iy, iw, ih, 20, m.t, m.t, 2, 0);

      const visBot = corta ? Math.min(iy + ih - 14, z.y + z.h - 14) : iy + ih - 14;
      const th = 62;
      c.save();
      rr(c, ix, iy, iw, ih, 20);
      c.clip();

      /* barra superior */
      c.strokeStyle = mezcla(m.t, "#FFFFFF", 0.22);
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(ix, iy + th);
      c.lineTo(ix + iw, iy + th);
      c.stroke();

      puntosBarra(c, ix + 34, iy + th / 2, m, true);
      if (limpio(v.titulo)) {
        unaLinea(c, v.titulo, ix + 122, iy + th / 2 + 11, {
          maxW: iw - 150, max: 32, min: 26, peso: 800, color: m.c
        });
      }

      const rows = Array.isArray(v.d) ? v.d : [];
      const topY = iy + th + 16;
      const availH = Math.max(80, visBot - topY);
      const n = rows.length;
      if (n) {
        const rowH = Math.min(106, availH / n);
        /* medir ancho de columna de hora */
        c.font = f(30, 700);
        const horaW = Math.max(
          0,
          ...rows.map(q => {
            const h = limpio(q[0]);
            return h ? c.measureText(h).width + 20 : 0;
          })
        );
        const hayEstado = rows.some(q => !!limpio(q[2]));
        const pillW = hayEstado ? 142 : 0;

        rows.forEach((q, i) => {
          const ry = topY + i * rowH;
          if (i > 0) {
            c.strokeStyle = mezcla(m.t, "#FFFFFF", 0.14);
            c.lineWidth = 2;
            c.beginPath();
            c.moveTo(ix + 24, ry);
            c.lineTo(ix + iw - 24, ry);
            c.stroke();
          }
          const hora = limpio(q[0]);
          const txt = limpio(q[1]);
          const est = String(q[2] || "").toLowerCase().trim();

          let curX = ix + 26;
          if (hora) {
            unaLinea(c, hora, curX, ry + rowH / 2 + 10, {
              maxW: horaW, max: 30, min: 26, peso: 700, color: m.c
            });
            curX += horaW + 8;
          }
          const txtW = ix + iw - 24 - curX - (pillW ? pillW + 18 : 0);
          const box = ajustarTexto(c, txt, {
            maxW: Math.max(80, txtW),
            maxH: rowH - 12,
            max: 32, prefMin: 30, min: 26,
            peso: 600, lh: 1.14, maxLines: rowH > 78 ? 2 : 1
          });
          dibujarTexto(c, box, curX, ry + (rowH - box.h) / 2, "#FFFFFF");

          if (est) {
            const px = ix + iw - 24 - pillW;
            const ph = Math.min(46, rowH - 16);
            const py = ry + (rowH - ph) / 2;
            if (est === "ok") {
              caja(c, px, py, pillW, ph, 14, m.c, m.c, 0, 0);
              /* check geométrico */
              c.strokeStyle = m.t;
              c.lineWidth = 4;
              c.lineCap = "round";
              c.lineJoin = "round";
              c.beginPath();
              c.moveTo(px + 20, py + ph / 2);
              c.lineTo(px + 28, py + ph / 2 + 8);
              c.lineTo(px + 42, py + ph / 2 - 8);
              c.stroke();
              unaLinea(c, "OK", px + 54, py + ph / 2 + 10, {
                maxW: pillW - 64, max: 28, min: 26, peso: 800, color: m.t
              });
            } else if (est === "falla") {
              caja(c, px, py, pillW, ph, 14, m.m, "#FFFFFF", 3, 0);
              unaLinea(c, "FALLA", px + pillW / 2, py + ph / 2 + 10, {
                maxW: pillW - 18, max: 26, min: 26, peso: 800, color: "#FFFFFF", align: "center"
              });
            } else {
              caja(c, px, py, pillW, ph, 14, mezcla(m.t, "#FFFFFF", 0.1), "#FFFFFF", 3, 0);
              unaLinea(c, est === "espera" ? "ESPERA" : est.toUpperCase(), px + pillW / 2, py + ph / 2 + 10, {
                maxW: pillW - 18, max: 26, min: 26, peso: 700, color: "#FFFFFF", align: "center"
              });
            }
          }
        });
      }
      c.restore();
    });
  }

  /* 7. HOJA */
  function hoja(c, v, z, m, s) {
    const r = azar(s + 71);
    const corta = v.corta === true;
    const ang = -0.018 - r() * 0.01;
    const safe = cajaSegura(z, ang, 14, 10);
    const wx = safe.x, ww = safe.w;
    const wy = corta ? z.y + 22 : safe.y;
    const wh = corta ? z.h + 50 : safe.h;

    const cols = Array.isArray(v.cols) ? v.cols : [];
    const rows = Array.isArray(v.d) ? v.d : [];
    const nCols = Math.max(cols.length, ...rows.map(rw => rw.length), 1);
    const fk = focoDe(v);
    const k = Array.isArray(fk) && fk.length >= 2 ? fk : null;
    const pestanas = Array.isArray(v.pestanas) && v.pestanas.length ? v.pestanas : null;

    let selRect = null;

    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, ang, () => {
      caja(c, wx, wy, ww, wh, 26, "#FFFFFF", m.t, 5, 14);
      const visBot = corta ? Math.min(wy + wh, z.y + z.h - 6) : wy + wh;

      c.save();
      rr(c, wx, wy, ww, wh, 26);
      c.clip();

      const topBar = 44;
      c.fillStyle = m.t;
      c.fillRect(wx, wy, ww, topBar);
      puntosBarra(c, wx + 32, wy + topBar / 2, m, true);

      const gutter = 54;
      const tabH = pestanas && !corta ? 58 : 0;
      const headH = cols.length ? 60 : 0;
      const gridY = wy + topBar;
      const gridW = ww - gutter;
      const colW = gridW / nCols;

      /* cabecera de columnas */
      if (cols.length) {
        c.fillStyle = mezcla("#FFFFFF", m.t, 0.08);
        c.fillRect(wx, gridY, ww, headH);
        if (k && k[1] >= 0 && k[1] < nCols) {
          c.fillStyle = m.c;
          c.fillRect(wx + gutter + k[1] * colW, gridY, colW, headH);
        }
        c.strokeStyle = m.t;
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(wx, gridY + headH);
        c.lineTo(wx + ww, gridY + headH);
        c.stroke();

        for (let ci = 0; ci < nCols; ci++) {
          unaLinea(c, cols[ci] ?? "", wx + gutter + ci * colW + 14, gridY + headH / 2 + 11, {
            maxW: colW - 24, max: 30, min: 26, peso: 800, color: m.t
          });
        }
      }

      /* filas */
      const bodyY = gridY + headH;
      const bodyBot = visBot - tabH;
      const bodyH = Math.max(80, bodyBot - bodyY);
      const nRows = Math.max(1, rows.length);
      const rowH = Math.min(92, Math.max(54, bodyH / nRows));

      /* canal izquierdo de números de fila */
      c.fillStyle = mezcla("#FFFFFF", m.t, 0.05);
      c.fillRect(wx, bodyY, gutter, wh - (bodyY - wy) - tabH);

      rows.forEach((rw, ri) => {
        const ry = bodyY + ri * rowH;
        if (ry > bodyBot) return;
        if (k && k[0] === ri) {
          c.fillStyle = m.c;
          c.fillRect(wx, ry, gutter, rowH);
        }
        unaLinea(c, String(ri + 1), wx + gutter / 2, ry + rowH / 2 + 10, {
          maxW: gutter - 8, max: 26, min: 26, peso: 700,
          color: k && k[0] === ri ? m.t : mezcla("#FFFFFF", m.t, 0.55), align: "center"
        });

        for (let ci = 0; ci < nCols; ci++) {
          const cx = wx + gutter + ci * colW;
          const val = limpio(rw[ci] ?? "");
          const isSel = k && k[0] === ri && k[1] === ci;
          if (isSel) {
            c.fillStyle = m.c;
            c.fillRect(cx, ry, colW, rowH);
            selRect = { x: cx, y: ry, w: colW, h: rowH };
          }
          const esNum = /^[+\-−$€%]?\s?\d[\d.,\s/%]*(?:h|min|seg|s|km|kg|g|m|días|mes)?$/i.test(val);
          unaLinea(c, val, esNum ? cx + colW - 14 : cx + 14, ry + rowH / 2 + 10, {
            maxW: colW - 26, max: 30, min: 26,
            peso: isSel ? 800 : 600, color: m.t,
            align: esNum ? "right" : "left"
          });
        }
        c.strokeStyle = mezcla("#FFFFFF", m.t, 0.25);
        c.lineWidth = 2.5;
        c.beginPath();
        c.moveTo(wx, ry + rowH);
        c.lineTo(wx + ww, ry + rowH);
        c.stroke();
      });

      /* líneas verticales de columnas */
      for (let ci = 0; ci <= nCols; ci++) {
        const lx = wx + gutter + ci * colW;
        c.strokeStyle = ci === 0 ? m.t : mezcla("#FFFFFF", m.t, 0.28);
        c.lineWidth = ci === 0 ? 3.5 : 2.5;
        c.beginPath();
        c.moveTo(lx, gridY);
        c.lineTo(lx, bodyBot);
        c.stroke();
      }

      /* borde destacado de celda k */
      if (selRect) {
        c.strokeStyle = m.m;
        c.lineWidth = 5;
        c.strokeRect(selRect.x + 2.5, selRect.y + 2.5, selRect.w - 5, selRect.h - 5);
        c.fillStyle = m.m;
        c.fillRect(selRect.x + selRect.w - 11, selRect.y + selRect.h - 11, 13, 13);
        c.strokeStyle = m.t;
        c.lineWidth = 2.5;
        c.strokeRect(selRect.x + selRect.w - 11, selRect.y + selRect.h - 11, 13, 13);
      }

      /* pestañas inferiores (solo si vienen y caben) */
      if (pestanas && tabH > 0) {
        const ty = wy + wh - tabH;
        c.fillStyle = mezcla("#FFFFFF", m.t, 0.08);
        c.fillRect(wx, ty, ww, tabH);
        c.strokeStyle = m.t;
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(wx, ty);
        c.lineTo(wx + ww, ty);
        c.stroke();

        let tx = wx + 22;
        const maxTabW = Math.min(240, (ww - 44) / pestanas.length - 10);
        pestanas.forEach((nom, i) => {
          const tLim = limpio(nom);
          c.font = f(26, i === 0 ? 800 : 600);
          const tw = Math.min(maxTabW, Math.max(106, c.measureText(tLim).width + 36));
          if (tx + tw > wx + ww - 16) return;
          if (i === 0) {
            c.fillStyle = "#FFFFFF";
            c.fillRect(tx, ty - 2, tw, tabH - 4);
            c.fillStyle = m.c;
            c.fillRect(tx, ty + tabH - 12, tw, 8);
            c.strokeStyle = m.t;
            c.lineWidth = 3.5;
            c.beginPath();
            c.moveTo(tx, ty);
            c.lineTo(tx, ty + tabH - 4);
            c.lineTo(tx + tw, ty + tabH - 4);
            c.lineTo(tx + tw, ty);
            c.stroke();
          } else {
            c.strokeStyle = mezcla("#FFFFFF", m.t, 0.3);
            c.lineWidth = 2.5;
            c.beginPath();
            c.moveTo(tx + tw, ty + 10);
            c.lineTo(tx + tw, ty + tabH - 10);
            c.stroke();
          }
          unaLinea(c, tLim, tx + tw / 2, ty + tabH / 2 + 8, {
            maxW: tw - 20, max: 26, min: 26, peso: i === 0 ? 800 : 600, color: m.t, align: "center"
          });
          tx += tw + 8;
        });
      }

      c.restore();
      rr(c, wx, wy, ww, wh, 26);
      c.strokeStyle = m.t;
      c.lineWidth = 5;
      c.stroke();

      /* cursor sobre la celda destacada (por encima del borde) */
      if (selRect) {
        cursor(c, selRect.x + selRect.w - 18, selRect.y + selRect.h - 14, m, 1.05);
      }
    });
  }

  /* 8. DOCUMENTO */
  function documento(c, v, z, m, s) {
    const r = azar(s + 83);
    const corta = v.corta === true;
    const ang = 0.02 + r() * 0.012;
    const safe = cajaSegura(z, ang, 14, 14);
    const ww = Math.min(safe.w - 30, 790);
    const wh = corta ? z.h + 56 : safe.h - 6;
    const wx = z.x + (z.w - 14 - ww) / 2;
    const wy = corta ? z.y + 26 : z.y + (z.h - 14 - wh) / 2 + 4;

    /* segunda hoja detrás asomando sutilmente */
    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, -ang * 1.15, () => {
      caja(c, wx + 12, wy - 6, ww, wh, 24, m.p, m.t, 4, 0);
    });

    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, ang, () => {
      caja(c, wx, wy, ww, wh, 24, "#FFFFFF", m.t, 5, 14);
      const visBot = corta ? Math.min(wy + wh - 24, z.y + z.h - 24) : wy + wh - 24;

      const padX = 48;
      let cy = wy + 44;
      const cw = ww - padX * 2;

      if (limpio(v.titulo)) {
        const tb = ajustarTexto(c, v.titulo, {
          maxW: cw, maxH: 100, max: 44, prefMin: 34, min: 28, peso: 800, lh: 1.08, maxLines: 2
        });
        cy = dibujarTexto(c, tb, wx + padX, cy, m.t) + 14;
        c.strokeStyle = m.t;
        c.lineWidth = 4.5;
        c.beginPath();
        c.moveTo(wx + padX, cy);
        c.lineTo(wx + ww - padX, cy);
        c.stroke();
        cy += 24;
      }

      const items = Array.isArray(v.d) ? v.d : [];
      const availH = Math.max(80, visBot - cy);
      let px = 34, gap = 26, boxes = [];

      for (let k = 0; k < 6; k++) {
        boxes = items.map(it => {
          const txt = limpio(Array.isArray(it) ? it[0] : it);
          const modo = Array.isArray(it) ? String(it[1] || "").toLowerCase().trim() : "";
          const box = ajustarTexto(c, txt, {
            maxW: cw - 12,
            maxH: Math.max(40, availH / Math.max(1, items.length)),
            max: px, prefMin: Math.min(px, 30), min: 26,
            peso: modo === "resalta" ? 800 : 600, lh: 1.24, maxLines: 2
          });
          return { box, modo };
        });
        const tot = boxes.reduce((a, b) => a + b.box.h, 0) + gap * Math.max(0, boxes.length - 1);
        if (tot <= availH) break;
        if (px > 26) px = Math.max(26, px - 2);
        else gap = Math.max(10, gap - 3);
      }

      let lastCur = null;
      boxes.forEach((it, idx) => {
        if (cy + it.box.h > visBot + 4) return;
        const { box, modo } = it;
        c.font = f(box.px, box.peso);

        if (modo === "resalta") {
          box.lines.forEach((ln, li) => {
            const lw = c.measureText(ln).width;
            const ly = cy + li * box.lh;
            c.save();
            c.fillStyle = m.c;
            c.beginPath();
            c.moveTo(wx + padX - 8, ly + 4);
            c.lineTo(wx + padX + lw + 10, ly + 1);
            c.lineTo(wx + padX + lw + 6, ly + box.px * 1.06);
            c.lineTo(wx + padX - 10, ly + box.px * 1.09);
            c.closePath();
            c.fill();
            c.restore();
          });
        }

        const col = modo === "tacha" ? mezcla("#FFFFFF", m.t, 0.56) : m.t;
        dibujarTexto(c, box, wx + padX, cy, col);

        if (modo === "tacha") {
          box.lines.forEach((ln, li) => {
            const lw = c.measureText(ln).width;
            const ly = cy + li * box.lh + box.px * 0.52;
            tachaLinea(c, wx + padX, ly, lw, m.m, s + idx * 11 + li * 3, 7);
          });
        }

        if (box.lines.length) {
          const lastLn = box.lines[box.lines.length - 1];
          const lw = c.measureText(lastLn).width;
          lastCur = {
            x: wx + padX + lw + 8,
            y: cy + (box.lines.length - 1) * box.lh - 2,
            h: box.px * 1.06
          };
        }
        cy += box.h + gap;
      });

      /* cursor de escritura al final */
      if (lastCur) {
        c.fillStyle = m.m;
        rr(c, lastCur.x, lastCur.y, 6, lastCur.h, 3);
        c.fill();
      }
    });
  }

  /* 9. PERFIL */
  function perfil(c, v, z, m, s) {
    const r = azar(s + 97);
    const corta = v.corta === true;
    const ang = -0.02 - r() * 0.01;
    const safe = cajaSegura(z, ang, 14, 18);
    const ww = Math.min(safe.w - 32, 740);
    const wh = corta ? z.h + 72 : safe.h - 8;
    const wx = z.x + (z.w - 14 - ww) / 2;
    const wy = corta ? z.y + 26 : z.y + (z.h - 14 - wh) / 2;

    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, ang, () => {
      caja(c, wx, wy, ww, wh, 30, "#FFFFFF", m.t, 5, 14);
      const visBot = corta ? Math.min(wy + wh - 18, z.y + z.h - 18) : wy + wh - 22;

      /* foto de perfil */
      const ar = 62;
      const ax = wx + 38 + ar, ay = wy + 36 + ar;
      c.save();
      c.beginPath();
      c.arc(ax, ay, ar, 0, Math.PI * 2);
      c.fillStyle = m.c;
      c.fill();
      c.clip();
      silueta(c, ax, ay + 12, ar * 0.9, m.t, null, 0, 0);
      c.restore();
      c.beginPath();
      c.arc(ax, ay, ar, 0, Math.PI * 2);
      c.strokeStyle = m.t;
      c.lineWidth = 5;
      c.stroke();

      /* nombre y bio */
      const tx = ax + ar + 36;
      const tw = wx + ww - 40 - tx;
      let ty = wy + 28;
      const nom = limpio(v.nombre);
      const bio = limpio(v.bio);
      if (nom) {
        unaLinea(c, nom, tx, ty + 32, { maxW: tw, max: 38, min: 26, peso: 800, color: m.t });
        ty += 60;
      }
      let bioBox = null;
      const bioTop = ty;
      if (bio) {
        bioBox = ajustarTexto(c, bio, {
          maxW: tw - 12, maxH: 108, max: 30, prefMin: 28, min: 26, peso: 500, lh: 1.18, maxLines: 3
        });
        ty = dibujarTexto(c, bioBox, tx + 6, ty, mezcla("#FFFFFF", m.t, 0.8));
      }

      /* divisor */
      const divY = Math.max(ay + ar + 26, ty + 20);
      c.strokeStyle = m.t;
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(wx + 24, divY);
      c.lineTo(wx + ww - 24, divY);
      c.stroke();

      /* grilla de publicaciones (3 columnas × 2 filas) */
      const gx = wx + 30, gy = divY + 20, gw = ww - 60;
      const gap = 16;
      const tileW = (gw - gap * 2) / 3;
      const availGH = Math.max(120, (corta ? wy + wh - 24 : visBot) - gy);
      const rowsG = availGH >= 220 ? 2 : 1;
      const tileH = Math.min(tileW * 0.88, (availGH - gap * (rowsG - 1)) / rowsG);

      c.save();
      rr(c, wx, wy, ww, wh, 30);
      c.clip();
      for (let ri = 0; ri < rowsG; ri++) {
        for (let ci = 0; ci < 3; ci++) {
          const idx = ri * 3 + ci;
          const x = gx + ci * (tileW + gap);
          const y = gy + ri * (tileH + gap);
          const bg = idx === 1 || idx === 4 ? m.c : mezcla("#FFFFFF", m.t, 0.06);
          caja(c, x, y, tileW, tileH, 16, bg, m.t, 4, 0);
          if (idx === 0 || idx === 3) {
            trama(c, x, y, tileW, tileH, 16, mezcla("#FFFFFF", m.t, 0.28), 16, 2);
          } else if (idx === 2 || idx === 5) {
            /* geometría abstracta de post */
            c.fillStyle = mezcla("#FFFFFF", m.t, 0.22);
            rr(c, x + 16, y + 18, tileW - 32, tileH * 0.36, 8); c.fill();
            rr(c, x + 16, y + tileH * 0.64, tileW * 0.56, 10, 5); c.fill();
          } else {
            /* círculo gráfico editorial en los tiles de color */
            c.beginPath();
            c.arc(x + tileW * 0.68, y + tileH * 0.56, Math.min(tileW, tileH) * 0.22, 0, Math.PI * 2);
            c.fillStyle = "#FFFFFF";
            c.fill();
            c.strokeStyle = m.t;
            c.lineWidth = 3.5;
            c.stroke();
          }
        }
      }
      c.restore();
      rr(c, wx, wy, ww, wh, 30);
      c.strokeStyle = m.t;
      c.lineWidth = 5;
      c.stroke();

      /* anillo a mano según parte destacada */
      const fk = focoDe(v);
      if (fk === "foto") {
        anillo(c, ax, ay, ar + 22, ar + 18, m.m, s + 3, 9);
      } else if (fk === "bio" && bioBox) {
        const bw = Math.max(120, bioBox.w);
        anillo(c, tx + 6 + bw / 2, bioTop + bioBox.h / 2 + 2, bw * 0.62, bioBox.h * 0.72, m.m, s + 5, 8);
      } else if (fk === "grilla") {
        const ghVis = Math.min(rowsG * tileH + (rowsG - 1) * gap, visBot - gy);
        anillo(c, gx + gw / 2, gy + ghVis / 2, gw / 2 + 18, ghVis / 2 + 16, m.m, s + 7, 9);
      }
    });
  }

  /* 10. LLAMADA */
  function llamada(c, v, z, m, s) {
    const r = azar(s + 109);
    const corta = v.corta === true;
    const ang = 0.018 + r() * 0.01;
    const safe = cajaSegura(z, ang, 14, 10);
    const wx = safe.x, ww = safe.w;
    const wy = corta ? z.y + 22 : safe.y;
    const wh = corta ? z.h + 44 : safe.h;

    const notas = Array.isArray(v.notas) && v.notas.length ? v.notas : null;

    conGiro(c, wx + ww / 2, wy + Math.min(wh, z.h) / 2, ang, () => {
      caja(c, wx, wy, ww, wh, 26, "#FFFFFF", m.t, 5, 14);
      const visH = corta ? Math.min(wh, z.y + z.h - wy - 14) : wh;
      const th = 66;

      c.save();
      rr(c, wx, wy, ww, wh, 26);
      c.clip();
      c.fillStyle = m.t;
      c.fillRect(wx, wy, ww, th);
      c.restore();
      rr(c, wx, wy, ww, wh, 26);
      c.strokeStyle = m.t;
      c.lineWidth = 5;
      c.stroke();

      puntosBarra(c, wx + 36, wy + th / 2, m, true);
      const tiempo = limpio(v.tiempo);
      let tiempoW = 0;
      if (tiempo) {
        c.font = f(28, 800);
        tiempoW = Math.min(180, c.measureText(tiempo).width + 52);
        const px = wx + ww - 22 - tiempoW, py = wy + 12, ph = th - 24;
        caja(c, px, py, tiempoW, ph, 16, m.c, m.t, 3, 0);
        c.beginPath();
        c.arc(px + 20, py + ph / 2, 6.5, 0, Math.PI * 2);
        c.fillStyle = m.m;
        c.fill();
        unaLinea(c, tiempo, px + 34, py + ph / 2 + 10, {
          maxW: tiempoW - 44, max: 28, min: 26, peso: 800, color: m.t
        });
      }
      if (limpio(v.titulo)) {
        unaLinea(c, v.titulo, wx + 124, wy + th / 2 + 11, {
          maxW: ww - 150 - (tiempoW ? tiempoW + 18 : 0),
          max: 32, min: 26, peso: 800, color: "#FFFFFF"
        });
      }

      const ix = wx + 22, iy = wy + th + 20, iw = ww - 44, ih = visH - th - 40;
      const vidW = notas ? Math.round(iw * 0.53) : iw;
      const ctrlH = 56;
      const feedH = Math.max(150, ih - ctrlH - 16);
      const gap = 16;
      const fW = (vidW - gap) / 2;

      /* dos personas en silueta simple */
      [0, 1].forEach(idx => {
        const fx = ix + idx * (fW + gap);
        const bg = idx === 0 ? m.c : mezcla("#FFFFFF", m.t, 0.1);
        caja(c, fx, iy, fW, feedH, 20, bg, m.t, 4.5, 0);
        c.save();
        rr(c, fx, iy, fW, feedH, 20);
        c.clip();
        const rad = Math.min(fW * 0.44, feedH * 0.42);
        silueta(
          c,
          fx + fW / 2,
          iy + feedH * 0.54,
          rad,
          idx === 0 ? "#FFFFFF" : m.t,
          idx === 0 ? m.t : null,
          idx === 0 ? 4.5 : 0,
          idx
        );
        c.restore();
        rr(c, fx, iy, fW, feedH, 20);
        c.strokeStyle = m.t;
        c.lineWidth = 4.5;
        c.stroke();
      });

      /* barra de controles geométricos */
      const cy = iy + feedH + 16 + ctrlH / 2;
      const ccx = ix + vidW / 2;
      /* mic */
      caja(c, ccx - 98, cy - 22, 44, 44, 22, "#FFFFFF", m.t, 4, 0);
      c.fillStyle = m.t;
      rr(c, ccx - 82, cy - 12, 12, 18, 6); c.fill();
      c.strokeStyle = m.t; c.lineWidth = 3.5;
      c.beginPath(); c.arc(ccx - 76, cy + 2, 10, 0, Math.PI); c.stroke();
      /* cámara */
      caja(c, ccx - 36, cy - 22, 44, 44, 22, "#FFFFFF", m.t, 4, 0);
      c.fillStyle = m.t;
      rr(c, ccx - 26, cy - 8, 17, 16, 4); c.fill();
      c.beginPath(); c.moveTo(ccx - 8, cy); c.lineTo(ccx, cy - 7); c.lineTo(ccx, cy + 7); c.closePath(); c.fill();
      /* colgar */
      caja(c, ccx + 26, cy - 22, 74, 44, 22, m.m, m.t, 4, 0);
      c.strokeStyle = "#FFFFFF"; c.lineWidth = 5; c.lineCap = "round";
      c.beginPath(); c.arc(ccx + 63, cy + 12, 18, Math.PI * 1.18, Math.PI * 1.82); c.stroke();

      /* panel de notas (solo si viene) */
      if (notas) {
        const nx = ix + vidW + 18, nw = iw - vidW - 18;
        caja(c, nx, iy, nw, ih, 20, m.p, m.t, 4.5, 0);
        const pad = 20;
        let ny = iy + pad;
        const availNH = ih - pad * 2;
        let px = 32, ngap = 22, nBoxes = [];
        for (let k = 0; k < 5; k++) {
          nBoxes = notas.map(t => ajustarTexto(c, t, {
            maxW: nw - pad * 2 - 28,
            maxH: Math.max(36, availNH / notas.length),
            max: px, prefMin: Math.min(px, 28), min: 26, peso: 600, lh: 1.18, maxLines: 3
          }));
          const tot = nBoxes.reduce((a, b) => a + b.h, 0) + ngap * Math.max(0, nBoxes.length - 1);
          if (tot <= availNH) break;
          if (px > 26) px = Math.max(26, px - 2);
          else ngap = Math.max(10, ngap - 3);
        }
        nBoxes.forEach((b, i) => {
          if (ny + b.h > iy + ih - 10) return;
          if (i > 0) {
            c.strokeStyle = mezcla(m.p, m.t, 0.16);
            c.lineWidth = 2;
            c.beginPath();
            c.moveTo(nx + pad, ny - ngap / 2);
            c.lineTo(nx + nw - pad, ny - ngap / 2);
            c.stroke();
          }
          caja(c, nx + pad, ny + 8, 16, 16, 4, m.c, m.t, 3, 0);
          dibujarTexto(c, b, nx + pad + 26, ny, m.t);
          ny += b.h + ngap;
        });
      }
    });
  }

  /* 11. PERMISO */
  function permiso(c, v, z, m, s) {
    const r = azar(s + 127);
    const ang = -0.022 - r() * 0.012;
    const safe = cajaSegura(z, ang, 14, 14);
    const ww = Math.min(safe.w - 30, 810);
    const padX = 44;
    const topBar = 58;

    const tit = limpio(v.titulo);
    const txt = limpio(v.texto);
    const si = limpio(v.si);
    const no = limpio(v.no);

    const tb = tit ? ajustarTexto(c, tit, { maxW: ww - padX * 2, maxH: 120, max: 46, prefMin: 34, min: 28, peso: 800, lh: 1.06, maxLines: 2 }) : null;
    const bb = txt ? ajustarTexto(c, txt, { maxW: ww - padX * 2, maxH: 170, max: 34, prefMin: 30, min: 26, peso: 500, lh: 1.24, maxLines: 4 }) : null;
    const btnH = (si || no) ? 78 : 0;

    const contentH = topBar + 34 + (tb ? tb.h + 18 : 0) + (bb ? bb.h + 26 : 0) + (btnH ? 24 + btnH + 34 : 26);
    const wh = Math.min(safe.h, Math.max(320, contentH));
    const wx = z.x + (z.w - 14 - ww) / 2;
    const wy = z.y + (z.h - 14 - wh) / 2;

    conGiro(c, wx + ww / 2, wy + wh / 2, ang, () => {
      caja(c, wx, wy, ww, wh, 30, "#FFFFFF", m.t, 6, 14);

      c.save();
      rr(c, wx, wy, ww, wh, 30);
      c.clip();
      c.fillStyle = m.t;
      c.fillRect(wx, wy, ww, topBar);
      c.restore();
      rr(c, wx, wy, ww, wh, 30);
      c.strokeStyle = m.t;
      c.lineWidth = 6;
      c.stroke();

      puntosBarra(c, wx + 38, wy + topBar / 2, m, true);

      let cy = wy + topBar + 32;
      if (tb) cy = dibujarTexto(c, tb, wx + padX, cy, m.t) + 16;
      if (bb) cy = dibujarTexto(c, bb, wx + padX, cy, mezcla("#FFFFFF", m.t, 0.8)) + 22;

      if (si || no) {
        const by = wy + wh - btnH - 34;
        c.strokeStyle = mezcla("#FFFFFF", m.t, 0.16);
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(wx + padX, by - 22);
        c.lineTo(wx + ww - padX, by - 22);
        c.stroke();

        const innerW = ww - padX * 2;
        const gap = 24;
        const bw = (si && no) ? (innerW - gap) / 2 : Math.min(340, innerW);

        if (no) {
          const nx = si ? wx + padX : wx + (ww - bw) / 2;
          caja(c, nx, by, bw, btnH, 20, "#FFFFFF", m.t, 5, 8);
          unaLinea(c, no, nx + bw / 2, by + btnH / 2 + 12, {
            maxW: bw - 32, max: 34, min: 26, peso: 800, color: m.t, align: "center"
          });
        }
        if (si) {
          const sx = no ? wx + padX + bw + gap : wx + (ww - bw) / 2;
          caja(c, sx, by, bw, btnH, 20, m.c, m.t, 5, 8);
          unaLinea(c, si, sx + bw / 2, by + btnH / 2 + 12, {
            maxW: bw - 32, max: 34, min: 26, peso: 800, color: m.t, align: "center"
          });
          /* cursor encima del botón de sí sin tapar el texto */
          cursor(c, sx + bw - 38, by + btnH - 22, m, 1.2);
        }
      }
    });
  }

  /* 12. VERSUS */
  function versus(c, v, z, m, s) {
    const r = azar(s + 139);
    const a = Array.isArray(v.a) ? v.a : [];
    const b = Array.isArray(v.b) ? v.b : [];
    const corta = v.corta === true;

    const padX = 28, padY = 26, gap = 22;
    const totalW = z.w - padX * 2 - 14;
    const wA = Math.round(totalW * 0.465);
    const wB = totalW - wA - gap;
    const hh = 76;

    /* Calcula altura equilibrada al contenido para evitar grandes huecos vacíos */
    const maxItems = Math.max(a.length - 1, b.length - 1, 1);
    const estH = hh + 42 + maxItems * 96 + 24;
    const maxH = z.h - padY * 2 - 42;
    const hBase = corta ? Math.min(z.h - 24, Math.max(460, estH + 40)) : Math.min(maxH, Math.max(360, estH));
    const baseY = z.y + Math.max(padY, (z.h - 14 - hBase - 26) / 2);

    const xA = z.x + padX, yA = baseY;
    const xB = xA + wA + gap, yB = baseY + 26;
    const angA = -0.026 - r() * 0.01;
    const angB = 0.022 + r() * 0.01;

    const drawWin = (arr, x, y, w, h, ang, dest) => {
      const tit = limpio(arr[0]);
      const lines = arr.slice(1).map(limpio).filter(Boolean);
      const visBot = corta ? Math.min(y + h - 18, z.y + z.h - 14) : y + h - 18;

      conGiro(c, x + w / 2, y + Math.min(h, z.h) / 2, ang, () => {
        const bg = dest ? "#FFFFFF" : mezcla("#FFFFFF", m.t, 0.04);
        caja(c, x, y, w, h, 24, bg, m.t, dest ? 6 : 5, dest ? 14 : 11);

        c.save();
        rr(c, x, y, w, h, 24);
        c.clip();
        c.fillStyle = dest ? m.c : mezcla("#FFFFFF", m.t, 0.14);
        c.fillRect(x, y, w, hh);
        if (!dest) trama(c, x, y, w, hh, 0, mezcla("#FFFFFF", m.t, 0.25), 14, 2);
        c.strokeStyle = m.t;
        c.lineWidth = dest ? 5 : 4;
        c.beginPath();
        c.moveTo(x, y + hh);
        c.lineTo(x + w, y + hh);
        c.stroke();
        c.restore();

        rr(c, x, y, w, h, 24);
        c.strokeStyle = m.t;
        c.lineWidth = dest ? 6 : 5;
        c.stroke();

        if (tit) {
          unaLinea(c, tit, x + 24, y + hh / 2 + 12, {
            maxW: w - (dest ? 78 : 48), max: dest ? 36 : 34, min: 26, peso: 800, color: m.t
          });
        }
        if (dest) {
          const bx = x + w - 36, by = y + hh / 2;
          c.beginPath();
          c.arc(bx, by, 18, 0, Math.PI * 2);
          c.fillStyle = m.m;
          c.fill();
          c.strokeStyle = m.t;
          c.lineWidth = 3.5;
          c.stroke();
          c.strokeStyle = "#FFFFFF";
          c.lineWidth = 4;
          c.lineCap = "round";
          c.lineJoin = "round";
          c.beginPath();
          c.moveTo(bx - 8, by);
          c.lineTo(bx - 2, by + 6);
          c.lineTo(bx + 9, by - 7);
          c.stroke();
        }

        const topY = y + hh + 24;
        const availH = Math.max(80, visBot - topY);
        let px = dest ? 34 : 32, lgap = 26, boxes = [];
        for (let k = 0; k < 6; k++) {
          boxes = lines.map(ln => ajustarTexto(c, ln, {
            maxW: w - 76,
            maxH: Math.max(40, availH / Math.max(1, lines.length)),
            max: px, prefMin: Math.min(px, 28), min: 26,
            peso: dest ? 700 : 500, lh: 1.18, maxLines: 2
          }));
          const tot = boxes.reduce((acc, q) => acc + q.h, 0) + lgap * Math.max(0, boxes.length - 1);
          if (tot <= availH) break;
          if (px > 26) px = Math.max(26, px - 2);
          else lgap = Math.max(12, lgap - 3);
        }

        const tot = boxes.reduce((acc, q) => acc + q.h, 0) + lgap * Math.max(0, boxes.length - 1);
        let cy = topY + Math.max(0, (availH - tot) * 0.35);
        boxes.forEach((bx, idx) => {
          if (cy + bx.h > visBot + 4) return;
          if (idx > 0) {
            c.strokeStyle = mezcla("#FFFFFF", m.t, 0.12);
            c.lineWidth = 2;
            c.beginPath();
            c.moveTo(x + 24, cy - lgap / 2);
            c.lineTo(x + w - 24, cy - lgap / 2);
            c.stroke();
          }
          if (dest) {
            c.beginPath();
            c.arc(x + 30, cy + 17, 8.5, 0, Math.PI * 2);
            c.fillStyle = m.c;
            c.fill();
            c.strokeStyle = m.t;
            c.lineWidth = 3.5;
            c.stroke();
          } else {
            c.strokeStyle = mezcla("#FFFFFF", m.t, 0.55);
            c.lineWidth = 4;
            c.lineCap = "round";
            c.beginPath();
            c.moveTo(x + 23, cy + 17);
            c.lineTo(x + 37, cy + 17);
            c.stroke();
          }
          dibujarTexto(c, bx, x + 52, cy, dest ? m.t : mezcla("#FFFFFF", m.t, 0.72));
          cy += bx.h + lgap;
        });
      });
    };

    drawWin(a, xA, yA, wA, hBase, angA, false);
    drawWin(b, xB, yB, wB, hBase, angB, true);
  }

  /* 13. GRABAR */
  function grabar(c, v, z, m, s) {
    const r = azar(s + 149);
    const corta = v.corta === true;
    const ang = -0.022 - r() * 0.012;

    const pw = Math.min(z.w * 0.62, corta ? 520 : 480);
    const ph = corta ? Math.min(z.h * 0.79, 534) : Math.min(z.h * 0.74, 434);
    const px = z.x + (z.w - 14 - pw) / 2;
    const py = z.y + (corta ? 22 : 18);

    const cx = px + pw / 2;
    const baseTripode = py + ph + 16;
    const pieY = corta ? z.y + z.h + 40 : z.y + z.h - 16;

    /* trípode detrás y abajo */
    conGiro(c, cx, py + ph / 2, ang * 0.65, () => {
      const collarY = baseTripode + 12;
      /* pata central */
      c.strokeStyle = m.t;
      c.lineWidth = 14;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(cx, baseTripode - 14);
      c.lineTo(cx, pieY);
      c.stroke();
      /* patas laterales abiertas */
      const spread = Math.min(z.w * 0.25, corta ? 210 : 168);
      for (const dir of [-1, 1]) {
        c.strokeStyle = m.t;
        c.lineWidth = 16;
        c.beginPath();
        c.moveTo(cx + dir * 16, collarY + 8);
        c.lineTo(cx + dir * spread, pieY);
        c.stroke();
        /* tope de color en la pata */
        c.beginPath();
        c.arc(cx + dir * spread, pieY, 10, 0, Math.PI * 2);
        c.fillStyle = m.c;
        c.fill();
        c.strokeStyle = m.t;
        c.lineWidth = 4;
        c.stroke();
      }
      /* cabezal / collar del trípode */
      caja(c, cx - 34, collarY - 12, 68, 34, 12, m.c, m.t, 4.5, 6);
    });

    /* teléfono y mordazas de sujeción */
    conGiro(c, cx, py + ph / 2, ang, () => {
      /* mordazas laterales del soporte */
      const clampY = py + ph * 0.56;
      caja(c, px - 22, clampY - 34, 28, 68, 10, m.c, m.t, 4.5, 6);
      caja(c, px + pw - 6, clampY - 34, 28, 68, 10, m.c, m.t, 4.5, 6);

      const sc = telefonoMarco(c, px, py, pw, ph, m, 36, 14);

      c.save();
      rr(c, sc.x, sc.y, sc.w, sc.h, sc.r);
      c.clip();

      /* barra superior de grabación */
      const barH = 54;
      c.fillStyle = m.t;
      c.fillRect(sc.x, sc.y, sc.w, barH);
      /* punto REC */
      c.beginPath();
      c.arc(sc.x + 30, sc.y + barH / 2, 10, 0, Math.PI * 2);
      c.fillStyle = m.m;
      c.fill();
      c.strokeStyle = "#FFFFFF";
      c.lineWidth = 2.5;
      c.stroke();

      const tiempo = limpio(v.tiempo);
      if (tiempo) {
        unaLinea(c, tiempo, sc.x + 52, sc.y + barH / 2 + 10, {
          maxW: sc.w - 76, max: 30, min: 26, peso: 800, color: "#FFFFFF"
        });
      }

      /* líneas del guion */
      const recH = 70;
      const topY = sc.y + barH + 18;
      const botY = sc.y + sc.h - recH - 8;
      const availH = Math.max(70, botY - topY);
      const guion = Array.isArray(v.d) ? v.d.map(limpio).filter(Boolean) : [];

      let gpx = 34, ggap = 14, gBoxes = [];
      for (let k = 0; k < 6; k++) {
        gBoxes = guion.map((ln, idx) => ajustarTexto(c, ln, {
          maxW: sc.w - 48,
          maxH: Math.max(40, availH / Math.max(1, guion.length) + (idx === 0 ? 20 : 0)),
          max: idx === 0 ? gpx : Math.max(26, gpx - 2),
          prefMin: Math.min(gpx, 28), min: 26,
          peso: idx === 0 ? 800 : 600, lh: 1.15, maxLines: 3
        }));
        const tot = gBoxes.reduce((a, b, idx) => a + b.h + (idx === 0 ? 18 : 0), 0) + ggap * Math.max(0, gBoxes.length - 1);
        if (tot <= availH) break;
        if (gpx > 26) gpx = Math.max(26, gpx - 2);
        else ggap = Math.max(8, ggap - 3);
      }

      let cy = topY;
      gBoxes.forEach((bx, idx) => {
        if (cy + bx.h > botY + 4) return;
        if (idx === 0) {
          /* primera línea destacada como teleprompter */
          caja(c, sc.x + 16, cy - 6, sc.w - 32, bx.h + 16, 14, m.c, m.t, 3.5, 0);
          dibujarTexto(c, bx, sc.x + 26, cy + 2, m.t);
          cy += bx.h + 18 + ggap;
        } else {
          dibujarTexto(c, bx, sc.x + 26, cy, mezcla("#FFFFFF", m.t, 0.72));
          cy += bx.h + ggap;
        }
      });

      /* botón inferior de grabación activa */
      const rx = sc.x + sc.w / 2, ry = sc.y + sc.h - recH / 2 - 4;
      c.beginPath();
      c.arc(rx, ry, 24, 0, Math.PI * 2);
      c.fillStyle = "#FFFFFF";
      c.fill();
      c.strokeStyle = m.t;
      c.lineWidth = 4.5;
      c.stroke();
      rr(c, rx - 10, ry - 10, 20, 20, 5);
      c.fillStyle = m.m;
      c.fill();

      c.restore();
      rr(c, sc.x, sc.y, sc.w, sc.h, sc.r);
      c.strokeStyle = m.t;
      c.lineWidth = 4;
      c.stroke();
    });
  }

  /* 14. TELEFONO */
  function telefono(c, v, z, m, s) {
    const r = azar(s + 163);
    const corta = v.corta === true;
    const ang = 0.022 + r() * 0.014;
    const pw = Math.min(z.w - 72, corta ? 620 : 550);
    const ph = corta ? z.h + 120 : Math.min(z.h - 46, 558);
    const px = z.x + (z.w - 14 - pw) / 2;
    const py = corta ? z.y + 18 : z.y + (z.h - 14 - ph) / 2;

    conGiro(c, px + pw / 2, py + Math.min(ph, z.h) / 2, ang, () => {
      const sc = telefonoMarco(c, px, py, pw, ph, m, 40, 14);
      const visBot = corta ? Math.min(sc.y + sc.h - 18, z.y + z.h - 20) : sc.y + sc.h - 18;

      c.save();
      rr(c, sc.x, sc.y, sc.w, sc.h, sc.r);
      c.clip();

      const hora = limpio(v.hora);
      let topY = sc.y + 22;

      if (hora) {
        const bandH = corta ? 190 : 164;
        c.fillStyle = m.c;
        c.fillRect(sc.x, sc.y, sc.w, bandH);
        c.strokeStyle = m.t;
        c.lineWidth = 4.5;
        c.beginPath();
        c.moveTo(sc.x, sc.y + bandH);
        c.lineTo(sc.x + sc.w, sc.y + bandH);
        c.stroke();

        /* candado geométrico pequeño */
        const lx = sc.x + sc.w / 2, ly = sc.y + 28;
        c.strokeStyle = m.t;
        c.lineWidth = 3.5;
        c.beginPath();
        c.arc(lx, ly, 8, Math.PI, 0);
        c.stroke();
        caja(c, lx - 11, ly, 22, 16, 4, m.t, m.t, 1, 0);

        /* hora gigante */
        unaLinea(c, hora, sc.x + sc.w / 2, sc.y + bandH - 28, {
          maxW: sc.w - 48, max: corta ? 104 : 92, min: 48, peso: 800, color: m.t, align: "center"
        });
        topY = sc.y + bandH + 22;
      }

      /* notificaciones en pantalla */
      const notifs = Array.isArray(v.d) ? v.d : [];
      const availH = Math.max(80, visBot - topY);
      const padX = 22;
      let gap = 16, pxTxt = 32, cards = [];

      for (let k = 0; k < 5; k++) {
        cards = notifs.map(it => {
          const app = limpio(it[0]);
          const txt = limpio(it[1]);
          const box = ajustarTexto(c, txt, {
            maxW: sc.w - padX * 2 - 36,
            maxH: Math.max(40, availH / Math.max(1, notifs.length) - (app ? 56 : 24)),
            max: pxTxt, prefMin: Math.min(pxTxt, 30), min: 26, peso: 600, lh: 1.16, maxLines: 3
          });
          const ch = (app ? 46 : 16) + box.h + 22;
          return { app, box, ch };
        });
        const tot = cards.reduce((a, b) => a + b.ch, 0) + gap * Math.max(0, cards.length - 1);
        if (tot <= availH) break;
        if (pxTxt > 26) pxTxt = Math.max(26, pxTxt - 2);
        else gap = Math.max(10, gap - 3);
      }

      const tot = cards.reduce((a, b) => a + b.ch, 0) + gap * Math.max(0, cards.length - 1);
      let cy = topY + Math.max(0, Math.min(26, (availH - tot) / 2));

      cards.forEach(card => {
        if (cy + card.ch > visBot + 4) return;
        const cx = sc.x + padX, cw = sc.w - padX * 2;
        caja(c, cx, cy, cw, card.ch, 20, "#FFFFFF", m.t, 4, 7);
        let ty = cy + 16;
        if (card.app) {
          c.beginPath();
          c.arc(cx + 26, ty + 14, 7.5, 0, Math.PI * 2);
          c.fillStyle = m.m;
          c.fill();
          unaLinea(c, card.app, cx + 44, ty + 23, {
            maxW: cw - 62, max: 28, min: 26, peso: 800, color: m.t
          });
          ty += 38;
        }
        dibujarTexto(c, card.box, cx + 18, ty, mezcla("#FFFFFF", m.t, 0.85));
        cy += card.ch + gap;
      });

      c.restore();
      rr(c, sc.x, sc.y, sc.w, sc.h, sc.r);
      c.strokeStyle = m.t;
      c.lineWidth = 4;
      c.stroke();
    });
  }

  const DIBUJOS = {
    chat, flujo, bandeja, panel, agenda, terminal, hoja,
    documento, perfil, llamada, permiso, versus, grabar, telefono
  };

  const TIPOS = {
    chat: "Chat",
    flujo: "Flujo",
    bandeja: "Bandeja",
    panel: "Panel",
    agenda: "Agenda",
    terminal: "Terminal",
    hoja: "Hoja",
    documento: "Documento",
    perfil: "Perfil",
    llamada: "Llamada",
    permiso: "Permiso",
    versus: "Versus",
    grabar: "Grabar",
    telefono: "Teléfono"
  };

  function dibujar(c, v, z, m, s = 1) {
    if (!c || !v || !z || !m) return;
    const tipo = DIBUJOS[v.k] ? v.k : DIBUJOS[v.tipo] ? v.tipo : DIBUJOS[v.t] ? v.t : null;
    if (!tipo) return;
    const fn = DIBUJOS[tipo];
    c.save();
    c.beginPath();
    c.rect(z.x, z.y, z.w, z.h);
    c.clip();
    fn(c, v, z, m, Number(s) || 1);
    c.restore();
  }

  return { TIPOS, dibujar };
})();
