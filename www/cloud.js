"use strict";
/* ---------- cloud.js · files that lived on the old Cloudflare server (OFF now: no server list, so only files inside the app open) and are downloaded into a PRIVATE vault inside the app ----------
   - The server lists what exists (GET /catalog). A file you have not uploaded yet shows "Not available yet" and cannot be tapped.
   - Once it exists, the student taps it: it downloads, is ENCRYPTED (AES-GCM, key that cannot be exported) and stored inside the app's own
     private storage. It is never written to Downloads / Documents / Gallery, so no file manager can see it, and it is not part of the APK,
     so sharing the APK never shares the files. Uninstalling the app removes them.
   Name matching ignores capital letters, spaces, _ and -  (see files.js). Server address = AFG_SYNC_API in config.js. */
(()=>{
const DB="afg_vault_v1",CH=1<<20,CAT_KEY="afg_catalog_v1";
const base=()=>""; /* Cloudflare is gone: no file server. To bring downloads back later, point this at a Supabase Storage address. */
const nk=s=>String(s).toLowerCase().replace(/\.[a-z0-9]{2,5}$/,"").replace(/[^a-z0-9]+/g,"");
const KOF={pdf:"pdf",docx:"doc",pptx:"ppt"};
const extOf=n=>String(n).split(".").pop().toLowerCase();
const wantExt=kinds=>{const s=new Set();(kinds||["pdf","doc","ppt"]).forEach(k=>({pdf:["pdf"],doc:["docx"],ppt:["pptx"]}[k]||[]).forEach(e=>s.add(e)));return s};
const rq=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
let dbp=null,keyp=null,INDEX=[],CAT=null,busy={};
const open=()=>dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open(DB,1);
 r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore("meta",{keyPath:"k"});d.createObjectStore("chunks",{keyPath:["k","i"]});d.createObjectStore("keys",{keyPath:"id"})};
 r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const store=async(n,mode="readonly")=>(await open()).transaction(n,mode).objectStore(n);
async function getKey(){return keyp||(keyp=(async()=>{
 const rec=await rq((await store("keys")).get("main"));if(rec)return rec.key;
 const k=await crypto.subtle.generateKey({name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
 await rq((await store("keys","readwrite")).put({id:"main",key:k}));return k})())}
async function loadIndex(){try{INDEX=await rq((await store("meta")).getAll())}catch(e){INDEX=[]}}
function pick(list,names,kinds,get){
 const want=wantExt(kinds),out=[];
 (names||[]).filter(Boolean).forEach(n=>{const key=nk(String(n).split("/").pop());if(!key)return;
  list.forEach(it=>{const f=get(it);if(!want.has(extOf(f)))return;const fk=nk(f.split("/").pop());let sc=0;
   if(fk===key)sc=3;else if(key.length>=6&&fk.length>=6&&(fk.indexOf(key)===0||key.indexOf(fk)===0))sc=2;else if(key.length>=8&&fk.indexOf(key)>=0)sc=1;
   if(sc)out.push([sc,it])})});
 out.sort((a,b)=>b[0]-a[0]);return out.length?out[0][1]:null}
const inVault=(n,k)=>pick(INDEX,n,k,m=>m.k);
const inCloud=(n,k)=>CAT?pick(CAT,n,k,c=>c.k):null;

/* catalog: what is on the server right now */
async function refresh(){
 const b=base();if(!b)return;
 try{const r=await fetch(b+"/catalog",{cache:"no-store"});if(!r.ok)return;const j=await r.json();
  if(j&&Array.isArray(j.items)){CAT=j.items.filter(x=>x&&typeof x.k==="string").map(x=>({k:x.k,s:+x.s||0}));try{localStorage.setItem(CAT_KEY,JSON.stringify(CAT))}catch(e){}
   try{const n=cur().name;if(n==="libsub"||n==="library"||n==="exams")render()}catch(e){}}}catch(e){}}
try{localStorage.removeItem(CAT_KEY)}catch(e){}

/* encrypt + keep */
async function download(item,label,get){
 const b=base();if(!b&&!get)throw new Error("no server");
 const id=item.k;if(busy[id])return busy[id];
 busy[id]=(async()=>{
  const key=await getKey(),url=b+"/f/"+item.k.split("/").map(encodeURIComponent).join("/");
  const r=get?await get():await fetch(url);if(!r.ok)throw new Error("server "+r.status);
  const put=async(i,buf)=>{const iv=crypto.getRandomValues(new Uint8Array(12));
   const data=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,buf);
   await rq((await store("chunks","readwrite")).put({k:id,i,iv,data}))};
  let n=0,size=0;
  if(r.body&&r.body.getReader){const rd=r.body.getReader();let acc=new Uint8Array(CH),fill=0;
   for(;;){const x=await rd.read();if(x.done)break;let v=x.value;size+=v.length;
    while(v.length){const take=Math.min(CH-fill,v.length);acc.set(v.subarray(0,take),fill);fill+=take;v=v.subarray(take);
     if(fill===CH){await put(n++,acc.slice(0).buffer);fill=0}}}
   if(fill)await put(n++,acc.slice(0,fill).buffer)}
  else{const buf=await r.arrayBuffer();size=buf.byteLength;for(let o=0;o<buf.byteLength;o+=CH)await put(n++,buf.slice(o,o+CH))}
  await rq((await store("meta","readwrite")).put({k:id,size,chunks:n,t:Date.now()}));
  await loadIndex();
 })().finally(()=>{delete busy[id]});
 return busy[id]}
async function readEntry(m){
 const key=await getKey(),parts=[];let total=0;
 for(let i=0;i<m.chunks;i++){const c=await rq((await store("chunks")).get([m.k,i]));
  const p=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:c.iv},key,c.data));parts.push(p);total+=p.length}
 const out=new Uint8Array(total);let o=0;parts.forEach(p=>{out.set(p,o);o+=p.length});return out.buffer}
