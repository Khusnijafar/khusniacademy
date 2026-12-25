// ==========================================================================
// KHUSNI ACADEMY — i18n/qbank.js
// Bank soal Fisika SMA bilingual (ID <-> EN): 181 soal latihan lintas 9 bab
// (Bab 00, Topik X Energi & Iklim, Bab 00B Vektor, & Bab 01–06 Fluida)
// tersinkronisasi dengan ka:quiz:<qid> + 8 soal eksklusif Tryout Paper 1.
// Dipakai oleh Dashboard Kemajuan, Bank Soal Salah, dan Mode Tryout Berwaktu.
// ==========================================================================

(function () {
  'use strict';

  window.KA_TOPICS = [
  {
    "key": "ukur",
    "chapter": "fundamental",
    "href": "fundamental.html#pengukuran-cambridge",
    "id": "Alat Ukur, Ketidakpastian & AP",
    "en": "Instruments, Uncertainties & s.f."
  },
  {
    "key": "dimensi",
    "chapter": "fundamental",
    "href": "fundamental.html#analisis-dimensi",
    "id": "Analisis Dimensi & Scaling",
    "en": "Dimensional Analysis & Scaling"
  },
  {
    "key": "ebt-sankey",
    "chapter": "iklim",
    "href": "energi-iklim.html#sumber-energi",
    "id": "Sumber EBT, Asal Matahari & Diagram Sankey",
    "en": "Renewable Resources, Sun Origins & Sankey"
  },
  {
    "key": "daya-ebt",
    "chapter": "iklim",
    "href": "energi-iklim.html#fisika-ebt",
    "id": "Fisika Daya Surya, Turbin Angin (v³) & PLTA",
    "en": "Solar PV, Cubic Wind Power & Hydro Physics"
  },
  {
    "key": "efek-rumah-kaca",
    "chapter": "iklim",
    "href": "energi-iklim.html#efek-rumah-kaca",
    "id": "Efek Rumah Kaca, Albedo & Radiasi Iklim",
    "en": "Greenhouse Effect, Albedo & Climate Radiation"
  },
  {
    "key": "vektor-grafis",
    "chapter": "vektor",
    "href": "vektor.html#grafis",
    "id": "Skalar vs Vektor & Metode Grafis",
    "en": "Scalars vs Vectors & Graphical Methods"
  },
  {
    "key": "vektor-komponen",
    "chapter": "vektor",
    "href": "vektor.html#komponen",
    "id": "Penguraian Komponen, Vektor Satuan & 3 Gaya",
    "en": "Components, Unit Vectors & 3-Force Equilibrium"
  },
  {
    "key": "vektor-perkalian",
    "chapter": "vektor",
    "href": "vektor.html#perkalian",
    "id": "Perkalian Titik (Dot) & Silang (Cross)",
    "en": "Dot & Cross Vector Products"
  },
  {
    "key": "gerak-grafik",
    "chapter": "kinematika",
    "href": "kinematika.html#grafik",
    "id": "Konsep, Grafik Gerak & Relatif",
    "en": "Motion Concepts, Graphs & Relative"
  },
  {
    "key": "glbb",
    "chapter": "kinematika",
    "href": "kinematika.html#glbb",
    "id": "GLBB, SUVAT & Gerak Vertikal",
    "en": "SUVAT & Vertical Free Fall"
  },
  {
    "key": "parabola",
    "chapter": "kinematika",
    "href": "kinematika.html#parabola",
    "id": "Gerak Parabola 2D",
    "en": "2D Projectile Motion"
  },
  {
    "key": "newton-dbb",
    "chapter": "dinamika",
    "href": "dinamika.html#newton2",
    "id": "Hukum Newton, Drag & DBB",
    "en": "Newton’s Laws, Drag & FBD"
  },
  {
    "key": "gesekan",
    "chapter": "dinamika",
    "href": "dinamika.html#gesek",
    "id": "Gaya Gesek & Bidang Miring",
    "en": "Friction & Inclined Planes"
  },
  {
    "key": "sistem-benda",
    "chapter": "dinamika",
    "href": "dinamika.html#bedah-soal",
    "id": "Sistem Benda & Mesin Atwood",
    "en": "Coupled Systems & Atwood Machine"
  },
  {
    "key": "usaha-daya",
    "chapter": "energi",
    "href": "energi.html#usaha",
    "id": "Usaha, Grafik F–x, Daya & Efisiensi",
    "en": "Work, F–x Graphs, Power & Efficiency"
  },
  {
    "key": "kekekalan-energi",
    "chapter": "energi",
    "href": "energi.html#kekekalan",
    "id": "Kekekalan Energi, Pegas & Loop",
    "en": "Energy Conservation, Springs & Loops"
  },
  {
    "key": "impuls-p",
    "chapter": "momentum",
    "href": "momentum.html#impuls",
    "id": "Momentum Linear, Impuls & Roket",
    "en": "Linear Momentum, Impulse & Rockets"
  },
  {
    "key": "tumbukan",
    "chapter": "momentum",
    "href": "momentum.html#kekekalan-p",
    "id": "Tumbukan Elastis/Tak Elastis & CM",
    "en": "Elastic/Inelastic Collisions & CM"
  },
  {
    "key": "melingkar",
    "chapter": "rotasi",
    "href": "rotasi.html#melingkar",
    "id": "Gerak Melingkar & Sentripetal",
    "en": "Circular Motion & Centripetal Force"
  },
  {
    "key": "torsi-inersia",
    "chapter": "rotasi",
    "href": "rotasi.html#torsi",
    "id": "Torsi, Kopel & Momen Inersia",
    "en": "Torque, Couples & Moment of Inertia"
  },
  {
    "key": "gravitasi",
    "chapter": "rotasi",
    "href": "rotasi.html#gravitasi",
    "id": "Momentum Sudut & Gravitasi Kepler",
    "en": "Angular Momentum & Kepler Gravity"
  },
  {
    "key": "hidrostatis",
    "chapter": "fluida",
    "href": "fluida.html#hidrostatis",
    "id": "Tekanan Hidrostatis, Pascal & Bendungan",
    "en": "Hydrostatic Pressure, Pascal & Dams"
  },
  {
    "key": "archimedes",
    "chapter": "fluida",
    "href": "fluida.html#archimedes",
    "id": "Gaya Apung Archimedes & Fluida Statis",
    "en": "Archimedes Upthrust & Static Equilibrium"
  },
  {
    "key": "bernoulli",
    "chapter": "fluida",
    "href": "fluida.html#dinamis",
    "id": "Kontinuitas, Asas Bernoulli & Torricelli",
    "en": "Continuity, Bernoulli & Torricelli"
  }
];

  window.KA_QBANK = [
  {
    "qid": "fnd-m1",
    "chapter": "fundamental",
    "tier": "mudah",
    "topic": "ukur",
    "answer": "C",
    "id": {
      "q": "Manakah di bawah ini yang merupakan kelompok <strong>besaran pokok SI</strong> seluruhnya?",
      "opts": {
        "A": "Panjang, kecepatan, dan waktu",
        "B": "Massa, gaya, dan suhu",
        "C": "Massa, waktu, suhu, dan kuat arus listrik",
        "D": "Energi, panjang, dan jumlah zat"
      },
      "exp": "Tujuh besaran pokok SI adalah panjang, massa, waktu, suhu, kuat arus listrik, intensitas cahaya, dan jumlah zat. Kecepatan, gaya, dan energi merupakan besaran turunan."
    },
    "en": {
      "q": "Which of the following consists <strong>entirely of SI base quantities</strong>?",
      "opts": {
        "A": "Length, velocity, and time",
        "B": "Mass, force, and temperature",
        "C": "Mass, time, temperature, and electric current",
        "D": "Energy, length, and amount of substance"
      },
      "exp": "The seven SI base quantities are length, mass, time, temperature, electric current, luminous intensity, and amount of substance. Velocity, force, and energy are derived quantities."
    }
  },
  {
    "qid": "fnd-m2",
    "chapter": "fundamental",
    "tier": "mudah",
    "topic": "dimensi",
    "answer": "B",
    "id": {
      "q": "Dimensi dari <strong>energi kinetik</strong> $E_k = \\tfrac12 m v^2$ adalah&hellip;",
      "opts": {
        "A": "$[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]$",
        "B": "$[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-2}]$",
        "C": "$[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}]$",
        "D": "$[\\text{M}^2\\,\\text{L}\\,\\text{T}^{-2}]$"
      },
      "exp": "Angka $\\tfrac12$ tak berdimensi. Massa berdimensi $[\\text{M}]$ dan kecepatan $[\\text{L}\\,\\text{T}^{-1}]$, sehingga $[v^2] = [\\text{L}^2\\,\\text{T}^{-2}]$. Hasil kalinya $[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-2}]$."
    },
    "en": {
      "q": "The dimensions of <strong>kinetic energy</strong> $E_k = \\tfrac12 m v^2$ are&hellip;",
      "opts": {
        "A": "$[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]$",
        "B": "$[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-2}]$",
        "C": "$[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}]$",
        "D": "$[\\text{M}^2\\,\\text{L}\\,\\text{T}^{-2}]$"
      },
      "exp": "The factor $\\tfrac12$ is dimensionless. Mass has dimension $[\\text{M}]$ and velocity $[\\text{L}\\,\\text{T}^{-1}]$, so $[v^2] = [\\text{L}^2\\,\\text{T}^{-2}]$. Multiplying gives $[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-2}]$."
    }
  },
  {
    "qid": "fnd-m3",
    "chapter": "fundamental",
    "tier": "mudah",
    "topic": "ukur",
    "answer": "D",
    "id": {
      "q": "Hasil pengukuran tebal pelat logam tercatat sebagai $0{,}04050\\text{ m}$. Berapakah jumlah <strong>angka penting</strong> (<em>significant figures</em>) pada bacaan tersebut?",
      "opts": {
        "A": "$6$",
        "B": "$2$",
        "C": "$3$",
        "D": "$4$"
      },
      "exp": "Nol di depan ($0{,}0$) bukan angka penting, sedangkan nol apit ($4\\mathbf{0}5$) dan nol di ujung desimal ($5\\mathbf{0}$) adalah angka penting. Dalam notasi ilmiah: $4{,}050 \\times 10^{-2}\\text{ m}$ &rarr; tepat <strong>$4$ angka penting</strong>!"
    },
    "en": {
      "q": "A metal sheet’s thickness is recorded as $0.04050\\text{ m}$. How many <strong>significant figures</strong> does this reading have?",
      "opts": {
        "A": "$6$",
        "B": "$2$",
        "C": "$3$",
        "D": "$4$"
      },
      "exp": "Leading zeros ($0.0$) are not significant, while trapped zeros ($4\\mathbf{0}5$) and trailing decimal zeros ($5\\mathbf{0}$) are significant. In scientific notation: $4.050 \\times 10^{-2}\\text{ m}$ &rarr; exactly <strong>$4$ significant figures</strong>!"
    }
  },
  {
    "qid": "fnd-m4",
    "chapter": "fundamental",
    "tier": "mudah",
    "topic": "ukur",
    "answer": "A",
    "id": {
      "q": "Sebuah mikrometer sekrup memiliki Nilai Skala Terkecil ($\\text{NST}$) sebesar $0{,}01\\text{ mm}$. Berapakah ketidakpastian pengukuran tunggal ($\\Delta x = \\tfrac12\\text{ NST}$)-nya?",
      "opts": {
        "A": "$0{,}005\\text{ mm}$",
        "B": "$0{,}01\\text{ mm}$",
        "C": "$0{,}05\\text{ mm}$",
        "D": "$0{,}5\\text{ mm}$"
      },
      "exp": "Untuk alat ukur analog tunggal, ketidakpastian baku $\\Delta x = \\tfrac12 \\times \\text{NST} = \\tfrac12 \\times 0{,}01\\text{ mm} = 0{,}005\\text{ mm}$."
    },
    "en": {
      "q": "A micrometer screw gauge has a smallest scale division (resolution) of $0.01\\text{ mm}$. What is its standard single-reading uncertainty ($\\Delta x = \\tfrac12\\text{ resolution}$)?",
      "opts": {
        "A": "$0.005\\text{ mm}$",
        "B": "$0.01\\text{ mm}$",
        "C": "$0.05\\text{ mm}$",
        "D": "$0.5\\text{ mm}$"
      },
      "exp": "For a single analog scale reading, standard uncertainty is $\\Delta x = \\tfrac12 \\times 0.01\\text{ mm} = 0.005\\text{ mm}$."
    }
  },
  {
    "qid": "fnd-s1",
    "chapter": "fundamental",
    "tier": "sedang",
    "topic": "dimensi",
    "answer": "B",
    "id": {
      "q": "Posisi sebuah partikel memenuhi $x(t) = P\\,t + Q\\,t^3$, dengan $x$ dalam meter dan $t$ dalam sekon. Satuan SI dari tetapan $Q$ adalah&hellip;",
      "opts": {
        "A": "$\\text{m/s}^2$",
        "B": "$\\text{m/s}^3$",
        "C": "$\\text{m}\\cdot\\text{s}^3$",
        "D": "$\\text{m/s}$"
      },
      "exp": "Menurut homogenitas dimensi, setiap suku yang dijumlahkan harus berdimensi sama dengan $x$ (meter). Maka $[Q\\,t^3] = \\text{m} \\implies [Q] = \\text{m/s}^3$ (besaran ini dikenal sebagai <em>jerk</em> atau sentakan!)."
    },
    "en": {
      "q": "A particle’s position obeys $x(t) = P\\,t + Q\\,t^3$, with $x$ in meters and $t$ in seconds. The SI unit of constant $Q$ is&hellip;",
      "opts": {
        "A": "$\\text{m/s}^2$",
        "B": "$\\text{m/s}^3$",
        "C": "$\\text{m}\\cdot\\text{s}^3$",
        "D": "$\\text{m/s}$"
      },
      "exp": "By dimensional homogeneity, every added term must share the dimension of $x$ (meters). Thus $[Q\\,t^3] = \\text{m} \\implies [Q] = \\text{m/s}^3$ (physically known as <em>jerk</em>!)."
    }
  },
  {
    "qid": "fnd-s2",
    "chapter": "fundamental",
    "tier": "sedang",
    "topic": "ukur",
    "answer": "C",
    "id": {
      "q": "Dua batang diukur panjangnya: $L_1 = (20{,}0 \\pm 0{,}2)\\text{ cm}$ dan $L_2 = (12{,}0 \\pm 0{,}1)\\text{ cm}$. Berapakah selisih panjang $L_1 - L_2$ beserta ketidakpastiannya?",
      "opts": {
        "A": "$(8{,}0 \\pm 0{,}1)\\text{ cm}$",
        "B": "$(8{,}0 \\pm 0{,}2)\\text{ cm}$",
        "C": "$(8{,}0 \\pm 0{,}3)\\text{ cm}$",
        "D": "$(32{,}0 \\pm 0{,}3)\\text{ cm}$"
      },
      "exp": "Jebakan paling terkenal di Cambridge 9702! Meski besaran utamanya dikurangkan ($20{,}0 - 12{,}0 = 8{,}0\\text{ cm}$), <strong>ketidakpastian mutlak selalu DIJUMLAHKAN</strong>: $\\Delta(L_1 - L_2) = 0{,}2 + 0{,}1 = 0{,}3\\text{ cm}$!"
    },
    "en": {
      "q": "Two rods are measured as $L_1 = (20.0 \\pm 0.2)\\text{ cm}$ and $L_2 = (12.0 \\pm 0.1)\\text{ cm}$. What is the difference $L_1 - L_2$ with its uncertainty?",
      "opts": {
        "A": "$(8.0 \\pm 0.1)\\text{ cm}$",
        "B": "$(8.0 \\pm 0.2)\\text{ cm}$",
        "C": "$(8.0 \\pm 0.3)\\text{ cm}$",
        "D": "$(32.0 \\pm 0.3)\\text{ cm}$"
      },
      "exp": "Cambridge 9702’s favorite trap! Even when subtracting the central values ($20.0 - 12.0 = 8.0\\text{ cm}$), <strong>absolute uncertainties ALWAYS ADD</strong>: $\\Delta(L_1 - L_2) = 0.2 + 0.1 = 0.3\\text{ cm}$!"
    }
  },
  {
    "qid": "fnd-s3",
    "chapter": "fundamental",
    "tier": "sedang",
    "topic": "dimensi",
    "answer": "D",
    "id": {
      "q": "Hukum Gravitasi Umum Newton menyatakan $F = G\\dfrac{m_1 m_2}{r^2}$. Dimensi dari tetapan gravitasi universal $G$ adalah&hellip;",
      "opts": {
        "A": "$[\\text{M}\\,\\text{L}^3\\,\\text{T}^{-2}]$",
        "B": "$[\\text{M}^{-1}\\,\\text{L}^2\\,\\text{T}^{-2}]$",
        "C": "$[\\text{M}^{-2}\\,\\text{L}^3\\,\\text{T}^{-2}]$",
        "D": "$[\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}]$"
      },
      "exp": "Tata ulang: $G = \\dfrac{F\\,r^2}{m_1 m_2}$. Masukkan dimensi: $[G] = \\dfrac{[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}][\\text{L}^2]}{[\\text{M}^2]} = [\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}]$."
    },
    "en": {
      "q": "Newton’s Law of Universal Gravitation states $F = G\\dfrac{m_1 m_2}{r^2}$. The dimensions of the universal gravitational constant $G$ are&hellip;",
      "opts": {
        "A": "$[\\text{M}\\,\\text{L}^3\\,\\text{T}^{-2}]$",
        "B": "$[\\text{M}^{-1}\\,\\text{L}^2\\,\\text{T}^{-2}]$",
        "C": "$[\\text{M}^{-2}\\,\\text{L}^3\\,\\text{T}^{-2}]$",
        "D": "$[\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}]$"
      },
      "exp": "Rearrange: $G = \\dfrac{F\\,r^2}{m_1 m_2}$. Substitute dimensions: $[G] = \\dfrac{[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}][\\text{L}^2]}{[\\text{M}^2]} = [\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}]$."
    }
  },
  {
    "qid": "fnd-s4",
    "chapter": "fundamental",
    "tier": "sedang",
    "topic": "dimensi",
    "answer": "A",
    "id": {
      "q": "Simpangan gelombang berjalan dinyatakan oleh $y = A\\sin(kx - \\omega t)$, dengan $x$ dan $y$ dalam meter. Satuan dari bilangan gelombang $k$ adalah&hellip;",
      "opts": {
        "A": "$\\text{m}^{-1}$ (rad/m)",
        "B": "$\\text{m}$",
        "C": "$\\text{m/s}$",
        "D": "$\\text{s}^{-1}$"
      },
      "exp": "Argumen di dalam fungsi sinus wajib tak berdimensi! Karena $x$ bersatuan $\\text{m}$, maka $kx$ tak berdimensi hanya jika $k$ bersatuan $\\text{m}^{-1}$ (radian per meter)."
    },
    "en": {
      "q": "A traveling wave is described by $y = A\\sin(kx - \\omega t)$, with $x$ and $y$ in meters. The unit of the wave number $k$ is&hellip;",
      "opts": {
        "A": "$\\text{m}^{-1}$ (rad/m)",
        "B": "$\\text{m}$",
        "C": "$\\text{m/s}$",
        "D": "$\\text{s}^{-1}$"
      },
      "exp": "The argument inside the sine function must be dimensionless! Since $x$ has units of $\\text{m}$, $kx$ is dimensionless only if $k$ has units of $\\text{m}^{-1}$ (radians per meter)."
    }
  },
  {
    "qid": "fnd-x1",
    "chapter": "fundamental",
    "tier": "sulit",
    "topic": "ukur",
    "answer": "C",
    "id": {
      "q": "Sisi sebuah kubus logam diukur dengan ketidakpastian persentase $2\\%$. Berapakah ketidakpastian persentase dari <strong>volume kubus</strong> $V = s^3$?",
      "opts": {
        "A": "$2\\%$",
        "B": "$8\\%$",
        "C": "$6\\%$",
        "D": "$4\\%$"
      },
      "exp": "Aturan rambat pangkat: untuk $V = s^3$, berlaku $\\frac{\\Delta V}{V} = 3\\,\\frac{\\Delta s}{s} = 3 \\times 2\\% = \\mathbf{6\\%}$ (bukan $2^3 = 8\\%$!)."
    },
    "en": {
      "q": "The edge length of a metal cube is measured with a $2\\%$ percentage uncertainty. What is the percentage uncertainty in its <strong>volume</strong> $V = s^3$?",
      "opts": {
        "A": "$2\\%$",
        "B": "$8\\%$",
        "C": "$6\\%$",
        "D": "$4\\%$"
      },
      "exp": "Power-propagation rule: for $V = s^3$, $\\frac{\\Delta V}{V} = 3\\,\\frac{\\Delta s}{s} = 3 \\times 2\\% = \\mathbf{6\\%}$ (not $2^3 = 8\\%$!)."
    }
  },
  {
    "qid": "fnd-x2",
    "chapter": "fundamental",
    "tier": "sulit",
    "topic": "dimensi",
    "answer": "B",
    "id": {
      "q": "Gaya hambat udara pada mobil berkecepatan tinggi memenuhi $F_d = c\\,\\rho\\,A\\,v^n$, dengan $c$ konstanta murni, $\\rho$ massa jenis udara ($\\text{kg/m}^3$), $A$ luas penampang ($\\text{m}^2$), dan $v$ kelajuan ($\\text{m/s}$). Nilai eksponen $n$ adalah&hellip;",
      "opts": {
        "A": "$1$",
        "B": "$2$",
        "C": "$3$",
        "D": "$1/2$"
      },
      "exp": "Samakan dimensi: $[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}] = [\\text{M}\\,\\text{L}^{-3}][\\text{L}^2][\\text{L}\\,\\text{T}^{-1}]^n = [\\text{M}\\,\\text{L}^{n-1}\\,\\text{T}^{-n}]$. Dari pangkat $\\text{T}$ langsung diperoleh $-2 = -n \\implies n = 2$ (dan pangkat $\\text{L}$ juga cocok: $n - 1 = 1$)."
    },
    "en": {
      "q": "Air drag on a high-speed car obeys $F_d = c\\,\\rho\\,A\\,v^n$, where $c$ is a pure number, $\\rho$ is air density ($\\text{kg/m}^3$), $A$ is cross-sectional area ($\\text{m}^2$), and $v$ is speed ($\\text{m/s}$). The exponent $n$ equals&hellip;",
      "opts": {
        "A": "$1$",
        "B": "$2$",
        "C": "$3$",
        "D": "$1/2$"
      },
      "exp": "Match dimensions: $[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}] = [\\text{M}\\,\\text{L}^{-3}][\\text{L}^2][\\text{L}\\,\\text{T}^{-1}]^n = [\\text{M}\\,\\text{L}^{n-1}\\,\\text{T}^{-n}]$. Matching $\\text{T}$ immediately gives $-2 = -n \\implies n = 2$ (and $\\text{L}$ matches too: $n - 1 = 1$)."
    }
  },
  {
    "qid": "fnd-x3",
    "chapter": "fundamental",
    "tier": "sulit",
    "topic": "ukur",
    "answer": "A",
    "id": {
      "q": "Jangka sorong ($\\text{NST} = 0{,}01\\text{ cm}$) memiliki <em>zero error</em> sebesar $+0{,}03\\text{ cm}$ saat rahang rapat. Saat mengukur kelereng, skala utama terbaca $2{,}3\\text{ cm}$ dan garis nonius ke-$6$ berimpit lurus. Diameter sejati kelereng adalah&hellip;",
      "opts": {
        "A": "$2{,}33\\text{ cm}$",
        "B": "$2{,}39\\text{ cm}$",
        "C": "$2{,}36\\text{ cm}$",
        "D": "$2{,}27\\text{ cm}$"
      },
      "exp": "Bacaan mentah $= 2{,}3 + 6(0{,}01) = 2{,}36\\text{ cm}$. Karena <em>zero error</em> positif ($+0{,}03\\text{ cm}$), kurangkan galat sistematisnya: $d = 2{,}36 - 0{,}03 = \\mathbf{2{,}33\\text{ cm}}$!"
    },
    "en": {
      "q": "A Vernier caliper (resolution $0.01\\text{ cm}$) has a zero error of $+0.03\\text{ cm}$ when closed. Measuring a marble gives main scale $2.3\\text{ cm}$ and the $6\\text{th}$ Vernier mark aligned. What is the marble’s true diameter?",
      "opts": {
        "A": "$2.33\\text{ cm}$",
        "B": "$2.39\\text{ cm}$",
        "C": "$2.36\\text{ cm}$",
        "D": "$2.27\\text{ cm}$"
      },
      "exp": "Raw reading $= 2.3 + 6(0.01) = 2.36\\text{ cm}$. Subtracting the $+0.03\\text{ cm}$ systematic zero error gives $d = 2.36 - 0.03 = \\mathbf{2.33\\text{ cm}}$!"
    }
  },
  {
    "qid": "fnd-x4",
    "chapter": "fundamental",
    "tier": "sulit",
    "topic": "ukur",
    "answer": "D",
    "id": {
      "q": "Hasil eksperimen percepatan gravitasi menghasilkan nilai pusat $g = 9{,}836\\text{ m/s}^2$ dengan ketidakpastian mutlak $\\Delta g = 0{,}241\\text{ m/s}^2$. Cara penulisan baku sesuai standar Cambridge 9702 adalah&hellip;",
      "opts": {
        "A": "$(9{,}836 \\pm 0{,}241)\\text{ m/s}^2$",
        "B": "$(9{,}84 \\pm 0{,}2)\\text{ m/s}^2$",
        "C": "$(10 \\pm 0{,}2)\\text{ m/s}^2$",
        "D": "$(9{,}8 \\pm 0{,}2)\\text{ m/s}^2$"
      },
      "exp": "Aturan emas pelaporan data: bulatkan $\\Delta g$ ke $1$ angka penting dahulu ($0{,}241 \\to 0{,}2$, satu desimal), lalu samakan presisi desimal nilai pusatnya ($9{,}836 \\to 9{,}8$): <strong>$(9{,}8 \\pm 0{,}2)\\text{ m/s}^2$</strong>!"
    },
    "en": {
      "q": "A free-fall experiment yields central value $g = 9.836\\text{ m/s}^2$ and absolute uncertainty $\\Delta g = 0.241\\text{ m/s}^2$. How should it be reported to Cambridge 9702 standards?",
      "opts": {
        "A": "$(9.836 \\pm 0.241)\\text{ m/s}^2$",
        "B": "$(9.84 \\pm 0.2)\\text{ m/s}^2$",
        "C": "$(10 \\pm 0.2)\\text{ m/s}^2$",
        "D": "$(9.8 \\pm 0.2)\\text{ m/s}^2$"
      },
      "exp": "Golden reporting rule: round $\\Delta g$ to $1$ s.f. first ($0.241 \\to 0.2$, one decimal place), then match the central value to the same decimal place ($9.836 \\to 9.8$): <strong>$(9.8 \\pm 0.2)\\text{ m/s}^2$</strong>!"
    }
  },
  {
    "qid": "fnd-o1",
    "chapter": "fundamental",
    "tier": "olimpiade",
    "topic": "dimensi",
    "answer": "B",
    "id": {
      "q": "Sebuah tetes air hujan berbentuk bola berosilasi akibat tegangan permukaan $\\gamma$ (didefinisikan sebagai gaya per satuan panjang, $\\text{N/m}$). Jika frekuensi osilasinya $f$ hanya bergantung pada $\\gamma$, massa jenis air $\\rho$, dan jari-jari tetes $R$, maka $f$ sebanding dengan&hellip;",
      "opts": {
        "A": "$\\sqrt{\\dfrac{\\gamma}{\\rho\\,R^2}}$",
        "B": "$\\sqrt{\\dfrac{\\gamma}{\\rho\\,R^3}}$",
        "C": "$\\sqrt{\\dfrac{\\gamma\\,R}{\\rho}}$",
        "D": "$\\dfrac{\\gamma}{\\rho\\,R^3}$"
      },
      "exp": "Dimensi $[\\gamma] = \\dfrac{[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]}{[\\text{L}]} = [\\text{M}\\,\\text{T}^{-2}]$, $[\\rho] = [\\text{M}\\,\\text{L}^{-3}]$, $[R] = [\\text{L}]$, dan target $[f] = [\\text{T}^{-1}]$. Tulis $f \\propto \\gamma^a \\rho^b R^c$: pangkat $\\text{T}$ memberi $-2a = -1 \\implies a = 1/2$. Pangkat $\\text{M}$ memberi $a + b = 0 \\implies b = -1/2$. Pangkat $\\text{L}$ memberi $-3b + c = 0 \\implies c = 3b = -3/2$. Jadi $f \\propto \\sqrt{\\gamma / (\\rho R^3)}$ (Rumus Rayleigh!)."
    },
    "en": {
      "q": "A spherical raindrop oscillates under surface tension $\\gamma$ (defined as force per unit length, $\\text{N/m}$). If its oscillation frequency $f$ depends only on $\\gamma$, water density $\\rho$, and drop radius $R$, then $f$ is proportional to&hellip;",
      "opts": {
        "A": "$\\sqrt{\\dfrac{\\gamma}{\\rho\\,R^2}}$",
        "B": "$\\sqrt{\\dfrac{\\gamma}{\\rho\\,R^3}}$",
        "C": "$\\sqrt{\\dfrac{\\gamma\\,R}{\\rho}}$",
        "D": "$\\dfrac{\\gamma}{\\rho\\,R^3}$"
      },
      "exp": "Dimensions: $[\\gamma] = \\dfrac{[\\text{M}\\,\\text{L}\\,\\text{T}^{-2}]}{[\\text{L}]} = [\\text{M}\\,\\text{T}^{-2}]$, $[\\rho] = [\\text{M}\\,\\text{L}^{-3}]$, $[R] = [\\text{L}]$, target $[f] = [\\text{T}^{-1}]$. Write $f \\propto \\gamma^a \\rho^b R^c$: matching $\\text{T}$ gives $-2a = -1 \\implies a = 1/2$; matching $\\text{M}$ gives $a + b = 0 \\implies b = -1/2$; matching $\\text{L}$ gives $-3b + c = 0 \\implies c = -3/2$. Hence $f \\propto \\sqrt{\\gamma / (\\rho R^3)}$ (Rayleigh’s formula!)."
    }
  },
  {
    "qid": "fnd-o2",
    "chapter": "fundamental",
    "tier": "olimpiade",
    "topic": "dimensi",
    "answer": "C",
    "id": {
      "q": "Max Planck mencari besaran &ldquo;panjang fundamental alam semesta&rdquo; (kini disebut <em>Panjang Planck</em> $\\ell_P$) yang dibentuk hanya dari konstanta gravitasi $G$ ($[\\text{M}^{-1}\\text{L}^3\\text{T}^{-2}]$), laju cahaya $c$ ($[\\text{L}\\,\\text{T}^{-1}]$), dan konstanta Planck tereduksi $\\hbar$ yang berdimensi energi $\\times$ waktu ($[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}]$). Bentuk kombinasi yang tepat adalah&hellip;",
      "opts": {
        "A": "$\\sqrt{\\dfrac{\\hbar\\,G}{c^2}}$",
        "B": "$\\sqrt{\\dfrac{\\hbar\\,c}{G}}$",
        "C": "$\\sqrt{\\dfrac{\\hbar\\,G}{c^3}}$",
        "D": "$\\dfrac{\\hbar\\,G}{c^3}$"
      },
      "exp": "Singkirkan $[\\text{M}]$ lebih dulu dengan mengalikan $\\hbar \\cdot G$: $[\\hbar G] = [\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}][\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}] = [\\text{L}^5\\,\\text{T}^{-3}]$. Agar $[\\text{T}^{-3}]$ hilang, bagi dengan $c^3$ ($[\\text{L}^3\\,\\text{T}^{-3}]$): $\\;[\\hbar G / c^3] = [\\text{L}^2]$. Akarkan untuk mendapat $[\\text{L}]$: $\\;\\ell_P = \\sqrt{\\hbar G / c^3} \\approx 1{,}6 \\times 10^{-35}\\text{ m}$!"
    },
    "en": {
      "q": "Max Planck sought a &ldquo;fundamental length of the universe&rdquo; (now called the <em>Planck Length</em> $\\ell_P$) built solely from Newton’s constant $G$ ($[\\text{M}^{-1}\\text{L}^3\\text{T}^{-2}]$), the speed of light $c$ ($[\\text{L}\\,\\text{T}^{-1}]$), and reduced Planck’s constant $\\hbar$ with dimensions of energy $\\times$ time ($[\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}]$). The right combination is&hellip;",
      "opts": {
        "A": "$\\sqrt{\\dfrac{\\hbar\\,G}{c^2}}$",
        "B": "$\\sqrt{\\dfrac{\\hbar\\,c}{G}}$",
        "C": "$\\sqrt{\\dfrac{\\hbar\\,G}{c^3}}$",
        "D": "$\\dfrac{\\hbar\\,G}{c^3}$"
      },
      "exp": "Cancel $[\\text{M}]$ first by multiplying $\\hbar \\cdot G$: $[\\hbar G] = [\\text{M}\\,\\text{L}^2\\,\\text{T}^{-1}][\\text{M}^{-1}\\,\\text{L}^3\\,\\text{T}^{-2}] = [\\text{L}^5\\,\\text{T}^{-3}]$. To cancel $[\\text{T}^{-3}]$, divide by $c^3$ ($[\\text{L}^3\\,\\text{T}^{-3}]$): $[\\hbar G / c^3] = [\\text{L}^2]$. Take the square root to get $[\\text{L}]$: $\\ell_P = \\sqrt{\\hbar G / c^3} \\approx 1.6 \\times 10^{-35}\\text{ m}$!"
    }
  },
  {
    "qid": "fnd-o3",
    "chapter": "fundamental",
    "tier": "olimpiade",
    "topic": "dimensi",
    "answer": "A",
    "id": {
      "q": "Dengan menggunakan aproksimasi deret binomial $(1+x)^n \\approx 1 + nx$ untuk $|x| \\ll 1$, nilai pendekatan terbaik dari $\\dfrac{1}{\\sqrt{1 - 0{,}02}}$ tanpa kalkulator adalah&hellip;",
      "opts": {
        "A": "$1{,}01$",
        "B": "$0{,}99$",
        "C": "$1{,}02$",
        "D": "$1{,}005$"
      },
      "exp": "Tulis $(1 - 0{,}02)^{-1/2}$ dengan $x = -0{,}02$ dan $n = -1/2$. Maka $(1 + x)^n \\approx 1 + (-1/2)(-0{,}02) = 1 + 0{,}01 = 1{,}01$ (nilai kalkulatornya $1{,}01015\\dots$ &mdash; akurat sampai empat angka penting dalam 3 detik! Ini persis rumus faktor relativitas Lorentz $\\gamma$ pada laju rendah)."
    },
    "en": {
      "q": "Using the binomial approximation $(1+x)^n \\approx 1 + nx$ for $|x| \\ll 1$, the best mental estimate of $\\dfrac{1}{\\sqrt{1 - 0.02}}$ without a calculator is&hellip;",
      "opts": {
        "A": "$1.01$",
        "B": "$0.99$",
        "C": "$1.02$",
        "D": "$1.005$"
      },
      "exp": "Rewrite as $(1 - 0.02)^{-1/2}$ with $x = -0.02$ and $n = -1/2$. Then $(1 + x)^n \\approx 1 + (-1/2)(-0.02) = 1 + 0.01 = 1.01$ (exact value $1.01015\\dots$ &mdash; accurate to four significant figures in 3 seconds! This is the low-speed expansion of the relativistic Lorentz factor $\\gamma$)."
    }
  },
  {
    "qid": "fnd-o4",
    "chapter": "fundamental",
    "tier": "olimpiade",
    "topic": "dimensi",
    "answer": "D",
    "id": {
      "q": "Sebuah partikel mengorbit di bawah gaya sentral $F(r) = -k\\,r^2$ ($k$ konstanta positif). Jika jari-jari orbit lingkaran diperbesar menjadi $4$ kali semula, bagaimana perbandingan kelajuan orbit barunya terhadap kelajuan semula?",
      "opts": {
        "A": "$2$ kali semula",
        "B": "$4$ kali semula",
        "C": "$16$ kali semula",
        "D": "$8$ kali semula"
      },
      "exp": "Lewat penalaran skala/dimensi percepatan sentripetal ($a \\sim v^2/r$): gaya $m v^2 / r = k r^2 \\implies v^2 \\propto r^3 \\implies v \\propto r^{3/2}$. Bila $r$ menjadi $4$ kali semula, maka $v$ menjadi $4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$ kali semula!"
    },
    "en": {
      "q": "A particle orbits in a circle under a central force $F(r) = -k\\,r^2$ ($k$ a positive constant). If the circular orbital radius is increased to $4$ times its original value, how does the new orbital speed compare to the original speed?",
      "opts": {
        "A": "$2$ times the original",
        "B": "$4$ times the original",
        "C": "$16$ times the original",
        "D": "$8$ times the original"
      },
      "exp": "By scaling centripetal acceleration ($a \\sim v^2/r$): force $m v^2 / r = k r^2 \\implies v^2 \\propto r^3 \\implies v \\propto r^{3/2}$. Scaling $r$ by $4$ multiplies $v$ by $4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$!"
    }
  },
  {
    "qid": "fnd-tt1",
    "chapter": "fundamental",
    "tier": "teka-teki",
    "topic": "dimensi",
    "answer": "C",
    "id": {
      "q": "Seekor semut dan seekor gajah terbuat dari jaringan biologis dengan kerapatan sama. Jika seekor semut diperbesar ukurannya secara proporsional menjadi $100$ kali lebih panjang, lebar, dan tinggi, apa yang terjadi pada kakinya?",
      "opts": {
        "A": "Ia sanggup mengangkat beban $100\\times$ lebih proporsional",
        "B": "Kekuatan kakinya dan berat badannya naik sama cepat",
        "C": "Kakinya patah karena berat naik $100^3\\times$ sedangkan kekuatan otot hanya naik $100^2\\times$",
        "D": "Tidak ada perubahan fisis"
      },
      "exp": "Inilah <em>Hukum Kuadrat-Kubik Galileo (1638)</em>! Kekuatan tulang/otot bergantung pada <strong>luas penampang</strong> ($\\propto L^2$, naik $10.000\\times$), sedangkan massa/berat badan bergantung pada <strong>volume</strong> ($\\propto L^3$, naik $1.000.000\\times$). Itulah alasan biologis mengapa semut punya kaki ramping sementara gajah membutuhkan kaki seperti pilar beton, dan film monster semut raksasa melanggar fisika!"
    },
    "en": {
      "q": "An ant and an elephant are made of biological tissue of similar density. If an ant were scaled up proportionally to $100$ times its length, width, and height, what would happen to its legs?",
      "opts": {
        "A": "It could lift $100\\times$ more relative to its weight",
        "B": "Leg strength and body weight would grow equally fast",
        "C": "Its legs would snap because weight grows $100^3\\times$ while muscle strength grows only $100^2\\times$",
        "D": "Nothing physically changes"
      },
      "exp": "This is <em>Galileo’s Square–Cube Law (1638)</em>! Bone and muscle strength scale with <strong>cross-sectional area</strong> ($\\propto L^2$, up $10{,}000\\times$), whereas body weight scales with <strong>volume</strong> ($\\propto L^3$, up $1{,}000{,}000\\times$). That is why ants have slender legs while elephants need pillar-like legs, and why giant monster-ant movies violate physics!"
    }
  },
  {
    "qid": "fnd-tt2",
    "chapter": "fundamental",
    "tier": "teka-teki",
    "topic": "ukur",
    "answer": "B",
    "id": {
      "q": "<strong>Eksperimen Benjamin Franklin:</strong> Setetes minyak zaitun bervolume $1\\text{ cm}^3$ ($10^{-6}\\text{ m}^3$) dituang ke permukaan danau tenang hingga menyebar menjadi lapisan tipis setebal satu molekul ($\\approx 1\\text{ nm} = 10^{-9}\\text{ m}$). Kira-kira seluas apakah lapisan minyak tersebut?",
      "opts": {
        "A": "$\\sim 1\\text{ m}^2$ (seukuran meja makan)",
        "B": "$\\sim 1000\\text{ m}^2$ (sekitar seperempat lapangan sepak bola!)",
        "C": "$\\sim 10\\text{ m}^2$ (seukuran kamar tidur)",
        "D": "$\\sim 10^6\\text{ m}^2$ (seukuran satu kota kecil)"
      },
      "exp": "Volume tetap: $V = A \\cdot d \\implies A = \\dfrac{V}{d} = \\dfrac{10^{-6}\\text{ m}^3}{10^{-9}\\text{ m}} = \\mathbf{1000\\text{ m}^2}$! Lewat eksperimen sederhana di kolam London tahun 1774, Franklin dan Lord Rayleigh berhasil menaksir ukuran molekul nanometer seabad sebelum mikroskop elektron ada!"
    },
    "en": {
      "q": "<strong>Benjamin Franklin’s Experiment:</strong> A $1\\text{ cm}^3$ ($10^{-6}\\text{ m}^3$) drop of olive oil spreads on a calm pond into a layer just one molecule thick ($\\approx 1\\text{ nm} = 10^{-9}\\text{ m}$). Roughly how large is the slick’s surface area?",
      "opts": {
        "A": "$\\sim 1\\text{ m}^2$ (a dining table)",
        "B": "$\\sim 1000\\text{ m}^2$ (about a quarter of a football pitch!)",
        "C": "$\\sim 10\\text{ m}^2$ (a small bedroom)",
        "D": "$\\sim 10^6\\text{ m}^2$ (a small town)"
      },
      "exp": "Conserving volume: $V = A \\cdot d \\implies A = \\dfrac{10^{-6}\\text{ m}^3}{10^{-9}\\text{ m}} = \\mathbf{1000\\text{ m}^2}$! From this simple pond demo in 1774, Franklin and Lord Rayleigh estimated molecular sizes a century before electron microscopes!"
    }
  },
  {
    "qid": "fnd-tt3",
    "chapter": "fundamental",
    "tier": "teka-teki",
    "topic": "ukur",
    "answer": "B",
    "id": {
      "q": "<strong>Taksiran Fermi:</strong> Berapa orde besaran jumlah lembar kertas HVS yang bila ditumpuk rapi dari permukaan Bumi akan mencapai Bulan ($\\approx 384.000\\text{ km}$)?",
      "opts": {
        "A": "$\\sim 10^9$ lembar (1 miliar)",
        "B": "$\\sim 4 \\times 10^{12}$ lembar (4 triliun)",
        "C": "$\\sim 10^{16}$ lembar",
        "D": "$\\sim 10^7$ lembar"
      },
      "exp": "Satu rim kertas ($500$ lembar) tebalnya sekitar $5\\text{ cm}$, artinya $1$ lembar kertas tebalnya $\\approx 0{,}1\\text{ mm} = 10^{-4}\\text{ m}$. Jarak Bumi–Bulan $\\approx 3{,}84 \\times 10^8\\text{ m}$. Bagi keduanya: $\\dfrac{3{,}84 \\times 10^8}{10^{-4}} \\approx 3{,}84 \\times 10^{12}$ lembar (yang setara melipat selembar kertas raksasa cukup $42$ kali saja karena $2^{42} \\approx 4{,}4 \\times 10^{12}$!)."
    },
    "en": {
      "q": "<strong>Fermi Estimate:</strong> Roughly what order of magnitude of standard printer paper sheets stacked flat from Earth’s surface would reach the Moon ($\\approx 384{,}000\\text{ km}$)?",
      "opts": {
        "A": "$\\sim 10^9$ sheets (1 billion)",
        "B": "$\\sim 4 \\times 10^{12}$ sheets (4 trillion)",
        "C": "$\\sim 10^{16}$ sheets",
        "D": "$\\sim 10^7$ sheets"
      },
      "exp": "One ream ($500$ sheets) is about $5\\text{ cm}$ thick, so $1$ sheet is $\\approx 0.1\\text{ mm} = 10^{-4}\\text{ m}$. Earth–Moon distance $\\approx 3.84 \\times 10^8\\text{ m}$. Divide: $\\dfrac{3.84 \\times 10^8}{10^{-4}} \\approx 3.84 \\times 10^{12}$ sheets (equivalent to folding a giant sheet just $42$ times since $2^{42} \\approx 4.4 \\times 10^{12}$!)."
    }
  },
  {
    "qid": "ikl-m1",
    "chapter": "iklim",
    "tier": "mudah",
    "topic": "ebt-sankey",
    "answer": "C",
    "id": {
      "q": "Manakah kelompok berikut yang seluruhnya merupakan sumber <strong>energi terbarukan</strong> (<em>renewable</em>)?",
      "opts": {
        "A": "Batu bara, angin, dan sinar Matahari",
        "B": "Gas alam, panas bumi, dan PLTA",
        "C": "Surya, angin, panas bumi, dan hidroelektrik (PLTA)",
        "D": "Uranium nuklir, minyak bumi, dan biomassa"
      },
      "exp": "Surya, angin, panas bumi, dan PLTA terus pulih secara alami. Batu bara, minyak bumi, gas alam, dan bijih uranium adalah sumber tak terbarukan."
    },
    "en": {
      "q": "Which group below consists <strong>entirely</strong> of <strong>renewable</strong> energy resources?",
      "opts": {
        "A": "Coal, wind, and sunlight",
        "B": "Natural gas, geothermal, and hydroelectricity",
        "C": "Solar, wind, geothermal, and hydroelectricity",
        "D": "Nuclear uranium, crude oil, and biomass"
      },
      "exp": "Solar, wind, geothermal, and hydroelectric power all replenish naturally; coal, oil, natural gas, and uranium ore are finite non-renewables."
    }
  },
  {
    "qid": "ikl-m2",
    "chapter": "iklim",
    "tier": "mudah",
    "topic": "ebt-sankey",
    "answer": "B",
    "id": {
      "q": "Pada Diagram Sankey sebuah pembangkit listrik, energi masukan bahan bakar adalah $2000\\text{ MJ}$ dan energi panas yang terbuang ke lingkungan $1300\\text{ MJ}$. Berapakah efisiensi pembangkit tersebut?",
      "opts": {
        "A": "$65\\%$",
        "B": "$35\\%$",
        "C": "$70\\%$",
        "D": "$25\\%$"
      },
      "exp": "Energi listrik berguna $= 2000 - 1300 = 700\\text{ MJ}$. Efisiensi $\\eta = \\dfrac{700}{2000}\\times 100\\% = \\mathbf{35\\%}$!"
    },
    "en": {
      "q": "On a power station’s Sankey diagram, fuel energy input is $2000\\text{ MJ}$ and wasted heat released to the surroundings is $1300\\text{ MJ}$. What is the station’s efficiency?",
      "opts": {
        "A": "$65\\%$",
        "B": "$35\\%$",
        "C": "$70\\%$",
        "D": "$25\\%$"
      },
      "exp": "Useful electrical output $= 2000 - 1300 = 700\\text{ MJ}$. Efficiency $\\eta = \\dfrac{700}{2000}\\times 100\\% = \\mathbf{35\\%}$!"
    }
  },
  {
    "qid": "ikl-m3",
    "chapter": "iklim",
    "tier": "mudah",
    "topic": "efek-rumah-kaca",
    "answer": "A",
    "id": {
      "q": "Kelompok gas atmosfer manakah yang merupakan <strong>gas rumah kaca</strong> utama penyerap radiasi inframerah?",
      "opts": {
        "A": "Uap air ($\\text{H}_2\\text{O}$), karbon dioksida ($\\text{CO}_2$), dan metana ($\\text{CH}_4$)",
        "B": "Nitrogen ($\\text{N}_2$), oksigen ($\\text{O}_2$), dan argon ($\\text{Ar}$)",
        "C": "Helium ($\\text{He}$), neon ($\\text{Ne}$), dan hidrogen ($\\text{H}_2$)",
        "D": "Oksigen ($\\text{O}_2$) dan nitrogen ($\\text{N}_2$) saja"
      },
      "exp": "Meski $\\text{N}_2$ dan $\\text{O}_2$ menyusun $99\\%$ udara, molekul diatomik simetrisnya tidak menyerap inframerah Bumi. Penyerap IR utama adalah $\\text{H}_2\\text{O}$, $\\text{CO}_2$, $\\text{CH}_4$, dan $\\text{N}_2\\text{O}$!"
    },
    "en": {
      "q": "Which atmospheric gases are the primary <strong>greenhouse gases</strong> absorbing Earth’s outgoing infrared radiation?",
      "opts": {
        "A": "Water vapour ($\\text{H}_2\\text{O}$), carbon dioxide ($\\text{CO}_2$), and methane ($\\text{CH}_4$)",
        "B": "Nitrogen ($\\text{N}_2$), oxygen ($\\text{O}_2$), and argon ($\\text{Ar}$)",
        "C": "Helium ($\\text{He}$), neon ($\\text{Ne}$), and hydrogen ($\\text{H}_2$)",
        "D": "Oxygen ($\\text{O}_2$) and nitrogen ($\\text{N}_2$) only"
      },
      "exp": "Although $\\text{N}_2$ and $\\text{O}_2$ make up $99\\%$ of air, their symmetric diatomic molecules do not absorb terrestrial IR. Key IR absorbers are $\\text{H}_2\\text{O}$, $\\text{CO}_2$, $\\text{CH}_4$, and $\\text{N}_2\\text{O}$!"
    }
  },
  {
    "qid": "ikl-m4",
    "chapter": "iklim",
    "tier": "mudah",
    "topic": "ebt-sankey",
    "answer": "D",
    "id": {
      "q": "Manakah sumber energi berikut yang asal utamanya adalah <strong>peluruhan radioaktif di dalam kerak dan mantel Bumi</strong> (bukan Matahari)?",
      "opts": {
        "A": "Biomassa kayu",
        "B": "Gelombang laut (ombak)",
        "C": "Batu bara",
        "D": "Panas bumi (geotermal)"
      },
      "exp": "Panas bumi (PLTP) memanfaatkan panas dari peluruhan radioaktif batuan di dalam Bumi — salah satu dari 3 sumber energi yang independen dari Matahari!"
    },
    "en": {
      "q": "Which energy resource originates from <strong>radioactive decay inside Earth’s crust and mantle</strong> rather than from the Sun?",
      "opts": {
        "A": "Wood biomass",
        "B": "Ocean waves",
        "C": "Coal",
        "D": "Geothermal energy"
      },
      "exp": "Geothermal energy taps internal heat from radioactive decay deep underground — one of the 3 non-solar energy resources!"
    }
  },
  {
    "qid": "ikl-s1",
    "chapter": "iklim",
    "tier": "sedang",
    "topic": "daya-ebt",
    "answer": "B",
    "id": {
      "q": "Panel surya seluas $10\\text{ m}^2$ dengan efisiensi $20\\%$ menerima intensitas sinar Matahari $900\\text{ W/m}^2$. Berapakah daya listrik yang dihasilkan panel tersebut?",
      "opts": {
        "A": "$900\\text{ W}$",
        "B": "$1800\\text{ W}$",
        "C": "$9000\\text{ W}$",
        "D": "$4500\\text{ W}$"
      },
      "exp": "$P_{\\text{out}} = \\eta\\,I\\,A = 0{,}20 \\times 900 \\times 10 = \\mathbf{1800\\text{ W} = 1{,}8\\text{ kW}}$."
    },
    "en": {
      "q": "A solar panel of area $10\\text{ m}^2$ and efficiency $20\\%$ receives sunlight at intensity $900\\text{ W/m}^2$. What electrical power does it generate?",
      "opts": {
        "A": "$900\\text{ W}$",
        "B": "$1800\\text{ W}$",
        "C": "$9000\\text{ W}$",
        "D": "$4500\\text{ W}$"
      },
      "exp": "$P_{\\text{out}} = \\eta\\,I\\,A = 0.20 \\times 900 \\times 10 = \\mathbf{1800\\text{ W} = 1.8\\text{ kW}}$."
    }
  },
  {
    "qid": "ikl-s2",
    "chapter": "iklim",
    "tier": "sedang",
    "topic": "daya-ebt",
    "answer": "C",
    "id": {
      "q": "Sebuah PLTA mikro memiliki debit air $Q = 0{,}5\\text{ m}^3/\\text{s}$, tinggi jatuh $h = 20\\text{ m}$, efisiensi $80\\%$ ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). Berapakah daya listrik keluarannya?",
      "opts": {
        "A": "$100\\text{ kW}$",
        "B": "$50\\text{ kW}$",
        "C": "$80\\text{ kW}$",
        "D": "$16\\text{ kW}$"
      },
      "exp": "$P = \\eta\\,\\rho\\,Q\\,g\\,h = 0{,}80 \\times 1000 \\times 0{,}5 \\times 10 \\times 20 = \\mathbf{80\\,000\\text{ W} = 80\\text{ kW}}$."
    },
    "en": {
      "q": "A micro-hydro plant operates with flow rate $Q = 0.5\\text{ m}^3/\\text{s}$, drop height $h = 20\\text{ m}$, and efficiency $80\\%$ ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). What is its electrical power output?",
      "opts": {
        "A": "$100\\text{ kW}$",
        "B": "$50\\text{ kW}$",
        "C": "$80\\text{ kW}$",
        "D": "$16\\text{ kW}$"
      },
      "exp": "$P = \\eta\\,\\rho\\,Q\\,g\\,h = 0.80 \\times 1000 \\times 0.5 \\times 10 \\times 20 = \\mathbf{80\\,000\\text{ W} = 80\\text{ kW}}$."
    }
  },
  {
    "qid": "ikl-s3",
    "chapter": "iklim",
    "tier": "sedang",
    "topic": "daya-ebt",
    "answer": "D",
    "id": {
      "q": "Jika kecepatan angin yang menerpa sebuah turbin angin meningkat menjadi <strong>$2$ kali lipat</strong> semula (dengan efisiensi konstan), daya listrik yang tersedia pada turbin naik menjadi&hellip;",
      "opts": {
        "A": "$2\\times$ semula",
        "B": "$4\\times$ semula",
        "C": "$6\\times$ semula",
        "D": "$8\\times$ semula"
      },
      "exp": "Daya angin memenuhi hukum pangkat tiga $P = \\tfrac12\\eta\\rho A v^3 \\propto v^3$. Saat $v$ menjadi $2v$, daya melonjak $2^3 = \\mathbf{8\\times}$ semula!"
    },
    "en": {
      "q": "If wind speed hitting a wind turbine <strong>doubles</strong> (at constant efficiency), how does the available electrical power change?",
      "opts": {
        "A": "$2\\times$ semula",
        "B": "$4\\times$ semula",
        "C": "$6\\times$ semula",
        "D": "$8\\times$ semula"
      },
      "exp": "Wind power obeys the cubic law $P = \\tfrac12\\eta\\rho A v^3 \\propto v^3$. Doubling $v$ multiplies power by $2^3 = \\mathbf{8\\times}$!"
    }
  },
  {
    "qid": "ikl-s4",
    "chapter": "iklim",
    "tier": "sedang",
    "topic": "efek-rumah-kaca",
    "answer": "A",
    "id": {
      "q": "Ketika es putih di Kutub Utara mencair dan digantikan oleh air laut yang gelap, <strong>albedo ($\\alpha$) permukaan</strong> berubah dan memicu umpan balik pemanasan. Bagaimana perubahan albedo tersebut?",
      "opts": {
        "A": "Albedo MENURUN, sehingga lautan menyerap lebih banyak energi Matahari dan mempercepat pemanasan",
        "B": "Albedo MENINGKAT, sehingga Bumi menjadi lebih dingin",
        "C": "Albedo tidak berubah karena keduanya terbuat dari $\\text{H}_2\\text{O}$",
        "D": "Albedo menjadi nol sehingga tidak ada radiasi inframerah"
      },
      "exp": "Es/salju putih memantulkan $60\\%\\text{–}85\\%$ cahaya ($\\alpha$ tinggi), sedangkan air laut gelap hanya memantulkan $\\sim 6\\%$ ($\\alpha$ sangat rendah). Berkurangnya es menurunkan albedo dan menciptakan <em>umpan balik positif es&ndash;albedo</em>!"
    },
    "en": {
      "q": "When bright Arctic sea ice melts and exposes dark ocean water beneath, how does the surface <strong>albedo ($\\alpha$)</strong> change and affect global warming?",
      "opts": {
        "A": "Albedo DECREASES, so the ocean absorbs more solar energy and accelerates warming",
        "B": "Albedo INCREASES, cooling the planet back down",
        "C": "Albedo stays unchanged because both are $\\text{H}_2\\text{O}$",
        "D": "Albedo drops to zero so infrared emission stops"
      },
      "exp": "Bright snow/ice reflects $60\\%\\text{–}85\\%$ of sunlight (high $\\alpha$), while dark ocean water reflects only $\\sim 6\\%$. Losing ice lowers albedo and drives <em>positive ice&ndash;albedo feedback</em>!"
    }
  },
  {
    "qid": "ikl-x1",
    "chapter": "iklim",
    "tier": "sulit",
    "topic": "daya-ebt",
    "answer": "D",
    "id": {
      "q": "Turbin angin generasi baru memiliki panjang baling-baling (jari-jari $R$) <strong>$2\\times$ lebih panjang</strong> dan dipasang di lepas pantai yang kelajuan anginnya <strong>$2\\times$ lebih cepat</strong>. Berapa kali lipat daya keluarannya dibanding turbin lama?",
      "opts": {
        "A": "$8\\times$",
        "B": "$16\\times$",
        "C": "$24\\times$",
        "D": "$32\\times$"
      },
      "exp": "$P \\propto A\\,v^3 \\propto R^2 v^3$. Menggandakan $R$ menaikkan luas $2^2 = 4\\times$, menggandakan $v$ menaikkan daya $2^3 = 8\\times$. Gabungannya: $4 \\times 8 = \\mathbf{32\\times}$!"
    },
    "en": {
      "q": "A next-generation offshore wind turbine has blades <strong>$2\\times$ longer</strong> (radius $2R$) operating where wind speed is <strong>$2\\times$ faster</strong> ($2v$). By what factor does its power output increase?",
      "opts": {
        "A": "$8\\times$",
        "B": "$16\\times$",
        "C": "$24\\times$",
        "D": "$32\\times$"
      },
      "exp": "$P \\propto A\\,v^3 \\propto R^2 v^3$. Doubling $R$ multiplies area by $2^2 = 4$, and doubling $v$ multiplies power by $2^3 = 8$, giving $4 \\times 8 = \\mathbf{32\\times}$!"
    }
  },
  {
    "qid": "ikl-x2",
    "chapter": "iklim",
    "tier": "sulit",
    "topic": "daya-ebt",
    "answer": "B",
    "id": {
      "q": "Sebuah rumah membutuhkan energi listrik $12\\text{ kWh}$ per hari. Jika lokasi tersebut mendapat rata-rata $5\\text{ jam}$ sinar puncak ($I = 1000\\text{ W/m}^2$) setiap hari dan panel surya berefisiensi $20\\%$, berapa luas panel minimum yang dibutuhkan?",
      "opts": {
        "A": "$6\\text{ m}^2$",
        "B": "$12\\text{ m}^2$",
        "C": "$24\\text{ m}^2$",
        "D": "$60\\text{ m}^2$"
      },
      "exp": "Daya rata-rata yang harus dihasilkan selama $5\\text{ jam}$ adalah $P = \\dfrac{12\\text{ kWh}}{5\\text{ jam}} = 2{,}4\\text{ kW} = 2400\\text{ W}$. Dari $P = \\eta I A$: $A = \\dfrac{2400}{0{,}20 \\times 1000} = \\mathbf{12\\text{ m}^2}$!"
    },
    "en": {
      "q": "A household consumes $12\\text{ kWh}$ of electricity per day. With an average of $5\\text{ peak sun hours}$ daily ($I = 1000\\text{ W/m}^2$) and $20\\%$ panel efficiency, what minimum solar panel area is needed?",
      "opts": {
        "A": "$6\\text{ m}^2$",
        "B": "$12\\text{ m}^2$",
        "C": "$24\\text{ m}^2$",
        "D": "$60\\text{ m}^2$"
      },
      "exp": "Required peak power over $5\\text{ h}$ is $P = 12\\text{ kWh}/5\\text{ h} = 2.4\\text{ kW} = 2400\\text{ W}$. From $P = \\eta I A$: $A = 2400 / (0.20 \\times 1000) = \\mathbf{12\\text{ m}^2}$!"
    }
  },
  {
    "qid": "ikl-x3",
    "chapter": "iklim",
    "tier": "sulit",
    "topic": "efek-rumah-kaca",
    "answer": "A",
    "id": {
      "q": "Konstanta surya di puncak atmosfer Bumi adalah $S_0 = 1360\\text{ W/m}^2$ dan albedo rata-rata Bumi $\\alpha = 0{,}30$. Berapakah intensitas energi Matahari rata-rata yang <strong>diserap</strong> per meter persegi permukaan bola Bumi?",
      "opts": {
        "A": "$238\\text{ W/m}^2$",
        "B": "$340\\text{ W/m}^2$",
        "C": "$952\\text{ W/m}^2$",
        "D": "$102\\text{ W/m}^2$"
      },
      "exp": "Fluks rata-rata yang jatuh ke seluruh permukaan bola adalah $S_0/4 = 1360/4 = 340\\text{ W/m}^2$ (rasio penampang $\\pi R^2$ terhadap luas bola $4\\pi R^2$). Karena $30\\%$ dipantulkan, yang diserap $(1 - 0{,}30)\\times 340 = \\mathbf{238\\text{ W/m}^2}$!"
    },
    "en": {
      "q": "The solar constant at the top of Earth’s atmosphere is $S_0 = 1360\\text{ W/m}^2$ and Earth’s mean albedo is $\\alpha = 0.30$. What average solar intensity is <strong>absorbed</strong> per square meter of Earth’s spherical surface?",
      "opts": {
        "A": "$238\\text{ W/m}^2$",
        "B": "$340\\text{ W/m}^2$",
        "C": "$952\\text{ W/m}^2$",
        "D": "$102\\text{ W/m}^2$"
      },
      "exp": "Averaged over the whole sphere, incoming flux is $S_0/4 = 340\\text{ W/m}^2$. Since $30\\%$ reflects back to space, absorbed flux is $(1 - 0.30)\\times 340 = \\mathbf{238\\text{ W/m}^2}$!"
    }
  },
  {
    "qid": "ikl-x4",
    "chapter": "iklim",
    "tier": "sulit",
    "topic": "ebt-sankey",
    "answer": "C",
    "id": {
      "q": "Jika sebuah kota mengganti PLTU batu bara (emisi $0{,}90\\text{ kg CO}_2/\\text{kWh}$) dengan PLTS berkapasitas produksi $10\\,000\\text{ kWh}$ per hari (emisi operasi $0$), berapa ton $\\text{CO}_2$ yang dicegah dalam $100\\text{ hari}$?",
      "opts": {
        "A": "$9\\text{ ton}$",
        "B": "$90\\text{ ton}$",
        "C": "$900\\text{ ton}$",
        "D": "$9000\\text{ ton}$"
      },
      "exp": "Total listrik bersih $100\\text{ hari} = 1{,}0\\times 10^6\\text{ kWh}$. Emisi yang dihindari $= 10^6 \\times 0{,}90\\text{ kg} = 900\\,000\\text{ kg} = \\mathbf{900\\text{ ton CO}_2}$!"
    },
    "en": {
      "q": "If a city replaces coal power (emitting $0.90\\text{ kg CO}_2/\\text{kWh}$) with a solar farm producing $10\\,000\\text{ kWh}$ per day (zero operating emissions), how many metric tons of $\\text{CO}_2$ are avoided in $100\\text{ days}$?",
      "opts": {
        "A": "$9\\text{ ton}$",
        "B": "$90\\text{ ton}$",
        "C": "$900\\text{ ton}$",
        "D": "$9000\\text{ ton}$"
      },
      "exp": "Total clean energy in $100\\text{ days} = 1.0\\times 10^6\\text{ kWh}$. Avoided emissions $= 10^6 \\times 0.90\\text{ kg} = 900\\,000\\text{ kg} = \\mathbf{900\\text{ tons CO}_2}$!"
    }
  },
  {
    "qid": "ikl-o1",
    "chapter": "iklim",
    "tier": "olimpiade",
    "topic": "efek-rumah-kaca",
    "answer": "B",
    "id": {
      "q": "Dua eksoplanet identik tanpa atmosfer (albedo sama) mengorbit bintang yang sama pada jarak $d_1 = 1\\text{ AU}$ dan $d_2 = 4\\text{ AU}$. Berapakah perbandingan suhu kesetimbangan mutlak $T_2 / T_1$?",
      "opts": {
        "A": "$1/4$",
        "B": "$1/2$",
        "C": "$1/16$",
        "D": "$1/\\sqrt{2}$"
      },
      "exp": "Fluks bintang turun sebagai $S \\propto d^{-2}$ dan kesetimbangan radiasi $\\sigma T^4 \\propto S \\propto d^{-2} \\Rightarrow T \\propto d^{-1/2}$! Maka $T_2/T_1 = 4^{-1/2} = \\mathbf{1/2}$!"
    },
    "en": {
      "q": "Two identical airless exoplanets (same albedo) orbit the same star at distances $d_1 = 1\\text{ AU}$ and $d_2 = 4\\text{ AU}$. What is the ratio of their absolute radiative equilibrium temperatures $T_2 / T_1$?",
      "opts": {
        "A": "$1/4$",
        "B": "$1/2$",
        "C": "$1/16$",
        "D": "$1/\\sqrt{2}$"
      },
      "exp": "Stellar flux falls as $S \\propto d^{-2}$ and $\\sigma T^4 \\propto S \\Rightarrow T \\propto d^{-1/2}$! Thus $T_2/T_1 = 4^{-1/2} = \\mathbf{1/2}$!"
    }
  },
  {
    "qid": "ikl-o2",
    "chapter": "iklim",
    "tier": "olimpiade",
    "topic": "efek-rumah-kaca",
    "answer": "C",
    "id": {
      "q": "Pada model atmosfer 1-lapis ideal yang transparan sempurna terhadap cahaya Matahari tetapi menyerap $100\\%$ inframerah Bumi lalu memancarkannya sama rata ke atas dan ke bawah, berapakah rasio suhu permukaan $T_s$ terhadap suhu efektif tanpa atmosfer $T_e$?",
      "opts": {
        "A": "$\\sqrt{2} \\approx 1{,}41$",
        "B": "$2{,}00$",
        "C": "$2^{1/4} \\approx 1{,}19$",
        "D": "$4^{1/3} \\approx 1{,}59$"
      },
      "exp": "Model klasik fisika iklim! Di puncak atmosfer: $\\sigma T_a^4 = \\sigma T_e^4 \\Rightarrow T_a = T_e$. Di permukaan Bumi, energi masuk = surya ($\\sigma T_e^4$) + pancaran balik atmosfer ($\\sigma T_a^4$), sehingga $\\sigma T_s^4 = 2\\sigma T_e^4 \\Rightarrow T_s = \\mathbf{2^{1/4}\\,T_e \\approx 1{,}19\\,T_e}$!"
    },
    "en": {
      "q": "In an ideal 1-layer atmosphere that transmits $100\\%$ of sunlight but absorbs $100\\%$ of Earth’s infrared and re-radiates equally up and down, what is the ratio of surface temperature $T_s$ to bare-planet temperature $T_e$?",
      "opts": {
        "A": "$\\sqrt{2} \\approx 1{,}41$",
        "B": "$2{,}00$",
        "C": "$2^{1/4} \\approx 1{,}19$",
        "D": "$4^{1/3} \\approx 1{,}59$"
      },
      "exp": "Classic climate physics! Top-of-atmosphere balance gives $T_a = T_e$; surface receives both sunlight ($\\sigma T_e^4$) and downward atmospheric IR ($\\sigma T_e^4$), so $\\sigma T_s^4 = 2\\sigma T_e^4 \\Rightarrow T_s = \\mathbf{2^{1/4} T_e \\approx 1.19 T_e}$!"
    }
  },
  {
    "qid": "ikl-o3",
    "chapter": "iklim",
    "tier": "olimpiade",
    "topic": "efek-rumah-kaca",
    "answer": "A",
    "id": {
      "q": "Menurut Hukum Pergeseran Wien ($\\lambda_{\\max} T = \\text{konstan}$), jika suhu permukaan Matahari $T_{\\odot} = 5800\\text{ K}$ dan suhu permukaan Bumi $T_{\\oplus} = 290\\text{ K}$, berapakah perbandingan panjang gelombang puncak radiasi Bumi terhadap Matahari ($\\lambda_{\\oplus}/\\lambda_{\\odot}$)?",
      "opts": {
        "A": "$20$ kali lebih panjang",
        "B": "$20$ kali lebih pendek",
        "C": "$400$ kali lebih panjang",
        "D": "$4{,}5$ kali lebih panjang"
      },
      "exp": "$\\dfrac{\\lambda_{\\oplus}}{\\lambda_{\\odot}} = \\dfrac{T_{\\odot}}{T_{\\oplus}} = \\dfrac{5800}{290} = \\mathbf{20}$! Itulah alasan matematis mengapa spektrum Matahari ($\\sim 0{,}5\\ \\mu\\text{m}$ tampak) dan spektrum Bumi ($\\sim 10\\ \\mu\\text{m}$ inframerah) terpisah bersih!"
    },
    "en": {
      "q": "By Wien’s Displacement Law ($\\lambda_{\\max} T = \\text{constant}$), if the Sun’s surface is $T_{\\odot} = 5800\\text{ K}$ and Earth’s surface is $T_{\\oplus} = 290\\text{ K}$, how does Earth’s peak emission wavelength compare to the Sun’s ($\\lambda_{\\oplus}/\\lambda_{\\odot}$)?",
      "opts": {
        "A": "$20$ kali lebih panjang",
        "B": "$20$ kali lebih pendek",
        "C": "$400$ kali lebih panjang",
        "D": "$4{,}5$ kali lebih panjang"
      },
      "exp": "$\\dfrac{\\lambda_{\\oplus}}{\\lambda_{\\odot}} = \\dfrac{T_{\\odot}}{T_{\\oplus}} = \\dfrac{5800}{290} = \\mathbf{20}$ times longer — cleanly separating solar visible light ($\\sim 0.5\\ \\mu\\text{m}$) from terrestrial IR ($\\sim 10\\ \\mu\\text{m}$)!"
    }
  },
  {
    "qid": "ikl-o4",
    "chapter": "iklim",
    "tier": "olimpiade",
    "topic": "daya-ebt",
    "answer": "D",
    "id": {
      "q": "Mengapa menurut <strong>Hukum Betz</strong>, efisiensi teoretis turbin angin ideal sekalipun dibatasi maksimum pada $16/27 \\approx 59{,}3\\%$ dan tidak mungkin $100\\%$?",
      "opts": {
        "A": "Karena gesekan poros generator selalu membuang $40{,}7\\%$ energi",
        "B": "Karena massa jenis udara berkurang saat malam hari",
        "C": "Karena gaya gravitasi menarik baling-baling ke bawah",
        "D": "Karena jika $100\\%$ energi angin diambil, udara di belakang turbin berhenti total dan menyumbat aliran angin baru"
      },
      "exp": "Persis! Agar aliran udara tetap lewat menembus cakram baling-baling (kontinuitas!), udara keluar harus tetap membawa sebagian kelajuan ($v_{\\text{akhir}} = \\tfrac13 v_{\\text{awal}}$ pada kondisi optimal Betz $16/27$)!"
    },
    "en": {
      "q": "Why does <strong>Betz’s Law</strong> cap even an ideal frictionless wind turbine’s efficiency at $16/27 \\approx 59.3\\%$ instead of $100\\%$?",
      "opts": {
        "A": "Because generator axle friction always wastes $40.7\\%$ of energy",
        "B": "Because air density drops at night",
        "C": "Because gravity pulls the spinning blades downward",
        "D": "Because extracting $100\\%$ of wind energy would bring downwind air to a complete stop, blocking incoming wind"
      },
      "exp": "Exactly! Continuity requires air to keep moving past the blades ($v_{\\text{out}} = \\tfrac13 v_{\\text{in}}$ at optimal Betz extraction $16/27$)!"
    }
  },
  {
    "qid": "ikl-tt1",
    "chapter": "iklim",
    "tier": "teka-teki",
    "topic": "efek-rumah-kaca",
    "answer": "B",
    "id": {
      "q": "Manakah pencairan es berikut yang secara langsung menyebabkan <strong>kenaikan permukaan air laut global</strong> paling besar?",
      "opts": {
        "A": "Gunung es (<em>sea ice</em>) yang sudah terapung di Laut Arktik",
        "B": "Lapisan es dan gletser yang berada di atas <strong>daratan</strong> (Greenland &amp; Antarktika), ditambah pemuaian termal air laut",
        "C": "Keduanya memberi dampak kenaikan air yang identik",
        "D": "Tidak satu pun karena air es menyusut saat mencair"
      },
      "exp": "Sesuai Hukum Archimedes, es laut yang sudah terapung telah mendesak air seberat massanya sendiri (efek langsungnya amat kecil). Sebaliknya, <strong>es daratan Greenland &amp; Antarktika</strong> menambah massa air baru ke samudra, ditambah <strong>pemuaian termal</strong> air laut yang menghangat!"
    },
    "en": {
      "q": "Which melting ice directly causes the largest <strong>rise in global sea level</strong>?",
      "opts": {
        "A": "Floating Arctic sea ice already resting in the ocean",
        "B": "Ice sheets and glaciers resting on <strong>land</strong> (Greenland &amp; Antarctica), plus thermal expansion of warming seawater",
        "C": "Both raise sea level identically",
        "D": "Neither, because ice shrinks when melting"
      },
      "exp": "By Archimedes’ principle, floating sea ice already displaces its own weight in seawater. <strong>Land ice</strong> (Greenland &amp; Antarctica) adds new water mass into the oceans, alongside <strong>thermal expansion</strong> of warming water!"
    }
  },
  {
    "qid": "ikl-tt2",
    "chapter": "iklim",
    "tier": "teka-teki",
    "topic": "ebt-sankey",
    "answer": "C",
    "id": {
      "q": "Kamu menutup rapat sebuah kamar berinsulasi sempurna tanpa orang di dalamnya, lalu menyalakan sebuah <strong>kipas angin listrik</strong> di dalam kamar selama $2\\text{ jam}$. Apa yang terjadi pada suhu udara kamar?",
      "opts": {
        "A": "Suhu turun drastis karena angin mendinginkan ruangan",
        "B": "Suhu tetap persis sama",
        "C": "Suhu justru NAIK pelan-pelan karena seluruh energi listrik motor akhirnya berubah menjadi kalor",
        "D": "Suhu turun dulu lalu naik"
      },
      "exp": "Hukum Kekekalan Energi! Kipas angin terasa sejuk di kulit manusia karena mempercepat penguapan keringat — bukan karena menurunkan suhu udara! Di kamar tertutup, listrik yang masuk ke motor kipas akhirnya seluruhnya menjadi panas gesekan motor &amp; molekul udara sehingga suhu kamar <strong>naik</strong>!"
    },
    "en": {
      "q": "You seal an empty, perfectly insulated bedroom and leave an electric <strong>cooling fan</strong> running inside for $2\\text{ hours}$. What happens to the room’s air temperature?",
      "opts": {
        "A": "It drops sharply because the breeze cools the air",
        "B": "It stays completely constant",
        "C": "It slowly RISES because all electrical energy fed into the fan motor eventually dissipates as heat",
        "D": "It drops first then rises"
      },
      "exp": "Conservation of Energy! Fans feel cool on human skin only by accelerating sweat evaporation — never by cooling air. In a sealed room, the motor’s electrical input ends up 100% as thermal energy, so the room gets <strong>warmer</strong>!"
    }
  },
  {
    "qid": "ikl-tt3",
    "chapter": "iklim",
    "tier": "teka-teki",
    "topic": "efek-rumah-kaca",
    "answer": "A",
    "id": {
      "q": "Mengapa kabin mobil yang diparkir di bawah terik Matahari dengan seluruh kaca tertutup bisa jauh lebih panas ($> 55^\\circ\\text{C}$) dibanding udara luar ($33^\\circ\\text{C}$)?",
      "opts": {
        "A": "Cahaya tampak menembus kaca menghangatkan jok, sementara kaca menghambat radiasi IR keluar DAN mencegah udara panas kabur lewat konveksi",
        "B": "Karena kaca mobil bertindak sebagai lensa pembakar",
        "C": "Karena mesin mobil tetap membakar bensin saat diparkir",
        "D": "Karena warna kaca memantulkan suhu dingin"
      },
      "exp": "Kombinasi ganda! Kaca transparan bagi cahaya tampak Matahari yang memanaskan dasbor/jok gelap, lalu dasbor memancarkan inframerah panjang yang tertahan kaca sekaligus jendela tertutup mengunci udara panas agar tidak bertukar lewat <strong>konveksi</strong>!"
    },
    "en": {
      "q": "Why does the interior of a car parked in bright sunlight with all windows closed climb far hotter ($> 55^\\circ\\text{C}$) than the outside air ($33^\\circ\\text{C}$)?",
      "opts": {
        "A": "Visible sunlight passes through glass to heat the seats, while the glass blocks outgoing IR AND prevents hot air escaping via convection",
        "B": "Because car windshields act as burning magnifying lenses",
        "C": "Because the engine keeps burning fuel while parked",
        "D": "Because tinted glass reflects cold air away"
      },
      "exp": "A double trap! Glass transmits visible sunlight that warms dark upholstery, then both absorbs outgoing infrared AND stops warm interior air from mixing outward by <strong>convection</strong>!"
    }
  },
  {
    "qid": "vek-m1",
    "chapter": "vektor",
    "tier": "mudah",
    "topic": "vektor-grafis",
    "answer": "C",
    "id": {
      "q": "Manakah di bawah ini yang merupakan kelompok <strong>besaran vektor</strong> seluruhnya?",
      "opts": {
        "A": "Jarak, kelajuan, dan massa",
        "B": "Energi kinetik, gaya, dan waktu",
        "C": "Perpindahan, kecepatan, dan gaya",
        "D": "Percepatan, usaha, dan suhu"
      },
      "exp": "Perpindahan, kecepatan, dan gaya seluruhnya memiliki besar sekaligus arah. Jarak, kelajuan, massa, waktu, suhu, usaha, dan energi adalah skalar."
    },
    "en": {
      "q": "Which of the following consists <strong>entirely of vector quantities</strong>?",
      "opts": {
        "A": "Distance, speed, and mass",
        "B": "Kinetic energy, force, and time",
        "C": "Displacement, velocity, and force",
        "D": "Acceleration, work, and temperature"
      },
      "exp": "Displacement, velocity, and force all have both magnitude and direction. Distance, speed, mass, time, temperature, work, and energy are scalars."
    }
  },
  {
    "qid": "vek-m2",
    "chapter": "vektor",
    "tier": "mudah",
    "topic": "vektor-komponen",
    "answer": "D",
    "id": {
      "q": "Sebuah gaya $F = 10\\text{ N}$ membentuk sudut $60^\\circ$ terhadap sumbu-$x$ positif ($\\cos 60^\\circ = \\tfrac12$, $\\sin 60^\\circ = \\tfrac12\\sqrt{3}$). Besar komponen $F_x$ adalah&hellip;",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$5\\sqrt{3}\\text{ N}$",
        "C": "$5\\sqrt{2}\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "Sumbu-$x$ mengapit langsung sudut $60^\\circ$, sehingga $F_x = F\\cos 60^\\circ = 10 \\times \\tfrac12 = 5\\text{ N}$ (sedangkan $F_y = 5\\sqrt{3}\\text{ N}$)."
    },
    "en": {
      "q": "A force $F = 10\\text{ N}$ acts at $60^\\circ$ above the positive $x$-axis ($\\cos 60^\\circ = \\tfrac12$, $\\sin 60^\\circ = \\tfrac12\\sqrt{3}$). What is its horizontal component $F_x$?",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$5\\sqrt{3}\\text{ N}$",
        "C": "$5\\sqrt{2}\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "The $x$-axis is adjacent to $60^\\circ$, so $F_x = F\\cos 60^\\circ = 10 \\times \\tfrac12 = 5\\text{ N}$ (while $F_y = 5\\sqrt{3}\\text{ N}$)."
    }
  },
  {
    "qid": "vek-m3",
    "chapter": "vektor",
    "tier": "mudah",
    "topic": "vektor-grafis",
    "answer": "A",
    "id": {
      "q": "Dua gaya saling tegak lurus bekerja pada satu titik: $6\\text{ N}$ ke timur dan $8\\text{ N}$ ke utara. Besar resultan keduanya adalah&hellip;",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$14\\text{ N}$",
        "C": "$2\\text{ N}$",
        "D": "$7\\text{ N}$"
      },
      "exp": "Karena saling tegak lurus ($\\alpha = 90^\\circ$), pakai Pythagoras: $R = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ N}$."
    },
    "en": {
      "q": "Two perpendicular forces act at a point: $6\\text{ N}$ east and $8\\text{ N}$ north. What is the magnitude of their resultant?",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$14\\text{ N}$",
        "C": "$2\\text{ N}$",
        "D": "$7\\text{ N}$"
      },
      "exp": "Since they are perpendicular ($\\alpha = 90^\\circ$), Pythagoras gives $R = \\sqrt{6^2 + 8^2} = 10\\text{ N}$."
    }
  },
  {
    "qid": "vek-m4",
    "chapter": "vektor",
    "tier": "mudah",
    "topic": "vektor-grafis",
    "answer": "B",
    "id": {
      "q": "Seorang pelari berlari $300\\text{ m}$ ke timur, lalu berbalik arah berlari $100\\text{ m}$ ke barat. Berapakah jarak tempuh dan besar perpindahannya?",
      "opts": {
        "A": "Jarak $200\\text{ m}$, perpindahan $400\\text{ m}$",
        "B": "Jarak $400\\text{ m}$, perpindahan $200\\text{ m}$ ke timur",
        "C": "Jarak $400\\text{ m}$, perpindahan $400\\text{ m}$ ke timur",
        "D": "Jarak $200\\text{ m}$, perpindahan $200\\text{ m}$ ke barat"
      },
      "exp": "Jarak (skalar) menjumlahkan seluruh lintasan: $300 + 100 = 400\\text{ m}$. Perpindahan (vektor) menjumlahkan berarah: $+300 - 100 = +200\\text{ m}$ (ke timur)."
    },
    "en": {
      "q": "A runner runs $300\\text{ m}$ east, then turns around and runs $100\\text{ m}$ west. What are the total distance and displacement?",
      "opts": {
        "A": "Distance $200\\text{ m}$, displacement $400\\text{ m}$",
        "B": "Distance $400\\text{ m}$, displacement $200\\text{ m}$ east",
        "C": "Distance $400\\text{ m}$, displacement $400\\text{ m}$ east",
        "D": "Distance $200\\text{ m}$, displacement $200\\text{ m}$ west"
      },
      "exp": "Distance (scalar) sums all path lengths: $300 + 100 = 400\\text{ m}$. Displacement (vector) accounts for direction: $+300 - 100 = +200\\text{ m}$ east."
    }
  },
  {
    "qid": "vek-s1",
    "chapter": "vektor",
    "tier": "sedang",
    "topic": "vektor-grafis",
    "answer": "C",
    "id": {
      "q": "Dua vektor gaya masing-masing besarnya $10\\text{ N}$ mengapit sudut $120^\\circ$ ($\\cos 120^\\circ = -\\tfrac12$). Besar resultan kedua gaya tersebut adalah&hellip;",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$10\\sqrt{3}\\text{ N}$",
        "C": "$10\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "$R = \\sqrt{10^2 + 10^2 + 2(10)(10)(-\\tfrac12)} = \\sqrt{100} = 10\\text{ N}$. Sifat istimewa: dua vektor sama besar dengan sudut apit $120^\\circ$ selalu menghasilkan resultan yang besarnya persis sama!"
    },
    "en": {
      "q": "Two force vectors of $10\\text{ N}$ each have an angle of $120^\\circ$ between their tails ($\\cos 120^\\circ = -\\tfrac12$). What is the magnitude of their resultant?",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$10\\sqrt{3}\\text{ N}$",
        "C": "$10\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "$R = \\sqrt{10^2 + 10^2 + 2(10)(10)(-\\tfrac12)} = 10\\text{ N}$. Two equal vectors at $120^\\circ$ always yield a resultant of the exact same magnitude!"
    }
  },
  {
    "qid": "vek-s2",
    "chapter": "vektor",
    "tier": "sedang",
    "topic": "vektor-komponen",
    "answer": "A",
    "id": {
      "q": "Diketahui vektor posisi tiga dimensi $\\vec{r} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}\\text{ m}$. Berapakah panjang (magnitudo) vektor $|\\vec{r}|$ tersebut?",
      "opts": {
        "A": "$7\\text{ m}$",
        "B": "$11\\text{ m}$",
        "C": "$5\\text{ m}$",
        "D": "$\\sqrt{35}\\text{ m}$"
      },
      "exp": "Pythagoras 3D: $|\\vec{r}| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7\\text{ m}$."
    },
    "en": {
      "q": "Given the 3D position vector $\\vec{r} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}\\text{ m}$, what is its magnitude $|\\vec{r}|$?",
      "opts": {
        "A": "$7\\text{ m}$",
        "B": "$11\\text{ m}$",
        "C": "$5\\text{ m}$",
        "D": "$\\sqrt{35}\\text{ m}$"
      },
      "exp": "3D Pythagoras: $|\\vec{r}| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{49} = 7\\text{ m}$."
    }
  },
  {
    "qid": "vek-s3",
    "chapter": "vektor",
    "tier": "sedang",
    "topic": "vektor-grafis",
    "answer": "D",
    "id": {
      "q": "Sebuah mobil melaju $10\\text{ m/s}$ ke timur, lalu berbelok mulus hingga melaju $10\\text{ m/s}$ ke utara. Berapakah besar <strong>perubahan kecepatan</strong> $|\\Delta\\vec{v}| = |\\vec{v}_2 - \\vec{v}_1|$?",
      "opts": {
        "A": "$0\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$20\\text{ m/s}$",
        "D": "$10\\sqrt{2}\\text{ m/s}$"
      },
      "exp": "Kelajuannya tetap $10\\text{ m/s}$, namun vektornya berubah arah $90^\\circ$! $\\Delta\\vec{v} = 10\\hat{j} - 10\\hat{i} \\Rightarrow |\\Delta\\vec{v}| = \\sqrt{(-10)^2 + 10^2} = 10\\sqrt{2}\\text{ m/s}$ (mengarah ke barat laut!)."
    },
    "en": {
      "q": "A car travels $10\\text{ m/s}$ due east, then rounds a turn to travel $10\\text{ m/s}$ due north. What is the magnitude of its <strong>change in velocity</strong> $|\\Delta\\vec{v}| = |\\vec{v}_2 - \\vec{v}_1|$?",
      "opts": {
        "A": "$0\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$20\\text{ m/s}$",
        "D": "$10\\sqrt{2}\\text{ m/s}$"
      },
      "exp": "Speed stayed $10\\text{ m/s}$, yet velocity turned $90^\\circ$! $\\Delta\\vec{v} = 10\\hat{j} - 10\\hat{i} \\Rightarrow |\\Delta\\vec{v}| = 10\\sqrt{2}\\text{ m/s}$ (northwest!)."
    }
  },
  {
    "qid": "vek-s4",
    "chapter": "vektor",
    "tier": "sedang",
    "topic": "vektor-komponen",
    "answer": "B",
    "id": {
      "q": "Tiga gaya bekerja pada suatu benda: $\\vec{F}_1 = 5\\hat{i} + 2\\hat{j}\\text{ N}$, $\\vec{F}_2 = -2\\hat{i} + 7\\hat{j}\\text{ N}$, dan $\\vec{F}_3 = \\hat{i} - 6\\hat{j}\\text{ N}$. Besar gaya resultan totalnya adalah&hellip;",
      "opts": {
        "A": "$7\\text{ N}$",
        "B": "$5\\text{ N}$",
        "C": "$4\\text{ N}$",
        "D": "$\\sqrt{13}\\text{ N}$"
      },
      "exp": "Jumlahkan per komponen: $R_x = 5 - 2 + 1 = 4\\text{ N}$ dan $R_y = 2 + 7 - 6 = 3\\text{ N}$. Jadi $|\\vec{R}| = \\sqrt{4^2 + 3^2} = 5\\text{ N}$."
    },
    "en": {
      "q": "Three forces act on an object: $\\vec{F}_1 = 5\\hat{i} + 2\\hat{j}\\text{ N}$, $\\vec{F}_2 = -2\\hat{i} + 7\\hat{j}\\text{ N}$, and $\\vec{F}_3 = \\hat{i} - 6\\hat{j}\\text{ N}$. What is the magnitude of the resultant force?",
      "opts": {
        "A": "$7\\text{ N}$",
        "B": "$5\\text{ N}$",
        "C": "$4\\text{ N}$",
        "D": "$\\sqrt{13}\\text{ N}$"
      },
      "exp": "Sum components: $R_x = 5 - 2 + 1 = 4\\text{ N}$ and $R_y = 2 + 7 - 6 = 3\\text{ N}$, giving $|\\vec{R}| = \\sqrt{4^2 + 3^2} = 5\\text{ N}$."
    }
  },
  {
    "qid": "vek-x1",
    "chapter": "vektor",
    "tier": "sulit",
    "topic": "vektor-grafis",
    "answer": "C",
    "id": {
      "q": "Dua vektor tak nol $\\vec{A}$ dan $\\vec{B}$ memenuhi $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$. Sudut apit antara $\\vec{A}$ dan $\\vec{B}$ pasti sebesar&hellip;",
      "opts": {
        "A": "$0^\\circ$",
        "B": "$60^\\circ$",
        "C": "$90^\\circ$",
        "D": "$120^\\circ$"
      },
      "exp": "Kuadratkan kedua ruas: $A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\Rightarrow 4AB\\cos\\alpha = 0 \\Rightarrow \\alpha = 90^\\circ$. Jajaran genjang yang kedua diagonalnya sama panjang pastilah persegi panjang!"
    },
    "en": {
      "q": "Two non-zero vectors $\\vec{A}$ and $\\vec{B}$ satisfy $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$. The angle between $\\vec{A}$ and $\\vec{B}$ must be:",
      "opts": {
        "A": "$0^\\circ$",
        "B": "$60^\\circ$",
        "C": "$90^\\circ$",
        "D": "$120^\\circ$"
      },
      "exp": "Square both sides: $A^2+B^2+2AB\\cos\\alpha = A^2+B^2-2AB\\cos\\alpha \\Rightarrow 4AB\\cos\\alpha = 0 \\Rightarrow \\alpha = 90^\\circ$. A parallelogram with equal diagonals is a rectangle!"
    }
  },
  {
    "qid": "vek-x2",
    "chapter": "vektor",
    "tier": "sulit",
    "topic": "vektor-grafis",
    "answer": "A",
    "id": {
      "q": "Tiga gaya sebidang sama besar $10\\text{ N}$ bekerja di sudut $0^\\circ$, $120^\\circ$, dan $240^\\circ$ terhadap sumbu-$x$ positif. Besar resultan ketiganya adalah&hellip;",
      "opts": {
        "A": "$0\\text{ N}$",
        "B": "$10\\text{ N}$",
        "C": "$15\\text{ N}$",
        "D": "$30\\text{ N}$"
      },
      "exp": "Argumen simetri segitiga sama sisi! Ketiga gaya membentuk segitiga tertutup dengan sudut $120^\\circ$ seragam ke segala arah sehingga resultannya persis $\\vec{0}$."
    },
    "en": {
      "q": "Three equal coplanar $10\\text{ N}$ forces act at $0^\\circ$, $120^\\circ$, and $240^\\circ$ from the $+x$-axis. What is their resultant magnitude?",
      "opts": {
        "A": "$0\\text{ N}$",
        "B": "$10\\text{ N}$",
        "C": "$15\\text{ N}$",
        "D": "$30\\text{ N}$"
      },
      "exp": "Equilateral-triangle symmetry! Three equal forces spaced $120^\\circ$ apart form a closed triangle with exact resultant $\\vec{0}$."
    }
  },
  {
    "qid": "vek-x3",
    "chapter": "vektor",
    "tier": "sulit",
    "topic": "vektor-perkalian",
    "answer": "D",
    "id": {
      "q": "Diketahui $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ dan $\\vec{B} = 2\\hat{i} - c\\hat{j}$ saling <strong>tegak lurus</strong>. Nilai $c$ adalah&hellip;",
      "opts": {
        "A": "$-1{,}5$",
        "B": "$2$",
        "C": "$8/3$",
        "D": "$1{,}5$"
      },
      "exp": "Syarat tegak lurus adalah $\\vec{A}\\cdot\\vec{B} = 0 \\Rightarrow (3)(2) + (4)(-c) = 0 \\Rightarrow 6 = 4c \\Rightarrow c = 1{,}5$."
    },
    "en": {
      "q": "Vectors $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ and $\\vec{B} = 2\\hat{i} - c\\hat{j}$ are <strong>perpendicular</strong>. What is $c$?",
      "opts": {
        "A": "$-1.5$",
        "B": "$2$",
        "C": "$8/3$",
        "D": "$1.5$"
      },
      "exp": "Perpendicular means $\\vec{A}\\cdot\\vec{B} = 0 \\Rightarrow (3)(2) + (4)(-c) = 0 \\Rightarrow c = 1.5$."
    }
  },
  {
    "qid": "vek-x4",
    "chapter": "vektor",
    "tier": "sulit",
    "topic": "vektor-komponen",
    "answer": "B",
    "id": {
      "q": "Perahu berkelajuan $10\\text{ m/s}$ di air tenang ingin menyeberang <strong>tepat tegak lurus</strong> sungai selebar $80\\text{ m}$ yang berarus $6\\text{ m/s}$. Berapa waktu yang dibutuhkan perahu?",
      "opts": {
        "A": "$8\\text{ s}$",
        "B": "$10\\text{ s}$",
        "C": "$13{,}3\\text{ s}$",
        "D": "$5\\text{ s}$"
      },
      "exp": "Sebagian laju perahu ($6\\text{ m/s}$) dipakai melawan arus, sehingga komponen yang benar-benar menyeberang adalah $v_{\\perp} = \\sqrt{10^2 - 6^2} = 8\\text{ m/s}$. Maka $t = \\frac{80}{8} = 10\\text{ s}$!"
    },
    "en": {
      "q": "A boat capable of $10\\text{ m/s}$ in still water crosses <strong>straight across</strong> an $80\\text{ m}$-wide river flowing at $6\\text{ m/s}$. How long does the crossing take?",
      "opts": {
        "A": "$8\\text{ s}$",
        "B": "$10\\text{ s}$",
        "C": "$13{,}3\\text{ s}$",
        "D": "$5\\text{ s}$"
      },
      "exp": "Part of its speed ($6\\text{ m/s}$) cancels the current, leaving $v_{\\perp} = \\sqrt{10^2 - 6^2} = 8\\text{ m/s}$ across the river, so $t = 80/8 = 10\\text{ s}$!"
    }
  },
  {
    "qid": "vek-o1",
    "chapter": "vektor",
    "tier": "olimpiade",
    "topic": "vektor-perkalian",
    "answer": "A",
    "id": {
      "q": "Gaya $\\vec{F} = (2\\hat{i} + 3\\hat{j})\\text{ N}$ bekerja pada titik dengan vektor posisi $\\vec{r} = (4\\hat{i} - \\hat{j})\\text{ m}$ terhadap poros $O$. Berapakah vektor torsi $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$?",
      "opts": {
        "A": "$14\\hat{k}\\text{ N}\\cdot\\text{m}$",
        "B": "$-14\\hat{k}\\text{ N}\\cdot\\text{m}$",
        "C": "$10\\hat{k}\\text{ N}\\cdot\\text{m}$",
        "D": "$5\\hat{k}\\text{ N}\\cdot\\text{m}$"
      },
      "exp": "Gunakan determinan 2D ($\\hat{i}\\times\\hat{j} = +\\hat{k}$, $\\hat{j}\\times\\hat{i} = -\\hat{k}$): $\\tau_z = r_x F_y - r_y F_x = (4)(3) - (-1)(2) = 12 + 2 = +14\\hat{k}\\text{ N}\\cdot\\text{m}$."
    },
    "en": {
      "q": "Force $\\vec{F} = (2\\hat{i} + 3\\hat{j})\\text{ N}$ acts at position $\\vec{r} = (4\\hat{i} - \\hat{j})\\text{ m}$ relative to pivot $O$. What is the torque vector $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$?",
      "opts": {
        "A": "$14\\hat{k}\\text{ N}\\cdot\\text{m}$",
        "B": "$-14\\hat{k}\\text{ N}\\cdot\\text{m}$",
        "C": "$10\\hat{k}\\text{ N}\\cdot\\text{m}$",
        "D": "$5\\hat{k}\\text{ N}\\cdot\\text{m}$"
      },
      "exp": "Using 2D cross product ($\\hat{i}\\times\\hat{j} = +\\hat{k}$): $\\tau_z = r_x F_y - r_y F_x = (4)(3) - (-1)(2) = +14\\hat{k}\\text{ N}\\cdot\\text{m}$."
    }
  },
  {
    "qid": "vek-o2",
    "chapter": "vektor",
    "tier": "olimpiade",
    "topic": "vektor-perkalian",
    "answer": "C",
    "id": {
      "q": "Dua gaya $F_1 = 6\\text{ N}$ dan $F_2 = 12\\text{ N}$ memiliki resultan $\\vec{R}$ yang ternyata <strong>tegak lurus</strong> terhadap $\\vec{F}_1$. Berapakah sudut apit $\\alpha$ antara $\\vec{F}_1$ dan $\\vec{F}_2$?",
      "opts": {
        "A": "$90^\\circ$",
        "B": "$150^\\circ$",
        "C": "$120^\\circ$",
        "D": "$135^\\circ$"
      },
      "exp": "Trik <em>dot product</em> satu baris! Karena $\\vec{R} \\perp \\vec{F}_1$, maka $(\\vec{F}_1 + \\vec{F}_2)\\cdot\\vec{F}_1 = 0 \\Rightarrow F_1^2 + F_1 F_2 \\cos\\alpha = 0 \\Rightarrow \\cos\\alpha = -\\frac{F_1}{F_2} = -\\frac{6}{12} = -\\tfrac12 \\Rightarrow \\alpha = 120^\\circ$!"
    },
    "en": {
      "q": "Two forces $F_1 = 6\\text{ N}$ and $F_2 = 12\\text{ N}$ have a resultant $\\vec{R}$ that is <strong>perpendicular</strong> to $\\vec{F}_1$. What is the angle $\\alpha$ between $\\vec{F}_1$ and $\\vec{F}_2$?",
      "opts": {
        "A": "$90^\\circ$",
        "B": "$150^\\circ$",
        "C": "$120^\\circ$",
        "D": "$135^\\circ$"
      },
      "exp": "One-line dot-product trick! $\\vec{R} \\perp \\vec{F}_1 \\Rightarrow (\\vec{F}_1 + \\vec{F}_2)\\cdot\\vec{F}_1 = 0 \\Rightarrow \\cos\\alpha = -F_1/F_2 = -6/12 = -\\tfrac12 \\Rightarrow \\alpha = 120^\\circ$!"
    }
  },
  {
    "qid": "vek-o3",
    "chapter": "vektor",
    "tier": "olimpiade",
    "topic": "vektor-perkalian",
    "answer": "B",
    "id": {
      "q": "Berapakah besar <strong>proyeksi skalar</strong> vektor $\\vec{A} = 6\\hat{i} + 2\\hat{j}$ pada arah vektor $\\vec{B} = 3\\hat{i} + 4\\hat{j}$?",
      "opts": {
        "A": "$4{,}0$",
        "B": "$5{,}2$",
        "C": "$26$",
        "D": "$3{,}6$"
      },
      "exp": "Proyeksi $\\vec{A}$ sepanjang arah $\\hat{u}_B$: $A_{\\parallel} = \\vec{A}\\cdot\\hat{u}_B = \\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|} = \\dfrac{6(3) + 2(4)}{\\sqrt{3^2+4^2}} = \\dfrac{26}{5} = 5{,}2$."
    },
    "en": {
      "q": "What is the <strong>scalar projection</strong> of $\\vec{A} = 6\\hat{i} + 2\\hat{j}$ along the direction of $\\vec{B} = 3\\hat{i} + 4\\hat{j}$?",
      "opts": {
        "A": "$4.0$",
        "B": "$5.2$",
        "C": "$26$",
        "D": "$3.6$"
      },
      "exp": "Scalar projection along $\\hat{u}_B$: $A_{\\parallel} = \\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|} = \\dfrac{6(3)+2(4)}{\\sqrt{3^2+4^2}} = \\dfrac{26}{5} = 5.2$."
    }
  },
  {
    "qid": "vek-o4",
    "chapter": "vektor",
    "tier": "olimpiade",
    "topic": "vektor-komponen",
    "answer": "D",
    "id": {
      "q": "Sebuah lampu bermassa $m$ ($W = 100\\text{ N}$) digantung diam oleh dua tali: tali kiri mendatar ($T_1$) dan tali kanan membentuk sudut $30^\\circ$ terhadap plafon mendatar ($T_2$). Dengan segitiga vektor tertutup / Teorema Lami, berapakah $T_2$?",
      "opts": {
        "A": "$50\\text{ N}$",
        "B": "$100\\text{ N}$",
        "C": "$100\\sqrt{3}\\text{ N}$",
        "D": "$200\\text{ N}$"
      },
      "exp": "Hanya komponen vertikal $T_2$ yang menopang berat $W$: $T_2 \\sin 30^\\circ = W \\Rightarrow T_2(\\tfrac12) = 100 \\Rightarrow T_2 = 200\\text{ N}$ (dan $T_1 = T_2\\cos 30^\\circ = 100\\sqrt{3}\\text{ N}$)."
    },
    "en": {
      "q": "A lamp of weight $W = 100\\text{ N}$ hangs in equilibrium from two cords: a horizontal left cord ($T_1$) and a right cord at $30^\\circ$ below the horizontal ceiling ($T_2$). Using a closed force triangle / Lami’s Theorem, find $T_2$.",
      "opts": {
        "A": "$50\\text{ N}$",
        "B": "$100\\text{ N}$",
        "C": "$100\\sqrt{3}\\text{ N}$",
        "D": "$200\\text{ N}$"
      },
      "exp": "Only $T_2$’s vertical component supports $W$: $T_2\\sin 30^\\circ = 100 \\Rightarrow T_2 = 200\\text{ N}$ (and $T_1 = 100\\sqrt{3}\\text{ N}$)."
    }
  },
  {
    "qid": "vek-tt1",
    "chapter": "vektor",
    "tier": "teka-teki",
    "topic": "vektor-grafis",
    "answer": "B",
    "id": {
      "q": "Sebanyak $2026$ vektor dengan besar sama diletakkan berurutan dari pusat sebuah segi-$2026$ beraturan menuju tiap titik sudutnya. Jika satu saja vektor dihapus, lalu ke-$2025$ vektor sisanya dijumlahkan, ke mana arah resultannya?",
      "opts": {
        "A": "Searah vektor yang dihapus",
        "B": "Berlawanan arah tepat dengan vektor yang dihapus, dan besarnya sama",
        "C": "Tetap nol",
        "D": "Tegak lurus vektor yang dihapus"
      },
      "exp": "Karena simetri segi-$2026$ beraturan, $\\vec{v}_1 + \\dots + \\vec{v}_{2026} = \\vec{0}$. Pindahkan vektor yang dihapus ($\\vec{v}_k$) ke ruas kanan: jumlah $2025$ vektor sisanya $= -\\vec{v}_k$!"
    },
    "en": {
      "q": "Exactly $2026$ equal-magnitude vectors point from the center of a regular $2026$-gon to each of its vertices. If one vector is removed and the remaining $2025$ are summed, what is their resultant?",
      "opts": {
        "A": "In the same direction as the removed vector",
        "B": "Exactly opposite to the removed vector, with the same magnitude",
        "C": "Still zero",
        "D": "Perpendicular to the removed vector"
      },
      "exp": "By symmetry, all $2026$ vectors sum to $\\vec{0}$. Moving the removed vector $\\vec{v}_k$ to the right-hand side leaves the sum of the remaining $2025$ vectors equal to $-\\vec{v}_k$!"
    }
  },
  {
    "qid": "vek-tt2",
    "chapter": "vektor",
    "tier": "teka-teki",
    "topic": "vektor-grafis",
    "answer": "C",
    "id": {
      "q": "Mungkinkah tiga buah gaya dengan besar $3\\text{ N}$, $4\\text{ N}$, dan $8\\text{ N}$ membuat sebuah benda diam dalam kesetimbangan ($\\sum\\vec{F} = \\vec{0}$)?",
      "opts": {
        "A": "Bisa, asalkan sudutnya tepat",
        "B": "Bisa jika gaya $3\\text{ N}$ dan $4\\text{ N}$ saling tegak lurus",
        "C": "Mustahil! Jumlah maksimum $3 + 4 = 7\\text{ N} &lt; 8\\text{ N}$ sehingga tidak bisa membentuk segitiga tertutup",
        "D": "Tergantung massa bendanya"
      },
      "exp": "Agar $\\sum\\vec{F} = 0$, ketiga panah harus sanggup membentuk segitiga tertutup (ketidaksamaan segitiga)! Karena $3 + 4 = 7 &lt; 8$, dua gaya kecil bahkan bila bersatu searah tetap kalah oleh gaya $8\\text{ N}$!"
    },
    "en": {
      "q": "Can three forces of magnitudes $3\\text{ N}$, $4\\text{ N}$, and $8\\text{ N}$ hold an object in static equilibrium ($\\sum\\vec{F} = \\vec{0}$)?",
      "opts": {
        "A": "Yes, if the angles are tuned carefully",
        "B": "Yes, if the $3\\text{ N}$ and $4\\text{ N}$ forces are perpendicular",
        "C": "Impossible! Even combined, $3 + 4 = 7\\text{ N} < 8\\text{ N}$ cannot close a force triangle",
        "D": "Depends on the mass of the object"
      },
      "exp": "For $\\sum\\vec{F} = 0$, the three vectors must form a closed triangle (triangle inequality)! Since $3 + 4 = 7 < 8$, the two smaller forces can never balance $8\\text{ N}$!"
    }
  },
  {
    "qid": "vek-tt3",
    "chapter": "vektor",
    "tier": "teka-teki",
    "topic": "vektor-grafis",
    "answer": "A",
    "id": {
      "q": "Di permukaan Bumi yang bulat (bukan bidang datar!), seorang penjelajah berjalan $10\\text{ km}$ ke selatan, $10\\text{ km}$ ke timur, lalu $10\\text{ km}$ ke utara &mdash; dan ternyata kembali persis ke tenda awalnya! Di mana saja tendanya bisa berada?",
      "opts": {
        "A": "Di Kutub Utara &mdash; DAN juga di tak hingga banyak titik dekat Kutub Selatan!",
        "B": "Hanya di Kutub Utara saja",
        "C": "Di garis Khatulistiwa",
        "D": "Mustahil di mana pun karena perpindahannya $10\\text{ km}$ ke timur"
      },
      "exp": "Geometri bola melengkung! Selain <strong>Kutub Utara</strong>, jika tenda berada $10\\text{ km}$ di utara lingkaran lintang dekat Kutub Selatan yang kelilingnya $10\\text{ km}$ (atau $10/n\\text{ km}$), berjalan ke timur $10\\text{ km}$ akan memutari kutub tepat $n$ kali penuh lalu balik lurus $10\\text{ km}$ ke utara tepat ke tenda semula!"
    },
    "en": {
      "q": "On our spherical Earth (not a flat plane!), an explorer walks $10\\text{ km}$ south, $10\\text{ km}$ east, then $10\\text{ km}$ north &mdash; returning directly to her tent! Where can her tent be?",
      "opts": {
        "A": "At the North Pole &mdash; AND at infinitely many points near the South Pole!",
        "B": "Only at the North Pole",
        "C": "Along the Equator",
        "D": "Impossible anywhere since net displacement is $10\\text{ km}$ east"
      },
      "exp": "Curved spherical geometry! Beyond the <strong>North Pole</strong>, starting $10\\text{ km}$ north of a southern latitude circle whose circumference is $10\\text{ km}$ (or $10/n\\text{ km}$) loops you fully around the South Pole when walking east, then straight back north to your tent!"
    }
  },
  {
    "qid": "kin-m1",
    "chapter": "kinematika",
    "tier": "mudah",
    "topic": "gerak-grafik",
    "answer": "B",
    "id": {
      "q": "Seseorang berjalan $3\\text{ m}$ ke timur, lalu $4\\text{ m}$ ke barat. Besar <strong>perpindahan</strong>-nya adalah&hellip;",
      "opts": {
        "A": "$7\\text{ m}$",
        "B": "$1\\text{ m}$",
        "C": "$5\\text{ m}$",
        "D": "$3\\text{ m}$"
      },
      "exp": "Perpindahan hanya memperhatikan posisi awal dan akhir. Ambil timur sebagai positif: $+3 - 4 = -1\\text{ m}$, jadi besarnya $1\\text{ m}$ (ke barat). Angka $7\\text{ m}$ itu <em>jarak</em> (panjang lintasan total), bukan perpindahan."
    },
    "en": {
      "q": "A person walks $3\\text{ m}$ east, then $4\\text{ m}$ west. The magnitude of their <strong>displacement</strong> is&hellip;",
      "opts": {
        "A": "$7\\text{ m}$",
        "B": "$1\\text{ m}$",
        "C": "$5\\text{ m}$",
        "D": "$3\\text{ m}$"
      },
      "exp": "Displacement only cares about start and finish positions. Taking east as positive: $+3 - 4 = -1\\text{ m}$, so magnitude is $1\\text{ m}$ (west). The value $7\\text{ m}$ is <em>distance</em>, not displacement."
    }
  },
  {
    "qid": "kin-m2",
    "chapter": "kinematika",
    "tier": "mudah",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Kelajuan $72\\text{ km/jam}$ sama dengan&hellip;",
      "opts": {
        "A": "$20\\text{ m/s}$",
        "B": "$72\\text{ m/s}$",
        "C": "$7{,}2\\text{ m/s}$",
        "D": "$200\\text{ m/s}$"
      },
      "exp": "Kalikan dengan $\\dfrac{1000}{3600} = \\dfrac{1}{3{,}6}$: $\\;72 \\div 3{,}6 = 20\\text{ m/s}$. Pintasannya: bagi dengan $3{,}6$ untuk km/jam $\\to$ m/s."
    },
    "en": {
      "q": "A speed of $72\\text{ km/h}$ equals&hellip;",
      "opts": {
        "A": "$20\\text{ m/s}$",
        "B": "$72\\text{ m/s}$",
        "C": "$7.2\\text{ m/s}$",
        "D": "$200\\text{ m/s}$"
      },
      "exp": "Multiply by $\\dfrac{1000}{3600} = \\dfrac{1}{3.6}$: $\\;72 \\div 3.6 = 20\\text{ m/s}$. Shortcut: divide by $3.6$ to convert km/h $\\to$ m/s."
    }
  },
  {
    "qid": "kin-m3",
    "chapter": "kinematika",
    "tier": "mudah",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Mobil bergerak lurus beraturan dengan kecepatan $15\\text{ m/s}$ selama $4\\text{ s}$. Jarak yang ditempuh&hellip;",
      "opts": {
        "A": "$60\\text{ m}$",
        "B": "$3{,}75\\text{ m}$",
        "C": "$19\\text{ m}$",
        "D": "$11\\text{ m}$"
      },
      "exp": "Pada GLB, $x = v\\,t = 15 \\times 4 = 60\\text{ m}$."
    },
    "en": {
      "q": "A car travels at a constant velocity of $15\\text{ m/s}$ for $4\\text{ s}$. The distance covered is&hellip;",
      "opts": {
        "A": "$60\\text{ m}$",
        "B": "$3.75\\text{ m}$",
        "C": "$19\\text{ m}$",
        "D": "$11\\text{ m}$"
      },
      "exp": "For uniform motion, $x = v\\,t = 15 \\times 4 = 60\\text{ m}$."
    }
  },
  {
    "qid": "kin-m4",
    "chapter": "kinematika",
    "tier": "mudah",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Benda mulai dari diam ($v_0 = 0$) dengan percepatan tetap $2\\text{ m/s}^2$. Kecepatannya setelah $5\\text{ s}$ adalah&hellip;",
      "opts": {
        "A": "$10\\text{ m/s}$",
        "B": "$2\\text{ m/s}$",
        "C": "$25\\text{ m/s}$",
        "D": "$5\\text{ m/s}$"
      },
      "exp": "Pakai $v_t = v_0 + a\\,t = 0 + 2 \\times 5 = 10\\text{ m/s}$."
    },
    "en": {
      "q": "An object starts from rest ($v_0 = 0$) with constant acceleration $2\\text{ m/s}^2$. Its velocity after $5\\text{ s}$ is&hellip;",
      "opts": {
        "A": "$10\\text{ m/s}$",
        "B": "$2\\text{ m/s}$",
        "C": "$25\\text{ m/s}$",
        "D": "$5\\text{ m/s}$"
      },
      "exp": "Use $v_t = v_0 + a\\,t = 0 + 2 \\times 5 = 10\\text{ m/s}$."
    }
  },
  {
    "qid": "kin-m5",
    "chapter": "kinematika",
    "tier": "mudah",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Sebuah batu dijatuhkan (tanpa kecepatan awal). Dengan $g = 10\\text{ m/s}^2$, kecepatannya setelah $3\\text{ s}$ adalah&hellip;",
      "opts": {
        "A": "$30\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$45\\text{ m/s}$",
        "D": "$3\\text{ m/s}$"
      },
      "exp": "Jatuh bebas adalah GLBB dengan $a = g$. Maka $v = g\\,t = 10 \\times 3 = 30\\text{ m/s}$. Nilai $45$ itu <em>jaraknya</em> ($\\tfrac12 g t^2$), bukan kecepatan."
    },
    "en": {
      "q": "A stone is dropped from rest. Taking $g = 10\\text{ m/s}^2$, its speed after $3\\text{ s}$ is&hellip;",
      "opts": {
        "A": "$30\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$45\\text{ m/s}$",
        "D": "$3\\text{ m/s}$"
      },
      "exp": "Free fall is UAM with $a = g$, so $v = g\\,t = 10 \\times 3 = 30\\text{ m/s}$. Notice $45$ is the <em>distance fallen</em> ($\\tfrac12 g t^2$), not the speed."
    }
  },
  {
    "qid": "kin-m6",
    "chapter": "kinematika",
    "tier": "mudah",
    "topic": "gerak-grafik",
    "answer": "C",
    "id": {
      "q": "Grafik kecepatan-waktu ($v$&ndash;$t$) sebuah benda berupa garis <strong>mendatar</strong> di $v = 8\\text{ m/s}$. Gerak benda itu&hellip;",
      "opts": {
        "A": "dipercepat",
        "B": "diperlambat",
        "C": "GLB (kecepatan tetap)",
        "D": "diam"
      },
      "exp": "Garis $v$&ndash;$t$ mendatar berarti kecepatan tidak berubah, jadi percepatan $a = 0$ &mdash; inilah Gerak Lurus Beraturan. Benda tetap bergerak ($v = 8 \\neq 0$), bukan diam."
    },
    "en": {
      "q": "An object’s velocity-time ($v$&ndash;$t$) graph is a <strong>horizontal</strong> line at $v = 8\\text{ m/s}$. The object is&hellip;",
      "opts": {
        "A": "accelerating",
        "B": "decelerating",
        "C": "moving at constant velocity (uniform motion)",
        "D": "at rest"
      },
      "exp": "A horizontal $v$&ndash;$t$ line means velocity does not change ($a = 0$) &mdash; constant-velocity linear motion. The object is moving at $v = 8 \\neq 0$, not at rest."
    }
  },
  {
    "qid": "kin-s1",
    "chapter": "kinematika",
    "tier": "sedang",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Benda bergerak dengan $v_0 = 4\\text{ m/s}$ dan percepatan tetap $2\\text{ m/s}^2$. Jarak tempuh selama $3\\text{ s}$ adalah&hellip;",
      "opts": {
        "A": "$21\\text{ m}$",
        "B": "$30\\text{ m}$",
        "C": "$12\\text{ m}$",
        "D": "$18\\text{ m}$"
      },
      "exp": "Pakai $x = v_0 t + \\tfrac12 a t^2 = 4(3) + \\tfrac12 (2)(3)^2 = 12 + 9 = 21\\text{ m}$."
    },
    "en": {
      "q": "An object moves with $v_0 = 4\\text{ m/s}$ and constant acceleration $2\\text{ m/s}^2$. The distance covered in $3\\text{ s}$ is&hellip;",
      "opts": {
        "A": "$21\\text{ m}$",
        "B": "$30\\text{ m}$",
        "C": "$12\\text{ m}$",
        "D": "$18\\text{ m}$"
      },
      "exp": "Use $x = v_0 t + \\tfrac12 a t^2 = 4(3) + \\tfrac12 (2)(3)^2 = 12 + 9 = 21\\text{ m}$."
    }
  },
  {
    "qid": "kin-s2",
    "chapter": "kinematika",
    "tier": "sedang",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Mobil $20\\text{ m/s}$ direm dengan perlambatan tetap $5\\text{ m/s}^2$ hingga berhenti. Jarak pengeremannya&hellip;",
      "opts": {
        "A": "$40\\text{ m}$",
        "B": "$20\\text{ m}$",
        "C": "$80\\text{ m}$",
        "D": "$4\\text{ m}$"
      },
      "exp": "Waktu tak ditanya, jadi pakai $v_t^2 = v_0^2 + 2a\\,\\Delta x$. Saat berhenti $v_t = 0$: $\\;0 = 20^2 - 2(5)\\Delta x \\Rightarrow \\Delta x = \\dfrac{400}{10} = 40\\text{ m}$."
    },
    "en": {
      "q": "A car moving at $20\\text{ m/s}$ brakes with a constant deceleration of $5\\text{ m/s}^2$ until it stops. Its stopping distance is&hellip;",
      "opts": {
        "A": "$40\\text{ m}$",
        "B": "$20\\text{ m}$",
        "C": "$80\\text{ m}$",
        "D": "$4\\text{ m}$"
      },
      "exp": "Time isn’t asked, so use $v_t^2 = v_0^2 + 2a\\,\\Delta x$. At rest $v_t = 0$: $\\;0 = 20^2 - 2(5)\\Delta x \\Rightarrow \\Delta x = \\dfrac{400}{10} = 40\\text{ m}$."
    }
  },
  {
    "qid": "kin-s3",
    "chapter": "kinematika",
    "tier": "sedang",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Bola dilempar lurus ke atas dengan $v_0 = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Tinggi maksimum yang dicapai&hellip;",
      "opts": {
        "A": "$20\\text{ m}$",
        "B": "$40\\text{ m}$",
        "C": "$2\\text{ m}$",
        "D": "$10\\text{ m}$"
      },
      "exp": "Di titik tertinggi $v = 0$. Dengan $v_t^2 = v_0^2 - 2g\\,h$: $\\;0 = 20^2 - 2(10)h \\Rightarrow h = \\dfrac{400}{20} = 20\\text{ m}$."
    },
    "en": {
      "q": "A ball is thrown straight upward at $v_0 = 20\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). The maximum height reached is&hellip;",
      "opts": {
        "A": "$20\\text{ m}$",
        "B": "$40\\text{ m}$",
        "C": "$2\\text{ m}$",
        "D": "$10\\text{ m}$"
      },
      "exp": "At the apex $v = 0$. From $v_t^2 = v_0^2 - 2g\\,h$: $\\;0 = 20^2 - 2(10)h \\Rightarrow h = \\dfrac{400}{20} = 20\\text{ m}$."
    }
  },
  {
    "qid": "kin-s4",
    "chapter": "kinematika",
    "tier": "sedang",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Masih dari soal sebelumnya ($v_0 = 20\\text{ m/s}$, $g = 10$), waktu untuk mencapai titik tertinggi adalah&hellip;",
      "opts": {
        "A": "$2\\text{ s}$",
        "B": "$4\\text{ s}$",
        "C": "$20\\text{ s}$",
        "D": "$1\\text{ s}$"
      },
      "exp": "Di puncak $v = 0$, maka $0 = v_0 - g\\,t \\Rightarrow t = \\dfrac{v_0}{g} = \\dfrac{20}{10} = 2\\text{ s}$. (Waktu turun kembali ke titik lempar juga $2\\text{ s}$, jadi total melayang $4\\text{ s}$.)"
    },
    "en": {
      "q": "Continuing the previous problem ($v_0 = 20\\text{ m/s}$, $g = 10$), the time to reach maximum height is&hellip;",
      "opts": {
        "A": "$2\\text{ s}$",
        "B": "$4\\text{ s}$",
        "C": "$20\\text{ s}$",
        "D": "$1\\text{ s}$"
      },
      "exp": "At the apex $v = 0$, so $0 = v_0 - g\\,t \\Rightarrow t = \\dfrac{v_0}{g} = \\dfrac{20}{10} = 2\\text{ s}$. (Falling back also takes $2\\text{ s}$, giving $4\\text{ s}$ total flight time.)"
    }
  },
  {
    "qid": "kin-s5",
    "chapter": "kinematika",
    "tier": "sedang",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Sebuah benda menempuh $100\\text{ m}$ dalam $8\\text{ s}$, lalu lanjut searah $60\\text{ m}$ dalam $2\\text{ s}$. Kecepatan rata-ratanya&hellip;",
      "opts": {
        "A": "$16\\text{ m/s}$",
        "B": "$21{,}25\\text{ m/s}$",
        "C": "$160\\text{ m/s}$",
        "D": "$32\\text{ m/s}$"
      },
      "exp": "Kecepatan rata-rata $= \\dfrac{\\text{perpindahan total}}{\\text{waktu total}} = \\dfrac{100 + 60}{8 + 2} = \\dfrac{160}{10} = 16\\text{ m/s}$. Jebakannya: ini <strong>bukan</strong> rata-rata dari dua kelajuan ($\\tfrac{12{,}5 + 30}{2} = 21{,}25$) &mdash; itu keliru karena kedua tahap beda durasi."
    },
    "en": {
      "q": "An object travels $100\\text{ m}$ in $8\\text{ s}$, then continues in the same direction for $60\\text{ m}$ in $2\\text{ s}$. Its average velocity is&hellip;",
      "opts": {
        "A": "$16\\text{ m/s}$",
        "B": "$21.25\\text{ m/s}$",
        "C": "$160\\text{ m/s}$",
        "D": "$32\\text{ m/s}$"
      },
      "exp": "Average velocity $= \\dfrac{\\text{total displacement}}{\\text{total time}} = \\dfrac{100 + 60}{8 + 2} = \\dfrac{160}{10} = 16\\text{ m/s}$. The trap: it is <strong>not</strong> the mean of the two speeds ($\\tfrac{12.5 + 30}{2} = 21.25$) because the two legs last different times."
    }
  },
  {
    "qid": "kin-s6",
    "chapter": "kinematika",
    "tier": "sedang",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Grafik $v$&ndash;$t$ sebuah benda berupa garis lurus dari $0$ naik ke $12\\text{ m/s}$ selama $6\\text{ s}$. Perpindahannya&hellip;",
      "opts": {
        "A": "$36\\text{ m}$",
        "B": "$72\\text{ m}$",
        "C": "$18\\text{ m}$",
        "D": "$12\\text{ m}$"
      },
      "exp": "Perpindahan $=$ luas di bawah grafik $v$&ndash;$t$. Bentuknya segitiga: $\\;\\tfrac12 \\times \\text{alas} \\times \\text{tinggi} = \\tfrac12 \\times 6 \\times 12 = 36\\text{ m}$."
    },
    "en": {
      "q": "An object’s $v$&ndash;$t$ graph is a straight line rising from $0$ to $12\\text{ m/s}$ over $6\\text{ s}$. Its displacement is&hellip;",
      "opts": {
        "A": "$36\\text{ m}$",
        "B": "$72\\text{ m}$",
        "C": "$18\\text{ m}$",
        "D": "$12\\text{ m}$"
      },
      "exp": "Displacement $=$ area under the $v$&ndash;$t$ graph. It’s a triangle: $\\;\\tfrac12 \\times \\text{base} \\times \\text{height} = \\tfrac12 \\times 6 \\times 12 = 36\\text{ m}$."
    }
  },
  {
    "qid": "kin-x1",
    "chapter": "kinematika",
    "tier": "sulit",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Mobil dari diam dipercepat $2\\text{ m/s}^2$ selama $5\\text{ s}$, lalu bergerak lurus beraturan $10\\text{ s}$. Jarak total yang ditempuh&hellip;",
      "opts": {
        "A": "$125\\text{ m}$",
        "B": "$100\\text{ m}$",
        "C": "$150\\text{ m}$",
        "D": "$75\\text{ m}$"
      },
      "exp": "Fase 1 (GLBB): $x_1 = \\tfrac12(2)(5)^2 = 25\\text{ m}$, dan kecepatan akhirnya $v = 2 \\times 5 = 10\\text{ m/s}$. Fase 2 (GLB): $x_2 = 10 \\times 10 = 100\\text{ m}$. Total $= 25 + 100 = 125\\text{ m}$."
    },
    "en": {
      "q": "A car accelerates from rest at $2\\text{ m/s}^2$ for $5\\text{ s}$, then cruises at constant velocity for $10\\text{ s}$. Total distance traveled&hellip;",
      "opts": {
        "A": "$125\\text{ m}$",
        "B": "$100\\text{ m}$",
        "C": "$150\\text{ m}$",
        "D": "$75\\text{ m}$"
      },
      "exp": "Phase 1 (UAM): $x_1 = \\tfrac12(2)(5)^2 = 25\\text{ m}$, ending at $v = 2 \\times 5 = 10\\text{ m/s}$. Phase 2 (uniform): $x_2 = 10 \\times 10 = 100\\text{ m}$. Total $= 25 + 100 = 125\\text{ m}$."
    }
  },
  {
    "qid": "kin-x2",
    "chapter": "kinematika",
    "tier": "sulit",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Bola dilempar ke atas dengan $v_0 = 25\\text{ m/s}$ ($g = 10$). Saat <strong>pertama kali</strong> berada di ketinggian $20\\text{ m}$, waktunya&hellip;",
      "opts": {
        "A": "$1\\text{ s}$",
        "B": "$4\\text{ s}$",
        "C": "$2\\text{ s}$",
        "D": "$2{,}5\\text{ s}$"
      },
      "exp": "Dari $h = v_0 t - \\tfrac12 g t^2$: $\\;20 = 25t - 5t^2 \\Rightarrow t^2 - 5t + 4 = 0 \\Rightarrow (t-1)(t-4)=0$. Jadi $t = 1\\text{ s}$ (saat naik) atau $t = 4\\text{ s}$ (saat turun). Yang pertama: $t = 1\\text{ s}$."
    },
    "en": {
      "q": "A ball is thrown upward at $v_0 = 25\\text{ m/s}$ ($g = 10$). The <strong>first</strong> instant it reaches a height of $20\\text{ m}$ is&hellip;",
      "opts": {
        "A": "$1\\text{ s}$",
        "B": "$4\\text{ s}$",
        "C": "$2\\text{ s}$",
        "D": "$2.5\\text{ s}$"
      },
      "exp": "From $h = v_0 t - \\tfrac12 g t^2$: $\\;20 = 25t - 5t^2 \\Rightarrow t^2 - 5t + 4 = 0 \\Rightarrow (t-1)(t-4)=0$. So $t = 1\\text{ s}$ (rising) or $t = 4\\text{ s}$ (falling). The first time is $t = 1\\text{ s}$."
    }
  },
  {
    "qid": "kin-x3",
    "chapter": "kinematika",
    "tier": "sulit",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Grafik $v$&ndash;$t$: naik lurus dari $0$ ke $10\\text{ m/s}$ selama $4\\text{ s}$, lalu tetap $10\\text{ m/s}$ selama $6\\text{ s}$. Perpindahan total&hellip;",
      "opts": {
        "A": "$80\\text{ m}$",
        "B": "$100\\text{ m}$",
        "C": "$60\\text{ m}$",
        "D": "$140\\text{ m}$"
      },
      "exp": "Pecah luasnya jadi dua. Segitiga ($0$&ndash;$4\\text{ s}$): $\\tfrac12 \\times 4 \\times 10 = 20\\text{ m}$. Persegi panjang ($4$&ndash;$10\\text{ s}$): $10 \\times 6 = 60\\text{ m}$. Total $= 20 + 60 = 80\\text{ m}$."
    },
    "en": {
      "q": "On a $v$&ndash;$t$ graph, velocity rises linearly from $0$ to $10\\text{ m/s}$ over $4\\text{ s}$, then stays at $10\\text{ m/s}$ for $6\\text{ s}$. Total displacement&hellip;",
      "opts": {
        "A": "$80\\text{ m}$",
        "B": "$100\\text{ m}$",
        "C": "$60\\text{ m}$",
        "D": "$140\\text{ m}$"
      },
      "exp": "Split the area into two parts. Triangle ($0$&ndash;$4\\text{ s}$): $\\tfrac12 \\times 4 \\times 10 = 20\\text{ m}$. Rectangle ($4$&ndash;$10\\text{ s}$): $10 \\times 6 = 60\\text{ m}$. Total $= 20 + 60 = 80\\text{ m}$."
    }
  },
  {
    "qid": "kin-x4",
    "chapter": "kinematika",
    "tier": "sulit",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Sebuah benda jatuh bebas dari gedung dan tiba di tanah setelah $4\\text{ s}$ ($g = 10$). Tinggi gedung itu&hellip;",
      "opts": {
        "A": "$80\\text{ m}$",
        "B": "$40\\text{ m}$",
        "C": "$160\\text{ m}$",
        "D": "$20\\text{ m}$"
      },
      "exp": "Jatuh bebas $v_0 = 0$: $\\;h = \\tfrac12 g t^2 = \\tfrac12 (10)(4)^2 = \\tfrac12 (10)(16) = 80\\text{ m}$. (Nilai $40$ adalah kecepatan saat tiba, $v = gt$, bukan tingginya.)"
    },
    "en": {
      "q": "An object falls freely from the roof of a building and hits the ground $4\\text{ s}$ later ($g = 10$). The building’s height is&hellip;",
      "opts": {
        "A": "$80\\text{ m}$",
        "B": "$40\\text{ m}$",
        "C": "$160\\text{ m}$",
        "D": "$20\\text{ m}$"
      },
      "exp": "Free fall ($v_0 = 0$): $\\;h = \\tfrac12 g t^2 = \\tfrac12 (10)(4)^2 = \\tfrac12 (10)(16) = 80\\text{ m}$. ($40$ is the impact speed $v = gt$, not the height.)"
    }
  },
  {
    "qid": "kin-x5",
    "chapter": "kinematika",
    "tier": "sulit",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Dua benda bergerak saling mendekat di garis lurus: A dengan $4\\text{ m/s}$ dan B dengan $6\\text{ m/s}$. Jarak awal keduanya $100\\text{ m}$. Mereka berpapasan setelah&hellip;",
      "opts": {
        "A": "$10\\text{ s}$",
        "B": "$20\\text{ s}$",
        "C": "$25\\text{ s}$",
        "D": "$16{,}7\\text{ s}$"
      },
      "exp": "Karena saling mendekat, jarak menyusut dengan laju gabungan $4 + 6 = 10\\text{ m/s}$. Waktu berpapasan $= \\dfrac{100}{10} = 10\\text{ s}$."
    },
    "en": {
      "q": "Two objects move toward each other along a line: A at $4\\text{ m/s}$ and B at $6\\text{ m/s}$, starting $100\\text{ m}$ apart. They meet after&hellip;",
      "opts": {
        "A": "$10\\text{ s}$",
        "B": "$20\\text{ s}$",
        "C": "$25\\text{ s}$",
        "D": "$16.7\\text{ s}$"
      },
      "exp": "Approaching each other, the gap closes at their combined speed $4 + 6 = 10\\text{ m/s}$. Meeting time $= \\dfrac{100}{10} = 10\\text{ s}$."
    }
  },
  {
    "qid": "kin-x6",
    "chapter": "kinematika",
    "tier": "sulit",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Kereta A melaju $60\\text{ km/jam}$ ke timur, kereta B $40\\text{ km/jam}$ ke barat di rel sebelahnya. Kecepatan B <strong>relatif terhadap</strong> A adalah&hellip;",
      "opts": {
        "A": "$100\\text{ km/jam}$",
        "B": "$20\\text{ km/jam}$",
        "C": "$50\\text{ km/jam}$",
        "D": "$24\\text{ km/jam}$"
      },
      "exp": "Kecepatan relatif $v_{B,A} = v_B - v_A$. Ambil timur positif: $v_A = +60$, $v_B = -40$. Maka $v_{B,A} = -40 - 60 = -100\\text{ km/jam}$, besarnya $100\\text{ km/jam}$ (B tampak mendekat lalu menjauh sangat cepat dari A). Arah berlawanan membuat kelajuan relatif <em>dijumlah</em>."
    },
    "en": {
      "q": "Train A moves east at $60\\text{ km/h}$ while Train B moves west at $40\\text{ km/h}$ on an adjacent track. The speed of B <strong>relative to</strong> A is&hellip;",
      "opts": {
        "A": "$100\\text{ km/h}$",
        "B": "$20\\text{ km/h}$",
        "C": "$50\\text{ km/h}$",
        "D": "$24\\text{ km/h}$"
      },
      "exp": "Relative velocity $v_{B,A} = v_B - v_A$. Taking east positive: $v_A = +60$, $v_B = -40$. Thus $v_{B,A} = -40 - 60 = -100\\text{ km/h}$, magnitude $100\\text{ km/h}$. Opposite directions mean relative speeds <em>add</em>."
    }
  },
  {
    "qid": "kin-o1",
    "chapter": "kinematika",
    "tier": "olimpiade",
    "topic": "parabola",
    "answer": "A",
    "id": {
      "q": "Peluru ditembakkan <strong>mendatar</strong> dari tebing setinggi $45\\text{ m}$ dengan kelajuan $20\\text{ m/s}$ ($g = 10$). Jarak mendatar jatuhnya dari kaki tebing&hellip;",
      "opts": {
        "A": "$60\\text{ m}$",
        "B": "$45\\text{ m}$",
        "C": "$90\\text{ m}$",
        "D": "$20\\text{ m}$"
      },
      "exp": "Gerak parabola = dua gerak bebas. Vertikal (jatuh bebas) menentukan waktu: $45 = \\tfrac12(10)t^2 \\Rightarrow t^2 = 9 \\Rightarrow t = 3\\text{ s}$. Mendatar (GLB): $x = 20 \\times 3 = 60\\text{ m}$. Komponen mendatar dan vertikal tak saling memengaruhi."
    },
    "en": {
      "q": "A projectile is fired <strong>horizontally</strong> from a $45\\text{ m}$-high cliff at $20\\text{ m/s}$ ($g = 10$). How far horizontally from the cliff base does it land?",
      "opts": {
        "A": "$60\\text{ m}$",
        "B": "$45\\text{ m}$",
        "C": "$90\\text{ m}$",
        "D": "$20\\text{ m}$"
      },
      "exp": "Projectile motion = two independent motions. Vertical (free fall) sets flight time: $45 = \\tfrac12(10)t^2 \\Rightarrow t^2 = 9 \\Rightarrow t = 3\\text{ s}$. Horizontal (uniform): $x = 20 \\times 3 = 60\\text{ m}$."
    }
  },
  {
    "qid": "kin-o2",
    "chapter": "kinematika",
    "tier": "olimpiade",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Perahu diarahkan tegak lurus menyeberangi sungai dengan kelajuan $3\\text{ m/s}$ (relatif air). Arus sungai $4\\text{ m/s}$. Kelajuan perahu relatif terhadap tanah&hellip;",
      "opts": {
        "A": "$5\\text{ m/s}$",
        "B": "$7\\text{ m/s}$",
        "C": "$1\\text{ m/s}$",
        "D": "$3{,}5\\text{ m/s}$"
      },
      "exp": "Kedua kecepatan tegak lurus, jadi dijumlah secara vektor (teorema Pythagoras): $\\;v = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ m/s}$."
    },
    "en": {
      "q": "A boat points straight across a river at $3\\text{ m/s}$ (relative to the water), while the river current flows at $4\\text{ m/s}$. The boat’s speed relative to the ground is&hellip;",
      "opts": {
        "A": "$5\\text{ m/s}$",
        "B": "$7\\text{ m/s}$",
        "C": "$1\\text{ m/s}$",
        "D": "$3.5\\text{ m/s}$"
      },
      "exp": "The two velocities are perpendicular, so add them as vectors via Pythagoras: $\\;v = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ m/s}$."
    }
  },
  {
    "qid": "kin-o3",
    "chapter": "kinematika",
    "tier": "olimpiade",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Benda bergerak lurus dengan $v_0 = 12\\text{ m/s}$ dan percepatan tetap $-4\\text{ m/s}^2$. Dalam $5\\text{ s}$ pertama, <strong>jarak tempuh</strong> totalnya&hellip;",
      "opts": {
        "A": "$26\\text{ m}$",
        "B": "$10\\text{ m}$",
        "C": "$36\\text{ m}$",
        "D": "$18\\text{ m}$"
      },
      "exp": "Benda berbalik saat $v = 0$: $\\;t = 12/4 = 3\\text{ s}$. Maju sampai $t=3$: $x(3) = 12(3) - 2(3)^2 = 18\\text{ m}$. Posisi di $t=5$: $x(5) = 12(5) - 2(5)^2 = 10\\text{ m}$, jadi mundur $18 - 10 = 8\\text{ m}$. Jarak tempuh $= 18 + 8 = 26\\text{ m}$ (sedangkan perpindahan hanya $10\\text{ m}$)."
    },
    "en": {
      "q": "An object moves in a straight line with $v_0 = 12\\text{ m/s}$ and constant acceleration $-4\\text{ m/s}^2$. Over the first $5\\text{ s}$, its total <strong>distance traveled</strong> is&hellip;",
      "opts": {
        "A": "$26\\text{ m}$",
        "B": "$10\\text{ m}$",
        "C": "$36\\text{ m}$",
        "D": "$18\\text{ m}$"
      },
      "exp": "It turns around when $v = 0$: $\\;t = 12/4 = 3\\text{ s}$. Forward to $t=3$: $x(3) = 12(3) - 2(3)^2 = 18\\text{ m}$. Position at $t=5$: $x(5) = 12(5) - 2(5)^2 = 10\\text{ m}$, so it moved back $18 - 10 = 8\\text{ m}$. Total distance $= 18 + 8 = 26\\text{ m}$ (whereas displacement is only $10\\text{ m}$)."
    }
  },
  {
    "qid": "kin-o4",
    "chapter": "kinematika",
    "tier": "olimpiade",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Mobil $30\\text{ m/s}$. Sopir butuh $0{,}5\\text{ s}$ untuk bereaksi (mobil masih melaju tetap), lalu mengerem $6\\text{ m/s}^2$ hingga berhenti. Jarak total dari saat bahaya muncul&hellip;",
      "opts": {
        "A": "$90\\text{ m}$",
        "B": "$75\\text{ m}$",
        "C": "$15\\text{ m}$",
        "D": "$105\\text{ m}$"
      },
      "exp": "Jarak reaksi (GLB): $30 \\times 0{,}5 = 15\\text{ m}$. Jarak pengereman: $0 = 30^2 - 2(6)\\Delta x \\Rightarrow \\Delta x = \\dfrac{900}{12} = 75\\text{ m}$. Total $= 15 + 75 = 90\\text{ m}$. Jarak reaksi inilah alasan menjaga jarak aman."
    },
    "en": {
      "q": "A car travels at $30\\text{ m/s}$. The driver takes $0.5\\text{ s}$ to react (car keeps cruising), then brakes at $6\\text{ m/s}^2$ to a stop. Total stopping distance from spotting the hazard&hellip;",
      "opts": {
        "A": "$90\\text{ m}$",
        "B": "$75\\text{ m}$",
        "C": "$15\\text{ m}$",
        "D": "$105\\text{ m}$"
      },
      "exp": "Reaction distance (uniform): $30 \\times 0.5 = 15\\text{ m}$. Braking distance: $0 = 30^2 - 2(6)\\Delta x \\Rightarrow \\Delta x = \\dfrac{900}{12} = 75\\text{ m}$. Total $= 15 + 75 = 90\\text{ m}$. Reaction distance is why safe following gaps matter."
    }
  },
  {
    "qid": "kin-o5",
    "chapter": "kinematika",
    "tier": "olimpiade",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Bola dilempar lurus ke atas dengan $v_0 = 30\\text{ m/s}$ ($g = 10$). Selang waktu total di udara sampai kembali ke ketinggian semula&hellip;",
      "opts": {
        "A": "$6\\text{ s}$",
        "B": "$3\\text{ s}$",
        "C": "$9\\text{ s}$",
        "D": "$4{,}5\\text{ s}$"
      },
      "exp": "Waktu naik $= v_0/g = 3\\text{ s}$; waktu turun sama persis $= 3\\text{ s}$. Total $= \\dfrac{2 v_0}{g} = \\dfrac{2(30)}{10} = 6\\text{ s}$."
    },
    "en": {
      "q": "A ball is thrown straight upward at $v_0 = 30\\text{ m/s}$ ($g = 10$). Total time in the air until it returns to launch height&hellip;",
      "opts": {
        "A": "$6\\text{ s}$",
        "B": "$3\\text{ s}$",
        "C": "$9\\text{ s}$",
        "D": "$4.5\\text{ s}$"
      },
      "exp": "Rise time $= v_0/g = 3\\text{ s}$; fall time is identical $= 3\\text{ s}$. Total $= \\dfrac{2 v_0}{g} = \\dfrac{2(30)}{10} = 6\\text{ s}$."
    }
  },
  {
    "qid": "kin-o6",
    "chapter": "kinematika",
    "tier": "olimpiade",
    "topic": "glbb",
    "answer": "A",
    "id": {
      "q": "Dari tempat dan saat yang sama, bola P dijatuhkan ($v_0 = 0$) dan bola Q dilempar lurus ke bawah dengan $v_0 = 5\\text{ m/s}$ ($g = 10$). Selisih jarak tempuh keduanya setelah $2\\text{ s}$&hellip;",
      "opts": {
        "A": "$10\\text{ m}$",
        "B": "$20\\text{ m}$",
        "C": "$5\\text{ m}$",
        "D": "$50\\text{ m}$"
      },
      "exp": "Keduanya punya percepatan sama ($g$), jadi suku $\\tfrac12 g t^2$ identik dan saling hapus. Selisihnya hanya dari kecepatan awal: $\\Delta = (v_{0Q} - v_{0P})\\,t = (5 - 0)(2) = 10\\text{ m}$. Selisih ini tetap bertambah seiring waktu karena Q selalu lebih cepat sebanyak $5\\text{ m/s}$."
    },
    "en": {
      "q": "From the same spot at the same instant, ball P is dropped ($v_0 = 0$) and ball Q is thrown straight down at $v_0 = 5\\text{ m/s}$ ($g = 10$). The separation between them after $2\\text{ s}$ is&hellip;",
      "opts": {
        "A": "$10\\text{ m}$",
        "B": "$20\\text{ m}$",
        "C": "$5\\text{ m}$",
        "D": "$50\\text{ m}$"
      },
      "exp": "Both share the exact same acceleration ($g$), so the $\\tfrac12 g t^2$ term cancels identically! Their separation comes purely from their initial velocity difference: $\\Delta = (v_{0Q} - v_{0P})\\,t = (5 - 0)(2) = 10\\text{ m}$."
    }
  },
  {
    "qid": "kin-tt1",
    "chapter": "kinematika",
    "tier": "teka-teki",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Dua kereta berjarak $100\\text{ km}$ saling mendekat, masing-masing $50\\text{ km/jam}$. Seekor lalat terbang bolak-balik di antara keduanya dengan $100\\text{ km/jam}$ sampai kedua kereta bertemu. Berapa <strong>total</strong> jarak yang ditempuh lalat?",
      "opts": {
        "A": "$100\\text{ km}$",
        "B": "$50\\text{ km}$",
        "C": "$150\\text{ km}$",
        "D": "tak hingga"
      },
      "exp": "Jangan menjumlahkan lintasan bolak-balik yang tak berujung &mdash; tanyakan <strong>berapa lama</strong> dulu. Kedua kereta saling mendekat dengan laju gabungan $100\\text{ km/jam}$, jadi bertemu setelah $\\tfrac{100}{100} = 1\\text{ jam}$. Dalam $1$ jam itu lalat terbang $100 \\times 1 = 100\\text{ km}$. Konon saat teka-teki ini diajukan ke matematikawan John von Neumann, ia langsung menjawab benar &mdash; dengan menjumlahkan deret tak hingga di kepalanya, cara yang justru paling susah."
    },
    "en": {
      "q": "Two trains $100\\text{ km}$ apart head straight toward each other at $50\\text{ km/h}$ each. A fly zooms back and forth between them at $100\\text{ km/h}$ until they collide. What is the <strong>total</strong> distance the fly travels?",
      "opts": {
        "A": "$100\\text{ km}$",
        "B": "$50\\text{ km}$",
        "C": "$150\\text{ km}$",
        "D": "infinite"
      },
      "exp": "Don’t sum an infinite back-and-forth series &mdash; ask <strong>how long</strong> first! The trains close at a combined $100\\text{ km/h}$, so they meet in $\\tfrac{100}{100} = 1\\text{ hour}$. In $1$ hour the fly covers $100 \\times 1 = 100\\text{ km}$. Legend says mathematician John von Neumann answered instantly &mdash; by actually summing the infinite series in his head, the hardest way possible!"
    }
  },
  {
    "qid": "kin-tt2",
    "chapter": "kinematika",
    "tier": "teka-teki",
    "topic": "parabola",
    "answer": "A",
    "id": {
      "q": "Dari ketinggian sama dan pada saat yang sama, satu bola <strong>dijatuhkan</strong> lurus ke bawah dan satu bola lagi <strong>dilempar mendatar</strong>. Mana yang lebih dulu menyentuh tanah? (Abaikan hambatan udara.)",
      "opts": {
        "A": "keduanya bersamaan",
        "B": "yang dijatuhkan",
        "C": "yang dilempar mendatar",
        "D": "tergantung kecepatan lemparan"
      },
      "exp": "Gerak mendatar dan gerak vertikal saling bebas &mdash; kecepatan mendatar sama sekali tak memengaruhi seberapa cepat benda jatuh. Keduanya ditarik percepatan $g$ yang sama dari ketinggian yang sama, jadi <strong>mendarat bersamaan</strong>. Bola yang dilempar hanya mendarat lebih <em>jauh</em>, bukan lebih <em>lama</em>. Inilah inti gerak parabola."
    },
    "en": {
      "q": "From the same height at the same instant, one ball is <strong>dropped</strong> straight down and another is <strong>launched horizontally</strong>. Which hits the ground first? (Ignore air resistance.)",
      "opts": {
        "A": "both land at the exact same time",
        "B": "the dropped one",
        "C": "the horizontally launched one",
        "D": "depends on the launch speed"
      },
      "exp": "Horizontal and vertical motion are completely independent &mdash; horizontal speed has zero effect on how fast an object falls. Both accelerate downward at $g$ from the same height, so they <strong>land simultaneously</strong>. The launched ball lands farther away, not later."
    }
  },
  {
    "qid": "kin-tt3",
    "chapter": "kinematika",
    "tier": "teka-teki",
    "topic": "gerak-grafik",
    "answer": "A",
    "id": {
      "q": "Sebuah perahu berpapasan dengan sebatang botol yang hanyut di sungai. Perahu melaju ke hulu (melawan arus) selama $1\\text{ jam}$, lalu berbalik dan menyusul botol itu lagi. Ternyata botol telah hanyut $3\\text{ km}$ (diukur dari tepi) sejak berpapasan. Berapa kelajuan arus?",
      "opts": {
        "A": "$1{,}5\\text{ km/jam}$",
        "B": "$3\\text{ km/jam}$",
        "C": "$2\\text{ km/jam}$",
        "D": "$0{,}75\\text{ km/jam}$"
      },
      "exp": "Pindah ke <strong>kerangka air</strong>: di sana botol diam, dan perahu menjauh lalu kembali dengan kelajuan yang sama &mdash; jadi waktu menyusul sama dengan waktu menjauh, yaitu $1\\text{ jam}$ lagi. Total $2\\text{ jam}$. Selama $2$ jam itu botol (ikut arus) hanyut $3\\text{ km}$, maka kelajuan arus $= \\tfrac{3}{2} = 1{,}5\\text{ km/jam}$. Kelajuan perahu sendiri tak pernah dibutuhkan &mdash; itulah kekuatan memilih kerangka acuan yang tepat."
    },
    "en": {
      "q": "A boat passes a floating bottle drifting down a river. The boat motors upstream (against the current) for $1\\text{ hour}$, turns around, and catches up with the bottle again. By then the bottle has drifted $3\\text{ km}$ (measured from the riverbank). What is the speed of the river current?",
      "opts": {
        "A": "$1.5\\text{ km/h}$",
        "B": "$3\\text{ km/h}$",
        "C": "$2\\text{ km/h}$",
        "D": "$0.75\\text{ km/h}$"
      },
      "exp": "Jump into the <strong>river’s reference frame</strong>: there, the bottle sits completely still while the boat moves away and returns at equal speeds &mdash; so catching back up takes the exact same $1\\text{ hour}$! Total elapsed time $= 2\\text{ hours}$. In those $2$ hours the bottle drifted $3\\text{ km}$ with the current, so current speed $= \\tfrac{3}{2} = 1.5\\text{ km/h}$. We never even needed the boat’s speed!"
    }
  },
  {
    "qid": "kin-tt4",
    "chapter": "kinematika",
    "tier": "teka-teki",
    "topic": "gerak-grafik",
    "answer": "B",
    "id": {
      "q": "Kamu menempuh sebuah rute dengan $60\\text{ km/jam}$, lalu kembali di rute yang sama dengan $30\\text{ km/jam}$. Berapa kelajuan rata-rata seluruh perjalanan?",
      "opts": {
        "A": "$45\\text{ km/jam}$",
        "B": "$40\\text{ km/jam}$",
        "C": "$50\\text{ km/jam}$",
        "D": "$90\\text{ km/jam}$"
      },
      "exp": "Bukan $45$ &mdash; itu jebakannya. Kelajuan rata-rata $= \\tfrac{\\text{jarak total}}{\\text{waktu total}}$, dan karena <em>jaraknya</em> yang sama (bukan waktunya), waktu di laju lambat jadi lebih lama dan menyeret rata-rata ke bawah. Misal satu arah $60\\text{ km}$: pergi $1$ jam, pulang $2$ jam; total $120\\text{ km}$ dalam $3$ jam $= 40\\text{ km/jam}$. Ini rata-rata harmonik, $\\tfrac{2 \\cdot 60 \\cdot 30}{60 + 30}$."
    },
    "en": {
      "q": "You drive to a destination at $60\\text{ km/h}$, then return along the exact same route at $30\\text{ km/h}$. What is your average speed for the entire round trip?",
      "opts": {
        "A": "$45\\text{ km/h}$",
        "B": "$40\\text{ km/h}$",
        "C": "$50\\text{ km/h}$",
        "D": "$90\\text{ km/h}$"
      },
      "exp": "Not $45$ &mdash; that’s the classic trap! Average speed $= \\tfrac{\\text{total distance}}{\\text{total time}}$, and because the <em>distances</em> are equal (not the times), you spend twice as long driving slowly, pulling the average down. Pick $60\\text{ km}$ each way: $1\\text{ h}$ out, $2\\text{ h}$ back; $120\\text{ km}$ in $3\\text{ h} = 40\\text{ km/h}$ (the harmonic mean, $\\tfrac{2 \\cdot 60 \\cdot 30}{60 + 30}$)."
    }
  },
  {
    "qid": "kin-tt5",
    "chapter": "kinematika",
    "tier": "teka-teki",
    "topic": "parabola",
    "answer": "A",
    "id": {
      "q": "Seorang pemburu membidik <strong>tepat lurus</strong> ke arah monyet yang bergelantungan di dahan. Persis saat peluru ditembakkan, monyet melepaskan pegangan dan jatuh. Apa yang terjadi? (Abaikan hambatan udara.)",
      "opts": {
        "A": "peluru tetap mengenai monyet",
        "B": "peluru lewat di atas monyet",
        "C": "peluru lewat di bawah monyet",
        "D": "tergantung kecepatan peluru"
      },
      "exp": "Begitu keduanya melayang, <strong>peluru dan monyet jatuh dengan percepatan $g$ yang sama</strong>. Tanpa gravitasi peluru akan melesat lurus ke posisi awal monyet; dengan gravitasi, keduanya \"turun\" sebanyak $\\tfrac12 g t^2$ yang sama persis pada tiap saat &mdash; jadi peluru selalu membidik monyet yang sedang jatuh, dan <strong>mengenainya</strong>. Berapa pun kelajuan peluru (asalkan cukup cepat menjangkau monyet sebelum keduanya menyentuh tanah)."
    },
    "en": {
      "q": "A hunter aims a dart <strong>directly</strong> at a monkey hanging from a branch. The exact instant the dart is fired, the monkey lets go and drops. What happens? (Ignore air resistance.)",
      "opts": {
        "A": "the dart still hits the monkey",
        "B": "the dart passes above the monkey",
        "C": "the dart passes below the monkey",
        "D": "depends on the dart’s speed"
      },
      "exp": "Once airborne, <strong>both dart and monkey fall with the exact same downward acceleration $g$</strong>. Without gravity the dart would fly straight into the monkey’s starting spot; with gravity, both drop by the exact same $\\tfrac12 g t^2$ at every instant &mdash; so the dart always tracks the falling monkey and <strong>hits it</strong> (as long as it reaches the monkey before hitting the ground)!"
    }
  },
  {
    "qid": "din-m1",
    "chapter": "dinamika",
    "tier": "mudah",
    "topic": "newton-dbb",
    "answer": "C",
    "id": {
      "q": "Sebuah koper meluncur lurus di lantai es dengan kecepatan tetap $4\\text{ m/s}$. Besar resultan gaya yang bekerja pada koper tersebut adalah&hellip;",
      "opts": {
        "A": "Sebanding dengan $4\\text{ m/s}$",
        "B": "Sama dengan berat koper",
        "C": "$0\\text{ N}$",
        "D": "Bergantung pada massa koper"
      },
      "exp": "Kecepatan tetap berarti percepatan $\\vec{a} = \\vec{0}$. Berdasarkan Hukum I &amp; II Newton, resultan gaya pasti $\\sum\\vec{F} = \\vec{0}$ (gaya berat ke bawah diimbangi gaya normal es ke atas)."
    },
    "en": {
      "q": "A suitcase glides straight across an ice rink at a constant velocity of $4\\text{ m/s}$. The magnitude of the net force acting on the suitcase is&hellip;",
      "opts": {
        "A": "Proportional to $4\\text{ m/s}$",
        "B": "Equal to the suitcase’s weight",
        "C": "$0\\text{ N}$",
        "D": "Dependent on the suitcase’s mass"
      },
      "exp": "Constant velocity means zero acceleration ($\\vec{a} = \\vec{0}$). By Newton’s First and Second Laws, the net force must be $\\sum\\vec{F} = \\vec{0}$ (downward gravity balanced by upward normal force)."
    }
  },
  {
    "qid": "din-m2",
    "chapter": "dinamika",
    "tier": "mudah",
    "topic": "newton-dbb",
    "answer": "B",
    "id": {
      "q": "Gaya mendatar $24\\text{ N}$ mendorong balok $6\\text{ kg}$ di atas lantai licin. Percepatan balok adalah&hellip;",
      "opts": {
        "A": "$2\\text{ m/s}^2$",
        "B": "$4\\text{ m/s}^2$",
        "C": "$18\\text{ m/s}^2$",
        "D": "$0{,}25\\text{ m/s}^2$"
      },
      "exp": "$a = \\dfrac{F}{m} = \\dfrac{24}{6} = 4\\text{ m/s}^2$."
    },
    "en": {
      "q": "A horizontal force of $24\\text{ N}$ pushes a $6\\text{ kg}$ block across a frictionless floor. The block’s acceleration is&hellip;",
      "opts": {
        "A": "$2\\text{ m/s}^2$",
        "B": "$4\\text{ m/s}^2$",
        "C": "$18\\text{ m/s}^2$",
        "D": "$0.25\\text{ m/s}^2$"
      },
      "exp": "$a = \\dfrac{F}{m} = \\dfrac{24}{6} = 4\\text{ m/s}^2$."
    }
  },
  {
    "qid": "din-m3",
    "chapter": "dinamika",
    "tier": "mudah",
    "topic": "newton-dbb",
    "answer": "D",
    "id": {
      "q": "Nyamuk bermassa $1\\text{ mg}$ menabrak kaca depan bus bermassa $8.000\\text{ kg}$ yang sedang melaju kencang. Manakah pernyataan yang benar mengenai besar gaya tumbukan keduanya?",
      "opts": {
        "A": "Gaya bus pada nyamuk jutaan kali lebih besar",
        "B": "Gaya nyamuk pada bus nol",
        "C": "Bergantung kelajuan bus",
        "D": "Besar gaya bus pada nyamuk sama persis dengan gaya nyamuk pada bus"
      },
      "exp": "Hukum III Newton tak pernah pandang bulu! $|\\vec{F}_{\\text{bus}\\to\\text{nyamuk}}| = |\\vec{F}_{\\text{nyamuk}\\to\\text{bus}}|$. Yang berbeda jutaan kali lipat adalah <em>percepatan</em> dampaknya ($a = F/m$) karena massa nyamuk amat kecil!"
    },
    "en": {
      "q": "A $1\\text{ mg}$ mosquito splats against the windshield of an $8{,}000\\text{ kg}$ bus speeding down the highway. Which statement is true about the magnitude of the collision forces?",
      "opts": {
        "A": "The bus’s force on the mosquito is millions of times larger",
        "B": "The mosquito’s force on the bus is zero",
        "C": "It depends on the bus’s speed",
        "D": "The bus’s force on the mosquito equals the mosquito’s force on the bus exactly"
      },
      "exp": "Newton’s Third Law makes zero exceptions! $|\\vec{F}_{\\text{bus}\\to\\text{mosquito}}| = |\\vec{F}_{\\text{mosquito}\\to\\text{bus}}|$. What differs by millions of times is the resulting <em>acceleration</em> ($a = F/m$) because the mosquito’s mass is tiny!"
    }
  },
  {
    "qid": "din-m4",
    "chapter": "dinamika",
    "tier": "mudah",
    "topic": "gesekan",
    "answer": "A",
    "id": {
      "q": "Peti $10\\text{ kg}$ diam di lantai kasar dengan $\\mu_s = 0{,}5$ dan $\\mu_k = 0{,}3$. Jika peti didorong gaya mendatar $35\\text{ N}$, besar gaya gesek yang bekerja pada peti adalah&hellip;",
      "opts": {
        "A": "$35\\text{ N}$",
        "B": "$50\\text{ N}$",
        "C": "$30\\text{ N}$",
        "D": "$15\\text{ N}$"
      },
      "exp": "Hitung dulu batas gesek statis maksimum: $f_{s,\\text{maks}} = \\mu_s N = 0{,}5 \\times 100 = 50\\text{ N}$. Karena dorongan $35\\text{ N}$ belum sanggup melampaui $50\\text{ N}$, peti tetap diam dan gaya gesek statis tepat menyesuaikan diri sebesar $35\\text{ N}$!"
    },
    "en": {
      "q": "A $10\\text{ kg}$ crate sits at rest on a rough floor with $\\mu_s = 0.5$ and $\\mu_k = 0.3$. If pushed horizontally with $35\\text{ N}$, the friction force acting on the crate is&hellip;",
      "opts": {
        "A": "$35\\text{ N}$",
        "B": "$50\\text{ N}$",
        "C": "$30\\text{ N}$",
        "D": "$15\\text{ N}$"
      },
      "exp": "Check the maximum static friction first: $f_{s,\\text{max}} = \\mu_s N = 0.5 \\times 100 = 50\\text{ N}$. Since the $35\\text{ N}$ push cannot beat $50\\text{ N}$, the crate stays at rest and static friction matches it at exactly $35\\text{ N}$!"
    }
  },
  {
    "qid": "din-s1",
    "chapter": "dinamika",
    "tier": "sedang",
    "topic": "newton-dbb",
    "answer": "B",
    "id": {
      "q": "Siswa bermassa $50\\text{ kg}$ berdiri di atas timbangan dalam lift yang sedang bergerak turun dan <strong>diperlambat</strong> sebesar $2\\text{ m/s}^2$ menjelang berhenti. Angka yang ditunjuk timbangan adalah&hellip;",
      "opts": {
        "A": "$400\\text{ N}$",
        "B": "$600\\text{ N}$",
        "C": "$500\\text{ N}$",
        "D": "$100\\text{ N}$"
      },
      "exp": "Hati-hati arah percepatan! Bergerak turun tetapi <em>diperlambat</em> berarti vektor percepatan $\\vec{a}$ mengarah ke <strong>atas</strong> ($a = +2\\text{ m/s}^2$). Maka $N = m(g + a) = 50(10 + 2) = 600\\text{ N}$."
    },
    "en": {
      "q": "A $50\\text{ kg}$ student stands on a scale inside an elevator moving downward while <strong>slowing down</strong> at $2\\text{ m/s}^2$ before stopping. What does the scale read?",
      "opts": {
        "A": "$400\\text{ N}$",
        "B": "$600\\text{ N}$",
        "C": "$500\\text{ N}$",
        "D": "$100\\text{ N}$"
      },
      "exp": "Watch the direction of acceleration! Moving downward while <em>slowing down</em> means acceleration $\\vec{a}$ points <strong>upward</strong> ($a = +2\\text{ m/s}^2$). Thus $N = m(g + a) = 50(10 + 2) = 600\\text{ N}$."
    }
  },
  {
    "qid": "din-s2",
    "chapter": "dinamika",
    "tier": "sedang",
    "topic": "newton-dbb",
    "answer": "C",
    "id": {
      "q": "Balok $5\\text{ kg}$ ditarik di lantai licin oleh gaya $F = 20\\text{ N}$ yang membentuk sudut $37^\\circ$ ke atas terhadap mendatar ($\\cos 37^\\circ = 0{,}8$; $\\sin 37^\\circ = 0{,}6$). Besar gaya normal lantai pada balok adalah&hellip;",
      "opts": {
        "A": "$50\\text{ N}$",
        "B": "$62\\text{ N}$",
        "C": "$38\\text{ N}$",
        "D": "$34\\text{ N}$"
      },
      "exp": "Di arah vertikal balok tidak terbang ($a_y = 0$): $N + F\\sin 37^\\circ - mg = 0 \\implies N = 50 - 20(0{,}6) = 50 - 12 = 38\\text{ N}$. Komponen vertikal tarikan meringankan beban lantai!"
    },
    "en": {
      "q": "A $5\\text{ kg}$ block on a smooth floor is pulled by a force $F = 20\\text{ N}$ angled $37^\\circ$ above the horizontal ($\\cos 37^\\circ = 0.8$; $\\sin 37^\\circ = 0.6$). The normal force exerted by the floor is&hellip;",
      "opts": {
        "A": "$50\\text{ N}$",
        "B": "$62\\text{ N}$",
        "C": "$38\\text{ N}$",
        "D": "$34\\text{ N}$"
      },
      "exp": "Vertically the block doesn’t lift off ($a_y = 0$): $N + F\\sin 37^\\circ - mg = 0 \\implies N = 50 - 20(0.6) = 50 - 12 = 38\\text{ N}$. The upward pull component relieves part of the floor’s load!"
    }
  },
  {
    "qid": "din-s3",
    "chapter": "dinamika",
    "tier": "sedang",
    "topic": "gesekan",
    "answer": "A",
    "id": {
      "q": "Balok meluncur menuruni bidang miring kasar bersudut $37^\\circ$ ($\\sin 37^\\circ = 0{,}6$; $\\cos 37^\\circ = 0{,}8$) dengan koefisien gesek kinetis $\\mu_k = 0{,}25$. Percepatan balok adalah&hellip;",
      "opts": {
        "A": "$4\\text{ m/s}^2$",
        "B": "$6\\text{ m/s}^2$",
        "C": "$2\\text{ m/s}^2$",
        "D": "$8\\text{ m/s}^2$"
      },
      "exp": "$a = \\dfrac{mg\\sin 37^\\circ - \\mu_k mg\\cos 37^\\circ}{m} = g(\\sin 37^\\circ - \\mu_k\\cos 37^\\circ) = 10(0{,}6 - 0{,}25 \\times 0{,}8) = 10(0{,}6 - 0{,}2) = 4\\text{ m/s}^2$."
    },
    "en": {
      "q": "A block slides down a rough $37^\\circ$ incline ($\\sin 37^\\circ = 0.6$; $\\cos 37^\\circ = 0.8$) with kinetic friction coefficient $\\mu_k = 0.25$. Its acceleration is&hellip;",
      "opts": {
        "A": "$4\\text{ m/s}^2$",
        "B": "$6\\text{ m/s}^2$",
        "C": "$2\\text{ m/s}^2$",
        "D": "$8\\text{ m/s}^2$"
      },
      "exp": "$a = \\dfrac{mg\\sin 37^\\circ - \\mu_k mg\\cos 37^\\circ}{m} = g(\\sin 37^\\circ - \\mu_k\\cos 37^\\circ) = 10(0.6 - 0.25 \\times 0.8) = 10(0.6 - 0.2) = 4\\text{ m/s}^2$."
    }
  },
  {
    "qid": "din-s4",
    "chapter": "dinamika",
    "tier": "sedang",
    "topic": "sistem-benda",
    "answer": "D",
    "id": {
      "q": "Dua balok bersentuhan di lantai licin: $m_A = 2\\text{ kg}$ di kiri dan $m_B = 3\\text{ kg}$ di kanan. Gaya mendatar $15\\text{ N}$ mendorong $m_A$ ke kanan. Besar gaya kontak yang dikerjakan $m_A$ pada $m_B$ adalah&hellip;",
      "opts": {
        "A": "$15\\text{ N}$",
        "B": "$6\\text{ N}$",
        "C": "$7{,}5\\text{ N}$",
        "D": "$9\\text{ N}$"
      },
      "exp": "Percepatan gabungan sistem: $a = \\dfrac{15}{2 + 3} = 3\\text{ m/s}^2$. Satu-satunya gaya mendatar yang mempercepat $m_B$ adalah dorongan kontak dari $m_A$: $N_{AB} = m_B a = 3 \\times 3 = 9\\text{ N}$."
    },
    "en": {
      "q": "Two blocks touch on a smooth floor: $m_A = 2\\text{ kg}$ on the left and $m_B = 3\\text{ kg}$ on the right. A $15\\text{ N}$ horizontal force pushes $m_A$ rightward. What is the contact force $m_A$ exerts on $m_B$?",
      "opts": {
        "A": "$15\\text{ N}$",
        "B": "$6\\text{ N}$",
        "C": "$7.5\\text{ N}$",
        "D": "$9\\text{ N}$"
      },
      "exp": "System acceleration: $a = \\dfrac{15}{2 + 3} = 3\\text{ m/s}^2$. The only horizontal force accelerating $m_B$ is the contact push from $m_A$: $N_{AB} = m_B a = 3 \\times 3 = 9\\text{ N}$."
    }
  },
  {
    "qid": "din-x1",
    "chapter": "dinamika",
    "tier": "sulit",
    "topic": "sistem-benda",
    "answer": "C",
    "id": {
      "q": "Balok $m_1 = 4\\text{ kg}$ di atas meja kasar ($\\mu_k = 0{,}25$) dihubungkan tali lewat katrol tepi meja ke beban gantung $m_2 = 6\\text{ kg}$. Besar tegangan tali saat sistem bergerak adalah&hellip;",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$24\\text{ N}$",
        "C": "$30\\text{ N}$",
        "D": "$36\\text{ N}$"
      },
      "exp": "Gaya gesek meja $f_k = 0{,}25 \\times 40 = 10\\text{ N}$. Percepatan sistem: $a = \\dfrac{m_2 g - f_k}{m_1 + m_2} = \\dfrac{60 - 10}{4 + 6} = 5\\text{ m/s}^2$. Isolasi $m_2$: $m_2 g - T = m_2 a \\implies T = 60 - 6(5) = 30\\text{ N}$."
    },
    "en": {
      "q": "Block $m_1 = 4\\text{ kg}$ on a rough table ($\\mu_k = 0.25$) is tied by a string over a table-edge pulley to a hanging mass $m_2 = 6\\text{ kg}$. The string tension while moving is&hellip;",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$24\\text{ N}$",
        "C": "$30\\text{ N}$",
        "D": "$36\\text{ N}$"
      },
      "exp": "Table kinetic friction $f_k = 0.25 \\times 40 = 10\\text{ N}$. System acceleration: $a = \\dfrac{m_2 g - f_k}{m_1 + m_2} = \\dfrac{60 - 10}{4 + 6} = 5\\text{ m/s}^2$. Isolate $m_2$: $m_2 g - T = m_2 a \\implies T = 60 - 6(5) = 30\\text{ N}$."
    }
  },
  {
    "qid": "din-x2",
    "chapter": "dinamika",
    "tier": "sulit",
    "topic": "newton-dbb",
    "answer": "B",
    "id": {
      "q": "Sebuah bandul digantung di langit-langit gerbong kereta yang sedang dipercepat mendatar konstan $a_0$. Dalam keadaan tunak, tali bandul menyimpang membentuk sudut tetap $\\theta$ dari vertikal. Nilai $\\tan\\theta$ adalah&hellip;",
      "opts": {
        "A": "$g / a_0$",
        "B": "$a_0 / g$",
        "C": "$\\sqrt{a_0^2 + g^2}/g$",
        "D": "$a_0 / (a_0 + g)$"
      },
      "exp": "Vertikal: $T\\cos\\theta = mg$. Mendatar: komponen $T\\sin\\theta$ yang mempercepat bandul bersama kereta sebesar $ma_0$. Bagi persamaan kedua dengan pertama: $\\tan\\theta = a_0 / g$. Bandul berfungsi sebagai <em>akselerometer</em> alami!"
    },
    "en": {
      "q": "A pendulum hangs from the ceiling of a train car accelerating horizontally at constant $a_0$. In steady state, the string hangs at a fixed angle $\\theta$ from vertical. Then $\\tan\\theta$ equals&hellip;",
      "opts": {
        "A": "$g / a_0$",
        "B": "$a_0 / g$",
        "C": "$\\sqrt{a_0^2 + g^2}/g$",
        "D": "$a_0 / (a_0 + g)$"
      },
      "exp": "Vertical: $T\\cos\\theta = mg$. Horizontal: $T\\sin\\theta$ accelerates the bob with the train ($ma_0$). Divide the second equation by the first: $\\tan\\theta = a_0 / g$. The pendulum acts as a natural <em>accelerometer</em>!"
    }
  },
  {
    "qid": "din-x3",
    "chapter": "dinamika",
    "tier": "sulit",
    "topic": "gesekan",
    "answer": "A",
    "id": {
      "q": "Balok kecil $m = 2\\text{ kg}$ diletakkan di atas balok besar $M = 6\\text{ kg}$ yang berada di lantai licin. Koefisien gesek statis antara keduanya $\\mu_s = 0{,}4$. Gaya mendatar maksimum $F$ yang boleh dikerjakan pada balok <strong>bawah ($M$)</strong> agar $m$ tidak selip adalah&hellip;",
      "opts": {
        "A": "$32\\text{ N}$",
        "B": "$24\\text{ N}$",
        "C": "$8\\text{ N}$",
        "D": "$40\\text{ N}$"
      },
      "exp": "Siapa yang mempercepat balok atas $m$? Hanya gaya gesek statis dari $M$! Maka percepatan maksimum $m$ tanpa selip adalah $a_{\\text{maks}} = \\dfrac{\\mu_s m g}{m} = \\mu_s g = 0{,}4 \\times 10 = 4\\text{ m/s}^2$. Agar kedua balok bergerak bersama dengan $a_{\\text{maks}}$ itu, gaya pada sistem adalah $F_{\\text{maks}} = (M + m)a_{\\text{maks}} = (6 + 2)(4) = 32\\text{ N}$."
    },
    "en": {
      "q": "A small block $m = 2\\text{ kg}$ rests atop a larger block $M = 6\\text{ kg}$ on a frictionless floor. Static friction between the two blocks is $\\mu_s = 0.4$. The maximum horizontal force $F$ applied to the <strong>bottom block ($M$)</strong> without $m$ slipping is&hellip;",
      "opts": {
        "A": "$32\\text{ N}$",
        "B": "$24\\text{ N}$",
        "C": "$8\\text{ N}$",
        "D": "$40\\text{ N}$"
      },
      "exp": "What accelerates the top block $m$? Only static friction from $M$! So $m$’s maximum no-slip acceleration is $a_{\\text{max}} = \\dfrac{\\mu_s m g}{m} = \\mu_s g = 0.4 \\times 10 = 4\\text{ m/s}^2$. To accelerate both blocks together at $a_{\\text{max}}$, the force on the system is $F_{\\text{max}} = (M + m)a_{\\text{max}} = (6 + 2)(4) = 32\\text{ N}$."
    }
  },
  {
    "qid": "din-x4",
    "chapter": "dinamika",
    "tier": "sulit",
    "topic": "gesekan",
    "answer": "D",
    "id": {
      "q": "Sebuah buku $2\\text{ kg}$ ditekan tegak lurus ke dinding vertikal kasar ($\\mu_s = 0{,}5$) menggunakan gaya mendatar $F$. Berapa nilai minimum $F$ agar buku tidak merosot jatuh?",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$20\\text{ N}$",
        "C": "$30\\text{ N}$",
        "D": "$40\\text{ N}$"
      },
      "exp": "Di dinding vertikal, gaya normal dihasilkan oleh dorongan mendatar kita: $N = F$! Agar buku tertahan di arah vertikal, batas gesek statis ke atas harus sanggup menahan berat buku: $\\mu_s N \\ge mg \\implies 0{,}5\\,F \\ge 20 \\implies F \\ge 40\\text{ N}$."
    },
    "en": {
      "q": "A $2\\text{ kg}$ book is pressed perpendicularly against a rough vertical wall ($\\mu_s = 0.5$) by a horizontal force $F$. What minimum force $F$ prevents the book from sliding down?",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$20\\text{ N}$",
        "C": "$30\\text{ N}$",
        "D": "$40\\text{ N}$"
      },
      "exp": "Against a vertical wall, the normal force comes from your horizontal push: $N = F$! To hold the book up vertically, upward static friction must match gravity: $\\mu_s N \\ge mg \\implies 0.5\\,F \\ge 20 \\implies F \\ge 40\\text{ N}$."
    }
  },
  {
    "qid": "din-o1",
    "chapter": "dinamika",
    "tier": "olimpiade",
    "topic": "gesekan",
    "answer": "B",
    "id": {
      "q": "Sebuah baji miring licin bersudut $\\theta$ didorong mendatar dengan percepatan $a_0$ ke kanan sedemikian rupa sehingga sebuah balok kecil bermassa $m$ di atas lerengnya <strong>tetap diam relatif terhadap baji</strong>. Besar percepatan $a_0$ yang diperlukan adalah&hellip;",
      "opts": {
        "A": "$g\\sin\\theta$",
        "B": "$g\\tan\\theta$",
        "C": "$g\\cot\\theta$",
        "D": "$g / \\cos\\theta$"
      },
      "exp": "Pindah ke kerangka baji! Tambahkan gaya inersial fiktif $ma_0$ mendatar ke kiri. Agar balok tak bergeser sepanjang lereng, komponen gaya sejajar lereng harus seimbang: $ma_0\\cos\\theta = mg\\sin\\theta \\implies a_0 = g\\tan\\theta$. (Cek kasus batas: jika $\\theta \\to 0^\\circ$ baji datar, tak perlu dipercepat $a_0 \\to 0$; jika $\\theta \\to 90^\\circ$ dinding tegak licin, butuh $a_0 \\to \\infty$. Sangat masuk akal!)"
    },
    "en": {
      "q": "A smooth inclined wedge of angle $\\theta$ is pushed horizontally to the right at acceleration $a_0$ so that a small block of mass $m$ on its slope <strong>stays at rest relative to the wedge</strong>. The required acceleration $a_0$ is&hellip;",
      "opts": {
        "A": "$g\\sin\\theta$",
        "B": "$g\\tan\\theta$",
        "C": "$g\\cot\\theta$",
        "D": "$g / \\cos\\theta$"
      },
      "exp": "Jump into the wedge’s frame! Add a leftward fictitious force $ma_0$. For zero sliding along the slope, balance components parallel to the incline: $ma_0\\cos\\theta = mg\\sin\\theta \\implies a_0 = g\\tan\\theta$. (Limiting cases: as $\\theta \\to 0^\\circ$ flat wedge needs $a_0 \\to 0$; as $\\theta \\to 90^\\circ$ smooth vertical wall needs $a_0 \\to \\infty$. Spot on!)"
    }
  },
  {
    "qid": "din-o2",
    "chapter": "dinamika",
    "tier": "olimpiade",
    "topic": "sistem-benda",
    "answer": "C",
    "id": {
      "q": "Pada katrol tetap licin tergantung beban $m_1 = 4\\text{ kg}$ di sisi kiri, dan di sisi kanan tergantung sebuah <strong>katrol bergerak ringan</strong> yang membawa dua beban $m_2 = 1\\text{ kg}$ dan $m_3 = 3\\text{ kg}$ (Mesin Atwood Ganda). Berapa percepatan beban $m_1$? ($g = 10\\text{ m/s}^2$)",
      "opts": {
        "A": "$0\\text{ m/s}^2$ (karena $4\\text{ kg} = 1\\text{ kg} + 3\\text{ kg}$)",
        "B": "$\\dfrac{10}{7}\\text{ m/s}^2$ ke atas",
        "C": "$\\dfrac{10}{7}\\text{ m/s}^2$ ke bawah",
        "D": "$2{,}5\\text{ m/s}^2$ ke bawah"
      },
      "exp": "Jebakan klasik olimpiade: walau massa kanan $m_2 + m_3 = 4\\text{ kg}$ sama persis dengan $m_1$, sistem <strong>tidak setimbang</strong> karena $m_2$ dan $m_3$ selip di katrol bawah! Massa efektif katrol Atwood bawah adalah $M_{\\text{ef}} = \\dfrac{4 m_2 m_3}{m_2 + m_3} = \\dfrac{4(1)(3)}{1 + 3} = 3\\text{ kg} < 4\\text{ kg}$. Karena $m_1 > M_{\\text{ef}}$, maka $m_1$ bergerak <strong>turun</strong> dengan percepatan $a_1 = \\dfrac{m_1 - M_{\\text{ef}}}{m_1 + M_{\\text{ef}}}\\,g = \\dfrac{4 - 3}{4 + 3}\\times 10 = \\dfrac{10}{7}\\text{ m/s}^2$!"
    },
    "en": {
      "q": "Over a fixed smooth pulley hangs $m_1 = 4\\text{ kg}$ on the left, while on the right hangs a <strong>light movable pulley</strong> carrying $m_2 = 1\\text{ kg}$ and $m_3 = 3\\text{ kg}$ (Double Atwood Machine). What is $m_1$’s acceleration? ($g = 10\\text{ m/s}^2$)",
      "opts": {
        "A": "$0\\text{ m/s}^2$ (since $4\\text{ kg} = 1\\text{ kg} + 3\\text{ kg}$)",
        "B": "$\\dfrac{10}{7}\\text{ m/s}^2$ upward",
        "C": "$\\dfrac{10}{7}\\text{ m/s}^2$ downward",
        "D": "$2.5\\text{ m/s}^2$ downward"
      },
      "exp": "Classic Olympiad trap: even though $m_2 + m_3 = 4\\text{ kg}$ matches $m_1$, the system is <strong>not balanced</strong> because $m_2$ and $m_3$ slip across the lower pulley! The lower Atwood’s effective mass is $M_{\\text{eff}} = \\dfrac{4 m_2 m_3}{m_2 + m_3} = \\dfrac{4(1)(3)}{1 + 3} = 3\\text{ kg} < 4\\text{ kg}$. Since $m_1 > M_{\\text{eff}}$, $m_1$ accelerates <strong>downward</strong> at $a_1 = \\dfrac{m_1 - M_{\\text{eff}}}{m_1 + M_{\\text{eff}}}\\,g = \\dfrac{4 - 3}{4 + 3}\\times 10 = \\dfrac{10}{7}\\text{ m/s}^2$!"
    }
  },
  {
    "qid": "din-o3",
    "chapter": "dinamika",
    "tier": "olimpiade",
    "topic": "sistem-benda",
    "answer": "A",
    "id": {
      "q": "Sebuah rantai homogen sepanjang $L$ dan bermassa $M$ diletakkan di atas meja licin dengan bagian sepanjang $x_0$ menjuntai keluar tepi meja, lalu dilepas dari diam. Percepatan sesaat rantai tepat ketika panjang bagian yang menjuntai menjadi $x$ ($x < L$) adalah&hellip;",
      "opts": {
        "A": "$\\dfrac{x}{L}\\,g$",
        "B": "$\\dfrac{L - x}{L}\\,g$",
        "C": "$g$",
        "D": "$\\dfrac{x}{L - x}\\,g$"
      },
      "exp": "Massa bagian yang menjuntai dan ditarik gravitasi adalah $m_{\\text{gantung}} = \\dfrac{x}{L}M$, namun ia harus mempercepat <strong>seluruh rantai</strong> bermassa $M$! Maka $a(x) = \\dfrac{F_{\\text{tarik}}}{M} = \\dfrac{(x/L)Mg}{M} = \\dfrac{x}{L}g$. (Ketika $x = L$ seluruh rantai lepas dari meja dan $a = g$, cocok!)"
    },
    "en": {
      "q": "A uniform chain of length $L$ and mass $M$ lies on a frictionless table with a length $x_0$ hanging over the edge, then is released from rest. Its instantaneous acceleration when the hanging length reaches $x$ ($x < L$) is&hellip;",
      "opts": {
        "A": "$\\dfrac{x}{L}\\,g$",
        "B": "$\\dfrac{L - x}{L}\\,g$",
        "C": "$g$",
        "D": "$\\dfrac{x}{L - x}\\,g$"
      },
      "exp": "The hanging portion pulled by gravity has mass $m_{\\text{hang}} = \\dfrac{x}{L}M$, yet it must accelerate the <strong>entire chain</strong> of mass $M$! Hence $a(x) = \\dfrac{F_{\\text{pull}}}{M} = \\dfrac{(x/L)Mg}{M} = \\dfrac{x}{L}g$. (At $x = L$ the whole chain leaves the table and $a = g$, check!)"
    }
  },
  {
    "qid": "din-o4",
    "chapter": "dinamika",
    "tier": "olimpiade",
    "topic": "gesekan",
    "answer": "D",
    "id": {
      "q": "Balok di lantai datar kasar memiliki koefisien gesek $\\mu$. Kamu ingin menariknya menggunakan seutas tali dengan gaya <strong>sekecil mungkin</strong> agar balok mulai bergerak. Pada sudut elevasi $\\theta$ berapakah tali harus ditarik?",
      "opts": {
        "A": "$\\theta = 0^\\circ$ (mendatar murni)",
        "B": "$\\theta = 45^\\circ$",
        "C": "$\\theta = \\arctan(1/\\mu)$",
        "D": "$\\theta = \\arctan(\\mu)$"
      },
      "exp": "Soal favorit olimpiade! Syarat tepat bergerak: $F\\cos\\theta = \\mu N = \\mu(mg - F\\sin\\theta) \\implies F(\\cos\\theta + \\mu\\sin\\theta) = \\mu mg \\implies F = \\dfrac{\\mu mg}{\\cos\\theta + \\mu\\sin\\theta}$. Agar $F$ minimum, penyebut harus maksimum! Dengan identitas $\\cos\\theta + \\mu\\sin\\theta = \\sqrt{1+\\mu^2}\\cos(\\theta - \\alpha)$ di mana $\\tan\\alpha = \\mu$, nilai maksimum tercapai saat $\\theta = \\arctan(\\mu)$, dengan gaya minimum $F_{\\text{min}} = \\dfrac{\\mu mg}{\\sqrt{1+\\mu^2}} < \\mu mg$! Menarik sedikit ke atas mengurangi gaya normal sekaligus gesekan."
    },
    "en": {
      "q": "A block sits on a rough flat floor with friction coefficient $\\mu$. You want to pull it with a rope using the <strong>smallest possible force</strong> to get it moving. At what elevation angle $\\theta$ should you pull?",
      "opts": {
        "A": "$\\theta = 0^\\circ$ (purely horizontal)",
        "B": "$\\theta = 45^\\circ$",
        "C": "$\\theta = \\arctan(1/\\mu)$",
        "D": "$\\theta = \\arctan(\\mu)$"
      },
      "exp": "Beloved Olympiad classic! Threshold condition: $F\\cos\\theta = \\mu N = \\mu(mg - F\\sin\\theta) \\implies F = \\dfrac{\\mu mg}{\\cos\\theta + \\mu\\sin\\theta}$. To minimize $F$, maximize the denominator! Using $\\cos\\theta + \\mu\\sin\\theta = \\sqrt{1+\\mu^2}\\cos(\\theta - \\alpha)$ with $\\tan\\alpha = \\mu$, the peak occurs at $\\theta = \\arctan(\\mu)$, giving $F_{\\text{min}} = \\dfrac{\\mu mg}{\\sqrt{1+\\mu^2}} < \\mu mg$! Pulling slightly upward reduces both normal force and friction."
    }
  },
  {
    "qid": "din-tt1",
    "chapter": "dinamika",
    "tier": "teka-teki",
    "topic": "newton-dbb",
    "answer": "B",
    "id": {
      "q": "<strong>Paradoks Kuda Pemalas:</strong> Seekor kuda menolak menarik gerobak dengan alasan: &ldquo;Menurut Hukum III Newton, sekuat apa pun aku menarik gerobak ke depan, gerobak pasti menarikku kembali ke belakang dengan gaya yang sama besar! Hasilnya nol, jadi percuma aku menarik.&rdquo; Di mana letak kekeliruan argumen si kuda?",
      "opts": {
        "A": "Hukum III Newton tidak berlaku saat benda dipercepat",
        "B": "Kedua gaya bekerja pada benda berbeda; kuda maju karena tapak kakinya mendorong tanah ke belakang lebih kuat dari tarikan gerobak",
        "C": "Gaya tarik kuda sedikit lebih besar daripada gaya balas gerobak",
        "D": "Massa kuda lebih besar dari gerobak"
      },
      "exp": "Tarik-menarik kuda dan gerobak bekerja pada <em>dua benda terpisah</em>! Untuk mengetahui apakah kuda maju, lihat gaya pada kuda saja: tanah mendorong kuda ke depan ($f_{\\text{tanah}}$) dan tali gerobak menarik kuda ke belakang ($T$). Selama $f_{\\text{tanah}} > T$, kuda tetap melaju gagah ke depan!"
    },
    "en": {
      "q": "<strong>The Lazy Horse Paradox:</strong> A horse refuses to pull a cart, arguing: &ldquo;By Newton’s Third Law, however hard I pull the cart forward, the cart pulls me backward with an equal force! They cancel to zero, so pulling is pointless.&rdquo; Where is the flaw in the horse’s logic?",
      "opts": {
        "A": "Newton’s Third Law doesn’t apply during acceleration",
        "B": "The two forces act on different objects; the horse moves forward because its hooves push the ground backward harder than the cart pulls back",
        "C": "The horse’s pull is slightly larger than the cart’s pull",
        "D": "The horse is more massive than the cart"
      },
      "exp": "The horse–cart pull acts on <em>two separate bodies</em>! To check whether the horse accelerates forward, isolate the forces on the horse alone: the ground pushes the horse forward ($f_{\\text{ground}}$) while the harness pulls it back ($T$). Whenever $f_{\\text{ground}} > T$, the horse trots proudly forward!"
    }
  },
  {
    "qid": "din-tt2",
    "chapter": "dinamika",
    "tier": "teka-teki",
    "topic": "newton-dbb",
    "answer": "A",
    "id": {
      "q": "Sebuah bola besi berat digantung pada benang atas $A$, dan dari bawah bola besi digantungkan pula benang identik $B$. Jika kamu menarik benang bawah $B$ secara <strong>perlahan-lahan</strong> benang mana yang putus? Bagaimana jika kamu menyentaknya <strong>sangat mendadak</strong>?",
      "opts": {
        "A": "Ditarik pelan: benang atas A putus; disentak mendadak: benang bawah B putus",
        "B": "Keduanya selalu memutus benang atas A",
        "C": "Keduanya selalu memutus benang bawah B",
        "D": "Keduanya putus bersamaan"
      },
      "exp": "Eksperimen demonstrasi paling dramatis untuk <strong>Inersia vs Kesetimbangan</strong>! Saat ditarik pelan ($a \\approx 0$), $T_A = T_B + Mg$, sehingga benang atas menanggung beban tambahan berat bola dan putus duluan. Namun saat disentak kilat, massa besar $M$ punya inersia tinggi dan &ldquo;belum sempat bergerak turun&rdquo; untuk meregangkan benang atas &mdash; sehingga benang bawah $B$ langsung putus sendirian!"
    },
    "en": {
      "q": "A heavy iron ball hangs from an upper string $A$, and an identical string $B$ dangles from underneath the ball. If you pull lower string $B$ <strong>slowly and steadily</strong>, which string snaps? What if you yank it with a <strong>sudden sharp jerk</strong>?",
      "opts": {
        "A": "Slow pull: upper string A breaks; sudden yank: lower string B breaks",
        "B": "Both always break upper string A",
        "C": "Both always break lower string B",
        "D": "Both break simultaneously"
      },
      "exp": "The most dramatic classroom demo of <strong>Inertia vs Equilibrium</strong>! On a slow pull ($a \\approx 0$), $T_A = T_B + Mg$, so upper string $A$ carries the extra weight of the iron ball and snaps first. On a sudden yank, the heavy ball’s large inertia keeps it &ldquo;frozen in place&rdquo; before upper string $A$ can stretch &mdash; so lower string $B$ snaps cleanly on its own!"
    }
  },
  {
    "qid": "din-tt3",
    "chapter": "dinamika",
    "tier": "teka-teki",
    "topic": "newton-dbb",
    "answer": "C",
    "id": {
      "q": "Seekor burung kakaktua berada di dalam kotak kurungan kaca yang <strong>tertutup rapat kedap udara</strong> di atas timbangan sensitif. Ketika burung yang tadinya bertengger lalu melayang diam di tengah udara dalam kotak tertutup itu, bagaimana bacaan timbangan rata-ratanya?",
      "opts": {
        "A": "Berkurang tepat sebesar berat burung",
        "B": "Bertambah dua kali berat burung",
        "C": "Tetap sama persis (berat kotak + udara + burung)",
        "D": "Menjadi nol"
      },
      "exp": "Agar burung melayang diam ($a = 0$), sayapnya harus mendorong udara ke bawah sebesar beratnya $W_{\\text{burung}}$. Karena kotak tertutup rapat, aliran udara itu menumbuk dasar kotak dan menekan lantai kotak ke bawah tepat sebesar $W_{\\text{burung}}$! (Lain cerita bila sangkarnya berkawat bolong-bolong tempat udara bocor keluar!)"
    },
    "en": {
      "q": "A parrot sits inside an <strong>airtight, completely sealed glass box</strong> resting on a sensitive scale. When the parrot takes off from its perch and hovers motionless in mid-air inside the sealed box, what happens to the average scale reading?",
      "opts": {
        "A": "Drops by exactly the parrot’s weight",
        "B": "Increases by twice the parrot’s weight",
        "C": "Stays exactly the same (weight of box + air + parrot)",
        "D": "Drops to zero"
      },
      "exp": "To hover in mid-air ($a = 0$), the parrot’s wings must push air downward with a force equal to its weight $W_{\\text{bird}}$. Because the box is hermetically sealed, that downdraft strikes the bottom floor and presses down with the exact same force $W_{\\text{bird}}$! (Totally different story in an open wire cage where air escapes out the bottom!)"
    }
  },
  {
    "qid": "eng-m1",
    "chapter": "energi",
    "tier": "mudah",
    "topic": "usaha-daya",
    "answer": "C",
    "id": {
      "q": "Seorang pelayan membawa nampan bermassa $2\\text{ kg}$ berjalan mendatar sejauh $10\\text{ m}$ dengan kecepatan konstan di ketinggian tetap. Usaha yang dilakukan oleh <strong>gaya berat</strong> nampan selama perjalanan tersebut adalah&hellip;",
      "opts": {
        "A": "$200\\text{ J}$",
        "B": "$20\\text{ J}$",
        "C": "$0\\text{ J}$",
        "D": "$-200\\text{ J}$"
      },
      "exp": "Gaya berat mengarah vertikal ke bawah, sedangkan perpindahan mengarah mendatar ($\\theta = 90^\\circ$). Karena $\\cos 90^\\circ = 0$, usaha gaya berat adalah $W = Fs\\cos 90^\\circ = 0\\text{ J}$."
    },
    "en": {
      "q": "A waiter carries a $2\\text{ kg}$ tray horizontally for $10\\text{ m}$ at constant velocity and fixed height. The work done by the tray’s <strong>weight</strong> during this walk is&hellip;",
      "opts": {
        "A": "$200\\text{ J}$",
        "B": "$20\\text{ J}$",
        "C": "$0\\text{ J}$",
        "D": "$-200\\text{ J}$"
      },
      "exp": "Weight points straight downward while displacement is horizontal ($\\theta = 90^\\circ$). Since $\\cos 90^\\circ = 0$, work by gravity is $W = Fs\\cos 90^\\circ = 0\\text{ J}$."
    }
  },
  {
    "qid": "eng-m2",
    "chapter": "energi",
    "tier": "mudah",
    "topic": "usaha-daya",
    "answer": "B",
    "id": {
      "q": "Gaya konstan $F = 20\\text{ N}$ menarik peti sejauh $5\\text{ m}$ pada lantai datar dengan arah tarikan membentuk sudut $60^\\circ$ terhadap lantai ($\\cos 60^\\circ = 0{,}5$). Usaha yang dilakukan gaya $F$ adalah&hellip;",
      "opts": {
        "A": "$100\\text{ J}$",
        "B": "$50\\text{ J}$",
        "C": "$86{,}6\\text{ J}$",
        "D": "$25\\text{ J}$"
      },
      "exp": "Hanya komponen gaya yang sejajar perpindahan yang melakukan usaha: $W = F s \\cos 60^\\circ = 20 \\times 5 \\times 0{,}5 = 50\\text{ J}$."
    },
    "en": {
      "q": "A constant force $F = 20\\text{ N}$ pulls a crate $5\\text{ m}$ across a flat floor at $60^\\circ$ above horizontal ($\\cos 60^\\circ = 0.5$). The work done by $F$ is&hellip;",
      "opts": {
        "A": "$100\\text{ J}$",
        "B": "$50\\text{ J}$",
        "C": "$86{,}6\\text{ J}$",
        "D": "$25\\text{ J}$"
      },
      "exp": "Only the horizontal component does work: $W = F s \\cos 60^\\circ = 20 \\times 5 \\times 0.5 = 50\\text{ J}$."
    }
  },
  {
    "qid": "eng-m3",
    "chapter": "energi",
    "tier": "mudah",
    "topic": "kekekalan-energi",
    "answer": "D",
    "id": {
      "q": "Sebuah benda bermassa $2\\text{ kg}$ dijatuhkan bebas dari ketinggian $20\\text{ m}$ di atas tanah ($g = 10\\text{ m/s}^2$, gesekan udara diabaikan). Kelajuan benda tepat saat menyentuh tanah adalah&hellip;",
      "opts": {
        "A": "$10\\text{ m/s}$",
        "B": "$14{,}1\\text{ m/s}$",
        "C": "$40\\text{ m/s}$",
        "D": "$20\\text{ m/s}$"
      },
      "exp": "Dari kekekalan energi mekanik: $mgh = \\tfrac12 m v^2 \\implies v = \\sqrt{2gh} = \\sqrt{2(10)(20)} = \\sqrt{400} = 20\\text{ m/s}$ (tidak bergantung pada massa!)."
    },
    "en": {
      "q": "A $2\\text{ kg}$ object is dropped from rest from $20\\text{ m}$ above the ground ($g = 10\\text{ m/s}^2$, air drag negligible). Its speed just before impact is&hellip;",
      "opts": {
        "A": "$10\\text{ m/s}$",
        "B": "$14{,}1\\text{ m/s}$",
        "C": "$40\\text{ m/s}$",
        "D": "$20\\text{ m/s}$"
      },
      "exp": "By mechanical energy conservation: $mgh = \\tfrac12 m v^2 \\implies v = \\sqrt{2gh} = \\sqrt{2(10)(20)} = 20\\text{ m/s}$ (independent of mass!)."
    }
  },
  {
    "qid": "eng-m4",
    "chapter": "energi",
    "tier": "mudah",
    "topic": "usaha-daya",
    "answer": "A",
    "id": {
      "q": "Sebuah pompa air mengangkat $60\\text{ kg}$ air ke bak penampungan setinggi $10\\text{ m}$ dalam waktu $15\\text{ detik}$ ($g = 10\\text{ m/s}^2$). Daya keluaran rata-rata pompa tersebut adalah&hellip;",
      "opts": {
        "A": "$400\\text{ W}$",
        "B": "$600\\text{ W}$",
        "C": "$900\\text{ W}$",
        "D": "$6.000\\text{ W}$"
      },
      "exp": "Usaha menaikkan air $W = mgh = 60 \\times 10 \\times 10 = 6.000\\text{ J}$. Daya rata-rata $P = \\dfrac{W}{t} = \\dfrac{6.000}{15} = 400\\text{ W}$."
    },
    "en": {
      "q": "A water pump lifts $60\\text{ kg}$ of water into a tank $10\\text{ m}$ high in $15\\text{ s}$ ($g = 10\\text{ m/s}^2$). Its average useful output power is&hellip;",
      "opts": {
        "A": "$400\\text{ W}$",
        "B": "$600\\text{ W}$",
        "C": "$900\\text{ W}$",
        "D": "$6.000\\text{ W}$"
      },
      "exp": "Work to lift water $W = mgh = 60 \\times 10 \\times 10 = 6{,}000\\text{ J}$. Average power $P = W/t = 6000/15 = 400\\text{ W}$."
    }
  },
  {
    "qid": "eng-s1",
    "chapter": "energi",
    "tier": "sedang",
    "topic": "usaha-daya",
    "answer": "B",
    "id": {
      "q": "Balok $4\\text{ kg}$ awalnya bergerak dengan kelajuan $2\\text{ m/s}$ di lantai licin, lalu didorong gaya total hingga kelajuannya menjadi $6\\text{ m/s}$. Usaha total yang dilakukan pada balok adalah&hellip;",
      "opts": {
        "A": "$32\\text{ J}$",
        "B": "$64\\text{ J}$",
        "C": "$72\\text{ J}$",
        "D": "$80\\text{ J}$"
      },
      "exp": "Gunakan Teorema Usaha&ndash;Energi: $W_{\\text{net}} = \\tfrac12 m(v_2^2 - v_1^2) = \\tfrac12(4)(6^2 - 2^2) = 2(36 - 4) = 64\\text{ J}$. Hati-hati: jangan menulis $(v_2 - v_1)^2$!"
    },
    "en": {
      "q": "A $4\\text{ kg}$ block initially moving at $2\\text{ m/s}$ on a frictionless floor is accelerated to $6\\text{ m/s}$. The net work done on the block is&hellip;",
      "opts": {
        "A": "$32\\text{ J}$",
        "B": "$64\\text{ J}$",
        "C": "$72\\text{ J}$",
        "D": "$80\\text{ J}$"
      },
      "exp": "Work&ndash;Energy Theorem: $W_{\\text{net}} = \\tfrac12 m(v_2^2 - v_1^2) = \\tfrac12(4)(36 - 4) = 64\\text{ J}$. Beware of computing $(v_2 - v_1)^2$!"
    }
  },
  {
    "qid": "eng-s2",
    "chapter": "energi",
    "tier": "sedang",
    "topic": "kekekalan-energi",
    "answer": "C",
    "id": {
      "q": "Pegas ideal berkonstanta $k = 400\\text{ N/m}$ ditekan sejauh $0{,}10\\text{ m}$ dari panjang alaminya, lalu dipakai melontarkan balok licin bermassa $0{,}5\\text{ kg}$ mendatar. Kelajuan balok sesaat setelah lepas dari pegas adalah&hellip;",
      "opts": {
        "A": "$2\\text{ m/s}$",
        "B": "$4\\text{ m/s}$",
        "C": "$2\\sqrt{2}\\text{ m/s}$",
        "D": "$8\\text{ m/s}$"
      },
      "exp": "Energi potensial pegas berubah penuh menjadi energi kinetik: $\\tfrac12 k x^2 = \\tfrac12 m v^2 \\implies 400(0{,}01) = 0{,}5\\,v^2 \\implies v^2 = 8 \\implies v = 2\\sqrt{2}\\text{ m/s} \\approx 2{,}83\\text{ m/s}$."
    },
    "en": {
      "q": "An ideal spring ($k = 400\\text{ N/m}$) is compressed $0.10\\text{ m}$ and launches a $0.5\\text{ kg}$ frictionless block horizontally. The block’s speed upon leaving the spring is&hellip;",
      "opts": {
        "A": "$2\\text{ m/s}$",
        "B": "$4\\text{ m/s}$",
        "C": "$2\\sqrt{2}\\text{ m/s}$",
        "D": "$8\\text{ m/s}$"
      },
      "exp": "Spring energy converts fully to kinetic energy: $\\tfrac12 k x^2 = \\tfrac12 m v^2 \\implies 400(0.01) = 0.5\\,v^2 \\implies v = \\sqrt{8} = 2\\sqrt{2}\\text{ m/s}$."
    }
  },
  {
    "qid": "eng-s3",
    "chapter": "energi",
    "tier": "sedang",
    "topic": "kekekalan-energi",
    "answer": "A",
    "id": {
      "q": "Balok bermassa $2\\text{ kg}$ meluncur dari diam di puncak lintasan melengkung kasar setinggi $5\\text{ m}$. Saat tiba di dasar, kelajuannya terukur $8\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Berapa energi mekanik yang berubah menjadi kalor akibat gesekan?",
      "opts": {
        "A": "$36\\text{ J}$",
        "B": "$64\\text{ J}$",
        "C": "$100\\text{ J}$",
        "D": "$16\\text{ J}$"
      },
      "exp": "Energi awal $E_{m1} = mgh = 2(10)(5) = 100\\text{ J}$. Energi akhir di dasar $E_{m2} = \\tfrac12 m v^2 = \\tfrac12(2)(8^2) = 64\\text{ J}$. Selisihnya menjadi kalor: $E_{\\text{termal}} = 100 - 64 = 36\\text{ J}$."
    },
    "en": {
      "q": "A $2\\text{ kg}$ block slides from rest down a rough curved ramp of height $5\\text{ m}$. At the bottom its speed is measured as $8\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). How much mechanical energy turned into thermal heat?",
      "opts": {
        "A": "$36\\text{ J}$",
        "B": "$64\\text{ J}$",
        "C": "$100\\text{ J}$",
        "D": "$16\\text{ J}$"
      },
      "exp": "Initial energy $E_{m1} = mgh = 100\\text{ J}$; final energy $E_{m2} = \\tfrac12(2)(8^2) = 64\\text{ J}$. Thermal dissipation $= 100 - 64 = 36\\text{ J}$."
    }
  },
  {
    "qid": "eng-s4",
    "chapter": "energi",
    "tier": "sedang",
    "topic": "usaha-daya",
    "answer": "D",
    "id": {
      "q": "Sebuah mobil melaju pada kelajuan maksimum tetap $25\\text{ m/s}$ di jalan datar ketika mesinnya menyalurkan daya keluaran $50\\text{ kW}$. Besar gaya hambat total yang dialami mobil pada kelajuan tersebut adalah&hellip;",
      "opts": {
        "A": "$1.250\\text{ N}$",
        "B": "$500\\text{ N}$",
        "C": "$4.000\\text{ N}$",
        "D": "$2.000\\text{ N}$"
      },
      "exp": "Pada kelajuan tetap, $F_{\\text{dorong}} = F_{\\text{hambat}}$. Pakai $P = Fv \\implies F_{\\text{hambat}} = \\dfrac{P}{v} = \\dfrac{50.000}{25} = 2.000\\text{ N}$."
    },
    "en": {
      "q": "A car cruises at a constant top speed of $25\\text{ m/s}$ on a flat road while delivering $50\\text{ kW}$ of output power. The total resistive drag force at that speed is&hellip;",
      "opts": {
        "A": "$1.250\\text{ N}$",
        "B": "$500\\text{ N}$",
        "C": "$4.000\\text{ N}$",
        "D": "$2.000\\text{ N}$"
      },
      "exp": "At constant speed $F_{\\text{drive}} = F_{\\text{drag}}$. Using $P = Fv \\implies F_{\\text{drag}} = 50{,}000 / 25 = 2{,}000\\text{ N}$."
    }
  },
  {
    "qid": "eng-x1",
    "chapter": "energi",
    "tier": "sulit",
    "topic": "usaha-daya",
    "answer": "C",
    "id": {
      "q": "Grafik gaya terhadap posisi ($F$&ndash;$x$) pada sebuah partikel $2\\text{ kg}$ (awalnya diam di $x=0$) naik lurus dari $F = 0$ ke $F = 12\\text{ N}$ pada $x = 0\\text{–}4\\text{ m}$, lalu konstan $12\\text{ N}$ pada $x = 4\\text{–}6\\text{ m}$. Kelajuan partikel di $x = 6\\text{ m}$ adalah&hellip;",
      "opts": {
        "A": "$6\\text{ m/s}$",
        "B": "$4\\sqrt{6}\\text{ m/s}$",
        "C": "$4\\sqrt{3}\\text{ m/s}$",
        "D": "$8\\text{ m/s}$"
      },
      "exp": "Usaha total = luas trapesium di bawah grafik $F$&ndash;$x$: luas segitiga $\\tfrac12(4)(12) = 24\\text{ J}$ + luas persegi panjang $(2)(12) = 24\\text{ J} \\implies W = 48\\text{ J}$. Lalu $\\tfrac12(2)v^2 = 48 \\implies v = \\sqrt{48} = 4\\sqrt{3}\\text{ m/s}$."
    },
    "en": {
      "q": "The force&ndash;position ($F$&ndash;$x$) graph on a $2\\text{ kg}$ particle (initially at rest at $x=0$) rises linearly from $0$ to $12\\text{ N}$ over $x = 0\\text{–}4\\text{ m}$, then stays constant at $12\\text{ N}$ over $x = 4\\text{–}6\\text{ m}$. Its speed at $x = 6\\text{ m}$ is&hellip;",
      "opts": {
        "A": "$6\\text{ m/s}$",
        "B": "$4\\sqrt{6}\\text{ m/s}$",
        "C": "$4\\sqrt{3}\\text{ m/s}$",
        "D": "$8\\text{ m/s}$"
      },
      "exp": "Total work = area under $F$&ndash;$x$: triangle $\\tfrac12(4)(12) = 24\\text{ J}$ + rectangle $(2)(12) = 24\\text{ J} \\implies W = 48\\text{ J}$. Thus $\\tfrac12(2)v^2 = 48 \\implies v = \\sqrt{48} = 4\\sqrt{3}\\text{ m/s}$."
    }
  },
  {
    "qid": "eng-x2",
    "chapter": "energi",
    "tier": "sulit",
    "topic": "kekekalan-energi",
    "answer": "B",
    "id": {
      "q": "Balok bermassa $1\\text{ kg}$ meluncur dari diam menuruni bidang miring licin setinggi $h = 3{,}2\\text{ m}$, lalu memasuki lantai datar kasar ($\\mu_k = 0{,}4$, $g = 10\\text{ m/s}^2$) hingga berhenti. Jarak tempuh balok di lantai datar kasar tersebut adalah&hellip;",
      "opts": {
        "A": "$4\\text{ m}$",
        "B": "$8\\text{ m}$",
        "C": "$6{,}4\\text{ m}$",
        "D": "$12{,}8\\text{ m}$"
      },
      "exp": "Seluruh energi potensial awal habis oleh kerja gesekan di lantai datar: $mgh = \\mu_k m g s \\implies s = \\dfrac{h}{\\mu_k} = \\dfrac{3{,}2}{0{,}4} = 8\\text{ m}$. Massa dan $g$ saling meniadakan!"
    },
    "en": {
      "q": "A $1\\text{ kg}$ block slides from rest down a frictionless $3.2\\text{ m}$ ramp onto a rough flat floor ($\\mu_k = 0.4$, $g = 10\\text{ m/s}^2$) until it stops. How far does it travel on the rough floor?",
      "opts": {
        "A": "$4\\text{ m}$",
        "B": "$8\\text{ m}$",
        "C": "$6{,}4\\text{ m}$",
        "D": "$12{,}8\\text{ m}$"
      },
      "exp": "All initial potential energy is dissipated by friction: $mgh = \\mu_k m g s \\implies s = h/\\mu_k = 3.2 / 0.4 = 8\\text{ m}$. Mass and $g$ cancel out!"
    }
  },
  {
    "qid": "eng-x3",
    "chapter": "energi",
    "tier": "sulit",
    "topic": "kekekalan-energi",
    "answer": "A",
    "id": {
      "q": "Bandul sederhana bertali panjang $L = 1{,}0\\text{ m}$ ditarik menyimpang $60^\\circ$ dari vertikal ($\\cos 60^\\circ = 0{,}5$) lalu dilepas dari diam ($g = 10\\text{ m/s}^2$). Kelajuan bandul saat melewati titik terendah adalah&hellip;",
      "opts": {
        "A": "$\\sqrt{10}\\text{ m/s}$",
        "B": "$\\sqrt{20}\\text{ m/s}$",
        "C": "$\\sqrt{5}\\text{ m/s}$",
        "D": "$10\\text{ m/s}$"
      },
      "exp": "Tinggi awal terhadap titik terendah adalah $h = L(1 - \\cos 60^\\circ) = 1{,}0(1 - 0{,}5) = 0{,}5\\text{ m}$. Karena tegangan tali selalu tegak lurus lintasan ($W_T = 0$), energi mekanik kekal: $v = \\sqrt{2gh} = \\sqrt{2(10)(0{,}5)} = \\sqrt{10}\\text{ m/s}$."
    },
    "en": {
      "q": "A simple pendulum of string length $L = 1.0\\text{ m}$ is released from rest at $60^\\circ$ from vertical ($\\cos 60^\\circ = 0.5$, $g = 10\\text{ m/s}^2$). Its speed at the lowest point is&hellip;",
      "opts": {
        "A": "$\\sqrt{10}\\text{ m/s}$",
        "B": "$\\sqrt{20}\\text{ m/s}$",
        "C": "$\\sqrt{5}\\text{ m/s}$",
        "D": "$10\\text{ m/s}$"
      },
      "exp": "Vertical drop $h = L(1 - \\cos 60^\\circ) = 0.5\\text{ m}$. String tension does zero work, so $v = \\sqrt{2gh} = \\sqrt{2(10)(0.5)} = \\sqrt{10}\\text{ m/s}$."
    }
  },
  {
    "qid": "eng-x4",
    "chapter": "energi",
    "tier": "sulit",
    "topic": "usaha-daya",
    "answer": "D",
    "id": {
      "q": "Motor listrik dengan efisiensi $75\\%$ digunakan menarik lift bermassa total $800\\text{ kg}$ naik dengan kecepatan tetap $1{,}5\\text{ m/s}$ melawan gesekan rel $400\\text{ N}$ ($g = 10\\text{ m/s}^2$). Daya listrik masukan yang dibutuhkan motor adalah&hellip;",
      "opts": {
        "A": "$12{,}6\\text{ kW}$",
        "B": "$9{,}45\\text{ kW}$",
        "C": "$16{,}0\\text{ kW}$",
        "D": "$16{,}8\\text{ kW}$"
      },
      "exp": "Gaya angkat total $F = mg + f = 8000 + 400 = 8.400\\text{ N}$. Daya keluaran $P_{\\text{out}} = Fv = 8400 \\times 1{,}5 = 12{,}6\\text{ kW}$. Daya masukan $P_{\\text{in}} = \\dfrac{12{,}6}{0{,}75} = 16{,}8\\text{ kW}$."
    },
    "en": {
      "q": "An electric motor of $75\\%$ efficiency lifts an $800\\text{ kg}$ elevator upward at a steady $1.5\\text{ m/s}$ against $400\\text{ N}$ of rail friction ($g = 10\\text{ m/s}^2$). The electrical input power required is&hellip;",
      "opts": {
        "A": "$12{,}6\\text{ kW}$",
        "B": "$9{,}45\\text{ kW}$",
        "C": "$16{,}0\\text{ kW}$",
        "D": "$16{,}8\\text{ kW}$"
      },
      "exp": "Total upward force $F = mg + f = 8400\\text{ N}$. Output power $P_{\\text{out}} = Fv = 12.6\\text{ kW}$. Input power $P_{\\text{in}} = 12.6 / 0.75 = 16.8\\text{ kW}$."
    }
  },
  {
    "qid": "eng-o1",
    "chapter": "energi",
    "tier": "olimpiade",
    "topic": "kekekalan-energi",
    "answer": "B",
    "id": {
      "q": "Kereta kecil meluncur tanpa gesekan dari diam di ketinggian $h$ menuju lintasan lingkaran vertikal (<em>loop-the-loop</em>) berjari-jari $R$. Ketinggian minimum $h_{\\min}$ agar kereta tetap menempel penuh di puncak lingkaran adalah&hellip;",
      "opts": {
        "A": "$2{,}0\\,R$",
        "B": "$2{,}5\\,R$",
        "C": "$3{,}0\\,R$",
        "D": "$1{,}5\\,R$"
      },
      "exp": "Di puncak lingkaran ($y=2R$), syarat minimum menempel ($N=0$) memberi $mg = mv^2/R \\implies v^2 = gR$. Dari kekekalan energi: $mgh_{\\min} = mg(2R) + \\tfrac12 m(gR) = 2{,}5\\,mgR \\implies h_{\\min} = 2{,}5\\,R$."
    },
    "en": {
      "q": "A frictionless cart starts from rest at height $h$ and enters a vertical circular <em>loop-the-loop</em> of radius $R$. The minimum release height $h_{\\min}$ so it stays in contact at the top is&hellip;",
      "opts": {
        "A": "$2{,}0\\,R$",
        "B": "$2{,}5\\,R$",
        "C": "$3{,}0\\,R$",
        "D": "$1{,}5\\,R$"
      },
      "exp": "At the loop apex ($y=2R$), staying on track ($N=0$) needs $v^2 = gR$. Conservation of energy: $mgh_{\\min} = mg(2R) + \\tfrac12 m(gR) = 2.5\\,mgR \\implies h_{\\min} = 2.5\\,R$."
    }
  },
  {
    "qid": "eng-o2",
    "chapter": "energi",
    "tier": "olimpiade",
    "topic": "kekekalan-energi",
    "answer": "C",
    "id": {
      "q": "Sebuah bola kecil diletakkan di puncak kubah setengah bola licin berjari-jari $R$ lalu diberi dorongan sangat kecil sehingga mulai meluncur turun. Pada ketinggian berapa (diukur dari pusat kubah) bola tepat lepas meninggalkan permukaan kubah?",
      "opts": {
        "A": "$\\tfrac12 R$",
        "B": "$\\tfrac34 R$",
        "C": "$\\tfrac23 R$",
        "D": "$\\tfrac13 R$"
      },
      "exp": "Soal OSN legendaris! Pada sudut $\\theta$ dari puncak, tinggi $y = R\\cos\\theta$, maka $\\tfrac12 mv^2 = mgR(1-\\cos\\theta) \\implies v^2 = 2gR(1-\\cos\\theta)$. Bola lepas saat $N=0$: $mg\\cos\\theta = mv^2/R = 2mg(1-\\cos\\theta) \\implies 3\\cos\\theta = 2 \\implies \\cos\\theta = \\tfrac23 \\implies y = \\tfrac23 R$!"
    },
    "en": {
      "q": "A tiny marble rests atop a smooth hemispherical dome of radius $R$ and is nudged gently so it slides down. At what height (above the dome’s center) does it lose contact with the dome?",
      "opts": {
        "A": "$\\tfrac12 R$",
        "B": "$\\tfrac34 R$",
        "C": "$\\tfrac23 R$",
        "D": "$\\tfrac13 R$"
      },
      "exp": "Classic Olympiad problem! At angle $\\theta$ from the top ($y = R\\cos\\theta$), $v^2 = 2gR(1-\\cos\\theta)$. Detachment ($N=0$) occurs when $mg\\cos\\theta = mv^2/R = 2mg(1-\\cos\\theta) \\implies 3\\cos\\theta = 2 \\implies y = \\tfrac23 R$!"
    }
  },
  {
    "qid": "eng-o3",
    "chapter": "energi",
    "tier": "olimpiade",
    "topic": "kekekalan-energi",
    "answer": "A",
    "id": {
      "q": "Energi potensial sebuah partikel 1D memenuhi $U(x) = x^3 - 3x$ (dalam Joule, $x$ dalam meter). Di posisi manakah partikel berada dalam <strong>kesetimbangan stabil</strong>?",
      "opts": {
        "A": "$x = +1\\text{ m}$",
        "B": "$x = -1\\text{ m}$",
        "C": "$x = 0\\text{ m}$",
        "D": "$x = \\pm 1\\text{ m}$"
      },
      "exp": "Kesetimbangan terjadi saat $F = -dU/dx = -(3x^2 - 3) = 0 \\implies x = \\pm 1\\text{ m}$. Cek kelengkungan $U''(x) = 6x$: di $x = +1$, $U''(+1) = +6 &gt; 0$ (lembah = <strong>stabil</strong>); di $x = -1$, $U''(-1) = -6 &lt; 0$ (puncak = labil)."
    },
    "en": {
      "q": "A 1D particle’s potential energy is $U(x) = x^3 - 3x$ (Joules, $x$ in meters). Where is the particle in <strong>stable equilibrium</strong>?",
      "opts": {
        "A": "$x = +1\\text{ m}$",
        "B": "$x = -1\\text{ m}$",
        "C": "$x = 0\\text{ m}$",
        "D": "$x = \\pm 1\\text{ m}$"
      },
      "exp": "Equilibrium requires $F = -dU/dx = -(3x^2 - 3) = 0 \\implies x = \\pm 1\\text{ m}$. Check curvature $U''(x) = 6x$: at $x=+1$, $U''(+1) = +6 > 0$ (valley = <strong>stable</strong>); at $x=-1$, $U''(-1) = -6 < 0$ (peak = unstable)."
    }
  },
  {
    "qid": "eng-o4",
    "chapter": "energi",
    "tier": "olimpiade",
    "topic": "kekekalan-energi",
    "answer": "D",
    "id": {
      "q": "Balok bermassa $m$ dijatuhkan dari ketinggian $h$ tepat di atas pegas vertikal berkonstanta $k$ sehingga pegas tertekan maksimum sejauh $x$. Persamaan kekekalan energi yang tepat antara titik lepas dan titik terendah adalah&hellip;",
      "opts": {
        "A": "$mgh = \\tfrac12 kx^2$",
        "B": "$mg(h - x) = \\tfrac12 kx^2$",
        "C": "$mgh = \\tfrac12 kx^2 + mgx$",
        "D": "$mg(h + x) = \\tfrac12 kx^2$"
      },
      "exp": "Jebakan paling sering di OSN-K &amp; UTBK! Saat pegas tertekan sejauh $x$, balok turun sejauh total <strong>$(h + x)$</strong> (bukan hanya $h$!). Di titik terendah $v = 0$, sehingga penurunan energi potensial gravitasi $mg(h+x)$ seluruhnya menjadi $\\tfrac12 k x^2$."
    },
    "en": {
      "q": "A block of mass $m$ is dropped from height $h$ above a vertical spring ($k$), compressing the spring a maximum distance $x$. The correct energy conservation equation between release and lowest point is&hellip;",
      "opts": {
        "A": "$mgh = \\tfrac12 kx^2$",
        "B": "$mg(h - x) = \\tfrac12 kx^2$",
        "C": "$mgh = \\tfrac12 kx^2 + mgx$",
        "D": "$mg(h + x) = \\tfrac12 kx^2$"
      },
      "exp": "Classic exam trap! As the spring compresses by $x$, the block drops a total distance of <strong>$(h + x)$</strong> (not just $h$!). At the bottom $v=0$, so $mg(h+x) = \\tfrac12 kx^2$."
    }
  },
  {
    "qid": "eng-tt1",
    "chapter": "energi",
    "tier": "teka-teki",
    "topic": "kekekalan-energi",
    "answer": "C",
    "id": {
      "q": "Dua perosotan es licin mulai dari ketinggian sama $h$: Perosotan A lurus miring, sedangkan Perosotan B melengkung curam di awal lalu mendatar di akhir. Jika dua anak dilepas bersamaan dari diam, bagaimana perbandingan <strong>kelajuan akhir</strong> dan <strong>waktu tiba</strong> di dasar?",
      "opts": {
        "A": "Kelajuan sama, waktu tiba juga sama",
        "B": "Perosotan B lebih cepat tiba dan kelajuan akhirnya lebih besar",
        "C": "Kelajuan akhir sama persis ($\\sqrt{2gh}$), tetapi Perosotan B tiba lebih dulu",
        "D": "Perosotan A tiba lebih dulu karena lintasannya terpendek"
      },
      "exp": "Energi hanya melihat beda tinggi awal–akhir: keduanya berakhir pada kelajuan <strong>identik</strong> $v = \\sqrt{2gh}$. Namun Perosotan B mempercepat lebih cepat di awal sehingga memiliki kelajuan rata-rata lebih besar dan tiba lebih dulu (prinsip <em>Brachistochrone</em> Johann Bernoulli 1696!)."
    },
    "en": {
      "q": "Two frictionless ice slides start from the same height $h$: Slide A is a straight ramp, while Slide B plunges steeply early then levels out. Released together from rest, how do their <strong>final speeds</strong> and <strong>arrival times</strong> compare?",
      "opts": {
        "A": "Same final speed and same arrival time",
        "B": "Slide B arrives earlier and has a higher final speed",
        "C": "Exact same final speed ($\\sqrt{2gh}$), but Slide B arrives earlier",
        "D": "Slide A arrives earlier because it is the shortest path"
      },
      "exp": "Energy depends only on vertical drop: both reach the <strong>identical</strong> final speed $v = \\sqrt{2gh}$. Yet Slide B gains speed earlier, raising its average speed so it finishes first (Johann Bernoulli’s 1696 <em>Brachistochrone</em>!)."
    }
  },
  {
    "qid": "eng-tt2",
    "chapter": "energi",
    "tier": "teka-teki",
    "topic": "usaha-daya",
    "answer": "B",
    "id": {
      "q": "Mobil A melaju ke utara dan mengalami akselerasi dari $0$ ke $20\\text{ km/jam}$ menggunakan bahan bakar sebanyak $X$. Untuk melanjutkan akselerasi dari $20$ ke $40\\text{ km/jam}$ (kenaikan kelajuan sama $+20\\text{ km/jam}$, abaikan hambatan udara), berapa bahan bakar tambahan yang diperlukan?",
      "opts": {
        "A": "$1\\,X$",
        "B": "$3\\,X$",
        "C": "$2\\,X$",
        "D": "$4\\,X$"
      },
      "exp": "Energi kinetik sebanding dengan $v^2$! Dari $0 \\to 20$, $\\Delta E_k \\propto 20^2 - 0^2 = 400$ (setara $1X$). Dari $20 \\to 40$, $\\Delta E_k \\propto 40^2 - 20^2 = 1600 - 400 = 1200 = \\mathbf{3X}$!"
    },
    "en": {
      "q": "A car uses fuel amount $X$ to accelerate from $0$ to $20\\text{ km/h}$ (ignoring drag). To accelerate from $20$ to $40\\text{ km/h}$ (the same $+20\\text{ km/h}$ speed gain), how much extra fuel is needed?",
      "opts": {
        "A": "$1\\,X$",
        "B": "$3\\,X$",
        "C": "$2\\,X$",
        "D": "$4\\,X$"
      },
      "exp": "Kinetic energy scales with $v^2$! From $0 \\to 20$, $\\Delta E_k \\propto 20^2 - 0^2 = 400$ ($1X$). From $20 \\to 40$, $\\Delta E_k \\propto 40^2 - 20^2 = 1200 = \\mathbf{3X}$!"
    }
  },
  {
    "qid": "eng-tt3",
    "chapter": "energi",
    "tier": "teka-teki",
    "topic": "kekekalan-energi",
    "answer": "A",
    "id": {
      "q": "Sebuah bandul ayunan bola boling dilepas tepat menyentuh hidungmu (dari diam, tanpa didorong!). Setelah mengayun ke depan dan kembali lagi ke wajahmu, apa yang terjadi jika kamu tetap berdiri diam tak bergerak?",
      "opts": {
        "A": "Bola berhenti tepat sebelum menyentuh hidungmu karena energi mekanik tak mungkin melebihi nilai awalnya",
        "B": "Bola menghantam hidungmu karena momentumnya bertambah saat turun",
        "C": "Bola berayun lebih tinggi bila massanya berat",
        "D": "Bola berhenti di titik terendah"
      },
      "exp": "Demo legendaris Prof. Walter Lewin! Karena dilepas dari diam ($E_{k0} = 0$), energi mekanik totalnya hanya $mgh_0$. Dengan sedikit hambatan udara, tinggi baliknya pasti <em>sedikit lebih rendah</em> dari $h_0$ &mdash; asal kamu tidak mendorongnya sedikit pun di awal!"
    },
    "en": {
      "q": "A heavy bowling-ball pendulum is released from rest right against your nose (zero push!). After swinging forward and back toward your face, what happens if you stay completely still?",
      "opts": {
        "A": "It stops just short of your nose because mechanical energy cannot exceed its initial value",
        "B": "It hits your nose because it gained momentum swinging downward",
        "C": "It swings higher if the ball is heavier",
        "D": "It stops at the lowest point"
      },
      "exp": "Prof. Walter Lewin’s famous lecture demo! Released from rest ($E_{k0} = 0$), total energy is $mgh_0$. Tiny air drag ensures its return height is strictly <em>less</em> than $h_0$ &mdash; provided you never gave it an accidental push!"
    }
  },
  {
    "qid": "mom-m1",
    "chapter": "momentum",
    "tier": "mudah",
    "topic": "impuls-p",
    "answer": "B",
    "id": {
      "q": "Sebuah benda bermassa $3\\text{ kg}$ bergerak ke timur dengan kecepatan $8\\text{ m/s}$. Besar momentum linear benda tersebut adalah&hellip;",
      "opts": {
        "A": "$11\\text{ kg}\\cdot\\text{m/s}$",
        "B": "$24\\text{ kg}\\cdot\\text{m/s}$",
        "C": "$96\\text{ kg}\\cdot\\text{m/s}$",
        "D": "$2{,}67\\text{ kg}\\cdot\\text{m/s}$"
      },
      "exp": "$p = m v = 3 \\times 8 = 24\\text{ kg}\\cdot\\text{m/s}$ ke timur (jangan tertukar dengan $E_k = \\tfrac12 mv^2 = 96\\text{ J}$!)."
    },
    "en": {
      "q": "A $3\\text{ kg}$ object moves east at $8\\text{ m/s}$. The magnitude of its linear momentum is&hellip;",
      "opts": {
        "A": "$11\\text{ kg}\\cdot\\text{m/s}$",
        "B": "$24\\text{ kg}\\cdot\\text{m/s}$",
        "C": "$96\\text{ kg}\\cdot\\text{m/s}$",
        "D": "$2{,}67\\text{ kg}\\cdot\\text{m/s}$"
      },
      "exp": "$p = mv = 3 \\times 8 = 24\\text{ kg}\\cdot\\text{m/s}$ east (do not confuse with $E_k = \\tfrac12 mv^2 = 96\\text{ J}$!)."
    }
  },
  {
    "qid": "mom-m2",
    "chapter": "momentum",
    "tier": "mudah",
    "topic": "impuls-p",
    "answer": "A",
    "id": {
      "q": "Mengapa <em>airbag</em> di dalam mobil secara drastis mengurangi risiko cedera saat tabrakan terjadi?",
      "opts": {
        "A": "Memperpanjang selang waktu kontak $\\Delta t$ sehingga gaya rata-rata $\\bar{F} = \\Delta p / \\Delta t$ mengecil",
        "B": "Mengurangi perubahan momentum total pengemudi menjadi nol",
        "C": "Menghilangkan impuls yang diterima pengemudi sepenuhnya",
        "D": "Mempercepat waktu berhenti pengemudi"
      },
      "exp": "Perubahan momentum $\\Delta p$ (dan impuls $J$) pengemudi dari bergerak hingga diam adalah tetap! <em>Airbag</em> memperbesar $\\Delta t$ sehingga gaya benturan rata-rata $\\bar{F} = \\Delta p/\\Delta t$ turun tajam."
    },
    "en": {
      "q": "Why does a car <em>airbag</em> drastically reduce injury during a crash?",
      "opts": {
        "A": "It increases impact duration $\\Delta t$, reducing average impact force $\\bar{F} = \\Delta p / \\Delta t$",
        "B": "It reduces the driver’s total change in momentum to zero",
        "C": "It eliminates impulse completely",
        "D": "It stops the driver in a shorter time"
      },
      "exp": "The momentum change $\\Delta p$ (and impulse $J$) to bring the driver to rest is fixed; lengthening $\\Delta t$ dramatically lowers average force $\\bar{F} = \\Delta p/\\Delta t$."
    }
  },
  {
    "qid": "mom-m3",
    "chapter": "momentum",
    "tier": "mudah",
    "topic": "tumbukan",
    "answer": "D",
    "id": {
      "q": "Pada tumbukan <strong>tidak lenting sama sekali</strong> ($e = 0$) dalam sistem terisolasi, besaran manakah yang kekal dan manakah yang berkurang?",
      "opts": {
        "A": "Momentum dan energi kinetik keduanya kekal",
        "B": "Energi kinetik kekal, tetapi momentum berkurang",
        "C": "Baik momentum maupun energi kinetik berkurang",
        "D": "Momentum total kekal, sedangkan energi kinetik berkurang (berubah jadi panas/deformasi)"
      },
      "exp": "Dalam sistem terisolasi ($\\sum F_{\\text{eks}} = 0$), momentum total <em>selalu kekal</em> pada semua jenis tumbukan. Pada $e=0$, kedua benda menyatu dan kehilangan energi kinetik maksimum menjadi kalor/bunyi."
    },
    "en": {
      "q": "In a <strong>completely inelastic</strong> ($e=0$) isolated collision, which quantity is conserved and which decreases?",
      "opts": {
        "A": "Both momentum and kinetic energy are conserved",
        "B": "Kinetic energy is conserved, but momentum decreases",
        "C": "Both momentum and kinetic energy decrease",
        "D": "Total momentum is conserved, while kinetic energy decreases (turning into heat/deformation)"
      },
      "exp": "In any isolated collision ($\\sum F_{\\text{ext}} = 0$), momentum is <em>always conserved</em>. At $e=0$, the bodies stick and lose maximum kinetic energy to heat and sound."
    }
  },
  {
    "qid": "mom-m4",
    "chapter": "momentum",
    "tier": "mudah",
    "topic": "tumbukan",
    "answer": "C",
    "id": {
      "q": "Seorang pemain sepatu roda bermassa $50\\text{ kg}$ berdiri diam di atas es licin lalu melempar bola $2\\text{ kg}$ mendatar ke depan dengan kelajuan $10\\text{ m/s}$. Kecepatan dorong balik (<em>recoil</em>) pemain tersebut adalah&hellip;",
      "opts": {
        "A": "$0{,}4\\text{ m/s}$ ke depan",
        "B": "$2{,}5\\text{ m/s}$ ke belakang",
        "C": "$0{,}4\\text{ m/s}$ ke belakang",
        "D": "$0\\text{ m/s}$ (tetap diam)"
      },
      "exp": "Momentum awal $= 0 \\implies 0 = m_{\\text{bola}}v_{\\text{bola}} + M v_{\\text{recoil}} \\implies 0 = 2(10) + 50 v_{\\text{recoil}} \\implies v_{\\text{recoil}} = -0{,}4\\text{ m/s}$ (ke belakang)."
    },
    "en": {
      "q": "A $50\\text{ kg}$ ice skater stands at rest on frictionless ice and throws a $2\\text{ kg}$ ball forward at $10\\text{ m/s}$. The skater’s recoil velocity is&hellip;",
      "opts": {
        "A": "$0.4\\text{ m/s}$ forward",
        "B": "$2.5\\text{ m/s}$ backward",
        "C": "$0.4\\text{ m/s}$ backward",
        "D": "$0\\text{ m/s}$ (remains stationary)"
      },
      "exp": "Initial momentum $= 0 \\implies 2(10) + 50 v_{\\text{recoil}} = 0 \\implies v_{\\text{recoil}} = -0.4\\text{ m/s}$ (backward)."
    }
  },
  {
    "qid": "mom-s1",
    "chapter": "momentum",
    "tier": "sedang",
    "topic": "impuls-p",
    "answer": "C",
    "id": {
      "q": "Bola $0{,}5\\text{ kg}$ melaju $+12\\text{ m/s}$ menabrak tembok lalu memantul balik berlawanan arah dengan kelajuan $8\\text{ m/s}$. Besar impuls yang diterima bola dari tembok adalah&hellip;",
      "opts": {
        "A": "$2\\text{ N}\\cdot\\text{s}$",
        "B": "$6\\text{ N}\\cdot\\text{s}$",
        "C": "$10\\text{ N}\\cdot\\text{s}$",
        "D": "$20\\text{ N}\\cdot\\text{s}$"
      },
      "exp": "Perhatikan arah balik ($v_2 = -8\\text{ m/s}$): $J = m(v_2 - v_1) = 0{,}5(-8 - 12) = 0{,}5(-20) = -10\\text{ N}\\cdot\\text{s}$, jadi besar impulsnya $10\\text{ N}\\cdot\\text{s}$."
    },
    "en": {
      "q": "A $0.5\\text{ kg}$ ball traveling at $+12\\text{ m/s}$ hits a wall and rebounds straight back at $8\\text{ m/s}$. The magnitude of the impulse imparted by the wall is&hellip;",
      "opts": {
        "A": "$2\\text{ N}\\cdot\\text{s}$",
        "B": "$6\\text{ N}\\cdot\\text{s}$",
        "C": "$10\\text{ N}\\cdot\\text{s}$",
        "D": "$20\\text{ N}\\cdot\\text{s}$"
      },
      "exp": "Watch the reversed direction ($v_2 = -8\\text{ m/s}$): $J = 0.5(-8 - 12) = -10\\text{ N}\\cdot\\text{s}$, magnitude $10\\text{ N}\\cdot\\text{s}$."
    }
  },
  {
    "qid": "mom-s2",
    "chapter": "momentum",
    "tier": "sedang",
    "topic": "tumbukan",
    "answer": "A",
    "id": {
      "q": "Gerbong A ($4\\text{ kg}$, $v_A = +6\\text{ m/s}$) menabrak gerbong B ($2\\text{ kg}$, $v_B = -3\\text{ m/s}$) yang bergerak berlawanan arah lalu keduanya saling mengait menyatu. Kecepatan bersama sesudah tumbukan adalah&hellip;",
      "opts": {
        "A": "$+3\\text{ m/s}$",
        "B": "$+5\\text{ m/s}$",
        "C": "$+1{,}5\\text{ m/s}$",
        "D": "$0\\text{ m/s}$"
      },
      "exp": "$p_{\\text{awal}} = 4(6) + 2(-3) = 24 - 6 = +18\\text{ kg}\\cdot\\text{m/s}$. Massa gabungan $6\\text{ kg}$, sehingga $v' = \\dfrac{+18}{6} = +3\\text{ m/s}$."
    },
    "en": {
      "q": "Cart A ($4\\text{ kg}$, $v_A = +6\\text{ m/s}$) collides head-on with Cart B ($2\\text{ kg}$, $v_B = -3\\text{ m/s}$) and they lock together. Their common velocity after collision is&hellip;",
      "opts": {
        "A": "$+3\\text{ m/s}$",
        "B": "$+5\\text{ m/s}$",
        "C": "$+1{,}5\\text{ m/s}$",
        "D": "$0\\text{ m/s}$"
      },
      "exp": "$p_{\\text{initial}} = 4(6) + 2(-3) = +18\\text{ kg}\\cdot\\text{m/s}$. Total mass $6\\text{ kg} \\implies v' = +18 / 6 = +3\\text{ m/s}$."
    }
  },
  {
    "qid": "mom-s3",
    "chapter": "momentum",
    "tier": "sedang",
    "topic": "impuls-p",
    "answer": "B",
    "id": {
      "q": "Grafik gaya terhadap waktu ($F$&ndash;$t$) pada bola $0{,}4\\text{ kg}$ yang mula-mula diam berbentuk segitiga simetris beralas $0{,}05\\text{ s}$ dan tinggi gaya puncak $160\\text{ N}$. Kelajuan bola tepat setelah dorongan selesai adalah&hellip;",
      "opts": {
        "A": "$20\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$4\\text{ m/s}$",
        "D": "$40\\text{ m/s}$"
      },
      "exp": "Impuls = luas segitiga $F$&ndash;$t$: $J = \\tfrac12(0{,}05)(160) = 4{,}0\\text{ N}\\cdot\\text{s}$. Karena diam di awal, $v = J/m = 4{,}0 / 0{,}4 = 10\\text{ m/s}$."
    },
    "en": {
      "q": "The force&ndash;time ($F$&ndash;$t$) graph on a $0.4\\text{ kg}$ ball initially at rest is a symmetric triangle of base $0.05\\text{ s}$ and peak height $160\\text{ N}$. The ball’s speed just after the push ends is&hellip;",
      "opts": {
        "A": "$20\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$4\\text{ m/s}$",
        "D": "$40\\text{ m/s}$"
      },
      "exp": "Impulse = triangle area $= \\tfrac12(0.05)(160) = 4.0\\text{ N}\\cdot\\text{s}$. Starting from rest, $v = J/m = 4.0/0.4 = 10\\text{ m/s}$."
    }
  },
  {
    "qid": "mom-s4",
    "chapter": "momentum",
    "tier": "sedang",
    "topic": "tumbukan",
    "answer": "D",
    "id": {
      "q": "Bola A bermassa $m$ melaju $+5\\text{ m/s}$ menumbuk sentral secara <strong>lenting sempurna</strong> ($e=1$) bola B bermassa sama $m$ yang sedang diam. Kecepatan bola A dan bola B tepat sesudah tumbukan adalah&hellip;",
      "opts": {
        "A": "Keduanya bergerak $+2{,}5\\text{ m/s}$",
        "B": "$v_A' = -5\\text{ m/s}$, $v_B' = 0$",
        "C": "$v_A' = +2\\text{ m/s}$, $v_B' = +3\\text{ m/s}$",
        "D": "$v_A' = 0\\text{ m/s}$, $v_B' = +5\\text{ m/s}$ (bertukar kecepatan sempurna!)"
      },
      "exp": "Sifat ikonik tumbukan elastis 1D dua benda bermassa identik ($m_1 = m_2$): kedua benda selalu <strong>bertukar kecepatan secara persis</strong> ($v_A' = v_B = 0$, $v_B' = v_A = +5\\text{ m/s}$)!"
    },
    "en": {
      "q": "Ball A of mass $m$ moving at $+5\\text{ m/s}$ hits stationary Ball B of equal mass $m$ in a head-on <strong>elastic</strong> ($e=1$) collision. Their speeds right after impact are&hellip;",
      "opts": {
        "A": "Both move at $+2.5\\text{ m/s}$",
        "B": "$v_A' = -5\\text{ m/s}$, $v_B' = 0$",
        "C": "$v_A' = +2\\text{ m/s}$, $v_B' = +3\\text{ m/s}$",
        "D": "$v_A' = 0\\text{ m/s}$, $v_B' = +5\\text{ m/s}$ (exact velocity exchange!)"
      },
      "exp": "In any 1D elastic collision of equal masses ($m_1 = m_2$), the two objects <strong>swap velocities completely</strong> ($v_A' = 0, v_B' = +5\\text{ m/s}$)!"
    }
  },
  {
    "qid": "mom-x1",
    "chapter": "momentum",
    "tier": "sulit",
    "topic": "tumbukan",
    "answer": "B",
    "id": {
      "q": "Peluru bermassa $10\\text{ g}$ ditembakkan mendatar ke balok kayu gantung bermassa $0{,}99\\text{ kg}$ (bandul balistik) dan bersarang di dalamnya, membuat balok terayun naik setinggi $h = 0{,}20\\text{ m}$ ($g = 10\\text{ m/s}^2$). Kelajuan awal peluru $v_0$ adalah&hellip;",
      "opts": {
        "A": "$100\\text{ m/s}$",
        "B": "$200\\text{ m/s}$",
        "C": "$20\\text{ m/s}$",
        "D": "$400\\text{ m/s}$"
      },
      "exp": "Babak 2 (energi): $V = \\sqrt{2gh} = \\sqrt{2(10)(0{,}20)} = 2\\text{ m/s}$. Babak 1 (momentum): $m + M = 0{,}01 + 0{,}99 = 1{,}00\\text{ kg}$, sehingga $v_0 = \\dfrac{m+M}{m}V = \\dfrac{1{,}00}{0{,}01}(2) = 200\\text{ m/s}$."
    },
    "en": {
      "q": "A $10\\text{ g}$ bullet fires horizontally into a hanging $0.99\\text{ kg}$ wooden block (ballistic pendulum), lodging inside and swinging it up to $h = 0.20\\text{ m}$ ($g = 10\\text{ m/s}^2$). The bullet’s initial speed $v_0$ is&hellip;",
      "opts": {
        "A": "$100\\text{ m/s}$",
        "B": "$200\\text{ m/s}$",
        "C": "$20\\text{ m/s}$",
        "D": "$400\\text{ m/s}$"
      },
      "exp": "Stage 2 (energy): $V = \\sqrt{2gh} = \\sqrt{4} = 2\\text{ m/s}$. Stage 1 (momentum): $m+M = 1.00\\text{ kg} \\implies v_0 = (1.00/0.01)(2) = 200\\text{ m/s}$."
    }
  },
  {
    "qid": "mom-x2",
    "chapter": "momentum",
    "tier": "sulit",
    "topic": "tumbukan",
    "answer": "C",
    "id": {
      "q": "Sebuah bola karet dijatuhkan bebas dari ketinggian $h_0 = 4{,}0\\text{ m}$ ke lantai datar dan memantul pertama kali hingga ketinggian $h_1 = 2{,}25\\text{ m}$. Koefisien restitusi $e$ antara bola dan lantai adalah&hellip;",
      "opts": {
        "A": "$0{,}56$",
        "B": "$0{,}60$",
        "C": "$0{,}75$",
        "D": "$0{,}85$"
      },
      "exp": "Kelajuan jatuh $v_1 = \\sqrt{2gh_0}$ dan pantul $v_1' = \\sqrt{2gh_1}$, maka $e = \\dfrac{v_1'}{v_1} = \\sqrt{\\dfrac{h_1}{h_0}} = \\sqrt{\\dfrac{2{,}25}{4{,}0}} = \\dfrac{1{,}5}{2{,}0} = 0{,}75$."
    },
    "en": {
      "q": "A rubber ball dropped from $h_0 = 4.0\\text{ m}$ onto a flat floor bounces back to $h_1 = 2.25\\text{ m}$. The coefficient of restitution $e$ between ball and floor is&hellip;",
      "opts": {
        "A": "$0{,}56$",
        "B": "$0{,}60$",
        "C": "$0{,}75$",
        "D": "$0{,}85$"
      },
      "exp": "Impact speed $v_1 = \\sqrt{2gh_0}$, rebound $v_1' = \\sqrt{2gh_1} \\implies e = \\sqrt{h_1/h_0} = \\sqrt{2.25/4.0} = 1.5/2.0 = 0.75$."
    }
  },
  {
    "qid": "mom-x3",
    "chapter": "momentum",
    "tier": "sulit",
    "topic": "tumbukan",
    "answer": "A",
    "id": {
      "q": "Benda $m_1 = 1\\text{ kg}$ melaju $+6\\text{ m/s}$ menumbuk sentral secara <strong>lenting sempurna</strong> ($e = 1$) benda $m_2 = 2\\text{ kg}$ yang sedang diam. Kecepatan benda $m_1$ tepat sesudah tumbukan adalah&hellip;",
      "opts": {
        "A": "$-2\\text{ m/s}$",
        "B": "$+2\\text{ m/s}$",
        "C": "$-4\\text{ m/s}$",
        "D": "$0\\text{ m/s}$"
      },
      "exp": "Trik kerangka pusat massa! $v_{\\text{cm}} = \\dfrac{1(6) + 2(0)}{1+2} = +2\\text{ m/s}$. Karena $e = 1$, $v_1' = 2v_{\\text{cm}} - v_1 = 2(2) - 6 = -2\\text{ m/s}$ (memantul balik!)."
    },
    "en": {
      "q": "Mass $m_1 = 1\\text{ kg}$ moving at $+6\\text{ m/s}$ strikes stationary $m_2 = 2\\text{ kg}$ in a head-on <strong>elastic</strong> ($e=1$) collision. The velocity of $m_1$ just after collision is&hellip;",
      "opts": {
        "A": "$-2\\text{ m/s}$",
        "B": "$+2\\text{ m/s}$",
        "C": "$-4\\text{ m/s}$",
        "D": "$0\\text{ m/s}$"
      },
      "exp": "Center-of-mass shortcut! $v_{\\text{cm}} = (1\\cdot 6 + 0)/3 = +2\\text{ m/s}$. For $e=1$, $v_1' = 2v_{\\text{cm}} - v_1 = 4 - 6 = -2\\text{ m/s}$ (rebounds backward!)."
    }
  },
  {
    "qid": "mom-x4",
    "chapter": "momentum",
    "tier": "sulit",
    "topic": "tumbukan",
    "answer": "D",
    "id": {
      "q": "Sebuah granat diam di udara meledak menjadi dua keping: keping ringan bermassa $m$ dan keping berat bermassa $3m$. Perbandingan energi kinetik keping ringan terhadap keping berat ($E_{k,\\text{ringan}} : E_{k,\\text{berat}}$) adalah&hellip;",
      "opts": {
        "A": "$1 : 3$",
        "B": "$1 : 1$",
        "C": "$9 : 1$",
        "D": "$3 : 1$"
      },
      "exp": "Karena diam di awal, kedua keping terpental dengan besar momentum <strong>sama persis</strong> ($p_1 = p_2 = p$). Pakai $E_k = \\dfrac{p^2}{2m} \\propto \\dfrac{1}{m}$! Jadi keping yang $3\\times$ lebih ringan membawa energi kinetik $3\\times$ lebih besar ($3 : 1$)!"
    },
    "en": {
      "q": "A stationary grenade explodes in midair into two pieces: a light piece of mass $m$ and a heavy piece of mass $3m$. The kinetic energy ratio $E_{k,\\text{light}} : E_{k,\\text{heavy}}$ is&hellip;",
      "opts": {
        "A": "$1 : 3$",
        "B": "$1 : 1$",
        "C": "$9 : 1$",
        "D": "$3 : 1$"
      },
      "exp": "Starting from rest, both fragments fly off with equal momentum magnitude ($p_1 = p_2 = p$). Since $E_k = p^2 / (2m) \\propto 1/m$, the $3\\times$ lighter fragment takes $3\\times$ more kinetic energy ($3 : 1$)!"
    }
  },
  {
    "qid": "mom-o1",
    "chapter": "momentum",
    "tier": "olimpiade",
    "topic": "tumbukan",
    "answer": "B",
    "id": {
      "q": "Balok bermassa $m$ melaju dengan energi kinetik awal $K_0$ lalu menumbuk secara tak lenting sempurna ($e=0$) balok diam bermassa $M$. Fraksi energi kinetik awal yang <strong>hilang menjadi kalor</strong> adalah&hellip;",
      "opts": {
        "A": "$\\dfrac{m}{m + M}$",
        "B": "$\\dfrac{M}{m + M}$",
        "C": "$\\dfrac{mM}{(m + M)^2}$",
        "D": "$\\dfrac{1}{2}$"
      },
      "exp": "$V = \\dfrac{m}{m+M}v_0 \\implies K_{\\text{akhir}} = \\tfrac12(m+M)V^2 = \\dfrac{m}{m+M}K_0$. Jadi fraksi yang <em>hilang</em> adalah $1 - \\dfrac{m}{m+M} = \\dfrac{M}{m+M}$! (Cek kasus batas: jika $M \\gg m$, hampir $100\\%$ hilang — cocok!)."
    },
    "en": {
      "q": "A block of mass $m$ with initial kinetic energy $K_0$ undergoes a completely inelastic ($e=0$) collision with a stationary block of mass $M$. The fraction of initial kinetic energy <strong>lost to heat</strong> is&hellip;",
      "opts": {
        "A": "$\\dfrac{m}{m + M}$",
        "B": "$\\dfrac{M}{m + M}$",
        "C": "$\\dfrac{mM}{(m + M)^2}$",
        "D": "$\\dfrac{1}{2}$"
      },
      "exp": "$V = \\dfrac{m}{m+M}v_0 \\implies K_{\\text{after}} = \\dfrac{m}{m+M}K_0$. Thus the lost fraction is $1 - \\dfrac{m}{m+M} = \\dfrac{M}{m+M}$! (Limiting check: if $M \\gg m$, nearly $100\\%$ is lost.)"
    }
  },
  {
    "qid": "mom-o2",
    "chapter": "momentum",
    "tier": "olimpiade",
    "topic": "tumbukan",
    "answer": "C",
    "id": {
      "q": "Sebuah keping biliar identik ($m$) menumbuk secara elastis ($e=1$) dan miring (<em>off-center</em>) keping identik kedua ($m$) yang diam di meja licin. Jika keping pertama menyimpang $35^\\circ$ ke kiri garis gerak awal, sudut simpangan keping kedua ke kanan adalah&hellip;",
      "opts": {
        "A": "$35^\\circ$",
        "B": "$45^\\circ$",
        "C": "$55^\\circ$",
        "D": "$70^\\circ$"
      },
      "exp": "Pada tumbukan elastis 2D dua partikel bermassa sama (satu diam), sudut total antara kedua lintasan akhir <strong>selalu $90^\\circ$</strong>! Jadi $\\theta_2 = 90^\\circ - 35^\\circ = 55^\\circ$."
    },
    "en": {
      "q": "An identical billiard puck ($m$) hits a stationary identical puck ($m$) elastically ($e=1$) off-center on a frictionless table. If the first deflects $35^\\circ$ left of its initial line, the second moves right at angle&hellip;",
      "opts": {
        "A": "$35^\\circ$",
        "B": "$45^\\circ$",
        "C": "$55^\\circ$",
        "D": "$70^\\circ$"
      },
      "exp": "In any 2D off-center elastic collision of equal masses (one stationary), the outgoing paths are <strong>always $90^\\circ$ apart</strong>! Thus $\\theta_2 = 90^\\circ - 35^\\circ = 55^\\circ$."
    }
  },
  {
    "qid": "mom-o3",
    "chapter": "momentum",
    "tier": "olimpiade",
    "topic": "impuls-p",
    "answer": "A",
    "id": {
      "q": "Sebuah roket di ruang hampa menyemburkan gas pembakaran dengan laju massa tetap $50\\text{ kg/s}$ dan kelajuan relatif gas $v_e = 2.400\\text{ m/s}$ terhadap badan roket. Besar gaya dorong (<em>thrust</em>) mesin roket tersebut adalah&hellip;",
      "opts": {
        "A": "$120\\text{ kN}$",
        "B": "$48\\text{ N}$",
        "C": "$60\\text{ kN}$",
        "D": "$240\\text{ kN}$"
      },
      "exp": "Dari bentuk asli Hukum II Newton ($F = dp/dt$), gaya dorong roket adalah $F_{\\text{thrust}} = v_e\\,\\left|\\dfrac{dm}{dt}\\right| = 2400 \\times 50 = 120.000\\text{ N} = 120\\text{ kN}$."
    },
    "en": {
      "q": "A deep-space rocket ejects exhaust at $50\\text{ kg/s}$ with relative exhaust speed $v_e = 2{,}400\\text{ m/s}$. The rocket engine’s thrust force is&hellip;",
      "opts": {
        "A": "$120\\text{ kN}$",
        "B": "$48\\text{ N}$",
        "C": "$60\\text{ kN}$",
        "D": "$240\\text{ kN}$"
      },
      "exp": "From Newton’s $F = dp/dt$, rocket thrust is $F_{\\text{thrust}} = v_e\\,|dm/dt| = 2400 \\times 50 = 120{,}000\\text{ N} = 120\\text{ kN}$."
    }
  },
  {
    "qid": "mom-o4",
    "chapter": "momentum",
    "tier": "olimpiade",
    "topic": "tumbukan",
    "answer": "D",
    "id": {
      "q": "Balok kecil $m$ meluncur dari puncak sebuah baji miring licin bermassa $M$ yang diletakkan bebas di atas lantai es licin (keduanya awalnya diam). Selama balok meluncur turun, besaran manakah yang kekal?",
      "opts": {
        "A": "Momentum total sistem di arah mendatar DAN vertikal",
        "B": "Hanya energi mekanik (momentum mendatar tidak kekal)",
        "C": "Hanya momentum mendatar (energi mekanik tidak kekal)",
        "D": "Momentum total arah <strong>mendatar</strong> ($p_x = 0$) dan <strong>energi mekanik</strong> sistem"
      },
      "exp": "Klasik OSN-P! Tidak ada gaya luar mendatar ($\\sum F_x = 0 \\implies p_x = 0$, baji terdorong mundur!), dan karena semua permukaan licin, energi mekanik sistem kekal. Di arah vertikal, gravitasi &amp; gaya normal lantai memberi resultan gaya luar sehingga $p_y$ tidak kekal."
    },
    "en": {
      "q": "A small block $m$ slides down a smooth movable wedge of mass $M$ resting freely on frictionless ice (both start at rest). While the block slides down, which quantities are conserved?",
      "opts": {
        "A": "Total momentum in BOTH horizontal and vertical directions",
        "B": "Mechanical energy only (horizontal momentum is not conserved)",
        "C": "Horizontal momentum only (mechanical energy is not conserved)",
        "D": "Total <strong>horizontal</strong> momentum ($p_x = 0$) and total <strong>mechanical energy</strong>"
      },
      "exp": "Classic OSN-P system! No external horizontal force acts ($\\sum F_x = 0 \\implies p_x = 0$, the wedge recoils!), and frictionless contact conserves total mechanical energy. Vertically, gravity &amp; ice normal force do not cancel ($p_y$ changes)."
    }
  },
  {
    "qid": "mom-tt1",
    "chapter": "momentum",
    "tier": "teka-teki",
    "topic": "impuls-p",
    "answer": "B",
    "id": {
      "q": "Seorang pelaut terdampar di danau tenang tanpa angin. Ia menyalakan kipas angin raksasa di buritan perahu lalu mengarahkan tiupannya lurus ke layar perahunya sendiri (seluruh angin tertangkap layar dan terhenti). Ke manakah perahu bergerak?",
      "opts": {
        "A": "Maju kencang ke depan karena layar tertiup angin",
        "B": "Tetap diam di tempat karena gaya dorong balik kipas dan dorongan angin pada layar adalah gaya internal yang saling meniadakan",
        "C": "Mundur cepat ke belakang",
        "D": "Berputar di tempat"
      },
      "exp": "Tinjau perahu + kipas + layar sebagai satu sistem: kipas mendorong udara ke depan (reaksi mendorong perahu ke belakang $-F$), lalu layar menghentikan udara tersebut (gaya $+F$ ke depan). Resultannya nol! (Bonus trivia: perahu baru bisa maju pelan jika layar <em>memantulkan</em> angin berbalik ke belakang!)."
    },
    "en": {
      "q": "A stranded sailor on a calm lake mounts a giant fan at the stern and blows air straight into his own sail (all air is caught and stopped by the sail). Which way does the boat move?",
      "opts": {
        "A": "Fast forward because the sail catches the wind",
        "B": "It stays stationary because the fan’s recoil and the wind’s push on the sail are canceling internal forces",
        "C": "Fast backward",
        "D": "Spins in place"
      },
      "exp": "Treat boat + fan + sail as one closed system: pushing air forward recoils the fan backward ($-F$), while stopping that air pushes the sail forward ($+F$). Net force is zero! (Bonus: if the sail <em>bounces</em> air backward, it can creep forward!)"
    }
  },
  {
    "qid": "mom-tt2",
    "chapter": "momentum",
    "tier": "teka-teki",
    "topic": "impuls-p",
    "answer": "A",
    "id": {
      "q": "Dua benda bermassa sama digantung: bola A dari tanah liat lunak (menempel saat membentur pintu) dan bola B dari karet super elastis (memantul balik dengan kelajuan hampir sama). Keduanya dilempar dengan kelajuan identik ke pintu yang setengah terbuka. Manakah yang <strong>lebih ampuh mendorong pintu menutup</strong>?",
      "opts": {
        "A": "Bola karet elastis, karena perubahan momentumnya hampir $2\\times$ lebih besar ($2mv$ vs $mv$)",
        "B": "Bola tanah liat, karena seluruh energinya terserap pintu",
        "C": "Sama kuat karena massa dan kelajuan awalnya identik",
        "D": "Keduanya tak sanggup menggerakkan pintu"
      },
      "exp": "Tanah liat berhenti ($\\Delta p = 0 - mv = -mv$), sehingga memberi impuls $+mv$ pada pintu. Karet memantul balik ($\\Delta p = -mv - mv = -2mv$), sehingga memberi impuls hampir <strong>$+2mv$ (dua kali lipat!)</strong> pada pintu!"
    },
    "en": {
      "q": "Two equal-mass balls are thrown at identical speed at a half-open door: clay Ball A sticks on impact, while super-bouncy rubber Ball B rebounds straight back at nearly the same speed. Which closes the door <strong>more effectively</strong>?",
      "opts": {
        "A": "The bouncy rubber ball, because its momentum change is nearly $2\\times$ greater ($2mv$ vs $mv$)",
        "B": "The clay ball, because all its energy is absorbed by the door",
        "C": "Equally effective since mass and initial speed match",
        "D": "Neither can move the door"
      },
      "exp": "Clay stops ($\\Delta p = -mv$), delivering impulse $+mv$ to the door. Rubber bounces back ($\\Delta p = -2mv$), delivering nearly <strong>$+2mv$ (twice the impulse!)</strong> to the door!"
    }
  },
  {
    "qid": "mom-tt3",
    "chapter": "momentum",
    "tier": "teka-teki",
    "topic": "tumbukan",
    "answer": "C",
    "id": {
      "q": "Pada mainan <em>Newton’s Cradle</em> (5 bola baja identik berjajar rapat), kamu menarik <strong>dua bola</strong> sekaligus di sisi kiri lalu melepaskannya. Mengapa yang terpental di sisi kanan selalu <strong>dua bola</strong> dengan kelajuan $v$, dan bukan satu bola saja dengan kelajuan $2v$?",
      "opts": {
        "A": "Karena satu bola berkelajuan $2v$ melanggar Hukum Kekekalan Momentum",
        "B": "Karena massa bola di kanan terlalu berat",
        "C": "Momentumnya memang cocok ($2mv$), tetapi satu bola berkelajuan $2v$ memiliki energi kinetik $2\\times$ lipat sehingga melanggar Hukum Kekekalan Energi!",
        "D": "Karena gaya magnet menahan bola tengah"
      },
      "exp": "Perpaduan brilian Bab 03 &amp; Bab 04! Cek angkanya: $2$ bola berkelajuan $v$ memiliki $p = 2mv$ dan $E_k = 2(\\tfrac12 mv^2) = mv^2$. Jika $1$ bola keluar berkelajuan $2v$, momentumnya sama ($m(2v)=2mv$), namun $E_k = \\tfrac12 m(2v)^2 = \\mathbf{2mv^2}$ &mdash; mencipta energi dari ketiadaan! Hanya $2$ bola berkelajuan $v$ yang memenuhi keduanya serempak."
    },
    "en": {
      "q": "On a 5-ball <em>Newton’s Cradle</em>, you lift and release <strong>two balls</strong> from the left. Why do <strong>two balls</strong> always swing out at speed $v$ on the right, rather than a single ball flying out at speed $2v$?",
      "opts": {
        "A": "Because one ball at $2v$ violates Conservation of Momentum",
        "B": "Because the right-hand ball is heavier",
        "C": "Momentum matches ($2mv$), but one ball at $2v$ carries $2\\times$ the kinetic energy, violating Conservation of Energy!",
        "D": "Magnetic forces hold the middle balls"
      },
      "exp": "Chapters 03 &amp; 04 united! Two balls at $v$ carry $p = 2mv$ and $E_k = mv^2$. One ball at $2v$ has the same momentum ($2mv$) but $E_k = \\tfrac12 m(2v)^2 = \\mathbf{2mv^2}$ &mdash; creating energy from nothing! Only two balls at $v$ conserve both simultaneously."
    }
  },
  {
    "qid": "rot-m1",
    "chapter": "rotasi",
    "tier": "mudah",
    "topic": "melingkar",
    "answer": "B",
    "id": {
      "q": "Sebuah mobil $1000\\text{ kg}$ melaju menikung mendatar dengan kelajuan tetap $10\\text{ m/s}$ pada lintasan berjari-jari $25\\text{ m}$. Berapakah gaya sentripetal minimum yang harus disediakan oleh gesekan ban?",
      "opts": {
        "A": "$400\\text{ N}$",
        "B": "$4000\\text{ N}$",
        "C": "$2500\\text{ N}$",
        "D": "$10\\,000\\text{ N}$"
      },
      "exp": "$F_c = \\frac{mv^2}{r} = \\frac{1000 \\times 10^2}{25} = \\frac{100\\,000}{25} = 4000\\text{ N}$ menuju pusat tikungan."
    },
    "en": {
      "q": "A $1000\\text{ kg}$ car rounds a flat curve of radius $25\\text{ m}$ at a steady speed of $10\\text{ m/s}$. What minimum centripetal friction force must the tires provide?",
      "opts": {
        "A": "$400\\text{ N}$",
        "B": "$4000\\text{ N}$",
        "C": "$2500\\text{ N}$",
        "D": "$10\\,000\\text{ N}$"
      },
      "exp": "$F_c = \\frac{mv^2}{r} = \\frac{1000 \\times 10^2}{25} = 4000\\text{ N}$ directed toward the center of the curve."
    }
  },
  {
    "qid": "rot-m2",
    "chapter": "rotasi",
    "tier": "mudah",
    "topic": "torsi-inersia",
    "answer": "C",
    "id": {
      "q": "Sebuah kunci inggris sepanjang $0{,}25\\text{ m}$ ditarik tegak lurus di ujungnya dengan gaya $40\\text{ N}$. Berapakah besar torsi (momen gaya) terhadap baut?",
      "opts": {
        "A": "$4\\text{ N}\\cdot\\text{m}$",
        "B": "$160\\text{ N}\\cdot\\text{m}$",
        "C": "$10\\text{ N}\\cdot\\text{m}$",
        "D": "$20\\text{ N}\\cdot\\text{m}$"
      },
      "exp": "Karena gaya tegak lurus lengan ($\\sin 90^\\circ = 1$), $\\tau = rF = 0{,}25 \\times 40 = 10\\text{ N}\\cdot\\text{m}$."
    },
    "en": {
      "q": "A $0.25\\text{ m}$ wrench is pulled perpendicularly at its end with a $40\\text{ N}$ force. What torque is applied to the bolt?",
      "opts": {
        "A": "$4\\text{ N}\\cdot\\text{m}$",
        "B": "$160\\text{ N}\\cdot\\text{m}$",
        "C": "$10\\text{ N}\\cdot\\text{m}$",
        "D": "$20\\text{ N}\\cdot\\text{m}$"
      },
      "exp": "Since the force is perpendicular ($\\sin 90^\\circ = 1$), $\\tau = rF = 0.25 \\times 40 = 10\\text{ N}\\cdot\\text{m}$."
    }
  },
  {
    "qid": "rot-m3",
    "chapter": "rotasi",
    "tier": "mudah",
    "topic": "melingkar",
    "answer": "A",
    "id": {
      "q": "Sebuah piringan berputar dengan periode $T = 0{,}5\\text{ s}$. Berapakah kecepatan sudutnya $\\omega$?",
      "opts": {
        "A": "$4\\pi\\text{ rad/s}$",
        "B": "$\\pi\\text{ rad/s}$",
        "C": "$2\\pi\\text{ rad/s}$",
        "D": "$0{,}5\\pi\\text{ rad/s}$"
      },
      "exp": "$\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{0{,}5} = 4\\pi\\text{ rad/s}$ (2 putaran penuh setiap detik)."
    },
    "en": {
      "q": "A turntable completes one revolution in period $T = 0.5\\text{ s}$. What is its angular speed $\\omega$?",
      "opts": {
        "A": "$4\\pi\\text{ rad/s}$",
        "B": "$\\pi\\text{ rad/s}$",
        "C": "$2\\pi\\text{ rad/s}$",
        "D": "$0{,}5\\pi\\text{ rad/s}$"
      },
      "exp": "$\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{0.5} = 4\\pi\\text{ rad/s}$ (2 full revolutions per second)."
    }
  },
  {
    "qid": "rot-m4",
    "chapter": "rotasi",
    "tier": "mudah",
    "topic": "gravitasi",
    "answer": "D",
    "id": {
      "q": "Dua benda bermassa $m_1$ dan $m_2$ berjarak $r$ tarik-menarik dengan gaya gravitasi $F$. Jika jaraknya dijadikan $2r$, gaya gravitasinya menjadi:",
      "opts": {
        "A": "$2F$",
        "B": "$\\tfrac12 F$",
        "C": "$4F$",
        "D": "$\\tfrac14 F$"
      },
      "exp": "Hukum kuadrat terbalik ($F \\propto 1/r^2$): menggandakan jarak menurunkan gaya menjadi $1/2^2 = \\tfrac14 F$."
    },
    "en": {
      "q": "Two masses $m_1$ and $m_2$ separated by $r$ attract with gravitational force $F$. If their separation is doubled to $2r$, the force becomes:",
      "opts": {
        "A": "$2F$",
        "B": "$\\tfrac12 F$",
        "C": "$4F$",
        "D": "$\\tfrac14 F$"
      },
      "exp": "Inverse-square law ($F \\propto 1/r^2$): doubling distance drops the force to $1/2^2 = \\tfrac14 F$."
    }
  },
  {
    "qid": "rot-s1",
    "chapter": "rotasi",
    "tier": "sedang",
    "topic": "gravitasi",
    "answer": "B",
    "id": {
      "q": "Seorang penari es berputar dengan momen inersia $I_1 = 3{,}0\\text{ kg}\\cdot\\text{m}^2$ dan $\\omega_1 = 4\\text{ rad/s}$. Saat ia melipat kedua tangannya, momen inersianya mengecil menjadi $I_2 = 1{,}5\\text{ kg}\\cdot\\text{m}^2$. Berapakah $\\omega_2$ barunya?",
      "opts": {
        "A": "$2\\text{ rad/s}$",
        "B": "$8\\text{ rad/s}$",
        "C": "$6\\text{ rad/s}$",
        "D": "$16\\text{ rad/s}$"
      },
      "exp": "Tanpa torsi luar, $L$ kekal: $I_1\\omega_1 = I_2\\omega_2 \\Rightarrow 3{,}0(4) = 1{,}5\\,\\omega_2 \\Rightarrow \\omega_2 = 8\\text{ rad/s}$. (Energi kinetik rotasinya justru naik $2\\times$ berkat usaha otot tangannya menarik ke dalam!)"
    },
    "en": {
      "q": "An ice skater spins with $I_1 = 3.0\\text{ kg}\\cdot\\text{m}^2$ and $\\omega_1 = 4\\text{ rad/s}$. Pulling her arms in reduces her moment of inertia to $I_2 = 1.5\\text{ kg}\\cdot\\text{m}^2$. What is her new angular speed $\\omega_2$?",
      "opts": {
        "A": "$2\\text{ rad/s}$",
        "B": "$8\\text{ rad/s}$",
        "C": "$6\\text{ rad/s}$",
        "D": "$16\\text{ rad/s}$"
      },
      "exp": "With no external torque, $L$ is conserved: $I_1\\omega_1 = I_2\\omega_2 \\Rightarrow 3.0(4) = 1.5\\,\\omega_2 \\Rightarrow \\omega_2 = 8\\text{ rad/s}$."
    }
  },
  {
    "qid": "rot-s2",
    "chapter": "rotasi",
    "tier": "sedang",
    "topic": "torsi-inersia",
    "answer": "C",
    "id": {
      "q": "Batang homogen ringan (massa diabaikan) bertumpu di titik $O$. Di kiri berjarak $0{,}4\\text{ m}$ digantung beban $30\\text{ N}$. Agar setimbang horizontal, beban $20\\text{ N}$ di sebelah kanan harus diletakkan pada jarak berapa dari $O$?",
      "opts": {
        "A": "$0{,}27\\text{ m}$",
        "B": "$0{,}50\\text{ m}$",
        "C": "$0{,}60\\text{ m}$",
        "D": "$0{,}80\\text{ m}$"
      },
      "exp": "Prinsip momen ($\\sum\\tau = 0$): $30 \\times 0{,}4 = 20 \\times d \\Rightarrow 12 = 20d \\Rightarrow d = 0{,}60\\text{ m}$."
    },
    "en": {
      "q": "A light uniform beam pivots at $O$. A $30\\text{ N}$ weight hangs $0.4\\text{ m}$ left of $O$. To balance horizontally, how far right of $O$ must a $20\\text{ N}$ weight hang?",
      "opts": {
        "A": "$0{,}27\\text{ m}$",
        "B": "$0{,}50\\text{ m}$",
        "C": "$0{,}60\\text{ m}$",
        "D": "$0{,}80\\text{ m}$"
      },
      "exp": "Principle of moments ($\\sum\\tau = 0$): $30 \\times 0.4 = 20 \\times d \\Rightarrow d = 0.60\\text{ m}$."
    }
  },
  {
    "qid": "rot-s3",
    "chapter": "rotasi",
    "tier": "sedang",
    "topic": "torsi-inersia",
    "answer": "A",
    "id": {
      "q": "Silinder pejal ($I = \\tfrac12 mR^2$) bermassa $4\\text{ kg}$ dan jari-jari $0{,}5\\text{ m}$ diberi torsi konstan $6\\text{ N}\\cdot\\text{m}$. Berapakah percepatan sudutnya $\\alpha$?",
      "opts": {
        "A": "$12\\text{ rad/s}^2$",
        "B": "$6\\text{ rad/s}^2$",
        "C": "$3\\text{ rad/s}^2$",
        "D": "$24\\text{ rad/s}^2$"
      },
      "exp": "$I = \\tfrac12(4)(0{,}5)^2 = 0{,}5\\text{ kg}\\cdot\\text{m}^2$. Maka $\\alpha = \\frac{\\tau}{I} = \\frac{6}{0{,}5} = 12\\text{ rad/s}^2$."
    },
    "en": {
      "q": "A solid cylinder ($I = \\tfrac12 mR^2$) of mass $4\\text{ kg}$ and radius $0.5\\text{ m}$ experiences a constant torque of $6\\text{ N}\\cdot\\text{m}$. What is its angular acceleration $\\alpha$?",
      "opts": {
        "A": "$12\\text{ rad/s}^2$",
        "B": "$6\\text{ rad/s}^2$",
        "C": "$3\\text{ rad/s}^2$",
        "D": "$24\\text{ rad/s}^2$"
      },
      "exp": "$I = \\tfrac12(4)(0.5)^2 = 0.5\\text{ kg}\\cdot\\text{m}^2$, so $\\alpha = \\tau/I = 6/0.5 = 12\\text{ rad/s}^2$."
    }
  },
  {
    "qid": "rot-s4",
    "chapter": "rotasi",
    "tier": "sedang",
    "topic": "gravitasi",
    "answer": "D",
    "id": {
      "q": "Planet A mengorbit bintang pada jari-jari $r$ dengan periode $T = 1\\text{ tahun}$. Planet B mengorbit bintang yang sama pada jari-jari $4r$. Berapakah periode orbit Planet B?",
      "opts": {
        "A": "$2\\text{ tahun}$",
        "B": "$4\\text{ tahun}$",
        "C": "$16\\text{ tahun}$",
        "D": "$8\\text{ tahun}$"
      },
      "exp": "Hukum III Kepler ($T^2 \\propto r^3$): $\\left(\\frac{T_B}{T_A}\\right)^2 = \\left(\\frac{4r}{r}\\right)^3 = 64 \\Rightarrow T_B = \\sqrt{64} = 8\\text{ tahun}$."
    },
    "en": {
      "q": "Planet A orbits a star at radius $r$ with period $T = 1\\text{ year}$. Planet B orbits the same star at radius $4r$. What is Planet B’s orbital period?",
      "opts": {
        "A": "$2\\text{ years}$",
        "B": "$4\\text{ years}$",
        "C": "$16\\text{ years}$",
        "D": "$8\\text{ years}$"
      },
      "exp": "Kepler’s Third Law ($T^2 \\propto r^3$): $(T_B/T_A)^2 = 4^3 = 64 \\Rightarrow T_B = 8\\text{ years}$."
    }
  },
  {
    "qid": "rot-u1",
    "chapter": "rotasi",
    "tier": "sulit",
    "topic": "torsi-inersia",
    "answer": "B",
    "id": {
      "q": "Sebuah silinder pejal ($I = \\tfrac12 mR^2$) dilepas dari diam dan menggelinding tanpa selip menuruni bidang miring setinggi $h = 3{,}0\\text{ m}$ ($g = 10\\text{ m/s}^2$). Berapakah kelajuan pusat massanya di dasar?",
      "opts": {
        "A": "$\\sqrt{60}\\text{ m/s}$",
        "B": "$\\sqrt{40}\\text{ m/s}$",
        "C": "$\\sqrt{30}\\text{ m/s}$",
        "D": "$\\sqrt{20}\\text{ m/s}$"
      },
      "exp": "$mgh = \\tfrac12 mv^2 + \\tfrac12(\\tfrac12 mR^2)(v/R)^2 = \\tfrac34 mv^2 \\Rightarrow v = \\sqrt{\\tfrac43 gh} = \\sqrt{\\tfrac43(10)(3)} = \\sqrt{40}\\text{ m/s}$ ($\\approx 6{,}32\\text{ m/s}$)."
    },
    "en": {
      "q": "A solid cylinder ($I = \\tfrac12 mR^2$) starts from rest and rolls without slipping down a ramp of height $h = 3.0\\text{ m}$ ($g = 10\\text{ m/s}^2$). What is its center-of-mass speed at the bottom?",
      "opts": {
        "A": "$\\sqrt{60}\\text{ m/s}$",
        "B": "$\\sqrt{40}\\text{ m/s}$",
        "C": "$\\sqrt{30}\\text{ m/s}$",
        "D": "$\\sqrt{20}\\text{ m/s}$"
      },
      "exp": "$mgh = \\tfrac12 mv^2 + \\tfrac12(\\tfrac12 mR^2)(v/R)^2 = \\tfrac34 mv^2 \\Rightarrow v = \\sqrt{\\tfrac43 gh} = \\sqrt{40}\\text{ m/s}$."
    }
  },
  {
    "qid": "rot-u2",
    "chapter": "rotasi",
    "tier": "sulit",
    "topic": "melingkar",
    "answer": "C",
    "id": {
      "q": "Sebuah batu diputar dalam lingkaran vertikal berjari-jari $r = 1{,}6\\text{ m}$ ($g = 10\\text{ m/s}^2$). Berapakah kelajuan minimum di puncak lingkaran agar tali tidak mengendur?",
      "opts": {
        "A": "$2{,}0\\text{ m/s}$",
        "B": "$3{,}2\\text{ m/s}$",
        "C": "$4{,}0\\text{ m/s}$",
        "D": "$8{,}0\\text{ m/s}$"
      },
      "exp": "Di puncak lingkaran, $T + mg = mv^2/r$. Batas tali tidak kendur adalah $T = 0 \\Rightarrow v_{\\min} = \\sqrt{gr} = \\sqrt{10 \\times 1{,}6} = 4{,}0\\text{ m/s}$."
    },
    "en": {
      "q": "A stone whirls in a vertical circle of radius $r = 1.6\\text{ m}$ ($g = 10\\text{ m/s}^2$). What is the minimum speed at the very top so the string stays taut?",
      "opts": {
        "A": "$2{,}0\\text{ m/s}$",
        "B": "$3{,}2\\text{ m/s}$",
        "C": "$4{,}0\\text{ m/s}$",
        "D": "$8{,}0\\text{ m/s}$"
      },
      "exp": "At the top, $T + mg = mv^2/r$. The slack threshold is $T = 0 \\Rightarrow v_{\\min} = \\sqrt{gr} = \\sqrt{16} = 4.0\\text{ m/s}$."
    }
  },
  {
    "qid": "rot-u3",
    "chapter": "rotasi",
    "tier": "sulit",
    "topic": "gravitasi",
    "answer": "A",
    "id": {
      "q": "Kuat medan gravitasi di permukaan Bumi (jari-jari $R$) adalah $g$. Berapakah kuat medan gravitasi pada ketinggian $h = 2R$ di atas permukaan Bumi?",
      "opts": {
        "A": "$\\tfrac19 g$",
        "B": "$\\tfrac14 g$",
        "C": "$\\tfrac13 g$",
        "D": "$\\tfrac12 g$"
      },
      "exp": "Hati-hati jebakan klasik! Jarak dari <em>pusat</em> Bumi adalah $r = R + h = R + 2R = 3R$, bukan $2R$! Jadi $g' = g\\left(\\frac{R}{3R}\\right)^2 = \\tfrac19 g$."
    },
    "en": {
      "q": "Gravitational field strength at Earth’s surface (radius $R$) is $g$. What is the gravitational field strength at altitude $h = 2R$ above Earth’s surface?",
      "opts": {
        "A": "$\\tfrac19 g$",
        "B": "$\\tfrac14 g$",
        "C": "$\\tfrac13 g$",
        "D": "$\\tfrac12 g$"
      },
      "exp": "Watch the classic trap! Distance from Earth’s <em>center</em> is $r = R + h = 3R$, not $2R$! Thus $g' = g(R/3R)^2 = \\tfrac19 g$."
    }
  },
  {
    "qid": "rot-u4",
    "chapter": "rotasi",
    "tier": "sulit",
    "topic": "torsi-inersia",
    "answer": "D",
    "id": {
      "q": "Sebuah kopel terdiri atas dua gaya berlawanan masing-masing $15\\text{ N}$ pada roda setir berdiameter $0{,}40\\text{ m}$. Berapakah resultan gaya dan torsi kopel tersebut?",
      "opts": {
        "A": "$30\\text{ N}$ dan $6{,}0\\text{ N}\\cdot\\text{m}$",
        "B": "$0\\text{ N}$ dan $3{,}0\\text{ N}\\cdot\\text{m}$",
        "C": "$15\\text{ N}$ dan $6{,}0\\text{ N}\\cdot\\text{m}$",
        "D": "$0\\text{ N}$ dan $6{,}0\\text{ N}\\cdot\\text{m}$"
      },
      "exp": "Definisi kopel (9702 §4): dua gaya sama besar berlawanan arah menghasilkan resultan gaya $\\sum F = 0\\text{ N}$, sedangkan torsi kopel $\\tau = F \\cdot d_{\\text{pisah}} = 15 \\times 0{,}40 = 6{,}0\\text{ N}\\cdot\\text{m}$."
    },
    "en": {
      "q": "A couple consists of two opposite $15\\text{ N}$ forces acting on a steering wheel of diameter $0.40\\text{ m}$. What are the net force and torque of the couple?",
      "opts": {
        "A": "$30\\text{ N}$ and $6.0\\text{ N}\\cdot\\text{m}$",
        "B": "$0\\text{ N}$ and $3.0\\text{ N}\\cdot\\text{m}$",
        "C": "$15\\text{ N}$ and $6.0\\text{ N}\\cdot\\text{m}$",
        "D": "$0\\text{ N}$ and $6.0\\text{ N}\\cdot\\text{m}$"
      },
      "exp": "Definition of a couple (9702 §4): equal opposite forces give zero net force ($0\\text{ N}$), while torque $\\tau = F \\cdot d = 15 \\times 0.40 = 6.0\\text{ N}\\cdot\\text{m}$."
    }
  },
  {
    "qid": "rot-o1",
    "chapter": "rotasi",
    "tier": "olimpiade",
    "topic": "torsi-inersia",
    "answer": "C",
    "id": {
      "q": "Sebuah yo-yo berbentuk cakram pejal ($I = \\tfrac12 mR^2$) dililitkan tali di tepi luarnya ($R$), ujung tali dipegang diam, lalu yo-yo dilepas jatuh vertikal. Berapakah percepatan turunnya pusat massa yo-yo?",
      "opts": {
        "A": "$\\tfrac12 g$",
        "B": "$\\tfrac13 g$",
        "C": "$\\tfrac23 g$",
        "D": "$\\tfrac57 g$"
      },
      "exp": "Yo-yo persis seperti silinder menggelinding pada sudut $\\theta = 90^\\circ$! $a = \\frac{g\\sin 90^\\circ}{1 + k} = \\frac{g}{1 + 1/2} = \\tfrac23 g$ (dan tegangan talinya $T = \\tfrac13 mg$)."
    },
    "en": {
      "q": "A yo-yo modeled as a solid disk ($I = \\tfrac12 mR^2$) has string wound around its outer rim ($R$). With the top end held fixed, it falls vertically unwinding without slip. What is its downward acceleration?",
      "opts": {
        "A": "$\\tfrac12 g$",
        "B": "$\\tfrac13 g$",
        "C": "$\\tfrac23 g$",
        "D": "$\\tfrac57 g$"
      },
      "exp": "A yo-yo is identical to a solid cylinder rolling down a $\\theta = 90^\\circ$ incline! $a = \\frac{g}{1 + k} = \\frac{g}{1 + 1/2} = \\tfrac23 g$."
    }
  },
  {
    "qid": "rot-o2",
    "chapter": "rotasi",
    "tier": "olimpiade",
    "topic": "gravitasi",
    "answer": "A",
    "id": {
      "q": "Sebuah satelit mengorbit melingkar dekat planet dengan kelajuan $v_0$. Agar lepas total dari gravitasi planet ke tak hingga ($E = 0$), kelajuannya harus dilipatgandakan oleh faktor berapa?",
      "opts": {
        "A": "$\\sqrt{2}$",
        "B": "$2$",
        "C": "$\\sqrt{3}$",
        "D": "$1{,}5$"
      },
      "exp": "$v_{\\text{orbit}} = \\sqrt{GM/r}$ dan $v_{\\text{lepas}} = \\sqrt{2GM/r} = \\sqrt{2}\\,v_0$ ($\\approx 41{,}4\\%$ lebih cepat dari kelajuan orbit melingkarnya!)."
    },
    "en": {
      "q": "A satellite moves in a circular orbit at speed $v_0$. By what factor must its speed be multiplied to escape the planet’s gravity completely ($E = 0$)?",
      "opts": {
        "A": "$\\sqrt{2}$",
        "B": "$2$",
        "C": "$\\sqrt{3}$",
        "D": "$1{,}5$"
      },
      "exp": "$v_{\\text{orbit}} = \\sqrt{GM/r}$ and $v_{\\text{escape}} = \\sqrt{2GM/r} = \\sqrt{2}\\,v_0$ ($\\approx 41.4\\%$ faster!)."
    }
  },
  {
    "qid": "rot-o3",
    "chapter": "rotasi",
    "tier": "olimpiade",
    "topic": "torsi-inersia",
    "answer": "B",
    "id": {
      "q": "Batang homogen bermassa $m$ dan panjang $L$ ($I_{\\text{cm}} = \\tfrac{1}{12}mL^2$) berengsel licin di salah satu ujungnya, dilepas dari posisi horizontal. Berapakah percepatan linier ujung bebasnya tepat saat dilepas?",
      "opts": {
        "A": "$g$",
        "B": "$\\tfrac32 g$",
        "C": "$\\tfrac34 g$",
        "D": "$2g$"
      },
      "exp": "Paradoks klasik OSN! Momen inersia terhadap ujung $I = \\tfrac13 mL^2$ dan torsi berat $\\tau = mg(L/2) \\Rightarrow \\alpha = \\frac{mgL/2}{mL^2/3} = \\frac{3g}{2L}$. Maka ujung bebasnya jatuh dengan $a_{\\text{ujung}} = \\alpha L = \\mathbf{\\tfrac32 g} &gt; g$ &mdash; lebih cepat dari benda jatuh bebas!"
    },
    "en": {
      "q": "A uniform rod of mass $m$ and length $L$ ($I_{\\text{cm}} = \\tfrac{1}{12}mL^2$) is hinged smoothly at one end and released from horizontal. What is the initial linear acceleration of its free tip?",
      "opts": {
        "A": "$g$",
        "B": "$\\tfrac32 g$",
        "C": "$\\tfrac34 g$",
        "D": "$2g$"
      },
      "exp": "Classic OSN paradox! About the hinge, $I = \\tfrac13 mL^2$ and $\\tau = mg(L/2) \\Rightarrow \\alpha = \\frac{3g}{2L}$, so $a_{\\text{tip}} = \\alpha L = \\mathbf{\\tfrac32 g} > g$ &mdash; faster than free fall!"
    }
  },
  {
    "qid": "rot-o4",
    "chapter": "rotasi",
    "tier": "olimpiade",
    "topic": "gravitasi",
    "answer": "D",
    "id": {
      "q": "Sebuah satelit dalam orbit melingkar terkena sedikit gesekan atmosfer sangat tipis di ketinggian rendah. Apa yang terjadi pada jari-jari orbit $r$ dan kelajuan orbit $v$-nya?",
      "opts": {
        "A": "$r$ mengecil dan $v$ melambat",
        "B": "$r$ membesar dan $v$ melambat",
        "C": "$r$ tetap dan $v$ melambat",
        "D": "$r$ mengecil, tetapi $v$ justru bertambah cepat!"
      },
      "exp": "<strong>Paradoks Satelit!</strong> Gesekan mengurangi energi total $E = -\\frac{GMm}{2r}$ (makin negatif), memaksa $r$ turun ke orbit lebih rendah. Karena $v = \\sqrt{GM/r}$, turunnya $r$ membuat gravitasi mempercepat satelit lebih kuat daripada perlambatan gesekan &mdash; sehingga satelit jatuh makin rendah sekaligus <em>makin ngebut</em>!"
    },
    "en": {
      "q": "A satellite in circular orbit encounters slight drag from Earth’s thin upper atmosphere. What happens to its orbital radius $r$ and orbital speed $v$?",
      "opts": {
        "A": "$r$ shrinks and $v$ slows down",
        "B": "$r$ grows and $v$ slows down",
        "C": "$r$ stays fixed and $v$ slows down",
        "D": "$r$ shrinks, yet $v$ actually speeds up!"
      },
      "exp": "<strong>The Satellite Paradox!</strong> Drag makes total energy $E = -GMm/(2r)$ more negative, shrinking $r$. Because $v = \\sqrt{GM/r}$, dropping to a lower orbit speeds the satellite <em>up</em>!"
    }
  },
  {
    "qid": "rot-tt1",
    "chapter": "rotasi",
    "tier": "teka-teki",
    "topic": "gravitasi",
    "answer": "B",
    "id": {
      "q": "Kamu punya dua telur identik di dapur: satu <strong>rebus matang (padat)</strong> dan satu <strong>mentah (cair)</strong>. Tanpa memecahkannya, keduanya diputar di atas meja lalu disentuh pelan sebentar hingga berhenti, lalu dilepas. Telur mana yang tiba-tiba mulai berputar lagi sendiri?",
      "opts": {
        "A": "Telur rebus karena lebih padat",
        "B": "Telur mentah karena cairan di dalamnya masih berputar membawa momentum sudut",
        "C": "Keduanya diam total",
        "D": "Tergantung arah putaran awal"
      },
      "exp": "Sentuhan singkat hanya menghentikan cangkang luar telur mentah. Kuning dan putih telur cair di dalam masih berputar mempertahankan momentum sudutnya, lalu menyeret cangkang berputar lagi begitu jarimu diangkat!"
    },
    "en": {
      "q": "Two identical eggs sit on the kitchen counter: one <strong>hard-boiled (solid)</strong> and one <strong>raw (liquid)</strong>. You spin both, tap each briefly to stop it, then release. Which egg mysteriously starts spinning again?",
      "opts": {
        "A": "The hard-boiled egg because it is denser",
        "B": "The raw egg because its swirling liquid interior still carries angular momentum",
        "C": "Both stay completely still",
        "D": "Depends on the spin direction"
      },
      "exp": "Your brief tap stops only the raw egg’s outer shell. Inside, the liquid yolk and white keep swirling with angular momentum, dragging the shell back into rotation once you let go!"
    }
  },
  {
    "qid": "rot-tt2",
    "chapter": "rotasi",
    "tier": "teka-teki",
    "topic": "gravitasi",
    "answer": "A",
    "id": {
      "q": "Astronot di Stasiun Luar Angkasa Internasional (ISS, ketinggian $400\\text{ km}$) tampak melayang bebas. Mengapa mereka melayang?",
      "opts": {
        "A": "Gravitasi Bumi di ISS masih ~89% dari di darat; mereka dan ISS terus jatuh bebas bersamaan mengelilingi Bumi",
        "B": "Di ketinggian 400 km gravitasi Bumi sudah nol total",
        "C": "Karena ruang angkasa hampa udara sehingga tidak ada berat",
        "D": "Karena tarikan Bulan meniadakan gravitasi Bumi persis di sana"
      },
      "exp": "Miskonsepsi #1 tentang luar angkasa! Pada $r = 6370 + 400 = 6770\\text{ km}$, $g_{\\text{ISS}} \\approx 8{,}7\\text{ m/s}^2$ (masih $89\\%$!). Mereka melayang karena <strong>jatuh bebas terus-menerus</strong> ($N = 0$) persis seperti orang di lift yang kabelnya putus &mdash; namun kelajuan menyamping $7{,}7\\text{ km/s}$ membuat lintasannya selalu melengkung mengikuti kelengkungan Bumi!"
    },
    "en": {
      "q": "Astronauts aboard the International Space Station (altitude $400\\text{ km}$) float weightlessly. Why do they float?",
      "opts": {
        "A": "Earth’s gravity there is still ~89% of surface strength; they and the ISS are perpetually free-falling around Earth together",
        "B": "Earth’s gravity drops to zero at 400 km altitude",
        "C": "There is no air in space so weight disappears",
        "D": "The Moon’s gravity exactly cancels Earth’s pull there"
      },
      "exp": "Space’s #1 misconception! At $r = 6770\\text{ km}$, $g_{\\text{ISS}} \\approx 8.7\\text{ m/s}^2$ (89%!). They float in continuous <strong>free fall</strong> ($N = 0$) while moving sideways at $7.7\\text{ km/s}$ so their fall curves neatly around Earth!"
    }
  },
  {
    "qid": "rot-tt3",
    "chapter": "rotasi",
    "tier": "teka-teki",
    "topic": "gravitasi",
    "answer": "C",
    "id": {
      "q": "Bayangkan seluruh penduduk Bumi serentak berjalan menuju kutub utara dan kutub selatan. Apa yang terjadi pada panjang satu hari di Bumi (lama satu rotasi Bumi)?",
      "opts": {
        "A": "Hari menjadi sedikit lebih panjang (Bumi melambat)",
        "B": "Tidak berubah sama sekali karena massa Bumi tetap",
        "C": "Hari menjadi sangat sedikit lebih pendek (Bumi berputar lebih cepat)",
        "D": "Bumi berhenti berputar"
      },
      "exp": "Efek penari es skala planet! Mendekati kutub berarti memperkecil jarak $r$ massa terhadap sumbu rotasi Bumi, sehingga $I_{\\text{Bumi}}$ mengecil. Karena $L = I\\omega$ kekal, $\\omega$ naik sangat sedikit dan panjang hari memendek (efek serupa bahkan terukur nyata saat gempa raksasa atau pencairan es kutub!)."
    },
    "en": {
      "q": "Suppose everyone on Earth simultaneously walked to the North and South Poles. What would happen to the length of an Earth day?",
      "opts": {
        "A": "Days would get slightly longer (Earth slows down)",
        "B": "No change at all since Earth’s mass is unchanged",
        "C": "Days would get minutely shorter (Earth spins slightly faster)",
        "D": "Earth would stop spinning"
      },
      "exp": "Planetary ice-skater effect! Moving closer to the spin axis shrinks Earth’s moment of inertia $I$. Because $L = I\\omega$ is conserved, $\\omega$ rises slightly and the day gets infinitesimally shorter!"
    }
  },
  {
    "qid": "flu-m1",
    "chapter": "fluida",
    "tier": "mudah",
    "topic": "hidrostatis",
    "answer": "B",
    "id": {
      "q": "Seorang penyelam berada pada kedalaman $10\\text{ m}$ di bawah permukaan danau air tawar ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$, $P_0 = 1{,}0\\times 10^5\\text{ Pa}$). Berapakah <strong>tekanan mutlak</strong> yang dialami penyelam?",
      "opts": {
        "A": "$1{,}0\\times 10^5\\text{ Pa}$",
        "B": "$2{,}0\\times 10^5\\text{ Pa}$",
        "C": "$1{,}1\\times 10^5\\text{ Pa}$",
        "D": "$1{,}0\\times 10^4\\text{ Pa}$"
      },
      "exp": "Tekanan hidrostatis $P_{\\text{hid}} = \\rho g h = 1000 \\times 10 \\times 10 = 1{,}0\\times 10^5\\text{ Pa}$. Jangan lupa menambahkan tekanan atmosfer $P_0$ untuk tekanan mutlak: $P = 1{,}0\\times 10^5 + 1{,}0\\times 10^5 = \\mathbf{2{,}0\\times 10^5\\text{ Pa}}$!"
    },
    "en": {
      "q": "A diver swims at depth $10\\text{ m}$ below the surface of a freshwater lake ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$, $P_0 = 1.0\\times 10^5\\text{ Pa}$). What is the <strong>absolute pressure</strong> on the diver?",
      "opts": {
        "A": "$1{,}0\\times 10^5\\text{ Pa}$",
        "B": "$2{,}0\\times 10^5\\text{ Pa}$",
        "C": "$1{,}1\\times 10^5\\text{ Pa}$",
        "D": "$1{,}0\\times 10^4\\text{ Pa}$"
      },
      "exp": "Hydrostatic pressure is $P_{\\text{hyd}} = \\rho g h = 1000 \\times 10 \\times 10 = 1.0\\times 10^5\\text{ Pa}$. Add atmospheric pressure $P_0$ for absolute pressure: $P = 1.0\\times 10^5 + 1.0\\times 10^5 = \\mathbf{2.0\\times 10^5\\text{ Pa}}$!"
    }
  },
  {
    "qid": "flu-m2",
    "chapter": "fluida",
    "tier": "mudah",
    "topic": "hidrostatis",
    "answer": "C",
    "id": {
      "q": "Pada dongkrak hidrolik, luas piston kecil $A_1 = 20\\text{ cm}^2$ dan luas piston besar $A_2 = 500\\text{ cm}^2$. Jika gaya $F_1 = 40\\text{ N}$ menekan piston kecil, beban maksimum yang sanggup diangkat piston besar adalah&hellip;",
      "opts": {
        "A": "$250\\text{ N}$",
        "B": "$500\\text{ N}$",
        "C": "$1000\\text{ N}$",
        "D": "$2000\\text{ N}$"
      },
      "exp": "Hukum Pascal: $F_2 = F_1 \\dfrac{A_2}{A_1} = 40 \\times \\dfrac{500}{20} = 40 \\times 25 = \\mathbf{1000\\text{ N}}$ (satuan $\\text{cm}^2$ langsung saling mencoret!)."
    },
    "en": {
      "q": "In a hydraulic lift, the small piston has area $A_1 = 20\\text{ cm}^2$ and the large piston has area $A_2 = 500\\text{ cm}^2$. If $F_1 = 40\\text{ N}$ pushes the small piston, what maximum load can the large piston lift?",
      "opts": {
        "A": "$250\\text{ N}$",
        "B": "$500\\text{ N}$",
        "C": "$1000\\text{ N}$",
        "D": "$2000\\text{ N}$"
      },
      "exp": "Pascal’s law: $F_2 = F_1 \\dfrac{A_2}{A_1} = 40 \\times \\dfrac{500}{20} = 40 \\times 25 = \\mathbf{1000\\text{ N}}$ ($\\text{cm}^2$ cancels cleanly!)."
    }
  },
  {
    "qid": "flu-m3",
    "chapter": "fluida",
    "tier": "mudah",
    "topic": "archimedes",
    "answer": "A",
    "id": {
      "q": "Sebuah batu bervolume $2{,}0\\times 10^{-3}\\text{ m}^3$ dicelupkan seluruhnya ke dalam air ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). Berapakah besar gaya apung (<em>upthrust</em>) yang bekerja pada batu?",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$2\\text{ N}$",
        "C": "$200\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "Hukum Archimedes: $F_A = \\rho_f g V_{\\text{tercelup}} = 1000 \\times 10 \\times 2{,}0\\times 10^{-3} = \\mathbf{20\\text{ N}}$."
    },
    "en": {
      "q": "A stone of volume $2.0\\times 10^{-3}\\text{ m}^3$ is fully submerged in water ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$). What is the upthrust acting on the stone?",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$2\\text{ N}$",
        "C": "$200\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "Archimedes’ principle: $F_A = \\rho_f g V_{\\text{sub}} = 1000 \\times 10 \\times 2.0\\times 10^{-3} = \\mathbf{20\\text{ N}}$."
    }
  },
  {
    "qid": "flu-m4",
    "chapter": "fluida",
    "tier": "mudah",
    "topic": "bernoulli",
    "answer": "D",
    "id": {
      "q": "Air mengalir melalui pipa berpenampang $A_1 = 6\\text{ cm}^2$ dengan kelajuan $v_1 = 2\\text{ m/s}$, lalu masuk ke pipa lebih sempit $A_2 = 2\\text{ cm}^2$. Berapakah kelajuan air $v_2$ di pipa sempit?",
      "opts": {
        "A": "$0{,}67\\text{ m/s}$",
        "B": "$3\\text{ m/s}$",
        "C": "$4\\text{ m/s}$",
        "D": "$6\\text{ m/s}$"
      },
      "exp": "Persamaan kontinuitas: $A_1 v_1 = A_2 v_2 \\Rightarrow v_2 = \\dfrac{6 \\times 2}{2} = \\mathbf{6\\text{ m/s}}$."
    },
    "en": {
      "q": "Water flows through a pipe of cross-sectional area $A_1 = 6\\text{ cm}^2$ at speed $v_1 = 2\\text{ m/s}$ into a narrower section of area $A_2 = 2\\text{ cm}^2$. What is the speed $v_2$ in the narrow section?",
      "opts": {
        "A": "$0{,}67\\text{ m/s}$",
        "B": "$3\\text{ m/s}$",
        "C": "$4\\text{ m/s}$",
        "D": "$6\\text{ m/s}$"
      },
      "exp": "Continuity equation: $A_1 v_1 = A_2 v_2 \\Rightarrow v_2 = \\dfrac{6 \\times 2}{2} = \\mathbf{6\\text{ m/s}}$."
    }
  },
  {
    "qid": "flu-s1",
    "chapter": "fluida",
    "tier": "sedang",
    "topic": "hidrostatis",
    "answer": "C",
    "id": {
      "q": "Pada sebuah pipa-U berisi air ($\\rho_{\\text{air}} = 1000\\text{ kg/m}^3$), kaki kiri dituangi minyak setinggi $h_1 = 10\\text{ cm}$. Jika kolom air di kaki kanan yang setinggi bidang batas adalah $h_2 = 8\\text{ cm}$, berapakah massa jenis minyak?",
      "opts": {
        "A": "$1250\\text{ kg/m}^3$",
        "B": "$900\\text{ kg/m}^3$",
        "C": "$800\\text{ kg/m}^3$",
        "D": "$750\\text{ kg/m}^3$"
      },
      "exp": "Kesetimbangan tekanan pada garis batas horizontal: $\\rho_1 h_1 = \\rho_2 h_2 \\Rightarrow \\rho_{\\text{minyak}}(10) = 1000(8) \\Rightarrow \\rho_{\\text{minyak}} = \\mathbf{800\\text{ kg/m}^3}$."
    },
    "en": {
      "q": "In a U-tube containing water ($\\rho_{\\text{water}} = 1000\\text{ kg/m}^3$), a column of oil $h_1 = 10\\text{ cm}$ tall is poured into the left arm. If the water column above the interface level in the right arm is $h_2 = 8\\text{ cm}$, what is the oil’s density?",
      "opts": {
        "A": "$1250\\text{ kg/m}^3$",
        "B": "$900\\text{ kg/m}^3$",
        "C": "$800\\text{ kg/m}^3$",
        "D": "$750\\text{ kg/m}^3$"
      },
      "exp": "Equal pressure along the horizontal interface gives $\\rho_1 h_1 = \\rho_2 h_2 \\Rightarrow \\rho_{\\text{oil}}(10) = 1000(8) \\Rightarrow \\rho_{\\text{oil}} = \\mathbf{800\\text{ kg/m}^3}$."
    }
  },
  {
    "qid": "flu-s2",
    "chapter": "fluida",
    "tier": "sedang",
    "topic": "archimedes",
    "answer": "A",
    "id": {
      "q": "Sebuah patung logam ditimbang di udara menunjukkan berat $50\\text{ N}$, tetapi saat dicelupkan seluruhnya ke dalam air ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) neraca pegas hanya membaca $40\\text{ N}$. Berapakah massa jenis logam tersebut?",
      "opts": {
        "A": "$5000\\text{ kg/m}^3$",
        "B": "$4000\\text{ kg/m}^3$",
        "C": "$2500\\text{ kg/m}^3$",
        "D": "$1250\\text{ kg/m}^3$"
      },
      "exp": "Trik mahkota Raja Hiero! Gaya apung $F_A = 50 - 40 = 10\\text{ N}$. Karena $\\dfrac{W}{F_A} = \\dfrac{\\rho_b g V}{\\rho_f g V} = \\dfrac{\\rho_b}{\\rho_f}$, langsung didapat $\\rho_b = \\dfrac{50}{10} \\times 1000 = \\mathbf{5000\\text{ kg/m}^3}$!"
    },
    "en": {
      "q": "A metal statue weighs $50\\text{ N}$ in air, but when fully submerged in water ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) a spring scale reads only $40\\text{ N}$. What is the metal’s density?",
      "opts": {
        "A": "$5000\\text{ kg/m}^3$",
        "B": "$4000\\text{ kg/m}^3$",
        "C": "$2500\\text{ kg/m}^3$",
        "D": "$1250\\text{ kg/m}^3$"
      },
      "exp": "King Hiero’s crown trick! Upthrust $F_A = 50 - 40 = 10\\text{ N}$. Since $\\dfrac{W}{F_A} = \\dfrac{\\rho_b}{\\rho_f}$, immediately $\\rho_b = \\dfrac{50}{10} \\times 1000 = \\mathbf{5000\\text{ kg/m}^3}$!"
    }
  },
  {
    "qid": "flu-s3",
    "chapter": "fluida",
    "tier": "sedang",
    "topic": "archimedes",
    "answer": "D",
    "id": {
      "q": "Sebuah balok kayu bermassa jenis $\\rho_{\\text{kayu}} = 750\\text{ kg/m}^3$ terapung di kolam air tawar ($\\rho_{\\text{air}} = 1000\\text{ kg/m}^3$). Berapa persen volume balok yang <strong>muncul di atas</strong> permukaan air?",
      "opts": {
        "A": "$75\\%$",
        "B": "$50\\%$",
        "C": "$33\\%$",
        "D": "$25\\%$"
      },
      "exp": "Hati-hati baca soal! Bagian <em>tercelup</em> $= \\rho_b/\\rho_f = 750/1000 = 75\\%$. Jadi bagian yang <strong>muncul di atas air</strong> adalah $100\\% - 75\\% = \\mathbf{25\\%}$!"
    },
    "en": {
      "q": "A wooden block of density $\\rho_{\\text{wood}} = 750\\text{ kg/m}^3$ floats in fresh water ($\\rho_{\\text{water}} = 1000\\text{ kg/m}^3$). What percentage of the block’s volume stays <strong>above</strong> the water surface?",
      "opts": {
        "A": "$75\\%$",
        "B": "$50\\%$",
        "C": "$33\\%$",
        "D": "$25\\%$"
      },
      "exp": "Read carefully! The <em>submerged</em> fraction is $\\rho_b/\\rho_f = 750/1000 = 75\\%$, leaving $100\\% - 75\\% = \\mathbf{25\\%}$ <strong>above</strong> the surface!"
    }
  },
  {
    "qid": "flu-s4",
    "chapter": "fluida",
    "tier": "sedang",
    "topic": "bernoulli",
    "answer": "B",
    "id": {
      "q": "Sebuah tangki air sangat lebar terbuka di atasnya memiliki lubang bocor kecil pada kedalaman $h = 5\\text{ m}$ di bawah permukaan air ($g = 10\\text{ m/s}^2$). Berapakah kelajuan semburan air keluar lubang (Teorema Torricelli)?",
      "opts": {
        "A": "$5\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$50\\text{ m/s}$",
        "D": "$100\\text{ m/s}$"
      },
      "exp": "Teorema Torricelli (kasus khusus Bernoulli dengan $P_1 = P_2 = P_0$ dan $v_1 \\approx 0$): $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5} = \\sqrt{100} = \\mathbf{10\\text{ m/s}}$ (sama persis seperti kelajuan jatuh bebas dari ketinggian $h$!)."
    },
    "en": {
      "q": "A very wide open water tank springs a small leak at depth $h = 5\\text{ m}$ below the water surface ($g = 10\\text{ m/s}^2$). What is the exit speed of the water jet (Torricelli’s Theorem)?",
      "opts": {
        "A": "$5\\text{ m/s}$",
        "B": "$10\\text{ m/s}$",
        "C": "$50\\text{ m/s}$",
        "D": "$100\\text{ m/s}$"
      },
      "exp": "Torricelli’s Theorem (Bernoulli with $P_1 = P_2 = P_0$ and $v_1 \\approx 0$): $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5} = \\mathbf{10\\text{ m/s}}$ (identical to free fall from height $h$!)."
    }
  },
  {
    "qid": "flu-x1",
    "chapter": "fluida",
    "tier": "sulit",
    "topic": "hidrostatis",
    "answer": "C",
    "id": {
      "q": "Piston hidrolik berbentuk silinder memiliki jari-jari kecil $r_1 = 4\\text{ cm}$ dan jari-jari besar $r_2 = 12\\text{ cm}$. Berapa gaya minimum $F_1$ yang diperlukan untuk mengangkat mobil seberat $9000\\text{ N}$?",
      "opts": {
        "A": "$3000\\text{ N}$",
        "B": "$1500\\text{ N}$",
        "C": "$1000\\text{ N}$",
        "D": "$450\\text{ N}$"
      },
      "exp": "Luas lingkaran sebanding kuadrat jari-jari ($A = \\pi r^2$)! Karena $r_2/r_1 = 12/4 = 3$, maka $A_2/A_1 = 3^2 = 9$, sehingga $F_1 = 9000 / 9 = \\mathbf{1000\\text{ N}}$!"
    },
    "en": {
      "q": "A cylindrical hydraulic lift has a small piston of radius $r_1 = 4\\text{ cm}$ and a large piston of radius $r_2 = 12\\text{ cm}$. What minimum force $F_1$ is needed to lift a $9000\\text{ N}$ car?",
      "opts": {
        "A": "$3000\\text{ N}$",
        "B": "$1500\\text{ N}$",
        "C": "$1000\\text{ N}$",
        "D": "$450\\text{ N}$"
      },
      "exp": "Circular area scales with radius squared ($A = \\pi r^2$)! Since $r_2/r_1 = 3$, area ratio is $3^2 = 9$, giving $F_1 = 9000 / 9 = \\mathbf{1000\\text{ N}}$!"
    }
  },
  {
    "qid": "flu-x2",
    "chapter": "fluida",
    "tier": "sulit",
    "topic": "bernoulli",
    "answer": "A",
    "id": {
      "q": "Air ($\\rho = 1000\\text{ kg/m}^3$) mengalir dalam pipa mendatar dari bagian bertekanan $P_1 = 120\\text{ kPa}$ dan kelajuan $v_1 = 2\\text{ m/s}$ menuju penyempitan dengan kelajuan $v_2 = 6\\text{ m/s}$. Berapakah tekanan $P_2$ di bagian sempit?",
      "opts": {
        "A": "$104\\text{ kPa}$",
        "B": "$136\\text{ kPa}$",
        "C": "$112\\text{ kPa}$",
        "D": "$88\\text{ kPa}$"
      },
      "exp": "Bernoulli mendatar: $P_2 = P_1 - \\tfrac12\\rho(v_2^2 - v_1^2) = 120\\,000 - 500(36 - 4) = 120\\,000 - 16\\,000 = \\mathbf{104\\text{ kPa}}$."
    },
    "en": {
      "q": "Water ($\\rho = 1000\\text{ kg/m}^3$) flows through a horizontal pipe from a wide section at $P_1 = 120\\text{ kPa}$, $v_1 = 2\\text{ m/s}$ into a constriction at $v_2 = 6\\text{ m/s}$. What is the pressure $P_2$ inside the constriction?",
      "opts": {
        "A": "$104\\text{ kPa}$",
        "B": "$136\\text{ kPa}$",
        "C": "$112\\text{ kPa}$",
        "D": "$88\\text{ kPa}$"
      },
      "exp": "Horizontal Bernoulli: $P_2 = P_1 - \\tfrac12\\rho(v_2^2 - v_1^2) = 120\\,000 - 500(36 - 4) = 120\\,000 - 16\\,000 = \\mathbf{104\\text{ kPa}}$."
    }
  },
  {
    "qid": "flu-x3",
    "chapter": "fluida",
    "tier": "sulit",
    "topic": "bernoulli",
    "answer": "B",
    "id": {
      "q": "Tangki air terbuka setinggi $H = 4\\text{ m}$ diletakkan di atas lantai datar. Di kedalaman berapakah $h$ di bawah permukaan air sebuah lubang kecil harus dibuat agar jarak pancaran mendatar $x$ di lantai <strong>maksimum</strong>, dan berapa nilai $x_{\\text{maks}}$?",
      "opts": {
        "A": "$h = 1\\text{ m}$, $x_{\\text{maks}} = 2\\text{ m}$",
        "B": "$h = 2\\text{ m}$, $x_{\\text{maks}} = 4\\text{ m}$",
        "C": "$h = 3\\text{ m}$, $x_{\\text{maks}} = 3\\text{ m}$",
        "D": "$h = 2\\text{ m}$, $x_{\\text{maks}} = 2\\text{ m}$"
      },
      "exp": "Kelajuan pancaran $v = \\sqrt{2gh}$ dan waktu jatuh dari ketinggian $(H-h)$ adalah $t = \\sqrt{2(H-h)/g}$. Maka $x = vt = 2\\sqrt{h(H-h)}$. Hasil kali $h(H-h)$ maksimum tepat di tengah $h = H/2 = \\mathbf{2\\text{ m}}$, menghasilkan $x_{\\text{maks}} = H = \\mathbf{4\\text{ m}}$!"
    },
    "en": {
      "q": "An open tank filled to height $H = 4\\text{ m}$ sits on a flat floor. At what depth $h$ below the water surface should a small hole be punched for the horizontal jet range $x$ to be <strong>maximum</strong>, and what is $x_{\\max}$?",
      "opts": {
        "A": "$h = 1\\text{ m}$, $x_{\\max} = 2\\text{ m}$",
        "B": "$h = 2\\text{ m}$, $x_{\\max} = 4\\text{ m}$",
        "C": "$h = 3\\text{ m}$, $x_{\\max} = 3\\text{ m}$",
        "D": "$h = 2\\text{ m}$, $x_{\\max} = 2\\text{ m}$"
      },
      "exp": "Jet speed $v = \\sqrt{2gh}$ and drop time from $(H-h)$ is $t = \\sqrt{2(H-h)/g}$, giving $x = 2\\sqrt{h(H-h)}$. This peaks right at mid-depth $h = H/2 = \\mathbf{2\\text{ m}}$, with $x_{\\max} = H = \\mathbf{4\\text{ m}}$!"
    }
  },
  {
    "qid": "flu-x4",
    "chapter": "fluida",
    "tier": "sulit",
    "topic": "bernoulli",
    "answer": "D",
    "id": {
      "q": "Sayap pesawat seluas $A = 40\\text{ m}^2$ dilalui udara ($\\rho = 1{,}2\\text{ kg/m}^3$) dengan kelajuan $v_{\\text{atas}} = 100\\text{ m/s}$ di sisi atas dan $v_{\\text{bawah}} = 80\\text{ m/s}$ di sisi bawah. Berapakah gaya angkat neto sayap tersebut?",
      "opts": {
        "A": "$48{,}0\\text{ kN}$",
        "B": "$172{,}8\\text{ kN}$",
        "C": "$9{,}6\\text{ kN}$",
        "D": "$86{,}4\\text{ kN}$"
      },
      "exp": "$F_{\\text{angkat}} = \\Delta P \\cdot A = \\tfrac12\\rho(v_{\\text{atas}}^2 - v_{\\text{bawah}}^2)A = 0{,}5(1{,}2)(10\\,000 - 6400)(40) = 0{,}6 \\times 3600 \\times 40 = \\mathbf{86\\,400\\text{ N} = 86{,}4\\text{ kN}}$!"
    },
    "en": {
      "q": "Air ($\\rho = 1.2\\text{ kg/m}^3$) streams past an aircraft wing of area $A = 40\\text{ m}^2$ at $v_{\\text{top}} = 100\\text{ m/s}$ above and $v_{\\text{bottom}} = 80\\text{ m/s}$ below. What is the net aerodynamic lift force?",
      "opts": {
        "A": "$48{,}0\\text{ kN}$",
        "B": "$172{,}8\\text{ kN}$",
        "C": "$9{,}6\\text{ kN}$",
        "D": "$86{,}4\\text{ kN}$"
      },
      "exp": "$F_{\\text{lift}} = \\Delta P \\cdot A = \\tfrac12\\rho(v_{\\text{top}}^2 - v_{\\text{bottom}}^2)A = 0.5(1.2)(10\\,000 - 6400)(40) = \\mathbf{86.4\\text{ kN}}$!"
    }
  },
  {
    "qid": "flu-o1",
    "chapter": "fluida",
    "tier": "olimpiade",
    "topic": "hidrostatis",
    "answer": "B",
    "id": {
      "q": "Sebuah tangki terbuka berisi air dipercepat mendatar ke kanan dengan percepatan konstan $a = g/\\sqrt{3}$. Berapakah sudut kemiringan permukaan air terhadap bidang datar?",
      "opts": {
        "A": "$60^\\circ$",
        "B": "$30^\\circ$",
        "C": "$45^\\circ$",
        "D": "$15^\\circ$"
      },
      "exp": "Dalam kerangka tangki, gravitasi efektif miring ke belakang bawah dengan $\\tan\\theta = \\dfrac{a}{g} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\theta = \\mathbf{30^\\circ}$ (sisi belakang tangki naik lebih tinggi!)."
    },
    "en": {
      "q": "An open water tank accelerates horizontally to the right at constant acceleration $a = g/\\sqrt{3}$. What angle does the tilted water surface make with the horizontal?",
      "opts": {
        "A": "$60^\\circ$",
        "B": "$30^\\circ$",
        "C": "$45^\\circ$",
        "D": "$15^\\circ$"
      },
      "exp": "In the tank’s frame, effective gravity tilts backward with $\\tan\\theta = a/g = 1/\\sqrt{3} \\Rightarrow \\theta = \\mathbf{30^\\circ}$!"
    }
  },
  {
    "qid": "flu-o2",
    "chapter": "fluida",
    "tier": "olimpiade",
    "topic": "archimedes",
    "answer": "C",
    "id": {
      "q": "Sebuah kubus pejal berada setimbang tepat di bidang batas minyak ($\\rho_1 = 800\\text{ kg/m}^3$) di atas dan air ($\\rho_2 = 1000\\text{ kg/m}^3$) di bawah, sehingga $60\\%$ volumenya tercelup dalam air dan $40\\%$ dalam minyak. Berapakah massa jenis kubus?",
      "opts": {
        "A": "$880\\text{ kg/m}^3$",
        "B": "$900\\text{ kg/m}^3$",
        "C": "$920\\text{ kg/m}^3$",
        "D": "$960\\text{ kg/m}^3$"
      },
      "exp": "Kesetimbangan dua gaya apung: $\\rho_b V g = \\rho_1 (0{,}4V)g + \\rho_2 (0{,}6V)g \\Rightarrow \\rho_b = 0{,}4(800) + 0{,}6(1000) = 320 + 600 = \\mathbf{920\\text{ kg/m}^3}$!"
    },
    "en": {
      "q": "A solid cube floats in equilibrium straddling the boundary between oil ($\\rho_1 = 800\\text{ kg/m}^3$) on top and water ($\\rho_2 = 1000\\text{ kg/m}^3$) below, with $60\\%$ of its volume in water and $40\\%$ in oil. What is the cube’s density?",
      "opts": {
        "A": "$880\\text{ kg/m}^3$",
        "B": "$900\\text{ kg/m}^3$",
        "C": "$920\\text{ kg/m}^3$",
        "D": "$960\\text{ kg/m}^3$"
      },
      "exp": "Balance weight against both upthrusts: $\\rho_b = 0.4(800) + 0.6(1000) = 320 + 600 = \\mathbf{920\\text{ kg/m}^3}$!"
    }
  },
  {
    "qid": "flu-o3",
    "chapter": "fluida",
    "tier": "olimpiade",
    "topic": "hidrostatis",
    "answer": "A",
    "id": {
      "q": "Sebuah bendungan vertikal selebar $L = 20\\text{ m}$ menahan waduk air ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) setinggi $H = 10\\text{ m}$. Berapakah <strong>gaya hidrostatis horizontal total</strong> yang mendorong dinding bendungan?",
      "opts": {
        "A": "$10\\text{ MN}$",
        "B": "$20\\text{ MN}$",
        "C": "$5\\text{ MN}$",
        "D": "$2\\text{ MN}$"
      },
      "exp": "Tekanan naik linear dari $0$ ke $\\rho g H$, sehingga tekanan rata-rata $\\bar{P} = \\tfrac12\\rho g H$. Maka $F = \\bar{P}\\cdot(HL) = \\tfrac12\\rho g H^2 L = 0{,}5(1000)(10)(100)(20) = 1{,}0\\times 10^7\\text{ N} = \\mathbf{10\\text{ MN}}$!"
    },
    "en": {
      "q": "A vertical dam wall of width $L = 20\\text{ m}$ holds back a freshwater reservoir ($\\rho = 1000\\text{ kg/m}^3$, $g = 10\\text{ m/s}^2$) of depth $H = 10\\text{ m}$. What is the <strong>total horizontal hydrostatic force</strong> on the dam?",
      "opts": {
        "A": "$10\\text{ MN}$",
        "B": "$20\\text{ MN}$",
        "C": "$5\\text{ MN}$",
        "D": "$2\\text{ MN}$"
      },
      "exp": "Pressure rises linearly from $0$ to $\\rho g H$, so average pressure is $\\bar{P} = \\tfrac12\\rho g H$. Total force $F = \\tfrac12\\rho g H^2 L = 0.5(1000)(10)(100)(20) = \\mathbf{10\\text{ MN}}$!"
    }
  },
  {
    "qid": "flu-o4",
    "chapter": "fluida",
    "tier": "olimpiade",
    "topic": "hidrostatis",
    "answer": "D",
    "id": {
      "q": "Sebuah silinder berisi air berjari-jari $R = 0{,}20\\text{ m}$ diputar pada sumbu vertikalnya dengan kecepatan sudut $\\omega = 10\\text{ rad/s}$ ($g = 10\\text{ m/s}^2$). Berapakah selisih ketinggian air antara dinding tepi dan pusat silinder?",
      "opts": {
        "A": "$0{,}40\\text{ m}$",
        "B": "$0{,}10\\text{ m}$",
        "C": "$0{,}05\\text{ m}$",
        "D": "$0{,}20\\text{ m}$"
      },
      "exp": "Profil paraboloida fluida berputar memenuhi $y(r) = \\dfrac{\\omega^2 r^2}{2g}$. Pada tepi $r = R$: $\\Delta h = \\dfrac{10^2 \\times (0{,}20)^2}{2 \\times 10} = \\dfrac{4}{20} = \\mathbf{0{,}20\\text{ m}}$!"
    },
    "en": {
      "q": "A cylindrical bucket of radius $R = 0.20\\text{ m}$ filled with water spins about its vertical axis at $\\omega = 10\\text{ rad/s}$ ($g = 10\\text{ m/s}^2$). What is the height difference between the water at the outer wall and at the center?",
      "opts": {
        "A": "$0{,}40\\text{ m}$",
        "B": "$0{,}10\\text{ m}$",
        "C": "$0{,}05\\text{ m}$",
        "D": "$0{,}20\\text{ m}$"
      },
      "exp": "The spinning free surface forms a paraboloid $y(r) = \\dfrac{\\omega^2 r^2}{2g}$. At $r = R$: $\\Delta h = \\dfrac{10^2 (0.20)^2}{2(10)} = \\mathbf{0.20\\text{ m}}$!"
    }
  },
  {
    "qid": "flu-tt1",
    "chapter": "fluida",
    "tier": "teka-teki",
    "topic": "archimedes",
    "answer": "B",
    "id": {
      "q": "Segelas air tawar diisi hingga tepat penuh ke bibir gelas dengan sebutir es batu murni terapung di atasnya (sebagian es menonjol di atas bibir gelas). Saat seluruh es mencair, apakah air akan meluap?",
      "opts": {
        "A": "Ya, meluap karena es tadinya menonjol keluar",
        "B": "Tidak! Tinggi permukaan air tetap sama persis sampai ke bibir gelas",
        "C": "Permukaan air justru turun drastis",
        "D": "Tergantung suhu ruangannya"
      },
      "exp": "Saat terapung, es mendesak air yang beratnya sama dengan berat es itu sendiri ($V_{\\text{desak}} = m_{\\text{es}}/\\rho_{\\text{air}}$). Ketika mencair, massa es berubah menjadi air dengan volume persis $V_{\\text{leleh}} = m_{\\text{es}}/\\rho_{\\text{air}}$ &mdash; pas mengisi lubang bekas celupannya tanpa meluap setetes pun!"
    },
    "en": {
      "q": "A glass of fresh water is filled right to the brim with a pure ice cube floating inside (part of the ice sticks up above the rim). When all the ice melts, will the water overflow?",
      "opts": {
        "A": "Yes, it overflows because the ice stuck above the rim",
        "B": "No! The water level stays right at the exact same brim level",
        "C": "The water level drops sharply",
        "D": "It depends on room temperature"
      },
      "exp": "While floating, the ice displaces a volume of water equal to its own weight ($V_{\\text{disp}} = m_{\\text{ice}}/\\rho_{\\text{water}}$). When melted, that exact mass turns into water of volume $V_{\\text{melt}} = m_{\\text{ice}}/\\rho_{\\text{water}}$ &mdash; filling the submerged cavity with zero overflow!"
    }
  },
  {
    "qid": "flu-tt2",
    "chapter": "fluida",
    "tier": "teka-teki",
    "topic": "archimedes",
    "answer": "C",
    "id": {
      "q": "<strong>Teka-Teki Perahu &amp; Jangkar:</strong> Kamu mendayung perahu di kolam renang kecil sambil membawa sebuah batu granit berat di dalam perahu. Jika batu itu kamu lempar ke air hingga tenggelam ke dasar kolam, apa yang terjadi pada tinggi permukaan air kolam?",
      "opts": {
        "A": "Naik, karena batu masuk ke dalam air",
        "B": "Tetap sama persis",
        "C": "TURUN! Di dalam perahu batu mendesak air lebih banyak daripada saat tenggelam",
        "D": "Naik lalu turun lagi"
      },
      "exp": "Paradoks legendaris George Gamow! Saat berada di dalam perahu (terapung), batu mendesak air seberat massanya: $V_1 = m/\\rho_{\\text{air}}$. Saat tenggelam di dasar, batu hanya mendesak air sebesar volumenya sendiri: $V_2 = m/\\rho_{\\text{batu}}$. Karena $\\rho_{\\text{batu}} &gt; \\rho_{\\text{air}}$, maka $V_2 &lt; V_1$ &mdash; permukaan kolam <strong>TURUN</strong>!"
    },
    "en": {
      "q": "<strong>The Boat &amp; Anchor Puzzle:</strong> You row a boat in a small swimming pool carrying a heavy granite boulder aboard. If you toss the boulder overboard and it sinks to the pool bottom, what happens to the pool’s water level?",
      "opts": {
        "A": "It rises because the boulder enters the water",
        "B": "It stays completely unchanged",
        "C": "It DROPS! Inside the boat the boulder displaced more water than when sunk",
        "D": "It rises then drops back"
      },
      "exp": "George Gamow’s famous puzzle! Floating in the boat, the boulder displaces its <em>weight</em> in water ($V_1 = m/\\rho_{\\text{water}}$). Sunk on the bottom, it displaces only its own <em>volume</em> ($V_2 = m/\\rho_{\\text{rock}}$). Since $\\rho_{\\text{rock}} > \\rho_{\\text{water}}$, $V_2 < V_1$ &mdash; the pool level <strong>DROPS</strong>!"
    }
  },
  {
    "qid": "flu-tt3",
    "chapter": "fluida",
    "tier": "teka-teki",
    "topic": "bernoulli",
    "answer": "A",
    "id": {
      "q": "Pegang dua lembar kertas HVS sejajar berjarak $3\\text{ cm}$ di depan mulutmu, lalu tiup udara kencang lurus tepat di <em>celah di antara keduanya</em>. Apa yang terjadi pada kedua kertas?",
      "opts": {
        "A": "Keduanya justru saling MENDEKAT menempel karena tekanan udara di celah turun!",
        "B": "Keduanya terdorong saling menjauh lebar",
        "C": "Keduanya diam tidak terpengaruh",
        "D": "Hanya kertas kanan yang bergerak"
      },
      "exp": "Demonstrasi Asas Bernoulli paling mudah di rumah! Aliran udara kencang di antara kedua kertas menurunkan tekanan statis di celah, sehingga tekanan atmosfer yang lebih besar di sisi luar langsung mendorong kedua kertas saling merapat (alasan sama mengapa dua kapal laut dilarang berlayar terlalu dekat sejajar!)."
    },
    "en": {
      "q": "Hold two parallel sheets of paper $3\\text{ cm}$ apart in front of your mouth and blow briskly straight into the <em>gap between them</em>. What happens to the two sheets?",
      "opts": {
        "A": "They pull CLOSER together because fast air lowers pressure in the gap!",
        "B": "They get blown wide apart",
        "C": "They stay motionless",
        "D": "Only the right sheet moves"
      },
      "exp": "The simplest at-home Bernoulli demo! Fast-moving air between the sheets lowers static pressure inside the gap, so higher outside atmospheric pressure pushes both sheets together (the same reason ships avoid sailing too close side by side!)."
    }
  },
  {
    "qid": "try-1",
    "chapter": "fundamental",
    "tier": "sedang",
    "topic": "ukur",
    "answer": "B",
    "tryoutOnly": true,
    "id": {
      "q": "Pada pembacaan jangka sorong ($\\text{NST} = 0{,}01\\text{ cm}$), angka $0$ skala nonius berada tepat di antara $3{,}4\\text{ cm}$ dan $3{,}5\\text{ cm}$ pada skala utama, sedangkan garis nonius ke-$7$ berimpit lurus dengan salah satu garis skala utama. Penulisan hasil pengukuran lengkap dengan ketidakpastiannya adalah&hellip;",
      "opts": {
        "A": "$(3{,}47 \\pm 0{,}01)\\text{ cm}$",
        "B": "$(3{,}470 \\pm 0{,}005)\\text{ cm}$",
        "C": "$(3{,}407 \\pm 0{,}005)\\text{ cm}$",
        "D": "$(3{,}570 \\pm 0{,}005)\\text{ cm}$"
      },
      "exp": "Skala Utama (SU) di kiri nol nonius $= 3{,}4\\text{ cm}$. Skala Nonius (SN) $= 7 \\times 0{,}01 = 0{,}07\\text{ cm}$. Total bacaan $= 3{,}47\\text{ cm}$. Ketidakpastian tunggal $= \\tfrac12 \\text{NST} = 0{,}005\\text{ cm}$ (3 angka di belakang koma), sehingga nilai pusat disamakan desimalnya menjadi $(3{,}470 \\pm 0{,}005)\\text{ cm}$."
    },
    "en": {
      "q": "On a Vernier caliper ($\\text{resolution} = 0.01\\text{ cm}$), the Vernier zero sits between $3.4\\text{ cm}$ and $3.5\\text{ cm}$ on the main scale, while the $7\\text{th}$ Vernier line aligns cleanly with a main-scale mark. The complete reading with its single-measurement uncertainty is&hellip;",
      "opts": {
        "A": "$(3.47 \\pm 0.01)\\text{ cm}$",
        "B": "$(3.470 \\pm 0.005)\\text{ cm}$",
        "C": "$(3.407 \\pm 0.005)\\text{ cm}$",
        "D": "$(3.570 \\pm 0.005)\\text{ cm}$"
      },
      "exp": "Main scale left of Vernier zero $= 3.4\\text{ cm}$; Vernier scale $= 7 \\times 0.01 = 0.07\\text{ cm} \\implies 3.47\\text{ cm}$. Half-division uncertainty $= 0.005\\text{ cm}$ (3 decimal places), so match decimal precision: $(3.470 \\pm 0.005)\\text{ cm}$."
    }
  },
  {
    "qid": "try-2",
    "chapter": "fundamental",
    "tier": "sedang",
    "topic": "ukur",
    "answer": "C",
    "tryoutOnly": true,
    "id": {
      "q": "Sebuah mikrometer sekrup ($\\text{NST} = 0{,}01\\text{ mm}$) dipakai mengukur tebal koin. Pada selubung utama terlihat garis atas $4\\text{ mm}$ dan satu garis bawah $0{,}5\\text{ mm}$ sesudahnya, sementara garis skala putar ke-$28$ sejajar garis horizontal. Jika mikrometer memiliki <em>zero error</em> $+0{,}03\\text{ mm}$, tebal koin yang sebenarnya adalah&hellip;",
      "opts": {
        "A": "$4{,}25\\text{ mm}$",
        "B": "$4{,}81\\text{ mm}$",
        "C": "$4{,}75\\text{ mm}$",
        "D": "$4{,}78\\text{ mm}$"
      },
      "exp": "Bacaan skala $= 4{,}5\\text{ mm} + 28(0{,}01\\text{ mm}) = 4{,}78\\text{ mm}$. Karena ada galat nol sistematis $x_0 = +0{,}03\\text{ mm}$, nilai sebenarnya adalah $x = x_{\\text{terbaca}} - x_0 = 4{,}78 - 0{,}03 = 4{,}75\\text{ mm}$."
    },
    "en": {
      "q": "A micrometer screw gauge ($0.01\\text{ mm}$ resolution) measures a coin’s thickness. The sleeve shows the $4\\text{ mm}$ upper mark plus the $0.5\\text{ mm}$ lower mark past it, while thimble division $28$ aligns with the datum line. If the gauge has a $+0.03\\text{ mm}$ <em>zero error</em>, the true thickness is&hellip;",
      "opts": {
        "A": "$4.25\\text{ mm}$",
        "B": "$4.81\\text{ mm}$",
        "C": "$4.75\\text{ mm}$",
        "D": "$4.78\\text{ mm}$"
      },
      "exp": "Raw reading $= 4.5\\text{ mm} + 0.28\\text{ mm} = 4.78\\text{ mm}$. Correct for systematic zero error: $x_{\\text{true}} = x_{\\text{read}} - x_0 = 4.78 - 0.03 = 4.75\\text{ mm}$."
    }
  },
  {
    "qid": "try-3",
    "chapter": "fundamental",
    "tier": "mudah",
    "topic": "ukur",
    "answer": "D",
    "tryoutOnly": true,
    "id": {
      "q": "Seorang siswa mengukur periode bandul sebanyak $5$ kali memakai stopwatch yang tombolnya selalu terlambat $0{,}20\\text{ s}$ setiap kali dihentikan (galat tetap ke satu arah). Hasil kelima pengukuran itu sangat rapat satu sama lain ($2{,}21\\text{ s}, 2{,}20\\text{ s}, 2{,}22\\text{ s}, 2{,}20\\text{ s}, 2{,}21\\text{ s}$), padahal periode sejatinya $2{,}00\\text{ s}$. Pernyataan Cambridge yang paling tepat adalah&hellip;",
      "opts": {
        "A": "Akurasi tinggi, presisi rendah; dapat diperbaiki dengan mengulang $50$ kali",
        "B": "Akurasi tinggi dan presisi tinggi karena sebaran datanya sangat kecil",
        "C": "Akurasi rendah dan presisi rendah akibat galat acak",
        "D": "Presisi tinggi, tetapi akurasi rendah akibat galat sistematis"
      },
      "exp": "Data yang mengelompok rapat menunjukkan <strong>presisi tinggi</strong> (galat acak kecil), namun bergeser jauh dari nilai sejati ($2{,}00\\text{ s}$) sehingga <strong>akurasinya rendah</strong> akibat galat sistematis. Mengulang pengukuran tidak pernah menghilangkan galat sistematis."
    },
    "en": {
      "q": "A student times a pendulum $5$ times with a faulty stopwatch that always adds $+0.20\\text{ s}$ on stop. The readings cluster tightly ($2.21, 2.20, 2.22, 2.20, 2.21\\text{ s}$), while the true period is $2.00\\text{ s}$. Which Cambridge statement best describes these measurements?",
      "opts": {
        "A": "High accuracy, low precision; fixable by repeating $50$ trials",
        "B": "High accuracy and high precision because the spread is tiny",
        "C": "Low accuracy and low precision due to random error",
        "D": "High precision, but low accuracy due to systematic error"
      },
      "exp": "Tightly clustered repeats mean <strong>high precision</strong> (small random scatter), while the consistent $+0.20\\text{ s}$ offset from $2.00\\text{ s}$ means <strong>low accuracy</strong> caused by systematic error."
    }
  },
  {
    "qid": "try-4",
    "chapter": "fundamental",
    "tier": "sulit",
    "topic": "ukur",
    "answer": "B",
    "tryoutOnly": true,
    "id": {
      "q": "Percepatan gravitasi $g$ diukur memakai bandul $g = \\dfrac{4\\pi^2 L}{T^2}$. Jika ketidakpastian persentase panjang tali $L$ adalah $1{,}0\\%$ dan ketidakpastian persentase periode $T$ adalah $1{,}5\\%$, maka ketidakpastian persentase maksimum dari $g$ adalah&hellip;",
      "opts": {
        "A": "$2{,}5\\%$",
        "B": "$4{,}0\\%$",
        "C": "$3{,}5\\%$",
        "D": "$2{,}0\\%$"
      },
      "exp": "Gunakan aturan rambat ketidakpastian pangkat: $\\dfrac{\\Delta g}{g} = \\dfrac{\\Delta L}{L} + 2\\,\\dfrac{\\Delta T}{T} = 1{,}0\\% + 2(1{,}5\\%) = 4{,}0\\%$. Perhatikan bahwa kesalahan pada $T$ dikali $2$ karena $T$ berpangkat dua!"
    },
    "en": {
      "q": "Gravitational acceleration $g$ is found from a pendulum via $g = \\dfrac{4\\pi^2 L}{T^2}$. If the percentage uncertainty in length $L$ is $1.0\\%$ and in period $T$ is $1.5\\%$, the maximum percentage uncertainty in $g$ is&hellip;",
      "opts": {
        "A": "$2.5\\%$",
        "B": "$4.0\\%$",
        "C": "$3.5\\%$",
        "D": "$2.0\\%$"
      },
      "exp": "Apply power-law uncertainty propagation: $\\dfrac{\\Delta g}{g} = \\dfrac{\\Delta L}{L} + 2\\,\\dfrac{\\Delta T}{T} = 1.0\\% + 2(1.5\\%) = 4.0\\%$."
    }
  },
  {
    "qid": "try-5",
    "chapter": "kinematika",
    "tier": "sedang",
    "topic": "gerak-grafik",
    "answer": "C",
    "tryoutOnly": true,
    "id": {
      "q": "Pada grafik kecepatan terhadap waktu ($v$&ndash;$t$), sebuah partikel bergerak lurus dengan $v = +6\\text{ m/s}$ pada $t = 0$ lalu melambat konstan hingga $v = -6\\text{ m/s}$ pada $t = 4\\text{ s}$. Perpindahan total dan jarak tempuh partikel selama $0\\text{ s}$ sampai $4\\text{ s}$ berturut-turut adalah&hellip;",
      "opts": {
        "A": "$0\\text{ m}$ dan $0\\text{ m}$",
        "B": "$12\\text{ m}$ dan $12\\text{ m}$",
        "C": "$0\\text{ m}$ dan $12\\text{ m}$",
        "D": "$6\\text{ m}$ dan $12\\text{ m}$"
      },
      "exp": "Partikel berbalik arah tepat di $t = 2\\text{ s}$. Luas segitiga positif ($0\\text{–}2\\text{ s}$) $= \\tfrac12(2)(6) = +6\\text{ m}$; luas segitiga negatif ($2\\text{–}4\\text{ s}$) $= \\tfrac12(2)(-6) = -6\\text{ m}$. Perpindahan $= +6 + (-6) = 0\\text{ m}$, sedangkan jarak tempuh $= |+6| + |-6| = 12\\text{ m}$."
    },
    "en": {
      "q": "On a velocity–time ($v$&ndash;$t$) graph, a particle moves with $v = +6\\text{ m/s}$ at $t = 0$ and decelerates uniformly to $v = -6\\text{ m/s}$ at $t = 4\\text{ s}$. Its net displacement and total distance traveled from $0$ to $4\\text{ s}$ are respectively&hellip;",
      "opts": {
        "A": "$0\\text{ m}$ and $0\\text{ m}$",
        "B": "$12\\text{ m}$ and $12\\text{ m}$",
        "C": "$0\\text{ m}$ and $12\\text{ m}$",
        "D": "$6\\text{ m}$ and $12\\text{ m}$"
      },
      "exp": "The particle reverses at $t = 2\\text{ s}$. Positive triangle area $= +6\\text{ m}$; negative triangle area $= -6\\text{ m}$. Net displacement $= +6 - 6 = 0\\text{ m}$, while total distance $= 6 + 6 = 12\\text{ m}$."
    }
  },
  {
    "qid": "try-6",
    "chapter": "kinematika",
    "tier": "mudah",
    "topic": "parabola",
    "answer": "A",
    "tryoutOnly": true,
    "id": {
      "q": "Sebuah bola ditendang dengan sudut elevasi $45^circ$ (gesekan udara diabaikan). Tepat di titik tertinggi lintasan parabolanya, bagaimana arah dan nilai kecepatan serta percepatan bola?",
      "opts": {
        "A": "Kecepatan mendatar ($v_x \\neq 0, v_y = 0$); percepatan $g$ lurus ke bawah",
        "B": "Kecepatan nol dan percepatan nol sesaat",
        "C": "Kecepatan mendatar ($v_x \\neq 0$); percepatan juga nol",
        "D": "Kecepatan nol; percepatan $g$ lurus ke bawah"
      },
      "exp": "Jebakan klasik miskonsepsi! Di puncak parabola hanya komponen vertikal $v_y = 0$, sedangkan $v_x = v_0\\cos 45^circ$ tetap ada. Gravitasi tidak pernah berhenti bekerja, sehingga percepatannya tetap $g$ vertikal ke bawah di seluruh lintasan."
    },
    "en": {
      "q": "A ball is kicked at a $45^circ$ launch angle (air resistance negligible). At the very apex of its parabolic trajectory, what are its velocity and acceleration?",
      "opts": {
        "A": "Horizontal velocity ($v_x \\neq 0, v_y = 0$); acceleration $g$ straight downward",
        "B": "Both velocity and acceleration are instantaneously zero",
        "C": "Horizontal velocity ($v_x \\neq 0$); acceleration is zero",
        "D": "Zero velocity; acceleration $g$ straight downward"
      },
      "exp": "Classic misconception check! At the apex only $v_y = 0$, while horizontal velocity $v_x = v_0\\cos 45^circ$ persists. Gravity never switches off, so acceleration remains $g$ downward throughout flight."
    }
  },
  {
    "qid": "try-7",
    "chapter": "dinamika",
    "tier": "sedang",
    "topic": "newton-dbb",
    "answer": "D",
    "tryoutOnly": true,
    "id": {
      "q": "Seorang penerjun payung jatuh dari pesawat dan akhirnya mencapai <strong>kecepatan terminal</strong> konstan sebelum membuka parasut. Manakah pernyataan yang benar ketika ia sudah bergerak pada kecepatan terminal tersebut?",
      "opts": {
        "A": "Gaya gravitasi pada penerjun menjadi nol",
        "B": "Gaya hambat udara lebih besar daripada berat penerjun",
        "C": "Percepatan penerjun tetap $9{,}8\\text{ m/s}^2$ ke bawah",
        "D": "Gaya hambat udara sama besar dan berlawanan arah dengan berat penerjun ($\\Sigma F = 0$)"
      },
      "exp": "Kecepatan konstan berarti $a = 0 \\implies \\Sigma F = 0$. Saat kecepatan terminal tercapai, gaya hambat udara ke atas ($F_d$) tepat mengimbangi gaya berat ke bawah ($mg$), sehingga kelajuannya tidak bertambah lagi."
    },
    "en": {
      "q": "A skydiver falls from an aircraft and eventually reaches a constant <strong>terminal velocity</strong> before opening the parachute. Which statement is true at terminal velocity?",
      "opts": {
        "A": "Gravitational force on the skydiver drops to zero",
        "B": "Air drag is greater than the skydiver’s weight",
        "C": "The skydiver’s acceleration remains $9.8\\text{ m/s}^2$ downward",
        "D": "Upward air drag equals downward weight in magnitude ($\\Sigma F = 0$)"
      },
      "exp": "Constant velocity implies $a = 0 \\implies \\Sigma F = 0$. At terminal velocity, upward drag $F_d$ exactly balances downward weight $mg$."
    }
  },
  {
    "qid": "try-8",
    "chapter": "dinamika",
    "tier": "sulit",
    "topic": "gesekan",
    "answer": "A",
    "tryoutOnly": true,
    "id": {
      "q": "Sebuah balok bermassa $2\\text{ kg}$ diletakkan di atas papan miring kasar dan tepat mulai tergelincir ketika sudut papan mencapai $\\theta_c = 30^circ$. Jika balok diganti dengan bahan yang sama namun bermassa $8\\text{ kg}$ ($4\\times$ lebih berat), pada sudut berapakah balok baru tepat mulai tergelincir?",
      "opts": {
        "A": "Tetap $30^circ$",
        "B": "Lebih kecil dari $30^circ$",
        "C": "Lebih besar dari $30^circ$",
        "D": "Tergantung luas alas balok"
      },
      "exp": "Syarat tepat mulai meluncur adalah $mg\\sin\\theta_c = \\mu_s mg\\cos\\theta_c \\implies \\tan\\theta_c = \\mu_s$. Massa $m$ dan gravitasi $g$ saling meniadakan! Selama pasangan permukaan bahannya sama ($\\mu_s$ sama), sudut kritis tetap persis $30^circ$."
    },
    "en": {
      "q": "A $2\\text{ kg}$ block on a rough plank just begins to slip when the incline reaches $\\theta_c = 30^circ$. If replaced by a block of the same material with mass $8\\text{ kg}$ ($4\\times$ heavier), at what angle will it just begin to slip?",
      "opts": {
        "A": "Still $30^circ$",
        "B": "Less than $30^circ$",
        "C": "Greater than $30^circ$",
        "D": "Depends on the contact surface area"
      },
      "exp": "At the onset of slipping, $mg\\sin\\theta_c = \\mu_s mg\\cos\\theta_c \\implies \\tan\\theta_c = \\mu_s$. Mass $m$ cancels completely, so the critical angle stays exactly $30^circ$!"
    }
  }
];
})();
