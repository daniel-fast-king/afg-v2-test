"use strict";
/* ---------- pptxplayer.js · slide reader. Slides stack top to bottom in a smooth list (pinch / double-tap to zoom).
   The Play button starts a full-screen landscape slideshow: tap the right side for next, the left side for previous,
   tap anywhere to show the top bar (it hides again by itself). Swipe works too. ---------- */
V.pptx=p=>{
 RD.mk("slides",p,{unit:"Slide",cur:p.page||Math.max(1,Math.round(RD.P.pos[p.id+"#"]||1)),caps:{thumbs:true,fit:true,show:true}});
 setTimeout(()=>rpMount(p),0);
 return RD.shell(`<main class="rd-sc" id="rdsc"><div class="rd-in" id="rdin"><div class="rd-ld"><i></i><i></i><i></i></div></div></main>`,{play:true})};

async function rpMount(p){
 const r=RD.q("rd"),s=RD.st;if(!r||!s||s.kind!=="slides")return;
 const sc=RD.q("rdsc"),inn=RD.q("rdin");
 RD.apply();RD.bind(r);
 let doc;try{doc=await ENG().open(s.id,p)}catch(e){doc=null}
 if(RD.st!==s||!RD.q("rdin"))return;
 if(!doc||!doc.count){inn.innerHTML=`<div class="rd-em big">This presentation couldn’t be opened.<br>Download it again from the library.</div>`;RD.q("rdsub").textContent="";return}
 s.doc=doc;s.n=doc.count;s.sizes=doc.sizes;s.cur=Math.max(1,Math.min(s.n,s.cur));
 inn.innerHTML=s.sizes.map((z,i)=>`<section class="rd-pg" data-i="${i}" aria-label="Slide ${i+1}" style="aspect-ratio:${z[0]}/${z[1]};--ar:${(z[1]/z[0]*100).toFixed(3)}%"><div class="rd-bd"></div><span class="rd-no">${i+1}</span></section>`).join("");
 const slides=[...inn.children];
 const draw=async i=>{const el=slides[i],w=Math.round(el.clientWidth*Math.min(window.devicePixelRatio||1,2.5));if(+el.dataset.rw>=w*.85)return;el.dataset.rw=w;try{RD.fill(el.firstElementChild,await ENG().render(s.id,i,w));el.classList.add("ok")}catch(e){el.classList.add("bad")}};
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)draw(+e.target.dataset.i)}),{root:sc,rootMargin:"1200px 0px"});
 const watch=()=>{io.disconnect();slides.forEach(x=>io.observe(x))};watch();
 const topPad=()=>74;
 const pos=i=>inn.offsetTop+slides[i].offsetTop;
 const track=()=>{const t=sc.scrollTop+sc.clientHeight*.4;let c=0;for(let i=0;i<slides.length;i++){if(pos(i)<=t)c=i;else break}
  if(c+1!==s.cur)s.cur=c+1;RD.sync();RD.hideOnScroll(sc);
  RD.P.pos[s.id+"#"]=s.cur;clearTimeout(s.sv);s.sv=setTimeout(RD.save,700)};
 let raf=0;sc.addEventListener("scroll",()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;track()})},{passive:true});
 s.goPage=(n,smooth)=>{n=Math.max(1,Math.min(s.n,n));sc.scrollTo({top:Math.max(0,pos(n-1)-topPad()),behavior:smooth?"smooth":"auto"})};
 RD.zoomable(sc,inn,s,watch);
 s.fit=k=>{const sz=s.sizes[s.cur-1]||[16,9],w1=sc.clientWidth,h1=w1*sz[1]/sz[0];const z=k==="s"?Math.max(.45,Math.min(1,(sc.clientHeight-130)/h1)):1;s.setZoom(z);sc.scrollLeft=0;requestAnimationFrame(()=>s.goPage(s.cur,false))};
 s.find=()=>RD.srch({ph:"Search this presentation",q:s.q,items:q=>Promise.resolve(ENG().search(s.id,q)).then(a=>(a||[]).map(x=>({id:x.index,text:x.snippet,label:x.label||"Slide "+(x.index+1)}))),onQuery:q=>{s.q=q}});
 s.pickHit=i=>s.goPage(i+1,true);
 s.onTap=e=>RD.tapBars(e);

 /* ---- the slideshow ---- */
 const ss=RD.q("rdss");
 function show(){
  if(RD.layers.includes("show"))return;
  if(RD.layers.includes("sheet"))RD.sheetClose();
  const E=ENG();let si=s.cur-1,ct=0,notes=false,rot=false,wl=null,sw=0,hdOn=false;
  ss.innerHTML=`<div class="ss-box" id="ssbox"><div class="ss-stage"><div class="ss-sl" id="sssl"></div></div><div class="ss-z zl" data-z="p"></div><div class="ss-z zc" data-z="c"></div><div class="ss-z zr" data-z="n"></div>
   <div class="ss-hd" id="sshd"><button class="ss-b" data-z="x" aria-label="Exit slideshow">${RD.i("x",20)}</button><div class="ss-t"><b>${esc(s.title)}</b><small id="ssc"></small></div><button class="ss-b" data-z="t" aria-label="Speaker notes">${RD.i("note",19)}</button></div>
   <div class="ss-nt" id="ssnt"></div><div class="ss-pr"><i id="sspr"></i></div></div>`;
  ss.classList.add("on");
  const box=RD.q("ssbox"),sl=RD.q("sssl"),hd=RD.q("sshd");
  const paint=async()=>{RD.q("ssc").textContent=`${si+1} / ${s.n}`;RD.q("sspr").style.width=((si+1)/s.n*100)+"%";const w=Math.round(parseFloat(sl.style.width)*Math.min(window.devicePixelRatio||1,2.5)),i=si;
   try{const x=await E.render(s.id,i,w);if(i===si)RD.fill(sl,x)}catch(e){}
   if(notes&&E.notes)Promise.resolve(E.notes(s.id,i)).then(t=>{if(i===si)RD.q("ssnt").textContent=t||"No notes on this slide."})};
  /* if the phone could not be turned sideways, the show is turned inside the page so it still fills the screen */
  const lay=()=>{const W=r.clientWidth,H=r.clientHeight;rot=H>W;box.style.cssText=rot?`width:${H}px;height:${W}px;left:${W}px;top:0;transform:rotate(90deg);transform-origin:0 0`:"width:100%;height:100%;left:0;top:0";
   const bw=rot?H:W,bh=rot?W:H,z=s.sizes[si]||[16,9],k=Math.min(bw/z[0],bh/z[1]);sl.style.width=z[0]*k+"px";sl.style.height=z[1]*k+"px";paint()};
  const bar=on=>{hdOn=on;hd.classList.toggle("on",on);clearTimeout(ct);if(on)ct=setTimeout(()=>bar(false),2600)};
  const go=i=>{if(i<0||i>=s.n)return;si=i;sl.style.opacity=.15;lay();requestAnimationFrame(()=>{sl.style.opacity=1})};
  const quit=()=>{clearTimeout(ct);RD.drop("show");ss.classList.remove("on");ss.innerHTML="";window.removeEventListener("resize",lay);try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}try{E.orientation&&E.orientation("auto")}catch(e){}try{wl&&wl.release()}catch(e){}s.goPage(si+1,false)};
  RD.push("show",quit);
  try{E.orientation&&E.orientation("landscape")}catch(e){}try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch(e){}
  try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>{wl=l}).catch(()=>{})}catch(e){}
  window.addEventListener("resize",lay);
  let x0=0,y0=0;box.onpointerdown=e=>{x0=e.clientX;y0=e.clientY};
  box.onpointerup=e=>{const dx=e.clientX-x0,dy=e.clientY-y0,d=rot?dy:dx,o=rot?dx:dy;if(Math.abs(d)>55&&Math.abs(d)>Math.abs(o)*1.2){sw=Date.now();go(d<0?si+1:si-1);bar(true)}};
  /* tap: right side next, left side previous, middle just shows or hides the top bar. Any tap shows the bar. */
  box.onclick=e=>{if(Date.now()-sw<250)return;const z=e.target.closest("[data-z]"),k=z&&z.dataset.z;
   if(k==="x"){quit();return}if(k==="t"){notes=!notes;RD.q("ssnt").classList.toggle("on",notes);if(notes)paint();bar(true);return}
   if(k==="n")go(si+1);else if(k==="p")go(si-1);else if(k==="c"){bar(!hdOn);return}
   bar(true)};
  lay();bar(true);
 }
 Object.assign(RD.acts,{show,fit(a){s.fit(a[0])}});
 requestAnimationFrame(()=>{s.goPage(s.cur,false);track()});
}
