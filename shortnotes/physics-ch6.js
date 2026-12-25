window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["physics-ch6"] = {
  title: "Electromagnetism and Electronics",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Charge, Coulomb</a><a href="#c2">2️⃣ E-field</a><a href="#c3">3️⃣ Potential</a><a href="#c4">4️⃣ Current, Ohm</a><a href="#c5">5️⃣ Power, Circuits</a><a href="#c6">6️⃣ Magnetism</a><a href="#c7">7️⃣ Induction</a><a href="#c8">8️⃣ Semiconductors</a><a href="#c9">9️⃣ Diodes</a><a href="#c10">🔟 Transistors, Gates</a><a href="#c11">❓ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">From a single charge to a transistor</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Electrostatics</b></td><td>charge → Coulomb force → electric field → potential energy → potential (voltage)</td></tr>
    <tr><td><b>Current electricity</b></td><td>I = ΔQ/Δt · V = IR · P = IV · series/parallel · Kirchhoff</td></tr>
    <tr><td><b>Magnetism</b></td><td>moving charge → B field → force F = qvB sinθ → flux Φ = BA</td></tr>
    <tr><td><b>Induction</b></td><td>changing flux → emf = −NΔΦ/Δt (Faraday, Lenz)</td></tr>
    <tr><td><b>Electronics</b></td><td>band gap → doping (N, P) → P-N diode → rectifier → transistor → logic gates</td></tr>
  </table>
  <div data-b="3" class="box trick">Chapter story: <b>charges</b> make <b>fields</b>; fields make <b>voltage</b>; voltage drives <b>current</b>; moving current makes <b>magnetism</b>; changing magnetism makes <b>current again</b>.</div>
  <div data-b="4" class="box mid">ℹ️ The module's intro lists <b>capacitance</b>, dipoles, flux of E and Ampère's law, but the chapter text does not cover them, so they are not in this note.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Electric charge and Coulomb's law <span class="badge">6.1</span></h2>
  <ul data-b="1">
    <li><b>Charge:</b> a property of matter that gives it electric and magnetic behaviour. Two kinds: <b>positive</b> (proton) and <b>negative</b> (electron). SI unit: <b>coulomb (C)</b>; symbol q or Q.</li>
    <li>Smallest charge: <b>e = 1.6 × 10<sup>−19</sup> C</b>.</li>
    <li><b>Law of electrostatics:</b> like charges <b>repel</b>, unlike charges <b>attract</b>.</li>
  </ul>
  <div data-b="2" class="box b1 big"><b>F = k |q<sub>1</sub>q<sub>2</sub>| / r²</b></div>
  <table data-b="3" class="tt">
    <tr><th>Symbol</th><th>Meaning</th></tr>
    <tr><td>k = 1/(4πε<sub>0</sub>)</td><td>9.0 × 10<sup>9</sup> N·m²/C²</td></tr>
    <tr><td>ε<sub>0</sub></td><td>permittivity of free space = 8.85 × 10<sup>−12</sup> C²/(N·m²)</td></tr>
  </table>
  <ul data-b="4">
    <li>Force is along the line joining the charges; it is proportional to each charge and <b>inversely proportional to r²</b>. It does <b>not depend on mass</b>.</li>
    <li>Newton's 3rd law: the forces on the two charges are equal and opposite.</li>
    <li><b>Superposition principle:</b> the net force on a charge is the <b>vector sum</b> of the forces from each other charge: F = kΣ(q<sub>i</sub>q<sub>0</sub>/r²<sub>i0</sub>) r̂.</li>
  </ul>
  <div data-b="5" class="box ok"><b>Example:</b> two identical charges 1 cm apart repel with 90 N. q² = Fr²/k = (90)(0.01)²/(9×10<sup>9</sup>) = 10<sup>−12</sup> → <b>q = ±1 μC</b> (repulsive, so both the same sign).</div>
  <div data-b="6" class="box trick">Coulomb = gravity's twin: both <b>1/r²</b>. Double the distance → force is <b>¼</b>. Double one charge → force <b>×2</b>.</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Electric field <span class="badge">6.1</span></h2>
  <ul data-b="1">
    <li><b>Electric field:</b> the region around a charge where other charges feel an electric force. A property of the <b>source charge</b>, independent of the test charge.</li>
    <li>Test charge q<sub>0</sub> is small and <b>positive</b>. Force on it: F = kqq<sub>0</sub>/r².</li>
  </ul>
  <div data-b="2" class="box b2 big"><b>E = F / q<sub>0</sub> = kq / r²</b> &nbsp;(unit: N/C)</div>
  <ul data-b="3">
    <li><b>Direction:</b> same as the force on a positive test charge. Fields point <b>away from + charges</b> and <b>toward − charges</b>.</li>
    <li><b>Many charges:</b> total E = vector sum (superposition): E = kΣ(q<sub>i</sub>/r²<sub>i</sub>) r̂<sub>i</sub>.</li>
  </ul>
  <div data-b="4" class="box ok"><b>Example:</b> ionized helium, electron at r = 26.5 × 10<sup>−12</sup> m from the nucleus (q = 2e = 3.2 × 10<sup>−19</sup> C): E = (9×10<sup>9</sup>)(3.2×10<sup>−19</sup>)/(26.5×10<sup>−12</sup>)² ≈ <b>4.1 × 10<sup>12</sup> N/C</b>.</div>
  <h3 data-b="5">〰️ Field lines</h3>
  <table data-b="6">
    <tr><th>Rule</th><th>Meaning</th></tr>
    <tr><td>Direction</td><td>out of + charges, into − charges (a dipole: from + to −)</td></tr>
    <tr><td>Density</td><td>closer lines = stronger field</td></tr>
    <tr><td>Field vector</td><td>tangent to the line at every point</td></tr>
  </table>
  <div data-b="7" class="box trick">E is <b>force per charge</b>, so it behaves like "g" for electric force: F = qE.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Electric potential and voltage <span class="badge">6.2</span></h2>
  <ul data-b="1">
    <li>The electrostatic force is <b>conservative</b>: work is independent of path, so we can define potential energy. A charge accelerated by a field is like a mass rolling down a hill: <b>−ΔU = ΔK</b>, and W = −ΔU.</li>
    <li>Work to bring charge Q to distance r from a fixed charge q (starting at infinity):</li>
  </ul>
  <div data-b="2" class="box b3 big"><b>U = kq<sub>1</sub>q<sub>2</sub> / r</b></div>
  <ul data-b="3">
    <li>For many charges: add up <b>all pairs</b> (U = Σ kq<sub>i</sub>q<sub>j</sub>/r<sub>ij</sub>); <b>keep the signs</b> of negative charges.</li>
  </ul>
  <div data-b="4" class="box ok"><b>Example:</b> four charges (5.0, 4.0, 2.0, 3.0 μC) at the corners of a 1.0 cm square: sum the six pair energies (four adjacent pairs at 1 cm, two diagonals at 1.41 cm) → <b>U ≈ 57.8 J</b>.</div>
  <table data-b="5">
    <tr><th>Term</th><th>Definition</th><th>Unit</th></tr>
    <tr><td><b>Potential V</b></td><td>potential energy <b>per unit charge</b>: V = U/q</td><td>J/C = volt (V)</td></tr>
    <tr><td><b>Potential difference ΔV</b></td><td>V<sub>B</sub> − V<sub>A</sub> = ΔU/q (this is "voltage")</td><td>volt</td></tr>
  </table>
  <ul data-b="6">
    <li>A battery's voltage is the potential difference between its terminals. The zero of potential is arbitrary (like sea level for gravity).</li>
    <li><b>Voltage ≠ energy:</b> U = qV. A 12 V motorcycle battery moving 5000 C delivers 60,000 J; a 12 V car battery moving 60,000 C delivers 720,000 J (0.72 MJ).</li>
  </ul>
  <div data-b="7" class="box trick"><b>Volt = Joule per Coulomb.</b> Same voltage, more charge moved = more energy.</div>
</section>

<!-- 4 -->
<section id="c4" class="s4">
  <h2>4️⃣ Current, resistivity and Ohm's law <span class="badge">6.3</span></h2>
  <ul data-b="1">
    <li><b>Current:</b> rate of flow of charge. <b>I = ΔQ/Δt</b>, unit <b>ampere</b> (1 A = 1 C/s ≈ 6.25 × 10<sup>18</sup> electrons per second).</li>
    <li>A voltage source (battery, generator) creates the field that drives the current. In a conductor, charges reach a steady <b>drift velocity</b> because they lose kinetic energy to the material (like terminal velocity in air).</li>
  </ul>
  <div data-b="2" class="box ok"><b>Example:</b> truck battery moves 720 C in 4.00 s → I = 720/4 = <b>180 A</b>.</div>
  <table data-b="3" class="tt">
    <tr><th>Quantity</th><th>Formula</th><th>Unit</th></tr>
    <tr><td>Current density</td><td>J = σE</td><td>A/m²</td></tr>
    <tr><td>Conductivity σ</td><td>ability to conduct (high in conductors)</td><td>A/(V·m)</td></tr>
    <tr><td>Resistivity ρ</td><td>ρ = 1/σ = E/J</td><td>Ω·m</td></tr>
    <tr><td>Ohm's law</td><td><b>V = IR</b> (V ∝ I)</td><td>R in ohms, 1 Ω = 1 V/A</td></tr>
  </table>
  <ul data-b="4">
    <li><b>Good conductors:</b> high conductivity, low resistivity (copper, gold, silver). <b>Good insulators:</b> low conductivity, high resistivity.</li>
    <li>Higher resistivity → a bigger field is needed for the same current density. Resistance depends on temperature.</li>
  </ul>
  <div data-b="5" class="box trick"><b>V = IR:</b> voltage is the push, resistance is the friction, current is the flow.</div>
</section>

<!-- 5 -->
<section id="c5" class="s1">
  <h2>5️⃣ Electrical power, equivalent resistance, Kirchhoff <span class="badge">6.4–6.5</span></h2>
  <div data-b="1" class="box b1 big"><b>P = U/t = IV = I²R = V²/R</b> &nbsp;(watts)</div>
  <ul data-b="2"><li>Derivation: work on charge Q in a field E over length l is W = QEl = QV = U, so P = QV/t = IV; Ohm's law gives the other two forms.</li></ul>
  <h3 data-b="3">🔌 Series vs parallel</h3>
  <table data-b="4">
    <tr><th></th><th>Series</th><th>Parallel</th></tr>
    <tr><td><b>Current</b></td><td><b>same</b> in each resistor</td><td>splits; I<sub>total</sub> = sum of branch currents</td></tr>
    <tr><td><b>Voltage</b></td><td>splits (drops add up)</td><td><b>same</b> across each resistor</td></tr>
    <tr><td><b>R<sub>eq</sub></b></td><td>R<sub>1</sub> + R<sub>2</sub> + … + R<sub>N</sub></td><td>1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + … + 1/R<sub>N</sub></td></tr>
  </table>
  <div data-b="5" class="box trick">Parallel R<sub>eq</sub> is always <b>smaller than the smallest</b> resistor. Series R<sub>eq</sub> is larger than the largest.</div>
  <h3 data-b="6">⚖️ Kirchhoff's rules</h3>
  <table data-b="7">
    <tr><th>Rule</th><th>Statement</th><th>Conserves</th></tr>
    <tr><td><b>1st: Junction (KCL)</b></td><td>current in = current out at a node: <b>ΣI<sub>in</sub> = ΣI<sub>out</sub></b></td><td>charge</td></tr>
    <tr><td><b>2nd: Loop (KVL)</b></td><td>algebraic sum of potential changes around a closed loop is zero: <b>ΣV = 0</b></td><td>energy</td></tr>
  </table>
  <div data-b="8" class="box ok"><b>Worked example (module):</b> 12 V source, R<sub>1</sub> = 4 Ω in series with R<sub>2</sub> = 6 Ω ∥ R<sub>3</sub> = 12 Ω. Node B: I<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub>. Loops: 12 = 4I<sub>1</sub> + 6I<sub>2</sub> and 12 = 4I<sub>1</sub> + 12I<sub>3</sub>. Solving: <b>I<sub>2</sub> = 1.0 A, I<sub>3</sub> = 0.5 A, I<sub>1</sub> = I<sub>T</sub> = 1.5 A</b>.<br><i>Quick check by Ohm:</i> parallel part = 6×12/18 = 4 Ω, total 8 Ω, I = 12/8 = 1.5 A ✓.</div>
  <div data-b="9" class="box ok"><b>Series example:</b> 10, 20, 30 Ω across 12 V: R<sub>T</sub> = 60 Ω; I = 12/60 = <b>0.2 A</b> in each; drops 2 V, 4 V, 6 V; check: 12 − 2 − 4 − 6 = 0 ✓.</div>
  <div data-b="10" class="box trick">Steps for any circuit: <b>1)</b> label currents, <b>2)</b> one junction equation, <b>3)</b> one loop equation per independent loop, <b>4)</b> solve the simultaneous equations.</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Magnetic field and magnetic flux <span class="badge">6.6</span></h2>
  <ul data-b="1">
    <li><b>Magnetism</b> comes from <b>moving charges</b>: they create magnetic fields and feel magnetic forces. Like poles repel, unlike poles attract; there are no isolated poles (<b>no monopoles</b>).</li>
    <li>Applications: electric motors, generators, magnetic imaging, tablets and other electronics.</li>
  </ul>
  <div data-b="2" class="box b2 big"><b>F = q v × B</b> &nbsp;→&nbsp; <b>F = qvB sinθ</b></div>
  <ul data-b="3">
    <li>θ = angle between v and B. Force is <b>perpendicular to both v and B</b> (so it does no work and just bends the path). Zero if v ∥ B.</li>
    <li><b>Right-hand rule 1:</b> fingers sweep from v toward B (smallest angle); thumb = force on a <b>positive</b> charge. For a <b>negative</b> charge, reverse it.</li>
    <li><b>Unit of B:</b> tesla (T). 1 gauss = 10<sup>−4</sup> T. Strong permanent magnets ≈ 2 T; superconducting magnets 10 T+; Earth's field ≈ 0.5 G.</li>
  </ul>
  <h3 data-b="4">🧲 Field-line rules</h3>
  <table data-b="5">
    <tr><th>Magnetic field lines</th><th>Electric field lines</th></tr>
    <tr><td>Always <b>closed loops</b>, no start or end</td><td>Start on + charges, end on − charges (or infinity)</td></tr>
    <tr><td>Outside a magnet: N → S (inside: S → N)</td><td>Out of +, into −</td></tr>
    <tr><td>Never cross; tangent = field direction (compass)</td><td>Never cross</td></tr>
    <tr><td>Closer lines = stronger B</td><td>Closer lines = stronger E</td></tr>
  </table>
  <h3 data-b="6">🌀 Magnetic flux</h3>
  <div data-b="7" class="box b3 big"><b>Φ = BA</b> (B perpendicular to A) &nbsp;·&nbsp; unit: <b>weber (Wb)</b></div>
  <ul data-b="8">
    <li>Flux = the number of field lines through an area. B is the <b>flux density</b> (lines per unit area).</li>
    <li>If B is tilted: Φ = BA cosθ (θ from the <b>normal</b>). B parallel to the loop's plane → Φ = 0. <i>(General form, standard physics.)</i></li>
  </ul>
  <div data-b="9" class="box trick">Magnetic force: <b>F = qvB sinθ</b> is biggest at 90° and zero at 0°. Flux: <b>cosθ</b> from the normal. Don't swap sin and cos.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Electromagnetic induction <span class="badge">6.7</span></h2>
  <ul data-b="1">
    <li><b>Faraday (1831):</b> pushing a magnet into or out of a coil induces an <b>emf</b>. Opposite motion gives opposite sign; reversing the poles reverses it. <b>Relative motion</b> matters (moving the coil works too). Faster motion → bigger emf; <b>no motion → no emf</b>.</li>
    <li><b>Electromagnetic induction:</b> emf induced in a coil by a <b>changing magnetic flux</b>.</li>
  </ul>
  <table data-b="2">
    <tr><th>Law</th><th>Says</th></tr>
    <tr><td><b>Faraday's law</b></td><td>size of the induced emf ∝ <b>rate of change of flux</b></td></tr>
    <tr><td><b>Lenz's law</b></td><td>direction of the induced emf <b>opposes the change</b> that produced it (the minus sign)</td></tr>
  </table>
  <div data-b="3" class="box b3 big"><b>emf = −N ΔΦ/Δt</b></div>
  <div data-b="4" class="box ok"><b>Example (corrected):</b> square coil, l = 0.2 m, N = 200 turns, R = 5.0 Ω, B decreasing at 0.04 T/s. emf = NA(ΔB/Δt) = (200)(0.2)²(0.04) = <b>0.32 V</b>. I = emf/R = 0.32/5.0 = <b>0.064 A</b>.</div>
  <div data-b="5" class="box mid">⚠️ The module's answer here is 0.5 V and 0.1 A. Those don't match its own numbers: 200 × 0.04 × 0.04 = 0.32, so use <b>0.32 V and 0.064 A</b>.</div>
  <div data-b="6" class="box trick">Induction needs <b>change</b>: change B, change area, or change angle. A steady flux induces nothing.</div>
