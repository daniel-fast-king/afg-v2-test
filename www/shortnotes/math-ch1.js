window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["math-ch1"] = {
  title: "Propositional Logic and Set Theory",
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
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`,
  html: `<div class="wrap">

<nav>
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Propositions</a><a href="#c2">2️⃣ Connectives</a><a href="#c3">3️⃣ Compound</a><a href="#c4">4️⃣ Equivalence</a><a href="#c5">5️⃣ Taut/Contra</a><a href="#c6">6️⃣ Quantifiers</a><a href="#c7">7️⃣ Arguments</a><a href="#c8">8️⃣ Sets</a><a href="#c9">9️⃣ Operations</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What this chapter is really about</p>
  <p data-b="2">Chapter 1 has <b>two halves</b> that are secretly the same thing. <b>Logic</b> tells you when a statement is true or false and when reasoning is valid. <b>Sets</b> are collections of objects, and the set operations are just logic in disguise.</p>
  <table data-b="3">
    <tr><th>Logic idea</th><th>Set idea</th></tr>
    <tr><td>and (∧)</td><td>intersection (∩)</td></tr>
    <tr><td>or (∨)</td><td>union (∪)</td></tr>
    <tr><td>not (¬)</td><td>complement (A′)</td></tr>
    <tr><td>implies (⟹)</td><td>subset (⊆)</td></tr>
    <tr><td>if and only if (⟺)</td><td>equal sets (=)</td></tr>
    <tr><td>De Morgan for ¬(p∧q)</td><td>De Morgan for (A∩B)′</td></tr>
  </table>
  <div data-b="4" class="box trick">Whenever a set proof confuses you, translate ∈ into a logic statement. “x ∈ A∩B” just means “x ∈ A <b>and</b> x ∈ B”. Then use logic laws.</div>
  <div data-b="5" class="box b4">🔥 Most test marks usually come from: <b>truth tables</b>, <b>negating quantifiers</b>, <b>valid arguments</b>, and <b>subset/power set/set operations</b>. Spend your time there.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Propositions <span class="badge">1.1.1</span></h2>
  <p data-b="1" class="sub">The building blocks of all logic</p>
  <h3 data-b="2">📚 What is a proposition?</h3>
  <ul data-b="3">
    <li>A <b>proposition (statement)</b> is a sentence that is <b>either True or False, but not both</b>.</li>
    <li>You do <b>not</b> need to know which one it is. “The 1000th digit of π is 7” is a proposition even if you cannot check it right now. It has a truth value, you just don’t know it.</li>
    <li>Only <b>declarative sentences</b> (sentences that claim something) can be propositions.</li>
  </ul>
  <table data-b="4">
    <tr><th>Sentence</th><th>Proposition?</th><th>Why</th></tr>
    <tr><td>2 is an even number.</td><td class="t">Yes (T)</td><td>True claim</td></tr>
    <tr><td>A triangle has four sides.</td><td class="t">Yes (F)</td><td>False claim</td></tr>
    <tr><td>Menelik ate chicken soup after Adwa.</td><td class="t">Yes (unknown)</td><td>Must be T or F, we just can’t check</td></tr>
    <tr><td>May God bless you!</td><td class="f">No</td><td>Exclamation</td></tr>
    <tr><td>Give me that book.</td><td class="f">No</td><td>Command</td></tr>
    <tr><td>What is your name?</td><td class="f">No</td><td>Question</td></tr>
    <tr><td>x² − 4 = 0</td><td class="f">No</td><td>Has variable x, truth depends on x (open statement, see section 6)</td></tr>
  </table>
  <div data-b="5" class="box trick">Ask: “Can I say <b>true!</b> or <b>false!</b> to it?” Questions, commands and exclamations fail. A sentence with an unknown variable also fails until x gets a value.</div>
  <h3 data-b="6">🏷️ Notation</h3>
  <ul data-b="7">
    <li>We name propositions with small letters: <b>p, q, r, s</b>.</li>
    <li>Truth values: <b>T</b> (true) and <b>F</b> (false).</li>
    <li>Example: p: “3 is odd” (T). q: “27 is prime” (F, since 27 = 3×9). r: “Addis Ababa is the capital of Ethiopia” (T). s: “Nairobi is the capital of Ethiopia” (F).</li>
  </ul>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ The five logical connectives <span class="badge">1.1.2</span></h2>
  <p data-b="1" class="sub">Words that join or change propositions</p>
  <table data-b="2">
    <tr><th>Name</th><th>Symbol</th><th>Read as</th></tr>
    <tr><td>Negation</td><td>¬p</td><td>not p</td></tr>
    <tr><td>Conjunction</td><td>p ∧ q</td><td>p and q</td></tr>
    <tr><td>Disjunction</td><td>p ∨ q</td><td>p or q</td></tr>
    <tr><td>Implication (conditional)</td><td>p ⟹ q</td><td>if p then q</td></tr>
    <tr><td>Bi-implication (equivalence)</td><td>p ⟺ q</td><td>p if and only if q</td></tr>
  </table>
  <div data-b="3" class="box trick">Five connectives = “<b>N</b>ice <b>A</b>nts <b>O</b>ften <b>I</b>nvite <b>I</b>nsects”: <b>N</b>ot, <b>A</b>nd, <b>O</b>r, <b>I</b>mplies, <b>I</b>ff. For ∧ think of the pointy <b>A</b> without its bar. ∨ is the first letter of the Latin word <i>vel</i> (or).</div>

  <h3 data-b="4">🔵 Negation ¬p</h3>
  <p data-b="5">Flips the truth value. If p is T then ¬p is F, and the other way round.</p>
  <table data-b="6" class="tt"><tr><th>p</th><th>¬p</th></tr><tr><td>T</td><td>F</td></tr><tr><td>F</td><td>T</td></tr></table>
  <p data-b="7">Example: p: “Addis Ababa is the capital of Ethiopia” (T). ¬p: “Addis Ababa is <i>not</i> the capital of Ethiopia” (F).</p>

  <h3 data-b="8">🟢 Conjunction p ∧ q (AND)</h3>
  <p data-b="9">True <b>only</b> when <b>both</b> are true.</p>
  <table data-b="10" class="tt"><tr><th>p</th><th>q</th><th>p ∧ q</th></tr><tr><td>T</td><td>T</td><td class="t">T</td></tr><tr><td>T</td><td>F</td><td>F</td></tr><tr><td>F</td><td>T</td><td>F</td></tr><tr><td>F</td><td>F</td><td>F</td></tr></table>
  <div data-b="11" class="box trick">AND is <b>strict</b>: one F anywhere kills it. Like a team project where everyone must pass.</div>
  <p data-b="12">Example: “3 is odd <b>and</b> 27 is prime” = T ∧ F = <b>F</b>. “3 is odd <b>and</b> Addis Ababa is the capital” = T ∧ T = <b>T</b>.</p>

  <h3 data-b="13">🟣 Disjunction p ∨ q (OR)</h3>
  <p data-b="14">False <b>only</b> when <b>both</b> are false.</p>
  <table data-b="15" class="tt"><tr><th>p</th><th>q</th><th>p ∨ q</th></tr><tr><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>T</td></tr><tr><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>F</td><td class="f">F</td></tr></table>
  <div data-b="16" class="box trick">OR is <b>generous</b>: one T anywhere saves it.</div>
  <div data-b="17" class="box mid">⚠️ <b>Inclusive OR.</b> In everyday English “football or cinema” often means one but not both (exclusive). In math logic, “or” is <b>inclusive</b>: doing both is allowed, so T ∨ T = T.</div>

  <h3 data-b="18">🟠 Implication p ⟹ q (IF…THEN)</h3>
  <p data-b="19">p is the <b>hypothesis / antecedent</b>. q is the <b>conclusion / consequent</b>. It is false <b>only</b> when p is true and q is false.</p>
  <table data-b="20" class="tt"><tr><th>p</th><th>q</th><th>p ⟹ q</th></tr><tr><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td class="f">F</td></tr><tr><td>F</td><td>T</td><td>T</td></tr><tr><td>F</td><td>F</td><td>T</td></tr></table>
  <div data-b="21" class="box trick"><b>Broken promise.</b> “If you pass, I buy you lunch.” The ONLY way I lied is: you passed (T) and I did not buy lunch (F). If you did not pass, I did not lie whatever I do. So F ⟹ anything = <b>T</b> (“true by default”).</div>
  <p data-b="22"><b>Examples:</b> “If 3 is odd then 27 is prime” = T ⟹ F = <b>F</b>. “If 3 is odd then Addis is the capital” = T ⟹ T = <b>T</b>.</p>
  <h3 data-b="23">🗣️ Six ways to say p ⟹ q</h3>
  <ul data-b="24">
    <li>If p, then q · q if p · p implies q</li>
    <li>p <b>only if</b> q · p is <b>sufficient</b> for q · q is <b>necessary</b> for p</li>
  </ul>
  <div data-b="25" class="box mid">⚠️ “p <b>only if</b> q” is p ⟹ q, <b>not</b> q ⟹ p. And “q <b>if</b> p” is also p ⟹ q (the “if” marks the hypothesis).</div>
  <div data-b="26" class="box trick">A → B : the <b>tail A</b> is <b>S</b>ufficient (<b>S</b>tarter, enough alone). The <b>head B</b> is <b>N</b>ecessary (the <b>N</b>eed, must be there).</div>

  <h3 data-b="27">🔴 Bi-implication p ⟺ q</h3>
  <p data-b="28">True when p and q have the <b>same</b> truth value. False when they differ.</p>
  <table data-b="29" class="tt"><tr><th>p</th><th>q</th><th>p ⟺ q</th></tr><tr><td>T</td><td>T</td><td class="t">T</td></tr><tr><td>T</td><td>F</td><td>F</td></tr><tr><td>F</td><td>T</td><td>F</td></tr><tr><td>F</td><td>F</td><td class="t">T</td></tr></table>
  <div data-b="30" class="box trick">⟺ = “<b>twins</b>”. Twins match, so T/T and F/F give T. Odd pair out gives F.</div>
  <ul data-b="31">
    <li>Examples: “2 &gt; 3 iff 5 &gt; 4” = F ⟺ T = <b>F</b>. “3 is odd iff 2 is prime” = T ⟺ T = <b>T</b>.</li>
    <li>Other ways to say it: p iff q · (p ⟹ q) and (q ⟹ p) · p is necessary and sufficient for q · p is equivalent to q.</li>
  </ul>

  <div data-b="32" class="box b3"><b>All five on one table</b>
  <table class="tt"><tr><th>p</th><th>q</th><th>¬p</th><th>p∧q</th><th>p∨q</th><th>p⟹q</th><th>p⟺q</th></tr>
  <tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td></tr>
  <tr><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td></tr>
  <tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td></tr>
  <tr><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr></table></div>
  <div data-b="33" class="box trick">Count the T’s in column order TT,TF,FT,FF: <b>∧ = TFFF</b> · <b>∨ = TTTF</b> · <b>⟹ = TFTT</b> · <b>⟺ = TFFT</b>. Say them out loud until automatic.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Compound propositions and truth tables <span class="badge">1.1.3</span></h2>
  <p data-b="1" class="sub">Joining many propositions together</p>
  <ul data-b="2">
    <li>A <b>compound proposition</b> is made by joining two or more propositions with connectives.</li>
    <li>With <b>n</b> propositions the truth table has <b>2ⁿ rows</b>. Two letters → 4 rows. Three letters → 8 rows. Four letters → 16 rows.</li>
    <li>Be careful with brackets. p ⟹ q ∧ r is meaningless until you bracket it: (p ⟹ q) ∧ r and p ⟹ (q ∧ r) are very different.</li>
  </ul>
  <div data-b="3" class="box b3"><b>Convention for brackets:</b> ∧ and ∨ bind <b>tighter</b> than ⟹ and ⟺. And ¬ goes first of all.<br>p ∧ q ⟹ r means (p ∧ q) ⟹ r · p ∨ q ⟺ r means (p ∨ q) ⟺ r · ¬q ⟹ ¬p means (¬q) ⟹ (¬p). Still, <b>always use brackets</b> yourself.</div>
  <div data-b="4" class="box trick">Order: <b>¬ first, then ∧ ∨, then ⟹ ⟺</b>. “<b>N</b>ever <b>A</b>sk <b>O</b>ld <b>I</b>nspectors <b>I</b>f…”</div>

  <h3 data-b="5">📝 How to build a truth table (step by step)</h3>
  <div data-b="6" class="flow">
    <div class="step b1">① List all T/F combinations of the letters (2ⁿ rows). Use the pattern TT, TF, FT, FF.</div><div class="arrow">⬇</div>
    <div class="step b2">② Add a column for each small piece (like ¬q or p∧q).</div><div class="arrow">⬇</div>
    <div class="step b3">③ Work from the inside out until the last column is the whole statement.</div>
  </div>
  <div data-b="7" class="box trick">For 3 letters use the fill pattern: p = TTTTFFFF, q = TTFFTTFF, r = TFTFTFTF (halve the block each time).</div>

  <h3 data-b="8">✍️ Worked example A: no table needed</h3>
  <p data-b="9">p = T, q = F, r = T, s = F. Find the value of (p ∧ q) ⟹ (r ∨ s).</p>
  <ol data-b="10"><li>p ∧ q = T ∧ F = <b>F</b>.</li><li>r ∨ s = T ∨ F = <b>T</b>.</li><li>F ⟹ T = <b>T</b>. ✅ Answer: <b>True</b>.</li></ol>

  <h3 data-b="11">✍️ Worked example B</h3>
  <p data-b="12">p, q, r, s = T, F, F, T. Find (p ∨ q) ⟹ (r ⟺ ¬s).</p>
  <ol data-b="13"><li>p ∨ q = T ∨ F = T.</li><li>¬s = ¬T = F.</li><li>r ⟺ ¬s = F ⟺ F = T.</li><li>T ⟹ T = <b>T</b>.</li></ol>

  <h3 data-b="14">✍️ Worked example C: full table of p ⟹ (q ⟹ p)</h3>
  <table data-b="15" class="tt"><tr><th>p</th><th>q</th><th>q ⟹ p</th><th>p ⟹ (q ⟹ p)</th></tr>
  <tr><td>T</td><td>T</td><td>T</td><td class="t">T</td></tr><tr><td>T</td><td>F</td><td>T</td><td class="t">T</td></tr><tr><td>F</td><td>T</td><td>F</td><td class="t">T</td></tr><tr><td>F</td><td>F</td><td>T</td><td class="t">T</td></tr></table>
  <p data-b="16">Last column is all T, so this is a <b>tautology</b> (section 5).</p>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Logical equivalence and related conditionals 🔥 <span class="badge">1.1.3</span></h2>
  <p data-b="1" class="sub">When do two statements say the same thing?</p>
  <div data-b="2" class="box b4 big"><b>P ≡ Q</b> when they have the <b>same truth value in every row</b>.</div>
  <h3 data-b="3">🔁 Converse, inverse, contrapositive</h3>
  <p data-b="4">Start with <b>p ⟹ q</b>.</p>
  <table data-b="5">
    <tr><th>Name</th><th>Form</th><th>What you do</th><th>Same as p ⟹ q?</th></tr>
    <tr><td><b>Converse</b></td><td>q ⟹ p</td><td>swap</td><td class="f">No</td></tr>
    <tr><td><b>Inverse</b></td><td>¬p ⟹ ¬q</td><td>negate both</td><td class="f">No</td></tr>
    <tr><td><b>Contrapositive</b></td><td>¬q ⟹ ¬p</td><td>swap <b>and</b> negate</td><td class="t">YES, equivalent</td></tr>
  </table>
  <div data-b="6" class="box trick">Converse = <b>C</b>hange places. Inverse = <b>I</b>nvert (negate) only. Contrapositive = <b>both</b> (change places + negate) and it is the one that <b>always matches</b>. Also: converse ≡ inverse (they are contrapositives of each other).</div>
  <h3 data-b="7">✍️ Example: “If Kidist lives in Addis Ababa, then she lives in Ethiopia”</h3>
  <ul data-b="8">
    <li><b>Converse:</b> If she lives in Ethiopia, then she lives in Addis. (not necessarily true!)</li>
    <li><b>Inverse:</b> If she does not live in Addis, then she does not live in Ethiopia. (not necessarily true!)</li>
    <li><b>Contrapositive:</b> If she does not live in Ethiopia, then she does not live in Addis. (always true when the original is)</li>
  </ul>
  <p data-b="9">Another: “If it is cold, then the lake is frozen.” Contrapositive: “If the lake is not frozen, then it is not cold.” Converse: “If the lake is frozen, then it is cold.”</p>
  <h3 data-b="10">✍️ Proof by truth table: p ⟹ q ≡ ¬q ⟹ ¬p</h3>
  <table data-b="11" class="tt"><tr><th>p</th><th>q</th><th>¬p</th><th>¬q</th><th>p⟹q</th><th>¬q⟹¬p</th><th>¬p⟹¬q</th></tr>
  <tr><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td><td>T</td></tr>
  <tr><td>T</td><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td></tr>
  <tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td></tr>
  <tr><td>F</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td><td>T</td></tr></table>
  <p data-b="12">Columns 5 and 6 are identical → equivalent. Column 7 (inverse) differs from column 5 in rows 2 and 3 → <b>not</b> equivalent.</p>

  <h3 data-b="13">📜 The laws (memorize these)</h3>
  <table data-b="14">
    <tr><th>Law</th><th>Statement</th></tr>
    <tr><td>Idempotent</td><td>p ∨ p ≡ p · p ∧ p ≡ p</td></tr>
    <tr><td>Commutative</td><td>p ∧ q ≡ q ∧ p · p ∨ q ≡ q ∨ p</td></tr>
    <tr><td>Associative</td><td>p ∧ (q ∧ r) ≡ (p ∧ q) ∧ r · same for ∨</td></tr>
    <tr><td>Distributive</td><td>p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) · p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)</td></tr>
    <tr><td><b>De Morgan</b></td><td>¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬(p ∨ q) ≡ ¬p ∧ ¬q</td></tr>
    <tr><td>Contrapositive</td><td>p ⟹ q ≡ ¬q ⟹ ¬p</td></tr>
    <tr><td>Double negation</td><td>¬(¬p) ≡ p</td></tr>
  </table>
  <div data-b="15" class="box trick"><b>De Morgan = “break the bar, change the sign.”</b> ¬(p ∧ q) → ¬p <b>∨</b> ¬q. The bar is pushed inside and ∧ and ∨ swap. Example: not (rich <b>and</b> famous) = not rich <b>or</b> not famous.</div>
  <div data-b="16" class="box b3"><b>Handy extra equivalence (very useful):</b> p ⟹ q ≡ ¬p ∨ q. Check it: the only F row of p ⟹ q is T,F, and ¬p ∨ q is F only when ¬p=F and q=F, i.e. p=T, q=F. Same! So the negation of p ⟹ q is <b>p ∧ ¬q</b>.</div>
  <div data-b="17" class="box ok">✅ Fact: P ≡ Q exactly when <b>P ⟺ Q is a tautology</b>.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Tautology and contradiction <span class="badge">1.1.4</span></h2>
  <div data-b="1" class="grid">
    <div class="box ok"><b>Tautology</b><br>Always <b>true</b>, whatever the truth values of the parts. Last column of the table is all T.</div>
    <div class="box bad"><b>Contradiction</b><br>Always <b>false</b>. Last column is all F.</div>
    <div class="box mid"><b>Contingency</b><br>Some T and some F (neither).</div>
  </div>
  <div data-b="2" class="box trick">Tautology = <b>T</b>ruth <b>T</b>otal. Contradiction = <b>C</b>an’t be true. Classic pair: p ∨ ¬p is always T (excluded middle), p ∧ ¬p is always F.</div>
  <h3 data-b="3">✍️ Examples</h3>
  <table data-b="4" class="tt"><tr><th>p</th><th>¬p</th><th>p ∨ ¬p</th><th>p ∧ ¬p</th></tr><tr><td>T</td><td>F</td><td class="t">T</td><td class="f">F</td></tr><tr><td>F</td><td>T</td><td class="t">T</td><td class="f">F</td></tr></table>
  <p data-b="5"><b>Tautology:</b> p ⟹ (p ∨ q) · (p ∧ (p ⟹ q)) ⟹ q (this is modus ponens!) · ((p⟹q) ∧ (q⟹r)) ⟹ (p⟹r) (syllogism).</p>
  <p data-b="6"><b>How to prove a tautology without a huge table:</b> assume it is <b>false</b> and show you get a clash. For (p ∧ (p ⟹ q)) ⟹ q to be F we need the left side T and q F. Left side T means p = T and p ⟹ q = T, which forces q = T. But q = F. Clash, so it can never be false.</p>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Open propositions and quantifiers 🔥 <span class="badge">1.2</span></h2>
  <p data-b="1" class="sub">Statements with variables</p>
  <h3 data-b="2">🧩 Open proposition (predicate)</h3>
  <ul data-b="3">
    <li>A sentence with <b>variable(s)</b> whose truth depends on what you plug in. Written P(x), Q(x), P(x,y).</li>
    <li>Examples: “x + 4 = −9”, “y is a city in Africa”, “x &gt; y”. None is T or F yet.</li>
    <li>Plug in a value and it becomes a proposition: “London is a city in Africa” (F).</li>
    <li>The <b>universe (universal set) U</b> is the collection of allowed values for the variable. <b>Always check U</b>! Answers change with U.</li>
    <li>An open proposition is a <b>tautology on U</b> if P(a) is true for <b>every</b> a in U (e.g. x² ≥ 0 over ℝ).</li>
  </ul>
  <h3 data-b="4">🔢 Three possibilities for P(x) on a universe U</h3>
  <ul data-b="5"><li>True for <b>all</b> x · true for <b>some</b> x · false for <b>all</b> x.</li></ul>
  <h3 data-b="6">🔷 The two quantifiers</h3>
  <div data-b="7" class="grid">
    <div class="box b1"><b>Universal ∀</b> “for all / every / each”<br>(∀x)P(x): every x in U has property P. Think <b>∀ = upside-down A (All)</b>.</div>
    <div class="box b3"><b>Existential ∃</b> “there exists / for some / at least one”<br>(∃x)P(x): at least one x has P. Think <b>∃ = backwards E (Exists)</b>.</div>
  </div>
  <div data-b="8" class="box b4"><b>How to decide the truth value</b><br>• (∀x)P(x) is <b>False</b> if you find <b>one counterexample</b>. It is True only if P holds for <b>every</b> element.<br>• (∃x)P(x) is <b>True</b> if you find <b>one example</b>. It is False only if <b>no</b> element works.</div>
  <div data-b="9" class="box trick"><b>∀ needs everyone (hard to prove, easy to break)</b>. <b>∃ needs just one (easy to prove, hard to break).</b> Like “all birds fly” (one penguin kills it) vs “some bird flies” (one sparrow proves it).</div>

  <h3 data-b="10">✍️ Worked examples (universe ℝ)</h3>
  <ul data-b="11">
    <li>(∀x)(x² + 1 ≥ 0): <b>True</b>, since x² ≥ 0 always.</li>
    <li>(∀x)(x &lt; x²): <b>False</b>. Counterexample x = ½, because ½ &lt; ¼ is false.</li>
    <li>(∃x)(x &lt; x²): <b>True</b>. Take x = −1: −1 &lt; 1.</li>
    <li>(∃x)(|x| = −1): <b>False</b>. Absolute value is never negative.</li>
    <li>(∃x ∈ ℝ)(x² − x = 0): <b>True</b>, x = 0 or x = 1.</li>
    <li>(∀x ∈ ℝ)(√(x²) = x): <b>False</b>. x = −2 gives √4 = 2 ≠ −2. (Really √(x²) = |x|.)</li>
    <li>(∃x ∈ ℚ)(3x² − 27 = 0): x² = 9, x = 3 ∈ ℚ, so <b>True</b>.</li>
    <li>(∃x ∈ ℝ)(∃y ∈ ℝ)(x² + y² = 9): <b>True</b>, x = 3, y = 0.</li>
  </ul>

  <h3 data-b="12">🔄 Negating quantifiers ⭐⭐⭐</h3>
  <div data-b="13" class="box b4 big"><b>¬(∀x)P(x) ≡ (∃x)¬P(x)</b><br><b>¬(∃x)P(x) ≡ (∀x)¬P(x)</b></div>
  <div data-b="14" class="box trick"><b>“Flip the quantifier, negate the inside.”</b> ∀ becomes ∃, ∃ becomes ∀, and the statement after it gets a ¬. It’s De Morgan again: “for all” is a giant AND, “exists” is a giant OR.</div>
  <ul data-b="15">
    <li>Not everyone passed ≡ <b>someone</b> did not pass.</li>
    <li>Nobody passed ≡ <b>everyone</b> did not pass.</li>
  </ul>
  <div data-b="16" class="box mid">⚠️ Negation of “x &lt; x²” is “x ≥ x²” (not “x &gt; x²”). Negation of “=” is “≠”. Negation of “&lt;” is “≥”. Negation of “and” is “or”.</div>
  <h3 data-b="17">✍️ Practice: negate</h3>
  <div data-b="18" class="qa"><p class="q"><b>a) For every rational r, the number 1/r is rational.</b></p><p>There exists a rational number r such that 1/r is <b>not</b> rational. (Indeed r = 0 works, 1/0 is undefined. So the original is false.)</p></div>
  <div data-b="19" class="qa"><p class="q"><b>b) There exists a rational r with r² = 2.</b></p><p>For every rational r, r² ≠ 2. (This negation is <b>true</b>: √2 is irrational.)</p></div>
  <div data-b="20" class="qa"><p class="q"><b>c) (∀x)(4x + 1 = 0)</b></p><p>(∃x)(4x + 1 ≠ 0).</p></div>

  <h3 data-b="21">🗣️ Translating English to symbols (with ⟹ and ∧)</h3>
  <table data-b="22">
    <tr><th>English</th><th>Symbols</th></tr>
    <tr><td>All rationals are reals</td><td>(∀x)(Q(x) ⟹ R(x))</td></tr>
    <tr><td>No rationals are reals</td><td>(∀x)(Q(x) ⟹ ¬R(x))</td></tr>
    <tr><td>Some rationals are reals</td><td>(∃x)(Q(x) ∧ R(x))</td></tr>
    <tr><td>Some rationals are not reals</td><td>(∃x)(Q(x) ∧ ¬R(x))</td></tr>
  </table>
  <div data-b="23" class="box trick"><b>ALL goes with ⟹</b> (“all A are B” = if A then B). <b>SOME goes with ∧</b> (“some A are B” = there is something that is A <b>and</b> B). Mixing them up is the #1 translation mistake.</div>

  <h3 data-b="24">🔀 Two quantifiers together</h3>
  <p data-b="25">Take U = integers and P(x,y): x + y = 5.</p>
  <table data-b="26">
    <tr><th>Statement</th><th>Meaning</th><th>Value</th></tr>
    <tr><td>(∃x)(∃y)P</td><td>some x and some y work</td><td class="t">T (4 + 1 = 5)</td></tr>
    <tr><td>(∀x)(∃y)P</td><td>for every x there is a y (y can depend on x)</td><td class="t">T (y = 5 − x)</td></tr>
    <tr><td>(∃x)(∀y)P</td><td>one single x works with every y</td><td class="f">F</td></tr>
    <tr><td>(∀x)(∀y)P</td><td>every pair works</td><td class="f">F (2 + 7 = 9)</td></tr>
  </table>
  <div data-b="27" class="box b3"><b>Order matters for mixed quantifiers!</b><br>(∀x)(∃y)(x &lt; y): “every number has a bigger one” = <b>True</b>.<br>(∃y)(∀x)(x &lt; y): “one number is bigger than all” = <b>False</b>.<br>Always: (∃y)(∀x)P ⟹ (∀x)(∃y)P, but <b>not</b> the reverse. Two of the <b>same</b> quantifier can swap freely.</div>
  <div data-b="28" class="box trick"><b>(∀x)(∃y)</b>: “<b>Y</b> is chosen <b>after</b> seeing x” (flexible). <b>(∃y)(∀x)</b>: “<b>y</b> is picked <b>first</b>, must beat everyone” (rigid).</div>
  <h3 data-b="29">✍️ Finite-domain example</h3>
  <p data-b="30">P(x,y): x − y &lt; 0, with x ∈ A = {3,5,8}, y ∈ B = {3,6,10}. Is (∃y ∈ B)(∀x ∈ A)P true? Try y = 10: 3−10, 5−10, 8−10 are all negative. <b>True.</b></p>
  <p data-b="31">P(x,y): x/y &lt; 1, x ∈ {2,3,5}, y ∈ {2,4,6}. Is (∀x ∈ A)(∃y ∈ B)P true? x=2: y=4 gives 0.5 ✔. x=3: y=4 gives 0.75 ✔. x=5: y=6 gives 0.83 ✔. <b>True.</b></p>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Arguments and validity 🔥 <span class="badge">1.3</span></h2>
  <p data-b="1" class="sub">Is the reasoning correct?</p>
  <ul data-b="2">
    <li>An <b>argument</b> says that premises (hypotheses) p₁, p₂, …, pₙ lead to a <b>conclusion</b> Q. Written p₁, p₂, …, pₙ ⊢ Q.</li>
    <li><b>Valid</b>: whenever <b>all premises are true</b>, the conclusion is <b>also true</b>. Otherwise <b>invalid</b>.</li>
    <li>Validity depends on the <b>form</b> only, not on the meaning of the sentences.</li>
    <li>Same fact as before: the argument is valid exactly when (p₁ ∧ p₂ ∧ … ∧ pₙ) ⟹ Q is a <b>tautology</b>.</li>
  </ul>
  <div data-b="3" class="box trick">Truth-table test = <b>“find the bad row.”</b> Circle every row where <b>all premises are T</b>. If the conclusion is <b>T in all of them</b> → valid. If <b>one</b> of those rows has conclusion F → invalid.</div>

  <h3 data-b="4">✍️ Example 1: p ⟹ q, ¬q ⊢ ¬p</h3>
  <table data-b="5" class="tt"><tr><th>p</th><th>q</th><th>¬p</th><th>¬q</th><th>p⟹q</th></tr>
  <tr><td>T</td><td>T</td><td>F</td><td>F</td><td>T</td></tr><tr><td>T</td><td>F</td><td>F</td><td>T</td><td>F</td></tr><tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td></tr><tr><td class="t">F</td><td class="t">F</td><td class="t">T</td><td class="t">T</td><td class="t">T</td></tr></table>
  <p data-b="6">Premises (p⟹q and ¬q) are both T only in row 4, and there ¬p is T. <b>Valid</b> (modus tollens).</p>
  <h3 data-b="7">✍️ Example 2: p ⟹ q, ¬q ⟹ r ⊢ p (invalid)</h3>
  <p data-b="8">Rows 5, 6, 7 (p = F) make both premises T but the conclusion p is F. <b>Invalid.</b></p>
  <h3 data-b="9">✍️ Example 3: “If it rains, crops will be good. It did not rain. Therefore crops were not good.”</h3>
  <p data-b="10">p ⟹ q, ¬p ⊢ ¬q. Take p = F, q = T: p ⟹ q is T, ¬p is T, but ¬q is F. <b>Invalid</b> (denying the antecedent). Crops can be good from irrigation.</p>
  <div data-b="11" class="grid">
    <div class="box ok"><b>✅ Valid forms</b><br>p ⟹ q, p ⊢ q (modus ponens)<br>p ⟹ q, ¬q ⊢ ¬p (modus tollens)</div>
    <div class="box bad"><b>❌ Invalid forms</b><br>p ⟹ q, q ⊢ p (affirm the consequent)<br>p ⟹ q, ¬p ⊢ ¬q (deny the antecedent)</div>
  </div>
  <div data-b="12" class="box trick">Rain → wet ground. Wet ground does not prove rain (sprinkler!). No rain does not prove dry ground. Only <b>“p true”</b> or <b>“q false”</b> gives a valid move.</div>

  <h3 data-b="13">🛠️ Rules of inference (the 10 valid moves)</h3>
  <table data-b="14">
    <tr><th>Rule</th><th>Shape</th></tr>
    <tr><td>1. Modus Ponens</td><td>p, p ⟹ q ⊢ q</td></tr>
    <tr><td>2. Modus Tollens</td><td>¬q, p ⟹ q ⊢ ¬p</td></tr>
    <tr><td>3. Syllogism</td><td>p ⟹ q, q ⟹ r ⊢ p ⟹ r</td></tr>
    <tr><td>4. Adjunction</td><td>p, q ⊢ p ∧ q  ·  and  p ⊢ p ∨ q</td></tr>
    <tr><td>5. Detachment (simplification)</td><td>p ∧ q ⊢ p (and ⊢ q)</td></tr>
    <tr><td>6. Modus Tollendo Ponens</td><td>p ∨ q, ¬p ⊢ q</td></tr>
    <tr><td>7. Modus Ponendo Tollens</td><td>¬(p ∧ q), p ⊢ ¬q</td></tr>
    <tr><td>8. Constructive Dilemma</td><td>(p⟹q) ∧ (r⟹s), p ∨ r ⊢ q ∨ s</td></tr>
    <tr><td>9. Equivalence</td><td>p ⟺ q, p ⊢ q</td></tr>
    <tr><td>10. Conditionalization</td><td>p ⊢ q ⟹ p</td></tr>
  </table>
  <div data-b="15" class="box trick"><b>Ponens = “Putting” (affirm p, get q)</b>. <b>Tollens = “Taking away” (deny q, get ¬p)</b>. Tollendo Ponens: <b>take away</b> one side of an OR and the other is <b>put</b> true.</div>

  <h3 data-b="16">📝 Formal proof method</h3>
  <p data-b="17">Write the premises first, then each new line with its <b>reason</b> (rule + line numbers). Stop when you reach the conclusion.</p>
  <h3 data-b="18">✍️ Example: show p ⟹ q, ¬q ⊢ ¬p</h3>
  <table data-b="19"><tr><th>#</th><th>Statement</th><th>Reason</th></tr>
  <tr><td>1</td><td>¬q</td><td>premise</td></tr><tr><td>2</td><td>p ⟹ q</td><td>premise</td></tr><tr><td>3</td><td>¬q ⟹ ¬p</td><td>contrapositive of (2)</td></tr><tr><td>4</td><td>¬p</td><td>modus ponens on (1), (3)</td></tr></table>
  <h3 data-b="20">✍️ Example: the canoe trip</h3>
  <p data-b="21">Premises: “It is not sunny and it is colder than yesterday.” “If we go swimming then it is sunny.” “If we do not go swimming then we take a canoe trip.” “If we take a canoe trip then we are home by sunset.” <b>Conclude:</b> home by sunset.</p>
  <p data-b="22">Let p = sunny, q = colder, r = swim, s = canoe, t = home by sunset.</p>
  <table data-b="23"><tr><th>#</th><th>Statement</th><th>Reason</th></tr>
  <tr><td>1</td><td>¬p ∧ q</td><td>premise</td></tr><tr><td>2</td><td>¬p</td><td>simplification of (1)</td></tr><tr><td>3</td><td>r ⟹ p</td><td>premise</td></tr><tr><td>4</td><td>¬r</td><td>modus tollens (2), (3)</td></tr><tr><td>5</td><td>¬r ⟹ s</td><td>premise</td></tr><tr><td>6</td><td>s</td><td>modus ponens (4), (5)</td></tr><tr><td>7</td><td>s ⟹ t</td><td>premise</td></tr><tr><td>8</td><td>t</td><td>modus ponens (6), (7) ✅</td></tr></table>
  <div data-b="24" class="box trick">Proof strategy: start from the <b>simplest</b> premise (often an ∧ you can split). Find who contains the thing you just got. Chain forward with ponens/tollens until the conclusion appears.</div>
  <h3 data-b="25">✍️ Translate a word argument</h3>
  <div data-b="26" class="qa"><p class="q"><b>“If the team is late, it cannot play. If the referee is here, the team can play. The team is late. Therefore the referee is not here.”</b></p>
  <p>L = team late, P = team can play, R = referee here. Premises: L ⟹ ¬P; R ⟹ P; L. Proof: (1) L premise. (2) L ⟹ ¬P premise. (3) ¬P modus ponens. (4) R ⟹ P premise. (5) ¬R modus tollens (3),(4). <b>Valid ✅</b>.</p></div>
  <div data-b="27" class="qa"><p class="q"><b>“If he studies medicine he gets a good job. If he gets a good job he gets a good wage. He did not get a good wage. So he did not study medicine.”</b></p>
  <p>m ⟹ j, j ⟹ w, ¬w ⊢ ¬m. Syllogism: m ⟹ w. Then modus tollens with ¬w gives ¬m. <b>Valid.</b></p></div>
