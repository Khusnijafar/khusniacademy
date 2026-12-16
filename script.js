// ==========================================================================
// KHUSNI ACADEMY — script.js (v2)
// Navigasi, progres baca, tab tingkat kesulitan, mesin kuis dengan progres
// tersimpan, scroll-reveal, statistik count-up, scrollspy, checklist
// kesiapan Olimpiade, simulasi interaktif (Laboratorium Parabola &
// Lingkaran Satuan), dan render KaTeX.
// ==========================================================================

'use strict';

/* ---------- Penyimpanan aman ----------
   localStorage bisa diblokir (mode privat / iframe sandbox), jadi semua
   akses dibungkus try-catch dan situs tetap berfungsi tanpa penyimpanan. */
const KAStore = (() => {
  let ok = false;
  try {
    const k = '__ka_test__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    ok = true;
  } catch (e) { ok = false; }
  return {
    ok,
    get(key, fallback) {
      if (!ok) return fallback;
      try {
        const v = window.localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, val) {
      if (!ok) return;
      try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    },
    remove(key) {
      if (!ok) return;
      try { window.localStorage.removeItem(key); } catch (e) {}
    }
  };
})();

const REDUCE_MOTION = !!(window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches);

document.addEventListener('DOMContentLoaded', () => {
  initBahasa();
  initNavToggle();
  initNavMenu();
  initNavScrolled();
  initHeroSlider();
  initScrollProgress();
  initBackToTop();
  initTierTabs();
  initQuizEngine();
  initProgressiveHints();
  initScrollReveal();
  initCountUp();
  initScrollSpy();
  initYouTubeLite();
  initChecklist();
  initGerakLurus();
  initGedanken();
  initParabolaFisika();
  initDimensiLab();
  initVektorFisika();
  initBidangMiring();
  initOlimpiadePlanner();
  initGradeFilter();
  initTema();
  initGlosarium();
  initFormulaBooklet();
  initTokoh();
  initKatex();
});

/* ---------- Navigasi mobile ---------- */
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  const close = () => {
    links.classList.remove('open');
    toggle.classList.remove('open');
    document.body.classList.remove('nav-drawer-open');
    toggle.setAttribute('aria-expanded', 'false');
    links.querySelectorAll('.nav-drop.open').forEach(d => {
      d.classList.remove('open');
      const b = d.querySelector('.nav-drop-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  };

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    document.body.classList.toggle('nav-drawer-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(a => a.addEventListener('click', close));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('open')) close();
  });
}

/* ---------- Menu dropdown navbar (bisa lebih dari satu) ---------- */
function initNavMenu() {
  const drops = Array.from(document.querySelectorAll('.nav-drop'));
  if (!drops.length) return;

  const positionMenu = drop => {
    const menu = drop.querySelector('.nav-drop-menu');
    if (!menu) return;
    if (window.innerWidth <= 1024) {
      menu.style.setProperty('--drop-shift', '0px');
      return;
    }
    menu.style.setProperty('--drop-shift', '0px');
    const rect = menu.getBoundingClientRect();
    const pad = 16;
    let shift = 0;
    if (rect.left < pad) shift = pad - rect.left;
    else if (rect.right > window.innerWidth - pad) shift = (window.innerWidth - pad) - rect.right;
    if (shift !== 0) menu.style.setProperty('--drop-shift', Math.round(shift) + 'px');
  };

  const setOpen = (drop, on) => {
    drop.classList.toggle('open', on);
    const b = drop.querySelector('.nav-drop-btn');
    if (b) b.setAttribute('aria-expanded', String(on));
    if (on) requestAnimationFrame(() => positionMenu(drop));
  };
  const closeAll = except => drops.forEach(d => {
    if (d !== except) setOpen(d, false);
  });

  drops.forEach(drop => {
    const btn = drop.querySelector('.nav-drop-btn');
    if (!btn) return;

    // Tandai pemicu aktif bila halaman ini ada di dalam menunya
    if (drop.querySelector('a.active')) btn.classList.add('active');

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = !drop.classList.contains('open');
      closeAll(drop);
      setOpen(drop, willOpen);
    });

    drop.addEventListener('mouseenter', () => {
      if (window.innerWidth > 1024) requestAnimationFrame(() => positionMenu(drop));
    });

    drop.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drop.classList.contains('open')) {
        setOpen(drop, false);
        btn.focus();
      }
    });
  });

  // Klik di luar semua dropdown menutup semuanya
  document.addEventListener('click', e => {
    const inside = e.target && e.target.closest && e.target.closest('.nav-drop');
    if (!inside) closeAll(null);
  });

  window.addEventListener('resize', () => {
    drops.forEach(d => {
      if (d.classList.contains('open')) positionMenu(d);
    });
  });
}

/* ---------- Slider indikator hero beranda ---------- */
function initHeroSlider() {
  const hero = document.querySelector('[data-hero-slider]');
  if (!hero) return;
  const slides = Array.from(hero.querySelectorAll('.hero-slide'));
  const dots = Array.from(hero.querySelectorAll('.hero-dot'));
  if (slides.length < 2 || !dots.length) return;

  let current = 0;
  let timer = null;

  const activate = idx => {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const on = i === current;
      s.classList.toggle('active', on);
      s.hidden = !on;
    });
    dots.forEach((d, i) => {
      const on = i === current;
      d.classList.toggle('active', on);
      d.setAttribute('aria-selected', String(on));
    });
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      activate(i);
      restart();
    });
  });

  const restart = () => {
    if (timer) clearInterval(timer);
    if (REDUCE_MOTION) return;
    timer = setInterval(() => activate(current + 1), 7500);
  };

  hero.addEventListener('mouseenter', () => { if (timer) clearInterval(timer); });
  hero.addEventListener('mouseleave', restart);
  restart();
}

/* ---------- Bayangan navbar saat digulir ---------- */
function initNavScrolled() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Indikator progres baca ---------- */
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress i');
  if (!bar) return;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + '%';
  };
  document.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------- Tombol kembali ke atas ---------- */
function initBackToTop() {
  const btn = document.querySelector('.back-top');
  if (!btn) return;
  const onScroll = () => btn.classList.toggle('show', window.scrollY > 600);
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  btn.addEventListener('click', () => {
    try {
      window.scrollTo({ top: 0, behavior: REDUCE_MOTION ? 'auto' : 'smooth' });
    } catch (e) { window.scrollTo(0, 0); }
  });
}

/* ---------- Tab tingkat kesulitan (Mudah / Sedang / Sulit) ---------- */
function initTierTabs() {
  document.querySelectorAll('[data-tier-group]').forEach(group => {
    const tabs = group.querySelectorAll('.tier-tab');
    const panels = group.querySelectorAll('.tier-panel');
    const tablist = group.querySelector('.tier-tabs');
    if (tablist) tablist.setAttribute('role', 'tablist');
    panels.forEach(p => p.setAttribute('role', 'tabpanel'));

    tabs.forEach(tab => {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(tab.classList.contains('active')));
      tab.addEventListener('click', () => {
        const target = tab.dataset.tier;
        tabs.forEach(t => {
          const on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', String(on));
        });
        panels.forEach(p => p.classList.toggle('active', p.dataset.tier === target));
      });
    });
  });
}

/* ---------- Mesin kuis interaktif (v3: PG, PG kompleks, Benar-Salah) ---------- */
function initQuizEngine() {
  document.querySelectorAll('.quiz-card').forEach(card => {
    const qid = card.dataset.qid;
    const type = card.dataset.type || 'single';
    const key = qid ? 'ka:quiz:' + qid : null;
    const saved = key ? KAStore.get(key, null) : null;
    const panelOf = () => card.closest('.tier-panel');

    if (type === 'multi') {
      card.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', () => {
          if (card.dataset.answered === 'true') return;
          opt.classList.toggle('selected');
        });
      });
      const btn = card.querySelector('.quiz-check');
      if (btn) btn.addEventListener('click', () => {
        if (card.dataset.answered === 'true') return;
        const picked = Array.from(card.querySelectorAll('.quiz-option.selected'))
          .map(o => o.dataset.option);
        if (!picked.length) return;
        applyMulti(card, picked);
        if (key) KAStore.set(key, picked);
        refreshPanel(panelOf());
      });
      if (Array.isArray(saved) && saved.length) applyMulti(card, saved);

    } else if (type === 'tf') {
      card.querySelectorAll('.tf-row').forEach(row => {
        row.querySelectorAll('.tf-btn').forEach(b => {
          b.addEventListener('click', () => {
            if (card.dataset.answered === 'true') return;
            row.querySelectorAll('.tf-btn').forEach(x => x.classList.toggle('picked', x === b));
          });
        });
      });
      const btn = card.querySelector('.quiz-check');
      if (btn) btn.addEventListener('click', () => {
        if (card.dataset.answered === 'true') return;
        const rows = Array.from(card.querySelectorAll('.tf-row'));
        const picked = rows.map(r => {
          const b = r.querySelector('.tf-btn.picked');
          return b ? b.dataset.tf : '';
        });
        if (picked.some(p => !p)) return;
        applyTF(card, picked);
        if (key) KAStore.set(key, picked);
        refreshPanel(panelOf());
      });
      if (Array.isArray(saved) && saved.length) applyTF(card, saved);

    } else {
      card.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', () => {
          if (card.dataset.answered === 'true') return;
          applyAnswer(card, opt.dataset.option);
          if (key) KAStore.set(key, opt.dataset.option);
          refreshPanel(panelOf());
        });
      });
      if (typeof saved === 'string' && saved) applyAnswer(card, saved);
    }
  });

  document.querySelectorAll('.tier-panel').forEach(refreshPanel);

  document.querySelectorAll('.tier-reset').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.closest('.tier-panel');
      if (!panel) return;
      panel.querySelectorAll('.quiz-card').forEach(resetCard);
      refreshPanel(panel);
    });
  });
}

function showFeedback(card, isCorrect) {
  const feedback = card.querySelector('.quiz-feedback');
  if (!feedback) return;
  feedback.hidden = false;
  feedback.classList.remove('is-correct', 'is-incorrect');
  feedback.classList.add(isCorrect ? 'is-correct' : 'is-incorrect');
  const label = feedback.querySelector('strong');
  const en = window.KA_getLang && window.KA_getLang() === 'en';
  if (label) label.textContent = isCorrect ? (en ? 'Correct!' : 'Benar!') : (en ? 'Not quite' : 'Belum tepat');
}

function answerSet(card) {
  return (card.dataset.answer || '').split(',').map(s => s.trim()).filter(Boolean);
}

function applyMulti(card, picked) {
  const correct = answerSet(card);
  const chosen = new Set(picked);
  card.dataset.answered = 'true';
  const isCorrect = correct.length === chosen.size && correct.every(c => chosen.has(c));
  card.dataset.correct = String(isCorrect);

  card.querySelectorAll('.quiz-option').forEach(o => {
    o.disabled = true;
    o.classList.remove('selected');
    const inAns = correct.indexOf(o.dataset.option) !== -1;
    const took = chosen.has(o.dataset.option);
    if (inAns && took) o.classList.add('correct');
    else if (inAns) o.classList.add('reveal-correct');
    else if (took) o.classList.add('incorrect');
  });
  const btn = card.querySelector('.quiz-check');
  if (btn) btn.disabled = true;
  showFeedback(card, isCorrect);
}

function applyTF(card, picked) {
  const rows = Array.from(card.querySelectorAll('.tf-row'));
  card.dataset.answered = 'true';
  let allRight = true;

  rows.forEach((row, i) => {
    const ans = row.dataset.answer;
    const got = picked[i];
    const right = got === ans;
    if (!right) allRight = false;
    row.classList.add(right ? 'right' : 'wrong');
    row.querySelectorAll('.tf-btn').forEach(b => {
      b.disabled = true;
      b.classList.toggle('picked', b.dataset.tf === got);
      if (b.dataset.tf === ans) b.classList.add('correct');
      else if (b.dataset.tf === got) b.classList.add('incorrect');
    });
  });

  card.dataset.correct = String(allRight);
  const btn = card.querySelector('.quiz-check');
  if (btn) btn.disabled = true;
  showFeedback(card, allRight);
}

function applyAnswer(card, chosen) {
  const correct = card.dataset.answer;
  card.dataset.answered = 'true';
  const isCorrect = chosen === correct;
  card.dataset.correct = String(isCorrect);

  card.querySelectorAll('.quiz-option').forEach(o => {
    o.disabled = true;
    if (o.dataset.option === correct) {
      o.classList.add(o.dataset.option === chosen ? 'correct' : 'reveal-correct');
    } else if (o.dataset.option === chosen) {
      o.classList.add('incorrect');
    }
  });

  showFeedback(card, isCorrect);
}

function resetCard(card) {
  delete card.dataset.answered;
  delete card.dataset.correct;
  const qid = card.dataset.qid;
  if (qid) KAStore.remove('ka:quiz:' + qid);

  card.querySelectorAll('.quiz-option').forEach(o => {
    o.disabled = false;
    o.classList.remove('correct', 'incorrect', 'reveal-correct', 'selected');
  });
  card.querySelectorAll('.tf-row').forEach(r => r.classList.remove('right', 'wrong'));
  card.querySelectorAll('.tf-btn').forEach(b => {
    b.disabled = false;
    b.classList.remove('picked', 'correct', 'incorrect');
  });
  const chk = card.querySelector('.quiz-check');
  if (chk) chk.disabled = false;

  const fb = card.querySelector('.quiz-feedback');
  if (fb) {
    fb.hidden = true;
    fb.classList.remove('is-correct', 'is-incorrect');
    const s = fb.querySelector('strong');
    if (s) s.textContent = '';
  }
  if (typeof card._resetHints === 'function') card._resetHints();
}

function refreshPanel(panel) {
  if (!panel) return;
  const cards = panel.querySelectorAll('.quiz-card');
  const answered = panel.querySelectorAll('.quiz-card[data-answered="true"]');
  const correctCount = panel.querySelectorAll('.quiz-card[data-correct="true"]').length;

  const scoreEl = panel.querySelector('.tier-score strong');
  if (scoreEl) scoreEl.textContent = correctCount + '/' + cards.length;

  const bar = panel.querySelector('.tier-progress i');
  if (bar) bar.style.width = (cards.length ? (answered.length / cards.length) * 100 : 0) + '%';

  const done = panel.querySelector('.tier-complete');
  if (done) {
    if (cards.length > 0 && answered.length === cards.length) {
      const s = done.querySelector('[data-final]');
      const en = window.KA_getLang && window.KA_getLang() === 'en';
      if (s) s.textContent = correctCount + (en ? ' of ' : ' dari ') + cards.length;
      done.hidden = false;
    } else {
      done.hidden = true;
    }
  }

  simpanLatihan(panel, correctCount, cards.length, answered.length);
}

/* Rekam capaian latihan tiap tingkat ke penyimpanan ringkas `ka-latihan`,
   dipakai oleh Peta Latihan di halaman Kemajuan. Menyimpan skor TERBAIK yang
   pernah dicapai (tak pernah turun), plus apakah tingkatnya sudah dituntaskan
   (semua benar). Tak mengubah interaksi kuis sama sekali. */
function simpanLatihan(panel, benar, jumlah, terjawab) {
  if (!KAStore.ok || !jumlah) return;
  const tier = panel.dataset.tier;
  if (!tier) return;
  const halaman = (location.pathname.split('/').pop() || '').replace('.html', '') || 'index';
  if (!halaman || halaman === 'index') return;
  try {
    const semua = KAStore.get('ka-latihan', {}) || {};
    const hal = semua[halaman] || {};
    const lama = hal[tier];
    // Jangan tulis apa pun sampai ada yang benar-benar dijawab, dan jangan
    // tulis ulang bila tak ada kemajuan (mencegah catatan kosong saat halaman dibuka).
    if (terjawab === 0 && !lama) return;
    const gabung = {
      best: Math.max((lama && lama.best) || 0, benar),
      total: jumlah,
      done: ((lama && lama.done) || false) || (terjawab === jumlah && benar === jumlah),
      dijawab: Math.max((lama && lama.dijawab) || 0, terjawab)
    };
    if (lama && lama.best === gabung.best && lama.done === gabung.done && lama.dijawab === gabung.dijawab) return;
    hal[tier] = gabung;
    semua[halaman] = hal;
    KAStore.set('ka-latihan', semua);
  } catch (e) {}
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 90px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ---------- Statistik count-up ---------- */
function initCountUp() {
  const nums = document.querySelectorAll('.stat-num[data-count]');
  if (!nums.length) return;

  const run = el => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    if (REDUCE_MOTION || typeof requestAnimationFrame !== 'function') {
      el.textContent = target + suffix;
      return;
    }
    const dur = 900;
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    nums.forEach(run);
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        run(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  nums.forEach(n => io.observe(n));
}

/* ---------- Scrollspy navigasi materi ---------- */
function initScrollSpy() {
  const nav = document.querySelector('.lesson-nav');
  if (!nav || !('IntersectionObserver' in window)) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const map = new Map();
  links.forEach(l => {
    const sec = document.querySelector(l.getAttribute('href'));
    if (sec) map.set(sec, l);
  });
  if (!map.size) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const link = map.get(en.target);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

  map.forEach((_, sec) => io.observe(sec));
}

/* ---------- Checklist kesiapan (Olimpiade / TKA) ---------- */
function initChecklist() {
  document.querySelectorAll('[data-checklist]').forEach(wrap => {
    const key = 'ka:check:' + (wrap.dataset.checklist || 'default');
    const saved = KAStore.get(key, {});
    const items = wrap.querySelectorAll('.check-item input[type="checkbox"]');
    if (!items.length) return;

    const update = () => {
      let done = 0;
      items.forEach(i => {
        const li = i.closest('.check-item');
        if (li) li.classList.toggle('done', i.checked);
        if (i.checked) done++;
      });
      const count = wrap.querySelector('[data-check-count]');
      if (count) count.textContent = done + '/' + items.length;
      const bar = wrap.querySelector('.check-progress i');
      if (bar) bar.style.width = (items.length ? (done / items.length) * 100 : 0) + '%';
      const msg = wrap.querySelector('[data-check-msg]');
      if (msg) msg.hidden = done !== items.length;
    };

    items.forEach(i => {
      if (saved[i.dataset.check]) i.checked = true;
      i.addEventListener('change', () => {
        saved[i.dataset.check] = i.checked;
        KAStore.set(key, saved);
        update();
      });
    });
    update();
  });
}

/* ---------- Util SVG ---------- */
function svgEl(name, attrs, parent) {
  const n = document.createElementNS('http://www.w3.org/2000/svg', name);
  if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

function elDiv(cls, html) {
  const d = document.createElement('div');
  if (cls) d.className = cls;
  if (html !== undefined) d.innerHTML = html;
  return d;
}

const fmt3 = v => {
  let s = String(Math.round(v * 1000) / 1000);
  if (s === '-0') s = '0';
  return s.replace('-', '\u2212');
};

const fnum = v => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r).replace('-', '\u2212');
};

/* ---------- Render KaTeX ---------- */
const KA_KATEX_OPTS = {
  delimiters: [
    { left: '$$', right: '$$', display: true },
    { left: '$', right: '$', display: false }
  ],
  throwOnError: false
};

window.KA_renderMath = function (root) {
  if (typeof renderMathInElement === 'function') {
    renderMathInElement(root || document.body, KA_KATEX_OPTS);
    return true;
  }
  return false;
};

function initKatex() {
  const render = () => window.KA_renderMath(document.body);
  if (!render()) window.addEventListener('load', render);
}

/* ==========================================================================
   TEMA TERANG / GELAP
   Nilainya sudah dipasang oleh skrip kecil di <head> agar tak berkedip;
   di sini hanya menyiapkan tombolnya dan menyimpan pilihan.
   ========================================================================== */
function initTema() {
  const KUNCI = 'ka-tema';
  const akar = document.documentElement;
  const tombol = document.querySelectorAll('.tema-btn');
  if (!tombol.length) return;

  const simpan = v => { try { localStorage.setItem(KUNCI, v); } catch (e) {} };

  function terapkan(t) {
    if (t === 'gelap') akar.setAttribute('data-tema', 'gelap');
    else akar.removeAttribute('data-tema');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'gelap' ? '#17110b' : '#f3eadb');
    const en = window.KA_getLang && window.KA_getLang() === 'en';
    tombol.forEach(b => {
      b.setAttribute('aria-pressed', String(t === 'gelap'));
      b.setAttribute('aria-label', t === 'gelap'
        ? (en ? 'Enable light theme' : 'Aktifkan tema terang')
        : (en ? 'Enable dark theme' : 'Aktifkan tema gelap'));
    });
  }

  terapkan(akar.getAttribute('data-tema') === 'gelap' ? 'gelap' : 'terang');
  tombol.forEach(b => b.addEventListener('click', () => {
    const baru = akar.getAttribute('data-tema') === 'gelap' ? 'terang' : 'gelap';
    terapkan(baru);
    simpan(baru);
  }));
  window.addEventListener('ka:langchange', () => {
    terapkan(akar.getAttribute('data-tema') === 'gelap' ? 'gelap' : 'terang');
  });
}

