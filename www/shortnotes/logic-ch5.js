window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["logic-ch5"] = {
  title: "Informal Fallacies",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Fallacy</a><a href="#c2">2️⃣ Relevance</a><a href="#c3">3️⃣ Weak Induction</a><a href="#c4">4️⃣ Presumption</a><a href="#c5">5️⃣ Ambiguity</a><a href="#c6">6️⃣ Confusions</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">22 informal fallacies in 5 groups</p>
  <table data-b="2">
    <tr><th>Group</th><th>Core problem</th><th>Fallacies</th></tr>
    <tr><td><b>Relevance (8)</b></td><td>premises <b>logically irrelevant</b> to conclusion (only emotionally relevant)</td><td>force, pity, people, against the person, accident, straw man, missing the point, red herring</td></tr>
    <tr><td><b>Weak induction (6)</b></td><td>premises relevant but <b>insufficient</b></td><td>unqualified authority, ignorance, hasty generalization, false cause, slippery slope, weak analogy</td></tr>
    <tr><td><b>Presumption (4)</b></td><td>premises <b>presume</b> what they should prove</td><td>begging the question, complex question, false dichotomy, suppressed evidence</td></tr>
    <tr><td><b>Ambiguity (2)</b></td><td><b>shift in meaning</b> or wrong reading</td><td>equivocation, amphiboly</td></tr>
    <tr><td><b>Grammatical analogy (2)</b></td><td>wrongly moving an attribute between <b>parts and whole</b></td><td>composition, division</td></tr>
  </table>
  <div data-b="3" class="box trick">Group order: <b>R-W-P-A-G</b> = Relevance · Weak induction · Presumption · Ambiguity · Grammatical analogy. Counts: <b>8 + 6 + 4 + 2 + 2 = 22</b>.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Fallacy in general <span class="badge">Lesson 1</span></h2>
  <div data-b="1" class="box b1"><b>Fallacy</b> = a defect in an argument (a mistake in reasoning) that consists in <b>something other than merely false premises</b>. It involves a mistake in reasoning, or an <b>illusion</b> that makes a bad argument look good (or both).</div>
  <ul data-b="2">
    <li>A fallacy is the <b>violation</b> of one or more criteria of a good argument: <b>relevance, acceptability, sufficiency, rebuttal</b>.</li>
    <li>Both deductive and inductive arguments can contain fallacies. If they do, they are <b>unsound</b> (deductive) or <b>uncogent</b> (inductive).</li>
  </ul>
  <table data-b="3">
    <tr><th></th><th>Formal fallacy</th><th>Informal fallacy</th></tr>
    <tr><td><b>Defect in</b></td><td><b>structure / form</b></td><td><b>content</b> (meaning of words, how statements and inferences are made)</td></tr>
    <tr><td><b>Detected by</b></td><td>mere <b>inspection of form</b></td><td>detailed <b>analysis of content</b> (they hide their true form)</td></tr>
    <tr><td><b>Found in</b></td><td><b>only deductive</b> arguments with identifiable forms (categorical, disjunctive, hypothetical syllogisms)</td><td>deductive <b>and</b> inductive arguments</td></tr>
    <tr><td><b>Examples</b></td><td>All A are B, all C are B, so all A are C (tigers, mammals). Affirming the consequent: If A then B; B; so A.</td><td>All factories are plants; all plants contain chlorophyll; so all factories contain chlorophyll ("plants" has two senses)</td></tr>
  </table>
  <div data-b="4" class="box mid">Aristotle identified 13 informal fallacies; later logicians added dozens. The module presents <b>22</b> in <b>5 groups</b>.</div>
  <div data-b="5" class="box trick"><b>Formal = Form</b> (look at the shape). <b>Informal = Information</b> (look at the content).</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Fallacies of relevance 🔥 <span class="badge">Lesson 2</span></h2>
  <p data-b="1" class="sub">Premises are logically irrelevant but psychologically relevant: the link is <b>emotional</b>. Called <b>non sequiturs</b> or argumentative leaps. Violates the <b>relevance principle</b>. Only <b>missing the point</b> has an irrelevant <b>conclusion</b>.</p>
  <table data-b="2">
    <tr><th>Fallacy</th><th>Meaning</th><th>Key points / example</th></tr>
    <tr><td><b>1. Appeal to force</b> (ad baculum, the "stick")</td><td>conclusion defended by a <b>threat</b> of harm to those who do not accept it</td><td>physical or psychological threat. "Drop the charge or I will torture your family." "Accept that the dental policy is fair, or lose your job." Mentioning a threat is not always a fallacy.</td></tr>
    <tr><td><b>2. Appeal to pity</b> (ad misericordiam)</td><td>supporting a conclusion by <b>evoking pity</b> unrelated logically to it</td><td>Give the headship to Oumer: six hungry children, wife needs an operation (relevant: qualification). <b>Legitimate</b> when people are in need through no fault of their own (earthquake orphans).</td></tr>
    <tr><td><b>3. Appeal to the people</b> (ad populum)</td><td>appeal to the desire to be loved, accepted, belong</td><td><b>Direct</b>: excite a crowd (mob mentality, demagogues). <b>Indirect</b>: aimed at individuals, via <b>bandwagon, vanity, snobbery</b>. "You are an American, aren't you, Mrs. Riley?"</td></tr>
    <tr><td><b>4. Argument against the person</b> (ad hominem)</td><td>attack the <b>arguer</b> instead of the <b>argument</b></td><td>always two arguers. Three forms: <b>abusive, circumstantial, tu quoque</b>.</td></tr>
    <tr><td><b>5. Accident</b></td><td>a <b>general rule</b> applied to a specific case it was not intended to cover</td><td>"Free speech is guaranteed, so do not arrest the man who incited a riot." An accidental feature makes the case an exception. Reverse of hasty generalization.</td></tr>
    <tr><td><b>6. Straw man</b></td><td><b>distort</b> an opponent's argument, knock down the distorted version, claim the real one is refuted</td><td>two arguers. Belay wants geographical federalism, the critic says he wants to return to the Derg, so reject it. Opposite of <b>charity</b>.</td></tr>
    <tr><td><b>7. Missing the point</b> (ignoratio elenchi, "ignorance of the proof")</td><td>premises support one conclusion but a <b>different</b> one is drawn</td><td>globalization hurts poor nations, so they should detach (correct: regulate it). A <b>catch-all</b>: use only if no other fallacy fits.</td></tr>
    <tr><td><b>8. Red herring</b></td><td>change the <b>subject</b> to a different (sometimes subtly related) one and claim victory</td><td>named from a smoked fish dragged across a hunting dog's trail. "You accuse us of polluting, but your paper company pollutes more." Or a flashy topic (sex, scandal).</td></tr>
  </table>
  <h3 data-b="3">Ad populum: indirect forms</h3>
  <table data-b="4">
    <tr><th>Form</th><th>Appeals to</th><th>Example</th></tr>
    <tr><td><b>Bandwagon</b></td><td>desire to be part of the group</td><td>most Ethiopians accept child circumcision, so you should too</td></tr>
    <tr><td><b>Vanity</b></td><td>desire to be admired like a celebrity</td><td>Lampard wears this shoe: wear it and be admired</td></tr>
    <tr><td><b>Snobbery</b></td><td>desire to be superior or different from the masses</td><td>"This wine is not for everyone. But you are different, aren't you?"</td></tr>
  </table>
  <h3 data-b="5">Ad hominem: three forms</h3>
  <table data-b="6">
    <tr><th>Form</th><th>Pattern</th><th>Example</th></tr>
    <tr><td><b>Abusive</b></td><td>A is of bad character, so A's argument should be rejected</td><td>reject Abebe's animal-rights proposal: he is a divorced drunk</td></tr>
    <tr><td><b>Circumstantial</b></td><td>"Of course X argues this way, look at his circumstances"</td><td>Haileselassie argues for help only to regain power</td></tr>
    <tr><td><b>Tu quoque</b> (you too)</td><td>you are a <b>hypocrite</b>: you do X yourself</td><td>doctor who smokes cannot tell me to quit (link: <b>consistency</b> standard)</td></tr>
  </table>
  <div data-b="7" class="box ok"><b>Not always fallacious:</b> pity (genuine need beyond one's control), people (position-to-know: polar residents on penguins; well-considered norms like the right to life), ad hominem (cross-examining a witness's honesty; circumstances that really bias, e.g. a doctors' association asking for a raise, judged by actual economic conditions).</div>
  <div data-b="8" class="box trick"><b>"Frogs Peck Pretty Plums, Always Seeking Moist Rocks"</b> = <b>F</b>orce · <b>P</b>ity · <b>P</b>eople · <b>P</b>erson · <b>A</b>ccident · <b>S</b>traw man · <b>M</b>issing the point · <b>R</b>ed herring (8).<br>Ad populum indirect: <b>B-V-S</b> (Bandwagon, Vanity, Snobbery). Ad hominem: <b>A-C-T</b> (Abusive, Circumstantial, Tu quoque).</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Fallacies of weak induction 🔥 <span class="badge">Lesson 3</span></h2>
  <p data-b="1" class="sub">Premises give <b>a shred of evidence</b> but not enough. Violates the <b>sufficiency principle</b>. Connection is real but too weak.</p>
  <table data-b="2">
    <tr><th>Fallacy</th><th>Meaning</th><th>Key points / example</th></tr>
    <tr><td><b>9. Appeal to unqualified authority</b> (ad verecundiam)</td><td>citing an authority whose <b>reliability is doubtful</b></td><td>unqualified (artist Worku on nutrition), biased, motive to lie, or an expert in <b>another field</b> (animal scientist on society). Authorities in controversial matters often disagree.</td></tr>
    <tr><td><b>10. Appeal to ignorance</b> (ad ignorantiam)</td><td>premises say nothing has been proved either way, then a <b>definite conclusion</b> is drawn</td><td>"No one has proved Haileselassie descends from David, so he does not" (and the reverse). Both directions are fallacious.</td></tr>
    <tr><td><b>11. Hasty generalization</b> (converse accident)</td><td>conclusion about a whole group from a <b>sample not representative</b></td><td>sample too <b>small</b> or not <b>random</b>. 10 young people read no book, so no young people do. A small sample is not always atypical; a large one is not always typical.</td></tr>
    <tr><td><b>12. False cause</b></td><td>depends on an <b>imagined causal connection</b></td><td>varieties below</td></tr>
    <tr><td><b>13. Slippery slope</b></td><td>assumes a <b>chain reaction</b> without enough evidence for the links</td><td>donkey slaughterhouse leads to eating donkey, then the whole country, then collapse of food culture. A variety of false cause; a negative argument from consequences.</td></tr>
    <tr><td><b>14. Weak analogy</b></td><td>analogy <b>not strong enough</b> for the conclusion</td><td>criminals are "cancer" so execute them. Test: (1) list shared attributes a, b, c; (2) is the conclusion attribute z causally or systematically related to them? Mice and humans (both mammals) = strong.</td></tr>
  </table>
  <h3 data-b="3">Exceptions to appeal to ignorance (not fallacious)</h3>
  <ul data-b="4">
    <li><b>Qualified researchers</b> fail to find evidence: a fruitless search is itself positive evidence (historians and Tewodros II's suicide).</li>
    <li><b>Courtroom</b>: presumed innocent; if guilt is not proved beyond reasonable doubt, "not guilty" is legitimate.</li>
  </ul>
  <h3 data-b="5">Sample quality (hasty generalization)</h3>
  <ul data-b="6">
    <li><b>Random</b>: every member has an equal chance of selection. <b>Size</b>: larger random sample = smaller <b>sampling error</b> (e.g. 60% sample vs 55% real = 5% error). Also <b>psychological factors</b>.</li>
  </ul>
  <h3 data-b="7">False cause: varieties</h3>
  <table data-b="8">
    <tr><th>Variety</th><th>Meaning</th><th>Example</th></tr>
    <tr><td><b>Post hoc ergo propter hoc</b></td><td>"after this, therefore because of this": X came before Y, so X caused Y</td><td>since I took office crime fell, so longer sentences work. Lies behind superstition.</td></tr>
    <tr><td><b>Non causa pro causa</b></td><td>"not the cause for the cause": cause and effect confused or wrongly assigned (not just timing)</td><td>successful executives earn over $100,000, so raise Ferguson's salary (mistakes effect for cause)</td></tr>
    <tr><td><b>Oversimplified cause</b></td><td>one cause picked from many, treated as the <b>sole</b> cause</td><td>falling freshman grades blamed only on Facebook time. Often self-serving (credit or blame).</td></tr>
  </table>
  <div data-b="9" class="box mid"><b>Correlation is not causation:</b> it may be coincidence (military spending and infant deaths; bananas), or a <b>common third factor</b> causes both (pet owners are healthier because of their social qualities).</div>
  <div data-b="10" class="box trick"><b>"A Is Having Fun Sliding Wildly"</b> = <b>A</b>uthority · <b>I</b>gnorance · <b>H</b>asty generalization · <b>F</b>alse cause · <b>S</b>lippery slope · <b>W</b>eak analogy (6).<br>False cause types: <b>P-N-O</b> (Post hoc, Non causa, Oversimplified).</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Fallacies of presumption 🔥 <span class="badge">Lesson 4</span></h2>
  <p data-b="1" class="sub">Premises <b>presume what they purport to prove</b> (not irrelevant, not merely insufficient).</p>
  <table data-b="2">
    <tr><th>Fallacy</th><th>Meaning</th><th>Key points / example</th></tr>
    <tr><td><b>15. Begging the question</b> (petitio principii, "request for the source")</td><td>illusion that inadequate premises give adequate support</td><td>3 forms below. Trigger phrases: "of course," "clearly," "after all," "obviously."</td></tr>
    <tr><td><b>16. Complex question</b></td><td><b>two or more questions</b> disguised as one, with a single answer</td><td>"Have you stopped cheating on exams?" Any yes or no admits the presumed condition. <b>Fix</b>: split into component questions. Different from a legal <b>leading question</b> (suggests the answer, no trick).</td></tr>
    <tr><td><b>17. False dichotomy</b> (false bifurcation, either-or)</td><td>"either A or B" presents <b>two unlikely alternatives</b> as the only ones</td><td>"Democracy came from the Gada system or Athens; not Athens; so Gada." Valid but unsound. Not a fallacy if one alternative is true or the options are exhaustive (Abay River in Ethiopia or South Africa).</td></tr>
    <tr><td><b>18. Suppressed evidence</b></td><td>ignores <b>important evidence</b> that outweighs the premises and requires another conclusion</td><td>invest in Somalia (ignores no peace); advertisements (KFC "barrel of fun"); ignoring changes over time (Poland after the Soviet bloc); quoting out of context (Second Amendment).</td></tr>
  </table>
  <h3 data-b="3">Three forms of begging the question</h3>
  <table data-b="4">
    <tr><th>Form</th><th>Description</th><th>Example</th></tr>
    <tr><td><b>1. Missing key premise</b> (most common)</td><td>a possibly false key premise is left out</td><td>"Murder is wrong, so abortion is wrong" (missing: abortion is murder)</td></tr>
    <tr><td><b>2. Restating</b></td><td>conclusion restates the premise in other words</td><td>"Anyone who preaches revolution has a vision, because without a vision he could not preach it"</td></tr>
    <tr><td><b>3. Circular reasoning</b></td><td>chain of inferences that goes in a circle</td><td>Harar brewery: finest beer, best chemist, can pay more, because it makes the finest beer</td></tr>
  </table>
  <div data-b="5" class="box mid"><b>Suppressed evidence vs begging the question (missing premise):</b> suppressed evidence leaves out a premise that requires a <b>different</b> conclusion; begging leaves out a premise needed to <b>support the stated</b> conclusion. They can overlap.</div>
  <div data-b="6" class="box trick"><b>"Big Cats Find Sleep"</b> = <b>B</b>egging the question · <b>C</b>omplex question · <b>F</b>alse dichotomy · <b>S</b>uppressed evidence (4).</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Ambiguity and grammatical analogy <span class="badge">Lesson 5</span></h2>
  <h3 data-b="1">Fallacies of ambiguity (link: the <b>clarity</b> principle)</h3>
  <table data-b="2">
    <tr><th>Fallacy</th><th>Meaning</th><th>Key points / example</th></tr>
    <tr><td><b>19. Equivocation</b></td><td>a word or phrase is used in <b>two different senses</b> in the argument</td><td>"obtuse" (angle vs stupid); "law" (statute vs law of gravity); "right" (morally correct vs a just claim). Ambiguity is typically the arguer's own creation. Convincing if the senses are subtly related; speeches may shift meaning across a long argument.</td></tr>
    <tr><td><b>20. Amphiboly</b></td><td>arguer <b>misinterprets an ambiguous statement</b> (syntactical ambiguity) made by someone else</td><td>dangling modifier (guide "standing in Mesqel Square, the building could be seen"); ambiguous pronoun ("Habtom told Megeressa that he had made a mistake"); wills and contracts ("my house and my clothes to Lemma and Mengistu": add "respectively" or "collectively").</td></tr>
  </table>
  <div data-b="3" class="box b3"><b>Equivocation vs amphiboly:</b> equivocation = ambiguity of a <b>word or phrase</b>, the arguer's own. Amphiboly = <b>syntactical</b> ambiguity of a statement, usually someone else's, misread by the arguer. They can occur together ("stewed" oysters: cooked vs intoxicated diners).</div>
  <h3 data-b="4">Fallacies of grammatical analogy</h3>
  <p data-b="5" class="sub">Grammatically similar to good arguments, so they look good but are bad.</p>
  <table data-b="6">
    <tr><th>Fallacy</th><th>Direction</th><th>Example</th></tr>
    <tr><td><b>21. Composition</b></td><td><b>parts to whole</b>: what is true of the parts is wrongly said true of the whole</td><td>each player is excellent, so the team is excellent; sodium and chlorine are poisons, so salt is poison</td></tr>
    <tr><td><b>22. Division</b></td><td><b>whole to parts</b> (reverse of composition)</td><td>salt is non-poisonous, so sodium and chlorine are; the Royal Society is over 300 years old, so General Merid (a member) is too</td></tr>
  </table>
  <div data-b="7" class="box ok"><b>Legitimate transfers:</b> every atom has mass, so the chalk has mass; every picket is white, so the fence is white; the chalk has mass, so its atoms have mass.</div>
  <div data-b="8" class="box trick"><b>Composition = Climb up</b> (parts to whole). <b>Division = Dive down</b> (whole to parts). Ambiguity: <b>E</b>quivocation = <b>E</b>xpression (word). <b>A</b>mphiboly = <b>A</b>rrangement (grammar).</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Commonly confused pairs 🔥</h2>
  <table data-b="1">
    <tr><th>Pair</th><th>How to tell them apart</th></tr>
    <tr><td><b>Straw man vs red herring</b></td><td>straw man: <b>distorts</b> the argument and knocks it down. Red herring: <b>ignores</b> it and changes the subject. Straw man always has two arguers (at least implicitly); red herring often does not.</td></tr>
    <tr><td><b>Missing the point vs straw man / red herring</b></td><td>straw man and red herring generate <b>new premises</b> (distorted or changed subject), and their conclusion fits those premises. Missing the point draws an <b>irrelevant conclusion from the original premises</b>. It is a catch-all.</td></tr>
    <tr><td><b>Composition vs hasty generalization</b></td><td>look at the <b>conclusion</b>. <b>Class statement</b> (collective: "fleas are numerous") = composition. <b>General statement</b> (distributive: "fleas are small", each and every one) = hasty generalization.</td></tr>
    <tr><td><b>Division vs accident</b></td><td>look at the <b>premises</b>. A <b>class statement</b> = division. A <b>general statement</b> (a rule) = accident.</td></tr>
    <tr><td><b>Accident vs hasty generalization</b></td><td>accident: <b>general to specific</b> (rule misapplied). Hasty generalization (converse accident): <b>specific to general</b>.</td></tr>
    <tr><td><b>Equivocation vs amphiboly</b></td><td>meaning of a word (arguer's own) vs grammar of a statement (misread from someone else).</td></tr>
    <tr><td><b>Suppressed evidence vs begging the question</b></td><td>leaves out a premise demanding a <b>different</b> conclusion vs a premise needed for the <b>same</b> conclusion.</td></tr>
    <tr><td><b>Complex question vs leading question</b></td><td>complex question tricks the respondent into admitting something (a fallacy). A leading question just suggests the answer (no fallacy).</td></tr>
  </table>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Fallacy = defect other than merely false premises. Formal = form (deductive only). Informal = content (both).</div>
    <div class="box trick">Relevance (8): force, pity, people, person, accident, straw man, missing the point, red herring</div>
    <div class="box trick">Weak induction (6): authority, ignorance, hasty generalization, false cause, slippery slope, weak analogy</div>
    <div class="box trick">Presumption (4): begging the question, complex question, false dichotomy, suppressed evidence</div>
    <div class="box trick">Ambiguity (2): equivocation, amphiboly. Grammatical analogy (2): composition, division</div>
    <div class="box trick">Ad populum: bandwagon, vanity, snobbery · Ad hominem: abusive, circumstantial, tu quoque</div>
    <div class="box trick">False cause: post hoc, non causa pro causa, oversimplified cause</div>
    <div class="box trick">Begging: missing premise, restating, circular</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>A fallacy is a defect <b>other than merely false premises</b>.</li>
    <li>Formal fallacies occur <b>only in deductive</b> arguments; informal ones in both.</li>
    <li>Relevance fallacies: premises irrelevant <b>logically</b>, relevant <b>psychologically</b>. Missing the point is the one with an irrelevant <b>conclusion</b>.</li>
    <li>Mentioning a threat, pity, popularity, an authority or a person's character is <b>not always</b> a fallacy. Check relevance and qualification.</li>
    <li>Appeal to ignorance has two exceptions: <b>qualified researchers</b> and <b>courtroom</b> presumption of innocence.</li>
    <li>Slippery slope is a variety of <b>false cause</b>. Post hoc = timing only; non causa = wrong cause or reversed.</li>
    <li>Fallacies of presumption are not irrelevant or insufficient: they <b>presume</b> the conclusion.</li>
    <li>False dichotomy is not a fallacy if the alternatives really are exhaustive or one of them is true.</li>
    <li>Not every part-to-whole transfer is a fallacy (mass, color).</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Define fallacy.</b></p><p>A defect in an argument, other than merely false premises, involving a mistake in reasoning or an illusion that makes a bad argument look good.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. How do formal and informal fallacies differ?</b></p><p>Formal: structural defect, found by inspecting form, only in deductive arguments. Informal: defect in content, found only by analyzing content, in deductive and inductive arguments.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Which principle do fallacies of relevance violate? Of weak induction?</b></p><p>Relevance principle; sufficiency principle.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Which relevance fallacy has an irrelevant conclusion?</b></p><p>Missing the point (ignoratio elenchi).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. What is appeal to force?</b></p><p>Defending a conclusion with a threat of harm to those who reject it.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. When is an appeal to pity legitimate?</b></p><p>When people are in need through no fault of their own (e.g. earthquake orphans) and the conclusion is about helping them.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Name the three indirect forms of appeal to the people.</b></p><p>Bandwagon, vanity, snobbery.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Name the three forms of ad hominem.</b></p><p>Abusive, circumstantial, tu quoque.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Which standard does tu quoque relate to?</b></p><p>Consistency (words versus deeds).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. What is the fallacy of accident?</b></p><p>Applying a general rule to a specific case it was not meant to cover.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Straw man vs red herring?</b></p><p>Straw man distorts the opponent's argument and attacks the distortion; red herring ignores it and changes the subject.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Why is it called a red herring?</b></p><p>A smoked fish dragged across the trail to lead hunting dogs astray.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Name the six fallacies of weak induction.</b></p><p>Unqualified authority, ignorance, hasty generalization, false cause, slippery slope, weak analogy.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Two exceptions to appeal to ignorance?</b></p><p>Fruitless searches by qualified researchers, and the courtroom presumption of innocence.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Hasty generalization arises when the sample is...?</b></p><p>Too small or not randomly selected (not representative).</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. Name the three varieties of false cause.</b></p><p>Post hoc ergo propter hoc, non causa pro causa, oversimplified cause.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. Two reasons a correlation does not prove causation?</b></p><p>It may be a coincidence, or a common third factor may cause both.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. What is the slippery slope fallacy?</b></p><p>Assuming a chain reaction of events will follow a first step, without sufficient evidence for the links.</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. How do you test an analogy?</b></p><p>List the shared attributes, then check whether the conclusion attribute is causally or systematically related to them.</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. Name the four fallacies of presumption.</b></p><p>Begging the question, complex question, false dichotomy, suppressed evidence.</p></div>
  <div data-b="22" class="qa"><p class="q"><b>21. Three forms of begging the question?</b></p><p>Leaving out a key premise, restating the premise as the conclusion, and circular reasoning.</p></div>
  <div data-b="23" class="qa"><p class="q"><b>22. Complex question vs leading question?</b></p><p>A complex question hides two questions to trap the respondent (fallacy); a leading question only suggests the answer (no fallacy).</p></div>
  <div data-b="24" class="qa"><p class="q"><b>23. When is an either-or argument not a false dichotomy?</b></p><p>When the alternatives are really exhaustive or one of them is true.</p></div>
  <div data-b="25" class="qa"><p class="q"><b>24. Equivocation vs amphiboly?</b></p><p>Equivocation: a word used in two senses. Amphiboly: a grammatically ambiguous statement misinterpreted.</p></div>
  <div data-b="26" class="qa"><p class="q"><b>25. Composition vs division?</b></p><p>Composition: parts to whole. Division: whole to parts.</p></div>
  <div data-b="27" class="qa"><p class="q"><b>26. How do you separate composition from hasty generalization?</b></p><p>Check the conclusion: a class (collective) statement means composition; a general (distributive) statement means hasty generalization.</p></div>
  <div data-b="28" class="qa"><p class="q"><b>27. How do you separate division from accident?</b></p><p>Check the premises: a class statement means division; a general statement (rule) means accident.</p></div>
</section>

<footer>🍀 Master the 22 fallacies in their 5 groups, the exceptions, and the confused pairs, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
