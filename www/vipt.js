"use strict";
/* ---------- vipt.js · VIP referral code (UI-testing unlock only). Original note follows ---------- P4C · TEMPORARY UI-TESTING UNLOCK (isolated; delete this file + its hooks to remove) ----------
   NOT a subscription, NOT a payment, NOT secure. The code below is visible to anyone who opens the app.
   It only lets the Library show the subscriber interface so the premium UI can be inspected.
   It does NOT touch: SUB, PKG, prices, the AI allowance (aiQuota), payment records or the backend.
   Real entitlement (SUB / subEntitled / subPkg) is unchanged; only media.js and mdAllowed ask mdEntitled()/mdPkg().
   Later: replace viptSubmit() with a server-side referral-code check. */
const VIPT_CODE="102938";
const VIPT_KEY="afg_vip_ui_test";
const VIPT={on:false};
try{VIPT.on=localStorage.getItem(VIPT_KEY)==="1"}catch(e){}
/* virtual package for the UI only: every format, every language, every length. Never added to PKG. */
const VIPT_PKG={id:"vip-referral",name:"VIP Premium",ent:{pod:PK_ALL4.slice(),vid:PK_BOTHV.slice(),lang:{list:MD_LANGS_ALL.slice()},len:{list:MD_LENS_ALL.slice()}},ai:Infinity,vip:true};
const mdTestOnly=()=>false;                            /* VIP is full access: requests are really sent */
const vipActive=()=>VIPT.on;
const mdEntitled=()=>SUB.entitled||VIPT.on;
const mdPkg=()=>SUB.entitled?pkById(SUB.pkgId):VIPT.on?VIPT_PKG:null;
function vipBanner(){return""}
function viptSave(){try{localStorage.setItem(VIPT_KEY,VIPT.on?"1":"0")}catch(e){}}
function viptModal(m){
 return `<div class="scrim" data-a="closemodal"></div><div class="modal"><div><div class="mi">${I("crown",20)}</div><h3>VIP Referral Code</h3>
${VIPT.on?`<p>VIP access is <b>on</b>: every audio and video option and unlimited Ask AI.</p><button class="btn btn-bad" data-a="vipoff">Turn off VIP access</button>`
:`<p>Enter your VIP referral code to unlock full premium access and unlimited Ask AI.</p><input id="vipin" class="vipin" type="text" inputmode="numeric" autocomplete="off" placeholder="Code" maxlength="12" aria-label="VIP referral code"><p class="vipe" role="alert">${m.err?esc(m.err):""}</p><button class="btn btn-a" data-a="vipgo">Unlock VIP</button>`}
<button class="btn btn-ghost" style="margin:6px auto 0;width:auto" data-a="closemodal">${VIPT.on?"Close":"Cancel"}</button></div></div>`}
function viptRefresh(){if(MD.modal){MD.modal=null;MD.busy=false;mdRender()}if(!mdEntitled()&&MD.player)mdPlayerClose();render()}
function viptSubmit(){
 const i=$("#vipin"),v=i?i.value.trim():"";
 if(v!==VIPT_CODE){S.ui.modal={type:"vip",err:"That code is not valid."};renderLayer();{const x=$("#vipin");if(x){x.value=v;x.focus()}};return}
 VIPT.on=true;viptSave();S.ui.modal=null;viptRefresh();toast("VIP access unlocked","ok")}
function viptOff(){VIPT.on=false;viptSave();S.ui.modal=null;viptRefresh();toast("VIP access turned off")}
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="vipin"){e.preventDefault();viptSubmit()}});
