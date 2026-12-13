"use strict";
/* ---------- sidebar.js · the slide-in menu ----------
   Secondary destinations only. Already in the bottom bar (so NOT repeated here): Past exams, Leaderboard, Home, Settings, Me.
   The list scrolls on its own when the phone is short (see shell.css): nothing is shrunk to fit. */
const NAVG=[
 ["Learning",[["flask","Practice","test"],["notebook","Study library","library"],["brain","Weak spots","weak"]]],
 ["Your progress",[["flame","Streak","streak"],["link","QuantSpark & Rewards","spark"]]],
 ["Your library",[["down","Downloads","downloads"],["bookmark","Bookmarks","bookmarks"]]],
 ["Communication",[["bell","Announcements","announcements",1]]],
 ["Account",[["crown","Subscription packages","plans"],["help","Help & feedback","help"],["info","About","about"],["share","Share app","share"]]]];

function drawer(){
  const unread=ANN.some(a=>!S.readAnn[a.id]),c=cur().name,here=c==="rewards"?"spark":(c==="plan"||c==="plansub")?"plans":c;
  const item=n=>`<button class="${here===n[2]?"on":""}" data-a="nav" data-v="${n[2]}"${here===n[2]?' aria-current="page"':""}><span class="ni">${I(n[0],18)}</span><span class="nl">${n[1]}</span>${n[3]&&unread?`<span class="dot"></span>`:""}</button>`;
  return `<div class="scrim dsc" data-a="closedrawer"></div><aside class="drw" role="dialog" aria-modal="true" aria-label="Menu"><div class="dtop" style="--i:0"><button class="dprof" data-a="nav" data-v="me"><div class="av" style="width:54px;height:54px;font-size:1.6rem">${PROFILE.avatar}</div><div><h2 class="disp">${esc(PROFILE.nickname)}</h2><span class="mut" style="font-size:.85rem;font-weight:600">#${PROFILE.rank} · ${PROFILE.level}</span></div></button><button class="rb" data-a="closedrawer" aria-label="Close">${I("x",16)}</button></div><nav>${NAVG.map((g,gi)=>`<section class="dg" style="--i:${gi+1}"><p class="dl">${g[0]}</p>${g[1].map(item).join("")}</section>`).join("")}</nav><div class="dfoot">King Quant community</div></aside>`;
}

function openDrawer(){
  S.ui.drawer=true;$("#dlayer").innerHTML=drawer();$("#app").classList.add("dopen");syncBack();
  const d=$(".drw"),s=$(".dsc");
  if(d)d.getBoundingClientRect();
  if(d)d.classList.add("go");if(s)s.classList.add("go");
}
function closeDrawer(quiet){
  $("#app").classList.remove("dopen");S.ui.drawer=false;
  if(!quiet)syncBack();
  $("#dlayer").innerHTML="";
}
