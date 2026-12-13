window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["physics-ch7"] = {
  title: "Cross-Cutting Applications of Physics",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Why Physics</a><a href="#c2">2️⃣ Soil &amp; Agro</a><a href="#c3">3️⃣ Motor, Generator</a><a href="#c4">4️⃣ Radiation</a><a href="#c5">5️⃣ Medical Imaging</a><a href="#c6">6️⃣ Radiocarbon</a><a href="#c7">7️⃣ Earth &amp; Space</a><a href="#c8">8️⃣ Energy Sources</a><a href="#c9">❓ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">Physics shows up in farms, factories, hospitals, museums, space and power stations</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>7.1 Agro physics</b></td><td>soil = 3 phases (solid 50%, liquid 25%, gas 25%) · density · porosity · moisture · energy balance</td></tr>
    <tr><td><b>7.2 Industry</b></td><td>motor: electrical → mechanical · generator: mechanical → electrical (induction)</td></tr>
    <tr><td><b>7.3 Health</b></td><td>ionizing vs non-ionizing radiation · time, distance, shielding · X-ray, CT, MRI, ultrasound</td></tr>
    <tr><td><b>7.3 (2nd) Archaeology</b></td><td>radiocarbon dating · half-life 5730 y · N/N<sub>0</sub> = e<sup>−λt</sup></td></tr>
    <tr><td><b>7.4 Earth and space</b></td><td>seismometer · satellites · radio, TV · radio wave bands</td></tr>
    <tr><td><b>7.5 Power</b></td><td>fossil · nuclear · solar · wind · geothermal · ocean · hydropower</td></tr>
  </table>
  <div data-b="3" class="box trick">Chapter story: <b>one set of physics laws</b> (mechanics, heat, EM, nuclear, optics) is the engine behind <b>every</b> technology in this chapter.</div>
  <div data-b="4" class="box mid">ℹ️ The module numbers two sections "7.3" (Health, then Archaeology). This note keeps the module's numbers and marks the second one "7.3 (2nd)".</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Why study physics? Physics in science and technology <span class="badge">Intro</span></h2>
  <ul data-b="1">
    <li>Physics is the most <b>fundamental</b> science. It is the modern form of <b>natural philosophy</b>, from which most other sciences arose. It gives the knowledge that drives future technology, and trains the people who use it.</li>
    <li>It studies the natural world from <b>empty space, time, light, energy, particles and atoms</b> up to <b>stars, galaxies and the universe</b>.</li>
  </ul>
  <table data-b="2">
    <tr><th>Branch</th><th>Technology it gave us</th></tr>
    <tr><td><b>Newtonian mechanics</b></td><td>Industrial revolution, engineered machines, automation, simulation</td></tr>
    <tr><td><b>Thermodynamics</b></td><td>Steam engines, railroads, steamboats</td></tr>
    <tr><td><b>Electricity and magnetism</b></td><td>Power distribution, motors, generators, lights, telegraph, electronics, precise instruments</td></tr>
    <tr><td><b>Quantum mechanics</b></td><td>Lasers, atomic clocks, chemistry</td></tr>
    <tr><td><b>Nuclear science</b></td><td>Atomic energy, medical diagnosis and treatment, nuclear power plants, <b>NMR</b> (uses the magnetic property of the nucleus to study molecules)</td></tr>
    <tr><td><b>Condensed matter</b></td><td>Transistors, integrated circuits, computers, liquid crystals (LCDs), polymers, superconductors</td></tr>
    <tr><td><b>Optics</b></td><td>Rainbow, mirage, twinkling stars; lenses, mirrors, fibre optics (communication), lasers, gratings; microscope, telescope, camera</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>M</b>ake <b>T</b>he <b>E</b>ngine <b>Q</b>uietly <b>N</b>ow, <b>C</b>aptain, <b>O</b>nward: <b>M</b>echanics, <b>T</b>hermo, <b>E</b>&amp;M, <b>Q</b>uantum, <b>N</b>uclear, <b>C</b>ondensed matter, <b>O</b>ptics.</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Physics in agriculture and environment <span class="badge">7.1</span></h2>
  <ul data-b="1">
    <li><b>Agro physics:</b> the branch of natural science that applies physics to <b>agriculture and the environment</b>. It helps limit hazards to soils, plants, agricultural products and foods (soil physical degradation, gas emission from soils, crop losses).</li>
    <li><b>Soil:</b> the uppermost layer of the Earth's crust; the interface between the lithosphere and the atmosphere, interacting with the biosphere and hydrosphere. Most living things derive from it directly or indirectly.</li>
    <li><b>Soil physics:</b> study of soil physical <b>properties</b> (texture, structure, water retention) and <b>processes</b> (aeration, diffusion), and how the soil components and phases interact with each other and the environment.</li>
  </ul>
  <h3 data-b="2">🧱 Three phases of soil (optimal for upland plants)</h3>
  <table data-b="3" class="tt">
    <tr><th>Phase</th><th>Share of volume</th></tr>
    <tr><td>Solid (inorganic + organic)</td><td>about <b>50%</b></td></tr>
    <tr><td>Liquid (water)</td><td>about <b>25%</b></td></tr>
    <tr><td>Gas (air)</td><td>about <b>25%</b></td></tr>
  </table>
  <ul data-b="4">
    <li><b>Myth:</b> adding fertilizer or water alone sustains productivity. Expensive inputs are <b>wasted</b> if soil physical properties are below the critical level. Good physical quality also improves chemical and biological quality.</li>
    <li>Key properties for sustainability: texture, structure, water retention and transmission, <b>heat capacity</b>, <b>thermal conductivity</b>, soil strength.</li>
    <li>Soil physics supports four goals (Fig. 7.2): preserve the resource base (topsoil, fresh water, nutrient pools); restore soils and ecosystems; improve resource use efficiency (water, nutrients, energy); raise production by easing soil and weather constraints.</li>
  </ul>
  <h3 data-b="5">⚖️ Density, porosity, moisture</h3>
  <table data-b="6">
    <tr><th>Property</th><th>Meaning</th><th>Four ways to express it</th></tr>
    <tr><td><b>Soil density</b></td><td>mass ÷ volume of a <b>dry</b> sample; g/cm<sup>3</sup> or kg/m<sup>3</sup></td><td>particle density, bulk density, relative density (specific gravity), dry specific volume</td></tr>
    <tr><td><b>Soil porosity</b></td><td>relative volume of <b>voids (pores)</b>; fraction or % of total volume (or of solids volume)</td><td>total porosity, air-filled porosity, void ratio, air ratio</td></tr>
    <tr><td><b>Soil moisture</b></td><td>water held in the soil (not free water)</td><td>gravimetric content, volumetric content, liquid ratio, degree of saturation</td></tr>
  </table>
  <div data-b="7" class="box mid">📘 <b>Standard formulas (not given in the module):</b> bulk density ρ<sub>b</sub> = M<sub>solids</sub>/V<sub>total</sub> · particle density ρ<sub>p</sub> = M<sub>solids</sub>/V<sub>solids</sub> · total porosity = 1 − ρ<sub>b</sub>/ρ<sub>p</sub> · gravimetric θ<sub>m</sub> = M<sub>water</sub>/M<sub>dry soil</sub> · volumetric θ<sub>v</sub> = V<sub>water</sub>/V<sub>total</sub> = θ<sub>m</sub>ρ<sub>b</sub>/ρ<sub>w</sub>.</div>
  <div data-b="8" class="box ok"><b>Example (standard):</b> ρ<sub>b</sub> = 1.3 g/cm<sup>3</sup>, ρ<sub>p</sub> = 2.65 g/cm<sup>3</sup> → porosity = 1 − 1.3/2.65 = 0.51 = <b>51%</b>. A wet sample of 120 g dries to 100 g: θ<sub>m</sub> = 20/100 = <b>0.20 (20%)</b>; θ<sub>v</sub> = 0.20 × 1.3 = <b>0.26</b>.</div>
  <h3 data-b="9">☀️ Surface energy balance</h3>
  <ul data-b="10"><li>For a very thin active soil layer, energy storage is neglected, so the fluxes sum to zero:</li></ul>
  <div data-b="11" class="box b2 big"><b>0 = R<sub>n</sub> + G + LE + H</b> &nbsp;(W m<sup>−2</sup>)</div>
  <table data-b="12">
    <tr><th>Symbol</th><th>Meaning</th></tr>
    <tr><td>R<sub>n</sub></td><td>net radiation</td></tr>
    <tr><td>G</td><td>soil heat flux</td></tr>
    <tr><td>LE</td><td>latent heat flux (evaporation) = evaporative flux E × latent heat of vaporization λ</td></tr>
    <tr><td>H</td><td>sensible heat flux</td></tr>
  </table>
  <ul data-b="13">
    <li>All terms are positive when the flux is <b>toward the surface</b> (the module's sign convention).</li>
    <li>Used to estimate <b>evapotranspiration</b>, evaporation from bare soil, spring soil heating (seed germination timing) and residue decomposition rate.</li>
  </ul>
  <h3 data-b="14">💧 Soil moisture characteristics</h3>
  <ul data-b="15"><li>The fundamental relationship between <b>moisture content</b> and <b>soil-matric potential</b>. It depends on <b>structure</b>: total porosity and pore size distribution. Change the structure or pore sizes and the curve changes.</li></ul>
  <div data-b="16" class="box trick"><b>50 · 25 · 25</b>: Solid · Water · Air. Good soil is half solid, half pores, and the pores are shared between water and air.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Physics in industry: motor and generator <span class="badge">7.2</span></h2>
  <table data-b="1">
    <tr><th></th><th>Electric motor</th><th>Generator</th></tr>
    <tr><td><b>Energy change</b></td><td><b>electrical → mechanical</b></td><td><b>mechanical → electrical</b></td></tr>
    <tr><td><b>Principle</b></td><td>a current-carrying conductor in a magnetic field feels a force</td><td>electromagnetic (magnetic) induction: a conductor cutting magnetic flux gets a voltage</td></tr>
    <tr><td><b>Needs</b></td><td>current through a coil in a magnetic field</td><td>motion of a conductor (or field) so flux lines are cut</td></tr>
  </table>
  <h3 data-b="2">⚙️ DC motor</h3>
  <ul data-b="3">
    <li>A mechanical workhorse; its <b>speed and direction</b> are easy to control, so it suits <b>winches, cranes, missile launchers</b>.</li>
    <li><b>Principle:</b> a current-carrying conductor placed <b>perpendicular to the flux lines</b> tends to move <b>perpendicular to the flux lines</b>. There is a definite relation between the directions of field, current and motion.</li>
  </ul>
  <h3 data-b="4">🔋 Generator</h3>
  <ul data-b="5"><li>Whenever a conductor moves so that it <b>cuts magnetic flux lines</b>, a voltage is generated in it.</li></ul>
  <table data-b="6">
    <tr><th>Amount of voltage depends on</th><th>Polarity depends on</th></tr>
    <tr><td>1) strength of the magnetic field<br>2) angle at which the conductor cuts the field<br>3) speed of the conductor<br>4) length of conductor in the field</td><td>direction of the flux lines and direction of motion of the conductor</td></tr>
  </table>
  <div data-b="7" class="box ok"><b>Link to chapter 6:</b> the generator is Faraday's law at work: emf = −NΔΦ/Δt. More turns, a stronger field or faster motion gives a bigger emf.</div>
  <div data-b="8" class="box trick"><b>Motor = Moves</b> (current in, motion out). <b>Generator = Gives electricity</b> (motion in, current out). Exact opposites.</div>
  <div data-b="9" class="box mid">📘 Standard extra: direction rules are <b>Fleming's left-hand rule</b> for a motor and <b>right-hand rule</b> for a generator (not in the module).</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Radiation and its effects <span class="badge">7.3</span></h2>
  <ul data-b="1">
    <li><b>Radiation:</b> energy given off by matter as <b>rays or high-speed particles</b>; transmission of energy through space. It is natural (present since before the planet formed) or artificial (medical X-rays, microwave ovens). It can be <b>beneficial or harmful</b>, so some sources are regulated.</li>
    <li><b>Electromagnetic:</b> visible light, infrared, ultraviolet, X-rays, gamma rays. <b>Particulate:</b> electrons, positrons, protons, neutrons.</li>
  </ul>
  <table data-b="2">
    <tr><th></th><th>Non-ionizing</th><th>Ionizing</th></tr>
    <tr><td><b>Energy</b></td><td>lower</td><td>higher; enough to make <b>ions</b> in matter</td></tr>
    <tr><td><b>Wavelength / frequency</b></td><td>longer / lower</td><td>shorter / higher</td></tr>
    <tr><td><b>Examples</b></td><td>radio, TV, microwaves, MRI radio waves, heat</td><td>X-rays, gamma rays, cosmic rays, alpha and beta particles</td></tr>
  </table>
  <table data-b="3">
    <tr><th>Ionizing type</th><th>What it is</th><th>How it ionizes</th></tr>
    <tr><td><b>Directly</b></td><td>fast <b>charged</b> particles (e<sup>−</sup>, e<sup>+</sup>, p<sup>+</sup>, α, ions)</td><td>deposit energy through many small Coulomb interactions with orbital electrons along their track</td></tr>
    <tr><td><b>Indirectly</b></td><td><b>neutral</b>: X or γ photons, neutrons (n<sup>0</sup>)</td><td>first hand their energy to fast charged particles; those then deposit it</td></tr>
  </table>
  <div data-b="4" class="box trick">Charged = <b>Direct</b>. Neutral = <b>Indirect</b>. (X, γ, neutron are the neutral three.)</div>
  <h3 data-b="5">🧬 Biological effects</h3>
  <ul data-b="6">
    <li>Life evolved with natural ionizing radiation: <b>cosmic</b> (space), <b>terrestrial</b> (ground), and from <b>inside our bodies</b>; also in air, food, water and building materials. Cells are made of matter, so they can be ionized.</li>
    <li>Overexposure risk is minimal for the public, but exists in hospitals, research labs and high natural-background areas.</li>
    <li><b>The effect depends on three things:</b> (1) amount and rate absorbed, (2) type of radiation, (3) type and number of cells affected.</li>
  </ul>
  <h3 data-b="7">🛡️ Reducing external dose: Time, Distance, Shielding</h3>
  <table data-b="8">
    <tr><th>Method</th><th>Idea</th></tr>
    <tr><td><b>Time</b></td><td>shorter exposure → smaller dose</td></tr>
    <tr><td><b>Distance</b></td><td>intensity ∝ <b>1/r²</b> (inverse square): double the distance → ¼ the intensity</td></tr>
    <tr><td><b>Shielding</b></td><td>absorbs the energy before it reaches tissue</td></tr>
  </table>
  <table data-b="9">
    <tr><th>Radiation</th><th>Stopped by</th></tr>
    <tr><td><b>Alpha</b></td><td>a piece of paper</td></tr>
    <tr><td><b>Beta</b></td><td>about 1 cm of plastic (clothing and outer skin give some protection)</td></tr>
    <tr><td><b>Gamma</b></td><td>many cm of lead or metres of concrete</td></tr>
  </table>
  <div data-b="10" class="box ok"><b>Example:</b> intensity is 90 units at 1 m. At 3 m: 90/3<sup>2</sup> = <b>10 units</b>.</div>
  <div data-b="11" class="box trick"><b>TDS</b>: <b>T</b>ime, <b>D</b>istance, <b>S</b>hielding. Alpha = paper, Beta = plastic, Gamma = lead and concrete (power rises: A &lt; B &lt; G).</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Medical imaging: X-ray, CT, MRI, ultrasound <span class="badge">7.3</span></h2>
  <ul data-b="1">
    <li><b>Medical imaging:</b> technologies that give 2D or 3D, high-resolution images of the body to <b>diagnose, monitor or treat</b> conditions. Includes radiography, MRI, nuclear medicine, photo-acoustic imaging, tomography, ultrasound, echocardiography.</li>
    <li>Example of physics changing medicine: <b>X-ray diffraction</b> revealed 3D molecular structures (pharmacology, genetic diseases).</li>
  </ul>
  <table data-b="2">
    <tr><th>Technique</th><th>How it works</th><th>Best for</th></tr>
    <tr><td><b>X-ray</b></td><td>ionizing X-ray beam through the body; absorbed by different amounts depending on <b>density</b></td><td>bones, internal structure (use with care: harmful)</td></tr>
    <tr><td><b>CT scan</b></td><td>combines <b>many X-ray projections from different angles</b> into cross-section (tomographic) images</td><td>precise 3-D views of soft tissue, pelvis, blood vessels, lungs, brain, heart, abdomen, bones; often preferred for liver, lung, pancreatic cancers</td></tr>
    <tr><td><b>MRI</b></td><td>spectroscopic imaging with a <b>magnetic field + radio waves</b></td><td>showing normal vs diseased <b>soft tissue</b></td></tr>
    <tr><td><b>Ultrasound</b></td><td>sends sound waves (above 20 kHz) in and turns the <b>returning echoes</b> into a picture</td><td>heart and vessels, abdominal organs, <b>fetus in the womb</b>, blood flow and tissue motion</td></tr>
  </table>
  <h3 data-b="3">🔦 X-ray tube</h3>
  <ul data-b="4">
    <li>Two electrodes in a <b>vacuum</b>: a heated <b>cathode (−)</b> emits electrons; a positive <b>anode (+)</b>.</li>
    <li>An accelerating potential of <b>20 to 200 kV</b> drives the electrons to the anode. Kinetic energy = charge × potential difference, measured in <b>eV</b>.</li>
    <li>X-rays have higher frequency and shorter wavelength than light and radio waves.</li>
  </ul>
  <div data-b="5" class="box ok"><b>Example:</b> 100 kV tube: electron energy = e × V = <b>100 keV</b> = (1.6×10<sup>−19</sup>)(10<sup>5</sup>) = <b>1.6×10<sup>−14</sup> J</b>.</div>
  <h3 data-b="6">🔊 Sound ranges</h3>
  <table data-b="7" class="tt">
    <tr><th>Infrasound</th><th>Audible</th><th>Ultrasound</th></tr>
    <tr><td>below 20 Hz</td><td>20 Hz to 20,000 Hz</td><td>above 20 kHz</td></tr>
  </table>
  <ul data-b="8"><li>Sound is a <b>mechanical</b> form of energy produced by a vibrating source; frequency = vibrations per unit time. Ultrasound is the <b>most commonly used</b> diagnostic imaging modality.</li></ul>
  <div data-b="9" class="box trick"><b>X-ray</b> = shadow of density · <b>CT</b> = many shadows → slices · <b>MRI</b> = magnet + radio waves (soft tissue) · <b>Ultrasound</b> = echoes (baby scan).</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Physics and archaeology: radiocarbon dating <span class="badge">7.3 (2nd)</span></h2>
  <ul data-b="1">
    <li><b>Radiocarbon (carbon-14) dating</b> gives the age of carbon-containing materials, covering about the last <b>50,000 years</b>. Introduced by <b>Willard Libby</b> (University of Chicago, 1950); Nobel Prize 1960.</li>
    <li>Normally applied to organic remains <b>500 to 50,000 years</b> old. Objects under 500 years are rarely dated because natural and human-made fluctuations in atmospheric <sup>14</sup>C blur the result.</li>
  </ul>
  <h3 data-b="2">🔄 How it works</h3>
  <div data-b="3" class="flow">
    <div class="step b1">1) Cosmic rays make neutrons in the upper atmosphere: <sup>14</sup>N + n → <sup>14</sup>C + p</div>
    <div class="arrow">⬇</div>
    <div class="step b2">2) <sup>14</sup>C enters plants by photosynthesis, then all living things by the food chain; living tissue stays in equilibrium with the atmosphere</div>
    <div class="arrow">⬇</div>
    <div class="step b3">3) At death the intake stops; <sup>14</sup>C decays: <sup>14</sup>C → <sup>14</sup>N + β<sup>−</sup> + ν̄ (half-life <b>5730 ± 40 y</b>)</div>
    <div class="arrow">⬇</div>
    <div class="step b4">4) Measure the remaining <sup>14</sup>C fraction, then back-calculate the time since death</div>
  </div>
  <div data-b="4" class="box b3 big"><b>N / N<sub>0</sub> = e<sup>−λt</sup></b> &nbsp;→&nbsp; <b>t = −(1/λ) ln(N/N<sub>0</sub>)</b> &nbsp;·&nbsp; λ = ln 2 / T<sub>½</sub></div>
  <ul data-b="5">
    <li>N = atoms now; N<sub>0</sub> = atoms at the time of death (formation); λ = decay constant. The result is an apparent "radiocarbon age" (approximate).</li>
  </ul>
  <div data-b="6" class="box ok"><b>Examples (worked):</b> λ = 0.693/5730 = 1.21×10<sup>−4</sup> y<sup>−1</sup>.<br>• N/N<sub>0</sub> = 1/4 → two half-lives → <b>11,460 y</b>.<br>• N/N<sub>0</sub> = 0.60 → t = −ln(0.60)/λ = 0.511/1.21×10<sup>−4</sup> ≈ <b>4,200 y</b>.</div>
  <div data-b="7" class="box mid">⚠️ The module prints t = −λ ln(N/N<sub>0</sub>). That is a typo: from N/N<sub>0</sub> = e<sup>−λt</sup> you get <b>t = −(1/λ) ln(N/N<sub>0</sub>)</b>. It also gives the half-life as 5,730 y in one place and 5,700 y in another; use <b>5,730 y</b>.</div>
  <h3 data-b="8">😓 Why it is hard to measure</h3>
  <table data-b="9">
    <tr><th>Difficulty</th><th>Detail</th></tr>
    <tr><td>1. Very low concentration</td><td>isotopes <sup>12</sup>C : <sup>13</sup>C : <sup>14</sup>C = 1 : 0.01 : 1.2×10<sup>−12</sup></td></tr>
    <tr><td>2. Very low radioactivity</td><td>226 ± 1 Bq/kg ≈ 13.56 decays/min per gram of carbon; similar to natural background</td></tr>
    <tr><td>3. Very low-energy electrons</td><td>β<sup>−</sup> maximum energy only <b>156 keV</b>; overlaps with decay products of <sup>222</sup>Rn and <sup>3</sup>H</td></tr>
  </table>
  <h3 data-b="10">🧪 Samples and methods</h3>
  <ul data-b="11">
    <li><b>Pre-treatment:</b> remove foreign carbon (mainly from the burial environment) by physical and chemical means, and isolate a stable fraction (e.g. cellulose from wood).</li>
    <li>The sample is burned to CO<sub>2</sub>, then measured by: <b>gas proportional counting</b> (as gas), <b>accelerator mass spectrometry (AMS)</b> (via graphite), or <b>liquid scintillation spectrometry</b> (via lithium carbide, acetylene, benzene).</li>
    <li><b>Basic assumption:</b> materials stay in equilibrium with atmospheric <sup>14</sup>C, a constant level at any given time.</li>
  </ul>
  <div data-b="12" class="box trick"><b>Alive = topping up. Dead = counting down.</b> Half-life 5730 y: every 5730 years the <sup>14</sup>C halves (100% → 50% → 25% → 12.5%).</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Earth and space sciences: seismometer, TV and radio <span class="badge">7.4</span></h2>
  <h3 data-b="1">🌍 Seismometer</h3>
  <ul data-b="2">
    <li>Seismology is the <b>only direct method</b> for measuring the properties of Earth's deep interior. A <b>seismometer</b> is the sensor whose signal is recorded.</li>
    <li>Earliest design: a large <b>mass + spring (+ damper)</b>; ground motion moved a needle stylus over a rotating smoked-paper drum through levers. The mass had to be big so small ground motions could overcome the recorder's friction.</li>
    <li>Modern seismometers give a <b>voltage</b> related to ground motion; sensors convert Earth motion into <b>electrical signals</b>, which are digitized and recorded.</li>
  </ul>
  <h3 data-b="3">🛰️ Satellites</h3>
  <ul data-b="4">
    <li>A satellite sees a huge area, so it can link many widely separated users (star point of a network). Uses: communication (ships, vehicles, planes, hand-held terminals), <b>TV and radio broadcasting</b>, <b>remote sensing</b> (water pollution, weather), search and rescue.</li>
    <li>Works best when transmissions are <b>focused on the target area</b>, which reduces interference with other systems.</li>
  </ul>
  <h3 data-b="5">📻 Radio</h3>
  <ul data-b="6">
    <li>Radio waves are made by the <b>accelerated motion of charges</b> in conducting wires. A transmitter converts electrical energy to EM radiation; free space is the medium.</li>
    <li>Audio-frequency signals cannot travel far directly, so the audio <b>modulates</b> a high-frequency <b>carrier wave</b> (amplitude or frequency). The unmodulated carrier only says on or off.</li>
  </ul>
  <table data-b="7">
    <tr><th>Service</th><th>Frequency (module)</th></tr>
    <tr><td>AM band (amplitude modulated)</td><td>530 to 1710 kHz</td></tr>
    <tr><td>Short wave</td><td>up to about 54 MHz</td></tr>
    <tr><td>TV</td><td>54 to 890 MHz (UHF TV: 470 to 850 MHz)</td></tr>
    <tr><td>FM band (frequency modulated)</td><td>88 to 108 MHz (also written 87 to 110 MHz)</td></tr>
    <tr><td>Mobile phones</td><td>UHF; 450 to 2100 MHz</td></tr>
  </table>
  <h3 data-b="8">📡 Radio bands (30 kHz to 300 GHz)</h3>
  <table data-b="9">
    <tr><th>Band</th><th>Frequency</th><th>Typical use</th></tr>
    <tr><td>LF (low)</td><td>30 to 300 kHz</td><td>long-distance and submarine communication, RFID</td></tr>
    <tr><td>MF (medium)</td><td>300 kHz to 3 MHz</td><td>AM radio, navigation</td></tr>
    <tr><td>HF (high)</td><td>3 to 30 MHz</td><td>amateur radio, short-wave, weather broadcasts</td></tr>
    <tr><td>VHF (very high)</td><td>30 to 300 MHz</td><td>FM radio, police and military</td></tr>
    <tr><td>UHF (ultra high)</td><td>300 MHz to 3 GHz</td><td>TV, GPS, Wi-Fi</td></tr>
    <tr><td>SHF (super high)</td><td>3 to 30 GHz</td><td>digital TV, mobile phone, satellite, Wi-Fi</td></tr>
    <tr><td>EHF (extremely high)</td><td>30 to 300 GHz</td><td>satellite, radio astronomy, space research</td></tr>
  </table>
  <h3 data-b="10">🌐 How radio waves travel</h3>
  <table data-b="11">
    <tr><th>Wave</th><th>Frequency</th><th>Path and use</th></tr>
    <tr><td><b>Surface / ground wave</b></td><td>below 3 MHz</td><td>follows Earth's curve; thousands of km with enough power; AM radio, amateur radio</td></tr>
    <tr><td><b>Sky wave</b></td><td>3 to 30 MHz</td><td>reflected back by the <b>ionosphere</b>; creates dead (<b>skip</b>) zones</td></tr>
    <tr><td><b>Space wave</b></td><td>above 30 MHz</td><td>straight line, <b>line of sight</b>: FM, TV, mobile, microwave links (2 to 80 GHz, about 50 km, repeater stations), satellites (1 to 300 GHz: GPS, satellite TV, space research)</td></tr>
    <tr><td><b>Microwaves</b></td><td>GHz range</td><td>from klystrons, magnetrons, Gunn diodes; short wavelength suits <b>radar</b> (aircraft navigation, speed guns)</td></tr>
  </table>
  <div data-b="12" class="box trick">Frequency up, reach goes: <b>Ground (hugs Earth) → Sky (bounces off sky) → Space (straight line)</b>. Low, Medium, High.</div>
