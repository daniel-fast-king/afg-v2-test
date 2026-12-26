"use strict";
/* ---------- files.js · DROP-IN FILES: real PDF, Word (.docx) and PowerPoint (.pptx) files shown in the app's own readers ----------
   Put the file next to index.html OR inside one of the folders in DIRS below. Nothing else to edit.
   NAMES the app looks for (any of .pdf .docx .pptx, capital letters too):
     · Past exams      : the exact file name from EXAM_FILES in content.js  (math 2012.pdf, geo 2012.pdf, psyco yearX.pdf, eng yearX.docx ...)
     · Library notes   : notes-0.pdf, notes-1.pdf ...   or the title before the dot,  e.g.  "Physics Ch1.pdf"
     · Library slides  : slides-0.pptx, slides-1.pptx ... or e.g. "Physics Lecture 4.pptx"
   Without a matching file the old sample preview is shown for library items. The libraries live in the lib/ folder (loaded only when a file is opened).
   NOTE: the app must be opened from a server / the APK (not by double-clicking index.html), like all web apps that read files. ---------- */
(()=>{
const DIRS=["","exams/","exams/pdf/","study-materials/","pptx/","pdf/","docs/","documents/"];
const EXT={pdf:["pdf","PDF"],doc:["docx","DOCX"],ppt:["pptx","PPTX"]};
const D={},jsC={},U=12700;
const loadJS=src=>jsC[src]||(jsC[src]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=()=>ok();s.onerror=()=>{delete jsC[src];no(new Error("js "+src))};document.head.appendChild(s)}));
const kindOf=n=>/\.pdf$/i.test(n)?"pdf":/\.docx$/i.test(n)?"doc":/\.pptx$/i.test(n)?"ppt":"";
const magic=(b,k)=>{const a=new Uint8Array(b.slice(0,4));return k==="pdf"?(a[0]===37&&a[1]===80&&a[2]===68&&a[3]===70):(a[0]===80&&a[1]===75)};
async function grab(url){try{const r=await fetch(url);if(!r.ok)return null;return await r.arrayBuffer()}catch(e){return null}}
const enc=s=>s.split("/").map(encodeURIComponent).join("/");
/* the list of real files made at build time (files-manifest.js). Names are compared without capitals, spaces, _ and - */
const nk=s=>String(s).toLowerCase().replace(/\.(pdf|docx|pptx)$/i,"").replace(/[^a-z0-9]+/g,"");
const KIND_OF_EXT={pdf:"pdf",docx:"doc",pptx:"ppt"};
function viaManifest(names,kinds){
 const M=window.AFG_FILES;if(!Array.isArray(M)||!M.length)return[];
 const want=new Set();kinds.forEach(k=>EXT[k].forEach(e=>want.add(e.toLowerCase())));
 const hit=new Map();
 (names||[]).filter(Boolean).forEach(n=>{
  const base=String(n).split("/").pop(),key=nk(base);if(!key)return;
  const dir=String(n).indexOf("/")>=0?String(n).slice(0,String(n).lastIndexOf("/")+1).toLowerCase():"";
  M.forEach(f=>{
   const ext=f.split(".").pop().toLowerCase();if(!want.has(ext))return;
   const fk=nk(f.split("/").pop());let sc=0;
   if(fk===key)sc=3;else if(key.length>=6&&fk.length>=6&&(fk.indexOf(key)===0||key.indexOf(fk)===0))sc=2;else if(key.length>=8&&fk.indexOf(key)>=0)sc=1;
   if(!sc)return;if(base.toLowerCase().endsWith("."+ext))sc+=.25; /* the exact type asked for wins over a same-named file */if(dir&&f.toLowerCase().indexOf(dir)===0)sc+=.5;
   if(!hit.has(f)||hit.get(f)<sc)hit.set(f,sc)})});
 return[...hit.entries()].sort((a,b)=>b[1]-a[1]).map(x=>[enc(x[0]),KIND_OF_EXT[x[0].split(".").pop().toLowerCase()],x[0].split("/").pop()])}
