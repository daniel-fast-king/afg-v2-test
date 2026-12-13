window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["geography-ch4"] = {
  title: "Drainage Systems and Water Resources of Ethiopia and the Horn",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Basics</a><a href="#c2">2️⃣ Western</a><a href="#c3">3️⃣ SE + Rift</a><a href="#c4">4️⃣ Rivers</a><a href="#c5">5️⃣ Lakes</a><a href="#c6">6️⃣ Uses</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">Where Ethiopia's water goes and what we do with it</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>3 drainage systems</b></td><td>Western (40% area, 60% flow) · South-eastern · Rift Valley (inland)</td></tr>
    <tr><td><b>Rivers</b></td><td>12 watersheds, mostly trans-boundary, very seasonal</td></tr>
    <tr><td><b>Lakes</b></td><td>mostly tectonic, mostly in the Rift. Tana is the largest</td></tr>
    <tr><td><b>Uses</b></td><td>hydropower, irrigation, fishing, tourism (transport is weak)</td></tr>
  </table>
  <div data-b="3" class="box trick">Rivers leave Ethiopia in <b>three directions</b>: <b>west</b> to the Nile, <b>south-east</b> to Somalia, and <b>inward</b> into the Rift (inland). Rift Valley = the "dead end".</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Water basics and drainage terms <span class="badge">4.1 – 4.2</span></h2>
  <ul data-b="1">
    <li><b>71%</b> of Earth is water. About <b>97.5%</b> of it is <b>salt water</b> (seas, oceans). Only <b>2.5%</b> is fresh.</li>
    <li>Fresh water: <b>68.7%</b> glaciers · <b>30.1%</b> groundwater · <b>0.8%</b> permafrost · <b>0.4%</b> surface water (lakes, rivers, atmosphere, soils, wetlands).</li>
    <li>Ethiopia: water bodies cover about <b>0.7%</b> of the land. Surface water potential is <b>124.4 BCM</b> (billion cubic metres). Hence the "<b>water tower of Eastern Africa</b>".</li>
  </ul>
  <div data-b="2" class="box mid">⚠️ The module says 97.5% is "alkaline". It means <b>saline</b> (salt) water. Write "saline".</div>
  <table data-b="3">
    <tr><th>Term</th><th>Meaning</th></tr>
    <tr><td><b>Drainage</b></td><td>flow of water through a well-defined channel</td></tr>
    <tr><td><b>Drainage system</b></td><td>a main river + its <b>tributaries</b>, from <b>source</b> (headwater) to <b>mouth</b></td></tr>
    <tr><td><b>Drainage basin</b></td><td>area that collects surface runoff and subsurface flow for a river</td></tr>
    <tr><td><b>Water divide</b></td><td>the boundary line between two basins</td></tr>
  </table>
  <p data-b="4"><b>Ethiopia's drainage is shaped by:</b> (a) outward-sloping Western and South-eastern plateaus, (b) the Rift Valley's inward-sloping escarpments (<b>inland drainage</b>), (c) <b>faults and joints</b> that guide river courses.</p>
  <div data-b="5" class="box trick">Rivers flow downhill because of <b>gravity</b>: water always follows the slope from high ground to low ground.</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ The Western drainage system 🔥 <span class="badge">4.2.1</span></h2>
  <p data-b="1" class="sub">The largest system</p>
  <ul data-b="2">
    <li>Drains <b>40%</b> of the country and carries <b>60%</b> of the annual flow.</li>
    <li>Four basins: <b>Tekeze, Abay, Baro-Akobo, Ghibe (Omo)</b>. Abay, Tekeze and Baro flow <b>west</b> to the Nile (then the Mediterranean). <b>Ghibe/Omo flows south</b>.</li>
  </ul>
  <table data-b="3">
    <tr><th>Basin</th><th>Share of Western flow</th><th>Key facts</th></tr>
    <tr><td><b>Abay</b></td><td>65%</td><td>199,812 km² · 1,450 km · rises at <b>Lake Tana</b> (or Sekela, Choke) · mostly <b>left-bank</b> tributaries · <b>Ghilgel Abay</b> largest tributary · deep gorge, <b>180° bend</b> · joins the <b>White Nile at Khartoum</b> to form the <b>Nile</b> · covers Amhara, Oromia, Benishangul-Gumuz</td></tr>
    <tr><td><b>Baro-Akobo</b></td><td>17%</td><td>75,912 km² · about 23.6 BMC · crosses <b>marshy land</b> · Baro + Akobo form the <b>Sobat</b> (South Sudan)</td></tr>
    <tr><td><b>Tekeze</b></td><td>12%</td><td>about 82,350 km² · 8.2 BMC · tributaries <b>Angereb, Goang</b> · called <b>Atbara</b> in Sudan · tablelands and plateau blocks</td></tr>
    <tr><td><b>Ghibe/Omo</b></td><td>6%</td><td>79,000 km² · 16.6 BMC · ends in <b>Chew Bahir / Lake Turkana</b> = <b>inland drainage</b></td></tr>
  </table>
  <div data-b="4" class="box trick">Shares: <b>65 + 17 + 12 + 6 = 100</b>. Order of share: <b>Abay &gt; Baro &gt; Tekeze &gt; Omo</b>. Baro and Omo drain the <b>wettest</b> south-western highlands.</div>
  <div data-b="5" class="box mid">⚠️ <b>Numbers differ inside the module.</b> Tekeze area: <b>82,350</b> (text) vs <b>87,733</b> (Table 4.1). Baro flow: 23.6 (text) vs 23.23 (table). Abay flow in the table is <b>4.5 BMC</b>, which cannot be right for the river said to carry 65% of the region's flow (more than Baro's 23). Use the text values, and ask your teacher about the Abay figure.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ South-eastern and Rift Valley systems <span class="badge">4.2.2 – 4.2.3</span></h2>
  <h3 data-b="1">🌵 South-eastern system</h3>
  <ul data-b="2">
    <li>Drains almost the whole south-eastern region (Arsi, Bale, Sidama, Hararghe highlands) and slopes SE across <b>water-deficient plains</b>.</li>
    <li>Wabishebelle and Genale <b>cross into Somalia</b> and carry <b>25%</b> of Ethiopia's annual flow.</li>
  </ul>
  <table data-b="3">
    <tr><th>River</th><th>Key facts</th></tr>
    <tr><td><b>Wabishebelle</b></td><td><b>largest catchment</b> (202,697 km²) and <b>longest river in Ethiopia</b> · mostly <b>left-bank, intermittent</b> tributaries · <b>never reaches the Indian Ocean</b>: it runs parallel to the coast and vanishes in sand near the Juba</td></tr>
    <tr><td><b>Genale (Dawa)</b></td><td>171,042 km² · fewer tributaries but <b>more water</b> than Wabishebelle (5.8 BMC) · reaches the Indian Ocean · called <b>Juba</b> in Somalia</td></tr>
  </table>
  <h3 data-b="4">🏜️ Rift Valley system</h3>
  <ul data-b="5">
    <li>Little rain, <b>high evaporation</b>, <b>small catchment</b> (limited to escarpment slopes and the floor). No single flow direction.</li>
    <li><b>Awash</b> is the only major basin: 114,123 km², <b>4.9 BCM</b>, <b>1,250 km</b>, rises on the <b>Shewa plateau</b>, flows <b>north-east</b>, ends in small lakes and marsh (largest: <b>Lake Abe</b> on the Djibouti border). It is the <b>most utilized</b> river in Ethiopia.</li>
    <li><b>Afar sub-basin:</b> almost <b>no stream flow</b>. <b>Lakes Afrera and Asale</b> are of <b>tectonic</b> origin, not river-fed.</li>
    <li><b>Southern Rift (lakes region):</b> lakes in fault depressions fed by small streams: <b>Meki and Katar → Ziway</b>; <b>Bilate → Abaya</b>; <b>Segen → Chew Bahir</b>. Lakes are linked: <b>Ziway → Abijata</b> (Bulbula), <b>Langano → Abijata</b> (Horocolo).</li>
  </ul>
  <div data-b="6" class="box trick"><b>Wabishebelle</b> = biggest and longest but "gets lost in the sand". <b>Genale</b> = smaller but wetter, reaches the sea. <b>Awash</b> = Rift's only big river, ends in <b>Abe</b>.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Ethiopian rivers <span class="badge">4.3.1</span></h2>
  <p data-b="1">Ethiopia has <b>12 major watersheds</b> separating the Mediterranean (Nile) drainage from the Indian Ocean drainage. Most rivers rise in the highlands and <b>cross the border</b>.</p>
  <table data-b="2" class="tt">
    <tr><th>River</th><th>Catchment (km²)</th><th>Mouth</th><th>Tributaries</th></tr>
    <tr><td>Abay</td><td>199,812</td><td>Mediterranean</td><td>Dabus, Dedessa, Fincha, Guder, Muger, Jema, Beshilo</td></tr>
    <tr><td>Wabishebelle</td><td>202,697</td><td>Indian Ocean coast</td><td>Ramis Erer, Daketa, Fafan</td></tr>
    <tr><td>Genale Dawa</td><td>171,042</td><td>Indian Ocean</td><td>Dawa, Weyb, Welmel, Mena</td></tr>
    <tr><td>Awash</td><td>114,123</td><td>Inland</td><td>Akaki, Kesem, Borkena, Mile</td></tr>
    <tr><td>Tekeze</td><td>87,733</td><td>Mediterranean</td><td>Goang, Angereb</td></tr>
    <tr><td>Gibe (Omo)</td><td>79,000</td><td>Lake Turkana</td><td>Gojeb</td></tr>
    <tr><td>Baro Akobo</td><td>75,912</td><td>Mediterranean</td><td>Akobo</td></tr>
  </table>
  <h3 data-b="3">🌊 General characteristics</h3>
  <ul data-b="4">
    <li>Almost all rise in highlands <b>above 1,500 m</b>.</li>
    <li>Most are <b>trans-boundary</b>; some form international or regional <b>boundaries</b>.</li>
    <li><b>Extreme seasonal fluctuation</b>: wet-season floods wreck small bridges and roads; dry season, they shrink to trickles or dry up.</li>
    <li>Flow on <b>steep slopes</b> with <b>rapids and waterfalls</b>, and cut <b>steep-sided valleys and deep gorges</b>.</li>
  </ul>
  <div data-b="5" class="box trick"><b>"H-T-S-R-G-S-B"</b>: <b>H</b>ighland origin, <b>T</b>rans-boundary, <b>S</b>easonal, <b>R</b>apids, <b>G</b>orges, <b>S</b>teep, <b>B</b>oundaries.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Ethiopian lakes <span class="badge">4.3.2</span></h2>
  <ul data-b="1">
    <li>Almost all lakes are <b>tectonic</b>, formed in the <b>Quaternary</b> (Cenozoic). Most lie in the <b>Rift Valley</b>, in <b>faulted depressions</b> lined up in a <b>linear pattern</b>.</li>
    <li><b>Lake Tana:</b> the <b>largest</b> lake; shallow highland depression made by slow sinking and <b>lava damming</b> between the Gojjam and Gonder massifs.</li>
    <li><b>Lake Abaya:</b> the largest lake in the Rift.</li>
  </ul>
  <table data-b="2">
    <tr><th>Type</th><th>Examples</th></tr>
    <tr><td><b>Tectonic (Rift)</b></td><td>Ziway, Abijata, Shala, Awassa, Chamo, Abaya; also Ashenge (Tigray), Afrera, Asale</td></tr>
    <tr><td><b>Crater</b></td><td>Bishoftu lakes, Wonchi (Ambo), Hayk (Dessie), Zikwala crater lake</td></tr>
    <tr><td><b>Man-made</b></td><td>Koka, Fincha, Melka Wakena (hydropower dams)</td></tr>
  </table>
  <table data-b="3" class="tt">
    <tr><th>Lake</th><th>Area km²</th><th>Max depth m</th><th>Lake</th><th>Area km²</th><th>Max depth m</th></tr>
    <tr><td>Tana</td><td>3600</td><td>9</td><td>Abijata</td><td>205</td><td>14</td></tr>
    <tr><td>Abaya</td><td>1162</td><td>13.1</td><td>Awassa</td><td>129</td><td>10</td></tr>
    <tr><td>Chamo</td><td>551</td><td>13</td><td>Ashenge</td><td>20</td><td>25</td></tr>
    <tr><td>Ziway</td><td>442</td><td>8.95</td><td>Hayk</td><td>5</td><td>23</td></tr>
    <tr><td>Shala</td><td>409</td><td>266</td><td>Beseka</td><td>48.5</td><td>11</td></tr>
    <tr><td>Koka</td><td>205</td><td>9</td><td colspan="3"></td></tr>
  </table>
  <div data-b="4" class="box mid">⚠️ The text says "Shala and Ziway are the shallowest and the deepest". The table shows the opposite: <b>Shala is the deepest (266 m)</b> and <b>Ziway the shallowest (8.95 m)</b>. Use the table.</div>
  <ul data-b="5">
    <li><b>Chew Bahir</b> (southern tip of the Rift) is a marshy area drained by the <b>Segen and Woito</b>.</li>
  </ul>
  <div data-b="6" class="box trick">Lakes line up in the Rift because that is where the <b>faults and sinking</b> are. Lakes <b>dry up</b> from evaporation, reduced inflow, sedimentation and heavy water use.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Groundwater and water development 🔥 <span class="badge">4.3.3 – 4.4</span></h2>
  <h3 data-b="1">💧 Groundwater</h3>
  <ul data-b="2">
    <li>Lower than surface water, but a large exploitable amount. Old estimate <b>2.6–6.5 BMC</b> (now seen as an <b>underestimate</b>); newer studies say <b>12–30 BMC</b>.</li>
    <li>Availability depends on <b>climate and geophysical</b> conditions.</li>
  </ul>
  <h3 data-b="3">⚡ Hydroelectric power</h3>
  <ul data-b="4">
    <li>Potential about <b>45,000 MW</b>. First plant: <b>Aba Samuel on the Akaki, 1932</b>.</li>
    <li><b>GERD</b>: 6,400 MW. <b>Gilgel Gibe III</b>: 1,870 MW. <b>14 plants</b> then produced close to <b>4,000 MW</b>. Electricity is also <b>exported</b> to neighbours.</li>
    <li><b>Problems:</b> seasonal flow changes, climate change and variability, and <b>erosion → sedimentation</b> of reservoirs.</li>
  </ul>
  <div data-b="5" class="box mid">⚠️ The module calls GERD "under construction". I believe it has since been completed and inaugurated (2025). Quote the module's wording in an exam unless your teacher says otherwise.</div>
  <h3 data-b="6">🌾 Irrigation and transport</h3>
  <ul data-b="7">
    <li><b>Irrigation potential:</b> about <b>5.3 million ha</b>. Largest in <b>Baro-Akobo and Genale Dawa</b>. Yet <b>over 60%</b> of the area actually irrigated is in the <b>Rift Valley system</b> (Awash).</li>
    <li>Rugged land (steep slopes, rapids, gorges) limits both irrigation and transport in the highlands; demand for irrigation is high in the lowlands. Most dam reservoirs are <b>multi-purpose</b>.</li>
    <li><b>Transport:</b> most rivers unsuitable. Only the <b>lower Baro</b> is navigable. <b>Lakes</b> do better: <b>Tana and Abaya</b> are most used.</li>
  </ul>
  <h3 data-b="8">🐟 Fishing and recreation</h3>
  <ul data-b="9">
    <li>Fish production about <b>31.5 thousand tons/year</b>, far below potential. <b>Tana</b> leads (potential <b>8,000–10,000 t/yr</b>). <b>Chamo</b> about <b>4,500 t/yr</b>. Over <b>60%</b> of fish comes from the <b>main Rift lakes</b>.</li>
    <li><b>Threats:</b> sedimentation, <b>invasive water hyacinth</b>, overexploitation, expansion of investments around lakes.</li>
    <li><b>Tourism and science:</b> fish and birds, scenery, <b>hot springs</b>, gorges, waterfalls, and endemic wildlife.</li>
  </ul>
  <div data-b="10" class="box trick">The "60% trick": <b>Western system = 60% of flow</b> · <b>Rift = over 60% of irrigated land</b> · <b>Rift lakes = over 60% of fish</b>.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ "Check!" questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Discuss the major drainage systems of Ethiopia.</b></p><p>Three systems. <b>Western</b> (largest, 40% of area, 60% of flow): Tekeze, Abay, Baro-Akobo (west to the Nile) and Ghibe/Omo (south, to Chew Bahir/Turkana). <b>South-eastern</b>: Wabishebelle and Genale flow SE into Somalia (25% of flow); Wabishebelle is longest and largest in catchment but fades in sand; Genale reaches the Indian Ocean as the Juba. <b>Rift Valley</b>: inland drainage with little rain and high evaporation; Awash is the only major river and ends in Lake Abe; the Afar has almost no flow; the southern lakes region has small streams feeding fault lakes.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Explain the hydroelectric and fishing potential.</b></p><p><b>Hydro:</b> about 45,000 MW potential; first plant Aba Samuel (1932); 14 plants gave close to 4,000 MW; GERD (6,400 MW) and Gilgel Gibe III (1,870 MW); some power exported; limited by seasonal flow, climate change and sedimentation. <b>Fishing:</b> about 31.5 thousand tons now, much lower than potential; Tana 8,000-10,000 t/yr, Chamo 4,500 t/yr; over 60% from Rift lakes; threatened by sedimentation, water hyacinth, overfishing and lakeside investment.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. State the major characteristics of Ethiopian rivers.</b></p><p>Rise in highlands above 1,500 m; mostly trans-boundary; strongly seasonal (floods and drying); rapids and waterfalls; deep gorges and steep valleys; steep profiles; some serve as boundaries.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. How do you justify the origin and flow direction of Ethiopian rivers?</b></p><p>Rivers rise on the high plateaus and mountains, which slope <b>outward</b> (west and south-east), so rivers flow away from the highland core. The Rift's <b>inward-sloping</b> escarpments send its rivers into the Rift, giving inland drainage. Faults and joints guide parts of many courses. Water flows downhill under gravity.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Fresh water 2.5% · glaciers 68.7 · ground 30.1</div>
    <div class="box trick">Surface water 124.4 BCM · water covers 0.7% of land</div>
    <div class="box trick">Western: 40% area, 60% flow<br>Abay 65 · Baro 17 · Tekeze 12 · Omo 6</div>
    <div class="box trick">Abay 1,450 km → White Nile at Khartoum</div>
    <div class="box trick">SE: 25% of flow · Wabishebelle longest · Genale = Juba</div>
    <div class="box trick">Awash 1,250 km, 4.9 BCM → Lake Abe</div>
    <div class="box trick">Tana largest lake · Abaya largest in Rift · Shala deepest</div>
    <div class="box trick">Hydro 45,000 MW · irrigation 5.3 M ha · fish 31.5 k t</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Wabishebelle is the <b>longest</b>, but does <b>not reach</b> the ocean.</li>
    <li>Genale has more <b>water</b> than Wabishebelle.</li>
    <li>Ghibe/Omo is in the Western system but flows <b>south</b> and ends <b>inland</b>.</li>
    <li>Salt water, not "alkaline". Shala is the <b>deepest</b>, Ziway the shallowest.</li>
    <li>Only the <b>lower Baro</b> is navigable.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What is a drainage basin, and what separates two basins?</b></p><p>The area from which a river and its tributaries collect runoff; a water divide separates basins.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Name the three drainage systems.</b></p><p>Western, South-eastern, Rift Valley.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Name the four Western basins and the one that flows south.</b></p><p>Tekeze, Abay, Baro-Akobo, Ghibe/Omo; Ghibe/Omo flows south.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Which river forms the Nile with the White Nile, and where?</b></p><p>The Abay, at Khartoum.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. What is the Tekeze called in Sudan?</b></p><p>Atbara.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Which river is the longest in Ethiopia and what happens to it?</b></p><p>Wabishebelle; it fades into sand near the Juba without reaching the ocean.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. What is the Genale called in Somalia?</b></p><p>Juba.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Which is the only major river in the Rift Valley system, and where does it end?</b></p><p>Awash; in Lake Abe on the Djibouti border.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Which lake is the largest in Ethiopia? In the Rift?</b></p><p>Tana; Abaya.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Name the three types of Ethiopian lakes by origin.</b></p><p>Tectonic, crater and man-made.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Which river is navigable and which lakes are used for transport?</b></p><p>Lower Baro; lakes Tana and Abaya.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Name two threats to Ethiopian lake fisheries.</b></p><p>Sedimentation and invasive water hyacinth (also overexploitation and lakeside investments).</p></div>
</section>

<footer>🍀 Three drainage systems, key rivers and lakes, and the four water uses: master these and you're ready. Go ace that exam! 💧🚀</footer>

</div>`
};
