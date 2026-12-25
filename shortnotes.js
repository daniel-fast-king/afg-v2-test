"use strict";
/* ---------- shortnotes.js · Short notes: 7 subject cards > 5 chapters > the note itself ----------
   HOW TO ADD A NOTE: put the file in the shortnotes/ folder (or in another folder listed in SN_DIRS below), named  <subject>-ch<number>.js  (example: math-ch1.js).
   Nothing else to edit. When a chapter is opened the app looks for its file; if it is there the chapter is "Ready", if not it says "Not added yet".
   Subjects are listed below (name, file prefix, symbol). To rename a subject or change the number of chapters, edit only this block. */
const SN_SUBJECTS=[
 {name:"Physics",slug:"physics",glyph:"ψ"},
 {name:"Math",slug:"math",glyph:"∫"},
 {name:"Logic",slug:"logic",glyph:"∴"},
 {name:"English",slug:"english",glyph:"Aa"},
 {name:"Geography",slug:"geography",glyph:"◎"},
 {name:"Psychology",slug:"psychology",glyph:"Ψ"}
];
const SN_CHAPTERS=7;
/* WHERE NOTE FILES CAN BE. "" = the main folder (next to index.html), the default. The others are tried after it, so a note works in the main
   folder OR inside any folder listed here. To use a folder with another name, just add it to this list, with a / at the end. */
const SN_DIRS=["shortnotes/","","short-notes/","notes/","short/","study-materials/","exams/"]; /* shortnotes/ first: that is where the chapter files live */

window.SHORT_NOTES=window.SHORT_NOTES||{};   /* every note file adds itself here: SHORT_NOTES["math-ch1"]={title,css,html} */
const SN_ST={}, SN_WAIT={};                  /* key > 1 loading · 2 ready · 3 missing */
const snKey=(s,n)=>s.slug+"-ch"+n;

function snLoad(key,cb){
  if(window.SHORT_NOTES[key]){SN_ST[key]=2}
  if(SN_ST[key]===2||SN_ST[key]===3){if(cb)cb(SN_ST[key]===2);return}
  (SN_WAIT[key]=SN_WAIT[key]||[]).push(cb);
  if(SN_ST[key]===1)return;
  SN_ST[key]=1;
  let i=0;
  const fin=ok=>{SN_ST[key]=ok?2:3;const w=SN_WAIT[key]||[];delete SN_WAIT[key];w.forEach(f=>{if(f)f(ok)})};
  const next=()=>{i++;if(i<SN_DIRS.length)tryOne();else fin(false)};
  const tryOne=()=>{
    const s=document.createElement("script");
    s.onload=()=>{s.onload=s.onerror=null;if(s.parentNode)s.parentNode.removeChild(s);if(window.SHORT_NOTES[key])fin(true);else next()};
    s.onerror=()=>{s.onload=s.onerror=null;if(s.parentNode)s.parentNode.removeChild(s);next()};
    s.src=SN_DIRS[i]+key+".js";document.head.appendChild(s)};
  tryOne();
}

/* ---------- screen 1 · the 7 subject cards (drawn inside the Library "Short" tab) ---------- */
function snSubjects(){
  return `<p class="mut snhint">Pick a subject</p><div class="sng">${SN_SUBJECTS.map((s,i)=>`<button class="snc t${i%3}" data-a="shsub" data-v="${i}" aria-label="${esc(s.name)} short notes"><span class="sngl">${s.glyph}</span><span class="snnm disp">${esc(s.name)}</span><span class="snct">${SN_CHAPTERS} chapters</span><span class="snar">${I("arrowUR",14,2.6)}</span></button>`).join("")}</div>`;
}