</section>

<!-- 8 -->
<section id="c8" class="s4">
  <h2>8️⃣ Applications in power generation: energy sources <span class="badge">7.5</span></h2>
  <ul data-b="1"><li>The amount of energy a society uses indicates its <b>economic growth and development</b>. Electricity now powers homes, workplaces and industry.</li></ul>
  <h3 data-b="2">🛢️ Fossil fuels (conventional)</h3>
  <ul data-b="3"><li>Formed by natural processes (anaerobic decomposition of buried dead organisms; energy from ancient photosynthesis). High carbon content: <b>coal, petroleum (crude oil), natural gas</b>. Used for vehicles, cooking, electricity, plastics, paints.</li></ul>
  <table data-b="4">
    <tr><th>Advantages</th><th>Disadvantages</th></tr>
    <tr><td>large thermal energy per unit mass; easy to get and transport; make electricity and products (plastic, paint)</td><td>nonrenewable; burning makes smog; coal gives acid precipitation; oil-spill risk; high cost</td></tr>
  </table>
  <h3 data-b="5">⚛️ Nuclear energy</h3>
  <div data-b="6" class="flow">
    <div class="step b1">A free neutron hits a <b>uranium-235</b> nucleus at the correct speed and is absorbed</div>
    <div class="arrow">⬇</div>
    <div class="step b2">The unstable nucleus <b>splits</b> into smaller nuclei (<b>nuclear fission</b>), releasing huge energy and a few neutrons</div>
    <div class="arrow">⬇</div>
    <div class="step b3">The new neutrons split other nuclei: <b>chain reaction</b></div>
    <div class="arrow">⬇</div>
    <div class="step b4">Heat boils water → steam → <b>turbine</b> → generator → electricity</div>
  </div>
  <ul data-b="7"><li>Nuclear power can come from fission, decay and fusion. Natural fuels: <b>uranium, radium</b>.</li></ul>
  <table data-b="8">
    <tr><th>Advantages</th><th>Disadvantages</th></tr>
    <tr><td>very concentrated energy; no smog</td><td>radioactive waste; radioactive fuel is nonrenewable</td></tr>
  </table>
  <h3 data-b="9">☀️ Solar energy</h3>
  <ul data-b="10">
    <li>Energy from the Sun as radiation. <b>Direct</b> uses: solar cooker, steam system, dryer, solar cells. <b>Indirect</b>: biomass, wind, tidal. Used for drying, cooking, heating and power.</li>
    <li>The module quotes the Sun's output as 2.8×10<sup>23</sup> and the amount reaching Earth as 1.5×10<sup>8</sup> (units printed as "kWy<sup>−1</sup>"; the units look garbled, so don't memorize them).</li>
  </ul>
  <table data-b="11">
    <tr><th>Advantages</th><th>Disadvantages</th></tr>
    <tr><td>almost limitless; no air pollution</td><td>expensive at large scale; practical only in sunny areas; intermittent</td></tr>
  </table>
  <h3 data-b="12">🌬️ Wind energy</h3>
  <ul data-b="13"><li>Wind comes from <b>uneven heating</b> of the atmosphere by the Sun, <b>irregular Earth surface</b>, and Earth's <b>rotation</b>. One of the oldest, cleanest, most developed renewables; depends on weather and location.</li></ul>
  <table data-b="14">
    <tr><th>Advantages</th><th>Disadvantages</th></tr>
    <tr><td>renewable; relatively cheap; no air pollution</td><td>practical only in windy areas; less energy; windmills big and bulky</td></tr>
  </table>
  <h3 data-b="15">🌋 Geothermal energy</h3>
  <ul data-b="16"><li>Heat from the Earth (volcanoes, geysers, hot springs = geothermal <b>hotspots</b>, where the mantle is thin). Heat makes <b>steam</b> that drives a turbine.</li></ul>
  <table data-b="17">
    <tr><th>Advantages</th><th>Disadvantages</th></tr>
    <tr><td>reliable; sustainable; environmentally friendly; abundant</td><td>high investment cost; greenhouse gases released when extracting heat</td></tr>
  </table>
  <h3 data-b="18">🌊 Ocean energy</h3>
  <table data-b="19">
    <tr><th>Type</th><th>Source</th></tr>
    <tr><td><b>Tidal</b></td><td>rise and fall of sea level from the <b>gravity of the Moon and Sun</b></td></tr>
    <tr><td><b>Wave</b></td><td>wind blowing over the sea makes waves; energy moving across the surface</td></tr>
    <tr><td><b>Ocean thermal (OTE)</b></td><td><b>temperature difference</b> between warm surface and cold deep water (tropics); also used to desalinate water</td></tr>
  </table>
  <table data-b="20">
    <tr><th>Advantages</th><th>Disadvantages</th></tr>
    <tr><td>negligible running cost; continuous supply</td><td>low efficiency; high installation cost</td></tr>
  </table>
  <h3 data-b="21">💦 Hydropower</h3>
  <ul data-b="22">
    <li>Energy from the <b>force of moving water</b> (the water cycle). Water wheels are too bulky and slow for electricity; <b>turbine generators</b> are used instead.</li>
    <li><b>Three parts:</b> a <b>power plant</b> (where electricity is made), a <b>dam</b> (gates open or close to control flow), a <b>reservoir</b> (artificial lake).</li>
  </ul>
  <div data-b="23" class="flow">
    <div class="step b1">Reservoir water (high potential energy)</div>
    <div class="arrow">⬇ gates open</div>
    <div class="step b2">Flows down the <b>penstock</b> (large tube) → gains kinetic energy</div>
    <div class="arrow">⬇</div>
    <div class="step b3">Spins the <b>turbine</b> blades → turns the <b>generator</b></div>
    <div class="arrow">⬇</div>
    <div class="step b4">Electricity → transmission lines → utility company</div>
  </div>
  <div data-b="24" class="box ok">Energy chain: <b>potential → kinetic → mechanical → electrical</b>. Unlike coal, gas or nuclear plants, hydro makes <b>no heat</b> to spin the turbine.</div>
  <div data-b="25" class="box trick">Renewable team: <b>S</b>un, <b>W</b>ind, <b>G</b>eothermal, <b>O</b>cean, <b>H</b>ydro (<b>SWGOH</b>). Non-renewable: fossil fuels and nuclear (uranium).</div>
