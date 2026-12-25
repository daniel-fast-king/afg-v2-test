window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["psychology-ch7"] = {
  title: "Psychological Disorders and Treatment Techniques",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Nature</a><a href="#c2">2️⃣ Causes</a><a href="#c3">3️⃣ Mood</a><a href="#c4">4️⃣ Anxiety</a><a href="#c5">5️⃣ Personality D.</a><a href="#c6">6️⃣ Treatment</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What counts as a disorder, why it happens, the main types, and how it is treated</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Nature</b></td><td>3 criteria: <b>abnormality, maladaptiveness, personal distress</b></td></tr>
    <tr><td><b>Causes</b></td><td>biological, psychoanalytic, learning, cognitive perspectives</td></tr>
    <tr><td><b>Types</b></td><td><b>mood</b>, <b>anxiety</b> and <b>personality</b> disorders</td></tr>
    <tr><td><b>Treatment</b></td><td>psychotherapy: approaches (cognitive, behavioral, dynamic) and modalities (individual, group, couple, family)</td></tr>
  </table>
  <div data-b="3" class="box trick">A concern becomes a <b>mental illness</b> when ongoing symptoms cause <b>frequent stress</b> and affect your <b>ability to function</b>.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Nature of psychological disorders <span class="badge">7.1</span></h2>
  <div data-b="1" class="box b1">A <b>psychological disorder</b> is a condition characterized by <b>abnormal thoughts, feelings and behaviors</b>. <b>Psychopathology</b> = the study of disorders: their <b>symptoms, etiology (causes) and treatment</b>.</div>
  <ul data-b="2">
    <li>Mental illness examples: depression, anxiety disorders, schizophrenia, eating disorders, addictive behaviors.</li>
    <li>Symptoms can usually be managed with <b>medication plus psychological treatment</b>.</li>
  </ul>
  <h3 data-b="3">Three main criteria</h3>
  <table data-b="4">
    <tr><th>Criterion</th><th>Meaning</th><th>Limit</th></tr>
    <tr><td><b>1. Abnormality</b></td><td>behavior that <b>deviates from the norm</b> (the "typical" person). Norms can be <b>qualitative and quantitative</b>; violating a society's standards, rules and regulations.</td><td>not enough alone: the <b>context</b> must be considered</td></tr>
    <tr><td><b>2. Maladaptiveness</b></td><td>behavior that creates <b>social, personal and occupational</b> problems; seriously <b>disrupts daily activities</b></td><td>(example: a student becoming depressed and withdrawn)</td></tr>
    <tr><td><b>3. Personal distress</b></td><td>subjective feelings of <b>anxiety, stress, tension</b>, hopelessness, self-defeating thoughts</td><td>not enough alone: some people <b>like</b> feeling distressed by their own behavior</td></tr>
  </table>
  <div data-b="5" class="box trick"><b>A-M-D</b>: <b>A</b>bnormal (deviates) · <b>M</b>aladaptive (disrupts life) · <b>D</b>istress (suffering). Behavior that is abnormal, maladaptive <b>or</b> distressing <b>might</b> indicate a disorder; no single criterion is sufficient.</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Causes: perspectives <span class="badge">7.2</span></h2>
  <table data-b="1">
    <tr><th>Perspective</th><th>Main theme</th></tr>
    <tr><td><b>Biological</b></td><td>abnormal working of brain chemicals (<b>neurotransmitters</b>). Example: overactive <b>dopamine</b> (perhaps too many dopamine receptors) linked to the bizarre symptoms of <b>schizophrenia</b>.</td></tr>
    <tr><td><b>Psychoanalytic</b> (Freud)</td><td>the mind has <b>id</b> (biological urges), <b>ego</b> (mediates between id and reality), <b>superego</b> (society's moral standards). Abnormal behavior comes from the <b>ego's inability to manage the conflict</b> between id and superego, especially unresolved <b>childhood</b> sexual and emotional conflicts.</td></tr>
    <tr><td><b>Learning</b></td><td>disorders arise from <b>inadequate or inappropriate learning</b>; abnormal behaviors are acquired through the various kinds of learning.</td></tr>
    <tr><td><b>Cognitive</b></td><td><b>self-defeating thoughts</b> lead to negative emotions and self-destructive behaviors. Our way of thinking about events determines emotional and behavioral patterns; environment and culture shape thinking style.</td></tr>
  </table>
  <div data-b="2" class="box trick">Biological = <b>brain chemicals</b>. Psychoanalytic = <b>inner conflict</b>. Learning = <b>wrongly learned</b>. Cognitive = <b>negative thinking</b>.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Mood disorders 🔥 <span class="badge">7.3 (1)</span></h2>
  <div data-b="1" class="box b3"><b>Mood disorders</b>: a serious change in mood, from <b>depressed to elevated</b>, disrupting life activities. Mood is distorted or inconsistent with circumstances. They vary in <b>type, intensity and severity</b>.</div>
  <ul data-b="2">
    <li><b>Depressive</b> mood = desperation and inactivity. <b>Elevated</b> mood = <b>mania</b> or <b>hypomania</b>. <b>Cycling</b> between both = bipolar.</li>
  </ul>
  <table data-b="3">
    <tr><th>Disorder</th><th>Key features</th></tr>
    <tr><td><b>Major depression</b> (clinical depression)</td><td>depressed mood, <b>loss of interest</b> in once-enjoyed activities, weight and sleep disturbance, loss of energy, difficulty concentrating, often <b>hopelessness and thoughts of suicide</b></td></tr>
    <tr><td><b>Dysthymia</b></td><td>a <b>lesser but more persistent</b> form of depression; similar symptoms to a lesser degree; <b>steadier</b> (no periods of normal mood and extreme lows)</td></tr>
    <tr><td><b>Bipolar disorder</b> (formerly manic-depression)</td><td>periods of extreme <b>highs (mania)</b> and extreme lows. <b>Type I</b>: extreme / hypermanic episodes. <b>Type II</b>: moderate / hypomanic episodes.</td></tr>
    <tr><td><b>Cyclothymia</b></td><td>a <b>lesser, less severe</b> form of bipolar disorder</td></tr>
  </table>
  <div data-b="4" class="box trick">Dysthymia = mild <b>depression</b> that lasts. Cyclothymia = mild <b>bipolar</b>. Bipolar I = extreme highs; II = moderate highs.</div>
  <div data-b="5" class="box mid">⚠️ If asked about causes of mood disorders, use the perspectives in section 2 (e.g. neurotransmitters, self-defeating thoughts); the module does not give a separate cause list.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Anxiety disorders 🔥 <span class="badge">7.3 (2)</span></h2>
  <div data-b="1" class="box b4"><b>Anxiety</b> is a <b>normal</b> reaction to stress that can alert us to danger. An <b>anxiety disorder</b> involves <b>excessive</b> fear or anxiety. Most common mental disorders (about <b>30%</b> of adults at some point), but <b>treatable</b>.</div>
  <p data-b="2">Diagnosis: the fear or anxiety must be (1) <b>out of proportion</b> to the situation or age-inappropriate, and (2) <b>hinder normal functioning</b>. People often <b>avoid</b> triggering situations.</p>
  <table data-b="3">
    <tr><th>Disorder</th><th>Key features</th></tr>
    <tr><td><b>Panic disorder</b></td><td>series of <b>panic attacks</b>: intense fear with palpitations, trembling, shortness of breath, chest pain, dizziness; may feel like a <b>heart attack</b> (often diagnosed in the ER)</td></tr>
    <tr><td><b>Agoraphobia</b></td><td>"fear of the marketplace": fearing and avoiding places where <b>escape or help might not be available</b> (shopping centers, public places); often part of panic disorder</td></tr>
    <tr><td><b>Specific (simple) phobia and social phobia</b></td><td>intense fear and avoidance of a <b>specific</b> situation, person, place or thing; must cause <b>significant negative consequences</b> and disrupt daily life</td></tr>
    <tr><td><b>Obsessive-compulsive disorder (OCD)</b></td><td><b>obsessions</b> (uncontrollable thoughts) and <b>compulsions</b> (behaviors that reduce the obsession): checking, counting, cleaning, hand washing; hours lost each day</td></tr>
    <tr><td><b>Posttraumatic stress disorder (PTSD)</b></td><td>only <b>after a traumatic event</b> threatening life (war, disasters, major accidents, severe child abuse): intense fear of related situations, avoidance, <b>nightmares, flashbacks</b>, heightened anxiety</td></tr>
    <tr><td><b>Generalized anxiety disorder (GAD)</b></td><td>extreme anxiety in <b>nearly every part of life</b>; not tied to open places, a specific situation or a trauma</td></tr>
  </table>
  <div data-b="4" class="box trick"><b>"Pam And Sam Often Pay Good"</b>: <b>P</b>anic, <b>A</b>goraphobia, <b>S</b>pecific/Social phobia, <b>O</b>CD, <b>P</b>TSD, <b>G</b>AD (6 types). Obsession = <b>thought</b>; compulsion = <b>action</b>.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Personality disorders <span class="badge">7.3 (3)</span></h2>
  <div data-b="1" class="box b1">A <b>personality disorder</b> is a <b>rigid, unhealthy pattern</b> of thinking, feeling and behaving, <b>enduring</b> and significantly different from the person's culture, with negative consequences. It must be <b>longstanding and inflexible</b>.</div>
  <table data-b="2">
    <tr><th>#</th><th>Type</th><th>Pattern</th></tr>
    <tr><td>1</td><td><b>Paranoid</b></td><td>distrust and suspiciousness</td></tr>
    <tr><td>2</td><td><b>Schizoid</b></td><td>detachment from social norms, restricted emotions</td></tr>
    <tr><td>3</td><td><b>Schizotypal</b></td><td>discomfort in close relationships, eccentric thoughts and behaviors</td></tr>
    <tr><td>4</td><td><b>Antisocial</b></td><td>disregard for others' rights, violating them, no empathy</td></tr>
    <tr><td>5</td><td><b>Borderline</b></td><td>unstable relationships, rapid cycling between clinginess/affection and anger/resentment</td></tr>
    <tr><td>6</td><td><b>Histrionic</b></td><td>excessive emotional behavior, attention seeking</td></tr>
    <tr><td>7</td><td><b>Narcissistic</b></td><td>grandiosity, exaggerated self-worth, need for admiration</td></tr>
    <tr><td>8</td><td><b>Avoidant</b></td><td>social inadequacy, low self-esteem, hypersensitivity to criticism</td></tr>
    <tr><td>9</td><td><b>Obsessive-compulsive</b></td><td>obsessive cleanliness, perfection, control</td></tr>
  </table>
  <div data-b="3" class="box trick">Order of the module: <b>Paranoid, Schizoid, Schizotypal, Antisocial, Borderline, Histrionic, Narcissistic, Avoidant, Obsessive-compulsive</b>. Key cues: paranoid = distrust · schizoid = detached · antisocial = no empathy · narcissistic = grandiose · histrionic = attention · avoidant = fears criticism.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Treatment techniques 🔥 <span class="badge">7.4</span></h2>
  <p data-b="1">Treatment can be <b>medication, talk therapy, or both</b>, lasting one session or many years. <b>Psychotherapy</b> = providing psychological treatment for psychological problems.</p>
  <h3 data-b="2">Core components of psychotherapy</h3>
  <ol data-b="3">
    <li>A <b>positive, healthy relationship</b> between client and trained psychotherapist</li>
    <li><b>Recognizable mental health issues</b> (diagnosable or not)</li>
    <li><b>Agreement on basic goals</b></li>
    <li><b>Working together as a team</b></li>
  </ol>
  <p data-b="4"><b>Therapist qualities:</b> <b>empathy</b> (understanding the client's feelings, thoughts, behaviors), <b>non-judgmental</b> attitude, relevant experience, up to date with research, adequate training. <b>Goals:</b> reduce negative symptoms, gain insight into why they occurred, work through issues, reduce future symptoms.</p>
  <h3 data-b="5">🧭 Treatment approaches (three branches)</h3>
  <table data-b="6">
    <tr><th>Approach</th><th>Sees problems as</th><th>Works best for</th></tr>
    <tr><td><b>Cognitive</b></td><td>arising from <b>irrational or faulty thinking</b></td><td>most types of <b>depression</b></td></tr>
    <tr><td><b>Behavioral</b></td><td>arising from behaviors <b>learned through years of reinforcement</b></td><td><b>phobias</b></td></tr>
    <tr><td><b>Dynamic (psychodynamic)</b></td><td>from <b>early childhood</b> issues motivating us unconsciously (Freud)</td><td>no outcome differences found beyond the two above</td></tr>
  </table>
  <p data-b="7">Most professionals today are <b>eclectic</b> (<b>integrationists</b>): they use different approaches.</p>
  <h3 data-b="8">👥 Treatment modalities</h3>
  <table data-b="9">
    <tr><th>Modality</th><th>Key points</th></tr>
    <tr><td><b>Individual</b></td><td>one-on-one client and therapist; most common</td></tr>
    <tr><td><b>Group</b></td><td>people with similar issues meet with one or two therapists; <b>3-4 up to 15-20</b> members. Power from the need to <b>belong, feel understood, have hope</b>. <b>Second most used</b> after individual therapy.</td></tr>
    <tr><td><b>Couple / family</b></td><td>issues centered on the <b>relationship</b>; educational part (e.g. <b>communication training</b>); work as a team; therapist facilitates healthy interaction, insight, listening and respect</td></tr>
    <tr><td><b>Combined</b></td><td>more than one modality, e.g. individual therapy for depression and self-esteem first, then group to practice social skills</td></tr>
  </table>
  <div data-b="10" class="box trick"><b>Approach</b> = <b>how</b> the therapist thinks (cognitive, behavioral, dynamic). <b>Modality</b> = <b>who</b> is in the room (individual, group, couple, family).</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Reflection questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Define psychological disorders.</b></p><p>A condition characterized by abnormal thoughts, feelings and behaviors. It becomes a disorder when ongoing symptoms cause frequent stress and affect the ability to function.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Describe the nature of psychological disorders.</b></p><p>Judged by three criteria: <b>abnormality</b> (deviation from the norm, considering context), <b>maladaptiveness</b> (disrupts social, personal, occupational life) and <b>personal distress</b> (anxiety, hopelessness). No single criterion is sufficient.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. What perspectives explain the causes of psychological disorders?</b></p><p><b>Biological</b> (neurotransmitter problems, e.g. dopamine in schizophrenia), <b>psychoanalytic</b> (ego fails to manage id-superego conflict), <b>learning</b> (inappropriate learning), <b>cognitive</b> (self-defeating thoughts).</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Mention the types of psychological disorders.</b></p><p>Mood disorders (major depression, dysthymia, bipolar, cyclothymia), anxiety disorders (panic, agoraphobia, phobias, OCD, PTSD, GAD) and personality disorders (paranoid, schizoid, schizotypal, antisocial, borderline, histrionic, narcissistic, avoidant, obsessive-compulsive).</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. Explain mood disorders and their causes.</b></p><p>Mood disorders are serious changes in mood from depressed to elevated (mania). Types: major depression, dysthymia, bipolar, cyclothymia. Causes, by perspective: abnormal brain chemistry (biological) and self-defeating thinking (cognitive); the module gives no separate cause list.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. Explain the types and symptoms of anxiety disorders.</b></p><p>Panic (panic attacks: palpitations, chest pain, dizziness), agoraphobia (avoiding places with no escape), phobias (intense specific fear), OCD (obsessions and compulsions), PTSD (flashbacks, nightmares after trauma) and GAD (extreme anxiety in nearly every part of life).</p></div>
  <div data-b="7" class="qa"><p class="q"><b>7. What are the causes of anxiety and personality disorders?</b></p><p>The module explains causes through the four perspectives (biological, psychoanalytic, learning, cognitive). For example, learned avoidance (learning), catastrophic thinking (cognitive), unresolved childhood conflict (psychoanalytic).</p></div>
  <div data-b="8" class="qa"><p class="q"><b>8. Explain the types of personality disorders.</b></p><p>Nine types, each an enduring, rigid pattern: paranoid (distrust), schizoid (detachment), schizotypal (eccentric, uneasy in relationships), antisocial (no empathy), borderline (unstable relationships), histrionic (attention seeking), narcissistic (grandiosity), avoidant (fear of criticism), obsessive-compulsive (perfection and control).</p></div>
  <div data-b="9" class="qa"><p class="q"><b>9. Discuss the procedures in psychological treatment.</b></p><p>Psychotherapy needs a healthy client-therapist relationship, recognizable issues, agreed goals and teamwork. Therapists are empathic and non-judgmental. <b>Approaches:</b> cognitive, behavioral, dynamic. <b>Modalities:</b> individual, group, couple, family, or a combination.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>10. What are the main treatment approach and modality to consider?</b></p><p>Approach: cognitive (faulty thinking; best for depression), behavioral (learned behavior; best for phobias), dynamic (childhood unconscious conflicts). Modality: individual (most common), group (second most), couple and family.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Criteria: abnormality · maladaptiveness · personal distress</div>
    <div class="box trick">Psychopathology = symptoms + causes (etiology) + treatment</div>
    <div class="box trick">Causes: biological · psychoanalytic · learning · cognitive</div>
    <div class="box trick">Mood: major depression · dysthymia · bipolar · cyclothymia</div>
    <div class="box trick">Anxiety: panic · agoraphobia · phobias · OCD · PTSD · GAD</div>
    <div class="box trick">9 personality disorders: paranoid to obsessive-compulsive</div>
    <div class="box trick">Approaches: cognitive · behavioral · dynamic (integrationists mix them)</div>
    <div class="box trick">Modalities: individual · group · couple · family</div>
    <div class="box trick">Cognitive works best for depression · behavioral for phobias</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>No <b>single</b> criterion is enough: abnormal behavior needs context; distress alone is not proof.</li>
    <li>Dysthymia = lesser <b>depression</b>; cyclothymia = lesser <b>bipolar</b>.</li>
    <li>Bipolar I = <b>extreme</b> (hypermanic); bipolar II = <b>moderate</b> (hypomanic).</li>
    <li>Anxiety is normal; it becomes a disorder when <b>out of proportion</b> and impairing.</li>
    <li>PTSD needs a <b>traumatic event</b>; GAD does <b>not</b> need a specific trigger.</li>
    <li>Obsessions are <b>thoughts</b>; compulsions are <b>behaviors</b>.</li>
    <li>Personality disorder pattern must be <b>longstanding and inflexible</b>.</li>
    <li>Approach (cognitive, behavioral, dynamic) is not the same as modality (individual, group, couple, family).</li>
    <li>Group therapy is the <b>second most</b> utilized treatment.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What does psychopathology study?</b></p><p>Psychological disorders: symptoms, etiology (causes) and treatment.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Name the three criteria for a disorder.</b></p><p>Abnormality, maladaptiveness, personal distress.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Why is abnormality alone not enough?</b></p><p>Context must be considered before calling behavior symptomatic of a disorder.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Why is personal distress alone not enough?</b></p><p>Some people like feeling distressed by their own behavior.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Which neurotransmitter is linked to schizophrenia?</b></p><p>Dopamine (overactivity).</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Psychoanalytic cause of abnormal behavior?</b></p><p>The ego cannot manage the conflict between the id and the superego.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Cognitive perspective main theme?</b></p><p>Self-defeating thoughts lead to negative emotions and self-destructive behavior.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Name the four mood disorders.</b></p><p>Major depression, dysthymia, bipolar disorder, cyclothymia.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Which is a lesser, persistent form of depression?</b></p><p>Dysthymia.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Difference between bipolar I and II?</b></p><p>I: extreme (hypermanic) episodes; II: moderate (hypomanic) episodes.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. When does anxiety become a disorder?</b></p><p>When it is out of proportion to the situation (or age-inappropriate) and hinders normal functioning.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. What does agoraphobia literally mean?</b></p><p>Fear of the marketplace.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Obsessions vs compulsions?</b></p><p>Obsessions are uncontrollable thoughts; compulsions are behaviors that reduce the obsession.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Which anxiety disorder requires a traumatic event?</b></p><p>PTSD.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Which personality disorder shows no empathy and disregard for others' rights?</b></p><p>Antisocial.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. Which one shows grandiosity and need for admiration?</b></p><p>Narcissistic.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. Name the three treatment approaches.</b></p><p>Cognitive, behavioral, dynamic.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. Which approach works better for depression? For phobias?</b></p><p>Cognitive for most depression; behavioral for phobias.</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. What are integrationists?</b></p><p>Eclectic professionals who use different treatment approaches.</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. Which treatment modality is second most used?</b></p><p>Group therapy (after individual therapy).</p></div>
</section>

<footer>🍀 Master the 3 criteria, the 4 perspectives, the 3 disorder groups and the approaches versus modalities, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
