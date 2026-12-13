"use strict";
/* ---------- about.js · About page + helpers shared with Help and the "copy app info" action ---------- */

/* ===== edit your own details here (the About page reads only this block) ===== */
const ABOUT_ME={
  /* ---- change ANY text in this block, save, and the About page updates ---- */
  eyebrow:"Who is behind this?",
  h1:["STOP SEARCHING.","START STUDYING."], /* the two big lines */
  name:"Daniel Gebrehiwet",
  role:"Daniel Gebrehiwet · Batch 19 · Arba Minch University",
  brand:"e9hemera.io production",
  photo:"me.png", /* your picture: put me.png next to index.html. If the file is missing, your initials show instead */
  theme:"app",
  tag:"Batch 19",
  quote:"Built by a student, for students.",
  labels:["The idea","What is inside","Get in touch"],
  bio:[
    "AFG started in Batch 19 at Arba Minch University with one goal: every past exam, chapter note and worked answer for first-year courses in one place, on your phone.",
    "Daniel Gebrehiwet of Batch 19 built AFG. Past papers, chapter notes, short notes, slides and practice tests for every freshman subject, organised so you find what you need in seconds.",
    "AFG keeps growing with new subjects and features. Found a mistake or have an idea? Message me. I read every message."
  ]
};

const APPV="2.0";
const GOAL_LV=500;

/* ---- helpers also used by Help and actions.js ---- */
function dlStats(){let n=0,mb=0;Object.keys(S.downloads).forEach(k=>{if(S.downloads[k]!=="saved")return;n++;const it=LIB.find(i=>i.id===k);mb+=it?it.sizeMb:1.8});return{n,mb}}
function aiLeft(){aiDayCheck();return Math.max(0,FREE_AI-S.aiUsed)}
function isApp(){try{return matchMedia("(display-mode: standalone)").matches||!!window.Capacitor}catch(e){return false}}
function diagText(){const d=dlStats();return [`AFG v${APPV} · ${PROFILE.nickname} (#${PROFILE.rank})`,`Online: ${navigator.onLine?"yes":"no"} · Saved files: ${d.n} (${d.mb.toFixed(1)} MB)`,`Sparks: ${S.coins} · Streak: ${PROFILE.streak}d · AI left today: ${aiLeft()}/${FREE_AI}`,`Screen: ${innerWidth}x${innerHeight} @${devicePixelRatio||1}x · ${isApp()?"installed app":"browser"}`,`Theme: ${S.theme} · Text: ${S.size}`].join("\n")}
function copyText(s){return new Promise(res=>{const fb=()=>{try{const a=document.createElement("textarea");a.value=s;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();res(ok)}catch(e){res(false)}};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(()=>res(true),fb);else fb()})}

/* ---- contact block (used by About and Help; every row opens the right app) ---- */
function contactRow(cls,ic,label,href,ext){
  return `<a class="ab-c" href="${esc(href)}"${ext?' target="_blank" rel="noopener noreferrer"':""}><span class="ab-ci ${cls}">${I(ic,18)}</span><b class="trunc">${esc(label)}</b><span class="ab-ch">${I("chevR",16)}</span></a>`;
}
/* One card per network, same design: header, then one tappable row per account (edit the lists in config.js > AFG_LINKS) */
function socialCard(cls,ic,title,sub,rows,sym){
  return `<section class="tg-card ${cls}" id="ab${cls}"><div class="tg-h"><span class="tg-logo">${I(ic,22)}</span><div><b>${title}</b><small>${sub}</small></div></div>${rows.map(x=>`<a class="tg-r" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span class="tg-at">${sym}</span><b class="trunc">${esc(x.handle.replace(/^@/,""))}</b><span class="tg-go">Open${I("arrowUR",13)}</span></a>`).join("")}</section>`}
function tgHtml(){const n=AFG_LINKS.telegrams.length;return socialCard("tg","send","Telegram",`${n} accounts, same person. Pick any one.`,AFG_LINKS.telegrams,"@")}
function igHtml(){const n=AFG_LINKS.instagram.length;return socialCard("ig","cam","Instagram",`${n} accounts, same person. Pick any one.`,AFG_LINKS.instagram,"@")}
function contactHtml(){
  const L=AFG_LINKS;
  return `${tgHtml()}${igHtml()}<div class="ab-grp" id="abmail">${contactRow("mail","mail",L.email,"mailto:"+L.email)}${contactRow("tel","phone",L.phoneLabel,"tel:"+L.phone)}</div>`;
}

/* quick-connect row: one tap to the most common ways to reach me; Coffee scrolls to its card until a real link exists */
function quickRow(){
  const q=(cls,ic,lab,to)=>`<button class="ab-q" data-a="rcgo" data-v="${to}" aria-label="${lab}"><span class="ab-ci ${cls}">${I(ic,20)}</span><small>${lab}</small></button>`;
  return `<div class="ab-qr">${q("tg","send","Telegram","abtg")}${q("ig","cam","Instagram","abig")}${q("mail","mail","Email","abmail")}${q("tel","phone","Call","abmail")}${q("cf","coffee","Coffee","abcoffee")}</div>`}

