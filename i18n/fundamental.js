// ==========================================================================
// KHUSNI ACADEMY — i18n/fundamental.js
// Terjemahan bahasa Inggris lengkap untuk Bab 00 (fundamental.html).
// ==========================================================================

(function () {
  'use strict';

  window.KA_I18N_EN = Object.assign(window.KA_I18N_EN || {}, {
    // Hero & sidebar
    'fnd.bc': 'Ch 00 &middot; Thinking Like a Physicist',
    'fnd.eye': 'Chapter 00 &middot; Core Foundations',
    'fnd.h1': 'Thinking Like a Physicist: Quantities, Dimensions &amp; Vectors',
    'fnd.sub': 'Before studying laws of motion, fields, or atoms, we must master the <em>grammar</em> the universe speaks: how we measure reality, deduce the form of physical laws from units alone, and capture direction with vectors.',
    'fnd.navTitle': 'Chapter 00 Contents',
    'fnd.nav1': 'Why Measurement?',
    'fnd.nav2': 'Base Quantities &amp; Dimensions',
    'fnd.nav3': 'The Power of Dimensional Analysis',
    'fnd.nav4': 'Formula-Finder Lab',
    'fnd.nav5': 'The Art of Estimation (Fermi)',
    'fnd.nav6': 'Vectors &amp; Resolution',
    'fnd.nav7': '2D Vector Table Lab',
    'fnd.nav8': 'Olympiad Bridge',
    'fnd.nav9': 'Tiered Practice',
    'fnd.nav10': 'Riddles &amp; Fermi',
    'fnd.nav11': 'Further Reading',

    // Section 1: Pengantar
    'fnd.epi.q': '&ldquo;Philosophy [nature] is written in that great book which ever lies before our eyes &mdash; I mean the universe &mdash; but we cannot understand it if we do not first learn the language and grasp the symbols in which it is written.&rdquo;',
    'fnd.epi.c': 'Galileo Galilei &middot; The Assayer (1623)',
    'fnd.s1.h': 'Why Does Physics Begin with Measurement?',
    'fnd.s1.p1': 'In pure mathematics, the number $5$ stands complete on its own. You can freely add $5 + 3 = 8$ without asking five <em>of what</em>. In physics, a bare number without a unit is an unfinished sentence: is it $5\\text{ meters}$, $5\\text{ seconds}$, or $5\\text{ kilograms}$? Once a number is paired with a unit of measurement, a <strong>physical quantity</strong> is born &mdash; the bridge between symbols on paper and real-world experiments.',
    'fnd.s1.p2': 'Many students dismiss the opening &ldquo;Quantities and Units&rdquo; chapter in Grade 10 as dry memorization to rush past. Yet in the hands of physicists and Olympiad medalists, units and dimensions are the <strong>sharpest error detector and a compass for discovering new equations</strong>.',
    'fnd.s1.sk': '&#9888; True Story &middot; September 1999',
    'fnd.s1.sh': 'A $327 Million Disaster from One Forgotten Unit',
    'fnd.s1.sp1': 'On September 23, 1999, NASA’s <em>Mars Climate Orbiter</em> vanished right as it tried to enter Martian orbit after a nine-month journey. The investigation revealed a stunning cause: not a failed rocket engine, but a unit mismatch!',
    'fnd.s1.sp2': 'Ground software built by a contractor transmitted thruster impulse in imperial <em>pound-force seconds</em> ($\\text{lbf}\\cdot\\text{s}$), while NASA’s navigation computer read those numbers as SI <em>Newton-seconds</em> ($\\text{N}\\cdot\\text{s}$). Off by a factor of $4.45$, the spacecraft dipped $57\\text{ km}$ too low into the Martian atmosphere and burned up. Ever since, rule number one for every engineer and physicist stands unshaken: <strong>respect your units</strong>.',

    // Section 2: Satuan & Dimensi
    'fnd.s2.h': 'Seven Base Quantities &amp; the Three Pillars of Mechanics',
    'fnd.s2.p1': 'Out of hundreds of physical quantities &mdash; force, energy, power, pressure, voltage &mdash; every single one can be assembled from just <strong>seven fundamental building blocks</strong> standardized internationally in the <em>Syst&egrave;me International d&rsquo;Unit&eacute;s</em> (SI). Better yet, for all of Mechanics (the entire first half of high school physics and the backbone of OSN-K!), you only need <strong>three base dimensions</strong>:',
    'fnd.t.h1': 'Base Quantity',
    'fnd.t.h2': 'SI Unit',
    'fnd.t.h3': 'Unit Symbol',
    'fnd.t.h4': 'Dimension',
    'fnd.t.h5': 'Role in Physics',
    'fnd.t.r1a': '<strong>Length</strong>',
    'fnd.t.r1b': 'meter',
    'fnd.t.r1c': 'Space &amp; trajectory geometry',
    'fnd.t.r2a': '<strong>Mass</strong>',
    'fnd.t.r2b': 'kilogram',
    'fnd.t.r2c': 'Measure of matter’s inertia',
    'fnd.t.r3a': '<strong>Time</strong>',
    'fnd.t.r3b': 'second',
    'fnd.t.r3c': 'Sequence of motion &amp; change',
    'fnd.t.r4a': 'Electric Current',
    'fnd.t.r4b': 'ampere',
    'fnd.t.r4c': 'Electricity &amp; magnetism',
    'fnd.t.r5a': 'Thermodynamic Temperature',
    'fnd.t.r5b': 'kelvin',
    'fnd.t.r5c': 'Heat &amp; random particle motion',
    'fnd.t.r6a': 'Amount of Substance',
    'fnd.t.r6b': 'mole',
    'fnd.t.r6c': 'Bridge from atoms to bulk matter',
    'fnd.t.r7a': 'Luminous Intensity',
    'fnd.t.r7b': 'candela',
    'fnd.t.r7c': 'Optical photometry',
    'fnd.s2.p2': 'A <strong>dimension</strong> tells us the &ldquo;physical nature&rdquo; of a quantity regardless of whether it is measured in meters, miles, or light-years. Distance, building height, wavelength, and atomic radius all share the same dimension: $[\\text{L}]$. Every derived quantity follows straight from its definition:',
    'fnd.s2.l1': '<strong>Velocity</strong> $= \\dfrac{\\text{displacement}}{\\text{time}} \\implies \\dfrac{[\\text{L}]}{[\\text{T}]} = [\\text{L}\\,\\text{T}^{-1}]$',
    'fnd.s2.l2': '<strong>Acceleration</strong> $= \\dfrac{\\text{change in velocity}}{\\text{time}} \\implies \\dfrac{[\\text{L}\\,\\text{T}^{-1}]}{[\\text{T}]} = [\\text{L}\\,\\text{T}^{-2}]$',
    'fnd.s2.l3': '<strong>Force</strong> $= \\text{mass} \\times \\text{acceleration} \\implies [\\text{M}] \\cdot [\\text{L}\\,\\text{T}^{-2}] = [\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]$ (unit: $\\text{kg}\\cdot\\text{m/s}^2 \\equiv \\text{Newton}$)',
    'fnd.s2.l4': '<strong>Energy / Work</strong> $= \\text{force} \\times \\text{displacement} \\implies [\\text{M}\\,\\text{L}^2\\,\\text{T}^{-2}]$ (unit: $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2 \\equiv \\text{Joule}$)',

    // Section 3: Analisis Dimensi
    'fnd.s3.h': 'The Magic of Dimensional Analysis',
    'fnd.s3.p1': 'There are two ironclad rules that no valid physics equation anywhere in the universe may ever break:',
    'fnd.s3.b1': 'Two Laws of Dimensional Homogeneity',
    'fnd.s3.b1l1': '<strong>Addition &amp; Equality Rule:</strong> You may only add, subtract, or equate terms with <em>identical</em> dimensions. You cannot add $3\\text{ kg} + 5\\text{ m/s}$ &mdash; it is as meaningless as adding three cats to five hours.',
    'fnd.s3.b1l2': '<strong>Transcendental Function Rule:</strong> The argument inside $\\sin(\\dots)$, $\\cos(\\dots)$, $\\exp(\\dots)$, or $\\ln(\\dots)$ <strong>must be dimensionless</strong> (a pure number). For instance, in a wave $\\sin(\\omega t)$, since $t$ has dimension $[\\text{T}]$, $\\omega$ must have dimension $[\\text{T}^{-1}]$ so their product is dimensionless!',
    'fnd.s3.p2': 'The most astonishing superpower of these rules is <strong>deducing the form of a physical formula before knowing the detailed mechanism</strong>. Suppose you swing a simple pendulum and want its oscillation period $T$. What quantities might matter? String length $L$, bob mass $m$, and gravitational acceleration $g$.',
    'fnd.s3.p3': 'Write a general power-law guess (with $k$ a dimensionless constant):',
    'fnd.s3.p4': 'Match dimensions on the left and right sides:',
    'fnd.s3.p5': 'Equate the exponents of each base dimension one by one:',
    'fnd.s3.l1': 'Exponent of $\\text{M}$: no $\\text{M}$ appears on the left, so $q = 0$! (Meaning <strong>the bob’s mass has zero effect on the pendulum’s period!</strong>)',
    'fnd.s3.l2': 'Exponent of $\\text{T}$: $1 = -2r \\implies r = -\\tfrac12$.',
    'fnd.s3.l3': 'Exponent of $\\text{L}$: $0 = p + r \\implies p = -r = +\\tfrac12$.',
    'fnd.s3.p6': 'In three lines of middle-school algebra, we obtain the timeless pendulum law:',
    'fnd.s3.fl': 'Dimensional Analysis Result',
    'fnd.s3.p7': 'Newton’s laws and calculus are only needed later to pin down the pure number $k = 2\\pi$ (for small angles). Yet the exact scaling $\\sqrt{L/g}$ emerged from dimensions alone!',
    'fnd.s3.sk': '&#9733; Legendary Story &middot; G.I. Taylor (1947)',
    'fnd.s3.sh': 'Cracking the Atomic Bomb’s Energy Yield from Magazine Photos',
    'fnd.s3.sp1': 'In 1947, the U.S. government released a sequence of high-speed photographs of the first <em>Trinity</em> nuclear test in New Mexico &mdash; printed with a distance scale (meters) and timestamps (milliseconds), while <strong>its explosive energy yield ($E$) remained a top-secret state secret</strong>.',
    'fnd.s3.sp2': 'British physicist Sir Geoffrey Ingram Taylor realized the fireball radius $R$ could depend only on the initial energy $E$, elapsed time $t$, and surrounding air density $\\rho$. Using the exact same dimensional analysis we just did, he found $R \\propto \\left(\\dfrac{E\\,t^2}{\\rho}\\right)^{1/5}$. Reading $R$ and $t$ straight off the magazine pages, he published an estimate of roughly $20\\text{ kilotons of TNT}$ &mdash; stunning U.S. military officials with its uncanny accuracy!',

    // Section 4: Lab Dimensi
    'fnd.s4.h': 'Lab 1: Dimensional Formula-Finder',
    'fnd.s4.p': 'Now it is your turn to be G.I. Taylor! Pick one of the three physical phenomena below and adjust each variable’s exponent until the right-hand dimensions match the target exactly.',
    'fnd.s4.wt': 'Interactive Simulation &middot; Dimensional Analysis',
    'fnd.s4.wh': 'Discover Formulas from Dimensional Homogeneity',
    'fnd.s4.wp': 'Solve all three classic cases yourself: Simple Pendulum, Guitar String Wave, and G.I. Taylor’s Blast Fireball.',

    // Section 5: Fermi
    'fnd.s5.h': 'The Art of Rapid Estimation: Fermi Problems',
    'fnd.s5.p': 'Nobel laureate <strong>Enrico Fermi</strong> was famous for estimating almost any quantity on Earth within a minute without a calculator &mdash; from the number of piano tuners in Chicago to the thickness of rubber worn off a car tire per revolution. The secret is never wild guessing, but <strong>breaking one impossible question into a chain of small, reasonable estimates</strong>.',
    'fnd.s5.el': 'Fermi Problem Example',
    'fnd.s5.ep1': '<strong>Question:</strong> Roughly how many times does a human heart beat over a lifetime?',
    'fnd.s5.ep2': '<strong>Break it down step by step:</strong> Resting heart rate is roughly $1$ beat per second ($\\sim 60\\text{–}70\\text{ beats/min}$). How many seconds in one year? $60 \\times 60 \\times 24 \\times 365 \\approx 3.15 \\times 10^7\\text{ s}$ (a beloved physicist shortcut: $1\\text{ year} \\approx \\pi \\times 10^7\\text{ s}$!).',
    'fnd.s5.ep3': 'For a lifespan of roughly $70\\text{ years}$: total beats $\\approx 70 \\times (3 \\times 10^7) \\approx 2.1 \\times 10^9$ &mdash; about <strong>$2\\text{ billion}$ heartbeats</strong>! Slight overestimates in one step tend to cancel slight underestimates in another.',

    // Section 6: Vektor
    'fnd.s6.h': 'The Language of Direction: Scalars vs Vectors',
    'fnd.s6.p1': 'Some physical quantities are fully specified by one number and a unit: mass ($5\\text{ kg}$), temperature ($300\\text{ K}$), time ($10\\text{ s}$), and energy ($50\\text{ J}$). These are called <strong>scalars</strong>, and they add by ordinary arithmetic.',
    'fnd.s6.p2': 'Yet a $10\\text{ N}$ push east plus a $10\\text{ N}$ push north does not give $20\\text{ N}$! Quantities that possess both <strong>magnitude and direction</strong> are called <strong>vectors</strong> &mdash; such as displacement $\\Delta\\vec{r}$, velocity $\\vec{v}$, acceleration $\\vec{a}$, force $\\vec{F}$, momentum $\\vec{p}$, and electric field $\\vec{E}$.',
    'fnd.s6.svgAria': 'Diagram of resolving a vector into x and y components and adding two vectors via the parallelogram law',
    'fnd.s6.cap': '<strong>Figure 0.1</strong> Left: Resolving a single vector $\\vec{F}$ into two perpendicular components ($F_x$ and $F_y$). Right: Adding two vectors $\\vec{A}$ and $\\vec{B}$ separated by angle $\\alpha$ using the parallelogram law.',
    'fnd.s6.p3': 'The cleanest method for adding multiple vectors (three, four, or ten forces at once!) is the <strong>perpendicular component method</strong>:',
    'fnd.s6.l1': 'Resolve each vector along the $x$- and $y$-axes: $A_x = A\\cos\\theta$ (side <em>adjacent</em> to angle $\\theta$) and $A_y = A\\sin\\theta$ (side <em>opposite</em> to angle $\\theta$).',
    'fnd.s6.l2': 'Sum all $x$-components ($R_x = \\sum A_x$) and all $y$-components ($R_y = \\sum A_y$), paying careful attention to positive/negative signs.',
    'fnd.s6.l3': 'Recombine using the Pythagorean theorem: $|\\vec{R}| = \\sqrt{R_x^2 + R_y^2}$ and direction $\\tan\\theta_R = \\dfrac{R_y}{R_x}$.',
    'fnd.s6.p4': 'When adding just <strong>two vectors</strong> $\\vec{A}$ and $\\vec{B}$ with angle $\\alpha$ between their tails, the parallelogram law gives a direct shortcut:',
    'fnd.s6.fl': 'Resultant of Two Vectors',
    'fnd.s6.wl': 'Watch That Plus Sign!',
    'fnd.s6.wp': 'In geometry’s law of cosines you see $-2ab\\cos C$, but in physics’ parallelogram resultant the sign is <strong>$+2AB\\cos\\alpha$</strong> (where $\\alpha$ is the tail-to-tail angle). Quick limiting-case test: when parallel ($\\alpha = 0^\\circ$, $\\cos 0^\\circ = 1$), the formula must yield $\\sqrt{A^2 + B^2 + 2AB} = A + B$. Instant proof the sign must be plus!',

    // Section 7: Lab Vektor
    'fnd.s7.h': 'Lab 2: 2D Vector Addition Table',
    'fnd.s7.p': 'Adjust the magnitudes and angles of vectors $\\vec{A}$ and $\\vec{B}$, and watch the parallelogram diagonal $\\vec{R} = \\vec{A} + \\vec{B}$ update live.',
    'fnd.s7.wt': 'Interactive Simulation &middot; Vectors',
    'fnd.s7.wh': 'Force Table &amp; Parallelogram Resultant',
    'fnd.s7.wp': 'Try all four presets to see when the resultant hits its maximum ($A+B$), minimum ($|A-B|$), Pythagorean value ($\\sqrt{A^2+B^2}$), and the remarkable $120^\\circ$ symmetry.',

    // Section 8: Jembatan Olimpiade
    'fnd.s8.h': 'Bridge to the Olympiad',
    'fnd.s8.bl': '&#9733; Olympiad Insight &middot; Two Vector Products &amp; Small-Angle Approximations',
    'fnd.s8.p': 'In advanced physics and Olympiad problems, there are two completely distinct ways to multiply vectors:',
    'fnd.s8.l1': '<strong>Dot Product (<em>Scalar Product</em>):</strong> $\\vec{A}\\cdot\\vec{B} = AB\\cos\\alpha = A_x B_x + A_y B_y$. Outputs a <strong>scalar</strong>. Measures how aligned two vectors are; equals $0$ when perpendicular ($\\alpha = 90^\\circ$). Physics example: Work $W = \\vec{F}\\cdot\\Delta\\vec{r}$.',
    'fnd.s8.l2': '<strong>Cross Product (<em>Vector Product</em>):</strong> $|\\vec{A}\\times\\vec{B}| = AB\\sin\\alpha$. Outputs a <strong>new vector</strong> perpendicular to both $\\vec{A}$ and $\\vec{B}$ (right-hand rule). Measures how perpendicular they are; equals $0$ when parallel. Physics examples: Torque $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ and Lorentz Force $\\vec{F} = q\\vec{v}\\times\\vec{B}$.',
    'fnd.s8.l3': '<strong>Small-Angle Approximations (Essential Olympiad Weapon!):</strong> For very small angles $\\theta$ measured in <strong>radians</strong> (e.g. $|\\theta| \\lesssim 0.15\\text{ rad} \\approx 8^\\circ$), Taylor expansion yields: $$\\sin\\theta \\approx \\theta, \\qquad \\tan\\theta \\approx \\theta, \\qquad \\cos\\theta \\approx 1 - \\tfrac12\\theta^2, \\qquad (1+x)^n \\approx 1 + nx \\;\\;(|x| \\ll 1)$$ These approximations unlock nearly every small-oscillation problem in Physics Olympiads!',

    // Section 9: Latihan
    'fnd.lat.h': 'Tiered Practice Problems',
    'fnd.lat.p': 'Test your mastery from foundational level all the way to National Physics Olympiad (OSN) caliber.',

    // Mudah
    'fnd.m1.q': 'Which of the following consists <strong>entirely of vector quantities</strong>?',
    'fnd.m1.a': 'Distance, speed, and mass',
    'fnd.m1.b': 'Kinetic energy, force, and time',
    'fnd.m1.c': 'Displacement, velocity, and force',
    'fnd.m1.d': 'Acceleration, work, and temperature',
    'fnd.m1.fb': '<strong></strong>Displacement, velocity, and force all have both magnitude and direction. Distance, speed, mass, time, temperature, work, and energy are scalar quantities.',

    'fnd.m2.q': 'The dimensions of <strong>kinetic energy</strong> $E_k = \\tfrac12 m v^2$ are&hellip;',
    'fnd.m2.fb': '<strong></strong>The factor $\\tfrac12$ is dimensionless. Mass has dimension $[\\text{M}]$ and velocity $[\\text{L}\\,\\text{T}^{-1}]$, so $[v^2] = [\\text{L}^2\\,\\text{T}^{-2}]$. Multiplying gives $[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-2}]$.',

    'fnd.m3.q': 'A force $F = 10\\text{ N}$ makes a $60^\\circ$ angle with the positive $x$-axis ($\\cos 60^\\circ = \\tfrac12$, $\\sin 60^\\circ = \\tfrac12\\sqrt{3}$). The magnitude of its $F_x$ component is&hellip;',
    'fnd.m3.fb': '<strong></strong>The $x$-axis is adjacent to the $60^\\circ$ angle, so $F_x = F\\cos 60^\\circ = 10 \\times \\tfrac12 = 5\\text{ N}$ (while $F_y = 5\\sqrt{3}\\text{ N}$).',

    'fnd.m4.q': 'Two perpendicular forces act at the same point: $6\\text{ N}$ east and $8\\text{ N}$ north. The magnitude of their resultant is&hellip;',
    'fnd.m4.fb': '<strong></strong>Since they are perpendicular ($\\alpha = 90^\\circ$), apply Pythagoras: $R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$.',
    'fnd.m.done': '<strong>Easy tier complete!</strong> You got <span data-final>0 of 4</span> correct.',

    // Sedang
    'fnd.s1.q': 'A particle’s position obeys $x(t) = P\\,t + Q\\,t^3$, with $x$ in meters and $t$ in seconds. The SI unit of constant $Q$ is&hellip;',
    'fnd.s1.fb': '<strong></strong>By dimensional homogeneity, every added term must share the dimension of $x$ (meters). Thus $[Q\\,t^3] = \\text{m} \\implies [Q] = \\text{m/s}^3$ (physically known as <em>jerk</em>!).',

    'fnd.s2.q': 'Two force vectors of magnitude $10\\text{ N}$ each make a $120^\\circ$ angle between them ($\\cos 120^\\circ = -\\tfrac12$). The magnitude of their resultant is&hellip;',
    'fnd.s2.fb': '<strong></strong>$R = \\sqrt{10^2 + 10^2 + 2(10)(10)(-\\tfrac12)} = \\sqrt{100 + 100 - 100} = 10\\text{ N}$. Remember this elegant property: two equal vectors separated by $120^\\circ$ always yield a resultant of the exact same magnitude!',

    'fnd.s3.q': 'Newton’s Law of Universal Gravitation states $F = G\\dfrac{m_1 m_2}{r^2}$. The dimensions of the universal gravitational constant $G$ are&hellip;',
    'fnd.s3.fb': '<strong></strong>Rearrange: $G = \\dfrac{F\\,r^2}{m_1 m_2}$. Substitute dimensions: $[G] = \\dfrac{[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}][\\text{L}^2]}{[\\text{M}^2]} = [\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}]$.',

    'fnd.s4.q': 'A traveling wave is described by $y = A\\sin(kx - \\omega t)$, with $x$ and $y$ in meters. The unit of the wave number $k$ is&hellip;',
    'fnd.s4.fb': '<strong></strong>The argument inside the sine function must be dimensionless! Since $x$ has units of $\\text{m}$, $kx$ is dimensionless only if $k$ has units of $\\text{m}^{-1}$ (radians per meter).',
    'fnd.s.done': '<strong>Medium tier complete!</strong> You got <span data-final>0 of 4</span> correct.',

    // Sulit
    'fnd.x1.q': 'Two non-zero vectors $\\vec{A}$ and $\\vec{B}$ satisfy $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$. The angle between $\\vec{A}$ and $\\vec{B}$ must be&hellip;',
    'fnd.x1.fb': '<strong></strong>Square both sides: $A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\implies 4AB\\cos\\alpha = 0 \\implies \\cos\\alpha = 0 \\implies \\alpha = 90^\\circ$. Geometrically: a parallelogram whose diagonals have equal length must be a rectangle!',

    'fnd.x2.q': 'Air drag on a high-speed car obeys $F_d = c\\,\\rho\\,A\\,v^n$, where $c$ is a pure number, $\\rho$ is air density ($\\text{kg/m}^3$), $A$ is cross-sectional area ($\\text{m}^2$), and $v$ is speed ($\\text{m/s}$). The exponent $n$ equals&hellip;',
    'fnd.x2.fb': '<strong></strong>Match dimensions: $[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}] = [\\text{M}\\,\\text{L}^{-3}][\\text{L}^2][\\text{L}\\,\\text{T}^{-1}]^n = [\\text{M}\\,\\text{L}^{n-1}\\,\\text{T}^{-n}]$. Matching $\\text{T}$ immediately gives $-2 = -n \\implies n = 2$ (and $\\text{L}$ matches too: $n - 1 = 1$).',

    'fnd.x3.q': 'Three coplanar forces act at a point: $F_1 = 10\\text{ N}$ along $+x$, $F_2 = 10\\text{ N}$ at $120^\\circ$ from $+x$, and $F_3 = 10\\text{ N}$ at $240^\\circ$ from $+x$. The magnitude of their resultant is&hellip;',
    'fnd.x3.fb': '<strong></strong>Use an Olympiad <strong>symmetry argument</strong> with zero component calculations! All three equal vectors sit $120^\\circ$ apart in perfect rotational symmetry. If any non-zero resultant pointed in one direction, rotating the system by $120^\\circ$ would break symmetry &mdash; so the resultant must be $\\vec{0}$!',

    'fnd.x4.q': 'Vectors $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ and $\\vec{B} = 2\\hat{i} - c\\hat{j}$ are <strong>perpendicular</strong>. The value of $c$ is&hellip;',
    'fnd.x4.a': '$-1.5$',
    'fnd.x4.d': '$1.5$',
    'fnd.x4.fb': '<strong></strong>Two vectors are perpendicular when their dot product is zero: $\\vec{A}\\cdot\\vec{B} = 0 \\implies (3)(2) + (4)(-c) = 0 \\implies 6 - 4c = 0 \\implies c = 1.5$.',
    'fnd.x.done': '<strong>Hard tier complete!</strong> You got <span data-final>0 of 4</span> correct.',

    // Olimpiade
    'fnd.o1.q': 'A spherical raindrop oscillates under surface tension $\\gamma$ (defined as force per unit length, $\\text{N/m}$). If its oscillation frequency $f$ depends only on $\\gamma$, water density $\\rho$, and drop radius $R$, then $f$ is proportional to&hellip;',
    'fnd.o1.fb': '<strong></strong>Dimensions: $[\\gamma] = \\dfrac{[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]}{[\\text{L}]} = [\\text{M}\\,\\text{T}^{-2}]$, $[\\rho] = [\\text{M}\\,\\text{L}^{-3}]$, $[R] = [\\text{L}]$, target $[f] = [\\text{T}^{-1}]$. Write $f \\propto \\gamma^a \\rho^b R^c$: matching $\\text{T}$ gives $-2a = -1 \\implies a = 1/2$; matching $\\text{M}$ gives $a + b = 0 \\implies b = -1/2$; matching $\\text{L}$ gives $-3b + c = 0 \\implies c = -3/2$. Hence $f \\propto \\sqrt{\\gamma / (\\rho R^3)}$ (Rayleigh’s formula!).',

    'fnd.o2.q': 'Max Planck sought a &ldquo;fundamental length of the universe&rdquo; (now called the <em>Planck Length</em> $\\ell_P$) built solely from Newton’s constant $G$ ($[\\text{M}^{-1}\\text{L}^3\\text{T}^{-2}]$), the speed of light $c$ ($[\\text{L}\\,\\text{T}^{-1}]$), and reduced Planck’s constant $\\hbar$ with dimensions of energy $\\times$ time ($[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}]$). The right combination is&hellip;',
    'fnd.o2.fb': '<strong></strong>Cancel $[\\text{M}]$ first by multiplying $\\hbar \\cdot G$: $[\\hbar G] = [\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}][\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}] = [\\text{L}^5\\,\\text{T}^{-3}]$. To cancel $[\\text{T}^{-3}]$, divide by $c^3$ ($[\\text{L}^3\\,\\text{T}^{-3}]$): $[\\hbar G / c^3] = [\\text{L}^2]$. Take the square root to get $[\\text{L}]$: $\\ell_P = \\sqrt{\\hbar G / c^3} \\approx 1.6 \\times 10^{-35}\\text{ m}$!',

    'fnd.o3.q': 'Using the binomial approximation $(1+x)^n \\approx 1 + nx$ for $|x| \\ll 1$, the best mental estimate of $\\dfrac{1}{\\sqrt{1 - 0.02}}$ without a calculator is&hellip;',
    'fnd.o3.a': '$1.01$',
    'fnd.o3.b': '$0.99$',
    'fnd.o3.c': '$1.02$',
    'fnd.o3.d': '$1.005$',
    'fnd.o3.fb': '<strong></strong>Rewrite as $(1 - 0.02)^{-1/2}$ with $x = -0.02$ and $n = -1/2$. Then $(1 + x)^n \\approx 1 + (-1/2)(-0.02) = 1 + 0.01 = 1.01$ (exact value $1.01015\\dots$ &mdash; accurate to four significant figures in 3 seconds! This is the low-speed expansion of the relativistic Lorentz factor $\\gamma$).',

    'fnd.o4.q': 'A particle orbits in a circle under a central force $F(r) = -k\\,r^2$ ($k$ a positive constant). If the circular orbital radius is increased to $4$ times its original value, how does the new orbital speed compare to the original speed?',
    'fnd.o4.a': '$2$ times the original',
    'fnd.o4.b': '$4$ times the original',
    'fnd.o4.c': '$16$ times the original',
    'fnd.o4.d': '$8$ times the original',
    'fnd.o4.fb': '<strong></strong>By scaling centripetal acceleration ($a \\sim v^2/r$): force $m v^2 / r = k r^2 \\implies v^2 \\propto r^3 \\implies v \\propto r^{3/2}$. Scaling $r$ by $4$ multiplies $v$ by $4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$!',
    'fnd.o.done': '<strong>Olympiad tier complete!</strong> You got <span data-final>0 of 4</span> correct. Your dimensional analysis and scaling intuition is already OSN-ready!',

    // Teka-Teki
    'fnd.tt.h': 'Logic Riddles &amp; Fermi Estimation',
    'fnd.tt.p': 'Three classic puzzles to sharpen your scaling instincts and vector geometry.',
    'fnd.tt1.q': 'An ant and an elephant are made of biological tissue of similar density. If an ant were scaled up proportionally to $100$ times its length, width, and height, what would happen to its legs?',
    'fnd.tt1.a': 'It could lift $100\\times$ more relative to its weight',
    'fnd.tt1.b': 'Leg strength and body weight would grow equally fast',
    'fnd.tt1.c': 'Its legs would snap because weight grows $100^3\\times$ while muscle strength grows only $100^2\\times$',
    'fnd.tt1.d': 'Nothing physically changes',
    'fnd.tt1.fb': '<strong></strong>This is <em>Galileo’s Square–Cube Law (1638)</em>! Bone and muscle strength scale with <strong>cross-sectional area</strong> ($\\propto L^2$, up $10{,}000\\times$), whereas body weight scales with <strong>volume</strong> ($\\propto L^3$, up $1{,}000{,}000\\times$). That is why ants have slender legs while elephants need pillar-like legs, and why giant monster-ant movies violate physics!',

    'fnd.tt2.q': 'A total of $2026$ equal-magnitude vectors point from the center of a regular $2026$-gon to each of its vertices. If just one vector is removed and the remaining $2025$ vectors are added together, what is their resultant?',
    'fnd.tt2.a': 'In the same direction as the removed vector',
    'fnd.tt2.b': 'Exactly opposite to the removed vector, with the same magnitude',
    'fnd.tt2.c': 'Still zero',
    'fnd.tt2.d': 'Perpendicular to the removed vector',
    'fnd.tt2.fb': '<strong></strong>By symmetry of a regular $2026$-gon, all $2026$ vectors sum to zero: $\\vec{v}_1 + \\vec{v}_2 + \\dots + \\vec{v}_{2026} = \\vec{0}$. Move the removed vector ($\\vec{v}_k$) to the right side: the sum of the remaining $2025$ vectors $= -\\vec{v}_k$! Two thousand vectors, solved in a single line.',

    'fnd.tt3.q': '<strong>Fermi Estimate:</strong> Roughly what order of magnitude of standard printer paper sheets stacked flat from Earth’s surface would reach the Moon ($\\approx 384{,}000\\text{ km}$)?',
    'fnd.tt3.a': '$\\sim 10^9$ sheets (1 billion)',
    'fnd.tt3.b': '$\\sim 4 \\times 10^{12}$ sheets (4 trillion)',
    'fnd.tt3.c': '$\\sim 10^{16}$ sheets',
    'fnd.tt3.d': '$\\sim 10^7$ sheets',
    'fnd.tt3.fb': '<strong></strong>One ream ($500$ sheets) is about $5\\text{ cm}$ thick, so $1$ sheet is $\\approx 0.1\\text{ mm} = 10^{-4}\\text{ m}$. Earth–Moon distance $\\approx 3.84 \\times 10^8\\text{ m}$. Divide: $\\dfrac{3.84 \\times 10^8}{10^{-4}} \\approx 3.84 \\times 10^{12}$ sheets (equivalent to folding a giant sheet just $42$ times since $2^{42} \\approx 4.4 \\times 10^{12}$!).',
    'fnd.tt.done': '<strong>All riddles complete!</strong> You got <span data-final>0 of 3</span> correct.',

    // Rujukan & Pager
    'fnd.ref.h': 'Explore Further',
    'fnd.ref.p': 'Want to go deeper into this chapter straight from world-class references? Visit these hand-picked links:',
    'fnd.ref.c1h': 'Feynman Lectures Vol. I Ch. 11: Vectors',
    'fnd.ref.c1p': 'Richard Feynman’s classic explanation of why the laws of physics must stay unchanged even when we rotate our coordinate axes.',
    'fnd.ref.c1m': 'Conceptual Reading',
    'fnd.ref.c2h': 'PhET: Vector Addition',
    'fnd.ref.c2p': 'Drag vector arrows freely across a coordinate grid to explore tip-to-tail addition of three or more vectors.',
    'fnd.ref.c2m': 'External Interactive Lab',

    'fnd.pg1s': '&larr; Back',
    'fnd.pg1b': 'Khusni Academy Home',
    'fnd.pg2s': 'Next Chapter &rarr;',
    'fnd.pg2b': 'Ch 01 &middot; Kinematics'
  });
})();