/* ---------- screen 2 · the chapters of one subject ---------- */
V.shortch=p=>{
  const s=SN_SUBJECTS[p.si||0];
  /* forget earlier "missing" answers when this screen is opened, so a file that was just added is found */
  if(!p._chk){p._chk=1;for(let n=1;n<=SN_CHAPTERS;n++){const k=snKey(s,n);if(SN_ST[k]===3)delete SN_ST[k]}}
  const rows=[];
  for(let n=1;n<=SN_CHAPTERS;n++){
    const k=snKey(s,n);
    if(SN_ST[k]===undefined)snLoad(k,()=>{if(cur().name==="shortch"&&cur().params===p)render()});
    const st=SN_ST[k]===undefined&&window.SHORT_NOTES[k]?2:SN_ST[k],note=window.SHORT_NOTES[k];
    const ready=st===2,sub=ready?"":st===3?"Not added yet":"Checking…";
    if(st===3)continue;
    rows.push(`<button class="item snrow${ready?"":" off2"}" data-a="shn" data-v="${n}"><span class="ii t-${ready?"accent":"card"}"><span class="snnum">${n}</span></span><div class="f1"><b class="trunc">Chapter ${n}</b>${sub?`<small class="trunc">${esc(sub)}</small>`:""}</div>${ready?`<span class="snchev">${I("chevR",18,2.6)}</span>`:`<span class="snsoon"></span>`}</button>`);
  }
  return `<div class="scr">${topBar(s.name.toUpperCase())}<div class="px"><p class="eyebrow">Short notes</p><h1 class="disp" style="font-size:2rem;margin-top:6px">${esc(s.name)}</h1><div class="st" style="margin-top:6px">${rows.join("")}</div></div></div>`;
};

/* ---------- screen 3 · the note. It is drawn inside its own frame so its design can never clash with the app, and it is never zoomed ---------- */
V.shortnote=p=>{
  const s=SN_SUBJECTS[p.si||0],n=p.n||1,key=snKey(s,n),note=window.SHORT_NOTES[key];
  /* pages are measured inside the frame from the real content height (a short section can share a page, a long one can take several); it reports "PAGE k / total" back */
  const tot=p._tot||0;const pg=Math.max(1,Math.min(tot||9999,p._pg||(p.page>1?p.page:+localStorage.getItem("afg_snpos:"+key))||p.page||1));p._pg=pg;
  const on=snIsBm(key,pg);
  const head=`<div class="top"><div class="tl"><button class="rb" data-a="back" aria-label="Back">${I("back",18)}</button><button class="rb" data-a="drawer" aria-label="Menu">${I("menu",18)}</button></div><div class="f1"><b style="font-size:.85rem">${esc(s.name)} · Chapter ${n}</b><p class="mut" id="snpg" style="font-size:.6rem;font-weight:600">PAGE ${pg} / ${tot||"…"}</p></div><button class="rb" id="snbm" data-a="snbm" aria-label="Bookmark this page" style="${on?"background:var(--a);color:var(--a-fg)":""}">${I("bookmark",16)}</button></div>`;
  return `<div class="scr shn">${head}<iframe id="shf" class="shf" title="${esc(s.name)} chapter ${n}" sandbox="allow-scripts"></iframe></div>`;
};

/* bookmark helpers: a short-note bookmark is saved as id "sn:<subject>-ch<n>" with spot "Page <k>" */
function snIsBm(key,pg){return S.bookmarks.some(b=>b.id==="sn:"+key&&b.spot==="Page "+pg)}
function snUpdate(){
  const c=cur();if(c.name!=="shortnote")return;
  const p=c.params,s=SN_SUBJECTS[p.si||0],key=snKey(s,p.n||1),pg=p._pg||1;
  const t=$("#snpg");if(t)t.textContent="PAGE "+pg+" / "+(p._tot||"…");
  const b=$("#snbm");if(b)b.style.cssText=snIsBm(key,pg)?"background:var(--a);color:var(--a-fg)":"";
}
/* the frame tells the app which page (section) the reader is on */
window.addEventListener("message",e=>{
  const f=$("#shf");if(!f||e.source!==f.contentWindow)return;
  const d=e.data;if(!d||typeof d.snpg!=="number")return;
  const c=cur();if(c.name!=="shortnote")return;
  c.params._pg=d.snpg;try{localStorage.setItem("afg_snpos:"+snKey(SN_SUBJECTS[c.params.si||0],c.params.n||1),d.snpg)}catch(_){}if(d.total)c.params._tot=d.total;snUpdate();
});

/* what runs inside the frame: pure white (light) / pure black (dark) page, NO system scrollbar anywhere (the app draws its own: lime in light, gold in dark).
   The chip bar at the top drags with finger OR mouse (with momentum, edge fades, auto-centres the chip you are reading). Nothing else scrolls sideways, nothing hides behind a toggle.
   PAGES are not sections: the frame measures the real content and cuts it into screen-sized pages at block boundaries, so a short section can share a page and a long one can take four. */
