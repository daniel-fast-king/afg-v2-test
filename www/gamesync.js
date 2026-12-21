"use strict";
/* streak, QuantSpark and leaderboard come from the server, so clearing the app data does not lose them */
(()=>{let busy=false;
async function sync(){
  if(busy||!S.authed||!afgSyncBase())return;busy=true;
  try{
    const last=localStorage.getItem("afg_synced"),sent=S.coins,delta=last===null?0:sent-+last;
    const r=await afgApi("game",{delta});if(!r.ok||!r.j.ok)return;const j=r.j;
    S.coins=j.coins+(S.coins-sent);localStorage.setItem("afg_synced",j.coins);
    Object.assign(PROFILE,{streak:j.streak,bestStreak:j.best,rank:j.all.rank||999,nickname:j.nickname,avatar:j.avatar,campus:j.campusName});
    for(const k of["week","all","campus"])BOARD[k]={podium:j[k].top.slice(0,3).map(x=>Object.assign({place:x.rank},x)),rows:j[k].top.slice(3)};
    save();if(["home","board","streak","spark"].includes(cur().name))render();
  }catch(e){}finally{busy=false}}
setTimeout(sync,1500);setInterval(sync,60000);
document.addEventListener("visibilitychange",sync);
})();