</section>

<!-- 8 -->
<section id="c8" class="s4">
  <h2>8️⃣ Insulators, conductors, semiconductors <span class="badge">6.8</span></h2>
  <ul data-b="1">
    <li><b>Electronics:</b> design of circuits using transistors and microchips, and the behaviour of electrons in semiconductors, conductors, vacuum or gas. Vacuum tubes were replaced by diodes, transistors and integrated chips.</li>
    <li>Solids form <b>energy bands</b>: <b>valence band (V.B.)</b> (outer electrons), <b>conduction band (C.B.)</b> above it, separated by the <b>forbidden energy gap</b>. Electrons in the C.B. are free and carry current.</li>
  </ul>
  <table data-b="2">
    <tr><th></th><th>Conductor</th><th>Semiconductor</th><th>Insulator</th></tr>
    <tr><td><b>Gap</b></td><td>bands overlap (no gap)</td><td>&lt; 3 eV (Si 1.1 eV)</td><td>&gt; 3 eV (diamond 6 eV)</td></tr>
    <tr><td><b>Conductivity (Ω<sup>−1</sup>m<sup>−1</sup>)</b></td><td>10<sup>4</sup> to 10<sup>7</sup></td><td>10<sup>−6</sup> to 10<sup>4</sup></td><td>10<sup>−20</sup> to 10<sup>−10</sup></td></tr>
    <tr><td><b>Free electrons</b></td><td>many at room temperature</td><td>few; none at 0 K</td><td>none</td></tr>
    <tr><td><b>Temperature</b></td><td>conductance <b>decreases</b> as T rises</td><td>conductance <b>increases</b> as T rises</td><td>very little effect (module)</td></tr>
    <tr><td><b>Impurities</b></td><td>no effect</td><td><b>big effect</b></td><td>no effect</td></tr>
    <tr><td><b>Examples</b></td><td>Cu, Al, Ag, Au</td><td>Si, Ge</td><td>glass, wood, paper, plastic, mica</td></tr>
  </table>
  <div data-b="3" class="box trick">Gap size: <b>Conductor 0 · Semiconductor small (&lt;3) · Insulator big (&gt;3 eV)</b>.</div>
  <h3 data-b="4">🔬 Intrinsic vs extrinsic</h3>
  <ul data-b="5">
    <li><b>Intrinsic:</b> pure (e.g. silicon, atoms sharing electrons in <b>covalent bonds</b>). Thermal energy breaks some bonds → an <b>electron–hole pair</b>. A <b>hole</b> = vacancy, behaves as a <b>positive</b> carrier. Very few carriers, so not useful for devices.</li>
    <li><b>Extrinsic:</b> made by <b>doping</b> (adding impurity, about 1 part in 10<sup>6</sup>) to raise conductivity.</li>
  </ul>
  <table data-b="6">
    <tr><th></th><th>N-type</th><th>P-type</th></tr>
    <tr><td><b>Dopant</b></td><td><b>pentavalent</b>: As, Sb</td><td><b>trivalent</b>: B, Al, In</td></tr>
    <tr><td><b>Called</b></td><td><b>donor</b> (gives a 5th electron)</td><td><b>acceptor</b> (creates a hole)</td></tr>
    <tr><td><b>Majority carriers</b></td><td><b>electrons</b></td><td><b>holes</b></td></tr>
    <tr><td><b>Minority carriers</b></td><td>holes</td><td>electrons</td></tr>
    <tr><td><b>Fermi level</b></td><td>near the <b>conduction</b> band</td><td>near the <b>valence</b> band</td></tr>
  </table>
  <div data-b="7" class="box trick"><b>N</b> = <b>N</b>egative carriers (electrons), <b>5</b> valence electrons (a spare one). <b>P</b> = <b>P</b>ositive carriers (holes), <b>3</b> valence electrons (a shortage).</div>
