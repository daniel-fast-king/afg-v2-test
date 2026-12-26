"use strict";
/* ---------- media.js (original name: P4B) · Study Library: Podcast & Video ----------
   Non-subscribers: locked preview that leads to the packages.  Subscribers: Audio / Video workspace + "Add New" popup.
   Requests, statuses and files come ONLY from the backend (api()). Nothing here fabricates media or marks anything Ready.
   The topic picker is the Ask AI picker: same data (SUBJECTS / chapters), same row markup, same select logic (pkRowsHtml, pkChapSet, pkSecSet in ai.js). */

const MD_API=String(AFG_SYNC_API||"").replace(/\/+$/,""),MD_AB={};
/* media requests go to the telegram-bot function with the login token */
async function mdApi(path,o){
  const c=/\/media\/requests\/([^/]+)\/(cancel|retry)/.exec(path),op=c?c[2]:o&&o.method==="POST"?"create":"list";
  let r;try{r=await afgApi("media",{op,id:c?decodeURIComponent(c[1]):undefined,body:o&&o.body})}catch(e){throw Object.assign(new Error("network"),{code:"network"})}
  if(!r.ok)throw Object.assign(new Error("api"),{code:r.j&&r.j.error||"error"});return r.j}
const MD={tab:"audio",items:[],loaded:false,loading:false,err:"",modal:null,player:null,busy:false,rid:"",busyIds:{},sig:"",info:null,bodySig:""};
const MD_QKEY="afg_md_queue";
function mdQLoad(){try{const a=JSON.parse(localStorage.getItem(MD_QKEY)||"[]");return Array.isArray(a)?a.filter(x=>x&&x.id&&x.local):[]}catch(e){return[]}}
function mdQSave(){try{localStorage.setItem(MD_QKEY,JSON.stringify(MD.items.filter(i=>i.local).map(i=>i.test?Object.assign({},i,{media_url:"",download_url:"",making:false}):i)))}catch(e){}}
MD.items=mdQLoad();MD.items.forEach(i=>{if(i.test&&i.status==="ready")i.status="processing";i.making=false}); /* test files live in memory: rebuilt after a reload */
const MD_POD_D={deep:"A lively two-host discussion that unpacks and connects ideas and sources.",brief:"A short overview of the most important concepts.",critique:"An expert-style review with constructive feedback.",debate:"Two hosts explore different perspectives."};
const MD_VID_D={short:["9:16","Vertical video for short learning content."],explainer:["16:9","Horizontal video for longer, more detailed explanations."]};
const MD_PLAY='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',MD_PAUSE='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',MD_SEARCH='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',MD_FS='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
const mdFmtName=(type,id)=>{const f=(type==="audio"?PK_PODCASTS:PK_VIDEOS).find(x=>x.id===id);return f?f.name:(id||"")};
const mdUrl=u=>/^(https:\/\/|\/|blob:)/.test(u||"")?u:"";
const mdDur=s=>{s=Math.round(+s||0);return s?Math.floor(s/60)+":"+String(s%60).padStart(2,"0"):""};
const mdTime=x=>{x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+":"+String(x%60).padStart(2,"0")};

/* ---------- data ---------- */
async function mdLoad(){
 if(!MD_API){MD.loaded=true;return}
 if(MD.loading)return;MD.loading=true;
 try{const j=await mdApi("/media/requests"),srv=Array.isArray(j.items)?j.items:[],prev={};MD.items.forEach(i=>{prev[i.id]=i.status});
  const q=MD.items.filter(i=>(i.local||i.offline)&&!srv.some(s=>s.id===i.id||s.client_request_id===i.id)),it=srv.concat(q),sig=JSON.stringify(it),ch=sig!==MD.sig||MD.err;
  srv.forEach(s=>{});
  MD.sig=sig;MD.items=it;MD.err="";MD.loaded=true;MD.loading=false;mdQSave();if(ch){mdScreen();if(MD.info)mdRender()}
  if(q.length)mdFlush()}
 catch(e){MD.err=e.code||"error";MD.loading=false;MD.loaded=true;mdScreen()}}
/* send requests that were created while the server was not reachable */
async function mdFlush(){
 if(!MD_API||MD.flushing)return;MD.flushing=true;
 for(const it of MD.items.filter(i=>i.local&&i.body)){
  try{const j=await mdApi("/media/requests",{method:"POST",body:it.body}),r=j.request||j.item;
   if(r&&r.id){if(!r.status)r.status="pending";const k=MD.items.findIndex(x=>x.id===it.id);if(k>=0)MD.items[k]=r}}
  catch(e){break}}
 MD.flushing=false;MD.sig=JSON.stringify(MD.items);mdQSave();mdScreen();if(MD.info)mdRender()}
function mdScreen(){if(cur().name==="library"&&cur().params.k==="pod"&&!MD.modal&&!MD.player){if(document.getElementById("mdswap"))mdPatch(false);else render()}}
function mdEnter(){if(!SUB.ready&&!SUB.loading)subLoad();if(mdEntitled()&&!MD.loaded&&!MD.loading)mdLoad()}
setInterval(()=>{if(MD_API&&mdEntitled()&&!document.hidden&&cur().name==="library"&&cur().params.k==="pod"&&MD.items.some(i=>i.status==="pending"||i.status==="processing"))mdLoad()},15000);

/* ---------- Library view ---------- */
function mdView(){
 setTimeout(mdEnter,0);
 if(MD_API&&!SUB.ready)return `<div class="mdld">${I("refresh",16)}<span>Checking your subscription…</span></div>`;
 return subBanner()+vipBanner()+(mdEntitled()?mdWork():mdPreview())}

/* non-subscriber: attractive locked preview. Every tap goes to the packages. */
function mdPreview(){
 const bars=[.4,.7,.5,.9,.6,.8,.35,.65,.95,.5,.75,.4].map(h=>`<i style="--h:${h}"></i>`).join("");
 return `<section class="mdp"><div class="mdph"><span class="mdbadge">${I("crown",11,2.6)}PREMIUM</span><h2 class="disp">Podcast &amp; Video</h2><p class="mut">Turn your study topics into audio and video lessons.</p></div>
${SUB.err&&MD_API?`<div class="sbn"><span>${I("info",16,2.4)}</span><div><b>Could not verify your subscription</b><p>Check your connection. <button class="mdlink" data-a="subcheck">Try again</button></p></div></div>`:""}
<div class="mdpc2"><button class="mdpv au" data-a="mdsample" data-v="audio" aria-label="Play a free audio sample"><span class="mdpt1"><span class="mdpi">${I("head",18)}</span><span class="mdpl mdfree">${I("play",10,2.6)}Free sample</span></span><span class="mdviz"><span class="mdwv">${bars}</span></span><span class="mdtx"><b>Audio</b><small>Tap to hear a free sample</small></span></button>
<button class="mdpv vi" data-a="mdsample" data-v="video" aria-label="Play a free video sample"><span class="mdpt1"><span class="mdpi">${I("play",16)}</span><span class="mdpl mdfree">${I("play",10,2.6)}Free sample</span></span><span class="mdviz"><span class="mdfr"><span>${I("play",13)}</span></span><span class="mdvl"><i></i><i></i></span></span><span class="mdtx"><b>Video</b><small>Tap to watch a free sample</small></span></button></div>
<button class="mdlk" data-a="mdlock"><span class="mdlki">${I("lock",18)}</span><div class="f1"><b>Make your own lessons</b><p>Subscribe to turn your own study topics into audio and video.</p></div><span class="mdlka">${I("chevR",16)}</span></button></section>`}

/* subscriber workspace */
function mdItemsFor(T){return MD.items.filter(i=>i.type===T).slice().sort((a,b)=>String(b.created_at||"").localeCompare(String(a.created_at||"")))}
function mdBodyHtml(){
 const T=MD.tab,items=mdItemsFor(T);let body;
 if(!MD_API&&!vipActive())body=`<div class="mdem">${I("info",20)}<b>Media service not connected</b><p class="mut">AFG cannot create or load audio and video until the backend is connected.</p></div>`;
 else if(MD_API&&(!MD.loaded||(MD.loading&&!MD.items.length)))body=`<div class="mdld">${I("refresh",16)}<span>Loading your ${T}…</span></div>`;
 else if(MD.err&&!MD.items.length)body=`<div class="mdem">${I("info",20)}<b>Could not load your ${T}</b><p class="mut">Check your connection.</p><button class="btn btn-o mdsm" data-a="mdreload">Try again</button></div>`;
 else if(!items.length)body=`<div class="mdem">${I(T==="audio"?"head":"play",22)}<b>No ${T} yet</b><p class="mut">Tap <b>+ Add New</b> to turn topics into ${T}.</p></div>`;
 else body=`<div class="mdls">${items.map(mdCard).join("")}</div>`;
 return body}
