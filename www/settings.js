"use strict";
/* ---------- settings.js · Settings screen + personal preferences ----------
   Theme, text size and daily goal stay in S (storage.js) and keep their old handlers (theme / size / goal in actions.js).
   Everything new lives in PREFS (own localStorage key). There is no language switch: AFG is English only. */

const PREFS_KEY="afg_prefs_v1";
const PREFS={accent:"default",haptics:true,askbtn:true,start:"home"};
(function(){try{const o=JSON.parse(localStorage.getItem(PREFS_KEY)||"null");if(o)for(const k in PREFS)if(o[k]!==undefined)PREFS[k]=o[k]}catch(e){}})();
function prefsSave(){try{localStorage.setItem(PREFS_KEY,JSON.stringify(PREFS))}catch(e){}}

/* accent colours: [id, label, "r,g,b", text colour on top]. "default" = the theme's own colour */
const ACCENTS=[["default","Default",null,null],["blue","Blue","47,125,255","#fff"],["teal","Teal","20,184,166","#04201d"],["green","Green","34,197,94","#06210f"],["gold","Gold","245,166,35","#1a1100"],["red","Red","239,68,68","#fff"],["pink","Pink","255,64,140","#fff"],["purple","Purple","139,92,246","#fff"]];
const START_OPTS=[["home","Home"],["exams","Past exams"],["board","Leaderboard"]];
const GOAL_OPTS=[15,30,45,60,90,120];
const SIZE_OPTS=[["sm","Small"],["md","Medium"],["lg","Large"],["xl","XL"]];

function prefsApply(){
  const h=document.documentElement,st=h.style;
  ["--a","--a-rgb","--a-fg","--glow-a"].forEach(k=>st.removeProperty(k)); /* the accent colour is fixed by the theme (gold in dark mode); there is no chooser any more */
  PREFS.accent="default";
  h.classList.toggle("no-askbtn",!PREFS.askbtn);
}
prefsApply();

/* short vibration for taps (only if the phone supports it and the switch is on) */
function buzz(ms){if(PREFS.haptics&&navigator.vibrate){try{navigator.vibrate(ms||8)}catch(_){}}}
document.addEventListener("pointerdown",e=>{
  if(!PREFS.haptics||e.pointerType!=="touch"||!navigator.vibrate||!e.target.closest)return;
  const el=e.target.closest("button,[data-a]");
  if(el&&!el.disabled){try{navigator.vibrate(6)}catch(_){}}
},{passive:true});

/* performance mode: auto | lite | full (applies at once, no restart) */
function perfMode(){try{const f=localStorage.getItem("afg_lite");return f==="1"?"lite":f==="0"?"full":"auto"}catch(e){return"auto"}}
function perfSet(m){
  try{if(m==="lite")localStorage.setItem("afg_lite","1");else if(m==="full")localStorage.setItem("afg_lite","0");else localStorage.removeItem("afg_lite")}catch(e){}
  AFG_LITE=afgDetectLite();
  document.documentElement.classList.toggle("lite",AFG_LITE);
  prefsApply();
}

/* two-tap confirmation on a row, done in place (no re-render) */
const SX={arm:"",el:null,lab:"",timer:0};
function sxDisarm(){
  clearTimeout(SX.timer);
  if(SX.el&&SX.el.isConnected){SX.el.classList.remove("arm");const b=SX.el.querySelector(".sx-t b");if(b&&SX.lab)b.textContent=SX.lab}
  SX.arm="";SX.el=null;SX.lab="";
}
function sxConfirm(el,key,label,fn){
  if(SX.arm===key){sxDisarm();fn();return}
  sxDisarm();
  SX.arm=key;SX.el=el;el.classList.add("arm");
  const b=el.querySelector(".sx-t b");if(b){SX.lab=b.textContent;b.textContent=label}
  SX.timer=setTimeout(sxDisarm,3500);
}

