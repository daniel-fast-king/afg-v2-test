"use strict";
/* ---------- ai.js · Ask AI (chat panel, chat history, topic picker, limit popup) ----------
   A = the Ask AI screen state. aiQuota() (subscription.js) says how many messages are left; the backend is what really allows or refuses a message.
   With no backend (AFG_API empty) the chat is the old on-device demo, not a real AI. English only. */
const A={txt:"",menu:null,ren:null,set:false,delc:false,pend:null,topics:[],draft:[],lv:[],pk:false,side:false,lim:false,chat:true,msgs:[],typing:false,cid:null,fx:{},srv:null,_pk:""};
/* Limit message comes from the SERVER. Put your Worker URL in LIMIT_URL; it must return JSON {title, body}. Until then the English default shows. */
const LIMIT_URL="";
const LIMIT_DEFAULT={title:"Come back tomorrow",body:"Your messages renew within 24 hours. Come back at 8:00 PM."};
async function loadLimitMsg(){if(!LIMIT_URL)return;try{const r=await fetch(LIMIT_URL,{cache:"no-store"});const j=await r.json();if(j&&j.body){A.srv={title:j.title||LIMIT_DEFAULT.title,body:j.body};if(A.lim)renderLayer()}}catch(e){}}
function aiNow(){const o=108e5,n=Date.now(),d=new Date(n+o);return{now:n,day:d.getUTCFullYear()+"-"+(d.getUTCMonth()+1)+"-"+d.getUTCDate(),resetAt:Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+1)-o}}
function aiDayCheck(){const d=aiNow().day;if(S.aiDay!==d){S.aiDay=d;S.aiUsed=0;save()}}
function label(k){const [s,id]=k.split("|");const c=chapters(s).find(x=>x.n===parseInt(id));if(!c)return s;return id.includes(".")?`${s} · ${id} ${c.s[parseInt(id.split(".")[1])-1]}`:`${s} · Ch${id} ${c.t}`}
function shortLabel(k){const [s,id]=k.split("|");return id&&id.includes(".")?`${s} · ${id}`:`${s} · Ch${parseInt(id)||1}`}
/* shared topic-picker logic: used by Ask AI (state A, prefix "pk") and by the Library media popup (prefix "mp") */
function chapStateT(st,s,c){if(st.draft.includes(s+"|"+c.n))return 2;return c.s.some((_,i)=>st.draft.includes(s+"|"+c.n+"."+(i+1)))?1:0}
const chapState=(s,c)=>chapStateT(A,s,c);
function pkChapSet(st,s,n){const c=chapters(s).find(x=>x.n===+n),k=s+"|"+c.n,x=chapStateT(st,s,c);st.draft=st.draft.filter(y=>y!==k&&!y.startsWith(k+"."));if(x!==2)st.draft.push(k)}
function pkSecSet(st,s,n,i){const c=chapters(s).find(x=>x.n===+n),ck=s+"|"+c.n,sk=ck+"."+(i+1);
 if(st.draft.includes(ck)){st.draft=st.draft.filter(x=>x!==ck);c.s.forEach((_,j)=>{if(j!==i)st.draft.push(ck+"."+(j+1))})}
 else if(st.draft.includes(sk))st.draft=st.draft.filter(x=>x!==sk);
 else{st.draft.push(sk);if(c.s.every((_,j)=>st.draft.includes(ck+"."+(j+1)))){st.draft=st.draft.filter(x=>!x.startsWith(ck+"."));st.draft.push(ck)}}}
