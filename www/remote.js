"use strict";
/* ---------- remote.js · switches + signed scripts from your Cloudflare Worker ----------
   SWITCHES: the Worker sends a list of features that are OFF (for everyone, or for one user id). The app hides / blocks them.
             A feature name is a screen name (go) or an action name (data-a), for example "leaderboard", "aiopen", "downloads".
   SCRIPTS : the Worker can also send a JavaScript file. The app runs it ONLY if its signature matches AFG_PUBKEY (config.js),
             so nobody but you (the holder of the private key) can ever push code to the phones.
   Needs AFG_SYNC_API in config.js. The user id is the phone number used at login (or a random id on this phone). */
(()=>{
const RK="afg_remote_v1";
const uid=()=>{try{let u=localStorage.getItem("afg_uid");if(!u){u="d"+Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem("afg_uid",u)}return u}catch(e){return"anon"}};
let R={off:[],js:"",sig:"",v:0};
try{const c=JSON.parse(localStorage.getItem(RK)||"null");if(c&&Array.isArray(c.off))R=c}catch(e){}
window.afgOff=n=>R.off.indexOf(n)>=0;
window.afgBlocked=n=>{if(!window.afgOff(n))return false;try{toast("Not available right now","info",{key:"flag-off",icon:"info",sub:"This part is switched off for the moment. Try again later."})}catch(e){}return true};
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function verify(js,sig){
 try{const pk=typeof AFG_PUBKEY==="string"?AFG_PUBKEY:"";if(!pk||!js||!sig||!crypto.subtle)return false;
  const key=await crypto.subtle.importKey("spki",b64(pk),{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
  return await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},key,b64(sig),new TextEncoder().encode(js))}catch(e){return false}}
let ran="";
async function runScript(){
 if(!R.js||ran===R.sig)return;
 if(await verify(R.js,R.sig)){ran=R.sig;try{(0,eval)(R.js)}catch(e){try{console.error("remote script",e)}catch(_){}}}}
async function pull(){
 const b=typeof afgSyncBase==="function"?afgSyncBase():"";if(!b)return;
 try{const r=await fetch(b+"/remote?u="+encodeURIComponent(uid()),{cache:"no-store"});if(!r.ok)return;const j=await r.json();
  if(j&&Array.isArray(j.off)){R={off:j.off.map(String),js:typeof j.js==="string"?j.js:"",sig:typeof j.sig==="string"?j.sig:"",v:+j.v||0};
   try{localStorage.setItem(RK,JSON.stringify(R))}catch(e){}
   runScript();try{const n=cur().name;if(window.afgOff(n)){S.stack=[{name:"home",params:{}}];render(true)}}catch(e){}}}catch(e){}}
window.afgRemotePull=pull;
runScript();   /* last verified script runs at start, even offline */
document.addEventListener("DOMContentLoaded",()=>setTimeout(pull,700));
addEventListener("online",pull);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)pull()});
})();
