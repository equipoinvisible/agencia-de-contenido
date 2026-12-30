function cambiarIdioma() {
  const lang = document.documentElement.lang === "es" ? "en" : "es";
  document.cookie = "agencia_lang=" + lang + "; Path=/; Max-Age=31536000; SameSite=Strict";
  location.reload();
}

function traductor(dic, partes = {}) {
  dic = {"Agencia de contenido":"Content agency", "de contenido":"for content", Semana:"Week", Grabar:"Film",
    Calendario:"Calendar", Cierre:"Closing", Sistema:"System", Idea:"Idea", "Sin fecha":"Undated",
    "esta semana":"this week", "Guion listo":"Script ready", "En edición":"Editing", Publicado:"Published",
    "Sin título":"Untitled", "Nada de marca esta semana.":"No brand activities this week.",
    "Más":"More", "Campaña":"Campaign", "Semana siguiente":"Next week", Todo:"All", Carrusel:"Carousel",
    Método:"Method", Equipo:"Team", Objeción:"Objection", Pregunta:"Question", "Frase de cierre":"Closing line",
    Técnica:"Technique", "Error a evitar":"Mistake to avoid", "Filtro Cal.com":"Cal.com filter", Borrador:"Draft",
    "En prueba":"Testing", Probada:"Tested", Ganadora:"Winner", Descartada:"Discarded",
    "Orden: Más recientes":"Sort: Latest", "Orden: Más usadas":"Sort: Most used", "Orden: Efectividad":"Sort: Effectiveness",
    "Antes de grabar":"Before filming", Evita:"Avoid", Mejor:"Better", "Guardar":"Save", "Cancelar":"Cancel", "Cerrar":"Close", ...partes, ...dic};
  const dias = "lunes martes miércoles jueves viernes sábado domingo".split(" ");
  const meses = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ");
  const nombres = Object.create(null);
  function agregar(lista, en) {
    lista.forEach((x,i) => {
      nombres[x] = en[i];
      nombres[x.slice(0,3)] = en[i].slice(0,3);
    });
  }
  agregar(dias, "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split(" "));
  agregar(meses, "January February March April May June July August September October November December".split(" "));
  Object.assign(nombres, {set:"Sep", sept:"Sep", setiembre:"September", mier:"Wed"});
  const nombre = x => nombres[x.toLowerCase().replace(/\.$/,"")];
  const dia = x => /^mar\.?$/i.test(x) ? "Tue" : nombre(x);
  const plural = (n, word) => n + " " + word + (+n === 1 ? "" : "s");
  const tipos = {reel:"reel", carrusel:"carousel", pieza:"piece", publicación:"post", cuenta:"account",
    bloque:"block", lámina:"slide", cuadro:"frame", llamada:"call", ficha:"record", revisión:"review",
    caso:"case", idea:"idea", historia:"story", foto:"photo", escena:"scene", día:"day", usada:"used"};
  const cuenta = (n, tipo) => {
    const k = tipo.replace(/ciones$/, "ción").replace(/siones$/, "sión").replace(/les$/, "l").replace(/s$/, "");
    return k === "usada" ? n+" used" : Object.hasOwn(tipos,k) && plural(n, tipos[k]);
  };
  // Solo generaliza ejemplos si las dos versiones conservan los mismos números y usuarios.
  const patrones = [];
  const variable = /@\w+(?:\.\w+)*|\d+/g;
  for (const [es,en] of Object.entries(dic)) {
    const partes = es.match(variable);
    if (!partes || partes.join("|") !== en.match(variable)?.join("|")) continue;
    const patron = es.split(variable).map(s => s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));
    const re = new RegExp("^" + partes.reduce((s,x,i) => s + (x.startsWith("@") ? "(@\\w+(?:\\.\\w+)*)" : "(\\d+)") + patron[i+1], patron[0]) + "$");
    patrones.push([re,en]);
  }
  // Frases que la app arma por trozos («Minuto » + «0–3»). Si lo demás está en español, es contenido de la persona y no se toca.
  const L = "[\\p{L}\\p{N}]", borde = new RegExp(L, "u");
  const trozos = Object.keys(partes).length && new RegExp(Object.keys(partes).sort((a,b) => b.length-a.length)
    .map(k => (borde.test(k[0]) ? `(?<!${L})` : "")+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(borde.test(k.at(-1)) ? `(?!${L})` : "")).join("|"), "gu");
  const espanol = /[áéíóúñ¿¡]|(?<!\p{L})(?:de|del|la|el|los|las|que|para|con|una|un|tu|se|y|por|al|en|es)(?!\p{L})/iu;
  const fechas = s => s.replace(/(?<!\p{L})(\d+ )?(\p{L}{3,10})\.?(?!\p{L})/gu, (x,n,p) => !nombre(p) ? x : (n || "")+(n ? nombre(p) : dia(p)));
  const vistos = new Map();
  function porPartes(s) {
    if (!trozos) return s;
    if (vistos.has(s)) return vistos.get(s);
    const resto = fechas(s.replace(trozos, " · "));
    const r = s.search(trozos) < 0 || espanol.test(resto) ? s : fechas(s.replace(trozos, x => partes[x]));
    if (vistos.size > 5000) vistos.clear();
    vistos.set(s, r);
    return r;
  }
  function traducir(s) {
    if (Object.hasOwn(dic,s)) return dic[s];
    if (/^[a-záéíóú]+\.?$/i.test(s) && nombre(s)) return dia(s);
    let m;
    if ((m = /^(La piden: |Fuente: |Computadora: |Dificultad: |Por qué: |Si te dice |Si )(.+)$/.exec(s)))
      return ({"La piden: ":"Requested by: ","Fuente: ":"Source: ","Computadora: ":"Computer: ","Dificultad: ":"Difficulty: ","Por qué: ":"Why: ","Si te dice ":"If they say ","Si ":"If "})[m[1]]+m[2];
    if ((m = /^([a-záéíóú]+) de (\d{4})$/i.exec(s)) && nombre(m[1])) return nombre(m[1])+" "+m[2];
    if ((m = /^(\d+)(?: ([a-z]+)\.?)?\s*[–-]\s*(\d+) ([a-z]+)\.?$/i.exec(s)) && nombre(m[4]) && (!m[2] || nombre(m[2])))
      return (nombre(m[2] || m[4]))+" "+m[1]+(m[2] ? " – "+nombre(m[4])+" " : "–")+m[3];
    if ((m = /^(?:(Sale el |Usada: |Historias · ))?(?:([a-záéíóú]+)\.?,? )?(\d{1,2})(?: (?:de )?([a-z]+)\.?)?$/i.exec(s)) &&
        (m[2] || m[4]) && (!m[2] || nombre(m[2])) && (!m[4] || nombre(m[4])))
      return ({"Sale el ":"Goes live ","Usada: ":"Used: ","Historias · ":"Stories · "}[m[1]] || "") +
        (m[2] ? dia(m[2])+(m[4] ? ", " : " ") : "")+(m[4] ? nombre(m[4])+" " : "")+m[3];
    if ((m = /^([a-záéíóú]+) (\d\d?:\d\d)$/i.exec(s)) && nombre(m[1])) return dia(m[1])+" "+m[2];
    if ((m = /^Semana del (\d+ [a-z]+) al (\d+ [a-z]+)$/.exec(s))) return "Week of "+traducir(m[1])+" to "+traducir(m[2]);
    if ((m = /^(\d+) bloques? de marca y (\d+) publica(?:ción|ciones)\. Toca uno para ver qué hacer y por qué\.$/.exec(s)))
      return plural(m[1],"brand block")+" and "+plural(m[2],"post")+". Tap one to see what to do and why.";
    if ((m = /^(\d+) reels? · ver guía$/.exec(s))) return plural(m[1],"reel")+" · view guide";
    if ((m = /^(Reel|Carrusel) \((próximo|publicado), ([^)]+)\): (.*?)(?:\. (Aprobado|Espera tu ok|Por grabar|Idea|Guion listo|En edición|Publicado))?$/.exec(s)))
      return (m[1] === "Reel" ? "Reel" : "Carousel")+(m[2] === "próximo" ? " (upcoming, " : " (published, ")+
        traducir(m[3])+"): "+m[4]+(m[5] ? ". "+traducir(m[5]) : "");
    if ((m = /^(\d+): (\d+) publica(?:ción|ciones), (\d+) bloques?(, grabación)?\. Abrir la semana$/.exec(s)))
      return m[1]+": "+plural(m[2],"post")+", "+plural(m[3],"block")+(m[4] ? ", filming" : "")+". Open week";
    if ((m = /^Cupo por marca esta semana \((\d+) cuentas?\)$/.exec(s))) return "Weekly quota per brand ("+plural(m[1],"account")+")";
    if ((m = /^de (\d+) piezas? de la semana$/.exec(s))) return "of "+plural(m[1],"weekly piece");
    if ((m = /^Faltan (\d+)R · (\d+)C$/.exec(s))) return "Missing "+m[1]+"R · "+m[2]+"C";
    if ((m = /^(\d+\/\d+) · faltan (\d+)R( \d+C)?$/.exec(s))) return m[1]+" · missing "+m[2]+"R"+(m[3] || "");
    if ((m = /^faltan? (\d+) (reels?|carrusel(?:es)?)(?: · (faltan? \d+ carrusel(?:es)?))?$/.exec(s)))
      return cuenta(m[1],m[2])+" missing"+(m[3] ? " · "+traducir(m[3]) : "");
    if ((m = /^(\d+) de (\d+)$/.exec(s))) return m[1]+" of "+m[2];
    if ((m = /^(\d+(?:\/\d+)?) ([a-záéíóú]+)$/.exec(s)) && cuenta(m[1],m[2])) return cuenta(m[1],m[2]);
    if ((m = /^Esta semana · (\d+) reels? por grabar$/.exec(s))) return "This week · "+plural(m[1],"reel")+" to film";
    if ((m = /^(@[\w.]+) · (\d+) láminas?$/.exec(s))) return m[1]+" · "+plural(m[2],"slide");
    if ((m = /^(\d+) (fichas?|revisi(?:ón|ones)) · colección (closing_\w+)$/.exec(s)))
      return cuenta(m[1],m[2])+" · collection "+m[3];
    if ((m = /^Ver guion \((\d+) bloques?\)$/.exec(s))) return "View script ("+plural(m[1],"block")+")";
    if (/[0-9@]/.test(s)) {
      for (const [re,en] of patrones) if ((m = re.exec(s))) {
        let i = 0;
        return en.replace(variable, () => m[++i]);
      }
    }
    return porPartes(s);
  }
  return s => s.replace(/^(\s*)([\s\S]*?)(\s*)$/, (_,a,b,c) => a+traducir(b)+c);
}

