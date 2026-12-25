"use strict";
/* ---------- tracker.js · records what students do, packs it with codebook.js, uploads in batches ----------
   Line = columns joined by "|", each column "<n>.<slot>:<slot>:..." (n = x1..x13 of the code book). "-" = not applicable, trailing "-" is cut.
   Never sends text the student typed (AI chat, search): only codes, ids, counts and lengths.
   A batch (BATCH_LINES lines, or what is left when the app goes to the background) is gzipped and sent through afgUpload("/events", ...).
   Needs AFG_SYNC_API in config.js (Supabase). Each batch has its own number, waits on the phone until the server confirms, and the server ignores a repeat. */
(()=>{
const CB=window.AFG_CODEBOOK;if(!CB||typeof S==="undefined")return;
const BATCH_LINES=300,SEAL_HIDDEN_MIN=3,MAX_AGE=15*6e4,WIN=15*6e4,MAX_BODY=17000,SNAP_MS=30000,STOP_MS=450,MAX_BUF=2500;
const LS=localStorage,base=()=>typeof afgSyncBase==="function"?afgSyncBase():"";
const on=()=>!!base()&&!!LS.getItem("afg_consent")&&!(window.afgOff&&window.afgOff("track"));
const jget=(k,d)=>{try{return JSON.parse(LS.getItem(k)||"null")||d}catch(e){return d}},jset=(k,v)=>{try{LS.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---- code book lookups ---- */
const LST={};for(const k in CB.lists){const by={},set={};CB.lists[k].forEach(x=>{set[x.code]=1;if(x.status!=="retired")by[x.meaning]=x.code});LST[k]={by,set}}
const ACT=(LST.ACTION||{}).by||{};
const COL={};CB.columns.forEach((c,i)=>{const ty=c.slots.map(n=>{const s=CB.slots.find(x=>x.key===c.id+"."+n);return s?s.type:"t:12"});COL[i+1]={names:c.slots,types:ty}});
function enc(ty,v){
  if(v===undefined||v===null||v===""||v!==v)return"-";
  const t=ty.charAt(0);
  if("isbpd".indexOf(t)>=0&&ty.length===1){const n=+v;if(!isFinite(n))return"-";
    if(t==="s")return String(Math.round(n));if(t==="b")return Math.max(0,Math.round(n)).toString(36).toUpperCase();
    if(t==="p")return String(Math.max(0,Math.min(100,Math.round(n))));if(t==="d")return String(Math.max(0,Math.round(n*10)));return String(Math.max(0,Math.round(n)))}
  if(t==="f")return v?"1":"0";
  if(t==="c"){const l=ty.slice(2);return LST[l]&&LST[l].set[v]?String(v):"-"}
  if(t==="t"){const s=String(v).slice(0,+ty.slice(2)||12);if(s==="-")return"~h";return s.replace(/~/g,"~t").replace(/:/g,"~c").replace(/\|/g,"~p").replace(/\n/g," ")}
  return"-"}
function seg(n,o){if(!o)return"";const c=COL[n],a=c.names.map((nm,i)=>enc(c.types[i],o[nm]));let e=a.length;while(e&&a[e-1]==="-")e--;return e?n+"."+a.slice(0,e).join(":"):""}
const F=v=>v?1:undefined;

/* ---- session ---- */
const uid=()=>typeof afgDevice==="function"?afgDevice():(LS.getItem("afg_uid")||"anon0000");
const SID=Math.random().toString(36).slice(2,6);
let NO=0,T0=Date.now(),LAST=T0,PSCR="",SCRNOW="",TABFLAG=false,tapsOn=0;
const CNT=jget("afg_tk_cnt",{p:0,n:0,s:0,sn:0,pl:0,docs:{}});const cntSave=()=>jset("afg_tk_cnt",CNT);
const ymd=()=>{const d=new Date();return d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0")};
if(!LS.getItem("afg_tk_first"))try{LS.setItem("afg_tk_first",ymd())}catch(e){}
const SC=()=>{try{if(S.ui&&S.ui.ai)return"AI";const c=cur(),p=c.params||{};if(c.name==="viewer")return p.mode==="picture"?"PC":p.kind==="slides"?"PX":p.view==="reflow"?"RF":"PG";return(LST.SCREEN.by[c.name])||"-"}catch(e){return"-"}};

/* ---- buffer, batches, upload ---- */
let buf=[],bufT=0,dirty=false;
{const o=jget("afg_tk_buf",null);if(o&&Array.isArray(o.l)){buf=o.l.slice(-MAX_BUF);bufT=+o.t||Date.now()}}
const persist=()=>{dirty=false;jset("afg_tk_buf",{t:bufT,l:buf})};
function emit(ev,cols,o){
  if(!on())return;o=o||{};
  try{const now=Date.now();
    const x1={version:1,line_type:o.lt||"L2",event:ev,session:SID,event_no:++NO,ts:now,since_open_s:(now-T0)/1000,ms_since_last:now-LAST,screen:o.screen||SC(),prev_screen:PSCR,target:o.target,target_type:o.tt,nav_depth:S.stack?S.stack.length:0,entry_source:o.ent,detail:o.detail};
    LAST=now;const p=[seg(1,x1)];for(const n in cols)p.push(seg(+n,cols[n]));
    if(!buf.length)bufT=now;buf.push(p.filter(Boolean).join("|"));
    if(buf.length>MAX_BUF)buf.splice(0,buf.length-MAX_BUF);
    if(!dirty){dirty=true;setTimeout(persist,4000)}
    if(buf.length>=BATCH_LINES)seal()}catch(e){}}
function maybeSeal(hidden){const n=buf.length;if(!n)return;const age=Date.now()-bufT;if(n>=BATCH_LINES||age>=MAX_AGE||(hidden&&(n>=SEAL_HIDDEN_MIN||age>=6e4)))seal()}
function seal(){if(!buf.length)return;const l=buf,w=Math.floor((bufT||Date.now())/WIN)*WIN;buf=[];bufT=0;persist();ship(l,w)}
async function pack(s){const by=new TextEncoder().encode(s);let z=0,out=by;
  try{if(window.CompressionStream){const cs=new CompressionStream("gzip"),w=cs.writable.getWriter();w.write(by);w.close();out=new Uint8Array(await new Response(cs.readable).arrayBuffer());z=1}}catch(e){out=by;z=0}
  let bin="";for(let i=0;i<out.length;i+=8192)bin+=String.fromCharCode.apply(null,out.subarray(i,i+8192));return{z,b:btoa(bin)}}
async function ship(lines,w){
  try{const z=await pack(lines.join("\n"));
    if(z.b.length>MAX_BODY&&lines.length>1){const h=lines.length>>1;await ship(lines.slice(0,h),w);await ship(lines.slice(h),w);return}
    const n=Math.max((+LS.getItem("afg_tk_n")||0)+1,Math.floor(Date.now()/1000)); /* unique even if the phone data was cleared */try{LS.setItem("afg_tk_n",String(n))}catch(e){}
    const body={action:"batch",d:uid(),n,z:z.z,b:z.b,w:w||Math.floor(Date.now()/WIN)*WIN,q:Math.max(0,Math.floor(+S.coins||0)),a:String(CB.app_version||"").slice(0,12)};
    const ok=typeof afgUpload==="function"?await afgUpload("/events",body):false;
    if(!ok){const q=jget("afg_tk_out",[]);q.push(body);while(q.length>60)q.shift();jset("afg_tk_out",q)}}catch(e){}}
async function retryOut(){try{const q=jget("afg_tk_out",[]);if(!q.length||!on())return;const keep=[];for(const b of q){const ok=typeof afgUpload==="function"?await afgUpload("/events",b):false;if(!ok)keep.push(b)}jset("afg_tk_out",keep)}catch(e){}}

/* ---- device (x12) and state (x13) ---- */
const hash4=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return(h>>>0).toString(36).slice(-4)};
function devCols(){const ua=navigator.userAgent||"",m=/Android\s([\d.]+);\s*([^;)]*?)(?:\sBuild|[;)])/.exec(ua)||[],ch=/Chrome\/(\d+)/.exec(ua);
  return{model:m[2],platform:(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())?"WV":"BR",os:/Android/.test(ua)?"AN":/iPhone|iPad/.test(ua)?"IO":"OT",os_version:m[1],app_version:CB.app_version,
    width:screen.width,height:screen.height,pixel_ratio:window.devicePixelRatio,orientation:innerWidth>innerHeight?"LS":"PT",timezone:(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return""}})(),
    utc_offset_min:-new Date().getTimezoneOffset(),locale:(navigator.language||"").slice(0,8),webview_version:ch&&ch[1],ram_gb:navigator.deviceMemory,cpu_cores:navigator.hardwareConcurrency,
    install_date:LS.getItem("afg_tk_first"),first_open_date:LS.getItem("afg_tk_first"),ua_hash:hash4(ua)}}