/* ==========================================================================
   SISTEM BILINGUAL PENUH — Bahasa Indonesia (ID) & English (EN)
   Menyimpan snapshot HTML asli Indonesia sebelum KaTeX berjalan, lalu menukar
   seluruh materi, kuis, diagram SVG, judul halaman, dan merender ulang KaTeX
   secara mulus tanpa kehilangan progres latihan maupun posisi simulasi.
   ========================================================================== */
function initBahasa() {
  const KUNCI = 'ka-bahasa';
  const akar = document.documentElement;
  const tombol = document.querySelectorAll('.lang-btn');

  const ORIG_HTML = new WeakMap();
  const ORIG_TEXT = new WeakMap();
  const ORIG_ARIA = new WeakMap();
  const ORIG_ALT = new WeakMap();
  const ORIG_HREF = new WeakMap();
  const ORIG_PH = new WeakMap();

  const origTitle = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  const origDesc = metaDesc ? metaDesc.getAttribute('content') : '';

  // Snapshot konten asli Bahasa Indonesia sebelum KaTeX merender DOM
  document.querySelectorAll('[data-i18n]').forEach(el => ORIG_HTML.set(el, el.innerHTML));
  document.querySelectorAll('[data-i18n-text]').forEach(el => ORIG_TEXT.set(el, el.textContent));
  document.querySelectorAll('[data-i18n-aria]').forEach(el => ORIG_ARIA.set(el, el.getAttribute('aria-label') || ''));
  document.querySelectorAll('[data-i18n-alt]').forEach(el => ORIG_ALT.set(el, el.getAttribute('alt') || ''));
  document.querySelectorAll('[data-i18n-href]').forEach(el => ORIG_HREF.set(el, el.getAttribute('href') || ''));
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => ORIG_PH.set(el, el.getAttribute('placeholder') || ''));

  const bacaParam = () => {
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      return (p === 'en' || p === 'id') ? p : null;
    } catch (e) { return null; }
  };
  const ambilSimpanan = () => {
    try {
      const v = localStorage.getItem(KUNCI);
      return (v === 'en' || v === 'id') ? v : null;
    } catch (e) { return null; }
  };

  let bahasaAktif = 'id';
  window.KA_getLang = () => bahasaAktif;

  function terapkan(b, reRenderMath) {
    const lang = b === 'en' ? 'en' : 'id';
    bahasaAktif = lang;
    const enMap = window.KA_I18N_EN || {};
    akar.lang = lang;
    akar.setAttribute('data-bahasa', lang);

    // Judul halaman & deskripsi meta
    const pageId = (document.body && document.body.dataset.page) || '';
    const pageMetaEn = window.KA_PAGE_META_EN && window.KA_PAGE_META_EN[pageId];
    if (lang === 'en' && pageMetaEn) {
      if (pageMetaEn.title) document.title = pageMetaEn.title;
      if (metaDesc && pageMetaEn.desc) metaDesc.setAttribute('content', pageMetaEn.desc);
    } else {
      document.title = origTitle;
      if (metaDesc) metaDesc.setAttribute('content', origDesc);
    }

    // Tukar HTML elemen [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const val = lang === 'en' ? enMap[key] : ORIG_HTML.get(el);
      if (val !== undefined && el.innerHTML !== val) {
        el.innerHTML = val;
        if (reRenderMath && val.indexOf('$') !== -1 && window.KA_renderMath) {
          window.KA_renderMath(el);
        }
      }
    });

    // Tukar teks polos / SVG <text> [data-i18n-text]
    document.querySelectorAll('[data-i18n-text]').forEach(el => {
      const key = el.dataset.i18nText;
      const val = lang === 'en' ? enMap[key] : ORIG_TEXT.get(el);
      if (val !== undefined) el.textContent = val;
    });

    // Tukar atribut aksesibilitas, alt, tautan PhET, placeholder
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      const val = lang === 'en' ? enMap[key] : ORIG_ARIA.get(el);
      if (val !== undefined) el.setAttribute('aria-label', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const key = el.dataset.i18nAlt;
      const val = lang === 'en' ? enMap[key] : ORIG_ALT.get(el);
      if (val !== undefined) el.setAttribute('alt', val);
    });
    document.querySelectorAll('[data-i18n-href]').forEach(el => {
      const key = el.dataset.i18nHref;
      const val = lang === 'en' ? enMap[key] : ORIG_HREF.get(el);
      if (val !== undefined) el.setAttribute('href', val);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      const val = lang === 'en' ? enMap[key] : ORIG_PH.get(el);
      if (val !== undefined) el.setAttribute('placeholder', val);
    });

    // Pertahankan status kuis yang sudah dijawab saat bahasa diganti
    document.querySelectorAll('.quiz-card[data-answered="true"]').forEach(card => {
      const fb = card.querySelector('.quiz-feedback');
      const lbl = fb && fb.querySelector('strong');
      if (lbl) {
        const ok = card.dataset.correct === 'true';
        lbl.textContent = ok ? (lang === 'en' ? 'Correct!' : 'Benar!') : (lang === 'en' ? 'Not quite' : 'Belum tepat');
      }
    });
    document.querySelectorAll('.tier-panel').forEach(panel => {
      const done = panel.querySelector('.tier-complete');
      const s = done && done.querySelector('[data-final]');
      if (s) {
        const cards = panel.querySelectorAll('.quiz-card');
        const okCount = panel.querySelectorAll('.quiz-card[data-correct="true"]').length;
        s.textContent = okCount + (lang === 'en' ? ' of ' : ' dari ') + cards.length;
      }
    });

    // Perbarui tombol penukar bahasa
    tombol.forEach(btn => {
      btn.querySelectorAll('span[data-bahasa]').forEach(s => s.classList.toggle('aktif', s.dataset.bahasa === lang));
      btn.setAttribute('aria-label', lang === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English');
    });

    akar.classList.remove('i18n-pending');

    if (reRenderMath) {
      window.dispatchEvent(new CustomEvent('ka:langchange', { detail: { lang } }));
    }
  }

  window.KA_terapkanBahasa = b => terapkan(b, true);
  window.KA_setLang = b => {
    const baru = b === 'en' ? 'en' : 'id';
    try { localStorage.setItem(KUNCI, baru); } catch (e) {}
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', baru);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (e) {}
    terapkan(baru, true);
  };

  const param = bacaParam();
  if (param) {
    try { localStorage.setItem(KUNCI, param); } catch (e) {}
  }
  const awal = param || ambilSimpanan() || 'id';
  terapkan(awal, false);

  tombol.forEach(btn => btn.addEventListener('click', () => {
    window.KA_setLang(bahasaAktif === 'en' ? 'id' : 'en');
  }));
}

/* ==========================================================================
   KAMUS ISTILAH FISIKA BILINGUAL (ID <-> EN Glossary Drawer)
   Membantu siswa yang belajar Fisika dalam bahasa Indonesia dan Inggris
   sekaligus untuk memetakan istilah-istilah inti lintas kurikulum.
   ========================================================================== */
function initGlosarium() {
  const btns = document.querySelectorAll('.glos-btn, [data-open-glossary]');
  const data = window.KA_GLOSSARY;
  const uiAll = window.KA_GLOS_UI;
  if (!btns.length || !Array.isArray(data) || !uiAll) return;

  let activeCat = 'all';
  let query = '';
  let lastTrigger = null;

  const backdrop = document.createElement('div');
  backdrop.className = 'glos-backdrop';
  backdrop.hidden = true;

  const drawer = document.createElement('aside');
  drawer.className = 'glos-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-labelledby', 'glos-title');
  drawer.hidden = true;

  drawer.innerHTML =
    '<div class="glos-head">' +
      '<div>' +
        '<span class="glos-kicker" data-g="kicker"></span>' +
        '<h2 id="glos-title" data-g="title"></h2>' +
      '</div>' +
      '<div class="glos-head-actions">' +
        '<button type="button" class="glos-switch-btn" data-g="switchBtn"></button>' +
        '<button type="button" class="glos-close" data-g="closeBtn">&times;</button>' +
      '</div>' +
    '</div>' +
    '<p class="glos-sub" data-g="sub"></p>' +
    '<div class="glos-search-wrap">' +
      '<svg class="glos-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input type="search" class="glos-search" data-g="search" autocomplete="off">' +
    '</div>' +
    '<div class="glos-cats" data-g="cats"></div>' +
    '<div class="glos-meta" data-g="count"></div>' +
    '<div class="glos-list" data-g="list"></div>';

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  const g = k => drawer.querySelector('[data-g="' + k + '"]');
  const searchInput = g('search');
  const catsWrap = g('cats');
  const listWrap = g('list');
  const switchBtn = g('switchBtn');
  const closeBtn = g('closeBtn');

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const formatSym = s => esc(s)
    .replace(/([A-Za-z])\u20d7/g, '<span class="glos-vec">$1</span>')
    .replace(/([A-Za-z])\u0302/g, '<span class="glos-hat">$1</span>')
    .replace(/(<\/span>|[A-Za-z0-9\u0370-\u03ff])_([A-Za-z0-9]+)/g, '$1<sub>$2</sub>');
  const getUI = () => uiAll[window.KA_getLang && window.KA_getLang() === 'en' ? 'en' : 'id'];
  const syncTriggerTitle = () => {
    const en = window.KA_getLang && window.KA_getLang() === 'en';
    btns.forEach(b => {
      if (b.classList.contains('glos-btn')) {
        b.setAttribute('title', en ? 'Physics Glossary (ID \u2194 EN)' : 'Kamus Fisika (ID \u2194 EN)');
      }
    });
  };

  function renderUI() {
    const en = window.KA_getLang && window.KA_getLang() === 'en';
    const u = getUI();
    g('kicker').textContent = u.kicker;
    g('title').textContent = u.title;
    g('sub').textContent = u.sub;
    searchInput.placeholder = u.searchPh;
    searchInput.setAttribute('aria-label', u.searchPh);
    switchBtn.textContent = u.switchTo;
    closeBtn.setAttribute('aria-label', u.closeAria);

    const cats = [
      ['all', u.all],
      ['fundamental', u.fundamental],
      ['kinematika', u.kinematika],
      ['dinamika', u.dinamika],
      ['olimpiade', u.olimpiade]
    ];
    catsWrap.innerHTML = cats.map(c =>
      '<button type="button" class="glos-cat' + (activeCat === c[0] ? ' active' : '') + '" data-cat="' + c[0] + '">' + esc(c[1]) + '</button>'
    ).join('');

    catsWrap.querySelectorAll('.glos-cat').forEach(b => {
      b.addEventListener('click', () => {
        activeCat = b.dataset.cat;
        renderUI();
      });
    });

    const q = query.trim().toLowerCase();
    const filtered = data.filter(item => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (!q) return true;
      return item.id.toLowerCase().includes(q) ||
             item.en.toLowerCase().includes(q) ||
             item.sym.toLowerCase().includes(q) ||
             item.noteId.toLowerCase().includes(q) ||
             item.noteEn.toLowerCase().includes(q);
    });

    g('count').textContent = u.count.replace('{n}', String(filtered.length));

    if (!filtered.length) {
      listWrap.innerHTML = '<div class="glos-empty">' + esc(u.empty) + '</div>';
      return;
    }

    listWrap.innerHTML = filtered.map(item => {
      const primary = en ? item.en : item.id;
      const secondary = en ? item.id : item.en;
      const primaryTag = en ? 'EN' : 'ID';
      const secondaryTag = en ? 'ID' : 'EN';
      const note = en ? item.noteEn : item.noteId;
      return '<div class="glos-item">' +
        '<div class="glos-pair">' +
          '<div class="glos-term"><span class="glos-badge">' + primaryTag + '</span><strong>' + esc(primary) + '</strong></div>' +
          '<div class="glos-term alt"><span class="glos-badge alt">' + secondaryTag + '</span><span>' + esc(secondary) + '</span></div>' +
        '</div>' +
        '<div class="glos-foot">' +
          '<span class="glos-note">' + esc(note) + '</span>' +
          '<code class="glos-sym">' + formatSym(item.sym) + '</code>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function open(trigger) {
    lastTrigger = trigger || null;
    renderUI();
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      drawer.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 60);
  }

  function close() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!drawer.classList.contains('open')) {
        backdrop.hidden = true;
        drawer.hidden = true;
      }
    }, 220);
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  btns.forEach(b => b.addEventListener('click', () => open(b)));
  window.KA_openGlossary = open;
  backdrop.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  switchBtn.addEventListener('click', () => {
    if (window.KA_setLang) window.KA_setLang(window.KA_getLang() === 'en' ? 'id' : 'en');
  });
  searchInput.addEventListener('input', () => {
    query = searchInput.value;
    renderUI();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.hidden) close();
  });
  syncTriggerTitle();
  window.addEventListener('ka:langchange', () => {
    syncTriggerTitle();
    if (!drawer.hidden) renderUI();
  });
}

/* ==========================================================================
   TOKOH MATEMATIKA — cadangan wadah foto
   Selama berkas foto belum diletakkan di img/tokoh/, gambarnya disembunyikan
   dan monogram huruf awal namanya yang tampil. Tak ada gambar rusak.
   ========================================================================== */
function initTokoh() {
  const wadah = document.querySelectorAll('.tokoh-foto');
  if (!wadah.length) return;
  wadah.forEach(kotak => {
    const img = kotak.querySelector('img');
    if (!img) return;
    const gagal = () => kotak.classList.add('tanpa-foto');
    const berhasil = () => { if (img.naturalWidth > 0) kotak.classList.remove('tanpa-foto'); };
    if (img.complete) { if (img.naturalWidth === 0) gagal(); }
    img.addEventListener('error', gagal);
    img.addEventListener('load', berhasil);
  });
}

/* ==========================================================================
   MISI EKSPERIMEN TERPANDU (Guided Inquiry Challenges untuk 5 Lab Fisika)
   Mengevaluasi kondisi fisis secara real-time saat siswa menggeser kontrol
   dan menyimpan pencapaian misi di localStorage (ka-lab-missions).
   ========================================================================== */
