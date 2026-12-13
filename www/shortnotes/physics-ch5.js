window.SHORT_NOTES = window.SHORT_NOTES || {};
window.SHORT_NOTES["physics-ch5"] = {
  title: "Oscillations, Waves and Optics",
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
  <a href="#map">🗺️ Plan</a><a href="#c1">1️⃣ Basics</a><a href="#c2">2️⃣ SHM</a><a href="#c3">3️⃣ Pendulum</a><a href="#c4">4️⃣ Waves</a><a href="#c5">5️⃣ Resonance, Doppler</a><a href="#c6">6️⃣ Behaviour</a><a href="#c7">7️⃣ Mirrors, Lenses</a><a href="#c8">8️⃣ Check Qs</a><a href="#cheat">⚡ Cheat</a><a href="#test">✅ Test</a>
</nav>

<section id="map" class="s4">
  <h2>🗺️ The big picture</h2>
  <p data-b="1" class="sub">From a swinging spring to light through a lens</p>
  <table data-b="2">
    <tr><th>Part</th><th>Remember</th></tr>
    <tr><td><b>Oscillation</b></td><td>repeats in <b>time</b>; restoring force; energy swaps back and forth</td></tr>
    <tr><td><b>SHM</b></td><td>F = −kx, a = −ω²x; x, v, a are sinusoidal</td></tr>
    <tr><td><b>Pendulum</b></td><td>T = 2π√(L/g); E = ½kA²</td></tr>
    <tr><td><b>Wave</b></td><td>repeats in time <b>and space</b>; carries energy, not matter; v = λf</td></tr>
    <tr><td><b>Resonance, Doppler</b></td><td>matching frequencies · moving source changes observed frequency</td></tr>
    <tr><td><b>Wave behaviour</b></td><td>reflection · refraction · diffraction · interference</td></tr>
    <tr><td><b>Optics</b></td><td>plane mirror (virtual) · convex lens (converges) · concave lens (diverges)</td></tr>
  </table>
  <div data-b="3" class="box trick">Oscillation = <b>one place, back and forth</b>. Wave = that same motion <b>handed on from place to place</b>.</div>
</section>

<!-- 1 -->
<section id="c1" class="s1">
  <h2>1️⃣ Oscillation, period and frequency <span class="badge">5.1</span></h2>
  <table data-b="1">
    <tr><th></th><th>Oscillation</th><th>Wave</th></tr>
    <tr><td><b>Repeats in</b></td><td>time</td><td>time <b>and</b> space</td></tr>
    <tr><td><b>Energy</b></td><td>flows back and forth between two forms (kinetic ↔ potential)</td><td>same, but also <b>transmits energy and information</b> from place to place</td></tr>
    <tr><td><b>Example</b></td><td>pendulum</td><td>sound, light, water waves</td></tr>
  </table>
  <h3 data-b="2">🔁 Periodic vs oscillatory</h3>
  <ul data-b="3">
    <li><b>Periodic motion:</b> repeats itself regularly (e.g. Earth around the Sun, which is periodic but <b>not</b> back and forth).</li>
    <li><b>Oscillatory motion:</b> periodic motion with a <b>restoring force</b>, moving along the <b>same path to and fro</b> about an equilibrium position. The restoring force grows with displacement.</li>
  </ul>
  <table data-b="4">
    <tr><th>Type</th><th>Examples</th></tr>
    <tr><td><b>Linear</b></td><td>mass–spring · fluid in a U-tube · floating cylinder · body dropped in a tunnel through Earth's diameter · strings of musical instruments</td></tr>
    <tr><td><b>Circular</b></td><td>simple pendulum · ring hung on a nail · balance wheel of a clock · solid sphere rolling in a cylinder</td></tr>
  </table>
  <h3 data-b="5">⚙️ Oscillatory systems</h3>
  <ul data-b="6">
    <li><b>Mechanical:</b> the body itself changes position; needs <b>inertia</b> and a <b>restoring force</b>.</li>
    <li><b>Non-mechanical:</b> the body does not move, but a <b>physical property</b> varies periodically.</li>
    <li>Oscillators are the <b>building blocks of waves</b>.</li>
  </ul>
  <h3 data-b="7">📏 Quantities</h3>
  <table data-b="8" class="tt">
    <tr><th>Quantity</th><th>Meaning</th><th>Formula / unit</th></tr>
    <tr><td>Period T</td><td>time for one full cycle</td><td>seconds</td></tr>
    <tr><td>Frequency f</td><td>cycles per unit time</td><td>f = 1/T, hertz (Hz)</td></tr>
    <tr><td>Amplitude A</td><td>maximum displacement from equilibrium</td><td>metres</td></tr>
  </table>
  <div data-b="9" class="box ok"><b>Example:</b> heart beats 75 times per minute → f = 75/60 = <b>1.25 Hz</b>, T = 1/1.25 = <b>0.8 s</b>.</div>
  <div data-b="10" class="box trick"><b>f and T are inverses</b>: fast beat (large f) = short period. f in Hz = s<sup>−1</sup>.</div>
</section>

<!-- 2 -->
<section id="c2" class="s2">
  <h2>2️⃣ Simple harmonic motion (SHM) <span class="badge">5.1.1–5.1.2</span></h2>
  <ul data-b="1">
    <li><b>SHM</b> is oscillatory motion caused by a restoring force that obeys <b>Hooke's law</b>: acceleration is proportional to displacement and in the <b>opposite</b> direction.</li>
    <li>Block of mass m on a spring of constant k on a frictionless floor: <b>F<sub>s</sub> = −kx</b>. Newton's 2nd law gives <b>a = −(k/m)x = −ω²x</b>, so ω² = k/m.</li>
    <li>Not all periodic motion is SHM: a ball tossed between parent and child repeats but the force is not Hooke-type.</li>
  </ul>
  <table data-b="2">
    <tr><th>Characteristics of SHM</th><th>Conditions for SHM</th></tr>
    <tr><td>1. Amplitude A is constant<br>2. Frequency and period are <b>independent of amplitude</b><br>3. Quantity is a sinusoid of a single frequency</td><td>a stable equilibrium position<br>no dissipation of energy<br>acceleration ∝ displacement and opposite</td></tr>
  </table>
  <h3 data-b="3">📐 Displacement, velocity, acceleration</h3>
  <table data-b="4" class="tt">
    <tr><th>Quantity</th><th>Formula (starts at equilibrium)</th><th>Maximum</th></tr>
    <tr><td>Displacement</td><td>x = A sin(ωt)</td><td>A</td></tr>
    <tr><td>Velocity</td><td>v = ωA cos(ωt)</td><td>v<sub>max</sub> = ωA <b>at x = 0</b></td></tr>
    <tr><td>Acceleration</td><td>a = −ω²A sin(ωt) = −ω²x</td><td>a<sub>max</sub> = ω²A <b>at x = ±A</b></td></tr>
  </table>
  <div data-b="5" class="box trick"><b>Opposites:</b> at the middle, speed is <b>max</b> and acceleration is <b>zero</b>. At the ends, speed is <b>zero</b> and acceleration is <b>max</b>.</div>
  <h3 data-b="6">🧮 Worked example</h3>
  <p data-b="7">x = (4.00 m) cos(πt + π/4). Compare with x = A cos(ωt + φ):</p>
  <table data-b="8" class="tt">
    <tr><th>Find</th><th>Result</th></tr>
    <tr><td>A, ω</td><td>A = 4 m, ω = π rad/s</td></tr>
    <tr><td>f, T</td><td>f = ω/2π = 0.5 Hz; T = 1/f = 2 s</td></tr>
    <tr><td>v(t)</td><td>−(4π) sin(πt + π/4) m/s</td></tr>
    <tr><td>a(t)</td><td>−(4π²) cos(πt + π/4) m/s²</td></tr>
    <tr><td>at t = 1 s</td><td>x = −2.83 m; v = 8.89 m/s; a = 27.9 m/s²</td></tr>
    <tr><td>maxima</td><td>v<sub>max</sub> = ωA = 12.56 m/s; a<sub>max</sub> = ω²A = 39.4 m/s²</td></tr>
  </table>
  <div data-b="9" class="box trick">Steps for any SHM problem: <b>1)</b> read A and ω off the equation, <b>2)</b> f = ω/2π, T = 1/f, <b>3)</b> differentiate for v and a, <b>4)</b> v<sub>max</sub> = ωA, a<sub>max</sub> = ω²A.</div>