let BAT=null,FREE=null;try{if(navigator.getBattery)navigator.getBattery().then(b=>{BAT=b}).catch(()=>{})}catch(e){}
const freeUpd=()=>{try{navigator.storage&&navigator.storage.estimate&&navigator.storage.estimate().then(e=>{FREE=(e.quota-e.usage)/1048576}).catch(()=>{})}catch(e){}};freeUpd();
function stateCols(){const c=navigator.connection||{},et=c.effectiveType,net=!navigator.onLine?"NO":c.type==="wifi"?"WF":et==="4g"?"4G":et==="3g"?"3G":et==="2g"?"2G":et==="slow-2g"?"SL":c.type==="ethernet"?"ET":"UN";
  return{battery:BAT?BAT.level*100:undefined,charging:BAT?(BAT.charging?1:0):undefined,network:net,downlink:c.downlink,rtt:c.rtt,offline:navigator.onLine?0:1,free_storage_mb:FREE}}
const progCols=()=>({papers_opened:CNT.p,notes_opened:CNT.n,slides_opened:CNT.s,short_notes_opened:CNT.sn});
let lastSig="";const stSig=()=>{const s=stateCols();return[Math.round((s.battery||0)/3),s.charging,s.network,s.offline].join()};

/* ---- screens ---- */
const VISIT={max:0,end:false,lastStop:Date.now(),pages:new Set(),blocks:new Set(),first:"",re:0,lastBl:[],pt:{},fs:{}};
function visitReset(){Object.assign(VISIT,{max:0,end:false,lastStop:Date.now(),pages:new Set(),blocks:new Set(),first:"",re:0,lastBl:[],pt:{},fs:{}})}
function snDoc(){try{const p=cur().params||{},k=snKey(SN_SUBJECTS[p.si||0],p.n||1).split("-ch");return k[0].slice(0,2).toUpperCase()+k[1]}catch(e){return""}}
const docId=p=>String((p&&(p.id||p.k||p.file))||"").slice(0,12);
function openCount(doc){if(!doc)return undefined;CNT.docs[doc]=(CNT.docs[doc]||0)+1;const ks=Object.keys(CNT.docs);if(ks.length>300)delete CNT.docs[ks[0]];cntSave();return CNT.docs[doc]}
const MODAL={tg:"MT",cal:"MK",vip:"MV",day:"MW",confirm:"MC"};
function onScreen(){
  const sc=SC();if(sc===SCRNOW)return;PSCR=SCRNOW;SCRNOW=sc;tapsOn=0;visitReset();
  const c=cur(),p=c.params||{},cols={};
  if(c.name==="viewer"){const d=docId(p);const t=openCount(d);if(p.kind==="slides")CNT.s++;else if(p.mode==="picture")CNT.p++;else CNT.n++;cntSave();cols[3]={doc:d,view_mode:p.mode==="picture"?"PI":"PG"};cols[4]={times_opened:t,first_opened_date:LS.getItem("afg_tk_first")}}
  else if(c.name==="shortnote"){CNT.sn++;const d=snDoc();cols[3]={doc:d,page:p._pg||p.page||1};cols[4]={times_opened:openCount(d),first_opened_date:LS.getItem("afg_tk_first")};cols[6]={subject:d.slice(0,2),chapter:d.slice(2)}}
  else if(c.name==="shortch"||c.name==="libsub"){cols[6]={subject:undefined}}
  if(sc==="SP"||sc==="RW"||sc==="SK")cols[9]={spark_opened:1,streak:S.streak,xp:S.coins};
  if(sc==="MK")cols[9]={calendar_opened:1};
  const ph=LS.getItem("afg_phone_c");if(ph&&S.authed){try{LS.setItem("afg_phone",ph);LS.removeItem("afg_phone_c")}catch(e){}}
  emit(TABFLAG?"N2":"N1",cols,{detail:c.name==="plan"?String(p.k||""):undefined});
  if(sc==="PL")emit("Y1",{11:{plans_opened:++CNT.pl}});if(sc==="PN"||sc==="PS")emit("Y2",{11:{package_viewed:String(p.k||p.id||"")}});
  if(sc==="PL"||sc==="PN")cntSave()}