function createLabMissions(host, labKey, missions) {
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const STORE_KEY = 'ka-lab-missions';
  const loadState = () => {
    const all = KAStore.get(STORE_KEY, {}) || {};
    return all[labKey] || {};
  };
  const saveDone = id => {
    const all = KAStore.get(STORE_KEY, {}) || {};
    all[labKey] = Object.assign({}, all[labKey], { [id]: true });
    KAStore.set(STORE_KEY, all);
  };

  let doneMap = loadState();

  const panel = elDiv('lab-missions');
  const head = elDiv('lm-head');
  const kicker = document.createElement('span');
  kicker.className = 'lm-kicker';
  const prog = document.createElement('span');
  prog.className = 'lm-prog';
  head.appendChild(kicker);
  head.appendChild(prog);
  panel.appendChild(head);

  const list = elDiv('lm-list');
  const rows = missions.map(m => {
    const item = elDiv('lm-item');
    const chk = document.createElement('span');
    chk.className = 'lm-check';
    chk.setAttribute('aria-hidden', 'true');
    chk.textContent = '\u2713';

    const body = elDiv('lm-body');
    const task = elDiv('lm-task');
    const hBtn = document.createElement('button');
    hBtn.type = 'button';
    hBtn.className = 'lm-hint-btn';
    const hTxt = elDiv('lm-hint-txt');
    hTxt.hidden = true;

    hBtn.addEventListener('click', () => {
      hTxt.hidden = !hTxt.hidden;
      syncHintBtn();
    });

    function syncHintBtn() {
      const en = isEn();
      hBtn.textContent = hTxt.hidden
        ? (en ? 'Need a hint?' : 'Butuh petunjuk?')
        : (en ? 'Hide hint' : 'Sembunyikan petunjuk');
    }

    body.appendChild(task);
    body.appendChild(hBtn);
    body.appendChild(hTxt);
    item.appendChild(chk);
    item.appendChild(body);
    list.appendChild(item);

    return { m, item, task, hBtn, hTxt, syncHintBtn };
  });

  panel.appendChild(list);
  host.appendChild(panel);

  function syncText() {
    const en = isEn();
    kicker.textContent = en ? '\u2697 Guided Inquiry Missions' : '\u2697 Misi Eksperimen Terpandu';
    let solved = 0;
    rows.forEach(r => {
      const ok = !!doneMap[r.m.id];
      if (ok) solved++;
      r.item.classList.toggle('done', ok);
      r.task.textContent = en ? r.m.en : r.m.idTxt;
      r.hTxt.textContent = en ? r.m.hintEn : r.m.hintId;
      r.hBtn.hidden = ok;
      if (ok) r.hTxt.hidden = true;
      r.syncHintBtn();
    });
    const allDone = solved === missions.length;
    prog.classList.toggle('all-done', allDone);
    prog.textContent = allDone
      ? (en ? '\u2713 All ' + solved + '/' + missions.length + ' Complete!' : '\u2713 Semua ' + solved + '/' + missions.length + ' Tuntas!')
      : (solved + '/' + missions.length + (en ? ' Completed' : ' Selesai'));
  }

  function check(state) {
    let changed = false;
    missions.forEach(m => {
      if (!doneMap[m.id] && m.test(state)) {
        doneMap[m.id] = true;
        saveDone(m.id);
        changed = true;
      }
    });
    if (changed) syncText();
  }

  syncText();
  window.addEventListener('ka:langchange', syncText);
  return { check, syncText };
}

/* ==========================================================================
   SIMULASI FISIKA 1 — Laboratorium Gerak Lurus (kinematika.html)
   Menampilkan grafik posisi-waktu (x-t) dan kecepatan-waktu (v-t) berdampingan
   untuk satu benda yang bergerak di sepanjang garis. Geser v0 dan a, lalu
   geret penanda waktu untuk membaca nilai di kedua grafik pada saat yang sama.
   Kemiringan x-t = kecepatan; kemiringan v-t = percepatan; luas di bawah v-t
   = perpindahan. Tiga hubungan itulah inti kinematika, dan di sini terlihat
   serempak.
   ========================================================================== */
function initGerakLurus() {
  const host = document.getElementById('widget-gerak');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const T = 8;                 // jendela waktu tampak (detik)
  const W = 360, H = 430;
  const PL = 38, PR = 14;
  const TY = 20, GH = 150, GAP = 46;        // graf-1 (x-t) atas
  const BY = TY + GH + GAP;                  // graf-2 (v-t)

  const gnum = v => {
    const r = Math.round(v * 100) / 100;
    const s = String(Object.is(r, -0) ? 0 : r).replace('-', '\u2212');
    return isEn() ? s : s.replace('.', ',');
  };
  const sx = t => PL + (t / T) * (W - PL - PR);

  let v0 = 6, a = 0, tp = 0;   // kecepatan awal, percepatan, waktu penanda
  const xOf = t => v0 * t + 0.5 * a * t * t;
  const vOf = t => v0 + a * t;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H, class: 'gl-svg', role: 'img',
    'aria-label': 'Grafik posisi-waktu dan kecepatan-waktu benda yang bergerak lurus'
  });
  const gGrid = svgEl('g', {}, svg);
  const nowLine = svgEl('line', { class: 'gl-now' }, svg);
  const xCurve = svgEl('path', { d: '', class: 'gl-curve' }, svg);
  const vLine = svgEl('line', { class: 'gl-curve' }, svg);
  const xBalik = svgEl('circle', { r: 4.5, class: 'gl-balik', display: 'none' }, svg);
  const vZero = svgEl('circle', { r: 4.5, class: 'gl-balik', display: 'none' }, svg);
  const xDot = svgEl('circle', { r: 5, class: 'gl-dot' }, svg);
  const vDot = svgEl('circle', { r: 5, class: 'gl-dot' }, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const sl = {};
  const slCfgs = [
    ['v0', 'Kecepatan awal v\u2080 (m/s)', 'Initial velocity v\u2080 (m/s)', -12, 12, 1, 6],
    ['a', 'Percepatan a (m/s\u00b2)', 'Acceleration a (m/s\u00b2)', -4, 4, 0.5, 0]
  ];
  slCfgs.forEach(cfg => {
    const row = elDiv('ctrl-row');
    const l = document.createElement('label');
    const out = document.createElement('output');
    row.appendChild(l); row.appendChild(out); controls.appendChild(row);
    const s = document.createElement('input');
    s.type = 'range'; s.min = String(cfg[3]); s.max = String(cfg[4]); s.step = String(cfg[5]); s.value = String(cfg[6]);
    controls.appendChild(s);
    sl[cfg[0]] = { input: s, out: out, label: l, idTxt: cfg[1], enTxt: cfg[2] };
    s.addEventListener('input', render);
  });

  const chips = elDiv('chips');
  const chipCfgs = [
    ['GLB', 'Uniform (a = 0)', 6, 0],
    ['Dipercepat', 'Accelerating', 0, 2],
    ['Diperlambat', 'Decelerating', 12, -2],
    ['Berbalik arah', 'Turning around', 9, -3]
  ];
  const chipBtns = chipCfgs.map(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip';
    b.addEventListener('click', () => {
      sl.v0.input.value = String(p[2]); sl.a.input.value = String(p[3]); render();
    });
    chips.appendChild(b);
    return { btn: b, idTxt: p[0], enTxt: p[1] };
  });
  controls.appendChild(chips);

  const probeRow = elDiv('ctrl-row');
  probeRow.innerHTML = '<label data-r="tplbl"></label><output data-r="tp"></output>';
  controls.appendChild(probeRow);
  const probe = document.createElement('input');
  probe.type = 'range'; probe.min = '0'; probe.max = String(T); probe.step = '0.2'; probe.value = '0';
  probe.addEventListener('input', () => { tp = parseFloat(probe.value); render(); });
  controls.appendChild(probe);

  const readout = elDiv('readout',
    '<div><span data-r="l_jenis"></span><b data-r="jenis"></b></div>' +
    '<div><span data-r="l_disp"></span><b data-r="disp"></b></div>' +
    '<div class="full"><span data-r="l_xeq"></span><b data-r="xeq"></b></div>' +
    '<div class="full"><span data-r="l_veq"></span><b data-r="veq"></b></div>' +
    '<div><span data-r="atlabel"></span><b data-r="xat"></b></div>' +
    '<div><span data-r="l_vat"></span><b data-r="vat"></b></div>');
  controls.appendChild(readout);

  const legend = elDiv('legend');
  controls.appendChild(legend);

  const note = elDiv('w-note');
  controls.appendChild(note);

  const body = elDiv('widget-body');
  const canvas = elDiv('widget-canvas');
  canvas.appendChild(svg);
  body.appendChild(canvas);
  body.appendChild(controls);
  mount.innerHTML = '';
  mount.appendChild(body);

  const q = sel => controls.querySelector(sel);

  function syncLabels() {
    const en = isEn();
    svg.setAttribute('aria-label', en
      ? 'Position-time and velocity-time graphs for an object in linear motion'
      : 'Grafik posisi-waktu dan kecepatan-waktu benda yang bergerak lurus');
    Object.values(sl).forEach(item => {
      const txt = en ? item.enTxt : item.idTxt;
      item.label.textContent = txt;
      item.input.setAttribute('aria-label', txt);
    });
    chipBtns.forEach(c => { c.btn.textContent = en ? c.enTxt : c.idTxt; });
    const tpLbl = en ? 'Time probe t (s)' : 'Penanda waktu t (s)';
    q('[data-r="tplbl"]').textContent = tpLbl;
    probe.setAttribute('aria-label', tpLbl);
    q('[data-r="l_jenis"]').textContent = en ? 'Motion type' : 'Jenis gerak';
    q('[data-r="l_disp"]').textContent = en ? 'Displacement 0\u2192t' : 'Perpindahan 0\u2192t';
    q('[data-r="l_xeq"]').textContent = en ? 'Position x(t)' : 'Posisi x(t)';
    q('[data-r="l_veq"]').textContent = en ? 'Velocity v(t)' : 'Kecepatan v(t)';
    q('[data-r="l_vat"]').textContent = en ? 'Velocity at t' : 'Kecepatan saat itu';
    legend.innerHTML = en
      ? '<span><i class="dot" style="background:var(--signal)"></i>x\u2013t &amp; v\u2013t</span>' +
        '<span><i class="dot" style="background:var(--medal)"></i>turning point (v = 0)</span>' +
        '<span><i class="dot" style="background:var(--chalk)"></i>time probe t</span>'
      : '<span><i class="dot" style="background:var(--signal)"></i>x\u2013t &amp; v\u2013t</span>' +
        '<span><i class="dot" style="background:var(--medal)"></i>titik balik (v = 0)</span>' +
        '<span><i class="dot" style="background:var(--chalk)"></i>penanda t</span>';
  }

  /* skala & gridline "bagus" */
  function nice(range) {
    const raw = range / 4;
    const pow = Math.pow(10, Math.floor(Math.log10(raw || 1)));
    const base = raw / pow;
    const m = base < 1.5 ? 1 : base < 3 ? 2 : base < 7 ? 5 : 10;
    return m * pow;
  }

  function render() {
    const en = isEn();
    v0 = parseFloat(sl.v0.input.value);
    a = parseFloat(sl.a.input.value);
    sl.v0.out.textContent = gnum(v0);
    sl.a.out.textContent = gnum(a);
    q('[data-r="tp"]').textContent = gnum(tp);

    /* rentang nilai */
    const tb = a !== 0 ? -v0 / a : null;
    const balik = (tb !== null && tb > 0 && tb < T) ? tb : null;
    const xsamp = [0, xOf(T)];
    if (balik !== null) xsamp.push(xOf(balik));
    let xmin = Math.min(0, ...xsamp), xmax = Math.max(0, ...xsamp);
    if (xmin === xmax) { xmin -= 1; xmax += 1; }
    const vmin = Math.min(0, vOf(0), vOf(T)), vmaxRaw = Math.max(0, vOf(0), vOf(T));
    let vlo = vmin, vhi = vmaxRaw; if (vlo === vhi) { vlo -= 1; vhi += 1; }

    const pyX = x => (TY + GH) - (x - xmin) / (xmax - xmin) * GH;
    const pyV = v => (BY + GH) - (v - vlo) / (vhi - vlo) * GH;

    /* grid + sumbu */
    gGrid.innerHTML = '';
    const frameX = (x1, y1, x2, y2, cls) => svgEl('line', { x1, y1, x2, y2, class: cls }, gGrid);
    for (let t = 0; t <= T; t += 2) {
      frameX(sx(t), TY, sx(t), TY + GH, 'gl-grid');
      frameX(sx(t), BY, sx(t), BY + GH, 'gl-grid');
      const tl1 = svgEl('text', { x: sx(t), y: TY + GH + 14, class: 'gl-tick', 'text-anchor': 'middle' }, gGrid); tl1.textContent = t;
      const tl2 = svgEl('text', { x: sx(t), y: BY + GH + 14, class: 'gl-tick', 'text-anchor': 'middle' }, gGrid); tl2.textContent = t;
    }
    const stepX = nice(xmax - xmin);
    for (let g = Math.ceil(xmin / stepX) * stepX; g <= xmax + 1e-9; g += stepX) {
      frameX(PL, pyX(g), W - PR, pyX(g), Math.abs(g) < 1e-9 ? 'gl-axis' : 'gl-grid');
      const tt = svgEl('text', { x: PL - 5, y: pyX(g) + 3, class: 'gl-tick', 'text-anchor': 'end' }, gGrid); tt.textContent = gnum(g);
    }
    const stepV = nice(vhi - vlo);
    for (let g = Math.ceil(vlo / stepV) * stepV; g <= vhi + 1e-9; g += stepV) {
      frameX(PL, pyV(g), W - PR, pyV(g), Math.abs(g) < 1e-9 ? 'gl-axis' : 'gl-grid');
      const tt = svgEl('text', { x: PL - 5, y: pyV(g) + 3, class: 'gl-tick', 'text-anchor': 'end' }, gGrid); tt.textContent = gnum(g);
    }
    svgEl('text', { x: PL - 2, y: TY - 7, class: 'gl-axislbl' }, gGrid).textContent = 'x (m)';
    svgEl('text', { x: PL - 2, y: BY - 7, class: 'gl-axislbl' }, gGrid).textContent = 'v (m/s)';
    svgEl('text', { x: W - PR, y: TY + GH + 28, class: 'gl-tick', 'text-anchor': 'end' }, gGrid).textContent = 't (s)';
    svgEl('text', { x: W - PR, y: BY + GH + 28, class: 'gl-tick', 'text-anchor': 'end' }, gGrid).textContent = 't (s)';

    let d = '';
    for (let i = 0; i <= 160; i++) { const t = T * i / 160; d += (i ? ' L ' : 'M ') + sx(t).toFixed(1) + ' ' + pyX(xOf(t)).toFixed(1); }
    xCurve.setAttribute('d', d);
    vLine.setAttribute('x1', sx(0)); vLine.setAttribute('y1', pyV(vOf(0)));
    vLine.setAttribute('x2', sx(T)); vLine.setAttribute('y2', pyV(vOf(T)));

    if (balik !== null) {
      xBalik.setAttribute('display', ''); vZero.setAttribute('display', '');
      xBalik.setAttribute('cx', sx(balik)); xBalik.setAttribute('cy', pyX(xOf(balik)));
      vZero.setAttribute('cx', sx(balik)); vZero.setAttribute('cy', pyV(0));
    } else { xBalik.setAttribute('display', 'none'); vZero.setAttribute('display', 'none'); }

    nowLine.setAttribute('x1', sx(tp)); nowLine.setAttribute('y1', TY);
    nowLine.setAttribute('x2', sx(tp)); nowLine.setAttribute('y2', BY + GH);
    xDot.setAttribute('cx', sx(tp)); xDot.setAttribute('cy', pyX(xOf(tp)));
    vDot.setAttribute('cx', sx(tp)); vDot.setAttribute('cy', pyV(vOf(tp)));

    let jenis;
    if (v0 === 0 && a === 0) jenis = en ? 'At rest' : 'Diam';
    else if (a === 0) jenis = en ? 'Uniform (constant v)' : 'GLB (v tetap)';
    else if (v0 === 0 || v0 * a > 0) jenis = en ? 'UAM (accelerating)' : 'GLBB dipercepat';
    else jenis = en ? 'UAM (decelerating)' : 'GLBB diperlambat';

    const xeq = (() => {
      const t1 = v0 === 0 ? '' : gnum(v0) + 't';
      const half = a / 2;
      const t2 = a === 0 ? '' : (half === 1 ? '' : half === -1 ? '\u2212' : gnum(half)) + 't\u00b2';
      if (!t1 && !t2) return '0';
      if (t1 && t2) return t1 + (half < 0 ? ' \u2212 ' : ' + ') + t2.replace('\u2212', '');
      return (t1 || t2);
    })();
    const veq = (() => {
      if (a === 0) return gnum(v0);
      const t2 = (a === 1 ? '' : a === -1 ? '\u2212' : gnum(a)) + 't';
      if (v0 === 0) return t2;
      return gnum(v0) + (a < 0 ? ' \u2212 ' : ' + ') + t2.replace('\u2212', '');
    })();

    q('[data-r="jenis"]').textContent = jenis;
    q('[data-r="xeq"]').textContent = 'x = ' + xeq;
    q('[data-r="veq"]').textContent = 'v = ' + veq;
    q('[data-r="disp"]').textContent = gnum(xOf(tp)) + ' m';
    q('[data-r="atlabel"]').textContent = (en ? 'Position at t = ' : 'Posisi di t = ') + gnum(tp) + ' s';
    q('[data-r="xat"]').textContent = gnum(xOf(tp)) + ' m';
    q('[data-r="vat"]').textContent = gnum(vOf(tp)) + ' m/s';

    let n;
    if (en) {
      n = 'The slope of the x\u2013t graph at any instant equals velocity v; the slope of the v\u2013t graph equals acceleration a (' + gnum(a) + ' m/s\u00b2, constant). The area under v\u2013t up to t equals the displacement.';
      if (balik !== null) n += ' Notice the gold dot: at t = ' + gnum(balik) + ' s velocity hits zero and the object reverses direction \u2014 the x\u2013t curve reaches its peak/valley there, after which distance keeps growing while displacement shrinks.';
      else if (a === 0) n += ' Because a = 0, the x\u2013t graph is a straight line (constant slope) and the v\u2013t graph is horizontal.';
    } else {
      n = 'Kemiringan grafik x\u2013t di suatu titik sama dengan kecepatan v di saat itu; kemiringan grafik v\u2013t sama dengan percepatan a (' + gnum(a) + ' m/s\u00b2, tetap). Luas di bawah grafik v\u2013t sampai t sama dengan perpindahannya.';
      if (balik !== null) n += ' Perhatikan titik emas: di t = ' + gnum(balik) + ' s kecepatan nol, benda berhenti sesaat lalu berbalik arah \u2014 di situ grafik x\u2013t mencapai puncak/lembah, dan setelahnya jarak tempuh terus bertambah meski perpindahan mengecil.';
      else if (a === 0) n += ' Karena a = 0, grafik x\u2013t berupa garis lurus (kemiringan tetap) dan grafik v\u2013t mendatar.';
    }
    note.textContent = n;
    if (missions) missions.check({ v0, a, tp, balik, vAt: vOf(tp) });
  }

  const missions = createLabMissions(host, 'gerak-lurus', [
    {
      id: 'm1',
      idTxt: 'Misi 1: Buat Gerak Lurus Beraturan (GLB) maju (a = 0, v\u2080 > 0) lalu geser penanda waktu ke t \u2265 4 s.',
      en: 'Mission 1: Create forward Uniform Motion (a = 0, v\u2080 > 0) and drag the time probe to t \u2265 4 s.',
      hintId: 'Atur percepatan a = 0, kecepatan awal v\u2080 positif, lalu geser slider "Penanda waktu t" ke 4 s atau lebih.',
      hintEn: 'Set acceleration a = 0, positive initial velocity v\u2080, then drag "Time probe t" to 4 s or beyond.',
      test: s => s.a === 0 && s.v0 > 0 && s.tp >= 4
    },
    {
      id: 'm2',
      idTxt: 'Misi 2: Munculkan Titik Balik Emas \u2014 buat benda melaju positif lalu berbalik arah sebelum t = 8 s.',
      en: 'Mission 2: Trigger the Gold Turning Point \u2014 launch forward and reverse direction before t = 8 s.',
      hintId: 'Buat v\u2080 positif dan percepatan a negatif agar benda diperlambat hingga berhenti lalu mundur (mis. v\u2080 = 9, a = \u22123).',
      hintEn: 'Make v\u2080 positive and acceleration a negative so it slows, stops, and reverses (e.g. v\u2080 = 9, a = \u22123).',
      test: s => s.v0 > 0 && s.a < 0 && s.balik !== null
    },
    {
      id: 'm3',
      idTxt: 'Misi 3: Tangkap momen berhenti sesaat \u2014 geser penanda t tepat ke titik balik hingga |v(t)| \u2264 0,2 m/s.',
      en: 'Mission 3: Catch the exact turnaround instant \u2014 move time probe t onto the turning point so |v(t)| \u2264 0.2 m/s.',
      hintId: 'Setelah titik balik muncul (t_balik = \u2212v\u2080/a), geser penanda waktu t tepat ke nilai tersebut dan lihat v(t) = 0!',
      hintEn: 'Once a turning point appears (t_turn = \u2212v\u2080/a), move time probe t right onto it and observe v(t) = 0!',
      test: s => s.balik !== null && Math.abs(s.vAt) <= 0.25 && s.tp > 0.2
    }
  ]);

  syncLabels();
  render();
  window.addEventListener('ka:langchange', () => { syncLabels(); render(); });
}