</section>

<!-- 3 -->
<section id="c3" class="s3">
  <h2>3️⃣ Pendulum and SHM energy <span class="badge">5.2</span></h2>
  <ul data-b="1">
    <li>A <b>simple pendulum</b>: small bob (mass m) on a <b>light string</b> of length L. Gravity is the only force acting along the swing. For <b>small oscillations</b> the bob moves nearly in a straight line, so Hooke's law applies approximately → SHM.</li>
  </ul>
  <div data-b="2" class="box b3 big"><b>T = 2π √(L / g)</b></div>
  <ul data-b="3">
    <li>T depends on <b>L</b> and <b>g</b> only. <b>Not</b> on mass, and not on amplitude (if small).</li>
    <li>Geophysicists use a pendulum of known length to measure g; irregularities in g can point to oil or mineral deposits.</li>
  </ul>
  <div data-b="4" class="box ok"><b>Example:</b> a rock on a string makes 50 revolutions in 30 s → f = 50/30 = <b>1.67 Hz</b>, T = 1/f ≈ <b>0.6 s</b>.</div>
  <h3 data-b="5">⚡ Energy of the oscillator</h3>
  <table data-b="6" class="tt">
    <tr><th>Energy</th><th>Formula</th><th>Where it is biggest</th></tr>
    <tr><td>Potential</td><td>PE = ½kx²</td><td>at the ends (x = ±A)</td></tr>
    <tr><td>Kinetic</td><td>KE = ½mv²</td><td>at the middle (x = 0)</td></tr>
    <tr><td>Total</td><td><b>E = ½kA²</b></td><td>constant (no friction)</td></tr>
  </table>
  <ul data-b="7"><li>Total energy is constant and proportional to the <b>square of the amplitude</b>: double A → four times the energy.</li></ul>
  <div data-b="8" class="box trick">Pendulum: <b>Long string = Long period</b>. Heavy bob = <b>no change</b>. Moon (small g) = slower swing.</div>
