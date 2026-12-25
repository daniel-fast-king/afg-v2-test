window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["psychology-ch6"] = {
  title: "Personality",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Meaning</a><a href="#c2">2️⃣ Freud</a><a href="#c3">3️⃣ Defenses</a><a href="#c4">4️⃣ Traits</a><a href="#c5">5️⃣ Rogers</a><a href="#c6">6️⃣ Compare</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What makes each person unique, and three ways to explain it</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Personality</b></td><td>unique pattern of <b>enduring thoughts, feelings, actions</b></td></tr>
    <tr><td><b>Psychoanalytic</b></td><td><b>Freud</b>: id, ego, superego; defense mechanisms</td></tr>
    <tr><td><b>Trait</b></td><td>stable traits; <b>Big Five (OCEAN)</b></td></tr>
    <tr><td><b>Humanistic</b></td><td><b>Rogers</b>: self-concept, real and ideal self, positive regard</td></tr>
  </table>
  <div data-b="3" class="box trick">Freud = <b>inside conflict</b>. Trait = <b>stable traits</b>. Humanistic = <b>growth and choice</b>.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Meaning of personality <span class="badge">6.1</span></h2>
  <div data-b="1" class="box b1"><b>Personality</b> is the <b>unique pattern of enduring thoughts, feelings and actions</b> that characterize a person.</div>
  <ul data-b="2">
    <li>From the Greek and Latin word <b>"persona"</b> = the theatrical <b>masks</b> worn by Greek actors.</li>
  </ul>
  <table data-b="3">
    <tr><th>Term</th><th>Meaning</th></tr>
    <tr><td><b>Personality</b></td><td>unique, enduring pattern of thoughts, feelings, actions</td></tr>
    <tr><td><b>Character</b></td><td><b>value judgments</b> about a person's morals or ethical behavior</td></tr>
    <tr><td><b>Temperament</b></td><td>enduring characteristics a person is <b>born with</b> (irritability, adaptability)</td></tr>
  </table>
  <p data-b="4">Character and temperament are both vital parts of personality, but they are <b>not the same</b> as it.</p>
  <div data-b="5" class="box trick">Persona = mask · Character = morals · Temperament = born with.</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Psychoanalytic theory: Freud 🔥 <span class="badge">6.2.1</span></h2>
  <ul data-b="1">
    <li>Formulated by the Austrian physician <b>Sigmund Freud</b>.</li>
    <li>Personality forms <b>within us</b>, from <b>inborn needs, drives and characteristics</b>.</li>
    <li>Constant <b>conflict</b> between biological urges (drives) and the need to tame them.</li>
    <li>Three parts, each with its own function and time of development: <b>id, ego, superego</b>. Their interaction determines personality.</li>
  </ul>
  <table data-b="2">
    <tr><th>Part</th><th>Meaning</th><th>Principle</th><th>Key points</th></tr>
    <tr><td><b>Id</b> ("it")</td><td>first, most primitive part; <b>unconscious, amoral</b>, present at birth</td><td><b>Pleasure principle</b>: immediate satisfaction, no regard for consequences ("if it feels good, do it")</td><td>holds basic drives (hunger, thirst, sex, aggression). Active drives raise tension called <b>libido</b> (instinctual energy). Goal: reduce libido.</td></tr>
    <tr><td><b>Ego</b> ("I")</td><td>the <b>executive</b>; mostly <b>conscious</b>, rational, logical, cunning</td><td><b>Reality principle</b>: satisfy the id only in ways that avoid negative consequences ("do it, but only if you can get away with it")</td><td>may deny the id a drive if the consequence would be painful. Example: a 6-month-old grabs the object despite "No!" (id only); a 2-year-old draws back (ego has begun to develop).</td></tr>
    <tr><td><b>Superego</b> ("over the self")</td><td>the <b>moral watchdog</b>, moral center</td><td>develops in <b>preschool age</b> as the child learns society's rules, customs, expectations</td><td>two parts: <b>ego ideal</b> (standard of correct behavior learned from parents and society) and <b>conscience</b> (pride for right, <b>guilt or moral anxiety</b> for wrong).</td></tr>
  </table>
  <div data-b="3" class="flow">
    <div class="step b1">Id: "I want it now!" (pleasure)</div>
    <div class="arrow">⚔️</div>
    <div class="step b2">Ego: "Wait, what will happen?" (reality, referee)</div>
    <div class="arrow">⚔️</div>
    <div class="step b3">Superego: "Is it right?" (morality)</div>
  </div>
  <div data-b="4" class="box trick">Order of arrival: <b>Id</b> (birth) → <b>Ego</b> (early childhood) → <b>Superego</b> (preschool). Id = baby, Ego = manager, Superego = judge.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Defense mechanisms 🔥 <span class="badge">6.2.1</span></h2>
  <div data-b="1" class="box b3"><b>Defense mechanisms</b> are <b>unconscious tactics</b> that prevent threatening material from surfacing or <b>disguise</b> it when it does. They manage the conflict among id, ego and superego.</div>
  <table data-b="2">
    <tr><th>Mechanism</th><th>Meaning</th><th>Example</th></tr>
    <tr><td><b>Repression</b></td><td>banishing threatening thoughts, feelings, memories into the <b>unconscious</b></td><td>a husband defeated by his wife never recalls or talks about it</td></tr>
    <tr><td><b>Denial</b></td><td><b>refusing to recognize</b> a threatening situation</td><td>an alcoholic who does not accept he is one</td></tr>
    <tr><td><b>Regression</b></td><td><b>reverting to immature</b> behavior that once relieved anxiety</td><td>a new schoolchild goes back to thumb sucking or bed wetting</td></tr>
    <tr><td><b>Rationalization</b></td><td>giving <b>socially acceptable reasons</b> for inappropriate behavior</td><td>bad grades explained as "I'm knowledge-oriented, grades show only superficial learning"</td></tr>
    <tr><td><b>Displacement</b></td><td>expressing feelings toward a <b>less threatening</b> person than the true target</td><td>hating your boss but taking it out on family</td></tr>
    <tr><td><b>Projection</b></td><td><b>attributing</b> your undesirable feelings to <b>others</b></td><td>a paranoid person justifies isolation and anger</td></tr>
    <tr><td><b>Reaction formation</b></td><td>acting <b>opposite</b> to true feelings</td><td>acting conservative but focusing on violence</td></tr>
    <tr><td><b>Sublimation</b></td><td>expressing sexual or aggressive urges through <b>socially acceptable</b> outlets</td><td>an aggressive person who loves playing football</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>"Red Dogs Run Round, Digging Past Real Squirrels"</b> = <b>R</b>epression, <b>D</b>enial, <b>R</b>egression, <b>R</b>ationalization, <b>D</b>isplacement, <b>P</b>rojection, <b>R</b>eaction formation, <b>S</b>ublimation (8). Key: Displacement = <b>moves the target</b>; Projection = <b>blames others</b>; Sublimation = <b>healthy outlet</b>.</div>
  <div data-b="4" class="box mid">⚠️ Everyone uses defense mechanisms. They are <b>not unhealthy</b> unless relied on to an <b>extreme</b>; then they add more stress than they relieve.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Trait theory and the Big Five 🔥 <span class="badge">6.2.2</span></h2>
  <div data-b="1" class="box b4">Personality = a combination of <b>stable internal characteristics</b> displayed consistently over <b>time and across situations</b>. Trait theorists <b>measure</b> the relative strength of traits everyone has.</div>
  <h3 data-b="2">Three assumptions</h3>
  <ol data-b="3">
    <li>Traits are stable <b>over time</b> (a gentle person stays gentle).</li>
    <li>Traits are stable <b>across situations</b> (competitive at work, also at tennis or a party).</li>
    <li>People <b>differ in how much</b> of a trait they have; no two are alike, so endless unique personalities.</li>
  </ol>
  <h3 data-b="4">🌊 Big Five (five-factor model) = OCEAN</h3>
  <table data-b="5">
    <tr><th>Letter</th><th>Trait</th><th>High score</th><th>Low score</th></tr>
    <tr><td><b>O</b></td><td><b>Openness</b></td><td>willing to try new things, open to new experiences</td><td>keeps the status quo, dislikes change</td></tr>
    <tr><td><b>C</b></td><td><b>Conscientiousness</b></td><td>organized, motivated, on time, careful with belongings</td><td>often late, borrows and does not return things</td></tr>
    <tr><td><b>E</b></td><td><b>Extraversion</b></td><td>outgoing, sociable (<b>extravert</b>)</td><td>solitary, dislikes being center of attention (<b>introvert</b>)</td></tr>
    <tr><td><b>A</b></td><td><b>Agreeableness</b></td><td>easygoing, friendly, pleasant</td><td>grumpy, crabby, hard to get along with</td></tr>
    <tr><td><b>N</b></td><td><b>Neuroticism</b></td><td>emotionally unstable: worried, overanxious, moody</td><td>even-tempered, calm</td></tr>
  </table>
  <div data-b="6" class="box trick">Extraversion was first used by <b>Carl Jung</b> (extraverts and introverts). <b>N</b> is the only one where <b>high = negative</b> (instability).</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Humanistic theory: Carl Rogers 🔥 <span class="badge">6.2.3</span></h2>
  <ul data-b="1">
    <li>Arose mid-20th century as the <b>"third force"</b>, against Freud's pessimism (conflict, animal needs) and behaviorism's external control.</li>
    <li>Stresses people's <b>inherent goodness</b> and tendency to move toward <b>higher functioning</b>; core of personality = <b>conscious, self-motivated ability to change and improve</b> plus creative impulses.</li>
    <li>Key humanists: <b>Carl Rogers</b> and <b>Abraham Maslow</b>. Focus on <b>subjective emotions</b> and <b>freedom to choose</b> one's destiny.</li>
  </ul>
  <table data-b="2">
    <tr><th>Concept</th><th>Meaning</th></tr>
    <tr><td><b>Self-actualizing tendency</b></td><td>striving to fulfill innate capacities and become all one's genetic potential allows</td></tr>
    <tr><td><b>Self-concept</b></td><td>image of oneself, based on what others tell us and how important people (parents, siblings, friends, teachers) react to us</td></tr>
    <tr><td><b>Real self</b></td><td>actual perception of one's characteristics, traits, abilities</td></tr>
    <tr><td><b>Ideal self</b></td><td>what one <b>should</b> or <b>would like</b> to be; mostly from significant others, often parents</td></tr>
    <tr><td><b>Congruence</b></td><td>real and ideal selves <b>close</b> → feel competent and capable. <b>Mismatch</b> → <b>anxiety and neurotic behavior</b>. Problems arise when self-view is distorted or the ideal self is unattainable.</td></tr>
    <tr><td><b>Positive regard</b></td><td>warmth, affection, love, respect from significant others; vital for coping with stress and self-actualizing</td></tr>
    <tr><td><b>Unconditional positive regard</b></td><td>love and respect with <b>no strings attached</b>; needed to explore all one can become</td></tr>
    <tr><td><b>Conditional positive regard</b></td><td>love and respect that <b>depend on</b> doing what others want</td></tr>
    <tr><td><b>Fully functioning person</b></td><td>self-actualizing, exploring potentials, real and ideal selves match; in touch with feelings and abilities, trusts innermost urges and intuitions. Needs unconditional positive regard.</td></tr>
  </table>
  <div data-b="3" class="box ok"><b>Example:</b> Tirhas' parents say "your choice, we love you anyway" (<b>unconditional</b>), so she explores freely. Chaltu's parents expect her to be a doctor and she fears losing their love otherwise (<b>conditional</b>), so she is less free; Rogers: not fully functioning.</div>
  <div data-b="4" class="box trick">Maslow: self-actualization is the <b>goal</b>. Rogers: being <b>fully functioning</b> is the <b>necessary step</b> toward it. Maslow's examples: Einstein, Gandhi, Eleanor Roosevelt (the module adds Nelson Mandela): creative, autonomous, unprejudiced.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Comparing the three theories</h2>
  <table data-b="1">
    <tr><th></th><th>Psychoanalytic</th><th>Trait</th><th>Humanistic</th></tr>
    <tr><td><b>Key figure</b></td><td>Freud</td><td>Big Five (Jung coined extraversion)</td><td>Rogers, Maslow</td></tr>
    <tr><td><b>Personality is</b></td><td>formed within, from inborn needs and drives</td><td>stable internal traits across time and situations</td><td>conscious, self-motivated ability to change and improve</td></tr>
    <tr><td><b>View of people</b></td><td>pessimistic; driven by unconscious conflict</td><td>differ in amount of each trait</td><td>inherently good; growth-oriented</td></tr>
    <tr><td><b>Key ideas</b></td><td>id, ego, superego, defense mechanisms</td><td>OCEAN</td><td>self-concept, real and ideal self, positive regard</td></tr>
  </table>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Discussion questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Discuss the difference between personality, trait and temperament.</b></p><p><b>Personality</b> is the unique, enduring pattern of thoughts, feelings and actions of a person. A <b>trait</b> is one stable internal characteristic shown consistently across time and situations (e.g. openness); personality is the combination of many traits. <b>Temperament</b> is the enduring characteristics a person is born with (e.g. irritability, adaptability). Note: the module also separates personality from <b>character</b> (value judgments about morals).</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Explain defense mechanisms and give your own examples.</b></p><p><b>Defense mechanisms</b> are unconscious tactics that keep threatening material from surfacing or disguise it. Examples: <b>denial</b> (a student ignores a failing grade), <b>displacement</b> (angry at a teacher, snaps at a roommate), <b>projection</b> (I dislike him, so I say he dislikes me), <b>sublimation</b> (channeling anger into sport), <b>regression</b> (a stressed adult sulks like a child). Normal in moderation; harmful when extreme.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Elaborate conditional and unconditional positive regard.</b></p><p><b>Positive regard</b> is warmth, love and respect from significant others. <b>Unconditional</b> = given with no strings attached; it lets people explore their potential and become fully functioning. <b>Conditional</b> = depends on doing what others want; it restricts exploration and widens the gap between real and ideal self. Example: Tirhas (unconditional) vs Chaltu (conditional).</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. How do you judge the positive regard you get from your parents, using Rogers' theory?</b></p><p>Sample answer: my parents let me choose my field and still support me, which is <b>unconditional</b> regard, so my real and ideal selves are close and I feel capable. Where they expected a certain career or grades, that was <b>conditional</b> regard and caused some anxiety. (Use your own experience and justify with Rogers' ideas.)</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Personality = unique enduring pattern of thoughts, feelings, actions</div>
    <div class="box trick">Persona = mask · Character = morals · Temperament = born with</div>
    <div class="box trick">Id = pleasure · Ego = reality · Superego = morality</div>
    <div class="box trick">Superego = ego ideal + conscience</div>
    <div class="box trick">8 defenses: repression, denial, regression, rationalization, displacement, projection, reaction formation, sublimation</div>
    <div class="box trick">OCEAN: Openness · Conscientiousness · Extraversion · Agreeableness · Neuroticism</div>
    <div class="box trick">Trait assumptions: stable over time · stable across situations · differ in amount</div>
    <div class="box trick">Rogers: real self vs ideal self; mismatch → anxiety</div>
    <div class="box trick">Unconditional regard → fully functioning → self-actualization</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Libido = <b>instinctual energy / tension</b> of the id, not just sex.</li>
    <li>Ego is <b>mostly conscious</b>; the id is <b>completely unconscious</b>.</li>
    <li>Displacement = shifting the <b>target</b>; projection = shifting the <b>feeling</b> onto others; reaction formation = acting the <b>opposite</b>.</li>
    <li>Sublimation is the <b>socially acceptable</b> outlet (football for aggression).</li>
    <li>Defense mechanisms are normal; only <b>extreme</b> reliance is a problem.</li>
    <li>Neuroticism <b>high</b> = unstable, anxious. Extraversion term came from <b>Jung</b>.</li>
    <li>Conditional regard depends on <b>meeting others' wishes</b>; unconditional has <b>no strings</b>.</li>
    <li>Rogers: fully functioning is <b>necessary</b> for self-actualization; Maslow: self-actualization is the <b>goal</b>.</li>
    <li>The module says Maslow was covered in "Chapter Four", but it is Chapter <b>5</b> (motivation). The example names Chaltu/Chalet are the same girl.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What does 'persona' mean?</b></p><p>Theatrical masks worn by Greek actors.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Define personality.</b></p><p>The unique pattern of enduring thoughts, feelings and actions that characterize a person.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Character vs temperament?</b></p><p>Character = value judgments about morals; temperament = enduring characteristics present from birth.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Who formulated psychoanalytic theory?</b></p><p>Sigmund Freud, an Austrian physician.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Which part is unconscious, amoral and present at birth?</b></p><p>The id.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. What is libido?</b></p><p>The instinctual energy / tension from the id's drives, which conflicts with society's standards.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Id's principle vs ego's principle?</b></p><p>Id: pleasure principle (immediate satisfaction). Ego: reality principle (satisfy the id without negative consequences).</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Two parts of the superego?</b></p><p>Ego ideal and conscience.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Defense mechanism: hating your boss but shouting at your family.</b></p><p>Displacement.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Defense mechanism: a school child starts thumb sucking again.</b></p><p>Regression.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Defense mechanism: a paranoid person blames others to justify anger.</b></p><p>Projection.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Defense mechanism: an aggressive person plays football.</b></p><p>Sublimation.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Defense mechanism: giving acceptable reasons for bad grades.</b></p><p>Rationalization.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Three assumptions of trait theory?</b></p><p>Traits are stable over time, stable across situations, and people differ in how much of each trait they have.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. What does OCEAN stand for?</b></p><p>Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. Who first used the term extraversion?</b></p><p>Carl Jung.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. What causes anxiety and neurotic behavior in Rogers' theory?</b></p><p>A mismatch between the real self and the ideal self.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. Fully functioning person needs what?</b></p><p>Unconditional positive regard.</p></div>
</section>

<footer>🍀 Master id-ego-superego, the 8 defenses, OCEAN and Rogers' positive regard, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
