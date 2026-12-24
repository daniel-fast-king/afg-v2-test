"use strict";
/* shared.js · files the AFG team gives this account (admin bot → 📁 App files). Shown as cards on Home.
   Removed access: the card disappears and the saved copy is deleted on the next check. */
(()=>{
const KEY="afg_shared";let LIST=[];try{LIST=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){}
const keyOf=f=>"shared/"+f.id+"/"+f.name;
const atHome=f=>!f.place||f.place==="home";
const kOf=n=>{const e=n.split(".").pop().toLowerCase();return e==="mp3"||e==="m4a"?"aud":e==="mp4"?"vid":e};
/* put placed files into the subject lists */
function place(){
  for(const n in STUDY_FILES)STUDY_FILES[n]=STUDY_FILES[n].filter(f=>!f.sh);
  if(!S.authed)return;
  for(const f of LIST){if(atHome(f))continue;const [s,g]=f.place.split("|");if(g==="Short notes")continue;
    (STUDY_FILES[s]=STUDY_FILES[s]||[]).push({sh:f.id,k:kOf(f.name),g,t:f.title,n:f.name})}
}
const open=H.sfopen;
H.sfopen=v=>{const q=v.split("|"),f=(STUDY_FILES[q[0]]||[])[+q[1]];return f&&f.sh?H.shget(f.sh):open(v)};
const lib=V.library,sub=V.libsub,ch=V.shortch;
V.library=p=>(place(),lib(p));
V.libsub=p=>(place(),sub(p));
V.shortch=p=>{const h=ch(p),s=SN_SUBJECTS[p.si||0].name,x=LIST.filter(f=>f.place===s+"|Short notes");
  return x.length?h.replace(/<\/div><\/div>$/,x.map(f=>`<button class="item snrow" data-a="shget" data-v="${+f.id}"><div class="f1"><b>${esc(f.title)}</b></div>${I("chevR",18)}</button>`).join("")+"</div></div>"):h};
async function play(f,k,kind){
  const buf=await AFGVault.blob(k);if(!buf)throw 0;
  const url=URL.createObjectURL(new Blob([buf],{type:kind==="aud"?(/m4a$/i.test(f.name)?"audio/mp4":"audio/mpeg"):"video/mp4"}));
  const d=document.createElement("div");d.style.cssText="position:fixed;inset:0;z-index:999;background:#000e;display:flex;flex-direction:column;justify-content:center;gap:16px;padding:20px;color:#fff;text-align:center";
  d.innerHTML=`<b>${esc(f.title)}</b><${kind==="aud"?"audio":"video"} controls autoplay playsinline src="${url}" style="width:100%;max-height:70%"></${kind==="aud"?"audio":"video"}><button class="btn btn-p">Close</button>`;
  d.querySelector("button").onclick=()=>{d.remove();URL.revokeObjectURL(url)};document.body.appendChild(d);
}
const card=()=>!S.authed||!LIST.some(atHome)?"":`<div class="px st"><h2 class="disp">Your files</h2>${LIST.filter(atHome).map(f=>`<button class="card row gap3" style="width:100%;text-align:left;margin-top:8px" data-a="shget" data-v="${+f.id}">${I("book",20)}<div class="f1"><b>${esc(f.title)}</b><small class="mut" style="display:block">Tap to download and open</small></div>${I("chevR",16)}</button>`).join("")}</div>`;
const home=V.home;V.home=(...a)=>{const h=home(...a),i=h.lastIndexOf("</div>");return h.slice(0,i)+card()+h.slice(i)};
async function sync(){
  if(!S.authed||!navigator.onLine||!afgToken())return;
  try{const r=await afgApi("files");if(!r.ok||!r.j.ok)return;
    const next=r.j.items,changed=JSON.stringify(next)!==JSON.stringify(LIST);LIST=next;localStorage.setItem(KEY,JSON.stringify(LIST));
    const ok=new Set(LIST.map(keyOf));for(const k of await AFGVault.keys())if(k.startsWith("shared/")&&!ok.has(k))await AFGVault.remove(k);
    place();if(changed&&["home","library","libsub","shortch"].includes(cur().name))render();
  }catch(e){}}
H.shget=async v=>{
  const f=LIST.find(x=>x.id===+v);if(!f)return;
  const ext=f.name.split(".").pop().toLowerCase(),kind=ext==="pptx"?"ppt":ext==="docx"?"doc":"pdf",k=keyOf(f);
  try{if(!(await AFGVault.keys()).includes(k)){toast("Downloading…","info",{key:"sh"});
    await AFGVault.grab(k,()=>fetch(afgSyncBase(),{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+afgToken()},body:JSON.stringify({action:"file",id:f.id})}))}}
  catch(e){toast("Download failed","er",{key:"sh"});return}
  if(["aud","vid"].includes(kOf(f.name))){play(f,k,kOf(f.name)).catch(()=>toast("Cannot play","er"));return}
  go("viewer",{id:"sh-"+f.id,title:f.title,sub:atHome(f)?"Your files":f.place.replace("|"," · "),mode:"notes",file:[k],kinds:[kind],kind:kind==="ppt"?"slides":undefined,pages:6})};
setTimeout(sync,2000);setInterval(sync,60000);document.addEventListener("visibilitychange",sync);
})();