</section>

<!-- 4 -->
<section id="c4" class="s1">
  <h2>4️⃣ Waves and their characteristics <span class="badge">5.3</span></h2>
  <ul data-b="1">
    <li><b>Wave:</b> a disturbance from equilibrium that <b>propagates</b>, carrying <b>energy and momentum</b> through space <b>without transporting matter</b>. (A leaf on water just moves up and down; the water is not carried along.)</li>
    <li><b>Pulse:</b> a <b>single</b> disturbance travelling in a medium.</li>
  </ul>
  <table data-b="2">
    <tr><th>Term</th><th>Meaning</th></tr>
    <tr><td><b>Crest / trough</b></td><td>maximum displacement above / below equilibrium</td></tr>
    <tr><td><b>Amplitude (A)</b></td><td>maximum displacement from equilibrium</td></tr>
    <tr><td><b>Displacement (y)</b></td><td>position from equilibrium at any time</td></tr>
    <tr><td><b>Wavelength (λ)</b></td><td>distance between two consecutive points in phase</td></tr>
    <tr><td><b>Period (T)</b></td><td>time to travel one wavelength</td></tr>
    <tr><td><b>Frequency (f)</b></td><td>oscillations per unit time</td></tr>
    <tr><td><b>Speed (v)</b></td><td>constant in a homogeneous medium</td></tr>
  </table>
  <div data-b="3" class="box b1 big"><b>v = λf</b></div>
  <h3 data-b="4">🔀 Types of waves</h3>
  <table data-b="5">
    <tr><th></th><th>Mechanical</th><th>Electromagnetic (EM)</th></tr>
    <tr><td><b>Medium</b></td><td><b>Needed</b></td><td>Not needed (travels in vacuum too)</td></tr>
    <tr><td><b>Made by</b></td><td>oscillating particles of a medium</td><td>accelerated charged particles</td></tr>
    <tr><td><b>Examples</b></td><td>water, sound, string waves</td><td>light, radio, TV, microwaves, X-rays</td></tr>
    <tr><td><b>Speed</b></td><td>depends on medium</td><td>c = 3.0 × 10<sup>8</sup> m/s in vacuum</td></tr>
  </table>
  <ul data-b="6">
    <li>Mechanical waves need: a <b>source</b> of disturbance, a <b>medium</b> that can be disturbed, and a physical link so elements of the medium <b>influence each other</b>.</li>
    <li><b>Traveling waves</b> move through space (water); <b>standing waves</b> stay stationary in an enclosure.</li>
  </ul>
  <table data-b="7">
    <tr><th></th><th>Transverse</th><th>Longitudinal</th></tr>
    <tr><td><b>Particles move</b></td><td><b>perpendicular</b> to wave direction</td><td><b>parallel</b> to wave direction</td></tr>
    <tr><td><b>Examples</b></td><td>water waves, string waves, <b>all EM waves</b></td><td><b>sound</b></td></tr>
  </table>
  <div data-b="8" class="box trick"><b>T</b>ransverse = <b>T</b>op-and-bottom (up-down, across). <b>L</b>ongitudinal = <b>L</b>ength-wise (push-pull along).</div>
