window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["psychology-ch5"] = {
  title: "Motivation and Emotions",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Motivation</a><a href="#c2">2️⃣ Theories</a><a href="#c3">3️⃣ Maslow</a><a href="#c4">4️⃣ Conflicts</a><a href="#c5">5️⃣ Emotion</a><a href="#c6">6️⃣ Emotion Theories</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What moves us (motivation) and what we feel (emotion)</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Motivation</b></td><td>factor that <b>starts, directs and continues</b> behavior to meet needs or wants; <b>intrinsic</b> or <b>extrinsic</b></td></tr>
    <tr><td><b>Theories</b></td><td>instinct, drive-reduction, arousal, incentive, cognitive, humanistic</td></tr>
    <tr><td><b>Maslow</b></td><td>five-level hierarchy of needs, lowest first</td></tr>
    <tr><td><b>Conflicts</b></td><td>approach-approach, avoidance-avoidance, approach-avoidance, multiple approach-avoidance</td></tr>
    <tr><td><b>Emotion</b></td><td>"feeling" side of consciousness: <b>physiology, behavior, subjective experience</b></td></tr>
    <tr><td><b>Emotion theories</b></td><td>James-Lange, Cannon-Bard, Schachter-Singer</td></tr>
  </table>
  <div data-b="3" class="box trick">Motive and emotion both come from the Latin word meaning <b>"to move"</b>.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Definition and types of motivation <span class="badge">5.1.1</span></h2>
  <div data-b="1" class="box b1"><b>Motivation</b> is a factor by which activities are <b>started, directed and continued</b> so that physical or psychological <b>needs or wants</b> are met.</div>
  <ul data-b="2">
    <li>From the Latin <b>"mover"</b> = "to move".</li>
    <li><b>Example (hunger):</b> the need <b>causes</b> the action (getting up), <b>directs</b> it (to the kitchen) and <b>sustains</b> it (finding or cooking food).</li>
  </ul>
  <table data-b="3">
    <tr><th>Type</th><th>Meaning</th><th>Examples</th></tr>
    <tr><td><b>Intrinsic</b></td><td>act is <b>rewarding in itself</b>, satisfying internally</td><td>studying because you love the subject; a teacher tutoring because she loves teaching</td></tr>
    <tr><td><b>Extrinsic</b></td><td>act leads to an <b>external outcome</b></td><td>money for every "A"; a bonus for performance; studying only for the grade</td></tr>
  </table>
  <div data-b="4" class="box trick"><b>In</b>trinsic = <b>in</b>side (enjoyment). <b>Ex</b>trinsic = <b>ex</b>ternal (reward).</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Approaches (theories) of motivation 🔥 <span class="badge">5.1.2</span></h2>
  <table data-b="1">
    <tr><th>Approach</th><th>Main idea</th><th>Key points</th></tr>
    <tr><td><b>Instinct</b></td><td>behavior is driven by <b>innate, biologically determined</b> patterns</td><td>animals: migrating, nest building, mating, protecting territory. Humans: reproduce → sexual behavior; territory → aggression. Thousands listed (curiosity, flight, pugnacity, acquisition) but only <b>named</b>, not explained. Still showed that some behavior is <b>hereditary</b>.</td></tr>
    <tr><td><b>Drive-reduction</b></td><td>a <b>need</b> creates tension (<b>drive</b>) that we act to reduce</td><td><b>Need</b> = material requirement essential for survival (food, water). <b>Primary drives</b>: survival (hunger, thirst). <b>Acquired (secondary) drives</b>: learned (money, social approval). <b>Homeostasis</b> = body keeps a steady state, like a thermostat. Limit: does not explain eating when not hungry or seeking excitement.</td></tr>
    <tr><td><b>Arousal</b></td><td>we try to <b>maintain a certain level</b> of stimulation</td><td>too high → reduce it; too low → <b>seek</b> stimulation. Goes beyond drive reduction.</td></tr>
    <tr><td><b>Incentive</b></td><td>motivation comes from desire for <b>external rewards (incentives)</b></td><td>grades, money, affection, food, sex. Drives <b>push</b>, incentives <b>pull</b>; they work together (hungry = push, appetizing food = pull).</td></tr>
    <tr><td><b>Cognitive</b></td><td>motivation comes from <b>thoughts, beliefs, expectations, goals</b></td><td>e.g. studying depends on expecting a good grade. Draws the <b>intrinsic vs extrinsic</b> distinction.</td></tr>
    <tr><td><b>Humanistic</b></td><td><b>Maslow</b>: a <b>hierarchy of needs</b></td><td>positive view of humans; rejected psychoanalysis and behaviorism. Next section.</td></tr>
  </table>
  <div data-b="2" class="flow">
    <div class="step b1">Need (lack of food) → Drive (hunger tension)</div>
    <div class="arrow">⬇</div>
    <div class="step b2">Behavior (eat)</div>
    <div class="arrow">⬇</div>
    <div class="step b3">Drive reduced → homeostasis restored</div>
  </div>
  <div data-b="3" class="box trick">Order: <b>"I Don't Always Include Clever Humans"</b> = <b>I</b>nstinct, <b>D</b>rive-reduction, <b>A</b>rousal, <b>I</b>ncentive, <b>C</b>ognitive, <b>H</b>umanistic. <b>Push</b> = drive. <b>Pull</b> = incentive.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Maslow's hierarchy of needs 🔥 <span class="badge">5.1.2 f</span></h2>
  <ul data-b="1">
    <li>Five classes of needs, ranked. Lower needs must be <b>at least partially satisfied</b> before higher ones motivate us.</li>
  </ul>
  <table data-b="2">
    <tr><th>Level</th><th>Need</th><th>Meaning / examples</th></tr>
    <tr><td><b>5 (top)</b></td><td><b>Self-actualization</b></td><td>realizing potential, self-fulfillment, personal growth, peak experiences: "to become everything one is capable of becoming"</td></tr>
    <tr><td><b>4</b></td><td><b>Esteem</b></td><td>to be respected. (i) <b>self-esteem</b>: dignity, achievement, mastery, independence. (ii) <b>respect from others</b>: status, prestige, reputation</td></tr>
    <tr><td><b>3</b></td><td><b>Love and belongingness</b></td><td>social: friendship, intimacy, trust, acceptance, giving and receiving affection, being part of a group</td></tr>
    <tr><td><b>2</b></td><td><b>Safety</b></td><td>protection from the elements, security, order, law, stability, freedom from fear</td></tr>
    <tr><td><b>1 (base)</b></td><td><b>Physiological</b></td><td>biological survival: air, food, drink, shelter, clothing, warmth, sex, sleep</td></tr>
  </table>
  <div data-b="3" class="box trick">Bottom to top: <b>"Please Stay Looking, Everyone Sleeps"</b> = <b>P</b>hysiological, <b>S</b>afety, <b>L</b>ove, <b>E</b>steem, <b>S</b>elf-actualization. Think of a pyramid: widest base = survival.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Conflict of motives <span class="badge">5.1.3</span></h2>
  <p data-b="1" class="sub">The more important the decision, the more pushes and pulls, so more conflict and indecision</p>
  <table data-b="2">
    <tr><th>Conflict</th><th>Meaning</th><th>Example</th></tr>
    <tr><td><b>Approach-approach</b> (+ / +)</td><td>choose <b>one of two desirable</b> activities</td><td>a movie or a concert</td></tr>
    <tr><td><b>Avoidance-avoidance</b> (− / −)</td><td>choose <b>one of two undesirable</b> alternatives</td><td>sell the family home or declare bankruptcy</td></tr>
    <tr><td><b>Approach-avoidance</b> (+ and − in one)</td><td>one activity has <b>both attractive and unattractive</b> features</td><td>a freshman wants to start dating but fears it will consume study time</td></tr>
    <tr><td><b>Multiple approach-avoidance</b></td><td><b>two or more</b> alternatives, each with positives and negatives</td><td>job A: high pay, famous company, but long hours and bad climate; job B: advancement, benefits, better climate, but lower pay and unpredictable schedule</td></tr>
  </table>
  <div data-b="3" class="box trick">Plus and minus: <b>+/+</b> = two good choices. <b>−/−</b> = two bad choices. <b>+/−</b> = one choice with both. <b>Multiple</b> = many choices, each with both.</div>
  <div data-b="4" class="box mid">⚠️ The module's heading mentions "frustration" but the text only explains the four conflicts. Learn the four.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Definition and elements of emotion <span class="badge">5.2.1</span></h2>
  <div data-b="1" class="box b1"><b>Emotion</b> is the <b>"feeling" aspect of consciousness</b>, characterized by certain <b>physical arousal</b>, <b>behavior</b> that reveals the feeling to the outside world, and an <b>inner awareness</b> of feelings.</div>
  <table data-b="2">
    <tr><th>Element</th><th>Meaning</th></tr>
    <tr><td><b>1. Physiology</b></td><td>arousal by the <b>sympathetic nervous system</b>: faster heart rate and breathing, dilated pupils, dry mouth. Anger and fear feel physically similar, so emotions are hard to tell apart from bodily signs alone, which causes miscommunication.</td></tr>
    <tr><td><b>2. Behavior</b></td><td>how people act in the grip of emotion: facial expressions, body movements, gestures, words, actions (fight, run, kiss, yell). Facial expressions vary across cultures, though some aspects seem <b>universal</b>.</td></tr>
    <tr><td><b>3. Subjective experience (labeling)</b></td><td>interpreting the feeling with a <b>label</b> (anger, fear, disgust, happiness, sadness, shame, interest, surprise). Also called the <b>cognitive component</b>: recalling similar past experiences, noticing the context, choosing a label. Labels are partly <b>learned</b>, shaped by language and culture.</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>P-B-S</b> = <b>P</b>hysiology (body), <b>B</b>ehavior (actions), <b>S</b>ubjective (label).</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Theories of emotion 🔥 <span class="badge">5.2.2</span></h2>
  <table data-b="1">
    <tr><th>Theory</th><th>Who</th><th>Order of events</th><th>Says</th></tr>
    <tr><td><b>James-Lange</b></td><td>William James (1884) and Carl Lange (1885)</td><td>stimulus → <b>arousal</b> → emotion</td><td>physical arousal comes <b>first</b> and leads to the label. "I am afraid <b>because</b> I am aroused."</td></tr>
    <tr><td><b>Cannon-Bard</b></td><td>Walter Cannon (1927) and Philip Bard (1934)</td><td>stimulus → arousal <b>and</b> emotion <b>at the same time</b></td><td>the <b>thalamus</b> sends information at once to the <b>cortex</b> and to the sympathetic organs. Cannon: arousals for different emotions are not distinct enough. "I am afraid <b>and</b> running <b>and</b> aroused!"</td></tr>
    <tr><td><b>Schachter-Singer</b> (cognitive arousal)</td><td>Schachter and Singer (1962)</td><td>stimulus → arousal + <b>cognitive appraisal (label from cues)</b> → emotion</td><td>needs <b>both</b> physical arousal and labeling it using <b>environmental cues</b>. "I am aroused near a scary dog; <b>therefore</b> I must be afraid."</td></tr>
  </table>
  <div data-b="2" class="flow">
    <div class="step b1">James-Lange: Stimulus → Arousal → Emotion (fear)</div>
    <div class="step b2">Cannon-Bard: Stimulus → Arousal ⟷ Emotion (same time, via thalamus)</div>
    <div class="step b3">Schachter-Singer: Stimulus → Arousal + Thought (label) → Emotion</div>
  </div>
  <div data-b="3" class="box trick">James-Lange = body <b>first</b> ("I run, so I fear"). Cannon-Bard = <b>both together</b> (thalamus splits the signal). Schachter-Singer = body <b>plus thinking</b> (cognitive label).</div>
  <div data-b="4" class="box mid">⚠️ The module spells the names "James-Lang" and "Schechter" in places; the standard spellings are <b>James-Lange</b> and <b>Schachter</b>. Summary: James-Lange = peripheral (autonomic) responses; Cannon-Bard = the brain generates the emotion directly; Schachter-Singer = cognitive interpretation plus physiological reaction.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Discussion questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Explain intrinsic and extrinsic motivation with examples.</b></p><p><b>Intrinsic:</b> you act because the act itself is rewarding, e.g. studying because you love the subject, or a teacher tutoring because she loves teaching. <b>Extrinsic:</b> you act for an external outcome, e.g. a child paid for every 'A', an employee working for a bonus, or studying only to get a grade.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Your professor says, 'When we lack something, we are motivated to get it.' Which approach is this?</b></p><p>The <b>drive-reduction</b> approach: a need (lack) creates a drive (tension), and behavior aims to reduce it and restore homeostasis.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Which theory explains your behavior as a student?</b></p><p>Sample answer: the <b>cognitive</b> approach, because I study when I expect it to pay off in a good grade, and the <b>humanistic</b> approach, because I seek esteem and growth once basic needs are met. (Choose your own and justify it with an example.)</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Must lower-order needs be satisfied before higher-order needs?</b></p><p>Maslow says lower needs must be at least partially satisfied first. Example: a hungry student finds it hard to focus on learning (self-actualization) until food and safety needs are met.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. Name and explain the four conflicts of motives.</b></p><p><b>Approach-approach:</b> two desirable options, pick one (movie or concert). <b>Avoidance-avoidance:</b> two undesirable options (sell the home or go bankrupt). <b>Approach-avoidance:</b> one option with good and bad sides (dating vs study time). <b>Multiple approach-avoidance:</b> two or more options, each with good and bad sides (two job offers).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. What are the three elements of emotion?</b></p><p><b>Physiology</b> (sympathetic arousal: heart rate, breathing, pupils, dry mouth), <b>behavior</b> (expressions, gestures, actions) and <b>subjective experience</b> (labeling the feeling, the cognitive component, shaped by language and culture).</p></div>
  <div data-b="7" class="qa"><p class="q"><b>7. Compare the three theories of emotion.</b></p><p><b>James-Lange:</b> stimulus → bodily arousal → emotion. <b>Cannon-Bard:</b> thalamus sends signals at once to cortex and body, so emotion and arousal occur together. <b>Schachter-Singer:</b> arousal plus a cognitive label based on environmental cues produces the emotion.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>8. Which of the three theories best explains your emotion?</b></p><p>Sample answer: <b>Schachter-Singer</b>. When my heart races before an exam, I label it 'anxiety' because of the situation, but the same arousal before a party feels like excitement. (Choose your own and justify it.)</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Motivation = starts, directs, continues behavior (Latin "to move")</div>
    <div class="box trick">Intrinsic = inside enjoyment · Extrinsic = outside reward</div>
    <div class="box trick">6 approaches: instinct · drive · arousal · incentive · cognitive · humanistic</div>
    <div class="box trick">Drive = push (inside) · Incentive = pull (outside)</div>
    <div class="box trick">Homeostasis = body's thermostat (steady state)</div>
    <div class="box trick">Maslow: Physiological · Safety · Love · Esteem · Self-actualization</div>
    <div class="box trick">Conflicts: +/+ · −/− · +/− · multiple</div>
    <div class="box trick">Emotion = physiology + behavior + subjective label</div>
    <div class="box trick">James-Lange: arousal first · Cannon-Bard: same time · Schachter-Singer: arousal + label</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Primary drives are <b>innate survival</b> needs; secondary drives are <b>learned</b> (money, approval).</li>
    <li>Drive-reduction = reduce tension; <b>arousal</b> theory also says <b>seek</b> stimulation when too low.</li>
    <li>Instinct theory only <b>named</b> instincts; it did not explain them.</li>
    <li>Maslow: lower needs must be <b>at least partially</b> met first, not completely.</li>
    <li>Esteem has <b>two</b> kinds: self-esteem and respect from others.</li>
    <li>Approach-avoidance (one option, both sides) is <b>not</b> multiple approach-avoidance (two or more options).</li>
    <li>Anger and fear have <b>similar</b> bodily arousal, so the label matters.</li>
    <li>Cannon-Bard: emotion and arousal are <b>simultaneous</b>; James-Lange: arousal <b>causes</b> the emotion.</li>
    <li>Schachter-Singer is the one that needs <b>cognitive labeling from environmental cues</b>.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Define motivation.</b></p><p>A factor by which activities are started, directed and continued so that physical or psychological needs or wants are met.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. What does the Latin 'mover' mean?</b></p><p>'To move'. Both motive and emotion come from it.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Intrinsic or extrinsic: working for a bonus?</b></p><p>Extrinsic.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Which approach says behavior is innate and biologically determined?</b></p><p>The instinct approach.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Difference between need and drive?</b></p><p>A need is a survival requirement (food, water); the tension it creates is the drive.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Primary vs secondary drives?</b></p><p>Primary: survival needs like hunger and thirst. Secondary (acquired): learned, like money and social approval.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. What is homeostasis?</b></p><p>The body's tendency to maintain a steady state, like a thermostat.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Which approach says we seek stimulation when it is too low?</b></p><p>The arousal approach.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Push vs pull in motivation?</b></p><p>Push = internal drives (drive-reduction). Pull = external incentives (incentive theory).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. List Maslow's five needs from bottom to top.</b></p><p>Physiological, safety, love and belongingness, esteem, self-actualization.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Two kinds of esteem needs?</b></p><p>Self-esteem (dignity, achievement, mastery, independence) and respect from others (status, prestige, reputation).</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Choosing between selling your home and bankruptcy: which conflict?</b></p><p>Avoidance-avoidance.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Name the three elements of emotion.</b></p><p>Physiology, behavior, subjective experience (labeling).</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Which nervous system causes emotional arousal?</b></p><p>The sympathetic nervous system.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Which theory says 'I am afraid because I am aroused'?</b></p><p>James-Lange.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. Which brain structure does Cannon-Bard point to, and what does it do?</b></p><p>The thalamus: it sends sensory information at once to the cortex and the sympathetic organs.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. What two things must happen for emotion in Schachter-Singer?</b></p><p>Physical arousal and a cognitive label based on cues from the environment.</p></div>
</section>

<footer>🍀 Master the two motivation types, the six approaches, Maslow's pyramid, the four conflicts and the three emotion theories, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
