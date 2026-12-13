window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["geography-ch5"] = {
  title: "The Climate of Ethiopia and the Horn",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Basics</a><a href="#c2">2️⃣ Controls</a><a href="#c3">3️⃣ Temperature</a><a href="#c4">4️⃣ Rainfall</a><a href="#c5">5️⃣ Zones</a><a href="#c6">6️⃣ Climate Change</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">Why Ethiopia's weather is what it is, and how it is changing</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Weather vs climate</b></td><td>now (instant) vs long-term (decades+)</td></tr>
    <tr><td><b>Controls</b></td><td>latitude, altitude, land and water, winds and pressure, ocean currents</td></tr>
    <tr><td><b>Temperature</b></td><td>set by <b>altitude</b> and latitude; big daily range, small annual range</td></tr>
    <tr><td><b>Rainfall</b></td><td>set by the <b>ITCZ</b> and winds; four rainfall regions</td></tr>
    <tr><td><b>Zones</b></td><td>Wurch · Dega · Weyna Dega · Kolla · Bereha</td></tr>
    <tr><td><b>Climate change</b></td><td>causes → consequences → mitigation, adaptation, resilience</td></tr>
  </table>
  <div data-b="3" class="box trick">Ethiopia's climate = <b>equator</b> (always hot sun) minus <b>altitude</b> (cooling) plus the <b>ITCZ</b> (rain follows the overhead sun north and south).</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Weather, climate and what controls Ethiopia <span class="badge">5.1</span></h2>
  <table data-b="1">
    <tr><th></th><th>Weather</th><th>Climate</th></tr>
    <tr><td><b>Time</b></td><td>instantaneous, current</td><td>decades or more</td></tr>
    <tr><td><b>What</b></td><td>temperature, pressure, humidity, wind speed and direction, cloudiness, precipitation</td><td>composite of daily weather, plus extremes and variations</td></tr>
    <tr><td><b>Where</b></td><td>the <b>troposphere</b></td><td>—</td></tr>
  </table>
  <ul data-b="2">
    <li>Ethiopia has wide <b>altitude ranges</b> and diverse climates. It lies close to the <b>equator</b> and the <b>Indian Ocean</b>, so weather varies a lot in time and space.</li>
    <li>Climate is mainly controlled by the seasonal migration of the <b>Intertropical Convergence Zone (ITCZ)</b>, its associated circulations, and the <b>complex topography</b>.</li>
    <li>Chapter outline: elements and controls · temperature and rainfall patterns · agro-ecological zones · implications · climate change.</li>
  </ul>
  <div data-b="3" class="box trick"><b>Weather = what you wear today. Climate = what's in your wardrobe all year.</b></div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Elements and controls <span class="badge">5.2</span></h2>
  <table data-b="1">
    <tr><th>Elements (what we measure)</th><th>Controls (what causes the variation)</th></tr>
    <tr><td>Temperature<br>Precipitation and humidity<br>Winds and air pressure</td><td>Latitude / angle of the Sun<br>Land and water distribution<br>Winds and air pressure<br>Altitude and mountain barriers<br>Ocean currents</td></tr>
  </table>
  <div data-b="2" class="box trick"><b>"L-A-L-O-W"</b>: <b>L</b>atitude, <b>A</b>ltitude, <b>L</b>and-water, <b>O</b>cean currents, <b>W</b>inds and pressure.</div>

  <h3 data-b="3">📍 Latitude</h3>
  <ul data-b="4">
    <li>Distance from the equator. The Sun shines directly on the equator for the most hours; further toward the poles, less insolation and colder temperatures.</li>
    <li>Ethiopia and the Horn therefore have: <b>high average temperatures</b>, <b>large daily and small annual temperature ranges</b>, and <b>no big change in day and night length</b> between summer and winter.</li>
  </ul>

  <h3 data-b="5">🌍 Inclination of the Earth's axis</h3>
  <ul data-b="6">
    <li>The axis makes about <b>66½°</b> with the orbital plane (so <b>23½°</b> from the perpendicular). This fixes the <b>Tropics of Cancer and Capricorn</b> and the <b>Arctic and Antarctic Circles</b>.</li>
    <li>Revolution + tilt + a constant axis direction (parallelism) cause seasons and changing day length.</li>
  </ul>
  <table data-b="7">
    <tr><th>Event</th><th>Date</th><th>What happens</th></tr>
    <tr><td><b>Vernal (spring) equinox</b></td><td>21 March</td><td>Sun's vertical rays cross the equator <b>northward</b>; day = night; spring begins (N. Hemisphere)</td></tr>
    <tr><td><b>Summer solstice</b></td><td>21 June</td><td>N. Hemisphere tilted most toward the Sun; <b>longest day</b>; Sun overhead at the <b>Tropic of Cancer (23½°N)</b></td></tr>
    <tr><td><b>Autumn equinox</b></td><td>23 September</td><td>Sun crosses the equator <b>southward</b>; day ≈ night; autumn begins</td></tr>
    <tr><td><b>Winter solstice</b></td><td>22 December</td><td>Sun overhead at the <b>Tropic of Capricorn (23½°S)</b>; N. Hemisphere has the <b>shortest day</b>, longest night</td></tr>
  </table>
  <div data-b="8" class="box trick">Dates: <b>21 Mar · 21 Jun · 23 Sep · 22 Dec</b>. Equinox = <b>equal</b> night; solstice = Sun "stands still" at its extreme.</div>

  <h3 data-b="9">⛰️ Altitude and lapse rates</h3>
  <ul data-b="10">
    <li>Temperature falls as altitude rises. The rate of change is the <b>lapse rate</b>, which applies in the <b>troposphere</b>. Normal: <b>6.5°C per km</b>.</li>
  </ul>
  <table data-b="11" class="tt">
    <tr><th>Lapse rate</th><th>Value (per 1,000 m)</th><th>When</th></tr>
    <tr><td>Dry adiabatic</td><td>10°C</td><td>rising/sinking <b>unsaturated</b> air (expansion or compression only)</td></tr>
    <tr><td>Wet (moist) adiabatic</td><td>about 5°C</td><td><b>saturated</b> air: condensation releases <b>latent heat</b>, so it cools slower</td></tr>
    <tr><td>Environmental (normal)</td><td>6.5°C</td><td>the <b>actual observed</b> change with height; exception: <b>temperature inversions</b></td></tr>
  </table>
  <div data-b="12" class="box trick"><b>10 &gt; 6.5 &gt; 5</b>: Dry cools fastest, Normal in the middle, Wet slowest (latent heat warms it back).</div>
  <p data-b="13">Adiabatic change = temperature change from expansion/compression only, with no heat added or removed. Rising air expands (lower pressure) and cools; sinking air compresses and warms. Lower air is warmer because it is closer to the Earth's heat and is denser, with more water vapour and dust.</p>
  <div data-b="14" class="box mid">⚠️ The module's wet rate is "approximately 5°C". Some books give 4 to 9°C because it varies. For the exam use the module: <b>5</b>.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Temperature in Ethiopia <span class="badge">5.3.1</span></h2>
  <ul data-b="1">
    <li>Mainly controlled by <b>altitude</b> and <b>latitude</b>; humidity and winds also matter. Near the equator, every part of the country has the <b>overhead sun twice a year</b>.</li>
    <li>True tropical heat is limited to the <b>peripheral lowlands</b>. Temperature <b>falls toward the interior highlands</b>.</li>
    <li><b>Mean annual temperature:</b> over <b>30°C</b> in tropical lowlands to under <b>10°C</b> at very high altitude. <b>Bale Mountains</b> have the lowest; <b>Afar Depression</b> has the highest mean maximum. NW, W and SE lowlands have mean maxima over 30°C.</li>
    <li><b>Daily maximum:</b> over <b>37°C</b> in NE and SE lowlands; about <b>10 to 15°C</b> in the NW and SW highlands.</li>
  </ul>
  <table data-b="2" class="tt">
    <tr><th>Altitude (m)</th><th>Mean annual temp (°C)</th><th>Description</th><th>Local name</th></tr>
    <tr><td>3,300+</td><td>10 or less</td><td>Cool</td><td>Wurch</td></tr>
    <tr><td>2,300 – 3,300</td><td>10 – 15</td><td>Cool temperate</td><td>Dega</td></tr>
    <tr><td>1,500 – 2,300</td><td>15 – 20</td><td>Temperate</td><td>Woina Dega</td></tr>
    <tr><td>500 – 1,500</td><td>20 – 25</td><td>Warm temperate</td><td>Kola</td></tr>
    <tr><td>below 500</td><td>25+</td><td>Hot</td><td>Bereha</td></tr>
  </table>
  <h3 data-b="3">⏱️ Over time</h3>
  <ul data-b="4">
    <li><b>Daily range is large</b> (hot day, cool night); <b>annual range is small</b> (the Sun is always high in the tropics). Frost-free air and intense solar radiation.</li>
    <li><b>Hottest:</b> March to June. <b>Coolest:</b> November to February.</li>
    <li><b>South</b> is hottest in <b>autumn and spring</b> (Sun overhead); <b>north</b> is hottest in <b>summer</b>.</li>
    <li>Exception: the <b>southern and south-western highlands</b> are cooler in summer (cloud cover reduces incoming radiation).</li>
    <li>On mountains, <b>windward or leeward</b> position (direction of rain-bearing winds) also changes temperature.</li>
  </ul>
  <div data-b="5" class="box trick">Tropics = <b>daily range &gt; annual range</b>. Temperate latitudes = the reverse.</div>
  <div data-b="6" class="box mid">⚠️ The module gives two altitude tables that differ slightly. Table 1 (MoA 2000): Wurch above <b>3,300 m</b>, Dega <b>2,300–3,300</b>. Section 5.4 and Table 5.2 (MoA 1998): Wurch above <b>3,200 m</b>, Dega <b>2,300–3,200</b>. Also Kola temperature is 20–25°C in one table, 20–27.5°C in another. Use the table named in the question, or ask your teacher.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Rainfall in Ethiopia 🔥 <span class="badge">5.3.2</span></h2>
  <h3 data-b="1">🌀 The ITCZ</h3>
  <ul data-b="2">
    <li>The <b>ITCZ</b> is a <b>low-pressure zone</b> where the <b>Northeast Trade Winds</b> meet the <b>Equatorial Westerlies</b>. It follows the <b>overhead Sun</b>, shifting north and south of the equator.</li>
    <li><b>July:</b> ITCZ in the north; the NE trades retreat and moist equatorial westerlies from the south/south-west invade → summer rain.</li>
    <li><b>January:</b> ITCZ in the south; dry NE trades dominate → only Afar and the Eritrean coast get rain.</li>
    <li><b>March and September:</b> ITCZ near the equator; south-easterlies bring moist air to the central highlands and the south-east.</li>
  </ul>
  <h3 data-b="3">📅 Seasons</h3>
  <table data-b="4">
    <tr><th>Season</th><th>Winds</th><th>Who gets rain</th></tr>
    <tr><td><b>Summer</b> (Jun–Aug) <i>kiremt</i></td><td><b>Equatorial Westerlies (Guinea monsoon)</b> + south-easterlies</td><td>Most of the country (mid-June to mid-September), <b>except Afar and the south-east lowlands</b></td></tr>
    <tr><td><b>Autumn</b> (Sep–Nov)</td><td>ITCZ moves to the equator; westerlies weaken; <b>south-easterlies</b> from the Indian Ocean</td><td><b>South-eastern lowlands</b></td></tr>
    <tr><td><b>Winter</b> (Dec–Feb) <i>bega</i> (dry)</td><td><b>Northeasterlies</b> from Asia, crossing the Red Sea (little moisture)</td><td><b>Afar lowlands and Red Sea coast</b> only</td></tr>
    <tr><td><b>Spring</b> (Mar–May) <i>belg</i></td><td>NE trades much reduced; <b>south-easterlies</b></td><td>Central and south-eastern highlands and lowlands; highlands of Somalia</td></tr>
  </table>
  <h3 data-b="5">🗺️ Four rainfall regions</h3>
  <table data-b="6">
    <tr><th>Region</th><th>Where</th><th>Facts</th></tr>
    <tr><td><b>1. Summer</b></td><td>Almost all of the country except SE and NE lowlands</td><td>Mostly <b>kiremt</b> rain, some places also <b>belg</b>. Wet part: <b>1,000 mm or more</b> (high altitude, windward side)</td></tr>
    <tr><td><b>2. All year-round</b></td><td>South-west</td><td><b>Most rainy days</b>; <b>Guinea monsoon</b>; <b>1,400 to over 2,200 mm</b>; decreases toward north and east; highest in summer</td></tr>
    <tr><td><b>3. Autumn and spring</b></td><td>South-eastern lowlands</td><td>South-easterlies; about <b>60% autumn, 40% spring</b>; under 500 to 1,000 mm</td></tr>
    <tr><td><b>4. Winter</b></td><td>Red Sea escarpments, parts of Afar</td><td>Northeasterlies</td></tr>
  </table>
  <div data-b="7" class="box trick">Winds → who benefits: <b>West-erlies</b> = west and highlands (summer); <b>South-easterlies</b> = south-east (autumn, spring); <b>North-easterlies</b> = Afar and Red Sea (winter).</div>
  <div data-b="8" class="box mid">⚠️ The module calls the ITCZ shift an "inter-annual oscillation" but it describes a <b>seasonal</b> (yearly) north-south swing. Also it says the ITCZ goes to the "Tropic of Capricorn" in January; treat it as <b>south of the equator</b>.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Agro-ecological zones <span class="badge">5.4</span></h2>
  <p data-b="1" class="sub">Traditionally defined by temperature (and altitude)</p>
  <table data-b="2" class="tt">
    <tr><th>Zone</th><th>Altitude (m)</th><th>Rain (mm)</th><th>Growing days</th><th>Temp °C</th><th>Area %</th></tr>
    <tr><td>Wurch (cold to moist)</td><td>&gt;3,200</td><td>900–2,200</td><td>211–365</td><td>below 10</td><td>0.98</td></tr>
    <tr><td>Dega (cool, humid)</td><td>2,300–3,200</td><td>900–1,200</td><td>121–210</td><td>≥11.5–17.5</td><td>9.94</td></tr>
    <tr><td>Weyna Dega (cool, sub-humid)</td><td>1,500–2,300</td><td>800–1,200</td><td>91–120</td><td>&gt;17.5–20</td><td>26.75</td></tr>
    <tr><td>Kola (warm, semi-arid)</td><td>500–1,500</td><td>200–800</td><td>46–90</td><td>&gt;20–27.5</td><td>52.94</td></tr>
    <tr><td>Berha (hot, arid)</td><td>&lt;500</td><td>below 200</td><td>0–45</td><td>&gt;27.5</td><td>9.39</td></tr>
  </table>
  <ul data-b="3">
    <li><b>Wurch:</b> peaks like Ras Dashen, Guna, Megezez, Batu, Choke, Abune Yoseph.</li>
    <li><b>Dega:</b> long and <b>densely settled</b>: reliable rain and <b>no malaria</b>.</li>
    <li><b>Weyna Dega:</b> warmer, moderate rain, <b>two growing seasons</b>, <b>most agricultural land</b>, suits most crops. <b>Second largest</b> zone.</li>
    <li><b>Kolla:</b> hot lowlands in the south, south-east, west and north-east. Erratic rain (up to 1,500 mm in wet <b>Gambella</b>). Boundary between arid Bereha and humid Weyna Dega. <b>Largest</b> zone.</li>
    <li><b>Bereha:</b> desert lowlands such as the <b>Danakil depression</b> (below sea level): strong wind, high temperature, low humidity, little cloud, <b>evapotranspiration &gt; rainfall</b>. Djibouti, most of Somalia and coastal Eritrea are Kolla and Bereha.</li>
  </ul>
  <div data-b="4" class="box trick">Top to bottom: <b>W-D-W-K-B</b> (Wurch, Dega, Weyna Dega, Kolla, Bereha). Higher = <b>cooler and wetter</b>; lower = <b>hotter and drier</b>. Area: Kolla (53) &gt; Weyna Dega (27) &gt; Dega (10) ≈ Bereha (9) &gt; Wurch (1).</div>
  <p data-b="5"><b>Figure 5.2 (traditional zones map):</b> drought-prone · humid lowland (reliable moisture) · other moisture-reliable (cereals) · moisture-reliable (enset, south-west) · pastoralist (east and south-east).</p>
</section>

<!-- 6 -->
<section id="c6" class="s3">
  <h2>6️⃣ Climate change: trends, causes, impacts, responses 🔥 <span class="badge">5.5</span></h2>
  <p data-b="1" class="sub">Climate change = a lasting change in the mean and/or variability of climate over decades or longer, from natural or human causes.</p>

  <h3 data-b="2">📈 Current trends in Ethiopia</h3>
  <ul data-b="3">
    <li>Ethiopia is <b>5th of 184</b> countries in drought risk. <b>12</b> extreme droughts from 1900 to 2010; <b>7</b> since 1980; most led to famine. The <b>2015–16</b> drought was worsened by a very strong <b>El Niño</b>.</li>
    <li><b>Temperature:</b> up <b>0.2 to 0.28°C per decade</b> over 40–50 years; about <b>+1.3°C (1960–2006)</b>; larger rise in drier NE and SE; variability highest in <b>July–September</b>; more hot days and nights; minimum temperature up <b>0.37 to 0.4°C per decade</b>.</li>
    <li><b>Rainfall:</b> national average fairly stable, but <b>variability rising</b>, predictability falling; spring and summer rain in the <b>south, south-west and south-east fell 15–20% (1975–2010)</b>.</li>
    <li>More frequent and severe <b>floods and droughts</b>; <b>desertification</b> in the lowlands is expanding.</li>
  </ul>

  <h3 data-b="4">🔍 Causes</h3>
  <table data-b="5">
    <tr><th>Natural</th><th>Human (anthropogenic)</th></tr>
    <tr><td><b>Orbital/tilt changes</b>: more tilt = warmer summers, colder winters<br><b>Energy budget</b>: Sun is 20–30% more intense than at its birth (4.5 billion years ago)<br><b>Volcanic eruptions</b>: gases, dust and ash raise reflectivity → <b>cooling</b></td><td>Warming of the last 50 years is mostly human-driven<br>CO₂ up from <b>280 to 400 ppm</b> in about 150 years<br>Sources: landfills, agriculture, ruminant digestion and manure, synthetic compounds, land clearing, industry</td></tr>
  </table>
  <p data-b="6"><b>Greenhouse gases:</b> water vapour, carbon dioxide, methane, nitrous oxide, CFCs. <b>Methane</b> is less abundant but far <b>more active</b> than CO₂.</p>

  <h3 data-b="7">⚠️ Consequences</h3>
  <ul data-b="8">
    <li><b>Health:</b> heat-related deaths, epidemics after floods and storms, displacement, <b>more malaria</b>.</li>
    <li><b>Water resources:</b> melting snow and glaciers → sea-level rise; more droughts and floods; lower water table; less run-off into rivers and lakes.</li>
    <li><b>Agriculture:</b> changed temperature and rainfall patterns hit production; livestock stress, less fodder quality and availability.</li>
    <li><b>Ecosystems:</b> warming may outpace species' ability to shift; some may disappear.</li>
    <li>Low-income countries are hit hardest because they have <b>limited capacity to cope</b>.</li>
  </ul>

  <h3 data-b="9">🛠️ Responses</h3>
  <table data-b="10">
    <tr><th>Response</th><th>Meaning</th><th>Examples</th></tr>
    <tr><td><b>Mitigation</b></td><td>reduce greenhouse gas emissions, or boost "sinks" (oceans, forests, soil)</td><td>energy efficiency · renewable energy (solar) · efficient transport (electric public transport, bicycles, shared cars)</td></tr>
    <tr><td><b>Adaptation</b></td><td>adjust to actual or expected climate; reduce vulnerability; use any opportunities (longer growing seasons)</td><td>flood defences · heatwave plans · water-permeable pavements · better water storage · landscape restoration and reforestation · diverse farming · evacuation and health plans</td></tr>
    <tr><td><b>Resilience</b></td><td>capacity to cope with and recover from extreme events</td><td>(the module names it but gives no detail)</td></tr>
  </table>
  <div data-b="11" class="box trick"><b>Mitigation = Make it less</b> (fewer emissions). <b>Adaptation = Adjust to it</b>. Resilience = <b>Rebound</b>.</div>
  <div data-b="12" class="box mid">⚠️ Figure 5.4 is the <b>global</b> temperature anomaly, not Ethiopia's. And the module does not explain "resilience" in detail, so the definition above is the standard meaning.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ "Check!" questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Differentiate between weather and climate.</b></p><p><b>Weather</b> is the <b>current, instantaneous</b> state of the atmosphere (temperature, pressure, humidity, wind, cloudiness, precipitation), and it happens in the <b>troposphere</b>. <b>Climate</b> is the state of the atmosphere over <b>long periods (decades or more)</b>: the composite of daily weather, including the extremes and variations around the average.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. Which control predominantly affects Ethiopian climate? How?</b></p><p><b>Altitude</b> (together with latitude). Ethiopia is near the equator, so it is hot in the lowlands, but the highlands are cooler because temperature falls about <b>6.5°C per 1,000 m</b>. This gives the five temperature zones (Bereha to Wurch). Rainfall is mainly controlled by the seasonal shift of the <b>ITCZ</b> and by topography.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Discuss the spatiotemporal distribution of temperature and rainfall.</b></p><p><b>Temperature:</b> over 30°C in the lowlands, below 10°C on the highest mountains (Bale); Afar has the highest maximum; daily range is large, annual range is small; hottest March to June, coolest November to February. <b>Rainfall:</b> controlled by the ITCZ. Summer (kiremt) rain covers most of the country via the Guinea monsoon and south-easterlies; autumn and spring rain falls on the south-east; winter rain only in Afar and the Red Sea escarpments. Four rainfall regions: summer, all-year, autumn-spring, winter.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Do we have dynamics in temperature and rainfall? Warming or cooling?</b></p><p><b>Warming.</b> Mean annual temperature has risen about <b>0.2 to 0.28°C per decade</b> (about <b>1.3°C</b> between 1960 and 2006), with more hot days and hot nights. National rainfall is fairly stable, but variability is rising and spring/summer rain in the south, south-west and south-east fell <b>15 to 20%</b> between 1975 and 2010.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. What causes climate change?</b></p><p><b>Natural:</b> changes in Earth's orbit and tilt, changes in the Sun's energy output, and volcanic eruptions. <b>Human (anthropogenic):</b> greenhouse gases (CO₂, methane, nitrous oxide, CFCs) from industry, fossil fuels, agriculture, livestock, landfills and land clearing. CO₂ rose from 280 to 400 ppm in about 150 years.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. How can we respond to the changing climate?</b></p><p>Three responses: <b>mitigation</b> (cut greenhouse gas emissions: energy efficiency, renewable energy like solar, efficient transport), <b>adaptation</b> (adjust to the changing climate: flood defences, water storage, reforestation, diverse farming, early warning and evacuation plans) and <b>resilience</b> (the ability to cope with and recover from extreme events).</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Lapse: dry 10 · normal 6.5 · wet 5 (°C/km)</div>
    <div class="box trick">Axis 66½° / 23½° · 21 Mar · 21 Jun · 23 Sep · 22 Dec</div>
    <div class="box trick">Mean temp: over 30°C lowlands → under 10°C high peaks</div>
    <div class="box trick">Hottest Mar–Jun · coolest Nov–Feb · Afar hottest · Bale coldest</div>
    <div class="box trick">ITCZ = NE trades + equatorial westerlies (low pressure)</div>
    <div class="box trick">Rain: summer 1,000+ mm wet · SW 1,400–2,200+ · SE under 500–1,000</div>
    <div class="box trick">Zones: Wurch 1% · Dega 10% · Weyna Dega 27% · Kolla 53% · Bereha 9%</div>
    <div class="box trick">Drought rank 5/184 · 12 droughts, 7 since 1980 · +1.3°C (1960–2006)</div>
    <div class="box trick">CO₂ 280 → 400 ppm · rain −15–20% in south (1975–2010)</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li><b>Weather</b> = short-term; <b>climate</b> = decades or more.</li>
    <li>Summer rain excludes <b>Afar</b> and the <b>south-east</b> lowlands. Winter rain is <b>only</b> Afar and the Red Sea coast.</li>
    <li>South-east lowlands: rain in <b>autumn and spring</b> (about 60% / 40%), not summer.</li>
    <li>Wurch limit: <b>3,200 m</b> (Table 5.2) or <b>3,300 m</b> (Table 1). Say which.</li>
    <li>Biggest zone is <b>Kolla</b>, not Weyna Dega (second).</li>
    <li>Ethiopian <b>average rainfall is stable</b> but <b>temperature is rising</b>; do not say both are changing the same way.</li>
    <li>Volcanic eruptions <b>cool</b>, greenhouse gases <b>warm</b>.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What is the difference between weather and climate in one line?</b></p><p>Weather = current state; climate = long-term (decades or more) state of the atmosphere.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Name the controls of weather and climate.</b></p><p>Latitude (angle of the Sun), land and water distribution, winds and air pressure, altitude and mountain barriers, ocean currents.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Give the three lapse rates in °C per 1,000 m.</b></p><p>Dry adiabatic 10; wet adiabatic about 5; environmental (normal) 6.5.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. What do the equinoxes and solstices mean, and when are they?</b></p><p>Equinox: day and night equal (21 March vernal, 23 September autumn). Solstice: longest or shortest day (21 June summer, 22 December winter).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. What forms the ITCZ?</b></p><p>The convergence of the Northeast Trade Winds and the Equatorial Westerlies, a low-pressure zone that follows the overhead sun.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Which winds bring summer rain to the highlands?</b></p><p>The Equatorial Westerlies (Guinea monsoon) and the south-easterlies.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Which areas get winter rain?</b></p><p>The Afar lowlands and the Red Sea coast and escarpments, from the northeasterlies.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Which rainfall region is wettest, and what is its rainfall?</b></p><p>The all-year rainfall region in the south-west, about 1,400 to over 2,200 mm.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Name the five traditional agro-ecological zones from coldest to hottest.</b></p><p>Wurch, Dega, Weyna Dega, Kolla, Bereha.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Which zone covers the biggest share of Ethiopia?</b></p><p>Kolla (about 53%); Weyna Dega is second (about 27%).</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Where is the highest mean maximum temperature recorded?</b></p><p>The Afar Depression.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Name two natural and two human causes of climate change.</b></p><p>Natural: orbital changes, volcanic eruptions (or solar output). Human: burning fossil fuels, deforestation and agriculture (greenhouse gases).</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Mitigation or adaptation: building flood defences?</b></p><p>Adaptation. Mitigation cuts emissions; adaptation adjusts to the effects.</p></div>
</section>

<footer>🍀 Controls, temperature, rainfall, five zones, and climate change: master these and you're ready. Go ace that exam! 🌦️🚀</footer>

</div>`
};