</section>

<!-- 5 -->
<section id="c5" class="s4">
  <h2>5️⃣ Resonance and the Doppler effect 🔥 <span class="badge">5.4–5.5</span></h2>
  <h3 data-b="1">🎸 Resonance</h3>
  <ul data-b="2">
    <li>A big rise in amplitude when a system is hit by a periodic force whose frequency is <b>equal or very close to its natural (undamped) frequency</b>. That frequency is the <b>resonant frequency</b>.</li>
    <li><b>Swing:</b> pushing at the swing's own frequency builds up a large swing with only gentle pushes. With no friction at all, the amplitude could be sustained forever.</li>
    <li>Musical instruments (flute, guitar, etc.) work on the principle of resonance.</li>
  </ul>
  <div data-b="3" class="box trick">Resonance = <b>push in rhythm</b> with the natural frequency.</div>
  <h3 data-b="4">🚓 Doppler effect</h3>
  <ul data-b="5">
    <li>Seen whenever a <b>source moves relative to the observer</b>. Observed frequency is <b>higher</b> when approaching, <b>lower</b> when receding. The <b>source's real frequency does not change</b>.</li>
    <li>Works for any wave (sound, water, light). Siren: high pitch coming toward you, lower after passing.</li>
    <li>Wavelength is <b>shorter</b> in front of the moving source and <b>longer</b> behind it.</li>
  </ul>
  <div data-b="6" class="box b4 big"><b>f<sub>o</sub> = f<sub>s</sub> · (v ± v<sub>o</sub>) / (v ∓ v<sub>s</sub>)</b></div>
  <table data-b="7">
    <tr><th>Symbol</th><th>Meaning</th></tr>
    <tr><td>f<sub>o</sub>, f<sub>s</sub></td><td>frequency heard by the observer, frequency emitted by the source</td></tr>
    <tr><td>v<sub>o</sub>, v, v<sub>s</sub></td><td>speed of the observer, of the wave (sound), of the source</td></tr>
    <tr><td><b>Upper signs</b></td><td>+v<sub>o</sub> and −v<sub>s</sub>: moving <b>toward</b> each other</td></tr>
    <tr><td><b>Lower signs</b></td><td>−v<sub>o</sub> and +v<sub>s</sub>: moving <b>away</b> from each other</td></tr>
  </table>
  <div data-b="8" class="box ok"><b>Practice (my example, not in the module):</b> siren f<sub>s</sub> = 500 Hz, v = 340 m/s, source speed 20 m/s toward a still observer: f<sub>o</sub> = 500 × 340/(340 − 20) ≈ <b>531 Hz</b>. Moving away: 500 × 340/(340 + 20) ≈ <b>472 Hz</b>.</div>
  <div data-b="9" class="box trick">Toward = <b>top signs</b> = bigger fraction = <b>higher</b> pitch. Observer sign goes with the <b>top</b> (+ when approaching); source sign is the <b>opposite</b> (− when approaching).</div>
</section>

