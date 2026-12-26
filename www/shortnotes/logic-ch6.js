window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["logic-ch6"] = {
  title: "Categorical Propositions",
  css: `:root{--bg:#fff8ee;--ink:#241b3a;--muted:#6b6280;--card:#fff;--line:#e9dfcf;--l1:#2563eb;--l1b:#dbe8ff;--l2:#16a34a;--l2b:#dcfce7;--l3:#7c3aed;--l3b:#efe5ff;--l4:#e11d48;--l4b:#ffe1e7;--tip:#fff3b0;--tipink:#3b2f00;--good:#16a34a;--goodb:#dcfce7;--bad:#dc2626;--badb:#fee2e2;--mid:#ea7a0c;--midb:#fff0d9}
@media(prefers-color-scheme:dark){:root{--bg:#171226;--ink:#f4efff;--muted:#b2a9c9;--card:#231c38;--line:#3a3157;--l1:#7aa7ff;--l1b:#16254d;--l2:#4ade80;--l2b:#12351f;--l3:#b794ff;--l3b:#2c2050;--l4:#ff7a95;--l4b:#40152c;--tip:#4a3d00;--tipink:#ffe98a;--good:#4ade80;--goodb:#12351f;--bad:#f87171;--badb:#401717;--mid:#ffb454;--midb:#3d2a10}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Trebuchet MS","Segoe UI",Roboto,Arial,sans-serif;line-height:1.55;font-size:16px}
.wrap{max-width:800px;margin:0 auto;padding:16px 14px 90px}
nav{display:flex;flex-wrap:wrap;gap:8px;padding:6px 0 12px}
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

<nav><a href="#basics">Basics</a><a href="#attr">Quality, Quantity, Distribution</a><a href="#venn">Venn Diagrams</a><a href="#square">Squares of Opposition</a><a href="#test">Testing Immediate Inferences</a><a href="#ops">Conversion, Obversion, Contraposition</a><a href="#quiz">Self-Test</a></nav>
<section id="basics" class="s1">
<h2>1. Basics</h2>
<p data-b="1">A <b>categorical proposition</b> relates two classes: all or part of the <b>subject class (S)</b> is included in or excluded from the <b>predicate class (P)</b>.</p>
<div data-b="2" class="box b1"><b>Standard form:</b> Quantifier + Subject term + Copula + Predicate term<br>All (quantifier) · birds (S) · are (copula) · animals (P)</div>
<ul data-b="3"><li>Quantifiers: <b>All, No, Some</b></li><li>Copula: <b>are / are not</b></li><li><b>Some</b> means <b>at least one</b></li></ul>
</section>
<section id="attr" class="s2">
<h2>2. Quality, Quantity, Distribution</h2>
<table data-b="4"><tr><th>Name</th><th>Form</th><th>Quality</th><th>Quantity</th><th>Distributed</th></tr><tr><td><b>A</b></td><td>All S are P</td><td>Affirmative</td><td>Universal</td><td>S</td></tr><tr><td><b>E</b></td><td>No S are P</td><td>Negative</td><td>Universal</td><td>S and P</td></tr><tr><td><b>I</b></td><td>Some S are P</td><td>Affirmative</td><td>Particular</td><td>None</td></tr><tr><td><b>O</b></td><td>Some S are not P</td><td>Negative</td><td>Particular</td><td>P</td></tr></table>
<p data-b="5">A term is <b>distributed</b> when the proposition says something about <b>every</b> member of its class.</p>
<div data-b="6" class="box trick">Universals (A, E) distribute the subject. Negatives (E, O) distribute the predicate.</div>
</section>
<section id="venn" class="s3">
<h2>3. Venn Diagrams</h2>
<p data-b="7"><b>Shading</b> = the area is empty. <b>X</b> = at least one member exists there.</p>
<div data-b="8" class="grid"><div style="text-align:center"><b>A: All S are P</b><svg viewBox="0 0 160 100" style="width:100%;max-width:200px;display:block;margin:auto"><path d="M80 14.8A35 35 0 1 0 80 75.2A35 35 0 0 1 80 14.8Z" fill="#e11d48" opacity=".55"/><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="62" cy="45" r="35"/><circle cx="98" cy="45" r="35"/></g><g fill="currentColor" font-size="12"><text x="22" y="90">S</text><text x="132" y="90">P</text></g></svg></div><div style="text-align:center"><b>E: No S are P</b><svg viewBox="0 0 160 100" style="width:100%;max-width:200px;display:block;margin:auto"><path d="M80 14.8A35 35 0 0 1 80 75.2A35 35 0 0 1 80 14.8Z" fill="#e11d48" opacity=".55"/><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="62" cy="45" r="35"/><circle cx="98" cy="45" r="35"/></g><g fill="currentColor" font-size="12"><text x="22" y="90">S</text><text x="132" y="90">P</text></g></svg></div><div style="text-align:center"><b>I: Some S are P</b><svg viewBox="0 0 160 100" style="width:100%;max-width:200px;display:block;margin:auto"><text x="80" y="51" text-anchor="middle" font-size="18" font-weight="bold" fill="#e11d48">X</text><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="62" cy="45" r="35"/><circle cx="98" cy="45" r="35"/></g><g fill="currentColor" font-size="12"><text x="22" y="90">S</text><text x="132" y="90">P</text></g></svg></div><div style="text-align:center"><b>O: Some S are not P</b><svg viewBox="0 0 160 100" style="width:100%;max-width:200px;display:block;margin:auto"><text x="45" y="51" text-anchor="middle" font-size="18" font-weight="bold" fill="#e11d48">X</text><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="62" cy="45" r="35"/><circle cx="98" cy="45" r="35"/></g><g fill="currentColor" font-size="12"><text x="22" y="90">S</text><text x="132" y="90">P</text></g></svg></div></div>
</section>
<section id="square" class="s4">
<h2>4. Squares of Opposition</h2>
<div data-b="9"><h3>Modern (Boolean)</h3><p>Only <b>contradiction</b> works: <b>A ↔ O</b> and <b>E ↔ I</b> always have opposite truth values. Everything else is <b>logically undetermined</b>.</p></div>
<div data-b="10"><h3>Traditional (Aristotelian)</h3><p>Used when the terms refer to <b>existing things</b> (existential import), so it allows more inferences.</p></div>
<table data-b="11"><tr><th>Relation</th><th>Pair</th><th>Rule</th></tr><tr><td>Contradictory</td><td>A–O, E–I</td><td>Opposite truth values</td></tr><tr><td>Contrary</td><td>A–E</td><td>Not both true (can both be false)</td></tr><tr><td>Subcontrary</td><td>I–O</td><td>Not both false (can both be true)</td></tr><tr><td>Subalternation</td><td>A→I, E→O</td><td>Truth flows down, falsity flows up</td></tr></table>
<div data-b="12" class="box trick">Truth trickles DOWN, falsity floats UP.</div>
</section>
<section id="test" class="s1">
<h2>5. Testing Immediate Inferences</h2>
<p data-b="13">An <b>immediate inference</b> has only <b>one premise</b>. Assume it is true; if the conclusion must then be true, it is <b>valid</b>.</p>
<div data-b="14" class="box ok">Some T are not M. ∴ It is false that all T are M. <b>Valid</b> (contradiction)</div>
<div data-b="15" class="box bad">It is false that all M are C. ∴ No M are C. <b>Invalid</b> (A to E is undetermined)</div>
<p data-b="16"><b>With Venn diagrams:</b> valid if the conclusion's information is already in the premise diagram. "It is false that" reverses the diagram (shading ↔ X).</p>
<div data-b="17" class="box mid"><b>Existential fallacy:</b> invalid <i>only because</i> a universal premise lacks existential import but the conclusion is particular.<br>Example: All A are B. ∴ Some A are B.</div>
</section>
<section id="ops" class="s2">
<h2>6. Conversion, Obversion, Contraposition</h2>
<div data-b="18"><h3>Conversion: swap S and P</h3><table><tr><th>Given</th><th>Converse</th><th>Result</th></tr><tr><td>A: All S are P</td><td>All P are S</td><td>Illicit</td></tr><tr><td>E: No S are P</td><td>No P are S</td><td><b>Valid</b></td></tr><tr><td>I: Some S are P</td><td>Some P are S</td><td><b>Valid</b></td></tr><tr><td>O: Some S are not P</td><td>Some P are not S</td><td>Illicit</td></tr></table></div>
<div data-b="19"><h3>Obversion: change quality + use predicate complement</h3><table><tr><th>Given</th><th>Obverse</th><th>Result</th></tr><tr><td>A: All S are P</td><td>No S are non-P</td><td><b>Valid</b></td></tr><tr><td>E: No S are P</td><td>All S are non-P</td><td><b>Valid</b></td></tr><tr><td>I: Some S are P</td><td>Some S are not non-P</td><td><b>Valid</b></td></tr><tr><td>O: Some S are not P</td><td>Some S are non-P</td><td><b>Valid</b></td></tr></table></div>
<div data-b="20"><h3>Contraposition: swap + complement both terms</h3><table><tr><th>Given</th><th>Contrapositive</th><th>Result</th></tr><tr><td>A: All S are P</td><td>All non-P are non-S</td><td><b>Valid</b></td></tr><tr><td>E: No S are P</td><td>No non-P are non-S</td><td>Illicit</td></tr><tr><td>I: Some S are P</td><td>Some non-P are non-S</td><td>Illicit</td></tr><tr><td>O: Some S are not P</td><td>Some non-P are not non-S</td><td><b>Valid</b></td></tr></table></div>
<div data-b="21" class="box trick">CONversion works for E and I. CONTRAposition is the contrary pair: A and O. OBversion works for all.</div>
</section>
<section id="quiz" class="s3">
<h2>7. Self-Test</h2>
<div data-b="22" class="qa"><p class="q"><b>1. What is a categorical proposition?</b></p><p>A statement relating two classes by inclusion or exclusion.</p></div>
<div data-b="23" class="qa"><p class="q"><b>2. Four parts of standard form?</b></p><p>Quantifier, subject term, copula, predicate term.</p></div>
<div data-b="24" class="qa"><p class="q"><b>3. What does "some" mean?</b></p><p>At least one.</p></div>
<div data-b="25" class="qa"><p class="q"><b>4. Quality and quantity of E?</b></p><p>Negative, universal.</p></div>
<div data-b="26" class="qa"><p class="q"><b>5. Quality and quantity of I?</b></p><p>Affirmative, particular.</p></div>
<div data-b="27" class="qa"><p class="q"><b>6. Which terms does A distribute?</b></p><p>Subject only.</p></div>
<div data-b="28" class="qa"><p class="q"><b>7. Which proposition distributes no term?</b></p><p>I.</p></div>
<div data-b="29" class="qa"><p class="q"><b>8. Which proposition distributes both terms?</b></p><p>E.</p></div>
<div data-b="30" class="qa"><p class="q"><b>9. How is A shown on a Venn diagram?</b></p><p>Shade the part of S outside P.</p></div>
<div data-b="31" class="qa"><p class="q"><b>10. Contradictory of "All S are P"?</b></p><p>Some S are not P.</p></div>
<div data-b="32" class="qa"><p class="q"><b>11. If A is true in the modern square, what is E?</b></p><p>Undetermined.</p></div>
<div data-b="33" class="qa"><p class="q"><b>12. If A is true in the traditional square, what are E, I, O?</b></p><p>E false, I true, O false.</p></div>
<div data-b="34" class="qa"><p class="q"><b>13. If I is false in the traditional square, what are A, E, O?</b></p><p>A false, E true, O true.</p></div>
<div data-b="35" class="qa"><p class="q"><b>14. Can contraries both be false?</b></p><p>Yes.</p></div>
<div data-b="36" class="qa"><p class="q"><b>15. Can subcontraries both be false?</b></p><p>No.</p></div>
<div data-b="37" class="qa"><p class="q"><b>16. Converse of "No cats are dogs"?</b></p><p>No dogs are cats (valid).</p></div>
<div data-b="38" class="qa"><p class="q"><b>17. Obverse of "All horses are animals"?</b></p><p>No horses are non-animals.</p></div>
<div data-b="39" class="qa"><p class="q"><b>18. Contrapositive of "All goats are animals"?</b></p><p>All non-animals are non-goats.</p></div>
<div data-b="40" class="qa"><p class="q"><b>19. "All cats are animals, so all animals are cats." Fallacy?</b></p><p>Illicit conversion.</p></div>
<div data-b="41" class="qa"><p class="q"><b>20. "No A are B, so it is false that all A are B." Fallacy from the Boolean view?</b></p><p>Existential fallacy.</p></div>
</section>
<footer>🍀 Know A, E, I, O and the rest follows. Good luck!</footer>
</div>`
};
