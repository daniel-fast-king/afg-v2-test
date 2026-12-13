"use strict";
/* ---------- native.js · the line between the app screens and the Kotlin side (Capacitor plugin "AfgNative") ----------
   What it does, all of it silent:
   1. STATUS BAR  : tells Kotlin if the app is light or dark, so the clock / battery / signal icons turn dark on a light
                    app and white on a dark app (called from applyTheme() in core.js).
   2. ANNOUNCEMENTS: asks your Cloudflare Worker for announcements, adds new ones to the Announcements screen, keeps a
                    copy for offline, and (inside the APK) lets Kotlin do the same in the background and show a notification.
   3. UPLOAD QUEUE : afgUpload("/events",{...}) saves a message on the phone and Kotlin sends it as soon as there is internet,
                    even if the app is closed.
   In a normal browser (no APK) AFGN is null and only the announcements download runs.
   Worker URL: AFG_SYNC_API in config.js. ---------- */
const AFGN=(()=>{try{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()&&C.registerPlugin)return C.registerPlugin("AfgNative")}catch(e){}return null})();
const afgSyncBase=()=>String((typeof AFG_SYNC_API==="string"&&AFG_SYNC_API)||AFG_API||"").replace(/\/+$/,"");

/* ---- 1. status bar ---- */
window.afgNativeTheme=dark=>{if(AFGN)AFGN.setTheme({dark:!!dark}).catch(()=>{})};

/* ---- 3. upload queue ---- */
window.afgUpload=(path,body)=>{
  if(typeof path!=="string"||!/^\/[A-Za-z0-9\/_\-.?=&]*$/.test(path))return Promise.resolve(false);
  const b=afgSyncBase();if(!b)return Promise.resolve(false);
  if(AFGN)return AFGN.enqueueUpload({path,body:body||{}}).then(()=>true,()=>false);
  return fetch(b+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body||{})}).then(r=>r.ok,()=>false)};

/* ---- 2. announcements ---- */
const ANN_KEY="afg_ann_remote",ANN_TAGS=["Update","Exam","Community"];
function annClean(x){
  if(!x||typeof x!=="object")return null;
  const id=String(x.id||"").slice(0,40),title=String(x.title||"").slice(0,120);if(!id||!title)return null;
  let date=String(x.date||"");if(!date&&x.ts){const d=new Date(x.ts);if(!isNaN(d))date=d.toLocaleDateString("en",{month:"short",day:"numeric"})}
  return{id,tag:ANN_TAGS.includes(x.tag)?x.tag:"Update",title,date:date.slice(0,20),body:String(x.body||"").slice(0,600)}}
function annMerge(list){
  const fresh=(Array.isArray(list)?list:[]).map(annClean).filter(a=>a&&!ANN.some(o=>o.id===a.id));
  if(fresh.length)ANN.unshift(...fresh);return fresh.length}
function annRefresh(){try{const n=cur().name;if(n==="announcements"||n==="home")render()}catch(e){}}
try{annMerge(JSON.parse(localStorage.getItem(ANN_KEY)||"[]"))}catch(e){} /* the last list we got, so it shows offline too */
let _annP=null;
function afgAnnPull(){
  const b=afgSyncBase();if(!b)return Promise.resolve();if(_annP)return _annP;
  _annP=(async()=>{
    try{
      const r=await fetch(b+"/announcements",{cache:"no-store"});if(!r.ok)return;
      const j=await r.json(),items=Array.isArray(j)?j:j&&j.items;if(!Array.isArray(items))return;
      try{localStorage.setItem(ANN_KEY,JSON.stringify(items.slice(0,50)))}catch(e){}
      if(annMerge(items))annRefresh();
    }catch(e){}
  })().finally(()=>{_annP=null});
  return _annP}
window.afgAnnPull=afgAnnPull;

/* a notification was tapped: show the Announcements screen */
function afgOpenTo(to){if(to!=="announcements"||!S.authed)return;afgAnnPull().then(()=>{try{navRoot("announcements")}catch(e){}})}

/* ask once for the notification permission (Android 13+ shows the system question) */
window.afgAskNotifications=()=>AFGN?AFGN.requestNotifications().catch(()=>({enabled:false})):Promise.resolve({enabled:false});

const afgIsDark=()=>document.documentElement.dataset.theme==="dark";
function afgNativeBoot(){
  const b=afgSyncBase();
  if(AFGN)AFGN.setTheme({dark:afgIsDark()}).catch(()=>{}); /* status bar + navigation bar always match the screen */
  if(AFGN){
    if(b)AFGN.configure({api:b}).catch(()=>{});
    AFGN.consumeOpen().then(r=>afgOpenTo(r&&r.to)).catch(()=>{});
    if(b&&S.authed){try{if(!localStorage.getItem("afg_notif_asked")){localStorage.setItem("afg_notif_asked","1");setTimeout(()=>AFGN.requestNotifications().catch(()=>{}),5000)}}catch(e){}}
  }
  if(b)setTimeout(afgAnnPull,1200);
}
document.addEventListener("DOMContentLoaded",()=>setTimeout(afgNativeBoot,300)); /* after boot.js has loaded the saved state */
document.addEventListener("visibilitychange",()=>{if(!document.hidden){afgAnnPull();if(AFGN)AFGN.setTheme({dark:afgIsDark()}).catch(()=>{})}});
addEventListener("online",()=>afgAnnPull());
addEventListener("afgopen",e=>{if(AFGN)AFGN.consumeOpen().then(r=>afgOpenTo((r&&r.to)||e.to||(e.detail&&e.detail.to))).catch(()=>{})});