const pkTick=st=>`<span class="tick ${st===2?"on":st===1?"part":""}">${I(st===1?"dash":"check",14,3)}</span>`;
function pkRowsHtml(st,pre){const cur=st.lv[0],chs=cur?chapters(cur):[],ch=st.lv[1]?chs.find(z=>z.n===st.lv[1]):null;
 if(!cur)return SUBJECTS.map(z=>{const cnt=st.draft.filter(k=>k.startsWith(z.name+"|")).length;return `<button class="pkr" data-a="${pre}sub" data-v="${z.name}"><div class="f1"><b>${z.name}</b><small>${z.code} · ${z.topic}${cnt?` · ${cnt} selected`:""}</small></div><span class="mut">${I("chevR",16)}</span></button>`}).join("");
 if(!ch)return chs.map(c=>`<div class="pkr"><button class="row gap3 f1" style="text-align:left" data-a="${pre}chap" data-v="${c.n}">${pkTick(chapStateT(st,cur,c))}<div class="f1"><b>Ch${c.n} · ${esc(c.t)}</b><small>${c.n}.1 – ${c.n}.${c.s.length} · ${c.s.length} sections</small></div></button><button class="mut ic" style="width:30px;height:30px" data-a="${pre}go" data-v="${c.n}" aria-label="Open">${I("chevR",16)}</button></div>`).join("");
 return ch.s.map((s,i)=>{const on=st.draft.includes(cur+"|"+ch.n)||st.draft.includes(cur+"|"+ch.n+"."+(i+1));return `<button class="pkr" data-a="${pre}sec" data-v="${i}">${pkTick(on?2:0)}<div class="f1"><b>${ch.n}.${i+1} ${esc(s)}</b></div></button>`}).join("")}
