/* Convierte las piezas en láminas de 1080 × 1350 listas para subir.
     node carruseles/hacer.mjs                    todas las de piezas/
     node carruseles/hacer.mjs piezas/una.json    solo esa
   No publica ni manda nada. Necesita Node 22+ y Chrome o Edge. */
import {args,t} from "../idioma.mjs";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {navegador} from "./navegador.mjs";
import "./marcas.js";

const AQUI=path.dirname(fileURLToPath(import.meta.url)),RAIZ=path.dirname(AQUI),SALIDA=path.join(RAIZ,"salida");
const pedidas=args.filter(a=>!a.startsWith("--"));
const rutas=pedidas.length?pedidas:fs.readdirSync(path.join(RAIZ,"piezas")).filter(n=>n.endsWith(".json")).map(n=>path.join(RAIZ,"piezas",n));
const semilla=t=>[...t].reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0)|0,7)>>>0;
const {pestana,cerrar}=await navegador(AQUI),avisos=[];
let laminas=0;
try{
  const {ev}=await pestana();
  for(const ruta of rutas){
    const p=JSON.parse(fs.readFileSync(ruta,"utf8")),id=path.basename(ruta,".json").replace(/[^\w-]/g,"-");
    if(!p.slides?.length)continue;
    if(!globalThis.MARCAS[p.marca])throw Error(t(`${id}: la marca «${p.marca}» no está en marcas.js`,`${id}: brand "${p.marca}" is missing from marcas.js`));
    const d={marca:p.marca,at:globalThis.MARCAS[p.marca].at||"",semilla:semilla(id),titulo:p.titulo,fuentes:p.fuentes||[],slides:p.slides.map(s=>({t:s.t||"",b:s.b||"",f:s.f||"",v:s.v}))};
    const dir=path.join(SALIDA,id);
    fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
    for(let i=0;i<d.slides.length;i++){
      const r=await ev(`window.pintar(${JSON.stringify(d)},${i})`);
      if(!r.ok)avisos.push(t(`${id}, lámina ${i+1}: el texto no entra bien, acórtalo`,`${id}, slide ${i+1}: shorten the text to fit`));
      fs.writeFileSync(path.join(dir,String(i+1).padStart(2,"0")+".jpg"),Buffer.from(r.im.split(",")[1],"base64"));laminas++;
    }
    fs.writeFileSync(path.join(dir,"texto.txt"),(p.caption||"").trim()+"\n");
  }
}finally{await cerrar()}
console.log(t(`${laminas} láminas en ${SALIDA}`,`${laminas} slides in ${SALIDA}`));
for(const a of avisos)console.log(t("OJO: ","WARNING: ")+a);
process.exit(0);
