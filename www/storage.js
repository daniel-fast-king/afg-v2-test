"use strict";
/* ---------- storage.js · app state (S) and its persistence ---------- */
const KEY="afg_app_state_v2";
const S={stack:[],theme:"dark",lang:"en",goal:60,size:"md",coins:PROFILE.coins,downloads:{"notes-0":"saved"},bookmarks:[{id:"notes-0",title:"Physics Ch1 · Motion & Kinematics",kind:"notes",spot:"Page 2"}],readAnn:{},claimed:{},aiUsed:0,aiDay:"",history:[{id:"c1",label:"Physics practice test",amount:42,when:"Today"},{id:"c2",label:"Daily check-in streak",amount:5,when:"Today"},{id:"c3",label:"Math Ch3 quiz",amount:28,when:"Yesterday"}],chats:[],created:"",bi:false,qa:{},authed:false,onboarded:false,
 ui:{drawer:false,modal:null,ai:false,timed:false,dock:false}};
/* keys of S that survive a restart (the rest is session-only) */
const persist=["theme","lang","goal","size","coins","downloads","bookmarks","readAnn","claimed","aiUsed","aiDay","history","chats","bi","qa","authed","onboarded","created"];

/* save() is cheap to call as often as you like: writes are grouped into one a moment later and also forced
   when the app is hidden or closed, so nothing is lost and the phone is not hammered with large JSON writes. */
let _saveT=0;
function saveNow(){clearTimeout(_saveT);_saveT=0;try{const o={};for(let i=0;i<persist.length;i++)o[persist[i]]=S[persist[i]];localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function save(){if(!_saveT)_saveT=setTimeout(saveNow,300)}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||"null");if(o)for(let i=0;i<persist.length;i++){const k=persist[i];if(o[k]!==undefined)S[k]=o[k]}}catch(e){}}
addEventListener("pagehide",()=>{if(_saveT)saveNow()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&_saveT)saveNow()});
