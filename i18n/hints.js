// ==========================================================================
// KHUSNI ACADEMY — i18n/hints.js
// Petunjuk bertahap (Petunjuk 1: Konsep Kunci -> Petunjuk 2: Langkah Awal)
// dalam Bahasa Indonesia & Inggris untuk seluruh 68 soal kuis & 3 soal Paper 2.
// ==========================================================================

(function () {
  'use strict';

  window.KA_QUIZ_HINTS = {
    // --- BERANDA ---
    'idx-t1': {
      id: [
        'Bandingkan energi kinetik awal mobil (atau gunakan GLBB tanpa waktu) dengan usaha gaya pengereman yang tetap.',
        'Dari $v_t^2 = v_0^2 + 2a\\,\\Delta x$ dengan $v_t = 0$, diperoleh $\\Delta x \\propto v_0^2$. Jika $v_0$ jadi $2\\times$, berapa kali lipat $\\Delta x$?'
      ],
      en: [
        'Compare the car’s initial kinetic energy (or time-free SUVAT) against the constant braking deceleration.',
        'From $v^2 = u^2 + 2as$ with $v = 0$, stopping distance scales as $s \\propto u^2$. Doubling $u$ multiplies $s$ by $2^2$.'
      ]
    },

    // --- BAB 00: FUNDAMENTAL ---
    'fnd-m1': {
      id: [
        'Besaran vektor wajib memiliki nilai sekaligus ARAH (ingat: massa, waktu, suhu, kelajuan, dan energi adalah skalar).',
        'Eliminasi pilihan yang masih mengandung besaran skalar seperti massa, kelajuan, jarak, atau usaha.'
      ],
      en: [
        'A vector quantity must have both magnitude AND direction (mass, time, temperature, speed, and energy are scalars).',
        'Eliminate any option containing a scalar such as mass, speed, distance, or work.'
      ]
    },
    'fnd-m2': {
      id: [
        'Faktor bilangan murni $\\tfrac12$ tidak memiliki dimensi. Cukup kalikan dimensi massa $m$ dengan kuadrat dimensi kecepatan $v$.',
        'Substitusikan $[m] = [\\text{M}]$ dan $[v] = [\\text{L}\\,\\text{T}^{-1}]$ ke dalam $[m][v]^2$.'
      ],
      en: [
        'Pure numbers like $\\tfrac12$ are dimensionless. Multiply the dimension of mass $m$ by velocity $v$ squared.',
        'Substitute $[m] = [\\text{M}]$ and $[v] = [\\text{L}\\,\\text{T}^{-1}]$ into $[m][v]^2$.'
      ]
    },
    'fnd-m3': {
      id: [
        'Proyeksikan vektor gaya ke sumbu-$x$ (sisi samping sudut) dan sumbu-$y$ (sisi depan sudut).',
        'Hitung $F_x = F\\cos 60^\\circ$ dan $F_y = F\\sin 60^\\circ$ menggunakan nilai kosinus dan sinus yang diberikan.'
      ],
      en: [
        'Resolve the force onto the $x$-axis (adjacent to $60^\\circ$) and $y$-axis (opposite to $60^\\circ$).',
        'Compute $F_x = F\\cos 60^\\circ$ and $F_y = F\\sin 60^\\circ$ using the given values.'
      ]
    },
    'fnd-m4': {
      id: [
        'Dua vektor saling tegak lurus membentuk sisi siku-siku sebuah segitiga siku-siku.',
        'Gunakan Teorema Pythagoras $R = \\sqrt{F_1^2 + F_2^2}$ (kenali tripel klasik 6–8–…!).'
      ],
      en: [
        'Two perpendicular vectors form the legs of a right-angled triangle.',
        'Apply the Pythagorean theorem $R = \\sqrt{F_1^2 + F_2^2}$ (spot the classic 6–8–… triple!).'
      ]
    },
    'fnd-s1': {
      id: [
        'Menurut prinsip homogenitas dimensi, setiap suku yang dijumlahkan wajib memiliki satuan sama dengan $x$ (meter).',
        'Artinya satuan $Q\\,t^3$ harus sama dengan meter ($\\text{m}$), sehingga satuan $Q = \\text{m} / \\text{s}^3$.'
      ],
      en: [
        'By dimensional homogeneity, every summed term must share the exact same unit as $x$ (meters).',
        'Thus the unit of $Q\\,t^3$ must be $\\text{m}$, giving $Q = \\text{m}/\\text{s}^3$.'
      ]
    },
    'fnd-s2': {
      id: [
        'Gunakan rumus resultan aturan jajaran genjang untuk dua vektor sama besar dengan sudut apit $120^\\circ$.',
        'Masukkan $A = B = 10$ dan $\\cos 120^\\circ = -\\tfrac12$ ke $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\alpha}$.'
      ],
      en: [
        'Use the parallelogram law for two equal-magnitude vectors separated by $120^\\circ$.',
        'Plug $A = B = 10$ and $\\cos 120^\\circ = -\\tfrac12$ into $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\alpha}$.'
      ]
    },
    'fnd-s3': {
      id: [
        'Isolasi dulu tetapan $G$ di satu sisi persamaan sebelum memasukkan dimensi tiap besaran.',
        'Dari $G = \\dfrac{F\\,r^2}{m_1 m_2}$, substitusikan $[F] = [\\text{M L T}^{-2}]$, $[r^2] = [\\text{L}^2]$, dan $[m_1 m_2] = [\\text{M}^2]$.'
      ],
      en: [
        'Isolate $G$ on one side of the equation before substituting dimensions.',
        'From $G = \\dfrac{F\\,r^2}{m_1 m_2}$, substitute $[F] = [\\text{M L T}^{-2}]$, $[r^2] = [\\text{L}^2]$, and $[m_1 m_2] = [\\text{M}^2]$.'
      ]
    },
    'fnd-s4': {
      id: [
        'Ingat hukum fungsi transenden: argumen di dalam $\\sin(\\dots)$ wajib tak berdimensi (satuan murni/radian).',
        'Agar hasil kali $k\\,x$ tak berdimensi padahal $x$ bersatuan meter, maka satuan $k$ harus kebalikan meter.'
      ],
      en: [
        'Recall the transcendental rule: the argument inside $\\sin(\\dots)$ must be dimensionless.',
        'For $k\\,x$ to be dimensionless while $x$ is in meters, $k$ must have the inverse unit of length.'
      ]
    },
    'fnd-x1': {
      id: [
        'Kuadratkan kedua ruas persamaan $|\\vec{A} + \\vec{B}|^2 = |\\vec{A} - \\vec{B}|^2$ memakai aturan jajaran genjang.',
        '$A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\implies 4AB\\cos\\alpha = 0$. Sudut $\\alpha$ berapa yang membuat $\\cos\\alpha = 0$?'
      ],
      en: [
        'Square both sides of $|\\vec{A} + \\vec{B}|^2 = |\\vec{A} - \\vec{B}|^2$ using the parallelogram law.',
        '$A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\implies \\cos\\alpha = 0$. What angle gives $\\cos\\alpha = 0$?'
      ]
    },
    'fnd-x2': {
      id: [
        'Samakan dimensi ruas kiri $[F_d]$ dengan hasil kali dimensi ruas kanan $[\\rho][A][v]^n$, lalu fokus pada pangkat waktu $[\\text{T}]$.',
        '$[F_d]$ memuat $\\text{T}^{-2}$, sedangkan $[\\rho]$ dan $[A]$ tak memuat $\\text{T}$, dan $[v]^n$ memuat $\\text{T}^{-n}$. Samakan pangkat $\\text{T}$!'
      ],
      en: [
        'Match the dimensions of $[F_d]$ with $[\\rho][A][v]^n$, focusing directly on the power of time $[\\text{T}]$.',
        '$[F_d]$ has $\\text{T}^{-2}$, neither $\\rho$ nor $A$ contains $\\text{T}$, and $[v]^n$ brings $\\text{T}^{-n}$. Equate the $\\text{T}$ exponents!'
      ]
    },
    'fnd-x3': {
      id: [
        'Cek simetri ketiga vektor! Sudut $0^\\circ, 120^\\circ, 240^\\circ$ membagi lingkaran $360^\\circ$ menjadi tiga bagian persis sama.',
        'Atau jumlahkan dulu $F_1$ dan $F_2$ yang sama besar ($10\\text{ N}$) mengapit $120^\\circ$: resultannya $10\\text{ N}$ ke arah $60^\\circ$, tepat berlawanan dengan $F_3$!'
      ],
      en: [
        'Spot the rotational symmetry: $0^\\circ, 120^\\circ, 240^\\circ$ divide a full circle into three equal angles.',
        'Or add $F_1$ and $F_2$ ($10\\text{ N}$ each, $120^\\circ$ apart): their resultant is $10\\text{ N}$ at $60^\\circ$, opposite to $F_3$!'
      ]
    },
    'fnd-x4': {
      id: [
        'Dua vektor saling tegak lurus jika dan hanya jika perkalian titik (dot product) keduanya sama dengan nol.',
        'Tulis $\\vec{A}\\cdot\\vec{B} = A_x B_x + A_y B_y = 0 \\implies (3)(2) + (4)(-c) = 0$, lalu selesaikan untuk $c$.'
      ],
      en: [
        'Two non-zero vectors are perpendicular if and only if their dot product equals zero.',
        'Write $\\vec{A}\\cdot\\vec{B} = A_x B_x + A_y B_y = 0 \\implies (3)(2) + (4)(-c) = 0$ and solve for $c$.'
      ]
    },
    'fnd-o1': {
      id: [
        'Gunakan analisis dimensi $T \\propto \\rho^a R^b \\gamma^c$ dengan $[\gamma] = [F]/[L] = [\\text{M T}^{-2}]$.',
        'Samakan pangkat $[\\text{T}]$ dulu: hanya $\\gamma$ memuat $\\text{T}^{-2}$, jadi $c = -\\tfrac12$. Lalu hilangkan $[\\text{M}]$ dengan $a = +\\tfrac12$, dan temukan $b$!'
      ],
      en: [
        'Set up dimensional analysis $T \\propto \\rho^a R^b \\gamma^c$ with $[\\gamma] = [F]/[L] = [\\text{M T}^{-2}]$.',
        'Match $[\\text{T}]$ first: only $\\gamma$ has $\\text{T}^{-2}$, so $c = -\\tfrac12$. Cancel $[\\text{M}]$ with $a = +\\tfrac12$, then match $[\\text{L}]$!'
      ]
    },
    'fnd-o2': {
      id: [
        'Tulis $\\ell_P = \\hbar^a G^b c^c$ dengan $[\\hbar] = [\\text{M L}^2 \\text{T}^{-1}]$, $[G] = [\\text{M}^{-1}\\text{L}^3\\text{T}^{-2}]$, dan $[c] = [\\text{L T}^{-1}]$.',
        'Agar pangkat $[\\text{M}]$ nol, harus $a = b$. Coba pangkat $+\\tfrac12$ untuk $\\hbar$ dan $G$, lalu cek berapa pangkat $c$ agar menyisakan $[\\text{L}^1]$ saja.'
      ],
      en: [
        'Write $\\ell_P = \\hbar^a G^b c^c$ using $[\\hbar] = [\\text{M L}^2 \\text{T}^{-1}]$, $[G] = [\\text{M}^{-1}\\text{L}^3\\text{T}^{-2}]$, $[c] = [\\text{L T}^{-1}]$.',
        'Zero $[\\text{M}]$ exponent requires $a = b$. Test $a = b = \\tfrac12$ and find the power of $c$ that cancels $[\\text{T}]$ and leaves $[\\text{L}^1]$.'
      ]
    },
    'fnd-o3': {
      id: [
        'Ubah bentuk akar di penyebut menjadi pangkat negatif: $\\dfrac{1}{\\sqrt{1 - 0{,}02}} = (1 - 0{,}02)^{-1/2}$.',
        'Substitusikan $x = -0{,}02$ dan $n = -\\tfrac12$ ke dalam aproksimasi $(1 + x)^n \\approx 1 + nx$ (hati-hati tanda minus kali minus!).'
      ],
      en: [
        'Rewrite the denominator square root as a negative exponent: $(1 - 0.02)^{-1/2}$.',
        'Substitute $x = -0.02$ and $n = -\\tfrac12$ into $(1 + x)^n \\approx 1 + nx$ (watch negative times negative!).'
      ]
    },
    'fnd-o4': {
      id: [
        'Pada orbit lingkaran, gaya sentral $kr^2$ berperan sebagai gaya sentripetal $m v^2 / r$ dengan $v = 2\\pi r / T$.',
        'Dari $k r^2 = m \\dfrac{4\\pi^2 r}{T^2}$, isolasi $T^2$ sebagai fungsi $r$: kamu akan mendapat $T \\propto r^{-1/2}$!'
      ],
      en: [
        'In a circular orbit, the central force $kr^2$ provides centripetal force $mv^2/r$ with $v = 2\\pi r / T$.',
        'From $kr^2 = m(4\\pi^2 r / T^2)$, solve for how $T$ scales with $r$ ($T \\propto r^{-1/2}$).'
      ]
    },
    'fnd-tt1': {
      id: [
        'Gunakan Hukum Kuadrat–Kubik: beban tubuh sebanding dengan volume ($L^3$), sedangkan kekuatan kaki sebanding dengan luas penampang ($L^2$).',
        'Jika panjang diperbesar $100\\times$, massa naik $100^3 = 10^6\\times$ sementara kekuatan otot/kaki hanya naik $100^2 = 10^4\\times$!'
      ],
      en: [
        'Apply the Square–Cube Law: body weight scales with volume ($L^3$), while leg strength scales with cross-sectional area ($L^2$).',
        'Scaling length by $100\\times$ multiplies weight by $100^3 = 10^6$ but strength only by $100^2 = 10^4$!'
      ]
    },
    'fnd-tt2': {
      id: [
        'Karena segi-$2026$ beraturan sangat simetris, jumlah SELURUH $2026$ vektor bersama-sama adalah tepat nol.',
        'Jika $\\vec{v}_1 + (\\text{2025 vektor lain}) = \\vec{0}$, maka jumlah $2025$ vektor sisanya pasti sama dengan $-\\vec{v}_1$!'
      ],
      en: [
        'By perfect rotational symmetry of a regular $2026$-gon, the sum of ALL $2026$ vectors is identically zero.',
        'If $\\vec{v}_1 + (\\text{remaining }2025) = \\vec{0}$, then the sum of the remaining $2025$ vectors equals $-\\vec{v}_1$!'
      ]
    },
    'fnd-tt3': {
      id: [
        'Taksir dulu tebal 1 lembar kertas HVS: satu rim ($500$ lembar) tebalnya sekitar $5\\text{ cm}$, jadi 1 lembar $\\approx 0{,}1\\text{ mm} = 10^{-4}\\text{ m}$.',
        'Bagi jarak Bumi–Bulan ($\\approx 3{,}8\\times 10^8\\text{ m}$) dengan tebal 1 lembar ($10^{-4}\\text{ m}$) untuk mendapat orde pangkat sepuluhnya.'
      ],
      en: [
        'Estimate the thickness of one sheet: a 500-sheet ream is about $5\\text{ cm}$ thick, so 1 sheet $\\approx 0.1\\text{ mm} = 10^{-4}\\text{ m}$.',
        'Divide the Earth–Moon distance ($\\approx 3.8\\times 10^8\\text{ m}$) by $10^{-4}\\text{ m}$ to find the order of magnitude.'
      ]
    },

    // --- BAB 01: KINEMATIKA ---
    'kin-m1': {
      id: [
        'Ingat beda jarak tempuh dan perpindahan: perpindahan memperhatikan arah (timur = $+$, barat = $-$).',
        'Hitung selisih vektor $\\Delta x = (+3) + (-4)$, lalu ambil besarnya ($|\\Delta x|$).'
      ],
      en: [
        'Distinguish distance from displacement: opposite directions carry opposite signs (east = $+$, west = $-$).',
        'Compute $\\Delta x = (+3) + (-4)$ and take its magnitude $|\\Delta x|$.'
      ]
    },
    'kin-m2': {
      id: [
        'Untuk mengubah $\\text{km/jam}$ ke $\\text{m/s}$, ubah $1\\text{ km} = 1000\\text{ m}$ dan $1\\text{ jam} = 3600\\text{ s}$.',
        'Aturan cepat: bagi angka $\\text{km/jam}$ dengan $3{,}6$!'
      ],
      en: [
        'Convert $\\text{km/h}$ to $\\text{m/s}$ using $1\\text{ km} = 1000\\text{ m}$ and $1\\text{ h} = 3600\\text{ s}$.',
        'Quick rule: divide the speed in $\\text{km/h}$ by $3.6$.'
      ]
    },
    'kin-m3': {
      id: [
        'Gerak lurus beraturan (GLB) artinya kelajuan tetap tanpa percepatan.',
        'Kalikan kelajuan dengan waktu: $s = v \\cdot t$.'
      ],
      en: [
        'Uniform linear motion means constant velocity with zero acceleration.',
        'Multiply constant speed by elapsed time: $s = v\\,t$.'
      ]
    },
    'kin-m4': {
      id: [
        'Percepatan tetap $2\\text{ m/s}^2$ berarti kecepatan bertambah $2\\text{ m/s}$ setiap detiknya.',
        'Pakai $v_t = v_0 + a\\,t$ dengan $v_0 = 0$, $a = 2$, dan $t = 5$.'
      ],
      en: [
        'Constant acceleration of $2\\text{ m/s}^2$ adds $2\\text{ m/s}$ to the velocity every second.',
        'Use $v = u + at$ with $u = 0$, $a = 2$, and $t = 5$.'
      ]
    },
    'kin-m5': {
      id: [
        'Jatuh bebas berarti dilepas dari diam ($v_0 = 0$) dengan percepatan gravitasi $g = 10\\text{ m/s}^2$.',
        'Gunakan $v = g\\,t$ untuk $t = 3\\text{ s}$.'
      ],
      en: [
        'Free fall from rest means $u = 0$ with constant downward acceleration $g = 10\\text{ m/s}^2$.',
        'Evaluate $v = g\\,t$ at $t = 3\\text{ s}$.'
      ]
    },
    'kin-m6': {
      id: [
        'Perhatikan sumbu tegaknya adalah kecepatan $v$! Garis mendatar berarti nilai $v$ tidak berubah terhadap waktu.',
        'Jika kecepatan selalu tetap $8\\text{ m/s}$ (tidak nol dan tidak berubah), itu definisi gerak apa?'
      ],
      en: [
        'Look at the vertical axis: it plots velocity $v$. A horizontal line means $v$ stays unchanged over time.',
        'Non-zero constant velocity ($a = 0$) defines which type of motion?'
      ]
    },
    'kin-s1': {
      id: [
        'Kita tahu $v_0$, $a$, dan $t$, lalu mencari jarak/perpindahan $\\Delta x$ pada percepatan tetap.',
        'Substitusikan ke $\\Delta x = v_0 t + \\tfrac12 a t^2$ dengan $v_0 = 4, a = 2, t = 3$.'
      ],
      en: [
        'You are given $u$, $a$, and $t$ under constant acceleration and asked for displacement $s$.',
        'Substitute $u = 4, a = 2, t = 3$ into $s = ut + \\tfrac12 at^2$.'
      ]
    },
    'kin-s2': {
      id: [
        'Tidak ada waktu $t$ yang disebutkan—pilih persamaan GLBB/SUVAT yang tidak memuat $t$!',
        'Pakai $v_t^2 = v_0^2 + 2a\\,\\Delta x$ dengan $v_t = 0$, $v_0 = 20$, dan $a = -5\\text{ m/s}^2$.'
      ],
      en: [
        'Time $t$ is not given—pick the time-independent SUVAT equation!',
        'Use $v^2 = u^2 + 2as$ with $v = 0$, $u = 20$, and $a = -5\\text{ m/s}^2$.'
      ]
    },
    'kin-s3': {
      id: [
        'Apa syarat fisis yang selalu terpenuhi tepat di titik tertinggi lemparan vertikal?',
        'Di puncak $v_t = 0$. Masukkan $v_0 = 20$ dan $a = -g = -10$ ke $v_t^2 = v_0^2 - 2gh$.'
      ],
      en: [
        'What physical condition always holds at the highest point of a vertical throw?',
        'At the apex $v = 0$. Plug $u = 20$ and $a = -g = -10$ into $v^2 = u^2 - 2gh$.'
      ]
    },
    'kin-s4': {
      id: [
        'Setiap detik naik, gravitasi mengurangi kecepatan vertikal sebesar $10\\text{ m/s}$.',
        'Dari $v_t = v_0 - gt$ dengan $v_t = 0$, hitung $t = v_0 / g$.'
      ],
      en: [
        'Each second on the way up, gravity reduces upward velocity by $10\\text{ m/s}$.',
        'From $0 = u - gt$, compute $t = u / g$.'
      ]
    },
    'kin-s5': {
      id: [
        'Kecepatan rata-rata BUKAN rata-rata dua kelajuan, melainkan perpindahan total dibagi waktu total.',
        'Jumlahkan dulu $\\Delta x_{\\text{total}} = 100 + 60$ dan $\\Delta t_{\\text{total}} = 8 + 2$, lalu bagi keduanya.'
      ],
      en: [
        'Average velocity is total displacement divided by total time—never the simple mean of segment speeds.',
        'Sum $\\Delta x_{\\text{total}} = 100 + 60$ and $\\Delta t_{\\text{total}} = 8 + 2$, then divide.'
      ]
    },
    'kin-s6': {
      id: [
        'Perpindahan sama dengan LUAS daerah di bawah grafik $v$–$t$.',
        'Bentuk daerahnya segitiga dengan alas $6\\text{ s}$ dan tinggi $12\\text{ m/s}$: hitung $\\tfrac12 \\times \\text{alas} \\times \\text{tinggi}$.'
      ],
      en: [
        'Displacement equals the AREA under the velocity–time ($v$–$t$) graph.',
        'The shaded region is a triangle of base $6\\text{ s}$ and height $12\\text{ m/s}$: compute $\\tfrac12 \\times b \\times h$.'
      ]
    },
    'kin-x1': {
      id: [
        'Pecah gerak menjadi dua tahap: Tahap 1 (GLBB dari diam selama $5\\text{ s}$) dan Tahap 2 (GLB selama $10\\text{ s}$ dengan kecepatan akhir Tahap 1!).',
        'Cari dulu kecepatan akhir Tahap 1 ($v = 2\\times 5 = 10\\text{ m/s}$), lalu jumlahkan luas segitiga Tahap 1 dan persegi panjang Tahap 2.'
      ],
      en: [
        'Split the motion into Stage 1 (UAM from rest for $5\\text{ s}$) and Stage 2 (constant speed for $10\\text{ s}$ at Stage 1’s final speed!).',
        'Find Stage 1’s final velocity ($v = 10\\text{ m/s}$), then add the Stage 1 triangle area and Stage 2 rectangle area.'
      ]
    },
    'kin-x2': {
      id: [
        'Bola melewati ketinggian $20\\text{ m}$ DUA kali (saat naik dan saat turun)—soal meminta waktu PERTAMA kali (akar yang lebih kecil).',
        'Selesaikan persamaan kuadrat $20 = 25t - 5t^2 \\implies t^2 - 5t + 4 = 0$ lalu pilih $t$ yang lebih kecil.'
      ],
      en: [
        'The ball passes $20\\text{ m}$ twice (going up and coming down)—the question asks for the FIRST time (smaller root).',
        'Solve $20 = 25t - 5t^2 \\implies t^2 - 5t + 4 = 0$ and choose the smaller root.'
      ]
    },
    'kin-x3': {
      id: [
        'Bayangkan grafik $v$–$t$ membentuk trapesium (segitiga selama $4\\text{ s}$ pertama + persegi panjang selama $6\\text{ s}$ berikutnya).',
        'Hitung luas segitiga ($\\tfrac12 \\times 4 \\times 10$) ditambah luas persegi panjang ($6 \\times 10$).'
      ],
      en: [
        'Picture the $v$–$t$ graph as a triangle (first $4\\text{ s}$) plus a rectangle (next $6\\text{ s}$).',
        'Add the triangle area ($\\tfrac12 \\times 4 \\times 10$) and the rectangle area ($6 \\times 10$).'
      ]
    },
    'kin-x4': {
      id: [
        'Jatuh bebas berarti $v_0 = 0$ dan percepatan tetap $g = 10\\text{ m/s}^2$.',
        'Substitusikan $t = 4\\text{ s}$ ke rumus $h = \\tfrac12 g t^2$.'
      ],
      en: [
        'Free fall from rest has $u = 0$ and constant downward acceleration $g = 10\\text{ m/s}^2$.',
        'Substitute $t = 4\\text{ s}$ into $h = \\tfrac12 g t^2$.'
      ]
    },
    'kin-x5': {
      id: [
        'Gunakan sudut pandang kelajuan relatif: karena saling mendekat, jarak pisah mereka menyusut dengan laju $v_A + v_B$.',
        'Hitung waktu bertemu $t = \\dfrac{100}{4 + 6}$ (lalu jika diminta posisi, kalikan $v_A \\cdot t$).'
      ],
      en: [
        'Use relative speed: approaching head-on closes their separation at rate $v_A + v_B$.',
        'Compute meeting time $t = 100 / (4 + 6)$.'
      ]
    },
    'kin-x6': {
      id: [
        'Tetapkan arah timur sebagai positif ($+$) dan barat sebagai negatif ($-$), sehingga $v_A = +60$ dan $v_B = -40$.',
        'Gunakan definisi kecepatan relatif $v_{B/A} = v_B - v_A$ dan perhatikan tanda arahnya!'
      ],
      en: [
        'Take east as positive ($+$) and west as negative ($-$), so $v_A = +60$ and $v_B = -40$.',
        'Apply $v_{B/A} = v_B - v_A$ and note both magnitude and direction!'
      ]
    },
    'kin-o1': {
      id: [
        'Gerak mendatar ($x$) dan vertikal ($y$) saling bebas! Cari dulu waktu jatuh dari ketinggian $45\\text{ m}$ memakai sumbu-$y$.',
        'Dari $45 = \\tfrac12 (10) t^2$ dapat $t = 3\\text{ s}$, lalu hitung jangkauan mendatar $x = v_{0x} \\cdot t$.'
      ],
      en: [
        'Horizontal and vertical motions are independent! Find the fall time from $h = 45\\text{ m}$ using the vertical axis first.',
        'From $45 = \\tfrac12(10)t^2$ get $t = 3\\text{ s}$, then compute horizontal distance $x = v_{0x}\\,t$.'
      ]
    },
    'kin-o2': {
      id: [
        'Kecepatan perahu terhadap air ($3\\text{ m/s}$) tegak lurus terhadap kecepatan arus ($4\\text{ m/s}$).',
        'Resultan kecepatan terhadap tepi adalah penjumlahan vektor tegak lurus: $v = \\sqrt{3^2 + 4^2}$.'
      ],
      en: [
        'The boat’s velocity relative to water ($3\\text{ m/s}$) is perpendicular to the current ($4\\text{ m/s}$).',
        'The velocity relative to the bank is their perpendicular vector sum: $v = \\sqrt{3^2 + 4^2}$.'
      ]
    },
    'kin-o3': {
      id: [
        'JEBAKAN KLASIK: cek dulu apakah benda BERBALIK ARAH sebelum $5\\text{ s}$! Soal menanyakan JARAK TEMPUH, bukan perpindahan.',
        'Benda berhenti di $t = 12/4 = 3\\text{ s}$ (maju sejauh $\\tfrac12\\times 3\\times 12 = 18\\text{ m}$), lalu mundur selama $2\\text{ s}$ sisa! Jumlahkan kedua panjang lintasan.'
      ],
      en: [
        'CLASSIC TRAP: check whether the object REVERSES direction before $5\\text{ s}$! The question asks for total DISTANCE, not displacement.',
        'It stops at $t = 12/4 = 3\\text{ s}$ (moving forward $18\\text{ m}$), then reverses for the remaining $2\\text{ s}$. Add both path lengths positively!'
      ]
    },
    'kin-o4': {
      id: [
        'Ada dua fase jarak: jarak reaksi (GLB selama $0{,}5\\text{ s}$) + jarak pengereman (GLBB diperlambat hingga $v = 0$).',
        'Hitung $s_1 = 30 \\times 0{,}5 = 15\\text{ m}$ dan $s_2 = \\dfrac{30^2}{2\\times 6}$, lalu jumlahkan $s_1 + s_2$.'
      ],
      en: [
        'Total stopping distance has two parts: reaction distance (constant speed for $0.5\\text{ s}$) + braking distance (decelerating to $0$).',
        'Compute $s_1 = 30 \\times 0.5 = 15\\text{ m}$ and $s_2 = 30^2 / (2\\times 6)$, then add $s_1 + s_2$.'
      ]
    },
    'kin-o5': {
      id: [
        'Tanpa hambatan udara, lintasan naik dan turun simetris: waktu total di udara adalah $2\\times$ waktu mencapai puncak.',
        'Hitung $t_{\\text{puncak}} = v_0 / g = 30 / 10$, lalu kalikan $2$.'
      ],
      en: [
        'Without air drag, ascent and descent are symmetric: total flight time is twice the time to the apex.',
        'Compute $t_{\\text{apex}} = u / g = 30 / 10$, then double it.'
      ]
    },
    'kin-o6': {
      id: [
        'Tinjau gerak Q relatif terhadap P! Karena keduanya mengalami percepatan gravitasi $g$ yang SAMA persis, percepatan relatifnya nol!',
        'Artinya jarak pisah Q dan P bertambah dengan laju tetap $\\Delta v = 5\\text{ m/s}$: cukup hitung $\\Delta y = 5 \\cdot t$.'
      ],
      en: [
        'View ball Q relative to ball P! Both share the exact same gravity $g$, so their relative acceleration is zero!',
        'Thus their separation grows at constant relative speed $5\\text{ m/s}$: simply compute $\\Delta y = 5\\,t$.'
      ]
    },
    'kin-tt1': {
      id: [
        'JANGAN hitung deret tak hingga tiap kali lalat memantul! Tanya hal yang jauh lebih sederhana: berapa LAMA lalat terbang?',
        'Kereta bertemu dalam waktu $t = \\dfrac{100}{50 + 50} = 1\\text{ jam}$. Selama $1\\text{ jam}$ itu lalat terus terbang dengan kelajuan tetapnya!'
      ],
      en: [
        'Do NOT sum an infinite bounce series! Ask a simpler question: how LONG does the fly stay in the air?',
        'The trains meet in $t = 100 / (50 + 50) = 1\\text{ h}$. Multiply the fly’s constant speed by that $1\\text{ h}$!'
      ]
    },
    'kin-tt2': {
      id: [
        'Pisahkan gerak sumbu-$x$ dan sumbu-$y$. Apakah kecepatan mendatar $v_x$ memengaruhi tarikan gravitasi ke bawah?',
        'Kedua bola sama-sama memiliki $v_{0y} = 0$, jatuh dari ketinggian $h$ sama, dengan percepatan ke bawah $g$ sama!'
      ],
      en: [
        'Separate horizontal ($x$) and vertical ($y$) motion. Does horizontal velocity $v_x$ alter downward gravity?',
        'Both balls start with $v_{0y} = 0$, drop through the same height $h$, under the exact same $g$!'
      ]
    },
    'kin-tt3': {
      id: [
        'Pindah ke kerangka acuan AIR SUNGAI! Dalam kerangka air yang mengalir, botol hanyut itu DIAM tak bergerak.',
        'Jika perahu menjauhi botol yang diam selama $1\\text{ jam}$ lalu berbalik dengan laju mesin yang sama, berapa lama perjalanan pulangnya?'
      ],
      en: [
        'Switch to the RIVER WATER’S reference frame! Relative to the water, the drifting bottle is completely stationary.',
        'If the boat moves away from a stationary bottle for $1\\text{ h}$ and returns at the same water-relative speed, how long does the return take?'
      ]
    },
    'kin-tt4': {
      id: [
        'Jebakan klasik: kelajuan rata-rata BUKAN $(60+30)/2 = 45$ karena kamu menghabiskan waktu DUA KALI lebih lama saat melaju pelan ($30\\text{ km/jam}$)!',
        'Misalkan jarak satu arah $60\\text{ km}$: berangkat $1\\text{ jam}$, pulang $2\\text{ jam}$. Bagi jarak total ($120\\text{ km}$) dengan waktu total ($3\\text{ jam}$).'
      ],
      en: [
        'Classic trap: average speed is NOT $(60+30)/2 = 45$ because you spend TWICE as much time traveling at $30\\text{ km/h}$!',
        'Pick a convenient one-way distance of $60\\text{ km}$: $1\\text{ h}$ out, $2\\text{ h}$ back. Divide total distance ($120\\text{ km}$) by total time ($3\\text{ h}$).'
      ]
    },
    'kin-tt5': {
      id: [
        'Bandingkan seberapa jauh peluru dan monyet sama-sama “jatuh” di bawah garis lurus bidikan akibat gravitasi setelah waktu $t$.',
        'Keduanya menyimpang turun persis sebesar $\\tfrac12 g t^2$ dari garis bidikan pada saat yang sama!'
      ],
      en: [
        'Compare how far both the dart and the monkey fall below the straight line of aim after time $t$.',
        'Both drop downward by the exact same distance $\\tfrac12 g t^2$ from the aim line simultaneously!'
      ]
    },

    // --- BAB 02: DINAMIKA NEWTON ---
    'din-m1': {
      id: [
        'Perhatikan frasa kunci: “kecepatan tetap” ($a = 0$). Ingat Hukum I Newton!',
        'Jika percepatan $a = 0$, maka $\\sum F = m\\,a = 0$ — tidak perlu gaya dorong untuk mempertahankan gerak lurus beraturan.'
      ],
      en: [
        'Spot the key phrase: “constant velocity” ($a = 0$). Recall Newton’s First Law!',
        'Zero acceleration means $\\sum F = ma = 0$ — no net force is needed to maintain uniform motion.'
      ]
    },
    'din-m2': {
      id: [
        'Lantai licin berarti gaya gesek nol, sehingga satu-satunya gaya mendatar adalah $24\\text{ N}$.',
        'Gunakan Hukum II Newton: $a = F / m = 24 / 6$.'
      ],
      en: [
        'A frictionless floor means zero friction, so $24\\text{ N}$ is the sole horizontal net force.',
        'Apply Newton’s Second Law: $a = F / m = 24 / 6$.'
      ]
    },
    'din-m3': {
      id: [
        'Hati-hati membedakan GAYA (Hukum III Newton) dengan PERCEPATAN / dampak kerusakannya ($a = F/m$).',
        'Pasangan aksi–reaksi selalu sama besar dan berlawanan arah, tak peduli seberapa jauh beda massa keduanya!'
      ],
      en: [
        'Separate FORCE (Newton’s Third Law) from ACCELERATION / damage ($a = F/m$).',
        'Action–reaction force pairs are ALWAYS equal in magnitude and opposite in direction, regardless of mass!'
      ]
    },
    'din-m4': {
      id: [
        'SELALU cek batas gaya gesek statis maksimum $f_{s,\\text{maks}} = \\mu_s N$ dulu sebelum memilih $\\mu_s$ atau $\\mu_k$!',
        '$f_{s,\\text{maks}} = 0{,}5 \\times 100 = 50\\text{ N}$. Karena dorongan ($35\\text{ N}$) belum melampaui $50\\text{ N}$, peti diam dan $f_s$ tepat mengimbangi dorongan!'
      ],
      en: [
        'ALWAYS compute the maximum static friction limit $f_{s,\\max} = \\mu_s N$ before picking $\\mu_s$ or $\\mu_k$!',
        '$f_{s,\\max} = 0.5 \\times 100 = 50\\text{ N}$. Since the $35\\text{ N}$ push is below $50\\text{ N}$, the crate stays at rest with $f_s = F_{\\text{push}}$!'
      ]
    },
    'din-s1': {
      id: [
        'Hati-hati arah percepatan: bergerak TURUN tapi DIPERLAMBAT artinya arah percepatan $a$ mengarah KE ATAS!',
        'Karena $a$ ke atas, tulis $N - mg = ma \\implies N = m(g + a)$.'
      ],
      en: [
        'Watch the acceleration direction carefully: moving DOWN while SLOWING DOWN means acceleration $a$ points UPWARD!',
        'With upward $a$, Newton’s 2nd Law gives $N - mg = ma \\implies N = m(g + a)$.'
      ]
    },
    'din-s2': {
      id: [
        'Hanya komponen mendatar $F_x$ yang menarik balok sepanjang lantai; komponen vertikal $F_y$ mengurangi gaya normal (bukan mempercepat ke kanan).',
        'Hitung $F_x = F\\cos 37^\\circ = 20 \\times 0{,}8 = 16\\text{ N}$, lalu bagi dengan massa $m = 5\\text{ kg}$.'
      ],
      en: [
        'Only the horizontal component $F_x$ accelerates the block along the smooth floor.',
        'Compute $F_x = F\\cos 37^\\circ = 20 \\times 0.8 = 16\\text{ N}$, then divide by $m = 5\\text{ kg}$.'
      ]
    },
    'din-s3': {
      id: [
        'Pada bidang miring, tarikan ke bawah sejajar bidang adalah $mg\\sin\\theta$ dan gaya normal $N = mg\\cos\\theta$.',
        'Dari $mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma$, massa $m$ saling coret: hitung $a = g(\\sin 37^\\circ - \\mu_k \\cos 37^\\circ)$!'
      ],
      en: [
        'Along an incline, the downslope pull is $mg\\sin\\theta$ and normal force is $N = mg\\cos\\theta$.',
        'Mass cancels in $mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma$, leaving $a = g(\\sin 37^\\circ - \\mu_k\\cos 37^\\circ)$!'
      ]
    },
    'din-s4': {
      id: [
        'Cari dulu percepatan sistem gabungan ($m_A + m_B$) dengan mendorong keduanya sebagai satu kesatuan.',
        '$a = 15 / (2 + 3) = 3\\text{ m/s}^2$. Lalu isolasi balok $B$ saja: gaya kontak $F_{AB}$ adalah satu-satunya gaya mendatar pada $B$, jadi $F_{AB} = m_B a$.'
      ],
      en: [
        'First find the common acceleration of the combined system $(m_A + m_B)$.',
        '$a = 15 / (2 + 3) = 3\\text{ m/s}^2$. Now isolate block $B$ alone: contact force $F_{AB} = m_B a$.'
      ]
    },
    'din-x1': {
      id: [
        'Tinjau sistem tali–balok: gaya penggeraknya adalah berat $m_2 g$, sedangkan penghambatnya adalah gesek kinetis $f_k = \\mu_k m_1 g$ di atas meja.',
        'Hitung $a = \\dfrac{m_2 g - \\mu_k m_1 g}{m_1 + m_2}$ (dan jika ditanya $T$, pakai $m_2 g - T = m_2 a$).'
      ],
      en: [
        'Treat both blocks as a connected system: $m_2 g$ pulls forward while kinetic friction $f_k = \\mu_k m_1 g$ opposes on the table.',
        'Compute $a = (m_2 g - \\mu_k m_1 g)/(m_1 + m_2)$ (and $T = m_2(g - a)$ if asked for tension).'
      ]
    },
    'din-x2': {
      id: [
        'Gambar Diagram Benda Bebas bandul: hanya ada tegangan tali $T$ (miring sudut $\\theta$) dan berat $mg$ (ke bawah).',
        'Vertikal: $T\\cos\\theta = mg$. Horizontal: $T\\sin\\theta = m a_0$. Bagi kedua persamaan untuk mengeliminasi $T$ dan $m$!'
      ],
      en: [
        'Draw the bob’s FBD: only angled tension $T$ and downward weight $mg$ act on it.',
        'Vertical: $T\\cos\\theta = mg$. Horizontal: $T\\sin\\theta = ma_0$. Divide the two equations to eliminate $T$ and $m$!'
      ]
    },
    'din-x3': {
      id: [
        'Balok atas $m$ hanya bisa ikut dipercepat berkat gaya gesek statis dari balok bawah $M$!',
        'Percepatan maksimum balok atas adalah $a_{\\text{maks}} = \\mu_s g$. Agar keduanya melaju bersama, gaya dorong maksimum $F_{\\text{maks}} = (m + M)\\,a_{\\text{maks}}$.'
      ],
      en: [
        'The top block $m$ can only accelerate because of static friction from the bottom block $M$!',
        'Its maximum acceleration is $a_{\\max} = \\mu_s g$. Thus the maximum force moving both together is $F_{\\max} = (m + M)\\,a_{\\max}$.'
      ]
    },
    'din-x4': {
      id: [
        'Pada dinding vertikal, gaya tekan mendatar $F$ menjadi gaya normal ($N = F$), sedangkan gesek statis mengarah ke ATAS menahan berat $mg$!',
        'Syarat buku tidak jatuh: $f_{s,\\text{maks}} \\ge mg \\implies \\mu_s F \\ge mg \\implies F_{\\min} = mg / \\mu_s$.'
      ],
      en: [
        'Against a vertical wall, your horizontal push IS the normal force ($N = F$), while static friction points UP to hold $mg$!',
        'No-slip condition: $\\mu_s F \\ge mg \\implies F_{\\min} = mg / \\mu_s$.'
      ]
    },
    'din-o1': {
      id: [
        'Di kerangka baji (atau dari tanah), balok licin punya gaya normal $N$ miring dan berat $mg$ ke bawah — sama persis matematisnya dengan bandul dalam kereta!',
        'Dari $N\\cos\\theta = mg$ dan $N\\sin\\theta = m a_0$, bagi kedua persamaan untuk memperoleh $a_0$ dalam $g$ dan $\\theta$.'
      ],
      en: [
        'On the smooth wedge, only tilted normal force $N$ and downward $mg$ act on the block (mathematically identical to the pendulum in a train!).',
        'From $N\\cos\\theta = mg$ and $N\\sin\\theta = m a_0$, divide the equations to express $a_0$ in terms of $g$ and $\\theta$.'
      ]
    },
    'din-o2': {
      id: [
        'Perhatikan KENDALA TALI pada katrol bergerak: jika beban di katrol bergerak turun sejauh $y$, tali di sisi kiri tertarik naik sejauh $2y$ ($a_1 = 2a_2$)!',
        'Selain itu, tegangan yang menahan beban $m_2$ pada katrol bergerak ringan adalah $2T$. Susun Hukum II Newton untuk $m_1$ dan $m_2$ lalu eliminasi $T$.'
      ],
      en: [
        'Use the STRING CONSTRAINT on the movable pulley: when $m_2$ drops by $y$, $m_1$ rises by $2y$, so $a_1 = 2a_2$!',
        'Also, two rope segments pull up on the massless movable pulley ($2T$). Write Newton’s 2nd Law for each mass and eliminate $T$.'
      ]
    },
    'din-o3': {
      id: [
        'Seluruh rantai bermassa $M$ bergerak bersama dengan satu percepatan $a$, tapi gaya penggerak gravitasi HANYA datang dari bagian sepanjang $x_0$ yang menggantung!',
        'Massa yang menggantung adalah $m_{\\text{gantung}} = (x_0 / L)\\,M$. Substitusikan ke $a = F_{\\text{total}} / M_{\\text{total}}$.'
      ],
      en: [
        'The entire chain of mass $M$ accelerates together, yet only the hanging segment of length $x_0$ supplies the downward gravitational pull!',
        'Hanging mass is $(x_0 / L)M$. Divide the hanging weight by total mass $M$ to get the initial acceleration.'
      ]
    },
    'din-o4': {
      id: [
        'Menarik tali miring ke atas dengan sudut $\\theta$ mengurangi gaya normal ($N = mg - F\\sin\\theta$) sehingga gesek ikut mengecil!',
        'Dari $F\\cos\\theta = \\mu(mg - F\\sin\\theta) \\implies F = \\dfrac{\\mu mg}{\\cos\\theta + \\mu\\sin\\theta}$. Nilai maksimum penyebut terjadi saat $\\tan\\theta = \\mu$!'
      ],
      en: [
        'Pulling upward at angle $\\theta$ reduces normal force ($N = mg - F\\sin\\theta$), which lowers friction!',
        'From $F = \\dfrac{\\mu mg}{\\cos\\theta + \\mu\\sin\\theta}$, maximizing the denominator via calculus or auxiliary angle gives $\\tan\\theta = \\mu$!'
      ]
    },
    'din-tt1': {
      id: [
        'Kesalahan kuda terletak pada mencampur gaya yang bekerja pada DUA BENDA BERBEDA!',
        'Gerak gerobak hanya ditentukan oleh gaya pada gerobak (tarikan kuda vs gesek roda), sedangkan kuda bisa maju karena dorongan gesek tanah ke depan pada kakinya!'
      ],
      en: [
        'The horse’s fallacy is adding action and reaction forces that act on TWO DIFFERENT BODIES!',
        'The cart accelerates from forces on the cart alone, while the horse pushes backward on the ground and receives a forward friction force from Earth!'
      ]
    },
    'din-tt2': {
      id: [
        'Bandingkan tarikan PELAN (hampir setimbang, benang atas menahan berat bola + tarikanmu) vs sentakan CEPAT (inersia bola besar!).',
        'Saat disentak mendadak, inersia bola besi membuatnya hampir tak sempat bergerak turun sehingga tegangan langsung melonjak di benang bawah terlebih dulu!'
      ],
      en: [
        'Contrast a SLOW pull (near equilibrium: top string holds weight + pull) vs a SUDDEN jerk (the heavy ball’s inertia!).',
        'During a sudden jerk, inertia resists moving the heavy sphere immediately, concentrating the snapping tension in the bottom string!'
      ]
    },
    'din-tt3': {
      id: [
        'Karena kotak TERTUTUP RAPAT, tinjau seluruh kotak + udara + burung sebagai satu sistem tertutup!',
        'Agar burung bisa melayang diam di udara, kepakan sayapnya harus mendorong udara ke bawah dengan gaya rata-rata persis sama dengan beratnya $mg$, yang diteruskan udara ke dasar kotak!'
      ],
      en: [
        'Because the box is AIRTIGHT, treat the box + air + bird together as one closed system!',
        'To hover steadily, the bird’s wings must push air downward with an average force equal to its weight $mg$, which presses right onto the box floor!'
      ]
    },
    'try-1': {
      id: [
        'Skala Utama dibaca tepat di kiri angka $0$ nonius ($3{,}4\\text{ cm}$), lalu tambahkan garis nonius yang berimpit ($7 \\times 0{,}01\\text{ cm}$).',
        'Ketidakpastian tunggal jangka sorong adalah $\\tfrac12 \\text{NST} = 0{,}005\\text{ cm}$ (3 desimal); samakan jumlah desimal nilai pusat dengannya!'
      ],
      en: [
        'Read the main scale left of Vernier zero ($3.4\\text{ cm}$), then add the aligned Vernier division ($7 \\times 0.01\\text{ cm}$).',
        'Single-reading uncertainty is $\\tfrac12\\text{ resolution} = 0.005\\text{ cm}$ (3 d.p.); match the central value’s decimal places to it!'
      ]
    },
    'try-2': {
      id: [
        'Jangan lupa garis bawah $0{,}5\\text{ mm}$ sesudah $4\\text{ mm}$: skala utama terbaca $4{,}5\\text{ mm}$ sebelum ditambah skala putar $28 \\times 0{,}01\\text{ mm}$.',
        'Koreksi galat nol sistematis menggunakan $x_{\\text{sebenarnya}} = x_{\\text{terbaca}} - x_0$ (kurangkan $+0{,}03\\text{ mm}$).'
      ],
      en: [
        'Include the lower $0.5\\text{ mm}$ mark past $4\\text{ mm}$: sleeve reads $4.5\\text{ mm}$ before adding thimble $28 \\times 0.01\\text{ mm}$.',
        'Correct systematic zero error via $x_{\\text{true}} = x_{\\text{read}} - x_0$ (subtract $+0.03\\text{ mm}$).'
      ]
    },
    'try-3': {
      id: [
        'Bedakan <em>presisi</em> (seberapa rapat data berulang satu sama lain) dengan <em>akurasi</em> (seberapa dekat rata-rata ke nilai sebenarnya).',
        'Keterlambatan tetap $+0{,}20\\text{ s}$ adalah galat sistematis: sebaran datanya sempit (presisi tinggi), tetapi bergeser dari $2{,}00\\text{ s}$ (akurasi rendah).'
      ],
      en: [
        'Separate <em>precision</em> (tight cluster of repeats) from <em>accuracy</em> (closeness to the true value).',
        'A constant $+0.20\\text{ s}$ lag is systematic error: narrow spread (high precision) yet shifted away from $2.00\\text{ s}$ (low accuracy).'
      ]
    },
    'try-4': {
      id: [
        'Pada perkalian/pembagian berpangkat $Q = k A^m B^n$, ketidakpastian persentase dijumlahkan dengan mengalikan masing-masing eksponennya.',
        'Karena $g = 4\\pi^2 L \\cdot T^{-2}$, maka $\\dfrac{\\Delta g}{g} = \\dfrac{\\Delta L}{L} + 2\\,\\dfrac{\\Delta T}{T}$ (tanda mutlak pada pangkat!).'
      ],
      en: [
        'For power products $Q = k A^m B^n$, add percentage uncertainties weighted by the magnitude of each exponent.',
        'Since $g = 4\\pi^2 L \\cdot T^{-2}$, use $\\dfrac{\\Delta g}{g} = \\dfrac{\\Delta L}{L} + 2\\,\\dfrac{\\Delta T}{T}$ (take absolute values of exponents!).'
      ]
    },
    'try-5': {
      id: [
        'Pada grafik $v$&ndash;$t$, perpindahan adalah luas bertanda (bisa positif dan negatif), sedangkan jarak tempuh adalah jumlah luas mutlak.',
        'Tentukan kapan $v = 0$ ($t = 2\\text{ s}$), lalu hitung luas segitiga atas ($0\\text{–}2\\text{ s}$) dan segitiga bawah ($2\\text{–}4\\text{ s}$).'
      ],
      en: [
        'On a $v$&ndash;$t$ graph, displacement is signed area while distance is the sum of absolute areas.',
        'Find where $v = 0$ ($t = 2\\text{ s}$), then compute the positive triangle ($0\\text{–}2\\text{ s}$) and negative triangle ($2\\text{–}4\\text{ s}$).'
      ]
    },
    'try-6': {
      id: [
        'Pisahkan gerak parabola menjadi sumbu-$x$ (GLB, $v_x$ konstan) dan sumbu-$y$ (GLBB ke bawah, $a_y = -g$).',
        'Di titik puncak hanya $v_y$ yang nol, sementara $v_x$ tetap tidak nol dan gravitasi tetap menarik benda ke bawah dengan percepatan $g$.'
      ],
      en: [
        'Split projectile motion into horizontal ($v_x$ constant) and vertical ($a_y = -g$ downward).',
        'At the apex only $v_y = 0$; $v_x$ stays non-zero and gravity still accelerates the ball downward at $g$.'
      ]
    },
    'try-7': {
      id: [
        'Apa arti fisis “kecepatan konstan” menurut Hukum I dan II Newton ($\\Sigma F = ma$)?',
        'Kecepatan konstan berarti $a = 0 \\implies \\Sigma F = 0$, sehingga gaya hambat udara ke atas harus tepat menyamai gaya berat ke bawah.'
      ],
      en: [
        'What does “constant velocity” tell you via Newton’s 1st & 2nd Laws ($\\Sigma F = ma$)?',
        'Constant velocity means $a = 0 \\implies \\Sigma F = 0$, so upward air drag exactly balances downward weight.'
      ]
    },
    'try-8': {
      id: [
        'Tuliskan syarat balok tepat mulai meluncur di bidang miring: komponen berat sejajar bidang tepat menyamai gaya gesek statis maksimum.',
        'Dari $mg\\sin\\theta_c = \\mu_s mg\\cos\\theta_c$, lihat apakah massa $m$ masih muncul setelah kedua ruas disederhanakan!'
      ],
      en: [
        'Write the onset-of-slipping condition on an incline: down-slope gravity balances maximum static friction.',
        'From $mg\\sin\\theta_c = \\mu_s mg\\cos\\theta_c$, check whether mass $m$ survives after simplifying both sides!'
      ]
    }
  };

  // Petunjuk bertahap untuk 3 kotak latihan terstruktur Cambridge Paper 2
  window.KA_P2_HINTS = {
    fundamental: {
      id: [
        '<strong>Langkah 1 (Command Words):</strong> Untuk <em>State</em> (a), bedakan cara menekan galat acak (pengulangan & rata-rata) vs galat sistematis (cek <em>zero error</em>). Untuk (b), ketidakpastian persentase adalah $(\\Delta d / d)\\times 100\\%$.',
        '<strong>Langkah 2 (Rambat Galat & s.f.):</strong> Karena $A = \\tfrac14 \\pi d^2 \\propto d^2$, maka $\\dfrac{\\Delta A}{A} = 2\\,\\dfrac{\\Delta d}{d}$. Bulatkan $\\Delta A$ ke 1 angka penting terlebih dahulu, lalu seragamkan desimal nilai $A$.'
      ],
      en: [
        '<strong>Step 1 (Command Words):</strong> For <em>State</em> (a), separate reducing random error (repeat & average) from eliminating systematic error (check zero error). For (b), percentage uncertainty is $(\\Delta d / d)\\times 100\\%$.',
        '<strong>Step 2 (Propagation & s.f.):</strong> Since $A = \\tfrac14 \\pi d^2 \\propto d^2$, apply $\\dfrac{\\Delta A}{A} = 2\\,\\dfrac{\\Delta d}{d}$. Round $\\Delta A$ to 1 s.f. first, then match $A$ to the same decimal place.'
      ]
    },
    kinematika: {
      id: [
        '<strong>Langkah 1 (Pisah Sumbu):</strong> Peluncuran mendatar berarti $u_y = 0$ dan $u_x = v_0$. Gunakan sumbu vertikal ($s_y = \\tfrac12 g t^2$) terlebih dahulu untuk mencari waktu jatuh $t$.',
        '<strong>Langkah 2 (Kelajuan Akhir & Drag):</strong> Jarak mendatar $x = u_x t$; kecepatan akhir adalah resultan vektor $v = \\sqrt{v_x^2 + v_y^2}$ (bukan dijumlah biasa!). Dengan hambatan udara, komponen $v_x$ terus berkurang.'
      ],
      en: [
        '<strong>Step 1 (Resolve Axes):</strong> Horizontal launch means $u_y = 0$ and $u_x = v_0$. Use the vertical axis ($s_y = \\tfrac12 g t^2$) first to obtain flight time $t$.',
        '<strong>Step 2 (Resultant Speed & Drag):</strong> Range is $x = u_x t$; impact speed is the vector resultant $v = \\sqrt{v_x^2 + v_y^2}$. With air drag, $v_x$ decreases continuously throughout flight.'
      ]
    },
    dinamika: {
      id: [
        '<strong>Langkah 1 (Definisi & Berat):</strong> Untuk <em>Define/State</em> (a), sebutkan definisi baku momentum $p = mv$ dan Hukum II sebagai <em>laju perubahan momentum</em>. Untuk (b), hitung $W = mg$ dulu memakai $g = 9{,}81\\text{ m/s}^2$.',
        '<strong>Langkah 2 (Resultan & Terminal):</strong> Arah percepatan ke bawah, jadi $W - F_{\\text{drag}} = ma$ (bulatkan ke 3 s.f.). Untuk (c), jelaskan rantai sebab-akibat: laju naik $\\to$ $F_{\\text{drag}}$ naik $\\to$ $\\sum F = 0$ $\\to$ $a = 0$.'
      ],
      en: [
        '<strong>Step 1 (Definitions & Weight):</strong> For <em>Define/State</em> (a), state $p = mv$ and Newton’s 2nd Law as the <em>rate of change of momentum</em>. For (b), find $W = mg$ first with $g = 9.81\\text{ m/s}^2$.',
        '<strong>Step 2 (Net Force & Terminal Speed):</strong> Downward acceleration gives $W - F_{\\text{drag}} = ma$ (3 s.f.). For (c), trace the causal chain: speed rises $\\to$ drag rises $\\to$ $\\sum F = 0$ $\\to$ $a = 0$.'
      ]
    }
  };
})();
