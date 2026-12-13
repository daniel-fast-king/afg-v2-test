"use strict";
/* ---------- home.js · Home screen (hero, continue card, shortcuts, weekly chart) ---------- */
V.home=()=>{
return `<div class="scr">${topBar("AFG",{menu:1})}<div class="st">
<div class="hero" data-sec="HHERO"><button class="himg" data-a="tip" aria-label="Tap for a study tip"><img src="${IMG.home}" alt="AFG student guides" decoding="async" fetchpriority="high"></button><div class="in"><p class="wb">Welcome back, <b>${PROFILE.nickname}</b></p><h1 class="disp">Good<br><span class="mk">${greet()}</span><small>abeba</small></h1><div class="row gap2" style="margin:12px 0 0"><button class="pill hpl" data-a="go" data-v="streak" aria-label="Open your streak" style="background:var(--a);color:var(--a-fg);padding:6px 13px;font-size:.74rem">${I("flame",13,2.6)}${PROFILE.streak}d streak</button><button class="pill hpl" data-a="go" data-v="spark" aria-label="Open QuantSpark and Rewards" style="background:rgba(255,255,255,.14);padding:6px 13px;font-size:.74rem">${I("spark",12)}${PROFILE.level}</button></div><button class="tip" style="margin-top:12px" data-a="tip">${I("spark",14)}<span id="tipt">${TIPS[0]}</span></button></div></div>
<button class="prog" data-sec="HCONT" data-a="test"><div class="row" style="justify-content:space-between"><span class="bdg">In progress</span><span class="tm">2h 47min</span></div><div class="row gap3" style="margin-top:10px"><div class="ring">${ring(.56,58,6,"currentColor","rgba(0,0,0,.18)")}<b>56%</b></div><div><p class="disp" style="font-size:1.45rem;font-weight:600">Physics · Mid 2015</p><p style="font-size:.66rem;opacity:.75;margin-top:4px">Tap to continue practice</p></div></div></button>
<div class="bento" data-sec="HBENTO">
<button class="tile ink big" data-a="go" data-v="exams"><span class="ti">${I("book",17)}</span><span class="go">${I("arrowUR",13,2.6)}</span><div class="fan"><i style="--r:-9deg;--x:-30px">2016</i><i style="--r:-2deg;--x:0px">2017</i><i style="--r:6deg;--x:30px">2018</i></div><h4>PAST EXAMS</h4></button>
<button class="tile hot" data-a="go" data-v="library" data-p="slides"><span class="ti" style="background:none;left:10px">${I("pres",17)}</span><span class="go">${I("arrowUR",13,2.6)}</span><h4>PPTX</h4></button>
<button class="tile tst" data-a="test"><span class="ti" style="background:none;left:10px">${I("flask",17)}</span><span class="go">${I("arrowUR",13,2.6)}</span><h4>TEST YOURSELF</h4></button>
<button class="tile acc" data-a="go" data-v="library" data-p="notes"><span class="ti" style="background:none;left:10px">${I("notebook",17)}</span><span class="go">${I("arrowUR",13,2.6)}</span><h4>STUDY MATERIALS</h4></button>
<button class="tile pl" data-a="go" data-v="library" data-p="short"><span class="ti" style="background:none;left:10px">${I("file",17)}</span><span class="go">${I("arrowUR",13,2.6)}</span><h4>SHORT NOTES</h4></button>
</div>
<div class="chart" data-sec="HCHART"><div id="stc">${stChart()}</div><button class="calb" data-a="cal"><span style="color:var(--a)">${I("cal",14)}</span>Tap for calendar</button></div>
<div class="ticker" data-sec="HTICK"><div>${[...SUBJECTS,...SUBJECTS].map(s=>`<span>${s.name.toUpperCase()}</span>`).join("")}</div></div>
</div></div>`};
