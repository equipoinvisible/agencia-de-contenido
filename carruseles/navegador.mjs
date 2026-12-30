import {idioma, t as traducir} from "../idioma.mjs";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import {spawn} from "node:child_process";

export async function navegador(AQUI,{portadas=false,sinFuentes=false}={}){
const CHROME=[process.env.CHROME||"","/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","/usr/bin/google-chrome","/usr/bin/chromium","C:/Program Files/Google/Chrome/Application/chrome.exe","C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(f=>f&&fs.existsSync(f));if(!CHROME)throw new Error(traducir("Falta Chrome o Edge","Chrome or Edge is required"));
const scripts=["marcas.js","pantallas.js","laminas.js"].filter(n=>fs.existsSync(path.join(AQUI,n))).map(n=>'<script src="'+n+'"></script>').join("");
const PAG=`<!doctype html><html lang="${idioma}"><meta charset="utf-8">${scripts}<body style="margin:0;background:#777"><canvas id="c"></canvas><script>if(${sinFuentes})window.lista=true;else{document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="'+Laminas.CSS+'">');window.lista=new Promise(o=>{const l=document.querySelector("link");l.onload=()=>Laminas.fuentes().then(o);l.onerror=()=>o(false)});}
window.pintar=async(d,i)=>{const cv=document.getElementById("c"),r=await Laminas.dibujar(cv,d,i);let out=cv;if(${portadas}){
  out=document.createElement("canvas");out.width=540;out.height=675;
  const ctx=out.getContext("2d");ctx.imageSmoothingQuality="high";ctx.drawImage(cv,0,0,540,675);
}return{...r,im:out.toDataURL("image/jpeg",.93)}}</script>`;
const srv=http.createServer((q,r)=>{const u=q.url.split("?")[0].slice(1);if(!u)return r.setHeader("content-type","text/html; charset=utf-8"),r.end(PAG);const f=path.join(AQUI,u);if(!f.startsWith(AQUI)||!/^((laminas|marcas|pantallas)\.js|img\/[\w-]+\/[\w-]+\.jpg)$/.test(u)||!fs.existsSync(f))return r.writeHead(404),r.end();r.setHeader("content-type",u.endsWith("js")?"text/javascript; charset=utf-8":"image/jpeg");r.end(fs.readFileSync(f))});await new Promise(ok=>srv.listen(0,"127.0.0.1",ok));const url=`http://127.0.0.1:${srv.address().port}/`;
const perfil=fs.mkdtempSync(path.join(AQUI,"carr-"));
let ch;
async function cerrar(){
  srv.close();
  if(ch?.pid&&ch.exitCode===null&&ch.signalCode===null)await new Promise(ok=>{ch.once("exit",ok);ch.kill()});
  if(path.dirname(perfil)===AQUI&&path.basename(perfil).startsWith("carr-"))
    fs.rmSync(perfil,{recursive:true,force:true,maxRetries:8,retryDelay:150});
}
try{
ch=spawn(CHROME,["--headless=new","--remote-debugging-port=0",`--user-data-dir=${perfil}`,"--hide-scrollbars","--force-color-profile=srgb","--no-first-run","--disable-extensions","--disable-gpu","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","about:blank"],{windowsHide:true,stdio:["ignore","ignore","pipe"]});
const ws=await new Promise((ok,no)=>{let t="";ch.once("error",no);ch.stderr.on("data",d=>{t+=d;const m=t.match(/ws:\/\/[^\s]+/);if(m)ok(m[0])});setTimeout(()=>no(new Error(traducir("Chrome no abrió","Chrome failed to start"))),20000).unref()});
const base="http://"+new URL(ws).host;
async function pestana(){const t=await (await fetch(base+"/json/new?about:blank",{method:"PUT"})).json();const s=new WebSocket(t.webSocketDebuggerUrl);await new Promise(o=>s.onopen=o);let id=0;const esp=new Map();s.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&esp.has(m.id)){const [o,n]=esp.get(m.id);esp.delete(m.id);m.error?n(new Error(m.error.message)):o(m.result)}};
  const c=(method,params={})=>new Promise((o,n)=>{const y=++id,t=setTimeout(()=>{esp.delete(y);n(new Error(traducir("tarda: ","Timeout: ")+method))},12000);esp.set(y,[v=>{clearTimeout(t);o(v)},e=>{clearTimeout(t);n(e)}]);s.send(JSON.stringify({id:y,method,params}))});
  const ev=async x=>{const r=await c("Runtime.evaluate",{expression:x,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
  await c("Emulation.setDeviceMetricsOverride",{width:1080,height:1350,deviceScaleFactor:1,mobile:false});await c("Page.navigate",{url});for(let i=0;i<100;i++){if(await ev("document.readyState==='complete'&&!!window.lista"))break;await new Promise(o=>setTimeout(o,100))}
  if(!await ev("window.lista"))throw new Error(traducir("No cargaron las letras (¿hay internet?)","Fonts failed to load. Check your connection."));return{c,ev}}
return {pestana,cerrar};
}catch(e){await cerrar();throw e}
}
