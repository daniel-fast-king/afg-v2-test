"use strict";
/* ---------- vipt.js · VIP referral code (UI-testing unlock only). Original note follows ---------- P4C · TEMPORARY UI-TESTING UNLOCK (isolated; delete this file + its hooks to remove) ----------
   NOT a subscription, NOT a payment, NOT secure. The code below is visible to anyone who opens the app.
   It only lets the Library show the subscriber interface so the premium UI can be inspected.
   It does NOT touch: SUB, PKG, prices, the AI allowance (aiQuota), payment records or the backend.
   Real entitlement (SUB / subEntitled / subPkg) is unchanged; only media.js and mdAllowed ask mdEntitled()/mdPkg().
   Later: replace viptSubmit() with a server-side referral-code check. */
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
 return `<div class="scrim" data-a="closemodal"></div><div class="modal"><div><div class="mi">${I("crown",20)}</div><h3>VIP</h3>
${VIPT.on?`<p>VIP access is <b>on</b>.</p>`:`<p>Enter your VIP password.</p><input id="vipin" class="vipin" type="text" autocomplete="off" autocapitalize="characters" maxlength="40" aria-label="VIP password"><p class="vipe" role="alert">${esc(m.err||"")}</p><button class="btn" data-a="vipgo">Unlock</button>`}
<button class="btn btn-ghost" style="margin:6px auto 0;width:auto" data-a="closemodal">Close</button></div></div>`}
function viptRefresh(){if(MD.modal){MD.modal=null;MD.busy=false;mdRender()}if(!mdEntitled()&&MD.player)mdPlayerClose();render()}
async function viptSubmit(){
 const i=$("#vipin"),code=i?i.value.trim():"";if(!code)return;
 let r;try{r=await afgApi("redeem",{code})}catch(e){toast("No internet or server","er");return}
 if(!r.ok){S.ui.modal={type:"vip",err:r.status===423?"Too many tries. Wait a while.":"Wrong or used password."};renderLayer();return}
 S.ui.modal=null;renderLayer();toast("VIP access unlocked","ok")}
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="vipin"){e.preventDefault();viptSubmit()}});
function viptOff(){}
window.afgVip=on=>{if(VIPT.on===!!on)return;VIPT.on=!!on;viptSave();viptRefresh()};
