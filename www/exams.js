"use strict";
/* ---------- exams.js · Past exams: subject carousel, year chips, exam card, download state ----------
   Also defines reduceMo and countUp, which other files use. There is no motion in AFG, so both are instant. */
const exKey=(s,ty,yr)=>"exam-"+s.name+"-"+ty+"-"+yr;
/* which readers have a file for this paper (EXAM_FILES in content.js: pics:[...] and/or pdf:"..." / doc:"...") */
function exHas(s,yr,ty){const f=ty==="final"?EXAM_FILES[s.name+"|"+yr]:null;return{pic:!!(f&&f.pics&&f.pics.length),pdf:!!(f&&(f.pdf||f.doc))}}
function exLow(p,anim){const ty=p.ty||"final",si=p.si||0,s=SUBJECTS[si],kind=ty==="mid"?"Mid":"Final";const yr=(p.yr&&s.years.includes(p.yr))?p.yr:s.years[0];p.yr=yr;
 return `<div><div class="row" style="justify-content:space-between"><p class="eyebrow" style="color:var(--fg)">Years · ${s.name}</p><span class="mut" style="font-size:.7rem;font-weight:600">${s.years.length} available</span></div>
<div class="yrs">${s.years.map(y=>`<button class="${y===yr?"on":""}" data-a="year" data-v="${y}">${y}</button>`).join("")}</div>
<div class="exc"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px"><div><span class="pill" style="background:rgba(var(--a-rgb),.25);color:var(--fg);font-size:.66rem;padding:3px 10px">${I("book",11)}${kind} Exam</span><h3 class="disp" style="font-size:1.28rem;margin-top:10px;font-weight:600;letter-spacing:-.03em">${s.name} · ${kind} ${yr}</h3><p class="mut" style="font-size:.72rem;margin-top:4px">4 pages · 1.8 MB · Interactive ready</p></div></div>
<div class="ex3"><button class="${exHas(s,yr,ty).pic?"":"off"}" data-a="view" data-v="picture">${I("img",20)}Picture</button><button class="${exHas(s,yr,ty).pdf?"":"off"}" data-a="view" data-v="pdf">${I("file",20)}PDF</button><button class="ia" data-a="test">${I("play",20)}Interactive</button></div></div>
<button class="btn btn-p exprac" data-a="test">Practice ${kind} · ${s.name} ${yr}</button></div>`}
function exYrs(){const y=document.querySelector("#exlow .yrs"),b=y&&y.querySelector(".on");if(b)y.scrollLeft=Math.max(0,b.offsetLeft-(y.clientWidth-b.offsetWidth)/2)}
function exRefresh(anim){const el=$("#exlow");if(!el)return;const y=el.querySelector(".yrs"),sl=y?y.scrollLeft:0;el.innerHTML=exLow(cur().params,anim);const y2=el.querySelector(".yrs");if(y2)y2.scrollLeft=sl}
const GLY={Physics:"ψ",Math:"∫",Logic:"∴",English:"Aa",Geography:"◎",Psychology:"Ψ"};
function cxCard(x,i,ty){const k=i%3,cls=k===0?"c-a":k===1?"c-ink":"c-card";return `<div class="cxi ${cls}" data-i="${i}"><i class="cxr"></i><div class="cxc"><div class="row"><span class="cxcode">${x.code}</span></div><div class="cxim"><img src="${x.name.toLowerCase()}.png" alt="${x.name}" decoding="async" draggable="false" onerror="this.parentNode.style.display='none'"></div><div><p class="cxn">${x.papers}</p><p class="cxlab">${ty==="mid"?"Mid":"Final"} papers</p><p class="cxt disp">${x.name}</p><p class="cxsub">${x.topic}</p></div></div></div>`}
V.exams=p=>{const ty=p.ty||"final";p.si=p.si||0;
return `<div class="scr" id="exsc">${topBar("PAST EXAMS")}<div class="exhd"><span class="exl">Pick a subject</span><div class="exty"><button class="${ty==="mid"?"on":""}" data-a="exty" data-v="mid">Mid</button><button class="${ty==="final"?"on":""}" data-a="exty" data-v="final">Final</button><button class="soon" data-a="coc">COC</button></div></div>
<div class="cx"><div class="cxs" id="cxs">${SUBJECTS.map((x,i)=>cxCard(x,i,ty)).join("")}</div><div class="dots" id="cxd">${SUBJECTS.map((_,i)=>`<i data-i="${i}"></i>`).join("")}</div></div>
<div class="px" id="exlow">${exLow(p)}</div></div>`};

