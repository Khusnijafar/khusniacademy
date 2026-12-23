// ==========================================================================
// KHUSNI ACADEMY — i18n/fluida.js
// Terjemahan bahasa Inggris lengkap untuk Bab 06: Fluida Statis & Dinamis
// (fluida.html).
// ==========================================================================

(function () {
  'use strict';

  window.KA_I18N_EN = Object.assign(window.KA_I18N_EN || {}, {
    // Hero & Sidebar
    'flu.bc': 'Ch 06 &middot; Fluid Statics &amp; Dynamics',
    'flu.eye': 'Chapter 06 &middot; Fluid Mechanics',
    'flu.h1': 'Fluid Statics &amp; Dynamics',
    'flu.sub': 'Why does a 100,000-tonne steel ship float effortlessly while a tiny iron nail sinks straight down? How does a hydraulic jack lift a car with one lever, and how can thin air hold up a hundred-tonne aircraft? The answers lie in <strong>pressure, buoyancy, and fluid energy flow</strong>.',
    'flu.cpM': 'Kurikulum Merdeka &middot; Phase F (Grade 11)',
    'flu.cpC': 'Cambridge Approach &middot; IGCSE 0625 §1.8 &amp; AS 9702 §4.3',

    'flu.navTitle': 'In Chapter 06',
    'flu.nav1': 'What Is a Fluid?',
    'flu.nav2': 'Hydrostatic Pressure &amp; Pascal',
    'flu.nav3': 'Archimedes, Surface &amp; Stokes',
    'flu.nav4': 'Continuity &amp; Bernoulli',
    'flu.nav5': 'Buoyancy &amp; Venturi Lab',
    'flu.nav6': 'Cambridge Paper 2 Practice',
    'flu.nav7': 'Olympiad Bridge',
    'flu.nav8': 'Tiered Practice',
    'flu.nav9': 'Fluid Riddles',
    'flu.navVid': 'Video Lessons (EN)',
    'flu.nav10': 'Further Reading',

    // Epigraph & Learning Objectives
    'flu.epi.q': '&ldquo;Any body wholly or partially immersed in a fluid experiences an upward buoyant force equal in magnitude to the weight of the fluid it displaces.&rdquo;',
    'flu.epi.c': 'Archimedes of Syracuse &middot; On Floating Bodies (c. 246 BC)',

    'flu.lo.k': 'Learning Objectives',
    'flu.lo.code': 'Merdeka Phase F Fluids &times; Cambridge 0625 §1.8 / 9702 §4.3',
    'flu.lo.cp': '<strong>National Curriculum Outcome (Phase F):</strong> Apply fluid statics (hydrostatic pressure, Pascal’s law, Archimedes’ principle, surface tension, viscosity) and fluid dynamics (continuity equation, Bernoulli’s principle) to hydraulic systems, buoyancy, aerodynamics, and real fluid flows.',
    'flu.lo.1': '<span class="cmd-tag">Define &amp; Derive</span> density $\\rho = m/V$, pressure $P = F/A$, and derive hydrostatic pressure $\\Delta P = \\rho g \\Delta h$ from the equilibrium of a liquid column.',
    'flu.lo.2': '<span class="cmd-tag">Apply</span> Pascal’s principle to hydraulic lifts and U-tube manometers, and derive upthrust $F_A = \\rho_f g V_{\\text{sub}}$ from pressure differences between bottom and top faces (9702 §4.3).',
    'flu.lo.3': '<span class="cmd-tag">Explain</span> surface tension, capillarity, and viscous drag via Stokes’ Law $F_s = 6\\pi\\eta r v$ producing terminal velocity inside liquids.',
    'flu.lo.4': '<span class="cmd-tag">Analyze</span> ideal fluid flow using the Continuity Equation ($A_1 v_1 = A_2 v_2$) and Bernoulli’s Equation for Venturi meters, Torricelli’s outflow, Pitot tubes, and airfoil lift.',

    // Section 1
    'flu.s1.h': 'Why Do We Use Density ($\\rho$) and Pressure ($P$)?',
    'flu.s1.p1': 'A <strong>fluid</strong> is any substance that can flow and conform to the shape of its container &mdash; encompassing both <strong>liquids</strong> (nearly incompressible) and <strong>gases</strong> (compressible). Because fluid shapes constantly deform, tracking a single bulk mass or force is awkward; physicists instead track two local fields: <strong>density</strong> ($\\rho$) and <strong>pressure</strong> ($P$).',
    'flu.s1.f1': '<span class="box-label">Definitions of Density &amp; Pressure (SI: $\\text{kg/m}^3$ and $\\text{Pa} = \\text{N/m}^2$)</span>$$\\rho = \\frac{m}{V}, \\qquad P = \\frac{F_{\\perp}}{A} \\qquad (1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3, \\;\\; 1\\text{ atm} = 1.013\\times 10^5\\text{ Pa})$$',
    'flu.s1.p2': 'Notice a vital property of static fluids: <strong>pressure is a scalar</strong>, yet the resulting contact force $F = P\\cdot A$ always pushes <strong>perpendicularly inward on every surface</strong> touched by the fluid &mdash; downward, sideways, and even upward! That is why a deep-sea submarine is compressed uniformly from every direction.',

    // Section 2
    'flu.s2.h': 'Hydrostatic Pressure, the Hydrostatic Paradox &amp; Pascal’s Law',
    'flu.s2.p1': 'Picture a vertical liquid cylinder of depth $h$ and cross-sectional area $A$ resting beneath atmospheric pressure $P_0$. Its weight is $W = mg = (\\rho A h)g$. For vertical equilibrium, the upward force at the base ($PA$) must support both the atmospheric push from above ($P_0 A$) and the column’s weight: $PA = P_0 A + \\rho A h g$. Cancel $A$ on both sides!',
    'flu.s2.f1': '<span class="box-label">Hydrostatic &amp; Absolute Pressure (Absolute vs Gauge Pressure)</span>$$P_{\\text{hyd}} = \\rho g h, \\qquad P_{\\text{abs}} = P_0 + \\rho g h$$',
    'flu.s2.p2': '<strong>The Hydrostatic Paradox:</strong> Area $A$ cancels out completely! Bottom pressure <strong>never depends on container shape or total water volume</strong> &mdash; only on fluid density $\\rho$, gravity $g$, and <strong>vertical depth $h$</strong> below the free surface. Diving $10.3\\text{ m}$ down in a backyard pool or the Pacific Ocean adds the exact same $+1\\text{ atm}$ ($\\approx 10^5\\text{ Pa}$) of pressure!',
    'flu.s2.f2': '<span class="box-label">Pascal’s Principle &amp; Two-Liquid U-Tube Manometer</span>$$\\Delta P_1 = \\Delta P_2 \\implies \\frac{F_1}{A_1} = \\frac{F_2}{A_2} = \\frac{F_2}{\\pi r_2^2}, \\qquad \\rho_1 h_1 = \\rho_2 h_2$$',
    'flu.s2.p3': '<strong>Pascal’s Principle (1647):</strong> Any pressure change applied to an enclosed incompressible fluid transmits <em>undiminished in every direction</em>. In an auto workshop, pushing a narrow piston ($A_1$) with small force $F_1$ lifts a heavy car ($F_2 = F_1 \\frac{A_2}{A_1}$) on a wide piston ($A_2$). Is that &ldquo;free energy&rdquo;? <strong>No!</strong> Equal displaced volume ($A_1 d_1 = A_2 d_2$) guarantees work in equals work out ($F_1 d_1 = F_2 d_2$) &mdash; you pump a much longer stroke to lift the car a few centimeters!',

    'flu.fig1.aria': 'Diagram of Pascal’s hydraulic lift and a two-liquid U-tube manometer',
    'flu.fig1.p1': '1. PASCAL’S LAW (HYDRAULICS)',
    'flu.fig1.p2': '2. TWO-LIQUID U-TUBE',
    'flu.fig1.cap': '<strong>Figure 6.1:</strong> Left &mdash; Pascal’s hydraulic force multiplier (equal pressure, conserved work). Right &mdash; Two-liquid U-tube: draw a horizontal line right across the interface, giving $P_A = P_B \\Rightarrow \\rho_1 h_1 = \\rho_2 h_2$.',

    'flu.mc1.k': 'Quick Concept Check &middot; Hydrostatic Paradox',
    'flu.mc1.q': 'Three differently shaped vessels (a wide cylinder, a narrowing funnel, and a thin tube) are filled with water to the exact same depth $h = 20\\text{ cm}$. Which vessel experiences the <strong>greatest hydrostatic pressure</strong> at its base?',
    'flu.mc1.a': 'The wide cylinder because it holds the heaviest water',
    'flu.mc1.b': 'All three experience the EXACT SAME base pressure',
    'flu.mc1.c': 'The thin tube because its base area is smallest',
    'flu.mc1.fb': '<strong>Spot on!</strong> Hydrostatic pressure $P = \\rho g h$ depends strictly on water density $\\rho$, gravity $g$, and vertical depth $h$. Equal depth $h = 20\\text{ cm}$ guarantees identical base pressure (slanted vessel walls support or push down the extra weight!).',

    // Section 3
    'flu.s3.h': 'Upthrust, Archimedes’ Principle &amp; Real Fluids',
    'flu.s3.p1': 'Where does the upward buoyant force (<strong>upthrust</strong>) physically come from? Cambridge AS 9702 §4.3 derives it directly from hydrostatic pressure! Consider a block of cross-section $A$ and height $\\Delta h$ immersed in fluid of density $\\rho_f$. Because the bottom face sits deeper than the top face, $P_{\\text{bottom}} - P_{\\text{top}} = \\rho_f g \\Delta h$, producing a net upward force:',
    'flu.s3.f1': '<span class="box-label">Derivation of Upthrust (Archimedes &middot; Cambridge 9702 §4.3)</span>$$F_A = (P_{\\text{bottom}} - P_{\\text{top}})\\,A = (\\rho_f g \\Delta h)\\,A = \\rho_f \\, g \\, V_{\\text{sub}} = W_{\\text{displaced fluid}}$$',
    'flu.s3.p2': 'This single equation governs floating, neutral suspension, sinking, and the famous iceberg fraction:',
    'flu.t1.h1': 'Condition',
    'flu.t1.h2': 'Density Relation',
    'flu.t1.h3': 'Force Equilibrium &amp; Key Equation',
    'flu.t1.r1a': '<strong>Floating</strong>',
    'flu.t1.r1c': '$F_A = W_{\\text{obj}} \\implies \\dfrac{V_{\\text{sub}}}{V_{\\text{total}}} = \\dfrac{\\rho_b}{\\rho_f}$ (e.g. ~90% of an iceberg sits underwater!)',
    'flu.t1.r2a': '<strong>Neutrally Buoyant</strong>',
    'flu.t1.r2c': '$F_A = W_{\\text{obj}}$ when fully submerged (how submarines trim their ballast tanks!)',
    'flu.t1.r3a': '<strong>Sinking</strong>',
    'flu.t1.r3c': '$W > F_A$; apparent weight in fluid $W_{\\text{app}} = W - F_A = N$ (normal force from floor)',
    'flu.s3.warn': '<span class="box-label">Classic Exam Trap: $\\rho_f$ vs $\\rho_b$ &amp; $V_{\\text{sub}}$!</span>In $F_A = \\rho_f g V_{\\text{sub}}$, ALWAYS insert the <strong>FLUID</strong> density ($\\rho_f$), never the object’s density! And for any floating object, $V_{\\text{sub}}$ is only the submerged fraction &mdash; so upthrust automatically equals the object’s weight ($F_A = mg$)!',
    'flu.s3.sub': 'Surface Tension, Capillarity &amp; Viscosity (Kurikulum Merdeka Phase F)',
    'flu.s3.p3': 'In real liquids, intermolecular attraction (<strong>cohesion</strong> within the liquid vs <strong>adhesion</strong> to container walls) produces three remarkable phenomena tested in Merdeka Phase F and OSN:',
    'flu.s3.f2': '<span class="box-label">Surface Tension, Capillary Rise &amp; Stokes’ Viscous Drag</span>$$\\gamma = \\frac{F}{2L}\\;(\\text{thin film}), \\qquad h = \\frac{2\\gamma\\cos\\theta}{\\rho g r}, \\qquad F_{\\text{Stokes}} = 6\\pi\\eta r v$$',
    'flu.s3.p4': '<strong>Surface tension</strong> $\\gamma$ lets water striders walk on ponds and pulls raindrops into spheres. Inside narrow capillaries of radius $r$, <strong>capillarity</strong> draws wetting liquids upward ($\\theta < 90^\\circ$, e.g. water in glass) and depresses non-wetting liquids ($\\theta > 90^\\circ$, mercury). Meanwhile, <strong>Stokes’ Law</strong> describes laminar viscous drag on a sphere of radius $r$ in viscosity $\\eta$, balancing $mg - F_A$ to give <strong>terminal velocity</strong> $v_T = \\dfrac{2 r^2 g (\\rho_b - \\rho_f)}{9\\eta}$!',

    // Section 4
    'flu.s4.h': 'Fluid Dynamics: Continuity &amp; Bernoulli’s Principle',
    'flu.s4.p1': 'To model moving fluids cleanly, we begin with an <strong>ideal fluid</strong>: <em>steady/laminar</em>, <em>incompressible</em> (constant $\\rho$), <em>non-viscous</em> ($\\eta = 0$), and <em>irrotational</em>. Applying conservation of mass and conservation of energy yields the two pillars of aerodynamics and hydraulics:',
    'flu.s4.f1': '<span class="box-label">Continuity Equation (Mass Conservation &middot; Flow Rate $Q$ in $\\text{m}^3/\\text{s}$)</span>$$Q = \\frac{\\Delta V}{\\Delta t} = A_1 v_1 = A_2 v_2 = \\text{constant} \\implies \\frac{v_2}{v_1} = \\frac{A_1}{A_2} = \\left(\\frac{d_1}{d_2}\\right)^2$$',
    'flu.s4.p2': 'Pinch the tip of a garden hose and the water jets out much faster so the same volume flow rate $Q$ passes every second! Because circular area scales as $A = \\tfrac14\\pi d^2$, halving the pipe diameter multiplies flow speed by <strong>$4\\times$</strong>!',
    'flu.s4.f2': '<span class="box-label">Bernoulli’s Equation (Work&ndash;Energy Theorem per Unit Volume)</span>$$P_1 + \\tfrac12\\rho v_1^2 + \\rho g y_1 = P_2 + \\tfrac12\\rho v_2^2 + \\rho g y_2 = \\text{constant}$$',
    'flu.s4.p3': 'Look at the energy elegance of each term: $P$ is pressure energy per unit volume, $\\tfrac12\\rho v^2$ is kinetic energy density, and $\\rho g y$ is gravitational potential energy density. Along a level pipe ($y_1 = y_2$), <strong>where flow speeds up (larger $v$), static pressure $P$ DROPS</strong>! That single insight powers Venturi meters, atomizers, Torricelli’s outflow ($v = \\sqrt{2gh}$), and <strong>aircraft wing lift</strong> ($F_{\\text{lift}} = \\tfrac12\\rho_{\\text{air}}(v_{\\text{top}}^2 - v_{\\text{bottom}}^2)\\,A$).',

    'flu.fig2.aria': 'Diagram of a Venturi tube, Torricelli’s tank jet, and airfoil lift from Bernoulli’s principle',
    'flu.fig2.p1': '1. VENTURI TUBE (P₁ > P₂, v₂ > v₁)',
    'flu.fig2.p2': '2. TORRICELLI & AIRFOIL LIFT',
    'flu.fig2.cap': '<strong>Figure 6.2:</strong> Left &mdash; In a Venturi constriction, speed jumps to $v_2$ while static pressure drops to $P_2$ ($\\Delta P = \\rho g \\Delta h$). Right &mdash; Torricelli’s efflux speed ($v = \\sqrt{2gh}$) and wing airflow generating net upward lift.',

    'flu.mc2.k': 'Quick Concept Check &middot; Continuity &amp; Bernoulli',
    'flu.mc2.q': 'Water flows steadily through a horizontal pipe narrowing from radius $R$ to radius $R/2$. How do the flow speed and static pressure change in the narrow throat?',
    'flu.mc2.a': 'Speed doubles ($2\\times$) and pressure rises',
    'flu.mc2.b': 'Speed quadruples ($4\\times$) and pressure rises',
    'flu.mc2.c': 'Speed quadruples ($4\\times$) and static pressure DROPS',
    'flu.mc2.fb': '<strong>Brilliant!</strong> Since $A = \\pi r^2$, halving the radius quarters the cross-sectional area, so continuity forces $v_2 = 4 v_1$. By Bernoulli’s equation along a horizontal pipe, the surge in kinetic energy density $\\tfrac12\\rho v^2$ is paid for by a <strong>drop in static pressure $P$</strong>!',

    // Section 5: Lab
    'flu.s5.h': 'Interactive Lab: Archimedes Buoyancy Tank &amp; Venturi Tunnel',
    'flu.s5.p': 'Explore both pillars of fluid mechanics inside one interactive visual bench! In Tab 1, drop wood, ice, or aluminum into oil, fresh water, seawater, or mercury while inspecting live Free-Body forces ($W, F_A, N$) and submerged percentage. In Tab 2, narrow the Venturi throat and watch fluid particles accelerate while the pressure column plunges!',
    'flu.s5.wt': 'Interactive Simulation &middot; Fluid Statics &amp; Dynamics',
    'flu.s5.wh': 'Archimedes Buoyancy Tank &amp; Venturi Flow Tunnel',
    'flu.s5.wp': 'Complete all three guided inquiry missions below the lab to record Lab #10 mastery on your Progress Dashboard.',

    // Section 6: Paper 2
    'flu.p2.h': 'Structured Practice: Cambridge Paper 2 Style',
    'flu.p2.tag': 'Structured Practice &middot; Cambridge AS Level 9702 §4.3 (7 Marks)',
    'flu.p2.intro': 'A solid uniform wooden cylinder of cross-sectional area $A = 4.0 \\times 10^{-3}\\text{ m}^2$ and total height $0.25\\text{ m}$ floats upright at rest in seawater ($\\rho = 1030\\text{ kg/m}^3$, take $g = 9.81\\text{ m/s}^2$). The submerged depth below the water surface is $h = 0.18\\text{ m}$.',
    'flu.p2.q1': '<span class="cmd-tag">Explain</span> in terms of liquid pressure why an upward upthrust force acts on the cylinder. <span class="ms-pts">[2]</span>',
    'flu.p2.q2': '<span class="cmd-tag">Calculate</span> the hydrostatic pressure difference between the bottom face and the surface, and hence the upthrust $F_A$ acting on the cylinder. <span class="ms-pts">[3]</span>',
    'flu.p2.q3': '<span class="cmd-tag">Determine</span> the mass $m$ and average density $\\rho_{\\text{wood}}$ of the cylinder (to 2 s.f.). <span class="ms-pts">[2]</span>',
    'flu.p2.sum': 'Open Assessment Rubric (Cambridge Mark Scheme &middot; 7 Marks)',
    'flu.p2.ms': '<p><strong>(a)</strong> Liquid pressure increases with depth ($P = \\rho g h$), so pressure at the submerged bottom face is greater than atmospheric pressure at the top <span class="ms-pts">[1]</span>. This pressure difference produces a net upward force (upthrust) <span class="ms-pts">[1]</span>.</p><p><strong>(b)</strong> $\\Delta P = \\rho g h = 1030 \\times 9.81 \\times 0.18 = 1818.8 \\approx \\mathbf{1.82\\text{ kPa}}$ <span class="ms-pts">[1]</span>. Upthrust $F_A = \\Delta P \\cdot A = 1818.8 \\times 4.0 \\times 10^{-3} = \\mathbf{7.28\\text{ N}}$ ($7.3\\text{ N}$ to 2 s.f.) <span class="ms-pts">[2]</span>.</p><p><strong>(c)</strong> Floating equilibrium gives $W = mg = F_A \\Rightarrow m = \\dfrac{7.275}{9.81} \\approx \\mathbf{0.74\\text{ kg}}$ <span class="ms-pts">[1]</span>. Density $\\rho_{\\text{wood}} = \\rho_{\\text{sea}}\\dfrac{h}{H} = 1030 \\times \\dfrac{0.18}{0.25} = 741.6 \\approx \\mathbf{740\\text{ kg/m}^3}$ <span class="ms-pts">[1]</span>.</p>',

    // Section 7: Olympiad Bridge
    'flu.ol.tag': '&#9733; Olympiad Bridge (OSN / IPhO)',
    'flu.ol.h': 'Three Favorite Olympiad Fluid Techniques',
    'flu.ol.p1': 'In Olympiad mechanics, fluids rarely sit still on a quiet table &mdash; containers accelerate, spin, or press against giant dams. Keep these three shortcuts ready:',
    'flu.ol.1': '<strong>Effective Gravity in Accelerating &amp; Rotating Tanks:</strong> A free liquid surface always sets itself perpendicular to effective gravity $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$. In a truck accelerating horizontally at $a$, the surface tilts at $\\tan\\theta = a/g$! In a bucket spinning at angular velocity $\\omega$, the surface forms an exact <strong>paraboloid</strong> $y(r) = \\dfrac{\\omega^2 r^2}{2g}$!',
    'flu.ol.2': '<strong>Total Hydrostatic Force on a Dam Wall:</strong> Because pressure grows linearly from $0$ at the surface to $\\rho g H$ at depth $H$, average pressure on a vertical wall of width $L$ is $\\bar{P} = \\tfrac12\\rho g H$, giving total force $F = \\tfrac12\\rho g H^2 L$ (acting at the center of pressure $\\tfrac23 H$ below the surface!).',
    'flu.ol.3': '<strong>Two-Liquid Interface &amp; Finite-Tank Torricelli:</strong> For a block straddling oil ($\\rho_1$) and water ($\\rho_2$), simply add both buoyant contributions: $\\rho_b V = \\rho_1 V_1 + \\rho_2 V_2$. When an outlet hole $A_2$ is not tiny compared to tank area $A_1$, exact Bernoulli efflux speed is $v_2 = \\sqrt{\\dfrac{2gh}{1 - (A_2/A_1)^2}}$!',

    // Section 8: Tiered Quizzes (19 questions)
    'flu.qz.h': 'Tiered Practice: Fluid Statics &amp; Dynamics',
    'flu.qz.p': 'Sharpen your mastery from hydrostatic pressure and Pascal lifts to Archimedes, Bernoulli, accelerating tanks, and Olympiad dams.',

    'flu.m1.q': 'A diver swims at depth $10\\text{ m}$ below the surface of a freshwater lake ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$, $P_0 = 1.0\\times 10^5\\text{ Pa}$). What is the <strong>absolute pressure</strong> on the diver?',
    'flu.m1.fb': '<strong></strong>Hydrostatic pressure is $P_{\\text{hyd}} = \\rho g h = 1000 \\times 10 \\times 10 = 1.0\\times 10^5\\text{ Pa}$. Add atmospheric pressure $P_0$ for absolute pressure: $P = 1.0\\times 10^5 + 1.0\\times 10^5 = \\mathbf{2.0\\times 10^5\\text{ Pa}}$!',
    'flu.m2.q': 'In a hydraulic lift, the small piston has area $A_1 = 20\\text{ cm}^2$ and the large piston has area $A_2 = 500\\text{ cm}^2$. If $F_1 = 40\\text{ N}$ pushes the small piston, what maximum load can the large piston lift?',
    'flu.m2.fb': '<strong></strong>Pascal’s law: $F_2 = F_1 \\dfrac{A_2}{A_1} = 40 \\times \\dfrac{500}{20} = 40 \\times 25 = \\mathbf{1000\\text{ N}}$ ($\\text{cm}^2$ cancels cleanly!).',
    'flu.m3.q': 'A stone of volume $2.0\\times 10^{-3}\\text{ m}^3$ is fully submerged in water ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). What is the upthrust acting on the stone?',
    'flu.m3.fb': '<strong></strong>Archimedes’ principle: $F_A = \\rho_f g V_{\\text{sub}} = 1000 \\times 10 \\times 2.0\\times 10^{-3} = \\mathbf{20\\text{ N}}$.',
    'flu.m4.q': 'Water flows through a pipe of cross-sectional area $A_1 = 6\\text{ cm}^2$ at speed $v_1 = 2\\text{ m/s}$ into a narrower section of area $A_2 = 2\\text{ cm}^2$. What is the speed $v_2$ in the narrow section?',
    'flu.m4.fb': '<strong></strong>Continuity equation: $A_1 v_1 = A_2 v_2 \\Rightarrow v_2 = \\dfrac{6 \\times 2}{2} = \\mathbf{6\\text{ m/s}}$.',
    'flu.m.done': '<strong>Easy tier complete!</strong> You scored <span data-final>0 of 4</span>. Continue to Medium!',

    'flu.s1.q': 'In a U-tube containing water ($\\rho_{\\text{water}} = 1000\\text{ kg/m}^3$), a column of oil $h_1 = 10\\text{ cm}$ tall is poured into the left arm. If the water column above the interface level in the right arm is $h_2 = 8\\text{ cm}$, what is the oil’s density?',
    'flu.s1.fb': '<strong></strong>Equal pressure along the horizontal interface gives $\\rho_1 h_1 = \\rho_2 h_2 \\Rightarrow \\rho_{\\text{oil}}(10) = 1000(8) \\Rightarrow \\rho_{\\text{oil}} = \\mathbf{800\\text{ kg/m}^3}$.',
    'flu.s2.q': 'A metal statue weighs $50\\text{ N}$ in air, but when fully submerged in water ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) a spring scale reads only $40\\text{ N}$. What is the metal’s density?',
    'flu.s2.fb': '<strong></strong>King Hiero’s crown trick! Upthrust $F_A = 50 - 40 = 10\\text{ N}$. Since $\\dfrac{W}{F_A} = \\dfrac{\\rho_b}{\\rho_f}$, immediately $\\rho_b = \\dfrac{50}{10} \\times 1000 = \\mathbf{5000\\text{ kg/m}^3}$!',
    'flu.s3.q': 'A wooden block of density $\\rho_{\\text{wood}} = 750\\text{ kg/m}^3$ floats in fresh water ($\\rho_{\\text{water}} = 1000\\text{ kg/m}^3$). What percentage of the block’s volume stays <strong>above</strong> the water surface?',
    'flu.s3.fb': '<strong></strong>Read carefully! The <em>submerged</em> fraction is $\\rho_b/\\rho_f = 750/1000 = 75\\%$, leaving $100\\% - 75\\% = \\mathbf{25\\%}$ <strong>above</strong> the surface!',
    'flu.s4.q': 'A very wide open water tank springs a small leak at depth $h = 5\\text{ m}$ below the water surface ($g = 10\\text{ m/s}^2$). What is the exit speed of the water jet (Torricelli’s Theorem)?',
    'flu.s4.fb': '<strong></strong>Torricelli’s Theorem (Bernoulli with $P_1 = P_2 = P_0$ and $v_1 \\approx 0$): $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5} = \\mathbf{10\\text{ m/s}}$ (identical to free fall from height $h$!).',
    'flu.s.done': '<strong>Medium tier complete!</strong> You scored <span data-final>0 of 4</span>. Continue to Hard!',

    'flu.x1.q': 'A cylindrical hydraulic lift has a small piston of radius $r_1 = 4\\text{ cm}$ and a large piston of radius $r_2 = 12\\text{ cm}$. What minimum force $F_1$ is needed to lift a $9000\\text{ N}$ car?',
    'flu.x1.fb': '<strong></strong>Circular area scales with radius squared ($A = \\pi r^2$)! Since $r_2/r_1 = 3$, area ratio is $3^2 = 9$, giving $F_1 = 9000 / 9 = \\mathbf{1000\\text{ N}}$!',
    'flu.x2.q': 'Water ($\\rho = 1000\\text{ kg/m}^3$) flows through a horizontal pipe from a wide section at $P_1 = 120\\text{ kPa}$, $v_1 = 2\\text{ m/s}$ into a constriction at $v_2 = 6\\text{ m/s}$. What is the pressure $P_2$ inside the constriction?',
    'flu.x2.fb': '<strong></strong>Horizontal Bernoulli: $P_2 = P_1 - \\tfrac12\\rho(v_2^2 - v_1^2) = 120\\,000 - 500(36 - 4) = 120\\,000 - 16\\,000 = \\mathbf{104\\text{ kPa}}$.',
    'flu.x3.q': 'An open tank filled to height $H = 4\\text{ m}$ sits on a flat floor. At what depth $h$ below the water surface should a small hole be punched for the horizontal jet range $x$ to be <strong>maximum</strong>, and what is $x_{\\max}$?',
    'flu.x3.a': '$h = 1\\text{ m}$, $x_{\\max} = 2\\text{ m}$',
    'flu.x3.b': '$h = 2\\text{ m}$, $x_{\\max} = 4\\text{ m}$',
    'flu.x3.c': '$h = 3\\text{ m}$, $x_{\\max} = 3\\text{ m}$',
    'flu.x3.d': '$h = 2\\text{ m}$, $x_{\\max} = 2\\text{ m}$',
    'flu.x3.fb': '<strong></strong>Jet speed $v = \\sqrt{2gh}$ and drop time from $(H-h)$ is $t = \\sqrt{2(H-h)/g}$, giving $x = 2\\sqrt{h(H-h)}$. This peaks right at mid-depth $h = H/2 = \\mathbf{2\\text{ m}}$, with $x_{\\max} = H = \\mathbf{4\\text{ m}}$!',
    'flu.x4.q': 'Air ($\\rho = 1.2\\text{ kg/m}^3$) streams past an aircraft wing of area $A = 40\\text{ m}^2$ at $v_{\\text{top}} = 100\\text{ m/s}$ above and $v_{\\text{bottom}} = 80\\text{ m/s}$ below. What is the net aerodynamic lift force?',
    'flu.x4.fb': '<strong></strong>$F_{\\text{lift}} = \\Delta P \\cdot A = \\tfrac12\\rho(v_{\\text{top}}^2 - v_{\\text{bottom}}^2)A = 0.5(1.2)(10\\,000 - 6400)(40) = \\mathbf{86.4\\text{ kN}}$!',
    'flu.x.done': '<strong>Hard tier conquered!</strong> You scored <span data-final>0 of 4</span>. Try Olympiad next!',

    'flu.o1.q': 'An open water tank accelerates horizontally to the right at constant acceleration $a = g/\\sqrt{3}$. What angle does the tilted water surface make with the horizontal?',
    'flu.o1.fb': '<strong></strong>In the tank’s frame, effective gravity tilts backward with $\\tan\\theta = a/g = 1/\\sqrt{3} \\Rightarrow \\theta = \\mathbf{30^\\circ}$!',
    'flu.o2.q': 'A solid cube floats in equilibrium straddling the boundary between oil ($\\rho_1 = 800\\text{ kg/m}^3$) on top and water ($\\rho_2 = 1000\\text{ kg/m}^3$) below, with $60\\%$ of its volume in water and $40\\%$ in oil. What is the cube’s density?',
    'flu.o2.fb': '<strong></strong>Balance weight against both upthrusts: $\\rho_b = 0.4(800) + 0.6(1000) = 320 + 600 = \\mathbf{920\\text{ kg/m}^3}$!',
    'flu.o3.q': 'A vertical dam wall of width $L = 20\\text{ m}$ holds back a freshwater reservoir ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) of depth $H = 10\\text{ m}$. What is the <strong>total horizontal hydrostatic force</strong> on the dam?',
    'flu.o3.fb': '<strong></strong>Pressure rises linearly from $0$ to $\\rho g H$, so average pressure is $\\bar{P} = \\tfrac12\\rho g H$. Total force $F = \\tfrac12\\rho g H^2 L = 0.5(1000)(10)(100)(20) = \\mathbf{10\\text{ MN}}$!',
    'flu.o4.q': 'A cylindrical bucket of radius $R = 0.20\\text{ m}$ filled with water spins about its vertical axis at $\\omega = 10\\text{ rad/s}$ ($g = 10\\text{ m/s}^2$). What is the height difference between the water at the outer wall and at the center?',
    'flu.o4.fb': '<strong></strong>The spinning free surface forms a paraboloid $y(r) = \\dfrac{\\omega^2 r^2}{2g}$. At $r = R$: $\\Delta h = \\dfrac{10^2 (0.20)^2}{2(10)} = \\mathbf{0.20\\text{ m}}$!',
    'flu.o.done': '<strong>Olympiad tier complete!</strong> You scored <span data-final>0 of 4</span>. Your fluid mechanics intuition is Olympiad-sharp!',

    // Riddles
    'flu.tt.h': 'Fluid Paradox Riddles',
    'flu.tt.p': 'Three classic paradoxes that trip up even university physics students &mdash; solve them purely with Archimedes and Bernoulli intuition!',
    'flu.tt1.q': 'A glass of fresh water is filled right to the brim with a pure ice cube floating inside (part of the ice sticks up above the rim). When all the ice melts, will the water overflow?',
    'flu.tt1.a': 'Yes, it overflows because the ice stuck above the rim',
    'flu.tt1.b': 'No! The water level stays right at the exact same brim level',
    'flu.tt1.c': 'The water level drops sharply',
    'flu.tt1.d': 'It depends on room temperature',
    'flu.tt1.fb': '<strong></strong>While floating, the ice displaces a volume of water equal to its own weight ($V_{\\text{disp}} = m_{\\text{ice}}/\\rho_{\\text{water}}$). When melted, that exact mass turns into water of volume $V_{\\text{melt}} = m_{\\text{ice}}/\\rho_{\\text{water}}$ &mdash; filling the submerged cavity with zero overflow!',
    'flu.tt2.q': '<strong>The Boat &amp; Anchor Puzzle:</strong> You row a boat in a small swimming pool carrying a heavy granite boulder aboard. If you toss the boulder overboard and it sinks to the pool bottom, what happens to the pool’s water level?',
    'flu.tt2.a': 'It rises because the boulder enters the water',
    'flu.tt2.b': 'It stays completely unchanged',
    'flu.tt2.c': 'It DROPS! Inside the boat the boulder displaced more water than when sunk',
    'flu.tt2.d': 'It rises then drops back',
    'flu.tt2.fb': '<strong></strong>George Gamow’s famous puzzle! Floating in the boat, the boulder displaces its <em>weight</em> in water ($V_1 = m/\\rho_{\\text{water}}$). Sunk on the bottom, it displaces only its own <em>volume</em> ($V_2 = m/\\rho_{\\text{rock}}$). Since $\\rho_{\\text{rock}} > \\rho_{\\text{water}}$, $V_2 < V_1$ &mdash; the pool level <strong>DROPS</strong>!',
    'flu.tt3.q': 'Hold two parallel sheets of paper $3\\text{ cm}$ apart in front of your mouth and blow briskly straight into the <em>gap between them</em>. What happens to the two sheets?',
    'flu.tt3.a': 'They pull CLOSER together because fast air lowers pressure in the gap!',
    'flu.tt3.b': 'They get blown wide apart',
    'flu.tt3.c': 'They stay motionless',
    'flu.tt3.d': 'Only the right sheet moves',
    'flu.tt3.fb': '<strong></strong>The simplest at-home Bernoulli demo! Fast-moving air between the sheets lowers static pressure inside the gap, so higher outside atmospheric pressure pushes both sheets together (the same reason ships avoid sailing too close side by side!).',
    'flu.tt.done': '<strong>Fluid Riddles complete!</strong> You scored <span data-final>0 of 3</span>.',

    // Video Lessons (8 verified videos)
    'flu.vid.h': 'Fluid Mechanics Video Lessons (English)',
    'flu.vid.p': 'Explore density, hydrostatic pressure, Archimedes’ upthrust, Pascal’s law, continuity, and Bernoulli’s principle through these 8 curated English videos. Click any playlist item to load it onto the main stage.',
    'flu.vid.v_vDxuavgmdhI': 'Full Topic 4 Cambridge 9702 lecture: density, hydrostatic pressure $\\Delta P = \\rho g \\Delta h$, deriving upthrust, and Paper 2 worked examples.',
    'flu.vid.v_WWD7T9SWC6Y': 'Precise breakdown of pressure in solids and liquid columns, $\\text{cm}^2 \\leftrightarrow \\text{m}^2$ unit traps, and 9702 MCQ practice.',
    'flu.vid.v_v8nuUiEWmag': 'Step-by-step derivation of $F_A = \\rho g V$ from pressure differences plus real Cambridge 9702 past-paper problems on floating and suspended cylinders.',
    'flu.vid.v_KPMGB4CJ1hE': 'Complete Cambridge IGCSE 0625 Topic 1.8 review covering $P = \\rho g h$, mercury barometers, U-tube manometers, and structured questions.',
    'flu.vid.v_b5SqYuWT4_4': 'Fast, visual 10-minute tour of atmospheric pressure, Pascal’s hydraulic brakes, and Archimedes’ buoyant force.',
    'flu.vid.v_fJefjG3xhW0': 'Crystal-clear animations deriving the Continuity Equation, Bernoulli’s Equation from work–energy, and Torricelli’s Theorem.',
    'flu.vid.v_16HDJNoXQII': 'Crisp 4-minute overview comparing densities, floating vs sinking conditions, and buoyancy calculations.',
    'flu.vid.v_ijj58xD5fDI': 'The legendary tale of King Hiero II’s golden crown and how Archimedes cracked irregular volume displacement with his famous <em>&ldquo;Eureka!&rdquo;</em>.',

    // Further Reading & Pager
    'flu.ref.h': 'Explore Further',
    'flu.ref.c1h': 'Feynman Lectures Vol. II Ch. 40: The Flow of Dry Water',
    'flu.ref.c1p': 'Feynman’s classic lecture on ideal inviscid fluid flow, Bernoulli’s theorem, and why real viscous water behaves so richly.',
    'flu.ref.c1m': 'Classic Reading',
    'flu.ref.c2h': 'PhET: Under Pressure (Hydrostatics &amp; Pascal)',
    'flu.ref.c2p': 'Drop pressure gauges to any depth across vessel shapes, planetary gravities, and mystery liquids.',
    'flu.ref.c2m': 'External Interactive Lab',
    'flu.pg1s': '&larr; Previous Chapter',
    'flu.pg1b': 'Ch 05 &middot; Rotation &amp; Gravity',
    'flu.pg2s': 'Evaluation &amp; Mock Exams &rarr;',
    'flu.pg2b': 'Progress Dashboard &amp; Tryout'
  });
})();
