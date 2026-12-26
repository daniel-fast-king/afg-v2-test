"use strict";
/* ---------- actions.js · every tap in the app ----------
   H is the handler table: an element with data-a="name" data-v="value" calls H.name(value, element, event).
   One click listener for the whole app (bottom of this file). settings.js and subscription.js add more handlers to H.
   No animations: toggles, menus and tips change at once. */
function startDl(id,label){if(!navigator.onLine){netNeed("download");return}clearTimeout(timers[id]);S.downloads[id]="downloading";save();render();timers[id]=setTimeout(()=>{S.downloads[id]="saved";save();render();toast(label?`Saved ${label}`:"Saved for offline study","ok")},2200)}
/* network: a flapping connection fires many online/offline events, so only the settled state is announced (after 900 ms),
   and only when it differs from what the user was last told. Offline stays on screen until the connection returns. */
let NET_SAID=navigator.onLine?"on":"off",NET_T=0;
function netNeed(what){toast("You're offline","er",{key:"need-net",icon:"info",sub:"Connect once to "+what+". Your saved files still work.",again:"Still no connection. Check Wi-Fi or mobile data, then try again.",ms:4200})}
function netSettle(){NET_T=0;const on=navigator.onLine;
  if(on){Object.keys(S.downloads).forEach(k=>{if(S.downloads[k]==="paused"){S.downloads[k]="downloading";clearTimeout(timers[k]);timers[k]=setTimeout(()=>{S.downloads[k]="saved";save();render();toast("Download resumed and saved","ok",{key:"dl-ok"})},1600)}})}
  else Object.keys(S.downloads).forEach(k=>{if(S.downloads[k]==="downloading"){clearTimeout(timers[k]);S.downloads[k]="paused"}});
  save();render();
  const st=on?"on":"off";if(st===NET_SAID)return;NET_SAID=st;
  if(on)toast("Back online","ok",{key:"net-on",force:true,icon:"check",sub:"Paused downloads are continuing.",ms:2600});
  else toast("You're offline","er",{key:"net-off",force:true,sticky:true,icon:"info",sub:"Saved files and short notes still work. Downloads wait for a connection."})}
