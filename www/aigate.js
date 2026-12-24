"use strict";
/* Ask AI gate: shows the holding page until the server says this student may use it */
const GATE={on:false,used:0,limit:15};
async function aiServer(text){
  const r=await afgApi("ai",{op:"message",text,topics:A.topics.slice()});
  if(!r.ok||!r.j.ok){const c=r.j&&r.j.error;if(c==="off"){GATE.on=false}throw Object.assign(new Error(c||"error"),{code:c})}
  return r.j;
}
async function aiCheck(){
  if(!afgToken())return;
  try{const r=await afgApi("ai",{op:"status"});if(r.ok&&r.j.ok){const c=GATE.on!==r.j.on||GATE.used!==r.j.used||GATE.limit!==r.j.limit;Object.assign(GATE,{on:r.j.on,used:r.j.used,limit:r.j.limit});if(c&&S.ui.ai)renderLayer()}}catch(e){}
}
aiQuota=()=>({server:true,paid:false,limit:GATE.limit,used:GATE.used,left:Math.max(0,GATE.limit-GATE.used)});
(()=>{
  const view=aiView,open=H.ai;
  aiView=()=>GATE.on?view():view()+`<div class="aisoon"><div class="aisc" role="dialog" aria-modal="true" aria-label="AI coming soon"><button class="aisx" data-a="aisoonx" aria-label="Close">✕</button><div class="aiso">${I("spark",34)}</div><h2 class="disp">Our AI is on the way</h2><p>It will be live here soon.</p><span class="aisd"><i></i><i></i><i></i></span></div></div>`;
  H.ai=(...x)=>{open(...x);aiCheck()};
  H.aisoonx=()=>{S.ui.ai=false;renderLayer()};
  document.head.insertAdjacentHTML("beforeend","<style>.aisoon{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:32px;text-align:center;background:#0009;backdrop-filter:blur(4px);pointer-events:auto}.aisc{position:relative;width:100%;max-width:320px;display:flex;flex-direction:column;align-items:center;gap:12px;padding:34px 24px 28px;border-radius:24px;background:radial-gradient(circle at 50% 25%,#243a6b,#0b1020 75%);color:#fff;box-shadow:0 20px 60px #000a;animation:aipop .3s ease-out}@keyframes aipop{from{transform:scale(.8);opacity:0}}.aisoon p{opacity:.75}.aisx{position:absolute;top:12px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:#ffffff1f;color:#fff;font-size:1.1rem}.aiso{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:#ffffff14;animation:aip 2s ease-in-out infinite}@keyframes aip{50%{transform:scale(1.1);box-shadow:0 0 40px #7fd3ff88}}.aisd{display:flex;gap:8px}.aisd i{width:8px;height:8px;border-radius:50%;background:#7fd3ff;animation:aib 1.2s infinite}.aisd i:nth-child(2){animation-delay:.2s}.aisd i:nth-child(3){animation-delay:.4s}@keyframes aib{50%{opacity:.2}}</style>");
})();
