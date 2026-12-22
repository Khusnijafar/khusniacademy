// ==========================================================================
// KHUSNI ACADEMY — i18n/kinematika.js
// Terjemahan bahasa Inggris lengkap untuk Bab 01: Kinematika (kinematika.html).
// ==========================================================================

(function () {
  'use strict';

  window.KA_I18N_EN = Object.assign(window.KA_I18N_EN || {}, {
    // Hero & sidebar
    'kin.bc': 'Ch 01 &middot; Kinematics',
    'kin.eye': 'Chapter 01 &middot; Classical Mechanics',
    'kin.h1': 'Kinematics: The Art of Describing Motion',
    'kin.sub': 'The study of <em>how</em> objects move &mdash; position, velocity, and acceleration &mdash; before asking what causes them to move. A core Kurikulum Merdeka Phase F topic taught with Cambridge graphical precision and SUVAT fluency.',
    'kin.cpM': 'Kurikulum Merdeka &middot; Phase F (Grade 11)',
    'kin.cpC': 'Cambridge Approach &middot; IGCSE 0625 §1.2 &amp; AS Level 9702 §2.1',
    'kin.navTitle': 'Chapter 01 Contents',
    'kin.nav1': 'Introduction',
    'kin.nav2': 'Distance, Displacement &amp; Velocity',
    'kin.nav3': 'Uniform Linear Motion',
    'kin.nav4': 'Uniformly Accelerated Motion',
    'kin.nav5': 'From First Principles',
    'kin.nav6': 'Linear Motion Lab',
    'kin.nav7': 'Reading Motion Graphs',
    'kin.nav8': 'Free Fall &amp; Vertical Motion',
    'kin.nav9': 'Relative &amp; Projectile Lab',
    'kin.nav10': 'Olympiad Bridge',
    'kin.nav11': 'Worked Problem',
    'kin.nav12': 'Tiered Practice',
    'kin.nav13': 'Logic Riddles',
    'kin.nav14': 'Further Reading',

    // Section 1: Pendahuluan
    'kin.epi.q': '&ldquo;To be ignorant of motion is to be ignorant of nature.&rdquo;',
    'kin.epi.c': 'Aristotle &middot; Physics, Book III (corrected two millennia later by Galileo)',
    'kin.lo.k': 'Learning Objectives &middot; National &times; Cambridge',
    'kin.lo.c': 'Merdeka Phase F &times; Cambridge 0625 §1.2 / 9702 §2.1',
    'kin.lo.cp': '<strong>Kurikulum Merdeka Outcome:</strong> Analyze linear motion (uniform &amp; uniformly accelerated), vertical motion, and 2D projectile motion via graphical representations, lab inquiry, and mathematical modeling.',
    'kin.lo.1': '<span class="cmd-tag">Define</span><span>Distinguish distance vs displacement, speed vs velocity (average &amp; instantaneous), and acceleration.</span>',
    'kin.lo.2': '<span class="cmd-tag">Sketch &amp; Interpret</span><span>Sketch and interpret gradients and areas under displacement-time ($x$&ndash;$t$) and velocity-time ($v$&ndash;$t$) graphs.</span>',
    'kin.lo.3': '<span class="cmd-tag">Derive &amp; Use</span><span>Derive the <strong>SUVAT</strong> / constant-acceleration equations from first principles and state when they apply (constant $a$).</span>',
    'kin.lo.4': '<span class="cmd-tag">Describe</span><span>Describe experimental methods to determine $g$ (<em>ticker-timer / light gate</em>) and the effect of air drag leading to <em>terminal velocity</em>.</span>',
    'kin.lo.5': '<span class="cmd-tag">Resolve</span><span>Resolve projectile motion into independent constant horizontal velocity and vertically accelerated motion under $g$.</span>',
    'kin.s1.h': 'Introduction',
    'kin.s1.p1': 'Kinematics studies <strong>motion</strong> on its own terms: where an object is, how fast it moves, and how its velocity changes. It deliberately does <em>not</em> ask what caused that motion &mdash; forces and mass belong to <a href="dinamika.html">Dynamics</a>. By separating &ldquo;how&rdquo; from &ldquo;why,&rdquo; we can describe motion with surgical precision using just three quantities: position, velocity, and acceleration.',
    'kin.s1.p2': 'The crucial first step students often skip is choosing a <strong>reference frame</strong>. Motion is always measured relative to something. We pick one point as zero (the origin) and one direction as positive (say, right or upward). Everything on the opposite side automatically carries a minus sign &mdash; and those signs distinguish &ldquo;forward&rdquo; from &ldquo;backward,&rdquo; &ldquo;up&rdquo; from &ldquo;down.&rdquo;',
    'kin.s1.bl': 'Roadmap for This Chapter',
    'kin.s1.l1': '<strong>Distinguish the quantities first</strong> &mdash; distance vs displacement, speed vs velocity. Many exam traps live right here.',
    'kin.s1.l2': '<strong>Play with the Linear Motion Lab</strong> &mdash; watch position and velocity graphs update side by side so their connection sticks visually.',
    'kin.s1.l3': '<strong>Master reading motion graphs</strong> &mdash; slopes and areas under curves make up half of kinematics exam problems.',
    'kin.s1.l4': '<strong>Climb the practice tiers</strong> &mdash; from Easy to Olympiad; reset any tier whose score isn’t solid yet.',

    // Section 2: Besaran
    'kin.s2.h': 'Distance, Displacement &amp; Velocity',
    'kin.s2.p1': 'These two pairs of words sound almost identical in everyday speech, yet in physics they mean very different things. Mixing them up is the #1 source of errors in kinematics.',
    'kin.s2.p2': '<strong>Distance</strong> is the total path length traveled &mdash; a <em class="accent-word">scalar</em> (magnitude only, never negative). <strong>Displacement</strong> is the straight-line change in position from start to finish &mdash; a <em class="accent-word">vector</em> (both magnitude and direction, can be negative):',
    'kin.s2.f1': '<span class="box-label">Displacement</span>$$\\Delta x = x_{\\text{final}} - x_{\\text{initial}}$$',
    'kin.s2.svgAria': 'Comparison of a curved path distance s with a straight displacement arrow delta r from A to B',
    'kin.s2.svgA': 'Start Point A',
    'kin.s2.svgB': 'End Point B',
    'kin.s2.svgS': 'Distance s (total path length, scalar)',
    'kin.s2.svgR': 'Displacement \u0394r (straight A \u2192 B, vector)',
    'kin.s2.cap': '<strong>Figure 1.1</strong> No matter how winding your path from $A$ to $B$, displacement draws a single straight arrow from initial position to final position.',
    'kin.s2.exL': 'Example',
    'kin.s2.ex1': 'You run $400\\text{ m}$ once around a track and return to the starting line.',
    'kin.s2.ex2': 'Distance $= 400\\text{ m}$ (path length), yet displacement $= 0$ (start = finish). Two completely different numbers for the exact same run.',
    'kin.s2.p3': 'The exact same distinction splits rate of motion into two quantities. <strong>Speed</strong> (scalar) uses distance; <strong>velocity</strong> (vector) uses displacement:',
    'kin.s2.f2': '<span class="box-label">Average Rate</span>$$\\text{average speed} = \\frac{\\text{distance}}{\\Delta t} \\qquad \\vec{v}_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t}$$',
    'kin.s2.p4': 'One more key pair: <strong>average velocity</strong> vs <strong>instantaneous velocity</strong>. Average smooths out the entire trip; instantaneous is the value at one exact instant &mdash; what a car’s speedometer reads, or the slope of the position graph at a single point. They can differ wildly: a car returning to its garage has zero average velocity even if its speedometer hit $100\\text{ km/h}$ along the way.',
    'kin.s2.wL': 'Watch Out: Classic Traps!',
    'kin.s2.w1': '&ldquo;Average velocity&rdquo; is <strong>not</strong> the arithmetic mean of two speeds unless both time intervals are equal. Always compute $\\dfrac{\\text{total displacement}}{\\text{total time}}$.',
    'kin.s2.w2': 'Distance $\\geq$ magnitude of displacement, always. They are equal only for straight-line motion that never reverses direction.',
    'kin.s2.w3': 'Speed is never negative; velocity can be, and its sign tells you direction.',

    // Section 3: GLB
    'kin.s3.h': 'Uniform Linear Motion (Constant Velocity)',
    'kin.s3.p1': 'Uniform linear motion (in Indonesian: <em>GLB</em>) is straight-line motion at <strong>constant velocity</strong> &mdash; meaning acceleration $a = 0$. Each second, the object covers the exact same displacement, so position grows linearly with time:',
    'kin.s3.f': '<span class="box-label">Constant-Velocity Equation</span>$$x = x_0 + v\\,t$$',
    'kin.s3.p2': 'Because velocity is constant, both motion graphs have unmistakable signatures: the <strong>position-time</strong> ($x$&ndash;$t$) graph is a slanted straight line (slope $= v$), and the <strong>velocity-time</strong> ($v$&ndash;$t$) graph is a flat horizontal line.',
    'kin.s3.exL': 'Example',
    'kin.s3.ex1': 'A train cruises at a steady $30\\text{ m/s}$. How far does it travel in $1\\text{ minute}$?',
    'kin.s3.ex2': '$x = v\\,t = 30 \\times 60 = 1800\\text{ m} = 1.8\\text{ km}$.',

    // Section 4: GLBB
    'kin.s4.h': 'Uniformly Accelerated Motion (Constant Acceleration)',
    'kin.s4.p1': 'Once velocity starts changing &mdash; at a <em>steady</em> rate every second &mdash; we enter uniformly accelerated motion (UAM; Indonesian: <em>GLBB</em>), with <strong>constant acceleration</strong> $a$. This models a car steadily pressing the gas or brakes, as well as falling bodies. Three equations are its core toolkit:',
    'kin.s4.fL': 'The Three Constant-Acceleration Equations (UAM / SUVAT)',
    'kin.s4.p2': 'Signs matter. When $a$ points <strong>with</strong> velocity, the object <em>speeds up</em>; when $a$ points <strong>opposite</strong> to velocity, it <em>slows down</em>. Deceleration is not a separate physical quantity &mdash; just acceleration pointing opposite to motion.',
    'kin.s4.rL': 'Picking the Right Equation',
    'kin.s4.r1': 'No <strong>displacement</strong> given or asked &rarr; use $v_t = v_0 + a\\,t$.',
    'kin.s4.r2': 'Need <strong>position</strong> at a given time &rarr; use $x = x_0 + v_0 t + \\tfrac12 a t^2$.',
    'kin.s4.r3': 'No <strong>time</strong> given or asked &rarr; use $v_t^2 = v_0^2 + 2a\\,\\Delta x$ (this equation eliminates time).',
    'kin.s4.suvL': 'Notation Bridge &middot; Indonesian GLBB &harr; Cambridge SUVAT (9702 §2.1)',
    'kin.s4.suvP': 'Indonesian textbooks write $v_0, v_t, \\Delta x$, while <strong>Cambridge IGCSE / AS Level</strong> syllabuses use the five <strong>S-U-V-A-T</strong> letters: $s$ (displacement), $u$ (initial velocity $= v_0$), $v$ (final velocity $= v_t$), $a$ (acceleration), and $t$ (time). Both express the exact same physics:',
    'kin.s4.suvTip': '<strong>Cambridge Exam Tip:</strong> All four SUVAT equations are <strong>valid only for constant acceleration along a straight line</strong>. Whenever air resistance grows with speed or a spring force varies, SUVAT breaks down &mdash; switch to $v$&ndash;$t$ graphs or calculus!',
    'kin.s4.exL': 'Example',
    'kin.s4.ex1': 'A motorbike accelerates from rest at $3\\text{ m/s}^2$. What are its velocity and distance after $4\\text{ s}$?',
    'kin.s4.ex2': 'Velocity: $v_t = 0 + 3(4) = 12\\text{ m/s}$.',
    'kin.s4.ex3': 'Distance: $x = 0 + 0 + \\tfrac12(3)(4)^2 = \\tfrac12(3)(16) = 24\\text{ m}$.',
    'kin.s4.sk': '&#9883; Historic Experiment &middot; Galileo’s Law of Odd Numbers',
    'kin.s4.sh': 'The $1 : 3 : 5 : 7$ Pattern on the Padua Inclined Plane',
    'kin.s4.sp1': 'When Galileo rolled a bronze sphere from rest down an inclined ramp and marked its position at equal beats of time ($t = 1, 2, 3, 4\\dots$), he uncovered a mesmerizing symmetry: the distances covered during <em>successive equal time intervals</em> stood in the exact ratio of pure odd numbers <strong>$1 : 3 : 5 : 7$</strong>!',
    'kin.s4.sp2': 'Why? Because cumulative distance from rest obeys $x \\propto t^2$ ($1, 4, 9, 16\\dots$), so successive differences are $1-0=1$, $\\;4-1=3$, $\\;9-4=5$, and $16-9=7$. This odd-number ratio is a favorite one-second Olympiad shortcut for constant-acceleration problems without even solving for $a$!',

    // Section 5: Prinsip Dasar
    'kin.s5.h': 'From First Principles',
    'kin.s5.p1': 'Those three constant-acceleration equations can easily feel like three separate formulas to memorize. In truth, all three grow out of <strong>two bare definitions</strong>. Once you see how they connect, you never have to memorize any of them &mdash; you can rebuild them in seconds even if your mind goes blank mid-exam.',
    'kin.s5.rL': 'Just Two Definitions',
    'kin.s5.r1': '<strong>Velocity</strong> is the rate of change of position: $v = \\dfrac{\\Delta x}{\\Delta t}$.',
    'kin.s5.r2': '<strong>Acceleration</strong> is the rate of change of velocity: $a = \\dfrac{\\Delta v}{\\Delta t}$.',
    'kin.s5.p2': 'Everything else is pure algebra flowing from those two sentences. Watch how no &ldquo;new formula&rdquo; drops from the sky:',
    'kin.s5.h3a': 'Equation 1 &mdash; the definition of acceleration, rearranged',
    'kin.s5.p3a': 'With constant acceleration, $a = \\dfrac{v_t - v_0}{t}$. Multiply by $t$ and move $v_0$ across:',
    'kin.s5.p3b': 'Equation 1 is not a new discovery &mdash; it <em>is</em> the definition of acceleration, rewritten.',
    'kin.s5.h3b': 'Equation 2 &mdash; via average velocity',
    'kin.s5.p4a': 'Because acceleration is constant, velocity increases <em>linearly</em> with time, so average velocity sits right at the midpoint between initial and final velocity:',
    'kin.s5.p4b': 'Displacement equals average velocity times time, $x = \\bar v\\,t$. Substitute $v_t = v_0 + at$:',
    'kin.s5.p4c': 'This ties straight back to graphs: $v_0 t$ is the rectangle beneath the $v$&ndash;$t$ line, while $\\tfrac12 a t^2$ is the triangle sitting on top of it. Algebra and geometry say the exact same thing.',
    'kin.s5.h3c': 'Equation 3 &mdash; eliminate time',
    'kin.s5.p5a': 'Sometimes we don’t care about time. Square Equation 1 and spot Equation 2 hiding inside:',
    'kin.s5.p5b': 'Three equations, one family, born from two sentences. That is the essence of <em class="accent-word">first-principles thinking</em>: never hoard formulas when you can understand their roots &mdash; and re-derive any forgotten one in three lines.',

    // Section 6: Lab Gerak Lurus
    'kin.s6.h': 'Linear Motion Lab',
    'kin.s6.p': 'All that theory clicks instantly when you watch motion unfold live. Adjust <strong>initial velocity</strong> $v_0$ and <strong>acceleration</strong> $a$ below, then slide the time probe. Notice how the position ($x$&ndash;$t$) and velocity ($v$&ndash;$t$) graphs shift <em>together</em>, with the slope of one becoming the height of the other.',
    'kin.s6.wt': 'Interactive Simulation',
    'kin.s6.wh': 'Linear Motion Laboratory',
    'kin.s6.wp': 'Two graphs, one object. Try the presets <strong>Uniform</strong> (straight line, flat $v$), <strong>Accelerating</strong> (steeper $x$&ndash;$t$ curve), and <strong>Turning around</strong> (velocity crosses zero and position reverses). The gold dot marks the instant the object stops to turn around &mdash; right at the peak of the $x$&ndash;$t$ curve.',

    // Section 7: Grafik
    'kin.s7.h': 'Reading Motion Graphs',
    'kin.s7.p1': 'On exams, kinematics often arrives not as word problems, but as <strong>graphs</strong>. Thankfully, just three rules govern everything &mdash; linking position, velocity, and acceleration together.',
    'kin.s7.fL': 'Three Golden Graph Rules',
    'kin.s7.fl1': 'Slope of the $x$&ndash;$t$ graph $\\;=$ velocity $v$',
    'kin.s7.fl2': 'Slope of the $v$&ndash;$t$ graph $\\;=$ acceleration $a$',
    'kin.s7.fl3': 'Area under the $v$&ndash;$t$ graph $\\;=$ displacement $\\Delta x$',
    'kin.s7.svgAria': 'Visual link between position-time and velocity-time graphs through slope and area under the curve',
    'kin.s7.svgX': 'x (position)',
    'kin.s7.svgSv': 'slope = v',
    'kin.s7.svgV': 'v (velocity)',
    'kin.s7.svgSa': 'slope = a',
    'kin.s7.svgArea': 'Shaded area = \u0394x',
    'kin.s7.cap': '<strong>Figure 1.2</strong> Left: The steepness of the tangent to the $x$&ndash;$t$ curve gives instantaneous velocity. Right: The trapezoidal area under the $v$&ndash;$t$ line directly gives displacement $\\Delta x = v_0 t + \\tfrac12 a t^2$.',
    'kin.s7.p2': 'The <strong>area</strong> rule solves multi-stage motion faster than any formula. Split a piecewise-linear $v$&ndash;$t$ graph into triangles and rectangles, then add their areas.',
    'kin.s7.exL': 'Example',
    'kin.s7.ex1': 'An object’s $v$&ndash;$t$ graph climbs linearly from $0$ to $8\\text{ m/s}$ in $4\\text{ s}$, then stays flat at $8\\text{ m/s}$ for $3\\text{ s}$. What is its total displacement?',
    'kin.s7.ex2': 'Triangle: $\\tfrac12 \\times 4 \\times 8 = 16\\text{ m}$. Rectangle: $8 \\times 3 = 24\\text{ m}$. Total $= 40\\text{ m}$ &mdash; without touching a single UAM equation.',
    'kin.s7.wL': 'Watch Out!',
    'kin.s7.wp': 'An $x$&ndash;$t$ graph curving steeper upward means <em>accelerating</em>; curving flatter means <em>decelerating</em>. A horizontal $x$&ndash;$t$ line (zero slope) means the object is <strong>at rest</strong>, not moving at constant speed &mdash; never confuse it with a horizontal $v$&ndash;$t$ line.',
    'kin.s7.prL': 'Cambridge Practical Skills &middot; Ticker-Timer, Light Gate &amp; Line of Best Fit',
    'kin.s7.pr1': '<strong>$50\\text{ Hz}$ Ticker-Timer Tape:</strong> Consecutive dots are separated by $\\Delta t = \\tfrac{1}{50} = 0.02\\text{ s}$. Cutting $5$-tick strips ($0.10\\text{ s}$ each) and pasting them side by side physically builds a $v$&ndash;$t$ bar chart!',
    'kin.s7.pr2': '<strong>Measuring $g$ with Light Gates (Cambridge 9702):</strong> Releasing a steel sphere from an electromagnet through a light gate or trapdoor eliminates human reaction-time error. Plot $h$ against $t^2$: the straight-line gradient is $m = \\tfrac{1}{2}g$, so $g = 2m$!',
    'kin.s7.pr3': '<strong>Paper 3 Graphing Rule:</strong> Draw a balanced <em>line of best fit</em> (equal scatter above &amp; below), and compute its gradient using a large triangle spanning <strong>at least $50\\%$ of the drawn line</strong> to minimize reading uncertainty.',

    // Section 8: Jatuh Bebas & Vertikal
    'kin.s8.h': 'Free Fall &amp; Vertical Motion',
    'kin.s8.p1': 'Motion under gravity alone is simply a special case of constant acceleration: downward at the <strong>gravitational acceleration</strong> $g \\approx 10\\text{ m/s}^2$ (often $9.8\\text{ m/s}^2$). Remarkably &mdash; as Galileo proved &mdash; it is independent of mass: a feather and a rock fall identically in vacuum.',
    'kin.s8.p2': '<strong>Free fall from rest</strong> is the case $v_0 = 0$. Replace $a \\to g$ and $v_0 \\to 0$ in the UAM equations:',
    'kin.s8.f1L': 'Free Fall (From Rest)',
    'kin.s8.p3': 'For an object <strong>thrown straight upward</strong>, choose upward as positive so acceleration is $-g$ (opposing the rise). Two key facts unlock nearly every vertical-throw problem:',
    'kin.s8.l1': 'At the highest point, instantaneous velocity $v = 0$ (NOT acceleration &mdash; $a$ stays $-g$ throughout the entire flight).',
    'kin.s8.l2': 'The time to rise to the peak equals the exact time to fall back to launch height.',
    'kin.s8.f2': '<span class="box-label">Upward Throw</span>$$t_{\\text{peak}} = \\frac{v_0}{g} \\qquad h_{\\text{max}} = \\frac{v_0^2}{2g} \\qquad t_{\\text{flight}} = \\frac{2v_0}{g}$$',
    'kin.s8.exL': 'Example',
    'kin.s8.ex1': 'A stone is dropped into a well and hits the water $2\\text{ s}$ later ($g = 10$). How deep is the well?',
    'kin.s8.ex2': '$h = \\tfrac12 g t^2 = \\tfrac12 (10)(2)^2 = 20\\text{ m}$.',
    'kin.s8.tvL': 'Real-World Physics (Cambridge 0625 &amp; 9702) &middot; Falling in Air &amp; Terminal Velocity',
    'kin.s8.tvP': 'In a vacuum, the $v$&ndash;$t$ graph of a falling body is a straight sloping line (constant gradient $= g$). In <strong>real air</strong>, however, air resistance grows as speed increases. As a result, acceleration $a$ steadily shrinks &mdash; the $v$&ndash;$t$ curve flattens &mdash; until drag balances weight and the object falls at a constant maximum speed called <strong>terminal velocity</strong>, where the $v$&ndash;$t$ gradient reaches zero! (We analyze the forces behind this in <a href="dinamika.html#newton2">Ch 02: Dynamics</a>.)',

    // Section 9: Relatif & Parabola
    'kin.s9.h': 'Relative Motion &amp; Projectile Motion',
    'kin.s9.p1': 'These two ideas bridge straight into higher mechanics, and both stem from one clean principle: <strong>velocities add as vectors</strong>.',
    'kin.s9.h3a': 'Relative Motion',
    'kin.s9.p2': 'Velocity always depends on who measures it. The velocity of object A as seen from object B is their vector difference:',
    'kin.s9.f1L': 'Relative Velocity',
    'kin.s9.p3': 'Along one straight line, this becomes a matter of signs. Two cars approaching head-on (opposite directions) close the gap at the <em>sum</em> of their speeds. Two cars moving the same way close at the <em>difference</em> of their speeds. That is why overtaking on a two-lane road happens so dangerously fast.',
    'kin.s9.h3b': 'Projectile Motion',
    'kin.s9.p4': 'An object launched at an angle traces a curved arc that looks tricky at first glance. The secret: <strong>split it into two completely independent motions</strong>. Horizontally it is constant velocity (no horizontal force); vertically it is constant-acceleration free fall (pulled by gravity). The only thing the two directions share is time.',
    'kin.s9.exL': 'Example',
    'kin.s9.ex1': 'A ball rolls horizontally off a $1.25\\text{ m}$-high table at $4\\text{ m/s}$ ($g = 10$). How far from the base of the table does it land?',
    'kin.s9.ex2': 'Vertical sets the time: $1.25 = \\tfrac12(10)t^2 \\Rightarrow t^2 = 0.25 \\Rightarrow t = 0.5\\text{ s}$. Horizontal: $x = 4 \\times 0.5 = 2\\text{ m}$.',
    'kin.s9.p5': 'For a projectile launched from level ground with initial speed $v_0$ at launch angle $\\theta$, resolve initial velocity into $v_{0x} = v_0\\cos\\theta$ (constant throughout flight!) and $v_{0y} = v_0\\sin\\theta$ (slowed by gravity):',
    'kin.s9.f2': '<span class="box-label">Three Core Projectile Formulas (Level Ground)</span>$$t_{\\text{flight}} = \\frac{2\\,v_0\\sin\\theta}{g} \\qquad h_{\\text{max}} = \\frac{v_0^2\\sin^2\\theta}{2g} \\qquad R = \\frac{v_0^2\\sin(2\\theta)}{g}$$',
    'kin.s9.wt': 'Interactive Simulation &middot; 2 Dimensions',
    'kin.s9.wh': 'Projectile Motion &amp; Planetary Gravity Lab',
    'kin.s9.wp': 'Vary initial speed $v_0$, launch angle $\\theta$, and planetary gravity (Earth, Mars, or the Moon!). Press <strong>Launch</strong> to watch the green $v_x$ arrow stay fixed while $v_y$ vanishes at the gold apex. Toggle complementary angles $(90^\\circ - \\theta)$ to see two totally different arcs land at the exact same range!',

    // Section 10: Jembatan OSN
    'kin.s10.h': 'Bridge to the Olympiad',
    'kin.s10.bl': '&#9733; Olympiad Insight &middot; Calculus Language &amp; Free-Falling Reference Frames',
    'kin.s10.p1': 'What if acceleration is <strong>not constant</strong> (say $a(t) = 6t$, or speed-dependent air drag)? All three UAM formulas instantly break down! Olympiad solvers return directly to the fundamental calculus definitions:',
    'kin.s10.p2': 'The chain-rule identity $a = v\\,\\dfrac{dv}{dx}$ (often called the &ldquo;timeless golden identity&rdquo;) lets you integrate $\\int v\\,dv = \\int a(x)\\,dx$ whenever acceleration is given as a function of position $x$.',
    'kin.s10.p3': '<strong>Free-Falling Frame Trick:</strong> While two projectiles fly through the air, both share the exact same acceleration $\\vec{g}$. Jump into the reference frame of the first projectile and gravity cancels out completely ($\\vec{a}_{\\text{rel}} = \\vec{g} - \\vec{g} = \\vec{0}$)! In this frame, the second projectile travels in a <strong>straight line at constant velocity</strong> &mdash; turning daunting mid-air collision problems into three lines of straight-line geometry!',

    // Section 11: Bedah Soal
    'kin.s11.h': 'Worked Problem',
    'kin.s11.p0': 'One multi-stage problem worked out slowly so the thinking process shines through &mdash; not just the final number.',
    'kin.s11.bl': 'Problem',
    'kin.s11.bq': 'A bus leaves a stop, accelerating uniformly from rest to $20\\text{ m/s}$ in $10\\text{ s}$. It then cruises steadily at $20\\text{ m/s}$ for $30\\text{ s}$ before braking uniformly to a stop in $5\\text{ s}$. What total distance does the bus travel?',
    'kin.s11.p1': '<strong>Step 1 &mdash; break it into three phases.</strong> Multi-stage motion becomes effortless once you slice it wherever acceleration changes.',
    'kin.s11.p2': '<strong>Phase 1 (accelerating).</strong> Acceleration is $a = \\dfrac{20 - 0}{10} = 2\\text{ m/s}^2$. Fastest way to find distance: area under the $v$&ndash;$t$ graph &mdash; a triangle $\\tfrac12 \\times 10 \\times 20 = 100\\text{ m}$.',
    'kin.s11.p3': '<strong>Phase 2 (constant velocity).</strong> $x_2 = v\\,t = 20 \\times 30 = 600\\text{ m}$ &mdash; a rectangle on the $v$&ndash;$t$ graph.',
    'kin.s11.p4': '<strong>Phase 3 (braking).</strong> From $20\\text{ m/s}$ down to $0$ in $5\\text{ s}$: a triangle $\\tfrac12 \\times 5 \\times 20 = 50\\text{ m}$.',
    'kin.s11.p5': '<strong>Step 2 &mdash; add them up.</strong> $x_{\\text{total}} = 100 + 600 + 50 = 750\\text{ m}$. Notice we finished the entire problem without once invoking $x = v_0 t + \\tfrac12 a t^2$ &mdash; because all three distances read straight off as areas beneath the $v$&ndash;$t$ graph. That is the power of graphical thinking.',
    'kin.p2.L': 'Cambridge Paper 2–Style Structured Question (Command Words &amp; SUVAT)',
    'kin.p2.q': 'A ball is launched horizontally from the top of a $20.0\\text{ m}$-high cliff with an initial horizontal speed $u_x = 15.0\\text{ m/s}$. Take $g = 9.81\\text{ m/s}^2$ and neglect air resistance.',
    'kin.p2.a': '<span class="cmd-tag">State</span> the horizontal ($a_x$) and vertical ($a_y$) components of the ball’s acceleration during flight. <span class="ms-pts">[2]</span>',
    'kin.p2.b': '<span class="cmd-tag">Show that</span> the time taken for the ball to hit the ground is $2.02\\text{ s}$. <span class="ms-pts">[2]</span>',
    'kin.p2.c': '<span class="cmd-tag">Calculate</span> the horizontal distance $s_x$ traveled and the resultant speed of the ball just before impact. <span class="ms-pts">[3]</span>',
    'kin.p2.d': '<span class="cmd-tag">Explain</span> how the horizontal range would change if air resistance were not negligible. <span class="ms-pts">[1]</span>',
    'kin.p2.msBtn': 'Reveal Cambridge Mark Scheme (8 Marks)',
    'kin.p2.ms1': '<strong>(a)</strong> $a_x = 0\\text{ m/s}^2$ (no horizontal force) <span class="ms-pts">[1]</span>; $a_y = 9.81\\text{ m/s}^2$ downward (gravity) <span class="ms-pts">[1]</span>.',
    'kin.p2.ms2': '<strong>(b)</strong> Vertically ($u_y = 0$, $s_y = 20.0\\text{ m}$): $s_y = u_y t + \\tfrac12 g t^2 \\implies 20.0 = \\tfrac12(9.81)t^2$ <span class="ms-pts">[1]</span> $\\implies t = \\sqrt{\\dfrac{40.0}{9.81}} = 2.019\\text{ s} \\approx 2.02\\text{ s}$ (show at least one extra digit before rounding on <em>Show that</em> questions!) <span class="ms-pts">[1]</span>.',
    'kin.p2.ms3': '<strong>(c)</strong> Range: $s_x = u_x t = 15.0 \\times 2.019 = 30.3\\text{ m}$ <span class="ms-pts">[1]</span>. Final vertical speed: $v_y = gt = 9.81 \\times 2.019 = 19.8\\text{ m/s}$ <span class="ms-pts">[1]</span>. Resultant speed: $v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{15.0^2 + 19.8^2} = 24.8\\text{ m/s}$ (3 s.f.) <span class="ms-pts">[1]</span>.',
    'kin.p2.ms4': '<strong>(d)</strong> Horizontal range <strong>decreases</strong> because air drag continuously decelerates the horizontal velocity component $v_x$ throughout flight <span class="ms-pts">[1]</span>.',

    // Section 12: Latihan
    'kin.lat.h': 'Tiered Practice Problems',
    'kin.lat.p': 'Four difficulty levels &mdash; from Easy to Olympiad. Click any option for immediate feedback and a full walkthrough. Use $g = 10\\text{ m/s}^2$ unless stated otherwise.',
    'kin.lat.note': 'Your progress is saved automatically in this browser &mdash; press &ldquo;Reset&rdquo; anytime to practice again from scratch.',

    // Mudah (6)
    'kin.m1.q': 'A person walks $3\\text{ m}$ east, then $4\\text{ m}$ west. The magnitude of their <strong>displacement</strong> is&hellip;',
    'kin.m1.fb': '<strong></strong>Displacement only cares about start and finish positions. Taking east as positive: $+3 - 4 = -1\\text{ m}$, so magnitude is $1\\text{ m}$ (west). The value $7\\text{ m}$ is <em>distance</em>, not displacement.',

    'kin.m2.q': 'A speed of $72\\text{ km/h}$ equals&hellip;',
    'kin.m2.c': '$7.2\\text{ m/s}$',
    'kin.m2.fb': '<strong></strong>Multiply by $\\dfrac{1000}{3600} = \\dfrac{1}{3.6}$: $\\;72 \\div 3.6 = 20\\text{ m/s}$. Shortcut: divide by $3.6$ to convert km/h $\\to$ m/s.',

    'kin.m3.q': 'A car travels at a constant velocity of $15\\text{ m/s}$ for $4\\text{ s}$. The distance covered is&hellip;',
    'kin.m3.b': '$3.75\\text{ m}$',
    'kin.m3.fb': '<strong></strong>For uniform motion, $x = v\\,t = 15 \\times 4 = 60\\text{ m}$.',

    'kin.m4.q': 'An object starts from rest ($v_0 = 0$) with constant acceleration $2\\text{ m/s}^2$. Its velocity after $5\\text{ s}$ is&hellip;',
    'kin.m4.fb': '<strong></strong>Use $v_t = v_0 + a\\,t = 0 + 2 \\times 5 = 10\\text{ m/s}$.',

    'kin.m5.q': 'A stone is dropped from rest. Taking $g = 10\\text{ m/s}^2$, its speed after $3\\text{ s}$ is&hellip;',
    'kin.m5.fb': '<strong></strong>Free fall is UAM with $a = g$, so $v = g\\,t = 10 \\times 3 = 30\\text{ m/s}$. Notice $45$ is the <em>distance fallen</em> ($\\tfrac12 g t^2$), not the speed.',

    'kin.m6.q': 'An object’s velocity-time ($v$&ndash;$t$) graph is a <strong>horizontal</strong> line at $v = 8\\text{ m/s}$. The object is&hellip;',
    'kin.m6.a': 'accelerating',
    'kin.m6.b': 'decelerating',
    'kin.m6.c': 'moving at constant velocity (uniform motion)',
    'kin.m6.d': 'at rest',
    'kin.m6.fb': '<strong></strong>A horizontal $v$&ndash;$t$ line means velocity does not change ($a = 0$) &mdash; constant-velocity linear motion. The object is moving at $v = 8 \\neq 0$, not at rest.',
    'kin.m.done': '<strong>Easy tier complete!</strong> You got <span data-final>0 of 6</span> correct. Move on to Medium when ready.',

    // Sedang (6)
    'kin.s1.q': 'An object moves with $v_0 = 4\\text{ m/s}$ and constant acceleration $2\\text{ m/s}^2$. The distance covered in $3\\text{ s}$ is&hellip;',
    'kin.s1.fb': '<strong></strong>Use $x = v_0 t + \\tfrac12 a t^2 = 4(3) + \\tfrac12 (2)(3)^2 = 12 + 9 = 21\\text{ m}$.',

    'kin.s2.q': 'A car moving at $20\\text{ m/s}$ brakes with a constant deceleration of $5\\text{ m/s}^2$ until it stops. Its stopping distance is&hellip;',
    'kin.s2.fb': '<strong></strong>Time isn’t asked, so use $v_t^2 = v_0^2 + 2a\\,\\Delta x$. At rest $v_t = 0$: $\\;0 = 20^2 - 2(5)\\Delta x \\Rightarrow \\Delta x = \\dfrac{400}{10} = 40\\text{ m}$.',

    'kin.s3.q': 'A ball is thrown straight upward at $v_0 = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). The maximum height reached is&hellip;',
    'kin.s3.fb': '<strong></strong>At the apex $v = 0$. From $v_t^2 = v_0^2 - 2g\\,h$: $\\;0 = 20^2 - 2(10)h \\Rightarrow h = \\dfrac{400}{20} = 20\\text{ m}$.',

    'kin.s4.q': 'Continuing the previous problem ($v_0 = 20\\text{ m/s}$, $g = 10$), the time to reach maximum height is&hellip;',
    'kin.s4.fb': '<strong></strong>At the apex $v = 0$, so $0 = v_0 - g\\,t \\Rightarrow t = \\dfrac{v_0}{g} = \\dfrac{20}{10} = 2\\text{ s}$. (Falling back also takes $2\\text{ s}$, giving $4\\text{ s}$ total flight time.)',

    'kin.s5.q': 'An object travels $100\\text{ m}$ in $8\\text{ s}$, then continues in the same direction for $60\\text{ m}$ in $2\\text{ s}$. Its average velocity is&hellip;',
    'kin.s5.b': '$21.25\\text{ m/s}$',
    'kin.s5.fb': '<strong></strong>Average velocity $= \\dfrac{\\text{total displacement}}{\\text{total time}} = \\dfrac{100 + 60}{8 + 2} = \\dfrac{160}{10} = 16\\text{ m/s}$. The trap: it is <strong>not</strong> the mean of the two speeds ($\\tfrac{12.5 + 30}{2} = 21.25$) because the two legs last different times.',

    'kin.s6.q': 'An object’s $v$&ndash;$t$ graph is a straight line rising from $0$ to $12\\text{ m/s}$ over $6\\text{ s}$. Its displacement is&hellip;',
    'kin.s6.fb': '<strong></strong>Displacement $=$ area under the $v$&ndash;$t$ graph. It’s a triangle: $\\;\\tfrac12 \\times \\text{base} \\times \\text{height} = \\tfrac12 \\times 6 \\times 12 = 36\\text{ m}$.',
    'kin.s.done': '<strong>Medium tier complete!</strong> You got <span data-final>0 of 6</span> correct. Step up to Hard for two-stage problems.',

    // Sulit (6)
    'kin.x1.q': 'A car accelerates from rest at $2\\text{ m/s}^2$ for $5\\text{ s}$, then cruises at constant velocity for $10\\text{ s}$. Total distance traveled&hellip;',
    'kin.x1.fb': '<strong></strong>Phase 1 (UAM): $x_1 = \\tfrac12(2)(5)^2 = 25\\text{ m}$, ending at $v = 2 \\times 5 = 10\\text{ m/s}$. Phase 2 (uniform): $x_2 = 10 \\times 10 = 100\\text{ m}$. Total $= 25 + 100 = 125\\text{ m}$.',

    'kin.x2.q': 'A ball is thrown upward at $v_0 = 25\\text{ m/s}$ ($g = 10$). The <strong>first</strong> instant it reaches a height of $20\\text{ m}$ is&hellip;',
    'kin.x2.d': '$2.5\\text{ s}$',
    'kin.x2.fb': '<strong></strong>From $h = v_0 t - \\tfrac12 g t^2$: $\\;20 = 25t - 5t^2 \\Rightarrow t^2 - 5t + 4 = 0 \\Rightarrow (t-1)(t-4)=0$. So $t = 1\\text{ s}$ (rising) or $t = 4\\text{ s}$ (falling). The first time is $t = 1\\text{ s}$.',

    'kin.x3.q': 'On a $v$&ndash;$t$ graph, velocity rises linearly from $0$ to $10\\text{ m/s}$ over $4\\text{ s}$, then stays at $10\\text{ m/s}$ for $6\\text{ s}$. Total displacement&hellip;',
    'kin.x3.fb': '<strong></strong>Split the area into two parts. Triangle ($0$&ndash;$4\\text{ s}$): $\\tfrac12 \\times 4 \\times 10 = 20\\text{ m}$. Rectangle ($4$&ndash;$10\\text{ s}$): $10 \\times 6 = 60\\text{ m}$. Total $= 20 + 60 = 80\\text{ m}$.',

    'kin.x4.q': 'An object falls freely from the roof of a building and hits the ground $4\\text{ s}$ later ($g = 10$). The building’s height is&hellip;',
    'kin.x4.fb': '<strong></strong>Free fall ($v_0 = 0$): $\\;h = \\tfrac12 g t^2 = \\tfrac12 (10)(4)^2 = \\tfrac12 (10)(16) = 80\\text{ m}$. ($40$ is the impact speed $v = gt$, not the height.)',

    'kin.x5.q': 'Two objects move toward each other along a line: A at $4\\text{ m/s}$ and B at $6\\text{ m/s}$, starting $100\\text{ m}$ apart. They meet after&hellip;',
    'kin.x5.d': '$16.7\\text{ s}$',
    'kin.x5.fb': '<strong></strong>Approaching each other, the gap closes at their combined speed $4 + 6 = 10\\text{ m/s}$. Meeting time $= \\dfrac{100}{10} = 10\\text{ s}$.',

    'kin.x6.q': 'Train A moves east at $60\\text{ km/h}$ while Train B moves west at $40\\text{ km/h}$ on an adjacent track. The speed of B <strong>relative to</strong> A is&hellip;',
    'kin.x6.a': '$100\\text{ km/h}$',
    'kin.x6.b': '$20\\text{ km/h}$',
    'kin.x6.c': '$50\\text{ km/h}$',
    'kin.x6.d': '$24\\text{ km/h}$',
    'kin.x6.fb': '<strong></strong>Relative velocity $v_{B,A} = v_B - v_A$. Taking east positive: $v_A = +60$, $v_B = -40$. Thus $v_{B,A} = -40 - 60 = -100\\text{ km/h}$, magnitude $100\\text{ km/h}$. Opposite directions mean relative speeds <em>add</em>.',
    'kin.x.done': '<strong>Hard tier complete!</strong> You got <span data-final>0 of 6</span> correct. Challenge yourself on the Olympiad tier.',

    // Olimpiade (6)
    'kin.o1.q': 'A projectile is fired <strong>horizontally</strong> from a $45\\text{ m}$-high cliff at $20\\text{ m/s}$ ($g = 10$). How far horizontally from the cliff base does it land?',
    'kin.o1.fb': '<strong></strong>Projectile motion = two independent motions. Vertical (free fall) sets flight time: $45 = \\tfrac12(10)t^2 \\Rightarrow t^2 = 9 \\Rightarrow t = 3\\text{ s}$. Horizontal (uniform): $x = 20 \\times 3 = 60\\text{ m}$.',

    'kin.o2.q': 'A boat points straight across a river at $3\\text{ m/s}$ (relative to the water), while the river current flows at $4\\text{ m/s}$. The boat’s speed relative to the ground is&hellip;',
    'kin.o2.d': '$3.5\\text{ m/s}$',
    'kin.o2.fb': '<strong></strong>The two velocities are perpendicular, so add them as vectors via Pythagoras: $\\;v = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ m/s}$.',

    'kin.o3.q': 'An object moves in a straight line with $v_0 = 12\\text{ m/s}$ and constant acceleration $-4\\text{ m/s}^2$. Over the first $5\\text{ s}$, its total <strong>distance traveled</strong> is&hellip;',
    'kin.o3.fb': '<strong></strong>It turns around when $v = 0$: $\\;t = 12/4 = 3\\text{ s}$. Forward to $t=3$: $x(3) = 12(3) - 2(3)^2 = 18\\text{ m}$. Position at $t=5$: $x(5) = 12(5) - 2(5)^2 = 10\\text{ m}$, so it moved back $18 - 10 = 8\\text{ m}$. Total distance $= 18 + 8 = 26\\text{ m}$ (whereas displacement is only $10\\text{ m}$).',

    'kin.o4.q': 'A car travels at $30\\text{ m/s}$. The driver takes $0.5\\text{ s}$ to react (car keeps cruising), then brakes at $6\\text{ m/s}^2$ to a stop. Total stopping distance from spotting the hazard&hellip;',
    'kin.o4.fb': '<strong></strong>Reaction distance (uniform): $30 \\times 0.5 = 15\\text{ m}$. Braking distance: $0 = 30^2 - 2(6)\\Delta x \\Rightarrow \\Delta x = \\dfrac{900}{12} = 75\\text{ m}$. Total $= 15 + 75 = 90\\text{ m}$. Reaction distance is why safe following gaps matter.',

    'kin.o5.q': 'A ball is thrown straight upward at $v_0 = 30\\text{ m/s}$ ($g = 10$). Total time in the air until it returns to launch height&hellip;',
    'kin.o5.d': '$4.5\\text{ s}$',
    'kin.o5.fb': '<strong></strong>Rise time $= v_0/g = 3\\text{ s}$; fall time is identical $= 3\\text{ s}$. Total $= \\dfrac{2 v_0}{g} = \\dfrac{2(30)}{10} = 6\\text{ s}$.',

    'kin.o6.q': 'From the same spot at the same instant, ball P is dropped ($v_0 = 0$) and ball Q is thrown straight down at $v_0 = 5\\text{ m/s}$ ($g = 10$). The separation between them after $2\\text{ s}$ is&hellip;',
    'kin.o6.fb': '<strong></strong>Both share the exact same acceleration ($g$), so the $\\tfrac12 g t^2$ term cancels identically! Their separation comes purely from their initial velocity difference: $\\Delta = (v_{0Q} - v_{0P})\\,t = (5 - 0)(2) = 10\\text{ m}$.',
    'kin.o.done': '<strong>Olympiad tier complete!</strong> You got <span data-final>0 of 6</span> correct. If you aced this tier, your kinematics foundation is rock-solid.',

    // Teka-Teki (5)
    'kin.tt.h': 'Logic Riddles',
    'kin.tt.p': 'These problems don’t test formulas &mdash; they test <strong>how you think</strong>. Every single one can be cracked with almost no calculation once you pick the right point of view. Try them yourself before peeking.',

    'kin.tt1.q': 'Two trains $100\\text{ km}$ apart head straight toward each other at $50\\text{ km/h}$ each. A fly zooms back and forth between them at $100\\text{ km/h}$ until they collide. What is the <strong>total</strong> distance the fly travels?',
    'kin.tt1.d': 'infinite',
    'kin.tt1.fb': '<strong></strong>Don’t sum an infinite back-and-forth series &mdash; ask <strong>how long</strong> first! The trains close at a combined $100\\text{ km/h}$, so they meet in $\\tfrac{100}{100} = 1\\text{ hour}$. In $1$ hour the fly covers $100 \\times 1 = 100\\text{ km}$. Legend says mathematician John von Neumann answered instantly &mdash; by actually summing the infinite series in his head, the hardest way possible!',

    'kin.tt2.q': 'From the same height at the same instant, one ball is <strong>dropped</strong> straight down and another is <strong>launched horizontally</strong>. Which hits the ground first? (Ignore air resistance.)',
    'kin.tt2.a': 'both land at the exact same time',
    'kin.tt2.b': 'the dropped one',
    'kin.tt2.c': 'the horizontally launched one',
    'kin.tt2.d': 'depends on the launch speed',
    'kin.tt2.fb': '<strong></strong>Horizontal and vertical motion are completely independent &mdash; horizontal speed has zero effect on how fast an object falls. Both accelerate downward at $g$ from the same height, so they <strong>land simultaneously</strong>. The launched ball lands farther away, not later.',

    'kin.tt3.q': 'A boat passes a floating bottle drifting down a river. The boat motors upstream (against the current) for $1\\text{ hour}$, turns around, and catches up with the bottle again. By then the bottle has drifted $3\\text{ km}$ (measured from the riverbank). What is the speed of the river current?',
    'kin.tt3.a': '$1.5\\text{ km/h}$',
    'kin.tt3.b': '$3\\text{ km/h}$',
    'kin.tt3.c': '$2\\text{ km/h}$',
    'kin.tt3.d': '$0.75\\text{ km/h}$',
    'kin.tt3.fb': '<strong></strong>Jump into the <strong>river’s reference frame</strong>: there, the bottle sits completely still while the boat moves away and returns at equal speeds &mdash; so catching back up takes the exact same $1\\text{ hour}$! Total elapsed time $= 2\\text{ hours}$. In those $2$ hours the bottle drifted $3\\text{ km}$ with the current, so current speed $= \\tfrac{3}{2} = 1.5\\text{ km/h}$. We never even needed the boat’s speed!',

    'kin.tt4.q': 'You drive to a destination at $60\\text{ km/h}$, then return along the exact same route at $30\\text{ km/h}$. What is your average speed for the entire round trip?',
    'kin.tt4.a': '$45\\text{ km/h}$',
    'kin.tt4.b': '$40\\text{ km/h}$',
    'kin.tt4.c': '$50\\text{ km/h}$',
    'kin.tt4.d': '$90\\text{ km/h}$',
    'kin.tt4.fb': '<strong></strong>Not $45$ &mdash; that’s the classic trap! Average speed $= \\tfrac{\\text{total distance}}{\\text{total time}}$, and because the <em>distances</em> are equal (not the times), you spend twice as long driving slowly, pulling the average down. Pick $60\\text{ km}$ each way: $1\\text{ h}$ out, $2\\text{ h}$ back; $120\\text{ km}$ in $3\\text{ h} = 40\\text{ km/h}$ (the harmonic mean, $\\tfrac{2 \\cdot 60 \\cdot 30}{60 + 30}$).',

    'kin.tt5.q': 'A hunter aims a dart <strong>directly</strong> at a monkey hanging from a branch. The exact instant the dart is fired, the monkey lets go and drops. What happens? (Ignore air resistance.)',
    'kin.tt5.a': 'the dart still hits the monkey',
    'kin.tt5.b': 'the dart passes above the monkey',
    'kin.tt5.c': 'the dart passes below the monkey',
    'kin.tt5.d': 'depends on the dart’s speed',
    'kin.tt5.fb': '<strong></strong>Once airborne, <strong>both dart and monkey fall with the exact same downward acceleration $g$</strong>. Without gravity the dart would fly straight into the monkey’s starting spot; with gravity, both drop by the exact same $\\tfrac12 g t^2$ at every instant &mdash; so the dart always tracks the falling monkey and <strong>hits it</strong> (as long as it reaches the monkey before hitting the ground)!',
    'kin.tt.done': '<strong>All riddles complete!</strong> You got <span data-final>0 of 5</span>. More important than the score is the &ldquo;aha!&rdquo; moment &mdash; reread any explanation that caught you off guard.',

    // Rujukan & Pager
    'kin.ref.h': 'Explore Further',
    'kin.ref.p': 'Deepen your visual intuition and kinematics mastery through these hand-picked global references:',
    'kin.ref.c1h': 'PhET: Projectile Motion',
    'kin.ref.c1p': 'Fire a cannon with and without air resistance to watch how real aerodynamic drag skews the ideal symmetric parabola.',
    'kin.ref.c1m': 'Virtual Lab Simulation',
    'kin.ref.c2h': 'Feynman Lectures Vol. I Ch. 8: Motion',
    'kin.ref.c2p': 'Richard Feynman’s wonderfully intuitive introduction to instantaneous velocity and limits without burying you in rigid formulas.',
    'kin.ref.c2m': 'Classic Caltech Lectures',

    'kin.pg1s': '&larr; Previous Chapter',
    'kin.pg1b': 'Ch 00B &middot; Vectors &amp; Algebra of Direction',
    'kin.pg2s': 'Next Chapter &rarr;',
    'kin.pg2b': 'Ch 02 &middot; Dynamics &amp; Newton’s Laws',
    // Video Pembelajaran (English) - kurasi YouTube selaras Cambridge
    'kin.navVid': 'English Video Lessons',
    'kin.vid.h': 'Video Lessons (English)',
    'kin.vid.p': 'Want to hear linear motion, motion graphs, free fall &amp; projectile motion taught in English, Cambridge-classroom style? Here is a curated set of English-language YouTube lessons &mdash; prioritising those built on the <strong>Cambridge IGCSE 0625</strong> and <strong>AS &amp; A Level 9702</strong> syllabuses, plus supplementary videos from trusted science channels. Each video links back to the matching section.',
    'kin.vid.v_xZGTxCzrKiI': 'A full-unit lecture on Topic 2 of the 9702 syllabus: defining motion quantities, displacement&ndash;time &amp; velocity&ndash;time graphs, the SUVAT equations, free fall, and projectile motion.',
    'kin.vid.v_2isUO2tqfx4': 'A complete IGCSE 0625 Motion lesson (2026&ndash;2028 syllabus): speed, acceleration, and reading distance&ndash;time and speed&ndash;time graphs.',
    'kin.vid.v_C6vBeydZZqo': 'Why the gradient of an s&ndash;t graph is velocity, the gradient of a v&ndash;t graph is acceleration, and the area under v&ndash;t is displacement &mdash; all in five minutes.',
    'kin.vid.v_rCi3exlvdo0': 'Deriving the SUVAT equations straight from a velocity&ndash;time graph &mdash; an English companion to the &ldquo;From First Principles&rdquo; section.',
    'kin.vid.v_esfy8_u01KA': 'A practical for finding the acceleration of free fall g with a free-fall method and graph analysis &mdash; matching this chapter&rsquo;s learning objective on determining g.',
    'kin.vid.v_MNfANj2vkUU': 'How ever-growing air resistance eventually brings a falling object to terminal velocity, together with the shape of its v&ndash;t graph.',
    'kin.vid.v_eXYYG8pds50': 'Splitting projectile motion into a horizontal component (constant velocity) and a vertical one (accelerating at g), worked through in Cambridge 9702 exam style.',

    'kin.mc1.k': 'Quick Pulse Check &middot; Velocity vs Acceleration',
    'kin.mc1.q': 'A ball is thrown straight vertically upward (ignoring air resistance). At its <strong>very highest point</strong>, what are its velocity $v$ and acceleration $a$?',
    'kin.mc1.a': '$v = 0$ and $a = 0$',
    'kin.mc1.b': '$v = 0$, yet $a = 9.8\\text{ m/s}^2$ downward',
    'kin.mc1.c': 'Maximum $v$ and $a = 0$',
    'kin.mc1.fb': '<strong>Kinematics Trap #1!</strong> At the apex the ball pauses momentarily ($v = 0$), yet Earth’s gravity never switches off! If $a = 0$ when $v = 0$, the ball would hover motionless in mid-air forever!'
  });
})();
