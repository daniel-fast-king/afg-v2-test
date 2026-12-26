"use strict";
/* ---------- notesctl.js · short notes controlled from the admin bot (on/off, lock, VIP, rename, new uploads …) ---------- */
(()=>{
const URL_=String(AFG_SYNC_API||"").replace(/telegram-bot\/?$/,"telegram-admin");
const CK="afg_sn_rules",NK="afg_sn_note:";
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let LIST=jget(CK,[]),busy=false;
const remote={}; /* keys whose content came from the bot */
const rules=k=>(LIST.find(x=>x.key===k)||{}).rules||{};
const isVip=()=>(typeof VIPT!=="undefined"&&VIPT.on)||SUB.entitled;
function state(k){const r=rules(k),now=Date.now();
  if(r.off||(r.campus&&r.campus!==PROFILE.campus))return"off";
  if(r.soon)return"soon";
  if((r.openAt?r.openAt>now:r.locked)||(r.lockAt&&r.lockAt<=now))return"locked";
  if(r.vip&&!isVip())return"vip";
  return"open"}
const why=k=>{const s=state(k);return s==="soon"?"Coming soon":s==="vip"?"VIP students only":s==="off"?"Not available":rules(k).msg||"This note is locked"};
function apply(k,n){window.SHORT_NOTES[k]=n;SN_ST[k]=2;remote[k]=1}
async function content(x){
  const k=x.key;if(!x.file_at){if(remote[k]){delete window.SHORT_NOTES[k];delete SN_ST[k];delete remote[k]}try{localStorage.removeItem(NK+k)}catch(e){}return}
  const c=jget(NK+k,null);if(c&&c.at===x.file_at){apply(k,c.n);return}
  if(state(k)!=="open")return;
  try{const r=await fetch(URL_+"?notes=1&note="+k,{cache:"no-store"});if(!r.ok)return;const n=await r.json();apply(k,n);jset(NK+k,{at:x.file_at,n})}catch(e){}}
async function pull(){
  if(busy||!URL_)return;busy=true;
  try{if(navigator.onLine){const r=await fetch(URL_+"?notes=1",{cache:"no-store"});if(r.ok){const j=await r.json();if(Array.isArray(j.notes)){
      LIST.forEach(o=>{if(!j.notes.some(n=>n.key===o.key)&&remote[o.key]){delete window.SHORT_NOTES[o.key];delete SN_ST[o.key];delete remote[o.key]}});
      LIST=j.notes;jset(CK,LIST)}}}
    for(const x of LIST)await content(x);
    if(cur().name==="shortch")render();
    else if(cur().name==="shortnote"){const p=cur().params;if(state(snKey(SN_SUBJECTS[p.si||0],p.n||1))!=="open")render()}
  }catch(e){}finally{busy=false}}

V.shortch=p=>{
  const s=SN_SUBJECTS[p.si||0];
  const max=Math.max(SN_CHAPTERS,...LIST.filter(x=>x.key.indexOf(s.slug+"-ch")===0).map(x=>+x.key.split("-ch")[1]));
  if(!p._chk){p._chk=1;for(let n=1;n<=max;n++){const k=snKey(s,n);if(SN_ST[k]===3)delete SN_ST[k]}pull()}
  const nums=[];for(let n=1;n<=max;n++)if(state(snKey(s,n))!=="off")nums.push(n);
  nums.sort((a,b)=>(rules(snKey(s,b)).pin?1:0)-(rules(snKey(s,a)).pin?1:0)||a-b);
  /* a card shows only when the note file really exists (in the app, or uploaded from the bot) */
  const rows=nums.map(n=>{
    const k=snKey(s,n),r=rules(k),g=state(k);
    if(g==="soon")return"";
    if(SN_ST[k]===undefined&&!window.SHORT_NOTES[k])snLoad(k,()=>{if(cur().name==="shortch"&&cur().params===p)render()});
    const has=SN_ST[k]===2||!!window.SHORT_NOTES[k];
    if(!has&&!(g!=="open"&&(LIST.find(x=>x.key===k)||{}).file_at))return"";
    const ready=g==="open",sub=ready?"":why(k);
    const title=(r.pin?"📌 ":"")+(r.name||"Chapter "+n)+(r.isNew?" · NEW":"");
    return `<button class="item snrow${ready?"":" off2"}" data-a="shn" data-v="${n}"><span class="ii t-${ready?"accent":"card"}"><span class="snnum">${n}</span></span><div class="f1"><b class="trunc">${esc(title)}</b>${sub?`<small class="trunc">${esc(sub)}</small>`:""}</div><span class="snchev">${ready?I("chevR",18,2.6):g==="locked"||g==="vip"?I("lock",16,2.4):""}</span></button>`});
  return `<div class="scr">${topBar(s.name.toUpperCase())}<div class="px"><p class="eyebrow">Short notes</p><h1 class="disp" style="font-size:2rem;margin-top:6px">${esc(s.name)}</h1><div class="st" style="margin-top:6px">${rows.join("")}</div></div></div>`};

const open=H.shn,view=V.shortnote;
H.shn=v=>{const k=snKey(SN_SUBJECTS[cur().params.si||0],+v);if(state(k)!=="open"){toast(why(k),"info",{key:"sn-lock",icon:"lock"});return}open(v)};
/* bookmarks and "continue where you left off" cannot get around a lock */
V.shortnote=p=>{const k=snKey(SN_SUBJECTS[p.si||0],p.n||1);
  if(state(k)==="open")return view(p);
  return `<div class="scr">${topBar("SHORT NOTE")}<div class="px" style="text-align:center;padding-top:60px">${I("lock",34,2)}<h2 class="disp" style="margin-top:12px">${esc(why(k))}</h2></div></div>`};

document.addEventListener("DOMContentLoaded",()=>setTimeout(pull,800));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)pull()});
})();