let LAI=false,LMOD="",AIN=0,AIT0=0,AIL=0;
function onLayer(){
  const ai=!!(S.ui&&S.ui.ai);
  if(ai&&!LAI){const rd=typeof RD!=="undefined"&&RD.st||{};emit("I1",{7:{opened_from_screen:SCRNOW,from_doc:String(rd.id||"").slice(0,12),from_page:rd.cur}},{screen:"AI"})}
  if(!ai&&LAI)emit("I0",null,{screen:"AI"});
  LAI=ai;
  if(ai&&typeof A!=="undefined"&&Array.isArray(A.msgs)&&A.msgs.length>AIL){const m=A.msgs[A.msgs.length-1];if(m&&!m.me&&AIT0)emit("I3",{7:{reply_ms:Date.now()-AIT0,reply_len:String(m.text||"").length,messages_session:AIN}},{screen:"AI"});AIL=A.msgs.length}
  const md=S.ui&&S.ui.modal&&S.ui.modal.type||"";
  if(md!==LMOD){LMOD=md;if(md){const sc=MODAL[md]||"MG";PSCR=SCRNOW;emit("N1",sc==="MK"?{9:{calendar_opened:1}}:null,{screen:sc})}}}

/* ---- taps ---- */
let PD=null,lastTap={t:0,x:0,y:0};const TAPS=[];
const TT=(el,a)=>{if(!el)return"OT";const tg=el.tagName;if(/^(INPUT|TEXTAREA|SELECT)$/.test(tg))return"IP";if(tg==="IMG")return"IM";const t=a||el;if(t.tagName==="A")return"LK";
  const cl=typeof t.className==="string"?t.className:"";if(/\bsw\b/.test(cl))return"SW";if(a&&/^(tab|dockt|ltab|btab)$/.test(a.dataset.a))return"TB";if(/chip|\bcp\b/.test(cl))return"CH";if(/tile|bento/.test(cl))return"TL";if(/\brow\b/.test(cl))return"RW";return t.tagName==="BUTTON"?"BT":"OT"};
