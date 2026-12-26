"use strict";
/* ---------- core.js · shared helpers: $, esc, theme, toast, coins ---------- */
const timers={};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---- theme: light / dark / auto (follows the phone). Only touches the page when something actually changed. ---- */
const mq=matchMedia("(prefers-color-scheme: dark)");
let _thk="";
function applyTheme(){
  const dark=S.theme==="dark"||(S.theme==="auto"&&mq.matches),k=(dark?"d":"l")+S.size+S.lang;
  if(k===_thk)return;_thk=k;
  const h=document.documentElement;
  h.dataset.theme=dark?"dark":"light";h.dataset.size=S.size;h.lang=S.lang==="am"?"am":"en";
  const m=$('meta[name="theme-color"]');if(m)m.content=dark?"#000000":"#F3F3F0";
  if(window.afgNativeTheme)afgNativeTheme(dark); /* native.js: status bar + navigation bar icons follow the theme */
}
if(mq.addEventListener)mq.addEventListener("change",applyTheme);else if(mq.addListener)mq.addListener(applyTheme);

/* ---- popup message: slides up from the bottom, one at a time ----
   toast(msg, kind, opt)   kind: "ok" | "er" | "info" (default)   opt: {sub, key, sticky, ms, icon, force, again}
   Smart handling so the user is told once, clearly, and never spammed:
   - only one popup is on screen; a new message replaces the old one (no stacking)
   - the same message (same key) tapped again just restarts its timer and shows a x2, x3 counter
   - after a few repeats the helper line gets a friendlier second hint
   - a calm message cannot knock an important one (offline, error) off screen for 1.5 s
   - the same message is not re-opened more than once every 1.2 s, so rapid taps cost nothing
   - tap it or swipe it down to close; "sticky" ones (offline) stay until the state changes */
const PU={el:null,key:"",n:0,t:0,rank:0,at:0,shown:0,hold:0};
const PU_RANK={info:1,ok:1,er:2};
function popupClose(){clearTimeout(PU.t);PU.t=0;PU.key="";PU.n=0;PU.rank=0;const e=PU.el;PU.el=null;if(e){e.classList.remove("on");setTimeout(()=>e.remove(),AFG_LITE?0:200)}}
function toast(msg,kind,opt){
  opt=opt||{};kind=kind||"info";const key=opt.key||kind+":"+msg,now=Date.now(),rank=opt.sticky?3:(PU_RANK[kind]||1);
  const box=$("#toasts");if(!box)return;
  if(PU.el&&PU.key===key){ /* same message again */
    if(opt.sticky)return;PU.n++;if(now-PU.at<1200){PU.at=now;return}PU.at=now;
    const c=PU.el.querySelector(".pc");if(c){c.textContent="×"+PU.n;c.hidden=PU.n<2}
    const sb=PU.el.querySelector(".ps");if(sb&&PU.n>=4&&opt.again)sb.textContent=opt.again;
    clearTimeout(PU.t);if(!opt.sticky)PU.t=setTimeout(popupClose,opt.ms||3400);return}
  if(PU.el&&!opt.force&&rank<PU.rank&&now<PU.hold)return; /* do not bury an important message */
  if(PU.el){clearTimeout(PU.t);PU.el.remove();PU.el=null}
  const el=document.createElement("div");el.className="popup "+kind;el.setAttribute("role",kind==="er"?"alert":"status");
  const ic=opt.icon||(kind==="ok"?"check":kind==="er"?"info":"info");
  el.innerHTML=`<span class="pi">${I(ic,18,2.6)}</span><div class="pt"><b>${esc(msg)}</b>${opt.sub?`<span class="ps">${esc(opt.sub)}</span>`:""}</div><em class="pc" hidden>×1</em><button class="px2" aria-label="Close">${I("x",14,3)}</button>`;
  box.appendChild(el);PU.el=el;PU.key=key;PU.n=1;PU.rank=rank;PU.at=now;PU.hold=now+(rank>=2?1500:0);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(PU.el===el)el.classList.add("on")}));
  el.addEventListener("click",popupClose);
  let y0=null;el.addEventListener("pointerdown",e=>{y0=e.clientY},{passive:true});
  el.addEventListener("pointerup",e=>{if(y0!==null&&e.clientY-y0>24){e.stopPropagation();popupClose()}y0=null},{passive:true});
  if(!opt.sticky)PU.t=setTimeout(popupClose,opt.ms||(kind==="er"?4600:3400));
}

/* ---- sparks ---- */
function addCoins(n,label){
  if(n>0&&typeof confetti==="function")setTimeout(confetti,250);
  S.coins+=n;S.history.unshift({id:"c_"+Date.now(),label,amount:n,when:"Just now"});
  if(S.history.length>100)S.history.length=100;
  save();
}
