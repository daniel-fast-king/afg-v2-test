window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["psychology-ch4"] = {
  title: "Memory and Forgetting",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Memory</a><a href="#c2">2️⃣ Stages</a><a href="#c3">3️⃣ Factors</a><a href="#c4">4️⃣ Forgetting</a><a href="#c5">5️⃣ Theories</a><a href="#c6">6️⃣ Improve</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">How we store information, why we lose it, and how to keep it</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Memory</b></td><td>retention of what was learned earlier; <b>encoding, storage, retrieval</b></td></tr>
    <tr><td><b>Structure</b></td><td><b>Atkinson and Shiffrin</b>: sensory memory → short-term memory → long-term memory</td></tr>
    <tr><td><b>Factors</b></td><td>health, age, maturity, will, intelligence, interest, over learning, speed, meaning, sleep</td></tr>
    <tr><td><b>Forgetting</b></td><td>loss of information from LTM; first studied by <b>Ebbinghaus</b></td></tr>
    <tr><td><b>Theories</b></td><td>decay, interference, displacement, motivated forgetting, cue dependent forgetting</td></tr>
    <tr><td><b>Improving</b></td><td>attention, multiple encoding, meaning, breaks, over learning, self-testing</td></tr>
  </table>
  <div data-b="3" class="box trick">Memory = <b>E</b>ncode it, <b>S</b>tore it, <b>R</b>etrieve it. A failure at <b>any one</b> of the three means forgetting.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Meaning and processes of memory <span class="badge">5.1.1</span></h2>
  <div data-b="1" class="box b1"><b>Memory</b> is the <b>retention of information</b> learned earlier over time: the way we record the past for later use in the present.</div>
  <ul data-b="2">
    <li>Learning = initial <b>acquisition (encoding)</b>. Memory = later <b>storage and retrieval</b>. The two are closely related.</li>
    <li>Without memory, life would be disorganized and meaningless: it gives <b>continuity</b>, lets us <b>adapt</b> using past skills, and <b>enriches</b> emotional life.</li>
    <li>To study memory, separate the <b>process</b> from the <b>structure</b>.</li>
  </ul>
  <h3 data-b="3">⚙️ Three processes</h3>
  <table data-b="4">
    <tr><th>Process</th><th>Meaning</th></tr>
    <tr><td><b>1. Encoding</b></td><td>putting information into a <b>form (code)</b> usable by memory; sensory input is transformed into a memory code</td></tr>
    <tr><td><b>2. Storage</b></td><td>keeping the encoded experience as a <b>memory trace</b> in the nervous system; the persistence of information</td></tr>
    <tr><td><b>3. Retrieval</b></td><td>locating stored material, bringing it into <b>awareness</b> and using it</td></tr>
  </table>
  <div data-b="5" class="box ok"><b>Example of failure:</b> encode a word only as a <b>sound</b> and there is no trace of its meaning. If encoded and stored but <b>misfiled</b>, it cannot be retrieved even though it is still stored.</div>
  <div data-b="6" class="box trick"><b>E-S-R</b> = Encode, Store, Retrieve (like a computer: type it in, save it, open the file).</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Stages / structure of memory 🔥 <span class="badge">5.1.2</span></h2>
  <ul data-b="1">
    <li>Cognitive psychologists compare the mind to a <b>computer</b>: takes information in, processes it in stages, gives output. These are <b>information processing</b> models.</li>
    <li>Most influential: <b>Atkinson and Shiffrin (1968)</b>, three structures (the <b>three-box model</b>).</li>
  </ul>
  <div data-b="2" class="flow">
    <div class="step b1">Stimulus → Sensory memory (brief, unprocessed)</div>
    <div class="arrow">⬇ attention</div>
    <div class="step b2">Short-term memory (working memory)</div>
    <div class="arrow">⬇ encoding · ⬆ retrieval</div>
    <div class="step b3">Long-term memory (permanent store)</div>
  </div>
  <p data-b="3">Forgetting can happen at <b>every</b> stage.</p>
  <table data-b="4">
    <tr><th>Type</th><th>Information</th><th>Capacity</th><th>Characteristics</th><th>Duration</th></tr>
    <tr><td><b>Sensory</b></td><td>raw, <b>unprocessed</b> copy of what the senses receive</td><td>holds virtually <b>all</b> incoming information</td><td>entry way; a holding bin until we select items for attention; one subsystem per sense; most simply <b>decays</b></td><td>iconic (visual) up to <b>1 second</b>; echoic (sound) up to about <b>2 seconds</b></td></tr>
    <tr><td><b>Short-term (STM)</b></td><td>end results of perceptual analysis (sounds, images, words, sentences)</td><td>limited: <b>7 ± 2</b> items (Miller, 1956); expands by <b>chunking</b></td><td>active, rapidly accessible, keeps temporal order; also called working, immediate, active or primary memory</td><td>about <b>30 seconds</b>; longer with <b>rehearsal</b></td></tr>
    <tr><td><b>Long-term (LTM)</b></td><td>meaningful information</td><td>no practical limit</td><td>relatively permanent storage; builds identity and personal history</td><td>days, months, years, a lifetime</td></tr>
  </table>
  <div data-b="5" class="box trick">Sensory = <b>1-2 seconds</b>. STM = <b>30 seconds</b>, <b>7±2</b>. LTM = <b>forever</b>, unlimited. Rehearse STM to keep it; chunk it to fit more.</div>
  <h3 data-b="6">🔍 Short-term memory: four characteristics</h3>
  <ol data-b="7">
    <li><b>Active</b>: information stays only while consciously processed (a workspace).</li>
    <li><b>Rapid accessibility</b>: like a file on top of the desk versus in a file drawer.</li>
    <li><b>Preserves temporal sequence</b> of information.</li>
    <li><b>Limited capacity</b>: about 7 chunks. <b>Chunking</b> = packing information into higher-order units (a word, phrase, sentence or image); real capacity is a few <b>chunks</b>, not bits.</li>
  </ol>
  <p data-b="8"><b>Rehearsal</b> = conscious repetition; it can prolong STM indefinitely. Material in STM is easily <b>displaced</b> otherwise.</p>
  <h3 data-b="9">🗄️ Subsystems of long-term memory</h3>
  <table data-b="10">
    <tr><th>Type</th><th>Meaning</th><th>Example</th></tr>
    <tr><td><b>Declarative / explicit</b></td><td>conscious recollection of facts or events that can be put into words</td><td>(two kinds below)</td></tr>
    <tr><td>&nbsp;&nbsp;↳ <b>Semantic</b></td><td>factual knowledge, independent of context</td><td>meaning of words, concepts, math ability</td></tr>
    <tr><td>&nbsp;&nbsp;↳ <b>Episodic</b></td><td>personally experienced events and situations</td><td>your first day at university</td></tr>
    <tr><td><b>Non-declarative / implicit</b></td><td>behavior affected by prior experience <b>without</b> conscious recollection</td><td>(includes procedural)</td></tr>
    <tr><td>&nbsp;&nbsp;↳ <b>Procedural</b></td><td>"how to" knowledge of skills and procedures</td><td>combing hair, using a pencil, swimming</td></tr>
  </table>
  <div data-b="11" class="box trick">Semantic = <b>S</b>chool facts. Episodic = <b>E</b>vents of <b>E</b>xperience. Procedural = <b>P</b>rocess / how to.</div>
  <h3 data-b="12">📈 Serial position effect</h3>
  <p data-b="13">When recalling a list right away, recall is best for the <b>first items (primacy effect)</b> and the <b>last items (recency effect)</b>, worst in the middle: a <b>U-shaped curve</b>. Example: meeting many people at a party, you remember the first few and the last, not the middle ones.</p>
  <table data-b="14">
    <tr><th>Part of list</th><th>Why (three-box model)</th></tr>
    <tr><td><b>First items</b></td><td>STM was relatively <b>empty</b>, so they did not compete and were thoroughly processed into LTM</td></tr>
    <tr><td><b>Last items</b></td><td>still sitting <b>in STM</b> at the time of recall</td></tr>
    <tr><td><b>Middle items</b></td><td>STM was already <b>crowded</b>; they dropped out before reaching LTM</td></tr>
  </table>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Factors affecting memory <span class="badge">5.1.3</span></h2>
  <p data-b="1" class="sub">Memory includes <b>learning, retention and remembering</b>; all three matter</p>
  <table data-b="2">
    <tr><th>Factor</th><th>Key idea</th></tr>
    <tr><td><b>a. Ability to retain</b></td><td>good memory traces left by past experiences</td></tr>
    <tr><td><b>b. Good health</b></td><td>healthy people retain better</td></tr>
    <tr><td><b>c. Age</b></td><td>youngsters remember better than the aged</td></tr>
    <tr><td><b>d. Maturity</b></td><td>very young children cannot retain complex material</td></tr>
    <tr><td><b>e. Will to remember</b></td><td>willingness helps retention</td></tr>
    <tr><td><b>f. Intelligence</b></td><td>a more intelligent person has better memory</td></tr>
    <tr><td><b>g. Interest</b></td><td>more interest = better learning and retention</td></tr>
    <tr><td><b>h. Over learning</b></td><td>leads to better memory</td></tr>
    <tr><td><b>i. Speed of learning</b></td><td>quicker learning = better retention</td></tr>
    <tr><td><b>j. Meaningfulness</b></td><td>meaningful material lasts longer than nonsense</td></tr>
    <tr><td><b>k. Sleep or rest</b></td><td>right after learning, it strengthens brain connections</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>Retain · Health · Age · Maturity · Will · Intelligence · Interest · Over learning · Speed · Meaning · Sleep</b> (11 factors, a to k).</div>
  <div data-b="4" class="box mid">⚠️ The module's heading says "Eleven factors" and lists exactly <b>11</b> (a to k). Learn all 11.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Meaning and concepts of forgetting <span class="badge">5.2.1</span></h2>
  <div data-b="1" class="box b4"><b>Forgetting</b> = the <b>apparent loss of information</b> already encoded and stored in <b>long-term memory</b>.</div>
  <ul data-b="2">
    <li>We meet too much information daily, so we are <b>selective</b> in storing and forgetting. Sometimes we are <b>motivated</b> to forget.</li>
    <li><b>Hermann Ebbinghaus (1885/1913)</b> was first to study it, using himself as the only subject, memorizing lists of <b>three-letter nonsense syllables</b> (e.g. FIW, BOZ).</li>
    <li>He measured how easy it was to <b>relearn</b> a list after different delays.</li>
  </ul>
  <table data-b="3">
    <tr><th>Ebbinghaus finding</th><th>Meaning</th></tr>
    <tr><td><b>Fast early loss</b></td><td>most rapid forgetting in the first hours, especially the <b>first hour</b></td></tr>
    <tr><td><b>Then it slows</b></td><td>after about <b>nine hours</b> the rate declines, with little change even after many days</td></tr>
    <tr><td><b>Relearning is faster</b></td><td>relearning mastered material is almost always faster than starting from scratch (facts or a motor skill like serving a tennis ball)</td></tr>
  </table>
  <div data-b="4" class="box trick">Forgetting curve = <b>steep drop first, then flat</b>. Review within the first hours!</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Theories of forgetting 🔥 <span class="badge">5.2.2</span></h2>
  <p data-b="1" class="sub">Five mechanisms: decay, displacement (new for old), interference, motivated forgetting, cue dependent forgetting</p>
  <table data-b="2">
    <tr><th>Theory</th><th>Main idea</th><th>Notes / example</th></tr>
    <tr><td><b>Decay</b></td><td>memory traces (engrams) <b>fade with time</b> if not accessed now and then</td><td>occurs in <b>sensory</b> memory and <b>STM</b> (unless rehearsed); does <b>not</b> explain LTM well: we forget yesterday but remember events from years ago</td></tr>
    <tr><td><b>Interference</b></td><td><b>similar</b> items confuse each other in storage or retrieval</td><td>two kinds (below)</td></tr>
    <tr><td><b>Displacement (new memory for old)</b></td><td>new information <b>wipes out</b> old, like recording over a tape</td><td>mostly <b>STM</b> (7±2 chunks); <b>not</b> LTM, which is virtually unlimited</td></tr>
    <tr><td><b>Motivated forgetting</b></td><td>we block painful or threatening memories from consciousness</td><td><b>Freud</b>'s <b>repression</b>; today called motivated forgetting</td></tr>
    <tr><td><b>Cue dependent</b></td><td>we lack the <b>retrieval cues</b> needed to find the memory</td><td>perhaps the <b>most common</b> LTM failure (like losing the library call number)</td></tr>
  </table>
  <h3 data-b="3">🔀 Interference</h3>
  <table data-b="4">
    <tr><th>Type</th><th>Meaning</th></tr>
    <tr><td><b>Proactive</b></td><td><b>old</b> information interferes with recalling <b>new</b> material</td></tr>
    <tr><td><b>Retroactive</b></td><td><b>new</b> information interferes with remembering <b>old</b> material</td></tr>
  </table>
  <div data-b="5" class="box trick">Proactive = <b>Pro</b>gress forward (old pushes on new). Retroactive = <b>Retro</b> = looks back (new hurts old).</div>
  <h3 data-b="6">🔑 Cue dependent forgetting</h3>
  <ul data-b="7">
    <li>Cues present when you <b>learned</b> something help recall later. Being in the <b>same physical environment</b> helps (context cues).</li>
    <li>Your <b>mental or physical state</b> can be a cue: <b>state dependent memory</b>. Example: something that happened while intoxicated may be remembered better when in the same state again.</li>
    <li>Same <b>emotional state</b> (very high or low arousal) as at the event helps recall.</li>
  </ul>
  <div data-b="8" class="box mid">⚠️ The module's chapter summary lists only "decay, interference, or repression", but section 5.2.2 gives <b>five</b> theories. Learn all five.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Improving memory <span class="badge">5.3</span></h2>
  <p data-b="1" class="sub">Simple strategies beat complicated mnemonics</p>
  <table data-b="2">
    <tr><th>Tip</th><th>Why</th></tr>
    <tr><td><b>Pay attention</b></td><td>often we fail because we never <b>encoded</b> the information</td></tr>
    <tr><td><b>Encode in more than one way</b></td><td>the more elaborate the encoding, the more memorable</td></tr>
    <tr><td><b>Add meaning</b></td><td>links to what is already in LTM</td></tr>
    <tr><td><b>Take your time</b></td><td>use breaks for rest; <b>sleep</b> is the best way to reduce interference</td></tr>
    <tr><td><b>Over learn</b></td><td>study even after you think you know it</td></tr>
    <tr><td><b>Monitor your learning</b></td><td>test yourself often, rehearse thoroughly, review periodically</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>A-E-M-T-O-M</b>: Attention · Encode twice · Meaning · Time (rest) · Over learn · Monitor.</div>
  <ul data-b="4">
    <li>From the summary: stored memory is retrieved by <b>recognition, recall and relearning</b>.</li>
    <li>Memory improves through <b>meaningfulness, association, lack of interference and degree of original learning</b>.</li>
  </ul>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Reflection questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Define memory and forgetting in your own words.</b></p><p><b>Memory</b> is the retention of what was learned earlier: encoding, storing and retrieving information for later use. <b>Forgetting</b> is the apparent loss of information already encoded and stored in long-term memory.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. What are the memory processes proposed by the stage model?</b></p><p><b>Encoding</b> (putting information into a usable code), <b>storage</b> (keeping it as a memory trace) and <b>retrieval</b> (locating it and bringing it into awareness). Failure at any one causes forgetting.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Describe the stage model of Atkinson and Shiffrin.</b></p><p>Memory has three structures. <b>Sensory memory</b> briefly holds almost all raw input; attended items pass to <b>short-term memory</b>, a limited working memory (about 7±2 chunks, about 30 s); through encoding and rehearsal, information passes to <b>long-term memory</b>, with unlimited capacity and indefinite duration. Retrieval brings information back from LTM to STM. Forgetting can occur at every stage.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Explain the characteristics of sensory, short-term and long-term memory.</b></p><p><b>Sensory:</b> unprocessed copy, holds virtually all input, iconic up to 1 s, echoic up to about 2 s, mostly decays. <b>STM:</b> active, rapidly accessible, keeps temporal order, 7±2 items (expanded by chunking), about 30 s (longer with rehearsal). <b>LTM:</b> meaningful information, relatively permanent, no practical limit, lasts days to a lifetime.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. How is learned information organized in long-term memory?</b></p><p>LTM has subsystems. <b>Declarative (explicit)</b> memory holds facts and events you can state: <b>semantic</b> (word meanings, concepts) and <b>episodic</b> (personal events). <b>Non-declarative (implicit)</b> memory affects behavior without conscious recall; the main kind is <b>procedural</b> memory (skills such as swimming).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. What accounts for the serial-position effect?</b></p><p>The three-box model. First items had an empty STM, so they were thoroughly processed into LTM (<b>primacy</b>). Last items are still in STM at recall (<b>recency</b>). Middle items arrive when STM is crowded and drop out before reaching LTM. The result is a U-shaped curve.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>7. List the theories of forgetting and give the main idea of each.</b></p><p><b>Decay:</b> unused traces fade with time. <b>Interference:</b> similar items confuse each other (proactive: old hurts new; retroactive: new hurts old). <b>Displacement:</b> new information wipes out old, mainly in STM. <b>Motivated forgetting:</b> painful memories are blocked (Freud's repression). <b>Cue dependent:</b> missing retrieval cues prevent recall.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>8. Is time a factor in forgetting? What did Ebbinghaus find?</b></p><p>Yes, but not the whole story. Ebbinghaus found forgetting is fastest in the first hours (especially the first hour), then slows after about nine hours. Relearning is faster than learning from scratch. Decay does not fully explain LTM loss (we forget yesterday but remember old events).</p></div>
  <div data-b="9" class="qa"><p class="q"><b>9. What environmental factors are important in losing information from memory?</b></p><p>Missing <b>retrieval cues</b>: remembering is easier in the same physical environment as the original event, and also in the same mental, physical or emotional state (state dependent memory). Different surroundings or states mean fewer matching cues, so recall fails.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>10. How can memory be improved?</b></p><p>Pay attention, encode in more than one way, add meaning, take breaks and sleep to reduce interference, over learn, and monitor your learning by self-testing and periodic review.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Memory = encoding · storage · retrieval</div>
    <div class="box trick">Three boxes: sensory → STM → LTM (Atkinson and Shiffrin, 1968)</div>
    <div class="box trick">Sensory: 1 to 2 s · STM: 30 s, 7±2 · LTM: unlimited, lifetime</div>
    <div class="box trick">Chunking expands STM · rehearsal prolongs it</div>
    <div class="box trick">LTM: declarative (semantic, episodic) · non-declarative (procedural)</div>
    <div class="box trick">Serial position: primacy + recency = U-shaped curve</div>
    <div class="box trick">Ebbinghaus: nonsense syllables, fast drop in first hour, relearning is faster</div>
    <div class="box trick">5 theories: decay · interference · displacement · motivated · cue dependent</div>
    <div class="box trick">Proactive = old hurts new · Retroactive = new hurts old</div>
    <div class="box trick">Improve: attention · multiple encoding · meaning · rest · over learn · self-test</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Sensory memory is <b>unprocessed</b>; STM holds the <b>results of analysis</b>.</li>
    <li>Iconic = <b>visual</b> (about 1 s). Echoic = <b>auditory</b> (about 2 s).</li>
    <li>Real STM capacity is <b>chunks</b>, not individual bits.</li>
    <li>Declarative = <b>can be said in words</b>; procedural = <b>how to</b>, no conscious recall.</li>
    <li>Primacy effect = <b>first</b> items (reached LTM). Recency effect = <b>last</b> items (still in STM).</li>
    <li>Decay explains sensory and STM loss well, <b>not</b> LTM. Displacement fits <b>STM</b>, not LTM.</li>
    <li>Do not mix up <b>proactive</b> (old → new) and <b>retroactive</b> (new → old).</li>
    <li>Forgetting is about information already <b>stored in LTM</b>; if never encoded, it was never forgotten.</li>
    <li>Module headings say 5.1, 5.2, 5.3 although it is Chapter <b>4</b>: just a numbering slip.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Name the three memory processes.</b></p><p>Encoding, storage, retrieval.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Who proposed the three-box model, and in what year?</b></p><p>Richard Atkinson and Richard Shiffrin, 1968.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. How long does iconic memory last? Echoic?</b></p><p>Iconic (visual): up to about 1 second. Echoic (auditory): up to about 2 seconds.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. What is the capacity and duration of STM?</b></p><p>About 7 ± 2 items (Miller, 1956), for about 30 seconds unless rehearsed.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. What is chunking?</b></p><p>Grouping information into higher-order units (a word, phrase, sentence or image) so STM holds more.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. What is rehearsal?</b></p><p>Conscious repetition of information, which can prolong STM indefinitely.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Semantic or episodic: remembering your first day at university?</b></p><p>Episodic (a personally experienced event).</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Which memory is 'how to' knowledge, such as swimming?</b></p><p>Procedural memory (a kind of non-declarative / implicit memory).</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Why do we recall the first and last items of a list best?</b></p><p>Primacy: early items were processed into LTM while STM was empty. Recency: last items are still in STM.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. What did Ebbinghaus use, and what did he find?</b></p><p>Nonsense syllables (e.g. FIW, BOZ). Forgetting is fastest in the first hour, then slows; relearning is faster than starting over.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Which theory says traces fade if not accessed?</b></p><p>Decay theory.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Proactive or retroactive interference: your old phone number makes it hard to recall your new one.</b></p><p>Proactive interference (old interferes with new).</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Which theory fits STM but not LTM?</b></p><p>Displacement (new memory for old).</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Who named repression, and what is the modern term?</b></p><p>Sigmund Freud; motivated forgetting.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. What is state dependent memory?</b></p><p>Remembering better when your mental or physical state matches the state you were in when learning or experiencing the event.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. Name three ways to improve memory.</b></p><p>Pay attention, add meaning, over learn (also: encode in several ways, rest and sleep, test yourself).</p></div>
</section>

<footer>🍀 Master E-S-R, the three boxes, the five forgetting theories and the improving tips, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
