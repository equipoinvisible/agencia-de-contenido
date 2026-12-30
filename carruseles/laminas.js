/* Dibuja las láminas de los carruseles (1080 × 1350). Lo usa hacer.mjs.
   Laminas.dibujar(canvas, {marca, at, slides, fuentes, arte, semilla}, i)  → Promise
   Cada lámina: {t, b, f, v}. v es el dibujo o el gráfico; si falta, se elige una foto por el tema. */
globalThis.Laminas=(()=>{
const W=1080,H=1350,X=76,MW=W-2*X;
const ingles=globalThis.document?.documentElement.lang==="en";const M=globalThis.MARCAS;if(!M)throw Error(ingles?"Missing marcas.js":"Falta marcas.js");
const FT="'Bricolage Grotesque','Archivo Narrow',sans-serif",FS="'Source Serif 4',Georgia,serif";
const f=(px,peso=800,fam=FT)=>`${peso} ${Math.round(px)}px ${fam}`;
const mezcla=(a,b,q)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=h(a),B=h(b);return"#"+A.map((v,i)=>Math.round(v*(1-q)+B[i]*q).toString(16).padStart(2,"0")).join("")};
const azar=s=>()=>((s=Math.imul(s^s>>>15,2246822507)+0x9e3779b9|0)>>>0)/4294967296;
const limpio=t=>String(t||"").replace(/"([^"\n]+)"/g,"“$1”").replace(/(\d) (%|kg|g|kcal|km|min|cm|h|años|horas|minutos|semanas)(?![\p{L}])/giu,"$1\u00a0$2").replace(/\s+$/,"").trim();
/* ---- texto ---- */
function palabras(txt,marcar){const o=[];txt.split("\n").forEach((par,k)=>{if(k)o.push({n:1});for(const w of par.split(" ").filter(Boolean)){const fuerte=marcar&&/^[(“¿¡]?[+\-−]?\d[\d.,/:]*(\u00a0?(%|kg|g|kcal|km|min|cm|h|años|horas|minutos|semanas))?[).,;:”]*$/u.test(w)&&(/[%\u00a0]/.test(w)||w.replace(/\D/g,"").length>1);o.push({w,b:fuerte})}});return o}
function armar(c,ws,px,peso,fam,mw){const L=[[]];let x=0;c.font=f(px,peso,fam);const sp=c.measureText(" ").width;for(const q of ws){if(q.n){L.push([]);x=0;continue}c.font=f(px,q.b?800:peso,fam);const w=c.measureText(q.w).width;if(x&&x+w>mw){L.push([]);x=0}L[L.length-1].push({...q,x,a:w});x+=w+sp}return{L,ancho:Math.max(0,...L.map(l=>l.length?l[l.length-1].x+l[l.length-1].a:0))}}
/* Equilibra: usa el ancho más chico que no agrega líneas, para que no quede una palabra sola. */
function bloque(c,txt,o){const ws=palabras(limpio(txt),o.marcar);let px=o.max,r;for(;;px-=2){r=armar(c,ws,px,o.peso,o.fam,o.mw);const lh=px*(o.lh||1.05);if((r.ancho<=o.mw&&r.L.length*lh<=o.mh&&r.L.length<=(o.ml||99))||px<=o.min)break}
  if(o.balance&&r.L.length>1){let a=r.ancho*.55,b=o.mw;for(let k=0;k<9;k++){const m=(a+b)/2,q=armar(c,ws,px,o.peso,o.fam,m);if(q.L.length>r.L.length||q.ancho>m)a=m;else b=m}r=armar(c,ws,px,o.peso,o.fam,b)}
  return{...r,px,h:r.L.length*px*(o.lh||1.05),o}}
