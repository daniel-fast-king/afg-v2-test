window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["geography-ch1"] = {
  title: "Location, Shape, Size, Themes and Maps",
  css: `:root{--bg:#fff8ee;--ink:#241b3a;--muted:#6b6280;--card:#fff;--line:#e9dfcf;--l1:#2563eb;--l1b:#dbe8ff;--l2:#16a34a;--l2b:#dcfce7;--l3:#7c3aed;--l3b:#efe5ff;--l4:#e11d48;--l4b:#ffe1e7;--tip:#fff3b0;--tipink:#3b2f00;--goodb:#dcfce7;--badb:#fee2e2}
@media(prefers-color-scheme:dark){:root{--bg:#171226;--ink:#f4efff;--muted:#b2a9c9;--card:#231c38;--line:#3a3157;--l1:#7aa7ff;--l1b:#16254d;--l2:#4ade80;--l2b:#12351f;--l3:#b794ff;--l3b:#2c2050;--l4:#ff7a95;--l4b:#40152c;--tip:#4a3d00;--tipink:#ffe98a;--goodb:#12351f;--badb:#401717}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Trebuchet MS","Segoe UI",Roboto,Arial,sans-serif;line-height:1.5;font-size:16px}
.wrap{max-width:800px;margin:0 auto;padding:16px 14px 80px}
header{border-radius:22px;padding:22px 18px;color:#fff;background:linear-gradient(135deg,#16a34a,#2563eb 50%,#7c3aed);margin-bottom:10px}
header h1{margin:0 0 6px;font-size:1.5rem;line-height:1.2}header p{margin:0;opacity:.95;font-size:.95rem}
nav{display:flex;gap:8px;overflow-x:auto;padding:6px 0 10px;position:sticky;top:0;background:var(--bg);z-index:5}
nav a{flex:none;text-decoration:none;color:var(--ink);background:var(--card);border:2px solid var(--line);padding:6px 12px;border-radius:999px;font-weight:700;font-size:.85rem}
section{background:var(--card);border-radius:20px;padding:16px 14px;margin:12px 0;border:2px solid var(--line);border-left-width:10px}
section h2{margin:0 0 4px;font-size:1.22rem}
h3{margin:14px 0 4px;font-size:1rem}ul{margin:6px 0;padding-left:20px}li{margin:3px 0}
.sub{color:var(--muted);margin:0 0 8px;font-size:.9rem}
.s1{border-left-color:var(--l1)}.s2{border-left-color:var(--l2)}.s3{border-left-color:var(--l3)}.s4{border-left-color:var(--l4)}
.box{border-radius:14px;padding:9px 12px;margin:9px 0}
.b1{background:var(--l1b)}.b2{background:var(--l2b)}.b3{background:var(--l3b)}.b4{background:var(--l4b)}
.trick{background:var(--tip);color:var(--tipink);border:2px dashed #e0b800;font-weight:600}
.trick::before{content:"🧠 Trick: ";font-weight:800}
.trap{background:var(--badb);border:2px solid var(--l4);font-weight:600}
.trap::before{content:"🚨 Exam trap: ";font-weight:800}
.y{display:inline-block;background:var(--l4b);color:var(--l4);font-size:.7rem;font-weight:800;padding:1px 8px;border-radius:999px;margin-left:3px;vertical-align:middle;white-space:nowrap}
.ans{background:var(--goodb);font-weight:700;padding:0 5px;border-radius:6px}
table{width:100%;border-collapse:collapse;font-size:.9rem;display:block;overflow-x:auto}
th,td{padding:6px 9px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--l3b)}
.grid{display:grid;gap:9px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
details{background:var(--card);border:2px dashed var(--line);border-radius:14px;padding:9px 12px;margin:7px 0}summary{cursor:pointer;font-weight:700}
footer{text-align:center;color:var(--muted);margin-top:22px;font-size:.9rem}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`,
  html: `<div class="wrap">

<header>
  <h1>🌍 Geography Chapter 1: Exam Edition</h1>
  <p>Location, shape, size, themes and maps, built from your module and every past mid exam. Red tags show <b>which year it was asked</b>: <span class="y" style="background:#fff;color:#e11d48">17</span> = 2017, <span class="y" style="background:#fff;color:#e11d48">18</span> = 2018, <span class="y" style="background:#fff;color:#e11d48">OT</span> = the “Other” paper.</p>
</header>

<nav><a href="#heat">🔥 Heat map</a><a href="#c1">1️⃣ Themes</a><a href="#c2">2️⃣ Location</a><a href="#c3">3️⃣ Size & Shape</a><a href="#c4">4️⃣ Compactness</a><a href="#c5">5️⃣ Maps</a><a href="#c6">6️⃣ Geology bonus</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a></nav>

<section id="heat" class="s4">
  <h2>🔥 Exam heat map</h2>
  <p data-b="1" class="sub">These come back again and again. Learn them first.</p>
  <table data-b="2">
    <tr><th>Topic</th><th>Years asked</th></tr>
    <tr><td><b>Adaptation</b> (human-environment)</td><td><span class="y">14</span><span class="y">15</span><span class="y">16</span><span class="y">17</span></td></tr>
    <tr><td><b>Compactness ratios</b> (A/B, B/C, A/C, A/A′)</td><td><span class="y">14</span><span class="y">15</span><span class="y">17</span><span class="y">18</span></td></tr>
    <tr><td><b>Geological time scale is NOT uniform</b></td><td><span class="y">14</span><span class="y">15</span><span class="y">17</span><span class="y">18</span></td></tr>
    <tr><td><b>Map ≠ exact representation</b></td><td><span class="y">16</span><span class="y">17</span><span class="y">18</span></td></tr>
    <tr><td><b>Upper vs Adigrat sandstone</b></td><td><span class="y">14</span><span class="y">15</span><span class="y">16</span><span class="y">17</span><span class="y">18</span><span class="y">OT</span></td></tr>
    <tr><td><b>Potash = Danakil</b></td><td><span class="y">16</span><span class="y">18</span><span class="y">OT</span></td></tr>
    <tr><td><b>Longest border = Somalia</b></td><td><span class="y">17</span><span class="y">18</span></td></tr>
    <tr><td><b>Horn of Africa members / Kenya out</b></td><td><span class="y">17</span><span class="y">18</span></td></tr>
    <tr><td><b>Southernmost point / extent</b></td><td><span class="y">14</span><span class="y">17</span></td></tr>
    <tr><td><b>Afar Triangle = largest and widest</b></td><td><span class="y">15</span><span class="y">OT</span></td></tr>
    <tr><td><b>Pros and cons of large size</b></td><td><span class="y">15</span><span class="y">17</span></td></tr>
    <tr><td><b>Shape implications</b></td><td><span class="y">18</span><span class="y">17</span></td></tr>
  </table>
  <div data-b="3" class="box b4">🎯 Part IV essays so far: <b>geopolitical implications of location</b> <span class="y">15</span>, and a <b>Boundary-Circumference calculation</b> <span class="y">15</span>. Both are fully covered below.</div>
</section>

<section id="c1" class="s1">
  <h2>1️⃣ Meaning and themes of Geography</h2>
  <p data-b="1" class="sub">Section 1.1</p>
  <ul data-b="2">
    <li><b>Definition:</b> the scientific study of the Earth that describes and analyses spatial and temporal variations of physical, biological and human phenomena and their interrelationships.</li>
    <li>It is <b>holistic and interdisciplinary</b>. It studies both physical and human sides. Its definition is <b>dynamic</b>, it changes with scope and method.</li>
    <li>Scope = the thin zone where atmosphere, lithosphere, hydrosphere and biosphere meet.</li>
  </ul>
  <div data-b="3" class="box trap">“Its definition has remained the same over space and time” is <b>FALSE</b> <span class="y">15</span>. Geography changes, so “same” is always wrong.</div>

  <h3 data-b="4">🧩 The 5 themes: L-P-H-M-R</h3>
  <table data-b="5">
    <tr><th>Theme</th><th>Key idea</th></tr>
    <tr><td>Location</td><td>Absolute (lat/long) or relative (with reference to others)</td></tr>
    <tr><td>Place</td><td>Physical + human traits: toponym, site, situation. Used to <b>compare</b> places</td></tr>
    <tr><td>Human-Environment Interaction</td><td>Dependency, Adaptation, Modification</td></tr>
    <tr><td>Movement</td><td>People, goods, ideas</td></tr>
    <tr><td>Region</td><td>Formal (uniform) or functional/nodal (linked)</td></tr>
  </table>
  <div data-b="6" class="box trick">“<b>L</b>ions <b>P</b>lay <b>H</b>ide-and-seek <b>M</b>ostly in <b>R</b>eeds”.</div>

  <h3 data-b="7">🔁 Human-environment: D-A-M</h3>
  <ul data-b="8">
    <li><b>Dependency</b>: we depend on nature for a living.</li>
    <li><b>Adaptation</b>: <b>we change ourselves</b> (lifestyle, behaviour) to fit a new or hard environment. <span class="ans">Answer in 2014, 2015, 2016, 2017</span></li>
    <li><b>Modification</b>: we change nature, so we “conquer” it.</li>
  </ul>
  <div data-b="9" class="box trick">Who changes? In Adaptation, <b>YOU</b> change (wear a jacket, stay indoors in the heat <span class="y">16</span>). In Modification, <b>NATURE</b> changes (dam, farm). “Mitigation” and “Translocation” are decoys, they are not HEI aspects.</div>

  <h3 data-b="10">🧭 Approaches</h3>
  <table data-b="11">
    <tr><th>Approach</th><th>Meaning</th><th>Exam use</th></tr>
    <tr><td>Topical = Systematic</td><td>One phenomenon (rain, population) studied over the whole world</td><td>Population geography of the world → Systematic <span class="y">16</span>. “Specific natural or human phenomena giving spatial patterns” → Systematic <span class="y">17</span></td></tr>
    <tr><td>Regional</td><td>All elements and their links inside one area</td><td>Interaction of biophysical + socio-economic in a particular area → <b>Regional</b> <span class="y">18</span></td></tr>
  </table>
  <div data-b="12" class="box trick">Topical = <b>one topic, many places</b>. Regional = <b>one region, many topics</b>.</div>
  <div data-b="13" class="box b1">“Dividing the world into manageable units by shared characteristics” = <b>Region</b> <span class="y">18</span>. “Addis Ababa is cooler than Arba Minch” = <b>Place</b> <span class="y">17</span>.</div>
</section>

<section id="c2" class="s2">
  <h2>2️⃣ Location of Ethiopia and the Horn</h2>
  <p data-b="1" class="sub">Section 1.2.1</p>
  <h3 data-b="2">📍 Astronomical (absolute) location</h3>
  <table data-b="3">
    <tr><th>Point</th><th>Value</th></tr>
    <tr><td>Southernmost: <b>Moyale</b></td><td class="ans">3°N <span class="y">14</span></td></tr>
    <tr><td>Northernmost: <b>Bademe</b> (Tigray)</td><td>15°N</td></tr>
    <tr><td>Westernmost: <b>Akobo</b></td><td>33°E</td></tr>
    <tr><td>Easternmost: tip of <b>Ogaden</b></td><td>48°E</td></tr>
  </table>
  <ul data-b="4">
    <li>East-west extent (15°) is longer than north-south (12°).</li>
    <li>Latitude gives <b>tropical climate</b>. Longitude gives a <b>1 hour</b> sun-time difference between east and west. The whole country uses one time zone (3 hours ahead of GMT) for convenience.</li>
  </ul>
  <div data-b="5" class="box trick"><b>Southern tip = 333 km from the equator</b> <span class="y">17</span>, because 3° × 111 km = 333 km. The numbers 1,577 and 1,639 are the country’s north-south and east-west <b>lengths</b>, not the distance from the equator, so those options are decoys.</div>
  <div data-b="6" class="box trick">Time question <span class="y">16</span>: 15° of longitude = 1 hour, and 33°E → 48°E is exactly 15°. East is <b>ahead</b>. Leave Akobo 10:30 am + 1h30 flight = 12:00, plus 1 hour sun-time = <b>1:00 pm</b>.</div>

  <h3 data-b="7">🗺️ Relative location</h3>
  <ul data-b="8">
    <li><b>Neighbours:</b> Sudan (W, NW), South Sudan (SW), Djibouti (E), Somalia (E, SE), Eritrea (N, NE), Kenya (S).</li>
    <li>Landlocked, in the Horn, southwest of the Arabian Peninsula, <b>south of Europe</b>, northwest of the Indian Ocean, in the <b>Nile Basin</b>.</li>
    <li>Longest border: <span class="ans">Somalia</span> <span class="y">17</span><span class="y">18</span></li>
  </ul>
  <div data-b="9" class="box trap">“Ethiopia borders <b>Egypt</b>” is the false statement <span class="y">18</span>. Egypt is not a neighbour.</div>
  <div data-b="10" class="box trap">“Our relative location has nothing to do with climate” is <b>FALSE</b> <span class="y">18</span>. Position relative to the Indian Ocean and Atlantic affects climate.</div>

  <h3 data-b="11">🦏 The Horn of Africa</h3>
  <ul data-b="12">
    <li><b>Members: Djibouti, Eritrea, Ethiopia, Somalia.</b> <b>Kenya is NOT</b> in the list <span class="y">18</span>.</li>
    <li>Ethiopia is the largest, Djibouti the smallest.</li>
    <li>The countries share culture and language, but also have great diversity.</li>
  </ul>
  <div data-b="13" class="box trap">“All countries in the Horn have sea outlets” is the NOT-true option <span class="y">17</span>. Ethiopia is landlocked. “All have different sizes” and “diverse landforms” are true.</div>

  <h3 data-b="14">🧠 Implications of location</h3>
  <ul data-b="15">
    <li><b>Climate:</b> 3°N to 15°N means tropical, modified by altitude.</li>
    <li><b>Socio-cultural:</b> early Christianity, Islam and Judaism because of closeness to the Middle East.</li>
    <li><b>Political:</b> superpower interests, the Red Sea trade route, Middle East politics. Ethiopia faced many invasions but <b>resisted</b> and stayed free.</li>
  </ul>
  <details data-b="16"><summary>✍️ Model answer: “Discuss the geopolitical implications of Ethiopia’s location” (3 pts) <span class="y">15</span></summary>
    <p>Ethiopia lies in the Horn, close to the Red Sea, a major global trade route, and next to the Middle East. (1) Superpowers and regional powers compete for influence here, so Ethiopia is drawn into their geopolitical calculations. (2) Being landlocked yet near the Red Sea makes sea access and port relations with Djibouti, Eritrea and Somalia a political priority. (3) Middle East politics and security affect the region. (4) Proximity exposed the country to repeated external invasions, yet it resisted and was never colonised. (5) It also brings opportunities: trade, diplomacy and hosting regional organisations.</p>
  </details>
</section>

<section id="c3" class="s3">
  <h2>3️⃣ Size and shape of Ethiopia</h2>
  <p data-b="1" class="sub">Sections 1.2.2 and 1.2.3</p>
  <ul data-b="2">
    <li>Area ≈ <b>1,106,000 km²</b>. <b>8th</b> largest in Africa, <b>25th</b> in the world. Water covers <b>0.7%</b>.</li>
    <li>East-west ≈ <b>1,639 km</b>. North-south ≈ <b>1,577 km</b>.</li>
  </ul>
  <table data-b="3">
    <tr><th>✅ Advantages</th><th>❌ Disadvantages</th></tr>
    <tr><td>Diverse agro-ecological zones<br>Variety of natural resources<br>Extensive arable land<br>Large population<br>Diverse cultures<br>Greater depth for defence</td><td>Needs more capital for infrastructure<br><b>Needs a large army</b><br>Hard to administer<br>Hard to integrate socio-economically</td></tr>
  </table>
  <div data-b="4" class="box trap">“Which is NOT an advantage of large size?” → <span class="ans">Requires a large army</span> <span class="y">17</span>. It is a disadvantage.</div>

  <h3 data-b="5">🔷 The 5 shapes</h3>
  <table data-b="6">
    <tr><th>Shape</th><th>Meaning</th><th>Example</th></tr>
    <tr><td>Compact</td><td>Centre to border distance is similar. Easiest to defend and integrate</td><td>Close to a circle</td></tr>
    <tr><td>Fragmented</td><td>Split by water, land or other countries</td><td>Indonesia</td></tr>
    <tr><td>Elongated</td><td>Long and narrow</td><td>Chile (Horn: Somalia)</td></tr>
    <tr><td>Perforated</td><td>Surrounds another country</td><td>South Africa around Lesotho</td></tr>
    <tr><td>Protruded</td><td>One part sticks out far from the main body <span class="y">17</span></td><td>Myanmar, Eritrea</td></tr>
  </table>
  <div data-b="7" class="box trick">Shape affects <b>Defence, Administration, Economic integration</b>. It does <b>NOT</b> affect <b>Climate</b> <span class="y">18</span> (climate comes from latitude and altitude).</div>
</section>

<section id="c4" class="s4">
  <h2>4️⃣ Compactness indices 🔥</h2>
  <p data-b="1" class="sub">The most repeated calculation topic. Circle = most compact shape.</p>
  <table data-b="2">
    <tr><th>Index</th><th>More compact when…</th></tr>
    <tr><td><b>A/B</b> Area ÷ Boundary</td><td>value is <b>HIGHER</b></td></tr>
    <tr><td><b>B/C</b> Boundary ÷ Circumference of equal-area circle</td><td>value is <b>NEARER TO 1</b> (1 = perfect circle)</td></tr>
    <tr><td><b>A/C</b> Area ÷ Circumference of smallest inscribing circle</td><td>value is <b>HIGHER</b> <span class="y">17</span></td></tr>
    <tr><td><b>A/A′</b> Area ÷ Area of smallest inscribing circle</td><td>value is <b>NEARER TO 1</b></td></tr>
  </table>
  <div data-b="3" class="box trick">Ratios with <b>Area on top (A/B, A/C)</b> → bigger is better. Ratios that compare to a <b>circle (B/C, A/A′)</b> → closer to 1 is better.</div>
  <div data-b="4" class="box trap">“Ethiopia is more compact than ALL neighbours by B/C” is <b>FALSE</b> <span class="y">15</span>. Kenya’s 1.33 is nearer 1 than Ethiopia’s 1.41. Statements like “the closer B/C is to 1 the more compact” are TRUE <span class="y">14</span><span class="y">18</span>. “The nearer the area-circumference ratio to 1…” is FALSE <span class="y">18</span>, because A/C is higher-is-better.</div>
  <table data-b="5">
    <tr><th>Country</th><th>Area km²</th><th>Boundary km</th><th>A/B</th><th>B/C</th><th>A/C</th></tr>
    <tr><td>Ethiopia</td><td>1,106,000</td><td>5,260</td><td>210.27</td><td>1.41</td><td>296.61</td></tr>
    <tr><td>Djibouti</td><td>22,000</td><td>820</td><td>26.83</td><td>1.56</td><td>41.83</td></tr>
    <tr><td>Eritrea</td><td>117,400</td><td>2,420</td><td>48.51</td><td>1.99</td><td>96.83</td></tr>
    <tr><td>Kenya</td><td>582,644</td><td>3,600</td><td>161.85</td><td>1.33</td><td>215.28</td></tr>
    <tr><td>Somalia</td><td>637,657</td><td>5,100</td><td>125.03</td><td>1.80</td><td>225.22</td></tr>
  </table>
  <p data-b="6">Ethiopia has the <b>best A/B and A/C</b>. Kenya has the <b>best B/C</b>. Eritrea is the <b>least compact</b> (B/C 1.99).</p>
  <details data-b="7"><summary>🧮 Solved: country X, area 22,000 km², boundary 820 km <span class="y">15</span></summary>
    <p>Circle with the same area: r = √(A ÷ π) = √(22,000 ÷ 3.14) ≈ 83.7 km.<br>Circumference C = 2πr ≈ <b>525.8 km</b>.<br>B/C = 820 ÷ 525.8 ≈ <b>1.56</b>.<br>Interpretation: the value is above 1, so the country deviates from a perfect circle. It is moderately compact, less compact than Ethiopia (1.41) and Kenya (1.33), but more than Somalia (1.80) and Eritrea (1.99). (This is Djibouti’s data.)</p>
  </details>
  <div data-b="8" class="box trick">Shortcut: C = 2√(π × A). The same circle formula works for any B/C question.</div>
</section>

<section id="c5" class="s1">
  <h2>5️⃣ Basic map reading</h2>
  <p data-b="1" class="sub">Section 1.3</p>
  <ul data-b="2">
    <li><b>Map:</b> a <b>two-dimensional scaled</b> representation of part or all of the Earth’s surface on a flat body.</li>
    <li><b>Map reading</b> = systematic identification of <b>natural</b> (mountains, rivers, plateaus) and <b>manmade</b> (roads, railways, dams) features <span class="y">17</span> → TRUE.</li>
    <li>Map types: <b>topographic</b> and <b>special-purpose/statistical</b>.</li>
  </ul>
  <div data-b="3" class="box trap">“A map is the <b>exact</b> representation of the Earth’s surface” is the false statement <span class="y">16</span><span class="y">17</span><span class="y">18</span>. A map is <b>reduced</b>, seen <b>vertically from above</b>, and uses <b>symbols</b>. All of those are true.</div>

  <h3 data-b="4">🧾 Marginal information (elements)</h3>
  <table data-b="5">
    <tr><th>Element</th><th>Job</th></tr>
    <tr><td>Title</td><td>Says what the map is all about <span class="y">17</span></td></tr>
    <tr><td>Key / legend</td><td>Explains the symbols</td></tr>
    <tr><td>Scale</td><td>Map distance ÷ ground distance (RF, verbal, linear)</td></tr>
    <tr><td>North arrow</td><td>Direction</td></tr>
    <tr><td>Margin</td><td>Frame, shows the end of the map</td></tr>
    <tr><td>Date of compilation</td><td>Shows if the map is up to date</td></tr>
  </table>
  <div data-b="6" class="box trick">Contents (detail) of a map depend on <b>Scale, Purpose, Date of compilation, nature of land</b>. <b>Title does NOT</b> decide the detail <span class="y">18</span>. Title tells “what”, Key tells “which symbol means what”.</div>
  <ul data-b="7">
    <li><b>Principles of map reading:</b> know the symbols and the real landscape, know directions (find north first), and use the grid system and grid references.</li>
    <li><b>Importance:</b> basis of geographical detail, spatial analysis, locating features, used across many fields, data storage, and measurement of area and distance.</li>
  </ul>
</section>

<section id="c6" class="s3">
  <h2>6️⃣ Geology bonus (not in Ch.1 PDF, but on every exam)</h2>
  <p data-b="1" class="sub">Your past papers mix in geology. Quick high-value points.</p>
  <ul data-b="2">
    <li>Geological time scale <b>does NOT have uniform intervals</b> <span class="y">14</span><span class="y">15</span><span class="y">17</span><span class="y">18</span>. It is based on <b>geological events</b>, and era names show the <b>kind of life</b>.</li>
    <li><b>Absolute (radiometric) dating</b> gives the <b>actual</b> age (half-life, Carbon-14). <b>Relative dating</b> gives the <b>comparative</b> age <span class="y">14</span>. “Absolute gives comparative age” is FALSE. The science of rock age = <b>Geochronology</b> <span class="y">17</span>. The science of rock composition = <b>Geochemistry</b> <span class="y">OT</span>.</li>
  </ul>
  <table data-b="3">
    <tr><th>Era</th><th>Remember</th></tr>
    <tr><td>Precambrian</td><td>Oldest. <b>Basement complex</b> crystalline rocks. Archean = earliest rock formation</td></tr>
    <tr><td>Paleozoic</td><td><b>Denudation</b> <span class="y">15</span>, peneplain with inselbergs, <b>limited deposition so rocks are rare</b> <span class="y">14</span>. First fish in Ordovician</td></tr>
    <tr><td>Mesozoic</td><td>Sea comes in and out (<b>epeirogenesis</b>): Adigrat sandstone, Hintalo limestone, Upper sandstone. <b>Pangaea breaks (Jurassic)</b>, dinosaurs die (<b>Cretaceous</b>)</td></tr>
    <tr><td>Cenozoic</td><td>Age of <b>mammals</b> <span class="y">17</span>, Trap volcanics, rift valley, individual continents take shape (<b>Tertiary</b>), pluvial rain (<b>Quaternary</b>)</td></tr>
  </table>
  <div data-b="4" class="box trick">Rock order, <b>youngest → oldest</b> <span class="y">15</span>: <b>A</b>den, <b>T</b>rappean, <b>U</b>pper sandstone, <b>H</b>intalo limestone, <b>A</b>digrat sandstone, <b>B</b>asement. “<b>A T</b>iny <b>U</b>mbrella <b>H</b>olds <b>A</b> <b>B</b>oy”.</div>
  <div data-b="5" class="box b3"><b>Sandstones:</b> both are <b>thicker in the southeast</b> and thinner in the northwest. “Adigrat is thick in the NW” (<span class="y">15</span>) and “Upper sandstone is old and thick in the NW” (<span class="y">18</span>) are FALSE. “Upper sandstone formed with transgression” is FALSE <span class="y">14</span>, it formed with regression. Full story in the Chapter 2 note.</div>
  <h3 data-b="6">⛏️ Minerals</h3>
  <ul data-b="7">
    <li><b>Potash → Danakil Depression</b> (Afar) <span class="y">16</span><span class="y">18</span><span class="y">OT</span>. Never the Abay Gorge or the Rift Lakes.</li>
    <li>Platinum → Yubdo (Wellega). Tantalum → Adola. Opal → North Wello. Gold → Adola/Shakiso (south), Wellega (west), Metekel.</li>
    <li>Wrong matches seen: <span class="ans">Tantalum–Ambo</span> <span class="y">15</span> and <span class="ans">Marble–Afar</span> <span class="y">18</span>.</li>
  </ul>
  <h3 data-b="8">🌋 Rift valley</h3>
  <table data-b="9">
    <tr><th>Part</th><th>Facts</th></tr>
    <tr><td>Afar Triangle</td><td>Triangular, <b>largest and widest</b> <span class="y">15</span><span class="y">OT</span>, cinder cones, salt extraction, hot and hostile</td></tr>
    <tr><td>Main / Central (Lakes region)</td><td><b>Narrowest and highest</b> <span class="y">14</span>, milder, watery, densely populated</td></tr>
    <tr><td>Chew Bahir</td><td>Broad and shallow depression</td></tr>
  </table>
  <ul data-b="10">
    <li><b>Endogenic</b> = internal forces (volcanism, faulting, folding). <b>Exogenic</b> = external (weathering, mass movement, erosion, deposition). Volcanism is the odd one out among weathering, mass movement and deposition <span class="y">18</span>.</li>
    <li>Wegener’s evidence: fit of continents, fossils, mountain belts, paleoclimates. <b>All of the above</b> <span class="y">OT</span>.</li>
  </ul>
</section>

<section id="cheat" class="s2">
  <h2>⚡ 1-page cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Adaptation = <b>I</b> change. Modification = <b>nature</b> changes.</div>
    <div class="box trick">Southern tip: 3°N = <b>333 km</b></div>
    <div class="box trick">15° of longitude = 1 hour. East is ahead.</div>
    <div class="box trick">Longest border: <b>Somalia</b></div>
    <div class="box trick">Horn = Djibouti, Eritrea, Ethiopia, Somalia. <b>Not Kenya.</b></div>
    <div class="box trick">A/B and A/C: <b>higher</b>. B/C and A/A′: <b>near 1</b>.</div>
    <div class="box trick">C = 2√(πA)</div>
    <div class="box trick">Shape affects defence, administration, integration. <b>Not climate.</b></div>
    <div class="box trick">Map is <b>NOT exact</b>. Title does not set detail.</div>
    <div class="box trick">Geological time scale: <b>not uniform</b>.</div>
    <div class="box trick">Potash → <b>Danakil</b></div>
    <div class="box trick">Afar = largest. Main rift = narrowest, highest.</div>
  </div>
  <div data-b="2" class="box trap">The big five wrong answers: “same over time” (geography), “exact map”, “uniform time scale”, “Kenya in the Horn / Egypt is a neighbour”, “large army is an advantage”.</div>
</section>

<section id="test" class="s4">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then tap</p>
  <details data-b="2"><summary>1. Which HEI aspect is “changing your own behaviour to cope”?</summary><p>Adaptation.</p></details>
  <details data-b="3"><summary>2. Systematic or regional: studying one phenomenon across the world?</summary><p>Systematic (topical).</p></details>
  <details data-b="4"><summary>3. How far is Ethiopia’s southern tip from the equator?</summary><p>About 333 km (3°N).</p></details>
  <details data-b="5"><summary>4. Which country shares the longest border with Ethiopia?</summary><p>Somalia.</p></details>
  <details data-b="6"><summary>5. True or false: the Horn includes Kenya.</summary><p>False.</p></details>
  <details data-b="7"><summary>6. Which is NOT an advantage of large size?</summary><p>Requires a large army.</p></details>
  <details data-b="8"><summary>7. Shape affects all of these EXCEPT?</summary><p>Climate.</p></details>
  <details data-b="9"><summary>8. B/C of 1.02 vs 1.80. Which is more compact?</summary><p>1.02, because it is nearer to 1.</p></details>
  <details data-b="10"><summary>9. Which is false about a map: reduced, vertical view, symbols, exact?</summary><p>“Exact representation of the Earth’s surface”.</p></details>
  <details data-b="11"><summary>10. Does the Title decide how detailed a map is?</summary><p>No. Scale, purpose and date of compilation do.</p></details>
  <details data-b="12"><summary>11. Order youngest → oldest: Adigrat, Aden, Upper, Basement, Trappean, Hintalo.</summary><p>Aden, Trappean, Upper, Hintalo, Adigrat, Basement.</p></details>
  <details data-b="13"><summary>12. Where is potash found?</summary><p>Danakil Depression.</p></details>
  <details data-b="14"><summary>13. Largest and widest part of the rift valley?</summary><p>Afar Triangle.</p></details>
  <details data-b="15"><summary>14. Akobo departure 9:00 am, flight 1h30. Arrival time in Ogaden?</summary><p>10:30 + 1 hour sun-time = 11:30 am.</p></details>
</section>

<footer>🍀 Learn the heat map, the traps and the B/C formula, and Chapter 1 is yours. Go crush it! 🚀</footer>
</div>`
};