/* ==========================================================================
   EKSPERIMEN PIKIRAN INTERAKTIF (Gedankenexperiment di Beranda)
   ========================================================================== */
function initGedanken() {
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const btnText = shown => isEn()
    ? (shown ? 'Hide Explanation' : 'Reveal Physicist\u2019s Answer \u2192')
    : (shown ? 'Sembunyikan Penjelasan' : 'Ungkap Jawaban Fisikawan \u2192');

  document.querySelectorAll('[data-gedanken-group]').forEach(group => {
    const tabs = group.querySelectorAll('.gedanken-tab');
    const panels = group.querySelectorAll('.gedanken-panel');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.target;
        tabs.forEach(t => t.classList.toggle('active', t === tab));
        panels.forEach(p => p.classList.toggle('active', p.dataset.panel === target));
      });
    });
    const syncBtns = () => {
      group.querySelectorAll('.gedanken-reveal-btn').forEach(btn => {
        const ans = btn.parentElement.querySelector('.gedanken-answer');
        if (ans) btn.textContent = btnText(!ans.hidden);
      });
    };
    group.querySelectorAll('.gedanken-reveal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const ans = btn.parentElement.querySelector('.gedanken-answer');
        if (!ans) return;
        const willShow = ans.hidden;
        ans.hidden = !willShow;
        btn.textContent = btnText(willShow);
      });
    });
    syncBtns();
    window.addEventListener('ka:langchange', syncBtns);
  });
}

/* ==========================================================================
   SIMULASI FISIKA 2 — Laboratorium Gerak Parabola & Gravitasi Planet
   (kinematika.html)
   ========================================================================== */
function initParabolaFisika() {
  const host = document.getElementById('widget-parabola-fisika');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const W = 420, H = 265, PL = 42, PR = 18, PT = 22, PB = 34;
  let v0 = 20, deg = 45, g = 9.8, uProg = 0.45, showGhost = true;
  let animId = null;

  const gfmt = (v, dec = 2) => {
    const m = Math.pow(10, dec);
    const r = Math.round(v * m) / m;
    const s = String(Object.is(r, -0) ? 0 : r).replace('-', '\u2212');
    return isEn() ? s : s.replace('.', ',');
  };

  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'gl-svg',
    role: 'img',
    'aria-label': 'Simulasi lintasan gerak parabola dengan vektor kecepatan mendatar dan vertikal'
  });

  const defs = svgEl('defs', {}, svg);
  const mkArrow = (id, color) => {
    const m = svgEl('marker', {
      id, viewBox: '0 0 10 10', refX: '8', refY: '5',
      markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse'
    }, defs);
    svgEl('path', { d: 'M 0 1.5 L 9 5 L 0 8.5 z', fill: color }, m);
  };
  mkArrow('pj-arr-vx', '#466c45');
  mkArrow('pj-arr-vy', '#8f6428');

  const gGrid = svgEl('g', {}, svg);
  const ghostPath = svgEl('path', { d: '', class: 'pj-ghost' }, svg);
  const mainPath = svgEl('path', { d: '', class: 'pj-curve' }, svg);
  const apexDot = svgEl('circle', { r: 4.5, class: 'pj-apex' }, svg);
  const vxVec = svgEl('line', { class: 'pj-vx', 'marker-end': 'url(#pj-arr-vx)' }, svg);
  const vyVec = svgEl('line', { class: 'pj-vy', 'marker-end': 'url(#pj-arr-vy)' }, svg);
  const ball = svgEl('circle', { r: 6, class: 'pj-ball' }, svg);

  const controls = elDiv('widget-controls');
  const sl = {};
  [['v0', 'Kelajuan awal v\u2080 (m/s)', 'Initial speed v\u2080 (m/s)', 8, 30, 1, 20],
   ['deg', 'Sudut elevasi \u03b8 (\u00b0)', 'Launch angle \u03b8 (\u00b0)', 15, 80, 5, 45]].forEach(cfg => {
    const row = elDiv('ctrl-row');
    const l = document.createElement('label');
    const out = document.createElement('output');
    row.appendChild(l); row.appendChild(out); controls.appendChild(row);
    const s = document.createElement('input');
    s.type = 'range'; s.min = String(cfg[3]); s.max = String(cfg[4]); s.step = String(cfg[5]); s.value = String(cfg[6]);
    controls.appendChild(s);
    sl[cfg[0]] = { input: s, out, label: l, idTxt: cfg[1], enTxt: cfg[2] };
    s.addEventListener('input', () => { stopAnim(); render(); });
  });

  const planetChips = elDiv('chips');
  const planets = [
    ['Bumi (9,8)', 'Earth (9.8)', 9.8],
    ['Soal SMA (10)', 'Exam g = 10', 10],
    ['Mars (3,7)', 'Mars (3.7)', 3.71],
    ['Bulan (1,6)', 'Moon (1.6)', 1.62]
  ];
  const planetBtns = planets.map((p, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (idx === 0 ? ' active' : '');
    b.addEventListener('click', () => {
      stopAnim();
      g = p[2];
      planetChips.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === b));
      render();
    });
    planetChips.appendChild(b);
    return { btn: b, idTxt: p[0], enTxt: p[1] };
  });
  controls.appendChild(planetChips);

  const probeRow = elDiv('ctrl-row');
  probeRow.innerHTML = '<label data-r="tplbl"></label><output data-r="tp"></output>';
  controls.appendChild(probeRow);
  const probe = document.createElement('input');
  probe.type = 'range'; probe.min = '0'; probe.max = '1'; probe.step = '0.01'; probe.value = '0.45';
  probe.addEventListener('input', () => { stopAnim(); uProg = parseFloat(probe.value); render(); });
  controls.appendChild(probe);

  const btnRow = elDiv('sim-btn-row');
  const playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.className = 'sim-action-btn';
  const ghostBtn = document.createElement('button');
  ghostBtn.type = 'button';
  ghostBtn.className = 'sim-action-btn gold active';
  btnRow.appendChild(playBtn);
  btnRow.appendChild(ghostBtn);
  controls.appendChild(btnRow);

  ghostBtn.addEventListener('click', () => {
    showGhost = !showGhost;
    ghostBtn.classList.toggle('active', showGhost);
    render();
  });

  function syncPlayLabel() {
    const en = isEn();
    playBtn.textContent = animId
      ? (en ? '\u23f8 Pause' : '\u23f8 Jeda')
      : (en ? '\u25b6 Launch' : '\u25b6 Putar Peluncuran');
  }

  function stopAnim() {
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    syncPlayLabel();
  }

  playBtn.addEventListener('click', () => {
    if (animId) { stopAnim(); return; }
    uProg = 0;
    probe.value = '0';
    let last = performance.now();
    const rad = deg * Math.PI / 180;
    const tTot = Math.max(0.6, (2 * v0 * Math.sin(rad)) / g);
    const durMs = Math.min(4200, Math.max(1500, tTot * 520));
    const tick = now => {
      const dt = now - last; last = now;
      uProg = Math.min(1, uProg + dt / durMs);
      probe.value = String(uProg);
      render();
      if (uProg < 1) animId = requestAnimationFrame(tick);
      else stopAnim();
    };
    animId = requestAnimationFrame(tick);
    syncPlayLabel();
  });

  const readout = elDiv('readout',
    '<div><span data-r="l_range"></span><b data-r="range"></b></div>' +
    '<div><span data-r="l_hmaks"></span><b data-r="hmaks"></b></div>' +
    '<div><span data-r="l_ttot"></span><b data-r="ttot"></b></div>' +
    '<div><span>(v\u2080\u2093 , v\u2080\u1d67)</span><b data-r="vcomp"></b></div>' +
    '<div><span data-r="l_pos"></span><b data-r="pos"></b></div>' +
    '<div><span data-r="l_spd"></span><b data-r="spd"></b></div>');
  controls.appendChild(readout);

  const legend = elDiv('legend');
  controls.appendChild(legend);

  const note = elDiv('w-note');
  controls.appendChild(note);

  const body = elDiv('widget-body');
  const canvas = elDiv('widget-canvas');
  canvas.appendChild(svg);
  body.appendChild(canvas);
  body.appendChild(controls);
  mount.innerHTML = '';
  mount.appendChild(body);

  const q = sel => controls.querySelector(sel);

  function syncLabels() {
    const en = isEn();
    svg.setAttribute('aria-label', en
      ? 'Projectile trajectory simulation with horizontal and vertical velocity vectors'
      : 'Simulasi lintasan gerak parabola dengan vektor kecepatan mendatar dan vertikal');
    Object.values(sl).forEach(item => {
      const txt = en ? item.enTxt : item.idTxt;
      item.label.textContent = txt;
      item.input.setAttribute('aria-label', txt);
    });
    planetBtns.forEach(p => { p.btn.textContent = en ? p.enTxt : p.idTxt; });
    const tpLbl = en ? 'Time in flight' : 'Posisi waktu di udara';
    q('[data-r="tplbl"]').textContent = tpLbl;
    probe.setAttribute('aria-label', tpLbl);
    syncPlayLabel();
    ghostBtn.textContent = en ? 'Compare (90\u00b0\u2212\u03b8)' : 'Bandingkan (90\u00b0\u2212\u03b8)';
    q('[data-r="l_range"]').textContent = en ? 'Range R' : 'Jangkauan R';
    q('[data-r="l_hmaks"]').textContent = en ? 'Max height h' : 'Tinggi maks h';
    q('[data-r="l_ttot"]').textContent = en ? 'Flight time' : 'Waktu udara';
    q('[data-r="l_pos"]').textContent = en ? 'Position at t' : 'Posisi saat t';
    q('[data-r="l_spd"]').textContent = en ? 'Speed |v(t)|' : 'Kelajuan |v(t)|';
    legend.innerHTML = en
      ? '<span><i class="dot" style="background:var(--tier-mudah)"></i>constant v\u2093 (uniform)</span>' +
        '<span><i class="dot" style="background:var(--medal)"></i>changing v\u1d67 &amp; angle 90\u00b0\u2212\u03b8</span>'
      : '<span><i class="dot" style="background:var(--tier-mudah)"></i>v\u2093 tetap (GLB)</span>' +
        '<span><i class="dot" style="background:var(--medal)"></i>v\u1d67 berubah &amp; sudut 90\u00b0\u2212\u03b8</span>';
  }

  const niceStep = range => {
    const raw = Math.max(1, range / 4);
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const b = raw / pow;
    return (b < 1.6 ? 1 : b < 3.5 ? 2 : b < 7.5 ? 5 : 10) * pow;
  };

  function render() {
    const en = isEn();
    v0 = parseFloat(sl.v0.input.value);
    deg = parseFloat(sl.deg.input.value);
    sl.v0.out.textContent = gfmt(v0, 0) + ' m/s';
    sl.deg.out.textContent = gfmt(deg, 0) + '\u00b0';

    const rad = deg * Math.PI / 180;
    const vx = v0 * Math.cos(rad);
    const vy0 = v0 * Math.sin(rad);
    const tTot = (2 * vy0) / g;
    const R = vx * tTot;
    const hMax = (vy0 * vy0) / (2 * g);

    const degG = 90 - deg;
    const radG = degG * Math.PI / 180;
    const vxG = v0 * Math.cos(radG);
    const vy0G = v0 * Math.sin(radG);
    const tTotG = (2 * vy0G) / g;
    const RG = vxG * tTotG;
    const hMaxG = (vy0G * vy0G) / (2 * g);

    const maxX = Math.max(30, R, showGhost ? RG : 0) * 1.08;
    const maxY = Math.max(15, hMax, showGhost ? hMaxG : 0) * 1.18;
    const GW = W - PL - PR, GH = H - PT - PB;
    const sx = x => PL + (x / maxX) * GW;
    const sy = y => (PT + GH) - (y / maxY) * GH;

    gGrid.innerHTML = '';
    const stX = niceStep(maxX), stY = niceStep(maxY);
    for (let x = 0; x <= maxX; x += stX) {
      svgEl('line', { x1: sx(x), y1: PT, x2: sx(x), y2: PT + GH, class: 'pj-grid' }, gGrid);
      svgEl('text', { x: sx(x), y: PT + GH + 15, class: 'gl-tick', 'text-anchor': 'middle' }, gGrid).textContent = gfmt(x, 0);
    }
    for (let y = 0; y <= maxY; y += stY) {
      svgEl('line', { x1: PL, y1: sy(y), x2: PL + GW, y2: sy(y), class: y === 0 ? 'pj-ground' : 'pj-grid' }, gGrid);
      svgEl('text', { x: PL - 6, y: sy(y) + 3, class: 'gl-tick', 'text-anchor': 'end' }, gGrid).textContent = gfmt(y, 0);
    }
    svgEl('text', { x: PL, y: PT - 7, class: 'gl-axislbl' }, gGrid).textContent = 'y (m)';
    svgEl('text', { x: PL + GW, y: PT + GH + 28, class: 'gl-tick', 'text-anchor': 'end' }, gGrid).textContent = 'x (m)';

    let dMain = '';
    for (let i = 0; i <= 90; i++) {
      const t = tTot * (i / 90);
      const px = vx * t, py = Math.max(0, vy0 * t - 0.5 * g * t * t);
      dMain += (i ? ' L ' : 'M ') + sx(px).toFixed(1) + ' ' + sy(py).toFixed(1);
    }
    mainPath.setAttribute('d', dMain);

    if (showGhost && Math.abs(deg - 45) > 0.5) {
      let dG = '';
      for (let i = 0; i <= 90; i++) {
        const t = tTotG * (i / 90);
        const px = vxG * t, py = Math.max(0, vy0G * t - 0.5 * g * t * t);
        dG += (i ? ' L ' : 'M ') + sx(px).toFixed(1) + ' ' + sy(py).toFixed(1);
      }
      ghostPath.setAttribute('d', dG);
      ghostPath.setAttribute('display', '');
    } else {
      ghostPath.setAttribute('display', 'none');
    }

    apexDot.setAttribute('cx', sx(R / 2).toFixed(1));
    apexDot.setAttribute('cy', sy(hMax).toFixed(1));

    const tNow = uProg * tTot;
    const xNow = vx * tNow;
    const yNow = Math.max(0, vy0 * tNow - 0.5 * g * tNow * tNow);
    const vyNow = vy0 - g * tNow;
    const spdNow = Math.hypot(vx, vyNow);

    const bx = sx(xNow), by = sy(yNow);
    ball.setAttribute('cx', bx.toFixed(1));
    ball.setAttribute('cy', by.toFixed(1));

    const vScale = 1.65;
    vxVec.setAttribute('x1', bx.toFixed(1));
    vxVec.setAttribute('y1', by.toFixed(1));
    vxVec.setAttribute('x2', (bx + vx * vScale).toFixed(1));
    vxVec.setAttribute('y2', by.toFixed(1));
    vxVec.setAttribute('display', vx > 0.4 ? '' : 'none');

    if (Math.abs(vyNow) > 0.6) {
      vyVec.setAttribute('display', '');
      vyVec.setAttribute('x1', bx.toFixed(1));
      vyVec.setAttribute('y1', by.toFixed(1));
      vyVec.setAttribute('x2', bx.toFixed(1));
      vyVec.setAttribute('y2', (by - vyNow * vScale).toFixed(1));
    } else {
      vyVec.setAttribute('display', 'none');
    }

    q('[data-r="tp"]').textContent = 't = ' + gfmt(tNow, 2) + ' s';
    q('[data-r="range"]').textContent = gfmt(R, 1) + ' m';
    q('[data-r="hmaks"]').textContent = gfmt(hMax, 1) + ' m';
    q('[data-r="ttot"]').textContent = gfmt(tTot, 2) + ' s';
    q('[data-r="vcomp"]').textContent = gfmt(vx, 1) + ' ; ' + gfmt(vy0, 1);
    q('[data-r="pos"]').textContent = '(' + gfmt(xNow, 1) + ', ' + gfmt(yNow, 1) + ') m';
    q('[data-r="spd"]').textContent = gfmt(spdNow, 1) + ' m/s';

    if (en) {
      note.textContent = showGhost && Math.abs(deg - 45) > 0.5
        ? 'Watch the green horizontal arrow v\u2093 stay constant in length while v\u1d67 shrinks to zero at the gold apex and then flips downward. The dashed gold arc shows the complementary angle ' + degG + '\u00b0 \u2014 landing at the exact same range R = ' + gfmt(R, 1) + ' m!'
        : 'At 45\u00b0, the horizontal range reaches its maximum R = v\u2080\u00b2/g = ' + gfmt(R, 1) + ' m on level ground.';
    } else {
      note.textContent = showGhost && Math.abs(deg - 45) > 0.5
        ? 'Perhatikan panah hijau mendatar v\u2093 yang panjangnya tidak pernah berubah, sementara v\u1d67 menyusut menjadi nol di puncak emas lalu berbalik ke bawah. Kurva putus-putus emas adalah sudut komplemen ' + degG + '\u00b0 \u2014 mendarat di jangkauan R = ' + gfmt(R, 1) + ' m yang persis sama!'
        : 'Pada sudut 45\u00b0, jangkauan mendatar mencapai nilai maksimum R = v\u2080\u00b2/g = ' + gfmt(R, 1) + ' m untuk permukaan datar.';
    }
    if (missions) missions.check({ v0, deg, g, R, hMax, showGhost });
  }

  const missions = createLabMissions(host, 'parabola', [
    {
      id: 'm1',
      idTxt: 'Misi 1: Buktikan sudut komplemen \u2014 aktifkan "Bandingkan (90\u00b0\u2212\u03b8)" lalu atur \u03b8 = 30\u00b0 atau 60\u00b0 dan amati jangkauan R yang identik.',
      en: 'Mission 1: Verify complementary angles \u2014 enable "Compare (90\u00b0\u2212\u03b8)" and set \u03b8 = 30\u00b0 or 60\u00b0 to see identical range R.',
      hintId: 'Pastikan tombol emas "Bandingkan (90\u00b0\u2212\u03b8)" aktif, lalu geser sudut elevasi ke 30\u00b0 atau 60\u00b0.',
      hintEn: 'Keep the gold "Compare (90\u00b0\u2212\u03b8)" button active, then set launch angle to 30\u00b0 or 60\u00b0.',
      test: s => s.showGhost && (s.deg === 30 || s.deg === 60)
    },
    {
      id: 'm2',
      idTxt: 'Misi 2: Capai jangkauan maksimum R \u2265 80 m di gravitasi Bumi (g = 9,8 atau 10) memakai sudut optimal 45\u00b0.',
      en: 'Mission 2: Achieve range R \u2265 80 m under Earth gravity (g = 9.8 or 10) using the optimal 45\u00b0 angle.',
      hintId: 'Pilih Bumi (9,8) atau Soal SMA (10), atur sudut \u03b8 = 45\u00b0, lalu naikkan v\u2080 hingga \u2265 29 m/s.',
      hintEn: 'Select Earth (9.8) or Exam g = 10, set \u03b8 = 45\u00b0, and raise v\u2080 to at least 29 m/s.',
      test: s => s.g >= 9 && s.deg === 45 && s.R >= 80
    },
    {
      id: 'm3',
      idTxt: 'Misi 3: Uji gravitasi rendah \u2014 pindah ke Bulan (g = 1,62) dan buat tinggi puncak menembus h \u2265 100 m!',
      en: 'Mission 3: Test low gravity \u2014 switch to the Moon (g = 1.62) and reach a peak height h \u2265 100 m!',
      hintId: 'Klik preset "Bulan (1,6)", lalu naikkan sudut elevasi \u03b8 dan/atau v\u2080 sampai tinggi maks h \u2265 100 m.',
      hintEn: 'Click the "Moon (1.6)" chip, then increase \u03b8 and/or v\u2080 until max height h \u2265 100 m.',
      test: s => s.g < 2 && s.hMax >= 100
    }
  ]);

  syncLabels();
  render();
  window.addEventListener('ka:langchange', () => { syncLabels(); render(); });
}

