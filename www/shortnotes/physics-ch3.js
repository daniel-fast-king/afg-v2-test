window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["physics-ch3"] = {
  title: "Fluid Mechanics",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Elasticity</a><a href="#c2">2️⃣ Stress/Strain</a><a href="#c3">3️⃣ Moduli</a><a href="#c4">4️⃣ Density</a><a href="#c5">5️⃣ Pressure</a><a href="#c6">6️⃣ Gauge/Abs</a><a href="#c7">7️⃣ Pascal</a><a href="#c8">8️⃣ Archimedes</a><a href="#c9">9️⃣ Flow</a><a href="#c10">🔟 Bernoulli</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">What this chapter is really about</p>
  <p data-b="2">Chapter 3 tells <b>three connected stories</b>. <b>Story 1:</b> how <b>solids</b> stretch, slide and squeeze (elasticity). <b>Story 2:</b> how <b>fluids at rest</b> push on things (density, pressure, Pascal, Archimedes). <b>Story 3:</b> how <b>fluids in motion</b> behave (continuity, Bernoulli). A <b>fluid</b> is a liquid or a gas: it keeps deforming (flows) under a shear stress.</p>
  <table data-b="3">
    <tr><th>Topic</th><th>Key formula</th><th>One-line idea</th></tr>
    <tr><td>Young's modulus</td><td>Y = F·L₀ / (A·ΔL)</td><td>stiffness against stretching</td></tr>
    <tr><td>Pressure</td><td>P = F / A</td><td>force per area, pushing perpendicular</td></tr>
    <tr><td>Pressure at depth</td><td>P = P₀ + ρgh</td><td>deeper means more pressure</td></tr>
    <tr><td>Pascal's principle</td><td>F₁/A₁ = F₂/A₂</td><td>pressure travels everywhere equally</td></tr>
    <tr><td>Archimedes</td><td>B = ρ<sub>fluid</sub>·V<sub>disp</sub>·g</td><td>buoyant force = weight of displaced fluid</td></tr>
    <tr><td>Continuity</td><td>A₁v₁ = A₂v₂</td><td>narrow pipe means fast flow</td></tr>
    <tr><td>Bernoulli</td><td>P + ½ρv² + ρgy = constant</td><td>fast fluid means low pressure</td></tr>
  </table>
  <div data-b="4" class="box trick">Solids use <b>stress and strain</b>. Still fluids use <b>ρ, g, h</b>. Moving fluids use <b>A, v, P</b>. Before any problem, ask: "Is it a solid being deformed, a fluid at rest, or a fluid moving?" That picks the formula.</div>
  <div data-b="5" class="box b4">🔥 Practise these most: <b>Young's modulus problems</b>, <b>gauge vs absolute pressure</b>, <b>hydraulic lift</b>, <b>Archimedes with apparent weight</b>, and <b>continuity plus Bernoulli together</b>.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Elastic and plastic behavior <span class="badge">3.1</span></h2>
  <p data-b="1" class="sub">What happens when you push or pull a solid</p>
  <ul data-b="2">
    <li>A solid has a definite shape and volume, but external forces can change both.</li>
    <li>A big enough force permanently deforms or breaks it. A smaller force lets it return to its original shape when removed. This is <b>elastic behavior</b>.</li>
  </ul>
  <table data-b="3">
    <tr><th>Term</th><th>Meaning</th></tr>
    <tr><td><b>Elastic material</b></td><td>regains its original shape and size when the deforming force is removed</td></tr>
    <tr><td><b>Elastic deformation</b></td><td>reversible deformation from a force within the <b>elastic limit</b></td></tr>
    <tr><td><b>Plastic deformation</b></td><td>permanent, irreversible deformation from a force beyond the elastic limit</td></tr>
    <tr><td><b>Plastic material</b></td><td>does <b>not</b> regain its original shape and size after the force is removed</td></tr>
  </table>
  <div data-b="4" class="box trick">Elastic = <b>rubber band</b> (snaps back). Plastic = <b>clay</b> (stays squashed). The <b>elastic limit</b> is the "point of no return".</div>
  <h3 data-b="5">📐 Stress and strain</h3>
  <table data-b="6">
    <tr><th>Quantity</th><th>Meaning</th><th>Unit</th></tr>
    <tr><td><b>Stress</b></td><td>force per unit area causing the deformation</td><td>N/m² = <b>Pascal (Pa)</b> (same as pressure)</td></tr>
    <tr><td><b>Strain</b></td><td>amount of deformation = change in configuration ÷ initial configuration</td><td><b>no unit</b></td></tr>
  </table>
  <div data-b="7" class="box trick">Stress is the <b>cause</b> (how hard you push per area). Strain is the <b>effect</b> (how much it changes, as a fraction).</div>
  <h3 data-b="8">✍️ Quick check</h3>
  <div data-b="9" class="qa"><p class="q"><b>Does strain have a unit?</b></p><p>No. It is a ratio of two lengths (or two volumes), so it is dimensionless.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>Why do stress and pressure share the same unit?</b></p><p>Both are force divided by area: N/m² = Pa.</p></div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ The three kinds of stress and strain 🔥 <span class="badge">3.1</span></h2>
  <p data-b="1" class="sub">Stretch, slide, squeeze</p>
  <div data-b="2" class="grid">
    <div class="box b1"><b>1. Tensile (stretch)</b><br>Equal and opposite forces <b>F⊥</b> pull the ends of a bar of area A.<br>Stress = F⊥ / A<br>Strain = ΔL / L₀</div>
    <div class="box b2"><b>2. Shear (slide)</b><br>Force <b>F∥</b> acts <b>parallel</b> to a face while the opposite face is held fixed.<br>Stress = F∥ / A<br>Strain = x / h = tan φ</div>
    <div class="box b3"><b>3. Volume (squeeze)</b><br>Pressure acts on all faces.<br>Stress = ΔP (= ΔF / A)<br>Strain = ΔV / V₀</div>
  </div>
  <div data-b="3" class="box trick">⊥ = "pulls straight out of the face", ∥ = "slides along the face". Tensile changes <b>length</b>, shear changes <b>shape</b>, volume stress changes <b>volume</b>.</div>
  <h3 data-b="4">🔵 Tensile</h3>
  <ul data-b="5">
    <li>L₀ is the original length and ΔL = L − L₀ is the stretch.</li>
    <li>Example: a rod 2.00 m long that stretches 1.0 mm has strain = 0.001 / 2.00 = 5×10⁻⁴.</li>
  </ul>
  <h3 data-b="6">🟢 Shear</h3>
  <ul data-b="7">
    <li>A rectangular block becomes a <b>parallelogram</b>. A book pushed sideways on a table is the classic example.</li>
    <li>x is how far the sheared face moves sideways and h is the height of the block.</li>
    <li>For small distortions, <b>no change in volume</b> occurs.</li>
  </ul>
  <h3 data-b="8">🟣 Volume</h3>
  <ul data-b="9">
    <li>Volume strain is the fractional change in volume: ΔV / V₀.</li>
    <li>Pressure goes up by ΔP and volume goes down. That is why ΔV is negative for a positive ΔP.</li>
  </ul>
  <div data-b="10" class="box mid">⚠️ <b>Typo watch.</b> In the module, equation (3.7) shows "volume stress = ΔV/V₀", but ΔV/V₀ is the volume <b>strain</b>. The volume <b>stress</b> is the change in force per area, <b>ΔP = ΔF/A</b>. Use ΔP for stress and ΔV/V₀ for strain.</div>
  <div data-b="11" class="box mid">⚠️ Shear strain uses <b>x / h</b>, not ΔL / L₀. Do not mix the two.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Elastic moduli 🔥 <span class="badge">3.1</span></h2>
  <p data-b="1" class="sub">How stiff is the material?</p>
  <div data-b="2" class="box b4 big"><b>Stress = elastic modulus × strain</b></div>
  <ul data-b="3">
    <li>This holds when the stress is small enough (inside the elastic limit).</li>
    <li>It matches <b>Hooke's law</b> F = kx. The elastic modulus plays the role of the spring constant.</li>
    <li>The modulus depends on the <b>material</b> and on the <b>kind of deformation</b>.</li>
  </ul>
  <table data-b="4">
    <tr><th>Modulus</th><th>Formula</th><th>Resists</th><th>Unit</th></tr>
    <tr><td><b>Young's (Y)</b></td><td>(F⊥/A) ÷ (ΔL/L₀) = F·L₀ / (A·ΔL)</td><td>change in length</td><td>Pa</td></tr>
    <tr><td><b>Shear (S)</b></td><td>(F∥/A) ÷ (x/h) = F·h / (A·x)</td><td>sliding of layers</td><td>Pa</td></tr>
    <tr><td><b>Bulk (B)</b></td><td>−ΔP ÷ (ΔV/V₀) = −V₀·ΔP / ΔV</td><td>change in volume</td><td>Pa</td></tr>
  </table>
  <div data-b="5" class="box trick"><b>Y</b>oung <b>stretches</b>, <b>S</b>hear <b>slides</b>, <b>B</b>ulk <b>squeezes</b>. Big modulus = hard to deform. Strain has no unit, so every modulus has the unit of stress (Pa).</div>
  <ul data-b="6">
    <li><b>Minus sign in B:</b> more pressure (ΔP positive) gives less volume (ΔV negative). The minus sign keeps B positive.</li>
    <li><b>Compressibility</b> = 1 / B (the reciprocal of the bulk modulus).</li>
    <li><b>Liquids</b> have only a bulk modulus. They have <b>no Young's or shear modulus</b> because a liquid cannot sustain a shearing or tensile stress. It just flows.</li>
    <li>A material with a large shear modulus is hard to bend. A large bulk modulus means it does not compress easily.</li>
  </ul>
  <h3 data-b="7">📊 Table 3.1: typical values (each ×10¹⁰ N/m²)</h3>
  <table data-b="8" class="tt">
    <tr><th>Substance</th><th>Young's</th><th>Shear</th><th>Bulk</th></tr>
    <tr><td>Tungsten</td><td>35</td><td>14</td><td>20</td></tr>
    <tr><td>Steel</td><td>20</td><td>8.4</td><td>6</td></tr>
    <tr><td>Copper</td><td>11</td><td>4.2</td><td>14</td></tr>
    <tr><td>Brass</td><td>9.1</td><td>3.5</td><td>6.1</td></tr>
    <tr><td>Aluminum</td><td>7.0</td><td>2.5</td><td>7.0</td></tr>
    <tr><td>Glass</td><td>6.5 to 7.8</td><td>2.6 to 3.2</td><td>5.0 to 5.5</td></tr>
    <tr><td>Quartz</td><td>5.6</td><td>2.6</td><td>2.7</td></tr>
    <tr><td>Water</td><td>none</td><td>none</td><td>0.21</td></tr>
    <tr><td>Mercury</td><td>none</td><td>none</td><td>2.8</td></tr>
  </table>
  <h3 data-b="9">⚡ Strain energy</h3>
  <p data-b="10">Energy stored in a stretched wire: <b>E = ½ F ΔL = ½ k x²</b>, where x = ΔL is the stretch. For a wire, k = Y·A / L₀.</p>
  <h3 data-b="11">✍️ Worked example: steel wire</h3>
  <p data-b="12">Tension 940 N. What diameter must a 10 m steel wire have if it may stretch at most 0.5 cm? (Y of steel = 20×10¹⁰ N/m²)</p>
  <ol data-b="13">
    <li>Rearrange Y = F·L₀ / (A·ΔL) for the area: <b>A = F·L₀ / (Y·ΔL)</b>.</li>
    <li>A = (940)(10) / [(20×10¹⁰)(0.005)] = 9400 / (1.0×10⁹) = <b>9.4×10⁻⁶ m²</b>.</li>
    <li>A = πr², so r = √(A/π) = √(2.99×10⁻⁶) = 1.73×10⁻³ m.</li>
    <li>Diameter d = 2r = 3.46×10⁻³ m ≈ <b>3.5 mm</b>. ✅</li>
  </ol>
  <div data-b="14" class="box trick">Wire problems: <b>convert to metres first</b> (cm → m), find the <b>area</b>, then use <b>A = πr²</b> and <b>double r</b> for the diameter.</div>
  <h3 data-b="15">✍️ Practice</h3>
  <div data-b="16" class="qa"><p class="q"><b>A steel wire of diameter 1 mm supports a tension of 0.2 kN. What order of diameter is needed for 20 kN?</b></p><p>The tension is 100 times bigger, so the area must be 100 times bigger. Area goes as d², so d goes up by √100 = 10. New diameter ≈ 10 mm = 1 cm, about 10⁻² m.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>A 30.0 kg hammer moving at 20.0 m/s hits a steel spike (d = 2.30 cm) and rebounds at 10.0 m/s after 0.110 s. Find the average strain.</b></p><p>(1) Change in momentum = 30(10 − (−20)) = 900 kg·m/s. (2) Average force = 900 / 0.110 ≈ 8.2×10³ N. (3) Area = π(0.0115)² = 4.16×10⁻⁴ m². (4) Stress = F/A ≈ 1.97×10⁷ Pa. (5) Strain = stress / Y = 1.97×10⁷ / 2.0×10¹¹ ≈ <b>9.8×10⁻⁵</b>.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>Why is the bulk modulus defined with a minus sign?</b></p><p>A positive ΔP gives a negative ΔV. The minus sign makes B a positive number.</p></div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Density and specific gravity <span class="badge">3.2</span></h2>
  <p data-b="1" class="sub">How much stuff in how much space</p>
  <div data-b="2" class="box b4 big"><b>ρ = m / V</b> (SI unit: kg/m³)</div>
  <table data-b="3">
    <tr><th>Term</th><th>Meaning</th><th>Formula</th></tr>
    <tr><td><b>Density ρ</b></td><td>mass per unit volume</td><td>ρ = m / V</td></tr>
    <tr><td><b>Weight density</b></td><td>weight per unit volume</td><td>ρg (N/m³)</td></tr>
    <tr><td><b>Specific gravity (SG)</b></td><td>density ÷ density of a standard (pure water at 4°C = 1.00×10³ kg/m³)</td><td>SG = ρ / ρ<sub>water</sub></td></tr>
  </table>
  <ul data-b="4">
    <li><b>SG has no unit</b> and is the same in any system of units.</li>
    <li>Aluminum: ρ = 2.7×10³ kg/m³, so SG = 2.7×10³ / 1.0×10³ = <b>2.7</b>.</li>
    <li>Conversion: 1 g/cm³ = 1000 kg/m³ = 1 SG-unit of water.</li>
  </ul>
  <div data-b="5" class="box trick"><b>SG &lt; 1</b> floats in water, <b>SG &gt; 1</b> sinks in water. SG is just "how many times heavier than water for the same volume".</div>
  <h3 data-b="6">✍️ Worked example: wooden sphere</h3>
  <p data-b="7">Radius 0.1 m, mass 1.0 kg. Find (a) density and (b) specific gravity.</p>
  <ol data-b="8">
    <li>V = (4/3)πr³ = (4/3)π(0.1)³ = <b>4.19×10⁻³ m³</b>.</li>
    <li>(a) ρ = m / V = 1.0 / 4.19×10⁻³ ≈ <b>2.4×10² kg/m³</b>.</li>
    <li>(b) SG = 239 / 1000 ≈ <b>0.24</b>. (Less than 1, so it floats.)</li>
  </ol>
  <div data-b="9" class="box mid">⚠️ Sphere volume uses the <b>radius cubed</b> with <b>4/3 π</b>. Do not use the diameter. Do not forget the cube.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Pressure in static fluids 🔥 <span class="badge">3.2</span></h2>
  <p data-b="1" class="sub">Why diving hurts your ears</p>
  <div data-b="2" class="box b4 big"><b>P = F / A</b> (force <b>perpendicular</b> to the surface ÷ area)</div>
  <ul data-b="3">
    <li>SI unit: N/m² = <b>Pascal (Pa)</b>.</li>
    <li>Another unit: <b>1 atm = 101.3 kPa</b> (average atmospheric pressure at sea level).</li>
  </ul>
  <h3 data-b="4">🔽 Pressure from a column of fluid</h3>
  <div data-b="5" class="box b3 big"><b>P = ρ g h</b> (fluid only) · <b>P = P₀ + ρ g h</b> (with air on top)</div>
  <p data-b="6">ρ is the fluid density, g = 9.8 m/s², h is the <b>depth below the surface</b>, P₀ is the pressure at the surface (often atmospheric).</p>
  <div data-b="7" class="grid">
    <div class="box ok">✅ All points at the <b>same level</b> in a fluid have the <b>same pressure</b>.</div>
    <div class="box ok">✅ Pressure <b>increases with depth</b>.</div>
    <div class="box ok">✅ Pressure does <b>not depend on the shape</b> of the container.</div>
  </div>
  <div data-b="8" class="box trick">Pressure only cares about <b>depth, density and g</b>. A thin tube and a wide lake of the same depth give the same pressure at the bottom.</div>
  <ul data-b="9">
    <li><b>Atmospheric pressure</b> comes from the weight of the atmosphere. It <b>decreases with altitude</b> because the air gets thinner (less dense).</li>
    <li>Density of liquids is treated as constant. In reality it increases slightly with depth because the weight of the fluid above squeezes the lower layers, but this is usually negligible.</li>
  </ul>
  <h3 data-b="10">✍️ Worked example: glass of water</h3>
  <p data-b="11">A 40 cm tall glass is filled with water to a depth of 30 cm. Find the gauge and absolute pressure at the bottom.</p>
  <ol data-b="12">
    <li>Gauge pressure = ρgh = (1000)(9.8)(0.30) = <b>2.9×10³ Pa</b> (2940 Pa).</li>
    <li>Absolute = gauge + P<sub>atm</sub> = 2940 + 1.013×10⁵ ≈ <b>1.04×10⁵ Pa</b>.</li>
  </ol>
  <div data-b="13" class="box mid">⚠️ <b>h is the depth of the water (30 cm)</b>, not the height of the glass (40 cm). Also convert cm → m.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Gauge and absolute pressure 🔥 <span class="badge">3.2</span></h2>
  <p data-b="1" class="sub">Two ways to measure the same thing</p>
  <div data-b="2" class="grid">
    <div class="box b1"><b>Gauge pressure</b><br>pressure <b>relative to the atmosphere</b><br>P<sub>gauge</sub> = P − P<sub>atm</sub></div>
    <div class="box b3"><b>Absolute pressure</b><br>the <b>total</b> pressure<br>P = P<sub>gauge</sub> + P<sub>atm</sub></div>
  </div>
  <ul data-b="3">
    <li>Gauge is <b>positive</b> above atmospheric pressure and <b>negative</b> below it.</li>
    <li>Atmospheric pressure adds to the pressure in any fluid not in a rigid closed container, because of Pascal's principle.</li>
    <li>Absolute pressure cannot be negative (fluids push, they do not pull). So the smallest possible absolute pressure is 0 and the smallest possible gauge pressure is <b>−P<sub>atm</sub></b>.</li>
  </ul>
  <div data-b="4" class="box trick">Tyre gauge reads <b>gauge</b>. Physics formulas like gas laws need <b>absolute</b>. "Gauge = reading on the dial, Absolute = dial + atmosphere."</div>
  <h3 data-b="5">✍️ Worked example: scuba diver</h3>
  <p data-b="6">A wreck lies 18.3 m under the ocean. Find the gauge and absolute pressure on the diver (ρ sea water = 1.025×10³ kg/m³).</p>
  <ol data-b="7">
    <li>Gauge = ρgh = (1025)(9.8)(18.3) ≈ <b>1.84×10⁵ Pa</b>.</li>
    <li>Absolute = 1.84×10⁵ + 1.013×10⁵ ≈ <b>2.85×10⁵ Pa</b>.</li>
  </ol>
  <h3 data-b="8">✍️ Practice</h3>
  <div data-b="9" class="qa"><p class="q"><b>Absolute pressure at 1.0×10³ m depth in the ocean (ρ = 1.025×10³ kg/m³, P₀ = 1.013×10⁵ Pa)?</b></p><p>P = P₀ + ρgh = 1.013×10⁵ + (1025)(9.8)(1000) = 1.013×10⁵ + 1.0045×10⁷ ≈ <b>1.01×10⁷ Pa</b> (about 100 atm).</p></div>
  <div data-b="10" class="qa"><p class="q"><b>A 40 cm glass with water 30 cm deep: gauge and absolute pressure at the bottom?</b></p><p>Gauge = 1000 × 9.8 × 0.30 = 2.9×10³ Pa. Absolute ≈ 1.04×10⁵ Pa.</p></div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Pascal's principle and hydraulics 🔥 <span class="badge">3.3</span></h2>
  <p data-b="1" class="sub">Small push in, big push out</p>
  <div data-b="2" class="box b3"><b>Pascal's principle:</b> pressure applied to a confined fluid is transmitted <b>equally to all regions</b> of the fluid and to the walls of the container.</div>
  <h3 data-b="3">🏗️ The hydraulic press</h3>
  <ul data-b="4">
    <li>A small force F₁ on a small piston (area A₁) makes pressure P = F₁/A₁.</li>
    <li>That same pressure reaches the large piston (area A₂) and pushes it with F₂, so P = F₂/A₂.</li>
  </ul>
  <div data-b="5" class="box b4 big"><b>F₁ / A₁ = F₂ / A₂</b> ⟹ <b>F₂ = F₁ (A₂ / A₁)</b></div>
  <div data-b="6" class="box trick">Output force = input force × <b>area ratio</b>. Bigger output piston means bigger output force. It is a <b>force multiplier</b>, but there is no free energy: the big piston moves <b>less</b> (A₁Δx₁ = A₂Δx₂, so F₁Δx₁ = F₂Δx₂, work in = work out).</div>
  <h3 data-b="7">✍️ Worked example: car lift</h3>
  <p data-b="8">Small piston area 0.20 m², large piston area 0.90 m², car weight 1.2×10⁴ N. Force needed on the small piston?</p>
  <ol data-b="9">
    <li>F₁/A₁ = F₂/A₂ ⟹ F₁ = F₂ (A₁/A₂).</li>
    <li>F₁ = (1.2×10⁴ N)(0.20 / 0.90) = <b>2.7×10³ N</b>. ✅</li>
  </ol>
  <div data-b="10" class="box mid">⚠️ Careful which area goes on top. For the <b>small input force</b> you multiply by the <b>small / large</b> ratio.</div>
  <h3 data-b="11">💬 Activity answer (group discussion)</h3>
  <p data-b="12">Conclusion: the output force is larger than the input force by the ratio A₂/A₁, but the output piston moves a shorter distance by the same ratio. <b>Applications:</b> car lifts, hydraulic brakes, excavator arms, dentist and barber chairs, hydraulic jacks, presses.</p>
</section>

<!-- 8 -->
<section id="c8" class="s4">
  <h2>8️⃣ Buoyancy and Archimedes' principle 🔥 <span class="badge">3.3.1</span></h2>
  <p data-b="1" class="sub">Why ships float and rocks feel lighter</p>
  <div data-b="2" class="box b4"><b>Archimedes' principle:</b> any body completely or partially submerged in a fluid is buoyed up by a force equal to the <b>weight of the fluid it displaces</b>.</div>
  <div data-b="3" class="box b3 big"><b>B = w<sub>displaced fluid</sub> = ρ<sub>fluid</sub> · V<sub>displaced</sub> · g</b></div>
  <ul data-b="4">
    <li><b>Why it happens:</b> pressure grows with depth, so the push up on the bottom of the object is bigger than the push down on the top. The net force is upward.</li>
    <li><b>Apparent weight</b> (weight when submerged) = true weight − B.</li>
    <li>B depends on the <b>fluid's density</b> and the <b>volume under the surface</b>, not on the object's own density.</li>
  </ul>
  <div data-b="5" class="box trick">B uses <b>ρ of the FLUID</b> and the <b>submerged volume</b>. Never use the object's density in the buoyancy formula.</div>
  <h3 data-b="6">⚖️ Float or sink?</h3>
  <table data-b="7">
    <tr><th>Condition</th><th>Result</th></tr>
    <tr><td>ρ<sub>object</sub> &lt; ρ<sub>fluid</sub> (B &gt; weight if fully under)</td><td class="t">floats (rises to the surface)</td></tr>
    <tr><td>ρ<sub>object</sub> = ρ<sub>fluid</sub></td><td>stays suspended (neutral)</td></tr>
    <tr><td>ρ<sub>object</sub> &gt; ρ<sub>fluid</sub> (B &lt; weight)</td><td class="f">sinks</td></tr>
  </table>
  <ul data-b="8">
    <li>A floating object has <b>B = weight</b>. The fraction under water = ρ<sub>object</sub> / ρ<sub>fluid</sub>.</li>
    <li>Ships float because their <b>average</b> density (steel plus the air inside) is less than water.</li>
  </ul>
  <h3 data-b="9">✍️ Finding density from two weights</h3>
  <p data-b="10">An unknown sample weighs 300 N in air and 200 N when submerged in an alcohol solution.</p>
  <ol data-b="11">
    <li>B = w<sub>air</sub> − w<sub>submerged</sub> = 300 − 200 = <b>100 N</b>.</li>
    <li>B = ρ<sub>fluid</sub> V g and w = ρ<sub>object</sub> V g. Divide: <b>w / B = ρ<sub>object</sub> / ρ<sub>fluid</sub></b>.</li>
    <li>ρ<sub>object</sub> = ρ<sub>fluid</sub> × (300 / 100) = <b>3 ρ<sub>fluid</sub></b>.</li>
  </ol>
  <div data-b="12" class="box mid">⚠️ The alcohol density number did not come through in the module text I received. Put your module's value into step 3. For example, if it is 700 kg/m³ the sample density is 3 × 700 = 2.1×10³ kg/m³.</div>
  <div data-b="13" class="box trick">Handy formula: <b>ρ<sub>object</sub> = ρ<sub>fluid</sub> × w<sub>air</sub> / (w<sub>air</sub> − w<sub>apparent</sub>)</b>. Also, SG of the object = w<sub>air</sub> / (w<sub>air</sub> − w<sub>in water</sub>).</div>
  <h3 data-b="14">✍️ Practice</h3>
  <div data-b="15" class="qa"><p class="q"><b>Lead is denser than iron and both are denser than water. Is the buoyant force on a lead object bigger, smaller or equal to that on an iron object of the same volume?</b></p><p>Equal. B = ρ<sub>water</sub> V g, and both objects displace the same volume of water. Density of the object does not matter.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>Why is the net horizontal force on an object in a still liquid zero?</b></p><p>Pressure at the same depth is the same on opposite sides, so the horizontal pushes cancel. Only the vertical (top vs bottom) pressures differ.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>Why is a beach ball hard to push under water?</b></p><p>The more of it goes under, the more water it displaces, so the upward buoyant force becomes large.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>An object weighs 50 N in air and 30 N in water. Find its density and SG.</b></p><p>B = 20 N. SG = 50/20 = 2.5, so ρ = 2.5×10³ kg/m³.</p></div>
</section>

<!-- 9 -->
<section id="c9" class="s1">
  <h2>9️⃣ Fluids in motion and continuity 🔥 <span class="badge">3.4</span></h2>
  <p data-b="1" class="sub">Fluid dynamics</p>
  <table data-b="2">
    <tr><th>Type of flow</th><th>Meaning</th></tr>
    <tr><td><b>Steady</b></td><td>velocity at any point does not change with time</td></tr>
    <tr><td><b>Incompressible</b></td><td>density stays constant (most liquids)</td></tr>
    <tr><td><b>Non-viscous</b></td><td>flows easily (water). Viscous = thick, like honey</td></tr>
    <tr><td><b>Laminar (streamline)</b></td><td>layers slide smoothly, each particle follows the same path</td></tr>
    <tr><td><b>Turbulent</b></td><td>above a certain speed flow is irregular, with energy lost to internal friction (viscosity)</td></tr>
  </table>
  <div data-b="3" class="box b3"><b>Ideal fluid assumptions</b><ul>
    <li>Non-viscous (no internal friction)</li>
    <li>Steady flow</li>
    <li>Incompressible (constant density)</li>
    <li>Irrotational (no angular momentum about any point)</li></ul></div>
  <div data-b="4" class="box trick">Ideal fluid = <b>N-S-I-I</b>: <b>N</b>on-viscous, <b>S</b>teady, <b>I</b>ncompressible, <b>I</b>rrotational.</div>
  <h3 data-b="5">🌊 Equation of continuity</h3>
  <p data-b="6">It says conservation of mass for an incompressible fluid in a tube: the amount of fluid passing every cross section in a given time is the same.</p>
  <div data-b="7" class="box b4 big"><b>A₁v₁ = A₂v₂ = constant</b></div>
  <ul data-b="8">
    <li>Av has units of volume per time (m³/s). It is the <b>flow rate</b>.</li>
    <li>If the cross-sectional area <b>decreases</b>, the speed <b>increases</b>. Example: holding your finger over a garden hose outlet makes the water shoot faster.</li>
    <li>For circular pipes A = πr² = πd²/4, so <b>halving the diameter makes the speed 4 times bigger</b>.</li>
  </ul>
  <div data-b="9" class="box trick">Narrow part = <b>fast</b>. Wide part = <b>slow</b>. Like a river: slow and wide, fast through a gorge.</div>
  <div data-b="10" class="box mid">⚠️ Use areas, not diameters, in A₁v₁ = A₂v₂. If you use diameters, <b>square</b> them: v₂ = v₁ (d₁/d₂)².</div>
</section>

<!-- 10 -->
<section id="c10" class="s2">
  <h2>🔟 Bernoulli's equation 🔥 <span class="badge">3.4.1</span></h2>
  <p data-b="1" class="sub">Speed, pressure and height in one equation</p>
  <p data-b="2">Daniel Bernoulli (18th century, Swiss). Qualitatively: <b>swiftly moving fluids exert less pressure than slowly moving ones</b>. The equation is conservation of energy for a fluid.</p>
  <div data-b="3" class="box b4 big"><b>P + ½ρv² + ρgy = constant</b><br><b>P₁ + ½ρv₁² + ρgy₁ = P₂ + ½ρv₂² + ρgy₂</b></div>
  <table data-b="4">
    <tr><th>Term</th><th>Meaning (per unit volume)</th></tr>
    <tr><td>P</td><td>pressure (flow work)</td></tr>
    <tr><td>½ρv²</td><td>kinetic energy</td></tr>
    <tr><td>ρgy</td><td>gravitational potential energy (y = height above a reference level)</td></tr>
  </table>
  <div data-b="5" class="box trick">The three terms always add to the same total along a streamline. If one grows (speed up, go higher), the others must shrink. <b>Fast = low pressure</b>, <b>high = low pressure</b>.</div>
  <h3 data-b="6">🔗 Two special cases</h3>
  <ul data-b="7">
    <li><b>Fluid at rest (v = 0):</b> P₁ − P₂ = ρg(y₂ − y₁), which is the depth formula P = P₀ + ρgh again.</li>
    <li><b>Horizontal pipe (y₁ = y₂):</b> P₁ + ½ρv₁² = P₂ + ½ρv₂². The faster section has the lower pressure.</li>
  </ul>
  <h3 data-b="8">✈️ Where it shows up</h3>
  <ul data-b="9">
    <li>Lift on an <b>airplane wing</b></li>
    <li>A <b>sailboat</b> sailing into the wind</li>
    <li>A <b>curving baseball</b></li>
    <li>Smoke drawn up a <b>chimney</b></li>
  </ul>
  <h3 data-b="10">✍️ Worked example: house heating system</h3>
  <p data-b="11">Water at 0.50 m/s in a 4.0 cm pipe in the basement at 3.03×10⁵ Pa. Find the speed and pressure in a 2.6 cm pipe on the second floor, 5.0 m higher.</p>
  <div data-b="12" class="flow">
    <div class="step b1">① Continuity gives v₂: v₂ = v₁ (A₁/A₂) = 0.50 × (0.020 / 0.013)² ≈ <b>1.2 m/s</b></div><div class="arrow">⬇</div>
    <div class="step b2">② Bernoulli gives P₂: P₂ = P₁ + ½ρ(v₁² − v₂²) + ρg(y₁ − y₂)</div><div class="arrow">⬇</div>
    <div class="step b3">③ P₂ = 3.03×10⁵ + ½(1000)(0.25 − 1.39) − (1000)(9.8)(5.0) ≈ 3.03×10⁵ − 570 − 4.9×10⁴ ≈ <b>2.5×10⁵ Pa</b> ✅</div>
  </div>
  <div data-b="13" class="box mid">⚠️ Use <b>radii or diameters consistently</b>, and in metres. Here the height term (−4.9×10⁴ Pa) is much bigger than the speed term (−570 Pa).</div>
  <div data-b="14" class="box trick">Order for pipe problems: <b>Continuity first</b> (find the unknown speed), <b>then Bernoulli</b> (find the unknown pressure).</div>
  <h3 data-b="15">💬 Activity answer</h3>
  <p data-b="16">Applications of Bernoulli's equation: airplane wings, sailboats, curveballs, chimneys, carburettors and perfume atomizers, Venturi meters, and why a passing truck pulls light objects toward it.</p>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ 1-page cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">Stress = modulus × strain<br>Strain has no unit</div>
    <div class="box trick">Y = F L₀ / (A ΔL)<br>S = F h / (A x)<br>B = −V₀ ΔP / ΔV</div>
    <div class="box trick">Liquids: only bulk modulus</div>
    <div class="box trick">ρ = m/V · SG = ρ / 1000 · weight density = ρg</div>
    <div class="box trick">P = F/A · 1 atm = 101.3 kPa</div>
    <div class="box trick">P = P₀ + ρgh<br>(depth, not container shape)</div>
    <div class="box trick">Absolute = gauge + atmospheric<br>Min gauge = −P<sub>atm</sub></div>
    <div class="box trick">Pascal: F₁/A₁ = F₂/A₂<br>Work in = work out</div>
    <div class="box trick">B = ρ<sub>fluid</sub> V<sub>sub</sub> g<br>Apparent weight = w − B</div>
    <div class="box trick">Floats if ρ<sub>object</sub> &lt; ρ<sub>fluid</sub></div>
    <div class="box trick">A₁v₁ = A₂v₂<br>(narrow = fast)</div>
    <div class="box trick">P + ½ρv² + ρgy = constant<br>(fast = low pressure)</div>
  </div>
  <div data-b="2" class="box bad">
    <b>🚨 Top exam traps</b>
    <ul>
      <li>Using the <b>diameter</b> as the radius in A = πr².</li>
      <li>Not converting cm, mm or cm² to m and m².</li>
      <li>Forgetting that A in Young's modulus is the <b>cross-sectional</b> area of the wire.</li>
      <li>Mixing up gauge and absolute pressure. Forgetting to add P<sub>atm</sub>.</li>
      <li>Using the container height instead of the <b>fluid depth</b> h.</li>
      <li>Using the <b>object's</b> density in the buoyancy formula instead of the fluid's.</li>
      <li>Putting the areas upside down in the hydraulic lift.</li>
      <li>Using diameters (not squared) in the continuity equation.</li>
      <li>Getting the sign of ρg(y₂ − y₁) wrong in Bernoulli: higher point means lower pressure.</li>
      <li>Shear strain is x/h, not ΔL/L₀.</li>
    </ul>
  </div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What is the difference between elastic and plastic behavior?</b></p><p>Elastic materials return to their original shape when the force is removed (within the elastic limit). Plastic materials stay permanently deformed.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. What is the SI unit of stress? Of strain?</b></p><p>Stress: Pascal (N/m²). Strain: none (dimensionless).</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Write the formula for Young's modulus.</b></p><p>Y = (F/A) / (ΔL/L₀) = F L₀ / (A ΔL).</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Why do liquids have no Young's or shear modulus?</b></p><p>A liquid cannot sustain a tensile or shear stress. It just flows. It only has a bulk modulus.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. How is shear strain defined?</b></p><p>x / h, where x is the sideways displacement of the sheared face and h is the height.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Why is there a minus sign in the bulk modulus?</b></p><p>A pressure increase gives a volume decrease. The minus sign keeps B positive.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. A liquid has density 800 kg/m³. What is its SG? Does it float on water?</b></p><p>SG = 0.8. Yes, it floats.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. Gauge and absolute pressure at 10 m depth in fresh water?</b></p><p>Gauge = 1000 × 9.8 × 10 = 9.8×10⁴ Pa. Absolute ≈ 9.8×10⁴ + 1.013×10⁵ ≈ 2.0×10⁵ Pa.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Does pressure at a given depth depend on the shape of the container?</b></p><p>No. Only on depth, fluid density and g.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. What is the smallest possible gauge pressure?</b></p><p>−P<sub>atm</sub>, because absolute pressure cannot be negative.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. State Pascal's principle.</b></p><p>Pressure applied to a confined fluid is transmitted equally to all parts of the fluid and to the walls of the container.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. A hydraulic press has A₂ = 10 A₁ and F₁ = 100 N. Find F₂.</b></p><p>F₂ = F₁ (A₂/A₁) = 100 × 10 = 1000 N.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. In Q12, how far does the large piston move if the small piston moves 20 cm?</b></p><p>2 cm (it moves 10 times less, because work in = work out).</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. State Archimedes' principle.</b></p><p>The buoyant force on a submerged body equals the weight of the fluid it displaces.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. A 50 N object reads 30 N in water. What is its SG?</b></p><p>B = 20 N, SG = 50/20 = 2.5.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. When does an object float?</b></p><p>When its average density is less than the fluid's density (or when B equals its weight at the surface).</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. A pipe's diameter halves. What happens to the water speed?</b></p><p>Area becomes 1/4, so speed becomes 4 times bigger.</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. Which has lower pressure: fast or slow moving fluid?</b></p><p>Fast moving fluid (Bernoulli's principle).</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. Name the four ideal fluid assumptions.</b></p><p>Non-viscous, steady, incompressible, irrotational.</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. Write Bernoulli's equation.</b></p><p>P + ½ρv² + ρgy = constant.</p></div>
</section>

<footer>🍀 Moduli, pressure at depth, Pascal, Archimedes and Bernoulli: master these five and you're ready. Go ace that exam! 🚀</footer>
</div>`
};