function poner(c,b,x,y,color){c.textBaseline="alphabetic";c.textAlign="left";c.fillStyle=color;const lh=b.px*(b.o.lh||1.05);b.L.forEach((l,i)=>l.forEach(q=>{c.font=f(b.px,q.b?800:b.o.peso,b.o.fam);c.fillText(q.w,x+q.x,y+b.px*.8+i*lh)}));return y+b.h}
const T=(c,txt,mw,mh,max,min,ml)=>bloque(c,txt,{max,min,mw,mh,ml,peso:800,lh:.95,balance:1}),B=(c,txt,mw,mh,max=46,min=32)=>bloque(c,txt,{max,min,mw,mh,peso:500,lh:1.3,marcar:1});
function una(c,t,x,y,px,peso,color,al="left",fam=FT,mw){t=limpio(t);c.font=f(px,peso,fam);while(mw&&px>18&&c.measureText(t).width>mw){px-=1;c.font=f(px,peso,fam)}c.textAlign=al;c.textBaseline="alphabetic";c.fillStyle=color;c.fillText(t,x,y);const w=c.measureText(t).width;c.textAlign="left";return w}
const miles=q=>{const [a,b]=String(q).split(".");return a.replace(/\B(?=(\d{3})+$)/g,".")+(b?","+b:"")};
/* ---- lápiz ---- */
function anillo(c,x,y,rx,ry,color,s=7,g=8){const r=azar(s);c.save();c.strokeStyle=color;c.lineWidth=g;c.lineCap="round";c.lineJoin="round";c.beginPath();const a0=-2.4+r()*.5,vu=Math.PI*2*1.12;for(let k=0;k<=70;k++){const q=k/70,a=a0+vu*q,e=1+.05*Math.sin(q*7+r()*.2)+(q-.5)*.07;const px=x+Math.cos(a)*rx*e,py=y+Math.sin(a)*ry*e;k?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.restore()}
function subraya(c,x,y,w,color,s=3,g=9){const r=azar(s);c.save();c.strokeStyle=color;c.lineWidth=g;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+w*.3,y-8-r()*6,x+w*.6,y+8,x+w,y-6);c.stroke();c.restore()}
/* ---- fotos ---- */
const cache=new Map(), impresas=new Map();
let base="img/";
const catalogo=marca=>globalThis.CATALOGO?.[marca]||{};
const nombres=marca=>Object.fromEntries(Object.entries(catalogo(marca)).map(([k,v])=>[k,v.n]));
function cargar(marca,n){
  const src=base+marca+"/"+n+".jpg";
  if(!cache.has(src)){
    if(cache.size>=32)cache.delete(cache.keys().next().value);
    cache.set(src,new Promise(ok=>{
      const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{cache.delete(src);ok(null)};i.src=src;
    }));
  }
  return cache.get(src);
}
const ACABADO=Object.fromEntries(Object.entries(M).map(([k,v])=>[k,v.acabado||{}]));
const matrices=new Map();
// A 45 grados, la distancia al centro ordena el encendido de cada punto.
// El rango acumulado conserva la cobertura de tinta en luces y sombras.
function matriz({trama,paso}){
  const k=trama+paso;
  if(matrices.has(k))return matrices.get(k);
  const lado=Math.round(paso*Math.SQRT2*16),a=new Float32Array(lado*lado);
  const fase=x=>Math.abs(x*16/lado-Math.round(x*16/lado));
  for(let y=0;y<lado;y++)for(let x=0;x<lado;x++){
    const u=fase(x+y),v=fase(x-y);
    a[y*lado+x]=trama==="lineas"?2*u:u*u+v*v;
  }
  const orden=a.slice().sort(),rango=new Map();
  for(let i=0;i<orden.length;){
    let j=i+1;while(orden[j]===orden[i])j++;
    rango.set(orden[i],(i+j)*127.5/a.length);i=j;
  }
  const m={lado,a:a.map(x=>rango.get(x))};matrices.set(k,m);return m;
}
function imprimir(c,im,x,y,w,h,tinta,q,p,marca){
  const estilo=ACABADO[marca]||{},an=Math.max(1,Math.round(w)),al=Math.max(1,Math.round(h));
  const key=JSON.stringify([im.src,an,al,p.cubre,p.fx,p.fy,tinta,estilo]);
  let t=impresas.get(key);
  if(!t){
    t=document.createElement("canvas");t.width=an;t.height=al;
    const d=t.getContext("2d",{willReadFrequently:true});d.imageSmoothingQuality="high";
    const escala=Math.max(an/im.width,al/im.height);
    const sw=p.cubre?an/escala:im.width,sh=p.cubre?al/escala:im.height;
    d.drawImage(im,(im.width-sw)*(p.fx??.5),(im.height-sh)*(p.fy??.5),sw,sh,0,0,an,al);
    const pix=d.getImageData(0,0,an,al),b=pix.data;
    const {a,lado}=estilo.trama?matriz(estilo):{},contraste=estilo.contraste||1,grano=estilo.grano||0;
    const intensidad=estilo.intensidad??.86,suavidad=(estilo.paso||9)/(estilo.trama==="lineas"?3:2.4);
    let seed=123;
    for(let j=0,k=0;j<al;j++){
      let pos=(j%lado)*lado,end=pos+lado;
      for(let i=0;i<an;i++,k+=4){
        let l=(b[k]*54+b[k+1]*183+b[k+2]*19)/256;
        if(a){
          const u=a[pos++];if(pos===end)pos-=lado;
          // Mezcla una fraccion de tono continuo para proteger detalles finos.
          const v=Math.min(255,Math.max(0,127.5+(l-u)*suavidad));
          l+=Math.min(intensidad,l/32,(255-l)/32)*(v-l);
        }else if(grano){
          seed=Math.imul(seed,1664525)+1013904223|0;
          l+=seed/2147483648*Math.min(grano,l,255-l);
        }else l=(l-128)*contraste+128;
        b[k]=b[k+1]=b[k+2]=l;
      }
    }
    d.putImageData(pix,0,0);
    d.globalCompositeOperation="lighten";d.fillStyle=tinta;d.fillRect(0,0,an,al);
    if(impresas.size>=10)impresas.delete(impresas.keys().next().value);
    impresas.set(key,t);
  }
  c.save();c.globalAlpha=q;c.globalCompositeOperation="multiply";c.drawImage(t,x,y);c.restore();
}
const huella=t=>[...String(t||"")].reduce((a,x)=>(a*31+x.charCodeAt(0))>>>0,7);
const interfaz=v=>v?.t==="ui"&&typeof globalThis.Pantallas?.dibujar==="function";
function elegir(d){
  const cat=catalogo(d.marca),giro=huella(d.titulo||d.slides[0]?.t);
  const fotos=Object.keys(cat).filter(k=>cat[k].modo!=="app"),us=new Set(),evitar=new Set(d.evitar);
  const admite=v=>!v?.t||v.t==="img"||(v.t==="ui"&&!interfaz(v));
  const pedidos=d.slides.map(({v})=>admite(v)&&v?.t!=="ui"&&fotos.includes(v?.i)?v.i:null);
  const reservados=new Set(pedidos);
  return d.slides.map(({t,b,v},i)=>{
    if(!admite(v))return null;
    let n=pedidos[i];
    if(!n||us.has(n)){
      const tx=[!i?d.titulo:"",t,b].filter(Boolean).join(" ");
      const candidatas=fotos.filter(k=>!us.has(k)&&(i?cat[k].interior!==false:!evitar.has(k)));
      const libres=candidatas.filter(k=>!reservados.has(k));
      let mejores=[],max=i?1:0;
      for(const k of (i||libres.length?libres:candidatas)){
        let pts=0;
        if(cat[k].temas)try{
          for(const m of tx.matchAll(new RegExp(cat[k].temas,"gi")))pts=Math.max(pts,m[0].length);
        }catch{} // Una expresion incorrecta no bloquea el resto de la marca.
        if(pts>max){mejores=[];max=pts}
        if(pts===max)mejores.push(k);
      }
      n=mejores[giro%mejores.length];
    }
    if(n)us.add(n);
    return n||null;
  });
}
function telefonos(c,imgs,v,m,y,piso,port){
  const par=!!imgs[1],h=piso-y;
  if(h<=32)return;
  function uno(im,cx,ang,factor){
    const a=im.width/im.height,w=Math.min(par?490:660,(port?h*a*1.65:(h-32)/(1/a+Math.abs(Math.sin(ang))))*factor),alto=w/a;
    c.save();c.translate(cx,y+alto/2+Math.abs(Math.sin(ang))*w/2+12);c.rotate(ang);
    function caja(dx,dy,r){
      c.beginPath();c.roundRect(-w/2+dx,-alto/2+dy,w,alto,r);
    }
    caja(16,19,w*.1);c.fillStyle=m.t;c.fill();
    caja(0,0,w*.1);c.fill();c.lineWidth=7;c.strokeStyle=m.p;c.stroke();
    const b=w*.035;
    c.beginPath();c.roundRect(-w/2+b,-alto/2+b,w-2*b,alto-2*b,w*.07);c.clip();
    c.drawImage(im,-w/2+b,-alto/2+b,w-2*b,alto-2*b);c.restore();
  }
  if(par)uno(imgs[1],710,.12,.89);
  uno(imgs[0],par?390:540,(v.giro??-6)*Math.PI/180,1);
}
function colocar(im,foto,y0,o={}){
  const a=im.width/im.height,z=H-y0;
  if(foto.modo==="lleno"&&!o.w)return{x:0,y:y0,w:W,h:z,cubre:1,fx:o.fx??foto.fx,fy:o.fy??foto.fy};
  if(foto.modo==="alto"&&!o.w&&!o.k&&!o.h)o={...o,k:Math.max(1,(o.port?980:760)/z),corta:1};

  let h=o.h||z*(o.k||(o.port?1.18:1))+(o.baja??30),w=h*a;if(w>W*1.25){w=W*1.18;h=w/a}if(o.w){w=o.w;h=w/a}const x=o.x??(w>W*.9?W-w+W*.14:o.corta?Math.max(W*.34,(W*1.36-w)/2):Math.max(W*.3,W-w-10));return{x,y:o.y??(o.corta?y0:H-h+(o.baja??30)*.5),w,h}}