/* ==========================================================================
   SIMULASI FISIKA 3 — Mesin Penebak Rumus via Analisis Dimensi
   (fundamental.html)
   ========================================================================== */
function initDimensiLab() {
  const host = document.getElementById('widget-dimensi');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';

  const CASES = [
    {
      nameId: 'Bandul Sederhana (Periode T)',
      nameEn: 'Simple Pendulum (Period T)',
      sym: 'T',
      target: [0, 0, 1],
      step: 0.5, min: -1, max: 1,
      init: [1, 0.5, -0.5],
      ans: [0.5, 0, -0.5],
      vars: [
        { sym: 'L', id: 'Pangkat panjang tali L [L\u00b9]', en: 'Exponent of length L [L\u00b9]', dim: [0, 1, 0] },
        { sym: 'm', id: 'Pangkat massa beban m [M\u00b9]', en: 'Exponent of bob mass m [M\u00b9]', dim: [1, 0, 0] },
        { sym: 'g', id: 'Pangkat gravitasi g [L\u00b9 T\u207b\u00b2]', en: 'Exponent of gravity g [L\u00b9 T\u207b\u00b2]', dim: [0, 1, -2] }
      ],
      insightId: 'T \u221d \u221a(L/g). Kejutan besar: pangkat massa m harus 0 karena target [T] sama sekali tidak memuat [M]! Tanpa menyentuh Hukum Newton, kamu baru saja membuktikan bahwa ayunan bandul tidak bergantung pada massa bebannya.',
      insightEn: 'T \u221d \u221a(L/g). Huge surprise: the exponent of mass m must be 0 because target [T] contains no [M]! Without touching Newton’s Laws, you just proved that a pendulum’s period does not depend on its bob mass.'
    },
    {
      nameId: 'Gelombang Dawai Gitar (Kelajuan v)',
      nameEn: 'Guitar String Wave (Speed v)',
      sym: 'v',
      target: [0, 1, -1],
      step: 0.5, min: -1, max: 1,
      init: [1, -1, 0.5],
      ans: [0.5, -0.5, 0],
      vars: [
        { sym: 'F', id: 'Pangkat gaya tegang F [M\u00b9 L\u00b9 T\u207b\u00b2]', en: 'Exponent of tension F [M\u00b9 L\u00b9 T\u207b\u00b2]', dim: [1, 1, -2] },
        { sym: '\u03bc', id: 'Pangkat rapat massa \u03bc=m/L [M\u00b9 L\u207b\u00b9]', en: 'Exponent of linear density \u03bc=m/L [M\u00b9 L\u207b\u00b9]', dim: [1, -1, 0] },
        { sym: 'L', id: 'Pangkat panjang senar L [L\u00b9]', en: 'Exponent of string length L [L\u00b9]', dim: [0, 1, 0] }
      ],
      insightId: 'v = \u221a(F/\u03bc). Itulah sebabnya saat menyetem gitar menjadi nada lebih tinggi (mempercepat gelombang), kamu mengencangkan putaran senar (memperbesar F) dan senar nada rendah dibuat lebih tebal (\u03bc besar).',
      insightEn: 'v = \u221a(F/\u03bc). That is why tuning a guitar string to a higher pitch (faster wave speed) means tightening its tension F, while bass strings are wound thicker (larger \u03bc).'
    },
    {
      nameId: 'Ledakan G.I. Taylor (Jari-jari R)',
      nameEn: 'G.I. Taylor Blast Wave (Radius R)',
      sym: 'R',
      target: [0, 1, 0],
      step: 0.2, min: -0.6, max: 0.6,
      init: [0.4, 0.2, -0.2],
      ans: [0.2, 0.4, -0.2],
      vars: [
        { sym: 'E', id: 'Pangkat energi E [M\u00b9 L\u00b2 T\u207b\u00b2]', en: 'Exponent of energy E [M\u00b9 L\u00b2 T\u207b\u00b2]', dim: [1, 2, -2] },
        { sym: 't', id: 'Pangkat waktu t [T\u00b9]', en: 'Exponent of time t [T\u00b9]', dim: [0, 0, 1] },
        { sym: '\u03c1', id: 'Pangkat rapat udara \u03c1 [M\u00b9 L\u207b\u00b3]', en: 'Exponent of air density \u03c1 [M\u00b9 L\u207b\u00b3]', dim: [1, -3, 0] }
      ],
      insightId: 'R \u221d (E\u00b7t\u00b2/\u03c1)^(1/5). Hanya berbekal foto majalah yang mencantumkan ukuran bola api R dan waktu milidetik t, fisikawan Inggris G.I. Taylor berhasil menaksir energi rahasia bom atom Trinity pada 1947!',
      insightEn: 'R \u221d (E\u00b7t\u00b2/\u03c1)^(1/5). Using only magazine photographs showing fireball radius R and millisecond timestamps t, British physicist G.I. Taylor deduced the classified energy yield of the 1945 Trinity test!'
    }
  ];

  let idx = 0;
  let pwr = CASES[0].init.slice();

  const fmtP = x => {
    const r = Math.round(x * 100) / 100;
    const s = String(Object.is(r, -0) ? 0 : r).replace('-', '\u2212');
    return isEn() ? s : s.replace('.', ',');
  };

  const wrap = elDiv('dim-lab-wrap');
  const chips = elDiv('chips');
  const stageBox = elDiv('dim-formula-box');
  const statusBox = elDiv('dim-status');
  const slWrap = elDiv('widget-controls');
  const btnRow = elDiv('sim-btn-row');
  const solveBtn = document.createElement('button');
  solveBtn.type = 'button';
  solveBtn.className = 'sim-action-btn gold';
  btnRow.appendChild(solveBtn);

  const chipBtns = CASES.map((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (i === 0 ? ' active' : '');
    b.addEventListener('click', () => {
      idx = i;
      pwr = CASES[i].init.slice();
      chips.querySelectorAll('.chip').forEach((el, k) => el.classList.toggle('active', k === i));
      buildSliders();
      render();
    });
    chips.appendChild(b);
    return b;
  });

  solveBtn.addEventListener('click', () => {
    pwr = CASES[idx].ans.slice();
    buildSliders();
    render();
  });

  function syncChrome() {
    const en = isEn();
    solveBtn.textContent = en ? '\ud83d\udca1 Match Exact Exponents' : '\ud83d\udca1 Cocokkan Pangkat yang Tepat';
    chipBtns.forEach((b, i) => { b.textContent = en ? CASES[i].nameEn : CASES[i].nameId; });
  }

  function buildSliders() {
    const en = isEn();
    slWrap.innerHTML = '';
    const c = CASES[idx];
    c.vars.forEach((v, k) => {
      const txt = en ? v.en : v.id;
      const row = elDiv('ctrl-row');
      const l = document.createElement('label'); l.textContent = txt;
      const out = document.createElement('output'); out.textContent = fmtP(pwr[k]);
      row.appendChild(l); row.appendChild(out);
      slWrap.appendChild(row);
      const s = document.createElement('input');
      s.type = 'range';
      s.min = String(c.min); s.max = String(c.max); s.step = String(c.step);
      s.value = String(pwr[k]);
      s.setAttribute('aria-label', txt);
      s.addEventListener('input', () => {
        pwr[k] = parseFloat(s.value);
        out.textContent = fmtP(pwr[k]);
        render();
      });
      slWrap.appendChild(s);
    });
  }

  function fmtDim(arr) {
    return ['M', 'L', 'T'].map((s, i) => s + '^(' + fmtP(arr[i]) + ')').join(' \u00b7 ');
  }

  function render() {
    const en = isEn();
    const c = CASES[idx];
    const got = [0, 0, 0];
    c.vars.forEach((v, k) => {
      got[0] += v.dim[0] * pwr[k];
      got[1] += v.dim[1] * pwr[k];
      got[2] += v.dim[2] * pwr[k];
    });
    const expr = c.vars.map((v, k) => v.sym + '^(' + fmtP(pwr[k]) + ')').join(' \u00b7 ');
    stageBox.innerHTML =
      '<div class="dim-formula-big">' + c.sym + ' \u221d ' + expr + '</div>' +
      '<div class="dim-target-row">' + (en ? 'Your dimensions: ' : 'Dimensi hasilmu: ') +
      '<strong>[' + fmtDim(got) + ']</strong> &nbsp;|&nbsp; Target ' + c.sym + ': <strong>[' + fmtDim(c.target) + ']</strong></div>';

    const ok = Math.abs(got[0] - c.target[0]) < 1e-6 &&
               Math.abs(got[1] - c.target[1]) < 1e-6 &&
               Math.abs(got[2] - c.target[2]) < 1e-6;
    statusBox.classList.toggle('match', ok);
    statusBox.innerHTML = ok
      ? '<strong>\u2713 ' + (en ? 'DIMENSIONS BALANCED!' : 'DIMENSI SEIMBANG!') + '</strong> ' + (en ? c.insightEn : c.insightId)
      : (en
          ? 'Not balanced yet \u2014 adjust all three sliders until your M, L, and T exponents match the target exactly.'
          : 'Belum seimbang \u2014 sesuaikan ketiga penggeser agar pangkat M, L, dan T hasilmu sama persis dengan target.');
    if (missions) missions.check({ idx, ok });
  }

  wrap.appendChild(chips);
  wrap.appendChild(stageBox);
  wrap.appendChild(statusBox);
  wrap.appendChild(slWrap);
  wrap.appendChild(btnRow);
  mount.innerHTML = '';
  mount.appendChild(wrap);

  const missions = createLabMissions(host, 'dimensi', [
    {
      id: 'm1',
      idTxt: 'Misi 1: Seimbangkan rumus Bandul Sederhana (T) tanpa melihat tombol solusi.',
      en: 'Mission 1: Balance the Simple Pendulum (T) dimensions using the three sliders.',
      hintId: 'Target [T] tidak mengandung massa [M], jadi pangkat m harus 0; pangkat L = +0,5 dan g = \u22120,5.',
      hintEn: 'Target [T] has no mass [M], so exponent of m is 0; set L = +0.5 and g = \u22120.5.',
      test: s => s.idx === 0 && s.ok
    },
    {
      id: 'm2',
      idTxt: 'Misi 2: Pindah ke kasus Gelombang Dawai Gitar (v) dan temukan pangkat F, \u03bc, serta L.',
      en: 'Mission 2: Switch to Guitar String Wave (v) and balance the exponents of F, \u03bc, and L.',
      hintId: 'Karena v berdimensi [L T\u207b\u00b9] dan F memuat T\u207b\u00b2, pangkat F harus +0,5; agar M hilang, pangkat \u03bc = \u22120,5 dan L = 0.',
      hintEn: 'Since v has [L T\u207b\u00b9] and F has T\u207b\u00b2, set F = +0.5; cancel M with \u03bc = \u22120.5 and L = 0.',
      test: s => s.idx === 1 && s.ok
    },
    {
      id: 'm3',
      idTxt: 'Misi 3 (Level OSN): Pecahkan rumus Ledakan G.I. Taylor (R) dari E, t, dan \u03c1!',
      en: 'Mission 3 (Olympiad): Deduce G.I. Taylor\u2019s Blast Wave radius (R) from E, t, and \u03c1!',
      hintId: 'E dan \u03c1 masing-masing bermassa M\u00b9, jadi pangkatnya berlawanan (+0,2 dan \u22120,2); lalu cocokkan T dengan t = +0,4.',
      hintEn: 'E and \u03c1 both carry M\u00b9, so use opposite powers (+0.2 and \u22120.2); then balance time with t = +0.4.',
      test: s => s.idx === 2 && s.ok
    }
  ]);

  syncChrome();
  buildSliders();
  render();
  window.addEventListener('ka:langchange', () => { syncChrome(); buildSliders(); render(); });
}

/* ==========================================================================
   SIMULASI FISIKA 4 — Meja Penjumlahan Vektor 2D (fundamental.html)
   ========================================================================== */
