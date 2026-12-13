"use strict";
/* ---------- bridge.js · the line between this screen and the Kotlin engine ----------
   The readers only DRAW. Everything that needs power (opening, paginating, rendering, searching) is asked from an engine.
   When your Kotlin file loads, it sets  window.AFGReaderEngine  with these functions (all may return a Promise):

     open(id, params)      -> { type:"pdf"|"pptx", count:N, sizes:[[w,h],...one per page/slide],
                                info:{ "Size":"2.1 MB", "Pages":"12", ... shown in File details },
                                outline:[{title,index}] }
     render(id, i, widthPx)-> { src:"data:image/png;base64,..." | "blob:..." }   or   { html:"<div>…</div>" }      (i starts at 0)
     search(id, query)     -> [{ index:i, snippet:"…text around the match…", label:"Page 4" }]
     notes(id, i)          -> "speaker notes of slide i"                    (pptx)
     share(id) / openWith(id) / orientation("landscape"|"portrait"|"auto")   (optional native extras)

   Until it exists, the sample engine below is used so you can judge the look and feel. ---------- */
const ENG=()=>window.AFGReaderEngine||AFG_MOCK;
const AFG_MOCK=(()=>{
 const C={},T=p=>(p.title||"Study notes").replace(/^.*?·\s*/,"")||p.title;
 const pdfPages=p=>{const d=rdDoc(p),out=[];d.ch.forEach((c,ci)=>{for(let k=0;k<c.p.length;k+=2)out.push({ci,t:c.t,first:k===0,ps:c.p.slice(k,k+2)})});return out};
 const pdfHTML=(pg,i,n,title)=>`<div class="rpx"><div class="rpx-h"><span>${esc(title)}</span><span>Arba Minch University</span></div>${pg.first?`<small class="rpx-c">Chapter ${pg.ci+1}</small><h4>${esc(pg.t)}</h4>`:""}${pg.ps.map(t=>`<p>${esc(t)}</p>`).join("")}<div class="rpx-k"><b>Key idea</b>State the definition first, then draw the situation, then pick the formula.</div><div class="rpx-f"><span>Page ${i+1} of ${n}</span></div></div>`;
 const BANK=[["Basic Concepts","What is the meaning of the topic?","It is a science that evaluates ideas step by step.","More precisely, it studies the methods used to decide whether reasons support a conclusion."],["Why study it?","It sharpens and refines our natural gift to think, reason and argue.","It helps us build sound arguments of our own and judge the arguments of others."]];
 const PILLS=["It provides a fundamental defense against prejudiced attitudes","It helps us to distinguish good arguments from bad arguments","It helps us to understand and identify the common errors in reasoning","It helps us to understand the confusions that happen from misuse of language","It enables us to disclose ill-conceived policies"];
 const wedge='<svg class="rsx-w" viewBox="0 0 960 540" preserveAspectRatio="none"><polygon points="0,430 0,540 380,540" fill="#2aa0bf"/><polygon points="0,430 560,540 380,540" fill="#0a0a0a"/><polygon points="40,445 640,540 560,540" fill="#d9e8ee"/></svg>';
 const slideHTML=(k,i,n,t)=>{let b;
  if(k%3===0)b=`<h5 class="rsx-t">CHAPTER ${Math.floor(k/3)+1}:</h5>${BANK.map(g=>`<div class="rsx-bar">${g[0]}${k?"":""}</div><ul>${g.slice(1).map(x=>`<li>${x}</li>`).join("")}</ul>`).join("")}`;
  else if(k%3===1)b=`<h5 class="rsx-t l">Cont....</h5>${PILLS.map((x,j)=>`<div class="rsx-p p${j}">${x}</div>`).join("")}`;
  else b=`<small class="rsx-s">What is ${esc(t)}?</small><div class="rsx-d">It is a group of statements, one or more of which (the premise) are claimed to provide support for, or reason to believe, one of the other statements (the conclusion).</div>`;
  return `<div class="rsx">${b}${wedge}</div>`};
 return{
  async open(id,p){const slides=p.kind==="slides",title=p.title||"Document";
   if(slides){const n=12;C[id]={slides:true,n,t:T(p)};return{type:"pptx",count:n,sizes:Array(n).fill([960,540]),info:{Type:"PowerPoint presentation",Slides:String(n),"Slide size":"16 : 9 widescreen","Stored":"In the app","Engine":"Sample preview"},outline:[]}}
   const pages=pdfPages(p);C[id]={pages,title,n:pages.length};return{type:"pdf",count:pages.length,sizes:pages.map(()=>[595,842]),info:{Type:"PDF document",Pages:String(pages.length),"Page size":"A4 · 210 × 297 mm","Stored":"In the app","Engine":"Sample preview"},outline:[]}},
  async render(id,i){const c=C[id];await new Promise(r=>setTimeout(r,60));return{html:c.slides?slideHTML(i,i,c.n,c.t):pdfHTML(c.pages[i],i,c.n,c.title)}},
  async search(id,q){const c=C[id],lq=q.toLowerCase(),out=[];for(let i=0;i<c.n;i++){const t=c.slides?PILLS.concat(BANK.flat()).join(" . "):c.pages[i].ps.join(" ");if(t.toLowerCase().includes(lq)&&(!c.slides||i<c.n))out.push({index:i,snippet:t,label:(c.slides?"Slide ":"Page ")+(i+1)})}return out},
  async notes(id,i){return "Explain this slide in your own words, then give one example."}
 }})();
