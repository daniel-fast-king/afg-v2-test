"use strict";
/* ---------- study.js · real study-time tracking + weekly chart data + day popup ----------
   Time counts only while AFG is open and on screen and you touched it in the last 90 seconds.
   Stored per day in its own localStorage key. The Home chart, the calendar and the popup all read from here. */
const STUDY_KEY="afg_study_v1";
const STUDY={days:{}};
(function(){try{const o=JSON.parse(localStorage.getItem(STUDY_KEY)||"null");if(o&&o.days)STUDY.days=o.days}catch(e){}})();
const stKey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function stSave(){try{localStorage.setItem(STUDY_KEY,JSON.stringify(STUDY))}catch(e){}}
function stSecs(d){return STUDY.days[stKey(d)]||0}
function stFmt(sec){sec=Math.round(sec);if(sec<=0)return "0 min";if(sec<60)return "<1 min";const m=Math.round(sec/60),h=Math.floor(m/60);return h?(m%60?h+"h "+(m%60)+"min":h+"h"):m+" min"}
/* account creation day (local midnight). Days before it have no data and say so when tapped. */
function stCreated(){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof S!=="undefined"&&S.created||"");const d=m?new Date(+m[1],+m[2]-1,+m[3]):new Date();d.setHours(0,0,0,0);return d}
let ST_OFF=0; /* week shown on Home: 0 = this week, -1 = last week ... never earlier than the creation week, never later than this week */
function stMonday(d){const m=new Date(d);m.setHours(0,0,0,0);m.setDate(m.getDate()-((m.getDay()+6)%7));return m}
function stMinOff(){return -Math.max(0,Math.round((stMonday(new Date())-stMonday(stCreated()))/604800000))}
function stWeek(off){ /* off 0 = this week, -1 = last week; Monday first */
  const t=new Date();t.setHours(0,0,0,0);const mon=stMonday(t);mon.setDate(mon.getDate()+(off||0)*7);
  const today=stKey(new Date()),c0=stCreated();
  return [0,1,2,3,4,5,6].map(i=>{const d=new Date(mon);d.setDate(mon.getDate()+i);const k=stKey(d);
    return {d,k,i,secs:STUDY.days[k]||0,today:k===today,future:d>t&&k!==today,pre:d<c0}})}
function stGo(dir){const n=Math.max(stMinOff(),Math.min(0,ST_OFF+dir));if(n===ST_OFF)return false;ST_OFF=n;const el=$("#stc");if(el)el.innerHTML=stChart();return true}
/* swipe the chart sideways to change week (a swipe never counts as a tap on a bar) */
function stBind(){
  const el=$("#stc");if(!el||el._b)return;el._b=1;let x0=null,y0=0,sw=false;
  el.addEventListener("pointerdown",e=>{x0=e.clientX;y0=e.clientY;sw=false},{passive:true});
  el.addEventListener("pointerup",e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;
    if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.4){sw=true;stGo(dx>0?-1:1)}},{passive:true});
  el.addEventListener("pointercancel",()=>{x0=null},{passive:true});
  el.addEventListener("click",e=>{if(sw){sw=false;e.stopPropagation();e.preventDefault()}},true)}
(function(){
  let last=Date.now(),n=0;
  ["pointerdown","keydown","touchstart","scroll"].forEach(ev=>addEventListener(ev,()=>{last=Date.now()},{passive:true,capture:true}));
  setInterval(()=>{
    if(document.hidden||Date.now()-last>90000)return;
    try{if(typeof S==="undefined"||!S.authed)return}catch(e){return}
    const k=stKey(new Date());STUDY.days[k]=(STUDY.days[k]||0)+1;
    if(++n%10===0)stSave();
  },1000);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stSave()});
  addEventListener("pagehide",stSave);
})();