<!-- 6 -->
<section id="c6" class="s2">
  <h2>6️⃣ Reflection, refraction, diffraction, interference <span class="badge">5.5</span></h2>
  <table data-b="1">
    <tr><th>Behaviour</th><th>What it is</th><th>Example</th></tr>
    <tr><td><b>Reflection</b></td><td>a wave bounces back at a boundary (part or all)</td><td>pulse on a string fixed to a wall</td></tr>
    <tr><td><b>Refraction</b></td><td>change in <b>direction</b> when moving into another medium, caused by a change in <b>speed</b></td><td>waves in deep water are faster than in shallow; sound carries farther over water at night (cooled surface air refracts sound back down)</td></tr>
    <tr><td><b>Diffraction</b></td><td><b>spreading</b> of waves around obstacles; strongest when wavelength ≈ size of the obstacle; sharp shadows are not formed</td><td>sound, light, X-rays, electrons</td></tr>
    <tr><td><b>Interference</b></td><td>net effect of two or more waves on crossing paths: <b>amplitudes add</b> at each point</td><td>constructive (reinforce) or destructive (cancel)</td></tr>
  </table>
  <ul data-b="2">
    <li>Two waves going the same way with <b>slightly different frequencies</b> give a complex wave with a pulsating loudness called a <b>beat</b>.</li>
    <li>Speed of sound is <b>greater in warm air</b> than in cold air.</li>
  </ul>
  <div data-b="3" class="box trick"><b>R-R-D-I:</b> <b>R</b>eflect = bounce, <b>R</b>efract = bend (speed changes), <b>D</b>iffract = spread, <b>I</b>nterfere = add up.</div>
</section>

<!-- 7 -->
<section id="c7" class="s3">
  <h2>7️⃣ Image formation: mirrors and lenses <span class="badge">5.6</span></h2>
  <h3 data-b="1">🪞 Plane mirror</h3>
  <ul data-b="2">
    <li>Flat reflecting surface; regular reflection; laws of reflection obeyed (angle of incidence = angle of reflection).</li>
    <li>Extended reflected rays meet <b>behind</b> the mirror → image is <b>virtual</b>, <b>erect</b>, <b>same size</b>, and as far behind the mirror as the object is in front.</li>
    <li>To draw: send rays from the top and bottom of the object, reflect them with equal angles, extend backward until they meet.</li>
  </ul>
  <h3 data-b="3">🔍 Lenses</h3>
  <table data-b="4">
    <tr><th></th><th>Convex (converging)</th><th>Concave (diverging)</th></tr>
    <tr><td><b>Shape</b></td><td>thickest at the <b>centre</b></td><td>thinnest at the <b>centre</b></td></tr>
    <tr><td><b>Parallel beam</b></td><td>converges to a <b>real</b> focus</td><td>spreads out as if from a <b>virtual</b> focus</td></tr>
    <tr><td><b>Images</b></td><td>real or virtual; many types (see table)</td><td>always <b>virtual, erect, diminished</b></td></tr>
  </table>
  <ul data-b="5">
    <li>Focal length f = distance from the focal point to the lens. Lens uses: cameras, telescopes, microscopes.</li>
  </ul>
  <div data-b="6" class="box b3 big"><b>1/s<sub>o</sub> + 1/s<sub>i</sub> = 1/f</b> &nbsp;·&nbsp; <b>m = h<sub>i</sub>/h<sub>o</sub> = s<sub>i</sub>/s<sub>o</sub></b></div>
  <h3 data-b="7">📋 Convex lens: object position → image</h3>
  <table data-b="8">
    <tr><th>Object</th><th>Image location</th><th>Nature</th><th>Size</th></tr>
    <tr><td>Infinity</td><td>at F<sub>2</sub></td><td>real, inverted</td><td>diminished</td></tr>
    <tr><td>Beyond 2F<sub>1</sub></td><td>between F<sub>2</sub> and 2F<sub>2</sub></td><td>real, inverted</td><td>diminished</td></tr>
    <tr><td>At 2F<sub>1</sub></td><td>at 2F<sub>2</sub></td><td>real, inverted</td><td>same size</td></tr>
    <tr><td>Between F<sub>1</sub> and 2F<sub>1</sub></td><td>beyond 2F<sub>2</sub></td><td>real, inverted</td><td>enlarged</td></tr>
    <tr><td>At F<sub>1</sub></td><td>at infinity</td><td>real, inverted</td><td>enlarged</td></tr>
    <tr><td>Between F<sub>1</sub> and lens</td><td>same side as object</td><td><b>virtual, erect</b></td><td>enlarged</td></tr>
  </table>
  <div data-b="9" class="box trick">Convex lens: object <b>outside F</b> → <b>real + inverted</b>. Object <b>inside F</b> → <b>virtual + erect + enlarged</b> (a magnifying glass). Closer object → bigger image.</div>
  <h3 data-b="10">📋 Concave lens</h3>
  <table data-b="11">
    <tr><th>Object</th><th>Image location</th><th>Nature</th><th>Size</th></tr>
    <tr><td>Infinity</td><td>at F<sub>2</sub></td><td>virtual, erect</td><td>highly diminished</td></tr>
    <tr><td>Between infinity and lens</td><td>between F<sub>1</sub> and optical centre</td><td>virtual, erect</td><td>diminished</td></tr>
  </table>
  <div data-b="12" class="box ok"><b>Practice (my example, not in the module):</b> convex lens, f = 10 cm, object at s<sub>o</sub> = 30 cm. 1/s<sub>i</sub> = 1/10 − 1/30 = 2/30 → <b>s<sub>i</sub> = 15 cm</b>; m = 15/30 = <b>0.5</b>. Object is beyond 2F, so the image is real, inverted, diminished.</div>
  <div data-b="13" class="box mid">⚠️ <b>Module slips to know about:</b> (1) Figure 5.1 caption (b) says "x &lt; 0" at equilibrium; it should be <b>x = 0</b>. (2) In the rock example the module writes T = 1/0.5 Hz = 2 s, but f = 1.67 Hz so <b>T ≈ 0.6 s</b>. (3) One line before Table 5.1 says "in a <i>concave</i> lens, there is a possibility of getting a real as well as inverted image". That paragraph is about the <b>convex</b> lens; a concave lens never forms a real image. (4) One step writes a = −(4π)² but the next line correctly uses <b>−4π²</b>. (5) The module lists Earth's orbit as a "circular oscillation"; it is periodic, not oscillatory (as the module itself says earlier).</div>