/* ---- gráficos: zona y0..y1 ---- */
const G={
numero(c,m,v,y0,y1,s){const h=y1-y0;let px=Math.min(430,h*.72);c.font=f(px);while(c.measureText(limpio(v.n)).width>MW-60){px-=6;c.font=f(px)}const y=y0+(h-(v.txt?90:0))/2+px*.36,w=una(c,v.n,X,y,px,800,m.t);if(v.tacha)subraya(c,X-20,y-px*.33,w+40,m.m,s,16);else if(v.anillo!==0)anillo(c,X+w/2,y-px*.35,w/2+46,px*.52,m.m,s,10);if(v.txt){const b=B(c,v.txt,MW,110,42);poner(c,b,X,y+px*.22+20,m.t)}},
barras(c,m,v,y0,y1,s){if(v.eje){una(c,v.eje,X,y0+26,30,500,m.t,"left",FT,MW);y0+=46}const d=v.d,hay=d.some(x=>x[3]!=null),n=d.length,mx=v.max||Math.max(...d.map(x=>x[1])),h=(y1-y0)/n,gr=Math.min(n<4?128:92,h*.46),lab=Math.min(38,h*.24);const tx=d.map(x=>limpio(x[2]??String(x[1]).replace(".",",")+(v.u?"\u00a0"+v.u:"")));c.font=f(gr*.82);const tw=Math.max(...tx.map(q=>c.measureText(q).width))+26;c.fillStyle=m.t;d.forEach((x,i)=>{const y=y0+i*h+(h-gr-lab-18)/2+lab,dest=hay?!!x[3]:i===(v.k??0),txt=tx[i];una(c,x[0],X,y-6,lab,600,m.t,"left",FT,MW);c.font=f(gr*.82);const w=Math.max(14,(MW-tw)*x[1]/mx),by=y+26;
  c.fillStyle=dest?m.c:mezcla(m.p,m.t,.13);c.fillRect(X,by,w,gr);if(!dest){c.save();c.beginPath();c.rect(X,by,w,gr);c.clip();c.strokeStyle=mezcla(m.p,m.t,.42);c.lineWidth=2.5;for(let k=-gr;k<w+gr;k+=15){c.beginPath();c.moveTo(X+k,by+gr);c.lineTo(X+k+gr,by);c.stroke()}c.restore()}c.strokeStyle=m.t;c.lineWidth=4;c.strokeRect(X,by,w,gr);una(c,txt,X+w+24,by+gr*.79,gr*.82,800,m.t);if(v.anillo===i)anillo(c,X+w+tw/2,by+gr*.5,tw/2+14,gr*.56,m.m,s)})},
linea(c,m,v,y0,y1,s){const d=v.d,xs=d.map(q=>q[0]),ys=d.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),mn=v.min??Math.min(...ys)*.9,mx=v.max??Math.max(...ys)*1.08,L=X+(v.ey?26:0),R=W-X-30,A=y0+70,Z=y1-84,px=x=>L+(x-x0)/(x1-x0)*(R-L),py=y=>Z-(y-mn)/(mx-mn)*(Z-A);c.strokeStyle=mezcla(m.p,m.t,.16);c.lineWidth=2;for(let k=0;k<=4;k++){const y=A+(Z-A)*k/4;c.beginPath();c.moveTo(X,y);c.lineTo(W-X,y);c.stroke()}
  c.beginPath();d.forEach((q,i)=>i?c.lineTo(px(q[0]),py(q[1])):c.moveTo(px(q[0]),py(q[1])));c.lineTo(px(x1),Z);c.lineTo(px(x0),Z);c.closePath();c.fillStyle=m.c;c.globalAlpha=.55;c.fill();c.globalAlpha=1;c.beginPath();d.forEach((q,i)=>i?c.lineTo(px(q[0]),py(q[1])):c.moveTo(px(q[0]),py(q[1])));c.strokeStyle=m.t;c.lineWidth=8;c.lineJoin="round";c.stroke();c.beginPath();c.moveTo(X,Z);c.lineTo(W-X,Z);c.lineWidth=5;c.stroke();
  d.forEach((q,i)=>{c.beginPath();c.arc(px(q[0]),py(q[1]),13,0,7);c.fillStyle=i===v.k?m.m:m.p;c.fill();c.lineWidth=6;c.strokeStyle=m.t;c.stroke();if(q[2]){const cx=Math.min(Math.max(px(q[0]),X+70),W-X-70);una(c,q[2],cx,py(q[1])-34,42,800,m.t,"center")}if(q[3])una(c,q[3],Math.min(Math.max(px(q[0]),X+50),W-X-50),Z+44,30,600,m.t,"center")});if(v.ex)una(c,v.ex,W-X,Z+82,27,500,m.t,"right");if(v.ey)una(c,v.ey,X,y0+22,29,600,m.t);if(v.k!=null){const q=d[v.k];anillo(c,px(q[0]),py(q[1]),52,46,m.m,s)}},
