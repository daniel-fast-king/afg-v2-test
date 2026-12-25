window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["logic-ch4"] = {
  title: "Basic Concepts of Critical Thinking",
  css: `:root{--bg:#fff8ee;--ink:#241b3a;--muted:#6b6280;--card:#fff;--line:#e9dfcf;--l1:#2563eb;--l1b:#dbe8ff;--l2:#16a34a;--l2b:#dcfce7;--l3:#7c3aed;--l3b:#efe5ff;--l4:#e11d48;--l4b:#ffe1e7;--tip:#fff3b0;--tipink:#3b2f00;--good:#16a34a;--goodb:#dcfce7;--bad:#dc2626;--badb:#fee2e2;--mid:#ea7a0c;--midb:#fff0d9}
@media(prefers-color-scheme:dark){:root{--bg:#171226;--ink:#f4efff;--muted:#b2a9c9;--card:#231c38;--line:#3a3157;--l1:#7aa7ff;--l1b:#16254d;--l2:#4ade80;--l2b:#12351f;--l3:#b794ff;--l3b:#2c2050;--l4:#ff7a95;--l4b:#40152c;--tip:#4a3d00;--tipink:#ffe98a;--good:#4ade80;--goodb:#12351f;--bad:#f87171;--badb:#401717;--mid:#ffb454;--midb:#3d2a10}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Trebuchet MS","Segoe UI",Roboto,Arial,sans-serif;line-height:1.55;font-size:16px}
.wrap{max-width:800px;margin:0 auto;padding:16px 14px 90px}
nav{display:flex;flex-wrap:nowrap;gap:8px;overflow-x:auto;overflow-y:hidden;padding:6px 0 12px;position:sticky;top:0;background:var(--bg);z-index:5;scrollbar-width:none;-ms-overflow-style:none}nav::-webkit-scrollbar{display:none;width:0;height:0}
nav a{flex:none;text-decoration:none;color:var(--ink);background:var(--card);border:2px solid var(--line);padding:7px 13px;border-radius:999px;font-weight:700;font-size:.88rem}
section{background:var(--card);border-radius:20px;padding:18px 16px;margin:14px 0;border:2px solid var(--line);border-left-width:10px}
section h2{margin:0 0 4px;font-size:1.28rem}
.badge{display:inline-block;font-size:.78rem;font-weight:800;padding:2px 10px;border-radius:999px;margin-left:6px;vertical-align:middle;background:var(--tip);color:var(--tipink)}
.sub{color:var(--muted);margin:0 0 10px;font-size:.92rem}
h3{margin:16px 0 6px;font-size:1.02rem}ul,ol{margin:6px 0;padding-left:20px}li{margin:4px 0}
.s1{border-left-color:var(--l1)}.s2{border-left-color:var(--l2)}.s3{border-left-color:var(--l3)}.s4{border-left-color:var(--l4)}
.box{border-radius:14px;padding:10px 12px;margin:10px 0}
.b1{background:var(--l1b)}.b2{background:var(--l2b)}.b3{background:var(--l3b)}.b4{background:var(--l4b)}
.trick{background:var(--tip);color:var(--tipink);border:2px dashed #e0b800;font-weight:600}
.trick::before{content:"🧠 Memory trick: ";font-weight:800}
.ok{background:var(--goodb)}.bad{background:var(--badb)}.mid{background:var(--midb)}
.grid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))}
table{width:100%;max-width:100%;border-collapse:collapse;font-size:.86rem;display:table;table-layout:auto}
th,td{padding:6px 6px;overflow-wrap:anywhere;word-break:normal;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--l3b)}
td.t{background:var(--goodb);font-weight:700}td.f{background:var(--badb);font-weight:700}
.tt td,.tt th{text-align:center;font-family:Consolas,monospace}
.flow{display:flex;flex-direction:column;gap:6px;margin:10px 0}.step{border-radius:12px;padding:10px 12px;font-weight:700}.arrow{text-align:center;font-weight:800;color:var(--muted)}
.qa{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:10px 12px;margin:8px 0}.qa .q{margin:0 0 6px;font-weight:700}.qa p{margin:6px 0}.qa .q+p{margin-top:0}
.big{font-size:1.1rem;text-align:center}
footer{text-align:center;color:var(--muted);margin-top:24px;font-size:.9rem}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
header{border-radius:22px;padding:24px 20px;color:#fff;background:linear-gradient(135deg,#2563eb,#7c3aed 45%,#e11d48);margin-bottom:12px}
header h1{margin:0 0 6px;font-size:1.6rem;line-height:1.2}header p{margin:0;opacity:.95}
details{background:var(--card);border:2px dashed var(--line);border-radius:14px;padding:10px 12px;margin:8px 0}summary{cursor:pointer;font-weight:700}`,
  html: `<div class="wrap">

<nav>
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Meaning</a><a href="#c2">2️⃣ Standards</a><a href="#c3">3️⃣ Good Argument</a><a href="#c4">4️⃣ CT Principles</a><a href="#c5">5️⃣ Thinkers</a><a href="#c6">6️⃣ Barriers</a><a href="#c7">7️⃣ Benefits</a><a href="#c8">8️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">Learning to think for yourself: disciplined, higher-order thinking</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Meaning</b></td><td>skills + dispositions to identify, analyze and evaluate arguments and truth claims</td></tr>
    <tr><td><b>Standards</b></td><td>8: clarity, precision, accuracy, relevance, consistency, logical correctness, completeness, fairness</td></tr>
    <tr><td><b>Good argument</b></td><td>5 principles: structural, relevance, acceptability, sufficiency, rebuttal</td></tr>
    <tr><td><b>Critical thinking</b></td><td>7 principles: fallibility, truth seeking, clarity, burden of proof, charity, suspension of judgment, resolution</td></tr>
    <tr><td><b>Thinkers</b></td><td>critical vs uncritical traits</td></tr>
    <tr><td><b>Barriers</b></td><td>egocentrism, sociocentrism, unwarranted assumptions, relativism, wishful thinking</td></tr>
    <tr><td><b>Benefits</b></td><td>classroom, life, democracy, personal liberation</td></tr>
  </table>
  <div data-b="3" class="box trick">Lower-order thinking = absorb and repeat. <b>Higher-order thinking</b> = active, intelligent <b>evaluation</b> of ideas and information.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Meaning of critical thinking <span class="badge">Lesson 1</span></h2>
  <div data-b="1" class="box b1"><b>Critical thinking</b> = a wide range of <b>cognitive skills and intellectual dispositions</b> needed to effectively <b>identify, analyze and evaluate arguments and truth claims</b>.</div>
  <ul data-b="2">
    <li><b>Critical</b> = involving skilled judgment or observation: thinking <b>clearly and intelligently</b>.</li>
    <li>Also helps to discover and overcome <b>personal preconceptions and biases</b>, give convincing reasons, and make reasonable decisions about what to <b>believe and do</b>.</li>
    <li>Being intelligent is <b>not enough</b>. It is thinking clearly, fairly, rationally, objectively and independently, not swayed by irrelevant emotions. Aim: <b>well-reasoned, justifiable conclusions</b>.</li>
  </ul>
  <table data-b="3">
    <tr><th>Thinker</th><th>Definition</th><th>Key points</th></tr>
    <tr><td><b>John Dewey</b></td><td><b>active, persistent, careful</b> consideration of a belief in light of the <b>grounds</b> supporting it and the further conclusions it leads to</td><td><b>active</b> (not passive), <b>persistent</b> (not jumping to conclusions), <b>grounds</b> (reasons and implications)</td></tr>
    <tr><td><b>Edward Glaser</b></td><td>(1) <b>attitude</b> of thoughtfulness about problems, (2) <b>knowledge</b> of methods of logical enquiry, (3) <b>skill</b> in applying them</td><td>uses "evidence" for "grounds"; it is skills <b>and</b> disposition to use them</td></tr>
    <tr><td><b>Robert Ennis</b></td><td><b>reasonable, reflective</b> thinking focused on <b>deciding what to believe or do</b></td><td>adds <b>decision making</b></td></tr>
    <tr><td><b>Richard Paul</b></td><td>improving thinking by skillfully taking charge of its structures and imposing <b>intellectual standards</b></td><td><b>metacognition</b>: thinking about one's thinking</td></tr>
    <tr><td><b>Michael Scriven</b></td><td><b>skilled and active interpretation and evaluation</b> of observations, communications, information and argumentation</td><td>an academic competency like reading and writing; must meet standards; interpretation + evaluation</td></tr>
  </table>
  <div data-b="4" class="box trick"><b>D-G-E-P-S</b>: <b>D</b>ewey (active, grounds) · <b>G</b>laser (attitude, knowledge, skill) · <b>E</b>nnis (decide) · <b>P</b>aul (thinking about thinking) · <b>S</b>criven (interpret + evaluate).</div>
  <p data-b="5"><b>Criticocreative thinking</b> = critical + creative. "Critical" sounds negative, but good evaluation also needs <b>imagination</b>: alternatives, other viewpoints, other scenarios. Critical thinking = evaluative thinking with <b>both criticism and creativity</b>, concerned with the quality of reasoning.</p>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Standards of critical thinking 🔥 <span class="badge">Lesson 2</span></h2>
  <p data-b="1" class="sub">Not every thinking is critical: it must meet standards (a level or condition for acceptable thinking)</p>
  <table data-b="2">
    <tr><th>Standard</th><th>Meaning</th><th>Key points</th></tr>
    <tr><td><b>1. Clarity</b></td><td>clear understanding and expression of concepts, free of obscurity and vagueness</td><td>the <b>gateway standard</b>: if unclear, we cannot judge accuracy or relevance. Example: "What can be done about the education system in Ethiopia?" is unclear.</td></tr>
    <tr><td><b>2. Precision</b></td><td>being <b>exact</b>, accurate and careful</td><td>attend to details; ask "What exactly is the problem? the alternatives? the pros and cons?"</td></tr>
    <tr><td><b>3. Accuracy</b></td><td>having and using <b>correct, true information</b></td><td>"<b>Garbage in, garbage out</b>"; Rawls: truth is the first virtue of systems of thought</td></tr>
    <tr><td><b>4. Relevance</b></td><td>a question of <b>connections</b>; only points bearing on the issue</td><td>avoid distraction by irrelevant issues; ideas are relevant if logically connected</td></tr>
    <tr><td><b>5. Consistency</b></td><td>always having the same opinions or standards</td><td>inconsistent beliefs mean at least one is false. <b>Logical</b> inconsistency (beliefs that cannot all be true) and <b>practical</b> inconsistency (saying one thing, doing another)</td></tr>
    <tr><td><b>6. Logical correctness</b></td><td>reasoning correctly: well-founded conclusions from beliefs held</td><td>thoughts must be <b>mutually supporting</b> and make sense in combination</td></tr>
    <tr><td><b>7. Completeness</b></td><td>deep and thorough rather than shallow and superficial</td><td>not always possible (e.g. a short editorial)</td></tr>
    <tr><td><b>8. Fairness</b></td><td>open-minded, impartial, free of distorting biases</td><td>treat all relevant viewpoints alike; hard because we favor our own view</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>"Clever Pandas Always Read Carefully, Lest Careless Fools"</b> = <b>C</b>larity · <b>P</b>recision · <b>A</b>ccuracy · <b>R</b>elevance · <b>C</b>onsistency · <b>L</b>ogical correctness · <b>C</b>ompleteness · <b>F</b>airness (8).</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Principles of a good argument 🔥 <span class="badge">3.1</span></h2>
  <table data-b="1">
    <tr><th>Principle</th><th>Requires</th><th>Key points</th></tr>
    <tr><td><b>1. Structural</b></td><td>a <b>well-formed</b> argument</td><td>no contradicting premises, no premise contradicting the conclusion, no assuming the conclusion, no invalid deductive inference. Conclusion follows <b>necessarily</b> (deductive) or <b>probably</b> (inductive). Violates the <b>law of non-contradiction</b> if inconsistent.</td></tr>
    <tr><td><b>2. Relevance</b></td><td>only reasons whose <b>truth gives some evidence</b> for the conclusion</td><td>test: would the premise being true make the conclusion more likely? Should it count in deciding the conclusion? (Popularity of an idea is no sign it is good.)</td></tr>
    <tr><td><b>3. Acceptability</b></td><td>reasons likely to be accepted by a <b>mature, rational person</b></td><td>preferred to "truth": agreement depends on accepting premises; absolute truth is hard to establish; "true" often means "accepted as true"; a true premise may be inaccessible to the audience</td></tr>
    <tr><td><b>4. Sufficiency</b></td><td>relevant and acceptable reasons <b>sufficient in number and weight</b></td><td>hardest part: <b>weight</b> of evidence. Ask: enough? faulty causal analysis? key evidence missing?</td></tr>
    <tr><td><b>5. Rebuttal</b></td><td>an <b>effective rebuttal</b> of anticipated serious criticisms</td><td>fails by misrepresenting criticism, trivial objections, humor or ridicule, ignoring counterevidence, <b>attacking the critic</b> instead of the criticism</td></tr>
  </table>
  <div data-b="2" class="box trick"><b>S-R-A-S-R</b>: <b>S</b>tructure · <b>R</b>elevance · <b>A</b>cceptability · <b>S</b>ufficiency · <b>R</b>ebuttal.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Principles of critical thinking 🔥 <span class="badge">3.2</span></h2>
  <table data-b="1">
    <tr><th>Principle</th><th>Requires</th><th>Key points</th></tr>
    <tr><td><b>1. Fallibility</b></td><td>accept you may be <b>wrong</b></td><td>refusing = unwilling to change your mind; admitting fallibility signals honest inquiry</td></tr>
    <tr><td><b>2. Truth seeking</b></td><td>earnestly search for the truth or most defensible position</td><td>examine alternatives, welcome objections; lifelong; may not now have the truth</td></tr>
    <tr><td><b>3. Clarity</b></td><td>positions free of linguistic confusion</td><td>avoid vague, ambiguous, contradictory language</td></tr>
    <tr><td><b>4. Burden of proof</b></td><td>burden rests on whoever <b>sets forth the position</b></td><td>must give reasons if asked "Why?"; exception: well-established claims. Shifting the burden ("true unless you disprove it") = <b>arguing from ignorance</b></td></tr>
    <tr><td><b>5. Charity</b></td><td>reformulate an opponent's argument in its <b>strongest version</b></td><td>give the benefit of the doubt; let them amend; avoid attacking a weak version</td></tr>
    <tr><td><b>6. Suspension of judgment</b></td><td>if no good argument or equally strong positions, <b>suspend judgment</b></td><td>if a decision is needed, weigh benefits and harms; not an escape from hard decisions</td></tr>
    <tr><td><b>7. Resolution</b></td><td>an issue is <b>resolved</b> if one argument is structurally sound, relevant, acceptable, sufficient and rebuts all serious criticism</td><td>must accept the conclusion; <b>reopen</b> only with <b>new or reinterpreted evidence</b>, not old doubts</td></tr>
  </table>
  <div data-b="2" class="box trick"><b>F-T-C-B-C-S-R</b>: <b>F</b>allibility · <b>T</b>ruth seeking · <b>C</b>larity · <b>B</b>urden of proof · <b>C</b>harity · <b>S</b>uspension · <b>R</b>esolution.</div>
  <div data-b="3" class="box mid">Why are issues not resolved? Blind spot, rationally but not psychologically convinced, careless thinking, hidden agenda, wanting to win more than find a solution, or <b>deep disagreement</b> over fundamental assumptions.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Critical vs uncritical thinkers <span class="badge">Lesson 4</span></h2>
  <table data-b="1">
    <tr><th>Critical thinkers</th><th>Uncritical thinkers</th></tr>
    <tr><td>honest with themselves; acknowledge limits</td><td>pretend to know more; assume views are error-free</td></tr>
    <tr><td>see problems as <b>exciting challenges</b></td><td>see problems as nuisances or threats to ego</td></tr>
    <tr><td>strive for understanding, curious, patient with complexity</td><td>impatient with complexity; prefer to stay confused</td></tr>
    <tr><td>judge on <b>evidence</b>; defer if evidence is insufficient; revise when wrong</td><td>judge on <b>first impressions, gut reactions</b>; cling to views</td></tr>
    <tr><td>interested in others' ideas; listen even when disagreeing</td><td>self-preoccupied; think "How can I refute this?"</td></tr>
    <tr><td>avoid extremes; fair-minded, balanced</td><td>ignore balance; favor views supporting their own</td></tr>
    <tr><td>practice <b>restraint</b>; think before acting</td><td>follow feelings; act impulsively</td></tr>
    <tr><td>passion for clarity, precision, accuracy; aware of egocentrism, sociocentrism, wishful thinking</td><td>unclear, imprecise, inaccurate; fall prey to egocentrism, sociocentrism, relativism, unwarranted assumptions, wishful thinking</td></tr>
    <tr><td>skilled at <b>analyzing and evaluating</b> arguments; reason logically</td><td>misunderstand or evaluate unfairly; draw unsupported conclusions</td></tr>
    <tr><td><b>open-minded</b>; welcome criticism</td><td><b>closed-minded</b>; resist criticism</td></tr>
    <tr><td><b>independent</b>; not afraid to disagree with the group; intellectual courage</td><td><b>groupthink</b>; fear ideas challenging basic beliefs</td></tr>
    <tr><td>pursue truth; curious; <b>persevere</b></td><td>indifferent to truth; lack curiosity; give up</td></tr>
  </table>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Barriers to critical thinking 🔥 <span class="badge">Lesson 5</span></h2>
  <p data-b="1">Other common barriers: lack of background information, poor reading skills, bias, prejudice, superstition, peer pressure, conformism, provincialism, narrow- and closed-mindedness, distrust in reason, stereotyping, <b>scapegoating</b> (blaming the innocent), <b>rationalization</b> (inventing excuses to avoid real motives). Five major ones:</p>
  <table data-b="2">
    <tr><th>Barrier</th><th>Meaning</th><th>Forms / key points</th></tr>
    <tr><td><b>1. Egocentrism</b></td><td>seeing reality as <b>centered on oneself</b></td><td><b>Self-interested thinking</b> ("this benefits me, so it must be good": special pleading; doctors and malpractice laws) and <b>superiority bias</b> (overrating oneself, better-than-average effect)</td></tr>
    <tr><td><b>2. Sociocentrism</b></td><td><b>group-centered</b> thinking</td><td><b>Group bias</b> (my group is better; "mine-is-better" causes conflict and intolerance) and <b>conformism</b> (following the crowd and authority; peer pressure)</td></tr>
    <tr><td><b>3. Unwarranted assumptions and stereotypes</b></td><td><b>assumption</b> = taken for granted without proof; <b>unwarranted</b> = without good reason</td><td>warranted: umbrella when rain is forecast. <b>Stereotype</b> = judging individuals by group membership (from printing "stereotype" plates); arises from <b>hasty generalization</b> (small sample); media encourage it</td></tr>
    <tr><td><b>4. Relativistic thinking</b></td><td>truth is a matter of <b>opinion</b></td><td><b>Subjectivism</b> (individual opinion), <b>cultural relativism</b> (society's opinion: wine in Iran vs France). Most common: <b>moral relativism</b> (moral subjectivism, cultural moral relativism)</td></tr>
    <tr><td><b>5. Wishful thinking</b></td><td>believing something because you <b>wish it were true</b>, not because of evidence</td><td>invented comforting myths; healing crystals, quack cures, psychic predictions</td></tr>
  </table>
  <h3 data-b="3">Why cultural moral relativism is attractive, and its problems</h3>
  <ul data-b="4">
    <li><b>Attractions</b>: (1) deep, seemingly irresolvable moral disagreement; (2) seems to support <b>tolerance</b>.</li>
    <li><b>Problem 1</b>: deep disagreement does <b>not</b> show there is no objective truth (religion is another area of disagreement, yet God's existence is not mere opinion).</li>
    <li><b>Problem 2</b>: relativism does not necessarily support tolerance; in an intolerant society it implies you should be intolerant too.</li>
    <li><b>Lesson</b>: disagreement should teach <b>intellectual humility</b>, but we do not need relativism ("false and confused") to learn that.</li>
  </ul>
  <div data-b="5" class="box mid">⚠️ The module says it will discuss <b>four</b> barriers (egocentrism, sociocentrism, unwarranted assumptions and stereotype, relativistic thinking) but then covers <b>five</b>, adding wishful thinking. Learn all five.</div>
  <div data-b="6" class="box trick"><b>"Every Student Usually Rejects Wishes"</b> = <b>E</b>gocentrism · <b>S</b>ociocentrism · <b>U</b>nwarranted assumptions · <b>R</b>elativism · <b>W</b>ishful thinking.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Benefits of critical thinking <span class="badge">Lesson 6</span></h2>
  <p data-b="1">Teaches you to raise fundamental questions, reformulate them clearly, gather and assess information, reach reasoned conclusions, stay open-minded and communicate effectively. University is about teaching students to <b>think critically</b>, not just facts. It takes effort and practice.</p>
  <table data-b="2">
    <tr><th>Area</th><th>Benefit</th></tr>
    <tr><td><b>In the classroom</b></td><td>three skills: <b>understanding</b> others' arguments and beliefs, <b>critically evaluating</b> them, <b>developing and defending</b> your own well-supported arguments (e.g. writing on ethnic federalism). Skills are <b>transferable</b> to other subjects and personal life.</td></tr>
    <tr><td><b>In life: personal decisions</b></td><td>avoid foolish decisions about profession, relationships, behavior</td></tr>
    <tr><td><b>In life: democracy</b></td><td>informed, rational citizens; many societal problems (environmental destruction, poverty, ethnic conflict, corruption, human rights violations) stem from poor critical thinking</td></tr>
    <tr><td><b>In life: personal enrichment</b></td><td>frees us from unexamined assumptions and biases; "this is what I've been taught, but is it true?"; a self-directed, <b>examined life</b> and personal liberation</td></tr>
  </table>
  <div data-b="3" class="box trick">Benefits = <b>Class</b> (understand, evaluate, argue) + <b>Life</b> (decisions, democracy, liberation).</div>
</section>

<!-- 8 -->
<section id="c8" class="s4">
  <h2>8️⃣ Self-check exercise: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Define critical thinking.</b></p><p>A wide range of cognitive skills and intellectual dispositions needed to effectively identify, analyze and evaluate arguments and truth claims; to overcome personal biases; to give convincing reasons; and to make reasonable decisions about what to believe and do. It means thinking clearly, fairly, rationally, objectively and independently.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Discuss the major standards of critical thinking.</b></p><p><b>Clarity</b> (the gateway standard), <b>precision</b> (exactness), <b>accuracy</b> (true information), <b>relevance</b> (logical connection), <b>consistency</b> (logical and practical), <b>logical correctness</b> (well-founded conclusions), <b>completeness</b> (depth) and <b>fairness</b> (open-minded, impartial).</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Explain the principles of good argument and critical thinking.</b></p><p><b>Good argument</b>: structural (well-formed), relevance, acceptability, sufficiency, rebuttal. <b>Critical thinking</b>: fallibility (I may be wrong), truth seeking, clarity, burden of proof (on the claimant), charity (strongest version of opponent's view), suspension of judgment (when evidence is lacking or equal), resolution (accept a sound, rebutted argument; reopen only on new evidence).</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Compare and contrast critical and uncritical thinkers.</b></p><p>Critical thinkers are honest about their limits, base beliefs on evidence, listen open-mindedly, think independently, welcome criticism, are curious and persevere. Uncritical thinkers pretend to know more, rely on gut reactions or self-interest, are closed-minded, follow the crowd (groupthink), resist criticism and give up easily.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. Explain the common barriers of critical thinking.</b></p><p><b>Egocentrism</b> (self-interested thinking, superiority bias), <b>sociocentrism</b> (group bias, conformism), <b>unwarranted assumptions and stereotypes</b> (hasty generalization), <b>relativistic thinking</b> (subjectivism, cultural relativism), <b>wishful thinking</b> (believing what we wish). Others: bias, prejudice, scapegoating, rationalization.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. Discuss briefly the major benefits of critical thinking.</b></p><p><b>Classroom</b>: understand others' arguments, evaluate them critically, defend your own; skills are transferable. <b>Life</b>: avoid foolish personal decisions, support informed democratic decisions, and gain personal liberation from unexamined assumptions and biases.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">CT = skills + dispositions to identify, analyze, evaluate arguments and truth claims</div>
    <div class="box trick">Dewey: active, persistent, grounds · Glaser: attitude, knowledge, skill · Ennis: decide · Paul: metacognition · Scriven: interpret + evaluate</div>
    <div class="box trick">8 standards: clarity (gateway), precision, accuracy, relevance, consistency, logical correctness, completeness, fairness</div>
    <div class="box trick">5 good-argument principles: structural, relevance, acceptability, sufficiency, rebuttal</div>
    <div class="box trick">7 CT principles: fallibility, truth seeking, clarity, burden of proof, charity, suspension, resolution</div>
    <div class="box trick">Barriers: egocentrism, sociocentrism, unwarranted assumptions, relativism, wishful thinking</div>
    <div class="box trick">Egocentrism = self-interest + superiority bias · Sociocentrism = group bias + conformism</div>
    <div class="box trick">Relativism = subjectivism + cultural relativism</div>
    <div class="box trick">Benefits: classroom (understand, evaluate, defend) + life (decisions, democracy, liberation)</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Intelligence alone does <b>not</b> make someone a critical thinker.</li>
    <li>"Critical" does not mean negative; it includes <b>creative</b> thinking.</li>
    <li>Clarity is the <b>gateway</b> standard. Consistency has two kinds: <b>logical</b> and <b>practical</b>.</li>
    <li>Principle of good argument: <b>acceptability</b> (not "truth"). Principle of critical thinking: <b>clarity</b> (also a standard).</li>
    <li>Burden of proof is on the one who <b>makes the claim</b>; shifting it = arguing from ignorance.</li>
    <li>Charity = strongest version of the opponent's argument; not a weak "straw" version.</li>
    <li>Suspension of judgment is <b>not</b> a way to dodge hard decisions.</li>
    <li>Reopening an issue needs <b>new</b> evidence, not "old doubts in new clothing".</li>
    <li>Stereotypes come from <b>hasty generalization</b>. Not all assumptions are bad: only <b>unwarranted</b> ones.</li>
    <li>Deep disagreement does <b>not</b> prove there is no objective truth.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What is higher-order thinking?</b></p><p>The active, intelligent evaluation of ideas and information (not just absorbing and repeating).</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Name Dewey's three key points.</b></p><p>Critical thinking is active, persistent and careful, and based on the grounds supporting a belief.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. What are Glaser's three parts?</b></p><p>An attitude of thoughtfulness, knowledge of methods of logical enquiry, and skill in applying them.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Which definer stresses deciding what to believe or do?</b></p><p>Robert Ennis.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. What is metacognition?</b></p><p>Thinking about one's own thinking (Richard Paul).</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. What is criticocreative thinking?</b></p><p>Critical plus creative thinking: evaluation also needs imagination and alternative possibilities.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Which standard is the gateway standard?</b></p><p>Clarity.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. What does 'garbage in, garbage out' illustrate?</b></p><p>Accuracy: false information leads to bad decisions.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Two kinds of inconsistency?</b></p><p>Logical (beliefs that cannot all be true) and practical (words conflict with deeds).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Name the five principles of a good argument.</b></p><p>Structural, relevance, acceptability, sufficiency, rebuttal.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Why 'acceptability' instead of 'truth'?</b></p><p>Absolute truth is hard to establish, agreement depends on accepted premises, and 'true' often means 'accepted as true'.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Which principle is hardest to apply and why?</b></p><p>Sufficiency, because assigning weight to evidence is difficult.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Name some ways to fail the rebuttal principle.</b></p><p>Misrepresenting criticism, trivial objections, ridicule, ignoring counterevidence, attacking the critic.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Name the seven principles of critical thinking.</b></p><p>Fallibility, truth seeking, clarity, burden of proof, charity, suspension of judgment, resolution.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Who has the burden of proof?</b></p><p>The one who sets forth the position (the claimant).</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. What fallacy is shifting the burden of proof?</b></p><p>Arguing from ignorance.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. Name two forms of egocentrism.</b></p><p>Self-interested thinking and superiority bias.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. Name two forms of sociocentrism.</b></p><p>Group bias and conformism.</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. How do stereotypes form?</b></p><p>Through hasty generalization from a small sample.</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. Two forms of relativism?</b></p><p>Subjectivism and cultural relativism.</p></div>
  <div data-b="22" class="qa"><p class="q"><b>21. What is wishful thinking?</b></p><p>Believing something because you wish it were true, not because of good evidence.</p></div>
  <div data-b="23" class="qa"><p class="q"><b>22. Three classroom skills critical thinking gives?</b></p><p>Understanding others' arguments, critically evaluating them, and developing and defending your own.</p></div>
</section>

<footer>🍀 Master the 8 standards, the 5 + 7 principles, the critical vs uncritical traits and the 5 barriers, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