addEventListener("pointerdown",e=>{PD={x:e.clientX,y:e.clientY,t:performance.now(),el:e.target}},true);
addEventListener("pointercancel",()=>{PD=null},true);
addEventListener("pointerup",e=>{try{if(!PD||!on())return;const d=PD;PD=null,dx=e.clientX-d.x,dy=e.clientY-d.y,dur=performance.now()-d.t;
  if(Math.hypot(dx,dy)<12)tap(e,d,dur);else if(Math.abs(dx)>60&&Math.abs(dy)<Math.abs(dx)*.6)emit("W1",{2:{swipe_dir:dx<0?"LF":"RT",swipe_len:Math.abs(dx),swipe_speed:Math.abs(dx)/Math.max(1,dur)*1000}})}catch(_){}},true);
function tap(e,d,dur){
  const el=d.el&&d.el.closest?d.el:null,a=el&&el.closest("[data-a]"),nm=a&&a.dataset.a,code=(nm&&ACT[nm])||"",now=Date.now();
  let ev=dur>=550?"T2":"T1",rage=0;
  if(ev==="T1"&&now-lastTap.t<300&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<30)ev="T3";
  lastTap={t:now,x:e.clientX,y:e.clientY};TAPS.push([now,e.clientX,e.clientY]);while(TAPS.length&&now-TAPS[0][0]>1000)TAPS.shift();
  const near=TAPS.filter(t=>Math.hypot(t[1]-e.clientX,t[2]-e.clientY)<48);if(near.length>=3){ev="T4";rage=near.length;TAPS.length=0}
  tapsOn++;const missed=!a&&!(el&&el.closest&&el.closest("button,a,input,textarea,select,label,summary"));
  /* rich tap: what was on screen, where in the document, phone state and progress */
  const rd=typeof RD!=="undefined"&&RD.st&&cur().name==="viewer"?RD.st:null,sn=cur().name==="shortnote",nl=sn&&noteLast||{};
  let sc=el;while(sc&&!(sc.scrollHeight>sc.clientHeight+20&&sc.clientHeight>200))sc=sc.parentElement;sc=sc||document.scrollingElement;
  const C=sc.clientHeight,H=sc.scrollHeight,ctx={doc:rd?String(rd.id||"").slice(0,12):sn?snDoc():undefined,page:rd?rd.cur:nl.snpg,total_pages:rd?rd.n:nl.total,scroll_y:sc.scrollTop,scroll_pct:sn?nl.sp:H>C?sc.scrollTop/(H-C)*100:undefined,max_scroll_pct:VISIT.max,dwell_ms:now-VISIT.lastStop,viewport_h:C,content_h:H,zoom:rd?(rd.zoom!=null?rd.zoom:rd.z):undefined};
  emit(ev,{3:ctx,6:progCols(),13:stateCols(),2:{x:e.clientX,y:e.clientY,x_pct:e.clientX/(innerWidth||1)*100,y_pct:e.clientY/(innerHeight||1)*100,press_ms:dur,finger_size:e.width>1?e.width:undefined,pressure:e.pressure&&e.pressure!==.5?e.pressure:undefined,double_tap:F(ev==="T3"),rage_taps:rage||undefined,missed_tap:F(missed),taps_on_screen:tapsOn}},
    {target:code,tt:TT(el,a),detail:a?(a.dataset.v||a.dataset.p||""):""})}

