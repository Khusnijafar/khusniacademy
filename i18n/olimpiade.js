// ==========================================================================
// KHUSNI ACADEMY — i18n/olimpiade.js
// Terjemahan bahasa Inggris lengkap untuk Jalur Olimpiade (olimpiade.html).
// ==========================================================================

(function () {
  'use strict';

  window.KA_I18N_EN = Object.assign(window.KA_I18N_EN || {}, {
    // Hero
    'oli.bc': 'Physics Olympiad Track',
    'oli.eye': '&#9733; Ambitious Learners &middot; Competition Roadmap',
    'oli.h1': 'Reaching the Physics Olympiad Stage',
    'oli.sub': 'From <strong>Kurikulum Merdeka &amp; Cambridge Approach</strong> foundations to medals at OSN, APhO, and IPhO. Mastering uncertainty propagation, graph linearization, and symbolic derivation the Cambridge way gives you an immediate competitive edge.',
    'oli.cpM': 'Bridge &middot; Kurikulum Merdeka Phase E–F',
    'oli.cpC': 'Cambridge 9702 Rigor &rarr; OSN / APhO / IPhO',

    // Mentality
    'oli.epi.q': '&ldquo;What I cannot create, I do not understand.&rdquo;',
    'oli.epi.c': 'Richard P. Feynman &middot; Last sentence left on his Caltech blackboard (1988)',
    'oli.m.p1': 'Many students opening an OSN or IPhO exam paper for the first time feel instantly overwhelmed: the problems are long, the setups never appear in school textbooks, and there are barely any numbers &mdash; only symbolic variables like $m$, $R$, $\\mu$, and $\\theta$. Feeling stunned at first is completely normal &mdash; every gold medalist felt the exact same confusion.',
    'oli.m.p2': 'The secret rarely told out loud is this: <strong>the core laws tested at IPhO are nearly identical to high-school physics</strong> ($\\sum\\vec{F}=m\\vec{a}$, conservation of energy and momentum, Gauss’s Law). What changes is your <em>skill at modeling unfamiliar setups</em>, fluency in introductory calculus, and habit of stress-testing answers via dimensions and limiting cases.',
    'oli.m.ck': 'Four Habits That Separate Medalists',
    'oli.m.ch': 'How Olympiad Solvers Think',
    'oli.m.l1': '<strong style="color:var(--medal); font-family:var(--font-mono);">01</strong><span><strong>Work symbolically until the final line.</strong> Resist plugging $g = 9.8$ on line one; let variables cancel and reveal the physical structure.</span>',
    'oli.m.l2': '<strong style="color:var(--medal); font-family:var(--font-mono);">02</strong><span><strong>Always check dimensions &amp; extreme limits.</strong> What does your formula predict if $m_1 \\gg m_2$ or $\\theta \\to 0^\\circ$? Five seconds of checking saves dozens of points.</span>',
    'oli.m.l3': '<strong style="color:var(--medal); font-family:var(--font-mono);">03</strong><span><strong>Hunt for invariants (conserved quantities).</strong> When forces look messy, ask first: is energy conserved? Linear momentum along one axis? Angular momentum about a chosen pivot?</span>',
    'oli.m.l4': '<strong style="color:var(--medal); font-family:var(--font-mono);">04</strong><span><strong>Wrestle for 45 minutes before peeking at solutions.</strong> Reading ten worked solutions never equals cracking one tough problem through your own sweat.</span>',

    // 5 Pillars
    'oli.pil.eye': 'Syllabus Map',
    'oli.pil.h2': 'The 5 Pillars of Physics Olympiads',
    'oli.pil.p': 'Note the weight at each stage: from district selection (OSN-K) through province (OSN-P), <strong>Mathematical Methods + Classical Mechanics</strong> dominate the exam. Approaching Nationals and National Training Camp (Pelatnas), all five pillars become mandatory.',
    'oli.p1.h': '1. Mathematical Methods (Month-One Toolkit)',
    'oli.p1.p': 'Derivatives &amp; chain rule, definite integrals, basic differential equations (separable &amp; harmonic oscillator $\\ddot{x} + \\omega^2 x = 0$), small-angle Taylor expansions ($\\sin\\theta \\approx \\theta$), circle geometry, and vector algebra.',
    'oli.p1.t': '<span>Calculus</span><span>Taylor Series</span><span>3D Vectors</span><span>Oscillation ODEs</span>',

    'oli.p2.h': '2. Classical Mechanics (King of OSN-K to Nationals)',
    'oli.p2.p': 'String-and-wedge kinematic constraints, non-inertial frames &amp; Coriolis force, energy conservation &amp; effective potential curves, variable-mass systems, rigid-body dynamics, eccentric collisions, statics, oscillations, and Keplerian orbits.',
    'oli.p2.t': '<span>Core OSN-K/P</span><span>Rigid Bodies</span><span>Kepler Orbits</span><span>Intro Lagrangian</span>',

    'oli.p3.h': '3. Electromagnetism',
    'oli.p3.p': 'Gauss’s Law &amp; electrostatic potential, method of image charges, capacitors &amp; dielectrics, DC circuits &amp; RC/RL transients, Biot–Savart &amp; Amp&egrave;re’s laws, Lorentz force on moving charges, and Faraday–Lenz induction.',
    'oli.p3.t': '<span>Nationals</span><span>Training Camp</span><span>Gauss’s Law</span><span>RC/RL Induction</span>',

    'oli.p4.h': '4. Thermodynamics, Waves, Optics &amp; Modern Physics',
    'oli.p4.p': 'Kinetic theory of gases, First &amp; Second Laws of Thermodynamics, entropy &amp; heat-engine cycles, mechanical &amp; sound waves, geometric optics (matrices/Fermat) &amp; interference-diffraction, Special Relativity, and introductory quantum &amp; nuclear physics.',
    'oli.p4.t': '<span>Camp &amp; IPhO</span><span>Thermodynamics</span><span>Wave Optics</span><span>Relativity</span>',

    'oli.p5.h': '5. Experimental Physics &amp; Data Analysis (The National &amp; IPhO Medal Decider!)',
    'oli.p5.p': 'Many strong theorists stumble in the National practical exam because they haven’t practiced turning curved relations into <strong>straight-line equations (graph linearization)</strong>. Example: if theory predicts $T = 2\\pi\\sqrt{L/g + d/g}$, don’t plot $T$ vs $L$ (curved!) &mdash; plot $T^2$ on the $Y$-axis against $L$ on the $X$-axis so the straight-line slope directly yields $4\\pi^2/g$! Also master significant figures, error propagation ($\\Delta f$), and linear regression.',
    'oli.p5.t': '<span>Graph Linearization</span><span>Error Propagation</span><span>Lab Design</span><span>Essential for Finals</span>',

    // Roadmap
    'oli.rm.eye': 'Competition Ladder',
    'oli.rm.h2': 'Selection Pathway from School to APhO &amp; IPhO',
    'oli.rm.p': 'Organized annually by Indonesia’s National Achievement Center (Puspresnas), Ministry of Primary and Secondary Education.',
    'oli.r1.w': 'January – February &middot; School Level',
    'oli.r1.h': 'Internal School Selection (OSN-S)',
    'oli.r1.p': 'Each high school selects its top students (typically Grades 10 and 11) to represent the school at the district round. Don’t wait to be tapped by a teacher &mdash; volunteer early!',
    'oli.r2.w': 'March – April &middot; Regency / City',
    'oli.r2.h': 'OSN-K (District Physics Olympiad)',
    'oli.r2.p': 'Computer-based numeric short-answer exam lasting roughly $2.5\\text{–}3\\text{ hours}$. Almost every problem centers on <strong>Classical Mechanics</strong>. Calculation accuracy and rapid physical modeling decide who advances.',
    'oli.r3.w': 'May – June &middot; Province',
    'oli.r3.h': 'OSN-P (Provincial Physics Olympiad)',
    'oli.r3.p': 'Province-wide showdown competing for roughly 100 national finals slots across Indonesia. Problems are far longer, structured in linked sub-parts (a, b, c, d), and demand fluent calculus and rigid-body mechanics.',
    'oli.r4.w': 'August – September &middot; National',
    'oli.r4.h': 'OSN National Finals (Theory &amp; Experimental)',
    'oli.r4.p': 'A full week at the national summit: multi-hour analytical <strong>Theory</strong> papers plus a hands-on <strong>Experimental</strong> exam using sealed lab kits. Thirty medals are awarded (5 Gold, 10 Silver, 15 Bronze) &mdash; opening scholarship and top university admission pathways.',
    'oli.r5.w': 'October – April &middot; Intensive Training',
    'oli.r5.h': 'Pelatnas (National Training Camp Phases I–III/IV)',
    'oli.r5.p': 'Roughly 30 national medalists train over several months with university professors and Olympiad coaches. Undergraduate-level Electrodynamics, advanced Thermodynamics, Relativity, Quantum Mechanics, and precision labs are forged through daily exams.',
    'oli.r6.w': 'May &amp; July &middot; World Stage',
    'oli.r6.h': 'Team Indonesia at APhO &amp; IPhO',
    'oli.r6.p': 'Eight top students represent Indonesia at the <strong>Asian Physics Olympiad (APhO)</strong> &mdash; renowned as the most challenging high-school physics contest on Earth &mdash; followed by a final 5-student team heading to the <strong>International Physics Olympiad (IPhO)</strong> alongside 80+ countries.',
    'oli.rm.sk': '&#127942; Extra Training Arenas Year-Round',
    'oli.rm.sh': 'Don’t Compete Only Once a Year!',
    'oli.rm.sp': 'Competition composure can’t be forged on OSN day alone. Sharpen your time strategy in high-caliber contests throughout the year: <strong>Online Physics Brawl (Fyziklani Online)</strong> by Charles University Prague (free international team contest every November), <strong>Physics Cup TalTech</strong> (prestigious monthly problems curated by Jaan Kalda), <strong>KSM</strong>, and annual university physics Olympiads hosted by <strong>ITB, UI, UGM, ITS, and Unair</strong>.',

    // Time management & Planner
    'oli.tm.eye': 'Time Strategy &amp; Habits',
    'oli.tm.h2': 'How to Manage Study Time Without Sacrificing School?',
    'oli.tm.p': 'The classic ambitious-student mistake is cramming 8 hours a day during week one, burning out, and quitting for a month. Physics Olympiad prep is a marathon, not a 100-meter dash.',
    'oli.t1.tag': 'TIME PRINCIPLE 01',
    'oli.t1.h': '90–120 Minutes of Pure Focus Daily',
    'oli.t1.p': 'Two focused hours every afternoon/evening with your phone in another room crush six distracted weekend hours. Your brain wires deep physics synapses while you sleep after genuine mental effort.',
    'oli.t2.tag': 'TIME PRINCIPLE 02',
    'oli.t2.h': 'The Golden 45-Minute Struggle Rule',
    'oli.t2.p': 'When stuck on a Morin or Irodov problem, forbid yourself from opening the solution until you’ve tried at least 30–45 minutes from multiple angles (redraw the FBD, switch frames, check conservation). That mental ache is your problem-solving muscle growing!',
    'oli.t3.tag': 'TIME PRINCIPLE 03',
    'oli.t3.h': 'Keep a &ldquo;Problem Journal&rdquo;',
    'oli.t3.p': 'Dedicate one notebook to problems that beat you. Don’t copy the algebra &mdash; write <em>&ldquo;Why did I get stuck, and what single key insight unlocked it?&rdquo;</em> then re-solve it from scratch a week later.',

    'oli.pl.tag': 'Interactive Planner',
    'oli.pl.h': 'Build Your Study Map &amp; Book Pairing Now',
    'oli.pl.p': 'Select your current preparation stage and the daily focused time you can sustainably maintain.',
    'oli.pl.l1': '1. Your Current Stage &amp; Goal',
    'oli.pl.s1': 'Starting from Zero (Grade 9/10)',
    'oli.pl.s2': 'Targeting OSN-K / F=ma',
    'oli.pl.s3': 'Advancing to OSN-P &amp; Nationals',
    'oli.pl.s4': 'Medal / National Camp Target',
    'oli.pl.l2': '2. Daily Independent Focus Time',
    'oli.pl.m1': '1.5 Hours / day',
    'oli.pl.m2': '2.5 Hours / day',
    'oli.pl.m3': '4+ Hours (Intensive)',

    // Books
    'oli.bk.eye': 'Recommended Reading',
    'oli.bk.h2': 'The Physics Olympiad Medalist’s Bookshelf',
    'oli.bk.p': 'Never hoard twenty textbook PDFs without finishing one! Pick books calibrated to your current rung. Finishing <strong>one right book</strong> cover-to-cover beats skimming ten randomly.',
    'oli.b1.b': 'Stage 1 &middot; Core Foundation',
    'oli.b1.t': 'Physics (Vol. 1 &amp; 2, 5th Edition)',
    'oli.b1.p': 'Unlike the widely known <em>Walker</em> edition, the <strong>Krane</strong> edition is the undisputed favorite of Olympiad coaches thanks to its deeper conceptual derivations and far more thought-provoking end-of-chapter problems.',
    'oli.b1.tip': '<strong>How to use:</strong> Work thoroughly through Vol. 1 (Mechanics, Fluids, Waves, Thermodynamics) while re-deriving each key result yourself.',

    'oli.b2.b': 'Stage 1 &middot; Math &amp; Bridge',
    'oli.b2.t': 'Calculus &amp; Introductory Olympiad Primers',
    'oli.b2.p': 'Before touching advanced mechanics books, ensure derivatives, u-substitution integrals, and vectors from <em>Purcell</em> Ch. 1–5 are effortless. Pair with introductory Olympiad problem collections to build confidence.',
    'oli.b2.tip': '<strong>How to use:</strong> Spend your first 3–4 weeks in Grade 10 so calculus never bottlenecks your physics study.',

    'oli.b3.b': 'Stage 2 &middot; Mechanics Bible',
    'oli.b3.p': 'The most influential book in modern Olympiad physics. Crystal-clear, witty theory paired with hundreds of star-rated problems ($*$ to $****$) and extraordinarily instructive step-by-step solutions.',
    'oli.b3.tip': '<strong>How to use:</strong> If it feels steep at first, start with its younger sibling: <em>Problems and Solutions in Introductory Mechanics</em> (Morin)!',

    'oli.b4.b': 'Stage 2 &middot; Vector &amp; Systems Rigor',
    'oli.b4.p': 'MIT’s legendary honors mechanics text (8.012). No other book trains Free-Body Diagram discipline, open-system momentum flow (rockets, falling chains), and rigid-body dynamics quite as rigorously.',
    'oli.b4.tip': '<strong>How to use:</strong> Pairs brilliantly alongside Morin when bridging from district level to provincial/semifinal rounds.',

    'oli.b5.b': 'Stage 2 &middot; Analytical Stamina',
    'oli.b5.p': 'Nearly 2,000 classic problems spanning every branch of physics. Working through Irodov builds &ldquo;algebra and calculus endurance&rdquo; so you can set up infinitesimal integrals cleanly under time pressure.',
    'oli.b5.tip': '<strong>How to use:</strong> Cherry-pick 25–35 curated problems per chapter in Mechanics &amp; Electrodynamics &mdash; don’t grind all 2,000 sequentially!',

    'oli.b6.b': 'Stage 3 &middot; Clever Olympiad Tricks',
    'oli.b6.p': 'Compact, dense, and packed with Olympiad secret weapons: string-length differentiation, center-of-mass frames, infinite resistor symmetry, optical image tricks, and $P\\text{–}V$ thermodynamic diagram insights.',
    'oli.b6.tip': '<strong>How to use:</strong> Free online; work through each handout’s problems in order of ingenuity.',

    'oli.b7.b': 'Stage 3 &middot; E&amp;M Gold Standard',
    'oli.b7.t': 'Electricity and Magnetism (3rd Edition)',
    'oli.b7.p': 'Once you reach National Finals and Training Camp, Electromagnetism becomes the main battlefield. This SI-updated 3rd edition by David Morin is the most elegant path to mastering electric/magnetic fields and relativity.',
    'oli.b7.tip': '<strong>How to use:</strong> Tackle after Classical Mechanics is solid; follow up with <em>Introduction to Electrodynamics</em> (David J. Griffiths) for advanced depth.',

    'oli.b8.b': 'Stage 3 &middot; Russian-Style Physical Intuition',
    'oli.b8.p': 'Unlike calculus-heavy Irodov, Krotov and Savchenko test <strong>surprising pure-physics ideas</strong> &mdash; often solved in three lines once you spot a hidden reference frame or symmetry.',
    'oli.b8.tip': '<strong>How to use:</strong> Essential training fuel ahead of National Finals, Training Camp, and APhO.',

    'oli.b9.b': 'Stage 3 &middot; Real-World Puzzles',
    'oli.b9.p': 'Born from Hungary’s famed physics tradition, packed with unexpected physical phenomena (chain fountains, mirages, floating-body oscillations). Followed by <em>200 More Puzzling Physics Problems</em>.',
    'oli.b9.tip': '<strong>How to use:</strong> Read 1–2 puzzles every weekend to hone your instinct for modeling real-world phenomena.',

    // Checklist
    'oli.ck.eye': 'Interactive Self-Check',
    'oli.ck.h2': 'Olympiad Foundation Readiness Checklist',
    'oli.ck.p': 'Check off each item you genuinely master or practice. Your progress saves automatically in this browser as your personal study compass.',
    'oli.ck.cnt': 'Foundation Readiness:',
    'oli.ck.i1': '<em>Mathematics</em>Fluently differentiate and integrate polynomials, trig functions, and apply the chain rule',
    'oli.ck.i2': '<em>Mathematics</em>Know and apply small-angle approximations ($\\sin\\theta \\approx \\theta$, $\\cos\\theta \\approx 1 - \\theta^2/2$, $(1+x)^n \\approx 1+nx$)',
    'oli.ck.i3': '<em>Fundamentals</em>Habitually verify dimensional units and limiting cases on every symbolic final answer',
    'oli.ck.i4': '<em>Kinematics</em>Solve projectile motion, 2D relative velocity, and graph slope/area problems with confidence',
    'oli.ck.i5': '<em>Dynamics</em>Disciplined at isolating separate Free-Body Diagrams and deriving moving-pulley acceleration constraints',
    'oli.ck.i6': '<em>Conservation</em>Clearly distinguish when mechanical energy, linear momentum, and angular momentum are conserved',
    'oli.ck.i7': '<em>Experiments</em>Linearize nonlinear physics relations into straight-line form $Y = mX + c$ for data plotting',
    'oli.ck.i8': '<em>Practice</em>Completed at least 3 full past OSN-K / F=ma physics papers honestly under timed conditions',
    'oli.ck.i9': '<em>Endurance</em>Accustomed to wrestling with a tough problem for 30–45 minutes before checking solutions',
    'oli.ck.i10': '<em>Habits</em>Maintain a <em>Problem Journal</em> recording the key idea behind every missed problem',
    'oli.ck.done': '<strong>Outstanding &mdash; all 10 foundational milestones checked!</strong> You are ready to challenge David Morin’s starred problems, Jaan Kalda’s handouts, and OSN-P/National/IPhO archives.',

    // Directory
    'oli.dir.eye': 'Open World Library',
    'oli.dir.h2': 'External Resource Directory for Learners &amp; Olympiad Contenders',
    'oli.dir.p': 'Every link below is 100% free and has trained thousands of Physics Olympiad medalists and university physicists worldwide.',
    'oli.d1.p': 'Over 25 meticulously crafted Olympiad physics handouts by IPhO gold medalist and US Physics Team coach Kevin Zhou, spanning Mechanics to Electromagnetism with complete solutions.',
    'oli.d1.m': 'Modern Olympiad Handouts &middot; OSN-P to IPhO',
    'oli.d2.p': 'Concise legendary study guides packed with fast problem-solving methods across Kinematics, Mechanics, Circuits, Optics, and Thermodynamics.',
    'oli.d2.m': 'Strategy Handouts &middot; Must Read',
    'oli.d3.p': 'Official archive of every International Physics Olympiad Theory and Experimental paper since 1967, complete with official marking schemes.',
    'oli.d3.m': 'Global Archive &middot; Camp &amp; IPhO',
    'oli.d4.p': 'International online physics problem-solving competition releasing one deep challenge per month with weekly progressive hints.',
    'oli.d4.m': 'Online Competition &middot; Advanced',
    'oli.d5.p': 'Free 3-hour online team physics contest from Charles University Prague joined by thousands of high-school teams worldwide. Its past-paper archive is gold for OSN-K speed drills!',
    'oli.d5.m': 'Team Contest &amp; Archive &middot; High School',
    'oli.d6.p': 'International community forum where students discuss <em>F=ma</em>, USAPhO, BPhO, Irodov, Morin, and national Olympiad problems worldwide.',
    'oli.d6.m': 'Problem-Solving Community',
    'oli.d7.p': 'Richard Feynman’s three-volume masterpiece offered free by Caltech &mdash; the finest reading whenever you want to savor the depth and beauty of a physics chapter.',
    'oli.d7.m': 'Fundamental Concept Lectures',
    'oli.d8.p': 'Advanced interactive simulations for ripple-tank wave interference, electrostatic vector fields, coupled oscillators, and a real-time circuit simulator.',
    'oli.d8.m': 'Wave &amp; Circuit Simulations',
    'oli.d9.h': 'National Achievement Center (Puspresnas)',
    'oli.d9.p': 'Official portal of Indonesia’s Ministry of Primary and Secondary Education for OSN technical guidelines, updated syllabi, registration schedules, and official announcements.',
    'oli.d9.m': 'Official Indonesian OSN Portal',

    // FAQ
    'oli.faq.eye': 'Olympiad Q&amp;A',
    'oli.faq.h2': 'Popular Questions About Physics Olympiad Preparation',
    'oli.fq1': 'What is the best book for a complete Physics Olympiad beginner?',
    'oli.fa1': 'Start with <strong>Halliday, Resnick &amp; Krane</strong> (<em>Physics</em> Vol. 1) alongside introductory calculus (<em>Purcell</em> Ch. 1–5) to lock down both physical intuition and math tools. Next, step up to <strong>David Morin</strong> (<em>Problems and Solutions in Introductory Mechanics</em>, followed by <em>Introduction to Classical Mechanics</em>).',
    'oli.fq2': 'Which topics appear on the district-level OSN-K Physics exam?',
    'oli.fa2': 'OSN-K Physics focuses overwhelmingly on <strong>Classical Mechanics</strong> and mathematical methods: dimensional analysis &amp; vectors, 1D/projectile/relative kinematics, Newton’s Laws &amp; movable pulleys, work-energy, collisions &amp; center of mass, rigid-body rotation, harmonic oscillations, and Keplerian gravity.',
    'oli.fq3': 'How many hours a day should I study for Physics Olympiad prep?',
    'oli.fa3': 'Aim for <strong>1.5 to 2.5 hours of pure, distraction-free focus daily</strong>, plus one 3-hour timed practice session on weekends. Daily consistency and holding out 30–45 minutes before peeking at solutions matter far more than occasional all-nighters.',
    'oli.fq4': 'What are the best free websites for Physics Olympiad training?',
    'oli.fa4': 'Build your conceptual core and play with interactive labs right here at <a href="fundamental.html">Khusni Academy</a> (in Indonesian or English!), then pair with <em>The Feynman Lectures on Physics</em>, <em>Jaan Kalda’s Study Guides</em>, <em>Kevin Zhou’s handouts</em>, <em>PhET Colorado</em>, <em>Physics Brawl Online</em>, and the official <em>IPhO</em> archive.',

    // Closing CTA
    'oli.cta.eye': 'First Step Today',
    'oli.cta.h2': 'A Journey of a Thousand Problems Begins with an Unshakable Foundation',
    'oli.cta.p': 'Make sure you truly master the three opening chapters on Khusni Academy &mdash; all the way through clearing the Olympiad-tier problems on each page.',
    'oli.cta.b1': 'Ch 00: Dimensional Analysis &amp; Vectors &rarr;',
    'oli.cta.b2': 'Ch 01: Kinematics',
    'oli.cta.b3': 'Ch 02: Newtonian Dynamics'
  });
})();