async function find(names,kinds,dl){
 const m=viaManifest(names,kinds);
 for(const v of m){const b=await grab(v[0]);if(b&&magic(b,v[1]))return{buf:b,kind:v[1],name:v[2]}}
 const V=window.AFGVault;
 if(V){
  let x=await V.read(names,kinds);if(x&&magic(x.buf,x.kind))return x;
  if(!dl){const st=V.state(names,kinds);if(st==="cloud")return{cloud:true}}
  else if(await V.ensure(names,kinds)){x=await V.read(names,kinds);if(x&&magic(x.buf,x.kind))return x}}
 return findProbe(names,kinds)}
async function findProbe(names,kinds){
 const c=[];(names||[]).filter(Boolean).forEach(n=>{const k=kindOf(n),ds=n.indexOf("/")>=0?[""]:DIRS,vs=[];
  if(k)vs.push([n,k]);else kinds.forEach(kk=>EXT[kk].forEach(e=>vs.push([n+"."+e,kk])));
  vs.forEach(v=>ds.forEach(d=>c.push([d+enc(v[0]),v[1],v[0]])))});
 const rs=await Promise.all(c.map(async v=>{const b=await grab(v[0]);return b&&magic(b,v[1])?{buf:b,kind:v[1],name:v[2]}:null}));
 return rs.find(Boolean)||null}
const st=document.createElement("style");
st.textContent=`.dxp{--u:calc(100cqw/595);box-sizing:border-box;width:100%;min-height:100%;padding:calc(var(--u)*50);background:#fff;color:#111;font:calc(var(--u)*14)/1.5 Georgia,"Times New Roman",serif;overflow:hidden;word-wrap:break-word}
.dxp h1{font:700 calc(var(--u)*26)/1.2 Arial,sans-serif;margin:0 0 calc(var(--u)*10)}.dxp h2{font:700 calc(var(--u)*20)/1.2 Arial,sans-serif;margin:0 0 calc(var(--u)*8)}.dxp h3,.dxp h4{font:700 calc(var(--u)*16)/1.25 Arial,sans-serif;margin:0 0 calc(var(--u)*6)}
.dxp p{margin:0 0 calc(var(--u)*8)}.dxp ul,.dxp ol{margin:0 0 calc(var(--u)*8);padding-left:calc(var(--u)*24)}.dxp img{max-width:100%;height:auto}
.dxp table{border-collapse:collapse;width:100%;margin:0 0 calc(var(--u)*8)}.dxp td,.dxp th{border:1px solid #999;padding:calc(var(--u)*4);vertical-align:top}`;
document.head.appendChild(st);
const num=(a)=>Math.round(a);
/* ---------- PDF ---------- */
async function openPdf(id,buf,name){
 await loadJS("lib/pdf.min.js");const L=window.pdfjsLib;L.GlobalWorkerOptions.workerSrc="lib/pdf.worker.min.js";
 const doc=await L.getDocument({data:new Uint8Array(buf)}).promise,sizes=[];
 {const pg=await doc.getPage(1),v=pg.getViewport({scale:1});for(let i=0;i<doc.numPages;i++)sizes.push([num(v.width),num(v.height)])}
 const d={k:"pdf",doc,txt:{},url:{},got:new Map(),
  async render(i,w,rot){const k=i+":"+(rot||0),old=d.got.get(k);if(old&&old.w>=w*.85){d.got.delete(k);d.got.set(k,old);return old}
   const pg=await doc.getPage(i+1),r=(pg.rotate+(rot||0))%360,v1=pg.getViewport({scale:1,rotation:r}),v=pg.getViewport({scale:Math.max(.3,Math.min(3,w/v1.width)),rotation:r}),cv=document.createElement("canvas");
   cv.width=Math.floor(v.width);cv.height=Math.floor(v.height);const cx=cv.getContext("2d",{alpha:false});cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);
   await pg.render({canvasContext:cx,viewport:v}).promise;
   const u=await new Promise(z=>cv.toBlob(b=>z(b?URL.createObjectURL(b):cv.toDataURL("image/jpeg",.8)),"image/jpeg",.8));cv.width=cv.height=0;
   const out={src:u,w,ar:v1.width/v1.height};d.got.set(k,out);
   if(d.got.size>12){const f=d.got.keys().next().value,x=d.got.get(f);d.got.delete(f);if(!document.querySelector('img[src="'+x.src+'"]'))URL.revokeObjectURL(x.src)}
   return out},
  async text(i){if(d.txt[i]!=null)return d.txt[i];const pg=await doc.getPage(i+1),t=await pg.getTextContent();return d.txt[i]=t.items.map(x=>x.str).join(" ")},
  async search(q){const lq=q.toLowerCase(),out=[];for(let i=0;i<doc.numPages;i++){const t=await d.text(i),k=t.toLowerCase().indexOf(lq);if(k>=0)out.push({index:i,snippet:t.slice(Math.max(0,k-40),k+90),label:"Page "+(i+1)})}return out}};
 D[id]=d;
 return{type:"pdf",count:doc.numPages,sizes,info:{Type:"PDF document",Pages:String(doc.numPages),File:name,Stored:"In the app folder"},outline:[]}}
