window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["psychology-ch3"] = {
  title: "Learning and Theories of Learning",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Learning</a><a href="#c2">2️⃣ Factors</a><a href="#c3">3️⃣ Classical</a><a href="#c4">4️⃣ Operant</a><a href="#c5">5️⃣ Social</a><a href="#c6">6️⃣ Cognitive</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What learning is, what affects it, and the theories that explain it</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Learning</b></td><td>relatively permanent change in behavior from experience or practice</td></tr>
    <tr><td><b>Factors</b></td><td>motivation, maturation, health, wellbeing, conditions, background, time, spacing</td></tr>
    <tr><td><b>Classical</b></td><td><b>Pavlov</b>: pairing stimuli; involuntary responses</td></tr>
    <tr><td><b>Operant</b></td><td><b>Skinner</b>: consequences (reinforcement, punishment); voluntary responses</td></tr>
    <tr><td><b>Social</b></td><td><b>Bandura</b>: learning by watching models</td></tr>
    <tr><td><b>Cognitive</b></td><td>latent learning and insight learning (mental processes)</td></tr>
  </table>
  <div data-b="3" class="box trick">Learning = behavior <b>changes</b> + the change <b>lasts</b> + it comes from <b>experience</b>, not from illness, tiredness or growing up.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Definition, characteristics, principles <span class="badge">3.1</span></h2>
  <div data-b="1" class="box b1"><b>Learning</b> is a <b>relatively permanent change in behavior</b> occurring as a result of <b>experience or practice</b>.</div>
  <ul data-b="2">
    <li>It is a <b>change in behavior</b>, and the change is <b>relatively permanent</b>.</li>
    <li>It does <b>not</b> include change due to <b>illness, fatigue, maturation or intoxicants</b>, nor biological factors like hormonal changes.</li>
    <li>It is <b>not directly observable</b>; it shows in the person's activities.</li>
  </ul>
  <h3 data-b="3">✨ Characteristics (Yoakman and Simpson)</h3>
  <ol data-b="4">
    <li>Continuous modification of behavior throughout life</li>
    <li><b>Pervasive</b>: reaches all aspects of human life</li>
    <li>Involves the <b>whole person</b>: socially, emotionally, intellectually</li>
    <li>Often a change in the organization of experiences</li>
    <li>Responsive to <b>incentives</b></li>
    <li>An <b>active</b> process</li>
    <li><b>Purposeful</b></li>
    <li>Depends on <b>maturation, motivation and practice</b></li>
    <li><b>Multifaceted</b></li>
  </ol>
  <h3 data-b="5">📏 Eight principles of effective learning</h3>
  <ul data-b="6">
    <li>People learn best when <b>physically, mentally and emotionally ready</b>.</li>
    <li><b>Meaningful practice</b> and exercise help retention.</li>
    <li>A <b>pleasant or satisfying feeling</b> strengthens learning; an unpleasant one weakens it.</li>
    <li>Things learned <b>first</b> leave a strong impression, hard to erase.</li>
    <li>Things learned <b>most recently</b> are best remembered.</li>
    <li><b>Intensity</b>: you learn more from the <b>real thing</b> than from a substitute.</li>
    <li>The learner needs some <b>abilities and skills</b>.</li>
    <li>Things <b>freely learned</b> are best learned: more freedom, more advancement.</li>
  </ul>
  <div data-b="7" class="box trick">8 principles: <b>Ready · Practice · Pleasant · First · Recent · Real thing · Able · Free</b>.</div>
  <div data-b="8" class="box mid">⚠️ The module says the definition has "four attributes" but lists five bullets, and the year for Yoakman and Simpson is missing ("???"). Use the definition wording above.</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Factors influencing learning <span class="badge">3.2</span></h2>
  <table data-b="1">
    <tr><th>Factor</th><th>Key idea</th></tr>
    <tr><td><b>1. Motivation</b></td><td>stronger, clearer motives = more effort and enthusiasm</td></tr>
    <tr><td><b>2. Maturation</b></td><td>neuro-muscular coordination; the child must be mature enough to learn a task</td></tr>
    <tr><td><b>3. Health</b></td><td>sensory defects, malnutrition, toxic conditions, loss of sleep, fatigue hinder learning</td></tr>
    <tr><td><b>4. Psychological wellbeing</b></td><td>worry, fear, loneliness, inferiority hinder; self-respect, self-reliance, self-confidence help</td></tr>
    <tr><td><b>5. Working conditions</b></td><td>fresh air, light, comfort, moderate temperature, no noise, learning aids</td></tr>
    <tr><td><b>6. Background experiences</b></td><td>bring related facts from earlier learning to the new learning</td></tr>
    <tr><td><b>7. Length of working period</b></td><td>not too short (no practice) and not too long (fatigue)</td></tr>
    <tr><td><b>8. Massed and distributed</b></td><td>learning spread over time with gaps beats cramming</td></tr>
  </table>
  <div data-b="2" class="box trick"><b>"Many Mothers Help Pupils Who Bring Lunch Money"</b> = <b>M</b>otivation, <b>M</b>aturation, <b>H</b>ealth, <b>P</b>sychological, <b>W</b>orking conditions, <b>B</b>ackground, <b>L</b>ength, <b>M</b>assed/distributed.</div>
  <div data-b="3" class="box mid">⚠️ The module's summary also lists "intelligence", but section 3.2 has no separate intelligence factor. Learn the eight above.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Classical conditioning (Pavlov) 🔥 <span class="badge">3.3.1.1</span></h2>
  <ul data-b="1">
    <li>Part of <b>behavioral theory</b>: learning = <b>stimulus-response associations</b>; focus on observable behavior.</li>
    <li>Classical conditioning = learning <b>involuntary</b> emotional or physiological responses (fear, heartbeat, salivation, sweating) to a stimulus that normally causes no response.</li>
    <li>A <b>neutral stimulus</b> brings about a response after being <b>paired</b> with a stimulus that naturally causes it. Also called <b>substitution learning</b>.</li>
    <li>Based on <b>conditioned reflexes</b>. Example: knee-jerk (controlled by the spinal cord, not the brain); salivation to food, which Pavlov first studied.</li>
  </ul>
  <table data-b="2">
    <tr><th>Term</th><th>Meaning</th><th>Pavlov's dog</th></tr>
    <tr><td><b>Neutral stimulus</b></td><td>causes no response of interest before conditioning</td><td>bell (at first)</td></tr>
    <tr><td><b>UCS</b> unconditioned stimulus</td><td>naturally causes a response, no learning needed</td><td>food</td></tr>
    <tr><td><b>UCR</b> unconditioned response</td><td>natural response, needs no training</td><td>salivation to food</td></tr>
    <tr><td><b>CS</b> conditioned stimulus</td><td>once neutral, now paired with the UCS and causes the response</td><td>bell</td></tr>
    <tr><td><b>CR</b> conditioned response</td><td>learned response to the CS</td><td>salivation to the bell</td></tr>
  </table>
  <div data-b="3" class="flow">
    <div class="step b1">Stage 1 · Before: bell → no response; food → salivation (UCR)</div>
    <div class="arrow">⬇</div>
    <div class="step b2">Stage 2 · During: bell + food (paired, bell first) → salivation</div>
    <div class="arrow">⬇</div>
    <div class="step b3">Stage 3 · After: bell alone → salivation (CR)</div>
  </div>
  <div data-b="4" class="box trick"><b>U</b>nconditioned = <b>U</b>nlearned (UCS, UCR). <b>C</b>onditioned = <b>C</b>ame from learning (CS, CR). Pavlov = <b>Pair</b> the bell with food.</div>
  <h3 data-b="5">🔧 Principles</h3>
  <table data-b="6">
    <tr><th>Principle</th><th>Meaning</th><th>Example</th></tr>
    <tr><td><b>Stimulus generalization</b></td><td>stimuli <b>similar</b> to the CS give the same response</td><td>dog salivates to a door bell or telephone bell</td></tr>
    <tr><td><b>Stimulus discrimination</b></td><td>telling similar stimuli apart</td><td>dog salivates only to the dinner bell</td></tr>
    <tr><td><b>Extinction</b></td><td>CS repeatedly given <b>without the UCS</b>: CR fades and stops (it is only <b>inhibited</b>, not erased)</td><td>bell with no meat</td></tr>
    <tr><td><b>Spontaneous recovery</b></td><td>an extinguished CR <b>reappears after a rest</b>, but <b>weaker</b> and extinguishes <b>faster</b></td><td>bell rung days later, dog salivates again</td></tr>
  </table>
  <div data-b="7" class="box ok"><b>Reflection (toy and outlet):</b> UCS = shock · UCR = fear and crying · CS = the toy · CR = fear of the toy.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Operant (instrumental) conditioning (Skinner) 🔥 <span class="badge">3.3.1.2</span></h2>
  <ul data-b="1">
    <li>A <b>voluntary</b> response is <b>strengthened or weakened</b> by its favorable or unfavorable <b>consequences</b>. The organism "operates" on the environment.</li>
    <li>Unlike classical conditioning (natural, biological responses), it applies to <b>voluntary</b> responses done deliberately for a desirable outcome. Example: studying hard gets good grades.</li>
    <li><b>Skinner:</b> look at <b>external causes and consequences</b> of behavior, not inside the person.</li>
    <li>Three possible consequences: <b>neutral</b> (no change), <b>reinforcement</b> (more likely to recur), <b>punishment</b> (less likely to recur).</li>
  </ul>
  <h3 data-b="2">🎁 Reinforcers</h3>
  <table data-b="3">
    <tr><th>Type</th><th>Meaning</th><th>Examples</th></tr>
    <tr><td><b>Primary</b></td><td>satisfy biological needs; work without prior learning</td><td>food, water, light, stroking of the skin, comfortable temperature</td></tr>
    <tr><td><b>Secondary</b></td><td>work because of prior association with primary ones</td><td>money, praise, applause, good grades, awards, gold stars</td></tr>
  </table>
  <h3 data-b="4">➕➖ Four ways to modify behavior</h3>
  <table data-b="5">
    <tr><th></th><th>Reinforcement (behavior ↑)</th><th>Punishment (behavior ↓)</th></tr>
    <tr><td><b>Positive (add)</b></td><td>add something <b>valued</b>: gold star for good behavior</td><td>add something <b>unpleasant</b>: spanking for disobeying</td></tr>
    <tr><td><b>Negative (remove)</b></td><td>remove something <b>unpleasant</b>: avoid a ticket by stopping at a red light</td><td>remove something <b>valued</b>: lose going out with friends</td></tr>
  </table>
  <div data-b="6" class="box trick">Reinforcement = behavior goes <b>UP</b>. Punishment = behavior goes <b>DOWN</b>. Positive = <b>add</b>. Negative = <b>remove</b>.</div>
  <ul data-b="7">
    <li><b>Negative reinforcement example:</b> nagging stops when you study, so studying increases.</li>
    <li><b>Escape learning:</b> learn a response that <b>stops</b> a painful stimulus already present. <b>Avoidance learning:</b> learn to avoid it <b>before</b> exposure.</li>
  </ul>
  <h3 data-b="8">⏲️ Schedules of reinforcement</h3>
  <p data-b="9"><b>Continuous</b> (every response) = fastest <b>learning</b>. <b>Intermittent/partial</b> (some responses) = more <b>resistant to extinction</b> once learned.</p>
  <table data-b="10">
    <tr><th>Schedule</th><th>Rule</th><th>Effect</th></tr>
    <tr><td><b>Fixed ratio</b></td><td>after a <b>fixed number</b> of responses</td><td>high rate; may drop just after reinforcement (e.g. productivity pay)</td></tr>
    <tr><td><b>Variable ratio</b></td><td>after an <b>average number</b>, varying each time</td><td><b>extremely high, steady</b> rate; most resistant to extinction</td></tr>
    <tr><td><b>Fixed interval</b></td><td>after a <b>fixed time</b> since the last reinforcer</td><td>(no detail in module)</td></tr>
    <tr><td><b>Variable interval</b></td><td>after a <b>variable time</b></td><td>(no detail in module)</td></tr>
  </table>
  <div data-b="11" class="box trick">Ratio = counting <b>responses</b>. Interval = counting <b>time</b>. Fixed = same every time. Variable = changes (like a slot machine).</div>
  <h3 data-b="12">⚡ Punishment</h3>
  <ul data-b="13">
    <li>A stimulus that <b>weakens</b> a response. <b>Primary:</b> pain, extreme heat or cold. <b>Secondary:</b> criticism, demerits, scolding, fines, bad grades.</li>
    <li>Works best when <b>immediate</b>, <b>consistent</b> (inconsistent punishment = intermittent reinforcement, resists extinction) and <b>intense</b> (but even mild works if immediate and consistent).</li>
    <li><b>Why it fails:</b> (1) given mindlessly, (2) causes anxiety, fear or rage that <b>generalizes</b> through classical conditioning (and physical punishment is a risk for depression, low self-esteem, violence), (3) effect is <b>temporary</b>, (4) hard to give immediately, (5) conveys little information; attention may even <b>reinforce</b>.</li>
  </ul>
  <h3 data-b="14">🪜 Shaping</h3>
  <p data-b="15">Reinforce <b>successive approximations</b> of the desired response: start with a tendency in the right direction, then require responses closer and closer to the final one. Used when the behavior almost never appears by itself (e.g. teaching a child to use knife and fork).</p>
  <h3 data-b="16">🏫 Classroom applications</h3>
  <ol data-b="17">
    <li><b>Study behavior:</b> arrange contingencies of reinforcement (prize, praise, smile, higher marks).</li>
    <li><b>Classroom behavior:</b> unpleasant experiences become conditioned to the teacher, subject and classroom.</li>
    <li><b>Problem behavior:</b> use <b>positive</b> contingencies, not punishment (students escape dull classes).</li>
    <li><b>Anxieties:</b> <b>desensitization</b>: begin with a very weak CS and increase gradually.</li>
    <li><b>Group behavior:</b> reinforcement can change a whole group (asking questions pleases the teacher, so interaction rises).</li>
    <li><b>Cognitive processes:</b> <b>program instruction</b>: small logical steps, immediate reinforcement at each step.</li>
    <li><b>Complex behavior:</b> chains of small behaviors, built by shaping.</li>
  </ol>
  <div data-b="18" class="box mid">⚠️ Trap: <b>negative reinforcement is NOT punishment</b>. Negative reinforcement removes something bad and behavior <b>increases</b>; punishment <b>decreases</b> behavior.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Social learning theory (Bandura) <span class="badge">3.3.2</span></h2>
  <ul data-b="1">
    <li><b>Observational learning</b> = learning by <b>watching a model</b>. Bandura's view is called the <b>social cognitive</b> approach.</li>
    <li>Thought processes of the learner matter: the knowledge gained from seeing a model act and face consequences. Very important for children learning social rules.</li>
  </ul>
  <table data-b="2">
    <tr><th>Three forms of reinforcement</th><th>Meaning</th></tr>
    <tr><td><b>Direct</b></td><td>the observer copies the model and is rewarded</td></tr>
    <tr><td><b>Vicarious</b></td><td>the observer sees <b>others</b> rewarded and does more of that behavior</td></tr>
    <tr><td><b>Self</b></td><td>controlling your own reinforcers; valuing and enjoying growing competence</td></tr>
  </table>
  <table data-b="3">
    <tr><th>Four conditions for modeling</th><th>Meaning</th></tr>
    <tr><td><b>1. Attention</b></td><td>pay attention to the model</td></tr>
    <tr><td><b>2. Retention</b></td><td>remember the behavior (rehearsal helps)</td></tr>
    <tr><td><b>3. Motor reproduction</b></td><td>be able to do the action (little children find complex movements hard)</td></tr>
    <tr><td><b>4. Motivation</b></td><td>want to show what was learned</td></tr>
  </table>
  <div data-b="4" class="box trick">Forms: <b>D-V-S</b> (Direct, Vicarious, Self). Conditions: <b>ARMM</b> (Attention, Retention, Motor, Motivation). People differ in these, so they copy the same behavior differently.</div>
  <h3 data-b="5">🏫 Educational implications</h3>
  <ol data-b="6">
    <li>Students learn a lot just by <b>observing</b>.</li>
    <li><b>Describing consequences</b> of behavior increases good and decreases bad behavior.</li>
    <li><b>Modeling</b> is a faster alternative to shaping; make sure the four conditions exist.</li>
    <li>Teachers and parents must <b>model appropriate behavior</b>.</li>
    <li>Expose students to <b>varied models</b> (breaks stereotypes).</li>
    <li>Build <b>self-efficacy</b>: confidence-building messages, watching others succeed, experiencing success.</li>
    <li>Help students set <b>realistic expectations</b>, not too low, but a task beyond ability is a problem.</li>
    <li><b>Self-regulation</b> techniques improve behavior.</li>
  </ol>
</section>

<!-- 6 -->
<section id="c6" class="s3">
  <h2>6️⃣ Cognitive learning theory <span class="badge">3.3.3</span></h2>
  <ul data-b="1">
    <li>Classical and operant conditioning are both explained by <b>contiguity</b> (events close together in time and space).</li>
    <li>Behaviorists used the <b>ABC</b>: <b>A</b>ntecedents, <b>B</b>ehaviors, <b>C</b>onsequences. Social learning theory (1940s) said most human learning comes from observing others; by the 1960s-70s a <b>cognitive</b> element was added.</li>
    <li>Humans, unlike rats and rabbits, have <b>attitudes, beliefs and expectations</b> that affect how they acquire information, decide, reason and solve problems.</li>
    <li>Two forms: <b>latent learning</b> and <b>insight learning</b> (gestalt or perceptual learning).</li>
  </ul>
  <h3 data-b="2">🐀 Latent learning</h3>
  <p data-b="3">"Latent" = hidden. Learning occurs <b>without reinforcement</b> but is not shown until conditions are favorable. <b>Tolman and Honzic (1930):</b> three groups of rats in mazes, watched for over two weeks.</p>
  <table data-b="4">
    <tr><th>Group</th><th>Food</th><th>Result</th></tr>
    <tr><td><b>1</b></td><td>always at the end</td><td>quickly ran straight to the end</td></tr>
    <tr><td><b>2</b></td><td>never</td><td>never learned to go to the end</td></tr>
    <tr><td><b>3</b></td><td>none for 10 days, food on day 11</td><td>no pattern for 10 days; on day 11 ran straight, and by the next day matched Group 1 = <b>latent learning</b></td></tr>
  </table>
  <h3 data-b="5">💡 Insight learning</h3>
  <ul data-b="6">
    <li>Reorganizing your <b>perception of a problem</b>; does <b>not</b> depend on conditioning of particular behaviors.</li>
    <li>Pattern: a problem, a period of <b>no apparent progress</b>, then the solution comes <b>suddenly</b> (even on waking from sleep). It transfers easily to similar situations and brings the <b>"aha" experience</b>.</li>
  </ul>
  <div data-b="7" class="box trick">Latent = <b>Late</b> to show. Insight = <b>Aha!</b> (sudden solution).</div>
  <h3 data-b="8">📚 Theories compared</h3>
  <table data-b="9">
    <tr><th>Theory</th><th>Who</th><th>Emphasis</th></tr>
    <tr><td><b>Classical</b></td><td>Pavlov</td><td>association between stimulus and response</td></tr>
    <tr><td><b>Operant</b></td><td>Skinner</td><td>reinforcement and punishment</td></tr>
    <tr><td><b>Social cognitive</b></td><td>Bandura</td><td>interaction of behavior, environment and person (cognitive) factors</td></tr>
    <tr><td><b>Cognitive</b></td><td>(latent, insight)</td><td>mental processing; learning can be hidden or sudden</td></tr>
  </table>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Reflection questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. What is learning? Which attributes does the definition stress?</b></p><p><b>Learning</b> is a <b>relatively permanent change in behavior</b> occurring as a result of <b>experience or practice</b>. It is a change in behavior, it is relatively permanent, it is not caused by illness, fatigue, maturation or intoxicants (or biological factors like hormonal changes), and it is not directly observable but shows in the person's activities.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Reflection: a child is shocked by an electric outlet, then fears the toy. Name the UCS, UCR, CS, CR.</b></p><p><b>UCS:</b> the electric shock. <b>UCR:</b> fear and crying (natural response to the shock). <b>CS:</b> the toy (once neutral, now paired with the shock). <b>CR:</b> fear of the toy and refusing to play with it.<br><b>Stage 1 (before):</b> toy → no fear; shock → fear and crying. <b>Stage 2 (during):</b> toy + shock → fear and crying. <b>Stage 3 (after):</b> toy alone → fear (CR).</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Differentiate classical and operant conditioning.</b></p><p><b>Classical:</b> involuntary emotional or physiological responses (fear, salivation) are learned by <b>pairing</b> a neutral stimulus with a UCS (Pavlov). <b>Operant:</b> <b>voluntary</b> responses are strengthened or weakened by their <b>consequences</b>, which are reinforcement or punishment (Skinner).</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. What are the implications of operant conditioning in the classroom?</b></p><p>Teaching is arranging <b>contingencies of reinforcement</b>: reward study behavior with praise, marks, prizes. Use <b>positive</b> contingencies, not punishment, for problem behavior. Unpleasant experiences become conditioned to the teacher, subject and classroom. Use <b>desensitization</b> for anxieties (start with a very weak stimulus, increase slowly). Group behavior can be shaped. Program instruction gives small steps with immediate reinforcement. <b>Shaping</b> builds complex behavior.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. How can social learning theory be applied in a classroom?</b></p><p>Students learn by <b>observing models</b>, so teachers and parents must model appropriate behavior. Describe the consequences of behavior. Use modeling instead of shaping for faster learning, making sure <b>attention, retention, motor reproduction and motivation</b> exist. Expose students to varied models (breaks stereotypes). Build <b>self-efficacy</b>, set realistic but not-too-low expectations, and teach <b>self-regulation</b>.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. Give the educational implication of each theory of learning.</b></p><p><b>Classical:</b> emotions (liking or fearing a subject) are conditioned, so make the classroom experience pleasant. <b>Operant:</b> reinforce desired behavior, shape step by step. <b>Social:</b> teach through good models and build self-efficacy. <b>Cognitive:</b> learning can stay hidden (latent) until needed, and insight needs time to think and reorganize a problem, so allow thinking time and problem-solving tasks.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Learning = relatively permanent change in behavior from experience</div>
    <div class="box trick">8 factors: M-M-H-P-W-B-L-M (Many Mothers Help Pupils...)</div>
    <div class="box trick">Classical: neutral + UCS pairing → CS gives CR (Pavlov)</div>
    <div class="box trick">Classical principles: generalization · discrimination · extinction · spontaneous recovery</div>
    <div class="box trick">Operant: reinforcement ↑ · punishment ↓ · positive = add · negative = remove</div>
    <div class="box trick">Schedules: FR · VR (most resistant) · FI · VI</div>
    <div class="box trick">Continuous = fastest learning · intermittent = lasts longest</div>
    <div class="box trick">Punishment works if immediate · consistent · intense</div>
    <div class="box trick">Bandura: D-V-S reinforcement · ARMM conditions</div>
    <div class="box trick">Cognitive: latent (Tolman and Honzic, 1930) · insight (aha)</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li><b>Negative reinforcement</b> is not punishment: it removes something bad and behavior goes <b>up</b>.</li>
    <li>Classical = <b>involuntary</b> responses; operant = <b>voluntary</b> responses.</li>
    <li>Extinction only <b>inhibits</b> the CR; it does not erase it (so spontaneous recovery happens).</li>
    <li>Spontaneous recovery is <b>weaker</b> and extinguishes <b>faster</b>.</li>
    <li>Reinforce <b>continuously</b> to learn fast, <b>intermittently</b> to make it last.</li>
    <li>Change from illness, fatigue, maturation or intoxicants is <b>not</b> learning.</li>
    <li>Latent learning needs <b>no reinforcement</b>; it just is not shown until later.</li>
    <li>Modeling needs <b>all four</b> conditions; missing one (e.g. motor reproduction in small children) blocks it.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Define learning in one line.</b></p><p>A relatively permanent change in behavior as a result of experience or practice.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Name three things that are NOT learning (changes that do not count).</b></p><p>Changes due to illness, fatigue, maturation, intoxicants, or biological factors such as hormonal changes.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. List the factors that influence learning.</b></p><p>Motivation, maturation, health condition, psychological wellbeing, good working conditions, background experiences, length of the working period, massed versus distributed learning.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Which gives better results: massed or distributed learning?</b></p><p>Distributed learning (spread over time with reasonable gaps) beats crammed (massed) learning.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Who discovered classical conditioning, and with what?</b></p><p>Ivan Pavlov, using dogs: food (UCS), salivation (UCR), bell (CS).</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Why is classical conditioning called substitution learning?</b></p><p>Because a neutral stimulus is substituted in place of the natural stimulus.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. What is extinction? And spontaneous recovery?</b></p><p>Extinction: the CR fades when the CS is repeatedly presented without the UCS. Spontaneous recovery: the extinguished CR reappears after a rest, but weaker and it extinguishes faster.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Stimulus generalization or discrimination: the dog salivates only to the dinner bell, not the doorbell.</b></p><p>Stimulus discrimination.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Positive versus negative reinforcement?</b></p><p>Positive: presenting a stimulus makes behavior more likely. Negative: removing an aversive stimulus makes behavior more likely (not punishment).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Which schedule gives the highest steady rate and the greatest resistance to extinction?</b></p><p>Variable ratio.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. What is shaping?</b></p><p>Reinforcing successive approximations of the desired response, step by step.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Name Bandura's three forms of reinforcement.</b></p><p>Direct, vicarious, and self-reinforcement.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Name the four conditions of modeling.</b></p><p>Attention, retention, motor reproduction, motivation.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. What is latent learning? Who tested it?</b></p><p>Learning that occurs but is not shown until conditions are favorable. Tolman and Honzic (1930) with rats in mazes.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. What is insight learning?</b></p><p>Suddenly reorganizing your perception of a problem to see the solution (the 'aha' experience), without conditioning of particular behaviors.</p></div>
</section>

<footer>🍀 Master the definition, the eight factors, the three big theories and latent/insight learning, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