</section>

<!-- 8 -->
<section id="c8" class="s1">
  <h2>8️⃣ Sets: the basics <span class="badge">1.4.1 to 1.4.2</span></h2>
  <p data-b="1" class="sub">Collections of objects</p>
  <ul data-b="2">
    <li>A <b>set</b> is a <b>well-defined collection</b> of objects. “Well-defined” means you can always decide if an object is in it or not.</li>
    <li>The objects are called <b>elements</b> or <b>members</b>. x ∈ A means “x is in A”. x ∉ A means “not in A”. Exactly one of the two is true.</li>
    <li>Convention: <b>capital letters</b> for sets, <b>lowercase</b> for elements.</li>
  </ul>
  <h3 data-b="3">🧰 Four ways to describe a set</h3>
  <table data-b="4">
    <tr><th>Method</th><th>Example</th></tr>
    <tr><td><b>Verbal</b></td><td>“the set of counting numbers less than ten”</td></tr>
    <tr><td><b>Roster / complete listing</b></td><td>{a, e, i, o, u} · {1, 2, 3, 4, 6, 8, 12, 24} (factors of 24)</td></tr>
    <tr><td><b>Partial listing</b></td><td>ℕ = {1, 2, 3, 4, …} · multiples of 5: {…, −10, −5, 0, 5, 10, …}</td></tr>
    <tr><td><b>Set-builder</b></td><td>A = {x | P(x)} or {x : P(x)} read “the set of all x such that P(x)”</td></tr>
  </table>
  <div data-b="5" class="box trick">Four methods = <b>V-R-P-S</b>: “<b>V</b>ery <b>R</b>eal <b>P</b>eople <b>S</b>tudy.” <b>V</b>erbal, <b>R</b>oster, <b>P</b>artial, <b>S</b>et-builder.</div>
  <ul data-b="6">
    <li><b>Order does not matter</b>: {a,b,c} = {c,a,b}.</li>
    <li><b>Repeats do not count</b>: {a,a,b,b,b} = {a,b}.</li>
    <li>In set-builder the letter is a placeholder: {x | P(x)} = {t | P(t)}.</li>
  </ul>
  <div data-b="7" class="box mid">⚠️ <b>Element vs set inside braces.</b> A = {a, b, {c}} has <b>three</b> elements: a, b and {c}. So {c} ∈ A but c ∉ A. Also B = {{a}} has <b>one</b> element, {a}, and a ∉ B. And C = {a, b, {a,b}, {a,{a}}} has <b>four</b> elements.</div>
  <div data-b="8" class="box trick">Braces are <b>boxes</b>. {c} is a box with c inside. A contains the box, not the loose c. Count the <b>top-level</b> items only.</div>

  <h3 data-b="9">✍️ Writing sets by listing (exercise 3)</h3>
  <ul data-b="10">
    <li>A = {x ∈ ℤ : −4 &lt; x ≤ 4} = {−3, −2, −1, 0, 1, 2, 3, 4} (−4 excluded, 4 included).</li>
    <li>B = {x ∈ ℤ : x² &lt; 5} = {−2, −1, 0, 1, 2}.</li>
    <li>C = {x ∈ ℕ : x³ &lt; 5} = {1} (since 2³ = 8).</li>
    <li>D = {x ∈ ℝ : x² − x = 0} = {0, 1}.</li>
    <li>E = {x ∈ ℝ : x² + 1 = 0} = ∅ (no real number squares to −1).</li>
  </ul>
  <h3 data-b="11">⭕ The empty set</h3>
  <p data-b="12">∅ or { } has <b>no elements</b>. ⚠️ {∅} is <b>not</b> empty: it has one element, ∅. Compare: an empty box vs a box that contains an empty box.</p>
  <h3 data-b="13">🔗 Relationships between sets</h3>
  <table data-b="14">
    <tr><th>Idea</th><th>Symbol</th><th>Meaning</th></tr>
    <tr><td><b>Subset</b></td><td>B ⊆ A</td><td>every element of B is in A: (∀x)(x ∈ B ⟹ x ∈ A)</td></tr>
    <tr><td><b>Not a subset</b></td><td>B ⊈ A</td><td>at least one element of B is not in A</td></tr>
    <tr><td><b>Equal</b></td><td>A = B</td><td>same elements: (∀x)(x ∈ A ⟺ x ∈ B). Same as A ⊆ B and B ⊆ A</td></tr>
    <tr><td><b>Proper subset</b></td><td>A ⊂ B</td><td>A ⊆ B <b>and</b> A ≠ B (B has something extra)</td></tr>
  </table>
  <div data-b="15" class="box trick"><b>∈ is for ELEMENTS, ⊆ is for SETS.</b> Left of ∈ is an object. Left of ⊆ must be a set. Wrong: “12 ⊂ A”. Right: “{12} ⊆ A”. For any set A: <b>∅ ⊆ A</b> and <b>A ⊆ A</b>. Subset <b>⊆</b> is like ≤, proper subset <b>⊂</b> is like &lt;.</div>
  <h3 data-b="16">✍️ True or false practice (A = positive even integers less than 15 = {2,4,6,8,10,12,14})</h3>
  <table data-b="17">
    <tr><th>Statement</th><th>Value</th><th>Why</th></tr>
    <tr><td>15 ∈ A</td><td class="f">F</td><td>15 odd and not less than 15</td></tr>
    <tr><td>−16 ∈ A</td><td class="f">F</td><td>negative</td></tr>
    <tr><td>∅ ∈ A</td><td class="f">F</td><td>∅ is not one of the 7 elements</td></tr>
    <tr><td>{2, 8, 14} ⊆ A</td><td class="t">T</td><td>all three are in A</td></tr>
    <tr><td>{2, 3, 4} ⊆ A</td><td class="f">F</td><td>3 ∉ A</td></tr>
    <tr><td>{2, 4} ∈ A</td><td class="f">F</td><td>{2,4} is a set, not an element of A</td></tr>
    <tr><td>∅ ⊂ A</td><td class="t">T</td><td>empty set is a subset and A is not empty</td></tr>
  </table>
  <h3 data-b="18">⚡ Power set</h3>
  <p data-b="19">P(A) = the set of <b>all subsets</b> of A. Example: A = {x,y,z} → P(A) = {∅, {x}, {y}, {z}, {x,y}, {x,z}, {y,z}, A}. That is <b>8</b> subsets.</p>
  <div data-b="20" class="box b4 big">A set with <b>n</b> elements has <b>2ⁿ</b> subsets and <b>2ⁿ − 1</b> proper subsets.</div>
  <div data-b="21" class="box trick">Each element has two choices: <b>in or out</b>. n elements → 2×2×…×2 = 2ⁿ. “Proper” removes the one subset that equals A itself, so subtract 1.</div>
  <table data-b="22" class="tt">
    <tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>8</th><th>10</th><th>20</th></tr>
    <tr><td>subsets</td><td>2</td><td>4</td><td>8</td><td>16</td><td>256</td><td>1024</td><td>1,048,576</td></tr>
    <tr><td>proper</td><td>1</td><td>3</td><td>7</td><td>15</td><td>255</td><td>1023</td><td>1,048,575</td></tr>
  </table>
  <h3 data-b="23">✍️ Reverse questions (given the count, find n)</h3>
  <ul data-b="24">
    <li>64 subsets → 2ⁿ = 64 → <b>n = 6</b>.</li>
    <li>31 proper subsets → 2ⁿ − 1 = 31 → 2ⁿ = 32 → <b>n = 5</b>.</li>
    <li>255 proper subsets → 2ⁿ = 256 → <b>n = 8</b>.</li>
    <li>No proper subset → <b>n = 0</b>, A = ∅.</li>
    <li>Exactly 1 subset → A = ∅ (yes, exists). Exactly 4 subsets → n = 2 (yes). Exactly 6 proper subsets → 2ⁿ = 7, <b>impossible</b>. Exactly 30 subsets → <b>impossible</b> (30 is not a power of 2).</li>
  </ul>
  <div data-b="25" class="box trick">Quick check: subsets count must be a power of 2 (1, 2, 4, 8, 16, 32, 64, 128, 256…). Proper-subset count must be one less than a power of 2 (0, 1, 3, 7, 15, 31, 63, 127, 255…).</div>
  <p data-b="26">Power set of the empty set: P(∅) = {∅}, which has 2⁰ = 1 element. So ∅ ∈ P(A) and ∅ ⊆ P(A) for any A, and A ∈ P(A).</p>
  <p data-b="27"><b>Universal set U:</b> the big set that contains everything we are talking about. Every set in the problem is a subset of U.</p>