personas(c,m,v,y0,y1,s){const de=v.de||100,txt=v.txt?64:0,col=v.col||(de<=10?5:[...Array(26).keys()].slice(5).reduce((a,k)=>{const g=Math.min(MW/k,(y1-y0-txt)/Math.ceil(de/k));return g>a[0]+.5&&de%k===0||g>a[0]*1.12?[g,k]:a},[0,10])[1]),fil=Math.ceil(de/col),g=Math.min(MW/col,(y1-y0-txt)/fil),r=g*.2,ox=X;for(let i=0;i<de;i++){const cx=ox+(i%col+.5)*g,cy=y0+(Math.floor(i/col)+.5)*g,on=i<v.n;c.fillStyle=on?m.c:m.p;c.strokeStyle=on?m.t:mezcla(m.p,m.t,.4);c.lineWidth=Math.max(2,g*.05);c.beginPath();c.arc(cx,cy-r*1.05,r*.82,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(cx-r*1.25,cy+r*1.95);c.quadraticCurveTo(cx-r*1.25,cy+r*.1,cx,cy+r*.1);c.quadraticCurveTo(cx+r*1.25,cy+r*.1,cx+r*1.25,cy+r*1.95);c.closePath();c.fill();c.stroke()}if(v.txt)una(c,v.txt,X,y0+fil*g+48,34,600,m.t,"left",FT,MW)},
rango(c,m,v,y0,y1,s){const y=(y0+y1)/2+30,px=q=>X+(q-v.min)/(v.max-v.min)*MW,paso=v.paso||(v.max-v.min)/10,n=Math.round((v.max-v.min)/paso);c.fillStyle=m.c;c.fillRect(px(v.a),y-150,px(v.b)-px(v.a),150);c.strokeStyle=m.t;c.lineWidth=4;c.strokeRect(px(v.a),y-150,px(v.b)-px(v.a),150);c.lineWidth=6;c.beginPath();c.moveTo(X,y);c.lineTo(W-X,y);c.stroke();for(let k=0;k<=n*5;k++){const xx=X+MW*k/(n*5),g=k%5===0;c.lineWidth=g?5:2.5;c.beginPath();c.moveTo(xx,y);c.lineTo(xx,y+(g?46:24));c.stroke()}const ca=v.cada||Math.ceil(n/6);for(let k=0;k<=n;k+=ca)una(c,miles(+(v.min+k*paso).toFixed(2)),X+MW*k/n,y+92,36,600,m.t,k===0?"left":k===n?"right":"center");
  const t=limpio(v.n||`${v.a} a ${v.b}`),mid=(px(v.a)+px(v.b))/2;c.font=f(130);const w=c.measureText(t).width,cx=Math.min(Math.max(mid,X+w/2),W-X-w/2);una(c,t,cx,y-190,130,800,m.t,"center");anillo(c,cx,y-236,w/2+44,88,m.m,s,9);if(v.txt)una(c,v.txt,X,y+162,34,500,m.t,"left",FT,MW)},
tabla(c,m,v,y0,y1){const n=v.d.length,h=Math.min(118,(y1-y0)/n);c.strokeStyle=m.t;v.d.forEach((q,i)=>{const y=y0+i*h;c.lineWidth=i?2:5;c.beginPath();c.moveTo(X,y);c.lineTo(W-X,y);c.stroke();const px=Math.min(46,h*.42),dest=i===v.k;c.font=f(px);const w=c.measureText(limpio(q[1])).width;if(dest){c.fillStyle=m.c;c.fillRect(X,y+3,MW,h-5)}una(c,q[0],X+(dest?18:0),y+h*.63,px*.92,600,m.t,"left",FT,MW-w-60);una(c,q[1],W-X-(dest?18:0),y+h*.63,px,800,m.t,"right")});c.lineWidth=5;c.beginPath();c.moveTo(X,y0+n*h);c.lineTo(W-X,y0+n*h);c.stroke()},
lista(c,m,v,y0,y1){const n=v.d.length,h=Math.min(196,(y1-y0)/n);const op={max:58,min:26,mw:MW-126,mh:h-20,peso:600,lh:1.1},tam=Math.min(...v.d.map(q=>bloque(c,q,op).px));v.d.forEach((q,i)=>{const y=y0+i*h;c.fillStyle=m.c;c.strokeStyle=m.t;c.lineWidth=5;c.beginPath();c.arc(X+44,y+h/2,43,0,7);c.fill();c.stroke();una(c,v.x||String(i+1),X+44,y+h/2+18,52,800,m.t,"center");const b=bloque(c,q,{...op,max:tam,min:tam});poner(c,b,X+120,y+(h-b.h)/2+2,m.t)})},
/* Varios rangos sobre la misma escala. */
rangos(c,m,v,y0,y1){const n=v.d.length,ej=90,h=(y1-y0-ej)/n,gr=Math.min(110,h*.42),px=q=>X+(q-v.min)/(v.max-v.min)*MW;c.strokeStyle=mezcla(m.p,m.t,.2);c.lineWidth=2;const k=v.marcas||[v.min,(v.min+v.max)/2,v.max];for(const q of k){c.beginPath();c.moveTo(px(q),y0);c.lineTo(px(q),y1-ej+10);c.stroke();una(c,miles(q),px(q),y1-ej+48,30,600,m.t,q===v.min?"left":q===v.max?"right":"center")}if(v.txt)una(c,v.txt,X,y1-2,28,500,m.t,"left",FT,MW);
  v.d.forEach((q,i)=>{const y=y0+i*h+h*.36,on=q[4]!==false;una(c,q[0],X,y-18,36,600,m.t,"left",FT,MW-330);una(c,q[3]||miles(q[1])+(ingles?" to ":" a ")+miles(q[2]),W-X,y-16,46,800,m.t,"right");c.fillStyle=mezcla(m.p,m.t,.07);c.fillRect(X,y,MW,gr);c.fillStyle=on?m.c:mezcla(m.p,m.t,.3);c.fillRect(px(q[1]),y,px(q[2])-px(q[1]),gr);c.strokeStyle=m.t;c.lineWidth=4;c.strokeRect(px(q[1]),y,px(q[2])-px(q[1]),gr)})},
/* El plato dividido: d = [[parte de 0 a 1, nombre, destacar]] */
plato(c,m,v,y0,y1){const R=Math.min((y1-y0)/2-8,330),cx=X+R+(v.cx||0),cy=(y0+y1)/2;c.fillStyle="#fff";c.strokeStyle=m.t;c.lineWidth=6;c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.stroke();c.lineWidth=3;c.beginPath();c.arc(cx,cy,R*.86,0,7);c.stroke();let a=-Math.PI/2;const r=R*.86,ly=[];v.d.forEach((q,i)=>{const b=a+q[0]*Math.PI*2;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,r,a,b);c.closePath();c.fillStyle=q[2]?m.c:mezcla("#ffffff",m.t,.06);c.fill();c.lineWidth=5;c.stroke();const md=(a+b)/2;una(c,q[0]===.5?"1/2":q[0]===.25?"1/4":Math.round(q[0]*100)+" %",cx+Math.cos(md)*r*.56,cy+Math.sin(md)*r*.56+24,64,800,m.t,"center");ly.push(md);a=b});
  const tx=cx+R+44,tw=W-X-tx;if(tw>120)v.d.forEach((q,i)=>{const y=cy-(v.d.length-1)*62+i*124;c.fillStyle=q[2]?m.c:mezcla("#ffffff",m.t,.06);c.strokeStyle=m.t;c.lineWidth=4;c.fillRect(tx,y-26,40,40);c.strokeRect(tx,y-26,40,40);const b=bloque(c,q[1],{max:38,min:24,mw:tw-56,mh:96,peso:q[2]?800:600,lh:1.1});poner(c,b,tx+56,y-24,m.t)})},