/* ---- scrolling (x3) ---- */
const HS={HHERO:"HE",HCONT:"CO",HBENTO:"BE",HCHART:"CA",HTICK:"TI"},HORDER=["HHERO","HCONT","HBENTO","HCHART","HTICK"];
function visible(sel){const H=innerHeight,out=[];document.querySelectorAll(sel).forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>0&&r.top<H&&r.width>0)out.push(e)});return out}
let SS=null,stT=0;
document.addEventListener("scroll",e=>{try{if(!on())return;const t=e.target===document?document.scrollingElement:e.target;if(!t||t.nodeType!==1)return;
  const y=t.scrollTop,n=performance.now();if(!SS||SS.el!==t)SS={el:t,y0:y,t0:n,lt:n};else SS.lt=n;clearTimeout(stT);stT=setTimeout(scrollStop,STOP_MS)}catch(_){}},true);
function scrollStop(){
  const s=SS;SS=null;if(!s||!s.el.isConnected)return;const t=s.el,dist=Math.abs(t.scrollTop-s.y0);if(dist<30)return;
  const now=Date.now(),dur=Math.max(50,s.lt-s.t0),speed=dist/dur*1000,C=t.clientHeight,Hh=t.scrollHeight,pct=t.scrollTop/Math.max(1,Hh-C)*100;VISIT.max=Math.max(VISIT.max,pct);
  const nm=cur().name,o={scroll_y:t.scrollTop,scroll_pct:pct,max_scroll_pct:VISIT.max,direction:t.scrollTop>s.y0?"DN":"UP",speed,dwell_ms:now-VISIT.lastStop,viewport_h:C,content_h:Hh,skim:F(speed>2500),reached_end:F(pct>=98)},c4={};
  VISIT.lastStop=now;
  if(nm==="home"){const v=visible("[data-sec]");let m=0;v.forEach(e=>{const i=HORDER.indexOf(e.dataset.sec);if(i>=0)m|=1<<i});o.visible_mask=m;if(v[0])o.home_section=HS[v[0].dataset.sec]}
  else if(typeof RD!=="undefined"&&RD.st&&nm==="viewer"){const r=RD.st;o.doc=String(r.id||"").slice(0,12);o.page=r.cur;o.total_pages=r.n;o.zoom=r.zoom!=null?r.zoom:r.z;o.view_mode=r.kind==="picture"?"PI":"PG";
    if(r.cur)VISIT.pages.add(r.cur);c4.pages_seen=VISIT.pages.size;if(r.n)c4.pages_seen_pct=VISIT.pages.size/r.n*100}
  else{const v=visible("[data-v]");if(v.length){o.first_block=String(v[0].dataset.v).slice(0,12);o.last_block=String(v[v.length-1].dataset.v).slice(0,12);o.blocks_seen=v.length}}
  emit(speed>2500?"S2":"S1",{3:o,4:Object.keys(c4).length?c4:null});
  if(!VISIT.end&&pct>=98){VISIT.end=true;emit("S3",{3:{scroll_pct:pct,reached_end:1}})}}