function initVektorFisika() {
  const host = document.getElementById('widget-vektor-fisika');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const SIZE = 330, C = 165, SCALE = 12.5;
  let magA = 5, degA = 0, magB = 5, degB = 90;

  const vfmt = v => {
    const r = Math.round(v * 100) / 100;
    const s = String(Object.is(r, -0) ? 0 : r).replace('-', '\u2212');
    return isEn() ? s : s.replace('.', ',');
  };

  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    class: 'gl-svg',
    role: 'img',
    'aria-label': 'Penjumlahan vektor A dan B menggunakan metode jajaran genjang'
  });
  const defs = svgEl('defs', {}, svg);
  [['vf-a', '#74532d'], ['vf-b', '#9a6424'], ['vf-r', '#466c45']].forEach(m => {
    const mk = svgEl('marker', {
      id: m[0], viewBox: '0 0 10 10', refX: '8', refY: '5',
      markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse'
    }, defs);
    svgEl('path', { d: 'M 0 1.5 L 9 5 L 0 8.5 z', fill: m[1] }, mk);
  });

  for (let i = -10; i <= 10; i += 2) {
    const p = C + i * SCALE;
    svgEl('line', { x1: p, y1: 15, x2: p, y2: SIZE - 15, class: i === 0 ? 'gl-axis' : 'gl-grid' }, svg);
    svgEl('line', { x1: 15, y1: p, x2: SIZE - 15, y2: p, class: i === 0 ? 'gl-axis' : 'gl-grid' }, svg);
  }
  const gGuide1 = svgEl('line', { class: 'vx-guide' }, svg);
  const gGuide2 = svgEl('line', { class: 'vx-guide' }, svg);
  const lineA = svgEl('line', { x1: C, y1: C, class: 'vx-u', 'marker-end': 'url(#vf-a)' }, svg);
  const lineB = svgEl('line', { x1: C, y1: C, class: 'vx-v', 'marker-end': 'url(#vf-b)' }, svg);
  const lineR = svgEl('line', { x1: C, y1: C, class: 'vx-res', 'marker-end': 'url(#vf-r)' }, svg);
  const lblA = svgEl('text', { class: 'vx-lbl u' }, svg); lblA.textContent = 'A';
  const lblB = svgEl('text', { class: 'vx-lbl v' }, svg); lblB.textContent = 'B';
  const lblR = svgEl('text', { class: 'vx-lbl r' }, svg); lblR.textContent = 'R';

  const controls = elDiv('widget-controls');
  const sl = {};
  [['magA', 'Besar vektor |A|', 'Magnitude |A|', 1, 8, 0.5, 5],
   ['degA', 'Arah sudut \u03b8_A (\u00b0)', 'Angle \u03b8_A (\u00b0)', 0, 360, 15, 0],
   ['magB', 'Besar vektor |B|', 'Magnitude |B|', 1, 8, 0.5, 5],
   ['degB', 'Arah sudut \u03b8_B (\u00b0)', 'Angle \u03b8_B (\u00b0)', 0, 360, 15, 90]].forEach(cfg => {
    const row = elDiv('ctrl-row');
    const l = document.createElement('label');
    const out = document.createElement('output');
    row.appendChild(l); row.appendChild(out); controls.appendChild(row);
    const s = document.createElement('input');
    s.type = 'range'; s.min = String(cfg[3]); s.max = String(cfg[4]); s.step = String(cfg[5]); s.value = String(cfg[6]);
    controls.appendChild(s);
    sl[cfg[0]] = { input: s, out, label: l, idTxt: cfg[1], enTxt: cfg[2] };
    s.addEventListener('input', render);
  });

  const chips = elDiv('chips');
  const chipBtns = [
    ['3-4-5 Tegak Lurus', '3-4-5 Perpendicular', 3, 0, 4, 90],
    ['Searah', 'Same Direction', 5, 30, 4, 30],
    ['Sudut 120\u00b0 Istimewa', 'Special 120\u00b0 Symmetry', 6, 0, 6, 120],
    ['Saling Meniadakan', 'Cancel Out', 5, 45, 5, 225]
  ].map(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip';
    b.addEventListener('click', () => {
      sl.magA.input.value = String(p[2]); sl.degA.input.value = String(p[3]);
      sl.magB.input.value = String(p[4]); sl.degB.input.value = String(p[5]);
      render();
    });
    chips.appendChild(b);
    return { btn: b, idTxt: p[0], enTxt: p[1] };
  });
  controls.appendChild(chips);

  const readout = elDiv('readout',
    '<div><span data-r="l_rmag"></span><b data-r="rmag"></b></div>' +
    '<div><span data-r="l_rdeg"></span><b data-r="rdeg"></b></div>' +
    '<div><span data-r="l_rx"></span><b data-r="rx"></b></div>' +
    '<div><span data-r="l_ry"></span><b data-r="ry"></b></div>');
  controls.appendChild(readout);

  const note = elDiv('w-note');
  controls.appendChild(note);

  const body = elDiv('widget-body');
  const canvas = elDiv('widget-canvas');
  canvas.appendChild(svg);
  body.appendChild(canvas);
  body.appendChild(controls);
  mount.innerHTML = '';
  mount.appendChild(body);

  const q = sel => controls.querySelector(sel);

  function syncLabels() {
    const en = isEn();
    svg.setAttribute('aria-label', en
      ? 'Addition of vectors A and B using the parallelogram law'
      : 'Penjumlahan vektor A dan B menggunakan metode jajaran genjang');
    Object.values(sl).forEach(item => {
      const txt = en ? item.enTxt : item.idTxt;
      item.label.textContent = txt;
      item.input.setAttribute('aria-label', txt);
    });
    chipBtns.forEach(c => { c.btn.textContent = en ? c.enTxt : c.idTxt; });
    q('[data-r="l_rmag"]').textContent = en ? 'Resultant |R|' : 'Resultan |R|';
    q('[data-r="l_rdeg"]').textContent = en ? 'Angle \u03b8_R' : 'Sudut \u03b8_R';
    q('[data-r="l_rx"]').textContent = en ? 'Component R\u2093' : 'Komponen R\u2093';
    q('[data-r="l_ry"]').textContent = en ? 'Component R\u1d67' : 'Komponen R\u1d67';
    note.textContent = en
      ? 'Try clicking "Special 120\u00b0 Symmetry": two equal-magnitude vectors separated by 120\u00b0 produce a resultant whose magnitude equals each individual vector!'
      : 'Coba klik "Sudut 120\u00b0 Istimewa": dua vektor sama besar yang mengapit 120\u00b0 menghasilkan resultan yang besarnya persis sama dengan masing-masing vektor!';
  }

  function render() {
    const en = isEn();
    magA = parseFloat(sl.magA.input.value); degA = parseFloat(sl.degA.input.value);
    magB = parseFloat(sl.magB.input.value); degB = parseFloat(sl.degB.input.value);
    sl.magA.out.textContent = vfmt(magA); sl.degA.out.textContent = vfmt(degA) + '\u00b0';
    sl.magB.out.textContent = vfmt(magB); sl.degB.out.textContent = vfmt(degB) + '\u00b0';

    const ax = magA * Math.cos(degA * Math.PI / 180), ay = magA * Math.sin(degA * Math.PI / 180);
    const bx = magB * Math.cos(degB * Math.PI / 180), by = magB * Math.sin(degB * Math.PI / 180);
    const rx = ax + bx, ry = ay + by;
    const rmag = Math.hypot(rx, ry);
    const rdeg = ((Math.atan2(ry, rx) * 180 / Math.PI) + 360) % 360;

    const pxA = C + ax * SCALE, pyA = C - ay * SCALE;
    const pxB = C + bx * SCALE, pyB = C - by * SCALE;
    const pxR = C + rx * SCALE, pyR = C - ry * SCALE;

    lineA.setAttribute('x2', pxA.toFixed(1)); lineA.setAttribute('y2', pyA.toFixed(1));
    lineB.setAttribute('x2', pxB.toFixed(1)); lineB.setAttribute('y2', pyB.toFixed(1));
    gGuide1.setAttribute('x1', pxA.toFixed(1)); gGuide1.setAttribute('y1', pyA.toFixed(1));
    gGuide1.setAttribute('x2', pxR.toFixed(1)); gGuide1.setAttribute('y2', pyR.toFixed(1));
    gGuide2.setAttribute('x1', pxB.toFixed(1)); gGuide2.setAttribute('y1', pyB.toFixed(1));
    gGuide2.setAttribute('x2', pxR.toFixed(1)); gGuide2.setAttribute('y2', pyR.toFixed(1));

    if (rmag > 0.15) {
      lineR.setAttribute('display', '');
      lblR.setAttribute('display', '');
      lineR.setAttribute('x2', pxR.toFixed(1)); lineR.setAttribute('y2', pyR.toFixed(1));
      lblR.setAttribute('x', (pxR + 6).toFixed(1)); lblR.setAttribute('y', (pyR - 6).toFixed(1));
    } else {
      lineR.setAttribute('display', 'none');
      lblR.setAttribute('display', 'none');
    }
    lblA.setAttribute('x', (pxA + 6).toFixed(1)); lblA.setAttribute('y', (pyA - 5).toFixed(1));
    lblB.setAttribute('x', (pxB + 6).toFixed(1)); lblB.setAttribute('y', (pyB - 5).toFixed(1));

    q('[data-r="rmag"]').textContent = vfmt(rmag) + (en ? ' units' : ' satuan');
    q('[data-r="rdeg"]').textContent = rmag < 0.05 ? '\u2014' : vfmt(rdeg) + '\u00b0';
    q('[data-r="rx"]').textContent = vfmt(rx);
    q('[data-r="ry"]').textContent = vfmt(ry);

    const diff = Math.abs((((degB - degA) % 360) + 360) % 360);
    const angleBetween = diff > 180 ? 360 - diff : diff;
    if (missions) missions.check({ magA, magB, rmag, angleBetween });
  }

  const missions = createLabMissions(host, 'vektor', [
    {
      id: 'm1',
      idTxt: 'Misi 1: Bentuk segitiga Pythagoras 3\u20134\u20135 \u2014 atur A & B saling tegak lurus (90\u00b0) hingga |R| = 5.',
      en: 'Mission 1: Build a 3\u20134\u20135 right triangle \u2014 set perpendicular A & B (90\u00b0) so |R| = 5.',
      hintId: 'Atur |A| = 3 dan |B| = 4 (atau sebaliknya) dengan selisih sudut 90\u00b0.',
      hintEn: 'Set |A| = 3 and |B| = 4 (or vice versa) with a 90\u00b0 angle difference.',
      test: s => Math.abs(s.angleBetween - 90) < 1 && Math.abs(s.rmag - 5) < 0.05 && Math.min(s.magA, s.magB) >= 2.9
    },
    {
      id: 'm2',
      idTxt: 'Misi 2: Uji Simetri 120\u00b0 \u2014 atur |A| = |B| \u2265 3 dengan sudut apit 120\u00b0 hingga |R| persis sama dengan |A|!',
      en: 'Mission 2: Test 120\u00b0 Symmetry \u2014 set |A| = |B| \u2265 3 separated by 120\u00b0 so |R| equals |A|!',
      hintId: 'Samakan besar |A| dan |B| (mis. 6), lalu atur selisih sudutnya tepat 120\u00b0 (cos 120\u00b0 = \u22121/2).',
      hintEn: 'Set |A| = |B| (e.g. 6) and separate their angles by 120\u00b0 (cos 120\u00b0 = \u22121/2).',
      test: s => s.magA >= 3 && Math.abs(s.magA - s.magB) < 0.05 && Math.abs(s.angleBetween - 120) < 1 && Math.abs(s.rmag - s.magA) < 0.05
    },
    {
      id: 'm3',
      idTxt: 'Misi 3: Ciptakan Kesetimbangan Gaya \u2014 buat dua vektor |A| = |B| \u2265 2 saling meniadakan (|R| = 0).',
      en: 'Mission 3: Create Vector Equilibrium \u2014 make two vectors |A| = |B| \u2265 2 cancel completely (|R| = 0).',
      hintId: 'Buat |A| = |B| lalu arahkan berlawanan tepat 180\u00b0 (mis. 45\u00b0 dan 225\u00b0).',
      hintEn: 'Match |A| = |B| and point them 180\u00b0 apart (e.g. 45\u00b0 and 225\u00b0).',
      test: s => s.magA >= 2 && s.rmag < 0.05
    }
  ]);

  syncLabels();
  render();
  window.addEventListener('ka:langchange', () => { syncLabels(); render(); });
}

/* ==========================================================================
   SIMULASI FISIKA 5 — Laboratorium Bidang Miring & Diagram Benda Bebas
   (dinamika.html)
   ========================================================================== */