</section>

<!-- 9 -->
<section id="c9" class="s3">
  <h2>9️⃣ Set operations and Venn diagrams 🔥 <span class="badge">1.4.3</span></h2>
  <p data-b="1" class="sub">Combining sets</p>
  <table data-b="2">
    <tr><th>Operation</th><th>Symbol</th><th>Definition</th><th>Logic twin</th></tr>
    <tr><td><b>Union</b></td><td>A ∪ B</td><td>{x : x ∈ A <b>or</b> x ∈ B}</td><td>∨</td></tr>
    <tr><td><b>Intersection</b></td><td>A ∩ B</td><td>{x : x ∈ A <b>and</b> x ∈ B}</td><td>∧</td></tr>
    <tr><td><b>Difference</b></td><td>A − B (or A\\B)</td><td>{x : x ∈ A and x ∉ B}</td><td>A ∧ ¬B</td></tr>
    <tr><td><b>Complement</b></td><td>A′</td><td>{x ∈ U : x ∉ A} = U − A</td><td>¬</td></tr>
    <tr><td><b>Symmetric difference</b></td><td>A Δ B</td><td>(A − B) ∪ (B − A)</td><td>exclusive or</td></tr>
  </table>
  <div data-b="3" class="box trick">∪ looks like a <b>U</b> for <b>U</b>nion (“everything together”). ∩ is the “<b>cap</b>” → <b>c</b>ommon part only. Δ = “<b>d</b>ifferent” (in exactly one of them). Disjoint sets: A ∩ B = ∅ (no overlap).</div>
  <h3 data-b="4">✍️ Worked example 1</h3>
  <p data-b="5">A = {0,1,3,5,6}, B = {1,2,3,4,6,7}.<br>A ∪ B = {0,1,2,3,4,5,6,7} · A ∩ B = {1,3,6} · A − B = {0,5} · B − A = {2,4,7} · A Δ B = {0,5,2,4,7} = {0,2,4,5,7}.</p>
  <div data-b="6" class="box mid">⚠️ A − B ≠ B − A in general. Example: {1,3,5} − {1,2} = {3,5} but {1,2} − {1,3,5} = {2}.</div>
  <h3 data-b="7">✍️ Worked example 2 (with complement)</h3>
  <p data-b="8">U = {1,2,3,…,12}. A = positive factors of 12 = {1,2,3,4,6,12}. B = odd integers in U = {1,3,5,7,9,11}.</p>
  <ul data-b="9">
    <li>A′ = {5,7,8,9,10,11} · B′ = {2,4,6,8,10,12}</li>
    <li>A ∪ B = {1,2,3,4,5,6,7,9,11,12} · A ∩ B = {1,3}</li>
    <li>(A ∪ B)′ = {8,10} · A′ ∩ B′ = {8,10} → <b>equal</b> (De Morgan!)</li>
    <li>(A ∩ B)′ = {2,4,5,6,7,8,9,10,11,12} · A′ ∪ B′ = the same set → <b>equal</b> (De Morgan!)</li>
  </ul>
  <div data-b="10" class="box mid">⚠️ A common slip: the module’s example says “A′ = {3,4}” for U = {0,1,2,3,4}, A = {3,4}. That is wrong. The correct complement is <b>A′ = {0,1,2}</b> (everything in U that is <b>not</b> in A).</div>

  <h3 data-b="11">📜 Key theorems</h3>
  <div data-b="12" class="grid">
    <div class="box b1"><b>Theorem 1.1</b><br>(A′)′ = A<br>A′ = U − A<br>A − B = A ∩ B′<br><b>(A ∪ B)′ = A′ ∩ B′</b><br><b>(A ∩ B)′ = A′ ∪ B′</b><br>A ⊆ B ⟺ B′ ⊆ A′</div>
    <div class="box b3"><b>Theorem 1.2</b><br>A ∪ B = B ∪ A · A ∩ B = B ∩ A<br>(A∪B)∪C = A∪(B∪C) · same for ∩<br><b>A ∪ (B ∩ C) = (A∪B) ∩ (A∪C)</b><br><b>A ∩ (B ∪ C) = (A∩B) ∪ (A∩C)</b></div>
  </div>
  <div data-b="13" class="box trick">Set De Morgan: <b>“break the bar, flip ∪ ↔ ∩.”</b> (A ∪ B)′ → A′ <b>∩</b> B′. Identical to the logic version.</div>
  <h3 data-b="14">✍️ Proof template: element chasing</h3>
  <p data-b="15">To prove two sets equal, show x is in one ⟺ x is in the other, translating each line into logic. Prove A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C):</p>
  <ol data-b="16">
    <li>x ∈ A ∪ (B ∩ C) ⟺ (x ∈ A) ∨ (x ∈ B ∩ C) (definition of ∪)</li>
    <li>⟺ (x ∈ A) ∨ (x ∈ B ∧ x ∈ C) (definition of ∩)</li>
    <li>⟺ (x ∈ A ∨ x ∈ B) ∧ (x ∈ A ∨ x ∈ C) (distributive law of logic)</li>
    <li>⟺ (x ∈ A ∪ B) ∧ (x ∈ A ∪ C) (definition of ∪)</li>
    <li>⟺ x ∈ (A ∪ B) ∩ (A ∪ C) (definition of ∩) ∎</li>
  </ol>
  <div data-b="17" class="box trick">Element chasing = <b>Unwrap → Use a logic law → Wrap back</b>. Prove A ⊆ B by: “Let x ∈ A. Then … so x ∈ B.”</div>
  <h3 data-b="18">✍️ Proof: A Δ B = (A ∪ B) − (A ∩ B)</h3>
  <p data-b="19">x ∈ A Δ B means x is in exactly one of A, B. Exactly one means “in at least one” (A ∪ B) but “not in both” (not in A ∩ B). That is the same as x ∈ (A ∪ B) − (A ∩ B). ∎ Also A Δ ∅ = A (the empty set adds and removes nothing) and A Δ A = ∅ (everything is in both, so nothing is in just one).</p>
  <h3 data-b="20">✍️ Example with Δ</h3>
  <p data-b="21">A = {2,4,6,8,9,10}, B = {3,5,7,9}. A − B = {2,4,6,8,10}, B − A = {3,5,7}, so A Δ B = {2,3,4,5,6,7,8,10}. (9 is in both, so it is dropped.) Also with A = {3,5,6,8,10}, B = {1,2,4,5,8,9}: A − B = {3,6,10}, B − A = {1,2,4,9}, so A Δ B = {1,2,3,4,6,9,10}.</p>

  <h3 data-b="22">🎨 Venn diagrams (how to shade)</h3>
  <p data-b="23">Draw a rectangle for U and circles inside for sets. Overlapping circles = sets with common elements.</p>
  <table data-b="24">
    <tr><th>Set</th><th>What to shade</th></tr>
    <tr><td>A ∪ B</td><td>both circles completely</td></tr>
    <tr><td>A ∩ B</td><td>only the overlap lens</td></tr>
    <tr><td>A′</td><td>everything in the rectangle <b>outside</b> circle A</td></tr>
    <tr><td>A − B</td><td>circle A but <b>not</b> the overlap (the crescent)</td></tr>
    <tr><td>A Δ B</td><td>both circles <b>except</b> the overlap</td></tr>
    <tr><td>(A ∪ B)′</td><td>outside both circles</td></tr>
    <tr><td>A′ ∩ B′</td><td>outside A <b>and</b> outside B → the same region as (A∪B)′</td></tr>
    <tr><td>A ⊆ B</td><td>circle A drawn <b>inside</b> circle B</td></tr>
    <tr><td>disjoint</td><td>two circles that do <b>not touch</b></td></tr>
  </table>
  <div data-b="25" class="box trick">Shading plan for any expression: shade each side on a <b>separate</b> diagram, then compare. If the shaded regions look the same, the identity holds. In a diagram, put elements in the <b>innermost region first</b> (the overlap), then fill outward. Elements outside all circles go in the rectangle.</div>
  <p data-b="26">Example: U = {1,…,12}, A = even = {2,4,6,8,10,12}, B = multiples of 3 = {3,6,9,12}. Overlap = {6,12}. Only A = {2,4,8,10}. Only B = {3,9}. Outside = {1,5,7,11}.</p>

  <h3 data-b="27">✍️ Misc. exercise answers</h3>
  <ul data-b="28">
    <li>∅ ∩ {∅} = <b>∅</b> · {∅, {∅}} − {{∅}} = <b>{∅}</b> · {∅, {∅}} − {∅} = <b>{{∅}}</b> · {{{∅}}} − ∅ = <b>{{{∅}}}</b> (removing nothing).</li>
    <li>A ∪ B = {a,b,c,d,e,x,y,z}, A ∩ B = {b,e,y}. If B − A = {x,z} then A = {a,b,c,d,e,y} (A ∪ B minus the part only in B). If A − B = ∅ then A ⊆ B so B = A ∪ B = the whole union.</li>
    <li>Prove “A ⊆ B and B ⊆ C ⟹ A ⊆ C”: let x ∈ A. Then x ∈ B (A ⊆ B), then x ∈ C (B ⊆ C). ∎</li>
  </ul>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ 1-page cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">∧ = TFFF<br>∨ = TTTF<br>⟹ = TFTT<br>⟺ = TFFT</div>
    <div class="box trick">p ⟹ q is F <b>only</b> for T then F (broken promise)</div>
    <div class="box trick">n letters → 2ⁿ rows</div>
    <div class="box trick">Contrapositive ¬q ⟹ ¬p ≡ original. Converse and inverse ≢ original.</div>
    <div class="box trick">De Morgan: break the bar, flip ∧/∨ (and ∪/∩)</div>
    <div class="box trick">¬(∀x)P ≡ (∃x)¬P<br>¬(∃x)P ≡ (∀x)¬P</div>
    <div class="box trick">ALL ↔ ⟹ · SOME ↔ ∧</div>
    <div class="box trick">Valid test: find a row with all premises T and conclusion F</div>
    <div class="box trick">Tautology all T · Contradiction all F</div>
    <div class="box trick">n elements → 2ⁿ subsets, 2ⁿ − 1 proper</div>
    <div class="box trick">∈ element ↔ set. ⊆ set ↔ set.</div>
    <div class="box trick">A − B = A ∩ B′ · A Δ B = (A∪B) − (A∩B)</div>
  </div>
  <div data-b="2" class="box bad">
    <b>🚨 Top exam traps</b>
    <ul>
      <li>Forgetting that F ⟹ anything is T.</li>
      <li>Confusing converse/inverse with contrapositive. Only contrapositive matches.</li>
      <li>Affirming the consequent or denying the antecedent (both invalid).</li>
      <li>Wrong negation: ¬(p ∧ q) is <b>¬p ∨ ¬q</b>, not ¬p ∧ ¬q.</li>
      <li>Not flipping the quantifier when negating.</li>
      <li>(∃y)(∀x) is <b>not</b> the same as (∀x)(∃y).</li>
      <li>Treating “c” and “{c}” as the same, or writing 12 ⊂ A instead of {12} ⊆ A.</li>
      <li>A − B vs B − A, and mixing up “proper” (2ⁿ − 1) with “all” (2ⁿ) subsets.</li>
      <li>Forgetting the universe U when taking complements or checking quantifiers.</li>
      <li>Open sentences (with x) and commands/questions are <b>not</b> propositions.</li>
    </ul>
  </div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Is “x + 2 = 5” a proposition?</b></p><p>No. It has a variable, so it is an open proposition until x is given a value.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. When is p ∨ q false?</b></p><p>Only when both p and q are false.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. When is p ⟹ q false?</b></p><p>Only when p is true and q is false.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. p = F, q = T. Value of p ⟺ q?</b></p><p>False (different values).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. How many rows for a table with 4 letters?</b></p><p>2⁴ = 16.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Contrapositive of “If it rains, Tigist does not walk”?</b></p><p>“If Tigist walks, then it does not rain.” (Negate both: ¬(¬walk) = walk, ¬rain.)</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Negate p ∧ q.</b></p><p>¬p ∨ ¬q (De Morgan).</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Negate p ⟹ q.</b></p><p>p ∧ ¬q.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Is p ∨ ¬p a tautology or a contradiction?</b></p><p>Tautology (always true).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Negate (∀x)(x² ≥ x).</b></p><p>(∃x)(x² &lt; x). (True, e.g. x = ½.)</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Is (∃y)(∀x)(x &lt; y) true over ℝ?</b></p><p>False. No single number exceeds every number.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Valid or invalid? “If p then q. q. So p.”</b></p><p>Invalid (affirming the consequent). Row p=F, q=T has both premises true and conclusion false.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. What rule: p ⟹ q, q ⟹ r so p ⟹ r?</b></p><p>Principle of syllogism.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. How many elements in {a, b, {c}}?</b></p><p>3. Is c ∈ it? No. Is {c} ∈ it? Yes.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Is {∅} the same as ∅?</b></p><p>No. ∅ has 0 elements; {∅} has 1 element.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. A has 5 elements. How many subsets and proper subsets?</b></p><p>32 subsets, 31 proper subsets.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. A = {1,3,5}, B = {1,2}. Find A − B, B − A, A Δ B.</b></p><p>A − B = {3,5}; B − A = {2}; A Δ B = {2,3,5}.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. U = {0,1,2,3,4}, A = {3,4}. Find A′.</b></p><p>{0,1,2}.</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. (A ∪ B)′ equals which set?</b></p><p>A′ ∩ B′ (De Morgan).</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. What does A ⊆ B mean in logic?</b></p><p>(∀x)(x ∈ A ⟹ x ∈ B).</p></div>
</section>

<footer>🍀 Truth tables, negations, subsets: practice these three and you’re ready. Go eat that exam! 🚀</footer>
</div>`
};
