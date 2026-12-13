window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["geography-ch7"] = {
  title: "Population of Ethiopia and the Horn",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Data</a><a href="#c2">2️⃣ Rates</a><a href="#c3">3️⃣ Migration</a><a href="#c4">4️⃣ Age &amp; Sex</a><a href="#c5">5️⃣ Distribution</a><a href="#c6">6️⃣ Social</a><a href="#c7">7️⃣ Urban</a><a href="#c8">8️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">Who lives in Ethiopia, how fast it grows, and where people live</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Data</b></td><td>census · sample survey · vital registration</td></tr>
    <tr><td><b>Dynamics</b></td><td>fertility, mortality, migration → growth about 2.6%</td></tr>
    <tr><td><b>Structure</b></td><td>young (broad-base pyramid), high dependency, sex ratio about 100</td></tr>
    <tr><td><b>Distribution</b></td><td>very uneven: dense highlands, sparse lowlands</td></tr>
    <tr><td><b>Social</b></td><td>education, health, about 80 languages</td></tr>
    <tr><td><b>Settlements</b></td><td>mostly rural; about 20% urban but growing about 5% a year</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>F-M-M</b> drives growth: <b>F</b>ertility + <b>M</b>ortality + <b>M</b>igration. In Ethiopia, F and M do the work (migration abroad is small).</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Population data: uses and sources <span class="badge">7.1 – 7.2</span></h2>
  <ul data-b="1">
    <li>Population geography studies <b>distribution, density, numbers, dynamics</b> (fertility, mortality, migration) and <b>characteristics</b> (age, sex, education, health).</li>
    <li><b>Uses:</b> plan schools, hospitals, roads, water, housing; voting districts; tax revenue; public programmes.</li>
  </ul>
  <table data-b="2">
    <tr><th>Source</th><th>What it is</th><th>Notes</th></tr>
    <tr><td><b>Census</b></td><td>total process of collecting, compiling and publishing data on <b>all persons</b> in a territory at a given time</td><td><b>Universality, periodicity</b> (every 10 or 5 years), <b>simultaneity</b>, <b>government sponsorship</b> (expensive)</td></tr>
    <tr><td><b>Sample survey</b></td><td>selected sample represents the whole</td><td>cheaper, faster, simple; but <b>sampling error</b> and coverage gaps</td></tr>
    <tr><td><b>Vital registration</b></td><td>continuous, permanent, compulsory, legal recording of births, deaths, marriages, divorces, adoptions</td><td>more precise; gives <b>time series</b></td></tr>
  </table>
  <table data-b="3">
    <tr><th>Census approach</th><th>Meaning</th></tr>
    <tr><td><b>De jure</b></td><td>count at <b>usual residence</b>; shows permanent population; good for planning</td></tr>
    <tr><td><b>De facto</b></td><td>count where <b>found</b> on census day; inflates holiday resorts</td></tr>
  </table>
  <p data-b="4"><b>Sources of error:</b> poor funding, untrained enumerators, suspicion and false statements (age, income), changing administrations, inaccessible areas, unclear terms (language, ethnicity, occupation).</p>
  <div data-b="5" class="box trick"><b>"UPS"</b> of census: <b>U</b>niversal, <b>P</b>eriodic, <b>S</b>imultaneous (and state-funded).</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Fertility and mortality 🔥 <span class="badge">7.3.1 – 7.3.2</span></h2>
  <ul data-b="1">
    <li>Population: <b>42.2 M (1984)</b> → <b>53.5 M (1994)</b> → <b>73.8 M (2007)</b> → about <b>112 M (2019)</b>. <b>2nd in Africa</b> after Nigeria, <b>12th in the world</b>. Growth about <b>2.6%</b> (2.9% in 1984). <b>80% rural</b>; about <b>65%</b> below 24 years.</li>
  </ul>
  <h3 data-b="2">📐 Demographic measures</h3>
  <table data-b="3">
    <tr><th>Measure</th><th>Meaning and formula</th></tr>
    <tr><td><b>Crude Birth Rate</b></td><td>live births per 1,000 population: CBR = (births ÷ mid-year population) × 1,000</td></tr>
    <tr><td><b>General Fertility Rate</b></td><td>live births per 1,000 women aged 15–49: GFR = (births ÷ women 15–49) × 1,000</td></tr>
    <tr><td><b>Total Fertility Rate</b></td><td>average children per woman if current age-specific rates stay unchanged. Uses 7 five-year groups (15–19 … 45–49): TFR = 5 × Σ(Bi ÷ Wi)</td></tr>
    <tr><td><b>Crude Death Rate</b></td><td>deaths per 1,000 population per year</td></tr>
    <tr><td><b>Infant Mortality Rate</b></td><td>infant (under 1) deaths per 1,000 live births. Large effect on CDR</td></tr>
    <tr><td><b>Maternal Mortality</b></td><td>deaths of mothers from pregnancy and birth complications per 100,000 live births</td></tr>
    <tr><td><b>Life expectancy at birth</b></td><td>average years a newborn is expected to live; summary of mortality</td></tr>
    <tr><td><b>Natural Rate of Increase</b></td><td>NRI = CBR − CDR (as %, i.e. divide by 10)</td></tr>
  </table>
  <div data-b="4" class="box mid">⚠️ The formulas were pictures in the module; the versions above are the standard definitions (TFR multiplies by 5 because each age group spans five years).</div>
  <h3 data-b="5">📈 Levels and trends</h3>
  <ul data-b="6">
    <li><b>Urban vs rural:</b> both rates lower in urban areas. Rural women have <b>5.2</b> children, urban <b>2.3</b>.</li>
    <li><b>TFR by region (2016):</b> lowest Addis Ababa <b>1.8</b>, Dire Dawa 3.1, Gambella 3.5, Amhara 3.7; above the average: Somali <b>7.2</b>, Afar 5.5, Oromia 5.4, Tigray 4.7.</li>
    <li><b>TFR trend:</b> 7.52 (1984) → 6.74 (1994) → about <b>4.6</b> now.</li>
    <li><b>IMR:</b> 97 (2000) → 48 (2016). Before 2000 almost every region exceeded 100; by 2011 all were under 100 except Benishangul-Gumuz. Lower in Addis, Somali, Gambella; higher in Benishangul, SNNPR, Tigray.</li>
    <li><b>Life expectancy:</b> about 36.7 (1960s) → <b>62.6</b> (2016); <b>female 65.4</b>, male 61.2. Lowest: Benishangul-Gumuz 47, SNNPR 49. Addis is highest (better health access).</li>
  </ul>
  <table data-b="7" class="tt">
    <tr><th>Country</th><th>CBR</th><th>CDR</th><th>IMR</th><th>Life exp.</th></tr>
    <tr><td>Ethiopia</td><td>36.5</td><td>7</td><td>49.6</td><td>62.6</td></tr>
    <tr><td>Kenya</td><td>23.9</td><td>6</td><td>37.1</td><td>64.3</td></tr>
    <tr><td>Somalia</td><td>36.6</td><td>11</td><td>94</td><td>52.8</td></tr>
    <tr><td>Eritrea</td><td>29.6</td><td>7</td><td>45</td><td>65.2</td></tr>
    <tr><td>Djibouti</td><td>23.4</td><td>8</td><td>45.8</td><td>63.6</td></tr>
  </table>
  <p data-b="8">Extremes (PRB 2017): highest CBR Angola/Niger 44.2; lowest Monaco 6.6. Highest CDR Lesotho 15.0; lowest Qatar 1.5. Highest IMR Afghanistan 110, Somalia 94; lowest Monaco 1.8. Longest life Monaco 89.4, Japan 85.3; shortest Chad 50.6.</p>
  <ul data-b="9">
    <li>Ethiopia's CBR, CDR and IMR are about <b>5.5, 4.7 and 27.5 times</b> the world's lowest values. Highest life expectancy is about <b>27 years</b> longer than ours.</li>
    <li>The gap between developing and developed countries is <b>smaller for death rates</b> than for birth rates because medical services improved.</li>
  </ul>
  <h3 data-b="10">👶 Why birth rates stay high</h3>
  <ul data-b="11">
    <li>little family planning and population education · low status of women · early marriage · children seen as assets · high infant and child mortality (replacement) · perhaps religious influence.</li>
  </ul>
  <h3 data-b="12">⚠️ Consequences of rapid growth (with a slow economy)</h3>
  <ul data-b="13">
    <li>low per-capita GNP · unemployment and underemployment · social ills (destitution, begging, theft, prostitution) · inflation · shortage of farmland and food · overcrowded services, slums · deforestation, soil erosion, biodiversity loss, pollution.</li>
  </ul>
  <div data-b="14" class="box mid">⚠️ <b>Module conflicts:</b> IMR for 2016 is given as <b>48</b> (trend sentence), <b>54</b> (national, with 48 urban and 62 rural), and <b>49.6</b> (Table 7.1, PRB 2017). The text also says Ethiopia has the lowest life expectancy of the neighbours, yet Somalia (52.8) is lower. Use the table and say which source if asked.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Migration <span class="badge">7.3.3</span></h2>
  <p data-b="1"><b>Migration</b> = permanent or semi-permanent change of residence between clearly defined geographic units.</p>
  <p data-b="2"><b>Effects:</b> more urbanization · rural-urban links · changes spatial distribution · affects fertility, mortality, age and sex structure · economic efficiency · can cause or reflect inequality · spreads culture and diversity · strengthens national unity.</p>
  <h3 data-b="3">🏠 Internal migration</h3>
  <ul data-b="4">
    <li>Accelerated in the early 20th century (urban growth, Italian occupation). <b>16.6%</b> of the population were migrants (2007 census); among the highest in Africa.</li>
    <li><b>Low during the Derg because of:</b> 1976/77 <b>land to the tiller</b> · urban dwellers' and peasant associations (kebele/PA membership) · 1975 <b>urban land nationalization</b> and housing shortage · urban unemployment and falling incomes · conscription of idle city youth.</li>
    <li><b>Current barriers:</b> ethnic politics and administrative barriers, rural land access tied to residence in one's kebele/PA, high cost of distant migration.</li>
    <li><b>Push factors:</b> youth landlessness, drought and unreliable rain in the highlands, land degradation and lower carrying capacity.</li>
  </ul>
  <h3 data-b="5">🌍 International migration</h3>
  <ul data-b="6">
    <li>Accelerated after the <b>1974 revolution</b>: political conflict, persecution, famine, the <b>Eritrean independence struggle (1961–1991)</b> and the <b>Red Terror (1976–79)</b>.</li>
    <li>Diaspora about <b>4 million</b>, one of Africa's largest: Middle East, USA, Canada, Europe, Sudan, Kenya, South Africa, Botswana.</li>
    <li><b>Causes:</b> lack of jobs and livelihoods, rural underemployment, insecurity, fragile Horn location and <b>5,328 km</b> border, broker networks, misinformation and false promises, success stories, family and peer pressure, culture of migration, demand for cheap labour abroad.</li>
    <li>Ethiopia is a country of <b>origin, transit and destination</b>. Three routes: <b>northern</b> (Sudan, Chad, Egypt, Libya → Mediterranean/Europe), <b>eastern</b> (Somalia, Djibouti → Yemen → Middle East; 60–70% irregular), <b>southern</b> (Kenya, Tanzania → South Africa). Bole airport is an air-route hub.</li>
    <li><b>ILO (2016) source areas:</b> Dessie (Wollo), Shashemene (W. Arsi, Bale), Jimma (Kaffa, Wollega, Illubabor), Mekelle/Tigray (Alamata, Kobo, Raya...).</li>
    <li><b>Destination:</b> hosts the <b>2nd largest refugee population in Africa</b> (about <b>1 million</b>, UNHCR 2019) from South Sudan, Somalia, Eritrea and Sudan.</li>
  </ul>
  <div data-b="7" class="box trick"><b>Push</b> = pushes you out (landlessness, drought, no jobs). <b>Pull</b> = draws you in (jobs, services, brokers' promises). Derg = migration <b>brakes</b>.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Age and sex structure <span class="badge">7.4</span></h2>
  <table data-b="1" class="tt">
    <tr><th>Year</th><th>0–14 %</th><th>15–64 %</th><th>65+ %</th><th>Youth dep.</th><th>Old age idx</th><th>Total dep.</th></tr>
    <tr><td>1984</td><td>49.8</td><td>50.2</td><td>3.4</td><td>107.8</td><td>16.2</td><td>124.0</td></tr>
    <tr><td>1994</td><td>45.4</td><td>51.4</td><td>3.2</td><td>92.0</td><td>10.7</td><td>102.7</td></tr>
    <tr><td>2007</td><td>45.0</td><td>51.9</td><td>3.2</td><td>86.7</td><td>6.1</td><td>92.8</td></tr>
  </table>
  <ul data-b="2">
    <li>Groups: 0–14 <b>young</b>, 15–64 <b>working</b>, 65+ <b>old</b>. About half are young; <b>median age about 17</b>.</li>
    <li>Developed countries: working-age about 60%+, old age about 10%+.</li>
    <li><b>Age dependency ratio</b> = (P0–14 + P65+) ÷ P15–64 × 100 (youth part and old part computed separately). <b>Old age index</b> = P65+ ÷ P15–64 × 100.</li>
    <li>2015: total dependency <b>82.1</b>, youth dependency <b>75.8</b>.</li>
    <li><b>Population pyramid:</b> five-year groups, males left, females right. Ethiopia's has a <b>very broad base</b> that thins quickly: high fertility, high mortality.</li>
  </ul>
  <div data-b="3" class="box mid">⚠️ <b>Table 7.2 problems:</b> the 1984 row sums to 103.4% and its ratios don't match the percentages. The 1994 old-age figure (10.7) should be about 6.2 from 3.2 ÷ 51.4. The text says "youth dependency about 93 and old about 6" for 2007, but 92.8 is the <b>total</b> (youth is 86.7). Quote the table values and mention the total of 92.8.</div>
  <h3 data-b="4">🏗️ Effects of heavy youth dependency</h3>
  <ul data-b="5">
    <li>heavy burden on workers · most household budget goes to food, little saving or investment · scarce resources diverted to schools, hospitals, medicine · need for more jobs as babies grow · more women entering ages 15–49 keeps fertility high → <b>low capital formation</b>.</li>
  </ul>
  <h3 data-b="6">♀♂ Sex structure</h3>
  <p data-b="7"><b>Sex ratio</b> = (males ÷ females) × 100.</p>
  <table data-b="8" class="tt">
    <tr><th>Year</th><th>National</th><th>Rural</th><th>Urban</th><th>Addis</th></tr>
    <tr><td>1984</td><td>99.4</td><td>100.9</td><td>86.8</td><td>90.2</td></tr>
    <tr><td>1994</td><td>101.3</td><td>102.6</td><td>93.3</td><td>94</td></tr>
    <tr><td>2015</td><td>99.96</td><td colspan="3">—</td></tr>
  </table>
  <ul data-b="9">
    <li>Lower in urban areas (<b>female in-migration</b> to towns). Males exceed females in <b>Afar, Somali, Gambella</b>; Addis has many more females.</li>
    <li>By age: male births exceed female (high ratio at young ages), but male mortality is higher, so the ratio falls <b>below 100 in the twenties and thirties</b>.</li>
  </ul>
  <div data-b="10" class="box trick">Sex ratio: <b>high in babies, low in adults, lowest in cities</b>. Dependency: <b>(young + old) ÷ workers</b>.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Population distribution and density 🔥 <span class="badge">7.5</span></h2>
  <p data-b="1"><b>Distribution</b> = arrangement of people over space. Very uneven; caused by physical and human factors.</p>
  <h3 data-b="2">📏 Three density measures</h3>
  <table data-b="3">
    <tr><th>Measure</th><th>Formula</th><th>Ethiopia facts</th></tr>
    <tr><td><b>Crude density</b></td><td>total population ÷ total area</td><td>40.74/km² (1990) → 52 (1998) → over 100 now. Hides internal variation</td></tr>
    <tr><td><b>Physiological density</b></td><td>total population ÷ <b>arable</b> land</td><td>61.8/km² (1998); very low vs Japan 1,732, Egypt 1,575, Netherlands 1,220</td></tr>
    <tr><td><b>Agricultural (rural) density</b></td><td>agricultural population ÷ <b>cultivated</b> land</td><td><b>Most meaningful</b> measure of pressure on land. Highest: Somali, Afar, Gambella (little suitable land); high in SNNPR. Lowest: Benishangul 3.8, Amhara 5, Oromia 5.6, Tigray 5.9</td></tr>
  </table>
  <div data-b="4" class="box trick">Agricultural density is higher where <b>cultivated land %</b> and <b>urban population %</b> are both low.</div>
  <table data-b="5" class="tt">
    <tr><th>Region (2015)</th><th>Density /km²</th><th>Region</th><th>Density /km²</th></tr>
    <tr><td>Addis Ababa</td><td>6,210</td><td>Tigray</td><td>61.9</td></tr>
    <tr><td>Harari</td><td>716</td><td>Afar</td><td>23.9</td></tr>
    <tr><td>Dire Dawa</td><td>282</td><td>Benishangul-G.</td><td>19.8</td></tr>
    <tr><td>SNNPR</td><td>173.3</td><td>Somali</td><td>19.5</td></tr>
    <tr><td>Amhara</td><td>131.9</td><td>Gambella</td><td>13.7</td></tr>
    <tr><td>Oromia</td><td>118.4</td><td>Ethiopia (90.1 M)</td><td>84.7</td></tr>
  </table>
  <ul data-b="6">
    <li>Zones above 300/km²: <b>Gedeo, Sidama, Kambata, Guraghe, Wolayta, Hadiya</b>. Below 20: <b>Kamashi, Metekel</b>. Weredas above 500: Wanago, Damot Gale, Aleta Wendo, Yirga Chefe, Sodo Zuria, etc.; below 10: Guba, Gog, Vaso, Dolo Bay, Liben.</li>
    <li>"<b>The lower the administrative unit, the greater the variation in density.</b>"</li>
  </ul>
  <h3 data-b="7">🌄 Physical factors</h3>
  <ul data-b="8">
    <li><b>Climate:</b> highlands (high rain, moderate temperature) dense; lowlands (hot, low irregular rain, malaria, yellow fever) sparse. <b>Slope and ruggedness</b> limit settlement. <b>Fertile volcanic highland soils</b> attract people. Unlike the Nile, Indus, Huang He valleys, Ethiopian river valleys are <b>narrow, steep and disease-infested</b>: sparse (but may attract people with irrigation and health progress).</li>
  </ul>
  <table data-b="9" class="tt">
    <tr><th>Altitude (m)</th><th>% area</th><th>% population</th></tr>
    <tr><td>&gt;2,600</td><td>5.8</td><td>10.4</td></tr>
    <tr><td>1,800–2,600</td><td>31.8</td><td>67.1</td></tr>
    <tr><td>1,400–1,800</td><td>28.1</td><td>11.5</td></tr>
    <tr><td>1,000–1,400</td><td>13.4</td><td>8.2</td></tr>
    <tr><td>&lt;1,000</td><td>21.5</td><td>2.8</td></tr>
  </table>
  <p data-b="10">Above <b>1,800 m</b>: <b>77.5%</b> of people on <b>37.6%</b> of land. Above <b>1,400 m</b>: <b>89%</b> of people on <b>65.7%</b> of land.</p>
  <h3 data-b="11">👥 Human factors</h3>
  <ul data-b="12">
    <li><b>Historical movements:</b> southward movement of Tigre, Amhara, Agew, Guraghe from the <b>7th century</b> (after Axum) + <b>Oromo northward</b> movement in the <b>16th–17th centuries</b> → dense central highlands.</li>
    <li><b>Economic activity:</b> pastoralism = very low densities; cultivation higher; cereal north = moderate; <b>enset and coffee</b> south-central = very high density. Commercial farms (Awash), cities, industry and roads redistribute people.</li>
  </ul>
  <div data-b="13" class="box mid">⚠️ The module's arable land for physiological density is <b>969,680 km²</b>, nearly the whole country (the total area is about 1.1 million km²), which looks too large. Use the module value, but know that it is an odd figure. Table 7.4 area percentages add to 100.6, not 100.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Education, health and languages <span class="badge">7.6</span></h2>
  <h3 data-b="1">📚 Education (2016 data)</h3>
  <ul data-b="2">
    <li><b>34,867</b> primary schools; <b>GER 108.7%</b> (grades 1–8; over 100% because under- and over-age pupils enrol). Lowest: Afar <b>66%</b>, Dire Dawa <b>70%</b>. Over 140%: Gambella and Addis.</li>
    <li>Student-section ratio <b>55</b>; pupil-teacher ratio <b>46</b> (highest in Somali, then Oromia, SNNP; lowest Addis).</li>
    <li><b>3,156</b> secondary schools; secondary GER <b>29.04%</b> (Addis <b>82.27%</b>). Lowest in Afar and Somali. Females exceed males in Tigray, Amhara, Addis.</li>
    <li>Public universities: <b>2 → 45</b> since the early 1990s.</li>
  </ul>
  <h3 data-b="3">🏥 Health</h3>
  <ul data-b="4">
    <li>Heavy disease burden, mostly <b>preventable communicable diseases</b> and nutritional disorders.</li>
    <li><b>Root causes:</b> (1) unsafe water (rivers, lakes), (2) <b>malnutrition</b> (about half of under-5s malnourished, stunted or wasted), (3) harmful beliefs and practices (circumcision, early marriage, low value of girls), (4) poor service coverage (<b>under 50%</b>, urban bias).</li>
    <li><b>Killers (about ¾ of deaths):</b> perinatal-maternal conditions, acute respiratory infection, malaria, child malnutrition, diarrhoea, AIDS, TB.</li>
    <li><b>Workforce:</b> per 1,000: 0.04 doctors, 0.43 nurses, 0.05 midwives (1 doctor for 26,943 people). Amhara, Somali, SNNP have over 10,000 people per hospital. Strategies: <b>health extension workers</b>, midwives, family planning.</li>
  </ul>
  <h3 data-b="5">🗣️ Languages</h3>
  <ul data-b="6">
    <li>About <b>80 languages</b>. 2007 census: <b>Afan Oromo 33.8%</b>, <b>Amharic 29.3%</b>, Somali 6.2, Tigrigna 5.9, Sidamigna 4.0, Wolaytigna 2.2, Guragigna 2.0, Afarigna 1.7, Hadiyigna 1.7, Gamogna 1.5.</li>
  </ul>
  <table data-b="7">
    <tr><th>Super-family</th><th>Family</th><th>Where / examples</th></tr>
    <tr><td rowspan="3"><b>Afro-Asiatic</b> (most languages)</td><td><b>Cushitic</b> (most speakers, widest coverage)</td><td>central, south, east, north-east: Afar, Oromia, Somali. Oromigna, Somaligna, Sidamigna, Afarigna, Kembatigna, Hadiyigna, Gedeogna</td></tr>
    <tr><td><b>Semitic</b></td><td>north, central, east: Tigray, Amhara, Harari, northern SNNPR. Amarigna, Tigrigna, Guragigna, Siltigna, Aderigna, Argobigna</td></tr>
    <tr><td><b>Omotic</b></td><td>south-central and south-west, between southern Rift lakes and Omo River: Wolaitigna, Gamogna, Kullogna, Kefigna, Kontigna</td></tr>
    <tr><td><b>Nilo-Saharan</b></td><td>—</td><td>western lowlands along Sudan border, Gambella and Benishangul-Gumuz; small speaker numbers (often under 500,000): Kunama, Berta (Bejigna), Gumuz, Mao, Nuer, Anuak</td></tr>
  </table>
  <div data-b="8" class="box trick">Language families: <b>C-S-O under Afro-Asiatic</b> (Cushitic, Semitic, Omotic) + <b>N</b>ilo-Saharan. Cushitic = biggest, Semitic = north, Omotic = south-west, Nilo-Saharan = western border.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Settlements and urbanization 🔥 <span class="badge">7.7</span></h2>
  <h3 data-b="1">🏘️ Types</h3>
  <table data-b="2">
    <tr><th>Type</th><th>Key points</th></tr>
    <tr><td><b>Rural, mobile (temporary)</b></td><td>pastoralists of the hot, dry Rift lowlands and peripheries; move for water and pasture; hard to provide fixed services (water, schools, clinics, electricity); settling them is a <b>generational</b> change in livelihood and values</td></tr>
    <tr><td><b>Rural, permanent: dispersed</b></td><td>homesteads far apart, individual land tenure, near own farms (highlands)</td></tr>
    <tr><td><b>Rural, permanent: clustered</b></td><td>many homesteads together: defence, service threshold; e.g. Derg's <b>villagization</b></td></tr>
    <tr><td><b>Urban</b></td><td>non-agricultural activities dominate; high density</td></tr>
  </table>
  <h3 data-b="3">🏙️ Urbanization</h3>
  <ul data-b="4">
    <li><b>Urbanization</b> = rise in the percentage of people living in towns; a change from agriculture to town pursuits.</li>
    <li><b>Ethiopian urban criteria:</b> ≥ <b>2,000</b> people · <b>two-thirds</b> non-agricultural · <b>chartered municipality</b> · social services and amenities.</li>
  </ul>
  <table data-b="5" class="tt">
    <tr><th>Year</th><th>Urban settlements</th><th>% urban</th></tr>
    <tr><td>1984</td><td>322</td><td>10.23</td></tr>
    <tr><td>1994</td><td>539</td><td>12.8</td></tr>
    <tr><td>2007</td><td>927</td><td>—</td></tr>
    <tr><td>2015</td><td>—</td><td>about 20 (→ 37 by 2035)</td></tr>
  </table>
  <h3 data-b="6">📜 History</h3>
  <ul data-b="7">
    <li>Early towns never exceeded about 6,000 people; main centres: <b>Axum, Lalibela, Gondar</b>; rulers used mobile military camps.</li>
    <li><b>Addis Ababa</b> founded by <b>Menelik II</b> (late 19th c.). Permanence due to: <b>eucalyptus</b> (firewood), wells and reservoirs, modern schools, hospitals, hotels, post, banks; radiating roads, the <b>Franco-Ethiopian railway (1917)</b>; Italian occupation (industry, roads).</li>
    <li>Today the <b>diplomatic capital of Africa</b>: AU and UN Economic Commission for Africa headquarters.</li>
  </ul>
  <h3 data-b="8">🔒 Why so low ("vast urban desert")</h3>
  <ul data-b="9">
    <li>self-sufficient farming · low industrialization · rugged terrain · centuries of warfare and moving capitals · jobs and housing shortages · late-1970s and 1980s instability.</li>
  </ul>
  <h3 data-b="10">🚀 Drivers of today's fast growth (about 5% a year, mostly migration)</h3>
  <ul data-b="11">
    <li>Addis Ababa as centre · Ethio-Djibouti railway towns · Italian-era roads · all-weather roads from Addis · decentralization and administrative status · closeness to cities and corridors · dense highland population · commercial farms, mines, agro-industries, mega projects · airports, highways, dry ports · universities · tourism · border trade towns.</li>
  </ul>
  <h3 data-b="12">🗺️ Hierarchy of urban centres</h3>
  <table data-b="13">
    <tr><th>Level</th><th>Clusters</th></tr>
    <tr><td><b>Metropolitan</b></td><td>Addis Ababa + surrounding towns; Adama + surrounding towns</td></tr>
    <tr><td><b>Secondary</b></td><td>Lake Tana (Bahir Dar, Gondar, Debre Tabor, Debre Markos) · South Rift (Hawassa-Shashemene-Dila; Hosana-Sodo-Arba Minch) · Eastern (Dire Dawa, Harar, Jigjiga) · Mekelle (Mekelle, Adigrat, Shire, Axum) · Dessie-Kombolcha · Jimma (Jimma, Agaro, Mizan, Tepi, Gambella)</td></tr>
    <tr><td><b>Tertiary</b></td><td>Nekemte (Nekemte, Dembidolo, Gimbi, Metu, Assosa) · Gode-Kebri Dahar oasis network · Semera-Mille-Asaita oasis network</td></tr>
  </table>
  <ul data-b="14">
    <li><b>Primate city:</b> Addis Ababa: 1.4 M (1984) → 2.2 M (1995) → 2.7 M (2007), about <b>29%</b> of urban people; over 4 M today.</li>
  </ul>
  <h3 data-b="15">📊 Growth rates of towns</h3>
  <table data-b="16">
    <tr><th>Category</th><th>Meaning</th><th>Examples</th></tr>
    <tr><td><b>Declining</b></td><td>out-migration &gt; natural increase</td><td>Axum, Goba, Maichew</td></tr>
    <tr><td><b>Slow-growing</b></td><td>growth below natural increase</td><td>Holeta, Harar, Gore</td></tr>
    <tr><td><b>Fast-growing</b></td><td>growth above natural increase (industry, services, admin status)</td><td>(zonal or regional capitals)</td></tr>
  </table>
  <p data-b="17"><b>Challenges if unmanaged:</b> unemployment, housing shortage and informal settlements, weak infrastructure and services, poverty and social distress.</p>
  <div data-b="18" class="box trick">Urban story: <b>few towns → Addis (Menelik, eucalyptus, railway) → war and politics slowed → now 5% a year growth</b>.</div>
</section>

<!-- 8 -->
<section id="c8" class="s4">
  <h2>8️⃣ "Check!", activity and review questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. How do countries get reliable population data?</b></p><p>Through three sources: <b>census</b> (complete count at a set time), <b>sample surveys</b> (cheaper, faster, with sampling error) and <b>vital registration</b> (continuous legal recording of births, deaths, marriages, divorces). Quality depends on funding, trained enumerators, public trust and checking and adjusting errors.</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. What are the challenges and opportunities of a young and growing population?</b></p><p><b>Challenges:</b> heavy youth dependency, low savings and investment, pressure on schools, health and jobs, more women entering childbearing age, land and environmental pressure. <b>Opportunities:</b> a large future working-age labour force and market, if jobs, education and health are provided (the dependency ratio is falling: 124 in 1984 to 92.8 in 2007).</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. Why is Ethiopia the least urbanized but rapidly urbanizing country?</b></p><p><b>Low base:</b> self-sufficient agriculture, little industry, rugged terrain, centuries of warfare and moving capitals, housing and job shortages, instability. <b>Rapid now:</b> urban population grows about 5% a year, driven by migration, Addis Ababa and the railway, roads, decentralization, new industries, farms, universities and tourism. Urban share about 20% (2015), projected 37% by 2035.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Discuss the factors that explain the unevenness of population distribution.</b></p><p><b>Physical:</b> climate (rainfall, temperature), soil, vegetation, slope and drainage, with altitude as the key link; highlands (1,800–2,600 m) hold about 67% of people, lowlands are hot, dry, disease-prone. <b>Human:</b> historical movements (southward 7th century, Oromo northward 16th–17th), economic activity (pastoralism vs enset/coffee vs cereals), commercial farms, urban and industrial growth, transport.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. Who are the users of population data?</b></p><p>Planners, administrators, businesspeople, researchers, academics and politicians: for schools, hospitals, roads, water, housing, voting boundaries, tax estimates and public programmes.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. Why do some people give false age and income data?</b></p><p>Suspicion and ignorance of censuses (fear of tax or conscription), age-misreporting by people without birth records, and income concealment; plus poor enumerator training and unclear terms.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>7. What is special about the major emigration source areas?</b></p><p>Areas such as Dessie/Wollo, Shashemene, Jimma and Mekelle/Tigray have high population pressure, limited jobs, land shortage or recurrent drought, established broker networks, success stories of earlier migrants, and a developed "culture of migration".</p></div>
  <div data-b="8" class="qa"><p class="q"><b>8. What are the consequences of illegal cross-border migration?</b></p><p><b>On migrants:</b> trafficking, abuse, detention, death en route, debt. <b>On families:</b> lost investments, separation, grief. <b>On the country:</b> loss of young labour, brain and skill drain, border-control burden, reputation; although remittances help.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>9. What measures can reduce illegal migration and promote safe migration?</b></p><p>Create jobs and livelihoods for youth, awareness campaigns, regulate and punish brokers and traffickers, expand legal labour migration agreements, protect migrants abroad, and improve border management and rural development.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>10. What makes services difficult for temporary (mobile) settlements? Government strategies?</b></p><p>Schools, clinics, water and electricity are fixed, but pastoralists keep moving for water and pasture. Strategies: gradual voluntary settlement, mobile services, water development and irrigation, with community and NGO participation (it can take generations).</p></div>
  <div data-b="11" class="qa"><p class="q"><b>11. What were the problems of the Dergue's villagization?</b></p><p>Forced resettlement into clustered villages (for defence and service provision) disrupted farming, caused long distances to fields, food and income loss, social resistance and environmental strain.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>12. Why does Ethiopia remain among the least urbanized countries?</b></p><p>Agricultural self-sufficiency, low industrialization, rugged terrain that hampers transport, warfare and mobile capitals, housing and job shortages, and political instability; urban share was 10.23% in 1984 and about 20% today.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>13. Discuss the major problems of urban centres in Ethiopia.</b></p><p>Unemployment and underemployment, housing shortages and informal settlements, weak infrastructure and services (water, sanitation, transport), poverty and social distress, and the primate-city imbalance (Addis Ababa).</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Census: 1984 42.2 M · 1994 53.5 M · 2007 73.8 M · 2019 about 112 M</div>
    <div class="box trick">Growth 2.6% · 80% rural · 65% under 24 · median age about 17</div>
    <div class="box trick">TFR 7.52 → 6.74 → 4.6 · rural 5.2 · urban 2.3</div>
    <div class="box trick">Life exp. 62.6 · F 65.4 · M 61.2 · IMR 97 → 48</div>
    <div class="box trick">Dependency 124 → 102.7 → 92.8 → 82.1 (2015)</div>
    <div class="box trick">Sex ratio 99.4 · 101.3 · 99.96</div>
    <div class="box trick">Above 1,800 m: 77.5% of people on 37.6% of land</div>
    <div class="box trick">Region density: Addis 6,210 · SNNPR 173 · Gambella 13.7</div>
    <div class="box trick">Urban: 10.23% → 12.8% → about 20% → 37% (2035) · 5% a year</div>
    <div class="box trick">Oromo 33.8% · Amharic 29.3% · about 80 languages</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li><b>Dejure</b> = usual residence; <b>defacto</b> = where found.</li>
    <li>NRI = CBR − CDR, shown as a <b>percentage</b> (not per 1,000).</li>
    <li>Total dependency <b>92.8</b> (2007) is not the youth ratio (86.7).</li>
    <li>Sex ratio is <b>males per 100 females</b>, lower in towns.</li>
    <li>Crude density hides variation; <b>agricultural density</b> is the best pressure measure.</li>
    <li>Lowlands are sparse; valleys of Ethiopian rivers are <b>not</b> densely settled (unlike the Nile).</li>
    <li>Primary GER can exceed 100%; secondary GER is only about 29%.</li>
    <li>Ethiopia: country of <b>origin, transit and destination</b> of migrants.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Name the three sources of population data.</b></p><p>Census, sample survey, vital registration.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Dejure vs defacto census?</b></p><p>Dejure counts people at their usual residence; defacto counts them where they are found on census day.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Give the formula for natural rate of increase.</b></p><p>NRI = (CBR − CDR), expressed as a percentage (divide per-1000 difference by 10).</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. What are the two main determinants of Ethiopia's population growth?</b></p><p>Fertility and mortality (international migration is insignificant).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Give Ethiopia's census populations.</b></p><p>42.2 M (1984), 53.5 M (1994), 73.8 M (2007); about 112 M in 2019.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. How did TFR change?</b></p><p>7.52 (1984) → 6.74 (1994) → about 4.6 now. Rural 5.2, urban 2.3.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Which region has the lowest and highest TFR (2016)?</b></p><p>Lowest Addis Ababa (1.8); highest Somali (7.2).</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Life expectancy trend?</b></p><p>About 36.7 years (1960s) → 62.6 (2016); females 65.4, males 61.2.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. What is the total dependency ratio formula?</b></p><p>(Pop 0–14 + Pop 65+) ÷ Pop 15–64 × 100.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. What is the sex ratio formula and the national value in 2015?</b></p><p>Males ÷ females × 100; 99.96.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. What density is the most meaningful for pressure on land?</b></p><p>Agricultural density.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Name three densest zones and the region with the highest density.</b></p><p>Gedeo, Sidama, Kambata, Guraghe, Wolayta, Hadiya; SNNPR (173/km²) among regional states (excluding urban ones).</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. What share of people live above 1,800 m, on what share of land?</b></p><p>77.5% of people on 37.6% of the area.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Which languages have the biggest shares?</b></p><p>Afan Oromo 33.8% and Amharic 29.3%.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Name the criteria for an urban centre.</b></p><p>At least 2,000 people, two-thirds non-agricultural workers, chartered municipality, social services and amenities.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. What growth rate and projection does urban population have?</b></p><p>About 5% a year; 20% (2015) to 37% by 2035.</p></div>
</section>

<footer>🍀 Data, rates, structure, distribution, services and cities: master these and you're ready. Go ace that exam! 👥🚀</footer>

</div>`
};
