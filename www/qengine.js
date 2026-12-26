"use strict";
/* qxT: like esc() but renders $...$ and $$...$$ with KaTeX (offline) */
const qxT=s=>String(s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((p,k)=>{if(k%2){try{return katex.renderToString(p.replace(/^\$+|\$+$/g,""),{displayMode:p.startsWith("$$"),throwOnError:false})}catch(e){return esc(p)}}return esc(p)}).join("");
/* ---------- qengine.js · AFG question engine (reusable: every subject uses these functions) ----------
   qxBody(q,st,A)   the question as the student sees it: MCQ buttons, True/False, or a Show-answer button
   qxReveal(q,st)   the learning area: answer, explanation, model answer, worked solution, learning boxes
   qxPairs(b)       one block of sentences (English only)
   st = {p:null}  not answered   {p:index}  picked an option   {p:-1}  answer was revealed with Show answer */
const QL={given:"Given",find:"Required",pfind:"To prove",rule:"Formula / rule",prule:"Rule / theorem",sub:"Substitution",steps:"Step-by-step calculation",psteps:"Reasoning",final:"Final answer",pfinal:"Conclusion",
 expl:"Explanation",model:"Model answer",sol:"Worked solution",correct:"Correct answer",
 rem:"Answer",trap:"Trap",conn:"Comes again",trick:"Trick",eg:"Example",more:"More to know",
 show:"Show answer",showsol:"Show worked solution",yours:"Your answer",
 right:"Correct!",wrong:"Not quite",revealed:"Answer revealed",
 miss:"Amharic translation is not available yet for this part.",
 draft:"Draft Amharic · needs review by a native speaker",
 none:"No explanation has been added for this question yet."};
const qxL=k=>esc(QL[k]);
const QTYPE={mcq:"Multiple choice",tf:"True / False",short:"Short answer",explain:"Explain · Discuss",calc:"Calculation",proof:"Proof & logic"};
let QX_CUR=null;


/* ----- sentences ----- */
function qxPairs(b,asList){
  if(!b||!b.en||!b.en.length)return "";
  const one=s=>`<p class="qen">${qxT(s)}</p>`;
  const h=b.en.map(s=>asList?`<li class="qp">${one(s)}</li>`:`<div class="qp">${one(s)}</div>`).join("");
  return asList?`<ul class="ql">${h}</ul>`:h}
const qxMath=m=>m&&m.length?m.map(l=>`<code class="mth">${esc(l)}</code>`).join(""):"";
const qxTable=t=>t?`<div class="qtw"><table><tr>${t.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`:"";
const qxBlk=b=>b?qxPairs(b,b.list)+qxMath(b.m)+qxTable(b.table):"";
const qxSec=(k,inner,cls)=>inner?`<div class="qs ${cls||""}"><h5>${qxL(k)}</h5>${inner}</div>`:"";

/* ----- worked solution: given -> required -> rule -> substitution -> steps -> final answer ----- */
function qxSol(s){
  const pr=s.kind==="proof";let h="";
  h+=qxSec("given",qxBlk(s.given));
  h+=qxSec(pr?"pfind":"find",qxBlk(s.find));
  h+=qxSec(pr?"prule":"rule",qxBlk(s.rule));
  h+=qxSec("sub",qxBlk(s.sub));
  if(s.steps&&s.steps.length)h+=qxSec(pr?"psteps":"steps",`<ol class="qst">${s.steps.map(st=>`<li>${st.t?`<b class="qsh">${esc(st.t)}</b>`:""}${qxBlk(st)}</li>`).join("")}</ol>`);
  if(s.pf)h+=qxSec(pr?"psteps":"steps",`<div class="qtw"><table class="pf"><tr><th>#</th><th>Statement</th><th>Reason</th></tr>${s.pf.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</table></div>`);
  h+=qxSec(pr?"pfinal":"final",qxBlk(s.final),"fin");
  return h}

/* ----- the learning area ----- */
const MSL="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function qxMset(q){
  const a=(T.ms&&T.ms[q.id])||[],fb=T.phase==="review"||(T.mode==="practice"&&!!T.msd[q.id]);let sel=T.msel&&T.msel[q.id];if(sel===undefined)sel=q.A.findIndex((_,i)=>!(a[i]>=0));
  const rows=q.A.map((t,i)=>{const p=a[i],has=p>=0,c=has?(fb?(p===q.ans[i]?" ok":" bad"):" sel2"):"";return `<button class="msr${sel===i?" cur":""}" data-a="msrow" data-v="${i}"><b>${i+1}</b><span>${qxT(t)}</span><i class="mslot${c}">${has?`<s class="xfly">${MSL[p]}</s>`:"–"}</i></button>`}).join("");
  const chips=q.B.map((b,k)=>`<button class="msb${a.includes(k)?" used":""}" data-a="mspick" data-v="${k}"><b>${MSL[k]}</b><span>${qxT(b)}</span></button>`).join("");
  const dn=T.phase!=="review"&&T.mode==="practice"&&!T.msd[q.id]?`<button class="btn btn-p" data-a="msdone" style="margin-top:12px;width:100%" ${q.A.every((_,i)=>a[i]>=0)?"":"disabled"}>Done</button>`:"";
  return `<div class="msw"><div class="msc"><h6>Column A</h6>${rows}</div><div class="msc"><h6>Column B</h6>${chips}</div></div>${dn}`}