async function remove(k){try{const m=INDEX.find(x=>x.k===k);if(!m)return;const s=await store("chunks","readwrite");for(let i=0;i<m.chunks;i++)await rq(s.delete([k,i]));await rq((await store("meta","readwrite")).delete(k));await loadIndex()}catch(e){}}

window.AFGVault={
 blob:async k=>{await loadIndex();const m=INDEX.find(x=>x.k===k);return m?readEntry(m):null},
 grab:async(k,get)=>{await loadIndex();if(!INDEX.some(m=>m.k===k))await download({k},"",get)},
 keys:async()=>{await loadIndex();return INDEX.map(m=>m.k)},
 ready:loadIndex(),refresh,remove,
 /* "bundled" (inside the app) | "vault" (already downloaded) | "cloud" (can be downloaded) | "none" (not uploaded yet) | "wait" (server list not known yet) */
 state(names,kinds){
  if(window.AFGF&&AFGF.local&&AFGF.local(names,kinds))return"bundled";
  if(inVault(names,kinds))return"vault";
  if(CAT===null)return base()?"wait":"none";
  return inCloud(names,kinds)?"cloud":"none"},
 async read(names,kinds){await this.ready;const m=inVault(names,kinds);if(!m)return null;
  try{return{buf:await readEntry(m),kind:KOF[extOf(m.k)],name:m.k.split("/").pop()}}catch(e){return null}},
 /* make sure the file is in the vault: downloads it when it is on the server */
 async ensure(names,kinds){await this.ready;if(inVault(names,kinds))return true;
  const c=inCloud(names,kinds);if(!c){await refresh();}const it=inCloud(names,kinds);if(!it)return false;
  if(!navigator.onLine){try{toast("Needs internet once","info",{key:"vl-off",sub:"Connect once to download this file. After that it opens without internet."})}catch(e){}return false}
  try{toast("Downloading…","info",{key:"vl-dl",sub:it.k.split("/").pop(),ms:2500})}catch(e){}
  try{await download(it);try{toast("Saved on this phone","ok",{key:"vl-ok"})}catch(e){}return true}catch(e){try{toast("Download failed","er",{key:"vl-er",sub:"Check your internet and try again."})}catch(_){}return false}}
};
addEventListener("online",refresh);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh()});
document.addEventListener("DOMContentLoaded",()=>setTimeout(refresh,900));
})();