/* Word papers: answer lines "A) .. B) .. C) .." become separate choices, with space after each question */
function tidyDoc(host){host.querySelectorAll("p,li").forEach(p=>{const t=p.textContent.trim();
  if(/^Direction/i.test(t)){p.classList.add("qdir");return}
  if(/^A[).]\s*\S[\s\S]*\sB[).]\s*\S/.test(t)&&!p.querySelector("img")){const parts=t.split(/\s+(?=[B-E][).]\s)/);p.className="qopts";p.innerHTML=parts.map(x=>`<span>${esc(x)}</span>`).join("")}
  else if(/^[A-E][).]\s/.test(t))p.classList.add("qopt")})}
/* Wingdings letters that show up as "ü", "Ø" ... become real symbols */
const SYM={"ü":"✓","Ø":"➢","§":"▪","v":"❖","q":"❑","\uf0fc":"✓","\uf0d8":"➢","\uf0a7":"▪","\uf076":"❖","\uf071":"❑","\uf0b7":"•"};
const symFix=(t,isSym)=>isSym?t.replace(/./g,c=>SYM[c]||c):t.replace(/^\s*([üØ\uf0fc\uf0d8\uf0a7\uf0b7])\s*/,(m,c)=>SYM[c]+" ");
/* ---------- Word (.docx): converted to pages of A4 size ---------- */
async function openDoc(id,buf,name){
 await loadJS("lib/mammoth.min.js");
 const r=await window.mammoth.convertToHtml({arrayBuffer:buf}),host=document.createElement("div");
 host.className="dxp";host.style.cssText="--u:1px;position:fixed;left:-9999px;top:0;width:595px;min-height:0;visibility:hidden";host.innerHTML=r.value;tidyDoc(host);document.body.appendChild(host);
 await Promise.all([...host.querySelectorAll("img")].map(i=>i.decode?i.decode().catch(()=>0):0));
 const pages=[],LIM=842-100;let cur=[],acc=0;
 [...host.children].forEach(el=>{const cs=getComputedStyle(el),h=el.getBoundingClientRect().height+(parseFloat(cs.marginTop)||0)+(parseFloat(cs.marginBottom)||0);
  if(cur.length&&acc+h>LIM){pages.push({html:cur.join(""),h:Math.max(842,acc+100)});cur=[];acc=0}cur.push(el.outerHTML);acc+=h});
 if(cur.length||!pages.length)pages.push({html:cur.join("")||"<p></p>",h:Math.max(842,acc+100)});
 document.body.removeChild(host);
 const plain=h=>h.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
 const d={k:"doc",pages,async render(i,w){return{html:`<div class="dxp">${pages[i].html}</div>`}},
  async search(q){const lq=q.toLowerCase(),out=[];pages.forEach((p,i)=>{const t=plain(p.html),k=t.toLowerCase().indexOf(lq);if(k>=0)out.push({index:i,snippet:t.slice(Math.max(0,k-40),k+90),label:"Page "+(i+1)})});return out}};
 D[id]=d;
 return{type:"pdf",count:pages.length,sizes:pages.map(p=>[595,p.h]),info:{Type:"Word document",Pages:String(pages.length),File:name,Stored:"In the app folder"},outline:[]}}
