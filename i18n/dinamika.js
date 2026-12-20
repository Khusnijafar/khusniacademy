// ==========================================================================
// KHUSNI ACADEMY — i18n/dinamika.js
// Terjemahan bahasa Inggris lengkap untuk Bab 02: Dinamika (dinamika.html).
// ==========================================================================

(function () {
  'use strict';

  window.KA_I18N_EN = Object.assign(window.KA_I18N_EN || {}, {
    // Hero & sidebar
    'din.bc': 'Ch 02 &middot; Dynamics',
    'din.eye': 'Chapter 02 &middot; Classical Mechanics',
    'din.h1': 'Dynamics: Newton’s Laws &amp; the Cause of Motion',
    'din.sub': 'While Kinematics describes <em>how</em> an object moves, Dynamics answers <em>why</em> its motion changes. Structured for Kurikulum Merdeka Phase F with Cambridge Free-Body Diagram discipline, drag analysis, and scientific inquiry.',
    'din.cpM': 'Kurikulum Merdeka &middot; Phase F (Grade 11)',
    'din.cpC': 'Cambridge Approach &middot; IGCSE 0625 §1.5 &amp; AS Level 9702 §3.1–3.2',
    'din.navTitle': 'Chapter 02 Contents',
    'din.nav1': 'A 2,000-Year Illusion',
    'din.nav2': 'First Law &amp; Inertia',
    'din.nav3': 'Second Law (&Sigma;F = ma)',
    'din.nav4': 'Third Law &amp; Action–Reaction',
    'din.nav5': 'Free-Body Diagrams',
    'din.nav6': 'The Elevator Scale Mystery',
    'din.nav7': 'Static vs Kinetic Friction',
    'din.nav8': 'Inclined Plane Lab',
    'din.nav9': 'Olympiad Bridge',
    'din.nav10': 'Worked Problem: Atwood',
    'din.nav11': 'Tiered Practice',
    'din.nav12': 'Newtonian Riddles',
    'din.nav13': 'Further Reading',

    // Section 1: Aristoteles
    'din.epi.q': '&ldquo;If I have seen further than others, it is by standing on the shoulders of giants.&rdquo;',
    'din.epi.c': 'Isaac Newton &middot; Letter to Robert Hooke (5 February 1675)',
    'din.lo.k': 'Learning Objectives &middot; National &times; Cambridge',
    'din.lo.c': 'Merdeka Phase F &times; Cambridge 0625 §1.5 / 9702 §3.1–3.2',
    'din.lo.cp': '<strong>Kurikulum Merdeka Outcome:</strong> Apply Newton’s First, Second, and Third Laws to analyze force–motion relationships (flat planes, elevators, inclines, pulleys) and design a controlled friction investigation.',
    'din.lo.1': '<span class="cmd-tag">Define</span><span>Define mass as a measure of inertia, weight $W = mg$, and force as rate of change of momentum ($F = \\Delta p/\\Delta t$).</span>',
    'din.lo.2': '<span class="cmd-tag">Apply</span><span>Apply $\\sum \\vec{F} = m\\vec{a}$ and all four criteria of Newton’s Third Law action&ndash;reaction pairs without falling for traps.</span>',
    'din.lo.3': '<span class="cmd-tag">Explain</span><span>Explain falling motion with air resistance (skydiving) leading to <em>terminal velocity</em>.</span>',
    'din.lo.4': '<span class="cmd-tag">Draw &amp; Resolve</span><span>Draw isolated Free-Body Diagrams (FBDs) and resolve forces on inclined planes and pulley systems.</span>',
    'din.lo.5': '<span class="cmd-tag">Plan</span><span>Plan a scientific investigation of static friction specifying independent, dependent, and control variables.</span>',
    'din.s1.h': 'A 2,000-Year Illusion That Fooled Human Intuition',
    'din.s1.p1': 'Slide a heavy textbook across a desk and let go. Within a split second it grinds to a halt. For nearly two thousand years since Aristotle in ancient Greece, humanity drew a seemingly &ldquo;obvious&rdquo; conclusion: <em>the natural state of every object is rest, and keeping anything moving at constant speed requires a continuous pushing force</em>.',
    'din.s1.p2': 'That conclusion sounded completely reasonable &mdash; and was <strong>100% wrong</strong>. Why does the book stop? Not because motion needs a force to survive, but because the desk quietly exerts a friction force that <em>opposes</em> its motion!',
    'din.s1.sk': '&#9883; Thought Experiment &middot; Galileo’s Frictionless Ramp',
    'din.s1.sh': 'How Did Galileo Discover the Law of Inertia?',
    'din.s1.sp1': 'Galileo invited us to imagine releasing a ball from height $h$ down a super-smooth left ramp so it climbs up a facing right ramp. No matter how gentle we make the right ramp’s slope, the ball seems to &ldquo;remember&rdquo; its starting height and keeps rolling farther to climb back to the same height $h$.',
    'din.s1.sp2': 'Then Galileo asked the knockout question: <strong>what if we lay the right ramp completely flat and perfectly frictionless?</strong> Since the ball can never climb back to height $h$, it has no reason to ever stop &mdash; it will glide in a straight line at constant velocity <em>forever</em> with zero push! NASA’s <em>Voyager 1</em>, currently coasting at $17\\text{ km/s}$ through interstellar space with its engines off, is living proof.',

    // Section 2: Newton 1
    'din.s2.h': 'Newton’s First Law: Inertia &amp; Inertial Frames',
    'din.s2.p1': 'Isaac Newton formalized Galileo’s discovery into his <strong>First Law</strong>: <em>if the net force acting on an object is zero ($\\sum\\vec{F} = \\vec{0}$), an object at rest stays at rest, and an object in motion continues moving in a straight line at constant velocity ($\\vec{v} = \\text{constant}$)</em>.',
    'din.s2.f': '<span class="box-label">Condition for Translational Equilibrium</span>$$\\sum \\vec{F} = \\vec{0} \\quad\\Longleftrightarrow\\quad \\vec{a} = \\vec{0} \\;\\text{ (at rest OR constant velocity)}$$',
    'din.s2.p2': 'Matter’s natural tendency to preserve its state of motion is called <strong>inertia</strong>, and the quantitative measure of inertia is <strong>mass ($m$)</strong>. A $20{,}000\\text{ kg}$ cargo truck is vastly harder to speed up &mdash; and vastly harder to stop &mdash; than a $10\\text{ kg}$ bicycle, even out in zero-gravity deep space.',
    'din.s2.p3': 'Notice the hidden job of the First Law: it is not merely the $a = 0$ special case of the Second Law; it <strong>defines an Inertial Reference Frame</strong> &mdash; an observer’s frame that is neither accelerating nor rotating. Newton’s laws in their standard form are valid only in inertial frames!',

    // Section 3: Newton 2
    'din.s3.h': 'Newton’s Second Law: Net Force Causes Acceleration',
    'din.s3.p1': 'Force is not needed to maintain velocity; <strong>force is what changes velocity (acceleration)</strong>. When a nonzero net force $\\sum\\vec{F}$ acts on a body of constant mass $m$, it produces an acceleration $\\vec{a}$ in the exact same direction as the net force, inversely proportional to mass:',
    'din.s3.f1L': 'Newton’s Second Law',
    'din.s3.p2': 'Because this is a <strong>vector</strong> equation, in two-dimensional problems we always split it into two independent scalar equations:',
    'din.s3.f2': '$$\\sum F_x = m\\,a_x \\qquad \\text{and} \\qquad \\sum F_y = m\\,a_y$$',
    'din.s3.wL': 'Never Confuse Mass ($m$) with Weight ($W$)',
    'din.s3.w1': '<strong>Mass ($m$, in $\\text{kg}$)</strong> is an intrinsic measure of an object’s inertia &mdash; identical on Earth, on the Moon, and in deep space.',
    'din.s3.w2': '<strong>Weight ($\\vec{W} = m\\vec{g}$, in $\\text{N}$)</strong> is the planet’s gravitational pull on that object &mdash; it changes with the local value of $g$!',
    'din.s3.cbL': 'Cambridge Approach 9702 §3.1–3.2 &middot; Momentum Rate &amp; Skydiver Terminal Velocity',
    'din.s3.cbP': 'In the Cambridge AS Level syllabus, Newton’s Second Law is stated in its more general original form: <strong>resultant force equals the rate of change of linear momentum</strong>:',
    'din.s3.cbF': '$$F = \\frac{\\Delta p}{\\Delta t} = \\frac{\\Delta(mv)}{\\Delta t} \\;\\xrightarrow{\\;\\text{constant }m\\;}\\; F = m\\,a$$',
    'din.s3.cbS': '<strong>4 Stages of a Skydiver (Terminal Velocity Mark-Scheme Sequence):</strong>',
    'din.s3.cb1': '<strong>Just after jumping ($v = 0$):</strong> Air drag $F_{\\text{drag}} = 0$, so $\\sum F = W$ and initial downward acceleration is maximum ($a = g$).',
    'din.s3.cb2': '<strong>As speed rises:</strong> $F_{\\text{drag}}$ grows larger $\\implies$ downward net force $W - F_{\\text{drag}}$ decreases $\\implies$ speed still increases but acceleration $a$ steadily drops.',
    'din.s3.cb3': '<strong>First terminal velocity:</strong> $F_{\\text{drag}} = W \\implies \\sum F = 0 \\implies a = 0$; the skydiver falls at a high constant velocity.',
    'din.s3.cb4': '<strong>Parachute opens:</strong> Surface area surges $\\implies F_{\\text{drag}} > W$ $\\implies$ net force points <strong>upward</strong> (strong deceleration) until drag once again equals weight at a <strong>much lower, safe terminal velocity</strong>!',

    // Section 4: Newton 3
    'din.s4.h': 'Newton’s Third Law: Forces Always Come in Pairs',
    'din.s4.p1': 'A force never appears solo in nature; it always arises from an interaction between <em>two objects</em>. Whenever body A exerts a force $\\vec{F}_{A\\to B}$ on body B, body B simultaneously exerts a force $\\vec{F}_{B\\to A}$ back on body A that is <strong>equal in magnitude and opposite in direction</strong>:',
    'din.s4.fL': 'Action–Reaction Pair',
    'din.s4.p2': 'When you swim, your hands push water backward (action), so the water pushes your body forward (reaction). When a rocket expels hot exhaust downward, the gas pushes the rocket upward &mdash; which is why rockets actually work even better in the vacuum of space with no air to &ldquo;push against&rdquo;!',
    'din.s4.rL': 'Four Strict Rules of Action–Reaction Pairs (Favorite Exam Trap!)',
    'din.s4.r1': 'Equal in magnitude, opposite in direction, and of the exact same physical type (both normal contact forces, or both gravitational).',
    'din.s4.r2': '<strong>Act on TWO DIFFERENT OBJECTS!</strong> Because they act on separate bodies, action and reaction <strong>never cancel each other out</strong> inside a single Free-Body Diagram.',
    'din.s4.r3': '<strong>Most famous trap:</strong> A book resting on a table. The book’s weight $W$ (Earth pulling the book down) and the table’s normal force $N$ (table pushing the book up) are <em>NOT</em> an action–reaction pair because both act on the same book! The true reaction to $W$ (Earth pulling the book) is <strong>the book pulling Earth upward</strong> with force $W$.',

    // Section 5: DBB
    'din.s5.h': 'The Art of Drawing Free-Body Diagrams (FBD)',
    'din.s5.p': 'Nine out of ten mistakes in Dynamics happen when students jump straight to guessing equations without sketching a <strong>Free-Body Diagram (FBD)</strong>. The rule is strict: <strong>isolate one single object</strong>, and draw <em>only</em> the external forces acting <em>on</em> that object (never forces it exerts on something else!).',
    'din.s5.svgAria': 'Three examples of free-body diagrams: block pulled at an angle, mass suspended from two strings, and block on an inclined plane',
    'din.s5.svgEq': 'Equilibrium: \u03a3F_x=0, \u03a3F_y=0',
    'din.s5.svgTilt': 'Tilt axes along the slope!',
    'din.s5.cap': '<strong>Figure 2.1</strong> Three golden FBD habits: (1) Normal force $N$ does <strong>not always equal</strong> $mg$ &mdash; with an upward angled pull, $N = mg - F\\sin\\theta$; (2) Isolate the knot for hanging equilibrium; (3) Rotate coordinate axes parallel to an incline so acceleration lives on a single axis.',

    // Section 6: Lift
    'din.s6.h': 'The Mystery of the Bathroom Scale in an Elevator',
    'din.s6.p1': 'Have you ever noticed your stomach feeling &ldquo;pressed down&rdquo; for a moment as an elevator starts rising, and &ldquo;floaty&rdquo; as it starts descending? If you stand on a bathroom scale inside that elevator, the reading genuinely changes! Did your mass change?',
    'din.s6.p2': 'Not at all! The secret is simple: <strong>a scale never measures your weight $mg$ directly &mdash; it measures the Normal Force $N$</strong> (how hard your feet and the scale press against each other). Apply Newton’s Second Law to your body (taking upward as positive):',
    'din.s6.fL': 'Scale Reading (Apparent Weight) in an Elevator',
    'din.s6.l1': '<strong>Elevator at rest or moving at constant velocity ($a = 0$):</strong> $N = mg$ (normal reading &mdash; notice that cruising rapidly at <em>constant speed</em> changes the scale reading by zero!).',
    'din.s6.l2': '<strong>Upward acceleration ($a > 0$, starting upward OR braking while going down):</strong> $N = m(g + a) > mg$ &mdash; you feel heavier.',
    'din.s6.l3': '<strong>Downward acceleration ($a < 0$, starting downward OR braking while going up):</strong> $N = m(g - |a|) < mg$ &mdash; you feel lighter.',
    'din.s6.l4': '<strong>Cable snaps / free fall ($a = -g$):</strong> $N = m(g - g) = 0$! You and the scale fall together without pressing on each other &mdash; the exact <em>weightlessness</em> experienced by astronauts aboard the International Space Station (ISS), who are perpetually &ldquo;free-falling around Earth&rdquo;!',

    // Section 7: Gesek
    'din.s7.h': 'Friction: Adaptive Static vs Constant Kinetic',
    'din.s7.p': 'When two rough surfaces touch, microscopic bumps interlock and produce a <strong>friction force</strong> parallel to the contact plane. There is a critical difference between when an object is <em>not yet sliding</em> and once it is <em>already sliding</em>:',
    'din.s7.l1': '<strong>Static Friction ($f_s$):</strong> Acts when there is no relative sliding between surfaces. It <strong>adapts flexibly to match the applied push</strong> anywhere from $0$ up to its maximum threshold: $$0 \\le f_s \\le \\mu_s N$$ If the maximum limit is $\\mu_s N = 20\\text{ N}$ but you only push a crate with $12\\text{ N}$, then static friction equals <strong>$12\\text{ N}$</strong> (not $20\\text{ N}$! Otherwise the crate would accelerate backward on its own!).',
    'din.s7.l2': '<strong>Kinetic Friction ($f_k$):</strong> Once your push exceeds $\\mu_s N$ and the object begins sliding, microscopic bonds partly shear loose and friction drops slightly to a steady value: $$f_k = \\mu_k N \\qquad (\\text{typically } \\mu_k < \\mu_s)$$ That is why getting a heavy wardrobe moving from rest always feels noticeably harder than keeping it sliding!',

    // Section 8: Lab Bidang Miring
    'din.s8.h': 'Inclined Plane &amp; Free-Body Diagram Lab',
    'din.s8.p': 'Test the tug-of-war between the downhill gravity component $mg\\sin\\theta$ and the static friction ceiling $\\mu_s mg\\cos\\theta$. Adjust slope angle $\\theta$, static friction $\\mu_s$, and mass $m$, then press <strong>Release Block</strong>.',
    'din.s8.wt': 'Interactive Simulation &middot; Newton’s Second Law',
    'din.s8.wh': 'Inclined Plane &amp; Friction Threshold Lab',
    'din.s8.wp': 'Watch friction $f$ grow to match $mg\\sin\\theta$ while the block stays put, then drop suddenly to $\\mu_k N$ once the angle crosses the critical angle $\\theta_c = \\arctan(\\mu_s)$.',
    'din.s8.inL': 'Scientific Investigation Design (Kurikulum Merdeka &times; Cambridge Paper 3/6)',
    'din.s8.inP': 'How would you design a real classroom experiment to measure the static friction coefficient $\\mu_s$ between a wooden block and a ramp using $\\mu_s = \\tan\\theta_c$?',
    'din.s8.in1': '<strong>Independent Variable:</strong> Ramp inclination angle $\\theta$, increased smoothly and slowly.',
    'din.s8.in2': '<strong>Dependent Variable:</strong> Critical angle $\\theta_c$ at the exact threshold where the block begins to slip.',
    'din.s8.in3': '<strong>Control Variables:</strong> Same pair of contacting materials (wood&ndash;wood), clean and dry surface condition, and releasing the block from rest with zero initial push.',
    'din.s8.in4': '<strong>Data Reliability:</strong> Repeat at least $5$ trials across several spots along the board and take the mean to cut <em>random error</em> &mdash; then test whether changing block mass changes $\\theta_c$ (theory predicts: no!).',

    // Section 9: Jembatan Olimpiade
    'din.s9.h': 'Bridge to the Olympiad',
    'din.s9.bl': '&#9733; Olympiad Insight &middot; String Constraints &amp; Non-Inertial Fictitious Forces',
    'din.s9.p': 'Two hallmark techniques that set Olympiad solvers apart on Dynamics problems:',
    'din.s9.l1': '<strong>Pulley Kinematic Constraints ($\\sum T_i\\,a_i = 0$):</strong> In complex movable-pulley systems, total inextensible string length stays constant ($L = \\text{constant}$). Differentiating twice with respect to time &mdash; or using virtual work of massless string tension $\\sum \\vec{T}_i \\cdot \\vec{a}_i = 0$ &mdash; instantly links accelerations $a_1, a_2, a_3$ with zero geometric headache! For example, a movable pulley supported by 2 vertical string segments accelerates at half the free string end’s acceleration ($a_{\\text{pulley}} = \\tfrac12 a_{\\text{end}}$).',
    'din.s9.l2': '<strong>Non-Inertial Frames &amp; Fictitious Forces ($-m\\vec{a}_0$):</strong> When analyzing a pendulum inside an accelerating train $\\vec{a}_0$ or a block sliding down a free-to-move wedge (an OSN classic!), you may ride along on the accelerating frame so long as you add one <strong>fictitious inertial force $\\vec{F}_{\\text{fict}} = -m\\vec{a}_0$</strong> pointing opposite the frame’s acceleration!',

    // Section 10: Bedah Soal Atwood
    'din.s10.h': 'Worked Problem: The Atwood Machine',
    'din.s10.bl': 'Classic Problem',
    'din.s10.bq': 'Two blocks of mass $m_1 = 3\\text{ kg}$ and $m_2 = 5\\text{ kg}$ are connected by a light inextensible string over a frictionless, massless pulley (an Atwood Machine). Taking $g = 10\\text{ m/s}^2$, find the system’s acceleration and the string tension $T$!',
    'din.s10.p1': '<strong>Fast Whole-System View:</strong> Mentally &ldquo;unroll&rdquo; the string into one coupled train of total mass $m_1 + m_2 = 8\\text{ kg}$. Weight $m_2 g$ ($50\\text{ N}$) pulls clockwise while $m_1 g$ ($30\\text{ N}$) opposes counterclockwise (tension $T$ is an internal force that cancels!). Thus:',
    'din.s10.f1': '$$a = \\frac{m_2 - m_1}{m_1 + m_2}\\,g = \\frac{5 - 3}{5 + 3}\\times 10 = \\frac{20}{8} = 2.5\\text{ m/s}^2$$',
    'din.s10.p2': '<strong>Finding String Tension $T$:</strong> Now isolate <em>only</em> block $m_1$, which accelerates upward at $a = 2.5\\text{ m/s}^2$:',
    'din.s10.f2': '$$T - m_1 g = m_1 a \\quad\\Longrightarrow\\quad T = 3(10 + 2.5) = 37.5\\text{ N}$$',
    'din.s10.p3': '<strong>Physicist’s sanity check:</strong> Notice $30\\text{ N} < T < 50\\text{ N}$! To pull $m_1$ upward, $T$ must exceed $30\\text{ N}$; and for $m_2$ to still accelerate downward, $T$ must stay below $50\\text{ N}$. Our result $37.5\\text{ N}$ passes the sanity check effortlessly.',
    'din.p2.L': 'Cambridge Paper 2–Style Structured Question (Command Words &amp; Mark Scheme)',
    'din.p2.q': 'A skydiver of total mass $80.0\\text{ kg}$ jumps from an aircraft ($g = 9.81\\text{ m/s}^2$).',
    'din.p2.a': '<span class="cmd-tag">Define</span> linear momentum and <span class="cmd-tag">State</span> Newton’s Second Law in terms of momentum. <span class="ms-pts">[2]</span>',
    'din.p2.b': '<span class="cmd-tag">Calculate</span> the skydiver’s weight and the upward air drag force at the instant their downward acceleration is $3.50\\text{ m/s}^2$. <span class="ms-pts">[3]</span>',
    'din.p2.c': '<span class="cmd-tag">Explain</span>, in terms of forces, why the skydiver eventually falls at a constant terminal velocity. <span class="ms-pts">[2]</span>',
    'din.p2.msBtn': 'Reveal Cambridge Mark Scheme (7 Marks)',
    'din.p2.ms1': '<strong>(a)</strong> Linear momentum is the product of mass and velocity ($p = mv$) <span class="ms-pts">[1]</span>. Newton’s Second Law: resultant force equals the rate of change of momentum and acts in the direction of that change ($F = \\Delta p / \\Delta t$) <span class="ms-pts">[1]</span>.',
    'din.p2.ms2': '<strong>(b)</strong> Weight: $W = mg = 80.0 \\times 9.81 = 784.8\\text{ N} \\approx 785\\text{ N}$ <span class="ms-pts">[1]</span>. By Newton’s Second Law: $W - F_{\\text{drag}} = ma$ <span class="ms-pts">[1]</span> $\\implies F_{\\text{drag}} = 784.8 - (80.0)(3.50) = 784.8 - 280.0 = 505\\text{ N}$ (3 s.f.) <span class="ms-pts">[1]</span>.',
    'din.p2.ms3': '<strong>(c)</strong> As speed increases, upward air resistance increases until it equals the downward weight ($F_{\\text{drag}} = W$) <span class="ms-pts">[1]</span>. Resultant force becomes zero ($\\sum F = 0$), so acceleration $a = 0$ and the skydiver falls at constant velocity <span class="ms-pts">[1]</span>.',

    // Section 11: Latihan
    'din.lat.h': 'Tiered Practice Problems',
    'din.lat.p': 'Use $g = 10\\text{ m/s}^2$ unless noted otherwise. Sketch a quick Free-Body Diagram in your head before choosing!',

    // Mudah
    'din.m1.q': 'A suitcase glides straight across an ice rink at a constant velocity of $4\\text{ m/s}$. The magnitude of the net force acting on the suitcase is&hellip;',
    'din.m1.a': 'Proportional to $4\\text{ m/s}$',
    'din.m1.b': 'Equal to the suitcase’s weight',
    'din.m1.d': 'Dependent on the suitcase’s mass',
    'din.m1.fb': '<strong></strong>Constant velocity means zero acceleration ($\\vec{a} = \\vec{0}$). By Newton’s First and Second Laws, the net force must be $\\sum\\vec{F} = \\vec{0}$ (downward gravity balanced by upward normal force).',

    'din.m2.q': 'A horizontal force of $24\\text{ N}$ pushes a $6\\text{ kg}$ block across a frictionless floor. The block’s acceleration is&hellip;',
    'din.m2.d': '$0.25\\text{ m/s}^2$',
    'din.m2.fb': '<strong></strong>$a = \\dfrac{F}{m} = \\dfrac{24}{6} = 4\\text{ m/s}^2$.',

    'din.m3.q': 'A $1\\text{ mg}$ mosquito splats against the windshield of an $8{,}000\\text{ kg}$ bus speeding down the highway. Which statement is true about the magnitude of the collision forces?',
    'din.m3.a': 'The bus’s force on the mosquito is millions of times larger',
    'din.m3.b': 'The mosquito’s force on the bus is zero',
    'din.m3.c': 'It depends on the bus’s speed',
    'din.m3.d': 'The bus’s force on the mosquito equals the mosquito’s force on the bus exactly',
    'din.m3.fb': '<strong></strong>Newton’s Third Law makes zero exceptions! $|\\vec{F}_{\\text{bus}\\to\\text{mosquito}}| = |\\vec{F}_{\\text{mosquito}\\to\\text{bus}}|$. What differs by millions of times is the resulting <em>acceleration</em> ($a = F/m$) because the mosquito’s mass is tiny!',

    'din.m4.q': 'A $10\\text{ kg}$ crate sits at rest on a rough floor with $\\mu_s = 0.5$ and $\\mu_k = 0.3$. If pushed horizontally with $35\\text{ N}$, the friction force acting on the crate is&hellip;',
    'din.m4.fb': '<strong></strong>Check the maximum static friction first: $f_{s,\\text{max}} = \\mu_s N = 0.5 \\times 100 = 50\\text{ N}$. Since the $35\\text{ N}$ push cannot beat $50\\text{ N}$, the crate stays at rest and static friction matches it at exactly $35\\text{ N}$!',
    'din.m.done': '<strong>Easy tier complete!</strong> You got <span data-final>0 of 4</span> correct.',

    // Sedang
    'din.s1.q': 'A $50\\text{ kg}$ student stands on a scale inside an elevator moving downward while <strong>slowing down</strong> at $2\\text{ m/s}^2$ before stopping. What does the scale read?',
    'din.s1.fb': '<strong></strong>Watch the direction of acceleration! Moving downward while <em>slowing down</em> means acceleration $\\vec{a}$ points <strong>upward</strong> ($a = +2\\text{ m/s}^2$). Thus $N = m(g + a) = 50(10 + 2) = 600\\text{ N}$.',

    'din.s2.q': 'A $5\\text{ kg}$ block on a smooth floor is pulled by a force $F = 20\\text{ N}$ angled $37^\\circ$ above the horizontal ($\\cos 37^\\circ = 0.8$; $\\sin 37^\\circ = 0.6$). The normal force exerted by the floor is&hellip;',
    'din.s2.fb': '<strong></strong>Vertically the block doesn’t lift off ($a_y = 0$): $N + F\\sin 37^\\circ - mg = 0 \\implies N = 50 - 20(0.6) = 50 - 12 = 38\\text{ N}$. The upward pull component relieves part of the floor’s load!',

    'din.s3.q': 'A block slides down a rough $37^\\circ$ incline ($\\sin 37^\\circ = 0.6$; $\\cos 37^\\circ = 0.8$) with kinetic friction coefficient $\\mu_k = 0.25$. Its acceleration is&hellip;',
    'din.s3.fb': '<strong></strong>$a = \\dfrac{mg\\sin 37^\\circ - \\mu_k mg\\cos 37^\\circ}{m} = g(\\sin 37^\\circ - \\mu_k\\cos 37^\\circ) = 10(0.6 - 0.25 \\times 0.8) = 10(0.6 - 0.2) = 4\\text{ m/s}^2$.',

    'din.s4.q': 'Two blocks touch on a smooth floor: $m_A = 2\\text{ kg}$ on the left and $m_B = 3\\text{ kg}$ on the right. A $15\\text{ N}$ horizontal force pushes $m_A$ rightward. What is the contact force $m_A$ exerts on $m_B$?',
    'din.s4.c': '$7.5\\text{ N}$',
    'din.s4.fb': '<strong></strong>System acceleration: $a = \\dfrac{15}{2 + 3} = 3\\text{ m/s}^2$. The only horizontal force accelerating $m_B$ is the contact push from $m_A$: $N_{AB} = m_B a = 3 \\times 3 = 9\\text{ N}$.',
    'din.s.done': '<strong>Medium tier complete!</strong> You got <span data-final>0 of 4</span> correct.',

    // Sulit
    'din.x1.q': 'Block $m_1 = 4\\text{ kg}$ on a rough table ($\\mu_k = 0.25$) is tied by a string over a table-edge pulley to a hanging mass $m_2 = 6\\text{ kg}$. The string tension while moving is&hellip;',
    'din.x1.fb': '<strong></strong>Table kinetic friction $f_k = 0.25 \\times 40 = 10\\text{ N}$. System acceleration: $a = \\dfrac{m_2 g - f_k}{m_1 + m_2} = \\dfrac{60 - 10}{4 + 6} = 5\\text{ m/s}^2$. Isolate $m_2$: $m_2 g - T = m_2 a \\implies T = 60 - 6(5) = 30\\text{ N}$.',

    'din.x2.q': 'A pendulum hangs from the ceiling of a train car accelerating horizontally at constant $a_0$. In steady state, the string hangs at a fixed angle $\\theta$ from vertical. Then $\\tan\\theta$ equals&hellip;',
    'din.x2.fb': '<strong></strong>Vertical: $T\\cos\\theta = mg$. Horizontal: $T\\sin\\theta$ accelerates the bob with the train ($ma_0$). Divide the second equation by the first: $\\tan\\theta = a_0 / g$. The pendulum acts as a natural <em>accelerometer</em>!',

    'din.x3.q': 'A small block $m = 2\\text{ kg}$ rests atop a larger block $M = 6\\text{ kg}$ on a frictionless floor. Static friction between the two blocks is $\\mu_s = 0.4$. The maximum horizontal force $F$ applied to the <strong>bottom block ($M$)</strong> without $m$ slipping is&hellip;',
    'din.x3.fb': '<strong></strong>What accelerates the top block $m$? Only static friction from $M$! So $m$’s maximum no-slip acceleration is $a_{\\text{max}} = \\dfrac{\\mu_s m g}{m} = \\mu_s g = 0.4 \\times 10 = 4\\text{ m/s}^2$. To accelerate both blocks together at $a_{\\text{max}}$, the force on the system is $F_{\\text{max}} = (M + m)a_{\\text{max}} = (6 + 2)(4) = 32\\text{ N}$.',

    'din.x4.q': 'A $2\\text{ kg}$ book is pressed perpendicularly against a rough vertical wall ($\\mu_s = 0.5$) by a horizontal force $F$. What minimum force $F$ prevents the book from sliding down?',
    'din.x4.fb': '<strong></strong>Against a vertical wall, the normal force comes from your horizontal push: $N = F$! To hold the book up vertically, upward static friction must match gravity: $\\mu_s N \\ge mg \\implies 0.5\\,F \\ge 20 \\implies F \\ge 40\\text{ N}$.',
    'din.x.done': '<strong>Hard tier complete!</strong> You got <span data-final>0 of 4</span> correct.',

    // Olimpiade
    'din.o1.q': 'A smooth inclined wedge of angle $\\theta$ is pushed horizontally to the right at acceleration $a_0$ so that a small block of mass $m$ on its slope <strong>stays at rest relative to the wedge</strong>. The required acceleration $a_0$ is&hellip;',
    'din.o1.fb': '<strong></strong>Jump into the wedge’s frame! Add a leftward fictitious force $ma_0$. For zero sliding along the slope, balance components parallel to the incline: $ma_0\\cos\\theta = mg\\sin\\theta \\implies a_0 = g\\tan\\theta$. (Limiting cases: as $\\theta \\to 0^\\circ$ flat wedge needs $a_0 \\to 0$; as $\\theta \\to 90^\\circ$ smooth vertical wall needs $a_0 \\to \\infty$. Spot on!)',

    'din.o2.q': 'Over a fixed smooth pulley hangs $m_1 = 4\\text{ kg}$ on the left, while on the right hangs a <strong>light movable pulley</strong> carrying $m_2 = 1\\text{ kg}$ and $m_3 = 3\\text{ kg}$ (Double Atwood Machine). What is $m_1$’s acceleration? ($g = 10\\text{ m/s}^2$)',
    'din.o2.a': '$0\\text{ m/s}^2$ (since $4\\text{ kg} = 1\\text{ kg} + 3\\text{ kg}$)',
    'din.o2.b': '$\\dfrac{10}{7}\\text{ m/s}^2$ upward',
    'din.o2.c': '$\\dfrac{10}{7}\\text{ m/s}^2$ downward',
    'din.o2.d': '$2.5\\text{ m/s}^2$ downward',
    'din.o2.fb': '<strong></strong>Classic Olympiad trap: even though $m_2 + m_3 = 4\\text{ kg}$ matches $m_1$, the system is <strong>not balanced</strong> because $m_2$ and $m_3$ slip across the lower pulley! The lower Atwood’s effective mass is $M_{\\text{eff}} = \\dfrac{4 m_2 m_3}{m_2 + m_3} = \\dfrac{4(1)(3)}{1 + 3} = 3\\text{ kg} < 4\\text{ kg}$. Since $m_1 > M_{\\text{eff}}$, $m_1$ accelerates <strong>downward</strong> at $a_1 = \\dfrac{m_1 - M_{\\text{eff}}}{m_1 + M_{\\text{eff}}}\\,g = \\dfrac{4 - 3}{4 + 3}\\times 10 = \\dfrac{10}{7}\\text{ m/s}^2$!',

    'din.o3.q': 'A uniform chain of length $L$ and mass $M$ lies on a frictionless table with a length $x_0$ hanging over the edge, then is released from rest. Its instantaneous acceleration when the hanging length reaches $x$ ($x < L$) is&hellip;',
    'din.o3.fb': '<strong></strong>The hanging portion pulled by gravity has mass $m_{\\text{hang}} = \\dfrac{x}{L}M$, yet it must accelerate the <strong>entire chain</strong> of mass $M$! Hence $a(x) = \\dfrac{F_{\\text{pull}}}{M} = \\dfrac{(x/L)Mg}{M} = \\dfrac{x}{L}g$. (At $x = L$ the whole chain leaves the table and $a = g$, check!)',

    'din.o4.q': 'A block sits on a rough flat floor with friction coefficient $\\mu$. You want to pull it with a rope using the <strong>smallest possible force</strong> to get it moving. At what elevation angle $\\theta$ should you pull?',
    'din.o4.a': '$\\theta = 0^\\circ$ (purely horizontal)',
    'din.o4.fb': '<strong></strong>Beloved Olympiad classic! Threshold condition: $F\\cos\\theta = \\mu N = \\mu(mg - F\\sin\\theta) \\implies F = \\dfrac{\\mu mg}{\\cos\\theta + \\mu\\sin\\theta}$. To minimize $F$, maximize the denominator! Using $\\cos\\theta + \\mu\\sin\\theta = \\sqrt{1+\\mu^2}\\cos(\\theta - \\alpha)$ with $\\tan\\alpha = \\mu$, the peak occurs at $\\theta = \\arctan(\\mu)$, giving $F_{\\text{min}} = \\dfrac{\\mu mg}{\\sqrt{1+\\mu^2}} < \\mu mg$! Pulling slightly upward reduces both normal force and friction.',
    'din.o.done': '<strong>Olympiad tier complete!</strong> You got <span data-final>0 of 4</span> correct.',

    // Teka-Teki Newton
    'din.tt.h': 'Newtonian Logic Riddles',
    'din.tt.p': 'Three classic paradoxes that have stumped generations of first-year physics undergraduates.',

    'din.tt1.q': '<strong>The Lazy Horse Paradox:</strong> A horse refuses to pull a cart, arguing: &ldquo;By Newton’s Third Law, however hard I pull the cart forward, the cart pulls me backward with an equal force! They cancel to zero, so pulling is pointless.&rdquo; Where is the flaw in the horse’s logic?',
    'din.tt1.a': 'Newton’s Third Law doesn’t apply during acceleration',
    'din.tt1.b': 'The two forces act on different objects; the horse moves forward because its hooves push the ground backward harder than the cart pulls back',
    'din.tt1.c': 'The horse’s pull is slightly larger than the cart’s pull',
    'din.tt1.d': 'The horse is more massive than the cart',
    'din.tt1.fb': '<strong></strong>The horse–cart pull acts on <em>two separate bodies</em>! To check whether the horse accelerates forward, isolate the forces on the horse alone: the ground pushes the horse forward ($f_{\\text{ground}}$) while the harness pulls it back ($T$). Whenever $f_{\\text{ground}} > T$, the horse trots proudly forward!',

    'din.tt2.q': 'A heavy iron ball hangs from an upper string $A$, and an identical string $B$ dangles from underneath the ball. If you pull lower string $B$ <strong>slowly and steadily</strong>, which string snaps? What if you yank it with a <strong>sudden sharp jerk</strong>?',
    'din.tt2.a': 'Slow pull: upper string A breaks; sudden yank: lower string B breaks',
    'din.tt2.b': 'Both always break upper string A',
    'din.tt2.c': 'Both always break lower string B',
    'din.tt2.d': 'Both break simultaneously',
    'din.tt2.fb': '<strong></strong>The most dramatic classroom demo of <strong>Inertia vs Equilibrium</strong>! On a slow pull ($a \\approx 0$), $T_A = T_B + Mg$, so upper string $A$ carries the extra weight of the iron ball and snaps first. On a sudden yank, the heavy ball’s large inertia keeps it &ldquo;frozen in place&rdquo; before upper string $A$ can stretch &mdash; so lower string $B$ snaps cleanly on its own!',

    'din.tt3.q': 'A parrot sits inside an <strong>airtight, completely sealed glass box</strong> resting on a sensitive scale. When the parrot takes off from its perch and hovers motionless in mid-air inside the sealed box, what happens to the average scale reading?',
    'din.tt3.a': 'Drops by exactly the parrot’s weight',
    'din.tt3.b': 'Increases by twice the parrot’s weight',
    'din.tt3.c': 'Stays exactly the same (weight of box + air + parrot)',
    'din.tt3.d': 'Drops to zero',
    'din.tt3.fb': '<strong></strong>To hover in mid-air ($a = 0$), the parrot’s wings must push air downward with a force equal to its weight $W_{\\text{bird}}$. Because the box is hermetically sealed, that downdraft strikes the bottom floor and presses down with the exact same force $W_{\\text{bird}}$! (Totally different story in an open wire cage where air escapes out the bottom!)',
    'din.tt.done': '<strong>All Newton riddles complete!</strong> You got <span data-final>0 of 3</span> correct.',

    // Rujukan & Pager
    'din.ref.h': 'Explore Further',
    'din.ref.c1h': 'PhET: Forces and Motion — Basics',
    'din.ref.c1p': 'Push crates, fridges, and stacked objects with live applied-force and friction meters.',
    'din.ref.c1m': 'Virtual Lab Simulation',
    'din.ref.c2h': 'Feynman Lectures Vol. I Ch. 9: Newton’s Laws of Dynamics',
    'din.ref.c2p': 'Watch Feynman compute a planetary orbit step by step directly from $\\vec{F} = m\\vec{a}$.',
    'din.ref.c2m': 'Classic Caltech Lectures',

    'din.pg1s': '&larr; Previous Chapter',
    'din.pg1b': 'Ch 01 &middot; Kinematics',
    'din.pg2s': 'Next Chapter &rarr;',
    'din.pg2b': 'Ch 03 &middot; Work, Energy &amp; Conservation',
    // Video Pembelajaran (English) - kurasi YouTube selaras Cambridge
    'din.navVid': 'English Video Lessons',
    'din.vid.h': 'Video Lessons (English)',
    'din.vid.p': 'Want to hear Newton&rsquo;s laws, free-body diagrams, friction &amp; inclined planes taught in English, Cambridge-classroom style? Here is a curated set of English-language YouTube lessons &mdash; prioritising those built on the <strong>Cambridge IGCSE 0625</strong> and <strong>AS &amp; A Level 9702</strong> syllabuses, plus supplementary videos from trusted science channels. Each video links back to the matching section.',
    'din.vid.v_Tq9Zc4GrvB4': 'A full-unit lecture on Topic 3 of the 9702 syllabus: mass &amp; inertia, Newton&rsquo;s laws, weight, drag &amp; terminal velocity, and linear momentum.',
    'din.vid.v_EqxmLTWF8B4': 'Newton&rsquo;s first law and inertia explained alongside momentum, then tested on a Cambridge multiple-choice question (Oct/Nov 2012 Paper 11).',
    'din.vid.v_lQzo07MbeN8': 'All three of Newton&rsquo;s laws in one sitting: when objects stay at rest or move uniformly, the &Sigma;F = ma relationship, and action&ndash;reaction pairs.',
    'din.vid.v_8bTdMmNZm2M': 'Veritasium puts people&rsquo;s intuition about Newton&rsquo;s third law to the test and untangles the most common action&ndash;reaction misconceptions.',
    'din.vid.v_IBDk8Opqn8E': 'Step-by-step free-body diagrams, then resolving weight into components parallel and perpendicular to an inclined plane.',
    'din.vid.v_2k_2IlJcaHg': 'A TED-Ed animation on why the scale reading changes when a lift accelerates &mdash; exactly the mystery we solve in the lift section.',
    'din.vid.v_3EbUa5ZDybg': 'How self-adjusting static friction differs from constant kinetic friction, and what the coefficients &mu;<sub>s</sub> and &mu;<sub>k</sub> really mean.',
    'din.vid.v_a0KVxh8iPP4': 'Analysing an Atwood machine with a free-body diagram for each mass to find the acceleration and string tension &mdash; a companion to this chapter&rsquo;s worked problem.',

    'din.mc1.k': 'Quick Pulse Check &middot; Newton’s Third Law',
    'din.mc1.q': 'A massive $20,000\\text{ kg}$ truck collides head-on with a tiny $0.002\\text{ g}$ mosquito on its windshield. During impact, which force is larger?',
    'din.mc1.a': 'Exactly equal in magnitude — only the mosquito’s acceleration is vastly greater',
    'din.mc1.b': 'The truck’s force on the mosquito is vastly larger because the truck is millions of times heavier',
    'din.mc1.c': 'The mosquito exerts zero force on the truck',
    'din.mc1.fb': '<strong>Newton’s Third Law has zero exceptions!</strong> $|F_{\\text{truck}\\to\\text{bug}}| = |F_{\\text{bug}\\to\\text{truck}}|$ identically. What differs is the outcome ($a = F/m$): the mosquito’s tiny mass produces a fatal deceleration, while the truck barely notices!'
  });
})();
