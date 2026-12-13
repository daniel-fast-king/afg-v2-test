"use strict";
/* ---------- pdfplayer.js · the shared reader core + the "reading mode" (reflow) reader ----------
   One shell for every reader (PDF pages, reading mode, PPTX slides):
     - slim top bar (back · title · "Page 4 of 12" · search · menu). It hides when you scroll down, returns when you scroll up.
     - floating bottom pill (page bubble · progress line you can drag · chevron). The chevron opens ONE half-height sheet
       that holds everything: page scrubber with previews, bookmark / search / contents / favorite / share / open with / details,
       light-dark page, brightness, night filter, fit and zoom, and Ask AI.
   Back button goes one level at a time: sheet -> search -> (slideshow) -> leave the reader.
   Real files: set window.AFG_DOCS["<library id>"]={ch:[{t:"Chapter title",p:["paragraph","paragraph"]}]} for reading mode. ---------- */
const RDI={menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',chev:'<path d="m6 9 6 6 6-6"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',back:'<path d="m15 18-6-6 6-6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',up:'<path d="m6 15 6-6 6 6"/>',more:'<circle cx="12" cy="5" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="19" r="1.7" fill="currentColor"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',reflow:'<path d="M4 6h16M4 10h10M4 14h16M4 18h8"/>',pages:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',playf:'<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>',show:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',hl:'<path d="m9 11 4 4 7-7-4-4zM9 11l-5 5 1 4 4-1 5-5M4 21h6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',fitw:'<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',fits:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 8V4h4M21 8V4h-4M3 16v4h4M21 16v4h-4"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',note:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h5"/>'};
const RD={
 P:(()=>{let o={};try{o=JSON.parse(localStorage.getItem("afg_rd")||"{}")}catch(e){}return Object.assign({font:"sans",size:17,lh:1.7,bright:1,warm:0},o,{hl:o.hl||{},pos:o.pos||{},fav:o.fav||{}})})(),
 st:null,layers:[],closers:{},sv:"main",
 save(){try{localStorage.setItem("afg_rd",JSON.stringify(RD.P))}catch(e){}},
 q:id=>document.getElementById(id),
 i:(n,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${RDI[n]||""}</svg>`,
 /* pages follow the app theme until the person picks light or dark */
 dk(){const d=RD.P.pgd;return d===undefined||d===null?document.documentElement.getAttribute("data-theme")!=="light":!!d},
 apply(){const r=RD.q("rd");if(!r)return;const P=RD.P;r.classList.toggle("dk",RD.dk());r.dataset.ff=P.font;r.style.setProperty("--fs",P.size+"px");r.style.setProperty("--lh",P.lh);RD.q("rddim").style.opacity=(1-P.bright)*.85;RD.q("rdwarm").style.opacity=P.warm*.45},
 /* a new reader: forget the old one's layers */
 mk(kind,p,o){RD.layers=[];RD.lc();if(S.ui.dock){S.ui.dock=false;try{chromeRender()}catch(e){}}RD.closers={};RD.sv="main";clearTimeout(RD._ct);return RD.st=Object.assign({kind,id:p.id,title:p.title||"Document",unit:"Page",cur:p.page||1,n:0,z:1,q:"",sizes:[],caps:{},lt:0,tc:{},
  spot(){return this.unit+" "+this.cur}},o)},
 shell(body,opt){opt=opt||{};const s=RD.st,P=RD.P;
  return `<div class="rd${RD.dk()?" dk":""}" id="rd" data-ff="${P.font}" data-k="${s.kind}" style="--fs:${P.size}px;--lh:${P.lh}">
<header class="rd-top" id="rdtop"><small id="rdsub"></small></header>
<button class="rd-fl l" data-r="exit" aria-label="Back">${RD.i("back",21)}</button><button class="rd-fl r" data-r="sh" aria-label="Contents and settings">${RD.i("menu",21)}</button><button class="rd-fl rd-pn" id="rdbub" data-r="sh:go" aria-label="Go to page"><b id="rdbn">1</b><i id="rdbt"></i></button><div class="rd-sbl" id="rdsbl"><i></i><b></b></div>
${body}
<div class="rd-chip" id="rdchip"></div><div class="rd-pop" id="rdpop"></div>
<nav class="rd-pill" id="rdpill" aria-label="Reader controls"><div class="rd-bar"><button class="rd-pb" data-r="bm" data-bmx aria-label="Bookmark">${RD.i("bookmark",19)}</button><button class="rd-pb" data-r="find" aria-label="Search">${RD.i("search",19)}</button>${s.caps.show?`<button class="rd-pb" data-r="show" aria-label="Slideshow">${RD.i("show",20)}</button>`:""}${s.caps.mode?`<button class="rd-pb" data-r="mode" aria-label="${s.caps.mode==="reflow"?"Reading mode":"Page view"}">${RD.i(s.caps.mode==="reflow"?"reflow":"pages",19)}</button>`:""}<button class="rd-pb${RD.P.fav[s.id]?" on":""}" data-r="fav" data-favx aria-label="Favorite">${RD.i("star",19)}</button></div><button class="rd-up" data-r="dock" aria-label="Navigation bar">${RD.i("up",16)}</button></nav>
<div class="rd-sl" id="rdsl"></div><div class="rd-sr" id="rdsr"></div><div class="rd-ss" id="rdss"></div><div class="rd-warm" id="rdwarm"></div><div class="rd-dim" id="rddim"></div></div>`},

 /* ----- layers: sheet, search, slideshow. Back closes the top one. ----- */
 push(n,fn){RD.layers=RD.layers.filter(x=>x!==n);RD.layers.push(n);RD.closers[n]=fn;RD.lc()},
 lc(){document.body.classList.toggle("rdl",RD.layers.length>0)},
 drop(n){RD.layers=RD.layers.filter(x=>x!==n);RD.lc()},
 layerBack(){if(RD.q("rd")&&S.ui.dock){S.ui.dock=false;chromeRender();return true}if(!RD.q("rd")||!RD.layers.length)return false;RD.closers[RD.layers[RD.layers.length-1]]();return true},

 /* ----- small helpers ----- */
 bmOn(){const s=RD.st;return S.bookmarks.some(x=>x.id===s.id&&x.spot===s.spot())},
 chip(t){const c=RD.q("rdchip");if(!c)return;c.textContent=t;c.classList.add("on");clearTimeout(RD._ct);RD._ct=setTimeout(()=>c.classList.remove("on"),1100)},
 fill(el,res){if(!res)return;if(res.html!=null)el.innerHTML=res.html;else if(res.src)el.innerHTML=`<img src="${res.src}" alt="" draggable="false">`;
  /* browsers without container units: give the page its own 1% width as --cq */
  const c=el.closest&&el.closest(".rd-pg,.rd-thb,.ss-sl");if(c){const u=()=>c.style.setProperty("--cq",(c.clientWidth/100)+"px");u();if(window.ResizeObserver&&!c._ro){c._ro=new ResizeObserver(u);c._ro.observe(c)}}},
 bars(show){const r=RD.q("rd");if(r)r.classList.toggle("hid",!show)},
 lab:t=>`<div class="rd-lab">${t}</div>`,
 /* keep pill, header, sheet and bookmark state in step with the current page (called on every scroll frame) */
 sync(){const s=RD.st;if(!s||!RD.q("rd")||!s.n)return;
  RD.q("rdsub").textContent=`${s.unit} ${s.cur} of ${s.n}`;const bn=RD.q("rdbn");if(bn){bn.textContent=s.cur;RD.q("rdbt").textContent="/"+s.n}
  const g=RD.q("rdsg");if(g&&document.activeElement!==g)g.value=s.cur;const t=RD.q("rdsht");if(t)t.textContent=`${s.unit} ${s.cur} of ${s.n}`;
  document.querySelectorAll(".rd-th").forEach(b=>b.classList.toggle("on",+b.dataset.n===s.cur));
  document.querySelectorAll("[data-bmx]").forEach(b=>b.classList.toggle("on",RD.bmOn()))},


 marksOf(){const s=RD.st;return S.bookmarks.map((b,i)=>({b,i})).filter(x=>x.b.id===s.id)},
 marksHTML(){const s=RD.st,bm=RD.marksOf(),hs=(s.hl||[]).slice().sort((x,y)=>x-y);
  const rows=bm.map(x=>{const p=parseInt(String(x.b.spot).replace(/\D/g,""))||1;return `<div class="rd-mr"><button class="rd-mg" data-r="bpg:${p}"><b>${p}</b><span>${esc(x.b.spot)}</span></button><button class="rd-x" data-r="bdel:${x.i}" aria-label="Remove bookmark">${RD.i("trash",16)}</button></div>`}).join("");
  const hl=hs.length?`<div class="rd-mt">Highlights</div>`+hs.map(i=>`<button class="rd-mr rd-mh" data-r="jump:${i}"><b>${RD.i("hl",15)}</b><span>${esc(s.paras[i].t)}</span></button>`).join(""):"";
  return `<div class="rd-mkb" data-r="mkx"></div><div class="rd-mkc" role="dialog" aria-label="Bookmarks"><div class="rd-mkh"><button class="rd-x" data-r="mkx" aria-label="Close">${RD.i("x",18)}</button><b>Bookmarks</b><em>${bm.length}</em></div><div class="rd-mkl">${rows}${hl}</div></div>`},
 marksOpen(){const l=RD.q("rdsl");if(!l)return;let w=RD.q("rdmk");if(!w){w=document.createElement("div");w.id="rdmk";w.className="rd-mk";l.appendChild(w)}w.innerHTML=RD.marksHTML();requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add("in")));RD.push("marks",RD.marksClose)},
 marksClose(){const w=RD.q("rdmk");RD.drop("marks");if(w){w.classList.remove("in");setTimeout(()=>{if(!w.classList.contains("in"))w.remove()},230)}},
 /* ----- the sheet ----- */
 sheetOpen(view){const l=RD.q("rdsl");if(!l)return;RD.bars(true);RD.sv=view||"main";RD.chOpen=null;
  l.innerHTML=`<div class="rd-scrim" data-r="shx"></div><div class="rd-sheet" id="rdsheet"><div class="rd-sb" id="rdsb"></div></div>`;
  RD.sheetFill();l.classList.add("on");requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.add("in")));
  RD.push("sheet",()=>{if(RD.sv!=="main")RD.sheetView("main");else RD.sheetClose()});RD.dragSheet()},
 sheetClose(){const l=RD.q("rdsl");RD.marksClose();RD.drop("sheet");if(!l)return;l.classList.remove("in");setTimeout(()=>{if(!l.classList.contains("in")){l.classList.remove("on");l.innerHTML=""}},320)},
 sheetView(v){RD.sv=v;RD.sheetFill();const b=RD.q("rdsb");if(b)b.scrollTop=0},
 sheetFill(){const b=RD.q("rdsb");if(!b)return;const s=RD.st;b.innerHTML=RD.sv==="contents"&&s.contentsHTML?RD.subH("Contents",s.contentsHTML()):RD.sv==="details"?RD.subH("File details",RD.detailsRows()):RD.mainH();RD.afterSheet()},
 subH:(t,body)=>`<div class="rd-sh-h"><button class="rd-x" data-r="shv:main" aria-label="Back">${RD.i("back",18)}</button><b>${t}</b><button class="rd-x" data-r="shx" aria-label="Close">${RD.i("x",17)}</button></div>${body}`,
 detailsRows(){const s=RD.st,d=Object.assign({Name:s.title},(s.doc&&s.doc.info)||{});return Object.entries(d).map(([k,v])=>`<div class="rd-li"><div><small>${esc(k).toUpperCase()}</small><span class="wrap">${esc(v)}</span></div></div>`).join("")},
 chips(k,arr,cur){return `<div class="rd-chips">${arr.map(a=>`<button class="${String(cur)===String(a[0])?"on":""}" data-r="set:${k}:${a[0]}">${a[1]}</button>`).join("")}</div>`},
 chapters(){const s=RD.st;if(s.chapters)return s.chapters;const o=s.doc&&s.doc.outline;let out=[];
  if(o&&o.length){const a=o.map(x=>({t:x.title,f:x.index+1})).sort((x,y)=>x.f-y.f).filter((x,k,r)=>!k||r[k-1].f!==x.f);if(a[0].f>1)a.unshift({t:"Beginning",f:1});out=a.map((x,k)=>({t:x.t,f:x.f,to:k+1<a.length?a[k+1].f-1:s.n}))}
  if(!out.length){for(let f=1;f<=s.n;f+=10)out.push({t:`${s.unit}s ${f}–${Math.min(s.n,f+9)}`,f,to:Math.min(s.n,f+9)})}
  return s.chapters=out},
 chapRows(){const s=RD.st,cs=RD.chapters();let o=RD.chOpen;if(o==null){o=cs.findIndex(c=>s.cur>=c.f&&s.cur<=c.to)}
  return cs.map((c,i)=>`<div class="rd-cg${i===o?" on":""}"><button class="rd-cr" data-r="chap:${i}"><b>${i+1}</b><span>${esc(c.t)}<small>${c.f===c.to?s.unit+" "+c.f:(c.to-c.f+1)+" "+s.unit.toLowerCase()+"s"}</small></span>${RD.i("chev",16)}</button>${i===o?`<div class="rd-pgs">${Array.from({length:c.to-c.f+1},(_,k)=>{const p=c.f+k;return `<button class="${p===s.cur?"on":""}" data-r="gop:${p}">${p}</button>`}).join("")}</div>`:""}</div>`).join("")},
 mainH(){const s=RD.st,P=RD.P,c=s.caps,dk=RD.dk(),u=s.unit.toLowerCase();
  const ac=(r,ic,l,on,x)=>`<button class="rd-ac${on?" on":""}" data-r="${r}" ${x||""} aria-label="${l}" title="${l}">${RD.i(ic,24)}</button>`;
  const acts=[s.kind==="reflow"?ac("shv:contents","list","Marks"):"",c.show?ac("show","show","Slideshow"):"",ac("shv:details","info","Details"),c.mode?ac("mode","reflow"===c.mode?"reflow":"pages",c.mode==="reflow"?"Reading mode":"Page view"):""].join("");
  const fit=c.fit?RD.lab("Zoom")+`<div class="rd-chips"><button data-r="fit:w">${RD.i("fitw",16)}Fit width</button><button data-r="fit:s">${RD.i("fits",16)}Fit screen</button><button data-r="fit:r">${RD.i("reset",16)}Reset</button></div>`:"";
  const txt=c.text?RD.lab("Text")+RD.chips("font",[["sans","Sans"],["serif","Serif"],["mono","Mono"]],P.font)+`<div class="rd-step"><button data-r="set:size:-1" aria-label="Smaller">A−</button><b>${P.size}</b><button data-r="set:size:1" aria-label="Bigger">A+</button></div>`+RD.chips("lh",[[1.45,"Tight"],[1.7,"Normal"],[1.95,"Relaxed"]],P.lh):"";
  const act=(r,ic,l,on,x)=>`<button class="rd-ac${on?" on":""}" data-r="${r}" ${x||""} aria-label="${l}"><span>${RD.i(ic,21)}</span><em>${l}</em></button>`;
  const bmN=RD.marksOf().length,bmRow=bmN?`<button class="rd-bmr" data-r="marks"><span class="ic">${RD.i("bookmark",19)}</span><span class="tx"><b>Bookmarks</b><small>${bmN} saved</small></span>${RD.i("chev",16)}</button>`:"";
  const acts2=[c.show?act("show","show","Slideshow"):"",act("shv:details","info","Details"),c.mode?act("mode",c.mode==="reflow"?"reflow":"pages",c.mode==="reflow"?"Reading":"Pages"):""].join("");
  const fit2=c.fit?`<div class="rd-grp"><h6>Zoom</h6><div class="rd-chips"><button data-r="fit:w">${RD.i("fitw",16)}Width</button><button data-r="fit:s">${RD.i("fits",16)}Screen</button><button data-r="fit:r">${RD.i("reset",16)}Reset</button></div></div>`:"";
  const txt2=c.text?`<div class="rd-grp"><h6>Text</h6>`+RD.chips("font",[["sans","Sans"],["serif","Serif"],["mono","Mono"]],P.font)+`<div class="rd-step"><button data-r="set:size:-1" aria-label="Smaller">A−</button><b>${P.size}</b><button data-r="set:size:1" aria-label="Bigger">A+</button></div>`+RD.chips("lh",[[1.45,"Tight"],[1.7,"Normal"],[1.95,"Relaxed"]],P.lh)+`</div>`:"";
  return `<div class="rd-dh"><div class="rd-dt"><b>${esc(s.title)}</b><small id="rdsht">${s.unit} ${s.cur} of ${s.n}</small></div><button class="rd-x" data-r="shx" aria-label="Close">${RD.i("x",17)}</button></div>
<div class="rd-body">${bmRow}<div class="rd-ln"></div><div class="rd-grp"><div class="rd-sj"><input id="rdgo" type="number" inputmode="numeric" min="1" max="${s.n}" placeholder="Go to ${u} no." aria-label="Go to ${u}"><button class="rd-gb" data-r="gogo">Go</button></div></div>
<div class="rd-acs">${acts2}</div>
<div class="rd-grp"><h6>Page</h6><div class="rd-seg2" data-seg="pg"><button class="${dk?"":"on"}" data-r="pgdk:0">${RD.i("sun",17)}Light</button><button class="${dk?"on":""}" data-r="pgdk:1">${RD.i("moon",17)}Dark</button></div></div>
<div class="rd-grp"><div class="rd-sl2"><span>${RD.i("sun",16)}</span><input class="rd-rg" type="range" min=".3" max="1" step=".01" value="${P.bright}" data-rs="bright" aria-label="Brightness"></div><div class="rd-sl2"><span>${RD.i("moon",16)}</span><input class="rd-rg" type="range" min="0" max="1" step=".01" value="${P.warm}" data-rs="warm" aria-label="Night filter"></div></div>
${fit2}${txt2}
</div>`},
 /* previews load only when they scroll into view; they are remembered while the reader is open */
 afterSheet(){const ts=RD.q("rdts"),s=RD.st;if(!ts||!s)return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const b=e.target,i=+b.dataset.t;if(s.tc[i]){RD.fill(b,s.tc[i]);return}Promise.resolve(ENG().render(s.id,i,s.kind==="slides"?260:200)).then(x=>{s.tc[i]=x;RD.fill(b,x)}).catch(()=>{})}),{root:ts,rootMargin:"0px 240px"});
  ts.querySelectorAll(".rd-thb").forEach(b=>io.observe(b));
  const c=ts.querySelector(".rd-th.on");if(c)ts.scrollLeft=c.offsetLeft-ts.clientWidth/2+c.offsetWidth/2},
 /* drag the grab bar down to close the sheet */
 dragSheet(){const g=RD.q("rdgrab"),sh=RD.q("rdsheet");if(!g||!sh)return;let y0=null,dy=0;
  g.addEventListener("pointerdown",e=>{y0=e.clientY;dy=0;sh.style.transition="none";try{g.setPointerCapture(e.pointerId)}catch(_){}});
  g.addEventListener("pointermove",e=>{if(y0===null)return;dy=Math.max(0,e.clientY-y0);sh.style.transform=`translateY(${dy}px)`});
  const end=()=>{if(y0===null)return;y0=null;sh.style.transition="";sh.style.transform="";if(dy>90)RD.sheetClose()};
  g.addEventListener("pointerup",end);g.addEventListener("pointercancel",end)},

 /* ----- search: a full panel that slides down. cfg={ph,q,items:q=>[{id,text,label}] | Promise,onQuery(q),onPick(id)} ----- */
 srch(cfg){const l=RD.q("rdsr");if(!l)return;RD.bars(true);RD.sq=cfg;
  l.innerHTML=`<div class="rd-sbar"><button class="rd-ib" data-r="srx" aria-label="Close search">${RD.i("back",22)}</button><div class="rd-sbox">${RD.i("search",18)}<input id="rdq" type="search" placeholder="${cfg.ph}" value="${esc(cfg.q||"")}" autocomplete="off" enterkeyhint="search"><button data-r="qclr" aria-label="Clear">${RD.i("x",16)}</button></div></div><div class="rd-rc" id="rdrc"></div><div class="rd-rs" id="rdres"></div>`;
  l.classList.add("on");requestAnimationFrame(()=>requestAnimationFrame(()=>l.classList.add("in")));
  RD.push("search",RD.srClose);RD.sres(cfg.q||"");setTimeout(()=>{const q=RD.q("rdq");if(q&&!cfg.q)q.focus()},320)},
 srClose(){const l=RD.q("rdsr");RD.drop("search");if(!l)return;const q=RD.q("rdq");if(q)q.blur();l.classList.remove("in");setTimeout(()=>{if(!l.classList.contains("in")){l.classList.remove("on");l.innerHTML=""}},300)},
 sres(q){const c=RD.sq;q=q.trim();c.q=q;if(c.onQuery)c.onQuery(q);const tk=RD._sq=(RD._sq||0)+1,rc=RD.q("rdrc");if(!rc)return;
  if(q.length<2){rc.textContent="Type 2 or more letters.";RD.q("rdres").innerHTML="";return}
  rc.textContent="Searching…";
  Promise.resolve(c.items(q)).then(list=>{if(tk!==RD._sq||!RD.q("rdres"))return;const lq=q.toLowerCase(),out=[];(list||[]).forEach(it=>{const k=it.text.toLowerCase().indexOf(lq);if(k>=0)out.push({it,k})});
   rc.textContent=out.length?`${out.length} result${out.length>1?"s":""}`:"";
   const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/[&<>"]/g,"."),"gi");
   RD.q("rdres").innerHTML=!out.length?`<div class="rd-em">No matches for “${esc(q)}”.<br>Try a shorter word.</div>`:out.slice(0,80).map(o=>{const t=o.it.text,a=Math.max(0,o.k-42),sn=(a?"…":"")+t.slice(a,o.k+q.length+90)+(t.length>o.k+q.length+90?"…":"");return `<button class="rd-r" data-r="pick:${o.it.id}"><small>${esc(o.it.label)}</small><span>${esc(sn).replace(re,m=>`<mark>${m}</mark>`)}</span></button>`}).join("")}).catch(()=>{if(tk===RD._sq&&rc)rc.textContent="Search isn't available for this file."})},

 /* ----- pinch to zoom (1x = fit to width), double-tap to toggle. sc = scroller, inn = content whose --z is changed ----- */
 zoomable(sc,inn,s,after){
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),clamp=v=>Math.max(.45,Math.min(4,v));let g=null,lt=0,lx=0,ly=0;
  const commit=(nz,cx,cy)=>{const r=sc.getBoundingClientRect(),fx=cx-r.left+sc.scrollLeft,fy=cy-r.top+sc.scrollTop,k=nz/s.z;s.z=nz;inn.style.transform="";inn.style.setProperty("--z",nz);sc.scrollLeft=fx*k-(cx-r.left);sc.scrollTop=fy*k-(cy-r.top);RD.chip(Math.round(nz*100)+"%");if(after)after()};
  s.setZoom=(nz,cx,cy)=>{const r=sc.getBoundingClientRect();commit(clamp(nz),cx==null?r.left+r.width/2:cx,cy==null?r.top+r.height*.4:cy)};
  sc.addEventListener("touchstart",e=>{if(e.touches.length===2){const t=e.touches,r=sc.getBoundingClientRect(),cx=(t[0].clientX+t[1].clientX)/2,cy=(t[0].clientY+t[1].clientY)/2;g={d:dist(t),cx,cy,k:1,fx:cx-r.left+sc.scrollLeft,fy:cy-r.top+sc.scrollTop}}},{passive:true});
  sc.addEventListener("touchmove",e=>{if(g&&e.touches.length===2){e.preventDefault();g.k=Math.max(.45/s.z,Math.min(4/s.z,dist(e.touches)/g.d));inn.style.transformOrigin=g.fx+"px "+g.fy+"px";inn.style.transform="scale("+g.k+")"}},{passive:false});
  sc.addEventListener("touchend",e=>{if(g){if(e.touches.length<2){const k=g.k,cx=g.cx,cy=g.cy;g=null;if(Math.abs(k-1)>.02)commit(clamp(s.z*k),cx,cy);else inn.style.transform=""}return}
   if(e.changedTouches.length===1&&!e.touches.length){const t=e.changedTouches[0],n=Date.now();if(n-lt<300&&Math.abs(t.clientX-lx)<30&&Math.abs(t.clientY-ly)<30){RD._dbl=n;commit(Math.abs(s.z-1)>.05?1:2.4,t.clientX,t.clientY);lt=0}else{lt=n;lx=t.clientX;ly=t.clientY}}})},
 /* tap on the page shows / hides the top bar (waits a moment so a double-tap zoom does not flicker it) */
 tapBars(e){if(e.target.closest("button,input,a,.rd-sl,.rd-sr,.rd-top,.rd-pill,.rd-ss"))return;const t0=Date.now();setTimeout(()=>{if(RD._dbl&&RD._dbl>=t0-320)return;if(RD.layers.length)return;const r=RD.q("rd");if(r)RD.bars(r.classList.contains("hid"))},270)},
 /* the progress line in the pill is also a scrubber */
 trackDrag(){const t=RD.q("rdtrk");if(!t)return;let on=false;const at=e=>{const s=RD.st,b=t.getBoundingClientRect(),f=Math.max(0,Math.min(1,(e.clientX-b.left)/b.width));const n=Math.round(f*(s.n-1))+1;if(n!==s.cur)s.goPage(n,false)};
  t.addEventListener("pointerdown",e=>{on=true;try{t.setPointerCapture(e.pointerId)}catch(_){}at(e)});t.addEventListener("pointermove",e=>{if(on)at(e)});const end=()=>{on=false};t.addEventListener("pointerup",end);t.addEventListener("pointercancel",end)},
 /* thin position line on the right edge: shows while scrolling, fades after a moment */
 line(sc){const b=RD.q("rdsbl");if(!b)return;const mx=sc.scrollHeight-sc.clientHeight;if(mx<=0)return;const th=b.firstElementChild,bu=b.lastElementChild,s=RD.st,H=b.clientHeight,h=Math.max(44,Math.min(H*.5,H*sc.clientHeight/sc.scrollHeight));
  const y=(H-h)*sc.scrollTop/mx;th.style.height=h+"px";th.style.transform=`translateY(${y}px)`;bu.style.transform=`translateY(${y+h/2}px) translateY(-50%)`;if(s&&s.n)bu.textContent=s.cur+" / "+s.n;
  RD._g={sc,H,h,mx};b.classList.add("on");clearTimeout(RD._lt);if(!RD._dr)RD._lt=setTimeout(()=>b.classList.remove("on"),1300)},
 /* hold the thumb and drag: the page moves with it and a bubble tells the page, like the Short notes */
 thumbDrag(){const b=RD.q("rdsbl");if(!b)return;const th=b.firstElementChild;let y0=0,s0=0;
  th.addEventListener("pointerdown",e=>{const g=RD._g;if(!g){const s=RD.q("rdsc");if(s)RD.line(s)}const G=RD._g;if(!G)return;RD._dr=true;y0=e.clientY;s0=G.sc.scrollTop;b.classList.add("on","drag");clearTimeout(RD._lt);try{th.setPointerCapture(e.pointerId)}catch(_){}RD.line(G.sc);e.preventDefault()});
  th.addEventListener("pointermove",e=>{if(!RD._dr)return;const g=RD._g,tr=g.H-g.h;if(tr<=0)return;g.sc.scrollTop=Math.max(0,Math.min(g.mx,s0+(e.clientY-y0)*(g.mx/tr)))});
  const end=()=>{if(!RD._dr)return;RD._dr=false;b.classList.remove("drag");clearTimeout(RD._lt);RD._lt=setTimeout(()=>b.classList.remove("on"),1300)};
  ["pointerup","pointercancel","lostpointercapture"].forEach(n=>th.addEventListener(n,end))},
 /* scroll handler shared by every reader: hide the top bar going down, show it going up */
 hideOnScroll(sc){const s=RD.st;RD.line(sc);const d=sc.scrollTop-s.lt;if(Math.abs(d)>10){if(!RD.layers.length)RD.bars(d<0||sc.scrollTop<90);s.lt=sc.scrollTop}},
 bind(r){
  r.addEventListener("click",e=>{const el=e.target.closest("[data-r]");if(el){const a=el.dataset.r.split(":"),f=RD.acts[a[0]];if(f)f(a.slice(1),el,e);return}if(RD.st&&RD.st.onTap)RD.st.onTap(e)});
  r.addEventListener("input",e=>{const t=e.target;if(t.id==="rdq")RD.sres(t.value);else if(t.dataset.rs)RD.rs(t.dataset.rs,t.value)});
  r.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="rdgo")RD.acts.gogo()});
  RD.trackDrag();RD.thumbDrag()},
 rs(k,v){if(k==="pg"){if(RD.st.goPage)RD.st.goPage(+v,false);return}RD.P[k]=+v;RD.apply();clearTimeout(RD._sv);RD._sv=setTimeout(RD.save,400)},
 acts:{}
};
Object.assign(RD.acts,{
 marks(){RD.marksOpen()},mkx(){RD.marksClose()},
 bpg(a){RD.sheetClose();RD.st.goPage(+a[0],true)},
 bdel(a){S.bookmarks.splice(+a[0],1);save();RD.sync();const w=RD.q("rdmk");if(!RD.marksOf().length&&!(RD.st.hl&&RD.st.hl.length)){RD.marksClose();RD.sheetFill()}else if(w){w.innerHTML=RD.marksHTML();RD.sheetFill()}},
 dock(){S.ui.dock=!S.ui.dock;chromeRender()},
 chap(a){const s=RD.st,i=+a[0],cs=RD.chapters(),cur=RD.chOpen==null?cs.findIndex(c=>s.cur>=c.f&&s.cur<=c.to):RD.chOpen;RD.chOpen=cur===i?-1:i;const e=RD.q("rdch");if(e)e.innerHTML=RD.chapRows()},
 gop(a){RD.sheetClose();RD.st.goPage(+a[0],true)},
 leave(){RD.sheetClose();back()},
 exit(){if(!RD.layerBack())back()},
 sh(a){if(RD.q("rdsheet")&&RD.layers.includes("sheet")){RD.sheetClose();return}RD.sheetOpen("main");if(a[0]==="go")setTimeout(()=>{const g=RD.q("rdgo");if(g){g.focus();g.select()}},380)},
 shx(){RD.sheetClose()},shv(a){RD.sheetView(a[0])},
 find(){if(!RD.st.find)return;if(RD.layers.includes("sheet"))RD.sheetClose();RD.st.find()},srx(){RD.srClose()},
 qclr(){const q=RD.q("rdq");q.value="";RD.sres("");q.focus()},
 pick(a){RD.srClose();if(RD.st.pickHit)RD.st.pickHit(+a[0])},
 gp(a){if(RD.st.goPage)RD.st.goPage(+a[0],true)},
 gogo(){if(!RD.st.goPage)return;const v=Math.round(+RD.q("rdgo").value),s=RD.st;if(v>=1&&v<=s.n){RD.sheetClose();s.goPage(v,true)}else toast("Enter 1 to "+s.n,"info",{key:"rdgo"})},
 bm(){const s=RD.st,sp=s.spot(),i=S.bookmarks.findIndex(b=>b.id===s.id&&b.spot===sp);if(i>=0){S.bookmarks.splice(i,1);toast("Bookmark removed","info",{key:"rdbm"})}else{S.bookmarks.unshift({id:s.id,title:s.title,kind:"notes",spot:sp});toast("Bookmarked "+sp,"ok",{key:"rdbm"})}save();RD.sync();if(RD.sv==="contents")RD.sheetFill()},
 fav(){const s=RD.st,on=!RD.P.fav[s.id];if(on)RD.P.fav[s.id]=1;else delete RD.P.fav[s.id];RD.save();document.querySelectorAll("[data-favx]").forEach(b=>b.classList.toggle("on",on));toast(on?"Added to favorites":"Removed from favorites","ok",{key:"rdfv"})},
 share(){const s=RD.st,E=ENG();if(E.share)E.share(s.id);else if(navigator.share)navigator.share({title:s.title,text:s.title+" · Arba Minch Freshman Guide"}).catch(()=>{});else toast("Sharing isn’t available here","info",{key:"rdsh"})},
 open(){const E=ENG();if(E.openWith)E.openWith(RD.st.id);else toast("“Open with” works in the app version","info",{key:"rdow"})},
 pgdk(a){RD.P.pgd=a[0]==="1";RD.save();RD.apply();document.querySelectorAll('[data-seg="pg"] button').forEach((b,i)=>b.classList.toggle("on",(i===1)===RD.P.pgd))},
 set(a){const P=RD.P,k=a[0],v=a[1];if(k==="size")P.size=Math.max(13,Math.min(26,P.size+ +v));else if(k==="lh")P.lh=+v;else P[k]=v;RD.apply();RD.save();RD.sheetFill()},
 ask(){RD.sheetClose();setTimeout(()=>{if(typeof H!=="undefined"&&H.ai)H.ai()},200)},
 mode(){const p=cur().params;p.view=RD.st.caps.mode==="reflow"?"reflow":"pages";render()}
});

/* ---------- sample text (shown until a real file is added to AFG_DOCS) ---------- */
function rdDoc(p){
 const ext=window.AFG_DOCS&&window.AFG_DOCS[p.id];if(ext)return ext;
 const title=p.title||"Study notes",T=title.replace(/^.*?·\s*/,"")||title;
 if(String(p.id).indexOf("exam-")===0)return{ch:[
  {t:"Instructions",p:["Read every question carefully before you begin. Write your name and student ID at the top of each answer sheet.","Answer all questions in Section A and any two questions in Section B. Show your working: marks are given for method as well as the final answer.","Calculators are allowed unless a question says otherwise. Mobile phones must stay switched off for the whole exam."]},
  {t:"Section A",p:["Question 1. Distinguish between average speed and instantaneous velocity, using one clear example for each. (4 pts)","Question 2. A stone is thrown vertically upward at 20 m/s. Calculate the maximum height it reaches and the total time it spends in the air. (6 pts)","Question 3. State Newton’s three laws of motion and write the vector form of the second law. (5 pts)"]},
  {t:"Section B",p:["Question 4. A car accelerates uniformly from rest to 24 m/s in 8 s, then travels at constant speed for 10 s. Find the total distance covered. (8 pts)","Question 5. Explain why a heavier object does not fall faster than a lighter one when air resistance is ignored. (4 pts)","Question 6. Describe how you would measure the acceleration due to gravity in a school laboratory. List the apparatus and the steps. (8 pts)"]}]};
 return{ch:[
  {t:"How to use this note",p:[`Signifiers are what we learn first when we study ${T}: short, clear cues that show where an idea begins and what it allows us to do. This note is arranged so you can read it in one sitting, then return to any part later.`,"Each chapter starts with the main idea, then walks through a short example. If a line is useful, tap it to highlight it. Everything you mark stays on this phone, even without internet.","Use Listen when your eyes are tired or you are walking between classes. The voice continues from the paragraph you were reading, and you can change its speed at any time.","Search finds a word in every chapter at once, and the bookmark button saves the page you are on."]},
  {t:`Core ideas of ${T}`,p:[`Start from the definition. Almost every exam question on ${T} can be answered if you can state the definition in one sentence and then say what changes when the conditions change.`,"Next, link each idea to a picture. A quick sketch of the situation shows which quantities are known, which are unknown, and which direction matters. Students who draw first make far fewer sign mistakes.","Then connect the ideas with a relation. Write the formula, name every symbol, and check the units before you substitute any numbers. A wrong unit is the fastest way to lose marks.","Finally, test the result. Ask whether the size and the sign of the answer make sense. If a person walks at 400 m/s, something went wrong earlier."]},
  {t:"Worked examples",p:["Example 1. A cyclist starts from rest and speeds up at 2 m/s² for 6 s. Her final speed is 12 m/s and she covers 36 m. Notice that we used only the quantities given, and checked both answers with a second relation.","Example 2. A ball is thrown upward at 15 m/s. At the top its velocity is zero, but its acceleration is still 9.8 m/s² downward. This is the most common misunderstanding in the whole chapter.","Example 3. Two trains leave the same station in opposite directions. Draw both on one line, choose one direction as positive, and write one equation for each. The picture makes the algebra almost automatic.","When you finish an example, change one number and solve it again without looking. If you can, you have learned the method and not just the answer."]},
  {t:"Exam strategy",p:["Read the whole paper first and mark the questions you can finish quickly. Starting with confident answers builds speed and leaves more time for the hard ones.","Split your time by marks. A four-mark question should not take ten minutes. If you are stuck, write what you know, leave space, and come back at the end.","Keep your working tidy: one step per line, units on every number, and the final answer underlined. A marker can only give credit for what they can read.","In the last five minutes, check signs, units and the question wording. Many lost marks come from answering a slightly different question than the one asked."]}]}}

/* ---------- reading mode: the same text, re-flowed to your screen, with highlights. Pages are 3 paragraphs each. ---------- */
V.reflow=p=>{
 const d=rdDoc(p),exam=String(p.id).indexOf("exam-")===0,PG=3,paras=[];
 d.ch.forEach((c,ci)=>c.p.forEach(t=>paras.push({t,ci})));
 const st=RD.mk("reflow",p,{unit:"Page",d,paras,PG,n:Math.ceil(paras.length/PG),cur:p.page||1,sel:-1,hl:(RD.P.hl[p.id]=RD.P.hl[p.id]||[]),caps:{text:true,toc:true,mode:"pages"},doc:{info:{Type:"Reading mode",Pages:String(Math.ceil(paras.length/PG)),Stored:"Offline, on this phone"}}});
 st.ph=i=>{let h=esc(paras[i].t);if(st.q.length>1)h=h.replace(new RegExp(esc(st.q).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"gi"),m=>`<mark>${m}</mark>`);return h};
 let n=0,body="";
 d.ch.forEach((c,ci)=>{body+=`<section class="rd-ch"><div class="rd-chh"><small>${exam?"Section":"Chapter"} ${ci+1}</small><h2>${esc(c.t)}</h2></div>`;c.p.forEach(()=>{if(n%PG===0)body+=`<div class="rd-pm" data-page="${n/PG+1}">Page ${n/PG+1}</div>`;body+=`<p data-i="${n}"${st.hl.includes(n)?' class="hl"':""}>${st.ph(n)}</p>`;n++});body+="</section>"});
 st.contentsHTML=()=>{let k=0;const rows=d.ch.map((c,ci)=>{const pg=Math.floor(k/PG)+1;k+=c.p.length;return `<button class="rd-li" data-r="ct:${ci}"><b>${ci+1}</b><div><small>PAGE ${pg}</small><span>${esc(c.t)}</span></div></button>`}).join("");
  const bms=S.bookmarks.map((b,i)=>({b,i})).filter(x=>x.b.id===st.id),hs=st.hl.slice().sort((a,b)=>a-b);
  const rb=bms.map(x=>`<div class="rd-li"><b>${RD.i("bookmark",14)}</b><button class="rd-grow" data-r="bpg:${x.b.spot.replace(/\D/g,"")}"><div><small>BOOKMARK</small><span>${esc(x.b.spot)}</span></div></button><button class="rd-x" data-r="bdel:${x.i}" aria-label="Remove">${RD.i("trash",15)}</button></div>`).join(""),
   rh=hs.map(i=>`<button class="rd-li" data-r="jump:${i}"><b>${RD.i("hl",14)}</b><div><small>HIGHLIGHT · PAGE ${Math.floor(i/PG)+1}</small><span>${esc(paras[i].t)}</span></div></button>`).join("");
  return rows+(rb||rh?RD.lab("Your marks")+rb+rh:"")};
 {let k=0;st.chapters=d.ch.map(c=>{const f=Math.floor(k/PG)+1;k+=c.p.length;return{t:c.t,f,to:Math.max(f,Math.ceil(k/PG))}})}
 setTimeout(rdMount,0);
 return RD.shell(`<main class="rd-sc" id="rdsc"><article class="rd-art" id="rdart">${body}</article></main>`)};

function rdMount(){
 const r=RD.q("rd"),s=RD.st;if(!r||!s||s.kind!=="reflow")return;
 const sc=RD.q("rdsc"),art=RD.q("rdart"),pop=RD.q("rdpop");
 RD.apply();RD.bind(r);
 const marks=[...art.querySelectorAll(".rd-pm")],pe=i=>art.querySelector(`p[data-i="${i}"]`);
 const pageTop=n=>marks[n-1].getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-76;
 const track=()=>{const y0=sc.getBoundingClientRect().top;let pg=1;marks.forEach(m=>{if(m.getBoundingClientRect().top-y0<210)pg=+m.dataset.page});s.cur=pg;RD.sync();
  RD.hideOnScroll(sc);pop.classList.remove("on");s.sel=-1;
  const mx=sc.scrollHeight-sc.clientHeight;RD.P.pos[s.id]=mx>0?sc.scrollTop/mx:0;clearTimeout(s.sv);s.sv=setTimeout(RD.save,600)};
 let raf=0;sc.addEventListener("scroll",()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;track()})},{passive:true});
 s.goPage=(n,smooth)=>{n=Math.max(1,Math.min(s.n,n));sc.scrollTo({top:pageTop(n),behavior:smooth?"smooth":"auto"})};
 s.jump=i=>{const e=pe(i);if(!e)return;e.scrollIntoView({block:"center",behavior:"smooth"});e.classList.remove("fl");void e.offsetWidth;e.classList.add("fl")};
 s.pickHit=i=>s.jump(i);
 const remark=()=>art.querySelectorAll("p[data-i]").forEach(e=>{e.innerHTML=s.ph(+e.dataset.i)});
 s.find=()=>RD.srch({ph:"Search this document",q:s.q,items:()=>s.paras.map((p,i)=>({id:i,text:p.t,label:`Page ${Math.floor(i/s.PG)+1} · ${s.d.ch[p.ci].t}`})),onQuery:q=>{s.q=q.length>1?q:"";remark()}});
 Object.assign(RD.acts,{
  jump(a){RD.sheetClose();s.jump(+a[0])},
  hl(){const i=s.sel;if(i<0)return;const k=s.hl.indexOf(i);if(k>=0)s.hl.splice(k,1);else s.hl.push(i);pe(i).classList.toggle("hl",k<0);RD.save();pop.classList.remove("on");s.sel=-1;toast(k<0?"Highlighted":"Highlight removed","ok",{key:"rdh"})},
  copy(){const t=s.paras[s.sel]&&s.paras[s.sel].t;pop.classList.remove("on");if(!t)return;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Copied","ok",{key:"rdc"}),()=>toast("Couldn’t copy","info"))}});
 s.onTap=e=>{if(e.target.closest("button,.rd-sl,.rd-sr,.rd-pop,.rd-pill,.rd-top"))return;const p=e.target.closest("p[data-i]");if(!p||String(getSelection()).length){pop.classList.remove("on");s.sel=-1;return}
  const i=+p.dataset.i;if(s.sel===i){pop.classList.remove("on");s.sel=-1;return}s.sel=i;const rr=r.getBoundingClientRect(),pr=p.getBoundingClientRect(),on=s.hl.includes(i);
  pop.innerHTML=`<button data-r="hl">${RD.i("hl",19)}${on?"Remove":"Highlight"}</button><button data-r="copy">${RD.i("copy",19)}Copy</button>`;
  pop.style.top=Math.max(84,Math.min(pr.top-rr.top-62,rr.height-300))+"px";pop.classList.add("on")};
 requestAnimationFrame(()=>{const pg=cur().params.page;if(pg&&marks[pg-1])sc.scrollTop=pageTop(pg);else if(RD.P.pos[s.id])sc.scrollTop=RD.P.pos[s.id]*(sc.scrollHeight-sc.clientHeight);track()});
}

/* tells the reader when the app bar is open (body.rddock) */
(function(){const sy=()=>document.body.classList.toggle("rddock",!!document.querySelector("#chrome .dock.rdk"));try{new MutationObserver(sy).observe(document.getElementById("chrome")||document.body,{childList:true,subtree:true})}catch(e){}})();