function initBidangMiring() {
  const host = document.getElementById('widget-bidang-miring');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const W = 390, H = 275, G = 10;
  let deg = 20, mus = 0.45, mass = 4, slideOffset = 0, animId = null, btnMode = 'idle';

  const nfmt = (v, d = 1) => {
    const p = Math.pow(10, d);
    const r = Math.round(v * p) / p;
    const s = String(Object.is(r, -0) ? 0 : r).replace('-', '\u2212');
    return isEn() ? s : s.replace('.', ',');
  };

  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'gl-svg',
    role: 'img',
    'aria-label': 'Diagram benda bebas balok pada bidang miring dengan vektor gaya berat, normal, dan gesek'
  });
  const defs = svgEl('defs', {}, svg);
  [['ip-arr-mg', '#7c6951'], ['ip-arr-n', '#74532d'], ['ip-arr-f', '#8f6428']].forEach(m => {
    const mk = svgEl('marker', {
      id: m[0], viewBox: '0 0 10 10', refX: '8', refY: '5',
      markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse'
    }, defs);
    svgEl('path', { d: 'M 0 1.5 L 9 5 L 0 8.5 z', fill: m[1] }, mk);
  });

  const scene = svgEl('g', {}, svg);

  const controls = elDiv('widget-controls');
  const sl = {};
  [['deg', 'Sudut kemiringan \u03b8 (\u00b0)', 'Incline angle \u03b8 (\u00b0)', 0, 55, 1, 20],
   ['mus', 'Koefisien gesek statis \u03bc\u209b', 'Static friction coeff. \u03bc\u209b', 0, 0.8, 0.05, 0.45],
   ['mass', 'Massa balok m (kg)', 'Block mass m (kg)', 1, 10, 1, 4]].forEach(cfg => {
    const row = elDiv('ctrl-row');
    const l = document.createElement('label');
    const out = document.createElement('output');
    row.appendChild(l); row.appendChild(out); controls.appendChild(row);
    const s = document.createElement('input');
    s.type = 'range'; s.min = String(cfg[3]); s.max = String(cfg[4]); s.step = String(cfg[5]); s.value = String(cfg[6]);
    controls.appendChild(s);
    sl[cfg[0]] = { input: s, out, label: l, idTxt: cfg[1], enTxt: cfg[2] };
    s.addEventListener('input', () => { stopSlide(); slideOffset = 0; render(); });
  });

  const chips = elDiv('chips');
  const chipBtns = [
    ['Diam Tertahan', 'Held at Rest', 18, 0.45],
    ['Ambang Gerak', 'Impending Slip', 25, 0.45],
    ['Meluncur Kasar', 'Rough Slide', 38, 0.35],
    ['Es Licin (\u03bc=0)', 'Smooth Ice (\u03bc=0)', 30, 0]
  ].map(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip';
    b.addEventListener('click', () => {
      stopSlide(); slideOffset = 0;
      sl.deg.input.value = String(p[2]); sl.mus.input.value = String(p[3]);
      render();
    });
    chips.appendChild(b);
    return { btn: b, idTxt: p[0], enTxt: p[1] };
  });
  controls.appendChild(chips);

  const btnRow = elDiv('sim-btn-row');
  const dropBtn = document.createElement('button');
  dropBtn.type = 'button';
  dropBtn.className = 'sim-action-btn';
  btnRow.appendChild(dropBtn);
  controls.appendChild(btnRow);

  const statusPill = elDiv('disc-badge pos');
  statusPill.style.marginBottom = '0.9rem';
  controls.appendChild(statusPill);

  const readout = elDiv('readout',
    '<div><span data-r="l_mgsin"></span><b data-r="mgsin"></b></div>' +
    '<div><span data-r="l_fsmaks"></span><b data-r="fsmaks"></b></div>' +
    '<div><span data-r="l_fnow"></span><b data-r="fnow"></b></div>' +
    '<div><span data-r="l_norm"></span><b data-r="norm"></b></div>' +
    '<div><span data-r="l_crit"></span><b data-r="crit"></b></div>' +
    '<div><span data-r="l_acc"></span><b data-r="acc"></b></div>');
  controls.appendChild(readout);

  const legend = elDiv('legend');
  controls.appendChild(legend);

  const note = elDiv('w-note');
  controls.appendChild(note);

  const body = elDiv('widget-body');
  const canvas = elDiv('widget-canvas');
  canvas.appendChild(svg);
  body.appendChild(canvas);
  body.appendChild(controls);
  mount.innerHTML = '';
  mount.appendChild(body);

  const q = sel => controls.querySelector(sel);

  function syncBtnText() {
    const en = isEn();
    if (btnMode === 'rest') dropBtn.textContent = en ? 'Block Stays at Rest (a = 0)' : 'Balok Tetap Diam (a = 0)';
    else if (btnMode === 'reset') dropBtn.textContent = en ? '\u21bb Reset Position' : '\u21bb Reset Posisi';
    else dropBtn.textContent = en ? '\u25b6 Release Block' : '\u25b6 Uji Lepaskan Balok';
  }

  function syncLabels() {
    const en = isEn();
    svg.setAttribute('aria-label', en
      ? 'Free-body diagram of a block on an inclined plane with weight, normal, and friction vectors'
      : 'Diagram benda bebas balok pada bidang miring dengan vektor gaya berat, normal, dan gesek');
    Object.values(sl).forEach(item => {
      const txt = en ? item.enTxt : item.idTxt;
      item.label.textContent = txt;
      item.input.setAttribute('aria-label', txt);
    });
    chipBtns.forEach(c => { c.btn.textContent = en ? c.enTxt : c.idTxt; });
    syncBtnText();
    q('[data-r="l_mgsin"]').textContent = en ? 'Pull mg sin \u03b8' : 'Tarikan mg sin \u03b8';
    q('[data-r="l_fsmaks"]').textContent = en ? 'Limit f\u209b,max' : 'Batas f\u209b,maks';
    q('[data-r="l_fnow"]').textContent = en ? 'Friction f' : 'Gaya gesek f';
    q('[data-r="l_norm"]').textContent = en ? 'Normal Force N' : 'Gaya Normal N';
    q('[data-r="l_crit"]').textContent = en ? 'Critical angle \u03b8_c' : 'Sudut kritis \u03b8\u2096';
    q('[data-r="l_acc"]').textContent = en ? 'Acceleration a' : 'Percepatan a';
    legend.innerHTML = en
      ? '<span><i class="dot" style="background:var(--signal)"></i>Normal N</span>' +
        '<span><i class="dot" style="background:var(--medal)"></i>Friction f</span>' +
        '<span><i class="dot" style="background:var(--chalk-mute)"></i>Weight mg &amp; components</span>'
      : '<span><i class="dot" style="background:var(--signal)"></i>Normal N</span>' +
        '<span><i class="dot" style="background:var(--medal)"></i>Gesekan f</span>' +
        '<span><i class="dot" style="background:var(--chalk-mute)"></i>Berat mg &amp; komponen</span>';
  }

  function stopSlide() {
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    btnMode = 'idle';
    syncBtnText();
  }

  function calcPhysics() {
    const rad = deg * Math.PI / 180;
    const muk = +(mus * 0.75).toFixed(3);
    const Wg = mass * G;
    const mgsin = Wg * Math.sin(rad);
    const mgcos = Wg * Math.cos(rad);
    const N = mgcos;
    const fsMax = mus * N;
    const sliding = mgsin > fsMax + 1e-6 && deg > 0;
    const f = sliding ? muk * N : mgsin;
    const acc = sliding ? (mgsin - f) / mass : 0;
    const crit = Math.atan(mus) * 180 / Math.PI;
    return { rad, muk, Wg, mgsin, mgcos, N, fsMax, sliding, f, acc, crit };
  }

  dropBtn.addEventListener('click', () => {
    if (animId || slideOffset > 0) { stopSlide(); slideOffset = 0; render(); return; }
    const p = calcPhysics();
    slideOffset = 0;
    if (!p.sliding) {
      btnMode = 'rest';
      syncBtnText();
      setTimeout(() => { if (!animId && slideOffset === 0) { btnMode = 'idle'; syncBtnText(); } }, 1200);
      return;
    }
    btnMode = 'reset';
    syncBtnText();
    const t0 = performance.now();
    const tick = now => {
      const t = (now - t0) / 1000;
      slideOffset = Math.min(115, 0.5 * p.acc * 18 * t * t);
      render();
      if (slideOffset < 115) animId = requestAnimationFrame(tick);
      else animId = null;
    };
    animId = requestAnimationFrame(tick);
  });

  function render() {
    const en = isEn();
    deg = parseFloat(sl.deg.input.value);
    mus = parseFloat(sl.mus.input.value);
    mass = parseFloat(sl.mass.input.value);
    sl.deg.out.textContent = nfmt(deg, 0) + '\u00b0';
    sl.mus.out.textContent = nfmt(mus, 2);
    sl.mass.out.textContent = nfmt(mass, 0) + ' kg';

    const p = calcPhysics();
    scene.innerHTML = '';

    const bxR = 345, byB = 232, slopeLen = 275;
    const txL = bxR - slopeLen * Math.cos(p.rad);
    const tyT = byB - slopeLen * Math.sin(p.rad);

    svgEl('line', { x1: 24, y1: byB, x2: W - 20, y2: byB, class: 'pj-ground' }, scene);
    if (deg > 0) {
      svgEl('polygon', {
        points: txL.toFixed(1) + ',' + tyT.toFixed(1) + ' ' + bxR + ',' + byB + ' ' + txL.toFixed(1) + ',' + byB,
        class: 'ip-wedge'
      }, scene);
      svgEl('text', { x: bxR - 42, y: byB - 7, class: 'gl-tick' }, scene).textContent = nfmt(deg, 0) + '\u00b0';
    }

    const distAlong = 95 + slideOffset;
    const ux = Math.cos(p.rad), uy = Math.sin(p.rad);
    const nx = Math.sin(p.rad), ny = -Math.cos(p.rad);
    const footX = txL + distAlong * ux;
    const footY = tyT + distAlong * uy;
    const bw = 46, bh = 30;
    const cx = footX + (bh / 2) * nx;
    const cy = footY + (bh / 2) * ny;

    const gBlk = svgEl('g', {
      transform: 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + deg + ')'
    }, scene);
    svgEl('rect', { x: -bw / 2, y: -bh / 2, width: bw, height: bh, rx: 4, class: 'ip-block' }, gBlk);

    const fScale = 58 / (mass * G);
    const mgLen = p.Wg * fScale;
    svgEl('line', {
      x1: cx, y1: cy, x2: cx, y2: cy + mgLen,
      class: 'ip-mg', 'marker-end': 'url(#ip-arr-mg)'
    }, scene);
    svgEl('text', { x: cx + 6, y: cy + mgLen + 4, class: 'gl-tick' }, scene).textContent = 'mg';

    if (deg > 2) {
      const cosX = cx - p.mgcos * fScale * nx, cosY = cy - p.mgcos * fScale * ny;
      svgEl('line', { x1: cx, y1: cy, x2: cosX, y2: cosY, class: 'ip-comp' }, scene);
      svgEl('line', { x1: cosX, y1: cosY, x2: cx, y2: cy + mgLen, class: 'ip-comp' }, scene);
    }

    const nLen = p.N * fScale;
    svgEl('line', {
      x1: cx, y1: cy, x2: cx + nLen * nx, y2: cy + nLen * ny,
      class: 'ip-norm', 'marker-end': 'url(#ip-arr-n)'
    }, scene);
    svgEl('text', { x: cx + (nLen + 10) * nx, y: cy + (nLen + 10) * ny, class: 'gl-axislbl' }, scene).textContent = 'N';

    if (p.f > 0.3) {
      const fLen = Math.max(14, p.f * fScale);
      svgEl('line', {
        x1: cx, y1: cy, x2: cx - fLen * ux, y2: cy - fLen * uy,
        class: 'ip-fric', 'marker-end': 'url(#ip-arr-f)'
      }, scene);
      svgEl('text', { x: cx - (fLen + 12) * ux, y: cy - (fLen + 10) * uy, class: 'gl-tick' }, scene).textContent = 'f';
    }

    statusPill.className = 'disc-badge ' + (p.sliding ? 'zero' : 'pos');
    if (en) {
      statusPill.textContent = p.sliding
        ? 'SLIDING \u2014 mg sin \u03b8 exceeds f\u209b,max (kinetic friction \u03bc\u2096 = ' + nfmt(p.muk, 2) + ')'
        : 'AT REST \u2014 static friction balances mg sin \u03b8 exactly (a = 0)';
    } else {
      statusPill.textContent = p.sliding
        ? 'MELUNCUR \u2014 mg sin \u03b8 melampaui f\u209b,maks (gesek kinetis \u03bc\u2096 = ' + nfmt(p.muk, 2) + ')'
        : 'DIAM SETIMBANG \u2014 gaya gesek statis tepat menahan mg sin \u03b8 (a = 0)';
    }

    q('[data-r="mgsin"]').textContent = nfmt(p.mgsin, 1) + ' N';
    q('[data-r="fsmaks"]').textContent = nfmt(p.fsMax, 1) + ' N';
    q('[data-r="fnow"]').textContent = nfmt(p.f, 1) + ' N';
    q('[data-r="norm"]').textContent = nfmt(p.N, 1) + ' N';
    q('[data-r="crit"]').textContent = nfmt(p.crit, 1) + '\u00b0';
    q('[data-r="acc"]').textContent = nfmt(p.acc, 2) + ' m/s\u00b2';

    note.textContent = en
      ? 'Try changing block mass m: notice that the critical slip angle (\u03b8_c = arctan \u03bc\u209b = ' + nfmt(p.crit, 1) + '\u00b0) NEVER changes! Both mg sin \u03b8 and \u03bc\u209b mg cos \u03b8 scale with m, so mass cancels out.'
      : 'Coba ubah-ubah massa balok m: perhatikan bahwa sudut kritis mulai tergelincir (\u03b8\u2096 = arctan \u03bc\u209b = ' + nfmt(p.crit, 1) + '\u00b0) sama sekali TIDAK berubah! Karena baik mg sin \u03b8 maupun \u03bc\u209b mg cos \u03b8 sama-sama sebanding dengan m.';

    if (missions) missions.check({ deg, mus, mass, sliding: p.sliding, acc: p.acc, crit: p.crit });
  }

  const missions = createLabMissions(host, 'bidang-miring', [
    {
      id: 'm1',
      idTxt: 'Misi 1: Temukan Ambang Mulai Meluncur \u2014 dengan \u03bc\u209b \u2265 0,30, naikkan sudut \u03b8 tepat 1\u00b0\u20133\u00b0 di atas sudut kritis \u03b8\u2096.',
      en: 'Mission 1: Find the Slip Threshold \u2014 with \u03bc\u209b \u2265 0.30, raise \u03b8 just 1\u00b0\u20133\u00b0 above critical angle \u03b8_c.',
      hintId: 'Lihat nilai "Sudut kritis \u03b8\u2096" di pembacaan (mis. \u03bc\u209b = 0,45 \u2192 \u03b8\u2096 = 24,2\u00b0), lalu geser \u03b8 ke 25\u00b0\u201327\u00b0.',
      hintEn: 'Check "Critical angle \u03b8_c" in the readout (e.g. \u03bc\u209b = 0.45 \u2192 \u03b8_c = 24.2\u00b0), then set \u03b8 to 25\u00b0\u201327\u00b0.',
      test: s => s.mus >= 0.3 && s.sliding && s.deg > s.crit && (s.deg - s.crit) <= 3.2
    },
    {
      id: 'm2',
      idTxt: 'Misi 2: Uji Hukum Galileo di bidang licin \u2014 atur \u03bc\u209b = 0 dan \u03b8 = 30\u00b0 hingga percepatan a tepat 5,00 m/s\u00b2.',
      en: 'Mission 2: Verify Galileo\u2019s Smooth Ramp \u2014 set \u03bc\u209b = 0 and \u03b8 = 30\u00b0 so acceleration a = 5.00 m/s\u00b2.',
      hintId: 'Geser koefisien gesek \u03bc\u209b ke 0 (atau klik "Es Licin") dan atur \u03b8 = 30\u00b0: a = g sin 30\u00b0 = 10 \u00d7 0,5 = 5 m/s\u00b2.',
      hintEn: 'Set \u03bc\u209b = 0 (or click "Smooth Ice") and \u03b8 = 30\u00b0: a = g sin 30\u00b0 = 10 \u00d7 0.5 = 5 m/s\u00b2.',
      test: s => s.mus === 0 && s.deg === 30 && Math.abs(s.acc - 5) < 0.05
    },
    {
      id: 'm3',
      idTxt: 'Misi 3: Uji Invariansi Massa \u2014 jaga balok diam pada \u03b8 \u2265 15\u00b0 lalu naikkan massa ke m \u2265 8 kg; amati \u03b8\u2096 tak berubah!',
      en: 'Mission 3: Test Mass Invariance \u2014 keep the block at rest on \u03b8 \u2265 15\u00b0 and raise mass to m \u2265 8 kg; notice \u03b8_c stays fixed!',
      hintId: 'Pastikan status "DIAM SETIMBANG" pada \u03b8 \u2265 15\u00b0 (mis. \u03b8 = 20\u00b0, \u03bc\u209b = 0,45), lalu geser massa m ke 8\u201310 kg.',
      hintEn: 'Keep the status "AT REST" at \u03b8 \u2265 15\u00b0 (e.g. \u03b8 = 20\u00b0, \u03bc\u209b = 0.45), then move mass m to 8\u201310 kg.',
      test: s => !s.sliding && s.deg >= 15 && s.mass >= 8
    }
  ]);

  syncLabels();
  render();
  window.addEventListener('ka:langchange', () => { syncLabels(); render(); });
}

/* ==========================================================================
   PERENCANA BELAJAR OLIMPIADE FISIKA INTERAKTIF (olimpiade.html)
   ========================================================================== */