/* short notes live in a frame: it reports page + visible blocks (shortnotes.js), we turn that into the same x3 data */
let noteT=0,noteLast=null;
addEventListener("message",e=>{try{const f=document.getElementById("shf");if(!f||e.source!==f.contentWindow)return;const d=e.data;if(!d||typeof d.snpg!=="number"||!on())return;noteLast=d;clearTimeout(noteT);noteT=setTimeout(noteStop,STOP_MS)}catch(_){}});
function noteStop(){
  const d=noteLast;if(!d||cur().name!=="shortnote")return;const now=Date.now(),dwell=now-VISIT.lastStop,bl=Array.isArray(d.bl)?d.bl:[],pg=d.snpg;
  let re=0;bl.forEach(b=>{if(VISIT.blocks.has(b)&&VISIT.lastBl.indexOf(b)<0)re++;VISIT.blocks.add(b);if(!VISIT.first)VISIT.first=b});VISIT.re+=re;VISIT.lastBl=bl;
  const pageChanged=VISIT.pages.size&&!VISIT.pages.has(pg);VISIT.pages.add(pg);VISIT.max=Math.max(VISIT.max,d.sp||0);VISIT.pt[pg]=(VISIT.pt[pg]||0)+dwell;if(!VISIT.fs[pg])VISIT.fs[pg]=now;VISIT.lastStop=now;
  emit(pageChanged?"P1":"S1",{3:{doc:snDoc(),page:pg,total_pages:d.total,block:bl[0],scroll_pct:d.sp,max_scroll_pct:VISIT.max,dwell_ms:dwell,blocks_seen:VISIT.blocks.size,first_block:VISIT.first,last_block:bl[bl.length-1],reread_count:VISIT.re,skim:F(bl.length&&dwell/bl.length<600),reached_end:F((d.sp||0)>=98),view_mode:"PG",first_seen_ts:VISIT.fs[pg],total_time_page_ms:VISIT.pt[pg]},
    4:{pages_seen:VISIT.pages.size,pages_seen_pct:d.total?VISIT.pages.size/d.total*100:undefined}});
  if(!VISIT.end&&(d.sp||0)>=98){VISIT.end=true;emit("S3",{3:{doc:snDoc(),scroll_pct:d.sp,reached_end:1}})}}

/* ---- media (x8) ---- */
const MED={pauses:0,seeks:0,max:0};
["play","pause","seeked","ended","ratechange"].forEach(t=>document.addEventListener(t,e=>{try{const m=e.target;if(!m||m.id!=="mdmed"||!on())return;const d=m.duration||0;MED.max=Math.max(MED.max,m.currentTime);
  if(t==="pause"&&!m.ended)MED.pauses++;if(t==="seeked")MED.seeks++;
  const pl=typeof MD!=="undefined"&&MD.player||{};emit({play:"M1",pause:"M2",seeked:"M3",ratechange:"M4",ended:"M5"}[t],{8:{media_id:String(pl.id||pl.k||"").slice(0,12),media_type:(MD.tab==="video")?"VD":"AU",position_s:m.currentTime,duration_s:isFinite(d)?d:undefined,play:t==="play"?1:undefined,pauses:MED.pauses,seeks:MED.seeks,speed:m.playbackRate,watched_pct:d?MED.max/d*100:undefined,finished:t==="ended"?1:undefined}})}catch(_){}},true));

