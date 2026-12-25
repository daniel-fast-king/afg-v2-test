window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["physics-ch4"] = {
  title: "Heat and Thermodynamics",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Zeroth law</a><a href="#c2">2️⃣ Scales</a><a href="#c3">3️⃣ Expansion</a><a href="#c4">4️⃣ Q, W, U</a><a href="#c5">5️⃣ Specific heat</a><a href="#c6">6️⃣ Latent heat</a><a href="#c7">7️⃣ Mixing</a><a href="#c8">8️⃣ Transfer</a><a href="#c9">9️⃣ First law</a><a href="#c10">🔟 Processes</a><a href="#c11">1️⃣1️⃣ Examples</a><a href="#c12">1️⃣2️⃣ Review Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What this chapter is really about</p>
  <p data-b="2">Chapter 4 is about <b>energy moving around because of temperature differences</b>. <b>Story 1:</b> what temperature is and how we measure it (zeroth law, scales, expansion). <b>Story 2:</b> how much energy it takes to warm things up or change their phase (specific heat, latent heat) and how it travels (conduction, convection, radiation). <b>Story 3:</b> the <b>first law of thermodynamics</b>, which is simply conservation of energy for heat, work and internal energy.</p>
  <table data-b="3">
    <tr><th>Topic</th><th>Key formula</th><th>One-line idea</th></tr>
    <tr><td>Zeroth law</td><td>A~B and B~C ⟹ A~C</td><td>same temperature means thermal equilibrium</td></tr>
    <tr><td>Celsius to Fahrenheit</td><td>T<sub>F</sub> = (9/5)T<sub>C</sub> + 32</td><td>two fixed points, linear scale</td></tr>
    <tr><td>Celsius to Kelvin</td><td>T<sub>K</sub> = T<sub>C</sub> + 273.15</td><td>Kelvin starts at absolute zero</td></tr>
    <tr><td>Linear expansion</td><td>ΔL = αL₀ΔT</td><td>solids grow when heated</td></tr>
    <tr><td>Heat for a temperature change</td><td>Q = mcΔT</td><td>mass × specific heat × temperature change</td></tr>
    <tr><td>Heat for a phase change</td><td>Q = ±mL</td><td>temperature stays constant</td></tr>
    <tr><td>First law</td><td>ΔU = Q + W</td><td>energy in = change in stored energy</td></tr>
  </table>
  <div data-b="4" class="box trick">Before any problem ask: <b>"Is the temperature changing, or is the phase changing?"</b> Temperature changing means <b>Q = mcΔT</b>. Phase changing means <b>Q = mL</b>. A gas in a cylinder with a piston means the <b>first law</b>.</div>
  <div data-b="5" class="box b4">🔥 Practise these most: <b>heating ice all the way to steam</b>, <b>mixing hot and cold objects</b>, <b>thermal expansion</b>, and <b>first-law sign conventions</b>.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Temperature, heat and the zeroth law <span class="badge">4.1</span></h2>
  <p data-b="1" class="sub">What does "same temperature" actually mean?</p>
  <p data-b="2"><b>Thermodynamics</b> is the science of how <b>heat, work, temperature and energy</b> are related. We study a <b>system</b> (the thing we care about, such as a gas in a cylinder with a sliding piston) and its <b>surroundings</b> (everything around it that is in thermal contact). A system is described by its <b>temperature, volume, pressure and chemical composition</b>. It is in <b>equilibrium</b> when each of these has the same value at all points.</p>
  <table data-b="3">
    <tr><th>Idea</th><th>Meaning</th></tr>
    <tr><td><b>Heat</b></td><td>the <b>flow of energy</b> from one object to another, caused by a <b>temperature difference</b></td></tr>
    <tr><td><b>Temperature</b></td><td>the property that decides whether objects are in thermal equilibrium</td></tr>
    <tr><td><b>Thermal equilibrium</b></td><td>two objects in contact with <b>no net energy transfer</b> between them</td></tr>
  </table>
  <div data-b="4" class="box trick">Heat is like <b>water flowing downhill</b>: it only moves when there is a "height" difference, and here the height is temperature. When both levels are equal, the flow stops.</div>
  <h3 data-b="5">0️⃣ The zeroth law</h3>
  <div data-b="6" class="box b3 big"><b>If A~B and B~C (thermal equilibrium), then A~C.</b></div>
  <ul data-b="7">
    <li>If object A is in thermal equilibrium with B, and B is in thermal equilibrium with C, then A is in thermal equilibrium with C. This "transitivity" is the <b>zeroth law of thermodynamics</b>.</li>
    <li><b>Why it matters:</b> let A be a <b>thermometer</b>. If it reads a certain value on B, then moved to C it will read the <b>same</b> value, so B and C have the same temperature. That is what makes thermometers meaningful.</li>
    <li>Two objects in thermal equilibrium have the <b>same temperature</b>.</li>
    <li>The name "zeroth" was suggested by Ralph Fowler in the 1930s, after the first, second and third laws were already numbered.</li>
  </ul>
  <div data-b="8" class="box trick">The thermometer is the <b>go-between</b>: A touches B, then A touches C. Same reading means B and C match, without B and C ever touching.</div>
  <h3 data-b="9">✍️ Self diagnostic test (answers)</h3>
  <div data-b="10" class="qa"><p class="q"><b>Can you state the zeroth law of thermodynamics?</b></p><p>If A is in thermal equilibrium with B, and B is in thermal equilibrium with C, then A is in thermal equilibrium with C. Objects in thermal equilibrium have the same temperature.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>How do temperature and heat differ?</b></p><p>Temperature is a <b>property</b> of an object that tells if it is in equilibrium with others. Heat is <b>energy in transit</b> between objects because of a temperature difference. An object has a temperature, but it does not "contain" heat.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>Can you explain what the first law of thermodynamics says?</b></p><p>Energy is conserved: the change in internal energy of a system equals the heat added to it plus the work done on it, ΔU = Q + W.</p></div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Temperature scales and conversions 🔥 <span class="badge">4.1</span></h2>
  <p data-b="1" class="sub">Celsius, Fahrenheit, Kelvin and any scale you invent</p>
  <ul data-b="2">
    <li>Any physical property that changes <b>consistently and reproducibly</b> with temperature can make a thermometer: volume (alcohol or mercury), electrical resistance, colour, infrared emission.</li>
    <li>A scale is made by choosing <b>two reproducible temperatures</b>. Usually these are the freezing and boiling points of water at standard atmospheric pressure.</li>
  </ul>
  <table data-b="3" class="tt">
    <tr><th>Point</th><th>°C</th><th>°F</th><th>K</th></tr>
    <tr><td>Boiling point of water</td><td>100</td><td>212</td><td>373</td></tr>
    <tr><td>Freezing point of water</td><td>0</td><td>32</td><td>273</td></tr>
    <tr><td>Freezing point of dry ice (CO₂)</td><td>−78</td><td>−109</td><td>195</td></tr>
    <tr><td>Boiling point of nitrogen</td><td>−196</td><td>−321</td><td>77</td></tr>
    <tr><td>Absolute zero</td><td>−273</td><td>−460</td><td>0</td></tr>
  </table>
  <p data-b="4" class="sub">Figure 4.2 values are rounded. Exact: 273.15 K and −273.15 °C.</p>
  <h3 data-b="5">🔁 Conversion equations (Table 4.1)</h3>
  <table data-b="6">
    <tr><th>Convert from</th><th>Equation</th></tr>
    <tr><td>Celsius to Fahrenheit</td><td>T<sub>F</sub> = (9/5) T<sub>C</sub> + 32</td></tr>
    <tr><td>Fahrenheit to Celsius</td><td>T<sub>C</sub> = (5/9)(T<sub>F</sub> − 32)</td></tr>
    <tr><td>Celsius to Kelvin</td><td>T<sub>K</sub> = T<sub>C</sub> + 273.15</td></tr>
    <tr><td>Kelvin to Celsius</td><td>T<sub>C</sub> = T<sub>K</sub> − 273.15</td></tr>
    <tr><td>Fahrenheit to Kelvin</td><td>T<sub>K</sub> = (5/9)(T<sub>F</sub> − 32) + 273.15</td></tr>
    <tr><td>Kelvin to Fahrenheit</td><td>T<sub>F</sub> = (9/5)(T<sub>K</sub> − 273.15) + 32</td></tr>
  </table>
  <div data-b="7" class="box trick">Between freezing and boiling: <b>100 °C = 180 °F = 100 K</b> steps. So one °F step is smaller (5/9 of a °C). <b>Celsius to Fahrenheit: "times 1.8, plus 32."</b> A temperature <b>change</b> in K equals the change in °C: ΔT<sub>K</sub> = ΔT<sub>C</sub>.</div>
  <div data-b="8" class="box mid">⚠️ Subtract 32 <b>before</b> multiplying by 5/9 when going °F to °C. For a <b>temperature difference</b>, do not add or subtract 32 or 273.15; only scale by 9/5 or 5/9.</div>
  <h3 data-b="9">✍️ Worked example</h3>
  <p data-b="10">Convert 37 °C to °F and to K.</p>
  <ol data-b="11">
    <li>T<sub>F</sub> = (9/5)(37) + 32 = 66.6 + 32 = <b>98.6 °F</b>.</li>
    <li>T<sub>K</sub> = 37 + 273.15 = <b>310.15 K</b>.</li>
  </ol>
  <h3 data-b="12">✍️ Activity: an unknown scale X</h3>
  <p data-b="13">Ice point = 50 °X and steam point = 200 °X. What is 60 °C in °X?</p>
  <ol data-b="14">
    <li>On the X scale the gap between the two fixed points is 200 − 50 = <b>150</b>. On the Celsius scale it is <b>100</b>.</li>
    <li>The <b>fraction of the way</b> from ice point to steam point is the same on both scales: (X − 50) / 150 = (60 − 0) / 100 = 0.6.</li>
    <li>X = 50 + 0.6 × 150 = <b>140 °X</b>. ✅</li>
  </ol>
  <div data-b="15" class="box trick">Any linear scale: <b>(reading − ice point) / (steam point − ice point)</b> is the same on every scale. Set the two fractions equal and solve.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Thermal expansion 🔥 <span class="badge">4.2</span></h2>
  <p data-b="1" class="sub">Why railway tracks have gaps</p>
  <p data-b="2"><b>Thermal expansion</b> is the change in size or volume of a system as its temperature changes. Heat the particles and they vibrate harder and push slightly farther apart. A hot-air example: heated air expands, becomes <b>less dense</b>, and is pushed upward by the surrounding cooler air. That is why smoke rises and hot-air balloons float.</p>
  <div data-b="3" class="grid">
    <div class="box b1"><b>Linear (length)</b><br>ΔL = α L₀ ΔT<br>L = L₀(1 + αΔT)</div>
    <div class="box b2"><b>Areal (area)</b><br>ΔA = β A₀ ΔT<br>A = A₀(1 + βΔT)<br><b>β = 2α</b></div>
    <div class="box b3"><b>Volume</b><br>ΔV = γ V₀ ΔT<br>V = V₀(1 + γΔT)<br><b>γ = 3α</b></div>
  </div>
  <ul data-b="4">
    <li>The increase in length is proportional to the <b>initial length L₀</b> and to the <b>temperature change ΔT</b>. The constant α is the <b>coefficient of linear expansion</b>.</li>
    <li>Rearranged: <b>α = ΔL / (L₀ ΔT)</b>. Its unit is <b>K⁻¹</b>, which is the same as (°C)⁻¹ because a kelvin step equals a Celsius step.</li>
    <li>ΔT = T<sub>final</sub> − T<sub>initial</sub>. If it is cooled, ΔT is negative and the object <b>shrinks</b>.</li>
  </ul>
  <div data-b="5" class="box trick">Expansion grows with <b>three things</b>: how long it started (L₀), how much you heat it (ΔT), and the material (α). <b>Area = 2α, volume = 3α</b>: one dimension, two dimensions, three dimensions.</div>
  <div data-b="6" class="box mid">⚠️ <b>Notation watch.</b> The module's Table 4.3 labels the coefficient as β(K⁻¹), but those numbers (ether, alcohol, water, mercury) are <b>volume</b> expansion coefficients, which the formula box calls γ. Also, a printed unit "(C⁻⁰)⁻¹" in the linear box is a typo for (°C)⁻¹.</div>
  <h3 data-b="7">📊 Table 4.2: coefficient of linear expansion α (K⁻¹)</h3>
  <table data-b="8" class="tt">
    <tr><th>Substance</th><th>α (×10⁻⁶ K⁻¹)</th><th>Substance</th><th>α (×10⁻⁶ K⁻¹)</th></tr>
    <tr><td>Lead</td><td>29</td><td>Iron (steel)</td><td>12</td></tr>
    <tr><td>Aluminum</td><td>24</td><td>Concrete</td><td>12</td></tr>
    <tr><td>Brass</td><td>19</td><td>Window glass</td><td>11</td></tr>
    <tr><td>Copper</td><td>17</td><td>Pyrex glass</td><td>3.3</td></tr>
    <tr><td colspan="2"></td><td>Quartz</td><td>0.50</td></tr>
  </table>
  <h3 data-b="9">📊 Table 4.3: coefficient of volume expansion (×10⁻³ K⁻¹)</h3>
  <table data-b="10" class="tt">
    <tr><th>Substance</th><th>Value</th><th>Substance</th><th>Value</th></tr>
    <tr><td>Ether</td><td>1.51</td><td>Olive oil</td><td>0.68</td></tr>
    <tr><td>Carbon tetrachloride</td><td>1.18</td><td>Water</td><td>0.21</td></tr>
    <tr><td>Alcohol</td><td>1.01</td><td>Mercury</td><td>0.18</td></tr>
    <tr><td>Gasoline</td><td>0.95</td><td colspan="2"></td></tr>
  </table>
  <h3 data-b="11">🔧 Bimetallic strip</h3>
  <ul data-b="12">
    <li>Two strips of <b>different metals</b> (different α) are bonded together.</li>
    <li>When heated or cooled, one side expands or shrinks more than the other, so the strip <b>bends</b>. The metal with the <b>larger α</b> ends up on the <b>outside</b> of the curve when heated. Cooling bends it the other way.</li>
    <li>Uses: thermostats, thermal switches, fire alarms and circuit breakers.</li>
  </ul>
  <h3 data-b="13">✍️ Worked example</h3>
  <p data-b="14">A steel rail 30 m long is heated by 40 °C. How much longer does it get? (α = 12×10⁻⁶ K⁻¹)</p>
  <ol data-b="15">
    <li>ΔL = α L₀ ΔT = (12×10⁻⁶)(30)(40) = 1.44×10⁻² m.</li>
    <li>That is <b>1.44 cm</b>. ✅ This is why rails and bridges need expansion gaps.</li>
  </ol>
  <h3 data-b="16">✍️ Activity answer</h3>
  <p data-b="17">Metal A has α three times that of metal B. How do their areal coefficients compare?</p>
  <ol data-b="18">
    <li>β = 2α for each metal, so β<sub>A</sub> = 2α<sub>A</sub> = 2(3α<sub>B</sub>) = 3(2α<sub>B</sub>) = <b>3β<sub>B</sub></b>.</li>
    <li>So the areal coefficient of A is also <b>three times</b> that of B. The same ratio holds for volume (γ<sub>A</sub> = 3γ<sub>B</sub>).</li>
  </ol>
  <div data-b="19" class="box trick">A hole in a plate expands <b>exactly as the material would</b>, as if the hole were a piece of the plate. Heating a plate makes its hole bigger, not smaller.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Heat, work and internal energy 🔥 <span class="badge">4.3</span></h2>
  <p data-b="1" class="sub">Two ways to move energy, one place to store it</p>
  <div data-b="2" class="grid">
    <div class="box b1"><b>🔥 Heat (Q)</b><br>energy that flows <b>spontaneously</b> because of a temperature difference. Unit: joule (J).</div>
    <div class="box b2"><b>⚙️ Work (W)</b><br>energy transferred by a <b>force acting through a displacement</b> (moving a piston, stirring, electric current through a resistor). Unit: J.</div>
    <div class="box b3"><b>🔋 Internal energy (U)</b><br>energy of the <b>random, disordered motion</b> of atoms and molecules, plus potential energy between and within them. Unit: J.</div>
  </div>
  <ul data-b="3">
    <li>A body <b>never contains heat</b>. Heat shows up only <b>as it crosses the boundary</b>, so it is a transient phenomenon. The same is true of work.</li>
    <li>Heat is a <b>microscopic</b> transfer: many particles exchanging energy through individual collisions, with no macroscopic force or displacement.</li>
    <li>Heat transfer obeys <b>conservation of energy</b> if nothing leaks to the surroundings: heat lost by one body = heat gained by the other.</li>
    <li>Internal energy U includes kinetic energy of <b>translation, rotation and vibration</b> of molecules, potential energy <b>within molecules</b> and potential energy <b>between molecules</b>. Bulk motion of the whole system through space is <b>not</b> included.</li>
    <li>U is related to temperature, but not perfectly: U can change <b>without a temperature change</b> (for example during melting).</li>
  </ul>
  <div data-b="4" class="box trick">Think of a <b>bank account</b>. Heat and work are <b>deposits and withdrawals</b> (transfers). Internal energy is the <b>balance</b> (stored amount). You never say the account "contains deposits", just like a body never contains heat.</div>
  <h3 data-b="5">➕➖ Sign conventions (used in this module)</h3>
  <table data-b="6">
    <tr><th>Quantity</th><th>Positive (+)</th><th>Negative (−)</th></tr>
    <tr><td><b>Q</b></td><td>heat <b>enters</b> the system</td><td>heat <b>leaves</b> the system</td></tr>
    <tr><td><b>W</b> (work <b>on</b> the system)</td><td>surroundings do work on the system (e.g. gas is <b>compressed</b>)</td><td>the system does work on the surroundings (gas <b>expands</b>)</td></tr>
    <tr><td><b>ΔU</b></td><td>internal energy increases</td><td>internal energy decreases</td></tr>
  </table>
  <div data-b="7" class="box mid">⚠️ Many other books write the first law as ΔU = Q − W<sub>by</sub>, where W<sub>by</sub> is work done <b>by</b> the system. Same physics, different sign for W. This module uses <b>ΔU = Q + W</b> with W = work <b>on</b> the system. Always check which convention a problem uses.</div>
  <h3 data-b="8">💬 Activity answer</h3>
  <div data-b="9" class="qa"><p class="q"><b>When hot and cold objects touch, the hot one loses energy. Does this violate energy conservation?</b></p><p>No. The energy the hot object loses is <b>gained by the cold object</b>, so the total energy stays the same. Heat flow is a <b>transfer</b>, not a loss: Q<sub>lost</sub> = Q<sub>gained</sub> if nothing escapes to the surroundings.</p></div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Specific heat and heat capacity 🔥 <span class="badge">4.4</span></h2>
  <p data-b="1" class="sub">How stubborn is a material against warming up?</p>
  <div data-b="2" class="box b4 big"><b>Q = m c ΔT</b></div>
  <ul data-b="3">
    <li>The heat needed to change the temperature of mass m by ΔT is proportional to <b>both m and ΔT</b>.</li>
    <li><b>c = specific heat capacity</b> = heat needed to raise the temperature of <b>1 kg</b> by <b>1 °C</b>. SI unit: <b>J/(kg·°C)</b> (same as J/(kg·K)).</li>
    <li>ΔT = T<sub>final</sub> − T<sub>initial</sub>. Q is <b>positive</b> when heating and <b>negative</b> when cooling.</li>
  </ul>
  <table data-b="4">
    <tr><th>Quantity</th><th>Formula</th><th>Meaning</th></tr>
    <tr><td><b>Specific heat c</b></td><td>Q = m c ΔT</td><td>per kilogram per degree</td></tr>
    <tr><td><b>Molar specific heat C</b> (usually for gases)</td><td>Q = n C ΔT</td><td>per mole per degree</td></tr>
    <tr><td><b>Heat capacity C</b> of the whole body</td><td>C = Q / ΔT = m c</td><td>heat needed to raise the whole sample by 1 °C (unit J/°C)</td></tr>
  </table>
  <div data-b="5" class="box trick"><b>Big c</b> = "slow to heat, slow to cool", like a thick-walled pot. <b>Small c</b> = "heats up fast", like a thin metal spoon. Water is the champion among common materials.</div>
  <div data-b="6" class="box mid">⚠️ The module uses the letter C for both <b>molar specific heat</b> (Q = nCΔT) and <b>heat capacity</b> of a sample. Read the context: n and moles mean molar specific heat; mass and 1 °C for the whole sample means heat capacity.</div>
  <h3 data-b="7">📊 Table 4.4: specific heats (selected)</h3>
  <table data-b="8" class="tt">
    <tr><th>Substance</th><th>J/(kg·°C)</th><th>cal/(g·°C)</th></tr>
    <tr><td>Water (15 °C)</td><td>4186</td><td>1.00</td></tr>
    <tr><td>Ice (−5 °C)</td><td>2090</td><td>0.50</td></tr>
    <tr><td>Steam (100 °C)</td><td>2010</td><td>0.48</td></tr>
    <tr><td>Alcohol (ethyl)</td><td>2400</td><td>0.58</td></tr>
    <tr><td>Wood</td><td>1700</td><td>0.41</td></tr>
    <tr><td>Aluminum</td><td>900</td><td>0.215</td></tr>
    <tr><td>Marble</td><td>860</td><td>0.21</td></tr>
    <tr><td>Glass</td><td>837</td><td>0.200</td></tr>
    <tr><td>Iron</td><td>448</td><td>0.107</td></tr>
    <tr><td>Copper</td><td>387</td><td>0.0924</td></tr>
    <tr><td>Brass</td><td>380</td><td>0.092</td></tr>
    <tr><td>Silver</td><td>234</td><td>0.056</td></tr>
    <tr><td>Mercury</td><td>140</td><td>0.033</td></tr>
    <tr><td>Gold</td><td>129</td><td>0.0308</td></tr>
    <tr><td>Lead</td><td>128</td><td>0.0305</td></tr>
  </table>
  <ul data-b="9">
    <li><b>Unit link:</b> 1 cal = 4.186 J, so 1 kcal = 4186 J. Also, <b>cal/(g·°C) = kcal/(kg·°C)</b> numerically (water: 1.00 either way).</li>
    <li>Sand gets much hotter than water in the same sunshine because water has a much <b>higher specific heat</b>: it absorbs more heat per degree.</li>
  </ul>
  <div data-b="10" class="box mid">⚠️ The module's worked example uses c<sub>ice</sub> = 0.49 cal/(g·°C), while Table 4.4 lists 0.50. Both are fine; the tiny difference barely changes the answer.</div>
  <h3 data-b="11">✍️ Worked example</h3>
  <p data-b="12">How much heat warms 2.0 kg of water from 20 °C to 80 °C?</p>
  <ol data-b="13">
    <li>Q = m c ΔT = (2.0)(4186)(80 − 20) = 5.02×10⁵ J.</li>
    <li>That is about <b>5.0×10⁵ J</b> (or ≈ 120 kcal). ✅</li>
  </ol>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Latent heat and the heating curve 🔥 <span class="badge">4.4</span></h2>
  <p data-b="1" class="sub">Heat goes in but the temperature does not move</p>
  <div data-b="2" class="box b4 big"><b>Q = ± m L</b></div>
  <ul data-b="3">
    <li><b>Latent heat</b> is the heat required per unit mass to cause a <b>phase change at constant temperature</b>.</li>
    <li><b>L</b> is the specific latent heat: the heat to change the phase of <b>1 kg</b>. Unit: J/kg.</li>
    <li><b>+</b> when energy <b>enters</b> (melting, boiling). <b>−</b> when energy <b>leaves</b> (freezing, condensing).</li>
    <li>During a phase change the energy changes the <b>potential energy between molecules</b>, not their average kinetic energy, so the temperature stays constant.</li>
  </ul>
  <div data-b="4" class="grid">
    <div class="box b1"><b>Latent heat of fusion L<sub>f</sub></b><br>solid ⇄ liquid at constant T.<br>Water: <b>333.7 kJ/kg</b> (≈ 3.33×10⁵ J/kg = <b>80 kcal/kg</b>).</div>
    <div class="box b2"><b>Latent heat of vaporization L<sub>v</sub></b><br>liquid ⇄ gas at constant T.<br>Water: <b>2256 kJ/kg</b> (≈ 2.26×10⁶ J/kg = <b>540 kcal/kg</b>).</div>
  </div>
  <div data-b="5" class="box mid">⚠️ The module writes "L<sub>V</sub> = 2256 kJ" without "/kg". The correct unit is <b>kJ per kilogram</b>.</div>
  <div data-b="6" class="box trick">Boiling takes about <b>7 times</b> more energy than melting (540 vs 80 kcal/kg). Making steam is energy-hungry, which is why steam burns are so bad and why steam is a great fire-fighting agent.</div>
  <h3 data-b="7">📊 Table 4.5: selected values</h3>
  <table data-b="8" class="tt">
    <tr><th>Substance</th><th>Melting pt (°C)</th><th>L<sub>f</sub> (J/kg)</th><th>Boiling pt (°C)</th><th>L<sub>v</sub> (J/kg)</th></tr>
    <tr><td>Water</td><td>0.00</td><td>3.33×10⁵</td><td>100.00</td><td>2.26×10⁶</td></tr>
    <tr><td>Ethyl alcohol</td><td>−114</td><td>1.04×10⁵</td><td>78</td><td>8.54×10⁵</td></tr>
    <tr><td>Nitrogen</td><td>−209.97</td><td>2.55×10⁴</td><td>−195.81</td><td>2.01×10⁵</td></tr>
    <tr><td>Oxygen</td><td>−218.79</td><td>1.38×10⁴</td><td>−182.97</td><td>2.13×10⁵</td></tr>
    <tr><td>Lead</td><td>327.3</td><td>2.45×10⁴</td><td>1750</td><td>8.70×10⁵</td></tr>
    <tr><td>Aluminum</td><td>660</td><td>3.97×10⁵</td><td>2450</td><td>1.14×10⁷</td></tr>
    <tr><td>Copper</td><td>1083</td><td>1.34×10⁵</td><td>1187</td><td>5.06×10⁶</td></tr>
    <tr><td>Silver</td><td>960.80</td><td>8.82×10⁴</td><td>2193</td><td>2.33×10⁶</td></tr>
    <tr><td>Gold</td><td>1063.00</td><td>6.44×10⁴</td><td>2660</td><td>1.58×10⁶</td></tr>
  </table>
  <h3 data-b="9">🌡️ Ice to steam: the five stages</h3>
  <div data-b="10" class="flow">
    <div class="step b1">① Warm the ice up to 0 °C: <b>Q = m c<sub>ice</sub> ΔT</b></div><div class="arrow">⬇</div>
    <div class="step b2">② Melt it at 0 °C (temperature flat): <b>Q = m L<sub>f</sub></b></div><div class="arrow">⬇</div>
    <div class="step b3">③ Warm the water from 0 to 100 °C: <b>Q = m c<sub>water</sub> ΔT</b></div><div class="arrow">⬇</div>
    <div class="step b4">④ Boil it at 100 °C (temperature flat): <b>Q = m L<sub>v</sub></b></div><div class="arrow">⬇</div>
    <div class="step b1">⑤ Warm the steam above 100 °C: <b>Q = m c<sub>steam</sub> ΔT</b></div>
  </div>
  <div data-b="11" class="box trick">Heating problems that cross a phase change need <b>one Q for every stage</b>, then you <b>add them up</b>. Use mc ΔT on the sloping parts and mL on the flat parts of the graph.</div>
  <h3 data-b="12">✍️ Worked example 1 (module)</h3>
  <p data-b="13">How much heat is needed to change a 40 g ice cube from −10 °C to steam at 110 °C?</p>
  <ol data-b="14">
    <li>m = 40 g = 0.04 kg.</li>
    <li>Ice −10 → 0 °C: 0.04 × 0.49 × 10 = <b>0.196 kcal</b>.</li>
    <li>Melt: 0.04 × 80 = <b>3.2 kcal</b>.</li>
    <li>Water 0 → 100 °C: 0.04 × 1 × 100 = <b>4 kcal</b>.</li>
    <li>Boil: 0.04 × 540 = <b>21.6 kcal</b>.</li>
    <li>Steam 100 → 110 °C: 0.04 × 0.48 × 10 = <b>0.192 kcal</b>.</li>
    <li>Total = 0.196 + 3.2 + 4 + 21.6 + 0.192 = <b>29.188 kcal</b> ≈ 29.2 kcal. ✅</li>
  </ol>
  <div data-b="15" class="box b2"><b>Same answer in SI:</b> 29.188 kcal × 4186 ≈ <b>1.22×10⁵ J</b>. (Using Table 4.4 and 4.5 directly: 836 + 13 320 + 16 744 + 90 400 + 804 = 122 104 J.) Notice that <b>boiling alone is about 74%</b> of the total.</div>
  <div data-b="16" class="box mid">⚠️ In the module, the last line is labelled "ΔQ<sub>ice</sub>" but it is the <b>steam</b> heating. Just a label typo; the number is right.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Mixing and calorimetry 🔥 <span class="badge">4.4</span></h2>
  <p data-b="1" class="sub">Hot meets cold: who gives, who takes?</p>
  <div data-b="2" class="box b4 big"><b>Heat lost by hot things = Heat gained by cold things</b></div>
  <ul data-b="3">
    <li>With no loss to the surroundings, <b>ΣQ = 0</b> (add all heats, with signs) or equivalently Q<sub>lost</sub> = Q<sub>gained</sub> with all magnitudes positive.</li>
    <li>Everything ends at the <b>same final temperature T</b>. Write each ΔT as <b>(bigger − smaller)</b> so that every Q is positive, then equate.</li>
    <li><b>Check phase changes first.</b> Does the hot object have enough energy to melt all the ice or boil all the water? Decide that before assuming a final temperature.</li>
  </ul>
  <div data-b="4" class="box trick">Process: <b>① list who is hot, who is cold ② write Q for each piece (add mL where a phase changes) ③ set Q lost = Q gained ④ solve for T</b>.</div>
  <h3 data-b="5">✍️ Worked example 2 (module): molten lead into an iron form</h3>
  <p data-b="6">90 g of molten lead at 327.3 °C (its melting point) is poured into a 300 g iron casting form at 20.0 °C. Final temperature? (L<sub>f</sub> lead = 2.45×10⁴ J/kg, c<sub>lead</sub> = 128, c<sub>iron</sub> = 448 J/kg·°C)</p>
  <ol data-b="7">
    <li>Lead <b>solidifies</b>: Q₁ = m L<sub>f</sub> = (0.090)(2.45×10⁴) = <b>2205 J</b> released.</li>
    <li>Solid lead then <b>cools</b> to T: Q₂ = (0.090)(128)(327.3 − T) = 11.52 (327.3 − T).</li>
    <li>Iron <b>absorbs</b>: Q₃ = (0.300)(448)(T − 20) = 134.4 (T − 20).</li>
    <li>Set Q₁ + Q₂ = Q₃: 2205 + 3770.5 − 11.52 T = 134.4 T − 2688.</li>
    <li>8663.5 = 145.92 T, so <b>T ≈ 59.4 °C</b>. ✅</li>
  </ol>
  <div data-b="8" class="box mid">⚠️ The module's printed solution for this example is garbled, so the steps above are redone from scratch. The final value is about <b>59 °C</b>. It sits well below lead's melting point and iron's, so our assumption (lead fully solid at the end) holds.</div>
  <h3 data-b="9">✍️ Activity answer: unknown liquid</h3>
  <p data-b="10">A liquid of unknown specific heat at 20 °C is mixed with water at 80 °C. Final temperature 50 °C, combined mass 240 g. In a second run, 20 g <b>less</b> of the unknown liquid goes into the same amount of water; the final temperature is 52 °C. Find the specific heat of the liquid.</p>
  <ol data-b="11">
    <li>Let m<sub>x</sub> = mass of liquid, m<sub>w</sub> = mass of water, c<sub>w</sub> = 1 cal/(g·°C).</li>
    <li><b>Run 1:</b> liquid gains m<sub>x</sub> c (50 − 20) = m<sub>x</sub> c (30). Water loses m<sub>w</sub> (1)(80 − 50) = m<sub>w</sub> (30). So <b>m<sub>x</sub> c = m<sub>w</sub></b>.</li>
    <li><b>Run 2:</b> (m<sub>x</sub> − 20) c (52 − 20) = m<sub>w</sub> (1)(80 − 52), i.e. 32 c (m<sub>x</sub> − 20) = 28 m<sub>w</sub>.</li>
    <li>Substitute m<sub>w</sub> = m<sub>x</sub> c: 32 (m<sub>x</sub> − 20) = 28 m<sub>x</sub>, so 4 m<sub>x</sub> = 640, <b>m<sub>x</sub> = 160 g</b>.</li>
    <li>Then m<sub>w</sub> = 240 − 160 = 80 g, and c = m<sub>w</sub> / m<sub>x</sub> = 80 / 160 = <b>0.50 cal/(g·°C)</b>.</li>
    <li>In SI: 0.50 × 4187 ≈ <b>2.1×10³ J/(kg·°C)</b>. ✅ (Similar to alcohol.)</li>
  </ol>
  <h3 data-b="12">✍️ Practice: steam into ice</h3>
  <div data-b="13" class="qa"><p class="q"><b>20 g of steam at 100 °C is added to 60 g of ice at 0 °C. Final equilibrium temperature?</b></p><p>Steam condensing gives 20 × 540 = 10 800 cal. Melting the ice needs 60 × 80 = 4800 cal and warming that water to 100 °C needs 60 × 1 × 100 = 6000 cal, total 10 800 cal. These match exactly, so everything ends as <b>water at 100 °C</b>. Check with the algebra: 20(540) + 20(1)(100 − T) = 60(80) + 60(1)(T − 0) gives 80 T = 8000, so <b>T = 100 °C</b>. (With the SI table values the steam has a hair more energy than needed, about 0.05 g stays as steam, so the answer is still 100 °C.)</p></div>
</section>

<!-- 8 -->
<section id="c8" class="s4">
  <h2>8️⃣ Heat transfer mechanisms 🔥 <span class="badge">4.5</span></h2>
  <p data-b="1" class="sub">Four ways heat gets from here to there (especially in a fire)</p>
  <table data-b="2">
    <tr><th>Mechanism</th><th>How it works</th><th>Needs a medium?</th><th>Fire example</th></tr>
    <tr><td><b>Conduction</b></td><td>vibrating particles pass energy to neighbours</td><td>yes (mainly <b>solids</b>)</td><td>metal beams, metal door handles</td></tr>
    <tr><td><b>Convection</b></td><td>the heated fluid itself <b>moves</b> and carries energy</td><td>yes (<b>liquids and gases</b>)</td><td>hot gases rising through stairwells and lift shafts</td></tr>
    <tr><td><b>Radiation</b></td><td>electromagnetic waves (like light)</td><td><b>no</b>, works in a vacuum</td><td>heater igniting a rack of clothes</td></tr>
    <tr><td><b>Direct burning</b></td><td>flame touches fuel and spreads along it</td><td>fuel in contact</td><td>fire running along wood, candle touching an object</td></tr>
  </table>
  <p data-b="3">Often <b>all four happen at once</b> in a fire. To contain heat, these processes must be prevented.</p>
  <h3 data-b="4">🔩 Conduction</h3>
  <ul data-b="5">
    <li>Most obvious in solids. A solid's particles gain kinetic energy and vibrate harder, passing energy from particle to particle.</li>
    <li>Good conductors have particles close together. <b>Metals</b> (copper, aluminium, silver) are best because of their <b>free electrons</b>.</li>
    <li>All <b>liquids (except mercury) and gases are poor conductors</b>.</li>
    <li>An <b>insulator</b> can <b>trap heat</b> and cause a build-up until ignition temperature, such as a faulty electric blanket under pillows.</li>
  </ul>
  <h3 data-b="6">♨️ Convection</h3>
  <ul data-b="7">
    <li>Only in liquids and gases, because the particles in solids cannot leave their fixed positions.</li>
    <li>Heated fluid expands, becomes <b>less dense</b> and <b>rises</b>. Cooler fluid moves in to replace it, gets heated, and a <b>convection current</b> is set up.</li>
    <li>In a fire, the incoming cool air also gives the flames a continuous supply of <b>oxygen</b>.</li>
  </ul>
  <h3 data-b="8">☀️ Radiation</h3>
  <ul data-b="9">
    <li>Heat from the sun reaches us this way. It travels as electromagnetic waves, like light or radio waves.</li>
    <li>Radiant energy falling on a body can be <b>absorbed</b> (body warms), <b>transmitted</b> (passes through clear materials such as glass, which does not heat up) or <b>reflected</b> (shiny silver surfaces).</li>
    <li><b>Black and dull</b> surfaces absorb and radiate best. <b>White and shiny</b> surfaces are poor absorbers. That is the reason for the silver coating on a fire-fighter's jacket.</li>
    <li><b>Inverse-square law:</b> the heat received falls with the square of the distance. Double the distance, get <b>one quarter</b> of the energy.</li>
    <li>A magnifying glass can concentrate sunlight enough to ignite flammable material.</li>
  </ul>
  <h3 data-b="10">🔥 Direct burning</h3>
  <p data-b="11">The flame touches other fuel and the fire follows any <b>continuous line of fuel</b>, such as along a piece of wood to others in contact with it.</p>
  <div data-b="12" class="box trick"><b>C</b>onduction = <b>C</b>ontact through a solid. <b>C</b>onvection = <b>C</b>urrents in fluids. <b>R</b>adiation = <b>R</b>ays, no medium. <b>D</b>irect burning = <b>D</b>irect flame touch.</div>
  <h3 data-b="13">💬 Activity answers</h3>
  <div data-b="14" class="qa"><p class="q"><b>How can fire spread by conduction from one room to the next, and how can we prevent it?</b></p><p>Heat travels along <b>metal beams, pipes, ducts, door frames and metal doors or handles</b> that pass through or touch both rooms. The metal gets hot on the burning side and conducts heat to the far side until combustibles there reach ignition temperature. <b>Prevention:</b> insulate or fire-protect metal structure, use <b>fire-rated doors and walls</b> (poor conductors), break the metal path with non-conducting barriers, keep combustibles away from walls and metalwork that could get hot, and cool the far side with water.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>A vacuum flask has a vacuum between two walls. How does it keep contents hot?</b></p><p>A <b>vacuum has no particles</b>, so there is no <b>conduction</b> and no <b>convection</b> across it. Silvered walls <b>reflect radiation</b>. Only a slow leak through the cap and neck remains, so the contents stay much hotter than in an ordinary container.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>Why is water so effective as a fire extinguishing agent? Would other liquids do the same?</b></p><p>Water has a very <b>high specific heat</b> (4186 J/kg·°C), so each kilogram absorbs a lot of heat per degree. It also has a very <b>high latent heat of vaporization</b> (2256 kJ/kg), so turning it to steam removes an enormous amount of heat from the fire. Most other liquids have lower specific and latent heats (for example ethyl alcohol: 2400 J/kg·°C and 8.5×10⁵ J/kg), so they cool less per kilogram, and some are even flammable. Water is also cheap and plentiful.</p></div>
</section>

<!-- 9 -->
<section id="c9" class="s1">
  <h2>9️⃣ The first law of thermodynamics 🔥 <span class="badge">4.6</span></h2>
  <p data-b="1" class="sub">Conservation of energy for a gas in a cylinder</p>
  <div data-b="2" class="box b4"><b>First law:</b> the change in internal energy of a system equals the <b>heat flow into the system</b> plus the <b>work done on the system</b>.</div>
  <div data-b="3" class="box b3 big"><b>ΔU = Q + W</b></div>
  <ul data-b="4">
    <li>ΔU = change in internal energy, Q = heat added to the system, W = work done <b>on</b> the system.</li>
    <li>Picture a gas in a cylinder with a movable piston. Heat can flow in or out when temperatures differ, and work is done when the piston pushes in or the gas pushes it out.</li>
    <li><b>Work and pressure:</b> for constant pressure the work done <b>on</b> the gas is <b>W = −P ΔV</b>. Compressing (ΔV &lt; 0) gives W positive. Expanding (ΔV &gt; 0) gives W negative: the gas does work.</li>
    <li>On a P–V graph, <b>work = area under the curve</b>.</li>
    <li>Q and W <b>depend on the path</b> taken, but <b>ΔU depends only on the initial and final states</b>.</li>
  </ul>
  <div data-b="5" class="box trick">ΔU = Q + W reads: <b>stored energy changes by what you pour in as heat plus what you push in as work</b>. Heat in, work in: U goes up. Heat out, work out (expansion): U goes down.</div>
  <div data-b="6" class="box mid">⚠️ The module writes "W = PΔV is the work done on the system (or by the system)", which is loose. With the ΔU = Q + W convention, the work <b>on</b> a gas at constant pressure is <b>−PΔV</b>. Equivalent forms: ΔU = Q − PΔV, or ΔU = Q − W<sub>by</sub> with W<sub>by</sub> = +PΔV.</div>
  <div data-b="7" class="grid">
    <div class="box ok">✅ Heat <b>absorbed</b>: Q &gt; 0. Gas <b>compressed</b>: W &gt; 0. Both raise U.</div>
    <div class="box bad">❌ Heat <b>released</b>: Q &lt; 0. Gas <b>expands</b>: W &lt; 0. Both lower U.</div>
  </div>
</section>

<!-- 10 -->
<section id="c10" class="s2">
  <h2>🔟 Special thermodynamic processes 🔥 <span class="badge">4.6</span></h2>
  <p data-b="1" class="sub">One condition, and the first law simplifies</p>
  <table data-b="2">
    <tr><th>Process</th><th>Condition</th><th>First law becomes</th><th>Meaning</th></tr>
    <tr><td><b>Isolated system</b></td><td>Q = 0 and W = 0</td><td><b>ΔU = 0</b></td><td>internal energy is constant</td></tr>
    <tr><td><b>Cyclic</b></td><td>returns to the start, ΔU = 0</td><td><b>Q = −W</b></td><td>heat in = net work out</td></tr>
    <tr><td><b>Isochoric</b></td><td>constant volume, W = 0</td><td><b>ΔU = Q</b></td><td>all heat goes into internal energy</td></tr>
    <tr><td><b>Adiabatic</b></td><td>no heat exchange, Q = 0</td><td><b>ΔU = W</b></td><td>change in U comes only from work</td></tr>
    <tr><td><b>Isothermal</b></td><td>constant T, ΔU = 0 (ideal gas)</td><td><b>Q = −W</b></td><td>heat in = work done by the gas</td></tr>
    <tr><td><b>Isobaric</b></td><td>constant pressure</td><td><b>ΔU = Q − PΔV</b></td><td>W = −PΔV</td></tr>
  </table>
  <div data-b="3" class="box trick"><b>iso-</b> means "same". <b>Iso-bar-ic</b> = same <b>pressure</b> (bar). <b>Iso-chor-ic</b> = same <b>volume</b> (chora = space). <b>Iso-therm-al</b> = same <b>temperature</b>. <b>A-diabatic</b> = no heat passes through.</div>
  <h3 data-b="4">🔍 Details to remember</h3>
  <ul data-b="5">
    <li><b>Cyclic (engines):</b> the gas returns to its initial state each cycle, so ΔU = 0 over a full cycle. Net heat in equals net work out. On a P–V graph, the <b>enclosed area</b> equals the net work. A <b>clockwise</b> loop means the gas does net work; a <b>counter-clockwise</b> loop means net work is done <b>on</b> the gas.</li>
    <li><b>Adiabatic free expansion:</b> a gas expands into a vacuum. Q = 0 and W = 0, so ΔU = 0: the internal energy does not change.</li>
    <li><b>Isothermal (ideal gas):</b> ΔU = 0 only because U depends on T alone for an ideal gas. The work done on the gas is <b>W = −nRT ln(V₂/V₁) = nRT ln(V₁/V₂)</b>. (R = 8.314 J/mol·K, T in kelvin.)</li>
    <li><b>Isobaric:</b> work is the rectangle under a horizontal line on the P–V graph, |W| = PΔV.</li>
    <li><b>Ideal monatomic gas:</b> U = (3/2) n R T, so ΔU = (3/2) n R ΔT. This lets you turn ΔU into a temperature change.</li>
  </ul>
  <div data-b="6" class="box mid">⚠️ <b>Isothermal does NOT mean Q = 0.</b> It means ΔT = 0. Heat flows in or out to keep the temperature constant. <b>Adiabatic</b> is the one with Q = 0, and its temperature <b>does</b> change.</div>
</section>

<!-- 11 -->
<section id="c11" class="s3">
  <h2>1️⃣1️⃣ First-law worked examples <span class="badge">4.6</span></h2>
  <p data-b="1" class="sub">Always write the signs of Q and W before you calculate</p>
  <h3 data-b="2">✍️ Example 1 (module): gas that does more work than it gets as heat</h3>
  <p data-b="3">5000 J of heat is added to 2 mol of an ideal monatomic gas at 500 K, while the gas does 7500 J of work. Final temperature?</p>
  <ol data-b="4">
    <li>Q = +5000 J (heat in). The gas does work, so W = −7500 J (work on the gas).</li>
    <li>ΔU = Q + W = 5000 − 7500 = <b>−2500 J</b>. The gas uses 2500 J of its internal energy.</li>
    <li>ΔU = (3/2) n R ΔT, so ΔT = ΔU / (1.5 n R) = −2500 / (1.5 × 2 × 8.314) = −2500 / 24.94 ≈ <b>−100 K</b>.</li>
    <li>T<sub>final</sub> = 500 − 100 = <b>≈ 400 K</b>. ✅</li>
  </ol>
  <h3 data-b="5">✍️ Example 2 (module): heat out, work in</h3>
  <p data-b="6">2000 J of heat leaves the system and 2500 J of work is done on the system. Find ΔU.</p>
  <ol data-b="7">
    <li>Q = −2000 J (leaves). W = +2500 J (work on).</li>
    <li>ΔU = Q + W = −2000 + 2500 = <b>+500 J</b>. Internal energy <b>increases by 500 J</b>. ✅</li>
  </ol>
  <div data-b="8" class="box mid">⚠️ <b>Typo in the module.</b> Its printed solution says "ΔU = −2000 + 3000 = 1000 J" and then "increases by 4500 J". These numbers do not match the question (2500 J of work). The correct answer is <b>+500 J</b>.</div>
  <h3 data-b="9">✍️ Activity: isothermal expansion</h3>
  <p data-b="10">1.0 mol of ideal gas at 0.0 °C expands from 3.0 L to 10.0 L. (a) Work done on the gas? (b) Heat transferred?</p>
  <ol data-b="11">
    <li>T = 273.15 K. Isothermal: ΔU = 0.</li>
    <li>(a) W = −nRT ln(V₂/V₁) = −(1)(8.314)(273.15) ln(10/3) = −2271 × 1.204 ≈ <b>−2.73×10³ J</b>. Negative: the gas does 2.73 kJ of work.</li>
    <li>(b) ΔU = Q + W = 0, so Q = −W = <b>+2.73×10³ J</b>. Heat <b>flows into</b> the gas from the surroundings. ✅</li>
  </ol>
  <div data-b="12" class="box trick">Isothermal expansion: the gas does work, so it must <b>receive the same amount of heat</b> to stay at the same temperature. Work out = heat in.</div>
  <div data-b="13" class="box b3"><b>Four-step recipe for first-law problems</b><ol><li>Pick the sign convention (here: Q and W <b>into</b> the system are +).</li><li>Write the known quantities with signs.</li><li>Use ΔU = Q + W (or a simplified version from the process).</li><li>If you need temperature, use ΔU = (3/2) n R ΔT for a monatomic ideal gas.</li></ol></div>
</section>

<!-- 12 -->
<section id="c12" class="s4">
  <h2>1️⃣2️⃣ Review questions with answers <span class="badge">end of chapter</span></h2>
  <p data-b="1" class="sub">Your chapter problems, solved. A few are repeated in the module, so they are merged here</p>
  <div data-b="2" class="qa"><p class="q"><b>Distinguish among temperature, heat and internal energy.</b></p><p><b>Temperature</b> tells whether objects are in thermal equilibrium (related to the average random kinetic energy of molecules). <b>Heat</b> is energy transferred across a boundary because of a temperature difference. <b>Internal energy</b> is all the microscopic energy (kinetic and potential) stored in the system.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>What is wrong with: "Given any two objects, the one with the higher temperature contains more heat."?</b></p><p>Objects do not contain heat. Heat is energy in transit. Also, how much internal energy a body holds depends on its <b>mass and material</b> as well as its temperature, so a hot teaspoon holds less energy than a large cooler tank of water.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>The temperature of a silver bar rises by 10.0 °C when it absorbs 1.23 kJ of heat. Mass = 525 g. Specific heat of silver?</b></p><p>c = Q / (m ΔT) = 1230 / (0.525 × 10.0) ≈ <b>234 J/(kg·°C)</b>. It matches Table 4.4.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>Heat needed to raise 1 g of ice from −10 °C to steam at 110 °C?</b></p><p>Using SI values: ice 0.001 × 2090 × 10 = 20.9 J; melt 333 J; water 0.001 × 4186 × 100 = 418.6 J; boil 2260 J; steam 0.001 × 2010 × 10 = 20.1 J. Total ≈ <b>3.05×10³ J</b> (≈ 730 cal). The module writes −100 C and 1100 C, which are typos for −10 °C and 110 °C.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>A 50.0 g copper sample at 25.0 °C receives 1200 J of heat. Final temperature?</b></p><p>ΔT = Q / (m c) = 1200 / (0.0500 × 387) = 62.0 °C. T<sub>final</sub> = 25.0 + 62.0 = <b>87.0 °C</b>.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>A system absorbs 35 J of heat and does 11 J of work. (a) Initial U = 205 J: final U? (b) A different path to the same final state does 15 J of work: heat transferred?</b></p><p>(a) ΔU = Q − W<sub>by</sub> = 35 − 11 = +24 J, so U<sub>final</sub> = 205 + 24 = <b>229 J</b>. (b) Same final state means the same ΔU = 24 J. Q = ΔU + W<sub>by</sub> = 24 + 15 = <b>39 J</b> absorbed. (ΔU is path independent. Q and W are not.)</p></div>
  <div data-b="8" class="qa"><p class="q"><b>A gas is compressed at constant 0.800 atm from 9.00 L to 2.00 L. During this, 400 J of energy leaves as heat. (a) Work done on the gas? (b) ΔU?</b></p><p>(a) P = 0.800 × 1.013×10⁵ = 8.10×10⁴ Pa. ΔV = −7.00 L = −7.00×10⁻³ m³. W = −PΔV = +(8.10×10⁴)(7.00×10⁻³) ≈ <b>+567 J</b>. (b) ΔU = Q + W = −400 + 567 ≈ <b>+167 J</b>.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>A gas in a vertical cylinder has a piston of mass 2 kg and radius 1 cm. 5 J of heat is added and the piston rises 2.4 cm. Find (a) the work done by the gas, (b) ΔU. (P<sub>atm</sub> = 10⁵ Pa)</b></p><p>The gas pushes against the atmosphere and the piston's weight. A = π(0.01)² = 3.14×10⁻⁴ m². Force = P<sub>atm</sub>A + mg = 31.4 + 19.6 = 51.0 N. (a) W<sub>by</sub> = F d = 51.0 × 0.024 ≈ <b>1.22 J</b>. (b) ΔU = Q − W<sub>by</sub> = 5 − 1.22 ≈ <b>3.78 J</b>.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>A system's internal energy decreases by 500 J while 220 J of work is done on it. Heat transferred?</b></p><p>ΔU = Q + W, so Q = ΔU − W = −500 − 220 = <b>−720 J</b>. 720 J of heat <b>leaves</b> the system.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>A gas follows the triangular cycle A→B→C→A on a P–V diagram: A(6 m³, 2 kPa), B(10 m³, 8 kPa), C(10 m³, 2 kPa). (a) Net heat per cycle? (b) Net heat if the path is reversed (ACBA)?</b></p><p>Enclosed area = ½ × base × height = ½ × (10 − 6) m³ × (8 − 2) kPa = <b>12 kJ</b>. The path A→B→C→A goes clockwise, so the gas does <b>12 kJ</b> of net work. In a full cycle ΔU = 0, so Q = −W: (a) net heat input = <b>+12 kJ</b>. (b) Reversed (counter-clockwise), the gas has 12 kJ of work done on it, so net heat = <b>−12 kJ</b> (12 kJ leaves the gas).</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ 1-page cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Zeroth law: A~B, B~C ⟹ A~C<br>Same temperature = equilibrium</div>
    <div class="box trick">T<sub>F</sub> = 1.8 T<sub>C</sub> + 32<br>T<sub>K</sub> = T<sub>C</sub> + 273.15</div>
    <div class="box trick">Any scale: (X − ice) / (steam − ice) is the same on all scales</div>
    <div class="box trick">ΔL = αL₀ΔT<br>β = 2α · γ = 3α</div>
    <div class="box trick">Q = mcΔT (c water = 4186 J/kg·°C)<br>Q = nCΔT · C = mc</div>
    <div class="box trick">Q = ±mL<br>L<sub>f</sub> water = 3.33×10⁵ J/kg<br>L<sub>v</sub> water = 2.26×10⁶ J/kg</div>
    <div class="box trick">Mixing: Q lost = Q gained</div>
    <div class="box trick">Conduction (solids) · Convection (fluids) · Radiation (no medium) · Direct burning</div>
    <div class="box trick">Radiation: double distance, ¼ the energy</div>
    <div class="box trick">First law: ΔU = Q + W<br>W on gas = −PΔV</div>
    <div class="box trick">Isochoric W = 0 · Adiabatic Q = 0<br>Isothermal ΔU = 0 · Cyclic ΔU = 0</div>
    <div class="box trick">Isothermal: W = −nRT ln(V₂/V₁)<br>Monatomic: ΔU = (3/2)nRΔT</div>
  </div>
  <div data-b="2" class="box bad">
    <b>🚨 Top exam traps</b>
    <ul>
      <li>Saying a body <b>contains heat</b>. It has internal energy; heat is transfer.</li>
      <li>Using Q = mcΔT during a <b>phase change</b>, where you need Q = mL instead.</li>
      <li>Forgetting a stage in ice-to-steam problems (five stages, five terms).</li>
      <li>Mixing grams with kg, or cal with J, in the same equation.</li>
      <li>Wrong ΔT sign in mixing: write each as <b>bigger minus smaller</b>.</li>
      <li>Not checking whether all the ice melts or all the steam condenses before solving for T.</li>
      <li>Using °C instead of <b>kelvin</b> in PV = nRT or in nRT ln(V₂/V₁).</li>
      <li>Adding or subtracting 32 or 273.15 to a temperature <b>difference</b>.</li>
      <li>Getting the sign of W wrong: <b>compression gives W &gt; 0</b>, expansion gives W &lt; 0 (with ΔU = Q + W).</li>
      <li>Thinking isothermal means no heat flow. It means no <b>temperature</b> change.</li>
      <li>Using β = 2α for volume, or γ = 3α for area.</li>
    </ul>
  </div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. State the zeroth law of thermodynamics.</b></p><p>If A is in thermal equilibrium with B, and B with C, then A is in thermal equilibrium with C.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. How do temperature and heat differ?</b></p><p>Temperature is a property that shows if objects are in equilibrium. Heat is energy transferred because of a temperature difference.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Convert 25 °C to °F and K.</b></p><p>T<sub>F</sub> = 1.8(25) + 32 = 77 °F. T<sub>K</sub> = 25 + 273.15 = 298.15 K.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Convert 98.6 °F to °C.</b></p><p>(5/9)(98.6 − 32) = 37 °C.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. How are the coefficients of linear, areal and volume expansion related?</b></p><p>β = 2α and γ = 3α.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. A 2 m steel rod (α = 12×10⁻⁶ K⁻¹) is heated by 50 °C. How much does it lengthen?</b></p><p>ΔL = (12×10⁻⁶)(2)(50) = 1.2×10⁻³ m = 1.2 mm.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Does a hot body contain more heat than a cold body?</b></p><p>No. Bodies do not contain heat. Heat is energy in transit. They have internal energy.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Define internal energy.</b></p><p>The energy of the random microscopic motion (translation, rotation, vibration) plus potential energy within and between molecules. Bulk motion of the whole system is not included.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Heat needed to warm 0.50 kg of water from 20 °C to 30 °C?</b></p><p>Q = (0.50)(4186)(10) = 2.1×10⁴ J.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Why does the temperature stay constant while ice melts?</b></p><p>The energy goes into changing the potential energy between molecules (breaking the solid structure), not into their kinetic energy.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Heat needed to melt 2 kg of ice at 0 °C?</b></p><p>Q = mL<sub>f</sub> = 2 × 3.33×10⁵ = 6.66×10⁵ J.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Name the heat transfer modes. Which needs no medium?</b></p><p>Conduction, convection, radiation (and direct burning in fire science). Radiation needs no medium.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Why are metals good conductors of heat?</b></p><p>Their particles are close together and they have free electrons that carry energy easily.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. State the first law of thermodynamics.</b></p><p>ΔU = Q + W: the change in internal energy equals the heat added plus the work done on the system.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. What is W in an isochoric process?</b></p><p>Zero, because the volume does not change. So ΔU = Q.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. What is ΔU for an ideal gas in an isothermal process?</b></p><p>Zero, since U depends only on temperature for an ideal gas. So Q = −W.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. What does the first law give for an adiabatic process?</b></p><p>Q = 0, so ΔU = W.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. What is true of Q and W over one complete cycle?</b></p><p>ΔU = 0, so Q = −W: net heat in equals net work out.</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. A system absorbs 100 J of heat and does 30 J of work. Find ΔU.</b></p><p>ΔU = 100 − 30 = +70 J.</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. An object is moved to twice the distance from a radiant heater. What fraction of the heat does it receive?</b></p><p>One quarter (inverse-square law).</p></div>
</section>

<footer>🍀 Zeroth law, expansion, Q = mcΔT, latent heat, heat transfer and the first law: master these and you're ready. Go ace that exam! 🔥🚀</footer>

</div>`
};