function initOlimpiadePlanner() {
  const host = document.getElementById('olim-planner');
  if (!host) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';

  const PLANS = {
    pemula: {
      ratio: [50, 35, 15],
      topicsId: 'Vektor, Kalkulus Dasar (turunan &amp; integral polinomial/trigonometri), Kinematika, dan Hukum Newton dengan Diagram Benda Bebas.',
      topicsEn: 'Vectors, Single-Variable Calculus (derivatives &amp; integrals of polynomials/trig), Kinematics, and Newton’s Laws with Free-Body Diagrams.',
      booksId: [
        '<strong>Halliday, Resnick &amp; Krane</strong> (Jilid 1 \u2014 baca penurunan konsepnya, bukan cuma ringkasan bab)',
        '<strong>Kalkulus Dasar</strong> (Purcell Bab 1\u20134 atau seri video <em>Essence of Calculus</em> 3Blue1Brown)'
      ],
      booksEn: [
        '<strong>Halliday, Resnick &amp; Krane</strong> (Vol. 1 \u2014 read the derivations actively, not just chapter summaries)',
        '<strong>Introductory Calculus</strong> (Purcell Ch. 1\u20134 or 3Blue1Brown’s <em>Essence of Calculus</em> video series)'
      ],
      trapId: 'Jangan langsung terjun ke buku soal Rusia (Irodov/Krotov) sebelum kalkulus dasar dan uraian gaya Hukum Newton benar-benar lancar \u2014 itu cara tercepat kehilangan semangat.',
      trapEn: 'Do not jump straight into Russian problem books (Irodov/Krotov) before basic calculus and Free-Body Diagrams feel second nature \u2014 that is the fastest way to burn out.'
    },
    osnk: {
      ratio: [30, 50, 20],
      topicsId: 'Mekanika Klasik menyeluruh: Kinematika Ikatan (katrol bergerak), Usaha-Energi, Tumbukan 2D, Rotasi Benda Tegar, Osilasi &amp; Gravitasi Kepler.',
      topicsEn: 'Complete Classical Mechanics: Kinematic Constraints (moving pulleys), Work-Energy, 2D Collisions, Rigid Body Rotation, Oscillations &amp; Keplerian Gravity.',
      booksId: [
        '<strong>David Morin</strong> \u2014 <em>Problems and Solutions in Introductory Mechanics</em> (sangat ramah untuk transisi ke OSN-K)',
        '<strong>Arsip Soal OSN-K Fisika</strong> 7 tahun terakhir (kerjakan dengan batas waktu jujur)'
      ],
      booksEn: [
        '<strong>David Morin</strong> \u2014 <em>Problems and Solutions in Introductory Mechanics</em> (an ideal bridge into OSN-K / F=ma)',
        '<strong>Past OSN-K / F=ma Archives</strong> from the last 7 years (solve honestly under timed conditions)'
      ],
      trapId: 'OSN-K Fisika hampir selalu didominasi Mekanika. Kuasai Mekanika sampai tajam ketimbang menghafal rumus Fisika Modern setengah-setengah.',
      trapEn: 'District-level selections (OSN-K / F=ma) are overwhelmingly dominated by Mechanics. Master Mechanics deeply instead of half-memorizing Modern Physics formulas.'
    },
    osnp: {
      ratio: [20, 55, 25],
      topicsId: 'Benda Tegar Lanjut (menggelinding + selip, tumbukan eksentrik), Kerangka Non-Inersial, Osilasi Terkopel, Elektrostatika &amp; Rangkaian RC/RL.',
      topicsEn: 'Advanced Rigid Bodies (rolling + slipping, eccentric collisions), Non-Inertial Frames, Coupled Oscillations, Electrostatics &amp; RC/RL Transients.',
      booksId: [
        '<strong>David Morin</strong> \u2014 <em>Introduction to Classical Mechanics</em> (kerjakan soal bintang 1 &amp; 2)',
        '<strong>Jaan Kalda</strong> \u2014 <em>Mechanics &amp; Kinematics Study Guides</em> + <strong>I.E. Irodov</strong> bab Mekanika pilihan'
      ],
      booksEn: [
        '<strong>David Morin</strong> \u2014 <em>Introduction to Classical Mechanics</em> (tackle 1-star &amp; 2-star problems)',
        '<strong>Jaan Kalda</strong> \u2014 <em>Mechanics &amp; Kinematics Study Guides</em> + selected Mechanics chapters from <strong>I.E. Irodov</strong>'
      ],
      trapId: 'Di OSN-P soal berbentuk isian/uraian bertahap. Biasakan memeriksa dimensi jawaban akhir (apakah satuannya benar?) dan kasus batas (misal m\u2081 \u226b m\u2082).',
      trapEn: 'Provincial/semifinal papers use multi-part analytical problems. Build the habit of checking dimensions and limiting cases (e.g. m\u2081 \u226b m\u2082) on every symbolic answer.'
    },
    medalis: {
      ratio: [15, 60, 25],
      topicsId: 'Elektromagnetisme penuh (Gauss, Ampere, Induksi Faraday), Termodinamika &amp; Fisika Statistik dasar, Optik Gelombang, Relativitas Khusus, dan Linearisasi Data Eksperimen.',
      topicsEn: 'Full Electromagnetism (Gauss, Amp\u00e8re, Faraday Induction), Thermodynamics &amp; intro Stat Mech, Wave Optics, Special Relativity, and Experimental Data Linearization.',
      booksId: [
        '<strong>Purcell &amp; Morin</strong> (Listrik-Magnet) + <strong>Kevin Zhou</strong> <em>Olympiad Handouts</em>',
        '<strong>S.S. Krotov</strong> / <strong>Savchenko</strong> / <strong>200 Puzzling Physics Problems</strong> + Arsip APhO &amp; IPhO'
      ],
      booksEn: [
        '<strong>Purcell &amp; Morin</strong> (Electricity &amp; Magnetism) + <strong>Kevin Zhou’s</strong> <em>Olympiad Handouts</em>',
        '<strong>S.S. Krotov</strong> / <strong>Savchenko</strong> / <strong>200 Puzzling Physics Problems</strong> + APhO &amp; IPhO Past Papers'
      ],
      trapId: 'Jangan abaikan babak Eksperimen dan analisis regresi linear \u2014 di OSN Nasional dan IPhO, nilai praktikum sering menjadi penentu antara Perak dan Emas.',
      trapEn: 'Never neglect the Experimental round and linear regression analysis \u2014 at National Finals and IPhO, lab scores often decide Silver vs Gold.'
    }
  };

  let stage = 'osnk', mins = 150;
  const out = host.querySelector('[data-planner-out]');
  if (!out) return;

  host.querySelectorAll('[data-stage]').forEach(btn => {
    btn.addEventListener('click', () => {
      stage = btn.dataset.stage;
      host.querySelectorAll('[data-stage]').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });
  host.querySelectorAll('[data-mins]').forEach(btn => {
    btn.addEventListener('click', () => {
      mins = parseInt(btn.dataset.mins, 10) || 150;
      host.querySelectorAll('[data-mins]').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  function render() {
    const en = isEn();
    const p = PLANS[stage] || PLANS.osnk;
    const mKonsep = Math.round(mins * p.ratio[0] / 100);
    const mSoal = Math.round(mins * p.ratio[1] / 100);
    const mJurnal = mins - mKonsep - mSoal;
    const wkSim = en
      ? (mins >= 200 ? '4 full hours' : mins >= 140 ? '3 hours' : '2 hours')
      : (mins >= 200 ? '4 jam penuh' : mins >= 140 ? '3 jam' : '2 jam');
    const hrsStr = en ? (mins / 60).toFixed(1) + ' hr/day' : (mins / 60).toFixed(1).replace('.', ',') + ' jam/hari';
    const books = en ? p.booksEn : p.booksId;
    const topics = en ? p.topicsEn : p.topicsId;
    const trap = en ? p.trapEn : p.trapId;

    out.innerHTML =
      '<div class="planner-ratio-bar" aria-hidden="true">' +
        '<i style="width:' + p.ratio[0] + '%;background:var(--signal)"></i>' +
        '<i style="width:' + p.ratio[1] + '%;background:var(--medal)"></i>' +
        '<i style="width:' + p.ratio[2] + '%;background:var(--tier-sulit)"></i>' +
      '</div>' +
      '<div class="planner-ratio-legend">' +
        '<span><strong style="color:var(--signal)">' + p.ratio[0] + '% ' + (en ? 'Concepts &amp; Derivations' : 'Konsep &amp; Penurunan') + '</strong> (~' + mKonsep + (en ? ' min/day)' : ' mnt/hari)') + '</span>' +
        '<span><strong style="color:var(--medal)">' + p.ratio[1] + '% ' + (en ? 'Independent Problem-Solving' : 'Bergulat Soal Mandiri') + '</strong> (~' + mSoal + (en ? ' min/day)' : ' mnt/hari)') + '</span>' +
        '<span><strong style="color:var(--tier-sulit)">' + p.ratio[2] + '% ' + (en ? 'Problem Journal &amp; Review' : 'Problem Journal &amp; Evaluasi') + '</strong> (~' + mJurnal + (en ? ' min/day)' : ' mnt/hari)') + '</span>' +
      '</div>' +
      '<div class="planner-grid">' +
        '<div class="planner-box">' +
          '<span class="pl-tag">' + (en ? 'Current Syllabus Focus' : 'Fokus Materi Saat Ini') + '</span>' +
          '<h4>' + (en ? 'Topic Priorities' : 'Prioritas Topik') + '</h4>' +
          '<p>' + topics + '</p>' +
        '</div>' +
        '<div class="planner-box">' +
          '<span class="pl-tag">' + (en ? 'Weekly Rhythm (' : 'Ritme Pekanan (') + hrsStr + ')</span>' +
          '<h4>' + (en ? 'Execution Routine' : 'Pola Eksekusi') + '</h4>' +
          '<ul>' +
            (en
              ? '<li><strong>Mon\u2013Fri:</strong> ' + mKonsep + ' min active reading while re-deriving equations on blank paper, then ' + mSoal + ' min wrestling with 2\u20134 problems without peeking (30\u201345 min minimum struggle rule).</li>' +
                '<li><strong>Saturday:</strong> Timed ' + wkSim + ' mock exam session with zero phone distractions.</li>' +
                '<li><strong>Sunday:</strong> Log missed problems into your <em>Problem Journal</em> + get solid rest.</li>'
              : '<li><strong>Sen\u2013Jum:</strong> ' + mKonsep + ' mnt baca aktif sambil menurunkan ulang rumus di kertas kosong, lanjut ' + mSoal + ' mnt mengerjakan 2\u20134 soal tanpa melirik kunci (aturan tahan minimal 30\u201345 mnt per soal buntu).</li>' +
                '<li><strong>Sabtu:</strong> Simulasi berwaktu ' + wkSim + ' tanpa gangguan gawai.</li>' +
                '<li><strong>Minggu:</strong> Tulis ulang soal yang gagal ke <em>Problem Journal</em> + istirahat cukup.</li>') +
          '</ul>' +
        '</div>' +
        '<div class="planner-box">' +
          '<span class="pl-tag">' + (en ? 'Core Books &amp; Advice' : 'Pegangan Utama &amp; Catatan') + '</span>' +
          '<h4>' + (en ? 'Recommended Book Pairing' : 'Kombinasi Buku Wajib') + '</h4>' +
          '<ul>' + books.map(b => '<li>' + b + '</li>').join('') + '</ul>' +
          '<p style="margin-top:0.65rem;font-size:0.82rem;color:var(--medal)"><strong>' + (en ? 'Avoid this trap:' : 'Hindari jebakan ini:') + '</strong> ' + trap + '</p>' +
        '</div>' +
      '</div>';
  }

  render();
  window.addEventListener('ka:langchange', render);
}

/* ==========================================================================
   FILTER KELAS PETA KURIKULUM (index.html — Kelas X, XI, XII)
   ========================================================================== */
function initGradeFilter() {
  const bar = document.querySelector('[data-grade-tabs]');
  if (!bar) return;
  const tabs = Array.from(bar.querySelectorAll('[data-grade-filter]'));
  const groups = Array.from(document.querySelectorAll('.grade-group[data-grade]'));
  if (!tabs.length || !groups.length) return;

  function apply(grade) {
    tabs.forEach(t => {
      const on = t.dataset.gradeFilter === grade;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    groups.forEach(g => {
      const show = grade === 'all' || g.dataset.grade === grade;
      g.hidden = !show;
      if (show) g.classList.add('in-view');
    });
  }

  tabs.forEach(t => t.addEventListener('click', () => apply(t.dataset.gradeFilter)));
}

/* ---------- Video YouTube ringan (facade) ----------
   Thumbnail statis dulu; iframe youtube-nocookie baru dibuat saat diklik,
   jadi halaman tetap ringan walau berisi banyak video. Tanpa JS, tautan
   tetap membuka video di YouTube. */
function initYouTubeLite() {
  document.querySelectorAll('.yt-lite[data-yt]').forEach(el => {
    el.addEventListener('click', e => {
      // Biarkan Ctrl/Cmd/Shift/klik tengah membuka tab baru seperti tautan biasa
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      const id = el.dataset.yt;
      if (!/^[\w-]{11}$/.test(id)) return;
      e.preventDefault();
      const lang = (document.documentElement.lang || 'id').slice(0, 2);
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0&playsinline=1&hl=' + lang;
      iframe.title = (el.getAttribute('aria-label') || 'YouTube video').replace(/^\u25B6\s*/, '');
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      const wrap = document.createElement('div');
      wrap.className = 'yt-frame';
      wrap.appendChild(iframe);
      el.replaceWith(wrap);
      iframe.focus();
    });
  });
}


/* ==========================================================================
   LEMBAR RUMUS & KONSTANTA FISIKA (Interactive Data Booklet Drawer)
   ========================================================================== */
function initFormulaBooklet() {
  const btns = document.querySelectorAll('.formula-btn, [data-open-formulas]');
  const formulas = window.KA_FORMULAS;
  const constants = window.KA_CONSTANTS;
  const prefixes = window.KA_PREFIXES;
  const uiAll = window.KA_FORMULAS_UI;
  if (!btns.length || !Array.isArray(formulas) || !uiAll) return;

  let activeCat = 'all';
  let query = '';
  let lastTrigger = null;

  const backdrop = document.createElement('div');
  backdrop.className = 'glos-backdrop';
  backdrop.hidden = true;

  const drawer = document.createElement('aside');
  drawer.className = 'glos-drawer fb-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-labelledby', 'fb-title');
  drawer.hidden = true;

  drawer.innerHTML =
    '<div class="glos-head">' +
      '<div>' +
        '<span class="glos-kicker" data-f="kicker"></span>' +
        '<h2 id="fb-title" data-f="title"></h2>' +
      '</div>' +
      '<div class="glos-head-actions">' +
        '<button type="button" class="glos-switch-btn" data-f="openGlos"></button>' +
        '<button type="button" class="glos-close" data-f="closeBtn">&times;</button>' +
      '</div>' +
    '</div>' +
    '<p class="glos-sub" data-f="sub"></p>' +
    '<div class="glos-search-wrap">' +
      '<svg class="glos-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input type="search" class="glos-search" data-f="search" autocomplete="off">' +
    '</div>' +
    '<div class="glos-cats" data-f="cats"></div>' +
    '<div class="glos-meta" data-f="count"></div>' +
    '<div class="glos-list fb-list" data-f="list"></div>';

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  const f = k => drawer.querySelector('[data-f="' + k + '"]');
  const searchInput = f('search');
  const catsWrap = f('cats');
  const listWrap = f('list');
  const openGlosBtn = f('openGlos');
  const closeBtn = f('closeBtn');

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const getUI = () => uiAll[isEn() ? 'en' : 'id'];

  const syncTriggerTitle = () => {
    const en = isEn();
    btns.forEach(b => {
      if (b.classList.contains('formula-btn')) {
        b.setAttribute('title', en ? 'Physics Formula Sheet & Constants (Data Booklet)' : 'Lembar Rumus & Konstanta Fisika (Data Booklet)');
      }
    });
  };

  function renderConstantsHtml(u, en, q) {
    const cList = (constants || []).filter(c => {
      if (!q) return true;
      return c.sym.toLowerCase().includes(q) ||
             c.id.toLowerCase().includes(q) ||
             c.en.toLowerCase().includes(q) ||
             c.val.toLowerCase().includes(q);
    });
    const pList = (prefixes || []).filter(p => {
      if (!q) return true;
      return p.join(' ').toLowerCase().includes(q);
    });
    if (!cList.length && !pList.length) return '';

    let html = '';
    if (cList.length) {
      html += '<div class="fb-const-card">' +
        '<div class="fb-const-head">' + esc(u.constTitle) + '</div>' +
        '<div class="fb-const-grid">' +
        cList.map(c =>
          '<div class="fb-const-row">' +
            '<code class="fb-const-sym">' + esc(c.sym) + '</code>' +
            '<span class="fb-const-name">' + esc(en ? c.en : c.id) + (c.note ? ' <i>(' + esc(c.note) + ')</i>' : '') + '</span>' +
            '<strong class="fb-const-val">' + esc(c.val) + '</strong>' +
          '</div>'
        ).join('') +
        '</div></div>';
    }
    if (pList.length) {
      html += '<div class="fb-pref-card">' +
        '<div class="fb-const-head">' + esc(u.prefTitle) + '</div>' +
        '<div class="fb-pref-row">' +
        pList.map(p =>
          '<span class="fb-pref-chip"><b>' + esc(p[0]) + '</b> ' + esc(p[1]) + ' <code>' + esc(p[2]) + '</code></span>'
        ).join('') +
        '</div></div>';
    }
    return html;
  }

  function renderUI() {
    const en = isEn();
    const u = getUI();
    f('kicker').textContent = u.kicker;
    f('title').textContent = u.title;
    f('sub').textContent = u.sub;
    searchInput.placeholder = u.searchPh;
    searchInput.setAttribute('aria-label', u.searchPh);
    openGlosBtn.textContent = u.openGlos;
    closeBtn.setAttribute('aria-label', u.closeAria);

    const cats = [
      ['all', u.all],
      ['constants', u.constants],
      ['fundamental', u.fundamental],
      ['kinematika', u.kinematika],
      ['dinamika', u.dinamika],
      ['math', u.math]
    ];
    catsWrap.innerHTML = cats.map(c =>
      '<button type="button" class="glos-cat' + (activeCat === c[0] ? ' active' : '') + '" data-cat="' + c[0] + '">' + esc(c[1]) + '</button>'
    ).join('');
    catsWrap.querySelectorAll('.glos-cat').forEach(b => {
      b.addEventListener('click', () => {
        activeCat = b.dataset.cat;
        renderUI();
      });
    });

    const q = query.trim().toLowerCase();
    const showConsts = activeCat === 'all' || activeCat === 'constants';
    const constHtml = showConsts ? renderConstantsHtml(u, en, q) : '';

    const filtered = activeCat === 'constants' ? [] : formulas.filter(item => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (!q) return true;
      return item.id.toLowerCase().includes(q) ||
             item.en.toLowerCase().includes(q) ||
             item.tex.toLowerCase().includes(q) ||
             item.validId.toLowerCase().includes(q) ||
             item.validEn.toLowerCase().includes(q) ||
             item.trapId.toLowerCase().includes(q) ||
             item.trapEn.toLowerCase().includes(q);
    });

    f('count').textContent = activeCat === 'constants'
      ? (en ? 'Standard Constants & SI Prefixes' : 'Konstanta Baku & Awalan SI')
      : u.count.replace('{n}', String(filtered.length));

    if (!filtered.length && !constHtml) {
      listWrap.innerHTML = '<div class="glos-empty">' + esc(u.empty) + '</div>';
      return;
    }

    const cardsHtml = filtered.map(item => {
      const title = en ? item.en : item.id;
      const valid = en ? item.validEn : item.validId;
      const trap = en ? item.trapEn : item.trapId;
      const jumpTxt = en ? 'Open lesson \u2192' : 'Buka materi \u2192';
      return '<article class="fb-card">' +
        '<div class="fb-card-head">' +
          '<h3>' + esc(title) + '</h3>' +
          '<a class="fb-jump" href="' + esc(item.href) + '">' + jumpTxt + '</a>' +
        '</div>' +
        '<div class="fb-eq">' + item.tex + '</div>' +
        '<div class="fb-meta-row">' +
          '<div class="fb-valid"><strong>\u2713 ' + esc(u.validLabel) + ':</strong> ' + esc(valid) + '</div>' +
          '<div class="fb-trap"><strong>\u26a0 ' + esc(u.trapLabel) + ':</strong> ' + esc(trap) + '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    listWrap.innerHTML = (activeCat === 'constants' ? constHtml : cardsHtml + constHtml);

    // Tutup laci jika pengguna mengklik tautan ke subbab di halaman yang sama
    listWrap.querySelectorAll('.fb-jump').forEach(a => {
      a.addEventListener('click', () => close());
    });

    if (window.KA_renderMath) window.KA_renderMath(listWrap);
  }

  function open(trigger) {
    lastTrigger = trigger || null;
    renderUI();
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      drawer.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 60);
  }

  function close() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!drawer.classList.contains('open')) {
        backdrop.hidden = true;
        drawer.hidden = true;
      }
    }, 220);
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  btns.forEach(b => b.addEventListener('click', () => open(b)));
  backdrop.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  openGlosBtn.addEventListener('click', () => {
    close();
    if (typeof window.KA_openGlossary === 'function') {
      setTimeout(() => window.KA_openGlossary(lastTrigger), 230);
    }
  });
  searchInput.addEventListener('input', () => {
    query = searchInput.value;
    renderUI();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.hidden) close();
  });

  syncTriggerTitle();
  window.addEventListener('ka:langchange', () => {
    syncTriggerTitle();
    if (!drawer.hidden) renderUI();
  });
}


/* ==========================================================================
   PETUNJUK BERTAHAP (Progressive Hints — Petunjuk 1 -> Petunjuk 2)
   Bekerja pada seluruh 68 soal kuis (.quiz-card[data-qid]) dan 3 soal
   terstruktur Cambridge Paper 2 (.ms-details), mendukung ID <-> EN & KaTeX.
   ========================================================================== */
function initProgressiveHints() {
  const qMap = window.KA_QUIZ_HINTS || {};
  const p2Map = window.KA_P2_HINTS || {};
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';

  function mountHintControl(container, insertBeforeNode, hintObj, isPaper2) {
    if (!hintObj) return null;
    let level = 0; // 0 = tertutup, 1 = petunjuk 1, 2 = petunjuk 1 & 2

    const wrap = elDiv(isPaper2 ? 'p2-hints' : '');
    const bar = elDiv('hint-bar');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hint-btn';
    bar.appendChild(btn);

    const steps = elDiv('hint-steps');
    steps.hidden = true;

    wrap.appendChild(bar);
    wrap.appendChild(steps);

    if (insertBeforeNode && insertBeforeNode.parentNode === container) {
      container.insertBefore(wrap, insertBeforeNode);
    } else {
      container.appendChild(wrap);
    }

    function render() {
      const en = isEn();
      const arr = (en ? hintObj.en : hintObj.id) || [];
      if (!arr.length) return;

      if (level === 0) {
        btn.disabled = false;
        btn.textContent = isPaper2
          ? (en ? '\ud83d\udca1 Strategy Hint (1/2)' : '\ud83d\udca1 Petunjuk Strategi (1/2)')
          : (en ? '\ud83d\udca1 Need a Hint? (1/2)' : '\ud83d\udca1 Butuh Petunjuk? (1/2)');
        steps.hidden = true;
        steps.innerHTML = '';
        return;
      }

      if (level === 1 && arr.length > 1) {
        btn.disabled = false;
        btn.textContent = isPaper2
          ? (en ? '\ud83d\udca1 Key Equation Hint (2/2)' : '\ud83d\udca1 Petunjuk Persamaan (2/2)')
          : (en ? '\ud83d\udca1 Next Hint (2/2)' : '\ud83d\udca1 Petunjuk Lanjutan (2/2)');
      } else {
        btn.disabled = true;
        btn.textContent = en ? '\u2713 All hints revealed' : '\u2713 Semua petunjuk terbuka';
      }

      steps.hidden = false;
      let html = '';
      for (let i = 0; i < Math.min(level, arr.length); i++) {
        const prefix = isPaper2
          ? ''
          : '<strong>' + (en ? 'Hint ' : 'Petunjuk ') + (i + 1) + '</strong>';
        html += '<div class="hint-step">' + prefix + arr[i] + '</div>';
      }
      steps.innerHTML = html;
      if (window.KA_renderMath) window.KA_renderMath(steps);
    }

    btn.addEventListener('click', () => {
      const arr = (isEn() ? hintObj.en : hintObj.id) || [];
      if (level < arr.length) {
        level++;
        render();
      }
    });

    render();
    window.addEventListener('ka:langchange', render);

    return {
      reset() {
        level = 0;
        render();
      }
    };
  }

  // 1. Pasang pada setiap kartu kuis yang memiliki data-qid di kamus petunjuk
  document.querySelectorAll('.quiz-card[data-qid]').forEach(card => {
    const qid = card.dataset.qid;
    const h = qMap[qid];
    if (!h) return;
    const fb = card.querySelector('.quiz-feedback');
    const ctrl = mountHintControl(card, fb, h, false);
    if (ctrl) card._resetHints = ctrl.reset;
  });

  // 2. Pasang pada kotak Cambridge Paper 2 (.ms-details) sesuai halaman aktif
  const page = document.body.dataset.page;
  if (page && p2Map[page]) {
    const ms = document.querySelector('.box.cambridge .ms-details');
    if (ms && ms.parentNode) {
      mountHintControl(ms.parentNode, ms, p2Map[page], true);
    }
  }
}