function qxMsReveal(q){
  const a=(T.ms&&T.ms[q.id])||[],all=T.phase==="review";if(!all&&T.mode==="practice"&&!T.msd[q.id])return "";let h=`<section class="qx qdrop"><div class="qxh"><h4>${qxL("expl")}</h4></div>`;
  q.A.forEach((t,i)=>{const p=a[i],has=p>=0;if(!has&&!all)return;const ok=has&&p===q.ans[i];
    h+=`<div class="msx ${ok?"ok":"bad"}"><h5>${i+1}. ${qxT(t)} → ${MSL[q.ans[i]]}. ${qxT(q.B[q.ans[i]])}</h5>${has&&!ok?`<small>You chose ${MSL[p]}. ${qxT(q.B[p])}</small>`:!has?"<small>Not answered</small>":""}<p>${qxT(q.whys[i])}</p></div>`});
  if(q.src)h+=`<div class="qsrc">📖 ${esc(q.src)}</div>`;
  return h+`</section>`}
function qxReveal(q,st){
  if(q.type==="mset")return qxMsReveal(q);
  QX_CUR=q;const t=q.type,ch=t==="mcq"||t==="tf"||t==="fill"||t==="match",p=st.p;
  let h=`<section class="qx qdrop" aria-live="polite"><div class="qxh"><h4>${qxL("expl")}</h4></div>`;
  if(ch){
    const ok=p===q.answer,lab=String.fromCharCode(65+q.answer)+" · ";
    if(p>=0)h+=`<div class="qv ${ok?"ok":"bad"}"><b>${ok?qxL("right"):qxL("wrong")}</b></div>`;
    else h+=`<div class="qv info"><b>${qxL("revealed")}</b></div>`;
    h+=`<div class="qca"><small>${qxL("correct")}</small><strong>${t==="tf"||t==="fill"||t==="match"?"":esc(lab)}${qxT(q.options[q.answer])}</strong></div>`}
  if(!ch&&q.type==="match"){}
  if(q.no&&q.no.some(Boolean))h+=`<div class="qno"><h5>Why the others are wrong</h5>${q.options.map((o,k)=>k!==q.answer&&q.no[k]?`<p><b>${esc(o)}</b> · ${qxT(q.no[k])}</p>`:"").join("")}</div>`;
  if(q.tip)h+=`<div class="qtip">💡 ${qxT(q.tip)}</div>`;
  if(q.src)h+=`<div class="qsrc">📖 ${esc(q.src)}</div>`;
  if(q.note)h+=`<p class="qnote">${esc(q.note)}</p>`;
  if(q.model)h+=qxSec("model",qxBlk(q.model));
  if(q.sol)h+=`<div class="qsol">${qxSol(q.sol)}</div>`;
  if(q.x)h+=ch?`<div class="qs">${qxBlk(q.x)}</div>`:qxSec("expl",qxBlk(q.x));
  if(!q.x&&!q.model&&!(q.sol&&(q.sol.steps||q.sol.pf||q.sol.given)))h+=`<p class="qnote">${qxL("none")}</p>`;
  [["rem","📌"],["trick","🧠"],["trap","🚧"],["conn","🔁"],["more","📚"],["eg","💡"]].forEach(([k,e])=>{if(q[k]&&q[k].en&&q[k].en.length)h+=`<div class="qbx" data-k="${k}"><h5><span class="qbi" aria-hidden="true">${e}</span>${qxL(k)}</h5>${qxPairs(q[k])}</div>`});
  return h+`</section>`}

