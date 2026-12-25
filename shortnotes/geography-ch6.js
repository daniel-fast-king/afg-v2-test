window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["geography-ch6"] = {
  title: "Soils, Natural Vegetation and Wildlife Resources of Ethiopia and the Horn",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Soil Basics</a><a href="#c2">2️⃣ Soil Types</a><a href="#c3">3️⃣ Degradation</a><a href="#c4">4️⃣ Vegetation</a><a href="#c5">5️⃣ Veg Threats</a><a href="#c6">6️⃣ Wildlife</a><a href="#c7">7️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">Soil → plants → animals: each depends on the one before</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Soils</b></td><td>formed by parent rock, climate, relief, organisms, time · 6 major groups</td></tr>
    <tr><td><b>Degradation</b></td><td>physical · biological · chemical → control with biological + physical measures</td></tr>
    <tr><td><b>Vegetation</b></td><td>5 belts set by altitude, temperature and rain</td></tr>
    <tr><td><b>Threats</b></td><td>forest cover fell from about 40%: clearing, charcoal, overgrazing</td></tr>
    <tr><td><b>Wildlife</b></td><td>high endemism · 21 national parks · many pressures</td></tr>
  </table>
  <div data-b="3" class="box trick">Climate + rock make <b>soil</b>; climate + soil make <b>vegetation</b>; vegetation + habitat shelter <b>wildlife</b>. Damage one link and the next one suffers.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Soil basics <span class="badge">6.1 – 6.2.1</span></h2>
  <ul data-b="1">
    <li><b>Soil</b> = mineral particles + organic matter + living organisms in dynamic balance. Composition: <b>weathered minerals 45%</b> · <b>organic matter 5%</b> · <b>air 20–30%</b> · <b>water 20–30%</b>.</li>
    <li>Soil formation takes <b>thousands of years</b>. It depends on <b>parent material, climate, topography, living organisms and time</b>.</li>
    <li>Ethiopia's soils are mostly from <b>crystalline, volcanic and Mesozoic sedimentary</b> rocks (plus long-deposited sediments).</li>
  </ul>
  <div data-b="2" class="box trick"><b>"P-C-T-O-T"</b>: <b>P</b>arent rock, <b>C</b>limate, <b>T</b>opography, <b>O</b>rganisms, <b>T</b>ime.</div>
  <h3 data-b="3">🪨 Weathering (breaks rock into soil material)</h3>
  <table data-b="4">
    <tr><th>Type</th><th>How</th></tr>
    <tr><td><b>Mechanical (physical)</b></td><td>rock breaks without changing composition: heating/cooling stress, ice expansion, abrasion by water or wind-borne debris</td></tr>
    <tr><td><b>Biological</b></td><td>plant roots exert pressure; microbes alter rock minerals</td></tr>
    <tr><td><b>Chemical</b></td><td>changes the chemistry: hydrolysis, oxidation, reduction, hydration, carbonation, solution</td></tr>
  </table>
  <p data-b="5">Soil minerals usually match the parent rock, except <b>alluvial</b> soils, which are transported by running water.</p>
  <h3 data-b="6">🔬 Soil properties</h3>
  <ul data-b="7">
    <li><b>Physical:</b> texture, structure, porosity (control air and water movement).</li>
    <li><b>Chemical:</b> mineral availability, electrical conductivity, pH (affect biological activity and nutrients).</li>
  </ul>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Major soil types of Ethiopia 🔥 <span class="badge">6.2.2</span></h2>
  <p data-b="1" class="sub">FAO: <b>18</b> soil associations; <b>11</b> cover <b>87.4%</b> of the land. Six major groups:</p>
  <table data-b="2">
    <tr><th>Soil</th><th>Features</th><th>Where</th></tr>
    <tr><td><b>1a. Nitosols</b></td><td>gentle slopes; trap volcanics, ash; strongly weathered but <b>productive</b>; high rain → <b>leaching</b> removes K, Ca, leaves <b>iron and aluminium</b> → <b>reddish-brown</b>; formerly forest</td><td>Wellega, Kaffa, Illubabor, southern, central, eastern highlands</td></tr>
    <tr><td><b>1b. Acrisols</b></td><td>among the most <b>infertile</b> tropical soils; degrade quickly; low resilience; lost base nutrients</td><td>pockets of SW highlands with nitosols</td></tr>
    <tr><td><b>2. Vertisols</b></td><td>heavy clay; <b>swell when wet, crack when dry</b>; hard to manage (easily degraded) but <b>very high natural fertility</b>; from basalt, trachyte, alluvium</td><td>NW, central, SE highlands: Gojjam, Shewa, Arsi, Bale, central Hararghe</td></tr>
    <tr><td><b>3. Lithosols, Cambisols, Regosols</b></td><td>steep, rugged land; little soil formation; <b>young, shallow, coarse</b>; low water holding; <b>low rainfall</b>; limited farming, used for <b>grazing</b></td><td>central highlands, Rift escarpments, W Hararghe; Regosols and Lithosols also Danakil and E Ogaden</td></tr>
    <tr><td><b>4. Xerosols, Yermosols, Solonchaks</b></td><td><b>desert / dry steppe</b>; high salt, low organic matter and nitrogen; rich in phosphorus and potash; <b>fertile if irrigated</b>. Xerosols: wind erosion. Yermosols: even drier. <b>Solonchaks: saline</b> (high evaporation; bad irrigation can create them)</td><td>Xerosols: Ogaden, NE escarpments. Yermosols and Solonchaks: Ogaden and Afar plains (salty plains of Afar)</td></tr>
    <tr><td><b>5. Fluvisols</b></td><td>flat land, <b>recent alluvium</b> (river, lake, sea); fertility <b>renewed by new deposits</b>; near rivers and groundwater → <b>large-scale irrigation</b></td><td>lower Omo, Awash, Abay; Akobo and Baro plains; Rift lakes region</td></tr>
    <tr><td><b>6. Luvisols</b></td><td>areas with alternating <b>wet and dry seasons</b>; good nutrients, among the <b>best tropical agricultural soils</b>; avoided if stony (steep) or waterlogged (flat)</td><td>Lake Tana area; parts of N, central, E highlands; southern lowlands</td></tr>
  </table>
  <div data-b="3" class="box trick">Quick image: <b>N</b>itosols = red highland · <b>V</b>ertisols = sticky cracking clay · <b>L</b>ithosols = stony slopes · <b>X</b>erosols = desert · <b>F</b>luvisols = river deposits · <b>L</b>uvisols = best wet-dry farmland.</div>
  <div data-b="4" class="box mid">⚠️ The module spells it "Solanchaks" in one place and "Solonchaks" in others (correct: <b>Solonchaks</b>). Also, section numbers 6.2.2 and 6.3.2 each appear twice in the module (second ones are soil degradation and vegetation conservation).</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Soil degradation and conservation <span class="badge">6.2.2 – 6.2.3</span></h2>
  <p data-b="1"><b>Soil degradation</b> = decline in soil condition that lowers the ecosystem's ability to provide goods and services (physical, chemical and biological deterioration). It reduces productivity and also affects climate (water, energy, carbon and nitrogen cycles).</p>
  <table data-b="2">
    <tr><th>Type</th><th>What it means</th></tr>
    <tr><td><b>Physical</b></td><td><b>Compaction</b> (fewer pores, more runoff) · <b>Erosion</b> (3 phases: <b>detachment → transport → deposition</b>; raindrop impact weakens soil)</td></tr>
    <tr><td><b>Biological</b></td><td>less organic matter, less biomass carbon, less soil fauna; <b>worse in the tropics</b> (high temperatures); also from chemical overuse and pollutants</td></tr>
    <tr><td><b>Chemical</b></td><td><b>nutrient depletion</b>, cation leaching (lower pH and base saturation), toxic build-up, imbalance</td></tr>
  </table>
  <ul data-b="3">
    <li>Ethiopia loses an estimated <b>42 tons per hectare per year</b> to erosion.</li>
  </ul>
  <h3 data-b="4">🔍 Causes</h3>
  <table data-b="5">
    <tr><th>Natural</th><th>Human-induced</th></tr>
    <tr><td>steep slopes · frequent floods · storms and strong winds · high-intensity rain · drought in dry areas</td><td>deforestation and overexploiting vegetation · overgrazing · indiscriminate agrochemicals · no soil conservation · over-extraction of groundwater</td></tr>
  </table>
  <h3 data-b="6">🛡️ Erosion control</h3>
  <p data-b="7">Erosion is natural and <b>cannot be prevented</b>, only reduced to a <b>soil loss tolerance</b> level (the aim is maximum sustainable production without unacceptable damage).</p>
  <table data-b="8">
    <tr><th>Biological measures</th><th>Physical measures</th></tr>
    <tr><td>vegetative strips · plantation · reforestation<br>→ stop splash erosion, slow runoff, roughen the surface, raise infiltration</td><td>terracing · check dams · gabions · trenches · contour ploughing · soil bunds<br>→ control the movement of water and wind over the soil</td></tr>
  </table>
  <div data-b="9" class="box trick"><b>Plants protect from above (biological); structures block from below (physical).</b></div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Natural vegetation: the five regions 🔥 <span class="badge">6.3.1 – 6.3.2</span></h2>
  <ul data-b="1">
    <li><b>Natural vegetation</b> = plant cover with little or no human interference; a good <b>indicator of climate</b>. In Ethiopia it is controlled mainly by <b>elevation (temperature) and rainfall</b>.</li>
    <li>Lowlands: hot and dry → <b>xeromorphic</b> plants. Highlands up to about <b>3,000 m</b>: cooler, with forests where moist. Above 3,000 m: growth limited by cold.</li>
    <li>About <b>6,000</b> species of higher plants, <b>10% endemic</b>.</li>
    <li>Uses: shelter, food, fuel, pasture, industrial raw material, timber, medicine, home of wildlife, climate moderation, erosion control.</li>
  </ul>
  <table data-b="2">
    <tr><th>Region</th><th>Altitude / rain</th><th>Key features</th></tr>
    <tr><td><b>1. Afro-alpine and sub-afro-alpine</b></td><td>3,200–4,620 m; 800–1,500 mm (sleet, snow); about <b>1.3%</b> of Ethiopia</td><td>Largest in Africa. Temperatures at or below 0°C; shallow, eroded soils. <b>Afro-alpine</b> (higher): tussock grass, scrub, moss, lichen; <b>Lobelia rhynchopetalum (giberra)</b>. <b>Sub-afro-alpine</b> (about 3,300–4,000 m): woodland degraded to scrub, wet grassland; <b>Erica arborea (asta)</b>. Examples: Bale and Semien.</td></tr>
    <tr><td><b>2. Forest</b></td><td>450–3,500 m (humid parts); 200–2,200 mm</td><td><b>Highland forests:</b> Hagenia abyssinica (kosso), Juniperus procera (tid), Arundinaria alpina (kerkha), Podocarpus falcatus (zigba), Aningeria adolfi-friedericii (keraro), Olea africana (weyra). <b>Lowland forests:</b> Baphia. <b>Riverine (gallery):</b> along lower river courses (Awash, Wabishebelle, Ghenale); Ficus sur (sholla), acacias.</td></tr>
    <tr><td><b>3. Woodland savannah</b></td><td>250–2,300 m; 200–1,400 mm</td><td>Xeromorphic traits (leaf shedding in the dry season); shrublands and bushlands in between. Three types: <b>juniper</b>, <b>acacia</b>, <b>mixed deciduous</b> woodlands.</td></tr>
    <tr><td><b>4. Steppe</b></td><td>100–1,400 m; 100–550 mm; growing period up to 2 months</td><td>Arid; alkaline and saline soils; <b>xerophytes</b>: short shrubs, tufted grasses, acacias; trees mostly along watercourses.</td></tr>
    <tr><td><b>5. Semi-desert</b></td><td>about 130 m below sea level to 600 m; 50–300 mm; growing period at most 1 month</td><td>Hottest, driest; alkaline and saline soils; xerophytes; acacia and palms where soil is moist.</td></tr>
  </table>
  <table data-b="3" class="tt">
    <tr><th>Woodland type</th><th>Altitude (m)</th><th>Rain (mm)</th><th>Growing months</th><th>Species</th></tr>
    <tr><td>Juniper woodland</td><td>1,350–2,200</td><td>500–900</td><td>4–8</td><td>Juniperus procera</td></tr>
    <tr><td>Acacia woodland</td><td>250–2,300</td><td>200–1,000</td><td>1–9</td><td>Acacia etbaica (grar), A. mellifera (konter)</td></tr>
    <tr><td>Mixed deciduous</td><td>300–1,300</td><td>800–1,400</td><td>5–12</td><td>mixed trees</td></tr>
  </table>
  <div data-b="4" class="box trick">High → low: <b>A-F-W-S-S</b> (Afro-alpine, Forest, Woodland savannah, Steppe, Semi-desert). Going down: <b>warmer and drier</b> (except forests where moist).</div>
  <div data-b="5" class="box mid">⚠️ The module has some overlaps and oddities: Afro-alpine is given as 3,200–4,620 m in one line and 4,000–4,620 m in another (sub-afro-alpine 3,300–4,000), and juniper forest height is printed as "3–45 m". Forest and woodland altitudes also overlap. Learn the table values and note the overlap.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Vegetation degradation and conservation <span class="badge">6.3.3</span></h2>
  <ul data-b="1">
    <li>A century ago forests covered about <b>40%</b> of Ethiopia. Rapid population growth led to overexploitation.</li>
  </ul>
  <table data-b="2">
    <tr><th>Causes of loss</th><th>Conservation approaches</th></tr>
    <tr><td>clearing for cultivation · timber exploitation · charcoal and fuelwood · coffee and tea expansion · overgrazing · settlement and construction</td><td><b>Protection:</b> sanctuaries, national parks, community conservation areas<br><b>Sustainable forest management:</b> sustainable harvest for income<br><b>Restoration / rehabilitation:</b> help degraded forest recover composition, structure and function</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>Protect it, Use it wisely, Repair it</b> = protection, sustainable management, restoration.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Wildlife resources <span class="badge">6.4</span></h2>
  <h3 data-b="1">🦒 Diversity and endemism</h3>
  <table data-b="2" class="tt">
    <tr><th>Group</th><th>Species</th><th>Endemic</th></tr>
    <tr><td>Birds</td><td>about 860</td><td>16 (+2 genera)</td></tr>
    <tr><td>Mammals</td><td>279</td><td>31 (+6 genera)</td></tr>
    <tr><td>Reptiles</td><td>201</td><td>14</td></tr>
    <tr><td>Amphibians</td><td>23</td><td>23 (as printed)</td></tr>
    <tr><td>Freshwater fish</td><td>150</td><td>6</td></tr>
  </table>
  <ul data-b="3">
    <li><b>Mammals needing urgent action:</b> Walia ibex (<i>Capra walie</i>), gelada baboon, mountain nyala, Ethiopian wolf (<i>Canis simensis</i>), Starck's hare.</li>
    <li>Wildlife is concentrated in the <b>southern and western</b> parts.</li>
  </ul>
  <table data-b="4">
    <tr><th>Five groups of wild animals</th><th>Examples</th></tr>
    <tr><td>1. Common wild animals</td><td>hyenas, jackals</td></tr>
    <tr><td>2. Game (lowland) animals</td><td>herbivores: giraffes, wild asses, zebras · carnivores: lions, leopards, cheetahs</td></tr>
    <tr><td>3. Tree animals (arboreals)</td><td>monkeys, baboons</td></tr>
    <tr><td>4. Birds of the Rift Valley lakes</td><td>flamingos, pelicans, etc.</td></tr>
    <tr><td>5. Rare animals</td><td>gelada and Semien fox (highlands), Walia ibex (Semien), nyala (Arsi-Bale)</td></tr>
  </table>
  <div data-b="5" class="box mid">⚠️ The module lists <b>23 amphibian species with 23 endemic</b>, which would mean every one is endemic; it is probably a typo, but quote the module in an exam.</div>
  <h3 data-b="6">🏞️ Importance and protected areas</h3>
  <ul data-b="7">
    <li><b>Value:</b> science and education, recreation, tourism income, domestication potential, ecological balance.</li>
    <li>About <b>100,000 km²</b> protected: <b>21 national parks</b>, 2 sanctuaries, 3 wildlife reserves, 6 community conservation areas, 2 rescue centres, 22 controlled hunting areas, 2 botanical gardens, 3 biosphere reserves.</li>
  </ul>
  <table data-b="8" class="tt">
    <tr><th>#</th><th>Park</th><th>Region</th><th>Year</th><th>km²</th></tr>
    <tr><td>1</td><td>Kafta Shiraro</td><td>Tigray</td><td>1999</td><td>5000</td></tr>
    <tr><td>2</td><td>Semien Mountains</td><td>Amhara</td><td>1959</td><td>412</td></tr>
    <tr><td>3</td><td>Alatish</td><td>Amhara</td><td>—</td><td>—</td></tr>
    <tr><td>4</td><td>Blue Nile River Millennium</td><td>Amhara</td><td>2008</td><td>4729</td></tr>
    <tr><td>5</td><td>Borena Saynt</td><td>Amhara</td><td>2008</td><td>4325</td></tr>
    <tr><td>6</td><td>Yangudi-Rassa</td><td>Afar</td><td>1969</td><td>4731</td></tr>
    <tr><td>7</td><td>Awash</td><td>Oromia, Afar</td><td>1958</td><td>756</td></tr>
    <tr><td>8</td><td>Dati Wolel</td><td>Oromia</td><td>2010</td><td>1031</td></tr>
    <tr><td>9</td><td>Bale Mountains</td><td>Oromia</td><td>1962</td><td>2200</td></tr>
    <tr><td>10</td><td>Yabello</td><td>Oromia</td><td>1978</td><td>1500</td></tr>
    <tr><td>11</td><td>Abijata-Shalla</td><td>Oromia</td><td>1963</td><td>887</td></tr>
    <tr><td>12</td><td>Arsi Mountains</td><td>Oromia</td><td>2012</td><td>—</td></tr>
    <tr><td>13</td><td>Geralle</td><td>Somali</td><td>1998</td><td>3558</td></tr>
    <tr><td>14</td><td>Gambella</td><td>Gambella</td><td>1966</td><td>4650</td></tr>
    <tr><td>15</td><td>Nechsar</td><td>SNNPR</td><td>1966</td><td>514</td></tr>
    <tr><td>16</td><td>Omo</td><td>SNNPR</td><td>1959</td><td>3566</td></tr>
    <tr><td>17</td><td>Mago</td><td>SNNPR</td><td>1974</td><td>1947</td></tr>
    <tr><td>18</td><td>Maze</td><td>SNNPR</td><td>1997</td><td>202</td></tr>
    <tr><td>19</td><td>Gibe Sheleko</td><td>SNNPR</td><td>2001</td><td>248</td></tr>
    <tr><td>20</td><td>Loka Abaya</td><td>SNNPR</td><td>2001</td><td>500</td></tr>
    <tr><td>21</td><td>Chebera Churchura</td><td>SNNPR</td><td>1997</td><td>1190</td></tr>
  </table>
  <ul data-b="9">
    <li><b>Abijata-Shalla:</b> bird sanctuary (flamingos, pelicans).</li>
    <li><b>Omo, Mago, Gambella:</b> hippos and crocodiles.</li>
    <li><b>Semien and Bale:</b> Walia ibex, Semien fox, gelada, nyala.</li>
  </ul>
  <div data-b="10" class="box trick">Oldest in the table: <b>Awash (1958)</b>, then <b>Semien and Omo (1959)</b>. Biggest listed: <b>Kafta Shiraro (5,000 km²)</b>. Smallest: <b>Maze (202 km²)</b>.</div>
  <div data-b="11" class="box mid">⚠️ Alatish and Arsi Mountains have no area listed, and the map note says four parks are not shown. The module spells "Kafeta", "Geraille" and "Chabera" in different places; I used the table's spelling with common corrections.</div>
  <h3 data-b="12">⚠️ Challenges of conservation</h3>
  <ul data-b="13">
    <li>limited awareness · human settlement in protected areas · resource conflict · overgrazing (fodder and wood) · illegal wildlife trade · excessive hunting · tourism pressure · mining and construction-material extraction · forest fire.</li>
  </ul>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ "Check!" questions: model answers</h2>
  <div data-b="1" class="qa"><p class="q"><b>1. Discuss the major soil types of Ethiopia.</b></p><p>FAO identified 18 soil associations (11 cover 87.4% of the land). Six major groups: <b>Nitosols and Acrisols</b> (red, leached highland soils; Nitosols productive, Acrisols infertile; Wellega, Kaffa, Illubabor); <b>Vertisols</b> (heavy swelling clays, very fertile but hard to manage; Gojjam, Shewa, Arsi, Bale); <b>Lithosols, Cambisols and Regosols</b> (young, shallow, stony soils of steep slopes; grazing); <b>Xerosols, Yermosols and Solonchaks</b> (desert and saline soils of Ogaden and Afar); <b>Fluvisols</b> (fertile river-deposit soils, good for irrigation); <b>Luvisols</b> (good tropical agricultural soils of wet-dry areas, e.g. around Lake Tana).</p></div>
  <div data-b="2" class="qa"><p class="q"><b>2. What are the three types of soil degradation?</b></p><p><b>Physical</b> (compaction and erosion), <b>biological</b> (loss of organic matter, biomass carbon and soil fauna) and <b>chemical</b> (nutrient depletion, leaching and lower pH, toxic build-up).</p></div>
  <div data-b="3" class="qa"><p class="q"><b>3. What are the mechanisms of controlling soil erosion?</b></p><p><b>Biological:</b> vegetative strips, plantation, reforestation (protect from splash, slow runoff, raise infiltration). <b>Physical:</b> terracing, check dams, gabions, trenches, contour ploughing, soil bunds (control the movement of water and wind). Erosion cannot be stopped, only reduced to an acceptable soil-loss tolerance.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>4. Discuss the five groups of natural vegetation in Ethiopia.</b></p><p>Classified by altitude: <b>Afro-alpine and sub-afro-alpine</b> (above about 3,200 m; tussock grass, scrub, Lobelia and Erica), <b>forest</b> (highland and lowland, including riverine), <b>woodland savannah</b> (juniper, acacia and mixed deciduous woodlands), <b>steppe</b> (100–1,400 m, 100–550 mm rain) and <b>semi-desert</b> (below sea level to 600 m, 50–300 mm rain), where xerophytes dominate.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>5. Discuss the vegetation and wildlife degradation.</b></p><p><b>Vegetation:</b> forests fell from about 40% of land a century ago because of clearing for farming, timber, charcoal and fuelwood, coffee and tea expansion, overgrazing, and settlement growth. <b>Wildlife:</b> limited awareness, settlement in protected areas, resource conflict, overgrazing, illegal trade, excessive hunting, tourism pressure, mining and extraction, and forest fires.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>6. What are protected areas? Identify the major ones in Ethiopia.</b></p><p>Protected areas are areas designated and managed for conserving biodiversity: <b>national parks, sanctuaries, reserves, community conservation areas</b> and similar. Ethiopia has 21 national parks (e.g. Semien Mountains, Bale Mountains, Awash, Omo, Mago, Nechisar, Gambella, Abijata-Shalla, Yabello), 2 wildlife sanctuaries, 3 reserves, 6 community conservation areas, 22 controlled hunting areas, 2 botanical gardens and 3 biosphere reserves, covering nearly 100,000 km².</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Soil: minerals 45 · organic 5 · air 20–30 · water 20–30</div>
    <div class="box trick">FAO: 18 associations; 11 cover 87.4%</div>
    <div class="box trick">Erosion: 42 t/ha/yr · phases: detach, transport, deposit</div>
    <div class="box trick">Forest cover: about 40% a century ago</div>
    <div class="box trick">6,000 plant species · 10% endemic</div>
    <div class="box trick">Afro-alpine: 1.3% of land · 3,200–4,620 m</div>
    <div class="box trick">Steppe 100–550 mm · semi-desert 50–300 mm</div>
    <div class="box trick">Mammals 279 (31 endemic) · birds about 860 · reptiles 201 · fish 150</div>
    <div class="box trick">21 national parks · about 100,000 km² protected</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li><b>Nitosols</b> are productive; <b>Acrisols</b> are infertile. Both are highland, high-rain soils.</li>
    <li><b>Vertisols</b> are very fertile but hard to manage (swell and crack).</li>
    <li><b>Fluvisols</b> (river deposits) vs <b>Luvisols</b> (wet-dry areas): different soils.</li>
    <li>Erosion <b>cannot be prevented</b>, only reduced to a tolerance level.</li>
    <li>Biological degradation is <b>worse in the tropics</b>.</li>
    <li>Lobelia (giberra) = Afro-alpine; Erica (asta) = sub-afro-alpine.</li>
    <li>Riverine forests count as <b>lowland</b> forests.</li>
    <li>Wildlife concentrations are in the <b>south and west</b>.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What does soil consist of (by percentage)?</b></p><p>Weathered minerals 45%, organic matter 5%, air 20–30%, water 20–30%.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Name the five factors of soil formation.</b></p><p>Parent material, climate, topography, living organisms, time.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Name the three types of weathering.</b></p><p>Mechanical (physical), biological, chemical.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Which soil is reddish-brown because of iron oxides and is highly productive?</b></p><p>Nitosols.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Which soil swells when wet and cracks when dry?</b></p><p>Vertisols.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Which soils are best for intensive, irrigated farming because deposition renews fertility?</b></p><p>Fluvisols.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Which soils of Afar are saline?</b></p><p>Solonchaks.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. What are the three phases of soil erosion?</b></p><p>Detachment, transportation, deposition.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. How much soil is eroded per hectare each year on average in Ethiopia?</b></p><p>About 42 tons.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Give two biological and two physical erosion control measures.</b></p><p>Biological: reforestation, vegetative strips. Physical: terracing, check dams, gabions, soil bunds.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. What are the five vegetation regions?</b></p><p>Afro-alpine/sub-afro-alpine, forest, woodland savannah, steppe, semi-desert.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Which species dominate the Afro-alpine and sub-afro-alpine?</b></p><p>Lobelia rhynchopetalum (giberra) and Erica arborea (asta).</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. How many mammal species does Ethiopia have, and how many are endemic?</b></p><p>279 mammal species, 31 endemic.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Name three mammals needing urgent conservation.</b></p><p>Walia ibex, gelada baboon, mountain nyala (also Ethiopian wolf, Starck's hare).</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Which national parks protect the Walia ibex and Semien fox?</b></p><p>Semien Mountains and Bale Mountains National Parks.</p></div>
</section>

<footer>🍀 Six soil groups, five vegetation belts, and a wildlife rich in endemics: master these and you're ready. Go ace that exam! 🌱🦁</footer>

</div>`
};