/* ---- tests (x5), AI (x7), settings (x10), rewards (x9), bookmarks / files (x4) ---- */
let TID="",QT0=Date.now(),QCH={},STREAK={c:0,w:0},RETRY=0;
const OPT=["OA","OB","OC","OD","OE"],SUBJ=s=>String(s||"").slice(0,2).toUpperCase();
function tcols(extra){const q=typeof QS!=="undefined"&&typeof T!=="undefined"?QS[T.i]:null;return Object.assign({test_id:TID,question_id:q&&q.id,question_no:T.i+1,total_questions:QS.length,subject:q&&SUBJ(q.subject),timer_mode:T.mode==="timed"?"CD":"NT",timer_left_s:T.mode==="timed"?T.left:undefined,retry_count:RETRY||undefined},extra)}
function qShown(){QT0=Date.now();emit("Q1",{5:tcols()})}
function setSnap(){const p=typeof PREFS!=="undefined"?PREFS:{};return{TH:S.theme,TX:S.size,DG:S.goal,LN:S.lang,HF:p.haptics,AB:p.askbtn}}
const TC={light:"LT",dark:"DK",auto:"AU"},ZC={s:"SM",m:"MD",l:"LG"};
function setCols(code,o,n){const p=typeof PREFS!=="undefined"?PREFS:{};return{setting:code,old_value:o,new_value:n,theme:TC[S.theme],text_size:ZC[String(S.size).charAt(0)],language:S.lang==="am"?"AM":"EN",vibration:p.haptics?1:0}}
const RULES={
  login:{pre(){const e=document.getElementById("ph");if(e){const d=String(e.value).replace(/\D/g,"").replace(/^0+/,"").slice(0,13);if(d)try{LS.setItem("afg_phone_c",d)}catch(_){}}}},
  test:{post(){TID="t"+Date.now().toString(36).slice(-5);QCH={};STREAK={c:0,w:0}}},
  tmode:{post(a){emit("Q0",{5:tcols({timer_mode:a[0]==="timed"?"CD":"NT"})});qShown()}},
  pick:{pre(){return T.picked},post(pre){if(pre!==null||T.picked===null)return;const q=QS[T.i],ok=T.picked===q.answerIndex;STREAK.c=ok?STREAK.c+1:0;STREAK.w=ok?0:STREAK.w+1;
    emit(QCH[q.id]?"Q3":"Q2",{5:tcols({option_picked:OPT[T.picked],correct:ok?1:0,time_on_question_ms:Date.now()-QT0,answer_changes:QCH[q.id]||0,correct_streak:STREAK.c,wrong_streak:STREAK.w})})}},
  fclr:{post(){const q=QS[T.i];QCH[q.id]=(QCH[q.id]||0)+1}},
  next:{pre(){return T.phase==="q"&&T.picked===null},post(pre){if(pre&&T.phase==="q")emit("Q4",{5:tcols({skipped:1,time_on_question_ms:Date.now()-QT0})})}},
  work:{post(){emit("Q6",{5:tcols({explanation_viewed:1})})}},rvopen:{post(){emit("Q6",{5:tcols({explanation_viewed:1})})}},
  retry:{post(){RETRY++;TID="t"+Date.now().toString(36).slice(-5);QCH={};STREAK={c:0,w:0};emit("Q9",{5:{test_id:TID,retry_count:RETRY}})}},
  aistop:{post(){emit("I5",{7:{stop:1}},{screen:"AI"})}},
  claim:{post(){emit("R4",{9:{reward_claimed:1}})}},
  mdclose:{post(){emit("M0",null,{screen:"MP"})}},
  nav:{post(a){if(a[0]==="share")emit("H1",{4:{share:1}})}},
  r_find:{post(){emit("F1",{4:{search_used:1}})}},r_jump:{post(){emit("F2",{4:{}})}},r_gop:{post(){emit("F2",{4:{}})}},
  r_copy:{post(){emit("C2",{4:{copy:1}})}},copydiag:{post(){emit("C2",{4:{copy:1}})}},
  pkgo:{post(){emit("Y3",{11:{pay_tap:1}})}},plgo:{post(){emit("Y3",{11:{pay_tap:1}})}}
};
const BM=["bm","snbm","r.bm"],DLS=["dl","exdl","mddl"],DEL=["del","exdel","mddel"];
function wrapH(){
  if(typeof H==="undefined")return;
  Object.keys(H).forEach(name=>{const f=H[name];if(typeof f!=="function"||f.__tk)return;
    const rk=name.replace(".","_"),rule=RULES[rk]||null,isBm=BM.indexOf(name)>=0,isDl=DLS.indexOf(name)>=0,isDel=DEL.indexOf(name)>=0;
    const w=function(){let pre,bm=0,ss=null;try{if(rule&&rule.pre)pre=rule.pre.apply(null,arguments);if(isBm)bm=S.bookmarks.length;if(cur().name==="settings")ss=setSnap()}catch(_){}
      const r=f.apply(this,arguments);
      try{if(rule&&rule.post)rule.post(pre,arguments);
        if(isBm){const L=S.bookmarks.length;if(L!==bm)emit(L>bm?"B1":"B0",{4:{bookmarked:L>bm?1:0,bookmark_count:L}})}
        if(isDl)emit("D1",{4:{download:1}},{detail:String(arguments[0]||"").slice(0,24)});
        if(isDel)emit("D0",null,{detail:String(arguments[0]||"").slice(0,24)});
        if(ss){const n=setSnap();for(const k in n)if(n[k]!==ss[k])emit("G1",{10:setCols(k,String(ss[k]),String(n[k]))})}}catch(_){}
      return r};
    w.__tk=1;H[name]=w})}
