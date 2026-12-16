// ==========================================================================
// KHUSNI ACADEMY — i18n/qbank.js
// Bank soal Fisika SMA bilingual (ID <-> EN): 67 soal latihan Bab 00–02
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
    "key": "vektor",
    "chapter": "fundamental",
    "href": "fundamental.html#vektor",
    "id": "Skalar & Vektor 2D",
    "en": "Scalars & 2D Vectors"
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
    "href": "dinamika.html#tiga-hukum",
    "id": "Hukum Newton, Drag & DBB",
    "en": "Newton’s Laws, Drag & FBD"
  },
  {
    "key": "gesekan",
    "chapter": "dinamika",
    "href": "dinamika.html#gesekan",
    "id": "Gaya Gesek & Bidang Miring",
    "en": "Friction & Inclined Planes"
  },
  {
    "key": "sistem-benda",
    "chapter": "dinamika",
    "href": "dinamika.html#sistem",
    "id": "Sistem Benda & Mesin Atwood",
    "en": "Coupled Systems & Atwood Machine"
  }
];

  window.KA_QBANK = [
  {
    "qid": "fnd-m1",
    "chapter": "fundamental",
    "tier": "mudah",
    "topic": "vektor",
    "answer": "C",
    "id": {
      "q": "Manakah di bawah ini yang merupakan kelompok <strong>besaran vektor</strong> seluruhnya?",
      "opts": {
        "A": "Jarak, kelajuan, dan massa",
        "B": "Energi kinetik, gaya, dan waktu",
        "C": "Perpindahan, kecepatan, dan gaya",
        "D": "Percepatan, usaha, dan suhu"
      },
      "exp": "Perpindahan, kecepatan, dan gaya semuanya memiliki besar sekaligus arah. Jarak, kelajuan, massa, waktu, suhu, usaha, dan energi adalah besaran skalar."
    },
    "en": {
      "q": "Which of the following consists <strong>entirely of vector quantities</strong>?",
      "opts": {
        "A": "Distance, speed, and mass",
        "B": "Kinetic energy, force, and time",
        "C": "Displacement, velocity, and force",
        "D": "Acceleration, work, and temperature"
      },
      "exp": "Displacement, velocity, and force all have both magnitude and direction. Distance, speed, mass, time, temperature, work, and energy are scalar quantities."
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
    "topic": "vektor",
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
      "q": "A force $F = 10\\text{ N}$ makes a $60^\\circ$ angle with the positive $x$-axis ($\\cos 60^\\circ = \\tfrac12$, $\\sin 60^\\circ = \\tfrac12\\sqrt{3}$). The magnitude of its $F_x$ component is&hellip;",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$5\\sqrt{3}\\text{ N}$",
        "C": "$5\\sqrt{2}\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "The $x$-axis is adjacent to the $60^\\circ$ angle, so $F_x = F\\cos 60^\\circ = 10 \\times \\tfrac12 = 5\\text{ N}$ (while $F_y = 5\\sqrt{3}\\text{ N}$)."
    }
  },
  {
    "qid": "fnd-m4",
    "chapter": "fundamental",
    "tier": "mudah",
    "topic": "vektor",
    "answer": "A",
    "id": {
      "q": "Dua gaya saling tegak lurus bekerja pada satu titik: $6\\text{ N}$ ke timur dan $8\\text{ N}$ ke utara. Besar resultan keduanya adalah&hellip;",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$14\\text{ N}$",
        "C": "$2\\text{ N}$",
        "D": "$7\\text{ N}$"
      },
      "exp": "Karena tegak lurus ($\\alpha = 90^\\circ$), pakai Pythagoras: $R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$."
    },
    "en": {
      "q": "Two perpendicular forces act at the same point: $6\\text{ N}$ east and $8\\text{ N}$ north. The magnitude of their resultant is&hellip;",
      "opts": {
        "A": "$10\\text{ N}$",
        "B": "$14\\text{ N}$",
        "C": "$2\\text{ N}$",
        "D": "$7\\text{ N}$"
      },
      "exp": "Since they are perpendicular ($\\alpha = 90^\\circ$), apply Pythagoras: $R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$."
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
    "topic": "vektor",
    "answer": "C",
    "id": {
      "q": "Dua vektor gaya masing-masing besarnya $10\\text{ N}$ mengapit sudut $120^\\circ$ ($\\cos 120^\\circ = -\\tfrac12$). Besar resultan kedua gaya tersebut adalah&hellip;",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$10\\sqrt{3}\\text{ N}$",
        "C": "$10\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "$R = \\sqrt{10^2 + 10^2 + 2(10)(10)(-\\tfrac12)} = \\sqrt{100 + 100 - 100} = 10\\text{ N}$. Ingat sifat cantik ini: dua vektor sama besar yang mengapit $120^\\circ$ selalu menghasilkan resultan yang besarnya persis sama!"
    },
    "en": {
      "q": "Two force vectors of magnitude $10\\text{ N}$ each make a $120^\\circ$ angle between them ($\\cos 120^\\circ = -\\tfrac12$). The magnitude of their resultant is&hellip;",
      "opts": {
        "A": "$20\\text{ N}$",
        "B": "$10\\sqrt{3}\\text{ N}$",
        "C": "$10\\text{ N}$",
        "D": "$5\\text{ N}$"
      },
      "exp": "$R = \\sqrt{10^2 + 10^2 + 2(10)(10)(-\\tfrac12)} = \\sqrt{100 + 100 - 100} = 10\\text{ N}$. Remember this elegant property: two equal vectors separated by $120^\\circ$ always yield a resultant of the exact same magnitude!"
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
    "topic": "vektor",
    "answer": "C",
    "id": {
      "q": "Dua vektor $\\vec{A}$ dan $\\vec{B}$ memenuhi $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$ dengan keduanya tak nol. Sudut apit antara $\\vec{A}$ dan $\\vec{B}$ pasti sebesar&hellip;",
      "opts": {
        "A": "$0^\\circ$",
        "B": "$60^\\circ$",
        "C": "$90^\\circ$",
        "D": "$120^\\circ$"
      },
      "exp": "Kuadratkan kedua ruas: $A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\implies 4AB\\cos\\alpha = 0 \\implies \\cos\\alpha = 0 \\implies \\alpha = 90^\\circ$. Secara geometri: sebuah jajaran genjang yang kedua diagonalnya sama panjang pastilah persegi panjang!"
    },
    "en": {
      "q": "Two non-zero vectors $\\vec{A}$ and $\\vec{B}$ satisfy $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$. The angle between $\\vec{A}$ and $\\vec{B}$ must be&hellip;",
      "opts": {
        "A": "$0^\\circ$",
        "B": "$60^\\circ$",
        "C": "$90^\\circ$",
        "D": "$120^\\circ$"
      },
      "exp": "Square both sides: $A^2 + B^2 + 2AB\\cos\\alpha = A^2 + B^2 - 2AB\\cos\\alpha \\implies 4AB\\cos\\alpha = 0 \\implies \\cos\\alpha = 0 \\implies \\alpha = 90^\\circ$. Geometrically: a parallelogram whose diagonals have equal length must be a rectangle!"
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
    "topic": "vektor",
    "answer": "A",
    "id": {
      "q": "Tiga gaya bekerja sebidang: $F_1 = 10\\text{ N}$ ke sumbu-$x$ positif, $F_2 = 10\\text{ N}$ membentuk $120^\\circ$ dari sumbu-$x$ positif, dan $F_3 = 10\\text{ N}$ membentuk $240^\\circ$ dari sumbu-$x$ positif. Besar resultan ketiganya adalah&hellip;",
      "opts": {
        "A": "$0\\text{ N}$",
        "B": "$10\\text{ N}$",
        "C": "$15\\text{ N}$",
        "D": "$30\\text{ N}$"
      },
      "exp": "Gunakan argumen <strong>simetri</strong> ala Olimpiade tanpa perlu menghitung komponen! Ketiga vektor sama besar dan terpisah sudut $120^\\circ$ yang simetris sempurna ke segala arah. Jika ada resultan ke satu arah tertentu, simetri putar $120^\\circ$ akan dilanggar &mdash; maka resultannya wajib $\\vec{0}$!"
    },
    "en": {
      "q": "Three coplanar forces act at a point: $F_1 = 10\\text{ N}$ along $+x$, $F_2 = 10\\text{ N}$ at $120^\\circ$ from $+x$, and $F_3 = 10\\text{ N}$ at $240^\\circ$ from $+x$. The magnitude of their resultant is&hellip;",
      "opts": {
        "A": "$0\\text{ N}$",
        "B": "$10\\text{ N}$",
        "C": "$15\\text{ N}$",
        "D": "$30\\text{ N}$"
      },
      "exp": "Use an Olympiad <strong>symmetry argument</strong> with zero component calculations! All three equal vectors sit $120^\\circ$ apart in perfect rotational symmetry. If any non-zero resultant pointed in one direction, rotating the system by $120^\\circ$ would break symmetry &mdash; so the resultant must be $\\vec{0}$!"
    }
  },
  {
    "qid": "fnd-x4",
    "chapter": "fundamental",
    "tier": "sulit",
    "topic": "vektor",
    "answer": "D",
    "id": {
      "q": "Diketahui vektor $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ dan $\\vec{B} = 2\\hat{i} - c\\hat{j}$ saling <strong>tegak lurus</strong>. Nilai $c$ adalah&hellip;",
      "opts": {
        "A": "$-1{,}5$",
        "B": "$2$",
        "C": "$8/3$",
        "D": "$1{,}5$"
      },
      "exp": "Dua vektor tegak lurus bila perkalian titiknya nol: $\\vec{A}\\cdot\\vec{B} = 0 \\implies (3)(2) + (4)(-c) = 0 \\implies 6 - 4c = 0 \\implies c = 1{,}5$."
    },
    "en": {
      "q": "Vectors $\\vec{A} = 3\\hat{i} + 4\\hat{j}$ and $\\vec{B} = 2\\hat{i} - c\\hat{j}$ are <strong>perpendicular</strong>. The value of $c$ is&hellip;",
      "opts": {
        "A": "$-1.5$",
        "B": "$2$",
        "C": "$8/3$",
        "D": "$1.5$"
      },
      "exp": "Two vectors are perpendicular when their dot product is zero: $\\vec{A}\\cdot\\vec{B} = 0 \\implies (3)(2) + (4)(-c) = 0 \\implies 6 - 4c = 0 \\implies c = 1.5$."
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
    "topic": "ukur",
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
    "topic": "vektor",
    "answer": "B",
    "id": {
      "q": "Sebanyak $2026$ vektor dengan besar sama diletakkan berurutan dari pusat sebuah segi-$2026$ beraturan menuju tiap titik sudutnya. Jika satu saja vektor dihapus, lalu ke-$2025$ vektor sisanya dijumlahkan, ke mana arah resultannya?",
      "opts": {
        "A": "Searah vektor yang dihapus",
        "B": "Berlawanan arah tepat dengan vektor yang dihapus, dan besarnya sama",
        "C": "Tetap nol",
        "D": "Tegak lurus vektor yang dihapus"
      },
      "exp": "Karena simetri segi-$2026$ beraturan, jumlah seluruh $2026$ vektor adalah $\\vec{0}$: $\\;\\vec{v}_1 + \\vec{v}_2 + \\dots + \\vec{v}_{2026} = \\vec{0}$. Pindahkan vektor yang dihapus ($\\vec{v}_k$) ke ruas kanan: jumlah $2025$ vektor sisanya $= -\\vec{v}_k$! Tak peduli ada dua ribu vektor, jawabannya selesai dalam satu baris."
    },
    "en": {
      "q": "A total of $2026$ equal-magnitude vectors point from the center of a regular $2026$-gon to each of its vertices. If just one vector is removed and the remaining $2025$ vectors are added together, what is their resultant?",
      "opts": {
        "A": "In the same direction as the removed vector",
        "B": "Exactly opposite to the removed vector, with the same magnitude",
        "C": "Still zero",
        "D": "Perpendicular to the removed vector"
      },
      "exp": "By symmetry of a regular $2026$-gon, all $2026$ vectors sum to zero: $\\vec{v}_1 + \\vec{v}_2 + \\dots + \\vec{v}_{2026} = \\vec{0}$. Move the removed vector ($\\vec{v}_k$) to the right side: the sum of the remaining $2025$ vectors $= -\\vec{v}_k$! Two thousand vectors, solved in a single line."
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