function netEvent(){clearTimeout(NET_T);NET_T=setTimeout(netSettle,900)}
addEventListener("offline",netEvent);addEventListener("online",netEvent);
let tipI=0;
const H={
 faq:(v,el)=>{const f=el.closest(".fq"),was=f.classList.contains("open");document.querySelectorAll(".fq.open").forEach(x=>{x.classList.remove("open");x.firstElementChild.setAttribute("aria-expanded","false")});if(!was){f.classList.add("open");el.setAttribute("aria-expanded","true");try{f.scrollIntoView({block:"nearest"})}catch(_){}}},
 hchip:v=>{const i=$("#hq");if(i){i.value=v;hFilter()}},hclr:()=>{const i=$("#hq");if(i){i.value="";hFilter();i.focus()}},
 fbgo:()=>{const f=$("#fbk");if(f)f.scrollIntoView({block:"start"})},
 fbr:v=>{const p=cur().params;p.fb.r=+v;document.querySelectorAll(".fbe button").forEach(b=>b.classList.toggle("on",+b.dataset.v===p.fb.r));buzz(8)},
 fbc:v=>{const p=cur().params;p.fb.c=p.fb.c===v?"":v;document.querySelectorAll(".fbt button").forEach(b=>b.classList.toggle("on",b.dataset.v===p.fb.c))},
 fbd:()=>{const p=cur().params;p.fb.nd=!p.fb.nd;const s=$(".fbd .sw");if(s)s.classList.toggle("on",!p.fb.nd)},
 fbsend:async()=>{const m=fbText();if(!m)return;const ok=await copyText(m);toast(ok?"Copied. Paste it in the chat":"Open the chat and type your message",ok?"ok":"");window.open(AFG_LINKS.telegram.url,"_blank","noopener")},
 fbmail:()=>{const m=fbText();if(!m)return;location.href="mailto:"+AFG_LINKS.email+"?subject="+encodeURIComponent("AFG feedback")+"&body="+encodeURIComponent(m)},
 copydiag:async()=>{const ok=await copyText(diagText());toast(ok?"App info copied":"Could not copy",ok?"ok":"er")},
 back:()=>back(),pvback:()=>back(),drawer:()=>openDrawer(),closedrawer:()=>closeDrawer(),
 tab:v=>tab(v),go:(v,el)=>{if(cur().name===v)return;const p={};if(el.dataset.p)p.k=el.dataset.p;go(v,p)},scrolltop:()=>{const s=$("#screen").firstElementChild;if(s)s.scrollTo(0,0)},
 nav:v=>{if(S.ui.drawer)closeDrawer(true);if(v==="test"){H.test();return}if(v==="share"){const d={title:"AFG · Arbaminch Freshman Guide",text:"Past exams, notes, slides and practice tests for Arba Minch freshmen.",url:location.href};if(navigator.share)navigator.share(d).catch(()=>{});else{try{navigator.clipboard&&navigator.clipboard.writeText(location.href).catch(()=>{})}catch(_){}toast("Link copied","ok")}renderLayer();return}if(["me","settings","weak"].includes(v))tab(v);else navRoot(v)},
 wnext:()=>{const p=cur().params;if((p.i||0)>=4)H.wskip();else wGo((p.i||0)+1)},wbar:v=>wGo(+v),dockt:()=>{S.ui.dock=!S.ui.dock;chromeRender()},wskip:()=>{S.onboarded=true;save();NAVDIR="up";S.stack=[{name:S.authed?"home":"login",params:{}}];render(true)},
 pwtoggle:()=>{const p=cur().params;p.phone=$("#ph").value;p.pw=$("#pw").value;p.show=!p.show;render()},
 /* login: real login against Supabase (phone + password). A wrong password, a lock, a block or "another device" each show their own message */
 login:async()=>{const p=cur().params;p.phone=$("#ph").value;p.pw=$("#pw").value;p.rem=$("#rem").checked;if(!navigator.onLine){netNeed("log in");return}
  let n=p.phone.replace(/\D/g,"");if(/^251\d{9}$/.test(n))n=n.slice(3);n=n.replace(/^0+/,"");
  if(!/^\d{9}$/.test(n)||!p.pw){p.err="Phone or password is wrong";render();return}
  p.busy=true;p.err="";render();
  let r;try{r=await afgLogin("0"+n,p.pw)}catch(e){r=null}
  p.busy=false;
  if(!r){p.err="Can't reach the server. Check your internet and try again.";render();return}
  if(!r.ok){if(r.err==="other_device"){render();S.ui.modal={type:"tg",v:"device"};renderLayer();return}
   p.err=r.err==="locked"?`Too many tries. Try again in ${r.minutes||15} min.`:r.err==="blocked"?"This account is blocked. Contact support.":(r.err==="wrong"||r.err==="bad_input")?"Phone or password is wrong":"Something went wrong. Try again.";render();return}
  S.authed=true;save();NAVDIR="up";S.stack=[{name:"home"}];render(true);toast(`Welcome back, ${PROFILE.nickname}`,"ok")},
 tg:v=>{S.ui.modal={type:"tg",v};renderLayer()},closemodal:()=>{S.ui.modal=null;renderLayer()},
 tip:()=>{tipI=(tipI+1)%TIPS.length;const el=$("#tipt");if(el)el.textContent=TIPS[tipI]},
 cal:()=>{S.ui.modal={type:"cal"};renderLayer()},
 sktab:v=>{cur().params.v=v;const el=$("#skcal");if(el)el.innerHTML=skCal(v);document.querySelectorAll(".sktabs button").forEach(b=>b.classList.toggle("on",b.dataset.v===v))},
 rcgo:v=>{const el=document.getElementById(v),sc=$("#screen").firstElementChild;if(el&&sc){sc.scrollTo(0,Math.max(0,el.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-76));el.classList.remove("abfl");void el.offsetWidth;el.classList.add("abfl");setTimeout(()=>el.classList.remove("abfl"),1400)}},
 ltab:v=>{cur().params.k=v;render()},
 dl:v=>{const it=LIB.find(i=>i.id===v);startDl(v,it&&it.subject+" · "+it.kind)},del:v=>{S.ui.modal={type:"confirm",v};renderLayer()},
 confirmdel:v=>{clearTimeout(timers[v]);S.downloads[v]="idle";S.ui.modal=null;save();render();toast("Removed from device")},
 open:v=>{const it=LIB.find(i=>i.id===v);if(!it)return;const opn=()=>{if(it.kind==="pod"){S.ui.modal={type:"generic",icon:"head",title:it.title,body:"Playing · "+it.meta,cta:"Pause"};renderLayer();return}go("viewer",{id:it.id,title:it.title,mode:"notes",kind:it.kind,pages:it.kind==="slides"?6:it.kind==="short"?2:6})};
 if(it.kind!=="short"&&it.kind!=="pod"&&S.downloads[v]!=="saved"&&window.AFGF){AFGF.has([it.file,it.id,it.title,(it.title||"").split(" · ")[0]],it.kind==="slides"?["ppt"]:["pdf","doc"]).then(ok=>{if(ok)opn();else toast("Download it first","info",{key:"dl-first",icon:"down",sub:"Tap the download icon once. After that it opens without internet."})});return}
 if(it.kind!=="short"&&S.downloads[v]!=="saved"){toast("Download it first","info",{key:"dl-first",icon:"down",sub:"Tap the download icon once. After that it opens without internet."});return}
 opn()},
 exty:v=>{const p=cur().params;p.ty=v;document.querySelectorAll(".exty button[data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));document.querySelectorAll(".cxlab").forEach(el=>el.textContent=(v==="mid"?"Mid":"Final")+" papers");exRefresh("all")},coc:()=>toast("COC papers are coming soon","info",{key:"coc",icon:"cal",sub:"New papers show up under Announcements first.",again:"Still being prepared. Watch Announcements, we post them there first."}),
 year:v=>{cur().params.yr=v;exRefresh("card")},
 exdl:()=>{const p=cur().params,s=SUBJECTS[p.si||0],ty=p.ty||"final",yr=p.yr||s.years[0];startDl("exam-"+s.name+"-"+ty+"-"+yr,`${s.name} · ${ty==="mid"?"Mid":"Final"} ${yr}`)},
 exdel:()=>{const p=cur().params,s=SUBJECTS[p.si||0],ty=p.ty||"final",yr=p.yr||s.years[0];S.ui.modal={type:"confirm",v:"exam-"+s.name+"-"+ty+"-"+yr};renderLayer()},
 view:v=>{const p=cur().params,s=SUBJECTS[p.si||0],ty=p.ty||"final",yr=p.yr||s.years[0],title=`${s.name} · ${ty==="mid"?"Mid":"Final"} ${yr}`,key=s.name+"|"+yr,f=ty==="final"?EXAM_FILES[key]:null,file=f&&(f.pdf||f.doc),pics=f&&f.pics&&f.pics.length;
 /* the PDF button opens the PDF / Word reader, the Picture button opens the pictures. They no longer swap places. */
 if(v!=="picture"&&file){go("viewer",{id:"exam-"+title+"#f",title:s.name+" · "+yr,sub:"Final exams",file:file,mode:"notes",pages:6});return}
 if(v==="picture"&&pics){go("viewer",{id:"exam-"+title+"#pic",title:s.name+" · "+yr,sub:"Final exams",pic:{key,ty},mode:"picture",pages:6});return}
 if(f&&v!=="picture"){toast("No PDF for this paper yet","info",{key:"ex-nopdf",icon:"info",sub:"It is available as pictures. Tap Picture to read it."});return}
 if(f&&v==="picture"){toast("No pictures for this paper","info",{key:"ex-nopic",icon:"info",sub:"It is a "+(f.pdf?"PDF":"Word file")+". Tap PDF to read it."});return}
 toast("Not added yet","info",{key:"ex-no",icon:"info",sub:s.name+" "+(ty==="mid"?"Mid":"Final")+" "+yr+" will appear here once its file is added."})},
 zoom:v=>{const p=cur().params;p.z=Math.max(.8,Math.min(1.4,Math.round(((p.z||1)+v*.1)*10)/10));render()},
 page:v=>{cur().params.page=+v},
 bm:()=>{const p=cur().params,spot=`Page ${p.page||1}`;const i=S.bookmarks.findIndex(b=>b.id===p.id&&b.spot===spot);if(i>=0){S.bookmarks.splice(i,1);toast("Bookmark removed")}else{S.bookmarks.unshift({id:p.id,title:p.title,kind:"notes",spot});toast(`Bookmarked ${spot}`,"ok")}save();render()},
 openbm:v=>{const b=S.bookmarks[+v];if(b&&String(b.id).indexOf("sn:")===0){const m=b.id.slice(3).match(/^(.+)-ch(\d+)$/),si=m?SN_SUBJECTS.findIndex(q=>q.slug===m[1]):-1;if(si>=0){go("shortnote",{si:si,n:+m[2],page:parseInt(b.spot.replace(/\D/g,""))||1});return}}go("viewer",{id:b.id,title:b.title,mode:"notes",kind:(LIB.find(i=>i.id===b.id)||{}).kind,pages:6,page:parseInt(b.spot.replace(/\D/g,""))||1})},
 test:()=>{const c=cur();newTest();go("test")},
 tmins:v=>{T.mins=+v;render()},
 tmode:v=>{T.mode=v;T.ms={};T.msel={};T.phase="q";T.fopen=false;T.rv=null;T.i=0;T.picked=null;T.answers=[];T.showWork=false;T.got={};T.pk={};T.flags={};T.grid=false;if(v==="timed"){T.left=T.secs;S.ui.timed=true;clearInterval(timers.test);timers.test=setInterval(()=>{T.left--;const el=$("#tleft");if(el)el.textContent=fmtLeft();if(T.left<=0){toast("Time is up");finishTest()}},1000)}render()},
 pick:v=>{if(T.phase!=="q"||(T.picked!==null&&T.mode!=="timed"))return;T.picked=+v;const q=QS[T.i];T.pk[q.id]=T.picked;T.fopen=false;T.answers=T.answers.filter(a=>a.id!==q.id);T.answers.push({id:q.id,ok:T.picked===q.answerIndex});
  render()},
 fopt:()=>{if(T.picked!==null)return;T.fopen=!T.fopen;render()},
 fclr:()=>{if(T.mode!=="timed"||T.phase!=="q")return;const id=QS[T.i].id;T.picked=null;delete T.pk[id];T.answers=T.answers.filter(a=>a.id!==id);T.fopen=true;render()},
 work:()=>{T.showWork=true;T.pk[QS[T.i].id]=-1;render()},
 next:()=>{if(T.i>=QS.length-1){finishTest();return}tGo(T.i+1)},tback:()=>{if(T.i>0)tGo(T.i-1)},tjump:v=>{const[k,r]=String(v).split(":");tGo(+k);if(r!==undefined){T.msel=T.msel||{};T.msel[QS[+k].id]=+r;render()}},
 tgrid:()=>{T.grid=!T.grid;const p=$("#qgp"),s=$("#qgs");if(p)p.classList.toggle("on",T.grid);if(s)s.classList.toggle("on",T.grid);const b=$(".qnb");if(b)b.setAttribute("aria-expanded",T.grid)},
 tflag:()=>{const id=QS[T.i].id;T.flags[id]=!T.flags[id];render()},
 endtest:()=>{if(T.answers.length===0){clearInterval(timers.test);S.ui.timed=false;back();return}finishTest()},
 review:()=>{T.phase="review";T.rv=null;render(true)},rvopen:v=>{T.rv=+v;render(true)},rvgo:v=>{T.rv=+v;render(true)},rvlist:()=>{T.rv=null;render(true)},retry:()=>{newTest();render(true)},
 got:(v,el)=>{let idx=T.rv;if(idx==null){const rv=el.closest(".rv");idx=[...rv.parentNode.querySelectorAll(".rv")].indexOf(rv)}T.got[QS[idx].id]=v==="1";render()},
 btab:v=>{cur().params.k=v;render()},
 theme:v=>{S.theme=v;save();render()},goal:v=>{S.goal=+v;save();render()},size:v=>{S.size=v;save();render()},
 replay:()=>{ORIGIN=null;NAVDIR="up";S.stack=[{name:"welcome",params:{i:0}}];render(true)},
 clearcache:()=>{S.downloads={};save();render();toast("Saved files cleared","ok")},
 logout:()=>{try{afgLogout()}catch(e){}S.authed=false;save();ORIGIN=null;NAVDIR="up";S.stack=[{name:"login",params:{}}];render(true)},
 claim:(v,el)=>{const n=+el.dataset.n;const fin=()=>{S.claimed[v]=true;addCoins(n,v==="email"?"Verified email":v==="tg"?"Joined Telegram":"Followed Instagram");render();toast(`+${n} QuantSpark claimed`,"ok")};
  if(v==="email"){S.ui.modal={type:"generic",icon:"send",title:"Verify email",body:"Complete verification in Telegram to earn +30 QuantSpark.",cta:"Open Telegram",href:`https://t.me/${BOT}?start=email`};fin();renderLayer()}else if(v==="tg"){window.open("https://t.me/"+BOT,"_blank","noopener");fin()}else{window.open(AFG_LINKS.instagram[0].url,"_blank","noopener");fin()}},
 readann:v=>{S.readAnn[v]=true;save();render()},
 ai:()=>{if(S.ui.timed){toast("Ask AI is off during timed tests","er");return}S.ui.ai=true;A.fx={ai:1};renderLayer()},
 aiclose:()=>{S.ui.ai=false;A.pk=false;A.side=false;A.lim=false;A.set=false;A.delc=false;A.menu=null;A.ren=null;renderLayer()},aibg:(v,el,e)=>{if(e.target===el)H.aiclose()},
 aiside:()=>{A.side=true;A.fx={side:1};renderLayer()},aisideclose:()=>{A.side=false;A.menu=null;A.ren=null;renderLayer()},
 ainew:()=>{if(A.typing)aiStop();A.msgs=[];A.cid=null;A.chat=false;A.side=false;A.menu=null;renderLayer()},
 aiopen:v=>{if(A.menu){A.menu=null;renderLayer();return}if(A.typing)aiStop();const c=S.chats.find(c=>c.id===v);if(c){A.cid=c.id;A.msgs=c.msgs.slice();A.chat=true}A.side=false;renderLayer()},
 aimenu:v=>{A.menu=A.menu===v?null:v;A.ren=null;renderLayer()},aimenuclose:()=>{A.menu=null;renderLayer()},
 aipin:v=>{const c=S.chats.find(c=>c.id===v);if(c){c.pin=!c.pin;save()}A.menu=null;renderLayer()},
 airen:v=>{A.ren=v;A.menu=null;renderLayer()},
 aidel:v=>{S.chats=S.chats.filter(c=>c.id!==v);if(A.cid===v){if(A.typing)aiStop();A.msgs=[];A.cid=null;A.chat=false}A.menu=null;save();renderLayer()},
 aiset:()=>{A.set=true;A.delc=false;A.fx={set:1};renderLayer()},aisetclose:()=>{A.set=false;A.delc=false;renderLayer()},setscrim:(v,el,e)=>{if(e.target===el)H.aisetclose()},
 aidelall:()=>{if(!S.chats.length)return;A.delc=true;renderLayer()},aidelno:()=>{A.delc=false;renderLayer()},
 aidelyes:()=>{if(A.typing)aiStop();S.chats=[];A.msgs=[];A.cid=null;A.chat=false;A.delc=false;A.set=false;A.menu=null;save();renderLayer();toast("History deleted","ok")},
 aistop:()=>aiStop(),
 aipk:()=>{A.draft=A.topics.slice();A.lv=[];A.pk=true;A.fx={pk:1};renderLayer()},pkclose:()=>{A.pk=false;renderLayer()},
 pksub:v=>{A.lv=[v];renderLayer()},pkgo:v=>{A.lv=[A.lv[0],+v];renderLayer()},pkback:()=>{A.lv=A.lv.slice(0,-1);renderLayer()},
 pkchap:v=>{pkChapSet(A,A.lv[0],v);renderLayer()},
 pksec:v=>{pkSecSet(A,A.lv[0],A.lv[1],+v);renderLayer()},
 pkdone:()=>{A.topics=A.draft.slice();A.pk=false;A.fx={cards:1};renderLayer()},
 airm:v=>{A.topics=A.topics.filter(x=>x!==v);renderLayer()},ailim:()=>{A.lim=true;A.fx={lim:1};renderLayer();loadLimitMsg()},
  pkscrim:(v,el,e)=>{if(e.target===el)H.pkclose()},limscrim:(v,el,e)=>{if(e.target===el)H.limclose()},
 aisend:()=>{const i=$("#aiin");if(i)aiSend(i.value)},
 limclose:()=>{A.lim=false;renderLayer()},
 limpk:v=>pkFromAI(v),
 limall:()=>pkFromAI(),
 vipopen:()=>{S.ui.modal={type:"vip",err:""};renderLayer();setTimeout(()=>{const i=$("#vipin");if(i)i.focus()},60)},
 vipgo:()=>viptSubmit(),
 vipoff:()=>viptOff()
};
document.addEventListener("click",e=>{const el=e.target.closest("[data-a]");if(!el)return;const a=el.dataset.a;if(a==="aibg"&&e.target!==el)return;const fn=H[a];if(!fn)return;if(typeof afgBlocked==="function"&&afgBlocked(a)){e.preventDefault();return}if(el.tagName!=="A")e.preventDefault();const fail=x=>{console.error(x);toast("Error in "+a,"er",{sub:String(x&&x.message||x),ms:12000,force:true})};
  try{const r=fn(el.dataset.v,el,e);if(r&&r.catch)r.catch(fail)}catch(x){fail(x)}});
/* back button / esc */
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(S.ui.ai)H.aiclose();else if(S.ui.modal)H.closemodal();else if(S.ui.drawer)H.closedrawer()}});