/* chart markup: bars and line come from the same numbers, so they always agree */
function stChart(){
  const off=ST_OFF,wk=stWeek(off),goal=(typeof S!=="undefined"&&S.goal?S.goal:60)*60,mx=Math.max(goal,...wk.map(x=>x.secs)),
    pct=x=>mx?x/mx*100:0,tot=wk.reduce((a,x)=>a+x.secs,0),pw=stWeek(off-1),prev=pw.reduce((a,x)=>a+x.secs,0),
    nd=wk.filter(x=>x.secs>0).length,hasPrev=off>stMinOff(),
    delta=hasPrev&&prev>0?Math.round((tot-prev)/prev*100):null;
  const live=x=>!x.future&&!x.pre;
  const pts=wk.filter(live).map(x=>[(x.i+.5)/7*100,pct(x.secs)]);
  let path="";
  if(pts.length===1)path=`M${pts[0][0]*7} ${120-pts[0][1]*1.2} l0.1 0`;
  else if(pts.length>1){const P=pts.map(p=>[p[0]*7,120-p[1]*1.2]);path=`M${P[0][0]} ${P[0][1]}`;
    for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c,t=.18;
      path+=` C${b[0]+(c[0]-a[0])*t} ${b[1]+(c[1]-a[1])*t},${c[0]-(d[0]-b[0])*t} ${c[1]-(d[1]-b[1])*t},${c[0]} ${c[1]}`}}
  const names=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],fm=d=>d.toLocaleDateString("en",{month:"short",day:"numeric"});
  const label=off===0?"This week":off===-1?"Last week":fm(wk[0].d)+" – "+fm(wk[6].d);
  const bars=wk.map(x=>`<button class="wkc ${x.pre?"pre":x.future?"fut":x.today?"today":x.secs>0?"done":"zero"}" data-a="wkday" data-v="${x.i}" aria-label="${names[x.i]}: ${x.pre?"no data":x.future?"not yet":stFmt(x.secs)}"><i class="wkf" style="height:${x.future||x.pre?0:Math.max(x.secs>0?3:0,pct(x.secs))}%"></i></button>`).join("");
  const dots=wk.filter(live).map(x=>`<b class="wkd${x.today?" t":""}" style="left:${(x.i+.5)/7*100}%;bottom:${pct(x.secs)}%"></b>`).join("");
  const labels=wk.map(x=>`<span class="${x.today?"t":""}${x.future?" f":""}${x.pre?" f":""}">${names[x.i]}</span>`).join("");
  const can=off>stMinOff(),cn=off<0;
  return `<div class="chh"><div><p class="mut wkl"><button class="wkar" data-a="wkprev" aria-label="Previous week"${can?"":' disabled aria-disabled="true"'}>${I("chevL",14,3)}</button><span class="wkt">${label}</span><button class="wkar" data-a="wknext" aria-label="Next week"${cn?"":' disabled aria-disabled="true"'}>${I("chevR",14,3)}</button></p><p class="disp wkv">${stFmt(tot)}<sup style="font-size:.6rem;font-weight:600;margin-left:3px">(${nd})</sup></p></div><span class="pill" style="background:rgba(var(--a-rgb),.15);color:var(--a)">${I("trend",12)}${delta===null?(tot>0?(hasPrev?"Weekly +0%":"First week"):"No data yet"):"Weekly "+(delta>=0?"+":"")+delta+"%"}</span></div>
<div class="wkp"><div class="wkg" style="bottom:${pct(goal)}%"><small>goal ${stFmt(goal)}</small></div><div class="wkbars">${bars}</div><svg class="wkline" viewBox="0 0 700 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#7fd3ff"/><stop offset=".5" stop-color="#e0d9c8"/><stop offset="1" stop-color="var(--a)"/></linearGradient></defs><path d="${path}" fill="none" stroke="url(#tg)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>${dots}</div><div class="wkn">${labels}</div>`}

/* popup for one tapped day (o = week offset the chart was showing) */
function stDayModal(i,o){
  o=o||0;const wk=stWeek(o),x=wk[Math.max(0,Math.min(6,+i||0))],goal=(S.goal||60)*60,tot=wk.reduce((a,y)=>a+y.secs,0),
    prev=x.i>0?wk[x.i-1]:stWeek(o-1)[6],title=x.d.toLocaleDateString("en",{weekday:"long",month:"short",day:"numeric"}),
    gp=Math.round(x.secs/goal*100),share=tot>0?Math.round(x.secs/tot*100):0,df=x.secs-prev.secs;
  const info=(ic,txt)=>`<div class="scrim" data-a="closemodal"></div><div class="modal"><div><div class="mi">${I(ic,20)}</div><h3>${title}</h3><p>${txt}</p><button class="btn btn-a" data-a="closemodal">OK</button></div></div>`;
  if(x.pre)return info("cal","No data available. This day is before your account was created.");
  if(x.future)return info("cal","This day has not happened yet.");
  const row=(a,b)=>`<div class="wkr"><span>${a}</span><b>${b}</b></div>`;
  return `<div class="scrim" data-a="closemodal"></div><div class="modal"><div style="text-align:left"><p class="wkpt">${x.today?"Today so far":"Study time"}</p><h3 style="margin-top:2px">${title}</h3>
<p class="disp wkbig">${stFmt(x.secs)}</p>
<div class="wkpr"><i style="width:${Math.min(100,gp)}%"></i></div><p class="wkps">${gp}% of your ${stFmt(goal)} daily goal${gp>=100?" · goal reached":""}</p>
${prev.pre?"":row("Compared with "+prev.d.toLocaleDateString("en",{weekday:"long"}),(df>0?"+":df<0?"−":"")+stFmt(Math.abs(df)).replace(/^0 min$/,"same"))}
${row("Share of this week",share+"%")}${row("Week total",stFmt(tot))}
${x.secs===0?`<p class="wkps" style="margin-top:8px">No study time was recorded${x.today?" yet. Open a note or practice to start.":" on this day."}</p>`:""}
<button class="btn btn-p" style="margin-top:14px" data-a="closemodal">Close</button></div></div>`}
function stLevel(y,m,d){const s=STUDY.days[y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0")]||0;return s>=2700?3:s>=900?2:s>=60?1:0}
Object.assign(H,{wkday:v=>{S.ui.modal={type:"wk",i:+v,o:ST_OFF};renderLayer()},wkprev:()=>{stGo(-1)},wknext:()=>{stGo(1)}});