/* ---------- row builders ---------- */
const sxKey=(...a)=>a.join(" ").toLowerCase().replace(/<[^>]*>/g,"");
const sxIc=ic=>`<span class="sx-i">${I(ic,17)}</span>`;
const sxTx=(title,sub)=>`<div class="sx-t"><b>${title}</b>${sub?`<small>${sub}</small>`:""}</div>`;
const sxSec=(label,body)=>`<section class="sx-sec"><p class="sx-l">${label}</p><div class="sx-card">${body}</div></section>`;
const sxBlk=(ic,title,sub,inner)=>`<div class="sx-row sx-blk" data-k="${esc(sxKey(title,sub))}"><div class="sx-top">${sxIc(ic)}${sxTx(title,sub)}</div>${inner}</div>`;
const sxGo=(ic,title,sub,a,v,cls)=>`<button class="sx-row sx-go ${cls||""}" data-k="${esc(sxKey(title,sub))}" data-a="${a}"${v!==undefined?` data-v="${v}"`:""}>${sxIc(ic)}${sxTx(title,sub)}<span class="sx-ch">${I("chevR",15)}</span></button>`;
const sxLink=(ic,title,sub,href)=>`<a class="sx-row sx-go" data-k="${esc(sxKey(title,sub))}" href="${href}" target="_blank" rel="noopener noreferrer">${sxIc(ic)}${sxTx(title,sub)}<span class="sx-ch">${I("arrowUR",14)}</span></a>`;
const sxSwitch=(ic,title,sub,key)=>`<button class="sx-row" data-k="${esc(sxKey(title,sub))}" role="switch" aria-checked="${!!PREFS[key]}" data-a="sxtog" data-v="${key}">${sxIc(ic)}${sxTx(title,sub)}<span class="sx-sw${PREFS[key]?" on":""}"></span></button>`;
const sxSeg=(opts,isOn,act,vfn)=>`<div class="sx-seg" role="group">${opts.map(o=>`<button class="${isOn(o)?"on":""}" data-a="${act}" data-v="${vfn(o)}">${o.label}</button>`).join("")}</div>`;

V.settings=p=>{
  const d=dlStats(),chats=Array.isArray(S.chats)?S.chats.length:0,mode=perfMode(),vip=typeof VIPT!=="undefined"&&VIPT.on;
  const theme=sxSeg([["light","Light"],["dark","Dark"],["auto","Auto"]].map(x=>({id:x[0],label:`<span class="row gap2" style="justify-content:center">${I(x[0]==="light"?"sun":x[0]==="dark"?"moon":"monitor",14)}${x[1]}</span>`})),o=>S.theme===o.id,"theme",o=>o.id);
  const size=sxSeg(SIZE_OPTS.map(x=>({id:x[0],label:x[1]})),o=>S.size===o.id,"size",o=>o.id);
  const preview=`<div class="sx-row sx-pvw" data-k="preview theme appearance"><div class="sx-pv"><div class="sx-pvt"><span class="sx-pvi">${I("spark",16)}</span><div><b>Preview</b><small>This is how AFG looks with your choices</small></div></div><p>Practice makes progress. Pick a subject, take a test and earn sparks every day.</p><div class="sx-pvb"><span class="sx-pvc">${I("flame",13,2.4)}${PROFILE.streak}-day streak</span><span class="sx-pvbtn">Continue</span></div></div></div>`;
  const goal=`<div class="sx-chips">${GOAL_OPTS.map(g=>`<button class="${S.goal===g?"on":""}" data-a="goal" data-v="${g}">${g<60?g+" min":g%60?g+" min":(g/60)+" h"}</button>`).join("")}</div>`;
  const start=sxSeg(START_OPTS.map(x=>({id:x[0],label:x[1]})),o=>PREFS.start===o.id,"sxset",o=>"start|"+o.id);
  const perf=sxSeg([["auto","Auto"],["lite","Lite"],["full","Full"]].map(x=>({id:x[0],label:x[1]})),o=>mode===o.id,"sxset",o=>"perf|"+o.id);
  const pct=Math.min(100,Math.round(d.mb/40*100));
  const storage=`<div class="sx-row sx-blk" data-k="offline storage files downloads"><div class="sx-top">${sxIc("down")}${sxTx("Saved files",`${d.n} file${d.n===1?"":"s"} · ${d.mb.toFixed(1)} MB saved on this phone`)}</div><div class="sx-bar"><i style="width:${pct}%"></i></div></div>`;

  const appearance=sxSec("Appearance",preview+sxBlk("sun","Theme","Light, dark, or follow your phone",theme)+sxBlk("book","Text size","Makes all text bigger or smaller",size));
  const feel=sxSec("Comfort and feel",
    sxBlk("trend","Performance","Auto uses Lite on phones with little memory. Lite means simpler animations and flat shadows, so AFG stays smooth.",perf)
    +("vibrate" in navigator?sxSwitch("point","Haptic feedback","A tiny vibration when you tap","haptics"):"")
    +sxSwitch("spark","Floating Ask AI button","Show the Ask AI button on every screen","askbtn"));
  const study="";
  const data=sxSec("Downloads and storage",storage
    +sxGo("trash","Clear saved files","Remove every downloaded file","sxcache",undefined,"bad")
    +sxGo("brain","Clear Ask AI chats",chats?`${chats} saved chat${chats===1?"":"s"} on this phone`:"No saved chats","sxchats",undefined,"bad"));
  const account=sxSec("Account and access",
    sxGo("crown","Subscription packages","Plans for Ask AI, podcasts and videos","nav","plans")
    +sxGo("gift","VIP referral code",vip?"VIP access is on":"Have a code? Enter it here","vipopen")
    +sxGo("play","Replay welcome tour","See the intro slides again","replay")
    +sxGo("lock","Log out","Sign out of this phone","sxout",undefined,"bad"));
  const help=sxSec("Help and community",
    sxGo("help","Help and feedback","Answers, bug reports and ideas","nav","help")
    +sxGo("info","About AFG","Who made it and what it offers","nav","about")
    +sxGo("share","Share app","Tell a friend about AFG","nav","share")
    +sxLink("send","AFG Telegram channel","New papers, notes and updates",AFG_LINKS.channel));
  const reset=sxSec("Reset",sxGo("refresh","Reset appearance and preferences","Back to the default look and options","sxreset",undefined,"bad"));

  return `<div class="scr">${topBar("SETTINGS")}<div class="px sx">
<div class="sx-hd"><h1 class="disp">Settings</h1><p>Make AFG look and feel the way you like.</p></div>
<label class="sx-q">${I("zin",18)}<input id="sxq" type="search" placeholder="Search settings" autocomplete="off" enterkeyhint="search"></label>
${appearance}${feel}${study}${data}${account}${help}${reset}
<div class="sx-none" id="sxnone" hidden>Nothing matches “<b></b>”</div>
<div class="abft"><b>King Quant community</b><small>e9hemera.io production · AFG v${APPV}</small></div>
</div></div>`;
};

