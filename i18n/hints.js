// ==========================================================================
// KHUSNI ACADEMY — i18n/hints.js
// Petunjuk bertahap (Petunjuk 1: Konsep Kunci -> Petunjuk 2: Langkah Awal)
// dalam Bahasa Indonesia & Inggris untuk seluruh 181 soal bab + 8 bonus Tryout
// + 1 pemanasan beranda & 9 soal terstruktur Cambridge Paper 2.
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

    // --- BAB 00: PENGUKURAN, KETIDAKPASTIAN & DIMENSI ---
    'fnd-m1': {
      id: [
        'Hafalkan 7 besaran pokok SI (panjang, massa, waktu, suhu, kuat arus listrik, intensitas cahaya, jumlah zat).',
        'Eliminasi pilihan yang mengandung besaran turunan seperti kecepatan, gaya, atau energi!'
      ],
      en: [
        'Recall the 7 SI base quantities (length, mass, time, temperature, electric current, luminous intensity, amount of substance).',
        'Eliminate any choice containing a derived quantity like velocity, force, or energy!'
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
        'Nol di depan angka bukan nol ($0{,}0\\dots$) HANYA penunjuk posisi koma (bukan angka penting), sedangkan nol apit dan nol di akhir desimal adalah angka penting.',
        'Ubah $0{,}04050$ ke notasi ilmiah: $4{,}050 \\times 10^{-2}$ — sekarang hitung jumlah digit di depannya!'
      ],
      en: [
        'Leading zeros ($0.0\\dots$) are merely placeholders (not significant), while captive zeros and trailing zeros after a decimal point ARE significant.',
        'Write $0.04050$ in scientific notation: $4.050 \\times 10^{-2}$ — now count the digits!'
      ]
    },
    'fnd-m4': {
      id: [
        'Untuk pengukuran tunggal dengan alat ukur skala analog, ketidakpastian baku adalah setengah dari Nilai Skala Terkecil ($\\text{NST}$).',
        'Hitung $\\Delta x = \\tfrac12 \\times 0{,}01\\text{ mm}$.'
      ],
      en: [
        'For a single analog-scale reading, standard uncertainty is half the smallest scale division (resolution).',
        'Compute $\\Delta x = \\tfrac12 \\times 0.01\\text{ mm}$.'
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
        'Jebakan klasik rambat galat! Meskipun dua panjang DIKURANGKAN ($L_1 - L_2$), ketidakpastian tidak pernah saling mengurangi!',
        'Hitung nilai pusat $20{,}0 - 12{,}0 = 8{,}0\\text{ cm}$, lalu JUMLAHKAN ketidakpastian mutlaknya: $0{,}2 + 0{,}1$.'
      ],
      en: [
        'Classic uncertainty trap! Even when subtracting two lengths ($L_1 - L_2$), uncertainties NEVER subtract!',
        'Subtract central values ($20.0 - 12.0 = 8.0\\text{ cm}$), then ADD the absolute uncertainties: $0.2 + 0.1$.'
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
        'Pada besaran berpangkat $Q = s^n$, ketidakpastian persentase dikalikan dengan eksponen $n$ (bukan dipangkatkan!).',
        'Karena $V = s^3$, maka $\\dfrac{\\Delta V}{V} = 3 \\times \\dfrac{\\Delta s}{s} = 3 \\times 2\\%$.'
      ],
      en: [
        'For a power law $Q = s^n$, multiply the percentage uncertainty by the exponent $n$ (do not raise the percentage to a power!).',
        'Since $V = s^3$, compute $\\dfrac{\\Delta V}{V} = 3 \\times 2\\%$.'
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
        'Hitung bacaan mentah dulu: Skala Utama ($2{,}3\\text{ cm}$) + Nonius ($6 \\times 0{,}01\\text{ cm}$), baru koreksi <em>zero error</em>.',
        'Aturan baku koreksi galat nol: $d_{\\text{sejati}} = d_{\\text{terbaca}} - x_0 = 2{,}36 - (+0{,}03)$.'
      ],
      en: [
        'Compute the raw reading first: Main scale ($2.3\\text{ cm}$) + Vernier ($6 \\times 0.01\\text{ cm}$), then apply zero-error correction.',
        'Standard zero-error rule: $d_{\\text{true}} = d_{\\text{read}} - x_0 = 2.36 - (+0.03)$.'
      ]
    },
    'fnd-x4': {
      id: [
        'Mulailah SELALU dari membulatkan ketidakpastian $\\Delta g$ ke $1$ angka penting dahulu ($0{,}241 \\to 0{,}2$).',
        'Setelah tahu $\\Delta g$ punya $1$ tempat desimal, samakan jumlah desimal nilai pusat $g = 9{,}836$ menjadi $1$ tempat desimal!'
      ],
      en: [
        'ALWAYS round the uncertainty $\\Delta g$ to 1 significant figure first ($0.241 \\to 0.2$).',
        'Once $\\Delta g$ is rounded to 1 decimal place, match the central value $g = 9.836$ to the exact same decimal place!'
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
        'Volume minyak tidak berubah saat menyebar menjadi lapisan tipis: $V = \\text{Luas } A \\times \\text{tebal } d$.',
        'Samakan satuannya ke SI: $A = V / d = 10^{-6}\\text{ m}^3 / 10^{-9}\\text{ m} = 10^{3}\\text{ m}^2$!'
      ],
      en: [
        'Oil volume is conserved as it spreads into a monolayer: $V = \\text{Area } A \\times \\text{thickness } d$.',
        'Divide in SI units: $A = V / d = 10^{-6}\\text{ m}^3 / 10^{-9}\\text{ m} = 10^{3}\\text{ m}^2$!'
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

    // --- TOPIK X: ENERGI TERBARUKAN & PEMANASAN GLOBAL (19 soal) ---
    'ikl-m1': {
      id: ['Energi terbarukan pulih secara alami dalam skala waktu manusia — singkirkan pilihan yang memuat bahan bakar fosil (batu bara, minyak, gas alam) atau uranium!', 'Cek pilihan yang seluruhnya berisi surya, angin, panas bumi, atau air (PLTA).'],
      en: ['Renewable energy replenishes naturally on human timescales — eliminate any choice containing fossil fuels (coal, oil, gas) or uranium!', 'Pick the option listing exclusively solar, wind, geothermal, and hydroelectric power.']
    },
    'ikl-m2': {
      id: ['Hati-hati! Angka $1300\\text{ MJ}$ adalah energi yang TERBUANG, bukan energi berguna!', 'Hitung dulu energi listrik berguna $E_{\\text{out}} = 2000 - 1300 = 700\\text{ MJ}$, lalu bagi dengan $2000\\text{ MJ}$ dan kalikan $100\\%$.'],
      en: ['Careful! $1300\\text{ MJ}$ is the WASTED heat, not the useful electrical output!', 'Find useful energy $E_{\\text{out}} = 2000 - 1300 = 700\\text{ MJ}$, then divide by $2000\\text{ MJ}$ and multiply by $100\\%$.']
    },
    'ikl-m3': {
      id: ['Gas penyusun terbesar udara ($\\text{N}_2$ dan $\\text{O}_2$) adalah molekul diatomik simetris yang TIDAK menyerap inframerah Bumi.', 'Cari kelompok gas poliatomik penyerap IR utama: uap air, karbon dioksida, dan metana!'],
      en: ['The most abundant air gases ($\\text{N}_2$ and $\\text{O}_2$) are symmetric diatomic molecules that do NOT absorb Earth’s infrared.', 'Select the polyatomic IR absorbers: water vapor, carbon dioxide, and methane!']
    },
    'ikl-m4': {
      id: ['Ingat tiga pengecualian sumber energi yang TIDAK berasal dari Matahari: nuklir, pasang surut (gravitasi Bulan), dan panas bumi!', 'Manakah dari keempat pilihan yang memanfaatkan panas peluruhan radioaktif di dalam kerak/mantel Bumi?'],
      en: ['Recall the three energy sources NOT derived from the Sun: nuclear, tidal (Moon’s gravity), and geothermal!', 'Which option taps heat from radioactive decay deep inside Earth’s crust and mantle?']
    },
    'ikl-s1': {
      id: ['Gunakan rumus daya panel surya $P_{\\text{out}} = \\eta I A$ dengan efisiensi dalam desimal ($\\eta = 0{,}20$).', 'Kalikan $0{,}20 \\times 900\\text{ W/m}^2 \\times 10\\text{ m}^2$.'],
      en: ['Apply solar PV power $P_{\\text{out}} = \\eta I A$ with efficiency as a decimal ($\\eta = 0.20$).', 'Multiply $0.20 \\times 900\\text{ W/m}^2 \\times 10\\text{ m}^2$.']
    },
    'ikl-s2': {
      id: ['Daya gravitasi air jatuh adalah $P_{\\text{in}} = \\rho Q g h$, lalu kalikan efisiensi turbin $\\eta = 0{,}80$.', 'Substitusikan $0{,}80 \\times 1000 \\times 0{,}5 \\times 10 \\times 20$ lalu ubah Watt ke $\\text{kW}$ ($\\div 1000$).'],
      en: ['Gravitational power of falling water is $P_{\\text{in}} = \\rho Q g h$, then multiply by turbine efficiency $\\eta = 0.80$.', 'Compute $0.80 \\times 1000 \\times 0.5 \\times 10 \\times 20$ and convert Watts to $\\text{kW}$.']
    },
    'ikl-s3': {
      id: ['Lihat ketergantungan daya turbin angin terhadap kecepatan $v$: laju massa $\\propto v$ DAN energi kinetik per massa $\\propto v^2$!', 'Gabungannya adalah hukum pangkat tiga $P \\propto v^3$. Jika $v$ menjadi $2v$, hitung $2^3$!'],
      en: ['Check how wind power depends on wind speed $v$: mass flow rate $\\propto v$ AND kinetic energy per kg $\\propto v^2$!', 'Together that gives the cubic law $P \\propto v^3$. Doubling $v$ multiplies power by $2^3$!']
    },
    'ikl-s4': {
      id: ['Bandingkan daya pantul (albedo $\\alpha$) es/salju putih yang amat terang dengan permukaan air laut yang gelap!', 'Saat es putih digantikan laut gelap, lebih sedikit cahaya yang dipantulkan ($\\alpha$ turun) sehingga lebih banyak panas Matahari terserap!'],
      en: ['Compare the reflectivity (albedo $\\alpha$) of bright white sea ice against dark open ocean water!', 'Replacing white ice with dark ocean reflects less sunlight (lower $\\alpha$), so the ocean absorbs MORE heat!']
    },
    'ikl-x1': {
      id: ['Luas cakram sapuan baling-baling adalah $A = \\pi R^2$, sehingga daya turbin angin memenuhi $P \\propto R^2 v^3$!', 'Kalikan faktor jari-jari ($2^2 = 4$) dengan faktor kelajuan angin ($2^3 = 8$).'],
      en: ['The rotor swept area is $A = \\pi R^2$, so wind turbine power scales as $P \\propto R^2 v^3$!', 'Multiply the radius factor ($2^2 = 4$) by the wind-speed factor ($2^3 = 8$).']
    },
    'ikl-x2': {
      id: ['Cari dulu daya listrik rata-rata yang harus diproduksi selama $5\\text{ jam}$ puncak: $P = E / t = 12\\text{ kWh} / 5\\text{ jam} = 2{,}4\\text{ kW}$.', 'Ubah ke Watt ($2400\\text{ W}$), lalu selesaikan $A = \\dfrac{P}{\\eta I} = \\dfrac{2400}{0{,}20 \\times 1000}$.'],
      en: ['First find the required electrical power during the $5$ peak hours: $P = 12\\text{ kWh} / 5\\text{ h} = 2.4\\text{ kW}$.', 'Convert to Watts ($2400\\text{ W}$) and solve $A = P / (\\eta I) = 2400 / (0.20 \\times 1000)$.']
    },
    'ikl-x3': {
      id: ['Bumi mencegat cahaya lewat penampang cakram $\\pi R^2$, tetapi menyebarkannya ke seluruh luas permukaan bola $4\\pi R^2$ — bagi $S_0$ dengan $4$ dulu!', 'Dari $S_0/4 = 340\\text{ W/m}^2$, fraksi yang diserap adalah $(1 - \\alpha) = 0{,}70$: hitung $0{,}70 \\times 340$.'],
      en: ['Earth intercepts sunlight over disk area $\\pi R^2$ but spreads it over spherical surface $4\\pi R^2$ — divide $S_0$ by $4$ first!', 'Of $S_0/4 = 340\\text{ W/m}^2$, the absorbed fraction is $(1 - \\alpha) = 0.70$: compute $0.70 \\times 340$.']
    },
    'ikl-x4': {
      id: ['Hitung total listrik bersih dalam $100\\text{ hari}$: $10\\,000\\text{ kWh/hari} \\times 100 = 1\\,000\\,000\\text{ kWh}$.', 'Kalikan dengan $0{,}90\\text{ kg/kWh}$ lalu ubah kilogram ke ton ($1\\text{ ton} = 1000\\text{ kg}$).'],
      en: ['Compute total clean electricity over $100\\text{ days}$: $10\\,000 \\times 100 = 1\\,000\\,000\\text{ kWh}$.', 'Multiply by $0.90\\text{ kg/kWh}$ and convert kilograms to metric tonnes ($\\div 1000$).']
    },
    'ikl-o1': {
      id: ['Fluks radiasi bintang menyebar ke permukaan bola berjari-jari $d$, sehingga $S \\propto 1/d^2$. Di kesetimbangan, $\\sigma T^4 \\propto S$.', 'Gabungkan menjadi $T^4 \\propto d^{-2} \\implies T \\propto d^{-1/2}$. Substitusikan rasio jarak $d_2/d_1 = 4$!'],
      en: ['Stellar flux spreads over a sphere of radius $d$, so $S \\propto 1/d^2$. Radiative equilibrium sets $\\sigma T^4 \\propto S$.', 'Combine to get $T^4 \\propto d^{-2} \\implies T \\propto d^{-1/2}$, then plug in $d_2/d_1 = 4$!']
    },
    'ikl-o2': {
      id: ['Tulis dua neraca energi: (1) puncak atmosfer memancarkan $\\sigma T_a^4 = \\sigma T_e^4$ ke angkasa; (2) permukaan Bumi menerima surya ($\\sigma T_e^4$) PLUS pancaran balik atmosfer ($\\sigma T_a^4$)!', 'Total daya masuk di permukaan $= 2\\sigma T_e^4 = \\sigma T_s^4$, sehingga ambil akar pangkat empat dari $2$!'],
      en: ['Write two energy balances: (1) top of atmosphere emits $\\sigma T_a^4 = \\sigma T_e^4$ to space; (2) Earth’s surface receives sunlight ($\\sigma T_e^4$) PLUS downward atmospheric IR ($\\sigma T_a^4$)!', 'Equating $\\sigma T_s^4 = 2\\sigma T_e^4$ gives $T_s / T_e = 2^{1/4}$!']
    },
    'ikl-o3': {
      id: ['Dari Hukum Pergeseran Wien $\\lambda_{\\max} T = \\text{konstan}$, panjang gelombang puncak berbanding TERBALIK dengan suhu mutlak $T$!', 'Hitung rasio $\\dfrac{\\lambda_{\\oplus}}{\\lambda_{\\odot}} = \\dfrac{T_{\\odot}}{T_{\\oplus}} = \\dfrac{5800}{290}$.'],
      en: ['By Wien’s Displacement Law $\\lambda_{\\max} T = \\text{const}$, peak wavelength is INVERSELY proportional to Kelvin temperature $T$!', 'Evaluate $\\dfrac{\\lambda_{\\oplus}}{\\lambda_{\\odot}} = \\dfrac{T_{\\odot}}{T_{\\oplus}} = \\dfrac{5800}{290}$.']
    },
    'ikl-o4': {
      id: ['Bayangkan apa yang terjadi pada udara tepat di belakang baling-baling jika turbin mengambil $100\\%$ energi kinetiknya ($v_{\\text{akhir}} = 0$)!', 'Udara yang berhenti total akan menumpuk dan menyumbat aliran angin baru — kekekalan massa (kontinuitas) membatasi ekstraksi optimal di $16/27 \\approx 59{,}3\\%$!'],
      en: ['Picture what happens to air right behind the blades if a turbine extracted $100\\%$ of its kinetic energy ($v_{\\text{out}} = 0$)!', 'Stopped air piles up and blocks fresh wind from entering — mass continuity caps extraction at $16/27 \\approx 59.3\\%$!']
    },
    'ikl-tt1': {
      id: ['Gunakan Hukum Archimedes untuk es laut yang sudah terapung di samudra vs gletser yang duduk di atas benua daratan!', 'Es laut terapung sudah mendesak air seberat massanya sendiri, sedangkan es DARATAN menambahkan massa air baru ke laut (+ pemuaian termal air laut yang menghangat)!'],
      en: ['Apply Archimedes’ principle to floating sea ice vs continental glaciers resting on land!', 'Floating sea ice already displaces its weight in water, whereas LAND ice adds brand-new water mass to the oceans (plus thermal expansion)!']
    },
    'ikl-tt2': {
      id: ['Tinjau kamar terisolasi sebagai satu sistem termodinamika tertutup — ada energi listrik yang terus MASUK lewat kabel kipas!', 'Kipas tidak membuang kalor ke luar kamar; seluruh energi listrik yang masuk akhirnya berubah jadi panas motor dan gesekan udara, sehingga suhu kamar...'],
      en: ['Treat the sealed insulated room as a closed system — electrical energy keeps ENTERING via the power cord!', 'The fan exports zero heat outside; every Joule of electrical energy degrades into motor heat and air friction, raising room temperature!']
    },
    'ikl-tt3': {
      id: ['Ada DUA mekanisme yang bekerja bersamaan di dalam mobil tertutup: radiasi melalui kaca DAN aliran udara (konveksi)!', 'Cahaya tampak masuk memanaskan jok, kaca memerangkap sebagian inframerah keluar, sekaligus jendela tertutup menghentikan pertukaran udara hangat lewat konveksi!'],
      en: ['TWO mechanisms act together inside a parked closed car: radiation through glass AND air circulation (convection)!', 'Visible light heats the dark interior, glass impedes outgoing IR, AND closed windows stop warm air from escaping by convection!']
    },

    // --- BAB 00B: VEKTOR & ALJABAR ARAH (19 soal) ---
    'vek-m1': {
      id: [
        'Besaran vektor wajib memiliki nilai sekaligus ARAH (ingat: massa, jarak, kelajuan, waktu, suhu, usaha, dan energi adalah skalar).',
        'Eliminasi pilihan yang masih menyelipkan besaran skalar seperti jarak, waktu, atau suhu!'
      ],
      en: [
        'A vector quantity must carry both magnitude AND direction (distance, speed, mass, time, temperature, work, and energy are scalars).',
        'Eliminate any option sneaking in a scalar like distance, time, or temperature!'
      ]
    },
    'vek-m2': {
      id: [
        'Sumbu-$x$ menempel langsung (sisi samping) pada sudut $60^\\circ$, sehingga gunakan fungsi kosinus.',
        'Hitung $F_x = F\\cos 60^\\circ = 10 \\times \\tfrac12$.'
      ],
      en: [
        'The $x$-axis is adjacent to the $60^\\circ$ angle, so resolve with cosine.',
        'Compute $F_x = F\\cos 60^\\circ = 10 \\times \\tfrac12$.'
      ]
    },
    'vek-m3': {
      id: [
        'Timur dan utara saling tegak lurus ($90^\\circ$), membentuk dua sisi siku-siku segitiga.',
        'Gunakan Pythagoras $R = \\sqrt{6^2 + 8^2}$ (tripel klasik 6–8–10!).'
      ],
      en: [
        'East and north are perpendicular ($90^\\circ$), forming the legs of a right triangle.',
        'Apply Pythagoras $R = \\sqrt{6^2 + 8^2}$ (classic 6–8–10 triple!).'
      ]
    },
    'vek-m4': {
      id: [
        'Jarak (skalar) selalu dijumlahkan positif, sedangkan perpindahan (vektor) memperhitungkan arah berlawanan (timur $+$, barat $-$).',
        'Jarak $= 300 + 100$; perpindahan $= +300 - 100$.'
      ],
      en: [
        'Distance (scalar) adds all path lengths positively, while displacement (vector) uses opposite signs (east $+$, west $-$).',
        'Distance $= 300 + 100$; displacement $= +300 - 100$.'
      ]
    },
    'vek-s1': {
      id: [
        'Gunakan aturan kosinus jajaran genjang: $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\alpha}$.',
        'Substitusikan $A = B = 10$ dan $\\cos 120^\\circ = -\\tfrac12$ (hasilnya sama persis dengan salah satu gaya!).'
      ],
      en: [
        'Use the parallelogram cosine law: $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\alpha}$.',
        'Substitute $A = B = 10$ and $\\cos 120^\\circ = -\\tfrac12$ (a famous special symmetry!).'
      ]
    },
    'vek-s2': {
      id: [
        'Panjang vektor 3D menggunakan perluasan Teorema Pythagoras pada ketiga komponen $x, y, z$.',
        'Hitung $|\\vec{r}| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36}$.'
      ],
      en: [
        '3D vector magnitude extends Pythagoras across all three components $x, y, z$.',
        'Compute $|\\vec{r}| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36}$.'
      ]
    },
    'vek-s3': {
      id: [
        'Jebakan klasik Cambridge! Kelajuan memang tetap $10\\text{ m/s}$, tetapi arahnya berubah $90^\\circ$ sehingga $\\Delta\\vec{v} = \\vec{v}_2 - \\vec{v}_1 \\ne 0$!',
        'Tulis $\\vec{v}_1 = 10\\hat{i}$ dan $\\vec{v}_2 = 10\\hat{j}$, lalu cari besar $\\Delta\\vec{v} = 10\\hat{j} - 10\\hat{i}$ dengan Pythagoras.'
      ],
      en: [
        'Classic Cambridge trap! Speed stays $10\\text{ m/s}$, yet direction turns $90^\\circ$, so $\\Delta\\vec{v} = \\vec{v}_2 - \\vec{v}_1 \\ne 0$!',
        'Write $\\vec{v}_1 = 10\\hat{i}$ and $\\vec{v}_2 = 10\\hat{j}$, then find $|10\\hat{j} - 10\\hat{i}|$ via Pythagoras.'
      ]
    },
    'vek-s4': {
      id: [
        'Jumlahkan semua komponen $\\hat{i}$ tersendiri untuk $R_x$, dan semua komponen $\\hat{j}$ tersendiri untuk $R_y$.',
        '$R_x = 5 - 2 + 1 = 4\\text{ N}$ dan $R_y = 2 + 7 - 6 = 3\\text{ N}$. Sekarang gunakan Pythagoras!'
      ],
      en: [
        'Sum all $\\hat{i}$ components separately for $R_x$, and all $\\hat{j}$ components for $R_y$.',
        '$R_x = 5 - 2 + 1 = 4\\text{ N}$ and $R_y = 2 + 7 - 6 = 3\\text{ N}$. Now apply Pythagoras!'
      ]
    },
    'vek-x1': {
      id: [
        'Kuadratkan kedua ruas $|\\vec{A} + \\vec{B}|^2 = |\\vec{A} - \\vec{B}|^2$ dengan aturan jajaran genjang.',
        '$A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\implies 4AB\\cos\\alpha = 0$. Sudut berapa yang membuat $\\cos\\alpha = 0$?'
      ],
      en: [
        'Square both sides of $|\\vec{A} + \\vec{B}|^2 = |\\vec{A} - \\vec{B}|^2$ using the parallelogram law.',
        '$A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\implies \\cos\\alpha = 0$. What angle gives $\\cos\\alpha = 0$?'
      ]
    },
    'vek-x2': {
      id: [
        'Cek simetri sudutnya: $0^\\circ, 120^\\circ, 240^\\circ$ membagi lingkaran $360^\\circ$ menjadi tiga bagian persis sama!',
        'Atau jumlahkan $F_1$ dan $F_2$ dulu ($10\\text{ N}$ pada $60^\\circ$): tepat berlawanan dengan $F_3$ ($10\\text{ N}$ pada $240^\\circ$).'
      ],
      en: [
        'Spot the rotational symmetry: $0^\\circ, 120^\\circ, 240^\\circ$ divide $360^\\circ$ into three identical $120^\\circ$ sectors!',
        'Or add $F_1$ and $F_2$ first ($10\\text{ N}$ at $60^\\circ$): directly opposite $F_3$ ($10\\text{ N}$ at $240^\\circ$).'
      ]
    },
    'vek-x3': {
      id: [
        'Dua vektor tak nol saling tegak lurus jika dan hanya jika perkalian titiknya ($\\vec{A}\\cdot\\vec{B}$) bernilai nol.',
        'Tulis $A_x B_x + A_y B_y = (3)(2) + (4)(-c) = 0$ lalu selesaikan untuk $c$.'
      ],
      en: [
        'Two non-zero vectors are perpendicular if and only if their dot product equals zero.',
        'Solve $A_x B_x + A_y B_y = (3)(2) + (4)(-c) = 0$ for $c$.'
      ]
    },
    'vek-x4': {
      id: [
        'Agar melintas tepat tegak lurus sungai, haluan perahu ($10\\text{ m/s}$ = sisi miring) harus miring melawan arus ($6\\text{ m/s}$)!',
        'Cari komponen kecepatan penyeberangan $v_\\perp = \\sqrt{10^2 - 6^2} = 8\\text{ m/s}$, lalu hitung $t = \\text{lebar} / v_\\perp$.'
      ],
      en: [
        'To cross straight across, the boat’s heading ($10\\text{ m/s}$ = hypotenuse) must angle upstream to cancel the $6\\text{ m/s}$ current!',
        'Find the cross-river speed $v_\\perp = \\sqrt{10^2 - 6^2} = 8\\text{ m/s}$, then compute $t = 80 / v_\\perp$.'
      ]
    },
    'vek-o1': {
      id: [
        'Karena $\\vec{r}$ dan $\\vec{F}$ keduanya di bidang $xy$, torsi $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ hanya memiliki komponen $\\hat{k}$ (sumbu-$z$)!',
        'Gunakan determinan 2D: $\\tau_z = r_x F_y - r_y F_x = (4)(3) - (-1)(2)$ (hati-hati tanda minus!).'
      ],
      en: [
        'Both $\\vec{r}$ and $\\vec{F}$ lie in the $xy$-plane, so $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ points purely along $\\hat{k}$!',
        'Evaluate the 2D determinant $\\tau_z = r_x F_y - r_y F_x = (4)(3) - (-1)(2)$ (watch the double minus!).'
      ]
    },
    'vek-o2': {
      id: [
        'Gunakan syarat ketegaklurusan dengan <em>dot product</em>: $\\vec{R}\\perp\\vec{F}_1 \\iff (\\vec{F}_1 + \\vec{F}_2)\\cdot\\vec{F}_1 = 0$!',
        'Uraikan menjadi $F_1^2 + F_1 F_2\\cos\\alpha = 0 \\implies \\cos\\alpha = -F_1 / F_2 = -6/12 = -\\tfrac12$.'
      ],
      en: [
        'Apply the dot-product perpendicularity condition: $\\vec{R}\\perp\\vec{F}_1 \\iff (\\vec{F}_1 + \\vec{F}_2)\\cdot\\vec{F}_1 = 0$!',
        'Expand to get $F_1^2 + F_1 F_2\\cos\\alpha = 0 \\implies \\cos\\alpha = -F_1/F_2 = -6/12 = -\\tfrac12$.'
      ]
    },
    'vek-o3': {
      id: [
        'Proyeksi skalar $\\vec{A}$ pada arah $\\vec{B}$ adalah $A_\\parallel = \\vec{A}\\cdot\\hat{u}_B = (\\vec{A}\\cdot\\vec{B}) / |\\vec{B}|$.',
        'Hitung $\\vec{A}\\cdot\\vec{B} = (6)(3) + (2)(4) = 26$ dan $|\\vec{B}| = \\sqrt{3^2 + 4^2} = 5$, lalu bagi keduanya!'
      ],
      en: [
        'The scalar projection of $\\vec{A}$ onto $\\vec{B}$ is $A_\\parallel = (\\vec{A}\\cdot\\vec{B}) / |\\vec{B}|$.',
        'Compute $\\vec{A}\\cdot\\vec{B} = 6(3) + 2(4) = 26$ and $|\\vec{B}| = \\sqrt{3^2 + 4^2} = 5$, then divide!'
      ]
    },
    'vek-o4': {
      id: [
        'Tali kiri mendatar tidak punya komponen vertikal — jadi seluruh berat lampu $W = 100\\text{ N}$ ditopang seorang diri oleh komponen vertikal tali $T_2$!',
        'Tulis $\\sum F_y = 0 \\implies T_2\\sin 30^\\circ = 100\\text{ N}$, lalu selesaikan untuk $T_2$.'
      ],
      en: [
        'The horizontal left string has zero vertical component — so $T_2$’s vertical component supports the entire $100\\text{ N}$ weight alone!',
        'Write $\\sum F_y = 0 \\implies T_2\\sin 30^\\circ = 100\\text{ N}$ and solve for $T_2$.'
      ]
    },
    'vek-tt1': {
      id: [
        'Karena segi-$2026$ beraturan sangat simetris, jumlah SELURUH $2026$ vektor sekaligus adalah tepat $\\vec{0}$.',
        'Pindahkan vektor yang dihapus $\\vec{v}_k$ ke ruas kanan: jumlah $2025$ vektor sisanya pasti sama dengan $-\\vec{v}_k$!'
      ],
      en: [
        'By rotational symmetry of a regular $2026$-gon, the sum of ALL $2026$ vectors is identically $\\vec{0}$.',
        'Move the removed vector $\\vec{v}_k$ to the other side: the remaining $2025$ vectors sum to $-\\vec{v}_k$!'
      ]
    },
    'vek-tt2': {
      id: [
        'Agar 3 gaya setimbang ($\\sum\\vec{F}=0$), ketiga panahnya wajib bisa menutup membentuk segitiga (ketidaksamaan segitiga)!',
        'Bandingkan jumlah maksimum dua gaya terkecil ($3 + 4 = 7\\text{ N}$) terhadap gaya terbesar ($8\\text{ N}$)!'
      ],
      en: [
        'For 3 forces to balance ($\\sum\\vec{F}=0$), their arrows must form a closed triangle (the triangle inequality)!',
        'Compare the maximum combined pull of the two smaller forces ($3 + 4 = 7\\text{ N}$) against the largest ($8\\text{ N}$)!'
      ]
    },
    'vek-tt3': {
      id: [
        'Kutub Utara jelas memenuhi — tapi jangan berhenti di situ! Pikirkan lingkaran lintang kecil di sekitar Kutub Selatan!',
        'Jika keliling lintang dekat Kutub Selatan tepat $10\\text{ km}$ (atau $10/n\\text{ km}$), berjalan ke timur $10\\text{ km}$ akan memutari kutub tepat $n$ putaran penuh!'
      ],
      en: [
        'The North Pole clearly works — but don’t stop there! Picture a tiny circle of latitude near the South Pole!',
        'If a southern latitude circle has circumference $10\\text{ km}$ (or $10/n\\text{ km}$), walking $10\\text{ km}$ east loops around the pole exactly $n$ full turns!'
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
    },
    // --- BAB 03: USAHA & ENERGI (19 soal) ---
    'eng-m1': {
      id: ['Periksa sudut $\\theta$ antara arah gaya berat (vertikal ke bawah) dan arah perpindahan nampan (mendatar).', 'Masukkan $\\theta = 90^\\circ$ ke definisi usaha $W = F\\,s\\cos\\theta$!'],
      en: ['Check the angle $\\theta$ between weight (straight down) and the tray’s horizontal displacement.', 'Plug $\\theta = 90^\\circ$ into $W = F\\,s\\cos\\theta$!']
    },
    'eng-m2': {
      id: ['Hanya komponen gaya yang sejajar perpindahan yang melakukan usaha.', 'Gunakan $W = F\\,s\\cos 60^\\circ$ dengan $F = 20\\text{ N}$, $s = 5\\text{ m}$, dan $\\cos 60^\\circ = 0{,}5$.'],
      en: ['Only the force component parallel to displacement does work.', 'Use $W = F\\,s\\cos 60^\\circ$ with $F = 20\\text{ N}$, $s = 5\\text{ m}$, and $\\cos 60^\\circ = 0.5$.']
    },
    'eng-m3': {
      id: ['Tanpa gesekan udara, seluruh energi potensial awal $mgh$ berubah menjadi energi kinetik $\\tfrac12 mv^2$.', 'Coret massa $m$ di kedua ruas sehingga $v = \\sqrt{2gh}$ dengan $h = 20\\text{ m}$ dan $g = 10\\text{ m/s}^2$.'],
      en: ['With negligible air drag, all initial $mgh$ turns into $\\tfrac12 mv^2$.', 'Cancel mass $m$ to obtain $v = \\sqrt{2gh}$ with $h = 20\\text{ m}$ and $g = 10\\text{ m/s}^2$.']
    },
    'eng-m4': {
      id: ['Hitung dulu usaha menaikkan air setinggi $h$: $W = mgh$.', 'Daya rata-rata adalah usaha dibagi waktu: $P = W / t$.'],
      en: ['First compute the work required to lift the water: $W = mgh$.', 'Average power is work divided by time: $P = W / t$.']
    },
    'eng-s1': {
      id: ['Gunakan Teorema Usaha&ndash;Energi Kinetik: $W_{\\text{net}} = E_{k2} - E_{k1}$.', 'Hitung $\\tfrac12 m(v_2^2 - v_1^2)$ (ingat: kuadratkan masing-masing dulu, jangan $(v_2 - v_1)^2$!).'],
      en: ['Apply the Work&ndash;Energy Theorem: $W_{\\text{net}} = E_{k2} - E_{k1}$.', 'Evaluate $\\tfrac12 m(v_2^2 - v_1^2)$ (square each speed first, never $(v_2 - v_1)^2$!).']
    },
    'eng-s2': {
      id: ['Energi yang tersimpan di pegas tertekan adalah $E_{p,\\text{pegas}} = \\tfrac12 k x^2$.', 'Samakan dengan energi kinetik balok: $\\tfrac12 k x^2 = \\tfrac12 m v^2 \\implies v = \\sqrt{k x^2 / m}$.'],
      en: ['Stored spring energy is $E_{p,\\text{spring}} = \\tfrac12 k x^2$.', 'Equate to kinetic energy: $\\tfrac12 k x^2 = \\tfrac12 m v^2 \\implies v = \\sqrt{k x^2 / m}$.']
    },
    'eng-s3': {
      id: ['Bandingkan energi mekanik awal (di puncak, $E_p = mgh$) dengan energi mekanik akhir (di dasar, $E_k = \\tfrac12 mv^2$).', 'Selisih $E_{m1} - E_{m2}$ adalah energi yang hilang menjadi kalor akibat gesekan!'],
      en: ['Compare initial mechanical energy at the top ($mgh$) with final kinetic energy at the bottom ($\\tfrac12 mv^2$).', 'The drop $E_{m1} - E_{m2}$ equals the thermal energy dissipated by friction!']
    },
    'eng-s4': {
      id: ['Pada kelajuan maksimum tetap ($a = 0$), gaya dorong mesin tepat sama dengan gaya hambat total.', 'Gunakan hubungan daya sesaat $P = F\\,v$ (ubah $50\\text{ kW} = 50.000\\text{ W}$).'],
      en: ['At constant top speed ($a = 0$), engine driving force equals total drag.', 'Apply instantaneous power $P = F\\,v$ (convert $50\\text{ kW} = 50{,}000\\text{ W}$).']
    },
    'eng-x1': {
      id: ['Usaha oleh gaya yang berubah terhadap posisi sama dengan <strong>luas di bawah grafik $F$&ndash;$x$</strong>.', 'Jumlahkan luas segitiga ($0\\text{–}4\\text{ m}$) + persegi panjang ($4\\text{–}6\\text{ m}$), lalu samakan dengan $\\tfrac12 mv^2$.'],
      en: ['Work by a position-varying force equals the <strong>area under the $F$&ndash;$x$ graph</strong>.', 'Sum the triangle ($0\\text{–}4\\text{ m}$) + rectangle ($4\\text{–}6\\text{ m}$) areas, then equate to $\\tfrac12 mv^2$.']
    },
    'eng-x2': {
      id: ['Seluruh energi potensial di puncak ($mgh$) akhirnya habis oleh usaha gesekan di lantai datar ($f_k s = \\mu_k m g s$).', 'Dari $mgh = \\mu_k m g s$, sederhanakan $mg$ di kedua ruas untuk memperoleh $s = h / \\mu_k$!'],
      en: ['All initial potential energy ($mgh$) is dissipated by floor friction ($\\mu_k m g s$).', 'Cancel $mg$ in $mgh = \\mu_k m g s$ to get $s = h / \\mu_k$!']
    },
    'eng-x3': {
      id: ['Gaya tegangan tali selalu tegak lurus lintasan busur ($W_T = 0$), jadi energi mekanik kekal! Cari penurunan tinggi vertikal $h$ dulu.', 'Dari geometri segitiga siku-siku, $h = L - L\\cos 60^\\circ = L(1 - \\cos 60^\\circ)$, lalu $v = \\sqrt{2gh}$.'],
      en: ['String tension is always perpendicular to motion ($W_T = 0$), so mechanical energy is conserved! Find vertical drop $h$ first.', 'Geometry gives $h = L(1 - \\cos 60^\\circ)$, then $v = \\sqrt{2gh}$.']
    },
    'eng-x4': {
      id: ['Karena kecepatan naik tetap, gaya tarik motor harus mengimbangi berat lift DAN gaya gesek: $F = mg + f$.', 'Hitung daya keluaran $P_{\\text{out}} = Fv$, lalu bagi dengan efisiensi ($P_{\\text{in}} = P_{\\text{out}} / 0{,}75$).'],
      en: ['At constant upward speed, lifting force overcomes both weight and friction: $F = mg + f$.', 'Compute useful power $P_{\\text{out}} = Fv$, then divide by efficiency ($P_{\\text{in}} = P_{\\text{out}} / 0.75$).']
    },
    'eng-o1': {
      id: ['Agar tidak jatuh di puncak lingkaran ($y = 2R$), kereta masih butuh kelajuan minimum ($N = 0 \\implies mg = mv^2/R$).', 'Substitusikan $v_{\\text{atas}}^2 = gR$ ke kekekalan energi: $mgh_{\\min} = mg(2R) + \\tfrac12 m v_{\\text{atas}}^2$.'],
      en: ['At the loop’s top ($y = 2R$), staying on track ($N = 0$) requires $mg = mv^2/R$.', 'Substitute $v_{\\text{top}}^2 = gR$ into energy conservation: $mgh_{\\min} = mg(2R) + \\tfrac12 m v_{\\text{top}}^2$.']
    },
    'eng-o2': {
      id: ['Nyatakan tinggi bola dari pusat kubah sebagai $y = R\\cos\\theta$. Pakai kekekalan energi untuk mencari $v^2$ sebagai fungsi $\\theta$.', 'Bola tepat lepas saat gaya normal $N = 0 \\implies mg\\cos\\theta = mv^2/R$; gabungkan dengan $v^2 = 2gR(1-\\cos\\theta)$!'],
      en: ['Write height above dome center as $y = R\\cos\\theta$ and use energy conservation for $v^2(\\theta)$.', 'Detachment occurs at $N = 0 \\implies mg\\cos\\theta = mv^2/R$; combine with $v^2 = 2gR(1-\\cos\\theta)$!']
    },
    'eng-o3': {
      id: ['Titik kesetimbangan terjadi saat gaya neto nol: $F = -dU/dx = 0$.', 'Kesetimbangan <strong>stabil</strong> berada di titik minimum lokal (lembah), di mana turunan kedua $U\'\'(x) &gt; 0$!'],
      en: ['Equilibrium points satisfy zero force: $F = -dU/dx = 0$.', '<strong>Stable</strong> equilibrium sits at a local minimum (valley) where $U\'\'(x) &gt; 0$!']
    },
    'eng-o4': {
      id: ['Tentukan titik acuan ketinggian nol tepat di <em>posisi terendah</em> saat pegas tertekan penuh sejauh $x$.', 'Berapa total jarak vertikal yang ditempuh balok dari titik lepas sampai titik terendah? Bukan $h$, melainkan $(h + x)$!'],
      en: ['Set zero gravitational potential height at the <em>lowest point</em> of maximum compression $x$.', 'What total vertical distance does the block drop? Not $h$, but $(h + x)$!']
    },
    'eng-tt1': {
      id: ['Bandingkan dulu kelajuan akhirnya dengan kekekalan energi (apakah bentuk kurva memengaruhi $\\sqrt{2gh}$?).', 'Untuk waktu tiba, perhatikan siapa yang memperoleh kelajuan besar lebih awal sehingga kelajuan rata-ratanya lebih tinggi!'],
      en: ['Compare final speeds first via energy conservation (does curve shape change $\\sqrt{2gh}$?).', 'For arrival time, see which ramp builds speed earlier, giving a higher average speed!']
    },
    'eng-tt2': {
      id: ['Bahan bakar sebanding dengan tambahan <strong>energi kinetik</strong> $\\Delta E_k$, bukan sekadar tambahan kelajuan $\\Delta v$!', 'Hitung rasio $(40^2 - 20^2) : (20^2 - 0^2)$!'],
      en: ['Fuel burned scales with gained <strong>kinetic energy</strong> $\\Delta E_k$, not $\\Delta v$!', 'Evaluate the ratio $(40^2 - 20^2) : (20^2 - 0^2)$!']
    },
    'eng-tt3': {
      id: ['Jika dilepas dari diam, berapa energi mekanik awal bola boling? Mungkinkah energi mekaniknya bertambah sendiri di udara?', 'Karena sedikit energi hilang oleh hambatan udara, tinggi baliknya pasti lebih rendah dari $h_0$!'],
      en: ['Released from rest, can the bowling ball’s mechanical energy ever increase on its own?', 'Tiny air drag ensures its return height stays slightly below $h_0$!']
    },

    // --- BAB 04: MOMENTUM & TUMBUKAN (19 soal) ---
    'mom-m1': {
      id: ['Ingat definisi momentum linear: hasil kali massa dengan kecepatan ($p = mv$).', 'Kalikan $m = 3\\text{ kg}$ dengan $v = 8\\text{ m/s}$ (jangan dikuadratkan seperti energi kinetik!).'],
      en: ['Recall linear momentum: mass times velocity ($p = mv$).', 'Multiply $m = 3\\text{ kg}$ by $v = 8\\text{ m/s}$ (do not square $v$ like kinetic energy!).']
    },
    'mom-m2': {
      id: ['Dari teorema impuls&ndash;momentum $\\bar{F}\\,\\Delta t = \\Delta p$, apakah $\\Delta p$ pengemudi dari melaju sampai berhenti berubah?', 'Karena $\\Delta p$ tetap, bagaimana hubungan gaya benturan $\\bar{F}$ jika selang waktu $\\Delta t$ diperbesar oleh <em>airbag</em>?'],
      en: ['In $\\bar{F}\\,\\Delta t = \\Delta p$, is the driver’s total $\\Delta p$ from moving to rest fixed?', 'Since $\\Delta p$ is fixed, how does average impact force $\\bar{F}$ change when the airbag lengthens $\\Delta t$?']
    },
    'mom-m3': {
      id: ['Dalam sistem terisolasi ($\\sum F_{\\text{eks}} = 0$), hukum kekekalan momentum berlaku pada SEMUA jenis tumbukan.', 'Pada tumbukan menyatu ($e=0$), energi kinetik berubah menjadi deformasi, panas, dan bunyi.'],
      en: ['In any isolated system ($\\sum F_{\\text{ext}} = 0$), total momentum is conserved in ALL collisions.', 'When objects stick ($e=0$), kinetic energy turns into deformation, heat, and sound.']
    },
    'mom-m4': {
      id: ['Awalnya pemain dan bola sama-sama diam, jadi momentum total awal $= 0$.', 'Gunakan $0 = m_{\\text{bola}}v_{\\text{bola}} + M v_{\\text{recoil}}$; tanda minus berarti arah berlawanan!'],
      en: ['Initially both skater and ball are at rest, so total initial momentum $= 0$.', 'Solve $0 = m_{\\text{ball}}v_{\\text{ball}} + M v_{\\text{recoil}}$; the negative sign means backward!']
    },
    'mom-s1': {
      id: ['Impuls adalah perubahan vektor momentum: $J = m(v_2 - v_1)$. Perhatikan arah pantulan!', 'Karena bola memantul berlawanan arah, masukkan $v_1 = +12\\text{ m/s}$ dan $v_2 = -8\\text{ m/s}$!'],
      en: ['Impulse equals the vector momentum change: $J = m(v_2 - v_1)$. Mind the rebound direction!', 'Because the ball reverses direction, plug $v_1 = +12\\text{ m/s}$ and $v_2 = -8\\text{ m/s}$!']
    },
    'mom-s2': {
      id: ['Jumlahkan momentum awal dengan tanda vektor konsisten ($v_A = +6$, $v_B = -3$).', 'Karena keduanya menyatu, bagi momentum total dengan massa gabungan $(m_A + m_B)$.'],
      en: ['Sum initial momentum with consistent signs ($v_A = +6$, $v_B = -3$).', 'Since they lock together, divide total momentum by combined mass $(m_A + m_B)$.']
    },
    'mom-s3': {
      id: ['Impuls sama dengan <strong>luas di bawah grafik $F$&ndash;$t$</strong> (berbentuk segitiga!).', 'Hitung $J = \\tfrac12 \\times \\text{alas} \\times \\text{tinggi}$, lalu cari $v = J / m$.'],
      en: ['Impulse equals the <strong>area under the $F$&ndash;$t$ graph</strong> (a triangle!).', 'Compute $J = \\tfrac12 \\times \\text{base} \\times \\text{height}$, then $v = J / m$.']
    },
    'mom-s4': {
      id: ['Pada tumbukan elastis 1D ($e=1$), momentum DAN energi kinetik keduanya kekal.', 'Untuk dua massa identik ($m_1 = m_2$), ingat sifat klasik Newton’s Cradle: keduanya langsung bertukar kecepatan!'],
      en: ['In a 1D elastic collision ($e=1$), both momentum AND kinetic energy are conserved.', 'For equal masses ($m_1 = m_2$), recall Newton’s Cradle: they swap velocities completely!']
    },
    'mom-x1': {
      id: ['Pecah bandul balistik menjadi 2 babak: pakai kekekalan <strong>energi</strong> saat berayun naik untuk mencari $V = \\sqrt{2gh}$ terlebih dahulu.', 'Lalu pakai kekekalan <strong>momentum</strong> saat tumbukan ($m v_0 = (m + M)V$) — ubah $10\\text{ g} = 0{,}01\\text{ kg}$!'],
      en: ['Split into 2 stages: use <strong>energy</strong> on the swing to find $V = \\sqrt{2gh}$ first.', 'Then apply <strong>momentum</strong> across the impact ($m v_0 = (m + M)V$) — convert $10\\text{ g} = 0.01\\text{ kg}$!']
    },
    'mom-x2': {
      id: ['Koefisien restitusi terhadap lantai diam adalah rasio kelajuan pantul terhadap kelajuan jatuh ($e = v_1\'/v_1$).', 'Karena $v = \\sqrt{2gh}$, maka $e = \\sqrt{h_1 / h_0}$!'],
      en: ['Restitution against a fixed floor is the ratio of rebound speed to impact speed ($e = v_1\'/v_1$).', 'Since $v = \\sqrt{2gh}$, this simplifies cleanly to $e = \\sqrt{h_1 / h_0}$!']
    },
    'mom-x3': {
      id: ['Pakai trik kecepatan pusat massa $v_{\\text{cm}} = (m_1 v_1 + m_2 v_2)/(m_1 + m_2)$ agar tak perlu kuadrat!', 'Untuk tumbukan elastis ($e=1$), kecepatan akhir cukup dicerminkan: $v_1\' = 2v_{\\text{cm}} - v_1$.'],
      en: ['Use the center-of-mass velocity $v_{\\text{cm}} = (m_1 v_1 + m_2 v_2)/(m_1 + m_2)$ to avoid quadratics!', 'For elastic ($e=1$), reflect across $v_{\\text{cm}}$: $v_1\' = 2v_{\\text{cm}} - v_1$.']
    },
    'mom-x4': {
      id: ['Karena granat diam sebelum meledak, kedua keping memiliki besar momentum yang <strong>sama persis</strong> ($p_1 = p_2 = p$).', 'Nyatakan energi kinetik dalam momentum: $E_k = p^2 / (2m) \\implies E_k \\propto 1/m$!'],
      en: ['Starting from rest, both fragments fly apart with <strong>equal momentum magnitude</strong> ($p_1 = p_2 = p$).', 'Express kinetic energy via momentum: $E_k = p^2 / (2m) \\implies E_k \\propto 1/m$!']
    },
    'mom-o1': {
      id: ['Cari kecepatan gabungan $V = \\dfrac{m}{m+M}v_0$, lalu nyatakan $K_{\\text{akhir}} = \\tfrac12(m+M)V^2$ dalam $K_0 = \\tfrac12 m v_0^2$.', 'Hati-hati: yang ditanyakan adalah fraksi yang <strong>hilang</strong>, yaitu $(K_0 - K_{\\text{akhir}})/K_0 = 1 - K_{\\text{akhir}}/K_0$!'],
      en: ['Find joined speed $V = \\dfrac{m}{m+M}v_0$, then express $K_{\\text{after}} = \\tfrac12(m+M)V^2$ in terms of $K_0$.', 'Careful: the question asks for the fraction <strong>lost</strong>, i.e. $1 - K_{\\text{after}}/K_0$!']
    },
    'mom-o2': {
      id: ['Tulis kekekalan momentum vektor $\\vec{v}_0 = \\vec{v}_1\' + \\vec{v}_2\'$ (massa $m$ dicoret) dan kekekalan energi $v_0^2 = v_1\'^2 + v_2\'^2$.', 'Kuadratkan persamaan vektor untuk melihat bahwa $\\vec{v}_1\' \\cdot \\vec{v}_2\' = 0 \\implies \\theta_1 + \\theta_2 = 90^\\circ$!'],
      en: ['Write vector momentum $\\vec{v}_0 = \\vec{v}_1\' + \\vec{v}_2\'$ (equal $m$ cancels) and elastic energy $v_0^2 = v_1\'^2 + v_2\'^2$.', 'Square the vector sum to see $\\vec{v}_1\' \\cdot \\vec{v}_2\' = 0 \\implies \\theta_1 + \\theta_2 = 90^\\circ$!']
    },
    'mom-o3': {
      id: ['Gaya dorong roket berasal dari laju momentum gas yang disemburkan keluar per detik ($F = dp/dt$).', 'Kalikan kelajuan relatif gas buang $v_e$ dengan laju massa $|dm/dt|$!'],
      en: ['Rocket thrust equals the rate of momentum carried away by exhaust per second ($F = dp/dt$).', 'Multiply exhaust speed $v_e$ by mass ejection rate $|dm/dt|$!']
    },
    'mom-o4': {
      id: ['Periksa adakah gaya eksternal pada sistem (balok + baji) di arah mendatar ($x$) vs arah vertikal ($y$)!', 'Di arah $x$ tidak ada gesekan lantai ($\\sum F_x = 0$), dan semua kontak licin; di arah $y$ balok dipercepat ke bawah sehingga $N_{\\text{lantai}} \\neq (m+M)g$.'],
      en: ['Check whether external forces act on (block + wedge) along horizontal ($x$) vs vertical ($y$)!', 'Horizontally ice is frictionless ($\\sum F_x = 0$) and contacts are smooth; vertically $N_{\\text{floor}} \\neq (m+M)g$.']
    },
    'mom-tt1': {
      id: ['Gabungkan perahu + kipas + layar sebagai satu sistem tertutup! Apakah ada udara yang disemburkan keluar meninggalkan sistem?', 'Gaya dorong balik kipas ($-F$) dan gaya angin menabrak layar ($+F$) adalah gaya internal yang saling meniadakan.'],
      en: ['Treat boat + fan + sail as one closed system! Is any air permanently ejected out of the system?', 'The fan’s backward recoil ($-F$) and wind hitting the sail ($+F$) are internal forces that cancel out.']
    },
    'mom-tt2': {
      id: ['Bandingkan besar perubahan momentum $|\\Delta p|$ bola yang menempel ($v_2 = 0$) vs bola yang memantul balik ($v_2 = -v$).', 'Impuls pada pintu sama besar dengan $|\\Delta p|$ bola: pantulan memberi $|\\Delta p| = 2mv$, dua kali lipat dari menempel!'],
      en: ['Compare $|\\Delta p|$ for a sticking ball ($v_2 = 0$) vs a rebounding ball ($v_2 = -v$).', 'Impulse delivered to the door equals $|\\Delta p|$: bouncing gives $2mv$, twice as much as sticking!']
    },
    'mom-tt3': {
      id: ['Hitung momentum DAN energi kinetik untuk (2 bola berkelajuan $v$) lalu bandingkan dengan (1 bola berkelajuan $2v$)!', 'Keduanya punya momentum sama ($2mv$), tetapi cek $E_k = \\tfrac12 m(2v)^2 = 2mv^2$ vs $2(\\tfrac12 mv^2) = mv^2$!'],
      en: ['Compute BOTH momentum and kinetic energy for (2 balls at $v$) vs (1 ball at $2v$)!', 'Both have momentum $2mv$, yet compare $E_k = \\tfrac12 m(2v)^2 = 2mv^2$ vs $2(\\tfrac12 mv^2) = mv^2$!']
    },

    // =========================================================================
    // BAB 05: ROTASI BENDA TEGAR & GRAVITASI (rotasi.html)
    // =========================================================================
    'rot-m1': {
      id: ['Gaya sentripetal berbanding lurus dengan kuadrat kelajuan dan berbanding terbalik dengan jari-jari tikungan.', 'Substitusikan $m = 1000$, $v = 10$, dan $r = 25$ ke $F_c = mv^2/r$.'],
      en: ['Centripetal force scales with speed squared divided by curve radius.', 'Substitute $m = 1000$, $v = 10$, and $r = 25$ into $F_c = mv^2/r$.']
    },
    'rot-m2': {
      id: ['Karena gaya ditarik tegak lurus ujung kunci inggris, sudut $\\theta = 90^\\circ$ ($\\sin 90^\\circ = 1$).', 'Kalikan langsung lengan momen dengan gaya: $\\tau = rF = 0{,}25 \\times 40$.'],
      en: ['The pull is perpendicular to the wrench handle, so $\\theta = 90^\\circ$ ($\\sin 90^\\circ = 1$).', 'Multiply lever arm by force directly: $\\tau = rF = 0.25 \\times 40$.']
    },
    'rot-m3': {
      id: ['Satu putaran penuh sama dengan $2\\pi$ radian dalam selang waktu satu periode $T$.', 'Gunakan $\\omega = 2\\pi / T$ dengan $T = 0{,}5\\text{ s}$.'],
      en: ['One full revolution spans $2\\pi$ radians in one period $T$.', 'Evaluate $\\omega = 2\\pi / T$ for $T = 0.5\\text{ s}$.']
    },
    'rot-m4': {
      id: ['Ingat Hukum Gravitasi Newton berbanding terbalik terhadap KUADRAT jarak ($F \\propto 1/r^2$).', 'Jika jarak dijadikan $2\\times$, pembaginya menjadi $2^2 = 4$.'],
      en: ['Newton’s Law of Gravitation follows an inverse-SQUARE law ($F \\propto 1/r^2$).', 'Doubling distance multiplies the denominator by $2^2 = 4$.']
    },
    'rot-s1': {
      id: ['Tidak ada torsi eksternal pada penari es di atas es licin — artinya momentum sudut $L = I\\omega$ kekal!', 'Samakan $I_1\\omega_1 = I_2\\omega_2$: $3{,}0(4) = 1{,}5\\,\\omega_2$.'],
      en: ['No external torque acts on the skater on frictionless ice — so angular momentum $L = I\\omega$ is conserved!', 'Solve $I_1\\omega_1 = I_2\\omega_2$: $3.0(4) = 1.5\\,\\omega_2$.']
    },
    'rot-s2': {
      id: ['Syarat kesetimbangan rotasi (prinsip momen): total torsi searah jarum jam sama dengan total torsi berlawanan jarum jam.', 'Samakan $30 \\times 0{,}4 = 20 \\times d$, lalu cari $d$.'],
      en: ['Principle of moments for equilibrium: clockwise moment equals anticlockwise moment.', 'Equate $30 \\times 0.4 = 20 \\times d$ and solve for $d$.']
    },
    'rot-s3': {
      id: ['Hitung dulu momen inersia silinder pejal $I = \\tfrac12 mR^2$ sebelum mencari percepatan sudut.', 'Dengan $I = \\tfrac12(4)(0{,}5)^2 = 0{,}5\\text{ kg}\\cdot\\text{m}^2$, gunakan $\\alpha = \\tau / I$.'],
      en: ['First compute the solid cylinder’s moment of inertia $I = \\tfrac12 mR^2$.', 'With $I = \\tfrac12(4)(0.5)^2 = 0.5\\text{ kg}\\cdot\\text{m}^2$, apply $\\alpha = \\tau / I$.']
    },
    'rot-s4': {
      id: ['Pakai Hukum III Kepler untuk dua planet yang mengorbit bintang yang sama: $T^2 \\propto r^3$.', 'Rasio $(T_B/T_A)^2 = (4/1)^3 = 64$, lalu ambil akar kuadratnya!'],
      en: ['Apply Kepler’s Third Law for two planets orbiting the same star: $T^2 \\propto r^3$.', 'Ratio $(T_B/T_A)^2 = 4^3 = 64$, then take the square root!']
    },
    'rot-u1': {
      id: ['Energi potensial $mgh$ terbagi dua menjadi $E_k$ translasi ($\\tfrac12 mv^2$) DAN $E_k$ rotasi ($\\tfrac12 I\\omega^2$) dengan $\\omega = v/R$.', 'Untuk silinder pejal ($I = \\tfrac12 mR^2$), $mgh = \\tfrac12 mv^2 + \\tfrac14 mv^2 = \\tfrac34 mv^2 \\Rightarrow v = \\sqrt{\\tfrac43 gh}$.'],
      en: ['Potential energy $mgh$ splits into translational KE ($\\tfrac12 mv^2$) PLUS rotational KE ($\\tfrac12 I\\omega^2$) with $\\omega = v/R$.', 'For a solid cylinder ($I = \\tfrac12 mR^2$), $mgh = \\tfrac34 mv^2 \\Rightarrow v = \\sqrt{\\tfrac43 gh}$.']
    },
    'rot-u2': {
      id: ['Di puncak lingkaran vertikal, baik berat $mg$ maupun tegangan tali $T$ sama-sama menarik ke bawah menuju pusat.', 'Syarat batas kelajuan minimum adalah saat tali hampir kendur ($T = 0$), sehingga $mg = mv^2/r \\Rightarrow v = \\sqrt{gr}$.'],
      en: ['At the top of a vertical circle, both weight $mg$ and tension $T$ pull downward toward the center.', 'Minimum speed occurs just before slack ($T = 0$), giving $mg = mv^2/r \\Rightarrow v = \\sqrt{gr}$.']
    },
    'rot-u3': {
      id: ['Awas! Jarak $r$ dalam $g = GM/r^2$ selalu diukur dari PUSAT Bumi, bukan dari permukaan tanah!', 'Pada ketinggian $h = 2R$, jarak dari pusat adalah $r = R + 2R = 3R$, sehingga $g\' = g / 3^2$.'],
      en: ['Careful! Distance $r$ in $g = GM/r^2$ is measured from Earth’s CENTER, not its surface!', 'At altitude $h = 2R$, center distance is $r = R + 2R = 3R$, so $g\' = g / 3^2$.']
    },
    'rot-u4': {
      id: ['Kopel terdiri atas dua gaya sama besar dan berlawanan arah — berapa jumlah vektornya?', 'Resultan gaya $\\sum F = 15 - 15 = 0\\text{ N}$, sementara torsi kopel adalah salah satu gaya dikali jarak pisah penuh (diameter): $\\tau = F \\cdot d$.'],
      en: ['A couple consists of two equal and opposite forces — what is their vector sum?', 'Net force $\\sum F = 0\\text{ N}$, while couple torque equals one force times full separation (diameter): $\\tau = F \\cdot d$.']
    },
    'rot-o1': {
      id: ['Bandingkan yo-yo jatuh vertikal dengan silinder pejal ($k = \\tfrac12$) yang menggelinding tanpa selip pada bidang tegak ($\\theta = 90^\\circ$)!', 'Substitusikan $k = \\tfrac12$ dan $\\sin 90^\\circ = 1$ ke $a = g\\sin\\theta / (1 + k)$.'],
      en: ['Compare a falling yo-yo to a solid cylinder ($k = \\tfrac12$) rolling without slipping down a vertical wall ($\\theta = 90^\\circ$)!', 'Plug $k = \\tfrac12$ and $\\sin 90^\\circ = 1$ into $a = g\\sin\\theta / (1 + k)$.']
    },
    'rot-o2': {
      id: ['Tulis rumus kelajuan orbit melingkar $v_{\\text{orbit}} = \\sqrt{GM/r}$ dan kelajuan lepas $v_{\\text{lepas}} = \\sqrt{2GM/r}$.', 'Bagilah $v_{\\text{lepas}} / v_{\\text{orbit}}$ — semua faktor $G, M, r$ saling mencoret!'],
      en: ['Write circular orbital speed $v_{\\text{orbit}} = \\sqrt{GM/r}$ alongside escape speed $v_{\\text{escape}} = \\sqrt{2GM/r}$.', 'Divide $v_{\\text{escape}} / v_{\\text{orbit}}$ — all $G, M, r$ cancel cleanly!']
    },
    'rot-o3': {
      id: ['Gunakan Hukum II Rotasi $\\tau = I\\alpha$ terhadap engsel di ujung batang ($I_{\\text{ujung}} = \\tfrac13 mL^2$, lengan berat $= L/2$).', 'Cari $\\alpha = (mgL/2) / (\\tfrac13 mL^2) = \\frac{3g}{2L}$, lalu kalikan $a_{\\text{ujung}} = \\alpha L$!'],
      en: ['Apply $\\tau = I\\alpha$ about the end hinge ($I_{\\text{end}} = \\tfrac13 mL^2$, weight lever arm $= L/2$).', 'Find $\\alpha = (mgL/2)/(\\tfrac13 mL^2) = \\frac{3g}{2L}$, then multiply $a_{\\text{tip}} = \\alpha L$!']
    },
    'rot-o4': {
      id: ['Energi mekanik total orbit melingkar bernilai NEGATIF: $E = -GMm/(2r)$. Jika gesekan menyedot energi, $E$ menjadi makin negatif!', 'Agar $-GMm/(2r)$ makin negatif, $r$ harus mengecil. Lalu lihat apa akibat $r$ mengecil pada $v = \\sqrt{GM/r}$!'],
      en: ['Total mechanical energy of a circular orbit is NEGATIVE: $E = -GMm/(2r)$. Drag makes $E$ more negative!', 'Making $-GMm/(2r)$ more negative shrinks $r$. Now check what smaller $r$ does to $v = \\sqrt{GM/r}$!']
    },
    'rot-tt1': {
      id: ['Bandingkan isi padat (ikut berhenti serempak bersama cangkang) vs isi cair (bebas terus mengalir di dalam cangkang).', 'Pada telur mentah, cairan kuning & putih telur masih menyimpan momentum sudut $L$ saat cangkangnya disentuh sebentar!'],
      en: ['Compare a solid interior (stops rigidly with the shell) vs a liquid interior (keeps swirling freely inside).', 'Inside the raw egg, swirling liquid keeps its angular momentum $L$ during your brief tap!']
    },
    'rot-tt2': {
      id: ['Hitung rasio $g_{\\text{ISS}}/g_0 = (6370 / 6770)^2 \\approx 0{,}89$ — gravitasi di ISS masih amat kuat!', 'Mengapa orang dalam lift yang talinya putus juga melayang bebas? Keduanya jatuh bebas dengan percepatan sama ($N = 0$)!'],
      en: ['Compute $g_{\\text{ISS}}/g_0 = (6370/6770)^2 \\approx 0.89$ — gravity at ISS is still ~89%!', 'Why does a passenger in a snapped elevator float? Both fall together at the exact same acceleration ($N = 0$)!']
    },
    'rot-tt3': {
      id: ['Perhatikan apa yang terjadi pada jarak $r$ massa penduduk terhadap sumbu putar kutub utara&ndash;selatan saat semua menuju kutub!', 'Momen inersia $I = \\sum m r^2$ mengecil; karena $L = I\\omega$ kekal, apa yang terjadi pada $\\omega$ dan periode rotasi $T$?'],
      en: ['Think about each person’s distance $r$ from Earth’s spin axis as everyone walks to the poles!', 'Moment of inertia $I = \\sum m r^2$ shrinks; since $L = I\\omega$ stays constant, what happens to $\\omega$ and day length $T$?']
    },

    // --- BAB 06: FLUIDA STATIS & DINAMIS (19 soal) ---
    'flu-m1': {
      id: ['Bedakan tekanan hidrostatis ($\\rho g h$) dengan <strong>tekanan mutlak</strong> ($P_0 + \\rho g h$)!', 'Hitung $\\rho g h = 1000 \\times 10 \\times 10 = 1{,}0\\times 10^5\\text{ Pa}$, lalu tambahkan tekanan atmosfer $P_0 = 1{,}0\\times 10^5\\text{ Pa}$.'],
      en: ['Distinguish hydrostatic gauge pressure ($\\rho g h$) from <strong>absolute pressure</strong> ($P_0 + \\rho g h$)!', 'Compute $\\rho g h = 1000 \\times 10 \\times 10 = 1.0\\times 10^5\\text{ Pa}$, then add atmospheric pressure $P_0$.']
    },
    'flu-m2': {
      id: ['Gunakan Hukum Pascal: tekanan di kedua piston sama besar ($F_1/A_1 = F_2/A_2$).', 'Karena $A_1$ dan $A_2$ sama-sama dalam $\\text{cm}^2$, langsung hitung $F_2 = 40 \\times (500 / 20)$.'],
      en: ['Apply Pascal’s law: equal pressure on both pistons ($F_1/A_1 = F_2/A_2$).', 'Since both areas are in $\\text{cm}^2$, simply compute $F_2 = 40 \\times (500 / 20)$.']
    },
    'flu-m3': {
      id: ['Gunakan Hukum Archimedes: $F_A = \\rho_f g V_{\\text{tercelup}}$ dengan $\\rho_f$ massa jenis air!', 'Substitusikan $\\rho_f = 1000$, $g = 10$, dan $V = 2{,}0\\times 10^{-3}\\text{ m}^3$.'],
      en: ['Apply Archimedes’ principle: $F_A = \\rho_f g V_{\\text{sub}}$ using water density $\\rho_f$!', 'Substitute $\\rho_f = 1000$, $g = 10$, and $V = 2.0\\times 10^{-3}\\text{ m}^3$.']
    },
    'flu-m4': {
      id: ['Debit aliran fluida ideal tetap di sepanjang pipa: $A_1 v_1 = A_2 v_2$.', 'Masukkan $6 \\times 2 = 2 \\times v_2$ lalu selesaikan untuk $v_2$.'],
      en: ['Volume flow rate is conserved along the pipe: $A_1 v_1 = A_2 v_2$.', 'Plug in $6 \\times 2 = 2 \\times v_2$ and solve for $v_2$.']
    },
    'flu-s1': {
      id: ['Pada ketinggian garis horizontal batas minyak–air di pipa-U, tekanan kedua kaki sama: $\\rho_1 h_1 = \\rho_2 h_2$.', 'Substitusikan $\\rho_{\\text{minyak}} \\times 10 = 1000 \\times 8$!'],
      en: ['At the horizontal oil–water interface in the U-tube, pressures balance: $\\rho_1 h_1 = \\rho_2 h_2$.', 'Substitute $\\rho_{\\text{oil}} \\times 10 = 1000 \\times 8$!']
    },
    'flu-s2': {
      id: ['Selisih berat di udara dan di dalam air adalah gaya apung: $F_A = W_{\\text{udara}} - W_{\\text{air}} = 10\\text{ N}$.', 'Bandingkan $W / F_A = (\\rho_b g V) / (\\rho_f g V) = \\rho_b / \\rho_f$ untuk langsung menemukan $\\rho_b$!'],
      en: ['The apparent weight loss in water equals the upthrust: $F_A = 50 - 40 = 10\\text{ N}$.', 'Take the ratio $W / F_A = \\rho_b / \\rho_f$ so $g$ and $V$ cancel cleanly!']
    },
    'flu-s3': {
      id: ['Untuk benda terapung, fraksi yang <em>tercelup</em> adalah $\\rho_b / \\rho_f = 750 / 1000 = 75\\%$.', 'Baca ulang pertanyaan: yang ditanya adalah bagian yang <strong>muncul di atas air</strong> ($100\\% - 75\\%$)!'],
      en: ['For a floating block, the <em>submerged</em> fraction is $\\rho_b / \\rho_f = 750 / 1000 = 75\\%$.', 'Re-read carefully: it asks for the percentage <strong>above</strong> the surface ($100\\% - 75\\%$)!']
    },
    'flu-s4': {
      id: ['Gunakan Teorema Torricelli untuk lubang kecil pada kedalaman $h$ di bawah permukaan air terbuka.', 'Hitung $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5}$.'],
      en: ['Use Torricelli’s Theorem for a small leak at depth $h$ below an open surface.', 'Evaluate $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5}$.']
    },
    'flu-x1': {
      id: ['Hati-hati: yang diberikan adalah <strong>jari-jari $r$</strong>, bukan luas penampang $A$! Ingat $A = \\pi r^2$.', 'Rasio jari-jari $12/4 = 3$, maka rasio luasnya $3^2 = 9$! Bagi $9000\\text{ N}$ dengan $9$.'],
      en: ['Watch out: you are given piston <strong>radii $r$</strong>, not areas $A$! Recall $A = \\pi r^2$.', 'Radius ratio is $12/4 = 3$, so area ratio is $3^2 = 9$! Divide $9000\\text{ N}$ by $9$.']
    },
    'flu-x2': {
      id: ['Pada pipa mendatar ($y_1 = y_2$), Persamaan Bernoulli menjadi $P_1 + \\tfrac12\\rho v_1^2 = P_2 + \\tfrac12\\rho v_2^2$.', 'Hitung $\\Delta P = \\tfrac12(1000)(6^2 - 2^2) = 16\\,000\\text{ Pa} = 16\\text{ kPa}$, lalu kurangkan dari $P_1 = 120\\text{ kPa}$!'],
      en: ['Along a horizontal pipe ($y_1 = y_2$), Bernoulli simplifies to $P_1 + \\tfrac12\\rho v_1^2 = P_2 + \\tfrac12\\rho v_2^2$.', 'Compute $\\Delta P = \\tfrac12(1000)(6^2 - 2^2) = 16\\text{ kPa}$ and subtract from $P_1 = 120\\text{ kPa}$!']
    },
    'flu-x3': {
      id: ['Gabungkan Torricelli ($v = \\sqrt{2gh}$) dengan gerak parabola mendatar dari ketinggian $H - h$ ($t = \\sqrt{2(H-h)/g}$).', 'Diperoleh $x = vt = 2\\sqrt{h(H-h)}$. Hasil kali $h(H-h)$ mencapai maksimum persis di tengah $h = H/2$!'],
      en: ['Combine Torricelli ($v = \\sqrt{2gh}$) with horizontal projectile drop from $(H-h)$ ($t = \\sqrt{2(H-h)/g}$).', 'That gives $x = 2\\sqrt{h(H-h)}$, which peaks right at mid-depth $h = H/2$!']
    },
    'flu-x4': {
      id: ['Gaya angkat berasal dari beda tekanan Bernoulli: $F_{\\text{angkat}} = \\Delta P \\cdot A = \\tfrac12\\rho(v_{\\text{atas}}^2 - v_{\\text{bawah}}^2)A$.', 'Hitung $0{,}5 \\times 1{,}2 \\times (100^2 - 80^2) \\times 40$ (ingat: $100^2 - 80^2 = 3600$, bukan $20^2$!).'],
      en: ['Lift comes from Bernoulli pressure difference: $F_{\\text{lift}} = \\tfrac12\\rho(v_{\\text{top}}^2 - v_{\\text{bottom}}^2)A$.', 'Evaluate $0.5 \\times 1.2 \\times (100^2 - 80^2) \\times 40$ (note $100^2 - 80^2 = 3600$, not $20^2$!).']
    },
    'flu-o1': {
      id: ['Di dalam kerangka tangki yang dipercepat $a$ ke kanan, muncul percepatan semu $-a$ ke kiri; permukaan air selalu tegak lurus $\\vec{g}_{\\text{eff}}$.', 'Gunakan $\\tan\\theta = a / g = 1 / \\sqrt{3}$ untuk menemukan sudut $\\theta$!'],
      en: ['In the accelerating tank’s frame, the free surface tilts perpendicular to $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$.', 'Solve $\\tan\\theta = a / g = 1 / \\sqrt{3}$ for $\\theta$!']
    },
    'flu-o2': {
      id: ['Total berat kubus ditopang oleh DUA gaya apung sekaligus: bagian yang di minyak ($40\\%$) + bagian yang di air ($60\\%$).', 'Coret $V$ dan $g$ dari $\\rho_b V g = \\rho_1(0{,}4V)g + \\rho_2(0{,}6V)g$ — hasilnya rata-rata berbobot!'],
      en: ['Total cube weight equals the sum of BOTH upthrusts: the oil portion ($40\\%$) plus the water portion ($60\\%$).', 'Cancel $V$ and $g$ in $\\rho_b = 0.4\\rho_1 + 0.6\\rho_2$ — a clean weighted average!']
    },
    'flu-o3': {
      id: ['Tekanan pada dinding bendungan tidak seragam ($0$ di permukaan, $\\rho g H$ di dasar), melainkan naik linear terhadap kedalaman!', 'Gunakan tekanan rata-rata $\\bar{P} = \\tfrac12\\rho g H$ dikali luas dinding $(H \\cdot L)$: $F = \\tfrac12\\rho g H^2 L$.'],
      en: ['Pressure on the dam wall is not uniform ($0$ at the surface, $\\rho g H$ at the base) — it grows linearly with depth!', 'Multiply average pressure $\\bar{P} = \\tfrac12\\rho g H$ by wall area $(H\\cdot L)$: $F = \\tfrac12\\rho g H^2 L$.']
    },
    'flu-o4': {
      id: ['Pada ember berputar, gaya sentripetal pada elemen air membentuk permukaan paraboloida $y(r) = \\dfrac{\\omega^2 r^2}{2g}$.', 'Substitusikan $r = R = 0{,}20\\text{ m}$, $\\omega = 10\\text{ rad/s}$, dan $g = 10\\text{ m/s}^2$.'],
      en: ['In a spinning cylinder, the water’s free surface forms a paraboloid $y(r) = \\dfrac{\\omega^2 r^2}{2g}$.', 'Plug in $r = R = 0.20\\text{ m}$, $\\omega = 10\\text{ rad/s}$, and $g = 10\\text{ m/s}^2$.']
    },
    'flu-tt1': {
      id: ['Bandingkan volume air yang <em>didesak es saat terapung</em> dengan volume air yang <em>terbentuk setelah es mencair</em>!', 'Saat terapung, berat air terdesak = berat es ($V_1 = m_{\\text{es}}/\\rho_{\\text{air}}$). Setelah mencair, massa es tetap $m_{\\text{es}}$ menjadi air ($V_2 = m_{\\text{es}}/\\rho_{\\text{air}}$)!'],
      en: ['Compare the volume of water <em>displaced while floating</em> against the volume of meltwater produced!', 'Floating ice displaces its weight in water ($V_1 = m_{\\text{ice}}/\\rho_{\\text{water}}$); once melted, it occupies the exact same volume $V_2 = m_{\\text{ice}}/\\rho_{\\text{water}}$!']
    },
    'flu-tt2': {
      id: ['Bandingkan dua kondisi: batu <em>terapung di perahu</em> (mendesak air sebesar BERATNYA) vs <em>tenggelam di dasar</em> (mendesak air sebesar VOLUMENYA)!', 'Karena massa jenis batu lebih besar dari air ($\\rho_{\\text{batu}} > \\rho_{\\text{air}}$), volume air seberat batu jauh lebih BESAR daripada volume batu itu sendiri!'],
      en: ['Compare two states: boulder <em>floating in boat</em> (displaces its WEIGHT in water) vs <em>sunk on bottom</em> (displaces only its VOLUME)!', 'Since rock is denser than water ($\\rho_{\\text{rock}} > \\rho_{\\text{water}}$), displacing its weight moves MORE water than displacing its volume!']
    },
    'flu-tt3': {
      id: ['Gunakan Asas Bernoulli di antara kedua lembar kertas: udara yang ditiup melaju kencang di celah sempit, sementara udara di sisi luar diam.', 'Laju udara naik di celah $\\implies$ tekanan di celah TURUN dibanding tekanan atmosfer di sisi luar!'],
      en: ['Apply Bernoulli’s principle between the sheets: blown air rushes fast through the gap while outside air stays still.', 'Faster air in the gap $\\implies$ pressure between the sheets DROPS below outside atmospheric pressure!']
    }
  };

  // Petunjuk bertahap untuk 9 kotak latihan terstruktur Cambridge Paper 2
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
    iklim: {
      id: [
        '<strong>Langkah 1 (Definisi & Daya Surya):</strong> Untuk <em>State</em> (a), sebutkan definisi terbarukan (pulih alami) plus satu dari 3 sumber non-Matahari (panas bumi, nuklir, atau pasang surut). Untuk (b), hitung dulu $P_{\\text{in}} = I \\cdot A = 800 \\times 25$ lalu ubah ke $\\text{kW}$ agar setara dengan $P_{\\text{out}} = 3{,}6\\text{ kW}$!',
        '<strong>Langkah 2 (Efisiensi & Panjang Gelombang IR):</strong> Efisiensi $\\eta = (P_{\\text{out}} / P_{\\text{in}}) \\times 100\\%$ dan $P_{\\text{rugi}} = P_{\\text{in}} - P_{\\text{out}}$. Untuk <em>Explain</em> (c), wajib sebutkan kontras <strong>gelombang pendek</strong> Matahari (lolos) vs <strong>inframerah gelombang panjang</strong> Bumi (diserap & dipancarkan balik oleh $\\text{CO}_2$)!'
      ],
      en: [
        '<strong>Step 1 (Definition & Solar Power):</strong> For <em>State</em> (a), define renewable (naturally replenished) plus one non-Sun source (geothermal, nuclear, or tidal). For (b), find $P_{\\text{in}} = I \\cdot A = 800 \\times 25$ and convert to $\\text{kW}$ to match $P_{\\text{out}} = 3.6\\text{ kW}$!',
        '<strong>Step 2 (Efficiency & IR Wavelengths):</strong> Compute $\\eta = (P_{\\text{out}} / P_{\\text{in}}) \\times 100\\%$ and $P_{\\text{loss}} = P_{\\text{in}} - P_{\\text{out}}$. For <em>Explain</em> (c), explicitly contrast <strong>shortwave</strong> sunlight (transmitted) vs <strong>longwave infrared</strong> from Earth (absorbed & re-emitted by $\\text{CO}_2$)!'
      ]
    },
    vektor: {
      id: [
        '<strong>Langkah 1 (Tanda Komponen Timur–Utara):</strong> Tetapkan Timur $= +x$ dan Utara $= +y$. Karena kapal tunda kedua menarik ke <em>selatan</em> dari timur, komponen $y$-nya bertanda <strong>negatif</strong>: $R_x = F_1\\cos 30^\\circ + F_2\\cos 45^\\circ$ dan $R_y = F_1\\sin 30^\\circ - F_2\\sin 45^\\circ$.',
        '<strong>Langkah 2 (Resultan & 2 s.f.):</strong> Simpan minimal 3–4 angka penting di tengah hitungan, lalu hitung $R = \\sqrt{R_x^2 + R_y^2}$ dan $\\theta = \\arctan(|R_y|/R_x)$ (tanda negatif $R_y$ artinya sedikit ke <em>selatan</em> dari timur!), baru bulatkan hasil akhir ke $2$ angka penting.'
      ],
      en: [
        '<strong>Step 1 (East–North Signs):</strong> Take East $= +x$ and North $= +y$. Because tugboat 2 pulls <em>south</em> of east, its $y$-component is <strong>negative</strong>: $R_x = F_1\\cos 30^\\circ + F_2\\cos 45^\\circ$ and $R_y = F_1\\sin 30^\\circ - F_2\\sin 45^\\circ$.',
        '<strong>Step 2 (Resultant & 2 s.f.):</strong> Keep 3–4 significant figures during intermediate steps, compute $R = \\sqrt{R_x^2 + R_y^2}$ and $\\theta = \\arctan(|R_y|/R_x)$ (negative $R_y$ means <em>south</em> of east!), then round both final answers to 2 s.f.'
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
    },
    energi: {
      id: [
        '<strong>Langkah 1 (Keseimbangan di Tanjakan):</strong> Kelajuan tetap berarti $a = 0$, sehingga gaya mesin $F$ harus mengimbangi komponen berat sejajar tanjakan ($mg\\sin\\theta$) DAN gaya hambat ($F_{\\text{hambat}}$).',
        '<strong>Langkah 2 (Daya & Efisiensi):</strong> Hitung $P_{\\text{out}} = Fv$, lalu ingat efisiensi $\\eta = P_{\\text{out}} / P_{\\text{in}}$ sehingga $P_{\\text{in}} = P_{\\text{out}} / 0{,}80$ (pasti lebih besar dari $P_{\\text{out}}$!).'
      ],
      en: [
        '<strong>Step 1 (Slope Equilibrium):</strong> Constant speed means $a = 0$, so driving force $F$ balances both down-slope weight ($mg\\sin\\theta$) AND resistive drag ($F_{\\text{drag}}$).',
        '<strong>Step 2 (Power & Efficiency):</strong> Compute $P_{\\text{out}} = Fv$, then invert $\\eta = P_{\\text{out}} / P_{\\text{in}}$ to get $P_{\\text{in}} = P_{\\text{out}} / 0.80$.'
      ]
    },
    momentum: {
      id: [
        '<strong>Langkah 1 (Syarat & Momentum):</strong> Untuk (a), wajib sebutkan syarat <em>tidak ada resultan gaya eksternal</em> ($\\sum F_{\\text{eks}} = 0$). Untuk (b), samakan $m_A v_A = (m_A + m_B)V$.',
        '<strong>Langkah 2 (Uji Elastisitas Kuantitatif):</strong> Untuk <em>Show</em> (c), hitung eksplisit $E_{k,\\text{awal}} = \\tfrac12 m_A v_A^2$ dan $E_{k,\\text{akhir}} = \\tfrac12(m_A+m_B)V^2$, lalu simpulkan tidak elastis karena $E_k$ berkurang!'
      ],
      en: [
        '<strong>Step 1 (Condition & Momentum):</strong> For (a), explicitly include <em>zero resultant external force</em> ($\\sum F_{\\text{ext}} = 0$). For (b), solve $m_A v_A = (m_A + m_B)V$.',
        '<strong>Step 2 (Quantitative Elasticity Check):</strong> For <em>Show</em> (c), calculate $E_{k,\\text{before}}$ and $E_{k,\\text{after}}$ explicitly and conclude inelastic since $E_k$ decreases!'
      ]
    },
    rotasi: {
      id: [
        '<strong>Langkah 1 (Syarat Geostasioner & Orbit):</strong> Untuk (a), ingat dua syarat arah/bidang: tepat di atas <em>bidang ekuator</em> dan mengorbit <em>dari barat ke timur</em>. Untuk (b), samakan $\\frac{GMm}{r^2} = m\\omega^2 r$ dengan $\\omega = 2\\pi / T$.',
        '<strong>Langkah 2 (Substitusi & Ketinggian):</strong> Ubah $T = 24\\text{ jam} = 86\\,400\\text{ s}$ untuk memperoleh $r$ dari pusat Bumi, lalu jangan lupa mengurangkan $R_{\\text{Bumi}}$ untuk ketinggian $h = r - R_{\\text{Bumi}}$ dan hitung $v = 2\\pi r / T$!'
      ],
      en: [
        '<strong>Step 1 (Geostationary Criteria & Orbit):</strong> For (a), state both plane & direction: above the <em>equatorial plane</em>, orbiting <em>west to east</em>. For (b), equate $\\frac{GMm}{r^2} = m\\omega^2 r$ with $\\omega = 2\\pi/T$.',
        '<strong>Step 2 (Substitution & Altitude):</strong> Convert $T = 24\\text{ h} = 86\\,400\\text{ s}$ to compute $r$ from Earth’s center, then subtract $R_{\\text{Earth}}$ for altitude $h = r - R_{\\text{Earth}}$ and evaluate $v = 2\\pi r / T$!'
      ]
    },
    fluida: {
      id: [
        '<strong>Langkah 1 (Penjelasan Tekanan & Gaya Apung):</strong> Untuk <em>Explain</em> (a), kaitkan langsung dengan $P = \\rho g h$: alas bawah lebih dalam $\\to$ tekanan bawah lebih besar dari atas $\\to$ gaya neto ke atas. Untuk (b), hitung $\\Delta P = \\rho g h$ dulu memakai $h = 0{,}18\\text{ m}$ (kedalaman tercelup!), lalu $F_A = \\Delta P \\cdot A$.',
        '<strong>Langkah 2 (Massa & Massa Jenis):</strong> Karena silinder terapung diam, $mg = F_A \\implies m = F_A / 9{,}81$. Massa jenis kayu bisa dicari cepat dari $\\rho_{\\text{kayu}} = \\rho_{\\text{laut}}(h/H)$ atau $m / (A\\cdot H)$, lalu bulatkan ke $2$ angka penting!'
      ],
      en: [
        '<strong>Step 1 (Pressure Explanation & Upthrust):</strong> For <em>Explain</em> (a), link depth to $P = \\rho g h$: bottom face is deeper $\\to$ higher upward pressure than top $\\to$ net upward force. For (b), use submerged depth $h = 0.18\\text{ m}$ in $\\Delta P = \\rho g h$, then $F_A = \\Delta P \\cdot A$.',
        '<strong>Step 2 (Mass & Density):</strong> Floating equilibrium gives $mg = F_A \\implies m = F_A / 9.81$. Find wood density via $\\rho_{\\text{wood}} = \\rho_{\\text{sea}}(h/H)$ or $m / (A\\cdot H)$ and round to 2 s.f.!'
      ]
    }
  };
})();