/* Ficha del estudio: los datos de la cita, nunca una captura inventada. */
estudio(c,m,v,y0,y1,s,d){const q=(d.fuentes||[])[v.k||0];if(!q)return;const ci=String(q.cita||""),pz=ci.split(/\.\s+/),au=(pz[0]||"").replace(/,?\s*et al$/,""),ti=v.titulo||pz[1]||q.corta||"",re=v.revista||(pz.slice(2).join(". ").split(";")[0]||String(q.corta||"").split("·")[1]||"").trim(),aus=au.split(/,\s*/),aut=aus.length>3?aus.slice(0,3).join(", ")+" et al.":au;
  const w=MW+10,x=X-5,tb=bloque(c,ti,{max:54,min:30,mw:w-80,mh:Math.max(150,y1-y0-330),peso:700,fam:FS,lh:1.14}),tipo=q.tipo?bloque(c,limpio(q.tipo.charAt(0).toUpperCase()+q.tipo.slice(1)),{max:36,min:24,mw:w-120,mh:92,peso:700,lh:1.12}):null,bh=tipo?tipo.h+36:0,hh=118+tb.h+86+(tipo?bh+14:20);c.save();const y=y0+(y1-y0-hh)/2-6;c.translate(W/2,y+hh/2);c.rotate(-.014);c.translate(-W/2,-(y+hh/2));c.fillStyle=m.t;c.fillRect(x+14,y+14,w,hh);c.fillStyle="#FFFFFF";c.fillRect(x,y,w,hh);c.strokeStyle=m.t;c.lineWidth=4;c.strokeRect(x,y,w,hh);let yy=y+62;una(c,re,x+40,yy,30,500,mezcla("#FFFFFF",m.t,.72),"left",FS,w-80);yy+=26;c.lineWidth=2;c.beginPath();c.moveTo(x+40,yy);c.lineTo(x+w-40,yy);c.stroke();yy+=30;
  poner(c,tb,x+40,yy,m.t);if(v.marca!==0){const l=tb.L[tb.L.length-1];if(l&&l.length)subraya(c,x+40,yy+tb.h+6,l[l.length-1].x+l[l.length-1].a,m.m,s)}yy+=tb.h+52;una(c,aut,x+40,yy,28,500,mezcla("#FFFFFF",m.t,.72),"left",FS,w-80);
  if(tipo){const bb=tipo;c.fillStyle=m.c;c.fillRect(x+2,y+hh-bh-2,w-4,bh);c.strokeStyle=m.t;c.lineWidth=4;c.beginPath();c.moveTo(x,y+hh-bh-2);c.lineTo(x+w,y+hh-bh-2);c.stroke();poner(c,bb,x+40,y+hh-bh+15,m.t)}c.restore()}};
