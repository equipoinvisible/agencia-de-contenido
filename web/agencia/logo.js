(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const PALAS = [
    ["a", "#FFC933"],
    ["b", "#3DDC84"],
    ["c", "#5CCBF2"],
    ["d", "#84A4DF"],
    ["e", "#F472B6"],
    ["f", "#A8FF60"],
    ["g", "#FF2E93"]
  ];

  // Geometría exacta: 7 palas idénticas rotadas 360/7 alrededor de (50, 50),
  // radio exterior 45.5, apertura heptagonal interior de radio inscrito 19.2 y luz uniforme de 1.7.
  const PALA_D = "M57.07 30.8H8.75A45.5 45.5 0 0 1 37.5 6.25Z";
  // Triángulo de play centrado ópticamente en (51.2, 50) con vértices suaves.
  const PLAY_D = "M45.45 41.84C45.45 40.32 47.09 39.37 48.41 40.13L61.22 47.53C62.54 48.29 62.54 50.19 61.22 50.95L48.41 58.35C47.09 59.11 45.45 58.16 45.45 56.64Z";

  let uid = 0;

  function elSvg(tag, attrs) {
    const el = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v != null && v !== false) el.setAttribute(k, String(v));
      }
    }
    return el;
  }

  function logo(tam = 32, opts = {}) {
    const size = Number(tam) > 0 ? Number(tam) : 32;
    const animar = Boolean(opts && opts.animar);
    const clipId = "ag-iris-clip-" + (++uid);

    const svg = elSvg("svg", {
      viewBox: "0 0 100 100",
      width: size,
      height: size,
      fill: "none",
      class: "ag-logo" + (animar ? " ag-logo-anim" : ""),
      role: "img",
      "aria-label": "Agencia de Marketing"
    });

    const defs = elSvg("defs");
    const clip = elSvg("clipPath", { id: clipId });
    clip.append(elSvg("circle", { cx: 50, cy: 50, r: 45.5 }));
    defs.append(clip);
    svg.append(defs);

    const iris = elSvg("g", { "clip-path": "url(#" + clipId + ")" });
    PALAS.forEach(([, color], i) => {
      const ang = (i * 360) / PALAS.length;
      const rot = elSvg("g", { transform: "rotate(" + ang.toFixed(4) + " 50 50)" });
      const pala = elSvg("path", {
        d: PALA_D,
        fill: color,
        class: "ag-logo-pala"
      });
      rot.append(pala);
      iris.append(rot);
    });
    svg.append(iris);

    const play = elSvg("path", {
      d: PLAY_D,
      fill: "currentColor",
      class: "ag-logo-play"
    });
    svg.append(play);

    return svg;
  }

  globalThis.Agencia = globalThis.Agencia || {};
  globalThis.Agencia.logo = logo;
})();