function aiView(){const Q=aiQuota(),used=Q.used,left=Q.left,locked=left<=0;if(locked&&A.topics.length)A.topics=[];
const go=k=>A.fx[k]?" go":"",busy=A.typing;
const head=`<div class="aih"><button class="aib" data-a="aiside" aria-label="Chat history">${I("menu",19)}</button><span class="aiav">${I("spark",18)}</span><b class="disp" style="font-size:1.35rem;font-weight:600;letter-spacing:-.03em">Ask AI</b><span class="aidot"></span><button class="aib" style="margin-left:auto" data-a="aiclose" aria-label="Close">${I("x",17)}</button></div>`;
const n=A.topics.length;
const attach=locked?"":`<div class="aiatt">${n?`<div class="aihint sel"><b>${n} topic${n>1?"s":""} attached</b></div>`:`<div class="aihint"><b>Choose a topic to ask the AI</b><span class="hand">👉</span></div>`}<button class="aifab" data-a="aipk" aria-label="Attach topic">${I("clip",20)}</button></div>${n?"":`<p class="aisub">Ask about the page you are currently in</p>`}`;
const msgs=`<div class="msgs" id="msgs"><div class="bub">Ask me anything from your freshman notes and past exams.</div>${A.msgs.map(m=>`<div class="bub ${m.me?"me":""}">${esc(m.text)}${m.src?`<small>${esc(m.src)}</small>`:""}</div>`).join("")}${A.typing?`<div class="bub typing"><span class="tspan"></span><span class="tspan"></span><span class="tspan"></span></div>`:""}</div>`;
const tilt=[-5,4,-3,5,-4,3];
const cards=n?`<div class="atts">${A.topics.map((k,i)=>{const [s,id]=k.split("|"),sec=id.includes("."),sub=SUBJECTS.find(z=>z.name===s),code=(sub?sub.code.split(" ")[0]:s.slice(0,4)).toUpperCase();return `<div class="acard c${i%3}${go("cards")}" style="--r:${tilt[i%6]}deg;--i:${i}"><button class="acx" data-a="airm" data-v="${esc(k)}" aria-label="Remove">${I("x",9,3.6)}</button><span class="acs">${esc(code)}</span><b class="acn">${sec?id:"Ch"+(parseInt(id)||1)}</b></div>`}).join("")}</div>`:"";
const foot=locked?`<div class="aif"><button class="ailock" data-a="ailim">${I("lock",17)}Continue to chat</button></div>`:`<div class="aif"><div class="aibox">${cards}<div class="aifield"><input id="aiin" placeholder="Ask from your notes…" autocomplete="off" value="${esc(A.txt)}"><span class="aileft">${Q.vip?"Unlimited":PK_FMT(left)+" left"}</span>${busy?`<button class="aisend stop" data-a="aistop" aria-label="Stop">${I("stop",20,2)}</button>`:`<button class="aisend" data-a="aisend" aria-label="Send" ${A.txt.trim()?"":"disabled"}>${I("arrowUp",22,2.6)}</button>`}</div></div></div>`;
let side="";if(A.side){const list=S.chats.map((c,i)=>({c,i})).sort((a,b)=>(b.c.pin?1:0)-(a.c.pin?1:0)||a.i-b.i),pct=Q.limit&&isFinite(Q.limit)?Math.min(100,Math.round(used/Q.limit*100)):0;
 const row=(o,n)=>{const c=o.c,mo=A.menu===c.id,up=n>=list.length-2&&list.length>3;return `<div class="sitem ${c.pin?"pinned":""} ${c.id===A.cid?"on":""} ${mo?"mo":""}">${c.pin&&A.ren!==c.id?`<span class="pinb">${I("pin",13,2.4)}</span>`:""}${A.ren===c.id?`<input class="sren" id="sren" value="${esc(c.title)}" maxlength="60" autocomplete="off">`:`<button class="sib" data-a="aiopen" data-v="${c.id}"><b>${esc(c.title)}</b><small>${c.pin&&c.msgs.length?esc(String(c.msgs[c.msgs.length-1].text||"").slice(0,70)):c.msgs.length+" messages"}</small></button><button class="sdots" data-a="aimenu" data-v="${c.id}" aria-label="Chat options">${I("dots",18)}</button>`}${mo?`<div class="smenu ${up?"up":""}"><button data-a="aipin" data-v="${c.id}">${I("pin",15,2.2)}${c.pin?"Unpin":"Pin"}</button><button data-a="airen" data-v="${c.id}">${I("pen",15,2.2)}Rename</button><button class="dg" data-a="aidel" data-v="${c.id}">${I("trash",15,2.2)}Delete</button></div>`:""}</div>`};
 side=`<div class="sidescrim${go("side")}" data-a="aisideclose"></div><aside class="side${go("side")}">${A.menu?`<div class="smscrim" data-a="aimenuclose"></div>`:""}<div class="row" style="justify-content:space-between;padding:0 4px 12px"><b style="font-size:1.05rem;font-weight:600">Chat history</b><button class="aib" style="background:var(--card)" data-a="aisideclose" aria-label="Close">${I("x",16)}</button></div><button class="btn btn-p" style="height:44px;font-size:.85rem" data-a="ainew">${I("plus",15,2.6)}New chat</button><div class="sidelist">${list.length?(()=>{const pn=list.filter(o=>o.c.pin),rs=list.filter(o=>!o.c.pin);let n=0;const mk=a=>a.map(o=>row(o,n++)).join("");return (pn.length?`<p class="slab pin">${I("pin",12,2.6)}Pinned<em>${pn.length}</em></p>${mk(pn)}`:"")+(pn.length&&rs.length?`<p class="slab">Recent</p>`:"")+mk(rs)})():`<p class="mut" style="font-size:.74rem;padding:12px">No chats yet. Ask something and it will show up here.</p>`}</div><div class="sidefoot"><button class="sclear" data-a="aiset">${I("gear",16)}Settings</button></div></aside>`}
let setp="";if(A.set){const pct=Q.limit&&isFinite(Q.limit)?Math.min(100,Math.round(used/Q.limit*100)):0,hot=pct>=85?" hot":"";
 setp=`<div class="pk${go("set")}" data-a="setscrim"><div class="pkl lim aset"><div class="row" style="justify-content:space-between;margin-bottom:14px"><b class="disp" style="font-size:1.2rem;font-weight:600">Chat settings</b><button class="aib" data-a="aisetclose" aria-label="Close">${I("x",16)}</button></div>${A.delc?`<h3 class="disp" style="font-size:1.1rem;font-weight:600">Delete all history?</h3><p class="lmsg" style="margin:6px 0 16px">All ${S.chats.length} chat${S.chats.length===1?"":"s"} will be removed from this device. This cannot be undone.</p><div class="row gap2"><button class="btn btn-ghost f1" data-a="aidelno">Cancel</button><button class="btn sdanger f1" data-a="aidelyes">Delete all</button></div>`:`<p class="eyebrow" style="color:var(--fg)">Usage</p><div class="ubar${hot}"><i style="width:${pct}%"></i></div><div class="row" style="justify-content:space-between;margin-top:8px;font-size:.78rem;font-weight:600"><span>${Q.vip?"Unlimited messages · VIP":`${PK_FMT(used)} of ${PK_FMT(Q.limit)} messages used`}</span><span class="mut">${Q.vip?"Unlimited":PK_FMT(left)+" left"}</span></div><p class="mut" style="font-size:.7rem;margin-top:6px">${Q.paid||Q.server?"Your usage renews each period.":"Your messages renew within 24 hours."}</p><button class="btn sdanger" style="margin-top:18px" data-a="aidelall" ${S.chats.length?"":"disabled"}>${I("trash",16)}Delete all history</button>`}</div></div>`}
let pk="";if(A.pk){const cur=A.lv[0],chs=cur?chapters(cur):[],ch=A.lv[1]?chs.find(z=>z.n===A.lv[1]):null;const title=ch?`Ch${ch.n} · ${ch.t}`:cur||"Choose a topic",crumb=ch?`${cur} › Ch${ch.n}`:cur?`${chs.length} chapters`:`${SUBJECTS.length} subjects`;
  const rows=pkRowsHtml(A,"pk");
  pk=`<div class="pk${go("pk")}" data-a="pkscrim"><div class="pkc"><div class="row gap2" style="padding:4px 2px 12px">${cur?`<button class="aib" data-a="pkback" aria-label="Back">${I("chevL",17)}</button>`:""}<div class="f1" style="min-width:0"><b class="disp trunc" style="display:block;font-size:1.15rem;font-weight:600;letter-spacing:-.025em">${esc(title)}</b><p class="mut" style="font-size:.68rem;font-weight:600;margin-top:2px">${esc(crumb)}</p></div><button class="aib" data-a="pkclose" aria-label="Close">${I("x",16)}</button></div><div id="pkl" style="flex:1;overflow:auto">${rows}</div><button class="btn btn-p" style="margin-top:12px" data-a="pkdone">Done${A.draft.length?` <span class="ic" style="width:22px;height:22px;border-radius:99px;background:var(--a);color:var(--a-fg);font-size:.68rem;font-weight:600">${A.draft.length}</span>`:""}</button></div></div>`}
let lim="";if(A.lim){const cp=subPkg(),paid=!!cp,list=paid?PKG.filter(p=>p.tier>cp.tier):PKG;
  const sv=A.srv,ttl=sv?sv.title:LIMIT_DEFAULT.title,bd=sv?sv.body:LIMIT_DEFAULT.body;
  lim=`<div class="pk${go("lim")}" data-a="limscrim"><div class="pkl lim alm"><div class="lk">${I("lock",24)}</div><h3 class="disp">${esc(ttl)}</h3><p class="lmsg">${esc(bd)}</p><button class="btn btn-a lcta" data-a="limall">${I("crown",16)}<b>${paid?"Upgrade to continue chatting":"Subscribe to continue chatting"}</b></button><button class="btn btn-ghost" style="margin:6px auto 0;width:auto" data-a="limclose">Maybe later</button></div></div>`}

return `<div class="ai${go("ai")}" data-a="aibg"><div class="aip${go("ai")}">${head}${attach}${msgs}${foot}${side}${setp}${pk}${lim}</div></div>`}
let AI_BUSY=false,AI_TOK=0,AI_TMR=0,AI_CTL=null;
function aiShowLimit(){A.topics=[];A.lim=true;A.fx={lim:1};renderLayer()}
/* Stop: cancels the reply, takes your message back out of the chat, puts the text back in the box and does not count it, as if it was never sent */
function aiStop(){const p=A.pend;if(!p)return;AI_TOK++;clearTimeout(AI_TMR);if(AI_CTL){try{AI_CTL.abort()}catch(e){}AI_CTL=null}
 A.msgs=A.msgs.filter(m=>m!==p.mine);A.typing=false;A.pend=null;AI_BUSY=false;A.txt=p.text;
 if(p.demo){S.aiUsed=Math.max(0,S.aiUsed-1);if(p.newChat){S.chats=S.chats.filter(c=>c.id!==p.newChat);if(A.cid===p.newChat){A.cid=null;if(!A.msgs.length)A.chat=false}}save()}
 renderLayer();const i=$("#aiin");if(i){i.focus();try{i.setSelectionRange(i.value.length,i.value.length)}catch(e){}}}
