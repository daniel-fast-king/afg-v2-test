"use strict";
/* Plays exam .js files (window.AFG_EXAMS). Types: mc, match, blank, open, missing. Optional: passage, tip, no[] */
(()=>{
let X,mode,i,ans,done,box,open=false;
const find=()=>{const p=cur().params||{},s=SUBJECTS[p.si||0];return(window.AFG_EXAMS||[]).find(e=>e.subject===s.name&&e.type===(p.ty||"final")&&e.year===p.yr)};
const tx=s=>String(s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map((p,k)=>k%2?katex.renderToString(p.replace(/^\$+|\$+$/g,""),{displayMode:p.startsWith("$$"),throwOnError:false}):esc(p).replace(/\n/g,"<br>")).join("");
const has=k=>ans[k]!==undefined&&ans[k]!=="";
const shown=k=>done||(mode==="practice"&&has(k)&&X.q[k].t!=="open")||ans["s"+k];
const gradable=q=>q.t==="mc"||q.t==="match"||q.t==="blank";
function why(q){return `<div class="xwhy">${gradable(q)?`<b>Answer: ${tx(q.o[q.a])}</b>`:"<b>Model answer</b>"}<p>${tx(q.why||"")}</p>${q.tip?`<p class="xtip">💡 ${tx(q.tip)}</p>`:""}</div>`}
function body(q){
  if(q.t==="missing")return `<div class="xmiss">⚠ ${tx(q.why||"This question could not be restored from the original paper.")}</div>`;
  const s=shown(i),a=ans[i];
  if(q.t==="open")return (mode==="test"&&!done?"":`<button class="xghost" data-x="show">Show model answer</button>`)+`<textarea class="xin" placeholder="Write your answer" ${done?"readonly":""}>${esc(a||"")}</textarea>`+(s?why(q):"");
  const cls=k=>s?(k===q.a?" ok":k===a?" bad":""):(k===a?" sel":"");
  if(q.t==="match"||q.t==="blank"){
    const slot=`<button class="xslot${has(i)?cls(a):""}" data-x="clear">${has(i)?`<span class="xfly">${tx(q.o[a])}</span>`:"tap a choice"}</button>`;
    const line=q.t==="blank"&&q.q.includes("___")?tx(q.q).replace("___",slot):tx(q.q)+"<br>"+slot;
    return `<p class="xq">${line}</p><div class="xbank">${q.o.map((o,k)=>`<button class="xchip${k===a?" used":""}${s&&k===q.a?" ok":""}" data-x="pick" data-k="${k}">${tx(o)}</button>`).join("")}</div>`+(s?why(q):"");
  }
  return q.o.map((o,k)=>`<button class="xopt${cls(k)}" data-x="pick" data-k="${k}"><i>${"ABCDEF"[k]}</i><span>${tx(o)}${s&&k!==q.a&&q.no&&q.no[k]?`<small>${tx(q.no[k])}</small>`:""}</span></button>`).join("")+(s?why(q):"");
}
function score(){let n=0,t=0;X.q.forEach((q,k)=>{if(gradable(q)){t++;if(ans[k]===q.a)n++}});return[n,t]}
function draw(top){
  const m=box.querySelector("main"),y=top?0:m?m.scrollTop:0;
  if(i===X.q.length){const[n,t]=score();
    box.innerHTML=`<header><button data-x="close">✕</button><span>Result</span></header><main><h2>${n} / ${t}</h2><p>Written questions are not auto-marked. Tap any number to review.</p><div class="xgrid">${X.q.map((q,k)=>`<button class="${!gradable(q)?"":ans[k]===q.a?"ok":"bad"}" data-x="go" data-k="${k}">${k+1}</button>`).join("")}</div></main><footer><button data-x="back">Back</button><button class="pri" data-x="close">Finish</button></footer>`;return}
  const q=X.q[i],P=q.passage&&(X.passages||{})[q.passage];
  box.innerHTML=`<header><button data-x="close">✕</button><span>${esc(q.s||X.subject)}</span><em>${i+1}/${X.q.length}</em></header><div class="xbar"><b style="width:${(i+1)/X.q.length*100}%"></b></div><main>${P?`<button class="xghost" data-x="read">📖 Read passage</button>`:""}${q.t==="match"||q.t==="blank"||q.t==="missing"?"":`<p class="xq">${tx(q.q)}</p>`}${body(q)}</main><footer><button data-x="back" ${i?"":"disabled"}>Back</button><button class="pri" data-x="next">${i<X.q.length-1?"Next":mode==="test"&&!done?"Submit":"Finish"}</button></footer>`;
  box.querySelector("main").scrollTop=y;
}
function close(pop){if(!open)return;open=false;box.remove();if(!pop){skip=true;history.back()}}
let skip=false;
function start(e,m){X=e;mode=m;i=0;ans={};done=false;open=true;box=document.createElement("div");box.id="xp";document.body.appendChild(box);history.pushState({xp:1},"");draw(true);
  box.addEventListener("input",ev=>{if(ev.target.classList.contains("xin"))ans[i]=ev.target.value});
  box.addEventListener("click",ev=>{const b=ev.target.closest("[data-x]");if(!b)return;const a=b.dataset.x,k=+b.dataset.k,q=X.q[i];
    if(a==="close")return close();
    if(a==="pick"){if(shown(i))return;ans[i]=k;return draw()}
    if(a==="clear"){if(mode==="test"&&!done){delete ans[i];draw()}return}
    if(a==="show"){ans["s"+i]=1;return draw()}
    if(a==="read"){const o=document.createElement("div");o.className="xover";o.innerHTML=`<div><p>${tx(X.passages[q.passage])}</p><button class="pri">Close</button></div>`;o.onclick=v=>{if(v.target===o||v.target.tagName==="BUTTON")o.remove()};return box.appendChild(o)}
    if(a==="go"){i=k;return draw(true)}
    if(a==="back"){i--;return draw(true)}
    if(a==="next"){if(i<X.q.length-1)i++;else if(mode==="test"&&!done){done=true;i=X.q.length}else if(done)i=X.q.length;else return close();draw(true)}
  });
}
addEventListener("popstate",ev=>{if(skip){skip=false;ev.stopImmediatePropagation();return}if(open){ev.stopImmediatePropagation();close(true)}},true);
addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest('[data-a="test"]');if(!b||!b.closest("#exlow"))return;const e=find();if(!e)return;ev.preventDefault();ev.stopImmediatePropagation();start(e,b.classList.contains("exprac")?"practice":"test")},true);
})();