/* ----- the question text. A fill-in-the-blank prompt gets its dash replaced by the chosen option (green / red once checked, with an x to change it in a timed test) ----- */
function qxPrompt(q,st,opt){
  opt=opt||{};
  if(q.type==="match"){const p=st.p,has=p!=null&&p>=0&&q.options[p]!==undefined,c=has?(opt.blind?" sel":p===q.answer?" ok":" bad"):"";
    return qxT(q.prompt)+`<span class="xslot${c}">${has?`<span class="xfly">${qxT(q.options[p])}</span>`:"tap a choice"}</span>`}
  if(q.type!=="fill"||!/_{3,}/.test(q.prompt))return qxT(q.prompt);
  const parts=q.prompt.split(/_{3,}/),p=st.p,has=p!=null&&p>=0&&q.options[p]!==undefined;
  let b;
  if(has){const c=opt.blind?" sel":p===q.answer?" ok":" bad";
    b=`<span class="fbl${c}">${esc(q.options[p])}${opt.clear?`<button class="fbx" data-a="fclr" aria-label="Change answer">${I("x",11,3.4)}</button>`:""}</span>`}
  else b=`<span class="fbl"></span>`;
  return esc(parts[0])+b+esc(parts.slice(1).join("___"))}

/* ----- the question itself. A = names of the actions this screen uses; extra = data attributes ----- */
function qxBody(q,st,A,opt){
  opt=opt||{};const ex=opt.attr||"",t=q.type,done=st.p!=null,blind=!!opt.blind;if(t==="short")return (opt.test||T.phase==="review"||T.showWork)?"":`<button class="btn btn-p qsb" data-a="${A.show}" ${ex}>${I("check",16)}Check answer</button>`;
  if(t==="mset")return qxMset(q);
  if(t==="missing")return `<div class="xmiss">⚠ ${qxT(q.note||"This question could not be restored from the original paper.")}</div>`;
  if(t==="match"){const s=st.p!=null&&!blind;return `<div class="xbank">${q.options.map((o,k)=>`<button class="xchip${k===st.p?" used":""}${s&&k===q.answer?" good":""}" data-a="${A.pick}" data-v="${k}" ${ex}>${qxT(o)}</button>`).join("")}</div>`}
  if(t==="mcq"||t==="tf"||t==="fill"){
    const cell=(o,k)=>{let c="",tag="";
      if(done&&!blind){if(k===q.answer){c="good";if(st.p>=0&&st.p!==k)tag=qxL("correct")}else if(k===st.p){c="badd";tag=qxL("yours")}}
      else if(done&&blind&&k===st.p)c="sel";
      const lab=t==="tf"?`<span class="k tfk">${k===0?"✓":"✗"}</span>`:`<span class="k">${String.fromCharCode(65+k)}</span>`;
      return `<button class="opt ${c}" data-a="${A.pick}" data-v="${k}" ${ex} ${done?'aria-disabled="true"':""}>${lab}<span class="qot">${qxT(o)}</span>${tag?`<em class="qtag">${tag}</em>`:""}</button>`};
    const body=q.options.map(cell).join("");
    if(t==="fill"){
      /* fill in the blank: an "Options" button opens the possible answers; once checked the list stays, right one in green */
      const open=!!opt.open;
      if(done)return blind?"":`<div class="fol">${body}</div>`;
      return `<button class="fob${open?" on":""}" data-a="fopt" aria-expanded="${open}">${I("chevD",15,2.8)}<span>Options</span></button>${open?`<div class="fol">${body}</div>`:""}`}
    const act=done?"":(A.show&&!opt.noShow?`<button class="qshow" data-a="${A.show}" ${ex}>${qxL("show")}</button>`:"");
    return body+act}
  if(done)return "";
  return `<button class="btn btn-p qsb" data-a="${A.show}" ${ex}>${I("eye",16)}${qxL(t==="calc"||t==="proof"?"showsol":"show")}</button>`}