</section>

<!-- 9 -->
<section id="c9" class="s1">
  <h2>9️⃣ P-N junction diode and rectifiers 🔥 <span class="badge">6.9</span></h2>
  <ul data-b="1">
    <li>A <b>diode</b> is a two-terminal device that passes current in <b>one direction</b> (acts as a switch). Its V–I curve is <b>non-linear</b> (a resistor's is linear).</li>
    <li><b>P-N junction:</b> P-type on one side, N-type on the other. Symbol: arrow (anode P) pointing to a bar (cathode N); the arrow shows <b>conventional current</b>.</li>
  </ul>
  <h3 data-b="2">🧱 Depletion region and barrier</h3>
  <ul data-b="3">
    <li>Electrons diffuse N → P and holes P → N, then <b>recombine</b> near the junction. This leaves a thin <b>depletion region</b> (10<sup>−4</sup> to 10<sup>−6</sup> cm) with no mobile charges: negative ions on the P side, positive ions on the N side.</li>
    <li>This produces an internal p.d., the <b>potential barrier</b>: <b>Ge 0.3 V, Si 0.7 V</b>.</li>
  </ul>
  <table data-b="4">
    <tr><th></th><th>Forward bias</th><th>Reverse bias</th></tr>
    <tr><td><b>Battery</b></td><td>+ to P, − to N</td><td>− to P, + to N</td></tr>
    <tr><td><b>Carriers</b></td><td>move <b>toward</b> the junction</td><td>pulled <b>away</b> from the junction</td></tr>
    <tr><td><b>Depletion layer</b></td><td>narrows (barrier lowered)</td><td><b>widens</b></td></tr>
    <tr><td><b>Current</b></td><td>large, <b>mA</b>; rises as voltage rises</td><td>tiny leakage (minority carriers), <b>μA</b></td></tr>
    <tr><td><b>State</b></td><td><b>ON</b></td><td><b>OFF</b></td></tr>
  </table>
  <div data-b="5" class="box trick"><b>Forward = Friendly:</b> + battery to P (positive-to-positive). Reverse = Repelled.</div>
  <h3 data-b="6">🔁 Rectification (AC → DC)</h3>
  <table data-b="7">
    <tr><th>Type</th><th>How it works</th></tr>
    <tr><td><b>Half-wave</b></td><td>one diode: conducts in the <b>positive half-cycle</b> only; blocks the negative half</td></tr>
    <tr><td><b>Full-wave bridge</b></td><td>four diodes: both half-cycles flow through the load in the <b>same direction</b>; current passes through <b>two diodes in series</b>, so <b>two diode drops</b> are lost (matters only at very low voltages)</td></tr>
  </table>
  <ul data-b="8"><li>Other use: a diode in a battery device protects it from reversed batteries.</li></ul>
</section>

<!-- 10 -->
<section id="c10" class="s2">
  <h2>🔟 Transistors, amplifiers and logic gates <span class="badge">6.10</span></h2>
  <ul data-b="1">
    <li>A <b>transistor</b> is a solid-state, <b>three-layer</b> device (two P-N junctions back to back). Used for <b>amplification</b> (a diode cannot amplify), switching, etc.</li>
    <li>Sections: <b>Emitter (E)</b> heavily doped (supplies carriers); <b>Base (B)</b> lightly doped; <b>Collector (C)</b>.</li>
    <li>Types: <b>NPN</b> and <b>PNP</b>. The emitter arrow shows <b>conventional current direction</b> (P → N): out of the emitter in NPN, into the emitter in PNP.</li>
    <li>Connections: <b>common base (CB)</b>, <b>common emitter (CE)</b>, <b>common collector (CC)</b>: "common" is the lead shared by input and output.</li>
    <li>Proper operation: <b>input junction forward-biased, output junction reverse-biased</b>.</li>
  </ul>
  <h3 data-b="2">📢 Amplifier (CE, NPN)</h3>
  <ul data-b="3">
    <li><b>Amplification</b> = increasing the <b>power</b> of a weak a.c. signal. Small I<sub>B</sub> changes cause large I<sub>C</sub> changes.</li>
    <li>Input and output frequencies are the same; the output is <b>180° out of phase</b> with the input (phase reversal): more I<sub>C</sub> → bigger drop across R<sub>L</sub> → lower V<sub>CE</sub>.</li>
  </ul>
  <div data-b="4" class="box b2 big"><b>β = ΔI<sub>C</sub> / ΔI<sub>B</sub></b> &nbsp;·&nbsp; <b>I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub></b></div>
  <div data-b="5" class="box ok"><b>Examples:</b> I<sub>E</sub> = 1 mA, I<sub>C</sub> = 0.95 mA → I<sub>B</sub> = <b>0.05 mA</b>. β = 50, I<sub>B</sub> = 20 μA → I<sub>C</sub> = β·I<sub>B</sub> = <b>1 mA</b>.</div>
  <ul data-b="6">
    <li><b>a.c. power gain</b> = change in output power ÷ change in input power. <i>(Standard result: power gain = β² × R<sub>L</sub>/R<sub>in</sub> = current gain × voltage gain.)</i></li>
    <li>Module's CE advantages: high voltage gain, high power gain, moderate current gain, phase reversal.</li>
  </ul>
  <h3 data-b="7">🔢 Logic gates</h3>
  <ul data-b="8">
    <li>A gate has one or more inputs and <b>one output</b>. Inputs/outputs are 0 (low, ≈0 V) or 1 (high, ≈ supply voltage). A <b>truth table</b> lists all combinations.</li>
  </ul>
  <table data-b="9" class="tt">
    <tr><th>A</th><th>B</th><th>AND</th><th>NAND</th><th>OR</th><th>NOR</th></tr>
    <tr><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td></tr>
    <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
    <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
    <tr><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
  </table>
  <table data-b="10" class="tt">
    <tr><th>A</th><th>NOT (inverter)</th></tr>
    <tr><td>0</td><td>1</td></tr>
    <tr><td>1</td><td>0</td></tr>
  </table>
  <div data-b="11" class="box trick">AND = <b>both</b> must be 1. OR = <b>at least one</b> is 1. NAND and NOR = the <b>opposite</b> of AND and OR (circle on the output). NOT = flips.</div>
  <div data-b="12" class="box mid">⚠️ <b>Module slips to know about:</b> (1) Ionized helium example: the field is in <b>N/C</b>, not N/m, and q = 2e = 3.2×10<sup>−19</sup> C (the module's 1.6×10<sup>−16</sup> is a typo). (2) Coulomb example uses 8.89×10<sup>9</sup>; the constant is <b>9.0×10<sup>9</sup></b>. (3) Induction example: emf should be <b>0.32 V</b> and I <b>0.064 A</b>, not 0.5 V and 0.1 A. (4) The Kirchhoff example says "using Kirchhoff's Current Law only" but it uses <b>both</b> junction and loop rules. (5) In P-type, holes come from <b>acceptor</b> atoms (the module says "donor's"); the module also calls the dopant indium in the text and aluminium in the figure. (6) The heading "N junction diode" should be <b>P-N junction diode</b>. (7) Forward bias: the depletion layer <b>narrows</b>; it doesn't fully vanish. (8) The reverse-bias figure is labelled "6.7" but should be <b>6.17</b>. (9) Insulators are said to be unaffected by temperature, yet the text above says some electrons cross the gap at higher temperature. (10) The OR gate line says output is high if inputs are "low"; it should say <b>high</b>. (11) The 'V = Uq' in section 6.4 should be V = U/q.</div>
</section>

<!-- 11 -->
<section id="c11" class="s3">
  <h2>❓ Self-diagnostic, activity and review questions: model answers</h2>
  <p data-b="1" class="sub">Answers worked from the module's own formulas. The module gives no answers, so check them against your teacher's.</p>
  <div data-b="2" class="qa"><p class="q"><b>Self-diagnostic: can a negative test charge measure an electric field?</b></p><p>Yes. The force reverses direction, but E = F/q<sub>0</sub> comes out the same, because E belongs to the source charge, not the test charge. (A positive test charge is just the convention.)</p></div>
  <div data-b="3" class="qa"><p class="q"><b>Self-diagnostic: fair-weather field on Earth points downward. Is Earth positive or negative?</b></p><p><b>Negative.</b> Fields point <b>toward</b> negative source charges, so a downward field means Earth carries net negative charge.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>Self-diagnostic: E = 0 at a point on the line between two charges. What do you know?</b></p><p>The two charges have the <b>same sign</b> (their fields oppose each other between them). If the sizes differ, the point lies closer to the smaller charge.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>Self-diagnostic: do two charges on the x-axis always have a zero-field point (other than infinity)?</b></p><p><b>No.</b> For opposite charges the fields add between them, so there is no zero there; a zero can exist only outside the pair, on the side of the smaller charge. For like charges, there is one between them.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>Activity: two neutral bodies 1 cm apart; electrons moved until F = 1×10<sup>−6</sup> N. How many electrons?</b></p><p>Equal and opposite charges ±q: q² = Fr²/k = (10<sup>−6</sup>)(0.01)²/(9×10<sup>9</sup>) ≈ 1.1×10<sup>−20</sup>, so q ≈ 1.05×10<sup>−10</sup> C. Number = q/e = 1.05×10<sup>−10</sup>/1.6×10<sup>−19</sup> ≈ <b>6.6×10<sup>8</sup> electrons</b>.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>Activity: field at height z above the midpoint of two equal charges +q, distance d apart; check z ≫ d.</b></p><p>Each charge is at distance r = √(z² + d²/4). The horizontal parts cancel; the vertical parts add: <b>E = 2kq·z / (z² + d²/4)<sup>3/2</sup></b>, pointing <b>away</b> (upward). For z ≫ d this becomes 2kq/z², the field of a single charge 2q, as expected.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>Activity (b): same, but the right-hand charge is −q.</b></p><p>Now the vertical parts cancel and the horizontal parts add: <b>E = kqd / (z² + d²/4)<sup>3/2</sup></b>, pointing <b>toward the −q</b> (parallel to the line joining the charges). For z ≫ d, E ≈ kqd/z³: a dipole field falls off as 1/z³, faster than 1/z².</p></div>
  <div data-b="9" class="qa"><p class="q"><b>Activity: how many electrons pass through a 30.0 W headlight each second at 12.0 V?</b></p><p>P = IV → I = 30/12 = 2.5 A = 2.5 C/s. Electrons/s = 2.5/(1.6×10<sup>−19</sup>) ≈ <b>1.6×10<sup>19</sup></b>.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>Example part (b) (left unanswered in the module): how long for 1.00 C to flow at 180 A?</b></p><p>t = Q/I = 1.00/180 ≈ <b>5.6×10<sup>−3</sup> s</b>.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>Review Q1: two balloons, −0.0025 C each, 8 m apart.</b></p><p>F = kq²/r² = (9×10<sup>9</sup>)(0.0025)²/8² = 56,250/64 ≈ <b>879 N</b> (repulsive).</p></div>
  <div data-b="12" class="qa"><p class="q"><b>Review Q2: q = 2×10<sup>−8</sup> C feels 4×10<sup>−6</sup> N upward. (A) E? (B) force on −1.0×10<sup>−8</sup> C?</b></p><p>A) E = F/q = 4×10<sup>−6</sup>/2×10<sup>−8</sup> = <b>200 N/C, upward</b>.<br>B) F = |q|E = (1.0×10<sup>−8</sup>)(200) = <b>2×10<sup>−6</sup> N, downward</b> (opposite to E because q is negative).</p></div>
  <div data-b="13" class="qa"><p class="q"><b>Review Q3: E between plates 1.00 cm apart with 1.5 V.</b></p><p>E = V/d = 1.5/0.0100 = <b>150 V/m</b> (= 150 N/C).</p></div>
  <div data-b="14" class="qa"><p class="q"><b>Review Q4: the five-resistor, two-battery circuit.</b></p><p>All five resistors are in series: R<sub>total</sub> = 10 + 20 + 10 + 10 + 10 = 60 kΩ. I read the two batteries as <b>opposing</b> (24 V − 12 V = 12 V net), so I = 12/60,000 = <b>0.20 mA</b>. (a) Voltages: R<sub>1</sub> 2 V, R<sub>2</sub> 4 V, R<sub>3</sub> 2 V, R<sub>4</sub> 2 V, R<sub>5</sub> 2 V (sum 12 V ✓). (b) The 24 V battery supplies 4.8 mW, the 12 V battery absorbs 2.4 mW, so the net supplied = <b>2.4 mW</b> = I²R consumed ✓. <i>Check the figure's polarity: if the batteries aided each other, use 36 V.</i></p></div>
  <div data-b="15" class="qa"><p class="q"><b>Review Q5: 5.40 cm × 8.50 cm coil, B = 0.350 T <i>parallel</i> to the plane of the loop.</b></p><p>Φ = BA cosθ where θ is between B and the <b>normal</b> to the loop. B parallel to the plane means θ = 90°, so <b>Φ = 0</b>. (No field lines pass through the loop.)</p></div>
  <div data-b="16" class="qa"><p class="q"><b>Review Q6: proton at 8.0×10<sup>6</sup> m/s, B = 2.5 T at 60° to the velocity.</b></p><p>F = qvB sinθ = (1.6×10<sup>−19</sup>)(8.0×10<sup>6</sup>)(2.5)(sin 60°) ≈ <b>2.8×10<sup>−12</sup> N</b>. a = F/m = 2.77×10<sup>−12</sup>/1.67×10<sup>−27</sup> ≈ <b>1.7×10<sup>15</sup> m/s²</b>.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>Review Q7: proton in a circle of radius 14 cm, B = 0.35 T perpendicular to v. Speed?</b></p><p>Magnetic force supplies the centripetal force: qvB = mv²/r → v = qBr/m = (1.6×10<sup>−19</sup>)(0.35)(0.14)/(1.67×10<sup>−27</sup>) ≈ <b>4.7×10<sup>6</sup> m/s</b>. (The module doesn't give r = mv/qB; it follows from F = qvB and a = v²/r.)</p></div>
  <div data-b="18" class="qa"><p class="q"><b>Review Q8: stationary coil, changing B. Does the emf depend on the actual value of B?</b></p><p><b>No.</b> The emf depends on the <b>rate of change</b> of flux (ΔB/Δt), not on how big B is at any moment. A large steady B induces nothing.</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">F = kq<sub>1</sub>q<sub>2</sub>/r² · k = 9×10<sup>9</sup> · e = 1.6×10<sup>−19</sup> C</div>
    <div class="box trick">E = F/q = kq/r² · F = qE · E = V/d</div>
    <div class="box trick">U = kq<sub>1</sub>q<sub>2</sub>/r · V = U/q · U = qV</div>
    <div class="box trick">I = Q/t · V = IR · P = IV = I²R = V²/R</div>
    <div class="box trick">Series: R = ΣR · Parallel: 1/R = Σ1/R</div>
    <div class="box trick">KCL: ΣI<sub>in</sub> = ΣI<sub>out</sub> · KVL: ΣV = 0</div>
    <div class="box trick">F = qvB sinθ · 1 G = 10<sup>−4</sup> T · Φ = BA (Wb)</div>
    <div class="box trick">emf = −NΔΦ/Δt · Lenz: opposes the change</div>
    <div class="box trick">Gap: conductor 0 · semi &lt; 3 eV (Si 1.1) · insulator &gt; 3 eV</div>
    <div class="box trick">Barrier: Si 0.7 V · Ge 0.3 V · β = ΔI<sub>C</sub>/ΔI<sub>B</sub> · I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub></div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Fields point <b>away from +</b>, <b>toward −</b>. A negative charge feels force <b>opposite</b> to E.</li>
    <li>Coulomb's law uses <b>r²</b>; potential energy uses <b>r</b> (not squared).</li>
    <li>Voltage is <b>energy per charge</b>, not energy.</li>
    <li>Series: same <b>current</b>. Parallel: same <b>voltage</b>.</li>
    <li>Parallel R<sub>eq</sub> is smaller than every resistor, so don't just add them.</li>
    <li>Magnetic field lines have <b>no start or end</b> (no monopoles).</li>
    <li>Induced emf needs a <b>changing</b> flux, not a large flux; Lenz = <b>opposes</b>.</li>
    <li>N-type: electrons majority, <b>pentavalent donor</b>. P-type: holes majority, <b>trivalent acceptor</b>.</li>
    <li>Forward bias = <b>+ to P</b>. Reverse bias leaves only μA leakage.</li>
    <li>Transistor: input junction <b>forward</b>, output junction <b>reverse</b>; emitter heavily doped, base lightly doped.</li>
    <li>CE amplifier output is <b>180° out of phase</b> with the input.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What are the two kinds of charge and the charge of one electron?</b></p><p>Positive (proton) and negative (electron). e = 1.6 × 10<sup>−19</sup> C.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. State Coulomb's law.</b></p><p>F = kq<sub>1</sub>q<sub>2</sub>/r², with k = 1/(4πε<sub>0</sub>) = 9.0 × 10<sup>9</sup> N·m²/C². Proportional to the charges, inverse to the square of distance, independent of mass.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. What is the principle of superposition?</b></p><p>The net force (or field) from many charges is the vector sum of the individual forces (or fields).</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Define electric field and give its formula for a point charge.</b></p><p>Force per unit positive test charge: E = F/q<sub>0</sub> = kq/r². Points away from positive, toward negative.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Electric potential energy of two charges?</b></p><p>U = kq<sub>1</sub>q<sub>2</sub>/r (work to bring them from infinity). Keep the signs.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Define potential difference and its unit.</b></p><p>V = U/q (energy per charge). Unit: volt = J/C.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. A 12 V battery moves 5000 C. Energy?</b></p><p>U = qV = 60,000 J.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. What is current? Define the ampere.</b></p><p>I = ΔQ/Δt. 1 A = 1 C/s ≈ 6.25 × 10<sup>18</sup> electrons per second.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. State Ohm's law and the units of resistance.</b></p><p>V = IR (V ∝ I). Resistance in ohms: 1 Ω = 1 V/A.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Three formulas for electrical power?</b></p><p>P = IV = I²R = V²/R.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. Equivalent resistance in series and in parallel?</b></p><p>Series: R<sub>eq</sub> = R<sub>1</sub> + R<sub>2</sub> + … Parallel: 1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + …</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. State both Kirchhoff rules.</b></p><p>Junction rule: ΣI<sub>in</sub> = ΣI<sub>out</sub> (conservation of charge). Loop rule: ΣV = 0 around a closed loop (conservation of energy).</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Formula for the magnetic force on a moving charge, and the unit of B?</b></p><p>F = qvB sinθ (F = qv × B). Tesla (T); 1 G = 10<sup>−4</sup> T.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Do magnetic field lines start and end anywhere?</b></p><p>No. They are closed loops, going from N to S outside the magnet and S to N inside. No isolated poles (monopoles) exist.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Define magnetic flux and its unit.</b></p><p>Φ = BA (B perpendicular to area A). Unit: weber (Wb).</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. State Faraday's and Lenz's laws.</b></p><p>Faraday: induced emf ∝ rate of change of flux, emf = −NΔΦ/Δt. Lenz: the induced emf's direction opposes the change that causes it.</p></div>
  <div data-b="18" class="qa"><p class="q"><b>17. What band gap separates conductors, semiconductors and insulators?</b></p><p>Conductors: bands overlap. Semiconductors: gap under 3 eV (Si 1.1 eV). Insulators: gap over 3 eV (diamond 6 eV).</p></div>
  <div data-b="19" class="qa"><p class="q"><b>18. What impurity makes N-type and what makes P-type?</b></p><p>N-type: pentavalent donors (As, Sb), majority carriers electrons. P-type: trivalent acceptors (B, Al, In), majority carriers holes.</p></div>
  <div data-b="20" class="qa"><p class="q"><b>19. Forward vs reverse bias of a P-N diode?</b></p><p>Forward: + to P, − to N; barrier shrinks; mA current (ON). Reverse: − to P, + to N; depletion layer widens; only μA leakage (OFF).</p></div>
  <div data-b="21" class="qa"><p class="q"><b>20. Barrier voltage of silicon and germanium?</b></p><p>Silicon 0.7 V, germanium 0.3 V.</p></div>
  <div data-b="22" class="qa"><p class="q"><b>21. Name the three transistor sections and the doping of each.</b></p><p>Emitter (heavily doped), base (lightly doped), collector.</p></div>
  <div data-b="23" class="qa"><p class="q"><b>22. Which junction is forward-biased and which reverse-biased in a working transistor?</b></p><p>Input (emitter-base) forward-biased; output (collector-base) reverse-biased.</p></div>
  <div data-b="24" class="qa"><p class="q"><b>23. Current gain β and the junction relation?</b></p><p>β = ΔI<sub>C</sub>/ΔI<sub>B</sub>; I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub>.</p></div>
  <div data-b="25" class="qa"><p class="q"><b>24. Output of NAND when both inputs are 1?</b></p><p>0 (NAND is the reverse of AND).</p></div>
</section>

<footer>🍀 Coulomb, circuits, induction, diodes and transistors: nail the formulas and the traps and you're ready. Go ace that exam! ⚡🚀</footer>

</div>`
};