/* ----- 3D carousel: the cards follow your finger; on release it jumps to the nearest subject at once (no spring, no animation) ----- */
const CX={pos:0,act:-1,cs:[],ds:[],raf:0,tw:0};
const reduceMo=matchMedia("(prefers-reduced-motion: reduce)");
try{Object.defineProperty(reduceMo,"matches",{get:()=>true})}catch(e){} /* the app has no motion: other files check this */
function cxLayout(){
  CX.raf=0;const cs=CX.cs;
  for(let i=0;i<cs.length;i++){const el=cs[i],d=i-CX.pos,a=Math.abs(d);
    el.style.transform=`translate3d(${d*72}%,0,${-a*140}px) rotateY(${Math.max(-54,Math.min(54,d*-36))}deg) scale(${1-Math.min(a,2)*.12})`;
    el.style.opacity=Math.max(.1,1-Math.min(a,2.5)*.42);el.style.zIndex=100-Math.round(a*10);
    if(el._r===undefined)el._r=el.firstElementChild;el._r.style.opacity=Math.max(0,1-a*2.4).toFixed(3)}
}
function cxPaint(){if(!CX.raf)CX.raf=requestAnimationFrame(cxLayout)} /* while dragging: at most one layout per frame */
function countUp(el,to){el.textContent=to}
function cxActive(n,init){
  n=Math.max(0,Math.min(SUBJECTS.length-1,n));if(n===CX.act)return;
  if(CX.act>=0){if(CX.cs[CX.act])CX.cs[CX.act].classList.remove("on");if(CX.ds[CX.act])CX.ds[CX.act].classList.remove("on")}
  CX.act=n;
  if(CX.cs[n])CX.cs[n].classList.add("on");if(CX.ds[n])CX.ds[n].classList.add("on");
  if(!init){const p=cur().params;p.si=n;p.yr=null;exRefresh();if(typeof buzz==="function")buzz(6)}
}
function cxAnim(target,instant){
  cancelAnimationFrame(CX.raf);CX.raf=0;CX.tw=(CX.tw||0)+1;const tok=CX.tw;
  target=Math.max(0,Math.min(SUBJECTS.length-1,Math.round(target)));
  const from=CX.pos,dist=target-from;
  if(instant||Math.abs(dist)<.002){CX.pos=target;cxLayout();cxActive(target);return}
  const dur=Math.max(260,Math.min(620,Math.abs(dist)*210+180)),t0=performance.now();
  const ease=t=>1-Math.pow(1-t,4); /* quartic ease-out: fast start, long soft landing */
  const step=now=>{
    if(tok!==CX.tw)return;
    const t=Math.min(1,(now-t0)/dur);CX.pos=from+dist*ease(t);cxLayout();
    if(t<1){CX.raf=requestAnimationFrame(step)}else{CX.raf=0;CX.pos=target;cxLayout();cxActive(target)}
  };
  CX.raf=requestAnimationFrame(step);
}
function cxInit(){
  const st=$("#cxs");if(!st)return;cancelAnimationFrame(CX.raf);CX.raf=0;
  const N=SUBJECTS.length;
  CX.cs=[...st.querySelectorAll(".cxi")];CX.ds=[...document.querySelectorAll("#cxd i")];
  CX.pos=cur().params.si||0;CX.act=-1;cxLayout();cxActive(Math.round(CX.pos),true);
  let d=null,moved=false,smp=[];
  st.onpointerdown=e=>{CX.tw=(CX.tw||0)+1;cancelAnimationFrame(CX.raf);CX.raf=0;d={id:e.pointerId,x:e.clientX,lx:e.clientX};moved=false;smp=[[performance.now(),e.clientX]]};
  st.onpointermove=e=>{
    if(!d||e.pointerId!==d.id)return;
    if(!moved){if(Math.abs(e.clientX-d.x)<6)return;moved=true;try{st.setPointerCapture(e.pointerId)}catch(_){}}
    const dx=e.clientX-d.lx;d.lx=e.clientX;
    CX.pos=Math.max(-.4,Math.min(N-.6,CX.pos-dx/170));cxPaint();
    const now=performance.now();smp.push([now,e.clientX]);while(smp.length>2&&now-smp[0][0]>100)smp.shift();
  };
  const end=e=>{
    if(!d||e.pointerId!==d.id)return;
    const was=moved;d=null;
    if(was){
      let vx=0;
      if(smp.length>1){const a=smp[0],b=smp[smp.length-1],dt=(b[0]-a[0])/1e3;if(dt>0)vx=(b[1]-a[1])/dt}
      if(performance.now()-(smp[smp.length-1]||[0])[0]>120)vx=0;
      cxAnim(CX.pos-vx/1100);return;
    }
    if(e.type==="pointerup"){
      const el=document.elementFromPoint(e.clientX,e.clientY),c=el&&el.closest(".cxi");
      if(c){const i=+c.dataset.i;if(i!==CX.act)cxAnim(i)}
    }else cxAnim(Math.round(CX.pos));
  };
  st.onpointerup=end;st.onpointercancel=end;
  CX.ds.forEach(el=>el.onclick=()=>cxAnim(+el.dataset.i));
}