/* ---- lámina ---- */
async function dibujar(cv,d,i){const c=cv.getContext("2d"),n=d.slides.length,s=d.slides[i],m=M[d.marca]||Object.values(M)[0],port=i===0,ult=i===n-1&&n>1,sem=(d.semilla||1)+i*97;cv.width=W;cv.height=H;const nom=elegir(d)[i],foto=catalogo(d.marca)[nom],img=nom?await cargar(d.marca,nom):null,
    ui=interfaz(s.v),apps=s.v?.t==="app"?await Promise.all([s.v.i,s.v.dos].map(k=>catalogo(d.marca)[k]?.modo==="app"?cargar(d.marca,k):null)):[],
    especial=ui||apps[0],osc=!!(s.v&&s.v.osc),lleno=!!(s.v&&(s.v.lleno??s.v.t==="numero"));
  c.fillStyle=osc?m.t:port||ult||lleno?m.c:m.p;c.fillRect(0,0,W,H);const mm=osc?{...m,t:m.p,p:m.t}:lleno?{...m,p:m.c,c:m.p}:m;una(c,d.at,X,84,30,700,mm.t);let y=port?142:150;
  function extra(y,piso){
    c.save();
    if(port&&osc){c.fillStyle=m.c;c.fillRect(0,y-6,W,H)}
    if(ui)globalThis.Pantallas.dibujar(c,port?{...s.v,corta:true}:s.v,{x:port?0:X,y,w:port?W:MW,h:piso-y},port?m:mm,sem);
    else telefonos(c,apps,s.v,m,y,piso,port);
    c.restore();
  }
  if(port){const cu=limpio(s.b),t=T(c,s.t,MW,cu?470:560,178,86,5);const yt=y+t.h,sub=cu?bloque(c,cu,{max:42,min:32,mw:Math.min(MW,820),mh:130,peso:600,lh:1.2}):null;const fin=yt+(sub?sub.h+34:0)+30;if(especial)extra(fin,H);else if(img){const p=colocar(img,foto,fin,{port:1,...((s.v&&s.v.o)||{})});if(!p.cubre)p.y=Math.max(p.y,fin-34);if(osc){c.fillStyle=m.c;c.fillRect(0,fin-6,W,H);if(!p.cubre)p.y+=24}imprimir(c,img,p.x,p.y,p.w,p.h,m.t,1,p,d.marca)}poner(c,t,X,y,osc?m.c:m.t);if(sub)poner(c,sub,X,yt+26,osc?m.p:m.t);return{px:t.px,ok:t.h<=(cu?470:560)}}
  if(ult){const k=limpio(s.t).match(/^(Comenta|Escríbeme|Escríbenos|Manda|Escribe)\s+([A-ZÁÉÍÓÚÑ0-9]{3,})\b\.?\s*(.*)$/s);let cuerpo=limpio(s.b);if(k){y=poner(c,T(c,k[1],MW,150,130,90),X,y,m.t)+26;let px=230;c.font=f(px);while(c.measureText(k[2]).width>MW-70){px-=4;c.font=f(px)}const w=c.measureText(k[2]).width+64;c.save();c.translate(X,y);c.rotate(-.022);c.fillStyle=m.t;c.fillRect(-6,8,w,px*.98);una(c,k[2],26,8+px*.8,px,800,m.c);c.restore();y+=px+58;if(k[3])cuerpo=k[3]+"\n"+cuerpo}else y=poner(c,T(c,s.t,MW,430,170,84,4),X,y,m.t)+36;
    const b=B(c,cuerpo,Math.min(MW,860),320,48,34);y=poner(c,b,X,y,m.t)+20;if(especial)extra(y,H-120);else if(img&&H-y>260){const p=colocar(img,foto,y,(s.v&&s.v.o)||{});imprimir(c,img,p.x,p.y,p.w,p.h,m.t,1,p,d.marca)}{c.font=f(46);const w=c.measureText(d.at).width;c.fillStyle=m.c;c.fillRect(X-16,H-112,w+32,68);una(c,d.at,X,H-62,46,800,m.t)}return{ok:true}}
  /* interiores */
  let tt=limpio(s.t),num=null,cb=s.b;if(/^\d{1,2}$/.test(tt)&&cb){num=tt;tt=limpio(cb);cb=""}const mn=tt.match(/^(\d{1,2})\s*(?:[.)·:]|–|-)\s+(.+)$/s);if(mn&&!num){num=mn[1];tt=mn[2].charAt(0).toUpperCase()+mn[2].slice(1)}
  const v=s.v,graf=especial||(v&&G[v.t]),lineasB=limpio(cb).split("\n").filter(q=>q.trim()),esLista=!graf&&lineasB.length>2;
  if(num){c.fillStyle=m.c;c.strokeStyle=mm.t;c.lineWidth=5;c.beginPath();c.arc(X+58,y+52,56,0,7);c.fill();c.stroke();una(c,num,X+58,y+77,72,800,m.t,"center");y+=140}
  /* sin dibujo que venga al tema: la frase manda, en grande y sobre el color. Nunca media lámina vacía. */
  if(!graf&&!img&&!esLista){c.fillStyle=m.c;c.fillRect(0,0,W,H);una(c,d.at,X,84,30,700,m.t);if(num){c.fillStyle=m.t;c.beginPath();c.arc(X+58,y-88,56,0,7);c.fill();una(c,num,X+58,y-63,72,800,m.c,"center")}
    const g=T(c,tt,MW,cb?620:900,210,90,cb?5:7);y=poner(c,g,X,y+10,m.t)+44;if(cb){const r=B(c,s.b,MW,H-y-(s.f?120:80),76,34),hueco=H-(s.f?110:76)-y-r.h;poner(c,r,X,y+Math.max(0,hueco),m.t)}if(s.f)una(c,(ingles?"Source: ":"Fuente: ")+s.f,X,H-52,24,500,m.t,"left",FT,MW);return{ok:true}}
  const t=T(c,tt,MW,graf?270:330,graf?104:118,56,graf?3:4);y=poner(c,t,X,y,mm.t)+30;
  if(esLista){const its=lineasB.map(q=>q.replace(/^[☐□▢•\-–]\s*/,"").replace(/^\d+[.)]\s*/,""));G.lista(c,mm,{d:its},y+8,H-110);if(s.f)una(c,(ingles?"Source: ":"Fuente: ")+s.f,X,H-52,24,500,mm.t,"left",FT,MW);return{ok:true}}
  if(cb&&!(v&&v.t==="lista"&&(v.solo||/(^|\s)1[.)]/.test(s.b)))){const b=B(c,s.b,MW,graf?(v.t==="estudio"?230:260):430,graf?46:54,30);y=poner(c,b,X,y,mm.t)+24}
  const piso=H-(s.f&&!(v&&v.t==="estudio")?100:64);
  if(especial)extra(y+16,piso);else if(graf)G[v.t](c,mm,v,y+16,piso,sem,d);else if(img&&H-y>300){const p=colocar(img,foto,y+10,(v&&v.o)||{});if(osc){c.fillStyle=m.c;c.fillRect(0,y+10,W,H-y-10)}imprimir(c,img,p.x,p.y,p.w,p.h,m.t,1,p,d.marca);if(v&&v.anillo)anillo(c,p.x+p.w*v.anillo[0],p.y+p.h*v.anillo[1],v.anillo[2],v.anillo[3]||v.anillo[2],m.m,sem,10)}
  if(s.f&&!(v&&v.t==="estudio")){if(img&&!graf){const tx=limpio((ingles?"Source: ":"Fuente: ")+s.f);c.font=f(24,500);const w=Math.min(MW,c.measureText(tx).width)+28;c.fillStyle=mm.p;c.fillRect(X-14,H-82,w,46)}una(c,(ingles?"Source: ":"Fuente: ")+s.f,X,H-52,24,500,mm.t,"left",FT,MW)}
  return{ok:H-y>200,y:Math.round(y)}}
const fuentes=()=>Promise.all([f(100,800),f(40,500),f(40,600),f(40,700),f(40,700,FS),f(30,500,FS)].map(q=>document.fonts.load(q,"áñ1A"))).then(r=>r.every(x=>x.length>0));
/* Nombres para elegir a mano. */
return{dibujar,fuentes,M,elegir,nombres,ACABADO,base:b=>{base=b},CSS:"https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,500..800&family=Source+Serif+4:opsz,wght@8..60,500..700&display=block"}})();