function wrapG(name,post,pre){const f=window[name];if(typeof f!=="function"||f.__tk)return;
  const w=function(){let p;try{if(pre)p=pre.apply(null,arguments)}catch(_){}const r=f.apply(this,arguments);try{post&&post(p,arguments)}catch(_){}return r};w.__tk=1;window[name]=w}
wrapG("render",(p,a)=>{if(a[0])onScreen()});
wrapG("renderLayer",()=>onLayer());
wrapG("tab",null,(n)=>{TABFLAG=true;setTimeout(()=>{TABFLAG=false},0)});
wrapG("tGo",()=>qShown());
wrapG("finishTest",()=>{try{const ok=T.answers.filter(a=>a.ok).length;emit("Q7",{5:tcols({submitted:1,score:ok,score_pct:QS.length?ok/QS.length*100:undefined})})}catch(_){}});
wrapG("aiSend",(p,a)=>{const t=String(a[0]||"").trim();if(!t)return;AIN++;AIT0=Date.now();emit("I2",{7:{messages_session:AIN,msg_len:t.length,msg_words:t.split(/\s+/).length,msg_lang:/[\u1200-\u137F]/.test(t)?"AM":"EN"}},{screen:"AI"})});
wrapG("addCoins",(p,a)=>{if(a[0]>0)emit("R1",{9:{xp_gained:a[0],xp:S.coins,streak:S.streak}})});
wrapH();

/* ---- life cycle, network, state, errors ---- */
let hidden=false;
function appOpen(ent){emit("A1",{12:devCols(),13:stateCols(),6:progCols()},{lt:"L1",screen:"-",ent:ent||"DO"})}
document.addEventListener("visibilitychange",()=>{try{
  if(document.hidden){if(hidden)return;hidden=true;emit("A0",{13:stateCols()});persist();maybeSeal(true)}
  else{hidden=false;T0=Date.now();emit("A2",{13:stateCols()},{ent:"RS"});retryOut();maybeSeal(false)}}catch(_){}});
addEventListener("pagehide",()=>{try{if(!hidden){hidden=true;emit("A0");persist();maybeSeal(true)}}catch(_){}});
addEventListener("offline",()=>emit("O1",{13:stateCols()}));addEventListener("online",()=>{emit("O0",{13:stateCols()});retryOut()});
setInterval(()=>{try{if(document.hidden||!on())return;freeUpd();const g=stSig();if(g!==lastSig){lastSig=g;emit("K1",{13:stateCols()},{lt:"L4"})}maybeSeal(false)}catch(_){}},SNAP_MS);
let errN=0;addEventListener("error",()=>{if(++errN<=5)emit("E1")});
appOpen("DO");lastSig=stSig();setTimeout(retryOut,4000);
window.afgTrack=(ev,cols,o)=>emit(ev,cols,o);
})();