function observar(traducir) {
  const attrs = ["placeholder","title","aria-label"];
  function visitar(n) {
    const e = n.nodeType === 3 ? n.parentElement : n;
    if (!e?.closest || e.closest("script,style,noscript,[contenteditable], [translate=no]")) return;
    if (n.nodeType === 3) {
      if (!e.closest("input,textarea")) {
        if (!n.data.trim()) return;
        const texto = traducir(n.data);
        if (texto !== n.data) n.data = texto;
      }
      return;
    }
    for (const k of attrs) if (e.hasAttribute(k)) {
      const antes = e.getAttribute(k), despues = traducir(antes);
      if (antes !== despues) e.setAttribute(k, despues);
    }
    if (!e.matches("input,textarea")) e.childNodes.forEach(visitar);
  }
  const observer = new MutationObserver(cambios => {
    observer.disconnect();
    for (const c of cambios) {
      if (c.type === "childList") c.addedNodes.forEach(visitar);
      else visitar(c.target);
    }
    iniciar();
  });
  const iniciar = () => observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributeFilter:attrs});
  visitar(document.documentElement);
  iniciar();
}

if (typeof document !== "undefined" && document.documentElement.lang === "en")
  Promise.all(["en","partes"].map(x => fetch("/idioma/"+x+".json").then(r => r.json()))).then(([dic,partes]) => observar(traductor(dic,partes)));
