"use strict";
/* ---------- render.js · draws the current screen, overlay layer, per-screen bindings ----------
   No page transitions: a new screen replaces the old one at once. */

/* draw the current screen. nav=true: a real navigation. nav=false: refresh in place, keep the scroll position. */
function render(nav){
  applyTheme();
  const c=cur(),fn=V[c.name]||V.home;
  if(!nav&&c.name==="shortnote"&&$("#shf")){chromeRender();renderLayer();syncBack();return} /* keep the note where the reader is */
  if(!nav&&c.name==="exams"&&$("#exlow")){exRefresh();chromeRender();renderLayer();syncBack();return}
  const sc=$("#screen");
  const prevScroll=!nav&&sc.firstElementChild?sc.firstElementChild.scrollTop:0;
  sc.innerHTML=fn(c.params||{});
  const pg=sc.firstElementChild,dir=NAVDIR;
  if(pg&&pg.classList.contains("scr")&&isND(c.name))pg.classList.add("nd");
  if(nav&&dir==="back"&&pg&&c._sy)pg.scrollTop=c._sy;
  NAVDIR="none";
  if(!nav&&pg)pg.scrollTop=prevScroll;
  chromeRender();renderLayer();bindScreen();syncBack();
  if(typeof navSoon==="function")navSoon();
}

/* overlay layer: modal + Ask AI */
function renderLayer(){
  const L=$("#layer");
  const old=$("#aiin"),had=!!old&&document.activeElement===old;
  const pl=$("#pkl"),pt=pl?pl.scrollTop:0,pkey=A.lv.join("|")+"|"+A.pk;
  let h="";
  if(S.ui.modal)h+=modal(S.ui.modal);
  if(S.ui.ai)h+=aiView();
  A.fx={};
  if(!h&&!L.firstChild){A._pk=pkey;syncBack();return}
  L.innerHTML=h;
  const m=$("#msgs");if(m)m.scrollTop=m.scrollHeight;
  const pl2=$("#pkl");if(pl2&&A._pk===pkey)pl2.scrollTop=pt;
  A._pk=pkey;
  const inp=$("#aiin");
  if(inp){inp.value=A.txt||"";if(had)inp.focus();inp.oninput=()=>{A.txt=inp.value;const b=$(".aisend");if(b&&b.dataset.a==="aisend")b.disabled=!A.txt.trim()};inp.onkeydown=e=>{if(e.key==="Enter")aiSend(inp.value)}}
  const rn=$("#sren");if(rn){let done=false;const fin=ok=>{if(done)return;done=true;if(ok)aiRename(A.ren,rn.value);else{A.ren=null;renderLayer()}};rn.focus();rn.select();rn.onkeydown=e=>{if(e.key==="Enter")fin(true);else if(e.key==="Escape")fin(false)};rn.onblur=()=>fin(true)}
  syncBack();
}

/* PDF reader: keep the "Page n / N" pill and bookmark button in step with scrolling (called at most once per frame) */
function vsTrack(vs,pages){
  let curp=1;
  pages.forEach(pg=>{if(pg.getBoundingClientRect().top<260)curp=+pg.dataset.page});
  const p=cur().params;
  if(p.page===curp)return;
  p.page=curp;
  const pill=vs.querySelector(".pill");if(pill)pill.textContent=`Page ${curp} / ${p.pages||6}`;
  pages.forEach(pg=>pg.classList.toggle("cur",+pg.dataset.page===curp));
  const bm=S.bookmarks.some(b=>b.id===p.id&&b.spot===`Page ${curp}`);
  const bb=vs.querySelector('[data-a="bm"]');if(bb)bb.style.cssText=bm?"background:var(--a);color:var(--a-fg)":"";
}

/* wire up whatever the screen that was just drawn needs (each screen file owns its own hook) */
function bindScreen(){
  cxInit();exYrs();pageBind();if(typeof stBind==="function")stBind();
  if(typeof plBind==="function")plBind();
  if(typeof snBind==="function")snBind();
  document.querySelectorAll("[data-cu]").forEach(el=>countUp(el,+el.dataset.cu,0));

  /* welcome: swipe between slides */
  const wl=$("#wel");
  if(wl){
    let x0=null;
    wl.onpointerdown=e=>{if(e.target.closest("button"))return;x0=e.clientX};
    wl.onpointerup=e=>{
      if(x0===null)return;
      const dx=e.clientX-x0;x0=null;
      if(Math.abs(dx)>46){const i=cur().params.i||0;if(dx<0){if(i<4)wGo(i+1)}else wGo(i-1)}
    };
  }

  /* login: phone number grouping  9xx xx xx xx */
  const ph=$("#ph");
  if(ph)ph.oninput=()=>{
    const d=ph.value.replace(/\D/g,"").replace(/^0+/,"").slice(0,9),o=[];let i=0;
    [1,2,2,2,2].forEach(n=>{if(d.length>i){o.push(d.substr(i,n));i+=n}});
    ph.value=o.join(" ");
  };

  /* PDF reader scroll tracking (throttled to one check per frame, passive listener) */
  const vs=$("#vsc");
  if(vs){
    const pages=[...vs.querySelectorAll("[data-page]")];let raf=0;
    vs.addEventListener("scroll",()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;vsTrack(vs,pages)})},{passive:true});
  }
}
