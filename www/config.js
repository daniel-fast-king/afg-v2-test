"use strict";
/* ---------- config.js · every setting you may need to edit lives here ---------- */

/* ---- images (loaded on demand; only what the first screen needs is warmed at startup, see boot.js) ---- */
const IMG={w1:"afg-welcome-1.webp",w2:"afg-welcome-2.webp",w3:"afg-welcome-3.webp",w4:"afg-welcome-4.webp",w5:"afg-welcome-5.webp",login:"afg-login.png",home:"afg-home.webp"};
function imgWarm(){for(let i=0;i<arguments.length;i++){const u=IMG[arguments[i]];if(u){const im=new Image();im.decoding="async";im.src=u}}}

/* ---- backend (P4B) ----
   AFG_API      : base URL of your backend, no trailing slash. Empty = backend not connected.
   TG_BUY_READY : set true only after the bot (@AFG_GuideBot) handles /start buy_<packageId>_<price>.
   FREE_AI      : free Ask AI messages per day. */
const AFG_API="";

/* ---- announcements + background sync (Cloudflare Worker) ----
   AFG_SYNC_API : PUT YOUR WORKER URL HERE, e.g. "https://afg-api.yourname.workers.dev"  (no trailing slash).
                  It is only the public address of your Worker. NEVER put a Cloudflare API token or key in the app:
                  anyone can unpack an APK. Secrets live inside the Worker (see cloudflare/README.md).
                  Empty = announcements stay the built-in list and nothing syncs in the background.
   Leave AFG_API alone until the full backend (subscription, AI, media) exists: setting it switches those screens to server mode. */
AFG_SYNC_API="https://afgapp.danielgebrehiwet2005.workers.dev";
/* AFG_PUBKEY: the PUBLIC key made by tools/keys.js (safe to put here). Only scripts signed with your private key will ever run. Empty = remote scripts never run. */
const AFG_PUBKEY="MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAElhPqMlDGbmrKJtLf/p1myUl7XIQabBv3TnJlu2pGgawQ95k7CUScfEqoPQGd0EIq8dNkSVtzOQagsrS0htSy1A==";
const TG_BUY_READY=false;
const FREE_AI=15;

/* ---- contact and support links (About and Help pages read these; edit here only) ---- */
const AFG_LINKS={
  email:"danielgebrehiwet2005@gmail.com",
  phone:"+251902652464",
  phoneLabel:"+251 902 652 464",
  instagram:[
    {handle:"e9hemera.io",url:"https://instagram.com/e9hemera.io"},
    {handle:"daniel_g.br",url:"https://instagram.com/daniel_g.br"}
  ],
  telegram:{handle:"@LONDQOW",url:"https://t.me/LONDQOW"}, /* main account (Help "Chat with us" uses this) */
  telegrams:[{handle:"@LONDQOW",url:"https://t.me/LONDQOW"},{handle:"@quantum_is_king",url:"https://t.me/quantum_is_king"},{handle:"@danielgbr2",url:"https://t.me/danielgbr2"}],
  channel:"https://t.me/amu_freshman_guide",
  /* Buy Me a Coffee: paste the real support link here (https://...). While it is empty the button stays inactive. */
  coffee:""
};

/* ---- lite mode: lighter effects and motion on weak phones ----
   Automatic (2 GB RAM or less, 4 cores or fewer, or Data Saver on). Settings > Performance can force it on ("1") or off ("0")
   by writing localStorage afg_lite. CSS uses html.lite. */
function afgDetectLite(){
  try{
    const f=localStorage.getItem("afg_lite");if(f==="1")return true;if(f==="0")return false;
    const n=navigator,m=n.deviceMemory,c=n.hardwareConcurrency,sv=n.connection&&n.connection.saveData;
    return !!((m&&m<=2)||(c&&c<=4)||sv);
  }catch(e){return false}
}
let AFG_LITE=afgDetectLite(); /* Settings > Performance can change this while the app runs */
document.documentElement.classList.toggle("lite",AFG_LITE);

/* ---- no animations (requested): every element.animate() call becomes instant, and "reduced motion" is forced on ----
   Other files check reduceMo.matches (exams.js) and call element.animate(); both now behave as "no motion". */
Element.prototype.animate=function(){let f=null;const a={cancel(){},finish(){},pause(){},play(){},finished:Promise.resolve(),get onfinish(){return f},set onfinish(fn){f=fn;if(typeof fn==="function")setTimeout(()=>fn.call(a),0)}};return a};
Element.prototype.getAnimations=function(){return[]};
