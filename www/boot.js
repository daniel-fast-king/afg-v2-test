"use strict";
/* ---------- boot.js · starts the app (loaded last) ---------- */
(function(){
  if(typeof reduceMo!=="undefined"){try{Object.defineProperty(reduceMo,"matches",{get:()=>true})}catch(e){}} /* instant: no counting, ripples or carousel glide */
  load();
  if(S.lang!=="en"||S.bi){S.lang="en";S.bi=false;save()} /* AFG is English only */
  aiDayCheck();
  if(!/^\d{4}-\d{2}-\d{2}$/.test(S.created||"")){ /* account creation day: first run on this device (or the earliest study day we already hold) */
    const ks=Object.keys(STUDY.days).sort(),t=stKey(new Date());S.created=ks.length&&ks[0]<t?ks[0]:t;save()}
  const start=["home","exams","board"].includes(PREFS.start)?PREFS.start:"home"; /* Settings > Open AFG on */
  const first=!S.onboarded?"welcome":S.authed?start:"login";
  S.stack=[{name:first,params:{}}];
  if(first!=="welcome"&&first!=="login"){const back=navRestore();if(back)S.stack=back} /* reopen where you left off */
  imgWarm(first==="welcome"?"w1":first==="login"?"login":first==="home"?"home":null);
  render(true);subLoad();
  const idle=window.requestIdleCallback||(f=>setTimeout(f,1500));
  idle(()=>{
    if(first==="welcome")AFG_LITE?imgWarm("w2"):imgWarm("w2","w3","w4","w5","login");
    else if(first==="login")imgWarm("home");
  });
})();