const SN_GUARD_CSS=`html{overflow-x:hidden;scroll-behavior:auto!important;-webkit-text-size-adjust:100%;scrollbar-width:none;-ms-overflow-style:none}
html::-webkit-scrollbar,body::-webkit-scrollbar,*::-webkit-scrollbar{display:none;width:0;height:0}
*{scrollbar-width:none;-webkit-tap-highlight-color:transparent}
html[data-theme="light"]{--bg:#ffffff!important;--sba:rgb(198,255,51);--sbf:rgb(17,17,17);color-scheme:light}
html[data-theme="dark"]{--bg:#000000!important;--sba:rgb(255,184,0);--sbf:#000;color-scheme:dark}
html,body{background:var(--bg)}
a,button,summary{touch-action:manipulation}
body{max-width:100%;overflow-wrap:break-word}
img,svg,video,canvas{max-width:100%;height:auto}
#snnavw{position:sticky;top:0;z-index:5;background:var(--bg)}
#snnavw nav{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;position:static!important;touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none;overscroll-behavior-x:contain;scroll-behavior:auto;-webkit-overflow-scrolling:touch}
#snnavw nav.dragging{cursor:grabbing}
#snnavw nav.exnav{touch-action:pan-x pan-y}
nav a{flex:0 0 auto!important;white-space:nowrap;-webkit-user-drag:none;user-drag:none;transition:background .15s,border-color .15s,transform .15s}
nav a:active{transform:scale(.95)}
nav a.snon{background:var(--l1b);border-color:var(--l1)}
#snnavw:before,#snnavw:after{content:"";position:absolute;top:0;bottom:0;width:30px;z-index:3;pointer-events:none;opacity:0;transition:opacity .2s}
#snnavw:before{left:0;background:linear-gradient(90deg,var(--bg),transparent)}
#snnavw:after{right:0;background:linear-gradient(270deg,var(--bg),transparent)}
#snnavw.fl:before,#snnavw.fr:after{opacity:1}
#snpr{position:fixed;left:0;top:0;height:3px;width:0;background:var(--sba);z-index:60;border-radius:0 3px 3px 0;pointer-events:none}
section{scroll-margin-top:64px}
table{display:table!important;width:100%!important;max-width:100%!important;overflow:visible!important}
pre,code{white-space:pre-wrap}
*{word-break:normal!important;overflow-wrap:normal!important;word-wrap:normal!important;-webkit-hyphens:none!important;hyphens:none!important}
.snfit{overflow-x:auto;max-width:100%}
details>summary{list-style:none;pointer-events:none;cursor:default}
details>summary::-webkit-details-marker{display:none}
body{padding-bottom:70px}
body.sndrag{-webkit-user-select:none;user-select:none}
#snsb{position:fixed;top:0;right:0;bottom:0;width:0;z-index:50;pointer-events:none}
#snth{position:absolute;right:3px;width:6px;border-radius:99px;background:var(--sba);box-shadow:0 0 0 1px rgba(0,0,0,.28),0 0 8px rgba(0,0,0,.18);opacity:0;transition:opacity .25s,width .12s;pointer-events:auto;touch-action:none}
#snth::before{content:"";position:absolute;top:-6px;bottom:-6px;left:-24px;right:-4px}
#snth.on{opacity:1}
#snth.drag{width:10px;opacity:1}
#snbub{position:absolute;right:22px;transform:translateY(-50%);padding:7px 12px;border-radius:999px;background:var(--sba);color:var(--sbf);font:700 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 0 0 1px rgba(0,0,0,.25),0 4px 14px rgba(0,0,0,.28);opacity:0;pointer-events:none;transition:opacity .15s;white-space:nowrap}
#snbub.on{opacity:1}`;
const SN_GUARD_JS=`(function(){
var dark=document.documentElement.getAttribute("data-theme")==="dark";
try{[].forEach.call(document.styleSheets,function(sh){var rs;try{rs=sh.cssRules}catch(e){return}
[].forEach.call(rs,function(r){if(r.media&&r.cssRules&&/prefers-color-scheme/.test(r.media.mediaText)){var isD=/dark/.test(r.media.mediaText);r.media.mediaText=(isD===dark)?"all":"not all"}})})}catch(e){}
[].forEach.call(document.querySelectorAll("details"),function(d){d.open=true});
var de=document.documentElement,secs=[].slice.call(document.querySelectorAll("section")),chips=[].slice.call(document.querySelectorAll('nav a[href^="#"]')),nav=document.querySelector("nav");
var w=null;if(nav&&nav.parentNode){w=document.createElement("div");w.id="snnavw";nav.parentNode.insertBefore(w,nav);w.appendChild(nav);[].slice.call(document.querySelectorAll("nav.exnav")).forEach(function(n){w.appendChild(n)})}
var pr=document.createElement("i");pr.id="snpr";document.body.appendChild(pr);
var box=document.createElement("div");box.id="snsb";var th=document.createElement("i");th.id="snth";var bub=document.createElement("b");bub.id="snbub";box.appendChild(th);box.appendChild(bub);document.body.appendChild(box);
var pages=[0],curP=0,curS=0,lastTot=0,tick=0,hideT=0,drag=false,sY=0,sS=0,PAD=8;
function scY(){return window.pageYOffset||de.scrollTop||0}
function navH(){return w?w.offsetHeight:0}
function maxS(){return Math.max(0,de.scrollHeight-window.innerHeight)}

/* ---------- PAGES: cut the real content into screen-sized pages at block edges ---------- */
function fitT(){[].slice.call(document.querySelectorAll("table")).forEach(function(t){var box=t.parentNode,cells=t.querySelectorAll("th,td"),size=14;
if(!box||!box.clientWidth)return;t.style.fontSize="";[].forEach.call(cells,function(c){c.style.fontSize="";c.style.padding=""});
function wide(){return t.offsetWidth>box.clientWidth+1}
while(wide()&&size>10){size-=1;t.style.fontSize=size+"px";[].forEach.call(cells,function(c){c.style.fontSize=size+"px";c.style.padding="5px 3px"})}
if(wide()&&box.className!=="snfit"){var d=document.createElement("div");d.className="snfit";box.insertBefore(d,t);d.appendChild(t)}})}
function layout(){
fitT();
 var vh=window.innerHeight,nh=navH(),H=Math.max(160,vh-nh-PAD),y0=scY(),atoms=[];
 (function walk(el,depth){
  for(var c=el.firstElementChild;c;c=c.nextElementSibling){
   var tg=c.tagName;if(tg==="SCRIPT"||tg==="STYLE"||c.id==="snsb"||c.id==="snnavw"||c.id==="snpr")continue;
   var r=c.getBoundingClientRect();if(r.height<2)continue;
   var big=r.height>H*0.85||tg==="SECTION"||c.classList.contains("wrap");
   if(big&&c.firstElementChild&&depth<9)walk(c,depth+1);else atoms.push([r.top+y0,r.top+y0+r.height]);
  }})(document.body,0);
 atoms.sort(function(a,b){return a[0]-b[0]});
 var out=[0],ps=0,cap=vh,i,t,b;
 for(i=0;i<atoms.length;i++){
  t=atoms[i][0];b=atoms[i][1];
  if(b-ps>cap+1){
   if(t-ps>24){ps=t;out.push(ps-nh-PAD);cap=H}
   while(b-ps>cap*1.05){ps+=cap;out.push(ps-nh-PAD);cap=H}
  }
 }
 var end=de.scrollHeight-70;
 if(out.length>1&&end-ps<H*0.22)out.pop();
 var mx=maxS(),res=[];
 for(i=0;i<out.length;i++){var v=Math.max(0,Math.min(mx,Math.round(out[i])));if(!res.length||v>res[res.length-1]+20)res.push(v)}
 pages=res.length?res:[0];
 if(startLive)window.scrollTo(0,pages[Math.min(startK,pages.length)-1]||0);
}
function pageNow(){
 var y=scY(),k=1,ref=y+(window.innerHeight-navH())*0.3;
 if(y>=maxS()-4)return pages.length;
 for(var i=0;i<pages.length;i++){if(pages[i]<=ref)k=i+1}
 return k;
}
function go(k){k=Math.max(1,Math.min(pages.length,k));window.scrollTo(0,pages[k-1]||0)}
var startK=+window.SN_START||1,startLive=startK>1;

/* ---------- reading position: which section the chip bar should light up ---------- */
function secNow(){
 if(!secs.length)return 0;
 var h=window.innerHeight;
 if(scY()+h>=de.scrollHeight-4)return secs.length;
 var k=1;for(var i=0;i<secs.length;i++){if(secs[i].getBoundingClientRect().top<=h*0.3)k=i+1}
 return k;
}
function mark(k){
 var id=secs[k-1]&&secs[k-1].id;
 chips.forEach(function(a){var on=a.getAttribute("href")==="#"+id;a.classList.toggle("snon",on);
  if(on&&nav&&!navDown&&!dragMoved){var x=Math.max(0,a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2);try{nav.scrollTo({left:x,behavior:"smooth"})}catch(e){nav.scrollLeft=x}}});
}

/* ---------- the app-drawn scrollbar ---------- */
function geo(){
 var H=window.innerHeight,SH=de.scrollHeight,top=navH()+4,tr=H-top-14;
 if(SH<=H+2||tr<60)return null;
 var h=Math.max(46,tr*H/SH),max=SH-H;
 return {top:top,tr:tr,h:h,max:max,p:Math.min(1,Math.max(0,scY()/max))};
}
function place(){
 var g=geo();if(!g){th.style.display="none";return}
 th.style.display="block";th.style.height=g.h+"px";th.style.top=(g.top+g.p*(g.tr-g.h))+"px";
 bub.style.top=(g.top+g.p*(g.tr-g.h)+g.h/2)+"px";
}
function bubText(){bub.textContent=pageNow()+" / "+pages.length}
function show(){th.classList.add("on");clearTimeout(hideT);if(!drag)hideT=setTimeout(function(){th.classList.remove("on")},1300)}
function prog(){var m=maxS();pr.style.width=(m>0?Math.min(100,scY()/m*100):100)+"%"}
var BL=null,vbT=0,vbC={key:"",bl:[]},lastVB="";
function secOf(el){for(var p=el;p&&p!==document.body;p=p.parentElement){var i=p.id;if(i&&(i==="cheat"||i==="heat"||i==="map"||i==="test"||(i.charAt(0)==="c"&&!isNaN(+i.slice(1)))))return i}return""}
function visBl(){var n=Date.now();if(n-vbT<220)return vbC;vbT=n;if(!BL)BL=[].slice.call(document.querySelectorAll("[data-b]"));var top=navH()+8,bot=window.innerHeight-8,out=[];for(var i=0;i<BL.length&&out.length<12;i++){var r=BL[i].getBoundingClientRect();if(r.bottom>top&&r.top<bot)out.push(secOf(BL[i])+"."+BL[i].getAttribute("data-b"))}vbC={key:out.join(","),bl:out};return vbC}
function report(force){
 tick=0;place();prog();
 var s=secNow();if(s!==curS){curS=s;mark(s)}
 var k=pageNow();
 var vb=visBl(),sp=Math.round(maxS()>0?scY()/maxS()*100:100);
 if(force||k!==curP||pages.length!==lastTot||vb.key!==lastVB){curP=k;lastTot=pages.length;lastVB=vb.key;if(drag)bubText();try{parent.postMessage({snpg:k,total:pages.length,bl:vb.bl,sp:sp},"*")}catch(e){}}
}
function relayout(){layout();fades();report(true)}

/* ---------- the chip bar: drag it with a finger or a mouse, flick it, or use the wheel ---------- */
var navDown=false,dragMoved=false,lastDrag=0;
function fades(){if(!nav||!w)return;var m=nav.scrollWidth-nav.clientWidth;w.classList.toggle("fl",nav.scrollLeft>4);w.classList.toggle("fr",nav.scrollLeft<m-4)}
if(nav){
 var nx=0,nl=0,lx=0,lt=0,vel=0,raf=0,pid=null;
 var mom=function(){if(Math.abs(vel)<0.02){return}var before=nav.scrollLeft;nav.scrollLeft-=vel*16;vel*=0.94;if(nav.scrollLeft===before){return}raf=requestAnimationFrame(mom)};
 nav.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&e.button!==0)return;navDown=true;dragMoved=false;nx=e.clientX;nl=nav.scrollLeft;lx=e.clientX;lt=performance.now();vel=0;pid=e.pointerId;cancelAnimationFrame(raf)});
 nav.addEventListener("pointermove",function(e){
  if(!navDown||e.pointerId!==pid)return;var dx=e.clientX-nx;
  if(!dragMoved){if(Math.abs(dx)<5)return;dragMoved=true;nav.classList.add("dragging");try{nav.setPointerCapture(e.pointerId)}catch(x){}}
  nav.scrollLeft=nl-dx;
  var n=performance.now(),dt=n-lt;if(dt>0){vel=vel*0.6+((e.clientX-lx)/dt)*0.4}lx=e.clientX;lt=n;
 });
 var up=function(e){
  if(!navDown||(e&&e.pointerId!==pid))return;navDown=false;
  if(dragMoved){lastDrag=performance.now();nav.classList.remove("dragging");if(performance.now()-lt>90)vel=0;raf=requestAnimationFrame(mom);setTimeout(function(){dragMoved=false},60)}
 };
 nav.addEventListener("pointerup",up);nav.addEventListener("pointercancel",up);
 nav.addEventListener("dragstart",function(e){e.preventDefault()});
 nav.addEventListener("wheel",function(e){if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&nav.scrollWidth>nav.clientWidth){nav.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
 nav.addEventListener("scroll",fades,{passive:true});
 (w||nav).addEventListener("click",function(e){if(performance.now()-lastDrag<350){e.preventDefault();e.stopPropagation()}},true);
}

window.addEventListener("scroll",function(){show();if(!tick)tick=requestAnimationFrame(function(){report(false)})},{passive:true});
window.addEventListener("resize",function(){relayout()});
window.addEventListener("load",relayout);
window.addEventListener("message",function(e){var d=e.data;if(d&&typeof d.snGo==="number")go(d.snGo)});
["pointerdown","wheel","touchstart","keydown"].forEach(function(ev){window.addEventListener(ev,function(){startLive=false},{passive:true,capture:true})});
setTimeout(function(){startLive=false},2500);
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();var id=a.getAttribute("href").slice(1),t=id&&document.getElementById(id);if(t)t.scrollIntoView({behavior:"auto",block:"start"})});
th.addEventListener("pointerdown",function(e){var g=geo();if(!g)return;drag=true;sY=e.clientY;sS=scY();try{th.setPointerCapture(e.pointerId)}catch(x){}th.classList.add("drag","on");bub.classList.add("on");document.body.classList.add("sndrag");clearTimeout(hideT);bubText();e.preventDefault()});
th.addEventListener("pointermove",function(e){if(!drag)return;var g=geo();if(!g)return;var travel=g.tr-g.h;if(travel<=0)return;window.scrollTo(0,Math.min(g.max,Math.max(0,sS+(e.clientY-sY)*(g.max/travel))))});
function endDrag(){if(!drag)return;drag=false;th.classList.remove("drag");bub.classList.remove("on");document.body.classList.remove("sndrag");show()}
th.addEventListener("pointerup",endDrag);th.addEventListener("pointercancel",endDrag);th.addEventListener("lostpointercapture",endDrag);

/* re-measure when fonts, images or the window change the height of the content */
try{if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relayout)}catch(e){}
try{var ro=window.ResizeObserver&&new ResizeObserver(function(){clearTimeout(ro._t);ro._t=setTimeout(relayout,120)});if(ro)ro.observe(document.body)}catch(e){}
relayout();
/* one small nudge so the reader sees the chip bar can be dragged */
if(nav&&startK<2&&nav.scrollWidth>nav.clientWidth+20){setTimeout(function(){if(navDown||nav.scrollLeft>0)return;var t0=performance.now(),D=700;(function f(n){var t=Math.min(1,(n-t0)/D),x=Math.sin(t*Math.PI)*38;if(navDown||nav.scrollLeft>x+6&&t>0.1)return;nav.scrollLeft=x;if(t<1)requestAnimationFrame(f)})(t0)},700)}
})();`;
function snDoc(note,start){
  let body=String(note.html||"");
  const m=body.match(/<body[^>]*>([\s\S]*?)<\/body>/i);if(m)body=m[1];
  const dark=document.documentElement.dataset.theme==="dark";
  return `<!DOCTYPE html><html lang="en" data-theme="${dark?"dark":"light"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><style>${note.css||""}</style><style>${SN_GUARD_CSS}</style></head><body>${body}<script>window.SN_START=${+start||1};${SN_GUARD_JS}<\/script></body></html>`;
}
function snBind(){
  const f=$("#shf");if(!f)return;
  const p=cur().params,s=SN_SUBJECTS[p.si||0],key=snKey(s,p.n||1),note=window.SHORT_NOTES[key],start=p._pg||p.page||1;
  if(note){f.srcdoc=snDoc(note,start);return}
  snLoad(key,ok=>{if(!ok||!$("#shf"))return;$("#shf").srcdoc=snDoc(window.SHORT_NOTES[key],start)});
}