/* ---------- PowerPoint (.pptx): text, pictures, shapes and simple tables of every slide ---------- */
const first=(n,t)=>n?n.getElementsByTagName(t)[0]||null:null;
const kids=(n,t)=>n?[...n.childNodes].filter(c=>c.nodeType===1&&c.nodeName===t):[];
const attr=(n,a,d)=>n&&n.getAttribute(a)!=null?n.getAttribute(a):d;
const norm=p=>{const o=[];p.split("/").forEach(s=>{if(s===".."){o.pop()}else if(s&&s!=="."){o.push(s)}});return o.join("/")};
const lum=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h||"");if(!m)return 1;const n=parseInt(m[1],16);return(((n>>16)&255)*.299+((n>>8)&255)*.587+(n&255)*.114)/255};
async function openPpt(id,buf,name){
 await loadJS("lib/jszip.min.js");const z=await window.JSZip.loadAsync(buf),P=new DOMParser(),xc={};
 const xml=async n=>{if(xc[n]!==undefined)return xc[n];const f=z.file(n);return xc[n]=f?P.parseFromString(await f.async("string"),"application/xml"):null};
 const rels=async path=>{const dir=path.replace(/[^/]+$/,""),x=await xml(path.replace(/([^/]+)$/,"_rels/$1.rels")),m={};
  if(x)[...x.getElementsByTagName("Relationship")].forEach(r=>{const t=r.getAttribute("Target")||"";m[r.getAttribute("Id")]={path:t.charAt(0)==="/"?norm(t):norm(dir+t),type:r.getAttribute("Type")||""}});return m};
 const pres=await xml("ppt/presentation.xml"),prel=await rels("ppt/presentation.xml");
 const sz=first(pres,"p:sldSz"),cx=+attr(sz,"cx",12192000),cy=+attr(sz,"cy",6858000);
 const slides=[...pres.getElementsByTagName("p:sldId")].map(e=>prel[e.getAttribute("r:id")]).filter(Boolean).map(r=>r.path);
 const theme={},th=await xml("ppt/theme/theme1.xml"),cs=first(th,"a:clrScheme");
 if(cs)[...cs.childNodes].filter(c=>c.nodeType===1).forEach(c=>{const k=c.nodeName.replace("a:",""),v=[...c.childNodes].find(x=>x.nodeType===1);if(v)theme[k]="#"+(v.getAttribute("val")&&v.nodeName==="a:srgbClr"?v.getAttribute("val"):v.getAttribute("lastClr")||"000000")});
 const clr=f=>{if(!f)return null;const c=[...f.childNodes].find(x=>x.nodeType===1);if(!c)return null;
  if(c.nodeName==="a:srgbClr")return"#"+c.getAttribute("val");
  if(c.nodeName==="a:schemeClr"){const v=c.getAttribute("val"),m={tx1:"dk1",bg1:"lt1",tx2:"dk2",bg2:"lt2"}[v]||v;return theme[m]||null}
  if(c.nodeName==="a:sysClr")return"#"+(c.getAttribute("lastClr")||"000000");return null};
 const bgOf=doc=>{const b=first(doc,"p:bg");if(!b)return null;return clr(first(b,"a:solidFill"))||clr(first(b,"p:bgRef"))};
 const xf=s=>{const pr=kids(s,"p:spPr")[0],x=first(pr,"a:xfrm"),o=first(x,"a:off"),e=first(x,"a:ext");return o&&e?{x:+o.getAttribute("x"),y:+o.getAttribute("y"),w:+e.getAttribute("cx"),h:+e.getAttribute("cy")}:null};
 const phXf=(sp,lay,mas)=>{const ph=first(sp,"p:ph");if(!ph)return null;const ty=ph.getAttribute("type"),ix=ph.getAttribute("idx"),tt=ty==="ctrTitle"?"title":ty==="subTitle"?"body":ty;
  for(const doc of[lay,mas]){if(!doc)continue;for(const s of doc.getElementsByTagName("p:sp")){const p=first(s,"p:ph");if(!p)continue;const t2=p.getAttribute("type"),i2=p.getAttribute("idx");
   if((ix!=null&&i2===ix)||(t2&&(t2===ty||t2===tt))||(!ty&&!t2)){const x=xf(s);if(x)return x}}}return null};
 const imgC={};
 const img=async path=>{if(imgC[path]!==undefined)return imgC[path];const f=z.file(path),ext=path.split(".").pop().toLowerCase(),mime={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",svg:"image/svg+xml",webp:"image/webp"}[ext];
  return imgC[path]=f&&mime?"data:"+mime+";base64,"+await f.async("base64"):null};
 const u=n=>"calc(var(--u)*"+(+n).toFixed(2)+")";
 const box=(x,style,inner)=>`<div style="position:absolute;left:${(x.x/cx*100).toFixed(3)}%;top:${(x.y/cy*100).toFixed(3)}%;width:${(x.w/cx*100).toFixed(3)}%;height:${(x.h/cy*100).toFixed(3)}%;${style}">${inner}</div>`;
 const txHTML=(tx,sp,dark)=>{
  const ph=first(sp,"p:ph"),pt=ph?(ph.getAttribute("type")||"body"):"",bp=first(tx,"a:bodyPr"),anchor=attr(bp,"anchor","t"),fsn=first(bp,"a:normAutofit"),k=fsn&&fsn.getAttribute("fontScale")?+fsn.getAttribute("fontScale")/100000:1;
  const base=pt==="ctrTitle"?60:/title/i.test(pt)?44:pt==="subTitle"?24:ph&&pt==="body"?28:18,bullets=ph&&pt==="body",ins=(a,d)=>(+attr(bp,a,d))/U;
  const dflt=dark?"#ffffff":(theme.dk1||"#111111");let cnt=0;
  const ps=kids(tx,"a:p").map(p=>{
   const pr=kids(p,"a:pPr")[0],lvl=+attr(pr,"lvl",0),al=({l:"left",ctr:"center",r:"right",just:"justify"})[attr(pr,"algn","")]||(pt==="ctrTitle"?"center":"left");
   let bu=false;if(pr&&kids(pr,"a:buNone").length)bu=false;else if(pr&&kids(pr,"a:buChar").length)bu=kids(pr,"a:buChar")[0].getAttribute("char")||"•";else if(pr&&kids(pr,"a:buAutoNum").length)bu="num";else if(bullets)bu="•";
   let runs="",fs0=0;
   [...p.childNodes].filter(c=>c.nodeType===1).forEach(c=>{
    if(c.nodeName==="a:br"){runs+="<br>";return}
    if(c.nodeName!=="a:r"&&c.nodeName!=="a:fld")return;
    const rp=kids(c,"a:rPr")[0],t=first(c,"a:t"),txt=t?t.textContent:"";if(!txt)return;
    const sz=(rp&&rp.getAttribute("sz")?+rp.getAttribute("sz")/100:base*(lvl?Math.pow(.88,lvl):1))*k;if(!fs0)fs0=sz;
    const col=clr(kids(rp,"a:solidFill")[0])||dflt;
    runs+=`<span style="font-size:${u(sz)};color:${col};${attr(rp,"b","")==="1"?"font-weight:700;":""}${attr(rp,"i","")==="1"?"font-style:italic;":""}${attr(rp,"u","none")!=="none"?"text-decoration:underline;":""}">${esc(symFix(txt,/wingdings/i.test(attr(kids(rp,"a:sym")[0]||kids(rp,"a:latin")[0],"typeface",""))))}</span>`});
   if(!runs){cnt=0;return`<div style="height:${u((fs0||base*k)*1.2)}"></div>`}
   const f=fs0||base*k;let mark="",pad=lvl*f*.9;
   if(bu){cnt=bu==="num"?cnt+1:0;mark=`<span style="display:inline-block;width:${u(f*.9)};margin-left:${u(-f*.9)}">${bu==="num"?cnt+".":esc(SYM[bu]||bu)}</span>`;pad+=f*.9}else cnt=0;
   return`<div style="text-align:${al};padding-left:${u(pad)};margin:0 0 ${u(f*.3)};line-height:1.2;overflow-wrap:anywhere">${mark}${runs}</div>`}).join("");
  return`<div style="width:100%;height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:${anchor==="ctr"?"center":anchor==="b"?"flex-end":"flex-start"};padding:${u(ins("tIns",45720))} ${u(ins("rIns",91440))} ${u(ins("bIns",45720))} ${u(ins("lIns",91440))};overflow:hidden">${ps}</div>`};
 const cellText=c=>[...c.getElementsByTagName("a:p")].map(p=>[...p.getElementsByTagName("a:t")].map(t=>t.textContent).join("")).join("<br>");
 const slideHTML=async i=>{
  const path=slides[i],sd=await xml(path),rl=await rels(path);let lay=null,mas=null;
  const lr=Object.values(rl).find(r=>/slideLayout$/.test(r.type));if(lr){lay=await xml(lr.path);const mr=Object.values(await rels(lr.path)).find(r=>/slideMaster$/.test(r.type));if(mr)mas=await xml(mr.path)}
  const bg=bgOf(sd)||bgOf(lay)||bgOf(mas)||theme.lt1||"#ffffff",dark=lum(bg)<.45,tree=first(sd,"p:spTree");let out="";
  const els=tree?[...tree.getElementsByTagName("*")].filter(e=>/^p:(sp|pic|graphicFrame)$/.test(e.nodeName)):[];
  for(const e of els){
   if(e.nodeName==="p:sp"){const x=xf(e)||phXf(e,lay,mas);if(!x)continue;
    const spPr=kids(e,"p:spPr")[0],fill=clr(kids(spPr,"a:solidFill")[0]),g=attr(first(spPr,"a:prstGeom"),"prst",""),ln=first(spPr,"a:ln"),lc=ln&&clr(kids(ln,"a:solidFill")[0]),lw=ln?(+attr(ln,"w",12700))/U:0;
    const tx=kids(e,"p:txBody")[0],inner=tx?txHTML(tx,e,dark):"";if(!fill&&!inner&&!lc)continue;
    out+=box(x,(fill?"background:"+fill+";":"")+(lc?`border:${u(Math.max(.5,lw))} solid ${lc};`:"")+(g==="ellipse"?"border-radius:50%;":g==="roundRect"?"border-radius:"+u(12)+";":"")+"box-sizing:border-box;overflow:hidden;",inner)}
   else if(e.nodeName==="p:pic"){const x=xf(e),bl=first(e,"a:blip"),rid=bl&&bl.getAttribute("r:embed"),r=rid&&rl[rid];if(!x||!r)continue;const src=await img(r.path);if(src)out+=box(x,"",`<img src="${src}" alt="" style="width:100%;height:100%;display:block;object-fit:fill">`)}
   else{const fx=kids(e,"p:xfrm")[0],o=first(fx,"a:off"),ex=first(fx,"a:ext"),tbl=first(e,"a:tbl");if(!o||!ex||!tbl)continue;
    const x={x:+o.getAttribute("x"),y:+o.getAttribute("y"),w:+ex.getAttribute("cx"),h:+ex.getAttribute("cy")},col=dark?"#fff":(theme.dk1||"#111");
    const rows=kids(tbl,"a:tr").map((tr,ri)=>`<tr>${kids(tr,"a:tc").map(tc=>`<td style="border:1px solid rgba(128,128,128,.55);padding:${u(4)};${ri===0?"font-weight:700;":""}">${cellText(tc)}</td>`).join("")}</tr>`).join("");
    out+=box(x,"",`<table style="width:100%;border-collapse:collapse;font-size:${u(14)};color:${col};line-height:1.2">${rows}</table>`)}}
  return`<div style="position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden;--u:calc(100cqw/${(cx/U).toFixed(2)});background:${bg};font-family:Calibri,Carlito,Arial,Helvetica,sans-serif">${out}</div>`};
 const stx={},slText=async i=>{if(stx[i]!=null)return stx[i];const sd=await xml(slides[i]);return stx[i]=[...sd.getElementsByTagName("a:t")].map(t=>t.textContent).join(" ")};
 D[id]={k:"ppt",
  async render(i,w){return{html:await slideHTML(i)}},
  async search(q){const lq=q.toLowerCase(),out=[];for(let i=0;i<slides.length;i++){const t=await slText(i),k=t.toLowerCase().indexOf(lq);if(k>=0)out.push({index:i,snippet:t.slice(Math.max(0,k-40),k+90),label:"Slide "+(i+1)})}return out},
  async notes(i){const nr=Object.values(await rels(slides[i])).find(r=>/notesSlide$/.test(r.type));if(!nr)return"";const nd=await xml(nr.path),out=[];
   [...nd.getElementsByTagName("p:sp")].forEach(s=>{const ph=first(s,"p:ph");if(ph&&ph.getAttribute("type")==="body")out.push([...s.getElementsByTagName("a:p")].map(p=>[...p.getElementsByTagName("a:t")].map(t=>t.textContent).join("")).join("\n"))});return out.join("\n")}};
 return{type:"pptx",count:slides.length,sizes:slides.map(()=>[num(cx/U),num(cy/U)]),info:{Type:"PowerPoint presentation",Slides:String(slides.length),File:name,Stored:"In the app folder"},outline:[]}}
/* ---------- the engine the readers talk to (see bridge.js) ---------- */
const KEEP=new Map();
window.AFGReaderEngine={
 why:null,
 async open(id,p){
  delete D[id];this.why=null;
  const key=id+"|"+(p.file||""),kept=KEEP.get(key);if(kept){D[id]=kept.d;return kept.res}
  const kinds=p.kinds||(p.kind==="slides"?["ppt"]:["pdf","doc"]),names=p.file?[].concat(p.file):[id,p.title,(p.title||"").split(" · ")[0]];
  let hit=null;try{hit=await find(names,kinds,true)}catch(e){}
  const E=this;
  if(hit){try{if(hit.kind==="pdf"){const res=await openPdf(id,hit.buf,hit.name);KEEP.set(key,{d:D[id],res});if(KEEP.size>2){const f=KEEP.keys().next().value;KEEP.get(f).d.doc.destroy();KEEP.delete(f)}return res}return hit.kind==="doc"?await openDoc(id,hit.buf,hit.name):await openPpt(id,hit.buf,hit.name)}catch(e){try{console.error(e)}catch(_){}delete D[id];E.why={type:"broken",file:hit.name,err:String(e&&e.message||e).slice(0,160)};if(p.file)return null}}
  if(p.file){if(!E.why)E.why={type:"missing",names:[].concat(p.file).map(x=>String(x).split("/").pop()),dir:String([].concat(p.file)[0]||"").replace(/[^/]*$/,"")};return null}
  return AFG_MOCK.open(id,p)},
 render(id,i,w,rot){const d=D[id];return d?d.render(i,w,rot):AFG_MOCK.render(id,i,w)},
 search(id,q){const d=D[id];return d?d.search(q):AFG_MOCK.search(id,q)},
 notes(id,i){const d=D[id];return d&&d.notes?d.notes(i):AFG_MOCK.notes(id,i)}
};
window.AFGF={find,local:(n,k)=>viaManifest(n,k||["pdf","doc","ppt"]).length>0,has:(names,kinds)=>find(names,kinds,false).then(Boolean,()=>false)};
})();
