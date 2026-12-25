"use strict";
/* ---------- native.js · the line between the app screens and the Kotlin side (Capacitor plugin "AfgNative") ----------
   What it does, all of it silent:
   1. STATUS BAR  : tells Kotlin if the app is light or dark, so the clock / battery / signal icons turn dark on a light
                    app and white on a dark app (called from applyTheme() in core.js).
   2. ANNOUNCEMENTS: asks your Supabase server for announcements, adds new ones to the Announcements screen, keeps a
                    copy for offline, and (inside the APK) lets Kotlin do the same in the background and show a notification.
   3. SERVER      : afgApi / afgLogin / afgLogout / session check (Supabase function "telegram-bot", see config.js).
   4. UPLOAD QUEUE : afgUpload("/events",{...}) saves a message on the phone and Kotlin sends it as soon as there is internet,
                    even if the app is closed.
   In a normal browser (no APK) AFGN is null and only the announcements download runs.
   Server address: AFG_SYNC_API in config.js. ---------- */
const AFGN=(()=>{try{const C=window.Capacitor;if(C&&C.isNativePlatform&&C.isNativePlatform()&&C.registerPlugin)return C.registerPlugin("AfgNative")}catch(e){}return null})();
const afgSyncBase=()=>String((typeof AFG_SYNC_API==="string"&&AFG_SYNC_API)||AFG_API||"").replace(/\/+$/,"");

/* ---- server session: device id, token, login, logout ---- */
const TOK_KEY="afg_tok",PROF_KEY="afg_prof";
window.afgDevice=()=>{try{let u=localStorage.getItem("afg_uid");if(!u||!/^d[a-z0-9]{8,30}$/.test(u)){u="d"+Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem("afg_uid",u)}return u}catch(e){return"danon0000"}};
window.afgToken=()=>{try{return localStorage.getItem(TOK_KEY)||""}catch(e){return""}};
try{const sp=JSON.parse(localStorage.getItem(PROF_KEY)||"null");if(sp&&typeof PROFILE!=="undefined")Object.assign(PROFILE,sp)}catch(e){}
window.afgApi=async(action,body)=>{
  const b=afgSyncBase();if(!b)throw new Error("no_server");
  const h={"Content-Type":"application/json"},t=afgToken();if(t)h.Authorization="Bearer "+t;
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),20000);
  try{const r=await fetch(b,{method:"POST",headers:h,body:JSON.stringify(Object.assign({action},body||{})),signal:ctl.signal,cache:"no-store"});
    let j={};try{j=await r.json()}catch(e){}if(typeof j.vip==="boolean"&&window.afgVip)window.afgVip(j.vip);return{status:r.status,ok:r.ok,j}}
  finally{clearTimeout(to)}};
const afgTellNative=()=>{const b=afgSyncBase();if(AFGN&&b)AFGN.configure({api:b,token:afgToken()}).catch(()=>{})};
window.afgLogin=async(phone,password)=>{
  const r=await afgApi("login",Object.assign({phone,password,device_id:afgDevice()},window.afgConsent?afgConsent():{})),j=r.j||{};
  if(r.ok&&j.ok&&j.token){
    try{localStorage.setItem(TOK_KEY,j.token)}catch(e){}
    const pr=j.profile||{};
    try{Object.assign(PROFILE,{nickname:pr.nickname||PROFILE.nickname,avatar:pr.avatar||PROFILE.avatar,campus:pr.campus||PROFILE.campus,name:pr.name||""});
      localStorage.setItem(PROF_KEY,JSON.stringify({nickname:PROFILE.nickname,avatar:PROFILE.avatar,campus:PROFILE.campus,name:PROFILE.name}))}catch(e){}
    try{S.coins=+j.quant||0;localStorage.setItem("afg_synced",S.coins)}catch(e){}
    _scT=Date.now();afgTellNative();return{ok:true}}
  return{ok:false,err:j.error||"server",minutes:j.minutes,status:r.status}};
window.afgLogout=()=>{
  try{if(afgToken()&&navigator.onLine)afgApi("logout").catch(()=>{})}catch(e){} /* frees this phone for the next login */
  try{localStorage.removeItem(TOK_KEY);localStorage.removeItem("afg_synced")}catch(e){}if(window.afgVip)window.afgVip(false);afgTellNative()};
let _scT=0;
function afgDeadSession(msg){
  try{localStorage.removeItem(TOK_KEY);localStorage.removeItem("afg_synced")}catch(e){}if(window.afgVip)window.afgVip(false);afgTellNative();
  S.authed=false;save();S.stack=[{name:"login",params:{err:msg||"Please log in again."}}];render(true)}
async function afgSessionCheck(force){
  try{if(!S.authed||!afgSyncBase()||!navigator.onLine)return;
    const now=Date.now();if(!force&&now-_scT<300000)return;_scT=now;
    const r=await afgApi("session");
    if(r.status===401)afgDeadSession("You were signed out. Please log in again.")}catch(e){}} /* only a clear 401 logs out; no internet never does */
window.afgSessionCheck=afgSessionCheck;

/* ---- 1. status bar ---- */
window.afgNativeTheme=dark=>{if(AFGN)AFGN.setTheme({dark:!!dark}).catch(()=>{})};

/* ---- 3. upload queue ---- */
window.afgUpload=(path,body)=>{
  if(typeof path!=="string"||!/^\/[A-Za-z0-9\/_\-.?=&]*$/.test(path))return Promise.resolve(false);
  const b=afgSyncBase();if(!b)return Promise.resolve(false);
  if(AFGN)return AFGN.enqueueUpload({path,body:body||{}}).then(()=>true,()=>false); /* Kotlin keeps it and sends it with the login token */
  const h={"Content-Type":"application/json"},t=afgToken();if(t)h.Authorization="Bearer "+t;
  return fetch(b,{method:"POST",headers:h,body:JSON.stringify(body||{})}).then(r=>r.ok,()=>false)};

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
      const r=await afgApi("announcements");if(!r.ok)return;
      const j=r.j,items=Array.isArray(j)?j:j&&j.items;if(!Array.isArray(items))return;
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
    afgTellNative();
    AFGN.consumeOpen().then(r=>afgOpenTo(r&&r.to)).catch(()=>{});
    if(b&&S.authed){try{if(!localStorage.getItem("afg_notif_asked")){localStorage.setItem("afg_notif_asked","1");setTimeout(()=>AFGN.requestNotifications().catch(()=>{}),5000)}}catch(e){}}
  }
  if(b)setTimeout(afgAnnPull,1200);
  setTimeout(()=>afgSessionCheck(true),2500);
}
document.addEventListener("DOMContentLoaded",()=>setTimeout(afgNativeBoot,300)); /* after boot.js has loaded the saved state */
document.addEventListener("visibilitychange",()=>{if(!document.hidden){afgAnnPull();afgSessionCheck();if(AFGN)AFGN.setTheme({dark:afgIsDark()}).catch(()=>{})}});
addEventListener("online",()=>afgAnnPull());
addEventListener("afgopen",e=>{if(AFGN)AFGN.consumeOpen().then(r=>afgOpenTo((r&&r.to)||e.to||(e.detail&&e.detail.to))).catch(()=>{})});