/* ---- Buy Me a Coffee: inactive until AFG_LINKS.coffee (config.js) holds a real https link ---- */
const COFFEE_ART=`<svg viewBox="0 0 120 100" width="112" height="94" aria-hidden="true"><ellipse cx="52" cy="88" rx="42" ry="7" fill="rgba(0,0,0,.28)"/><path d="M22 40h60v20a24 24 0 0 1-24 24H46a24 24 0 0 1-24-24z" fill="#FFF4E0"/><path d="M22 40h60v9H22z" fill="#6F3F1D"/><path d="M82 46h7a11 11 0 0 1 0 22h-8" fill="none" stroke="#FFF4E0" stroke-width="7" stroke-linecap="round"/><path d="M38 30c-5-6 5-9 0-16M52 30c-5-6 5-9 0-16M66 30c-5-6 5-9 0-16" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3.5" stroke-linecap="round"/><path d="M52 70c-7-5-10-9-10-13a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 8-10 13z" fill="#E5484D"/></svg>`;
function coffeeHtml(){
  const ok=/^https:\/\//.test(AFG_LINKS.coffee||"");
  return `<section class="ab-cf" id="abcoffee"><div class="ab-cfa">${COFFEE_ART}</div><div class="ab-cft"><h3 class="disp">Buy me a coffee</h3><p>AFG is free to use. A coffee helps me add more papers and features.</p>${ok?`<a class="btn ab-cfb" href="${esc(AFG_LINKS.coffee)}" target="_blank" rel="noopener noreferrer">${I("coffee",18,2.4)}Buy me a coffee</a>`:`<button class="btn ab-cfb" disabled aria-disabled="true">${I("coffee",18,2.4)}Coming soon</button>`}</div></section>`;
}

V.about=()=>{
  const on=navigator.onLine,tp=SUBJECTS.reduce((a,s)=>a+s.papers,0),chap=Object.keys(SYL).reduce((a,k)=>a+SYL[k].length,0);
  const me=ABOUT_ME,ini=me.name.split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase(),nmp=me.name.trim().split(/\s+/),hh=me.h1||[nmp[0],nmp.slice(1).join(" ")],nm1=hh[0],nm2=hh[1]||"";
  return `<div class="scr">${topBar("ABOUT")}<div class="px abw">
<section class="abn" data-t="${esc(me.theme||"app")}">
<div class="abn-st"><i class="abn-wm">AFG</i><i class="abn-ring abx"></i><span class="abn-in">${esc(ini)}</span>${me.photo?`<img class="abn-fig abx" src="${esc(me.photo)}" alt="${esc(me.name)}" decoding="async" onerror="this.parentNode.classList.add('nophoto');this.remove()">`:""}<i class="abn-fade"></i>
<div class="abh-seal"><span>AFG</span><img src="logo.png" alt="AFG" decoding="async" onerror="this.remove()"></div>
<div class="abn-nm"><small class="abn-eb abx">${I("spark",12,2.6)}${esc(me.eyebrow||"Made by a freshman")}</small><h1 class="disp"><span class="abx l1">${esc(nm1)}</span><span class="abx l2">${esc(nm2)}</span></h1></div></div>
<div class="abn-bd">
<p class="abn-role abx">${esc(me.role)}</p>
<div class="abn-tags abx"><span>${esc(me.tag||"Freshman")}</span><span>${esc(me.brand)}</span></div>
<div class="abn-stats abx"><div><b>${tp}</b><small>Past papers</small></div><div><b>${QS.length}</b><small>Practice questions</small></div><div><b>${chap}</b><small>Chapters</small></div></div>
${me.quote?`<blockquote class="abn-q"><i aria-hidden="true">“</i>${esc(me.quote)}</blockquote>`:""}
<ol class="abn-tl">${me.bio.map((x,i)=>`<li><span class="abn-n">0${i+1}</span><div><small>${esc((me.labels||[])[i]||"")}</small><p>${esc(x)}</p></div></li>`).join("")}</ol>
<div class="abh-dock">${quickRow()}</div>
</div></section>

<p class="abs">Find me</p>
${contactHtml()}
<div class="ab-grp">${contactRow("tg","send","AFG Telegram channel",AFG_LINKS.channel,1)}</div>

${coffeeHtml()}

<p class="abs">About the app</p>
<section class="ab-card ab-app"><p><b>AFG</b> puts Arba Minch University freshman study material in your pocket.</p>
<div class="ab-chips"><span>${I("book",14)}${tp} past papers</span><span>${I("flask",14)}${QS.length} practice questions</span><span>${I("notebook",14)}${chap} chapters</span><span>${I("spark",14)}Ask AI</span></div>
<div class="row gap2" style="justify-content:space-between;margin-top:2px"><span class="pill abv2" style="background:var(--s2)"><span class="ds${on?"":" bad"}" style="margin-right:5px"></span>${on?"Online":"Offline"}</span><span class="pill" style="background:var(--s2)">v${APPV}</span></div></section>

<div class="abft"><img class="abn-lg" src="logo.png" alt="AFG logo" decoding="async" onerror="this.remove()"><b>King Quant community</b><small>${esc(me.brand)} · AFG v${APPV}</small></div>
<button class="btn btn-p" data-a="nav" data-v="share">${I("share",16)}Share the app</button>
</div></div>`;
};