/* ---------- search ---------- */
function sxFilter(v){
  const terms=String(v||"").toLowerCase().split(/\s+/).filter(Boolean);let shown=0;
  document.querySelectorAll(".sx-sec").forEach(sec=>{
    let n=0;
    sec.querySelectorAll(".sx-row").forEach(r=>{const ok=!terms.length||terms.every(t=>(r.dataset.k||"").includes(t));r.classList.toggle("sx-hide",!ok);if(ok)n++});
    sec.classList.toggle("sx-hide",!n);shown+=n;
  });
  const none=$("#sxnone");
  if(none){none.hidden=shown>0||!terms.length;const b=none.querySelector("b");if(b)b.textContent=String(v||"").trim()}
}
function sxBind(){
  const q=$("#sxq");if(!q)return;
  const p=cur().params;q.value=p.q||"";sxFilter(q.value);
  q.oninput=()=>{p.q=q.value;sxFilter(q.value)};
}

/* ---------- actions (merged into H; this file loads after actions.js) ---------- */
function sxMark(el){const kids=el.parentNode.children;for(let i=0;i<kids.length;i++)kids[i].classList.toggle("on",kids[i]===el)}
Object.assign(H,{
  sxtog:(k,el)=>{
    PREFS[k]=!PREFS[k];prefsSave();prefsApply();
    el.setAttribute("aria-checked",String(!!PREFS[k]));
    const sw=el.querySelector(".sx-sw");if(sw)sw.classList.toggle("on",!!PREFS[k]);
    if(k==="haptics"&&PREFS.haptics)buzz(12);
  },
  sxset:(v,el)=>{
    const i=v.indexOf("|"),k=v.slice(0,i),val=v.slice(i+1);
    if(k==="perf"){
      perfSet(val);sxMark(el);
      toast(val==="lite"?"Lite mode on: simpler animations":val==="full"?"Full effects on":"Performance set to Auto");
      return;
    }
    if(k==="start"){PREFS.start=val;prefsSave();sxMark(el)}
  },
  sxcache:(v,el)=>sxConfirm(el,"cache","Tap again to clear all downloads",()=>H.clearcache()),
  sxchats:(v,el)=>sxConfirm(el,"chats","Tap again to delete all chats",()=>{S.chats=[];save();toast("Ask AI chats cleared","ok");render()}),
  sxout:(v,el)=>sxConfirm(el,"out","Tap again to log out",()=>H.logout()),
  sxreset:(v,el)=>sxConfirm(el,"reset","Tap again to reset everything above",()=>{
    S.theme="light";S.size="md";S.goal=60;save();
    PREFS.accent="default";PREFS.haptics=true;PREFS.askbtn=true;PREFS.start="home";prefsSave();
    perfSet("auto");prefsApply();
    render();toast("Preferences reset","ok");
  })
});
