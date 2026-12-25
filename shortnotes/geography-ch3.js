window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["geography-ch3"] = {
  title: "The Topography of Ethiopia and the Horn",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Overview</a><a href="#c2">2️⃣ High vs Low</a><a href="#c3">3️⃣ 3 Divisions</a><a href="#c4">4️⃣ W Highlands</a><a href="#c5">5️⃣ W Lowlands</a><a href="#c6">6️⃣ SE Highlands</a><a href="#c7">7️⃣ SE Lowlands</a><a href="#c8">8️⃣ Rift Valley</a><a href="#c9">9️⃣ Rift Parts</a><a href="#c10">🔟 Relief Impacts 1</a><a href="#c11">1️⃣1️⃣ Relief Impacts 2</a><a href="#c12">1️⃣2️⃣ Review Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What this chapter is really about</p>
  <p data-b="2">Chapter 3 tells <b>three connected stories</b>. <b>Story 1:</b> how Ethiopia's landscape was made (Cenozoic uplift, lava, faulting) and what it looks like overall. <b>Story 2:</b> the <b>three physiographic divisions</b>: the Western highlands and lowlands, the South-eastern highlands and lowlands, and the Rift Valley. <b>Story 3:</b> how <b>relief</b> (the shape of the land) affects farming, settlement, transport, power, culture, climate, soil and vegetation.</p>
  <table data-b="3">
    <tr><th>Division</th><th>Share of Ethiopia</th><th>Sub-units</th></tr>
    <tr><td><b>Western highlands and lowlands</b></td><td>about 44%</td><td>4 highlands + 4 lowlands</td></tr>
    <tr><td><b>South-eastern highlands and lowlands</b></td><td>about 37%</td><td>2 highlands + 2 lowlands</td></tr>
    <tr><td><b>Rift Valley</b></td><td>about 18%</td><td>Afar Triangle, Main Ethiopian Rift, Chew Bahir Rift</td></tr>
  </table>
  <div data-b="4" class="box trick">Split the map in your head: <b>West of the Rift</b> = division 1, <b>East and South-east of the Rift</b> = division 2, <b>the Rift itself</b> = division 3. The Rift Valley is the "dividing line" that cuts the highlands into two.</div>
  <div data-b="5" class="box b4">🔥 Most likely exam questions: <b>highland vs lowland features</b>, <b>the divisions and their sub-units</b>, <b>the three parts of the Rift Valley</b>, and <b>impacts of relief</b> (it is an actual review question).</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ How the landscape formed and its general character <span class="badge">3.1</span></h2>
  <p data-b="1" class="sub">A highland country made by volcanoes and faults</p>
  <h3 data-b="2">🌋 How it formed (Cenozoic Era)</h3>
  <div data-b="3" class="flow">
    <div class="step b1">① The <b>Arabo-Ethiopian swell</b> was <b>uplifted</b></div><div class="arrow">⬇</div>
    <div class="step b2">② Thick <b>Trapean lava</b> poured out, spread and piled up, giving an <b>outward-sloping highland plateau</b> and mountains</div><div class="arrow">⬇</div>
    <div class="step b3">③ <b>Major faulting</b> split the plateau into <b>two broad units</b> and formed a great <b>structural valley</b> (the Rift Valley)</div><div class="arrow">⬇</div>
    <div class="step b4">④ Faulting also <b>guided some river courses</b> and made <b>depressions</b> where <b>lakes</b> formed</div><div class="arrow">⬇</div>
    <div class="step b1">⑤ <b>Geomorphic processes</b>: rivers cut and roughened the highlands (<b>dissection</b>) and deposited material in the lowlands</div>
  </div>
  <div data-b="4" class="box trick"><b>U-L-F-L-R</b>: <b>U</b>plift, <b>L</b>ava, <b>F</b>aulting, <b>L</b>akes and river guidance, <b>R</b>iver dissection. Uplift builds it, lava covers it, faults split it, rivers carve it.</div>
  <h3 data-b="5">🏔️ General characteristics</h3>
  <ul data-b="6">
    <li>Great <b>diversity</b>: flat-topped plateaus, high rugged mountains, deep river gorges and vast plains.</li>
    <li><b>Lowest point:</b> about <b>125 m below sea level</b> (Kobar Sink, Danakil/Afar). <b>Highest point:</b> <b>Mount Ras Dashen, 4,620 m.a.s.l</b>, the <b>fourth highest mountain in Africa</b>.</li>
    <li>Ethiopia has the <b>largest proportion of elevated land in Africa</b>, so it is called the <b>"Roof of East Africa"</b>.</li>
    <li>Many rivers rise on the plateau and mountains, so it is called the <b>"Water Tower of East Africa"</b>.</li>
    <li>The highlands are most of central and northern Ethiopia (the northern end continues into Eritrea) and are <b>surrounded by semi-arid lowlands</b>. They form the <b>largest continuous area of high elevation in the continent</b>.</li>
    <li>Topography goes together with differences in <b>soil, climate, vegetation and wildlife</b>, and affects <b>social, cultural and economic life</b>.</li>
  </ul>
  <h3 data-b="7">📏 The elevation figures</h3>
  <table data-b="8" class="tt">
    <tr><th>Elevation</th><th>Share of the country</th></tr>
    <tr><td>above 1,000 m</td><td>more than 50%</td></tr>
    <tr><td>above 1,500 m</td><td>44%</td></tr>
    <tr><td>above 2,000 m</td><td>about half of the 44% = about 22%</td></tr>
  </table>
  <div data-b="9" class="box trick"><b>"50 – 44 – 22"</b>: over 1,000 m is more than half of Ethiopia; over 1,500 m is 44%; half of that (22%) is over 2,000 m.</div>
  <div data-b="10" class="box mid">⚠️ <b>Check the figure:</b> the module says the lowest point is <b>125 m</b> below sea level, while the map legend in Figure 3.1 reads <b>−126</b>. Use <b>−125 m</b> (Kobar Sink) in answers.</div>
  <h3 data-b="11">✍️ Quick check</h3>
  <div data-b="12" class="qa"><p class="q"><b>Why is Ethiopia called the "Roof of East Africa"?</b></p><p>Because of its great height and large area: it has the largest proportion of elevated landmass in Africa.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>Why is it called the "Water Tower of East Africa"?</b></p><p>Most of the country is high plateau and mountain ranges that are the sources of many rivers and streams.</p></div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Highlands versus lowlands 🔥 <span class="badge">3.1</span></h2>
  <p data-b="1" class="sub">The 1,000 m contour is the dividing line</p>
  <div data-b="2" class="box b4 big"><b>Highland = above 1,000 m · Lowland = below 1,000 m</b></div>
  <div data-b="3" class="grid">
    <div class="box b2"><b>⛰️ Highlands</b> (about 56% of Ethiopia)<ul>
      <li>moderate to high rainfall (&gt; 600 mm per year)</li>
      <li>lower mean annual temperature (&lt; 20 °C)</li>
      <li>climate favourable for living things</li>
      <li>rain-fed agriculture is possible</li>
      <li>free from tropical diseases</li>
      <li>attractive and densely settled</li></ul></div>
    <div class="box mid"><b>🏜️ Lowlands</b> (about 44%)<ul>
      <li>less rainfall, higher temperature</li>
      <li>high prevalence of tropical diseases</li>
      <li>low population density</li>
      <li>nomadic and semi-nomadic life</li>
      <li>vast plains good for <b>irrigation</b> along lower river basins</li></ul></div>
  </div>
  <table data-b="4" class="tt">
    <tr><th>Highland type</th><th>Altitude</th><th>Share of Ethiopia</th></tr>
    <tr><td>Lower highland</td><td>1,000 to 2,000 m</td><td>about 35%</td></tr>
    <tr><td>Higher highland</td><td>above 2,000 m</td><td>about 22%</td></tr>
  </table>
  <div data-b="5" class="box trick"><b>Highland = H</b>: <b>H</b>igh rain, <b>H</b>ealthy (no tropical diseases), <b>H</b>ome of most people, <b>H</b>oe farming (rain-fed). <b>Lowland</b>: <b>L</b>ittle rain, <b>L</b>ess people, <b>L</b>ivestock herders.</div>
  <div data-b="6" class="box mid">⚠️ <b>Arithmetic check.</b> The module says highlands are "nearly 56%", made of 35% lower highland and "nearly 22%" higher highland. But 35 + 22 = 57, not 56. The figures are rounded. In an exam, quote them as the module does (<b>56%, 35%, 22%, lowlands 44%</b>).</div>
  <p data-b="7">The cumulative effect: the highlands have been <b>significant throughout Ethiopian history</b> in economic, cultural and political life.</p>
  <h3 data-b="8">✍️ Quick check</h3>
  <div data-b="9" class="qa"><p class="q"><b>Name four features of the Ethiopian lowlands.</b></p><p>Less rainfall and higher temperature; high prevalence of tropical diseases; lower population density; nomadic and semi-nomadic economy. (Also: vast plains suited to irrigation along lower river basins.)</p></div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ The three physiographic divisions 🔥 <span class="badge">3.2</span></h2>
  <p data-b="1" class="sub">The family tree of Ethiopian relief</p>
  <p data-b="2">The structural divisions made by Cenozoic geologic processes give <b>three major physiographic units</b>:</p>
  <ol data-b="3">
    <li><b>The Western highlands and lowlands</b></li>
    <li><b>The South-eastern (Eastern) highlands and lowlands</b></li>
    <li><b>The Rift Valley</b></li>
  </ol>
  <table data-b="4">
    <tr><th>Division</th><th>Highlands</th><th>Lowlands</th></tr>
    <tr><td><b>1. Western</b> (about 44% of Ethiopia)</td>
      <td><b>4:</b> Tigray Plateau, North Central Massifs, Shewa Plateau, South-western Highlands</td>
      <td><b>4:</b> Tekeze, Abay-Dinder, Baro, Ghibe (Omo) lowlands</td></tr>
    <tr><td><b>2. South-eastern</b> (about 37%)</td>
      <td><b>2:</b> Arsi-Bale-Sidama Highlands, Hararghe Plateau</td>
      <td><b>2:</b> Wabishebelle Plain, Ghenale Plain (the "south-eastern lowlands")</td></tr>
    <tr><td><b>3. Rift Valley</b> (about 18%)</td><td colspan="2"><b>3 sub-regions:</b> Afar Triangle, Main Ethiopian Rift, Chew Bahir Rift</td></tr>
  </table>
  <div data-b="5" class="box trick"><b>Western highlands (north to south):</b> <b>T</b>igray, <b>N</b>orth Central, <b>S</b>hewa, <b>S</b>outh-west = <b>"T-N-S-S"</b>. <b>Western lowlands (north to south):</b> <b>T</b>ekeze, <b>A</b>bay-Dinder, <b>B</b>aro, <b>G</b>hibe = <b>"T-A-B-G"</b>. <b>Rift (north to south):</b> <b>A</b>far, <b>M</b>ain Ethiopian, <b>C</b>hew Bahir = <b>"A-M-C"</b>.</div>
  <div data-b="6" class="box mid">⚠️ <b>Percentages in this module do not always agree.</b> 44% + 37% + 18% = 99%, which is fine (rounding). But for the Western region, the module says it is "76.3% highlands and 23.7% lowlands", yet later says the western lowlands make "11% of the physiographic region". These two numbers do not match; learn <b>76.3 / 23.7</b> for the highland/lowland split and <b>11%</b> only if the question asks for the lowlands' share as given in that paragraph.</div>
</section>

<!-- 4 -->
<section id="c4" class="s1">
  <h2>4️⃣ The Western highlands 🔥 <span class="badge">3.2.1</span></h2>
  <p data-b="1" class="sub">West of the Rift Valley: four highland blocks</p>
  <p data-b="2">The Western unit covers <b>all the area west of the Rift Valley</b>, from north to south, nearly the whole western half of Ethiopia (about <b>44%</b> of the country). The <b>western escarpment of the Rift</b> bounds it in the east; westward the land <b>descends gradually</b> to the foothills and lowlands along the <b>Sudan and South Sudan border</b>.</p>
  <h3 data-b="3">a. 🟦 The Tigray Plateau</h3>
  <ul data-b="4">
    <li>Extends from the <b>Tekeze gorge</b> in the south to the central <b>Eritrean highlands</b>; separated from the Eritrean plateau by the <b>Mereb River</b>.</li>
    <li>About <b>13%</b> of the region; an elongated highland, mostly <b>1,000 to 2,000 m</b>.</li>
    <li>Drained by the <b>right-bank tributaries of the Tekeze</b>.</li>
    <li>Long-term <b>denudation</b> left <b>granite hills, rugged topography and ambas</b>.</li>
    <li>High peaks over 3,000 m: <b>Mt Tsibet (3,988 m)</b>, <b>Mt Ambalage (3,291 m)</b>, <b>Mt Assimba (3,248 m)</b>.</li>
    <li>Famous <b>Debre-Damo monastery</b>, a tableland reachable only by a rope pulley.</li>
  </ul>
  <h3 data-b="5">b. 🟩 The North Central Massifs</h3>
  <ul data-b="6">
    <li>The <b>largest</b> Western highland division. Its north and south limits follow the <b>Abay and Tekeze gorges</b>.</li>
    <li>Abay, Tekeze and tributaries cut a <b>maze of gorges</b>, dividing the land into isolated plateau blocks and tablelands, many still <b>capped by Trappean lava</b>.</li>
    <li>The <b>Lake Tana basin</b> lies in the centre, with the <b>Fogera and Dembia plains</b> to the north and an upland plain to the south.</li>
    <li><b>58%</b> of the region is above 2,000 m, making it the <b>second highest</b> division after the Shewa Plateau.</li>
    <li>It includes the <b>Gonder, Wello and Gojjam Massifs</b>.</li>
    <li>Of the <b>26 peaks over 4,000 m</b> in Ethiopia, <b>19</b> are here.</li>
  </ul>
  <table data-b="7" class="tt">
    <tr><th>Peak</th><th>Height (m)</th><th>System</th></tr>
    <tr><td><b>Ras Dashen</b></td><td>4,620</td><td>Simen</td></tr>
    <tr><td>Weynobar / Ancua</td><td>4,462</td><td>Simen</td></tr>
    <tr><td>Kidis Yared</td><td>4,453</td><td>Simen</td></tr>
    <tr><td>Bwahit</td><td>4,437</td><td>Simen</td></tr>
    <tr><td>Abune Yoseph</td><td>4,260</td><td>Lasta highlands (Wello)</td></tr>
    <tr><td>Guna</td><td>4,231</td><td>Debre Tabor system</td></tr>
    <tr><td>Birhan</td><td>4,154</td><td>Choke (Gojjam)</td></tr>
  </table>
  <div data-b="8" class="box mid">⚠️ <b>Garbled sentence in the module.</b> It lists Guna, Abune Yoseph and Birhan and then says they "are also part of Simen Mountain System". But the module itself places them in the Debre Tabor, Lasta and Choke systems. Learn the table above: only the first four peaks are in the <b>Simen</b>.</div>
  <ul data-b="9">
    <li>Mountains of Gonder and Gojjam are separated from the eastern group in Wello by <b>deep gorges</b>, but connected at one point by the <b>Yeju-Wadla Delanta land bridge (ridge)</b>.</li>
    <li>This land bridge was historically important as a <b>route of penetration</b> (Turks, Portuguese, Italians) and carries the <b>Woreta-Debre Tabor-Woldya road</b> linking the north-west to Asseb via Woldya and Dessie.</li>
  </ul>
  <h3 data-b="10">c. 🟨 The Shewa Plateau (central highlands)</h3>
  <ul data-b="11">
    <li>Bounded by the <b>Rift Valley</b> (east and south-east), the <b>Abay gorge</b> (north and west) and the <b>Omo gorge</b> (south and west). It has a <b>central position</b> in Ethiopia.</li>
    <li>Only <b>11%</b> of the region, so the <b>smallest</b> Western highland. About <b>three-fourths</b> is above 2,000 m, the <b>largest proportion of elevated ground</b>.</li>
    <li>Drained outward by tributaries of the <b>Abay, Omo and Awash</b>, so it is the <b>water divide</b> of these three basins.</li>
    <li>Abay tributaries (Guder, Muger, Jema) cut deep gorges in the north. Otherwise it has extensive <b>flat-topped uplands</b>, like a "true plateau".</li>
    <li>Highest peaks: <b>Abuye Meda (about 4,000 m)</b> in North Shewa; <b>Mt Guraghe (3,721 m)</b> in the south.</li>
  </ul>
  <h3 data-b="12">d. 🟪 The South-western Highlands</h3>
  <ul data-b="13">
    <li>Wellega, Illubabor, Jimma, Kaffa, Gamo and Gofa. Separated from neighbouring highlands by the <b>Abay and Omo valleys</b>; extends from the Abay gorge to the <b>Kenya border and Chew Bahir</b>.</li>
    <li><b>22.7%</b> of the region, the <b>second largest</b>. About <b>70%</b> lies between 1,000 and 2,000 m.</li>
    <li>The <b>wettest</b> part of Ethiopia. Drained by Dabus and Deddessa (Abay), Baro, Akobo and Ghibe/Omo.</li>
    <li>The <b>most dissected and rugged terrain</b>, with the <b>most numerous and diverse ethnic and linguistic groups</b>.</li>
    <li>Highest peak: <b>Guge Mountain (4,200 m)</b>.</li>
  </ul>
  <div data-b="14" class="box trick"><b>Superlatives (Western highlands):</b> <b>largest</b> = North Central Massifs · <b>second largest</b> = South-western · <b>smallest</b> = Shewa (11%) · <b>highest share above 2,000 m</b> = Shewa (about 75%) · <b>second highest</b> = North Central (58%) · <b>wettest</b> = South-western · <b>highest peak</b> = Ras Dashen.</div>
  <div data-b="15" class="box mid">⚠️ <b>Derived number:</b> the module gives 13% (Tigray), 11% (Shewa) and 22.7% (South-west) and calls the North Central Massifs the largest. By subtraction from 76.3% highland share, the North Central Massifs would be about 29.6%. That figure is not stated in the module, so use it only as a check.</div>
</section>

<!-- 5 -->
<section id="c5" class="s2">
  <h2>5️⃣ The Western lowlands <span class="badge">3.2.1</span></h2>
  <p data-b="1" class="sub">The foothills and border plains</p>
  <ul data-b="2">
    <li>Western foothills and border plains from <b>Western Tigray</b> in the north to <b>southern Gamo-Gofa</b> in the south. Ridges of the highlands sometimes <b>protrude</b> and interrupt them.</li>
    <li>Elevation generally <b>500 to 1,000 m</b>. The module gives their share as <b>11%</b> of the physiographic region (see the warning in section 3).</li>
    <li>Split into four by the protruding ridges, <b>north to south</b>: <b>Tekeze, Abay-Dinder, Baro, Ghibe</b>.</li>
  </ul>
  <div data-b="3" class="grid">
    <div class="box mid"><b>🏜️ Climate</b><br>Mostly <b>arid or semi-arid</b> (except <b>Baro</b>). Aridity <b>increases northwards</b>, so rain-fed farming gets harder.</div>
    <div class="box b2"><b>🌾 Economy</b><br><b>Pastoral and semi-pastoral</b> life dominates. But one or two rivers cross each lowland, so <b>irrigation</b> is highly feasible. <b>Baro</b> has a large flat area for <b>mechanized farming</b>.</div>
  </div>
  <ul data-b="4">
    <li>The <b>Ghibe/Omo lowland</b> (lower Omo valley and the northern Turkana basin) is placed in the Western lowlands by location, but <b>structurally it belongs to the Rift Valley</b>: it is faulted and tectonically depressed.</li>
    <li>Small but important <b>towns</b> (agriculture, history, or border/frontier ports): <b>Humera, Metema, Omedla, Kurmuk, Gambella</b>.</li>
  </ul>
  <div data-b="5" class="box trick"><b>Baro is the odd one out</b>: the only Western lowland that is not arid, and the one with flat land for mechanized farming. <b>Ghibe</b> is the one that is also "secretly" Rift.</div>
</section>

<!-- 6 -->
<section id="c6" class="s3">
  <h2>6️⃣ The South-eastern highlands 🔥 <span class="badge">3.2.2</span></h2>
  <p data-b="1" class="sub">East and south-east of the Rift</p>
  <ul data-b="2">
    <li>The <b>second largest</b> division: <b>37%</b> of Ethiopia. <b>46% highland, 54% lowland</b>.</li>
    <li>The <b>eastern escarpment of the Rift Valley</b> forms its western and northern limit. In many places the land rises so abruptly that from the edge you literally look down into the Rift.</li>
    <li>From there the land <b>descends gradually south-eastward</b> to the plains of Somalia.</li>
    <li>Two highland units and two extensive lowland units.</li>
  </ul>
  <h3 data-b="3">A. ⛰️ The Arsi-Bale-Sidama Highlands</h3>
  <ul data-b="4">
    <li>East of the Lakes Region, in the south-western section. <b>28.5%</b> of the region and <b>62%</b> of the south-eastern highlands.</li>
    <li><b>Arsi Highlands:</b> flat rolling uplands and dissected mountains. Peaks: <b>Kaka (4,180 m)</b>, <b>Bada (4,139 m)</b>, <b>Chilalo (4,036 m)</b>.</li>
    <li><b>Bale Highlands:</b> separated from Arsi by the head and main stream of the <b>Wabishebelle</b>. A basaltic <b>plateau</b> in the north-central part and a high <b>mountain massif</b> in the south with the <b>Afro-Alpine Sanetti plateau</b>. Highest peaks: <b>Tulu Demtu (4,377 m)</b> and <b>Batu (4,307 m)</b>.</li>
    <li>Bale shows <b>Pleistocene glaciation features</b> (trough-like gorges, hanging valleys, depressions) later modified by rivers.</li>
    <li>Arsi-Bale are <b>important grain-producing areas</b> with high potential.</li>
    <li><b>Sidama Highlands:</b> separated from Bale by the <b>Ghenale valley</b>, in the south-western corner. Key feature: the <b>Jemjem plateau</b>, an important <b>coffee</b> area.</li>
    <li>The <b>Wabishebelle and Ghenale</b> rivers and tributaries dissect the region. The <b>Weyb River</b> (a Ghenale tributary) cut the <b>Sof Omar cave</b> through <b>Mesozoic limestone</b>, one of the world's most spectacular caverns, near the Bale Mountains.</li>
  </ul>
  <h3 data-b="5">B. ⛰️ The Hararghe Plateau</h3>
  <ul data-b="6">
    <li>A <b>north-easterly extension</b> from the <b>Chercher highlands</b> in the south-west to <b>Jigjiga</b> in the east.</li>
    <li><b>38%</b> of the south-eastern highlands and <b>17.4%</b> of the whole region. The <b>smallest share of upper highland (&gt; 2,000 m)</b>: low-lying and elongated.</li>
    <li>Rises sharply from the Rift floor, then <b>gently descends</b> east and south-east. Drained by the <b>left-bank tributaries of the Wabishebelle</b>.</li>
    <li>Much of the Trappean lava has been <b>removed</b>, so <b>Mesozoic rocks are widely exposed</b>. Highest peak: <b>Gara Muleta (3,381 m)</b>.</li>
  </ul>
  <div data-b="7" class="box ok">✅ <b>Consistency check:</b> 62% + 38% = 100% of the highlands, and 28.5% + 17.4% = 45.9% ≈ 46% of the region. These numbers fit together.</div>
  <div data-b="8" class="box trick"><b>Arsi = Chilalo, Kaka, Bada</b> (flat uplands, grain). <b>Bale = Batu and Tulu Demtu</b> (highest, glaciation, Sanetti, Sof Omar). <b>Sidama = Jemjem coffee</b>. <b>Hararghe = low, Mesozoic rocks, Gara Muleta</b>.</div>
</section>

<!-- 7 -->
<section id="c7" class="s4">
  <h2>7️⃣ The South-eastern lowlands <span class="badge">3.2.2</span></h2>
  <p data-b="1" class="sub">The most extensive lowlands of Ethiopia</p>
  <ul data-b="2">
    <li>The <b>most extensive lowlands</b> in Ethiopia: <b>54%</b> of the region and about <b>one-fifth</b> of the whole country.</li>
    <li>Divided into the <b>Wabishebelle Plain (60%)</b> and the <b>Ghenale Plain (40%)</b>. They include the plains of <b>Ogaden, Elkere and Borena</b>.</li>
    <li>Plains <b>slope south-eastward</b>, interrupted by <b>low hills, ridges, inselbergs</b> and shallow, broad river valleys and depressions.</li>
    <li>Harsh climate, so <b>little used and sparsely populated</b>, mainly by <b>pastoral and semi-pastoral</b> communities.</li>
    <li><b>Economic potential:</b> animal husbandry, irrigation agriculture and possibly <b>petroleum and natural gas</b>.</li>
  </ul>
  <div data-b="3" class="box ok">✅ 54% of 37% = about 20%, which matches "around one-fifth of the country".</div>
  <h3 data-b="4">✍️ Review question 2 (model outline)</h3>
  <div data-b="5" class="qa"><p class="q"><b>Discuss the physiographic characteristics of the south-eastern highlands and lowlands.</b></p><p><b>Overall:</b> second largest division (37% of Ethiopia), 46% highland and 54% lowland, bounded by the Rift's eastern escarpment and sloping south-east to Somalia. <b>Highlands:</b> (1) Arsi-Bale-Sidama: Arsi flat uplands and mountains (Kaka, Bada, Chilalo), Bale basalt plateau and massif (Batu, Tulu Demtu, Sanetti, glaciation traces, Sof Omar cave), Sidama's Jemjem coffee plateau; grain-producing. (2) Hararghe Plateau: low, elongated, much lava removed, Mesozoic rocks exposed, Gara Muleta 3,381 m, drained by Wabishebelle left-bank tributaries. <b>Lowlands:</b> Wabishebelle (60%) and Ghenale (40%) plains (Ogaden, Elkere, Borena): south-east sloping, with inselbergs and shallow valleys, hot and dry, sparsely settled by pastoralists; potential in livestock, irrigation, petroleum and gas.</p></div>
</section>

<!-- 8 -->
<section id="c8" class="s1">
  <h2>8️⃣ The Rift Valley and the Afar Triangle 🔥 <span class="badge">3.2.3</span></h2>
  <p data-b="1" class="sub">The giant crack through Ethiopia</p>
  <ul data-b="2">
    <li>A <b>tectonically formed structural depression</b> bounded by <b>two major, roughly parallel escarpments</b>. It <b>splits the highlands and lowlands in two</b>.</li>
    <li>Runs from the <b>Afar Triangle</b> in the north to <b>Chew Bahir</b>, about <b>1,700 km</b> long, and covers about <b>18%</b> of Ethiopia.</li>
    <li><b>Elongated and funnel-shaped</b>, <b>NE-SW</b> orientation. <b>Widest in the Afar Triangle</b>, narrowing southwards.</li>
    <li>The <b>floor</b> is a series of interconnected <b>troughs, grabens and depressions</b>, covered by <b>volcanic rocks and fluvial and lacustrine deposits</b>, with volcanic domes, hills and cinder cones.</li>
    <li>Floor altitude: <b>125 m below sea level</b> (Dallol Depression) up to about <b>2,000 m</b> (Lakes region). Escarpment edges rise <b>200 to 1,500 m</b> above the floor.</li>
    <li>Climate ranges from <b>hot and dry</b> to <b>cool and moderately moist</b>, and social and economic life follows: desolate pastoral areas in some parts, rain-fed farming in others.</li>
  </ul>
  <div data-b="3" class="box mid">⚠️ <b>Unit typo in the module.</b> It says the Rift extends "for about 1,700 km<sup>2</sup>". A length cannot be in km². It means <b>1,700 km</b> (length). Write it as 1,700 km.</div>
  <div data-b="4" class="box trick">Think of the Rift as a <b>funnel lying on its side</b>: wide mouth in the north (Afar), narrow spout in the south (Chew Bahir). Floor goes from the <b>lowest</b> (Dallol, −125 m) to <b>high lakes</b> (about 2,000 m).</div>
  <h3 data-b="5">🔥 i. The Afar Triangle</h3>
  <ul data-b="6">
    <li>The <b>largest and widest</b> part: <b>54%</b> of the Rift Valley area.</li>
    <li>Bounded by the high western and eastern escarpments and by the <b>Afar and Aisha Horst</b> in the north-east. Generally low, <b>300 to 700 m</b>.</li>
    <li>A <b>triangular lowland</b>: elevation falls from about <b>1,000 m</b> in the south-west to <b>below sea level</b> in the north (Danakil Depression). Near Lake Asal, shores at about <b>125 m below sea level</b> are the lowest land point in Africa.</li>
    <li>One of the <b>most hostile environments on Earth</b>: temperatures can exceed <b>50 °C</b> at <b>Dallol</b> in the northern tip.</li>
    <li>Features: <b>grabens, volcanic hills, active volcanoes, volcanic ridges, lava fields, low lava platforms</b>. Lakes <b>Abe, Asale and Afrera</b> fill some basins.</li>
    <li><b>Danakil Depression (Kobar Sink):</b> separated from the Red Sea by a <b>200 m high barrier</b>, mostly <b>below sea level</b>, largely covered by a thick <b>salt plain</b>. Lakes Asale and Afrera occupy its lowest parts.</li>
    <li>Hot and dry. Only relief is the <b>Awash River</b> in the south.</li>
    <li><b>Economic importance:</b> <b>salt extraction</b>, <b>irrigation along the Awash</b>, <b>geothermal energy</b>.</li>
  </ul>
  <div data-b="7" class="box mid">⚠️ The module says the 50 °C maximum occurs "during the summer wet season". The Afar is hot and <b>dry</b> in summer, so "wet" looks like a typo for "dry". Use the module's number (<b>above 50 °C at Dallol</b>) and describe the region as <b>hot and dry</b>.</div>
  <div data-b="8" class="box mid">⚠️ <b>Lake Asal vs Lake Asale.</b> The module uses "Lake Asale" (inside the Danakil salt plain) and "Lake Asal" for the lowest subaerial point of Africa. Copy the spelling used in your question.</div>
</section>

<!-- 9 -->
<section id="c9" class="s2">
  <h2>9️⃣ The Main Ethiopian Rift and the Chew Bahir Rift <span class="badge">3.2.3</span></h2>
  <p data-b="1" class="sub">The middle and southern parts of the Rift</p>
  <h3 data-b="2">🏞️ ii. The Main Ethiopian Rift (Central Rift)</h3>
  <ul data-b="3">
    <li>The narrow belt from the <b>Awash River</b> in the north to <b>Lake Chamo</b> in the south, between the western and eastern escarpments.</li>
    <li>Except near <b>Arba Minch</b>, the bounding escarpments are generally <b>low</b>.</li>
    <li>The <b>narrowest and highest</b> part: width <b>50 to 80 km</b>, elevation <b>1,000 to 2,000 m</b>.</li>
    <li>Floor dotted with <b>cinder cones and volcanic mountains</b>: <b>Fentale, Boseti-Guda</b> (near Adama), <b>Aletu</b> (north of Lake Ziway), <b>Chebi</b> (north of Lake Hawasa). The northern section has more cones and lava fields.</li>
    <li>Prominent feature: the many <b>lakes</b>, formed on <b>tectonic sags and fault depressions</b>.</li>
    <li>Because of altitude, the lakes region is <b>milder and watery</b>, with <b>rain-fed agriculture</b>.</li>
    <li><b>Resources:</b> recreation at the lakes, agricultural use of some streams and lakes, <b>geothermal potential</b>.</li>
  </ul>
  <h3 data-b="4">🌿 iii. The Chew Bahir Rift</h3>
  <ul data-b="5">
    <li>The <b>smallest and southernmost</b> part. Separated from the Main Ethiopian Rift by the <b>gneissic highlands of Konso</b> and surrounding highlands.</li>
    <li>Characteristic feature: a <b>broad, shallow depression</b>, a <b>marshy area</b> covered by tall grass, into which the <b>Segen and Woito streams</b> empty.</li>
  </ul>
  <h3 data-b="6">📊 Compare the three sub-regions</h3>
  <table data-b="7">
    <tr><th>Feature</th><th>Afar Triangle</th><th>Main Ethiopian Rift</th><th>Chew Bahir Rift</th></tr>
    <tr><td><b>Position</b></td><td>north</td><td>middle (Awash to Chamo)</td><td>far south</td></tr>
    <tr><td><b>Size</b></td><td>largest, widest (54%)</td><td>narrow (50-80 km)</td><td>smallest</td></tr>
    <tr><td><b>Altitude</b></td><td>lowest (300-700 m, falls below sea level)</td><td>highest (1,000-2,000 m)</td><td>low, shallow basin</td></tr>
    <tr><td><b>Climate</b></td><td>hot and dry</td><td>milder, watery</td><td>marshy depression</td></tr>
    <tr><td><b>Key features</b></td><td>Danakil, salt plain, active volcanoes, lakes Abe, Asale, Afrera</td><td>chain of lakes, cinder cones</td><td>Segen and Woito streams, tall-grass marsh</td></tr>
    <tr><td><b>Uses</b></td><td>salt, Awash irrigation, geothermal</td><td>rain-fed farming, recreation, geothermal</td><td>(marshland)</td></tr>
  </table>
  <div data-b="8" class="box trick"><b>Afar = Awful hot and Awash. Main Rift = Many lakes. Chew Bahir = Chewed up, small and marshy.</b> Order north to south: <b>A-M-C</b>.</div>
  <h3 data-b="9">✍️ Quick check</h3>
  <div data-b="10" class="qa"><p class="q"><b>Which part of the Rift is the narrowest and highest?</b></p><p>The Main Ethiopian Rift (50 to 80 km wide, 1,000 to 2,000 m).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>Which is the lowest and hottest?</b></p><p>The Afar Triangle, with the Danakil Depression (Kobar Sink) below sea level.</p></div>
</section>

<!-- 10 -->
<section id="c10" class="s3">
  <h2>🔟 Impacts of relief, part 1 🔥 <span class="badge">3.3</span></h2>
  <p data-b="1" class="sub">Agriculture, settlement, transport and hydropower</p>
  <p data-b="2">Ethiopia's landscape is <b>highly dissected</b> and has <b>limited flat land</b>. This shapes many socioeconomic aspects.</p>
  <h3 data-b="3">1️⃣ Agricultural practices</h3>
  <table data-b="4">
    <tr><th>Aspect</th><th>Effect of relief</th></tr>
    <tr><td><b>Farm size and shape</b></td><td>rugged terrain gives <b>small, fragmented, irregular</b> farms</td></tr>
    <tr><td><b>Techniques and tools</b></td><td>mechanized farming is <b>difficult</b> on rugged land</td></tr>
    <tr><td><b>Crops</b></td><td><b>High altitude:</b> barley, wheat. <b>Low altitude:</b> sorghum, maize</td></tr>
    <tr><td><b>Animal husbandry</b></td><td><b>High altitude:</b> equines and sheep. <b>Low altitude:</b> camels and goats</td></tr>
  </table>
  <h3 data-b="5">2️⃣ Settlement pattern</h3>
  <ul data-b="6">
    <li><b>Temperate highlands</b> free of most tropical diseases are <b>densely settled</b>.</li>
    <li><b>Rugged terrain hinders</b> settlement and its expansion.</li>
    <li>Highlands: <b>sedentary life, permanent settlements</b>. Lowlands (pastoralists): <b>temporary settlements</b>.</li>
  </ul>
  <h3 data-b="7">3️⃣ Transport and communication</h3>
  <ul data-b="8">
    <li>A dissected landscape is a <b>barrier to internal surface transport</b>, causing <b>long-term isolation</b> of many communities.</li>
    <li>Difficult terrain makes <b>infrastructure costly</b> to build and maintain.</li>
    <li><b>TV and radio</b> signals are influenced by relief.</li>
    <li>Rivers are <b>poorly navigable</b> because of waterfalls, deep gorges and steep cliffs.</li>
  </ul>
  <h3 data-b="9">4️⃣ Hydroelectric power</h3>
  <ul data-b="10">
    <li><b>Large differences in altitude + high rainfall</b> give Ethiopia <b>very high hydropower potential</b>.</li>
  </ul>
  <div data-b="11" class="box trick">Relief <b>hurts</b> farming mechanization, roads and navigation, but <b>helps</b> hydropower (steep drops) and gives the highlands their dense, settled population. <b>"Hard to drive, good to dam."</b></div>
</section>

<!-- 11 -->
<section id="c11" class="s4">
  <h2>1️⃣1️⃣ Impacts of relief, part 2 🔥 <span class="badge">3.3</span></h2>
  <p data-b="1" class="sub">Culture, climate, soil and vegetation</p>
  <h3 data-b="2">5️⃣ Socio-cultural feeling</h3>
  <ul data-b="3">
    <li>Rugged, heavily dissected terrain caused <b>long-term isolation</b> of communities, which led to <b>cultural diversity</b>.</li>
    <li>Highlanders call themselves <b>degegnas</b> (mountaineers) and lowlanders <b>kollegnas</b> (lowlanders).</li>
  </ul>
  <h3 data-b="4">6️⃣ Climate</h3>
  <ul data-b="5">
    <li>Ethiopia's climate results from its <b>tropical position</b> and its <b>great altitudinal variation</b>.</li>
    <li>Highlands: <b>more rainfall, lower evapotranspiration</b>, so <b>moisture surplus</b>. Lowlands: <b>moisture deficit</b>.</li>
  </ul>
  <h3 data-b="6">7️⃣ Soil</h3>
  <ul data-b="7">
    <li><b>Steep slopes</b> have a low angle of rest and unstable surface material and are subject to <b>degradation</b>, so they form <b>shallow, poorly developed soils</b>.</li>
  </ul>
  <h3 data-b="8">8️⃣ Natural vegetation</h3>
  <ul data-b="9">
    <li>Relief affects vegetation <b>indirectly through climate and hydrology</b>.</li>
  </ul>
  <h3 data-b="10">📋 All eight impacts at a glance</h3>
  <table data-b="11">
    <tr><th>#</th><th>Impact area</th><th>One-line effect</th></tr>
    <tr><td>1</td><td>Agriculture</td><td>small plots, no machines, altitude decides crops and livestock</td></tr>
    <tr><td>2</td><td>Settlement</td><td>dense and permanent in highlands, temporary in lowlands</td></tr>
    <tr><td>3</td><td>Transport and communication</td><td>isolation, costly roads, unnavigable rivers</td></tr>
    <tr><td>4</td><td>Hydropower</td><td>big altitude difference + rain = high potential</td></tr>
    <tr><td>5</td><td>Socio-cultural</td><td>isolation brings diversity; degegna and kollegna</td></tr>
    <tr><td>6</td><td>Climate</td><td>altitude creates moisture surplus or deficit</td></tr>
    <tr><td>7</td><td>Soil</td><td>steep slopes make shallow soils</td></tr>
    <tr><td>8</td><td>Vegetation</td><td>shaped through climate and hydrology</td></tr>
  </table>
  <div data-b="12" class="box trick"><b>"A-S-T-H, S-C-S-V"</b>: <b>A</b>griculture, <b>S</b>ettlement, <b>T</b>ransport, <b>H</b>ydropower, <b>S</b>ocio-cultural, <b>C</b>limate, <b>S</b>oil, <b>V</b>egetation.</div>
</section>

<!-- 12 -->
<section id="c12" class="s1">
  <h2>1️⃣2️⃣ Review questions: model answers <span class="badge">end of chapter</span></h2>
  <p data-b="1" class="sub">Question 2 is answered in section 7. Question 1 is here</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What are the impacts of relief on the biophysical and socioeconomic conditions of Ethiopia?</b></p><p>Ethiopia's relief is highly dissected with little flat land. <b>Socioeconomic impacts:</b> (1) <b>Agriculture:</b> small fragmented farms, limited mechanization, altitude decides crops (barley and wheat high; sorghum and maize low) and livestock (equines and sheep high; camels and goats low). (2) <b>Settlement:</b> temperate, disease-free highlands are densely and permanently settled, while rugged terrain hinders settlement and lowland pastoralists live in temporary settlements. (3) <b>Transport and communication:</b> dissection isolates communities, makes roads costly, affects radio and TV, and makes rivers unnavigable. (4) <b>Hydropower:</b> large altitude differences and heavy rain give very high potential. (5) <b>Socio-cultural:</b> isolation promoted cultural diversity; highlanders (degegnas) and lowlanders (kollegnas). <b>Biophysical impacts:</b> (6) <b>Climate:</b> altitude produces moisture-surplus highlands and moisture-deficit lowlands. (7) <b>Soil:</b> steep slopes give shallow, poorly developed soils. (8) <b>Vegetation:</b> shaped through climate and hydrology.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>Why do Ethiopian highlands carry most of the population?</b></p><p>They have moderate to high rainfall, cooler temperatures, favourable conditions for farming and living things, and are free from most tropical diseases, so they are attractive for settlement.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>Explain the formation of the Ethiopian Rift Valley.</b></p><p>During the Cenozoic Era the Arabo-Ethiopian swell was uplifted and Trapean lava built the plateau. Major faulting then split the plateau into two broad units and created a great structural valley bounded by two parallel escarpments: the Rift Valley. Faulting also formed depressions in which lakes later formed and guided some river courses.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>What biophysical characteristics do areas under the Rift show?</b></p><p>Interconnected troughs, grabens and depressions; volcanic cones, domes and lava fields; many lakes (Main Ethiopian Rift); a salt plain and below-sea-level depression (Afar); and a climate that varies from hot and dry (Afar) to cool and moderately moist (lakes region) with matching economic activity.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ 1-page cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Lowest: Kobar Sink −125 m<br>Highest: Ras Dashen 4,620 m (4th in Africa)</div>
    <div class="box trick">Over 1,000 m: more than 50% · Over 1,500 m: 44% · Over 2,000 m: about 22%</div>
    <div class="box trick">Highlands 56% (lower 35%, higher 22%)<br>Lowlands 44%</div>
    <div class="box trick">3 divisions: Western 44% · South-eastern 37% · Rift 18%</div>
    <div class="box trick">Western highlands: Tigray (13%) · North Central (largest) · Shewa (11%, smallest) · South-west (22.7%)</div>
    <div class="box trick">Western lowlands: Tekeze · Abay-Dinder · Baro · Ghibe</div>
    <div class="box trick">26 peaks over 4,000 m, 19 in North Central Massifs</div>
    <div class="box trick">South-east: 46% highland, 54% lowland<br>Arsi-Bale-Sidama 28.5% · Hararghe 17.4%</div>
    <div class="box trick">Lowlands of south-east: Wabishebelle 60% · Ghenale 40%</div>
    <div class="box trick">Rift: 1,700 km long, 18% of Ethiopia, funnel shaped, NE-SW</div>
    <div class="box trick">Afar 54% of Rift · Main Ethiopian Rift 50-80 km wide, 1,000-2,000 m · Chew Bahir smallest</div>
    <div class="box trick">Relief impacts: Agriculture · Settlement · Transport · Hydropower · Culture · Climate · Soil · Vegetation</div>
  </div>
  <div data-b="2" class="box bad">
    <b>🚨 Top exam traps</b>
    <ul>
      <li>Mixing up the <b>Western</b> and <b>South-eastern</b> divisions. The Rift separates them.</li>
      <li>Saying the Rift is <b>1,700 km²</b>. It is <b>1,700 km</b> long.</li>
      <li>Putting Guna, Abune Yoseph and Birhan in the Simen. They belong to other systems.</li>
      <li>Calling the Shewa Plateau the largest. It is the <b>smallest</b> Western highland, yet has the <b>largest share above 2,000 m</b>.</li>
      <li>Forgetting that the <b>Ghibe/Omo lowland</b> is structurally part of the Rift.</li>
      <li>Saying the Baro lowland is arid. It is the <b>exception</b>.</li>
      <li>Mixing the <b>Afar Triangle</b> (widest, lowest, hot) with the <b>Main Rift</b> (narrowest, highest, milder).</li>
      <li>Forgetting the highland/lowland line is the <b>1,000 m contour</b>.</li>
    </ul>
  </div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What geologic processes shaped Ethiopia's topography?</b></p><p>Cenozoic uplift of the Arabo-Ethiopian swell, outpouring of Trapean lava, faulting that formed the Rift Valley, then river dissection and deposition.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Give the lowest and highest points of Ethiopia.</b></p><p>Lowest: Kobar Sink, about 125 m below sea level. Highest: Mount Ras Dashen, 4,620 m.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Why is Ethiopia called the "Roof of East Africa" and the "Water Tower of East Africa"?</b></p><p>Roof: largest elevated landmass in Africa. Water tower: highlands are the source of many rivers.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. What contour line separates highland and lowland? What percentage is highland?</b></p><p>The 1,000 m contour. About 56% is highland (44% lowland).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. List four highland characteristics.</b></p><p>Rainfall over 600 mm, mean temperature under 20 °C, rain-fed agriculture possible, free from tropical diseases, densely settled.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Name the three physiographic divisions.</b></p><p>Western highlands and lowlands, South-eastern highlands and lowlands, and the Rift Valley.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Name the four Western highland units.</b></p><p>Tigray Plateau, North Central Massifs, Shewa Plateau, South-western Highlands.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Which Western highland is the largest and which is the smallest?</b></p><p>Largest: North Central Massifs. Smallest: Shewa Plateau (11%).</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. What is the Yeju-Wadla Delanta land bridge?</b></p><p>A ridge connecting the Gonder and Gojjam mountains with the Wello group, separated elsewhere by deep gorges. It was a route of invasion and carries the Woreta-Debre Tabor-Woldya road.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Which Western highland is the wettest, and what is its highest peak?</b></p><p>The South-western Highlands; Guge Mountain (4,200 m).</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Name the four Western lowlands from north to south.</b></p><p>Tekeze, Abay-Dinder, Baro, Ghibe.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Which Western lowland is not arid?</b></p><p>Baro lowland (flat, suited to mechanized farming).</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Which highlands of the south-east are the largest, and what is famous about Jemjem?</b></p><p>Arsi-Bale-Sidama (28.5% of region, 62% of the highlands). Jemjem is an important coffee-growing plateau.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. What is Sof Omar?</b></p><p>A cave cut by the Weyb River through Mesozoic limestone near the Bale Mountains.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Name the highest peak of the Hararghe Plateau.</b></p><p>Gara Muleta, 3,381 m.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. What are the south-eastern lowlands used for?</b></p><p>Pastoral and semi-pastoral life; potential for animal husbandry, irrigation and petroleum and natural gas.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. Name the three parts of the Rift Valley.</b></p><p>Afar Triangle, Main Ethiopian Rift, Chew Bahir Rift.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. Which part of the Rift is widest and which is narrowest?</b></p><p>Widest: Afar Triangle (54% of the Rift). Narrowest and highest: Main Ethiopian Rift (50-80 km).</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. Name three economic benefits of the Afar Triangle.</b></p><p>Salt extraction, irrigation along the Awash, and geothermal energy.</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. Name two impacts of relief on agriculture.</b></p><p>Small and fragmented farms with limited mechanization; altitude determines crop and livestock types.</p></div>
</section>

<footer>🍀 Divisions, highland versus lowland facts, the three parts of the Rift and the eight relief impacts: master these and you're ready. Go ace that exam! 🏔️🚀</footer>

</div>`
};
