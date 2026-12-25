"use strict";
/* ---------- storage.js · app state (S) and its persistence ---------- */
const KEY="afg_app_state_v2";
const S={stack:[],theme:"light",lang:"en",goal:60,size:"md",coins:PROFILE.coins,downloads:{"notes-0":"saved"},bookmarks:[{id:"notes-0",title:"Physics Ch1 · Motion & Kinematics",kind:"notes",spot:"Page 2"}],readAnn:{},claimed:{},aiUsed:0,aiDay:"",history:[{id:"c1",label:"Physics practice test",amount:42,when:"Today"},{id:"c2",label:"Daily check-in streak",amount:5,when:"Today"},{id:"c3",label:"Math Ch3 quiz",amount:28,when:"Yesterday"}],chats:[],created:"",bi:false,qa:{},authed:false,onboarded:false,
 ui:{drawer:false,modal:null,ai:false,timed:false,dock:false}};
/* keys of S that survive a restart (the rest is session-only) */
const persist=["theme","lang","goal","size","coins","downloads","bookmarks","readAnn","claimed","aiUsed","aiDay","history","chats","bi","qa","authed","onboarded","created"];

/* save() is cheap to call as often as you like: writes are grouped into one a moment later and also forced
   when the app is hidden or closed, so nothing is lost and the phone is not hammered with large JSON writes. */
let _saveT=0;
function saveNow(){clearTimeout(_saveT);_saveT=0;try{const o={};for(let i=0;i<persist.length;i++)o[persist[i]]=S[persist[i]];localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function save(){if(!_saveT)_saveT=setTimeout(saveNow,300)}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o)for(let i=0;i<persist.length;i++){const k=persist[i];if(o[k]!==undefined)S[k]=o[k]}
 if(!localStorage.getItem("afg_light1")){S.theme="light";localStorage.setItem("afg_light1","1");save()}}catch(e){}}
addEventListener("pagehide",()=>{if(_saveT)saveNow()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&_saveT)saveNow()});

/* ---------- where you were: the open screens are remembered, so after the phone clears the app from memory
   (or you swipe away to another app for a while) AFG opens exactly where you left it, like any normal app.
   Not restored: the welcome / login screens and a running test. Older than 12 hours = start from Home. ---------- */
const NAV_KEY="afg_nav_v1",NAV_SKIP=["welcome","login","test","splash"],NAV_MAX=12*3600*1000;
function navSnap(){try{
  if(!S.authed||!S.stack||!S.stack.length)return;
  const st=S.stack.filter(x=>x&&x.name&&!NAV_SKIP.includes(x.name)).map(x=>{const p={};Object.keys(x.params||{}).forEach(k=>{const v=x.params[k];if(k.charAt(0)!=="_"&&(v===null||["string","number","boolean"].includes(typeof v)||(typeof v==="object"&&JSON.stringify(v).length<1500)))p[k]=v});return{name:x.name,params:p,_sy:x._sy||0}});
  if(!st.length)return;
  localStorage.setItem(NAV_KEY,JSON.stringify({t:Date.now(),stack:st.slice(-12)}))}catch(e){}}
function navRestore(){try{
  const o=JSON.parse(localStorage.getItem(NAV_KEY)||"null");
  if(!o||!Array.isArray(o.stack)||!o.stack.length||Date.now()-o.t>NAV_MAX)return null;
  const st=o.stack.filter(x=>x&&typeof x.name==="string"&&typeof V!=="undefined"&&V[x.name]&&!NAV_SKIP.includes(x.name));
  return st.length?st:null}catch(e){return null}}
let _navT=0;
function navSoon(){clearTimeout(_navT);_navT=setTimeout(navSnap,600)}
addEventListener("pagehide",navSnap);
document.addEventListener("visibilitychange",()=>{if(document.hidden)navSnap()});