</section>

<!-- 9 -->
<section id="c9" class="s3">
  <h2>❓ Self-diagnostic and review questions: model answers</h2>
  <p data-b="1" class="sub">The module gives no answers. Where the module does not cover a question, the answer is standard physics and marked 📘. Check against your teacher's.</p>

<div data-b="2" class="qa"><p class="q"><b>Self-diagnostic: Why do we need to study physics?</b></p><p>It is the most fundamental science and the base of all others. It gives the knowledge behind technology (machines, electricity, electronics, medicine, communication, energy) and trains the people who use it. Its concepts apply in all phenomena.</p></div>
<div data-b="3" class="qa"><p class="q"><b>Self-diagnostic: What are the roles of physics in science and technology?</b></p><p>Mechanics: machines and automation. Thermodynamics: steam engines. Electricity and magnetism: power, motors, generators, electronics. Quantum: lasers, atomic clocks. Nuclear: energy and medicine. Condensed matter: transistors, chips, LCDs. Optics: fibre optics, microscope, telescope, camera.</p></div>
<div data-b="4" class="qa"><p class="q"><b>Self-diagnostic: What happens when living things are exposed to radiation?</b></p><p>Ionizing radiation can ionize the matter that cells are made of, causing damage. The effect depends on the amount and rate absorbed, the type of radiation, and the type and number of cells affected. Non-ionizing radiation does not ionize matter.</p></div>
<div data-b="5" class="qa"><p class="q"><b>Self-diagnostic: Where does wind come from?</b></p><p>From the <b>uneven heating of the atmosphere by the Sun</b>, the irregularities of the Earth's surface, and the Earth's rotation.</p></div>
<div data-b="6" class="qa"><p class="q"><b>Review Q1: What is soil texture? 📘</b></p><p>The module does not define it. Standard: the relative proportions of <b>sand, silt and clay</b> particles in the soil. It affects water retention, aeration and strength.</p></div>
<div data-b="7" class="qa"><p class="q"><b>Review Q2: What factors affect soil permeability? 📘</b></p><p>Module hints: texture, structure, total porosity and pore size distribution. Standard extras: compaction, organic matter, moisture and temperature. Larger, connected pores (sandy soil) = higher permeability; clay with tiny pores = lower.</p></div>
<div data-b="8" class="qa"><p class="q"><b>Review Q3: Difference between AC and DC motors? 📘</b></p><p>The module covers only the DC motor. Standard: a <b>DC motor</b> runs on direct current (easy speed and direction control: cranes, winches). An <b>AC motor</b> runs on alternating current; the field reverses continuously (common in homes and industry, e.g. induction motors).</p></div>
<div data-b="9" class="qa"><p class="q"><b>Review Q4: On what principle does an electric motor work?</b></p><p>A <b>current-carrying conductor placed in a magnetic field</b> (perpendicular to the flux lines) experiences a force and tends to move perpendicular to the lines. It converts electrical energy into mechanical energy.</p></div>
<div data-b="10" class="qa"><p class="q"><b>Review Q5: How many types of electric motors are there? 📘</b></p><p>The module does not list them. Standard: two main families, <b>DC motors</b> (brushed, brushless) and <b>AC motors</b> (induction or asynchronous, synchronous).</p></div>
<div data-b="11" class="qa"><p class="q"><b>Review Q6: Which is most responsible for nuclear medicine imaging? (A proton, B neutrino, C neutron, D X-ray)</b></p><p>Nuclear medicine images the <b>gamma rays</b> emitted by radioactive tracers. Gamma is not listed, so of the options the closest is <b>D (X-ray)</b>, an ionizing photon like gamma. Ask your teacher to confirm the intended answer.</p></div>
<div data-b="12" class="qa"><p class="q"><b>Review Q7: Radiation safety and protection, including: A, B, C, D?</b></p><p>The question is only a list, with no question asked. All four items (A emergency measures, B legal compliance, C room shielding design, D optimization) belong to radiation safety. The physics basics from this chapter are <b>time, distance and shielding</b>.</p></div>
<div data-b="13" class="qa"><p class="q"><b>Review Q8: What is radioactivity and why is it dangerous?</b></p><p>Radioactivity is the spontaneous disintegration of unstable atomic nuclei (such as uranium and radium), releasing radiation. It is dangerous because the radiation is <b>ionizing</b>: it can ionize atoms in living cells and damage them, depending on dose, type of radiation and cells affected.</p></div>
<div data-b="14" class="qa"><p class="q"><b>Review Q9: What are the sustainable energy sources?</b></p><p><b>Solar, wind, geothermal, ocean (tidal, wave, thermal)</b> and <b>hydropower</b>, plus biomass (indirect solar). They are renewable or almost limitless, unlike fossil fuels and uranium.</p></div>
<div data-b="15" class="qa"><p class="q"><b>Review Q10: What are the major parts and electrical systems in a hydropower plant?</b></p><p><b>Dam</b> with gates, <b>reservoir</b>, <b>penstocks</b>, <b>turbines</b>, <b>generators</b> (in the power plant), and <b>transmission lines</b> to the utility company. The turbine-generator makes the electricity.</p></div>
<div data-b="16" class="qa"><p class="q"><b>Extra: radiocarbon sample has 12.5% of its original <sup>14</sup>C. Age?</b></p><p>12.5% = (1/2)<sup>3</sup>, so three half-lives: 3 × 5730 = <b>17,190 years</b>.</p></div>
<div data-b="17" class="qa"><p class="q"><b>Extra: intensity from a source is 80 units at 2 m. At 4 m?</b></p><p>Inverse square: distance doubled → intensity ÷ 4 → <b>20 units</b>.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Soil: solid 50% · water 25% · air 25%</div>
    <div class="box trick">Energy balance: 0 = R<sub>n</sub> + G + LE + H</div>
    <div class="box trick">Motor: electrical → mechanical · Generator: mechanical → electrical</div>
    <div class="box trick">Generator voltage: B, angle, speed, length</div>
    <div class="box trick">Intensity ∝ 1/r² · Time, Distance, Shielding</div>
    <div class="box trick">α = paper · β = ~1 cm plastic · γ = lead, concrete</div>
    <div class="box trick">Audible 20 Hz to 20 kHz · ultrasound &gt; 20 kHz</div>
    <div class="box trick">N/N<sub>0</sub> = e<sup>−λt</sup> · t = −(1/λ) ln(N/N<sub>0</sub>) · T<sub>½</sub> = 5730 y</div>
    <div class="box trick">Ground &lt; 3 MHz · Sky 3 to 30 MHz · Space &gt; 30 MHz</div>
    <div class="box trick">AM 530 to 1710 kHz · FM 88 to 108 MHz</div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Motor and generator are <b>opposites</b>: don't swap the energy conversions.</li>
    <li>Soil density uses a <b>dry</b> sample; soil water is "moisture", not free water.</li>
    <li>Fertilizer and water <b>alone</b> do not guarantee productivity (that is the myth).</li>
    <li>Ionizing = <b>high</b> energy, short wavelength. Non-ionizing = low energy, long wavelength.</li>
    <li>Direct ionizing = <b>charged</b> particles. Indirect = <b>neutral</b> (X, γ, neutron).</li>
    <li>Distance: dose falls as <b>1/r²</b>, not 1/r.</li>
    <li>MRI uses <b>radio waves + magnetic field</b>, not X-rays. CT = many X-ray projections.</li>
    <li>Radiocarbon: dead organism stops taking up <sup>14</sup>C. Range about 50,000 years; not for under 500 years.</li>
    <li>Use <b>t = −(1/λ) ln(N/N<sub>0</sub>)</b>, not −λ ln(N/N<sub>0</sub>).</li>
    <li>Hydropower makes <b>no heat</b> to spin the turbine.</li>
    <li>Fossil fuels and uranium are <b>nonrenewable</b>.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>

