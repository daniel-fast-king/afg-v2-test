"use strict";
/* Feeds exam .js files (window.AFG_EXAMS) into the Test Yourself screens. */
const QS0=QS.slice();
const exFind=()=>{const p=cur().params||{},s=SUBJECTS[p.si||0];return(window.AFG_EXAMS||[]).find(e=>e.subject===s.name&&e.type===(p.ty||"final")&&e.year===p.yr)};
function exLoad(e){
  QS.length=0;const N=[];EXAM_ON=true;
  e.q.forEach((q,k)=>{
    const tf=q.t==="mc"&&q.o.length===2&&q.o[0]==="True",id="x"+k;
    const type=q.t==="mset"?"mset":q.t==="open"?"short":q.t==="missing"?"missing":tf?"tf":q.t==="fill"?"fill":"mcq",ln=(q.why||"").split("\n").filter(Boolean);
    const ms=q.t==="mset";
    QS.push({id,type:tf?"tf":"choose",subject:e.subject,topic:q.s,prompt:q.q,options:q.o||q.B,answerIndex:ms||q.t==="open"?undefined:q.a,w:ms?q.A.length:undefined,answerText:ms?q.A.map((_,i)=>(i+1)+"→"+"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[q.ans[i]]).join("  "):q.o?q.o[q.a]:(ln[0]||""),explanation:ln[0]||""});
    N.push({id,subject:e.subject,topic:q.s,prompt:q.q,type,x:{en:ln},options:q.o,answer:q.a,num:q.n,no:q.no,tip:q.tip,src:q.src,passage:q.passage,note:q.note,P:(e.passages||{})[q.passage],A:q.A,B:q.B,ans:q.ans,whys:q.whys,...exTips(q,e.year),...exOwn(q),steps:q.steps,exp:q.exp});
  });
  _qsn=N;
}
addEventListener("click",ev=>{
  const b=ev.target.closest&&ev.target.closest('[data-a="test"]');if(!b||!b.closest("#exlow"))return;
  const e=exFind();if(!e)return;
  ev.preventDefault();ev.stopImmediatePropagation();
  exLoad(e);newTest();go("test");
  if(b.classList.contains("exprac"))H.tmode("practice"); /* Interactive = the normal Choose mode screen */
},true);
const _t0=H.test;H.test=()=>{EXAM_ON=false;QS.length=0;QS0.forEach(q=>QS.push(q));_qsn=null;_t0()};
/* ----- matching ----- */
function msState(){const q=QSN()[T.i];T.ms[q.id]=T.ms[q.id]||q.A.map(()=>-1);return[q,T.ms[q.id]]}
function msSave(q,a){const n=a.filter((p,i)=>p===q.ans[i]).length,any=a.some(p=>p>=0);
  T.pk[q.id]=any?1:undefined;if(!any)delete T.pk[q.id];T.picked=any?1:null;
  T.answers=T.answers.filter(x=>x.id!==q.id);if(any)T.answers.push({id:q.id,ok:n===q.A.length,pts:n});render()}
H.msrow=v=>{if(T.phase!=="q")return;const[q,a]=msState(),i=+v;
  if(T.mode==="practice"&&T.msd[q.id])return;
  if(a[i]>=0&&T.msel[q.id]===i){a[i]=-1;return msSave(q,a)}
  T.msel[q.id]=i;render()};
H.mspick=v=>{if(T.phase!=="q")return;const[q,a]=msState(),k=+v,prac=T.mode==="practice";
  if(prac&&T.msd[q.id])return;
  let r=T.msel[q.id];if(r===undefined||r<0)r=a.findIndex(p=>p<0);if(r<0)return;
  {const o=a.indexOf(k);if(o>=0)a[o]=-1}
  a[r]=k;let nx=a.findIndex((p,i)=>i>r&&p<0);if(nx<0)nx=a.findIndex(p=>p<0);T.msel[q.id]=nx<0?-2:nx;msSave(q,a)};
/* ----- passage ----- */
H.passage=()=>{const q=QSN()[T.phase==="review"?T.rv:T.i];if(!q||!q.P)return;const o=document.createElement("div");o.className="xover";o.innerHTML=`<div><p>${qxT(q.P)}</p><button class="btn btn-p">Close</button></div>`;o.onclick=v=>{if(v.target===o||v.target.tagName==="BUTTON")o.remove()};document.body.appendChild(o)};
/* ----- time picker (wheels) ----- */
H.tpick=()=>{
  const v=[Math.floor(T.secs/3600),Math.floor(T.secs%3600/60),T.secs%60],mx=[23,59,59],lab=["Hours","Minutes","Seconds"];
  const o=document.createElement("div");o.className="xover tp";
  o.innerHTML=`<div><h3>Set time</h3><div class="tpr">${lab.map((l,c)=>`<div class="tpc"><small>${l}</small><div class="tpw" data-c="${c}">${Array.from({length:mx[c]+1},(_,k)=>`<i>${String(k).padStart(2,"0")}</i>`).join("")}</div></div>`).join("")}<u></u></div><div class="row gap2" style="margin-top:16px"><button class="btn btn-o" data-t="x">Cancel</button><button class="btn btn-a" data-t="ok">Set time</button></div></div>`;
  document.body.appendChild(o);
  o.querySelectorAll(".tpw").forEach(w=>{const c=+w.dataset.c;w.scrollTop=v[c]*48;w.addEventListener("scroll",()=>{v[c]=Math.max(0,Math.min(mx[c],Math.round(w.scrollTop/48)))},{passive:true})});
  o.onclick=e=>{const t=e.target.dataset&&e.target.dataset.t;if(t==="ok"){T.secs=Math.max(10,v[0]*3600+v[1]*60+v[2]);o.remove();render()}else if(t==="x"||e.target===o)o.remove()};
};
H.msdone=()=>{const[q,a]=msState();if(a.some(p=>p<0))return;T.msd[q.id]=1;render()};
function exTips(q,cur){
  const me=(window.AFG_EXAMS||[]).find(e=>e.q.includes(q));if(me&&me.subject==="Psychology")return exPsy(q,cur);if(!me||me.subject!=="Geography")return{};
  const find=t=>(window.AFG_TOPICS||[]).find(x=>x[0].test(t)),h=find(q.q);if(!h)return{};
  const yrs=[...new Set((window.AFG_EXAMS||[]).filter(e=>e.subject==="Geography"&&e.q.some(z=>find(z.q)===h)).map(e=>e.year))].filter(y=>y!==cur).sort();
  return{trick:{en:[h[1]]},trap:{en:[h[2]]},more:{en:h[3]||[]},conn:{en:yrs.length?["📅 This topic is also asked in: "+yrs.join(" · ")]:[]}}}
/* Psychology: "Comes again" lists the other papers that ask the same topic (trick and trap come from the exam file) */
function exPsy(q,cur){
  const txt=z=>[z.q,z.o&&z.t!=="open"?z.o[z.a]:"",...(z.A||[])].join(" "),T2=window.AFG_PSY_TOPICS||[],has=z=>T2.filter(r=>r.test(txt(z))),h=has(q);if(!h.length)return{};
  const yrs=[...new Set((window.AFG_EXAMS||[]).filter(e=>e.subject==="Psychology"&&e.year!==cur&&e.q.some(z=>has(z).some(r=>h.includes(r)))).map(e=>e.year))].sort();
  return{conn:{en:yrs.length?["📅 This topic is also asked in: "+yrs.join(" · ")]:[]}}}
/* the page behind the open question panel must not scroll */
["wheel","touchmove"].forEach(n=>addEventListener(n,v=>{if(!document.querySelector("#qgp.on"))return;const p=v.target.closest&&v.target.closest("#qgp");if(!p||p.scrollHeight<=p.clientHeight)v.preventDefault()},{passive:false}));
/* five boxes on every question: Answer, Explanation/Solution, Trick, Trap, Comes again */
const _qxR=qxReveal;
qxReveal=(q,st)=>{
  if(!EXAM_ON)return _qxR(q,st);
  const ms=q.type==="mset";
  if(ms&&T.phase!=="review"&&T.mode==="practice"&&!T.msd[q.id])return "";
  const t=k=>q[k]&&q[k].en&&q[k].en.join(" "),b=(c,h,x)=>`<div class="dx ${c}"><b>${h}</b><br>${x}</div>`;
  const has=!ms&&q.options&&q.answer!==undefined,why=(q.x&&q.x.en||[]).map(qxT).join(" ");
  const ans=ms?q.A.map((a,i)=>`${i+1}. ${qxT(a)} → ${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[q.ans[i]]}. ${qxT(q.B[q.ans[i]])}`).join("<br>"):has?(q.type==="tf"?"":"ABCD"[q.answer]+". ")+qxT(q.options[q.answer]):why;
  const long=q.exp?qxT(q.exp):ms?q.whys.map((w,i)=>(i+1)+". "+qxT(w)).join("<br>"):why;
  const sol=q.steps?q.steps.map((s,i)=>"Step "+(i+1)+": "+qxT(s)).join("<br>"):"";
  const math=q.subject==="Math"||q.subject==="Physics"||!!q.steps;
  const mine=has&&st.p>=0?`<div class="qv ${st.p===q.answer?"ok":"bad"}"><b>${qxL(st.p===q.answer?"right":"wrong")}</b></div>`:"";
  const again=[t("conn")||"First time in the papers added so far.",...(q.more&&q.more.en||[])].map(qxT).join("<br>• ");
  return `<section class="qx qdrop" aria-live="polite">${mine}${b("d0","📌 Answer",ans)}${b("de",math?"🧮 Solution":"📖 Explanation",[long,sol].filter(Boolean).join("<br>"))}${t("trick")?b("d1","🧠 Trick",qxT(t("trick"))):""}${t("trap")?b("d2","🚨 Trap","❌ "+qxT(t("trap"))):""}${b("d3","🔁 Comes again","• "+again)}</section>`};
/* if an explanation fails to build, the question still works and the reason is shown */
const _qxSafe=qxReveal;
qxReveal=(q,st)=>{try{return _qxSafe(q,st)}catch(x){console.error(x);const a=q.options&&q.answer!==undefined?q.options[q.answer]:"";return `<section class="qx"><p><b>Answer:</b> ${esc(a)}</p><p>Explanation error: ${esc(x.message)}</p></section>`}};
/* a question may carry its own trick / trap (needed for non-Geography subjects) */
function exOwn(q){const o={};if(q.trick)o.trick={en:[q.trick]};if(q.trap)o.trap={en:[q.trap]};return o}