function mdWork(){
 const T=MD.tab,p=mdPkg(),cnt=t=>MD.items.filter(i=>i.type===t).length;
 return `<div class="mdseg" role="tablist" aria-label="Media type"><button role="tab" aria-selected="${T==="audio"}" class="${T==="audio"?"on":""}" data-a="mdtab" data-v="audio">${I("head",15)}<span>Audio</span><i data-n="audio">${cnt("audio")}</i></button><button role="tab" aria-selected="${T==="video"}" class="${T==="video"?"on":""}" data-a="mdtab" data-v="video">${I("play",15)}<span>Video</span><i data-n="video">${cnt("video")}</i></button></div>
<div class="mdbar"><span class="mdplan">${I("crown",12,2.4)}${esc(p.name)}</span><button class="mdadd" data-a="mdnew">${I("plus",15,2.8)}Add New</button></div><div id="mdswap" class="mdswap">${mdBodyHtml()}</div>`}
/* in-place update: only the tab state, the counts and the list change; the page, header and popups stay untouched */
function mdPatch(tabChanged){
 const sw=document.getElementById("mdswap");if(!sw||!mdEntitled()){render();return}
 document.querySelectorAll(".mdseg button").forEach(b=>{const on=b.dataset.v===MD.tab;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
 document.querySelectorAll(".mdseg i[data-n]").forEach(i=>{i.textContent=MD.items.filter(x=>x.type===i.dataset.n).length});
 const h=mdBodyHtml();if(h===MD.bodySig&&!tabChanged)return;MD.bodySig=h;
 sw.innerHTML=h}

const MD_ST={pending:["Pending","Awaiting confirmation from the server."],processing:["Processing","Your {k} is being prepared…"],ready:["Ready","Your media is ready."],failed:["Failed","Your request could not be completed."]};
function mdStat(it){const st=["pending","processing","ready","failed"].includes(it.status)?it.status:"pending",ok=st==="ready"&&!!mdUrl(it.media_url);return{st,ok,eff:st==="ready"&&!ok?"processing":st}}
function mdTitle(it){const au=it.type==="audio",L=Array.isArray(it.topic_labels)?it.topic_labels.filter(Boolean):[],f=mdFmtName(it.type,it.format);
 const base=L.length?String(L[0]).split(" · ")[0].trim()+(L.length>1?" +"+(L.length-1):""):(it.title||(au?"Audio":"Video"));
 return f&&!base.includes(f)?base+" — "+f:base}
function shortLabel0(x){x=String(x||"");const p=x.split("|");return p[p.length-1].trim()||x}
function mdCard(it){
 const au=it.type==="audio",kind=au?"audio":"video",{st,ok,eff}=mdStat(it),url=mdUrl(it.media_url),dl=ok?mdUrl(it.download_url||it.media_url):"",art=mdUrl(au?it.artwork_url:it.thumbnail_url),ttl=mdTitle(it);
 const meta=[mdFmtName(it.type,it.format),it.language,au&&it.length&&it.length!=="Default"?it.length:"",!au&&it.format==="short"?"9:16":!au?"16:9":"",mdDur(it.duration_sec)].filter(Boolean);
 const msg=ok&&it.test?"Ready — test file.":st==="failed"?(it.error?String(it.error):MD_ST.failed[1]):ok?MD_ST.ready[1]:(MD_ST[eff][0]+" — "+MD_ST[eff][1].replace("{k}",kind));
 const act=ok?mdDlBtn(it):st==="failed"?`<button class="mdrt" data-a="mdretry" data-v="${esc(it.id)}">${I("refresh",13,2.6)}Retry</button>`:`<span class="mdsp2" aria-hidden="true"></span><button class="mdstop" data-a="mdstop" data-v="${esc(it.id)}" aria-label="Stop request">${I("stop",14,2)}</button>`;
 return `<article class="mdc ${au?"au":"vi"}${st==="failed"?" bad":""}" role="button" tabindex="0" data-a="mdcard" data-v="${esc(it.id)}" aria-label="${esc(ttl)}. ${esc(msg)}"><div class="mdart${au?"":" v"}">${art?`<img src="${esc(art)}" alt="" loading="lazy">`:I(au?"head":"play",20)}</div><div class="f1 mdi"><b class="mdt2">${esc(ttl)}</b><div class="mdmeta">${meta.map(m=>`<span>${esc(m)}</span>`).join("")}</div></div><div class="mdact">${act}</div></article>`}

/* ---------- request info popup (Pending / Processing / Failed): small, centred, never overflows ---------- */
function mdInfoHtml(it){
 const au=it.type==="audio",{st,ok,eff}=mdStat(it),T=Array.isArray(it.topic_labels)&&it.topic_labels.length?it.topic_labels:(Array.isArray(it.topics)?it.topics.map(x=>typeof x==="string"?label(x):String(x)):[]);
 const rows=[["Format",mdFmtName(it.type,it.format)],["Language",it.language],au?["Length",it.length&&it.length!=="Default"?it.length:"Default"]:["Aspect",it.format==="short"?"9:16":"16:9"]].filter(r=>r[1]);
 const state=st==="failed"?"FAILED":(ok?"READY":eff.toUpperCase()),dots=st==="failed"||ok?"":"...";
 return `<div class="mdscr ctr" data-a="mdinfobg"><div class="mdif" role="dialog" aria-modal="true" aria-label="Request details">
<div class="mdih"><span class="mdart${au?"":" v"} sm">${I(au?"head":"play",16)}</span><div class="f1"><b class="mdit">${esc(mdTitle(it))}</b><small>${au?"Audio":"Video"} · ${esc(mdFmtName(it.type,it.format)||"—")}</small></div></div>
<div class="mdib2"><h5>Selected sources</h5><ul class="mdsrc">${T.length?T.map(x=>`<li>${esc(shortLabel0(x))}</li>`).join(""):`<li>—</li>`}</ul>
<h5>Customization</h5><dl class="mdcs">${rows.map(r=>`<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>${st==="failed"?`<p class="mdfe">${esc(it.error?String(it.error):MD_ST.failed[1])}</p>`:""}</div>
<div class="mdif2"><div class="mdpg s-${ok?"ready":eff}">${st==="failed"||ok?"":`<span class="mdsp2" aria-hidden="true"></span>`}<b>PROGRESS: ${state}${dots}</b></div><div class="mdbt">${st!=="failed"&&!ok?`<button class="btn btn-o mdsm mdstopb" data-a="mdstop" data-v="${esc(it.id)}">${I("stop",13,2)}Stop</button>`:""}${st==="failed"?`<button class="btn btn-o mdsm" data-a="mdretry" data-v="${esc(it.id)}">${I("refresh",13,2.6)}Retry</button>`:""}<button class="btn btn-a mdsm" data-a="mdinfoclose">Close</button></div></div></div></div>`}
function mdInfoOpen(id){MD.info={id};mdRender();syncBack()}
function mdInfoClose(){MD.info=null;mdRender();syncBack()}

/* ---------- Add New popup ---------- */
function mdDef(type){const e=pkEnt(mdPkg()),al=type==="audio"?e.pod:e.vid,f=(type==="audio"?PK_PODCASTS:PK_VIDEOS).find(x=>al.includes(x.id));return{fmt:f?f.id:"",lang:e.lang[0]||"",len:e.len.includes("Default")?"Default":(e.len[0]||"")}}
function mdOpenNew(){
 if(!mdEntitled()){go("plans",{});return}
 const type=MD.tab,d=mdDef(type);MD.rid=newRid();MD.busy=false;
 MD.modal={type,step:"source",pk:{draft:[],lv:[]},q:"",fmt:d.fmt,lang:d.lang,len:d.len,msg:"",err:""};mdRender(true);syncBack()}
function mdCloseModal(){MD.modal=null;mdRender();syncBack()}
function mdRender(reset){
 if(MD.modal&&!mdEntitled()){MD.modal=null;MD.busy=false;syncBack()}
 const L=$("#mdlayer"),m=MD.modal;if(!L)return;if(!m){if(MD.info){const it=MD.items.find(x=>x.id===MD.info.id);if(it&&!(mdStat(it).ok)){const b0=L.querySelector(".mdsrc"),sy0=b0?b0.scrollTop:0,h=mdInfoHtml(it);if(L.dataset.h!==h){L.innerHTML=h;L.dataset.h=h;const b1=L.querySelector(".mdsrc");if(b1)b1.scrollTop=sy0}L.dataset.step="info";return}MD.info=null;syncBack()}L.innerHTML="";L.dataset.step="";L.dataset.h="";L.dataset.type="";return}
 const old=$("#mdbody"),sy=old&&!reset&&L.dataset.step===m.step?old.scrollTop:0;
 const ex=L.querySelector(".mdm");
 if(ex&&L.dataset.type===m.type&&!MD.info){ /* patch in place: the popup shell never re-mounts, so nothing blinks */
  const t=document.createElement("div");t.innerHTML=mdModalHtml(m);
  const nb=t.querySelector("#mdbody"),nf=t.querySelector(".mdmf"),nt=t.querySelector(".mdmt"),ob=$("#mdbody"),of=ex.querySelector(".mdmf"),ot=ex.querySelector(".mdmt");
  if(nb&&ob&&nf&&of&&nt&&ot){ob.innerHTML=nb.innerHTML;of.innerHTML=nf.innerHTML;ot.innerHTML=nt.innerHTML;L.dataset.step=m.step;ob.scrollTop=sy;return}}
 L.innerHTML=mdModalHtml(m);L.dataset.step=m.step;L.dataset.type=m.type;L.dataset.h="";const b=$("#mdbody");if(b)b.scrollTop=sy}
function mdModalHtml(m){
 const au=m.type==="audio",K=au?"Audio":"Video",src=m.step==="source",n=m.pk.draft.length;
 const can=n>0&&!MD.busy&&mdAllowed(m.type,m.fmt,m.lang,m.len);
 return `<div class="mdscr" data-a="mdscrim"><div class="mdm" role="dialog" aria-modal="true" aria-label="New ${K.toLowerCase()}">
<div class="mdmh"><b class="disp">New ${K.toLowerCase()}</b><button class="aib" data-a="mdclose" aria-label="Close">${I("x",16)}</button></div>
<div class="mdmt" role="tablist"><button role="tab" aria-selected="${src}" class="${src?"on":""}" data-a="mdstep" data-v="source">${K} Source</button><button role="tab" aria-selected="${!src}" class="${src?"":"on"}" data-a="mdstep" data-v="customize">${K} Customize</button></div>
<div class="mdmb" id="mdbody">${src?mdSource(m):mdCustom(m)}</div>
<div class="mdmf">${src?`<button class="btn btn-a" data-a="mdstep" data-v="customize"${n?"":" disabled"}>Continue to Customize${n?` · ${n} selected`:""}</button>`:`<button class="btn btn-o mdfb" data-a="mdstep" data-v="source">${I("chevL",15,2.6)}Back</button><button class="btn btn-a" data-a="mdsubmit"${can?"":" disabled"}>${MD.busy?"Creating…":`Create ${K.toLowerCase()}`}</button>`}</div></div></div>`}

/* SOURCE: the Ask AI picker, plus selected chips and a search box */
function mdSource(m){
 const au=m.type==="audio",pk=m.pk,cur0=pk.lv[0],ch=pk.lv[1]?chapters(cur0).find(z=>z.n===pk.lv[1]):null;
 const chips=pk.draft.map(k=>`<button class="mdchip" data-a="mprm" data-v="${esc(k)}" aria-label="Remove ${esc(label(k))}"><span class="trunc">${esc(shortLabel(k))}</span>${I("x",11,3)}</button>`).join("");
 const crumb=!m.q&&cur0?`<div class="row gap2 mdcr"><button class="aib" data-a="mpback" aria-label="Back">${I("chevL",16)}</button><b class="trunc">${esc(ch?`${cur0} › Ch${ch.n} · ${ch.t}`:cur0)}</b></div>`:"";
 return `<div class="mdsel">${chips||`<p class="mut">Pick the topics you want to turn into ${au?"audio":"video"}.</p>`}</div>
<label class="mdsr">${MD_SEARCH}<input id="mdq" type="search" placeholder="Search subjects, chapters, topics" autocomplete="off" value="${esc(m.q)}"></label>${crumb}<div id="mdlist">${mdRows(m)}</div>`}
function mdRows(m){return m.q.trim()?mdSearchRows(m):pkRowsHtml(m.pk,"mp")}
function mdSearchRows(m){
 const q=m.q.trim().toLowerCase();let h="";
 SUBJECTS.forEach(z=>chapters(z.name).forEach(c=>{
  const ct=(z.name+" ch"+c.n+" "+c.t).toLowerCase().includes(q),secs=c.s.map((s,i)=>[s,i]).filter(x=>(c.n+"."+(x[1]+1)+" "+x[0]).toLowerCase().includes(q));
  if(!ct&&!secs.length)return;
  h+=`<div class="pkr"><button class="row gap3 f1" style="text-align:left" data-a="mpqc" data-v="${esc(z.name)}|${c.n}">${pkTick(chapStateT(m.pk,z.name,c))}<div class="f1"><b>${esc(z.name)} · Ch${c.n} ${esc(c.t)}</b><small>Whole chapter</small></div></button></div>`;
  secs.forEach(x=>{const on=m.pk.draft.includes(z.name+"|"+c.n)||m.pk.draft.includes(z.name+"|"+c.n+"."+(x[1]+1));h+=`<button class="pkr mdsb" data-a="mpqs" data-v="${esc(z.name)}|${c.n}|${x[1]}">${pkTick(on?2:0)}<div class="f1"><b>${c.n}.${x[1]+1} ${esc(x[0])}</b></div></button>`})}));
 return h||`<p class="mut" style="padding:14px 4px;font-size:.78rem">No topic matches “${esc(m.q)}”.</p>`}

/* CUSTOMIZE: audio and video get different option sets. Options outside the package are blurred, locked and never selectable. */
function mdCustom(m){
 const au=m.type==="audio",p=mdPkg(),e=pkEnt(p),fmts=au?PK_PODCASTS:PK_VIDEOS,al=au?e.pod:e.vid;
 const opt=(kind,val,title,desc,ok,sel,shape)=>{
  const inner=`${shape?`<i class="mdar ${shape}"></i>`:""}<b>${esc(title)}</b>${desc?`<small>${esc(desc)}</small>`:""}`;
  return ok?`<button class="mdo${sel?" on":""}" role="radio" aria-checked="${sel}" data-a="mdset" data-v="${kind}:${esc(val)}">${inner}${sel?`<span class="mdck">${I("check",11,3.4)}</span>`:""}</button>`
   :`<div class="mdo nlk" role="radio" aria-checked="false" aria-disabled="true" data-a="mdlocked" data-v="${esc(title)}"><div class="mdob" aria-hidden="true">${inner}</div><span class="mdlkb">${I("lock",13,2.6)}<em>Not in ${esc(p.name)}</em></span><span class="sr">${esc(title)}, not included in your package</span></div>`};
 const fmt=fmts.map(f=>opt("fmt",f.id,f.name,au?MD_POD_D[f.id]:MD_VID_D[f.id][1],al.includes(f.id),m.fmt===f.id,au?"":(MD_VID_D[f.id][0]==="9:16"?"vp":"hz"))).join("");
 const lang=MD_LANGS_ALL.map(l=>opt("lang",l,l,"",e.lang.includes(l),m.lang===l)).join("");
 const len=MD_LENS_ALL.map(l=>opt("len",l,l,"",e.len.includes(l),m.len===l)).join("");
 const n=m.pk.draft.length;
 return `<h4 class="mdh4">${au?"Podcast format":"Video format"}</h4><div class="mdg ${au?"g2":"g1"}" role="radiogroup" aria-label="Format">${fmt}</div>
${al.length?"":`<p class="mdnote">${au?"Audio":"Video"} is not included in your ${esc(p.name)} package.</p>`}
<h4 class="mdh4">Language</h4><div class="mdg g2" role="radiogroup" aria-label="Language">${lang}</div>
${au?`<h4 class="mdh4">Audio length</h4><div class="mdg g3" role="radiogroup" aria-label="Audio length">${len}</div>`:""}
${m.msg?`<div class="mdnote">${esc(m.msg)} <button class="mdlink" data-a="mdplans">View packages</button></div>`:""}
${m.err?`<div class="mdnote bad">${esc(m.err)}</div>`:""}
<p class="mdsum">${n?`${n} topic${n>1?"s":""}`:"<b>No topic yet</b> · go back to Source"} · ${esc(mdFmtName(m.type,m.fmt)||"—")} · ${esc(m.lang||"—")}${au?" · "+esc(m.len||"—"):""}</p>`}

async function mdSubmit(){
 const m=MD.modal;if(!m||MD.busy)return;
 if(!mdEntitled()){mdCloseModal();go("plans",{});return}
 const au=m.type==="audio";
 if(!m.pk.draft.length){m.err="Choose at least one topic in Source.";mdRender();return}
 if(!mdAllowed(m.type,m.fmt,m.lang,m.len)){m.err="That option is not included in your package.";mdRender();return}
 const body={client_request_id:MD.rid,type:m.type,package_id:SUB.entitled?SUB.pkgId:VIPT_PKG.id,topics:m.pk.draft.slice(),topic_labels:m.pk.draft.map(label),format:m.fmt,language:m.lang};
 if(au)body.length=m.len;else body.aspect=m.fmt==="short"?"9:16":"16:9";
 const done=r=>{if(!MD.items.some(x=>x.id===r.id))MD.items.unshift(r);MD.sig=JSON.stringify(MD.items);MD.tab=m.type;MD.busy=false;MD.modal=null;MD.loaded=true;MD.err="";mdQSave();mdRender();syncBack();
  if(cur().name==="library"&&cur().params.k==="pod")mdScreen();;};
 /* no server connected yet: keep the request as Pending on this device; it is sent (and only the server can mark it Ready) once the server is reachable */
 if(!MD_API){done({id:MD.rid,local:true,status:"pending",type:m.type,format:m.fmt,language:m.lang,length:au?m.len:"",topics:body.topics,topic_labels:body.topic_labels,created_at:new Date().toISOString(),body});return}
 MD.busy=true;m.err="";mdRender();
 try{const j=await mdApi("/media/requests",{method:"POST",body}),r=j.request||j.item;if(!r||!r.id)throw Object.assign(new Error("bad"),{code:"bad_response"});
  if(!r.status)r.status="pending";done(r)}
 catch(e){MD.busy=false;
  if(e.code==="network"){done({id:MD.rid,local:true,status:"pending",type:m.type,format:m.fmt,language:m.lang,length:au?m.len:"",topics:body.topics,topic_labels:body.topic_labels,created_at:new Date().toISOString(),body});return}
  const t={not_connected:"The media service is not connected yet. Nothing was created.",not_entitled:"Your package does not include this option.",ai_limit:"Limit reached."}[e.code];
  if(MD.modal===m){m.err=t||"Could not create the request. Nothing was created. Try again.";mdRender()}}}
async function mdRetry(id){
 if(MD.busyIds[id])return;MD.busyIds[id]=1;
 try{const j=await mdApi("/media/requests/"+encodeURIComponent(id)+"/retry",{method:"POST",body:{}}),r=j.request||j.item,i=MD.items.findIndex(x=>x.id===id);if(r&&i>=0)MD.items[i]=r;else if(i>=0)MD.items[i].status="pending"}
 catch(e){toast("Could not retry. Try again.","er")}
 delete MD.busyIds[id];if(cur().name==="library")mdScreen();if(MD.info)mdRender()}

/* ---------- offline saving (Download = copy the file from the server into the app, like the PDFs) ----------
   idle -> download button · downloading -> spinner · saved -> Play button + Delete. A file must be saved before it opens. */
MD.dl={};MD.blobs={};MD.delArm="";
let MDB_P=null;
const mdIdb=()=>MDB_P||(MDB_P=new Promise((res,rej)=>{try{const r=indexedDB.open("afg_media",1);r.onupgradeneeded=()=>r.result.createObjectStore("files",{keyPath:"id"});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}));
const mdIdbOp=(mode,fn)=>mdIdb().then(db=>new Promise((res,rej)=>{const tx=db.transaction("files",mode),rq=fn(tx.objectStore("files"));tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=()=>rej(tx.error)}));
const mdSrc=it=>MD.blobs[it.id]||mdUrl(it.media_url);
const mdSaved=it=>MD.dl[it.id]==="saved";
const mdMeta=it=>{const o=Object.assign({},it);["media_url","download_url","body","local","making","offline"].forEach(k=>delete o[k]);return o};
function mdSavedInit(){mdIdbOp("readonly",s=>s.getAll()).then(recs=>{(recs||[]).forEach(r=>{
 MD.blobs[r.id]=URL.createObjectURL(r.blob);MD.dl[r.id]="saved";const x=MD.items.find(i=>i.id===r.id);
 if(x){if(x.local){x.status="ready";x.test=true;x.making=false;x.media_url=MD.blobs[r.id]}}
 else MD.items.push(Object.assign({},r.meta,{status:"ready",offline:true,media_url:MD.blobs[r.id]}))});
 MD.sig="";mdDlRefresh()}).catch(()=>{})}
mdSavedInit();
async function mdSave(id){
 const it=MD.items.find(x=>x.id===id);if(!it||!mdStat(it).ok||MD.dl[id]==="downloading"||MD.dl[id]==="saved")return;
 const u=it.download_url||it.media_url;if(!navigator.onLine&&!/^blob:/.test(u||"")){netNeed("download");return}
 MD.dl[id]="downloading";mdDlRefresh();
 try{const ac=MD_AB[id]=new AbortController();
  const r=await fetch(MD_API,{method:"POST",signal:ac.signal,headers:{"Content-Type":"application/json",Authorization:"Bearer "+afgToken()},body:JSON.stringify({action:"media",op:"file",id})});if(!r.ok)throw new Error("http");const blob=await r.blob();
  await mdIdbOp("readwrite",s=>s.put({id,blob,meta:mdMeta(it),size:blob.size}));
  MD.blobs[id]=URL.createObjectURL(blob);MD.dl[id]="saved"}
 catch(e){MD.dl[id]="idle";if(e.name!=="AbortError")toast("Could not download. Try again.","er")}
 mdDlRefresh()}
function mdDelete(id){
 if(MD.delArm!==id){MD.delArm=id;toast("Tap delete again to remove it from this phone");setTimeout(()=>{if(MD.delArm===id)MD.delArm=""},3500);return}
 MD.delArm="";const it=MD.items.find(x=>x.id===id);
 mdIdbOp("readwrite",s=>s.delete(id)).catch(()=>{});
 if(MD.player&&MD.player.id===id)mdPlayerClose();
 if(MD.blobs[id]&&!(it&&it.local)){try{URL.revokeObjectURL(MD.blobs[id])}catch(e){}}
 delete MD.blobs[id];MD.dl[id]="idle";
 if(it&&it.offline){MD.items=MD.items.filter(x=>x.id!==id)}
 MD.sig=JSON.stringify(MD.items);mdDlRefresh()}
function mdDlRefresh(){MD.bodySig="";
 if(!MD.player){mdScreen();return}
 const it=MD.items.find(x=>x.id===MD.player.id);if(!it)return;
 const mh=$("#mdmore");if(mh)mh.innerHTML=mdMoreHtml(it.id);const q=$("#mdqhost");if(q&&MD.pq)q.innerHTML=mdQueueHtml(it.id)}
/* the card's right-hand button, same look as the PDF rows */
function mdDlBtn(it,full){
 const st=MD.dl[it.id]||"idle";
 if(st==="saved")return `<button class="cb ok" data-a="mdplay" data-v="${esc(it.id)}" aria-label="Play">${I("play",13)}</button>${full===false?"":`<button class="cb${MD.delArm===it.id?" arm":""}" data-a="mddel" data-v="${esc(it.id)}" aria-label="Delete">${I("trash",14)}</button>`}`;
 if(st==="downloading")return `<span class="cb mdfall"><i>${I("down",15)}</i></span><button class="cb mdpop" data-a="mdabort" data-v="${esc(it.id)}" aria-label="Cancel download">✕</button>`;
 return `<button class="cb" data-a="mddl" data-v="${esc(it.id)}" aria-label="Download">${I("down",15)}</button>`}

/* ---------- players ----------
   AUDIO: full "now playing" page (teal / orange glow, spinning record, colourful waveform). The list button (top right) shows all audio.
   VIDEO: portrait = video on top, name + description under it, then your other videos. Fullscreen = landscape player with extra controls. */
const MD_S=(p,w,h,x)=>`<svg viewBox="0 0 24 24" width="${w}" height="${h||w}" fill="none" stroke="currentColor" stroke-width="${x||2}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const MD_IC={
 down:MD_S('<path d="M6 9l6 6 6-6"/>',22,22,2.6),
 prev:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M6 5h2.4v14H6zM20 5v14L9 12z"/></svg>',
 next:'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M15.6 5H18v14h-2.4zM4 5v14l11-7z"/></svg>',
 rew:MD_S('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4h4"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',34,34,1.8),
 fwd:MD_S('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4h-4"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',34,34,1.8),
 vol:MD_S('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',20),
 mute:MD_S('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/>',20),
 rot:MD_S('<path d="M4 8V5m0 0h3M4 5a9 9 0 0 1 15 3M20 16v3m0 0h-3m3 0a9 9 0 0 1-15-3"/>',20),
 lock:MD_S('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',20),
 unlock:MD_S('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-1.5"/>',20),
 list:MD_S('<path d="M4 6h16M4 12h16M4 18h10"/>',20),
 gear:MD_S('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',22),
 shuf:MD_S('<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',22),
 rep:MD_S('<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',22),
 chev:MD_S('<path d="M6 9l6 6 6-6"/>',20,20,2.4),
 trash:MD_S('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',20),
 done:MD_S('<path d="M5 12.5l4.5 4.5L19 7.5"/>',20,20,2.8)};
let MD_HT=0,MD_SLP=0,MD_WL=null,MD_PT=0;
const MD_SK="afg_md_set",MD_PK="afg_md_pos";
const MD_SET=Object.assign({wake:false,skip:10,next:true,resume:true,fit:"contain"},(()=>{try{return JSON.parse(localStorage.getItem(MD_SK)||"{}")}catch(e){return{}}})());
const mdSetSave=()=>{try{localStorage.setItem(MD_SK,JSON.stringify(MD_SET))}catch(e){}};
const mdPosGet=id=>{try{return +(JSON.parse(localStorage.getItem(MD_PK)||"{}")[id]||0)}catch(e){return 0}};
const mdPosPut=(id,t)=>{try{const o=JSON.parse(localStorage.getItem(MD_PK)||"{}");if(t>0)o[id]=Math.floor(t);else delete o[id];localStorage.setItem(MD_PK,JSON.stringify(o))}catch(e){}};
async function mdWake(){try{if(MD_SET.wake&&MD.player&&navigator.wakeLock){if(!MD_WL){MD_WL=await navigator.wakeLock.request("screen");MD_WL.addEventListener("release",()=>{MD_WL=null})}}else if(MD_WL){const w=MD_WL;MD_WL=null;await w.release()}}catch(e){MD_WL=null}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")mdWake()});
function mdSkipIc(dir,n){const t=`<text x="12" y="15.5" font-size="${n>9?7.5:8.5}" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">${n}</text>`;return dir<0?MD_S('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4h4"/>'+t,34,34,1.8):MD_S('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4h-4"/>'+t,34,34,1.8)}
function mdSkipApply(){document.querySelectorAll('[data-a="mdseek"]').forEach(b=>{const d=(+b.dataset.v<0?-1:1);b.dataset.v=d*MD_SET.skip;b.innerHTML=mdSkipIc(d,MD_SET.skip);b.setAttribute("aria-label",(d<0?"Back ":"Forward ")+MD_SET.skip+" seconds")})}
function mdSetHtml(){
 const m=$("#mdmed"),vid=m&&m.tagName==="VIDEO",id=MD.player&&MD.player.id,sp=m?m.playbackRate:1,vol=m?Math.round((m.muted?0:m.volume)*100):100,wl=!!navigator.wakeLock;
 const sw=(k,t,sub,dis)=>`<button class="mdsr" data-a="mdsw" data-v="${k}"${dis?" disabled":""}><span><b>${t}</b><small>${sub}</small></span><i class="mdsw${MD_SET[k]&&!dis?" on":""}"></i></button>`;
 const ch=(a,arr,cur)=>`<div class="mdchips">${arr.map(x=>`<button data-a="${a}" data-v="${x[0]}" class="${String(x[0])===String(cur)?"on":""}">${x[1]}</button>`).join("")}</div>`;
 return `<div class="mdsw2" data-a="mdsclose"><div class="mdss" role="dialog" aria-label="Settings"><div class="mdsh"><b>Settings</b><button class="mdtb" data-a="mdsclose" aria-label="Close">${MD_IC.down}</button></div><div class="mdsb2">
${sw("wake","Keep screen awake",wl?"Screen stays on while playing":"Not supported on this browser",!wl)}
${sw("next","Play next automatically","Go to the next one when this ends")}
${sw("resume","Resume where I stopped","Opens at the last position")}
<div class="mdsg"><b>Speed</b>${ch("mdsetsp",[.5,.75,1,1.25,1.5,1.75,2].map(x=>[x,x+"×"]),sp)}</div>
<div class="mdsg"><b>Skip length</b>${ch("mdskipset",[5,10,15,30].map(x=>[x,x+"s"]),MD_SET.skip)}</div>
<div class="mdsg"><b>Volume</b><input type="range" id="mdvol" class="mdvolr" min="0" max="100" value="${vol}" aria-label="Volume"></div>
<div class="mdsg"><b>Sleep timer</b>${ch("mdsleep",[[0,"Off"],[10,"10m"],[20,"20m"],[30,"30m"],[60,"1h"]],MD.sleepMin||0)}</div>
${vid?`<div class="mdsg"><b>Video fit</b>${ch("mdfit",[["contain","Fit"],["cover","Fill"]],MD_SET.fit)}</div>`:""}
<div class="mdsg"><b>Track</b><div class="mdchips"><button data-a="mdrestart">Restart</button><button data-a="mdsetrep" class="${MD.rep?"on":""}">Repeat one</button></div></div>
${String(id||"").indexOf("sample-")===0?"":`<button class="mdsr mdsdel" data-a="mdsdel" data-v="${esc(id||"")}"><span><b>${MD.delArm===id?"Tap again to delete":"Delete from this phone"}</b><small>You can download it again later</small></span></button>`}
</div></div></div>`}
function mdSetRender(){const h=$("#mdsethost");if(h&&h.firstChild){const y=(h.querySelector(".mdsb2")||{}).scrollTop||0;h.innerHTML=mdSetHtml();const b=h.querySelector(".mdsb2");if(b)b.scrollTop=y}}
function mdSetOpen(){const h=$("#mdsethost");if(h){mdMenusClose();h.innerHTML=mdSetHtml()}}
function mdSetClose(){const h=$("#mdsethost");if(h)h.innerHTML=""}
function mdMenusClose(){document.querySelectorAll(".mdmn.open,.mdgm.open").forEach(e=>e.classList.remove("open"))}
document.addEventListener("pointerdown",e=>{if(!e.target.closest(".mdmn.open,.mdgm.open,[data-a=mdaspd],[data-a=mdaset],[data-a=mdgear]"))mdMenusClose()},true);
const mdListAll=T=>mdItemsFor(T).filter(i=>mdStat(i).ok);
const mdList=T=>mdListAll(T).filter(mdSaved);
const mdMetaLine=it=>[mdFmtName(it.type,it.format),it.language,it.type==="audio"&&it.length&&it.length!=="Default"?it.length:"",it.type==="video"?(it.format==="short"?"9:16":"16:9"):""].filter(Boolean).join(" · ");
function mdWave(id){let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;const N=58;let o="";for(let i=0;i<N;i++){h=(h*1664525+1013904223)>>>0;const v=((h>>>9)%100)/100,env=.3+.7*Math.abs(Math.sin(i/N*Math.PI*2.6+(h%7))),t=i/(N-1),c=[0,1,2].map(k=>Math.round([70,205,190][k]+([255,138,70][k]-[70,205,190][k])*t));o+=`<i style="height:${Math.round(12+v*env*88)}%"></i>`}return o}
function mdDisc(it,cls){const art=mdUrl(it.artwork_url||it.thumbnail_url);return `<div class="mdvinyl ${cls||""}"><div class="mdlabel">${art?`<img src="${esc(art)}" alt="">`:I("head",cls==="sm"?12:26)}</div></div>`}
const mdAv=()=>`<span class="mdav">V</span>`;

/* ----- audio ----- */
function mdQueueHtml(cur){
 const L=mdListAll("audio");
 return `<div class="mdqw" data-a="mdqbg"><div class="mdqs" role="dialog" aria-label="All audio"><div class="mdqh"><b>My audio · ${L.length}</b><button class="mdtb" data-a="mdpq" aria-label="Close list">${MD_IC.down}</button></div><div class="mdql">${L.map(x=>{const on=x.id===cur,sv=mdSaved(x);return `<div class="mdqr${on?" on":""}" role="button" tabindex="0" data-a="${sv?"mdpick":"mdcard"}" data-v="${esc(x.id)}">${mdDisc(x,"sm")}<div class="f1"><b>${esc(mdTitle(x))}</b><small>${esc(mdMetaLine(x))}${mdDur(x.duration_sec)?" · "+mdDur(x.duration_sec):""}</small></div>${on?`<span class="mdqn">${I("head",15)}</span>`:mdDlBtn(x,false)}</div>`}).join("")}</div></div></div>`}
function mdAudioHtml(it){
 return `<div class="mdap" id="mdap"><div class="mdgl"></div>
<div class="mdaptop"><button class="mdtb" data-a="mdpclose" aria-label="Close player">${MD_IC.down}</button><span>Now playing</span><button class="mdtb" data-a="mdpq" aria-label="My audio list">${MD_IC.list}</button></div>
<div class="mdvw">${mdDisc(it,"spin pz big").replace('class="mdvinyl','id="mdvin" class="mdvinyl')}</div>
<div class="mdatx"><b class="mdapt">${esc(mdTitle(it))}</b><small class="mdaps">${esc(mdMetaLine(it))}</small></div>
<div class="mdwf" id="mdwf"><div class="mdwb">${mdWave(it.id)}</div></div>
<input type="range" id="mdsk" class="mdln" min="0" max="1000" value="0" aria-label="Seek">
<div class="mdatm"><span id="mdt0">0:00</span><span id="mdt1">${mdDur(it.duration_sec)||"--:--"}</span></div>
<div class="mdapc"><button class="mdcb" data-a="mdprev" aria-label="Previous">${MD_IC.prev}</button><button class="mdcb mdx10" data-a="mdseek" data-v="${-MD_SET.skip}" aria-label="Back ${MD_SET.skip} seconds">${mdSkipIc(-1,MD_SET.skip)}</button><button class="mdpp" id="mdpp" data-a="mdpp" aria-label="Play or pause">${MD_PLAY}</button><button class="mdcb mdx10" data-a="mdseek" data-v="${MD_SET.skip}" aria-label="Forward ${MD_SET.skip} seconds">${mdSkipIc(1,MD_SET.skip)}</button><button class="mdcb" data-a="mdnext" aria-label="Next">${MD_IC.next}</button></div>
<div class="mdabt"><div class="mdpw"><button class="mdpill mdspl" data-a="mdaspd" aria-label="Speed">1×</button><div class="mdmn mdspm" id="mdspm">${[.75,1,1.25,1.5,2].map(r=>`<button data-a="mdsetsp" data-v="${r}">${r}×</button>`).join("")}</div></div>
<button class="mdcb mdsm${MD.shuf?" on":""}" id="mdsh" data-a="mdshuf" aria-label="Shuffle">${MD_IC.shuf}</button><button class="mdcb mdsm${MD.rep?" on":""}" id="mdrp" data-a="mdrep" aria-label="Repeat">${MD_IC.rep}</button>
<div class="mdpw"><button class="mdpill" id="mdsetb" data-a="mdaset" aria-label="Settings">${MD_IC.gear} <span>Settings</span></button></div></div>
<div id="mdsethost"></div><div id="mdqhost">${MD.pq?mdQueueHtml(it.id):""}</div><audio id="mdmed" src="${esc(mdSrc(it))}" preload="metadata"></audio></div>`}

/* ----- video ----- */
function mdMoreHtml(cur){
 const more=mdListAll("video").filter(x=>x.id!==cur);
 return more.length?more.map(x=>`<div class="mdvr" role="button" tabindex="0" data-a="${mdSaved(x)?"mdpick":"mdcard"}" data-v="${esc(x.id)}"><span class="mdvth${x.format==="short"?" p":""}">${MD_PLAY}${mdDur(x.duration_sec)?`<em>${mdDur(x.duration_sec)}</em>`:""}</span><div class="f1"><b>${esc(mdTitle(x))}</b><div class="mdvm">${mdAv()}<small>${esc(mdMetaLine(x))}</small></div></div>${mdDlBtn(x,false)}</div>`).join(""):`<p class="mdvsub">No other videos yet.</p>`}
function mdVideoHtml(it){
 const art=mdUrl(it.thumbnail_url||it.artwork_url),port=it.aspect==="9:16"||it.format==="short",ttl=mdTitle(it),
 T=Array.isArray(it.topic_labels)&&it.topic_labels.length?it.topic_labels:(Array.isArray(it.topics)?it.topics.map(x=>typeof x==="string"?label(x):String(x)):[]),
 rows=[["Format",mdFmtName("video",it.format)],["Language",it.language],["Aspect",port?"9:16":"16:9"],["Length",mdDur(it.duration_sec)],["Created",it.created_at?new Date(it.created_at).toLocaleDateString():""]].filter(r=>r[1]);
 return `<div class="mdv2" id="mdv2" data-port="${port?1:0}"><div class="mdvbox ${port?"p":"l"}" id="mdvbox"><video id="mdmed" src="${esc(mdSrc(it))}" ${art?`poster="${esc(art)}"`:""} playsinline preload="metadata"></video>
<div class="mdov show" id="mdov" data-a="mdvtap">
<button class="mvib mvc mdtl" data-a="mdvback" aria-label="Close">${MD_IC.down}</button><b class="mdvtt mvc">${esc(ttl)}</b>
<button class="mvib mvc mdtg" data-a="mdgear" aria-label="Settings">${MD_IC.gear}</button>
<div class="mdgm mvc" id="mdgm">${[.75,1,1.25,1.5,2].map(r=>`<button data-a="mdsetsp" data-v="${r}">${r}×</button>`).join("")}</div>
<div class="mdpills mvc"><button class="mdpl2" data-a="mdlockt" aria-label="Lock controls">${MD_IC.lock}</button><button class="mdpl2" id="mdmu" data-a="mdmute" aria-label="Mute">${MD_IC.vol}</button><button class="mdpl2 mdspl" data-a="mdspeed" aria-label="Speed">1×</button></div>
<div class="mdcen"><button class="mvib mvc mdbig" data-a="mdprev" aria-label="Previous video">${MD_IC.prev}</button><button class="mvib mvc mdbig mdx" data-a="mdseek" data-v="${-MD_SET.skip}" aria-label="Back ${MD_SET.skip} seconds">${mdSkipIc(-1,MD_SET.skip)}</button><button class="mvib mvc mdpp" id="mdpp" data-a="mdpp" aria-label="Play or pause">${MD_PLAY}</button><button class="mvib mvc mdbig mdx" data-a="mdseek" data-v="${MD_SET.skip}" aria-label="Forward ${MD_SET.skip} seconds">${mdSkipIc(1,MD_SET.skip)}</button><button class="mvib mvc mdbig" data-a="mdnext" aria-label="Next video">${MD_IC.next}</button></div>
<div class="mvob mvc"><span id="mdt0">0:00</span><span class="mdr"><span id="mdt1">${mdDur(it.duration_sec)||"--:--"}</span><button class="mvib" data-a="mdfs" aria-label="Fullscreen">${MD_FS}</button></span></div>
<input type="range" id="mdsk" class="mdsb" min="0" max="1000" value="0" aria-label="Seek">
<button class="mdulk" data-a="mdlockt" aria-label="Unlock controls">${MD_IC.lock}<span>Unlock</span></button></div></div>
<div class="mdvinfo"><div class="mdvhd">${mdAv()}<div class="f1"><b class="mdvti">${esc(ttl)}</b><small class="mdvsub">${esc(mdMetaLine(it))}${mdDur(it.duration_sec)?" · "+mdDur(it.duration_sec):""}${it.test&&!it.sample?" · Test file":""}</small></div><button class="mvib" id="mdvxb" data-a="mdvx" aria-label="Details">${MD_IC.chev}</button></div>
<div class="mdvdet" id="mdvdet" hidden><dl class="mdvdl">${rows.map(r=>`<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl><h5>Selected sources</h5><ul class="mdvsrc">${T.length?T.map(x=>`<li>${esc(shortLabel0(x))}</li>`).join(""):"<li>—</li>"}</ul></div>
<div class="mdvac"><div class="mdva on">${MD_IC.done}<span>${it.sample?"Free sample":"Saved"}</span></div>${it.sample?"":`<button class="mdva" data-a="mddel" data-v="${esc(it.id)}" aria-label="Delete">${MD_IC.trash}<span>Delete</span></button>`}<button class="mdva mdspl2" data-a="mdspeed" aria-label="Speed"><b class="mdspl">1×</b><span>Speed</span></button><button class="mdva" data-a="mdlockt" aria-label="Lock controls">${MD_IC.lock}<span>Lock</span></button><button class="mdva" data-a="mdfs" aria-label="Fullscreen">${MD_FS}<span>Fullscreen</span></button></div>
<h5>My videos</h5><div class="mdvmore" id="mdmore">${mdMoreHtml(it.id)}</div></div><div id="mdsethost"></div></div>`}

function mdvPoke(){const o=$("#mdov");if(!o)return;o.classList.add("show");clearTimeout(MD_HT);const m=$("#mdmed");if(m&&!m.paused)MD_HT=setTimeout(()=>{const o2=$("#mdov"),g=$("#mdgm");if(o2)o2.classList.remove("show");if(g)g.classList.remove("open")},3200)}
function mdStep(d){
 const it=MD.items.find(x=>x.id===(MD.player&&MD.player.id));if(!it)return;const L=mdList(it.type),i=L.findIndex(x=>x.id===it.id);
 if(L.length<2){const m=$("#mdmed");if(m){m.currentTime=0;m.play().catch(()=>{})}return}
 let n=(i+d+L.length)%L.length;if(MD.shuf&&it.type==="audio"){do{n=Math.floor(Math.random()*L.length)}while(n===i)}
 mdPlay(L[n].id)}
function mdPlay(id){
 const it=MD.items.find(x=>x.id===id);if(!it||!mdStat(it).ok||(!mdEntitled()&&!it.sample))return;
 if(!mdSaved(it)){toast("Download it first","info",{key:"dl-first",icon:"down",sub:"Tap the download icon once. After that it opens without internet."});return}
 const old=$("#mdmed");if(old){try{old.pause();old.removeAttribute("src");old.load()}catch(e){}}
 clearTimeout(MD_HT);const au=it.type==="audio",L=$("#mdplayer");
 MD.player={id};L.innerHTML=au?mdAudioHtml(it):mdVideoHtml(it);syncBack();
 const m=$("#mdmed"),sk=$("#mdsk"),t0=$("#mdt0"),t1=$("#mdt1"),pp=$("#mdpp"),vin=$("#mdvin"),bars=[].slice.call(L.querySelectorAll(".mdwb i"));let drag=false;
 const dur=()=>isFinite(m.duration)&&m.duration>0?m.duration:(+it.duration_sec||0);
 const fill=p=>sk.style.setProperty("--p",(p*100).toFixed(1)+"%");
 const prog=()=>{const nw=Date.now();if(nw-MD_PT>3000&&m.currentTime>0){MD_PT=nw;mdPosPut(id,m.currentTime)}const d=dur(),p=d?Math.min(1,m.currentTime/d):0;if(!drag){sk.value=Math.round(p*1000);fill(p)}t0.textContent=mdTime(m.currentTime);if(bars.length){const n=Math.round(p*bars.length);bars.forEach((b,i)=>b.classList.toggle("on",i<n))}};
 const setP=on=>{pp.innerHTML=on?MD_PAUSE:MD_PLAY;if(vin)vin.classList.toggle("pz",!on);if(!au)mdvPoke()};
 fill(0);m.addEventListener("timeupdate",prog);
 m.addEventListener("loadedmetadata",()=>{if(MD_SET.resume){const p=mdPosGet(id),d0=m.duration;if(p>3&&(!isFinite(d0)||p<d0-5))m.currentTime=p}if(!au)m.style.objectFit=MD_SET.fit;if(m.duration===Infinity){m.currentTime=1e101;m.addEventListener("timeupdate",function f(){m.removeEventListener("timeupdate",f);m.currentTime=0})}const d=dur();if(d)t1.textContent=mdTime(d)});
 m.addEventListener("durationchange",()=>{const d=dur();if(d)t1.textContent=mdTime(d)});
 m.addEventListener("play",()=>setP(true));m.addEventListener("pause",()=>setP(false));
 m.addEventListener("ended",()=>{setP(false);mdPosPut(id,0);if(it.sample){toast("That was your free sample","info",{key:"md-end",icon:"crown",sub:"Subscribe to make lessons from your own topics."});if(!au){const o=$("#mdov");if(o)o.classList.add("show")}return}if(MD.rep&&au){m.currentTime=0;m.play().catch(()=>{});return}if(MD_SET.next&&mdList(it.type).length>1)mdStep(1);else if(!au){const o=$("#mdov");if(o)o.classList.add("show")}});
 m.addEventListener("error",()=>toast("This file could not be played.","er"));
 sk.addEventListener("input",()=>{drag=true;const d=dur();fill(sk.value/1000);if(d)t0.textContent=mdTime(sk.value/1000*d);if(!au)mdvPoke()});
 sk.addEventListener("change",()=>{const d=dur();if(d)m.currentTime=sk.value/1000*d;drag=false;prog()});
 const wf=$("#mdwf");if(wf){let dn=false;const go2=e=>{const r=wf.getBoundingClientRect(),p=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),d=dur();if(d){m.currentTime=p*d;prog()}};
  wf.addEventListener("pointerdown",e=>{dn=true;try{wf.setPointerCapture(e.pointerId)}catch(_){}go2(e)});wf.addEventListener("pointermove",e=>{if(dn)go2(e)});wf.addEventListener("pointerup",()=>{dn=false});wf.addEventListener("pointercancel",()=>{dn=false})}
 if(!au){const o=$("#mdov");o.addEventListener("pointerdown",e=>{if(e.target!==o&&o.classList.contains("show"))mdvPoke()})}
 if(navigator.mediaSession){try{navigator.mediaSession.metadata=new MediaMetadata({title:mdTitle(it),artist:"AFG",album:mdMetaLine(it)});
  navigator.mediaSession.setActionHandler("play",()=>m.play());navigator.mediaSession.setActionHandler("pause",()=>m.pause());
  navigator.mediaSession.setActionHandler("previoustrack",()=>mdStep(-1));navigator.mediaSession.setActionHandler("nexttrack",()=>mdStep(1))}catch(e){}}
m.play().catch(()=>{});mdWake()}
function mdPlayerClose(){
 if(document.fullscreenElement){try{document.exitFullscreen()}catch(e){}}
 try{screen.orientation.unlock()}catch(e){}
 clearTimeout(MD_HT);const m=$("#mdmed");if(m){try{m.pause();m.removeAttribute("src");m.load()}catch(e){}}
 if(m&&MD.player)mdPosPut(MD.player.id,m.currentTime);MD.player=null;if(MD.items.some(x=>x.sample))MD.items=MD.items.filter(x=>!x.sample);mdWake();MD.pq=false;clearTimeout(MD_SLP);MD.sleepMin=0;const L=$("#mdplayer");if(L)L.innerHTML="";syncBack();MD.bodySig="";mdScreen()}
document.addEventListener("fullscreenchange",()=>{const r=$("#mdv2");if(r)r.classList.toggle("fs",document.fullscreenElement===r);if(!document.fullscreenElement){try{screen.orientation.unlock()}catch(e){}}mdvPoke()});
/* Android Back / Esc: fullscreen -> list -> player -> previous tab -> popup */
function mdBack(){
 if($("#mdsethost")&&$("#mdsethost").firstChild){mdSetClose();return true}
 if(MD.info&&!MD.modal){mdInfoClose();return true}
 if(document.fullscreenElement){try{document.exitFullscreen()}catch(e){}return true}
 if(MD.pq&&MD.player){H.mdpq();return true}
 if(MD.player){mdPlayerClose();return true}
 if(MD.modal){if(MD.modal.step==="customize"&&!MD.busy){MD.modal.step="source";mdRender(true);return true}mdCloseModal();return true}
 return false}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&(MD.modal||MD.player)){e.stopImmediatePropagation();mdBack()}},true);
document.addEventListener("input",e=>{if(e.target&&e.target.id==="mdvol"){const m=$("#mdmed");if(m){m.muted=false;m.volume=e.target.value/100}return}if(e.target&&e.target.id==="mdq"&&MD.modal){MD.modal.q=e.target.value;const l=$("#mdlist");if(l)l.innerHTML=mdRows(MD.modal)}});

/* ---------- handlers ---------- */
const mdPk=()=>MD.modal&&MD.modal.pk;
Object.assign(H,{
 mdlock:()=>go("plans",{}),
 mdplans:()=>{MD.modal=null;mdRender();go("plans",{})},
 mdtab:v=>{if(!mdEntitled()||(v!=="audio"&&v!=="video"))return;if(MD.tab===v)return;MD.tab=v;mdPatch(true)},
 mdnew:()=>mdOpenNew(),
 mdreload:()=>{MD.loading=false;MD.loaded=false;MD.err="";mdLoad()},
 mdclose:()=>mdCloseModal(),
 mdscrim:(v,el,e)=>{if(e.target===el)mdCloseModal()},
 mdstep:v=>{const m=MD.modal;if(!m||(v!=="source"&&v!=="customize")||m.step===v)return;m.step=v;m.err="";mdRender(true)},
 mdset:v=>{const m=MD.modal;if(!m||!mdEntitled())return;const i=v.indexOf(":"),k=v.slice(0,i),x=v.slice(i+1),e=pkEnt(mdPkg());
  if(k==="fmt"&&(m.type==="audio"?e.pod:e.vid).includes(x))m.fmt=x;else if(k==="lang"&&e.lang.includes(x)&&MD_LANGS_ALL.includes(x))m.lang=x;else if(k==="len"&&m.type==="audio"&&e.len.includes(x)&&MD_LENS_ALL.includes(x))m.len=x;else return;
  m.msg="";m.err="";mdRender()},
 mdlocked:v=>{const m=MD.modal;if(!m)return;m.msg=`${v} is not included in your ${mdPkg().name} package.`;mdRender()}, /* never selects anything */
 mdsubmit:()=>mdSubmit(),
 mdcard:v=>{const it=MD.items.find(x=>x.id===v);if(!it)return;if(mdStat(it).ok){if(mdSaved(it))mdPlay(v);else toast("Download it first","info",{key:"dl-first",icon:"down",sub:"Tap the download icon once. After that it opens without internet."})}else mdInfoOpen(v)},mdnoop:()=>{},mdinfoclose:()=>mdInfoClose(),mdinfobg:(v,el,e)=>{if(e.target===el)mdInfoClose()},
 mdplay:v=>mdPlay(v),mdretry:v=>mdRetry(v),
 mdpclose:()=>mdPlayerClose(),
 mdpp:()=>{const m=$("#mdmed");if(!m)return;if(m.paused)m.play().catch(()=>toast("Could not play this file.","er"));else m.pause()},
 mdspeed:()=>{const m=$("#mdmed");if(!m)return;const r=[1,1.25,1.5,2,.75],i=(r.indexOf(m.playbackRate)+1)%r.length;m.playbackRate=r[i];document.querySelectorAll(".mdspl").forEach(b=>{b.textContent=r[i]+"×"});mdvPoke()},
 mdsetsp:v=>{const m=$("#mdmed");if(!m)return;m.playbackRate=+v;mdMenusClose();mdSetRender();document.querySelectorAll(".mdspl").forEach(b=>{b.textContent=(+v)+"×"});const g=$("#mdgm");if(g)g.classList.remove("open");mdvPoke()},
 mdgear:()=>{mdSetOpen();mdvPoke()},
 mdvx:()=>{const d=$("#mdvdet"),b=$("#mdvxb");if(!d)return;d.hidden=!d.hidden;if(b)b.classList.toggle("up",!d.hidden)},
 mdfs:async()=>{const r=$("#mdv2");if(!r)return;if(document.fullscreenElement){document.exitFullscreen();return}
  try{await r.requestFullscreen();if(r.dataset.port!=="1"){try{await screen.orientation.lock("landscape")}catch(e){}}}
  catch(e){const v=$("#mdmed");if(v&&v.webkitEnterFullscreen)v.webkitEnterFullscreen()}},
 mdmute:()=>{const m=$("#mdmed"),b=$("#mdmu");if(!m)return;m.muted=!m.muted;if(b)b.innerHTML=m.muted?MD_IC.mute:MD_IC.vol;mdvPoke()},
 mdseek:v=>{const m=$("#mdmed");if(!m)return;const d=isFinite(m.duration)&&m.duration?m.duration:1e9;m.currentTime=Math.max(0,Math.min(d,m.currentTime+(+v||0)));mdvPoke()},
 mdprev:()=>mdStep(-1),mdnext:()=>mdStep(1),
 mdshuf:()=>{MD.shuf=!MD.shuf;const b=$("#mdsh");if(b)b.classList.toggle("on",!!MD.shuf)},
 mdrep:()=>{MD.rep=!MD.rep;const b=$("#mdrp");if(b)b.classList.toggle("on",!!MD.rep)},
 mdlockt:()=>{const o=$("#mdov");if(!o)return;o.classList.toggle("vlk");o.classList.add("show");clearTimeout(MD_HT);if(o.classList.contains("vlk"))MD_HT=setTimeout(()=>{const x=$("#mdov");if(x)x.classList.remove("show")},2500)},
 mdvback:()=>{if(document.fullscreenElement)document.exitFullscreen();else mdPlayerClose()},
 mdvtap:(v,el,e)=>{if(e.target!==el)return;if(el.classList.contains("show")){el.classList.remove("show");clearTimeout(MD_HT)}else mdvPoke()},
 mdaspd:()=>{const e=$("#mdspm");const o=e&&e.classList.contains("open");mdMenusClose();if(e&&!o)e.classList.add("open")},
 mdaset:()=>mdSetOpen(),
 mdsclose:(v,el,e)=>{if(el.classList.contains("mdsw2")&&e.target!==el)return;mdSetClose()},
 mdsw:v=>{if(!(v in MD_SET))return;MD_SET[v]=!MD_SET[v];mdSetSave();if(v==="wake")mdWake();mdSetRender()},
 mdskipset:v=>{MD_SET.skip=+v;mdSetSave();mdSkipApply();mdSetRender()},
 mdfit:v=>{MD_SET.fit=v;mdSetSave();const m=$("#mdmed");if(m&&m.tagName==="VIDEO")m.style.objectFit=v;mdSetRender()},
 mdsetrep:()=>{MD.rep=!MD.rep;const b=$("#mdrp");if(b)b.classList.toggle("on",!!MD.rep);mdSetRender()},
 mdsdel:v=>{if(v)mdDelete(v);if(MD.player)mdSetRender()},
 mdsleep:v=>{clearTimeout(MD_SLP);MD.sleepMin=+v||0;if(MD.sleepMin)MD_SLP=setTimeout(()=>{const m=$("#mdmed");if(m)m.pause();MD.sleepMin=0},MD.sleepMin*60000);mdSetRender()},
 mdrestart:()=>{const m=$("#mdmed");if(m){m.currentTime=0;m.play().catch(()=>{})}mdSetClose()},
 mdpq:()=>{mdMenusClose();MD.pq=!MD.pq;const h=$("#mdqhost");if(h)h.innerHTML=MD.pq&&MD.player?mdQueueHtml(MD.player.id):""},
 mdqbg:(v,el,e)=>{if(e.target===el)H.mdpq()},
 mdpick:v=>{MD.pq=false;mdPlay(v)},
 mddl:v=>mdSave(v),mdabort:v=>MD_AB[v]&&MD_AB[v].abort(),mddel:v=>mdDelete(v),
 mpsub:v=>{const p=mdPk();if(!p)return;p.lv=[v];mdRender(true)},
 mpgo:v=>{const p=mdPk();if(!p)return;p.lv=[p.lv[0],+v];mdRender(true)},
 mpback:()=>{const p=mdPk();if(!p)return;p.lv=p.lv.slice(0,-1);mdRender(true)},
 mpchap:v=>{const p=mdPk();if(!p)return;pkChapSet(p,p.lv[0],v);mdRender()},
 mpsec:v=>{const p=mdPk();if(!p)return;pkSecSet(p,p.lv[0],p.lv[1],+v);mdRender()},
 mpqc:v=>{const p=mdPk();if(!p)return;const a=v.split("|");pkChapSet(p,a[0],a[1]);mdRender()},
 mpqs:v=>{const p=mdPk();if(!p)return;const a=v.split("|");pkSecSet(p,a[0],a[1],+a[2]);mdRender()},
 mprm:v=>{const p=mdPk();if(!p)return;p.draft=p.draft.filter(x=>x!==v);mdRender()}
});

document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.classList&&e.target.classList.contains("mdc")){e.preventDefault();H.mdcard(e.target.dataset.v)}});

/* ---------- stop a request ---------- */
async function mdStop(id){
 const k=MD.items.findIndex(x=>x.id===id);if(k<0)return;const it=MD.items[k];
 if(MD.busyIds[id])return;
 if(!it.local&&MD_API){MD.busyIds[id]=1;try{await mdApi("/media/requests/"+encodeURIComponent(id)+"/cancel",{method:"POST",body:{}})}catch(e){delete MD.busyIds[id];toast("Could not stop. Try again.","er");return}delete MD.busyIds[id]}
 const j=MD.items.findIndex(x=>x.id===id);if(j>=0)MD.items.splice(j,1);
 MD.sig=JSON.stringify(MD.items);mdQSave();if(MD.info&&MD.info.id===id){MD.info=null;syncBack()}
 mdRender();mdScreen();;}

/* ---------- test delivery (VIP, no server connected): behaves like the server, then hands over a small TEST file ---------- */
function mdWav(){const sr=16000,n=sr*6,buf=new ArrayBuffer(44+n*2),v=new DataView(buf),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);
 const nt=[261.6,329.6,392,523.3,392,329.6];for(let i=0;i<n;i++){const t=i/sr,k=Math.floor(t);v.setInt16(44+i*2,Math.sin(6.2832*nt[k%6]*t)*Math.exp(-(t-k)*2.5)*.4*32767,true)}
 return URL.createObjectURL(new Blob([buf],{type:"audio/wav"}))}
function mdVid(port,label){return new Promise((res,rej)=>{try{
 const W=port?270:480,H=port?480:270,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 const mt=["video/webm;codecs=vp8","video/webm","video/mp4"].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));if(!mt||!c.captureStream)return rej(new Error("unsupported"));
 const rec=new MediaRecorder(c.captureStream(24),{mimeType:mt}),ch=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};rec.onstop=()=>res(URL.createObjectURL(new Blob(ch,{type:mt.split(";")[0]})));rec.start();
 const t0=Date.now(),dr=()=>{const t=(Date.now()-t0)/1000;x.fillStyle="hsl("+(t*60%360)+",55%,24%)";x.fillRect(0,0,W,H);x.fillStyle="#fff";x.textAlign="center";x.font="bold 26px sans-serif";x.fillText(label||"AFG TEST VIDEO",W/2,H/2);x.font="16px sans-serif";x.fillText(t.toFixed(1)+"s",W/2,H/2+30);if(t<4)requestAnimationFrame(dr);else rec.stop()};dr()}catch(e){rej(e)}})}
function mdTick(){
 if(MD_API||!vipActive())return;
 MD.items.filter(i=>i.local&&(i.status==="pending"||i.status==="processing")).forEach(it=>{
  const age=Date.now()-(Date.parse(it.created_at)||0);
  if(it.status==="pending"&&age>4000){it.status="processing";mdQSave();MD.sig=JSON.stringify(MD.items);mdScreen();if(MD.info)mdRender()}
  if(age>9000&&!it.making){it.making=true;
   (it.type==="audio"?Promise.resolve(mdWav()):mdVid(it.format==="short")).then(u=>{
    if(!MD.items.includes(it))return;
    it.media_url=u;it.download_url=u;it.test=true;it.body=null;it.duration_sec=it.type==="audio"?6:4;it.status="ready";it.making=false;
    mdQSave();MD.sig=JSON.stringify(MD.items);mdScreen();if(MD.info)mdRender()})
   .catch(()=>{it.making=false;it.status="failed";it.error="This phone could not make a test file.";mdQSave();mdScreen();if(MD.info)mdRender()})}})}
setInterval(mdTick,2000);
Object.assign(H,{mdstop:v=>mdStop(v)});

/* ---------- free sample for people who have not subscribed yet: one audio, one video, played in the real players ---------- */
/* your own sample files in www/samples/ are used if present */
async function mdOwnSample(f){try{const r=await fetch(f);return r.ok?URL.createObjectURL(await r.blob()):""}catch(e){return""}}
async function mdSample(type){
 if(MD.sampling||MD.player)return;MD.sampling=1;
 toast("Getting your free sample…","info",{key:"md-sample",icon:"play"});
 try{const au=type==="audio",own=await mdOwnSample(au?"samples/sample-audio.mp3":"samples/sample-video.mp4"),u=own||(au?mdWav():await mdVid(true,"AFG FREE SAMPLE")),it={id:"sample-"+type,type:au?"audio":"video",format:au?"brief":"short",language:"English",length:"Default",aspect:au?"":"9:16",status:"ready",media_url:u,duration_sec:own?0:au?6:4,topic_labels:["Free sample"],sample:true,test:true,created_at:new Date().toISOString()};
  MD.items=MD.items.filter(x=>!x.sample);MD.items.push(it);MD.dl[it.id]="saved";mdPlay(it.id)}
 catch(e){toast("The sample could not start on this phone.","er")}
 MD.sampling=0}
Object.assign(H,{mdsample:v=>mdSample(v==="video"?"video":"audio")});

document.head.insertAdjacentHTML("beforeend","<style>.mdfall{overflow:hidden}.mdfall i{display:grid;animation:mdfall .8s linear infinite}@keyframes mdfall{0%{transform:translateY(-120%);opacity:0}30%,70%{opacity:1}100%{transform:translateY(120%);opacity:0}}.mdpop,.cb.ok,[data-a=mddel]{animation:mdpop .25s ease-out}@keyframes mdpop{from{transform:scale(.4);opacity:0}}</style>");