async function aiSend(text){text=(text||"").trim();if(!text||AI_BUSY||A.typing)return;
 if(aiQuota().left<=0){aiShowLimit();return}
 const mine={me:1,text},tok=++AI_TOK;
 if(!AFG_API){ /* no backend connected: old on-device demo path (not secure, not a real AI) */
  aiDayCheck();if(!aiQuota().vip)S.aiUsed=Math.min(FREE_AI,S.aiUsed+1);A.msgs.push(mine);A.typing=true;A.chat=true;A.txt="";
  let nc=null;if(!A.cid){A.cid=nc="ch_"+Date.now();S.chats.unshift({id:A.cid,title:text.slice(0,40),msgs:[]})}
  A.pend={mine,text,demo:true,newChat:nc};save();renderLayer();
  AI_TMR=setTimeout(()=>{if(tok!==AI_TOK)return;const src=(A.topics[0]?shortLabel(A.topics[0]):"Physics · Ch1");A.typing=false;A.pend=null;A.msgs.push({text:`Demo reply (not a real AI yet). For "${text.slice(0,42)}": break it into known values first, apply v = d ÷ t (or F = ma), and always check SI units before picking an answer.`,src:`${src} notes · p.12`});const c=S.chats.find(c=>c.id===A.cid);if(c)c.msgs=A.msgs.slice();save();if(S.aiUsed>=FREE_AI&&!aiQuota().vip)aiShowLimit();else renderLayer()},820);return}
 /* backend path: the server counts the message only if it accepts and answers it (idempotent on request_id) */
 AI_BUSY=true;A.msgs.push(mine);A.typing=true;A.chat=true;A.txt="";A.pend={mine,text};renderLayer();
 AI_CTL=window.AbortController?new AbortController():null;
 try{const j=await api("/ai/message",{method:"POST",body:{request_id:newRid(),text,topics:A.topics.slice()},signal:AI_CTL&&AI_CTL.signal});
  if(tok!==AI_TOK)return;AI_CTL=null;
  A.typing=false;A.pend=null;const u=j.usage||{};if(u.used!=null)SUB.aiUsed=Math.max(0,+u.used);
  A.msgs.push({text:String(j.reply||""),src:j.src||""});
  if(!A.cid){A.cid="ch_"+Date.now();S.chats.unshift({id:A.cid,title:text.slice(0,40),msgs:[]})}
  const c=S.chats.find(c=>c.id===A.cid);if(c)c.msgs=A.msgs.slice();save();
  if(aiQuota().left<=0)aiShowLimit();else renderLayer()}
 catch(e){if(tok!==AI_TOK)return;AI_CTL=null;A.typing=false;A.pend=null;A.msgs=A.msgs.filter(m=>m!==mine);A.txt=text;
  if(e.status===402||e.code==="ai_limit"){if(e.data&&e.data.usage&&e.data.usage.used!=null)SUB.aiUsed=+e.data.usage.used;else SUB.aiUsed=aiQuota().limit;aiShowLimit()}
  else{renderLayer();toast("Message not sent. It was not counted.","er")}}
 AI_BUSY=false}
function aiRename(id,t){t=(t||"").trim();const c=S.chats.find(c=>c.id===id);if(c&&t)c.title=t.slice(0,60);A.ren=null;save();renderLayer()}
function startLimTimer(){loadLimitMsg()}
