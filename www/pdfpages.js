"use strict";
/* ---------- pdfpages.js · the PDF reader: real page shapes, lazy drawing, pinch / double-tap zoom, fit width / fit screen,
   remembers where you stopped. Page count, sizes and pictures come from the engine (see bridge.js).
   The shell (top bar, bottom pill, sheet, search) is shared and lives in pdfplayer.js. ---------- */
const rdWhy=(what)=>{const w=window.AFGReaderEngine&&window.AFGReaderEngine.why;
 if(w&&w.type==="missing")return`This ${what} isn’t inside the app yet.<br><small>Put <b>${esc(w.names[0]||"the file")}</b> in <b>www/${esc(w.dir||"study-materials/")}</b> and build again.</small>`;
 if(w&&w.type==="broken")return`This ${what} couldn’t be read.<br><small>${esc(w.file||"")}: ${esc(w.err||"unknown problem")}</small>`;
 return`This ${what} couldn’t be opened.<br><small>Close it and try again.</small>`};
V.viewer=p=>p.mode==="picture"?V.picture(p):p.kind==="slides"?V.pptx(p):p.view==="reflow"?V.reflow(p):V.pages(p);
V.pages=p=>{
 RD.mk("pages",p,{unit:"Page",cur:p.page||Math.max(1,Math.round(RD.P.pos[p.id+"#"]||1)),caps:{thumbs:true,fit:true,toc:false,mode:"reflow"}});
 setTimeout(()=>pvMount(p),0);
 return RD.shell(`<main class="rd-sc" id="rdsc"><div class="rd-in" id="rdin"><div class="rd-ld"><i></i><i></i><i></i></div></div></main>`)};

async function pvMount(p){
 const r=RD.q("rd"),s=RD.st;if(!r||!s||s.kind!=="pages")return;
 const sc=RD.q("rdsc"),inn=RD.q("rdin");
 RD.apply();RD.bind(r);
 let doc;try{doc=await ENG().open(s.id,p)}catch(e){doc=null}
 if(RD.st!==s||!RD.q("rdin"))return;
 if(!doc||!doc.count){inn.innerHTML=`<div class="rd-em big">${rdWhy("file")}</div>`;RD.q("rdsub").textContent="";return}
 s.doc=doc;s.n=doc.count;s.sizes=doc.sizes;s.cur=Math.max(1,Math.min(s.n,s.cur));
 if(doc.outline&&doc.outline.length){s.caps.toc=true;s.contentsHTML=()=>doc.outline.map((o,k)=>`<button class="rd-li" data-r="ol:${o.index}"><b>${k+1}</b><div><small>PAGE ${o.index+1}</small><span>${esc(o.title)}</span></div></button>`).join("")}
 inn.innerHTML=s.sizes.map((z,i)=>`<section class="rd-pg" data-i="${i}" aria-label="Page ${i+1}" style="aspect-ratio:${z[0]}/${z[1]};--ar:${(z[1]/z[0]*100).toFixed(3)}%"><div class="rd-bd"></div><span class="rd-no">${i+1}</span></section>`).join("");
 const pages=[...inn.children];
 /* draw a page when it is near the screen, and draw it again sharper after zooming in */
 const want=new Set();let busy=false,rot=0;
 const pump=async()=>{if(busy)return;busy=true;
  while(want.size&&RD.st===s){const i=[...want].sort((a,b)=>Math.abs(a+1-s.cur)-Math.abs(b+1-s.cur))[0];want.delete(i);
   const pg=pages[i],w=Math.round(pg.clientWidth*Math.min(window.devicePixelRatio||1,1.5)),tag=rot+":"+w;if(pg.dataset.tag===tag)continue;
   try{const res=await ENG().render(s.id,i,w,rot);RD.fill(pg.firstElementChild,res);if(res&&res.ar)pg.style.aspectRatio=res.ar;pg.dataset.tag=tag;pg.classList.add("ok")}catch(e){pg.classList.add("bad")}}
  busy=false};
 const io=new IntersectionObserver(es=>{es.forEach(e=>{const i=+e.target.dataset.i;if(e.isIntersecting)want.add(i);else want.delete(i)});pump()},{root:sc,rootMargin:"700px 700px"});
 const watch=()=>{io.disconnect();pages.forEach(x=>io.observe(x))};watch();
 const topPad=()=>74;
 const pos=i=>inn.offsetTop+pages[i].offsetTop;
 const track=()=>{const t=sc.scrollTop+sc.clientHeight*.35;let c=0;for(let i=0;i<pages.length;i++){if(pos(i)<=t)c=i;else break}
  if(c+1!==s.cur)s.cur=c+1;RD.sync();RD.hideOnScroll(sc);
  RD.P.pos[s.id+"#"]=s.cur;clearTimeout(s.sv);s.sv=setTimeout(RD.save,700)};
 let raf=0;sc.addEventListener("scroll",()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;track()})},{passive:true});
 s.goPage=(n,smooth)=>{n=Math.max(1,Math.min(s.n,n));sc.scrollTo({top:Math.max(0,pos(n-1)-topPad()),behavior:smooth?"smooth":"auto"})};
 RD.zoomable(sc,inn,s,watch);
 /* fit width / reset = 1x. fit screen = the whole page height fits between the bars */
 s.fit=k=>{const sz=s.sizes[s.cur-1]||[595,842],w1=sc.clientWidth-20,h1=w1*sz[1]/sz[0];const z=k==="s"?Math.max(.45,Math.min(1,(sc.clientHeight-130)/h1)):1;s.setZoom(z);sc.scrollLeft=0;requestAnimationFrame(()=>s.goPage(s.cur,false))};
 s.find=()=>RD.srch({ph:"Search this PDF",q:s.q,items:q=>Promise.resolve(ENG().search(s.id,q)).then(a=>(a||[]).map(x=>({id:x.index,text:x.snippet,label:x.label||"Page "+(x.index+1)}))),onQuery:q=>{s.q=q}});
 s.pickHit=i=>{s.goPage(i+1,true);const pg=pages[i];pg.classList.remove("fl");void pg.offsetWidth;pg.classList.add("fl")};
/* rotate: the page turns sideways and fills the long side of the screen; the buttons stay as they are */
 const rb=document.createElement("button");rb.textContent="⟳";rb.setAttribute("aria-label","Rotate page");
 rb.style.cssText="position:absolute;right:14px;bottom:calc(96px + env(safe-area-inset-bottom,0px));width:48px;height:48px;border-radius:50%;border:0;background:rgba(30,30,30,.85);color:#fff;font-size:24px;z-index:20";
 rb.onclick=e=>{e.stopPropagation();const n=s.cur;rot=rot?0:90;
  pages.forEach((x,i)=>{const z=s.sizes[i];x.style.aspectRatio=rot?z[1]+"/"+z[0]:z[0]+"/"+z[1];x.firstElementChild.innerHTML="";delete x.dataset.tag;x.classList.remove("ok")});
  const z=s.sizes[n-1];s.setZoom(rot?Math.min(4,(sc.clientHeight-20)*(z[1]/z[0])/(sc.clientWidth-20)):1);
  requestAnimationFrame(()=>{s.goPage(n,false);if(rot){sc.scrollTop=pos(n-1);sc.scrollLeft=sc.scrollWidth}watch()})};
 r.appendChild(rb);
 s.onTap=e=>RD.tapBars(e);
 Object.assign(RD.acts,{fit(a){s.fit(a[0])},ol(a){RD.sheetClose();s.goPage(+a[0]+1,true)}});
 requestAnimationFrame(()=>{s.goPage(s.cur,false);track()});
}
