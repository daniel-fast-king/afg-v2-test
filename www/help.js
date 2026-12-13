"use strict";
/* ---------- help.js · Help and feedback: search, quick actions, FAQ, feedback form, contact ---------- */
const FAQ=()=>{const d=dlStats(),left=aiLeft();return[
{q:"How do I open past exams?",k:"exam paper picture pdf open year",a:`Open <b>Past exams</b>, swipe to a subject, pick a year and tap <b>Picture</b> or <b>PDF</b>. The papers are inside the app, so there is nothing to download.`},
{q:"Why can't I open a file?",k:"open file download clock waiting network",a:`Study materials, PPTX files, short notes and past exams open with one tap. Only podcasts and videos made online show a download icon; if it shows a clock, the download is waiting for network and resumes by itself.`},
{q:"How do I earn sparks?",k:"sparks coins points earn rewards test",a:`Finish practice tests (8 per correct answer plus a 10 bonus), keep your daily streak, and claim <b>Rewards</b> (email +30, Telegram +20, Instagram +10). You have <b>${S.coins}</b> sparks and rank <b>#${PROFILE.rank}</b>.`},
{q:"How does my streak work?",k:"streak flame day fire",a:`Study at least once a day to keep the flame alive. You are on a <b>${PROFILE.streak}-day</b> streak and your best is <b>${PROFILE.bestStreak}</b>. Open the flame at the top of any page to see your week.`},
{q:"How many Ask AI messages do I get?",k:"ask ai messages limit chat free subscribe",a:`<b>15 free messages</b> a day. Today you used <b>${S.aiUsed}</b> and have <b>${left}</b> left. Tap the paperclip to attach chapters so answers come from your notes. Ask AI is off during timed tests. Need more? Subscribe from the limit popup.`},
{q:"I forgot my password",k:"forgot password reset telegram bot login",a:`On the login screen tap <b>Forgot password</b>. It opens our Telegram bot (@${BOT}); share your phone number there and set a new password.`},
{q:"It says another device is active",k:"device another phone one account login reset",a:`One account works on one phone at a time. Open the bot in Telegram and use the device reset link, then log in again here.`},
{q:"How do I free up space?",k:"space storage delete cache clear remove",a:`Open <b>Downloads</b> from the menu and tap the bin on any file, or go to <b>Settings</b> and tap <b>Clear saved files</b>. You are using <b>${d.mb.toFixed(1)} MB</b> now.`},
{q:"How do timed tests work?",k:"timed test timer practice mode minutes",a:`Pick 5, 10 or 15 minutes. The time is locked, Ask AI is off, and you see your score and sparks at the end. <b>Practice</b> mode shows right and wrong answers instantly.`},
{q:"Change theme or text size",k:"theme colour color text size dark light settings customize",a:`Open <b>Settings</b> (gear in the bottom bar). Pick light, dark or auto, set the text size and your daily goal (now <b>${S.goal} min</b>), and switch Lite mode on if the app feels slow.`},
{q:"When do COC papers arrive?",k:"coc papers soon coming",a:`COC papers are coming soon. New papers always show up under <b>Announcements</b> first.`}]};
V.help=p=>{const left=aiLeft(),first=PROFILE.nickname.split(" ")[0],fb=p.fb=p.fb||{r:0,c:"",nd:false};
 const link=(ic,l,v,h)=>`<a class="lnk" href="${h}" target="_blank" rel="noreferrer"><span class="ii">${I(ic,16)}</span><div class="f1"><small class="mut" style="font-size:.72rem">${l}</small><b class="trunc" style="display:block">${v}</b></div><span class="mut">${I("chevR",15)}</span></a>`;
 return `<div class="scr">${topBar("HELP")}<div class="px hpw">
<div class="hph"><h1 class="disp"><span style="font-weight:500">Hi ${esc(first)},</span><br>how can we help?</h1>
<label class="hps" id="hps">${I("zin",18)}<input id="hq" placeholder="Search: download, streak, password…" autocomplete="off"><button type="button" data-a="hclr" aria-label="Clear">${I("x",14,3)}</button></label>
<div class="hpc">${["Download","Streak","Sparks","Password","Space"].map(x=>`<button data-a="hchip" data-v="${x.toLowerCase()}">${x}</button>`).join("")}</div></div>
<div class="hpq"><button class="hpa aix" data-a="ai"><span class="tic">${I("spark",16)}</span><div><b>Ask AI</b><small>${left} messages left</small></div></button>
<button class="hpa acc" data-a="fbgo"><span class="tic">${I("send",16)}</span><div><b>Report a problem</b><small>Takes a minute</small></div></button>
<button class="hpa ink" data-a="replay"><span class="tic">${I("play",14)}</span><div><b>Replay tour</b><small>The welcome slides</small></div></button>
<a class="hpa" href="${AFG_LINKS.telegram.url}" target="_blank" rel="noopener noreferrer"><span class="tic">${I("send",16)}</span><div><b>Chat with us</b><small>Telegram</small></div></a></div>
<button class="btn btn-o" style="height:46px;font-size:.84rem" data-a="copydiag">${I("clip",15)}Copy app info for support</button>
<p class="abs">Common questions</p>
<div id="faqs">${FAQ().map(f=>`<div class="fq" data-s="${esc((f.q+" "+f.k).toLowerCase())}"><button data-a="faq" aria-expanded="false"><span>${f.q}</span><span class="pl">${I("plus",15,2.6)}</span></button><div class="fqb"><div><p>${f.a}</p></div></div></div>`).join("")}</div>
<div class="hpe" id="hpempty" hidden><span>No answer for “<b data-q></b>”</span><button class="btn btn-a" style="height:44px;width:auto;padding:0 20px;font-size:.84rem" data-a="ai">${I("spark",15)}Ask AI instead</button></div>
<p class="abs">Send feedback</p>
<section class="fbk" id="fbk"><h3>How is AFG for you?</h3><p class="sub">Your words go straight to the team.</p>
<div class="fbe">${["😡","😕","😐","🙂","😍"].map((e,i)=>`<button class="${fb.r===i+1?"on":""}" data-a="fbr" data-v="${i+1}" aria-label="${i+1} of 5">${e}</button>`).join("")}</div>
<div class="fbt">${["Bug","Idea","Missing exam","Other"].map(x=>`<button class="${fb.c===x?"on":""}" data-a="fbc" data-v="${x}">${x}</button>`).join("")}</div>
<textarea id="fbtx" maxlength="500" placeholder="Tell us what happened or what you would love to see…"></textarea>
<button class="fbd" data-a="fbd"><span>Attach app info (helps us fix it faster)</span><span class="sw ${fb.nd?"":"on"}"></span></button>
<div class="fbs"><button class="btn btn-p" data-a="fbsend">${I("send",15)}Send on Telegram</button><button class="btn btn-o" data-a="fbmail">${I("mail",15)}Email</button></div></section>
<p class="abs">Contact</p>
${contactHtml()}
<div class="abft"><b>King Quant community</b><small>e9hemera.io production · AFG v${APPV}</small></div>
</div></div>`};
V.info=p=>V.help(p);
function hFilter(){const i=$("#hq");if(!i)return;const v=i.value.toLowerCase().trim(),terms=v.split(/\s+/).filter(Boolean);let n=0;document.querySelectorAll(".fq").forEach(f=>{const ok=terms.every(t=>f.dataset.s.includes(t));f.classList.toggle("hide",!ok);if(ok)n++});const e=$("#hpempty");if(e){e.hidden=n>0;const s=e.querySelector("[data-q]");if(s)s.textContent=i.value.trim()}const w=$("#hps");if(w)w.classList.toggle("has",!!v)}
/* called by bindScreen() after every screen is drawn */
function pageBind(){
  const hq=$("#hq");if(hq)hq.oninput=hFilter;
  if(typeof sxBind==="function")sxBind();
}
function fbText(){const p=cur().params,fb=p.fb||{},tx=(($("#fbtx")||{}).value||"").trim();if(!tx&&!fb.r){toast("Pick a rating or write a few words first","er");return null}
 return `AFG feedback\nRating: ${fb.r?fb.r+"/5":"-"}${fb.c?" · "+fb.c:""}\n\n${tx||"(no message)"}${fb.nd?"":"\n\n---\n"+diagText()}`}