</section>

<!-- 8 -->
<section id="c8" class="s3">
  <h2>8️⃣ Check, activity and review questions: model answers</h2>
  <p data-b="1" class="sub">Questions from the module's Self Diagnostic, Activities, and Chapter Review.</p>
  <div data-b="2" class="qa"><p class="q"><b>1. What is oscillation, and how is it different from a wave?</b></p><p>An <b>oscillation</b> is a disturbance in a physical system that repeats in <b>time</b> (energy flows back and forth between two forms, e.g. kinetic and potential in a pendulum). A <b>wave</b> repeats in time <b>and</b> is periodic in space, and it can <b>transmit energy and information from place to place</b>.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Describe the pendulum. What does its period depend on?</b></p><p>A small bob of mass m on a light string of length L swings to and fro. For small angles its motion is SHM with <b>T = 2π√(L/g)</b>. The period depends only on <b>length</b> and <b>g</b>, not on the mass, and not on the amplitude (if small).</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Differentiate mechanical and electromagnetic waves.</b></p><p><b>Mechanical</b> waves need a material medium (sound, water, string waves). <b>EM</b> waves come from accelerated charges and travel through a medium <b>or a vacuum</b> at c = 3.0 × 10<sup>8</sup> m/s in vacuum (light, radio, microwaves, X-rays).</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Differentiate transverse and longitudinal waves.</b></p><p><b>Transverse:</b> particles oscillate <b>perpendicular</b> to the wave direction (water waves, string waves, all EM waves). <b>Longitudinal:</b> particles oscillate <b>parallel</b> to the wave direction (sound).</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. What is the Doppler effect?</b></p><p>The apparent change in observed frequency when the source and observer move relative to each other: <b>higher</b> pitch when approaching, <b>lower</b> when receding. The source's actual frequency does not change. f<sub>o</sub> = f<sub>s</sub>(v ± v<sub>o</sub>)/(v ∓ v<sub>s</sub>).</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. How are images formed by a plane mirror?</b></p><p>Rays from the object reflect with equal angles of incidence and reflection. The <b>extensions</b> of the reflected rays meet <b>behind</b> the mirror, forming a <b>virtual, erect</b> image of the <b>same size</b>, as far behind the mirror as the object is in front.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>Activity (SHM): which pair of vectors can't both point the same way?</b></p><p><b>(c) position and acceleration.</b> Since a = −ω²x, acceleration always points opposite to the displacement. (Position and velocity can match, and velocity and acceleration can match.)</p></div>
  <div data-b="9" class="qa"><p class="q"><b>Activity (butcher's scale): T = 0.500 s, A = 2.00 cm. Find f, a<sub>max</sub>, v<sub>max</sub>, and a at x = 1.00 cm.</b></p><p>a) f = 1/T = <b>2.00 Hz</b>. ω = 2πf = 4π ≈ 12.57 rad/s.<br>b) a<sub>max</sub> = ω²A = (12.57)²(0.0200) ≈ <b>3.16 m/s²</b>.<br>c) v<sub>max</sub> = ωA = 12.57 × 0.0200 ≈ <b>0.251 m/s</b>.<br>d) a = ω²x = 157.9 × 0.0100 ≈ <b>1.58 m/s²</b> (directed back toward equilibrium).</p></div>
  <div data-b="10" class="qa"><p class="q"><b>Review Q1: pendulum on the Moon instead of Earth?</b></p><p>g on the Moon is about 1/6 of Earth's, so T = 2π√(L/g) is larger by about √6 ≈ <b>2.4 times</b>. The pendulum swings <b>more slowly</b>.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>Review Q2: pendulum clock when the rod lengthens with heat?</b></p><p>Longer L → <b>longer period</b> → the clock <b>runs slow</b> (loses time) in hot conditions.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>Review Q3: graph of T against √L?</b></p><p>T = (2π/√g)·√L, so T vs √L is a <b>straight line through the origin</b> with slope 2π/√g.</p></div>
  <div data-b="13" class="qa"><p class="q"><b>Review Q4: effect of the ball's mass (steel, wood, lead, ping-pong)?</b></p><p><b>None.</b> The period does not depend on mass, so all four balls (same string length, small swings) have the same period. A very light ball like a ping-pong ball may be slowed by air drag, but that is not the mass term in the formula.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>Activity: types of interference and their difference?</b></p><p><b>Constructive:</b> waves meet in phase, amplitudes <b>add</b> → bigger amplitude. <b>Destructive:</b> waves meet out of phase, amplitudes <b>cancel</b> → smaller or zero amplitude. (The module defines interference but does not name the two types; this is the standard answer.)</p></div>
</section>

<!-- CHEAT -->
<section id="cheat" class="s1">
  <h2>⚡ Cheat sheet</h2>
  <div data-b="1" class="grid">
    <div class="box trick">f = 1/T · v = λf</div>
    <div class="box trick">F = −kx · a = −ω²x · ω² = k/m</div>
    <div class="box trick">x = A sin ωt · v = ωA cos ωt · a = −ω²A sin ωt</div>
    <div class="box trick">v<sub>max</sub> = ωA (middle) · a<sub>max</sub> = ω²A (ends)</div>
    <div class="box trick">E = ½kA² · PE = ½kx² · KE = ½mv²</div>
    <div class="box trick">Pendulum T = 2π√(L/g): no mass, no (small) amplitude</div>
    <div class="box trick">c = 3.0 × 10<sup>8</sup> m/s · sound = longitudinal</div>
    <div class="box trick">Doppler: f<sub>o</sub> = f<sub>s</sub>(v ± v<sub>o</sub>)/(v ∓ v<sub>s</sub>)</div>
    <div class="box trick">Lens: 1/s<sub>o</sub> + 1/s<sub>i</sub> = 1/f · m = s<sub>i</sub>/s<sub>o</sub></div>
  </div>
  <div data-b="2" class="box bad"><b>🚨 Traps</b><ul>
    <li>Oscillation repeats in <b>time</b>; a wave repeats in <b>time and space</b>.</li>
    <li>At equilibrium: speed <b>max</b>, acceleration <b>zero</b>. At the ends: speed <b>zero</b>, acceleration <b>max</b>.</li>
    <li>SHM period is independent of amplitude. Pendulum period is independent of <b>mass</b>.</li>
    <li>Doppler: the source frequency does <b>not</b> change; only what the observer hears does.</li>
    <li>Waves move <b>energy</b>, not matter.</li>
    <li>EM waves are <b>all transverse</b>; sound is <b>longitudinal</b>.</li>
    <li>Concave lens image: <b>always virtual, erect, diminished</b>. Convex lens image can be real or virtual.</li>
    <li>Plane mirror image: <b>virtual</b> and same size, not "real".</li>
    <li>Use ω = 2πf (radians per second), not f, in x, v and a formulas.</li>
  </ul></div>
</section>

<!-- TEST -->
<section id="test" class="s2">
  <h2>✅ Self-test</h2>
  <p data-b="1" class="sub">Answer in your head, then read the answer below</p>
  <div data-b="2" class="qa"><p class="q"><b>1. Oscillation vs wave in one line?</b></p><p>Oscillation repeats in time; a wave repeats in time and space and carries energy from place to place.</p></div>
  <div data-b="3" class="qa"><p class="q"><b>2. Relation between f and T?</b></p><p>f = 1/T. A heart beating 75 times a minute: f = 1.25 Hz, T = 0.8 s.</p></div>
  <div data-b="4" class="qa"><p class="q"><b>3. Which law gives the restoring force in SHM, and what is the formula?</b></p><p>Hooke's law: F = −kx. The minus sign means the force opposes the displacement.</p></div>
  <div data-b="5" class="qa"><p class="q"><b>4. Write x, v and a for SHM starting at equilibrium.</b></p><p>x = A sin(ωt); v = ωA cos(ωt); a = −ω²A sin(ωt) = −ω²x.</p></div>
  <div data-b="6" class="qa"><p class="q"><b>5. Where are v<sub>max</sub> and a<sub>max</sub>?</b></p><p>v<sub>max</sub> = ωA at the equilibrium position; a<sub>max</sub> = ω²A at x = ±A.</p></div>
  <div data-b="7" class="qa"><p class="q"><b>6. Total energy of SHM?</b></p><p>E = ½kA², constant, proportional to the square of the amplitude.</p></div>
  <div data-b="8" class="qa"><p class="q"><b>7. Formula for the period of a simple pendulum?</b></p><p>T = 2π√(L/g). Independent of mass and (small) amplitude.</p></div>
  <div data-b="9" class="qa"><p class="q"><b>8. What is the speed formula of a wave?</b></p><p>v = λf.</p></div>
  <div data-b="10" class="qa"><p class="q"><b>9. Give two EM wave examples and their speed in vacuum.</b></p><p>Light, radio, microwaves, X-rays; c = 3.0 × 10<sup>8</sup> m/s.</p></div>
  <div data-b="11" class="qa"><p class="q"><b>10. Which type of wave is sound?</b></p><p>A mechanical, longitudinal wave.</p></div>
  <div data-b="12" class="qa"><p class="q"><b>11. What is resonance?</b></p><p>A large increase in amplitude when a periodic force has a frequency equal or very close to the system's natural frequency (e.g. pushing a swing).</p></div>
  <div data-b="13" class="qa"><p class="q"><b>12. Siren moving toward you: pitch higher or lower?</b></p><p>Higher (observed frequency goes up). It drops after the siren passes.</p></div>
  <div data-b="14" class="qa"><p class="q"><b>13. Which wave property is refraction caused by?</b></p><p>A change in the wave's speed when moving from one medium to another.</p></div>
  <div data-b="15" class="qa"><p class="q"><b>14. Image in a plane mirror: nature?</b></p><p>Virtual, erect, same size, same distance behind the mirror.</p></div>
  <div data-b="16" class="qa"><p class="q"><b>15. Image of a concave lens: always what?</b></p><p>Virtual, erect and diminished.</p></div>
  <div data-b="17" class="qa"><p class="q"><b>16. Convex lens, object at 2F: image?</b></p><p>At 2F on the other side; real, inverted, same size.</p></div>
</section>

<footer>🍀 SHM, pendulum, waves, Doppler and lenses: nail the formulas and you're ready. Go ace that exam! 🌊🚀</footer>

</div>`
};