<div data-b="2" class="qa"><p class="q"><b>1. What is agro physics?</b></p><p>The branch of natural science that applies physics to agriculture and the environment, limiting hazards to soils, plants and farm products.</p></div>
<div data-b="3" class="qa"><p class="q"><b>2. What are the three phases of soil and their ideal volume shares?</b></p><p>Solid about 50%, liquid about 25%, gas about 25%.</p></div>
<div data-b="4" class="qa"><p class="q"><b>3. Define soil density and soil porosity.</b></p><p>Density: mass of a dry sample per unit volume (g/cm<sup>3</sup>). Porosity: relative volume of pores, as a fraction or %.</p></div>
<div data-b="5" class="qa"><p class="q"><b>4. Name the four ways to express soil moisture content.</b></p><p>Gravimetric, volumetric, liquid ratio, degree of saturation.</p></div>
<div data-b="6" class="qa"><p class="q"><b>5. Write the surface energy balance equation.</b></p><p>0 = R<sub>n</sub> + G + LE + H (net radiation, soil heat flux, latent heat flux, sensible heat flux).</p></div>
<div data-b="7" class="qa"><p class="q"><b>6. What does a motor convert, and what does a generator convert?</b></p><p>Motor: electrical → mechanical. Generator: mechanical → electrical.</p></div>
<div data-b="8" class="qa"><p class="q"><b>7. What four things set the voltage a generator produces?</b></p><p>Field strength, angle at which the conductor cuts the field, speed of the conductor, length of conductor in the field.</p></div>
<div data-b="9" class="qa"><p class="q"><b>8. Ionizing vs non-ionizing radiation?</b></p><p>Ionizing: high energy, short wavelength, can make ions (X, γ, α, β, cosmic). Non-ionizing: lower energy, longer wavelength, cannot ionize.</p></div>
<div data-b="10" class="qa"><p class="q"><b>9. Directly vs indirectly ionizing radiation?</b></p><p>Direct: fast charged particles (e<sup>−</sup>, p<sup>+</sup>, α). Indirect: neutral X, γ photons and neutrons that release charged particles.</p></div>
<div data-b="11" class="qa"><p class="q"><b>10. Three ways to reduce external radiation dose?</b></p><p>Time, distance, shielding.</p></div>
<div data-b="12" class="qa"><p class="q"><b>11. What stops alpha, beta and gamma?</b></p><p>Alpha: paper. Beta: about 1 cm plastic. Gamma: many cm of lead or metres of concrete.</p></div>
<div data-b="13" class="qa"><p class="q"><b>12. Three factors that decide the biological effect of radiation?</b></p><p>Amount and rate absorbed, type of radiation, type and number of cells affected.</p></div>
<div data-b="14" class="qa"><p class="q"><b>13. How does an X-ray tube produce X-rays?</b></p><p>A heated cathode emits electrons; a 20 to 200 kV potential accelerates them in a vacuum to the anode, where they give X-rays.</p></div>
<div data-b="15" class="qa"><p class="q"><b>14. How does CT differ from an ordinary X-ray?</b></p><p>CT combines many X-ray projections from different angles into cross-sectional 3-D images.</p></div>
<div data-b="16" class="qa"><p class="q"><b>15. What does MRI use?</b></p><p>A strong magnetic field and radio waves, to image soft tissue.</p></div>
<div data-b="17" class="qa"><p class="q"><b>16. What is ultrasound and one medical use?</b></p><p>Sound above 20 kHz; echoes form the picture. Used for imaging a fetus, heart, abdominal organs.</p></div>
<div data-b="18" class="qa"><p class="q"><b>17. State the radioactive decay law and the age formula.</b></p><p>N/N<sub>0</sub> = e<sup>−λt</sup>; t = −(1/λ) ln(N/N<sub>0</sub>).</p></div>
<div data-b="19" class="qa"><p class="q"><b>18. How is <sup>14</sup>C made, and what is its half-life?</b></p><p><sup>14</sup>N + n → <sup>14</sup>C + p in the upper atmosphere (cosmic-ray neutrons). Half-life 5730 ± 40 years.</p></div>
<div data-b="20" class="qa"><p class="q"><b>19. Give two reasons radiocarbon is hard to measure.</b></p><p>Extremely low concentration (1.2×10<sup>−12</sup> relative to <sup>12</sup>C), very low radioactivity near background, very low-energy β (max 156 keV).</p></div>
<div data-b="21" class="qa"><p class="q"><b>20. What is a seismometer and what did the earliest one use?</b></p><p>A sensor that turns ground motion into a recorded signal. Earliest: a large mass, spring and sometimes damper, with a stylus on a smoked-paper drum.</p></div>
<div data-b="22" class="qa"><p class="q"><b>21. Why is a carrier wave used in radio?</b></p><p>Audio frequencies do not travel far directly. The audio modulates (amplitude or frequency) a high-frequency carrier that travels very far.</p></div>
<div data-b="23" class="qa"><p class="q"><b>22. Which waves are ground, sky and space waves?</b></p><p>Ground: below 3 MHz. Sky: 3 to 30 MHz (reflected by the ionosphere). Space: above 30 MHz (line of sight).</p></div>
<div data-b="24" class="qa"><p class="q"><b>23. Describe nuclear fission power.</b></p><p>A neutron splits U-235, releasing energy and more neutrons (chain reaction). Heat makes steam that drives a turbine and generator.</p></div>
<div data-b="25" class="qa"><p class="q"><b>24. Name the three parts of a hydropower plant and the energy conversion.</b></p><p>Power plant, dam, reservoir. Potential → kinetic → mechanical (turbine) → electrical (generator).</p></div>
<div data-b="26" class="qa"><p class="q"><b>25. Which energy sources are renewable, and which are not?</b></p><p>Renewable: solar, wind, geothermal, ocean, hydro. Nonrenewable: fossil fuels and nuclear (uranium).</p></div>
</section>

<footer>🍀 Soil, motors, radiation, imaging, radiocarbon, radio and energy: know the tables and the traps and you're ready. Go ace that exam! 🌍🚀</footer>

</div>`
};