Object.assign(H,{
  shsub:v=>go("shortch",{si:+v}),
  snbm:()=>{
    const p=cur().params,s=SN_SUBJECTS[p.si||0],n=p.n||1,key=snKey(s,n),note=window.SHORT_NOTES[key]||{},pg=p._pg||1,spot="Page "+pg,id="sn:"+key;
    const i=S.bookmarks.findIndex(b=>b.id===id&&b.spot===spot);
    if(i>=0){S.bookmarks.splice(i,1);toast("Bookmark removed")}
    else{S.bookmarks.unshift({id,title:s.name+" Ch "+n+" · "+(note.title||"Short note"),kind:"notes",spot});toast("Bookmarked "+spot,"ok")}
    save();snUpdate();
  },
  shn:v=>{
    const p=cur().params,s=SN_SUBJECTS[p.si||0],k=snKey(s,+v);
    if(SN_ST[k]===2||window.SHORT_NOTES[k]){go("shortnote",{si:p.si||0,n:+v});return}
    toast(SN_ST[k]===1?"Checking this chapter…":"Not added yet","info",{key:"sn-no",icon:"info",sub:SN_ST[k]===1?"Try again in a moment.":`${s.name} chapter ${v} will appear here once its file is added.`})
  }
});

/* ---------- library handlers (screen is in library.js) ---------- */
Object.assign(H,{
  ltop:v=>{const p=cur().params;if(v==="pod"){if(p.k&&p.k!=="pod")p.fk=p.k;p.k="pod"}else p.k=p.fk||"notes";render()},
  lsub:v=>{
    const p=cur().params,k=p.k||"notes",s=SUBJECTS[+v];if(!s)return;
    if(k==="short"){const si=SN_SUBJECTS.findIndex(x=>x.name===s.name);if(si>=0)go("shortch",{si});return}
    go("libsub",{k,si:+v})},
  lgrp:v=>{cur().params.g=v;render()},
  sfopen:v=>{
    const q=v.split("|"),s=SUBJECTS.find(x=>x.name===q[0]),f=s&&STUDY_FILES[s.name]&&STUDY_FILES[s.name][+q[1]];if(!f)return;
    const paths=sfPaths(s.name,f),id="sf-"+s.name+"-"+q[1];
    if(f.k==="img"){window.AFG_EXAM_PICS=window.AFG_EXAM_PICS||{};window.AFG_EXAM_PICS[id]={title:f.t,sub:s.name,names:paths};go("viewer",{id,title:f.t,sub:s.name,mode:"picture"});return}
    if(window.AFGVault){const st=AFGVault.state(paths,[f.k==="pptx"?"ppt":f.k==="docx"?"doc":"pdf"]);if(st==="none"){toast("Not available yet","info",{key:"sf-none",icon:"info",sub:"This file has not been uploaded yet. Check again soon."});return}if(st==="wait"&&!navigator.onLine){toast("Needs internet once","info",{key:"sf-off",sub:"Connect once to check and download this file."});return}}
    go("viewer",{id,title:f.t,sub:s.name,mode:"notes",file:paths,kinds:[f.k==="pptx"?"ppt":f.k==="docx"?"doc":"pdf"],kind:f.k==="pptx"?"slides":undefined,pages:6})}
});
