window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["logic-ch3"] = {
  title: "Logic and Language",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Phil. of Language</a><a href="#c2">2️⃣ Cognitive/Emotive</a><a href="#c3">3️⃣ Vague/Ambiguous</a><a href="#c4">4️⃣ Intension/Extension</a><a href="#c5">5️⃣ Definitions</a><a href="#c6">6️⃣ Techniques</a><a href="#c7">7️⃣ Lexical Rules</a><a href="#c8">8️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">Arguments are built from statements, statements from words, and words get meaning through definitions</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Philosophy of language</b></td><td>inquiry into the origins, meaning, use and cognition of language and its link to reality</td></tr>
    <tr><td><b>Functions</b></td><td><b>cognitive</b> (informs) vs <b>emotive</b> (feelings); value claims</td></tr>
    <tr><td><b>Defects</b></td><td><b>vagueness</b> and <b>ambiguity</b>; <b>verbal</b> vs <b>factual</b> disputes</td></tr>
    <tr><td><b>Meaning of terms</b></td><td><b>intension</b> (attributes) and <b>extension</b> (members)</td></tr>
    <tr><td><b>Definitions</b></td><td>5 types: stipulative, lexical, précising, theoretical, persuasive</td></tr>
    <tr><td><b>Techniques</b></td><td>3 extensional + 4 intensional</td></tr>
    <tr><td><b>Lexical rules</b></td><td>8 rules</td></tr>
  </table>
  <div data-b="3" class="box trick">Many errors in logic come from <b>careless or imprecise language</b>. Argument = reasoning conveyed through language.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Philosophy of language: overview <span class="badge">Lesson 1</span></h2>
  <div data-b="1" class="box b1"><b>Philosophy of language</b> = reasoned inquiry into the <b>origins of language, nature of meaning, usage and cognition of language, and the relationship between language and reality</b>.</div>
  <ul data-b="2">
    <li><b>Language</b> = a body of standard meanings of words and forms of speech used to express feeling, emotion, desire, thought in a consistent pattern.</li>
    <li><b>Semiotics</b> = study of sign processes in communication and how meaning is constructed and understood. Language = use of <b>symbols</b> to draw attention to signified content.</li>
    <li>Questions: What is meaning? How does language refer to the real world? Is language learned or innate? How does a sentence's meaning come from its parts?</li>
  </ul>
  <h3 data-b="3">Philosophy of language vs linguistics</h3>
  <table data-b="4">
    <tr><th>Linguistics</th><th>Philosophy of language</th></tr>
    <tr><td>what distinguishes one language from another (English vs Spanish); grammar and <b>syntax</b></td><td>meaning, reference, use, cognition, language and reality</td></tr>
  </table>
  <ul data-b="5">
    <li><b>Noam Chomsky</b>: humans are born with <b>universal grammar</b> (innate principles); exposure just triggers it. <b>I-languages</b> = internal language; <b>E-languages</b> = usage within a speech community.</li>
    <li><b>Semantic holism</b>: meaning is attributed to a <b>whole language</b>, not a single word or sentence.</li>
  </ul>
  <h3 data-b="6">Brief history</h3>
  <table data-b="7">
    <tr><th>Who</th><th>Contribution</th></tr>
    <tr><td><b>Plato</b></td><td>names are determined by <b>nature</b>; convention plays a small part</td></tr>
    <tr><td><b>Aristotle</b></td><td>predicate meaning from <b>abstraction of similarities</b> (nominalism); real commonality of form (moderate realism)</td></tr>
    <tr><td><b>Stoics</b></td><td>5 parts of speech (nouns, verbs, appellatives, conjunctions, articles); <b>lektón</b> → the concept of <b>proposition</b> (true or false)</td></tr>
    <tr><td><b>Scholastics</b> (medieval)</td><td>logic as a "science of language"; vagueness, ambiguity, supposition</td></tr>
    <tr><td><b>Renaissance</b></td><td>interest in a <b>universal (philosophical) language</b></td></tr>
    <tr><td><b>Late 19th-20th c.</b></td><td>central role in analytic philosophy</td></tr>
  </table>
  <p data-b="8">Analytic philosophers' four central problems: <b>nature of meaning, language use, language cognition, relationship between language, logic and reality</b>.</p>
  <h3 data-b="9">🧩 Approaches to meaning</h3>
  <p data-b="10"><b>Conceptual meaning</b> = definitions and their features. <b>Associative meaning</b> = individual mental understandings (connotative, collocative, social, affective, reflected, thematic).</p>
  <table data-b="11">
    <tr><th>Theory</th><th>Meaning is...</th><th>Key names</th></tr>
    <tr><td><b>Idea</b></td><td>mental contents provoked by signs</td><td>Locke, Berkeley, Hume</td></tr>
    <tr><td><b>Truth-conditional</b></td><td>conditions under which an expression is true or false</td><td>Frege</td></tr>
    <tr><td><b>Use</b></td><td>related to speech acts and utterances</td><td>Wittgenstein</td></tr>
    <tr><td><b>Reference</b> (semantic externalism)</td><td>things in the world connected to signs</td><td>Burge, Kripke</td></tr>
    <tr><td><b>Verificationist</b></td><td>method of verification or falsification</td><td>Logical Positivists</td></tr>
    <tr><td><b>Pragmatist</b></td><td>determined by consequences of application</td><td></td></tr>
  </table>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Cognitive and emotive meaning 🔥 <span class="badge">2.1</span></h2>
  <p data-b="1">Wittgenstein: language has a virtually <b>unlimited</b> number of uses. Two matter most for logic: (1) <b>convey information</b>, (2) <b>express or evoke feelings</b>.</p>
  <table data-b="2">
    <tr><th>Meaning</th><th>Function</th><th>Example words</th></tr>
    <tr><td><b>Cognitive</b></td><td>conveys <b>information</b></td><td>legal, thirty-six, most often, record</td></tr>
    <tr><td><b>Emotive</b></td><td>expresses or evokes <b>feelings</b></td><td>cruel, inhuman, hapless, slaughtered, bloodlust, vengeful</td></tr>
  </table>
  <ul data-b="3">
    <li>Emotive statements usually have <b>both</b> meanings. Logic is concerned chiefly with <b>cognitive</b> meaning, so we must <b>disengage</b> the cognitive meaning from the emotive.</li>
    <li>A <b>value claim</b> = a claim that something is <b>good, bad, right, wrong, better, worse, more or less important</b>. It is often the most important part of the cognitive meaning; treat it as a <b>separate statement</b>.</li>
    <li>Value claims need <b>evidence</b>. Emotive "clothing" hides that a claim is being made and gives it <b>psychological momentum</b>, so people swallow it without evidence (e.g. calling someone "crazy" or "stupid").</li>
  </ul>
  <h3 data-b="4">Emotive terms in arguments</h3>
  <ul data-b="5">
    <li>They let the arguer make value claims <b>without evidence</b> and give a <b>steamroller quality</b> that crushes counter arguments and paralyzes logical thinking.</li>
    <li><b>Fix:</b> disengage value claims and other cognitive meanings from the emotive language and <b>re-express them as distinct premises</b> in neutral language.</li>
    <li>Module example: the space-program and "put the world in order" argument, rewritten as premises P-1 to P-4 and a conclusion (redirect funds to domestic problems). On inspection, premises 1, 3 and possibly 4 were <b>false</b>.</li>
  </ul>
  <div data-b="6" class="box trick">Cognitive = <b>facts</b>. Emotive = <b>feelings</b>. Value claim = <b>hidden judgment</b> that needs evidence: pull it out and state it as a premise.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Vagueness, ambiguity and disputes 🔥 <span class="badge">2.1.2 - 2.1.3</span></h2>
  <table data-b="1">
    <tr><th></th><th>Vagueness</th><th>Ambiguity</th></tr>
    <tr><td><b>Meaning</b></td><td><b>borderline cases</b>: impossible to tell if the expression applies; hazy, imprecise</td><td>can be interpreted as having <b>more than one clearly distinct</b> meaning in a context</td></tr>
    <tr><td><b>Interpretations</b></td><td>a <b>continuous range</b> (a blur)</td><td><b>multiple discrete</b> meanings (a mix-up of clear meanings)</td></tr>
    <tr><td><b>Examples</b></td><td>love, happiness, peace, excessive, fresh, rich, poor, normal, polluted</td><td>light, proper, critical, stress, mad, bank, sound, race</td></tr>
    <tr><td><b>Question</b></td><td>"How fresh is fresh?"</td><td>"light" beer: color, calories or taste?</td></tr>
  </table>
  <ul data-b="2">
    <li>Both can affect <b>whole statements</b> (from how words combine). Vagueness is not always a problem: "tall" is fine unless more precision is needed.</li>
    <li>A word can be ambiguous in one context and vague in another ("slow", "light", "rich").</li>
  </ul>
  <h3 data-b="3">⚔️ Disputes</h3>
  <table data-b="4">
    <tr><th>Type</th><th>Meaning</th><th>Example in module</th></tr>
    <tr><td><b>Verbal</b></td><td>over the <b>meaning of language</b>; apparent conflict not genuine; resolved by agreeing on word meaning</td><td>abuse vs discipline (vagueness); "guilty" morally vs legally (ambiguity)</td></tr>
    <tr><td><b>Factual</b></td><td>over the <b>truth or falsity of claims</b> (facts)</td><td>did Fisseha steal the computer? is Aberash truthful?</td></tr>
  </table>
  <div data-b="5" class="box trick">Steps: first ask <b>factual, verbal or both?</b> If verbal: is it <b>ambiguity</b> or <b>vagueness</b>?</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Intension and extension of terms 🔥 <span class="badge">2.2</span></h2>
  <div data-b="1" class="box b4">A <b>term</b> is any word or arrangement of words that may serve as the <b>subject of a statement</b>: proper names (Abebe), common names (animal, house), descriptive phrases (first Prime Minister of Ethiopia).</div>
  <ul data-b="2">
    <li><b>Not terms</b>: verbs, non-substantive adjectives, adverbs, prepositions, conjunctions (dictatorial, craves, runs quickly, moreover, above and beyond).</li>
    <li><b>Use vs mention</b>: "wherever" in quotes is <b>mentioned</b> (can be a subject); in "I will follow you wherever you go" it is <b>used</b>.</li>
  </ul>
  <table data-b="3">
    <tr><th>Meaning</th><th>Also called</th><th>Consists of</th><th>Example: "cat"</th></tr>
    <tr><td><b>Intensional</b></td><td>intension, <b>connotation</b>, sense</td><td>the <b>qualities or attributes</b> the term connotes</td><td>furry, four legs, certain sounds</td></tr>
    <tr><td><b>Extensional</b></td><td>extension, <b>denotation</b>, reference</td><td>the <b>members of the class</b> the term denotes</td><td>all cats in the universe</td></tr>
  </table>
  <ul data-b="4">
    <li>In <b>grammar</b>, connotation = subtle nuances and denotation = direct meaning; logic uses them differently.</li>
    <li><b>Conventional connotation</b>: attributes the term commonly calls forth in competent speakers, avoiding subjective elements (a cat lover vs a cat hater).</li>
    <li>Denotation can change over time ("currently living cat"). <b>Empty extension</b> (null class): no members, e.g. "current king of France", "unicorn", but they still have <b>intension</b>.</li>
    <li><b>Intension determines extension</b> (the converse is false). Proper names: shorthand for descriptions, or a <b>causal chain</b> from the naming event.</li>
  </ul>
  <h3 data-b="5">Ordering terms</h3>
  <table data-b="6">
    <tr><th>Order</th><th>Example</th></tr>
    <tr><td>Increasing intension (more specific)</td><td>animal, mammal, feline, tiger</td></tr>
    <tr><td>Decreasing extension (smaller class)</td><td>animal, mammal, feline, tiger</td></tr>
    <tr><td>Decreasing intension / increasing extension</td><td>tiger, feline, mammal, animal</td></tr>
  </table>
  <div data-b="7" class="box mid">⚠️ <b>Exceptions</b>: increasing intension is <b>not</b> always decreasing extension. (1) A series of <b>empty-extension</b> terms (unicorn; unicorn with blue eyes...). (2) Terms with the <b>same extension</b> (living human being; with a genetic code; with a brain...).</div>
  <div data-b="8" class="box trick"><b>In</b>tension = <b>in</b>side attributes (connotes). <b>Ex</b>tension = <b>ex</b>ternal members (denotes). More specific = more intension, fewer members.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Meaning, types and purposes of definitions 🔥 <span class="badge">Lesson 3</span></h2>
  <div data-b="1" class="box b1">A <b>definition</b> = a group of words that <b>assigns a meaning</b> to some word or group of words. Two parts: <b>definiendum</b> (what is defined) and <b>definiens</b> (what does the defining).</div>
  <p data-b="2">Example: "'Tiger' means a large, striped, ferocious feline..." Definiendum = tiger; definiens = everything after "means". The definiens is not itself the meaning; it <b>symbolizes</b> the same meaning. Good definitions help eliminate <b>verbal disputes</b>.</p>
  <table data-b="3">
    <tr><th>Type</th><th>Purpose</th><th>Key points</th></tr>
    <tr><td><b>Stipulative</b></td><td>assigns meaning to a word <b>for the first time</b> (coin a new word or new meaning for an old one); replaces a complex expression with a simple one</td><td>examples: <b>tigon</b>, <b>liger</b>, code names (Tora Tora Tora, Operation Desert Storm). <b>Arbitrary</b>: neither true nor false; gives no new information. Misused when someone covertly uses a word in a peculiar way.</td></tr>
    <tr><td><b>Lexical</b></td><td><b>reports</b> the meaning a word already has; eliminates <b>ambiguity</b></td><td>dictionary definitions; <b>can be true or false</b>; lists the various meanings (e.g. "nice")</td></tr>
    <tr><td><b>Précising</b></td><td>reduces <b>vagueness</b></td><td>"Poor means income under $4,000 and net worth under $20,000"; science, law, medicine terms (force, energy, vehicle, moment of death). <b>Not arbitrary</b>.</td></tr>
    <tr><td><b>Theoretical</b></td><td>assigns meaning by suggesting a <b>theory</b> characterizing the entities</td><td>"heat" = energy of random molecular motion; Leibniz's "substance" (monads); Mill's "good" (greatest happiness). <b>Neither true nor false</b> (proposals); more or less fruitful.</td></tr>
    <tr><td><b>Persuasive</b></td><td>creates a <b>favorable or unfavorable attitude</b></td><td>emotionally charged meaning disguised as an honest definition (abortion, taxation examples); can be true or false but the issue is <b>effectiveness</b></td></tr>
  </table>
  <div data-b="4" class="box trick"><b>"Some Little Penguins Try Pizza"</b> = <b>S</b>tipulative (new word), <b>L</b>exical (dictionary), <b>P</b>récising (reduce vagueness), <b>T</b>heoretical (theory), <b>P</b>ersuasive (attitude). True or false? Only <b>lexical</b> and <b>persuasive</b> can be. Stipulative and theoretical cannot.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Techniques of definition 🔥 <span class="badge">Lesson 4</span></h2>
  <h3 data-b="1">A. Extensional (denotative): indicate the members of the class</h3>
  <table data-b="2">
    <tr><th>Technique</th><th>How</th><th>Example</th></tr>
    <tr><td><b>Demonstrative (ostensive)</b></td><td><b>pointing</b>; most primitive; partial or complete. Limit: objects must be available.</td><td>"Chair" means this and this (pointing)</td></tr>
    <tr><td><b>Enumerative</b></td><td><b>naming members</b> individually; partial or complete</td><td>"Actor" means Abebe Balicha, Samsom Taddesse...</td></tr>
    <tr><td><b>By subclass</b></td><td><b>naming subclasses</b>; partial or complete</td><td>"Tree" means oak, pine, elm...; "Fictional work" means poem, play, novel, short story</td></tr>
  </table>
  <ul data-b="3">
    <li>Chiefly used for <b>lexical and stipulative</b> definitions. They <b>cannot</b> serve as précising definitions (vagueness is a problem of intension; extension cannot determine intension).</li>
    <li><b>Deficiency</b>: extensions can <b>suggest</b> intensions but not determine them (chairs all wooden → "chair" means wood; actors → famous person; trees → firmly planted).</li>
  </ul>
  <h3 data-b="4">B. Intensional (connotative): indicate the attributes</h3>
  <table data-b="5">
    <tr><th>Technique</th><th>How</th><th>Example / note</th></tr>
    <tr><td><b>Synonymous</b></td><td>definiens is a <b>single synonym</b></td><td>"Physician" means doctor. Only for <b>lexical</b> definitions. Fails with subtle shades ("wisdom").</td></tr>
    <tr><td><b>Etymological</b></td><td>discloses the word's <b>ancestry</b></td><td>license ← Latin <i>licere</i>; principle ← <i>principium</i>; polygon (poly + ganos). Gives the root meaning and related words.</td></tr>
    <tr><td><b>Operational</b></td><td>specifies an <b>experimental procedure</b> to decide if the word applies</td><td>acid = litmus paper turns red. Needs an <b>operation</b> (pH below 7 is not operational). Gives only part of the meaning; fails for love, respect, freedom.</td></tr>
    <tr><td><b>Genus and difference</b></td><td><b>genus</b> (larger class) + <b>specific difference</b> (distinguishing attribute) = species</td><td>"Ice" = <b>frozen</b> (difference) <b>water</b> (genus); daughter = female offspring; husband = married man. <b>Most effective</b>; can produce all 5 types.</td></tr>
  </table>
  <div data-b="6" class="box trick">Extensional: <b>P</b>oint, <b>E</b>numerate (list members), <b>S</b>ubclass (list groups). Intensional: <b>S</b>ynonym, <b>E</b>tymology, <b>O</b>perational test, <b>G</b>enus + difference.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Criteria for lexical definitions 🔥 <span class="badge">Lesson 5</span></h2>
  <table data-b="1">
    <tr><th>Rule</th><th>Meaning</th><th>Bad example → fix</th></tr>
    <tr><td><b>1. Proper grammar</b></td><td>grammatically correct</td><td>"Vacation is when you don't have to work" → "means a period during which activity is suspended from work or school"</td></tr>
    <tr><td><b>2. Essential meaning</b></td><td>convey the <b>essential</b> meaning of the word</td><td>human = "featherless biped" → animal that can reason and speak. Operational/extensional definitions should be supplemented (preferably genus and difference).</td></tr>
    <tr><td><b>3. Not too broad or too narrow</b></td><td>broad = includes too much; narrow = includes too little</td><td>bird = warm-blooded winged animal (includes <b>bats</b>, too broad); warm-blooded feathered flyer (excludes <b>ostriches</b>, too narrow)</td></tr>
    <tr><td><b>4. Avoid circularity</b></td><td>do not define by the word itself</td><td>science / scientist pair; "quiet means quietude"; "time means whatever is measured by a clock"</td></tr>
    <tr><td><b>5. Not negative if affirmative possible</b></td><td>prefer affirmative</td><td>"concord means harmony" (not "absence of discord"). Intrinsically negative words are fine (bald, darkness).</td></tr>
    <tr><td><b>6. Avoid figurative, obscure, vague, ambiguous language</b></td><td>no metaphors, needless technicality, imprecision or double meanings</td><td>figurative: camel = "ship of the desert"; obscure: technical bunny definition → "a rabbit"; vague: democracy = "people in control"; ambiguous: triangle's "angles equal 180"</td></tr>
    <tr><td><b>7. Avoid affective terminology</b></td><td>no emotional, sarcastic or attitude-shaping words</td><td>communism = "brilliant" invention of "foolish" visionaries</td></tr>
    <tr><td><b>8. Indicate the context</b></td><td>show the context of the definiens</td><td>"strike" in baseball, bowling, fishing</td></tr>
  </table>
  <div data-b="2" class="box trick"><b>G-E-B-C-N-F-A-C</b> or remember: <b>G</b>rammar · <b>E</b>ssence · <b>B</b>road/narrow · <b>C</b>ircular · <b>N</b>egative · <b>F</b>igurative/obscure/vague/ambiguous · <b>A</b>ffective · <b>C</b>ontext (8 rules).</div>
</section>

<!-- 8 -->
<section id="c8" class="s4">
  <h2>8️⃣ Self-check exercise: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Explain the relationship between logic and language.</b></p><p>Logic studies arguments, and an argument is reasoning constructed and conveyed through language. Arguments are groups of statements, statements are made of words, and words get meaning through definitions. Careless or imprecise language causes many logical errors, so we must attend to language to evaluate arguments.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Discuss the important functions of language relevant to logic.</b></p><p>Two functions: conveying information (<b>cognitive</b> meaning) and expressing or evoking feelings (<b>emotive</b> meaning). Logic is mainly concerned with cognitive meaning, so emotive statements must be separated from their cognitive content.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Explain the meaning and function of a value claim in arguments.</b></p><p>A value claim says something is good, bad, right, wrong, better or worse. It is often the most important part of an emotive statement's cognitive meaning. Emotive wording hides it and lets it pass without evidence, so we should state it as a separate premise and ask for support.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Differences between vagueness and ambiguity, and between verbal and factual disputes.</b></p><p><b>Vague</b>: borderline cases, a continuous range of meanings. <b>Ambiguous</b>: several clearly distinct meanings. <b>Verbal dispute</b>: about the meaning of words; resolved by agreeing on meaning. <b>Factual dispute</b>: about the truth of claims, settled by evidence.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. Differences between intensional and extensional meaning.</b></p><p><b>Intension (connotation)</b>: the attributes a term connotes (cat: furry, four legs). <b>Extension (denotation)</b>: the members of the class it denotes (all cats). Intension determines extension; a term can have empty extension but not empty intension.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. Discuss briefly the major types of definitions.</b></p><p><b>Stipulative</b>: gives a new word or meaning (tigon). <b>Lexical</b>: reports existing usage (dictionary). <b>Précising</b>: reduces vagueness (poor = income below a set amount). <b>Theoretical</b>: gives a theory-based meaning (heat). <b>Persuasive</b>: aims to shape attitudes.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>7. Similarities and differences between extensional and intensional techniques.</b></p><p><b>Similarity</b>: both explain the meaning of a term and can produce lexical definitions. <b>Difference</b>: extensional ones list members (pointing, enumeration, subclass; e.g. 'Actor' means Abebe, Samsom...) while intensional ones give attributes (synonym, etymology, operational, genus and difference; e.g. 'Ice' means frozen water). Extensional ones only suggest meaning; intensional ones determine it.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>8. Discuss the standard rules of a lexical definition, with examples.</b></p><p>1) proper grammar; 2) convey the essential meaning ('human' is not 'featherless biped'); 3) not too broad or narrow (bird as winged animal includes bats); 4) avoid circularity (science/scientist); 5) not negative when affirmative is possible ('concord' = harmony); 6) avoid figurative, obscure, vague, ambiguous language ('camel' = ship of the desert); 7) avoid affective language; 8) indicate context ('strike' in baseball).</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Cognitive = information · Emotive = feelings · Value claim needs evidence</div>
    <div class="box trick">Vague = blur of borderline cases · Ambiguous = distinct multiple meanings</div>
    <div class="box trick">Verbal dispute = about words · Factual dispute = about facts</div>
    <div class="box trick">Intension = connotation = attributes · Extension = denotation = members</div>
    <div class="box trick">Intension determines extension (not the reverse)</div>
    <div class="box trick">Definiendum = defined · Definiens = does the defining</div>
    <div class="box trick">5 types: stipulative · lexical · précising · theoretical · persuasive</div>
    <div class="box trick">Extensional: demonstrative · enumerative · subclass</div>
    <div class="box trick">Intensional: synonym · etymological · operational · genus + difference</div>
    <div class="box trick">8 lexical rules: grammar · essence · broad/narrow · circularity · negative · figurative etc. · affective · context</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Stipulative and theoretical definitions are <b>neither true nor false</b>; lexical (and persuasive) can be.</li>
    <li>Précising definitions are <b>not arbitrary</b>; stipulative ones are.</li>
    <li>Extensional definitions <b>cannot</b> be précising; synonymous ones <b>only</b> produce lexical definitions.</li>
    <li>Operational definition must prescribe an <b>operation</b> (litmus test yes; pH below 7 no).</li>
    <li>Empty extension does <b>not</b> mean empty intension (unicorn).</li>
    <li>Increasing intension is not always decreasing extension (empty or equal-extension series).</li>
    <li>Genus and species in logic = larger and smaller class, not the biological meaning.</li>
    <li>Too broad (includes too much) vs too narrow (excludes too much): bats vs ostriches.</li>
    <li>A term must be usable as a <b>subject of a statement</b>; verbs, adverbs, conjunctions are not terms.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Define philosophy of language.</b></p><p>Reasoned inquiry into the origins of language, nature of meaning, usage and cognition of language, and the relationship between language and reality.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. What is semiotics?</b></p><p>The study of sign processes in communication and how meaning is constructed and understood.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. What does Chomsky claim about grammar?</b></p><p>Humans are born with an innate universal grammar; exposure to a language triggers it.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Who proposed use theories of meaning?</b></p><p>Ludwig Wittgenstein.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Which theory ties meaning to truth conditions, and who started it?</b></p><p>Truth-conditional theories, from Frege.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Cognitive vs emotive meaning?</b></p><p>Cognitive conveys information; emotive expresses or evokes feelings.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. What is a value claim?</b></p><p>A claim that something is good, bad, right, wrong, better or worse, more or less important.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. How do you neutralize emotive wording in an argument?</b></p><p>Disengage the value claims and cognitive meaning and re-express them as distinct premises.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. 'Rich' and 'poor': vague or ambiguous?</b></p><p>Vague (borderline cases, continuous range).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. 'Bank' and 'light': vague or ambiguous?</b></p><p>Ambiguous (distinct meanings).</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. 'Guilty' morally vs legally: what kind of dispute?</b></p><p>A verbal dispute caused by ambiguity.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Is 'did Fisseha steal the computer?' verbal or factual?</b></p><p>Factual.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. What is a term?</b></p><p>Any word or arrangement of words that can serve as the subject of a statement.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Intension vs extension of 'cat'?</b></p><p>Intension: attributes (furry, four legs). Extension: all cats.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Give a term with empty extension.</b></p><p>Unicorn, current king of France, living dodo bird.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. What are the two parts of a definition?</b></p><p>Definiendum (word defined) and definiens (words doing the defining).</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. Which definition type can be neither true nor false and is arbitrary?</b></p><p>Stipulative.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. Which definition type reduces vagueness?</b></p><p>Précising.</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. Which technique is the most effective intensional one?</b></p><p>Definition by genus and difference.</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. 'Ice' means frozen water: name genus and difference.</b></p><p>Genus: water. Difference: frozen.</p></div>
  <div data-b="22" class="qa"><p class="q"><b>21. Why is 'time means whatever is measured by a clock' faulty?</b></p><p>It is circular (you must know what time is to understand a clock).</p></div>
  <div data-b="23" class="qa"><p class="q"><b>22. Why is 'bird = warm-blooded animal with wings' faulty?</b></p><p>Too broad: it includes bats.</p></div>
</section>

<footer>🍀 Master cognitive vs emotive, vague vs ambiguous, intension vs extension, the 5 types, the 7 techniques and the 8 lexical rules, and you are ready. Go ace that exam! 🧠🚀</footer>

</div>`
};
