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
  initMicroChecks();
  initPrintNotes();
  initChecklist();
  initGerakLurus();
  initGedanken();
  initParabolaFisika();
  initAlatUkurLab();
  initDimensiLab();
  initVektorFisika();
  initBidangMiring();
  initEnergiLab();
  initTumbukanLab();
  initRotasiLab();
  initFluidaLab();
  initIklimLab();
  initOlimpiadePlanner();
  initKemajuanHub();
  initGradeFilter();
  initTema();
  initGlosarium();
  initFormulaBooklet();
  initGlobalSearch();
  initPWA();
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

function elSpan(cls, html) {
  const s = document.createElement('span');
  if (cls) s.className = cls;
  if (html !== undefined) s.innerHTML = html;
  return s;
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
      ['iklim', u.iklim],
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

  window.KA_openFormulas = open;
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
   SIMULASI FISIKA 6 — Laboratorium Jangka Sorong & Mikrometer Sekrup
   (fundamental.html)
   Simulator presisi SVG dengan Kaca Pembesar 3x, koreksi galat nol (zero
   error), mode Eksplorasi + Tantangan Baca Skala Acak ber-diagnostik angka
   penting (s.f.) & satuan, serta 3 Misi Eksperimen Terpandu.
   ========================================================================== */
function initAlatUkurLab() {
  const host = document.getElementById('widget-alat-ukur');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const fmt = (val, dec) => {
    const s = Number(val).toFixed(dec);
    return isEn() ? s : s.replace('.', ',');
  };
  const fmtSigned = (val, dec) => {
    if (Math.abs(val) < 1e-9) return fmt(0, dec);
    return (val > 0 ? '+' : '\u2212') + fmt(Math.abs(val), dec);
  };
  const countSF = str => {
    const clean = str.trim().replace(/^[-+]/, '').replace(',', '.');
    if (!/^\d+(\.\d+)?$/.test(clean)) return 0;
    if (clean.includes('.')) {
      const stripped = clean.replace(/^0+/, '').replace('.', '');
      const noLeadAfterDot = clean.startsWith('0.') ? clean.slice(2).replace(/^0+/, '') : stripped;
      return noLeadAfterDot.length || 1;
    }
    const stripped = clean.replace(/^0+/, '').replace(/0+$/, '');
    return stripped.length || 1;
  };

  let tool = 'vernier';       // 'vernier' | 'micrometer'
  let mode = 'explore';       // 'explore' | 'challenge'
  let vernierTicks = 237;     // 2.37 cm (range 20..450)
  let microTicks = 473;       // 4.73 mm (range 50..1200)
  let zeroTicks = 0;          // 0, +2, -2 (in 0.01 cm or 0.01 mm)
  let showGuide = true;
  let challengeRevealed = false;
  let challengeSolvedThis = false;
  let challengeWithZero = false;
  let solvedCount = KAStore.get('ka-alat-ukur-solved', 0) || 0;
  let streak = 0;

  const W = 560, H = 262;
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'au-svg',
    role: 'img',
    'aria-label': 'Simulasi interaktif skala Jangka Sorong dan Mikrometer Sekrup'
  });

  // Top bar: instrument tabs & mode tabs
  const topBar = elDiv('au-topbar');
  const toolTabs = elDiv('chips au-tool-tabs');
  const btnVern = document.createElement('button');
  btnVern.type = 'button'; btnVern.className = 'chip active';
  const btnMic = document.createElement('button');
  btnMic.type = 'button'; btnMic.className = 'chip';
  toolTabs.appendChild(btnVern); toolTabs.appendChild(btnMic);

  const modeTabs = elDiv('chips au-mode-tabs');
  const btnExp = document.createElement('button');
  btnExp.type = 'button'; btnExp.className = 'chip active';
  const btnChal = document.createElement('button');
  btnChal.type = 'button'; btnChal.className = 'chip';
  modeTabs.appendChild(btnExp); modeTabs.appendChild(btnChal);

  topBar.appendChild(toolTabs);
  topBar.appendChild(modeTabs);

  const canvas = elDiv('widget-canvas au-canvas');
  canvas.appendChild(svg);

  // Controls container
  const controls = elDiv('widget-controls au-controls');

  // --- Explore panel ---
  const expBox = elDiv('au-explore-box');
  const slRow = elDiv('ctrl-row');
  const slLabel = document.createElement('label');
  const slOut = document.createElement('output');
  slRow.appendChild(slLabel); slRow.appendChild(slOut);
  const slider = document.createElement('input');
  slider.type = 'range';
  expBox.appendChild(slRow);
  expBox.appendChild(slider);

  const nudgeRow = elDiv('au-nudge-row');
  const nudgeBtns = [
    { delta: -10, el: document.createElement('button') },
    { delta: -1, el: document.createElement('button') },
    { delta: 1, el: document.createElement('button') },
    { delta: 10, el: document.createElement('button') }
  ];
  nudgeBtns.forEach(nb => {
    nb.el.type = 'button';
    nb.el.className = 'au-nudge-btn';
    nb.el.addEventListener('click', () => {
      const step = tool === 'micrometer' && Math.abs(nb.delta) === 10 ? nb.delta * 5 : nb.delta;
      setCurrentTicks(getCurrentTicks() + step);
      render();
    });
    nudgeRow.appendChild(nb.el);
  });
  expBox.appendChild(nudgeRow);

  // Zero error selector & guide toggle
  const zeroRow = elDiv('au-zero-row');
  const zeroLbl = document.createElement('span');
  zeroLbl.className = 'au-mini-lbl';
  const zeroChips = elDiv('chips au-zero-chips');
  const zeroOpts = [0, 2, -2].map(z => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (z === 0 ? ' active' : '');
    b.dataset.zero = String(z);
    b.addEventListener('click', () => {
      zeroTicks = z;
      zeroOpts.forEach(o => o.btn.classList.toggle('active', o.z === z));
      render();
    });
    zeroChips.appendChild(b);
    return { z, btn: b };
  });
  zeroRow.appendChild(zeroLbl);
  zeroRow.appendChild(zeroChips);
  expBox.appendChild(zeroRow);

  const guideLabel = document.createElement('label');
  guideLabel.className = 'au-check-lbl';
  const guideChk = document.createElement('input');
  guideChk.type = 'checkbox';
  guideChk.checked = true;
  const guideSpan = document.createElement('span');
  guideLabel.appendChild(guideChk);
  guideLabel.appendChild(guideSpan);
  guideChk.addEventListener('change', () => { showGuide = guideChk.checked; render(); });
  expBox.appendChild(guideLabel);

  const readout = elDiv('readout au-readout',
    '<div><span data-r="l_su"></span><b data-r="su"></b></div>' +
    '<div><span data-r="l_sn"></span><b data-r="sn"></b></div>' +
    '<div><span data-r="l_raw"></span><b data-r="raw"></b></div>' +
    '<div><span data-r="l_sf"></span><b data-r="sf"></b></div>' +
    '<div class="full"><span data-r="l_sci"></span><b data-r="sci"></b></div>');
  expBox.appendChild(readout);

  // --- Challenge panel ---
  const chalBox = elDiv('au-challenge-box');
  chalBox.hidden = true;
  const chalHead = elDiv('au-chal-head');
  const chalTitle = document.createElement('strong');
  const chalBadge = document.createElement('span');
  chalBadge.className = 'au-streak-badge';
  chalHead.appendChild(chalTitle);
  chalHead.appendChild(chalBadge);
  chalBox.appendChild(chalHead);

  const chalPrompt = document.createElement('p');
  chalPrompt.className = 'au-chal-prompt';
  chalBox.appendChild(chalPrompt);

  const chalZeroNotice = elDiv('au-chal-zero');
  chalZeroNotice.hidden = true;
  chalBox.appendChild(chalZeroNotice);

  const chalForm = document.createElement('form');
  chalForm.className = 'au-chal-form';
  const chalInput = document.createElement('input');
  chalInput.type = 'text';
  chalInput.inputMode = 'decimal';
  chalInput.autocomplete = 'off';
  chalInput.className = 'au-input';
  const chalUnit = document.createElement('select');
  chalUnit.className = 'au-unit-select';
  chalUnit.innerHTML = '<option value="cm">cm</option><option value="mm">mm</option>';
  const chalSubmit = document.createElement('button');
  chalSubmit.type = 'submit';
  chalSubmit.className = 'au-submit-btn';
  chalForm.appendChild(chalInput);
  chalForm.appendChild(chalUnit);
  chalForm.appendChild(chalSubmit);
  chalBox.appendChild(chalForm);

  const chalActions = elDiv('au-chal-actions');
  const btnNextChal = document.createElement('button');
  btnNextChal.type = 'button';
  btnNextChal.className = 'au-sec-btn';
  const btnRevealChal = document.createElement('button');
  btnRevealChal.type = 'button';
  btnRevealChal.className = 'au-sec-btn';
  const chalZeroLbl = document.createElement('label');
  chalZeroLbl.className = 'au-check-lbl';
  const chalZeroChk = document.createElement('input');
  chalZeroChk.type = 'checkbox';
  const chalZeroSpan = document.createElement('span');
  chalZeroLbl.appendChild(chalZeroChk);
  chalZeroLbl.appendChild(chalZeroSpan);
  chalActions.appendChild(btnNextChal);
  chalActions.appendChild(btnRevealChal);
  chalActions.appendChild(chalZeroLbl);
  chalBox.appendChild(chalActions);

  const chalFeedback = elDiv('au-chal-fb');
  chalFeedback.hidden = true;
  chalBox.appendChild(chalFeedback);

  const note = elDiv('w-note');

  controls.appendChild(expBox);
  controls.appendChild(chalBox);
  controls.appendChild(note);

  const body = elDiv('widget-body au-body');
  body.appendChild(canvas);
  body.appendChild(controls);

  mount.innerHTML = '';
  mount.appendChild(topBar);
  mount.appendChild(body);

  const q = sel => readout.querySelector(sel);

  function getCurrentTicks() { return tool === 'vernier' ? vernierTicks : microTicks; }
  function setCurrentTicks(v) {
    if (tool === 'vernier') {
      vernierTicks = Math.max(20, Math.min(450, Math.round(v)));
    } else {
      microTicks = Math.max(50, Math.min(1200, Math.round(v)));
    }
  }

  function configureSlider() {
    if (tool === 'vernier') {
      slider.min = '20'; slider.max = '450'; slider.step = '1';
      slider.value = String(vernierTicks);
    } else {
      slider.min = '50'; slider.max = '1200'; slider.step = '1';
      slider.value = String(microTicks);
    }
  }

  function newChallenge() {
    challengeRevealed = false;
    challengeSolvedThis = false;
    chalFeedback.hidden = true;
    chalFeedback.className = 'au-chal-fb';
    chalFeedback.innerHTML = '';
    chalInput.value = '';
    chalUnit.value = tool === 'vernier' ? 'cm' : 'mm';

    if (challengeWithZero) {
      const zPool = [2, -2, 3, -3, 0];
      zeroTicks = zPool[Math.floor(Math.random() * zPool.length)];
    } else {
      zeroTicks = 0;
    }

    if (tool === 'vernier') {
      const mainMm = 6 + Math.floor(Math.random() * 35);
      const sn = Math.random() < 0.14 ? 0 : (1 + Math.floor(Math.random() * 9));
      vernierTicks = mainMm * 10 + sn;
    } else {
      const baseMm = 1 + Math.floor(Math.random() * 9);
      const half = Math.random() < 0.55 ? 50 : 0;
      const th = Math.random() < 0.12 ? 0 : (2 + Math.floor(Math.random() * 46));
      microTicks = baseMm * 100 + half + th;
    }
    configureSlider();
    render();
    chalInput.focus();
  }

  function switchTool(nextTool) {
    tool = nextTool;
    btnVern.classList.toggle('active', tool === 'vernier');
    btnMic.classList.toggle('active', tool === 'micrometer');
    configureSlider();
    if (mode === 'challenge') newChallenge();
    else { syncLabels(); render(); }
  }

  function switchMode(nextMode) {
    mode = nextMode;
    btnExp.classList.toggle('active', mode === 'explore');
    btnChal.classList.toggle('active', mode === 'challenge');
    expBox.hidden = mode !== 'explore';
    chalBox.hidden = mode !== 'challenge';
    if (mode === 'challenge') {
      newChallenge();
    } else {
      zeroTicks = 0;
      zeroOpts.forEach(o => o.btn.classList.toggle('active', o.z === 0));
      syncLabels();
      render();
    }
  }

  btnVern.addEventListener('click', () => switchTool('vernier'));
  btnMic.addEventListener('click', () => switchTool('micrometer'));
  btnExp.addEventListener('click', () => switchMode('explore'));
  btnChal.addEventListener('click', () => switchMode('challenge'));
  btnNextChal.addEventListener('click', newChallenge);
  btnRevealChal.addEventListener('click', () => {
    challengeRevealed = true;
    const en = isEn();
    const rawTicks = getCurrentTicks();
    const trueTicks = rawTicks - zeroTicks;
    const unit = tool === 'vernier' ? 'cm' : 'mm';
    const suStr = tool === 'vernier'
      ? fmt(Math.floor(rawTicks / 10) / 10, 1) + ' cm'
      : fmt(Math.floor(rawTicks / 50) * 0.5, 1) + ' mm';
    const snDiv = tool === 'vernier' ? (rawTicks % 10) : (rawTicks % 50);
    const snVal = fmt(snDiv * 0.01, 2) + ' ' + unit;
    const zNote = zeroTicks !== 0
      ? (en
          ? ' Subtract zero error (' + fmtSigned(zeroTicks / 100, 2) + ' ' + unit + ') \u2192 <strong>' + fmt(trueTicks / 100, 2) + ' ' + unit + '</strong>.'
          : ' Kurangkan galat nol (' + fmtSigned(zeroTicks / 100, 2) + ' ' + unit + ') \u2192 <strong>' + fmt(trueTicks / 100, 2) + ' ' + unit + '</strong>.')
      : '';
    chalFeedback.hidden = false;
    chalFeedback.className = 'au-chal-fb is-info';
    chalFeedback.innerHTML = en
      ? '<strong>Scale Breakdown:</strong> Main scale = ' + suStr + ', coincidental division = ' + snDiv + ' (+' + snVal + ') \u2192 reading = <strong>' + fmt(rawTicks / 100, 2) + ' ' + unit + '</strong>.' + zNote + ' Alignment line highlighted above.'
      : '<strong>Pembahasan Skala:</strong> Skala Utama = ' + suStr + ', garis nonius/putar ke-' + snDiv + ' (+' + snVal + ') \u2192 bacaan = <strong>' + fmt(rawTicks / 100, 2) + ' ' + unit + '</strong>.' + zNote + ' Garis berimpit telah disorot di atas.';
    render();
  });
  chalZeroChk.addEventListener('change', () => {
    challengeWithZero = chalZeroChk.checked;
    newChallenge();
  });
  slider.addEventListener('input', () => {
    setCurrentTicks(parseInt(slider.value, 10));
    render();
  });

  chalForm.addEventListener('submit', e => {
    e.preventDefault();
    const en = isEn();
    const rawStr = chalInput.value.trim();
    const cleaned = rawStr.replace(',', '.');
    const parsed = parseFloat(cleaned);
    if (!rawStr || Number.isNaN(parsed) || !/^-?\d+(\.\d+)?$/.test(cleaned)) {
      chalFeedback.hidden = false;
      chalFeedback.className = 'au-chal-fb is-warn';
      chalFeedback.innerHTML = en
        ? '<strong>Enter a valid number</strong> (e.g. <code>2.37</code> or <code>4.73</code>).'
        : '<strong>Masukkan angka yang valid</strong> (contoh: <code>2,37</code> atau <code>4,73</code>).';
      return;
    }

    const pickedUnit = chalUnit.value;
    const rawTicks = getCurrentTicks();
    const trueTicks = rawTicks - zeroTicks;
    const nativeUnit = tool === 'vernier' ? 'cm' : 'mm';

    let expectedVal, expectedDec, rawValInUnit;
    if (tool === 'vernier') {
      if (pickedUnit === 'cm') {
        expectedVal = trueTicks / 100;
        rawValInUnit = rawTicks / 100;
        expectedDec = 2;
      } else {
        expectedVal = trueTicks / 10;
        rawValInUnit = rawTicks / 10;
        expectedDec = 1;
      }
    } else {
      if (pickedUnit === 'mm') {
        expectedVal = trueTicks / 100;
        rawValInUnit = rawTicks / 100;
        expectedDec = 2;
      } else {
        expectedVal = trueTicks / 1000;
        rawValInUnit = rawTicks / 1000;
        expectedDec = 3;
      }
    }

    const decMatch = cleaned.includes('.') ? cleaned.split('.')[1].length : 0;
    const isExactVal = Math.abs(parsed - expectedVal) < 1e-6;

    chalFeedback.hidden = false;

    if (isExactVal) {
      if (decMatch !== expectedDec) {
        const rightFmt = fmt(expectedVal, expectedDec);
        chalFeedback.className = 'au-chal-fb is-warn';
        chalFeedback.innerHTML = en
          ? '<strong>Value right, check significant figures!</strong> This gauge resolves to <code>' + (expectedDec === 2 ? '0.01' : expectedDec === 1 ? '0.1' : '0.001') + ' ' + pickedUnit + '</code>, so write <strong>' + expectedDec + ' decimal place(s)</strong>: <code>' + rightFmt + ' ' + pickedUnit + '</code> (including any trailing zero!). Fix &amp; re-check.'
          : '<strong>Angkamu tepat, cek angka penting (s.f.)!</strong> Ketelitian alat dalam ' + pickedUnit + ' mensyaratkan tepat <strong>' + expectedDec + ' angka di belakang koma</strong>: tulis <code>' + rightFmt + ' ' + pickedUnit + '</code> (nol di akhir wajib ditulis!). Perbaiki lalu cek lagi.';
        return;
      }

      challengeRevealed = true;
      if (!challengeSolvedThis) {
        challengeSolvedThis = true;
        solvedCount++;
        streak++;
        KAStore.set('ka-alat-ukur-solved', solvedCount);
      }
      const unc = tool === 'vernier'
        ? (pickedUnit === 'cm' ? '0.005' : '0.05')
        : (pickedUnit === 'mm' ? '0.005' : '0.0005');
      const uncShow = en ? unc : unc.replace('.', ',');
      const fullValShow = fmt(expectedVal, expectedDec + 1);
      chalFeedback.className = 'au-chal-fb is-ok';
      chalFeedback.innerHTML = en
        ? '<strong>\u2713 Spot on &amp; proper s.f.!</strong> Full scientific report: <code>(' + fullValShow + ' \u00b1 ' + uncShow + ') ' + pickedUnit + '</code> (' + countSF(cleaned) + ' s.f.). Click <em>Next Random Scale</em> to keep your streak going!'
        : '<strong>\u2713 Tepat &amp; Angka Penting Sah!</strong> Penulisan ilmiah lengkap: <code>(' + fullValShow + ' \u00b1 ' + uncShow + ') ' + pickedUnit + '</code> (' + countSF(cleaned) + ' angka penting). Klik <em>Soal Acak Berikutnya</em> untuk lanjut!';
      render();
      return;
    }

    streak = 0;
    if (zeroTicks !== 0 && Math.abs(parsed - rawValInUnit) < 1e-6) {
      chalFeedback.className = 'au-chal-fb is-err';
      chalFeedback.innerHTML = en
        ? '<strong>Forgot zero-error correction!</strong> You read the raw scale accurately (' + fmt(rawValInUnit, expectedDec) + ' ' + pickedUnit + '), but remember: <code>x_true = x_read \u2212 x\u2080</code> (zero error is ' + fmtSigned(zeroTicks / 100, 2) + ' ' + nativeUnit + '). Try again!'
        : '<strong>Lupa koreksi Galat Nol!</strong> Pembacaan skalamu sudah benar (' + fmt(rawValInUnit, expectedDec) + ' ' + pickedUnit + '), tetapi ingat rumus kalibrasi: <code>x_sebenarnya = x_terbaca \u2212 x\u2080</code> (galat nol = ' + fmtSigned(zeroTicks / 100, 2) + ' ' + nativeUnit + '). Coba lagi!';
    } else if (Math.abs(parsed - expectedVal * 10) < 1e-4 || Math.abs(parsed - expectedVal / 10) < 1e-4) {
      chalFeedback.className = 'au-chal-fb is-err';
      chalFeedback.innerHTML = en
        ? '<strong>Check your unit (cm \u2194 mm)!</strong> Your digits are right, off by a factor of 10. Remember <code>1 cm = 10 mm</code> \u2014 check the unit dropdown beside the box.'
        : '<strong>Periksa satuan (cm \u2194 mm)!</strong> Angkamu benar, hanya meleset faktor 10. Ingat <code>1 cm = 10 mm</code> \u2014 cek pilihan satuan di samping kolom jawaban.';
    } else if (tool === 'micrometer' && Math.abs(Math.abs(parsed - expectedVal) - (pickedUnit === 'mm' ? 0.5 : 0.05)) < 1e-4) {
      chalFeedback.className = 'au-chal-fb is-err';
      chalFeedback.innerHTML = en
        ? '<strong>Watch the 0.5 mm half-millimeter tick!</strong> Your answer is off by exactly <code>0.50 mm</code>. Look closely below the horizontal datum line on the sleeve: is a half-mm tick visible right before the thimble bevel?'
        : '<strong>Hati-hati jebakan garis 0,5 mm!</strong> Jawabanmu meleset tepat <code>0,50 mm</code>. Perhatikan garis-garis di bagian <em>bawah</em> garis horizontal skala utama: apakah garis setengah milimeter tampak sebelum selubung putar?';
    } else {
      chalFeedback.className = 'au-chal-fb is-err';
      chalFeedback.innerHTML = en
        ? '<strong>Not quite yet.</strong> Read the last visible main-scale mark first, then add the vernier/thimble line aligning cleanly (each division = 0.01 ' + nativeUnit + '). Try again or click <em>Show Breakdown</em>.'
        : '<strong>Belum tepat.</strong> Baca dulu garis skala utama terakhir di kiri (sebelum nol nonius / tepi selubung), lalu tambahkan garis nonius/putar yang berimpit lurus (\u00d7 0,01 ' + nativeUnit + '). Coba lagi atau klik <em>Lihat Pembahasan</em>.';
    }
    syncChallengeBadge();
  });

  function syncChallengeBadge() {
    const en = isEn();
    chalBadge.textContent = en
      ? 'Solved: ' + solvedCount + ' \u00b7 Streak: ' + streak
      : 'Benar: ' + solvedCount + ' \u00b7 Beruntun: ' + streak;
  }

  function renderVernierSVG() {
    const en = isEn();
    const rawTicks = vernierTicks;
    const rawCm = rawTicks / 100;
    const suMm = Math.floor(rawTicks / 10);
    const sn = rawTicks % 10;
    const guideOn = mode === 'explore' ? showGuide : challengeRevealed;

    svg.innerHTML = '';
    const defs = svgEl('defs', {}, svg);
    const gSteel = svgEl('linearGradient', { id: 'au-steel', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': 'var(--au-metal-hi)' }, gSteel);
    svgEl('stop', { offset: '55%', 'stop-color': 'var(--au-metal-mid)' }, gSteel);
    svgEl('stop', { offset: '100%', 'stop-color': 'var(--au-metal-lo)' }, gSteel);

    const gBrass = svgEl('linearGradient', { id: 'au-brass', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#8c6232' }, gBrass);
    svgEl('stop', { offset: '45%', 'stop-color': '#c99b5b' }, gBrass);
    svgEl('stop', { offset: '100%', 'stop-color': '#6e4a20' }, gBrass);

    const clipZoom = svgEl('clipPath', { id: 'au-zoom-clip' }, defs);
    svgEl('rect', { x: 18, y: 118, width: 524, height: 132, rx: 6 }, clipZoom);

    const ovStartX = 76;
    const ovPxPerCm = 80;
    const jawX = ovStartX + rawCm * ovPxPerCm;

    svgEl('rect', {
      x: ovStartX, y: 58, width: Math.max(8, jawX - ovStartX), height: 34, rx: 3,
      fill: 'url(#au-brass)', stroke: '#5d3d18', 'stroke-width': 1
    }, svg);
    const specTxt = svgEl('text', {
      x: (ovStartX + jawX) / 2, y: 79, class: 'au-spec-lbl', 'text-anchor': 'middle'
    }, svg);
    specTxt.textContent = (jawX - ovStartX > 44) ? (en ? 'Object' : 'Benda') : '';

    svgEl('path', {
      d: 'M 42 18 L 538 18 L 538 48 L 76 48 L 76 102 L 62 102 L 42 64 Z',
      fill: 'url(#au-steel)', stroke: 'var(--au-stroke)', 'stroke-width': 1.2
    }, svg);
    for (let mm = 0; mm <= 55; mm++) {
      const tx = ovStartX + mm * (ovPxPerCm / 10);
      if (tx > 532) break;
      const len = mm % 10 === 0 ? 11 : (mm % 5 === 0 ? 7.5 : 4.5);
      svgEl('line', { x1: tx, y1: 48, x2: tx, y2: 48 - len, class: 'au-tick-ov' }, svg);
      if (mm % 10 === 0) {
        const lb = svgEl('text', { x: tx, y: 31, class: 'au-num-ov', 'text-anchor': 'middle' }, svg);
        lb.textContent = String(mm / 10);
      }
    }
    const cmLbl = svgEl('text', { x: 528, y: 31, class: 'au-num-ov', 'text-anchor': 'end' }, svg);
    cmLbl.textContent = 'cm';

    const vW = 0.9 * ovPxPerCm;
    svgEl('path', {
      d: 'M ' + jawX + ' 102 L ' + (jawX + 14) + ' 102 L ' + (jawX + 32) + ' 66 L ' + (jawX + vW + 18) + ' 66 L ' + (jawX + vW + 18) + ' 48 L ' + jawX + ' 48 Z',
      fill: 'var(--au-vern-fill)', stroke: 'var(--au-stroke)', 'stroke-width': 1.2
    }, svg);
    for (let n = 0; n <= 10; n++) {
      const vx = jawX + n * (0.09 * ovPxPerCm);
      svgEl('line', { x1: vx, y1: 48, x2: vx, y2: 55, class: 'au-tick-ov' }, svg);
    }

    svgEl('rect', {
      x: Math.max(46, jawX - 16), y: 20, width: vW + 38, height: 48, rx: 4,
      fill: 'none', stroke: 'var(--signal)', 'stroke-width': 1.5, 'stroke-dasharray': '4 3'
    }, svg);
    svgEl('line', { x1: Math.max(46, jawX - 16), y1: 68, x2: 24, y2: 118, class: 'au-loupe-ray' }, svg);
    svgEl('line', { x1: Math.min(536, jawX + vW + 22), y1: 68, x2: 536, y2: 118, class: 'au-loupe-ray' }, svg);

    svgEl('rect', {
      x: 18, y: 118, width: 524, height: 132, rx: 6,
      class: 'au-zoom-bg'
    }, svg);

    const gZoom = svgEl('g', { 'clip-path': 'url(#au-zoom-clip)' }, svg);
    const pxPerMm = 28;
    const winStartMm = Math.max(-1.2, Math.floor(rawCm * 10) - 4.2);
    const xOfMm = mm => 36 + (mm - winStartMm) * pxPerMm;

    svgEl('rect', { x: 18, y: 118, width: 524, height: 66, fill: 'url(#au-steel)' }, gZoom);
    const vernX0 = xOfMm(rawCm * 10);
    svgEl('rect', {
      x: vernX0 - 16, y: 184, width: 9 * pxPerMm + 32, height: 64,
      fill: 'var(--au-vern-fill)', stroke: 'var(--au-stroke)', 'stroke-width': 1
    }, gZoom);

    svgEl('line', { x1: 18, y1: 184, x2: 542, y2: 184, stroke: 'var(--au-stroke)', 'stroke-width': 1.4 }, gZoom);

    const mmMin = Math.max(0, Math.floor(winStartMm));
    const mmMax = Math.ceil(winStartMm + 19);
    for (let mm = mmMin; mm <= mmMax; mm++) {
      const tx = xOfMm(mm);
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0;
      const len = isCm ? 30 : (isHalf ? 22 : 14);
      const isSU = guideOn && mm === suMm;
      svgEl('line', {
        x1: tx, y1: 184, x2: tx, y2: 184 - len,
        class: isSU ? 'au-tick-hi-su' : (isCm ? 'au-tick-maj' : 'au-tick-min')
      }, gZoom);
      if (isCm) {
        const lbl = svgEl('text', { x: tx, y: 147, class: 'au-num-maj', 'text-anchor': 'middle' }, gZoom);
        lbl.textContent = String(mm / 10);
      } else if (isHalf) {
        const lbl = svgEl('text', { x: tx, y: 156, class: 'au-num-sub', 'text-anchor': 'middle' }, gZoom);
        lbl.textContent = (mm / 10).toFixed(1).replace('.', en ? '.' : ',');
      }
    }

    for (let n = 0; n <= 10; n++) {
      const posMm = rawCm * 10 + n * 0.9;
      const vx = xOfMm(posMm);
      const isMaj = n === 0 || n === 5 || n === 10;
      const len = isMaj ? 24 : 16;
      const isHit = guideOn && n === sn;
      svgEl('line', {
        x1: vx, y1: 184, x2: vx, y2: 184 + len,
        class: isHit ? 'au-tick-hi-sn' : (isMaj ? 'au-tick-maj' : 'au-tick-min')
      }, gZoom);
      const vlbl = svgEl('text', {
        x: vx, y: isMaj ? 224 : 216,
        class: isHit ? 'au-num-hi' : (isMaj ? 'au-num-v-maj' : 'au-num-v-min'),
        'text-anchor': 'middle'
      }, gZoom);
      vlbl.textContent = String(n);
    }

    if (guideOn) {
      const hitX = xOfMm(suMm + sn);
      svgEl('line', {
        x1: hitX, y1: 124, x2: hitX, y2: 244,
        class: 'au-align-line'
      }, gZoom);

      const suX = xOfMm(suMm);
      const badgeSU = svgEl('text', { x: suX, y: 133, class: 'au-badge-su', 'text-anchor': 'middle' }, gZoom);
      badgeSU.textContent = 'SU ' + fmt(suMm / 10, 1);

      const badgeSN = svgEl('text', { x: hitX, y: 242, class: 'au-badge-sn', 'text-anchor': 'middle' }, gZoom);
      badgeSN.textContent = (en ? 'Align: ' : 'Berimpit: ') + sn;
    }

    const tagW = en ? 158 : 164;
    svgEl('rect', { x: 536 - tagW, y: 123, width: tagW, height: 18, rx: 3, class: 'au-zoom-tag-bg' }, svg);
    const zTag = svgEl('text', { x: 530, y: 135, class: 'au-zoom-tag', 'text-anchor': 'end' }, svg);
    zTag.textContent = en ? '3\u00d7 SCALE MAGNIFIER (cm)' : 'PEMBESARAN SKALA 3\u00d7 (cm)';

    svgEl('rect', {
      x: 18, y: 118, width: 524, height: 132, rx: 6,
      fill: 'none', stroke: 'var(--signal)', 'stroke-width': 1.4
    }, svg);
  }

  function renderMicrometerSVG() {
    const en = isEn();
    const rawTicks = microTicks;
    const rawMm = rawTicks / 100;
    const suHalf = Math.floor(rawTicks / 50) * 0.5;
    const thDiv = rawTicks % 50;
    const guideOn = mode === 'explore' ? showGuide : challengeRevealed;

    svg.innerHTML = '';
    const defs = svgEl('defs', {}, svg);
    const gCyl = svgEl('linearGradient', { id: 'au-cyl', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': 'var(--au-metal-lo)' }, gCyl);
    svgEl('stop', { offset: '28%', 'stop-color': 'var(--au-metal-hi)' }, gCyl);
    svgEl('stop', { offset: '55%', 'stop-color': 'var(--au-metal-mid)' }, gCyl);
    svgEl('stop', { offset: '100%', 'stop-color': 'var(--au-metal-lo)' }, gCyl);

    const gThimb = svgEl('linearGradient', { id: 'au-thimb', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': 'var(--au-thimb-lo)' }, gThimb);
    svgEl('stop', { offset: '30%', 'stop-color': 'var(--au-thimb-hi)' }, gThimb);
    svgEl('stop', { offset: '70%', 'stop-color': 'var(--au-thimb-mid)' }, gThimb);
    svgEl('stop', { offset: '100%', 'stop-color': 'var(--au-thimb-lo)' }, gThimb);

    const gBrass = svgEl('linearGradient', { id: 'au-brass-m', x1: '0', y1: '0', x2: '1', y2: '0' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#8c6232' }, gBrass);
    svgEl('stop', { offset: '50%', 'stop-color': '#d2a564' }, gBrass);
    svgEl('stop', { offset: '100%', 'stop-color': '#6e4a20' }, gBrass);

    const clipTh = svgEl('clipPath', { id: 'au-th-clip' }, defs);
    svgEl('rect', { x: 20, y: 82, width: 520, height: 162, rx: 6 }, clipTh);

    svgEl('rect', { x: 18, y: 10, width: 524, height: 58, rx: 5, class: 'au-zoom-bg' }, svg);
    svgEl('rect', { x: 34, y: 27, width: 26, height: 22, rx: 2, fill: 'url(#au-cyl)', stroke: 'var(--au-stroke)' }, svg);
    const specW = Math.max(8, Math.min(72, rawMm * 5.8));
    svgEl('rect', { x: 60, y: 22, width: specW, height: 32, rx: 2, fill: 'url(#au-brass-m)', stroke: '#5d3d18' }, svg);
    svgEl('rect', { x: 60 + specW, y: 29, width: 128 - specW, height: 18, fill: 'url(#au-cyl)', stroke: 'var(--au-stroke)' }, svg);
    svgEl('rect', { x: 188, y: 23, width: 82, height: 30, rx: 2, fill: 'url(#au-cyl)', stroke: 'var(--au-stroke)' }, svg);
    const thMiniX = 246 + rawMm * 2.1;
    svgEl('rect', { x: thMiniX, y: 18, width: 70, height: 40, rx: 3, fill: 'url(#au-thimb)', stroke: 'var(--au-stroke)' }, svg);
    svgEl('rect', { x: thMiniX + 70, y: 25, width: 22, height: 26, rx: 3, fill: 'url(#au-cyl)', stroke: 'var(--au-stroke)' }, svg);
    const schLbl = svgEl('text', { x: 528, y: 42, class: 'au-num-ov', 'text-anchor': 'end' }, svg);
    schLbl.textContent = en ? 'Anvil \u2192 Wire \u2192 Spindle \u2192 Thimble' : 'Poros Tetap \u2192 Benda \u2192 Poros Geser';

    svgEl('rect', { x: 18, y: 78, width: 524, height: 172, rx: 6, class: 'au-zoom-bg' }, svg);

    const gMain = svgEl('g', { 'clip-path': 'url(#au-th-clip)' }, svg);
    const cy = 158;
    const pxPerMm = 32;
    const winStartMm = rawMm <= 8.0 ? 0 : Math.floor(rawMm - 7.5);
    const xOfMm = mm => 42 + (mm - winStartMm) * pxPerMm;
    const edgeX = xOfMm(rawMm) + 4;

    svgEl('rect', {
      x: 24, y: cy - 38, width: Math.max(40, edgeX - 24 + 8), height: 76,
      fill: 'url(#au-cyl)', stroke: 'var(--au-stroke)', 'stroke-width': 1.2
    }, gMain);

    svgEl('line', {
      x1: 24, y1: cy, x2: edgeX, y2: cy,
      class: 'au-datum-line'
    }, gMain);

    const startInt = Math.max(0, Math.floor(winStartMm));
    const endInt = Math.ceil(rawMm) + 1;
    for (let m = startInt; m <= endInt; m++) {
      if (m <= rawMm + 1e-6) {
        const tx = xOfMm(m);
        const isFive = m % 5 === 0;
        const isLastSU = guideOn && Math.abs(m - suHalf) < 1e-6;
        svgEl('line', {
          x1: tx, y1: cy, x2: tx, y2: cy - (isFive ? 24 : 17),
          class: isLastSU ? 'au-tick-hi-su' : (isFive ? 'au-tick-maj' : 'au-tick-min')
        }, gMain);
        const lb = svgEl('text', {
          x: tx, y: cy - (isFive ? 28 : 22),
          class: isLastSU ? 'au-badge-su' : (isFive ? 'au-num-maj' : 'au-num-sub'),
          'text-anchor': 'middle'
        }, gMain);
        lb.textContent = String(m);
      }
      const mh = m + 0.5;
      if (mh <= rawMm + 1e-6) {
        const hx = xOfMm(mh);
        const isLastSU = guideOn && Math.abs(mh - suHalf) < 1e-6;
        svgEl('line', {
          x1: hx, y1: cy, x2: hx, y2: cy + 18,
          class: isLastSU ? 'au-tick-hi-su' : 'au-tick-half'
        }, gMain);
        if (isLastSU) {
          const hlb = svgEl('text', { x: hx, y: cy + 32, class: 'au-badge-su', 'text-anchor': 'middle' }, gMain);
          hlb.textContent = fmt(mh, 1);
        }
      }
    }

    const bevelW = 32;
    const drumW = 148;
    const thHalfH = 56;
    svgEl('path', {
      d: 'M ' + edgeX + ' ' + (cy - 39) +
         ' L ' + (edgeX + bevelW) + ' ' + (cy - thHalfH) +
         ' L ' + (edgeX + bevelW + drumW) + ' ' + (cy - thHalfH) +
         ' L ' + (edgeX + bevelW + drumW) + ' ' + (cy + thHalfH) +
         ' L ' + (edgeX + bevelW) + ' ' + (cy + thHalfH) +
         ' L ' + edgeX + ' ' + (cy + 39) + ' Z',
      fill: 'url(#au-thimb)', stroke: 'var(--au-stroke)', 'stroke-width': 1.3
    }, gMain);

    svgEl('line', {
      x1: edgeX + bevelW, y1: cy - thHalfH, x2: edgeX + bevelW, y2: cy + thHalfH,
      stroke: 'var(--au-stroke)', 'stroke-width': 0.9, opacity: '0.55'
    }, gMain);

    for (let kx = edgeX + bevelW + 52; kx < edgeX + bevelW + drumW - 6; kx += 7) {
      svgEl('line', {
        x1: kx, y1: cy - (thHalfH - 5), x2: kx, y2: cy + (thHalfH - 5),
        stroke: 'var(--au-stroke)', 'stroke-width': 0.6, opacity: '0.18'
      }, gMain);
    }

    const pxPerDiv = 7.0;
    for (let off = -6; off <= 6; off++) {
      const d = ((thDiv + off) % 50 + 50) % 50;
      const y = cy - off * pxPerDiv;
      const isFive = d % 5 === 0;
      const isHit = guideOn && off === 0;
      const tickLen = isFive ? 23 : 14;
      svgEl('line', {
        x1: edgeX + 1, y1: y, x2: edgeX + 1 + tickLen, y2: y,
        class: isHit ? 'au-tick-hi-sn' : (isFive ? 'au-tick-maj' : 'au-tick-min')
      }, gMain);
      if (isFive || isHit) {
        const tlb = svgEl('text', {
          x: edgeX + 29 + (isFive ? 0 : 18), y: y + 3.5,
          class: isHit ? 'au-num-hi' : 'au-num-maj',
          'text-anchor': 'start'
        }, gMain);
        tlb.textContent = String(d).padStart(2, '0');
      }
    }

    if (guideOn) {
      svgEl('line', {
        x1: edgeX - 8, y1: cy, x2: edgeX + 25, y2: cy,
        class: 'au-align-line'
      }, gMain);
      const suTag = svgEl('text', { x: 30, y: 238, class: 'au-badge-su', 'text-anchor': 'start' }, svg);
      suTag.textContent = (en ? 'Sleeve (SU): ' : 'Skala Utama: ') + fmt(suHalf, 1) + ' mm';
      const snTag = svgEl('text', { x: 530, y: 238, class: 'au-badge-sn', 'text-anchor': 'end' }, svg);
      snTag.textContent = (en ? 'Thimble: ' : 'Skala Putar: ') + thDiv + ' (\u00d70,01 = ' + fmt(thDiv * 0.01, 2) + ' mm)';
    }

    svgEl('rect', { x: 24, y: 84, width: en ? 182 : 196, height: 18, rx: 3, class: 'au-zoom-tag-bg' }, svg);
    const zTag = svgEl('text', { x: 30, y: 96, class: 'au-zoom-tag' }, svg);
    zTag.textContent = en ? 'MICROMETER SCALE (0.01 mm)' : 'SKALA MIKROMETER (0,01 mm)';

    svgEl('rect', {
      x: 18, y: 78, width: 524, height: 172, rx: 6,
      fill: 'none', stroke: 'var(--signal)', 'stroke-width': 1.4
    }, svg);
  }

  function syncLabels() {
    const en = isEn();
    btnVern.textContent = en ? 'Vernier Caliper (0.01 cm)' : 'Jangka Sorong (0,01 cm)';
    btnMic.textContent = en ? 'Micrometer (0.01 mm)' : 'Mikrometer Sekrup (0,01 mm)';
    btnExp.textContent = en ? 'Explore' : 'Eksplorasi';
    btnChal.textContent = en ? 'Scale-Reading Drill' : 'Tantangan Baca Skala';

    slLabel.textContent = tool === 'vernier'
      ? (en ? 'Slide movable jaw (cm)' : 'Geser rahang sorong (cm)')
      : (en ? 'Rotate thimble (mm)' : 'Putar selubung mikrometer (mm)');

    if (tool === 'vernier') {
      nudgeBtns[0].el.textContent = en ? '\u22120.10 cm' : '\u22120,10 cm';
      nudgeBtns[1].el.textContent = en ? '\u22120.01 cm' : '\u22120,01 cm';
      nudgeBtns[2].el.textContent = en ? '+0.01 cm' : '+0,01 cm';
      nudgeBtns[3].el.textContent = en ? '+0.10 cm' : '+0,10 cm';
    } else {
      nudgeBtns[0].el.textContent = en ? '\u22120.50 mm' : '\u22120,50 mm';
      nudgeBtns[1].el.textContent = en ? '\u22120.01 mm' : '\u22120,01 mm';
      nudgeBtns[2].el.textContent = en ? '+0.01 mm' : '+0,01 mm';
      nudgeBtns[3].el.textContent = en ? '+0.50 mm' : '+0,50 mm';
    }

    const u = tool === 'vernier' ? 'cm' : 'mm';
    zeroLbl.textContent = en ? 'Zero Error (x\u2080):' : 'Galat Nol (x\u2080):';
    zeroOpts.forEach(o => {
      o.btn.textContent = o.z === 0
        ? (en ? '0 (Ideal)' : '0 (Ideal)')
        : fmtSigned(o.z / 100, 2) + ' ' + u;
    });
    guideSpan.textContent = en ? 'Highlight main & coincident lines' : 'Sorot garis skala utama & berimpit';

    q('[data-r="l_su"]').textContent = en ? 'Main scale (SU)' : 'Skala Utama (SU)';
    q('[data-r="l_sn"]').textContent = tool === 'vernier'
      ? (en ? 'Vernier scale (SN)' : 'Skala Nonius (SN)')
      : (en ? 'Thimble scale (SP)' : 'Skala Putar (SP)');
    q('[data-r="l_raw"]').textContent = zeroTicks === 0
      ? (en ? 'Scale reading' : 'Hasil terbaca')
      : (en ? 'Raw \u2192 Calibrated' : 'Terbaca \u2192 Sebenarnya');
    q('[data-r="l_sf"]').textContent = en ? 'Significant figures' : 'Angka Penting (s.f.)';
    q('[data-r="l_sci"]').textContent = en ? 'Scientific report (x \u00b1 \u00bd NST)' : 'Penulisan ilmiah (x \u00b1 \u00bd NST)';

    chalTitle.textContent = en ? 'Read the Scale Above!' : 'Baca Skala di Atas!';
    chalPrompt.textContent = tool === 'vernier'
      ? (en ? 'Enter the true measurement with proper decimal precision (2 d.p. in cm or 1 d.p. in mm).'
            : 'Ketik hasil pengukuran dengan jumlah desimal tepat (2 angka di belakang koma untuk cm, atau 1 untuk mm).')
      : (en ? 'Watch the bottom 0.5 mm ticks! Enter the true reading with 2 decimal places in mm.'
            : 'Perhatikan garis 0,5 mm di bawah garis referensi! Ketik bacaan dengan 2 angka di belakang koma (mm).');
    chalInput.placeholder = tool === 'vernier'
      ? (en ? 'e.g. 2.37' : 'mis. 2,37')
      : (en ? 'e.g. 4.73' : 'mis. 4,73');
    chalSubmit.textContent = en ? 'Check Reading' : 'Periksa';
    btnNextChal.textContent = en ? '\u21bb Next Random Scale' : '\u21bb Soal Acak Berikutnya';
    btnRevealChal.textContent = en ? 'Show Breakdown' : 'Lihat Pembahasan';
    chalZeroSpan.textContent = en ? 'Include zero-error drills' : 'Sertakan latihan Galat Nol';
    syncChallengeBadge();
  }

  function render() {
    const en = isEn();
    const rawTicks = getCurrentTicks();
    const trueTicks = rawTicks - zeroTicks;
    const u = tool === 'vernier' ? 'cm' : 'mm';

    configureSlider();
    syncLabels();

    if (tool === 'vernier') {
      renderVernierSVG();
      const suVal = Math.floor(rawTicks / 10) / 10;
      const snDiv = rawTicks % 10;
      slOut.textContent = fmt(rawTicks / 100, 2) + ' cm';
      q('[data-r="su"]').textContent = fmt(suVal, 1) + ' cm';
      q('[data-r="sn"]').textContent = snDiv + ' \u00d7 0,01 = ' + fmt(snDiv * 0.01, 2) + ' cm';
    } else {
      renderMicrometerSVG();
      const suVal = Math.floor(rawTicks / 50) * 0.5;
      const thDiv = rawTicks % 50;
      slOut.textContent = fmt(rawTicks / 100, 2) + ' mm';
      q('[data-r="su"]').textContent = fmt(suVal, 1) + ' mm';
      q('[data-r="sn"]').textContent = thDiv + ' \u00d7 0,01 = ' + fmt(thDiv * 0.01, 2) + ' mm';
    }

    const rawStr = fmt(rawTicks / 100, 2);
    const trueStr = fmt(trueTicks / 100, 2);
    q('[data-r="raw"]').textContent = zeroTicks === 0
      ? (trueStr + ' ' + u)
      : (rawStr + ' \u2192 ' + trueStr + ' ' + u);
    const sfNum = countSF((trueTicks / 100).toFixed(2));
    q('[data-r="sf"]').textContent = sfNum + (en ? ' s.f.' : ' AP');
    const uncTxt = en ? '0.005' : '0,005';
    q('[data-r="sci"]').textContent = '(' + fmt(trueTicks / 100, 3) + ' \u00b1 ' + uncTxt + ') ' + u +
      (tool === 'vernier' ? '  =  (' + fmt(trueTicks / 10, 2) + ' \u00b1 ' + (en ? '0.05' : '0,05') + ') mm' : '');

    if (mode === 'challenge' && zeroTicks !== 0) {
      chalZeroNotice.hidden = false;
      chalZeroNotice.innerHTML = en
        ? '<strong>\u26a0 Zero Error Active:</strong> <code>x\u2080 = ' + fmtSigned(zeroTicks / 100, 2) + ' ' + u + '</code>. Subtract x\u2080 from the scale reading!'
        : '<strong>\u26a0 Galat Nol Aktif:</strong> <code>x\u2080 = ' + fmtSigned(zeroTicks / 100, 2) + ' ' + u + '</code>. Ingat: x_sebenarnya = x_terbaca \u2212 x\u2080!';
    } else {
      chalZeroNotice.hidden = true;
    }

    if (mode === 'explore') {
      if (zeroTicks !== 0) {
        note.innerHTML = en
          ? '<strong>Systematic Error Demo:</strong> A zero error of ' + fmtSigned(zeroTicks / 100, 2) + ' ' + u + ' shifts every reading by the same offset. Averaging repeated trials will NOT remove it \u2014 you must calibrate via x<sub>true</sub> = x<sub>read</sub> \u2212 x<sub>0</sub>.'
          : '<strong>Demo Galat Sistematis:</strong> Galat nol ' + fmtSigned(zeroTicks / 100, 2) + ' ' + u + ' menggeser seluruh bacaan ke satu arah. Merata-ratakan ulangan TIDAK menghilangkannya \u2014 wajib dikoreksi lewat x<sub>sebenarnya</sub> = x<sub>terbaca</sub> \u2212 x<sub>0</sub>.';
      } else if (tool === 'vernier') {
        note.innerHTML = en
          ? '<strong>Reading Tip:</strong> Find the last main-scale mark just left of Vernier <code>0</code> (SU), then look along the 3\u00d7 window for the ONE Vernier tick aligned dead-on with a main-scale tick (SN \u00d7 0.01 cm).'
          : '<strong>Kunci Membaca:</strong> Cari garis skala utama tepat di kiri angka <code>0</code> nonius (SU), lalu cari di jendela 3\u00d7 SATU garis nonius yang paling lurus berimpit dengan skala utama (SN \u00d7 0,01 cm).';
      } else {
        note.innerHTML = en
          ? '<strong>Half-Millimeter Watch:</strong> Top ticks mark whole millimeters (0, 1, 2, \u2026); bottom ticks mark <code>0.5 mm</code> increments! Always check whether a bottom tick is uncovered before adding the thimble reading.'
          : '<strong>Waspada Garis 0,5 mm:</strong> Garis atas bernilai bilangan bulat mm (0, 1, 2, \u2026); garis bawah bernilai <code>0,5 mm</code>! Selalu cek apakah garis bawah terlihat sebelum menambahkan skala putar.';
      }
    } else {
      note.innerHTML = en
        ? '<strong>Exam Habit:</strong> Both Kurikulum Merdeka and Cambridge Paper 3 award marks for matching decimal places to the instrument’s resolution (e.g. write <code>2.30 cm</code>, never <code>2.3 cm</code>).'
        : '<strong>Kebiasaan Ujian:</strong> Di ulangan Merdeka maupun Cambridge Paper 3, jumlah angka di belakang koma wajib sesuai ketelitian alat (tulis <code>2,30 cm</code>, bukan <code>2,3 cm</code>).';
    }

    missions.check({ tool, mode, vernierTicks, microTicks, zeroTicks, solvedCount });
  }

  const missions = createLabMissions(host, 'alat-ukur', [
    {
      id: 'm1',
      idTxt: 'Misi 1 (Jangka Sorong): Di mode Eksplorasi (galat nol 0), atur rahang hingga terbaca tepat 2,46 cm (SU 2,4 cm + nonius ke-6).',
      en: 'Mission 1 (Vernier Caliper): In Explore mode (zero error 0), set the jaw to read exactly 2.46 cm (main 2.4 cm + vernier line 6).',
      hintId: 'Pilih Jangka Sorong \u2192 Eksplorasi, pastikan Galat Nol = 0, lalu gunakan slider atau tombol +0,01 / \u22120,01 cm sampai tepat 2,46 cm.',
      hintEn: 'Select Vernier Caliper \u2192 Explore, keep Zero Error = 0, and use the slider or \u00b10.01 cm buttons until it reads 2.46 cm.',
      test: s => s.tool === 'vernier' && s.mode === 'explore' && s.zeroTicks === 0 && s.vernierTicks === 246
    },
    {
      id: 'm2',
      idTxt: 'Misi 2 (Mikrometer Sekrup): Beralih ke Mikrometer (galat nol 0) dan atur tepat ke 5,78 mm — amati garis bawah 5,5 mm ikut muncul!',
      en: 'Mission 2 (Micrometer): Switch to Micrometer (zero error 0) and dial exactly 5.78 mm \u2014 watch the bottom 5.5 mm tick appear!',
      hintId: 'Klik tab Mikrometer Sekrup, atur slider atau tombol +0,50 / +0,01 mm hingga Skala Utama 5,5 mm dan Skala Putar 28 (5,5 + 0,28 = 5,78 mm).',
      hintEn: 'Click Micrometer, adjust with the slider or \u00b10.50 / \u00b10.01 mm buttons until Sleeve = 5.5 mm and Thimble = 28 (5.5 + 0.28 = 5.78 mm).',
      test: s => s.tool === 'micrometer' && s.mode === 'explore' && s.zeroTicks === 0 && s.microTicks === 578
    },
    {
      id: 'm3',
      idTxt: 'Misi 3 (Uji Ketelitian): Masuk ke Mode Tantangan Baca Skala dan jawab benar 2 skala acak lengkap dengan angka penting yang sah!',
      en: 'Mission 3 (Precision Drill): Switch to Scale-Reading Drill and answer 2 randomized readings correctly with valid significant figures!',
      hintId: 'Klik "Tantangan Baca Skala", baca skala di jendela pembesaran, lalu ketik hasil tepat 2 angka di belakang koma (mis. 2,30 cm atau 4,75 mm).',
      hintEn: 'Click "Scale-Reading Drill", read the magnified scale carefully, and enter your value with 2 decimal places (e.g. 2.30 cm or 4.75 mm).',
      test: s => s.solvedCount >= 2
    }
  ]);

  configureSlider();
  render();
  window.addEventListener('ka:langchange', render);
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

/* ---------- Video Pembelajaran: Aurelia Screening Room (Theater + Playlist) ----------
   Mengubah katalog kartu video semantik di #video-belajar menjadi teater
   video 16:9 yang rapi dengan filter silabus (Semua / Cambridge / Pendukung)
   serta daftar putar kompak 2 kolom. Iframe youtube-nocookie baru dimuat saat
   tombol putar atau item daftar putar diklik. */
function initYouTubeLite() {
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const sections = document.querySelectorAll('#video-belajar');

  sections.forEach(sec => {
    const cards = Array.from(sec.querySelectorAll('.vid-card'));
    if (!cards.length) return;

    // Ekstrak metadata dari kartu semantik (sumber tetap hidup tersembunyi agar data-i18n otomatis update)
    const items = cards.map((card, idx) => {
      const a = card.querySelector('.yt-lite[data-yt]');
      const id = a ? a.dataset.yt : '';
      const isCamb = !!card.querySelector('.vid-badge.cambridge');
      return {
        idx,
        card,
        id,
        href: a ? a.getAttribute('href') : ('https://www.youtube.com/watch?v=' + id),
        dur: card.querySelector('.yt-dur')?.textContent.trim() || '',
        isFeatured: card.classList.contains('vid-feature'),
        cat: isCamb ? 'cambridge' : 'general',
        readLive() {
          const badgeEl = card.querySelector('.vid-badge');
          const titleEl = card.querySelector('.vid-title');
          const chEl = card.querySelector('.vid-channel');
          const descEl = card.querySelector('.vid-body p');
          const relEl = card.querySelector('.vid-rel');
          return {
            badge: badgeEl ? badgeEl.textContent.trim() : '',
            title: titleEl ? titleEl.textContent.trim() : '',
            channel: chEl ? chEl.textContent.trim() : '',
            descHTML: descEl ? descEl.innerHTML : '',
            relHref: relEl ? relEl.getAttribute('href') : '',
            relHTML: relEl ? relEl.innerHTML : ''
          };
        }
      };
    }).filter(it => /^[\w-]{11}$/.test(it.id));

    if (!items.length) return;

    // Sembunyikan markup sumber statis (tetap ada di DOM untuk i18n & fallback)
    const legend = sec.querySelector('.vid-legend');
    if (legend) legend.classList.add('vid-source-hidden');
    sec.querySelectorAll(':scope > .vid-card, :scope > .vid-grid').forEach(el => {
      el.classList.add('vid-source-hidden');
    });

    // Bangun Aurelia Screening Room
    const theater = elDiv('vid-theater');
    const toolbar = elDiv('vid-toolbar');
    const countLbl = elSpan('vid-count-label');
    const filters = elDiv('vid-filters');
    filters.setAttribute('role', 'tablist');
    toolbar.append(countLbl, filters);

    const stage = elDiv('vid-stage');
    const stageMedia = elDiv('vid-stage-media');
    const stageMeta = elDiv('vid-stage-meta');
    stage.append(stageMedia, stageMeta);

    const plWrap = elDiv('vid-pl-wrap');
    const plHead = elDiv('vid-pl-head');
    const plGrid = elDiv('vid-playlist');
    plWrap.append(plHead, plGrid);

    theater.append(toolbar, stage, plWrap);

    const noteEl = sec.querySelector('.vid-note');
    if (noteEl) sec.insertBefore(theater, noteEl);
    else sec.appendChild(theater);

    let activeFilter = 'all';
    let currentIdx = 0;
    let isPlaying = false;

    const cambCount = items.filter(x => x.cat === 'cambridge').length;
    const genCount = items.filter(x => x.cat === 'general').length;

    function buildIframe(item) {
      const lang = (document.documentElement.lang || 'id').slice(0, 2);
      const live = item.readLive();
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + item.id +
        '?autoplay=1&rel=0&playsinline=1&hl=' + lang;
      iframe.title = live.title + ' — ' + live.channel;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      stageMedia.innerHTML = '';
      stageMedia.appendChild(iframe);
      isPlaying = true;
    }

    function renderStage(autoPlay) {
      const item = items[currentIdx] || items[0];
      const live = item.readLive();
      const en = isEn();

      if (autoPlay) {
        buildIframe(item);
      } else {
        isPlaying = false;
        const chipTxt = item.isFeatured
          ? (en ? 'Featured \u00b7 Full-Unit Lecture' : 'Video Utama \u00b7 Kuliah Satu Unit')
          : live.badge;
        stageMedia.innerHTML = '';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vid-stage-poster';
        btn.setAttribute('aria-label', (en ? 'Play video: ' : 'Putar video: ') + live.title);
        btn.innerHTML =
          '<img src="https://i.ytimg.com/vi/' + item.id + '/hqdefault.jpg" alt="" loading="lazy" decoding="async" width="480" height="360">' +
          '<span class="vid-stage-chip">' + chipTxt + '</span>' +
          '<span class="yt-play" aria-hidden="true"></span>' +
          (item.dur ? '<span class="yt-dur">' + item.dur + '</span>' : '');
        btn.addEventListener('click', () => buildIframe(item));
        stageMedia.appendChild(btn);
      }

      const badgeCls = item.cat === 'cambridge' ? 'cambridge' : 'general';
      const ytLabel = en ? 'Open on YouTube \u2197' : 'Buka di YouTube \u2197';
      stageMeta.innerHTML =
        '<div class="vid-stage-top">' +
          '<div class="vid-tags">' +
            '<span class="vid-badge ' + badgeCls + '">' + live.badge + '</span>' +
            '<span class="vid-lang">EN</span>' +
          '</div>' +
          (item.dur ? '<span class="vid-channel" style="margin:0">' + (en ? 'Duration: ' : 'Durasi: ') + item.dur + '</span>' : '') +
        '</div>' +
        '<h4 class="vid-stage-title">' + live.title + '</h4>' +
        '<div class="vid-stage-sub"><span>' + live.channel + '</span></div>' +
        '<p class="vid-stage-desc">' + live.descHTML + '</p>' +
        '<div class="vid-stage-actions">' +
          (live.relHref ? '<a class="vid-rel" href="' + live.relHref + '">' + live.relHTML + '</a>' : '<span></span>') +
          '<a class="vid-yt-ext" href="' + item.href + '" target="_blank" rel="noopener noreferrer">' + ytLabel + '</a>' +
        '</div>';

      if (window.KA_renderMath) window.KA_renderMath(stageMeta);
    }

    function renderFilters() {
      const en = isEn();
      countLbl.textContent = en
        ? items.length + ' Curated Videos \u00b7 Privacy Mode'
        : items.length + ' Video Kurasi \u00b7 Mode Privasi';
      const defs = [
        { k: 'all', lbl: (en ? 'All' : 'Semua') + ' (' + items.length + ')' },
        { k: 'cambridge', lbl: 'Cambridge (' + cambCount + ')' },
        { k: 'general', lbl: (en ? 'Supplementary' : 'Pendukung') + ' (' + genCount + ')' }
      ];
      filters.innerHTML = '';
      defs.forEach(d => {
        if (d.k === 'cambridge' && !cambCount) return;
        if (d.k === 'general' && !genCount) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'vid-filter-btn' + (activeFilter === d.k ? ' active' : '');
        b.textContent = d.lbl;
        b.addEventListener('click', () => {
          activeFilter = d.k;
          // Jika video aktif tidak termasuk filter baru, pindah ke video pertama yg cocok
          const visible = items.filter(it => activeFilter === 'all' || it.cat === activeFilter);
          if (visible.length && !visible.some(v => v.idx === currentIdx)) {
            currentIdx = visible[0].idx;
            renderStage(false);
          }
          renderFilters();
          renderPlaylist();
        });
        filters.appendChild(b);
      });
    }

    function renderPlaylist() {
      const en = isEn();
      const visible = items.filter(it => activeFilter === 'all' || it.cat === activeFilter);
      plHead.innerHTML =
        '<span>' + (en ? 'Chapter Playlist \u2014 click to play on stage' : 'Daftar Putar Bab Ini \u2014 klik untuk putar di layar utama') + '</span>' +
        '<span>' + visible.length + ' / ' + items.length + '</span>';

      plGrid.innerHTML = '';
      items.forEach(item => {
        const live = item.readLive();
        const hidden = activeFilter !== 'all' && item.cat !== activeFilter;
        const isActive = item.idx === currentIdx;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vid-pl-item' + (isActive ? ' active' : '');
        btn.hidden = hidden;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        const shortTag = item.cat === 'cambridge' ? 'Cambridge' : (en ? 'Supplementary' : 'Pendukung');
        const activeTag = en ? 'Playing' : 'Dipilih';
        btn.innerHTML =
          '<span class="vid-pl-thumb">' +
            '<img src="https://i.ytimg.com/vi/' + item.id + '/hqdefault.jpg" alt="" loading="lazy" decoding="async" width="240" height="180">' +
            '<span class="vid-pl-playing">' + activeTag + '</span>' +
            (item.dur ? '<span class="yt-dur">' + item.dur + '</span>' : '') +
          '</span>' +
          '<span class="vid-pl-info">' +
            '<span class="vid-pl-meta">' +
              '<span class="vid-pl-tag ' + item.cat + '">' + shortTag + '</span>' +
            '</span>' +
            '<span class="vid-pl-title">' + live.title + '</span>' +
            '<span class="vid-pl-ch">' + live.channel + '</span>' +
          '</span>';
        btn.addEventListener('click', () => {
          currentIdx = item.idx;
          renderStage(true);
          renderPlaylist();
          const rect = stage.getBoundingClientRect();
          if (rect.top < 78) {
            stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
        plGrid.appendChild(btn);
      });
    }

    renderFilters();
    renderStage(false);
    renderPlaylist();

    window.addEventListener('ka:langchange', () => {
      renderFilters();
      // Pertahankan iframe bila sedang diputar; hanya segarkan metadata & playlist
      if (isPlaying) {
        const item = items[currentIdx] || items[0];
        const live = item.readLive();
        const en = isEn();
        const badgeCls = item.cat === 'cambridge' ? 'cambridge' : 'general';
        const ytLabel = en ? 'Open on YouTube \u2197' : 'Buka di YouTube \u2197';
        stageMeta.innerHTML =
          '<div class="vid-stage-top">' +
            '<div class="vid-tags">' +
              '<span class="vid-badge ' + badgeCls + '">' + live.badge + '</span>' +
              '<span class="vid-lang">EN</span>' +
            '</div>' +
            (item.dur ? '<span class="vid-channel" style="margin:0">' + (en ? 'Duration: ' : 'Durasi: ') + item.dur + '</span>' : '') +
          '</div>' +
          '<h4 class="vid-stage-title">' + live.title + '</h4>' +
          '<div class="vid-stage-sub"><span>' + live.channel + '</span></div>' +
          '<p class="vid-stage-desc">' + live.descHTML + '</p>' +
          '<div class="vid-stage-actions">' +
            (live.relHref ? '<a class="vid-rel" href="' + live.relHref + '">' + live.relHTML + '</a>' : '<span></span>') +
            '<a class="vid-yt-ext" href="' + item.href + '" target="_blank" rel="noopener noreferrer">' + ytLabel + '</a>' +
          '</div>';
        if (window.KA_renderMath) window.KA_renderMath(stageMeta);
      } else {
        renderStage(false);
      }
      renderPlaylist();
    });
  });

  // Fallback bagi .yt-lite di luar #video-belajar (bila ada)
  document.querySelectorAll('.yt-lite[data-yt]').forEach(el => {
    if (el.closest('#video-belajar')) return;
    el.addEventListener('click', e => {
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

/* ---------- Cek Pemahaman Mikro (Active Recall di Tengah Bab) ---------- */
function initMicroChecks() {
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  document.querySelectorAll('.micro-check').forEach(card => {
    const ans = (card.dataset.answer || '').trim().toUpperCase();
    const opts = Array.from(card.querySelectorAll('.mc-opt'));
    const fb = card.querySelector('.mc-fb');
    const st = card.querySelector('.mc-status');
    let picked = null;

    function updateStatus() {
      if (!st) return;
      if (!picked) {
        st.textContent = isEn() ? '1-Question Pulse Check' : 'Uji Intuisi 1 Menit';
        st.className = 'mc-status';
      } else if (picked === ans) {
        st.textContent = isEn() ? '\u2713 Spot on!' : '\u2713 Tepat sekali!';
        st.className = 'mc-status is-right';
      } else {
        st.textContent = isEn() ? '\u2717 Check the intuition below' : '\u2717 Cek intuisinya di bawah';
        st.className = 'mc-status is-wrong';
      }
    }

    opts.forEach(btn => {
      btn.addEventListener('click', () => {
        picked = (btn.dataset.opt || '').trim().toUpperCase();
        opts.forEach(o => {
          const code = (o.dataset.opt || '').trim().toUpperCase();
          o.classList.remove('is-right', 'is-wrong');
          if (code === ans) o.classList.add('is-right');
          else if (code === picked) o.classList.add('is-wrong');
        });
        if (fb) {
          fb.hidden = false;
          fb.classList.toggle('is-right', picked === ans);
          fb.classList.toggle('is-wrong', picked !== ans);
          if (window.KA_renderMath) window.KA_renderMath(fb);
        }
        updateStatus();
      });
    });

    updateStatus();
    window.addEventListener('ka:langchange', updateStatus);
  });
}

/* ---------- Tombol Cetak Ringkasan Bab (Print Study Sheet) ---------- */
function initPrintNotes() {
  const currBar = document.querySelector('.page-hero .curr-bar');
  if (!currBar) return;
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'print-notes-btn';
  function sync() {
    const en = isEn();
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>' +
      '</svg>' +
      '<span>' + (en ? 'Print Notes' : 'Cetak Ringkasan') + '</span>';
    btn.setAttribute('aria-label', en ? 'Print clean study summary of this chapter' : 'Cetak lembar ringkasan bab ini');
  }
  btn.addEventListener('click', () => window.print());
  sync();
  currBar.appendChild(btn);
  window.addEventListener('ka:langchange', sync);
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
      ['iklim', u.iklim],
      ['vektor', u.vektor],
      ['kinematika', u.kinematika],
      ['dinamika', u.dinamika],
      ['energi', u.energi],
      ['momentum', u.momentum],
      ['rotasi', u.rotasi],
      ['fluida', u.fluida],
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

  window.KA_openFormulas = open;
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

/* ==========================================================================
   PUSAT EVALUASI: DASHBOARD KEMAJUAN, BANK SOAL SALAH & TRYOUT BERWAKTU
   (kemajuan.html)
   Mengagregasi progres latihan Bab 00-02 (ka:quiz:*), 18 misi 6 laboratorium
   (ka-lab-missions), checklist OSN (ka:check:osn-fisika), riwayat tryout
   (ka-tryout-history), dan bank soal salah (ka-tryout-mistakes).
   ========================================================================== */
function initKemajuanHub() {
  const tabsWrap = document.getElementById('kmj-tabs');
  const qbank = window.KA_QBANK;
  const topics = window.KA_TOPICS;
  if (!tabsWrap || !Array.isArray(qbank) || !Array.isArray(topics)) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const chapterQs = qbank.filter(q => !q.tryoutOnly);
  const qById = Object.create(null);
  qbank.forEach(q => { qById[q.qid] = q; });

  const CHAPTERS = [
    { key: 'fundamental', code: '00',  href: 'fundamental.html',  id: 'Pengukuran & Dimensi',      en: 'Measurement & Dimensions' },
    { key: 'iklim',       code: 'X',   href: 'energi-iklim.html', id: 'Energi Terbarukan & Iklim', en: 'Renewables & Climate' },
    { key: 'vektor',      code: '00B', href: 'vektor.html',       id: 'Vektor & Aljabar Arah',     en: 'Vectors & Direction' },
    { key: 'kinematika',  code: '01',  href: 'kinematika.html',  id: 'Kinematika Gerak',      en: 'Kinematics' },
    { key: 'dinamika',    code: '02',  href: 'dinamika.html',    id: 'Dinamika Newton',       en: 'Newtonian Dynamics' },
    { key: 'energi',      code: '03',  href: 'energi.html',      id: 'Usaha & Energi',        en: 'Work & Energy' },
    { key: 'momentum',    code: '04',  href: 'momentum.html',    id: 'Momentum & Tumbukan',     en: 'Momentum & Collisions' },
    { key: 'rotasi',      code: '05',  href: 'rotasi.html',      id: 'Rotasi & Gravitasi',      en: 'Rotation & Gravity' },
    { key: 'fluida',      code: '06',  href: 'fluida.html',      id: 'Fluida Statis & Dinamis', en: 'Fluid Statics & Dynamics' }
  ];

  const TIERS = [
    { key: 'mudah',     id: 'Mudah',     en: 'Easy' },
    { key: 'sedang',    id: 'Sedang',    en: 'Medium' },
    { key: 'sulit',     id: 'Sulit',     en: 'Hard' },
    { key: 'olimpiade', id: 'Olimpiade', en: 'Olympiad' },
    { key: 'teka-teki', id: 'Teka-Teki', en: 'Riddles' }
  ];

  const LABS = [
    { key: 'alat-ukur',     href: 'fundamental.html#lab-alat-ukur',  ch: '00', id: 'Jangka Sorong & Mikrometer', en: 'Caliper & Micrometer Gauge' },
    { key: 'dimensi',       href: 'fundamental.html#lab-dimensi',    ch: '00', id: 'Mesin Penebak Rumus',        en: 'Dimensional Formula-Finder' },
    { key: 'iklim',         href: 'energi-iklim.html#lab-iklim',     ch: 'X',  id: 'Pembangkit EBT & Iklim',     en: 'Clean Power & Climate Lab' },
    { key: 'vektor',        href: 'vektor.html#lab-vektor',          ch: '00B', id: 'Meja Vektor 2D',             en: '2D Vector Addition Table' },
    { key: 'gerak-lurus',   href: 'kinematika.html#lab-gerak',       ch: '01', id: 'Grafik x\u2013t & v\u2013t Gerak Lurus', en: 'Linear Motion x\u2013t & v\u2013t Graphs' },
    { key: 'parabola',      href: 'kinematika.html#lab-parabola',    ch: '01', id: 'Gerak Parabola & Planet',    en: 'Projectile & Planetary Gravity' },
    { key: 'bidang-miring', href: 'dinamika.html#lab-miring',        ch: '02', id: 'Bidang Miring & Gaya Gesek', en: 'Inclined Plane & Friction' },
    { key: 'energi',        href: 'energi.html#lab-energi',          ch: '03', id: 'Roller Coaster Energi',      en: 'Energy Roller Coaster' },
    { key: 'tumbukan',      href: 'momentum.html#lab-tumbukan',      ch: '04', id: 'Meja Tumbukan 1D',            en: '1D Collision Bench' },
    { key: 'rotasi',        href: 'rotasi.html#lab-rotasi',          ch: '05', id: 'Lomba Rotasi & Orbit Kepler', en: 'Rolling Race & Kepler Orbit' },
    { key: 'fluida',        href: 'fluida.html#lab-fluida',          ch: '06', id: 'Tangki Archimedes & Venturi', en: 'Archimedes & Venturi Tunnel' }
  ];

  const PRESETS = [
    {
      id: 'sprint', count: 10, mins: 12,
      tagId: 'Pemanasan Cepat', tagEn: 'Quick Warmup',
      titleId: 'Kuis Kilat Lintas Bab', titleEn: 'Cross-Chapter Quick Sprint',
      descId: '10 soal acak tingkat Mudah & Sedang dari Bab 00\u201306 untuk menjaga ketajaman konsep dasar Mekanika & Fluida.',
      descEn: '10 randomized Easy & Medium questions across Ch 00\u201306 to keep core Mechanics & Fluids concepts sharp.',
      filter: q => !q.tryoutOnly && (q.tier === 'mudah' || q.tier === 'sedang')
    },
    {
      id: 'pas', count: 15, mins: 20,
      tagId: 'PAS / UTBK-SNBT', tagEn: 'Term Exam / UTBK',
      titleId: 'Simulasi PAS & UTBK Fisika', titleEn: 'High-School Term & Entrance Mock',
      descId: '15 soal campuran proporsional Bab 00\u201306 meliputi pengukuran, vektor, SUVAT, dinamika, energi, tumbukan, rotasi & fluida.',
      descEn: '15 balanced questions spanning Ch 00\u201306 covering measurement, vectors, SUVAT, dynamics, energy, collisions, rotation & fluids.',
      filter: () => true
    },
    {
      id: 'cambridge', count: 15, mins: 20,
      tagId: 'Cambridge AS/A2 9702', tagEn: 'Cambridge AS/A2 9702',
      titleId: 'Simulasi Cambridge Paper 1', titleEn: 'Cambridge Paper 1 Style Mock',
      descId: '15 soal bergaya Paper 1 (mengutamakan alat ukur presisi, vektor, grafik, daya, momentum, orbit & tekanan fluida).',
      descEn: '15 Paper 1–style items prioritizing precision gauges, vectors, graphs, power, momentum, orbits & fluid pressure.',
      prioritize: q => !!q.tryoutOnly || q.topic === 'ukur' || q.topic === 'ebt-sankey' || q.topic === 'efek-rumah-kaca' || q.topic === 'vektor-komponen' || q.topic === 'gerak-grafik' || q.topic === 'newton-dbb' || q.topic === 'kekekalan-energi' || q.topic === 'tumbukan' || q.topic === 'melingkar' || q.topic === 'gravitasi' || q.topic === 'hidrostatis' || q.topic === 'archimedes'
    },
    {
      id: 'osnk', count: 12, mins: 25,
      tagId: 'Tantangan Tinggi', tagEn: 'High Challenge',
      titleId: 'Tryout Pra-OSN-K Fisika', titleEn: 'Pre-Olympiad (OSN-K) Sprint',
      descId: '12 soal khusus tingkat Sulit, Olimpiade, dan Teka-Teki (loop-the-loop, bandul balistik, baji, katrol & skaling).',
      descEn: '12 Hard, Olympiad, and Riddle problems covering loop-the-loop, ballistic pendulums, wedges, pulleys, and scaling.',
      filter: q => q.tier === 'sulit' || q.tier === 'olimpiade' || q.tier === 'teka-teki'
    }
  ];

  // State
  let activeTab = 'dashboard';
  let mistakeFilter = 'all';
  let exam = null; // active or finished tryout session
  let timerId = null;
  let reviewFilter = 'all';

  // DOM refs
  const tabBtns = Array.from(tabsWrap.querySelectorAll('[data-kmj-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-kmj-panel]'));
  const badgeMistake = document.getElementById('kmj-mistake-count');
  const kpiHost = document.getElementById('kmj-kpis');
  const bannerHost = document.getElementById('kmj-action-banner');
  const chHost = document.getElementById('kmj-chapters');
  const tpHost = document.getElementById('kmj-topics');
  const labHost = document.getElementById('kmj-labs');
  const histHost = document.getElementById('kmj-history');
  const backupHost = document.getElementById('kmj-backup');
  const mistakesHost = document.getElementById('kmj-mistakes-mount');
  const trySetup = document.getElementById('tryout-setup');
  const tryPresets = document.getElementById('tr-presets');
  const tryCustom = document.getElementById('tr-custom-mount');
  const tryActive = document.getElementById('tryout-active');
  const tryResult = document.getElementById('tryout-result');

  /* ---- Data aggregation helpers ---- */
  function getChapterQuizState() {
    let answered = 0, correct = 0, wrong = 0;
    const byChapter = {};
    CHAPTERS.forEach(c => {
      byChapter[c.key] = { total: 0, answered: 0, correct: 0, wrong: 0, tiers: {} };
      TIERS.forEach(t => { byChapter[c.key].tiers[t.key] = { total: 0, answered: 0, correct: 0 }; });
    });
    const byTopic = {};
    topics.forEach(t => { byTopic[t.key] = { meta: t, total: 0, answered: 0, correct: 0, wrong: 0 }; });

    const wrongList = [];
    const seenWrong = new Set();

    chapterQs.forEach(q => {
      const saved = KAStore.get('ka:quiz:' + q.qid, null);
      const isAns = typeof saved === 'string' && saved.length > 0;
      const isOk = isAns && saved === q.answer;
      const isErr = isAns && saved !== q.answer;

      byChapter[q.chapter].total++;
      byChapter[q.chapter].tiers[q.tier].total++;
      if (byTopic[q.topic]) byTopic[q.topic].total++;

      if (isAns) {
        answered++;
        byChapter[q.chapter].answered++;
        byChapter[q.chapter].tiers[q.tier].answered++;
        if (byTopic[q.topic]) byTopic[q.topic].answered++;
      }
      if (isOk) {
        correct++;
        byChapter[q.chapter].correct++;
        byChapter[q.chapter].tiers[q.tier].correct++;
        if (byTopic[q.topic]) byTopic[q.topic].correct++;
      }
      if (isErr) {
        wrong++;
        byChapter[q.chapter].wrong++;
        if (byTopic[q.topic]) byTopic[q.topic].wrong++;
        wrongList.push({ q, prevChoice: saved, source: 'chapter' });
        seenWrong.add(q.qid);
      }
    });

    // Also include recorded Tryout mistakes not already listed (or solved in chapter)
    const tryMistakes = KAStore.get('ka-tryout-mistakes', {}) || {};
    Object.keys(tryMistakes).forEach(qid => {
      if (seenWrong.has(qid) || !qById[qid]) return;
      const q = qById[qid];
      // If it's a chapter question that was later answered right, skip it
      if (!q.tryoutOnly && KAStore.get('ka:quiz:' + qid, null) === q.answer) return;
      wrongList.push({ q, prevChoice: tryMistakes[qid].chosen || '', source: 'tryout' });
      seenWrong.add(qid);
    });

    // Also incorporate bonus tryout answers into topic stats if any in history? Keep topic stats clean from chapterQs + tryMistakes
    const labStore = KAStore.get('ka-lab-missions', {}) || {};
    let labsDone = 0;
    const labStats = LABS.map(l => {
      const m = labStore[l.key] || {};
      const cnt = ['m1', 'm2', 'm3'].filter(k => !!m[k]).length;
      labsDone += cnt;
      return { lab: l, done: cnt, total: 3 };
    });

    const olimCheck = KAStore.get('ka:check:osn-fisika', {}) || {};
    const olimDone = Object.values(olimCheck).filter(Boolean).length;
    const history = KAStore.get('ka-tryout-history', []) || [];
    const bestTryout = history.length ? Math.max(...history.map(h => h.pct)) : null;
    const auSolved = KAStore.get('ka-alat-ukur-solved', 0) || 0;

    return {
      total: chapterQs.length, answered, correct, wrong,
      byChapter, byTopic, wrongList,
      labsDone, labsTotal: LABS.length * 3, labStats,
      olimDone, olimTotal: 10, history, bestTryout, auSolved
    };
  }

  function syncChapterSummaryToStore(chapter, tier) {
    const qs = chapterQs.filter(q => q.chapter === chapter && q.tier === tier);
    if (!qs.length) return;
    let ans = 0, ok = 0;
    qs.forEach(q => {
      const s = KAStore.get('ka:quiz:' + q.qid, null);
      if (typeof s === 'string' && s) {
        ans++;
        if (s === q.answer) ok++;
      }
    });
    const all = KAStore.get('ka-latihan', {}) || {};
    const hal = all[chapter] || {};
    const prev = hal[tier] || {};
    hal[tier] = {
      best: Math.max(prev.best || 0, ok),
      total: qs.length,
      done: (prev.done || false) || (ans === qs.length && ok === qs.length),
      dijawab: Math.max(prev.dijawab || 0, ans)
    };
    all[chapter] = hal;
    KAStore.set('ka-latihan', all);
  }

  /* ---- Tab Switching ---- */
  function setTab(name, updateHash) {
    if (!['dashboard', 'salah', 'tryout'].includes(name)) name = 'dashboard';
    activeTab = name;
    tabBtns.forEach(b => {
      const on = b.dataset.kmjTab === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    panels.forEach(p => {
      const on = p.dataset.kmjPanel === name;
      p.classList.toggle('active', on);
      p.hidden = !on;
    });
    if (updateHash && window.history && history.replaceState) {
      history.replaceState(null, '', '#' + name);
    }
    if (name === 'dashboard') renderDashboard();
    else if (name === 'salah') renderMistakes();
    else if (name === 'tryout') renderTryout();
  }

  tabBtns.forEach(b => b.addEventListener('click', () => setTab(b.dataset.kmjTab, true)));

  function updateMistakeBadge(count) {
    if (!badgeMistake) return;
    badgeMistake.textContent = String(count);
    badgeMistake.hidden = count <= 0;
  }

  /* ---- RENDER PANEL 1: DASHBOARD ---- */
  function renderDashboard() {
    const en = isEn();
    const st = getChapterQuizState();
    updateMistakeBadge(st.wrongList.length);

    const acc = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
    const chPct = Math.round((st.correct / st.total) * 100);
    const labPct = Math.round((st.labsDone / st.labsTotal) * 100);

    // 1. KPI Cards
    kpiHost.innerHTML =
      '<div class="kmj-kpi">' +
        '<span class="kmj-kpi-lbl">' + (en ? 'Chapter Quizzes Mastered' : 'Latihan Bab Tuntas') + '</span>' +
        '<strong class="kmj-kpi-val">' + st.correct + '<em>/' + st.total + '</em></strong>' +
        '<div class="kmj-bar"><i style="width:' + chPct + '%"></i></div>' +
        '<span class="kmj-kpi-sub">' + (st.answered > 0
          ? (en ? st.answered + ' attempted \u00b7 ' + acc + '% accuracy' : st.answered + ' dikerjakan \u00b7 akurasi ' + acc + '%')
          : (en ? 'Start Chapter 00 to track mastery' : 'Mulai latihan Bab 00 untuk mencatat skor')) + '</span>' +
      '</div>' +
      '<div class="kmj-kpi">' +
        '<span class="kmj-kpi-lbl">' + (en ? 'Lab Inquiry Missions' : 'Misi Laboratorium') + '</span>' +
        '<strong class="kmj-kpi-val">' + st.labsDone + '<em>/' + st.labsTotal + '</em></strong>' +
        '<div class="kmj-bar"><i style="width:' + labPct + '%"></i></div>' +
        '<span class="kmj-kpi-sub">' + (en ? 'Across ' + LABS.length + ' interactive labs' : 'Dari ' + LABS.length + ' laboratorium fisika interaktif') + '</span>' +
      '</div>' +
      '<div class="kmj-kpi">' +
        '<span class="kmj-kpi-lbl">' + (en ? 'Best Mock Exam Score' : 'Skor Terbaik Tryout') + '</span>' +
        '<strong class="kmj-kpi-val">' + (st.bestTryout !== null ? st.bestTryout + '<em>%</em>' : '\u2014') + '</strong>' +
        '<div class="kmj-bar"><i style="width:' + (st.bestTryout || 0) + '%"></i></div>' +
        '<span class="kmj-kpi-sub">' + (st.history.length > 0
          ? (en ? st.history.length + ' timed session(s) logged' : st.history.length + ' sesi tryout tercatat')
          : (en ? 'No timed tryout completed yet' : 'Belum ada sesi tryout berwaktu')) + '</span>' +
      '</div>' +
      '<div class="kmj-kpi">' +
        '<span class="kmj-kpi-lbl">' + (en ? 'Olympiad Readiness' : 'Kesiapan Olimpiade') + '</span>' +
        '<strong class="kmj-kpi-val">' + st.olimDone + '<em>/' + st.olimTotal + '</em></strong>' +
        '<div class="kmj-bar"><i style="width:' + Math.round((st.olimDone / st.olimTotal) * 100) + '%"></i></div>' +
        '<span class="kmj-kpi-sub"><a href="olimpiade.html#checklist">' + (en ? 'Open OSN checklist \u2192' : 'Buka checklist OSN \u2192') + '</a></span>' +
      '</div>';

    // 2. Smart Action Banner
    if (st.wrongList.length > 0) {
      bannerHost.innerHTML =
        '<div class="kmj-banner is-alert">' +
          '<div>' +
            '<strong>' + (en
              ? st.wrongList.length + ' missed question(s) waiting for review'
              : 'Ada ' + st.wrongList.length + ' soal yang masih keliru menunggu diperbaiki') + '</strong>' +
            '<p>' + (en
              ? 'Redoing your own mistakes with 2-step progressive hints is the fastest way to lock concepts into long-term memory.'
              : 'Mengulang khusus soal yang pernah salah dengan petunjuk bertahap adalah cara tercepat memperkuat retensi konsep.') + '</p>' +
          '</div>' +
          '<div class="kmj-banner-acts">' +
            '<button type="button" class="btn-bronze" data-go-tab="salah">' + (en ? 'Redo Missed Questions \u2192' : 'Ulangi Soal Salah Saja \u2192') + '</button>' +
            '<button type="button" class="btn-vellum" data-go-tab="tryout">' + (en ? 'Start Timed Tryout' : 'Mulai Tryout Berwaktu') + '</button>' +
          '</div>' +
        '</div>';
    } else {
      bannerHost.innerHTML =
        '<div class="kmj-banner">' +
          '<div>' +
            '<strong>' + (st.answered > 0
              ? (en ? 'Zero unresolved mistakes! Ready for a timed exam?' : 'Nol soal salah tersisa! Siap uji kecepatan di Tryout?')
              : (en ? 'Welcome to your personal Physics Mastery Hub' : 'Selamat datang di Pusat Kemajuan & Tryout Fisika')) + '</strong>' +
            '<p>' + (en
              ? 'Test yourself under real exam pressure with Cambridge Paper 1, PAS/UTBK, or Pre-OSN-K timed mock exams.'
              : 'Uji ketahananmu menghadapi waktu lewat simulasi PAS/UTBK, Cambridge Paper 1, atau Pra-OSN-K berwaktu.') + '</p>' +
          '</div>' +
          '<div class="kmj-banner-acts">' +
            '<button type="button" class="btn-bronze" data-go-tab="tryout">' + (en ? 'Launch Timed Mock Exam \u2192' : 'Mulai Tryout Berwaktu \u2192') + '</button>' +
            '<a href="fundamental.html#lab-alat-ukur" class="btn-vellum">' + (en ? 'Try Caliper & Micrometer Lab' : 'Coba Lab Jangka Sorong') + '</a>' +
          '</div>' +
        '</div>';
    }
    bannerHost.querySelectorAll('[data-go-tab]').forEach(b => {
      b.addEventListener('click', () => setTab(b.dataset.goTab, true));
    });

    // 3. Per-chapter cards
    chHost.innerHTML = CHAPTERS.map(ch => {
      const c = st.byChapter[ch.key];
      const pct = Math.round((c.correct / c.total) * 100);
      const tierHtml = TIERS.map(t => {
        const ts = c.tiers[t.key];
        const cls = ts.correct === ts.total && ts.total > 0 ? ' is-done' : (ts.answered > 0 ? ' is-part' : '');
        return '<span class="kmj-tier-pill' + cls + '">' + esc(en ? t.en : t.id) + ' <b>' + ts.correct + '/' + ts.total + '</b></span>';
      }).join('');
      return '<article class="kmj-ch-card">' +
        '<div class="kmj-ch-top">' +
          '<span class="kmj-ch-code">' + (en ? 'Ch ' : 'Bab ') + ch.code + '</span>' +
          '<span class="kmj-ch-pct">' + pct + '%</span>' +
        '</div>' +
        '<h3>' + esc(en ? ch.en : ch.id) + '</h3>' +
        '<div class="kmj-bar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="kmj-ch-meta">' + c.correct + '/' + c.total + (en ? ' correct' : ' benar') +
          (c.wrong > 0 ? ' \u00b7 <span class="kmj-err-txt">' + c.wrong + (en ? ' wrong' : ' salah') + '</span>' : '') + '</p>' +
        '<div class="kmj-tier-row">' + tierHtml + '</div>' +
        '<div class="kmj-ch-foot">' +
          '<a href="' + ch.href + '" class="kmj-link">' + (en ? 'Read chapter' : 'Baca materi') + '</a>' +
          '<a href="' + ch.href + '#latihan" class="kmj-link strong">' + (en ? 'Practice quizzes \u2192' : 'Kerjakan latihan \u2192') + '</a>' +
        '</div>' +
      '</article>';
    }).join('');

    // 4. 9 Subtopic Weakness Diagnostics
    tpHost.innerHTML = topics.map(t => {
      const ts = st.byTopic[t.key];
      const hasAns = ts.answered > 0;
      const pct = hasAns ? Math.round((ts.correct / ts.answered) * 100) : 0;
      let statusCls = 'is-idle', statusTxt = en ? 'Not tried' : 'Belum dicoba';
      if (hasAns) {
        if (pct >= 80) { statusCls = 'is-good'; statusTxt = en ? 'Solid (' + pct + '%)' : 'Kokoh (' + pct + '%)'; }
        else if (pct >= 50) { statusCls = 'is-mid'; statusTxt = en ? 'Developing (' + pct + '%)' : 'Berkembang (' + pct + '%)'; }
        else { statusCls = 'is-weak'; statusTxt = en ? 'Priority Review (' + pct + '%)' : 'Prioritas Review (' + pct + '%)'; }
      }
      return '<div class="kmj-tp-card ' + statusCls + '">' +
        '<div class="kmj-tp-head">' +
          '<strong>' + esc(en ? t.en : t.id) + '</strong>' +
          '<span class="kmj-tp-tag ' + statusCls + '">' + statusTxt + '</span>' +
        '</div>' +
        '<div class="kmj-bar sm"><i style="width:' + (hasAns ? pct : 0) + '%"></i></div>' +
        '<div class="kmj-tp-foot">' +
          '<span>' + ts.correct + '/' + ts.answered + (en ? ' right (' + ts.total + ' in bank)' : ' benar (dari ' + ts.total + ' soal bab)') + '</span>' +
          '<a href="' + t.href + '">' + (en ? 'Review section \u2192' : 'Pelajari ulang \u2192') + '</a>' +
        '</div>' +
      '</div>';
    }).join('');

    // 5. 6 Interactive Labs Tracker
    labHost.innerHTML = st.labStats.map(item => {
      const allOk = item.done === item.total;
      const dots = [0, 1, 2].map(i => '<i class="' + (i < item.done ? 'on' : '') + '"></i>').join('');
      const extra = item.lab.key === 'alat-ukur' && st.auSolved > 0
        ? ' \u00b7 ' + st.auSolved + (en ? ' scale drills solved' : ' tantangan skala benar')
        : '';
      return '<a href="' + item.lab.href + '" class="kmj-lab-card' + (allOk ? ' is-done' : '') + '">' +
        '<div class="kmj-lab-top">' +
          '<span class="kmj-ch-code">' + (en ? 'Ch ' : 'Bab ') + item.lab.ch + '</span>' +
          '<span class="kmj-lab-dots" aria-hidden="true">' + dots + '</span>' +
        '</div>' +
        '<h4>' + esc(en ? item.lab.en : item.lab.id) + '</h4>' +
        '<span class="kmj-lab-meta">' + item.done + '/' + item.total + (en ? ' missions' : ' misi') + extra + '</span>' +
      '</a>';
    }).join('');

    // 6. Tryout History
    if (!st.history.length) {
      histHost.innerHTML = '<div class="kmj-empty">' +
        '<p>' + (en
          ? 'No timed mock exams taken yet. Switch to the <strong>Timed Mock Exam</strong> tab to run your first simulation!'
          : 'Belum ada riwayat simulasi tryout berwaktu. Buka tab <strong>Mode Tryout Berwaktu</strong> untuk mencoba paket pertamamu!') + '</p>' +
        '<button type="button" class="btn-bronze" data-go-tryout>' + (en ? 'Start First Tryout \u2192' : 'Mulai Tryout Pertama \u2192') + '</button>' +
      '</div>';
      const goBtn = histHost.querySelector('[data-go-tryout]');
      if (goBtn) goBtn.addEventListener('click', () => setTab('tryout', true));
    } else {
      histHost.innerHTML = '<div class="table-scroll"><table class="math-table kmj-hist-table"><thead><tr>' +
        '<th>' + (en ? 'Date' : 'Tanggal') + '</th>' +
        '<th>' + (en ? 'Exam Preset' : 'Paket Ujian') + '</th>' +
        '<th>' + (en ? 'Score' : 'Skor') + '</th>' +
        '<th>' + (en ? 'Accuracy' : 'Akurasi') + '</th>' +
        '<th>' + (en ? 'Time Used' : 'Durasi') + '</th>' +
        '</tr></thead><tbody>' +
        st.history.map(h => {
          const dt = new Date(h.ts);
          const dateStr = dt.toLocaleDateString(en ? 'en-US' : 'id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
          const mm = Math.floor(h.usedSec / 60), ss = h.usedSec % 60;
          const dur = String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
          const cls = h.pct >= 80 ? 'is-good' : (h.pct >= 60 ? 'is-mid' : 'is-weak');
          return '<tr>' +
            '<td>' + esc(dateStr) + '</td>' +
            '<td><strong>' + esc(en ? h.titleEn : h.titleId) + '</strong></td>' +
            '<td>' + h.score + '/' + h.total + '</td>' +
            '<td><span class="kmj-tp-tag ' + cls + '">' + h.pct + '%</span></td>' +
            '<td><code>' + dur + '</code></td>' +
          '</tr>';
        }).join('') +
        '</tbody></table></div>';
    }

    // 7. Backup & Restore Progress
    renderBackupBox();
  }

  function collectProgressBackup() {
    const data = {};
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (k && (/^ka:quiz:/.test(k) || /^ka:check:/.test(k) ||
            ['ka-latihan', 'ka-lab-missions', 'ka-tryout-history', 'ka-tryout-mistakes', 'ka-alat-ukur-solved'].includes(k))) {
          data[k] = window.localStorage.getItem(k);
        }
      }
    } catch (e) {}
    return { app: 'khusni-academy', version: 2, exportedAt: new Date().toISOString(), data };
  }

  function applyProgressBackup(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || parsed.app !== 'khusni-academy' || typeof parsed.data !== 'object') {
      throw new Error('Invalid format');
    }
    let count = 0;
    Object.keys(parsed.data).forEach(k => {
      if (/^ka:quiz:/.test(k) || /^ka:check:/.test(k) ||
          ['ka-latihan', 'ka-lab-missions', 'ka-tryout-history', 'ka-tryout-mistakes', 'ka-alat-ukur-solved'].includes(k)) {
        window.localStorage.setItem(k, String(parsed.data[k]));
        count++;
      }
    });
    return count;
  }

  function renderBackupBox() {
    const en = isEn();
    backupHost.innerHTML =
      '<div class="kmj-bk-actions">' +
        '<button type="button" class="au-sec-btn" data-bk="download">' + (en ? '\u2b07 Download JSON Backup' : '\u2b07 Unduh Cadangan (.json)') + '</button>' +
        '<button type="button" class="au-sec-btn" data-bk="copy">' + (en ? '\u29c9 Copy Backup Code' : '\u29c9 Salin Kode Cadangan') + '</button>' +
        '<label class="au-sec-btn kmj-file-lbl">' + (en ? '\u2b06 Import JSON File' : '\u2b06 Impor File JSON') + '<input type="file" accept=".json,application/json" data-bk="file" hidden></label>' +
        '<button type="button" class="au-sec-btn kmj-danger-btn" data-bk="reset">' + (en ? '\u21bb Reset All Progress' : '\u21bb Reset Semua Progres') + '</button>' +
      '</div>' +
      '<div class="kmj-bk-status" data-bk="status" hidden></div>';

    const statusEl = backupHost.querySelector('[data-bk="status"]');
    const showMsg = (txt, ok) => {
      statusEl.hidden = false;
      statusEl.className = 'kmj-bk-status ' + (ok ? 'is-ok' : 'is-err');
      statusEl.textContent = txt;
    };

    backupHost.querySelector('[data-bk="download"]').addEventListener('click', () => {
      const payload = JSON.stringify(collectProgressBackup(), null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'khusni-academy-progress-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showMsg(en ? 'Backup file downloaded!' : 'File cadangan JSON berhasil diunduh!', true);
    });

    backupHost.querySelector('[data-bk="copy"]').addEventListener('click', () => {
      const payload = JSON.stringify(collectProgressBackup());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(payload).then(
          () => showMsg(en ? 'Progress JSON copied to clipboard!' : 'Kode cadangan JSON berhasil disalin!', true),
          () => showMsg(en ? 'Clipboard blocked — use Download JSON instead.' : 'Clipboard diblokir — gunakan tombol Unduh Cadangan.', false)
        );
      } else {
        showMsg(en ? 'Use Download JSON to save your backup.' : 'Gunakan tombol Unduh Cadangan untuk menyimpan.', false);
      }
    });

    backupHost.querySelector('[data-bk="file"]').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const n = applyProgressBackup(String(reader.result || ''));
          showMsg(en ? 'Restored ' + n + ' progress entries successfully!' : 'Berhasil memulihkan ' + n + ' data progres!', true);
          renderDashboard();
        } catch (err) {
          showMsg(en ? 'Invalid Khusni Academy backup file.' : 'File cadangan tidak valid.', false);
        }
      };
      reader.readAsText(file);
    });

    const resetBtn = backupHost.querySelector('[data-bk="reset"]');
    let armed = false;
    let armTimer = null;
    resetBtn.addEventListener('click', () => {
      if (!armed) {
        armed = true;
        resetBtn.textContent = en ? 'Click again to confirm wipe' : 'Yakin hapus semua? Klik lagi';
        resetBtn.classList.add('is-armed');
        armTimer = setTimeout(() => {
          armed = false;
          resetBtn.classList.remove('is-armed');
          resetBtn.textContent = en ? '\u21bb Reset All Progress' : '\u21bb Reset Semua Progres';
        }, 5000);
        return;
      }
      clearTimeout(armTimer);
      try {
        const toDel = [];
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k && (/^ka:quiz:/.test(k) || /^ka:check:/.test(k) ||
              ['ka-latihan', 'ka-lab-missions', 'ka-tryout-history', 'ka-tryout-mistakes', 'ka-alat-ukur-solved'].includes(k))) {
            toDel.push(k);
          }
        }
        toDel.forEach(k => window.localStorage.removeItem(k));
      } catch (e) {}
      renderDashboard();
    });
  }

  /* ---- RENDER PANEL 2: BANK SOAL SALAH (SMART MISTAKE REVIEW) ---- */
  function renderMistakes() {
    const en = isEn();
    const st = getChapterQuizState();
    updateMistakeBadge(st.wrongList.length);

    if (!st.wrongList.length) {
      mistakesHost.innerHTML =
        '<div class="kmj-empty">' +
          '<h3>' + (st.answered > 0
            ? (en ? '\u2713 Zero Unresolved Mistakes!' : '\u2713 Tidak Ada Soal Salah Tersisa!')
            : (en ? 'No Missed Questions Yet' : 'Belum Ada Soal Salah Tercatat')) + '</h3>' +
          '<p>' + (st.answered > 0
            ? (en ? 'Every question you attempted has been answered correctly. Ready to push further with a timed mock exam?' : 'Seluruh soal yang pernah kamu kerjakan sudah berhasil dijawab benar. Siap menantang diri di Mode Tryout Berwaktu?')
            : (en ? 'Practice quizzes inside Chapters 00\u201302 or try a Timed Mock Exam \u2014 any wrong answer will appear right here for targeted drilling.' : 'Kerjakan latihan soal di Bab 00\u201302 atau coba Mode Tryout Berwaktu \u2014 setiap soal yang keliru akan otomatis terkumpul di sini untuk dilatih ulang.')) + '</p>' +
          '<div class="kmj-empty-acts">' +
            '<button type="button" class="btn-bronze" data-go-tryout>' + (en ? 'Try Timed Mock Exam \u2192' : 'Coba Tryout Berwaktu \u2192') + '</button>' +
            '<a href="fundamental.html#latihan" class="btn-vellum">' + (en ? 'Practice Chapter 00' : 'Latihan Bab 00') + '</a>' +
          '</div>' +
        '</div>';
      const b = mistakesHost.querySelector('[data-go-tryout]');
      if (b) b.addEventListener('click', () => setTab('tryout', true));
      return;
    }

    const filtered = mistakeFilter === 'all'
      ? st.wrongList
      : st.wrongList.filter(item => item.q.chapter === mistakeFilter);

    const filterBtns = [
      ['all', (en ? 'All' : 'Semua') + ' (' + st.wrongList.length + ')'],
      ['fundamental', (en ? 'Ch 00' : 'Bab 00') + ' (' + st.wrongList.filter(x => x.q.chapter === 'fundamental').length + ')'],
      ['iklim',       (en ? 'Topic X' : 'Topik X') + ' (' + st.wrongList.filter(x => x.q.chapter === 'iklim').length + ')'],
      ['vektor',      (en ? 'Ch 00B' : 'Bab 00B') + ' (' + st.wrongList.filter(x => x.q.chapter === 'vektor').length + ')'],
      ['kinematika',  (en ? 'Ch 01' : 'Bab 01') + ' (' + st.wrongList.filter(x => x.q.chapter === 'kinematika').length + ')'],
      ['dinamika',    (en ? 'Ch 02' : 'Bab 02') + ' (' + st.wrongList.filter(x => x.q.chapter === 'dinamika').length + ')'],
      ['energi',      (en ? 'Ch 03' : 'Bab 03') + ' (' + st.wrongList.filter(x => x.q.chapter === 'energi').length + ')'],
      ['momentum',    (en ? 'Ch 04' : 'Bab 04') + ' (' + st.wrongList.filter(x => x.q.chapter === 'momentum').length + ')'],
      ['rotasi',      (en ? 'Ch 05' : 'Bab 05') + ' (' + st.wrongList.filter(x => x.q.chapter === 'rotasi').length + ')'],
      ['fluida',      (en ? 'Ch 06' : 'Bab 06') + ' (' + st.wrongList.filter(x => x.q.chapter === 'fluida').length + ')']
    ];

    mistakesHost.innerHTML =
      '<div class="chips kmj-ms-filters">' +
        filterBtns.map(f => '<button type="button" class="chip' + (mistakeFilter === f[0] ? ' active' : '') + '" data-mf="' + f[0] + '">' + esc(f[1]) + '</button>').join('') +
      '</div>' +
      '<div class="kmj-ms-list" id="kmj-ms-cards"></div>';

    mistakesHost.querySelectorAll('[data-mf]').forEach(btn => {
      btn.addEventListener('click', () => {
        mistakeFilter = btn.dataset.mf;
        renderMistakes();
      });
    });

    const listEl = mistakesHost.querySelector('#kmj-ms-cards');
    if (!filtered.length) {
      listEl.innerHTML = '<div class="kmj-empty"><p>' + (en ? 'No mistakes in this chapter!' : 'Tidak ada soal salah di bab ini!') + '</p></div>';
      return;
    }

    const hintsMap = window.KA_QUIZ_HINTS || {};
    const chLabel = key => {
      const c = CHAPTERS.find(x => x.key === key);
      return c ? ((en ? 'Ch ' : 'Bab ') + c.code + ' \u00b7 ' + (en ? c.en : c.id)) : key;
    };
    const tierLabel = key => {
      const t = TIERS.find(x => x.key === key);
      return t ? (en ? t.en : t.id) : key;
    };

    filtered.forEach((item, idx) => {
      const q = item.q;
      const loc = en ? q.en : q.id;
      const card = document.createElement('article');
      card.className = 'quiz-card kmj-ms-card';

      const metaBar = elDiv('kmj-ms-meta',
        '<span class="kmj-ch-code">' + esc(chLabel(q.chapter)) + '</span>' +
        '<span class="kmj-tier-pill">' + esc(tierLabel(q.tier)) + '</span>' +
        (item.prevChoice ? '<span class="kmj-prev-wrong">' + (en ? 'Previous pick: ' : 'Jawaban sebelumnya: ') + esc(item.prevChoice) + '</span>' : ''));
      card.appendChild(metaBar);

      const qHead = elDiv('quiz-head', '<span class="quiz-number">' + (idx + 1) + '</span><p class="quiz-question">' + loc.q + '</p>');
      card.appendChild(qHead);

      const optsWrap = elDiv('quiz-options');
      ['A', 'B', 'C', 'D'].forEach(letter => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'quiz-option';
        b.dataset.option = letter;
        b.innerHTML = loc.opts[letter];
        optsWrap.appendChild(b);
      });
      card.appendChild(optsWrap);

      // Progressive Hints (2 steps!)
      const hObj = hintsMap[q.qid];
      if (hObj) {
        let hLvl = 0;
        const hBar = elDiv('hint-bar');
        const hBtn = document.createElement('button');
        hBtn.type = 'button';
        hBtn.className = 'hint-btn';
        hBtn.textContent = en ? '\ud83d\udca1 Need a Hint? (1/2)' : '\ud83d\udca1 Butuh Petunjuk? (1/2)';
        hBar.appendChild(hBtn);
        const hSteps = elDiv('hint-steps');
        hSteps.hidden = true;
        hBtn.addEventListener('click', () => {
          const arr = (en ? hObj.en : hObj.id) || [];
          if (hLvl < arr.length) hLvl++;
          hSteps.hidden = false;
          hSteps.innerHTML = arr.slice(0, hLvl).map((t, i) =>
            '<div class="hint-step"><strong>' + (en ? 'Hint ' : 'Petunjuk ') + (i + 1) + '</strong>' + t + '</div>'
          ).join('');
          if (hLvl >= arr.length) {
            hBtn.disabled = true;
            hBtn.textContent = en ? '\u2713 All hints revealed' : '\u2713 Semua petunjuk terbuka';
          } else {
            hBtn.textContent = en ? '\ud83d\udca1 Next Hint (2/2)' : '\ud83d\udca1 Petunjuk Lanjutan (2/2)';
          }
          if (window.KA_renderMath) window.KA_renderMath(hSteps);
        });
        card.appendChild(hBar);
        card.appendChild(hSteps);
      }

      const fb = elDiv('quiz-feedback');
      fb.hidden = true;
      card.appendChild(fb);

      optsWrap.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', () => {
          if (card.dataset.answered === 'true') return;
          const pick = opt.dataset.option;
          const isOk = pick === q.answer;
          card.dataset.answered = 'true';
          optsWrap.querySelectorAll('.quiz-option').forEach(o => {
            o.disabled = true;
            if (o.dataset.option === q.answer) o.classList.add(o.dataset.option === pick ? 'correct' : 'reveal-correct');
            else if (o.dataset.option === pick) o.classList.add('incorrect');
          });

          fb.hidden = false;
          fb.classList.remove('is-correct', 'is-incorrect');
          fb.classList.add(isOk ? 'is-correct' : 'is-incorrect');

          if (isOk) {
            // Mark mastered in localStorage!
            if (!q.tryoutOnly) {
              KAStore.set('ka:quiz:' + q.qid, q.answer);
              syncChapterSummaryToStore(q.chapter, q.tier);
            }
            const tm = KAStore.get('ka-tryout-mistakes', {}) || {};
            if (tm[q.qid]) {
              delete tm[q.qid];
              KAStore.set('ka-tryout-mistakes', tm);
            }
            card.classList.add('is-resolved');
            fb.innerHTML = '<strong>' + (en ? '\u2713 Mastered &amp; Cleared!' : '\u2713 Tuntas &amp; Progres Diperbarui!') + '</strong> ' + loc.exp;
            updateMistakeBadge(getChapterQuizState().wrongList.length);
          } else {
            fb.innerHTML = '<strong>' + (en ? 'Still off \u2014 read carefully:' : 'Masih keliru \u2014 pahami alurnya:') + '</strong> ' + loc.exp +
              ' <button type="button" class="kmj-retry-inline">' + (en ? 'Try again' : 'Coba lagi') + '</button>';
            const retryBtn = fb.querySelector('.kmj-retry-inline');
            if (retryBtn) {
              retryBtn.addEventListener('click', () => {
                delete card.dataset.answered;
                optsWrap.querySelectorAll('.quiz-option').forEach(o => {
                  o.disabled = false;
                  o.classList.remove('correct', 'incorrect', 'reveal-correct');
                });
                fb.hidden = true;
              });
            }
          }
          if (window.KA_renderMath) window.KA_renderMath(fb);
        });
      });

      listEl.appendChild(card);
    });

    if (window.KA_renderMath) window.KA_renderMath(listEl);
  }

  /* ---- RENDER PANEL 3: MODE TRYOUT BERWAKTU ---- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60), r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function clearTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function startTryout(cfg) {
    clearTimer();
    const pool = cfg.questions;
    if (!pool.length) return;

    exam = {
      id: cfg.id,
      titleId: cfg.titleId,
      titleEn: cfg.titleEn,
      questions: pool,
      answers: {},       // { [idx]: 'A'|'B'|'C'|'D' }
      flags: {},         // { [idx]: true }
      current: 0,
      limitSec: cfg.mins > 0 ? cfg.mins * 60 : 0,
      remainSec: cfg.mins > 0 ? cfg.mins * 60 : 0,
      elapsedSec: 0,
      finished: false,
      result: null
    };
    reviewFilter = 'all';

    trySetup.hidden = true;
    tryResult.hidden = true;
    tryActive.hidden = false;

    timerId = setInterval(() => {
      if (!exam || exam.finished) { clearTimer(); return; }
      exam.elapsedSec++;
      if (exam.limitSec > 0) {
        exam.remainSec = Math.max(0, exam.limitSec - exam.elapsedSec);
        syncTimerEl();
        if (exam.remainSec <= 0) {
          finishTryout(true);
        }
      } else {
        syncTimerEl();
      }
    }, 1000);

    renderActiveExam();
    window.scrollTo({ top: Math.max(0, tabsWrap.offsetTop - 90), behavior: REDUCE_MOTION ? 'auto' : 'smooth' });
  }

  function syncTimerEl() {
    const el = tryActive.querySelector('[data-tr-clock]');
    if (!el || !exam) return;
    if (exam.limitSec > 0) {
      el.textContent = formatClock(exam.remainSec);
      el.classList.toggle('is-warn', exam.remainSec <= 120 && exam.remainSec > 30);
      el.classList.toggle('is-crit', exam.remainSec <= 30);
    } else {
      el.textContent = formatClock(exam.elapsedSec);
      el.classList.remove('is-warn', 'is-crit');
    }
  }

  function finishTryout(byTimeout) {
    if (!exam || exam.finished) return;
    clearTimer();
    exam.finished = true;

    let score = 0;
    const byChapter = {};
    const byTopic = {};
    const tryMistakes = KAStore.get('ka-tryout-mistakes', {}) || {};

    exam.questions.forEach((q, idx) => {
      const pick = exam.answers[idx] || '';
      const ok = pick === q.answer;
      if (ok) score++;
      else {
        // Record in mistake bank for future targeted drilling
        tryMistakes[q.qid] = { chosen: pick || '\u2014', ts: Date.now() };
      }

      if (!byChapter[q.chapter]) byChapter[q.chapter] = { right: 0, total: 0 };
      byChapter[q.chapter].total++;
      if (ok) byChapter[q.chapter].right++;

      if (!byTopic[q.topic]) byTopic[q.topic] = { right: 0, total: 0 };
      byTopic[q.topic].total++;
      if (ok) byTopic[q.topic].right++;
    });

    KAStore.set('ka-tryout-mistakes', tryMistakes);

    const total = exam.questions.length;
    const pct = Math.round((score / total) * 100);
    const entry = {
      id: Date.now(),
      ts: Date.now(),
      presetId: exam.id,
      titleId: exam.titleId,
      titleEn: exam.titleEn,
      score, total, pct,
      usedSec: exam.elapsedSec,
      limitSec: exam.limitSec,
      byTimeout: !!byTimeout
    };
    const hist = KAStore.get('ka-tryout-history', []) || [];
    hist.unshift(entry);
    KAStore.set('ka-tryout-history', hist.slice(0, 10));

    exam.result = { score, total, pct, byChapter, byTopic, byTimeout: !!byTimeout };
    updateMistakeBadge(getChapterQuizState().wrongList.length);

    tryActive.hidden = true;
    tryResult.hidden = false;
    renderTryoutResult();
    window.scrollTo({ top: Math.max(0, tabsWrap.offsetTop - 90), behavior: REDUCE_MOTION ? 'auto' : 'smooth' });
  }

  function renderTryoutSetup() {
    const en = isEn();
    const st = getChapterQuizState();

    // 1. Preset Cards
    tryPresets.innerHTML = PRESETS.map(p =>
      '<article class="tr-preset-card">' +
        '<span class="tr-preset-tag">' + esc(en ? p.tagEn : p.tagId) + '</span>' +
        '<h4>' + esc(en ? p.titleEn : p.titleId) + '</h4>' +
        '<p>' + esc(en ? p.descEn : p.descId) + '</p>' +
        '<div class="tr-preset-meta">' +
          '<span>' + p.count + (en ? ' questions' : ' soal') + '</span>' +
          '<span>\u00b7</span>' +
          '<span>' + p.mins + (en ? ' min' : ' menit') + '</span>' +
        '</div>' +
        '<button type="button" class="btn-bronze tr-start-btn" data-preset="' + p.id + '">' + (en ? 'Start Exam \u2192' : 'Mulai Simulasi \u2192') + '</button>' +
      '</article>'
    ).join('');

    tryPresets.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = PRESETS.find(x => x.id === btn.dataset.preset);
        if (!p) return;
        let selected;
        if (p.prioritize) {
          const prio = shuffle(qbank.filter(p.prioritize));
          const rest = shuffle(qbank.filter(q => !p.prioritize(q)));
          selected = shuffle(prio.concat(rest).slice(0, p.count));
        } else {
          selected = shuffle(qbank.filter(p.filter)).slice(0, p.count);
        }
        startTryout({ id: p.id, titleId: p.titleId, titleEn: p.titleEn, questions: selected, mins: p.mins });
      });
    });

    // 2. Custom Session Builder
    tryCustom.innerHTML =
      '<div class="tr-custom-grid">' +
        '<label><span>' + (en ? 'Chapter scope' : 'Cakupan Bab') + '</span>' +
          '<select id="tr-c-ch">' +
            '<option value="all">' + (en ? 'All 9 Chapters (Phase E\u2013F)' : 'Semua 9 Bab (Fase E\u2013F)') + '</option>' +
            '<option value="fundamental">' + (en ? 'Ch 00 \u00b7 Measurement &amp; Dimensions' : 'Bab 00 \u00b7 Pengukuran &amp; Dimensi') + '</option>' +
            '<option value="iklim">' + (en ? 'Topic X \u00b7 Renewable Energy &amp; Climate' : 'Topik X \u00b7 Energi Terbarukan &amp; Iklim') + '</option>' +
            '<option value="vektor">' + (en ? 'Ch 00B \u00b7 Vectors &amp; Directional Algebra' : 'Bab 00B \u00b7 Vektor &amp; Aljabar Arah') + '</option>' +
            '<option value="kinematika">' + (en ? 'Ch 01 \u00b7 Kinematics' : 'Bab 01 \u00b7 Kinematika') + '</option>' +
            '<option value="dinamika">' + (en ? 'Ch 02 \u00b7 Newtonian Dynamics' : 'Bab 02 \u00b7 Dinamika Newton') + '</option>' +
            '<option value="energi">' + (en ? 'Ch 03 \u00b7 Work &amp; Energy' : 'Bab 03 \u00b7 Usaha &amp; Energi') + '</option>' +
            '<option value="momentum">' + (en ? 'Ch 04 \u00b7 Momentum &amp; Collisions' : 'Bab 04 \u00b7 Momentum &amp; Tumbukan') + '</option>' +
            '<option value="rotasi">' + (en ? 'Ch 05 \u00b7 Rotation &amp; Gravity' : 'Bab 05 \u00b7 Rotasi &amp; Gravitasi') + '</option>' +
            '<option value="fluida">' + (en ? 'Ch 06 \u00b7 Fluid Statics &amp; Dynamics' : 'Bab 06 \u00b7 Fluida Statis &amp; Dinamis') + '</option>' +
          '</select>' +
        '</label>' +
        '<label><span>' + (en ? 'Difficulty focus' : 'Fokus Tingkat') + '</span>' +
          '<select id="tr-c-lvl">' +
            '<option value="all">' + (en ? 'Mixed All Levels' : 'Campuran Semua Tingkat') + '</option>' +
            '<option value="core">' + (en ? 'Easy & Medium' : 'Dasar & Menengah (Mudah\u2013Sedang)') + '</option>' +
            '<option value="adv">' + (en ? 'Hard, Olympiad & Riddles' : 'Tantangan Tinggi (Sulit\u2013Olimpiade)') + '</option>' +
            '<option value="wrong"' + (st.wrongList.length ? '' : ' disabled') + '>' +
              (en ? 'Missed Questions Only (' + st.wrongList.length + ')' : 'Khusus Soal Salah (' + st.wrongList.length + ')') +
            '</option>' +
          '</select>' +
        '</label>' +
        '<label><span>' + (en ? 'Question count' : 'Jumlah Soal') + '</span>' +
          '<select id="tr-c-cnt">' +
            '<option value="5">5 ' + (en ? 'questions' : 'soal') + '</option>' +
            '<option value="10" selected>10 ' + (en ? 'questions' : 'soal') + '</option>' +
            '<option value="15">15 ' + (en ? 'questions' : 'soal') + '</option>' +
            '<option value="20">20 ' + (en ? 'questions' : 'soal') + '</option>' +
          '</select>' +
        '</label>' +
        '<label><span>' + (en ? 'Time limit' : 'Batas Waktu') + '</span>' +
          '<select id="tr-c-time">' +
            '<option value="8">8 ' + (en ? 'min' : 'menit') + '</option>' +
            '<option value="12" selected>12 ' + (en ? 'min' : 'menit') + '</option>' +
            '<option value="20">20 ' + (en ? 'min' : 'menit') + '</option>' +
            '<option value="30">30 ' + (en ? 'min' : 'menit') + '</option>' +
            '<option value="0">' + (en ? 'Untimed (Practice)' : 'Tanpa Batas Waktu') + '</option>' +
          '</select>' +
        '</label>' +
      '</div>' +
      '<div class="tr-custom-foot">' +
        '<span class="tr-custom-hint" id="tr-c-info"></span>' +
        '<button type="button" class="btn-bronze" id="tr-c-start">' + (en ? 'Launch Custom Tryout \u2192' : 'Mulai Tryout Kustom \u2192') + '</button>' +
      '</div>';

    const selCh = tryCustom.querySelector('#tr-c-ch');
    const selLvl = tryCustom.querySelector('#tr-c-lvl');
    const selCnt = tryCustom.querySelector('#tr-c-cnt');
    const selTime = tryCustom.querySelector('#tr-c-time');
    const infoEl = tryCustom.querySelector('#tr-c-info');
    const startBtn = tryCustom.querySelector('#tr-c-start');

    function getCustomPool() {
      const ch = selCh.value, lvl = selLvl.value;
      let pool;
      if (lvl === 'wrong') {
        pool = getChapterQuizState().wrongList.map(x => x.q);
      } else {
        pool = qbank.slice();
        if (lvl === 'core') pool = pool.filter(q => q.tier === 'mudah' || q.tier === 'sedang');
        else if (lvl === 'adv') pool = pool.filter(q => q.tier === 'sulit' || q.tier === 'olimpiade' || q.tier === 'teka-teki');
      }
      if (ch !== 'all') pool = pool.filter(q => q.chapter === ch);
      return pool;
    }

    function updateInfo() {
      const pool = getCustomPool();
      const want = parseInt(selCnt.value, 10) || 10;
      const actual = Math.min(want, pool.length);
      infoEl.textContent = en
        ? actual + ' question(s) ready from ' + pool.length + ' matching items.'
        : actual + ' soal siap diacak dari ' + pool.length + ' soal yang cocok.';
      startBtn.disabled = actual === 0;
    }

    [selCh, selLvl, selCnt].forEach(s => s.addEventListener('change', updateInfo));
    updateInfo();

    startBtn.addEventListener('click', () => {
      const pool = shuffle(getCustomPool());
      const want = parseInt(selCnt.value, 10) || 10;
      const mins = parseInt(selTime.value, 10) || 0;
      const picked = pool.slice(0, Math.min(want, pool.length));
      if (!picked.length) return;
      startTryout({
        id: 'custom',
        titleId: 'Tryout Kustom (' + picked.length + ' Soal)',
        titleEn: 'Custom Mock Exam (' + picked.length + ' Qs)',
        questions: picked,
        mins
      });
    });
  }

  function renderActiveExam() {
    if (!exam || exam.finished) return;
    const en = isEn();
    const total = exam.questions.length;
    const idx = exam.current;
    const q = exam.questions[idx];
    const loc = en ? q.en : q.id;
    const answeredCount = Object.keys(exam.answers).length;
    const chObj = CHAPTERS.find(c => c.key === q.chapter);
    const tierObj = TIERS.find(t => t.key === q.tier);

    tryActive.innerHTML =
      '<div class="tr-hud">' +
        '<div class="tr-hud-left">' +
          '<span class="tr-hud-title">' + esc(en ? exam.titleEn : exam.titleId) + '</span>' +
          '<span class="tr-hud-prog">' + answeredCount + '/' + total + (en ? ' answered' : ' terjawab') + '</span>' +
        '</div>' +
        '<div class="tr-hud-right">' +
          '<div class="tr-clock" data-tr-clock>' + formatClock(exam.limitSec > 0 ? exam.remainSec : exam.elapsedSec) + '</div>' +
          '<button type="button" class="btn-bronze tr-submit-btn" data-tr-submit>' + (en ? 'Submit Exam' : 'Kumpulkan') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="tr-workspace">' +
        '<div class="tr-stage">' +
          '<div class="tr-q-meta">' +
            '<span class="kmj-ch-code">' + (en ? 'Question ' : 'Soal ') + (idx + 1) + ' / ' + total + '</span>' +
            '<span class="kmj-tier-pill">' + esc(chObj ? ((en ? 'Ch ' : 'Bab ') + chObj.code) : '') + ' \u00b7 ' + esc(tierObj ? (en ? tierObj.en : tierObj.id) : '') + '</span>' +
            '<button type="button" class="tr-flag-btn' + (exam.flags[idx] ? ' active' : '') + '" data-tr-flag>' +
              (exam.flags[idx]
                ? (en ? '\u2691 Flagged' : '\u2691 Ditandai Ragu')
                : (en ? '\u2690 Flag for Review' : '\u2690 Tandai Ragu-Ragu')) +
            '</button>' +
          '</div>' +
          '<p class="tr-question">' + loc.q + '</p>' +
          '<div class="quiz-options tr-options">' +
            ['A', 'B', 'C', 'D'].map(letter =>
              '<button type="button" class="quiz-option' + (exam.answers[idx] === letter ? ' selected' : '') + '" data-option="' + letter + '">' + loc.opts[letter] + '</button>'
            ).join('') +
          '</div>' +
          '<div class="tr-nav-row">' +
            '<button type="button" class="au-sec-btn" data-tr-prev' + (idx === 0 ? ' disabled' : '') + '>' + (en ? '\u2190 Previous' : '\u2190 Sebelumnya') + '</button>' +
            '<button type="button" class="au-sec-btn tr-abort-btn" data-tr-abort>' + (en ? 'Exit Exam' : 'Batalkan') + '</button>' +
            (idx < total - 1
              ? '<button type="button" class="btn-bronze" data-tr-next>' + (en ? 'Next \u2192' : 'Berikutnya \u2192') + '</button>'
              : '<button type="button" class="btn-bronze" data-tr-submit2>' + (en ? 'Finish &amp; Submit \u2713' : 'Selesai &amp; Kumpulkan \u2713') + '</button>') +
          '</div>' +
        '</div>' +
        '<aside class="tr-sidebar">' +
          '<div class="tr-side-head">' + (en ? 'Question Navigator' : 'Navigasi Soal') + '</div>' +
          '<div class="tr-grid">' +
            exam.questions.map((_, i) => {
              const cls = (i === idx ? ' current' : '') +
                (exam.answers[i] ? ' answered' : '') +
                (exam.flags[i] ? ' flagged' : '');
              return '<button type="button" class="tr-num' + cls + '" data-tr-jump="' + i + '">' + (i + 1) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="tr-legend">' +
            '<span><i class="dot answered"></i>' + (en ? 'Answered' : 'Terjawab') + '</span>' +
            '<span><i class="dot flagged"></i>' + (en ? 'Flagged' : 'Ragu-ragu') + '</span>' +
            '<span><i class="dot empty"></i>' + (en ? 'Blank' : 'Kosong') + '</span>' +
          '</div>' +
          '<p class="tr-booklet-tip">' + (en
            ? 'Tip: You can open <strong>Formulas</strong> in the top bar anytime, just like Cambridge Paper 1.'
            : 'Tips: Kamu tetap bisa membuka <strong>Rumus</strong> di navbar kapan saja, seperti Data Booklet Cambridge.') + '</p>' +
        '</aside>' +
      '</div>';

    syncTimerEl();

    tryActive.querySelectorAll('.tr-options .quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        exam.answers[idx] = btn.dataset.option;
        renderActiveExam();
      });
    });

    tryActive.querySelector('[data-tr-flag]').addEventListener('click', () => {
      if (exam.flags[idx]) delete exam.flags[idx];
      else exam.flags[idx] = true;
      renderActiveExam();
    });

    const prevBtn = tryActive.querySelector('[data-tr-prev]');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (exam.current > 0) { exam.current--; renderActiveExam(); } });
    const nextBtn = tryActive.querySelector('[data-tr-next]');
    if (nextBtn) nextBtn.addEventListener('click', () => { if (exam.current < total - 1) { exam.current++; renderActiveExam(); } });

    tryActive.querySelectorAll('[data-tr-jump]').forEach(b => {
      b.addEventListener('click', () => {
        exam.current = parseInt(b.dataset.trJump, 10) || 0;
        renderActiveExam();
      });
    });

    // Two-click submit if blanks remain
    const handleSubmit = btn => {
      const blanks = total - Object.keys(exam.answers).length;
      if (blanks > 0 && btn.dataset.armed !== '1') {
        btn.dataset.armed = '1';
        btn.textContent = en
          ? blanks + ' blank \u2014 Confirm Submit?'
          : blanks + ' kosong \u2014 Yakin Kumpulkan?';
        return;
      }
      finishTryout(false);
    };
    const sub1 = tryActive.querySelector('[data-tr-submit]');
    const sub2 = tryActive.querySelector('[data-tr-submit2]');
    if (sub1) sub1.addEventListener('click', () => handleSubmit(sub1));
    if (sub2) sub2.addEventListener('click', () => handleSubmit(sub2));

    // Two-click abort
    const abortBtn = tryActive.querySelector('[data-tr-abort]');
    if (abortBtn) {
      abortBtn.addEventListener('click', () => {
        if (abortBtn.dataset.armed !== '1') {
          abortBtn.dataset.armed = '1';
          abortBtn.textContent = en ? 'Click again to exit' : 'Klik lagi untuk keluar';
          return;
        }
        clearTimer();
        exam = null;
        tryActive.hidden = true;
        tryResult.hidden = true;
        trySetup.hidden = false;
        renderTryoutSetup();
      });
    }

    if (window.KA_renderMath) window.KA_renderMath(tryActive);
  }

  function renderTryoutResult() {
    if (!exam || !exam.result) return;
    const en = isEn();
    const r = exam.result;
    let bandId, bandEn, bandCls;
    if (r.pct >= 85) { bandId = 'Sangat Siap \u00b7 Setara Grade A* / Lolos OSN-K'; bandEn = 'Outstanding \u00b7 Grade A* / Olympiad Ready'; bandCls = 'is-good'; }
    else if (r.pct >= 70) { bandId = 'Mantap \u00b7 Setara Grade A\u2013B'; bandEn = 'Strong \u00b7 Grade A\u2013B Readiness'; bandCls = 'is-good'; }
    else if (r.pct >= 50) { bandId = 'Cukup Baik \u00b7 Perkuat Topik Lemah'; bandEn = 'Developing \u00b7 Reinforce Weak Topics'; bandCls = 'is-mid'; }
    else { bandId = 'Bangun Fondasi Konsep Dulu'; bandEn = 'Rebuild Core Foundations First'; bandCls = 'is-weak'; }

    const topicRows = Object.keys(r.byTopic).map(tKey => {
      const m = topics.find(x => x.key === tKey);
      const d = r.byTopic[tKey];
      const p = Math.round((d.right / d.total) * 100);
      const cls = p >= 80 ? 'is-good' : (p >= 50 ? 'is-mid' : 'is-weak');
      return '<div class="kmj-tp-card ' + cls + '">' +
        '<div class="kmj-tp-head">' +
          '<strong>' + esc(m ? (en ? m.en : m.id) : tKey) + '</strong>' +
          '<span class="kmj-tp-tag ' + cls + '">' + d.right + '/' + d.total + ' (' + p + '%)</span>' +
        '</div>' +
        '<div class="kmj-bar sm"><i style="width:' + p + '%"></i></div>' +
        (m ? '<div class="kmj-tp-foot"><span></span><a href="' + m.href + '">' + (en ? 'Study section \u2192' : 'Pelajari subbab \u2192') + '</a></div>' : '') +
      '</div>';
    }).join('');

    const wrongTotal = r.total - r.score;
    const flagTotal = Object.keys(exam.flags).length;

    const filteredReview = exam.questions.map((q, idx) => ({ q, idx, pick: exam.answers[idx] || '', ok: exam.answers[idx] === q.answer, flagged: !!exam.flags[idx] }))
      .filter(row => {
        if (reviewFilter === 'wrong') return !row.ok;
        if (reviewFilter === 'right') return row.ok;
        if (reviewFilter === 'flagged') return row.flagged;
        return true;
      });

    tryResult.innerHTML =
      '<div class="tr-res-hero">' +
        '<div>' +
          '<span class="tr-preset-tag">' + esc(en ? exam.titleEn : exam.titleId) + (r.byTimeout ? (en ? ' \u00b7 Time Up' : ' \u00b7 Waktu Habis') : '') + '</span>' +
          '<h2>' + r.score + ' / ' + r.total + ' <span>(' + r.pct + '%)</span></h2>' +
          '<span class="kmj-tp-tag ' + bandCls + '">' + (en ? bandEn : bandId) + '</span>' +
          '<p class="tr-res-meta">' + (en ? 'Time taken: ' : 'Waktu pengerjaan: ') + '<code>' + formatClock(exam.elapsedSec) + '</code>' +
            (wrongTotal > 0 ? (en ? ' \u00b7 ' + wrongTotal + ' missed question(s) added to your Mistake Bank.' : ' \u00b7 ' + wrongTotal + ' soal salah otomatis masuk ke Bank Soal Salah.') : '') + '</p>' +
        '</div>' +
        '<div class="tr-res-acts">' +
          '<button type="button" class="btn-bronze" data-tr-again>' + (en ? 'New Mock Exam \u2192' : 'Simulasi Baru \u2192') + '</button>' +
          (wrongTotal > 0 ? '<button type="button" class="btn-vellum" data-tr-go-salah>' + (en ? 'Drill Missed Questions' : 'Ulangi Soal Salah') + '</button>' : '') +
          '<button type="button" class="btn-vellum" data-tr-go-dash>' + (en ? 'Open Dashboard' : 'Lihat Dashboard') + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="kmj-block">' +
        '<h3 class="kmj-subhead">' + (en ? 'Performance by Physics Subtopic' : 'Diagnostik Hasil per Subtopik') + '</h3>' +
        '<div class="kmj-topic-grid">' + topicRows + '</div>' +
      '</div>' +

      '<div class="kmj-block">' +
        '<div class="tr-rev-head">' +
          '<h3 class="kmj-subhead">' + (en ? 'Full Answer &amp; Explanation Review' : 'Pembahasan Lengkap Jawaban') + '</h3>' +
          '<div class="chips">' +
            '<button type="button" class="chip' + (reviewFilter === 'all' ? ' active' : '') + '" data-rf="all">' + (en ? 'All' : 'Semua') + ' (' + r.total + ')</button>' +
            '<button type="button" class="chip' + (reviewFilter === 'wrong' ? ' active' : '') + '" data-rf="wrong">' + (en ? 'Wrong' : 'Salah') + ' (' + wrongTotal + ')</button>' +
            '<button type="button" class="chip' + (reviewFilter === 'right' ? ' active' : '') + '" data-rf="right">' + (en ? 'Correct' : 'Benar') + ' (' + r.score + ')</button>' +
            (flagTotal > 0 ? '<button type="button" class="chip' + (reviewFilter === 'flagged' ? ' active' : '') + '" data-rf="flagged">' + (en ? 'Flagged' : 'Ditandai') + ' (' + flagTotal + ')</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="tr-rev-list">' +
          (filteredReview.length ? filteredReview.map(row => {
            const loc = en ? row.q.en : row.q.id;
            const badge = row.ok
              ? '<span class="kmj-tp-tag is-good">' + (en ? '\u2713 Correct' : '\u2713 Benar') + '</span>'
              : '<span class="kmj-tp-tag is-weak">' + (en ? '\u2717 Wrong' : '\u2717 Salah') + '</span>';
            return '<article class="quiz-card tr-rev-card ' + (row.ok ? 'is-ok' : 'is-err') + '">' +
              '<div class="kmj-ms-meta">' +
                '<span class="kmj-ch-code">#' + (row.idx + 1) + '</span>' +
                badge +
                (row.flagged ? '<span class="kmj-tier-pill">\u2691 ' + (en ? 'Flagged' : 'Ragu') + '</span>' : '') +
              '</div>' +
              '<p class="quiz-question">' + loc.q + '</p>' +
              '<div class="tr-rev-picks">' +
                '<span>' + (en ? 'Your answer: ' : 'Jawabanmu: ') + '<strong>' + (row.pick ? row.pick + '. ' + loc.opts[row.pick] : (en ? '(Blank)' : '(Kosong)')) + '</strong></span>' +
                (!row.ok ? '<span>' + (en ? 'Correct key: ' : 'Kunci benar: ') + '<strong class="tr-key-ok">' + row.q.answer + '. ' + loc.opts[row.q.answer] + '</strong></span>' : '') +
              '</div>' +
              '<div class="quiz-feedback ' + (row.ok ? 'is-correct' : 'is-incorrect') + '"><strong>' + (en ? 'Explanation:' : 'Pembahasan:') + '</strong> ' + loc.exp + '</div>' +
            '</article>';
          }).join('') : '<div class="kmj-empty"><p>' + (en ? 'No questions match this filter.' : 'Tidak ada soal pada filter ini.') + '</p></div>') +
        '</div>' +
      '</div>';

    tryResult.querySelector('[data-tr-again]').addEventListener('click', () => {
      exam = null;
      tryResult.hidden = true;
      trySetup.hidden = false;
      renderTryoutSetup();
    });
    const goSalah = tryResult.querySelector('[data-tr-go-salah]');
    if (goSalah) goSalah.addEventListener('click', () => setTab('salah', true));
    tryResult.querySelector('[data-tr-go-dash]').addEventListener('click', () => setTab('dashboard', true));
    tryResult.querySelectorAll('[data-rf]').forEach(b => {
      b.addEventListener('click', () => {
        reviewFilter = b.dataset.rf;
        renderTryoutResult();
      });
    });

    if (window.KA_renderMath) window.KA_renderMath(tryResult);
  }

  function renderTryout() {
    if (exam && !exam.finished) {
      trySetup.hidden = true;
      tryResult.hidden = true;
      tryActive.hidden = false;
      renderActiveExam();
    } else if (exam && exam.finished) {
      trySetup.hidden = true;
      tryActive.hidden = true;
      tryResult.hidden = false;
      renderTryoutResult();
    } else {
      tryActive.hidden = true;
      tryResult.hidden = true;
      trySetup.hidden = false;
      renderTryoutSetup();
    }
  }

  // Keyboard shortcuts during active timed exam
  document.addEventListener('keydown', e => {
    if (activeTab !== 'tryout' || !exam || exam.finished) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' && exam.current < exam.questions.length - 1) {
      exam.current++; renderActiveExam();
    } else if (e.key === 'ArrowLeft' && exam.current > 0) {
      exam.current--; renderActiveExam();
    } else if (/^[1-4]$/.test(e.key)) {
      exam.answers[exam.current] = ['A', 'B', 'C', 'D'][parseInt(e.key, 10) - 1];
      renderActiveExam();
    } else if (/^[a-d]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      exam.answers[exam.current] = e.key.toUpperCase();
      renderActiveExam();
    }
  });

  // Initial route from hash (#tryout / #salah / #dashboard)
  const syncFromHash = () => {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    if (h === 'tryout' || h === 'salah' || h === 'dashboard') setTab(h, false);
    else setTab('dashboard', false);
  };

  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('ka:langchange', () => {
    if (activeTab === 'dashboard') renderDashboard();
    else if (activeTab === 'salah') renderMistakes();
    else if (activeTab === 'tryout') renderTryout();
  });

  syncFromHash();
}

/* ==========================================================================
   SIMULASI FISIKA 7 — Laboratorium Roller Coaster Konservasi Energi
   (energi.html)
   Simulasi lintasan kurva C1 dengan diagram batang energi live (Ek, Ep,
   E_termal, E_total), integrasi gesekan realistis, scrubber posisi,
   animasi rAF, dan 3 Misi Eksperimen Terpandu.
   ========================================================================== */
function initEnergiLab() {
  const host = document.getElementById('widget-energi');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const fmt = (v, dec = 1) => {
    const s = Number(v).toFixed(dec);
    return isEn() ? s : s.replace('.', ',');
  };

  // Track profile functions f(u) in [0, 1] for u in [0, 1] (track length Lx = 24 m)
  const TRACKS = {
    bukit: {
      id: 'Lembah & Bukit', en: 'Valley & Hill',
      f: u => {
        if (u <= 0.42) return 0.5 * (1 + Math.cos(Math.PI * u / 0.42));
        if (u <= 0.78) return 0.80 * 0.5 * (1 - Math.cos(Math.PI * (u - 0.42) / 0.36));
        return 0.32 + 0.48 * 0.5 * (1 + Math.cos(Math.PI * (u - 0.78) / 0.22));
      }
    },
    lembah: {
      id: 'Mangkuk Galileo', en: 'Galileo U-Bowl',
      f: u => Math.pow(2 * u - 1, 2)
    },
    gelombang: {
      id: 'Bukit Berganda', en: 'Double Hills',
      f: u => {
        if (u <= 0.30) return 0.04 + 0.96 * 0.5 * (1 + Math.cos(Math.PI * u / 0.30));
        if (u <= 0.55) return 0.04 + 0.58 * 0.5 * (1 - Math.cos(Math.PI * (u - 0.30) / 0.25));
        if (u <= 0.78) return 0.12 + 0.50 * 0.5 * (1 + Math.cos(Math.PI * (u - 0.55) / 0.23));
        return 0.12 + 0.78 * 0.5 * (1 - Math.cos(Math.PI * (u - 0.78) / 0.22));
      }
    }
  };

  const Lx = 24; // meters horizontal span
  let trackKey = 'bukit';
  let mass = 4;
  let h0 = 10;
  let g = 10;
  let mu = 0;

  // Dynamic simulation state
  let u = 0.01;
  let dir = 1;       // +1 right, -1 left
  let eTherm = 0;
  let playing = false;
  let animId = null;
  let lastTs = 0;

  // Track mission 2 mass-invariance visits (low mass & high mass with mu=0)
  let sawLowMassV = false;
  let sawHighMassV = false;

  const hAt = uu => h0 * TRACKS[trackKey].f(Math.max(0, Math.min(1, uu)));
  const slopeAt = uu => {
    const eps = 0.002;
    const u1 = Math.max(0, uu - eps), u2 = Math.min(1, uu + eps);
    return (hAt(u2) - hAt(u1)) / ((u2 - u1) * Lx);
  };

  function getEnergies() {
    const eTot = mass * g * h0;
    const h = hAt(u);
    const ep = mass * g * h;
    const eth = Math.max(0, Math.min(eTot, eTherm));
    const ek = Math.max(0, eTot - ep - eth);
    const speed = Math.sqrt((2 * ek) / mass);
    return { eTot, h, ep, ek, eth, speed };
  }

  // Integrate exact path from u=0.01 to targetU when user scrubs the position slider
  function scrubTo(targetU) {
    stopAnim();
    const tgt = Math.max(0.01, Math.min(0.99, targetU));
    const steps = 160;
    const eTot = mass * g * h0;
    let curU = 0.01;
    let th = 0;
    for (let i = 0; i < steps; i++) {
      const nextU = 0.01 + (tgt - 0.01) * ((i + 1) / steps);
      const midU = (curU + nextU) * 0.5;
      const dx = (nextU - curU) * Lx;
      const dh = hAt(nextU) - hAt(curU);
      const ds = Math.hypot(dx, dh);
      const cosA = ds > 1e-9 ? Math.abs(dx) / ds : 1;
      const dTh = mu * mass * g * cosA * ds;
      const nextEp = mass * g * hAt(nextU);
      if (th + dTh + nextEp > eTot) {
        // Cart runs out of kinetic energy before reaching targetU!
        th = Math.max(0, eTot - mass * g * hAt(curU));
        u = curU;
        eTherm = th;
        dir = 1;
        render();
        return;
      }
      th += dTh;
      curU = nextU;
    }
    u = curU;
    eTherm = th;
    dir = 1;
    render();
  }

  function resetCart() {
    stopAnim();
    u = 0.01;
    dir = 1;
    eTherm = 0;
    render();
  }

  function stopAnim() {
    playing = false;
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    syncPlayBtn();
  }

  function stepPhysics(dtSec) {
    const sub = 6;
    const dt = Math.min(0.04, dtSec) / sub;
    const eTot = mass * g * h0;
    for (let k = 0; k < sub; k++) {
      const sl = slopeAt(u);
      const cosA = 1 / Math.sqrt(1 + sl * sl);
      const sinA = sl * cosA;
      const ep = mass * g * hAt(u);
      let ek = Math.max(0, eTot - ep - eTherm);
      let vMag = Math.sqrt((2 * ek) / mass);

      // Kickstart gently if sitting at start crest with slope downward
      if (vMag < 0.04) {
        const gravPush = -g * sinA;
        if (Math.abs(gravPush) <= mu * g * cosA + 0.02) {
          stopAnim();
          return;
        }
        dir = gravPush >= 0 ? 1 : -1;
        vMag = Math.abs(gravPush) * dt * 2.5;
      }

      const ds = vMag * dt;
      const du = (dir * ds * cosA) / Lx;
      const nextU = u + du;

      if (nextU <= 0.008 || nextU >= 0.992) {
        u = Math.max(0.008, Math.min(0.992, nextU));
        dir = -dir;
        continue;
      }

      const dTh = mu * mass * g * cosA * ds;
      const nextEp = mass * g * hAt(nextU);
      if (eTherm + dTh + nextEp >= eTot) {
        // Reached turning point! Reverse direction if slope pulls back
        eTherm = Math.min(eTot, eTherm + dTh * 0.5);
        dir = -dir;
        const slRev = slopeAt(u);
        if (Math.abs(slRev) <= mu + 0.015) {
          stopAnim();
          return;
        }
      } else {
        eTherm += dTh;
        u = nextU;
      }
    }
  }

  function tick(ts) {
    if (!playing) return;
    if (!lastTs) lastTs = ts;
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    stepPhysics(dt);
    render();
    if (playing) animId = requestAnimationFrame(tick);
  }

  function togglePlay() {
    if (playing) {
      stopAnim();
      return;
    }
    const en = getEnergies();
    if (en.ek < 0.05 && Math.abs(slopeAt(u)) <= mu + 0.02) {
      u = 0.01; dir = 1; eTherm = 0;
    }
    playing = true;
    lastTs = 0;
    syncPlayBtn();
    animId = requestAnimationFrame(tick);
  }

  // --- Build DOM & SVG ---
  const W = 560, H = 258;
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'gl-svg rc-svg',
    role: 'img',
    'aria-label': 'Simulasi Roller Coaster Konservasi Energi dengan diagram batang energi kinetik, potensial, dan termal'
  });

  const topBar = elDiv('au-topbar');
  const trackChips = elDiv('chips');
  const trackBtns = Object.keys(TRACKS).map((key, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (idx === 0 ? ' active' : '');
    b.addEventListener('click', () => {
      trackKey = key;
      trackBtns.forEach(tb => tb.btn.classList.toggle('active', tb.key === key));
      resetCart();
    });
    trackChips.appendChild(b);
    return { key, btn: b };
  });

  const gravChips = elDiv('chips');
  const gravOpts = [
    { g: 10, id: 'Bumi (10)', en: 'Earth (10)' },
    { g: 3.7, id: 'Mars (3,7)', en: 'Mars (3.7)' },
    { g: 1.6, id: 'Bulan (1,6)', en: 'Moon (1.6)' }
  ].map((item, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (idx === 0 ? ' active' : '');
    b.addEventListener('click', () => {
      g = item.g;
      gravOpts.forEach(o => o.btn.classList.toggle('active', o.g === g));
      resetCart();
    });
    gravChips.appendChild(b);
    return Object.assign({}, item, { btn: b });
  });
  topBar.appendChild(trackChips);
  topBar.appendChild(gravChips);

  const canvas = elDiv('widget-canvas au-canvas');
  canvas.appendChild(svg);

  const controls = elDiv('widget-controls');
  const actRow = elDiv('rc-actions');
  const btnPlay = document.createElement('button');
  btnPlay.type = 'button'; btnPlay.className = 'au-submit-btn';
  btnPlay.addEventListener('click', togglePlay);
  const btnReset = document.createElement('button');
  btnReset.type = 'button'; btnReset.className = 'au-sec-btn';
  btnReset.addEventListener('click', resetCart);
  actRow.appendChild(btnPlay);
  actRow.appendChild(btnReset);
  controls.appendChild(actRow);

  const sl = {};
  [
    ['pos', 'Posisi kereta sepanjang rel', 'Cart position along track', 1, 99, 1, 1],
    ['mass', 'Massa kereta m (kg)', 'Cart mass m (kg)', 1, 10, 1, 4],
    ['h0', 'Tinggi puncak awal h\u2080 (m)', 'Initial crest height h\u2080 (m)', 4, 12, 1, 10],
    ['mu', 'Koefisien gesek rel \u03bc\u2096', 'Track friction \u03bc\u2096', 0, 0.30, 0.02, 0]
  ].forEach(cfg => {
    const row = elDiv('ctrl-row');
    const l = document.createElement('label');
    const out = document.createElement('output');
    row.appendChild(l); row.appendChild(out);
    controls.appendChild(row);
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = String(cfg[3]); inp.max = String(cfg[4]); inp.step = String(cfg[5]); inp.value = String(cfg[6]);
    controls.appendChild(inp);
    sl[cfg[0]] = { input: inp, out, label: l, idTxt: cfg[1], enTxt: cfg[2] };
    inp.addEventListener('input', () => {
      if (cfg[0] === 'pos') {
        scrubTo(parseInt(inp.value, 10) / 100);
      } else {
        if (cfg[0] === 'mass') mass = parseFloat(inp.value);
        if (cfg[0] === 'h0') h0 = parseFloat(inp.value);
        if (cfg[0] === 'mu') mu = parseFloat(inp.value);
        // Re-evaluate friction loss consistently up to current position
        scrubTo(u);
      }
    });
  });

  const readout = elDiv('readout',
    '<div><span data-r="l_v"></span><b data-r="v"></b></div>' +
    '<div><span data-r="l_h"></span><b data-r="h"></b></div>' +
    '<div><span data-r="l_ek"></span><b data-r="ek"></b></div>' +
    '<div><span data-r="l_ep"></span><b data-r="ep"></b></div>' +
    '<div><span data-r="l_eth"></span><b data-r="eth"></b></div>' +
    '<div><span data-r="l_etot"></span><b data-r="etot"></b></div>');
  controls.appendChild(readout);
  const note = elDiv('w-note');
  controls.appendChild(note);

  const body = elDiv('widget-body au-body');
  body.appendChild(canvas);
  body.appendChild(controls);

  mount.innerHTML = '';
  mount.appendChild(topBar);
  mount.appendChild(body);

  const q = sel => readout.querySelector(sel);

  function syncPlayBtn() {
    const en = isEn();
    btnPlay.textContent = playing
      ? (en ? '\u23f8 Pause' : '\u23f8 Jeda')
      : (en ? '\u25b6 Release Cart' : '\u25b6 Lepaskan Kereta');
    btnReset.textContent = en ? '\u21ba Reset Crest' : '\u21ba Ulang dari Puncak';
  }

  function syncLabels() {
    const en = isEn();
    trackBtns.forEach(tb => { tb.btn.textContent = en ? TRACKS[tb.key].en : TRACKS[tb.key].id; });
    gravOpts.forEach(o => { o.btn.textContent = en ? o.en : o.id; });
    Object.values(sl).forEach(s => { s.label.textContent = en ? s.enTxt : s.idTxt; });
    syncPlayBtn();
    q('[data-r="l_v"]').textContent = en ? 'Speed v' : 'Kelajuan v';
    q('[data-r="l_h"]').textContent = en ? 'Height h' : 'Ketinggian h';
    q('[data-r="l_ek"]').textContent = en ? 'Kinetic (E_k)' : 'Kinetik (E_k)';
    q('[data-r="l_ep"]').textContent = en ? 'Potential (E_p)' : 'Potensial (E_p)';
    q('[data-r="l_eth"]').textContent = en ? 'Thermal (heat)' : 'Termal (kalor)';
    q('[data-r="l_etot"]').textContent = en ? 'Total Energy' : 'Energi Total';
  }

  function render() {
    const en = isEn();
    syncLabels();
    const st = getEnergies();

    sl.pos.input.value = String(Math.round(u * 100));
    sl.pos.out.textContent = fmt(u * Lx, 1) + ' m';
    sl.mass.out.textContent = fmt(mass, 0) + ' kg';
    sl.h0.out.textContent = fmt(h0, 0) + ' m';
    sl.mu.out.textContent = fmt(mu, 2);

    q('[data-r="v"]').textContent = fmt(st.speed, 2) + ' m/s';
    q('[data-r="h"]').textContent = fmt(st.h, 2) + ' m';
    q('[data-r="ek"]').textContent = fmt(st.ek, 1) + ' J';
    q('[data-r="ep"]').textContent = fmt(st.ep, 1) + ' J';
    q('[data-r="eth"]').textContent = fmt(st.eth, 1) + ' J';
    q('[data-r="etot"]').textContent = fmt(st.eTot, 1) + ' J';

    // Track Mission 2 mass invariance (low mass <=2 & high mass >=8 at valley bottom with mu=0)
    if (mu === 0 && st.ek >= 0.80 * st.eTot) {
      if (mass <= 2) sawLowMassV = true;
      if (mass >= 8) sawHighMassV = true;
    }

    // --- Render SVG ---
    svg.innerHTML = '';
    const TL = 36, TR = 360, TT = 28, TB = 224;
    const pxX = uu => TL + uu * (TR - TL);
    const pxY = hh => TB - (hh / 13) * (TB - TT);

    // Track background panel
    svgEl('rect', { x: 10, y: 10, width: 364, height: 238, rx: 5, class: 'au-zoom-bg' }, svg);

    // Height gridlines (0, 4, 8, 12 m)
    [0, 4, 8, 12].forEach(hh => {
      const y = pxY(hh);
      svgEl('line', { x1: TL, y1: y, x2: TR, y2: y, class: hh === 0 ? 'gl-axis' : 'gl-grid' }, svg);
      const lb = svgEl('text', { x: TL - 6, y: y + 3, class: 'gl-tick', 'text-anchor': 'end' }, svg);
      lb.textContent = hh + 'm';
    });

    // Reference h0 dashed line
    const yH0 = pxY(h0);
    svgEl('line', { x1: TL, y1: yH0, x2: TR, y2: yH0, stroke: 'var(--medal)', 'stroke-width': 1, 'stroke-dasharray': '4 3', opacity: '0.7' }, svg);
    const h0Tag = svgEl('text', { x: TR - 2, y: yH0 - 4, class: 'au-badge-su', 'text-anchor': 'end' }, svg);
    h0Tag.textContent = 'h\u2080 = ' + fmt(h0, 0) + ' m';

    // Build track path + shaded support area
    let dTrack = '';
    for (let i = 0; i <= 80; i++) {
      const uu = i / 80;
      const x = pxX(uu), y = pxY(hAt(uu));
      dTrack += (i === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    svgEl('path', {
      d: dTrack + ' L ' + TR + ' ' + TB + ' L ' + TL + ' ' + TB + ' Z',
      fill: 'var(--signal-soft)', opacity: '0.45'
    }, svg);
    svgEl('path', {
      d: dTrack, fill: 'none', stroke: 'var(--signal)', 'stroke-width': 3.2, 'stroke-linecap': 'round'
    }, svg);

    // Cart on track
    const cx = pxX(u), cy = pxY(st.h);
    const slp = slopeAt(u);
    const angDeg = Math.atan(-slp * ((TB - TT) / 13) / ((TR - TL) / Lx)) * 180 / Math.PI;
    const gCart = svgEl('g', { transform: 'translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + angDeg.toFixed(1) + ')' }, svg);
    svgEl('rect', { x: -11, y: -15, width: 22, height: 11, rx: 3, fill: 'var(--signal)', stroke: 'var(--chalk)', 'stroke-width': 1 }, gCart);
    svgEl('circle', { cx: -6, cy: -3, r: 3, fill: 'var(--chalk)' }, gCart);
    svgEl('circle', { cx: 6, cy: -3, r: 3, fill: 'var(--chalk)' }, gCart);
    svg.appendChild(gCart);

    // Speed callout above cart
    const vLbl = svgEl('text', { x: Math.max(TL + 28, Math.min(TR - 28, cx)), y: Math.max(24, cy - 22), class: 'au-badge-sn', 'text-anchor': 'middle' }, svg);
    vLbl.textContent = 'v = ' + fmt(st.speed, 1) + ' m/s';

    // --- Right Panel: Live Energy Bar Chart ---
    svgEl('rect', { x: 382, y: 10, width: 168, height: 238, rx: 5, class: 'au-zoom-bg' }, svg);
    const chTitle = svgEl('text', { x: 466, y: 27, class: 'au-zoom-tag', 'text-anchor': 'middle' }, svg);
    chTitle.textContent = en ? 'LIVE ENERGY BARS (J)' : 'DIAGRAM ENERGI (J)';

    const bTop = 44, bBot = 212, bH = bBot - bTop;
    const maxE = Math.max(1, st.eTot);
    // Total energy horizontal ceiling line
    svgEl('line', { x1: 392, y1: bTop, x2: 540, y2: bTop, stroke: 'var(--chalk-dim)', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, svg);

    const bars = [
      { lbl: 'Ek', val: st.ek, color: 'var(--au-good)' },
      { lbl: 'Ep', val: st.ep, color: 'var(--signal)' },
      { lbl: 'Eth', val: st.eth, color: 'var(--au-err)' },
      { lbl: 'Tot', val: st.eTot, color: 'var(--medal)' }
    ];
    bars.forEach((b, i) => {
      const bx = 398 + i * 36;
      const bh = Math.max(0, (b.val / maxE) * bH);
      const by = bBot - bh;
      svgEl('rect', { x: bx, y: bTop, width: 24, height: bH, rx: 2, fill: 'var(--ink-raised)', stroke: 'var(--ink-line-soft)', 'stroke-width': 0.8 }, svg);
      if (bh > 0.5) {
        svgEl('rect', { x: bx, y: by, width: 24, height: bh, rx: 2, fill: b.color }, svg);
      }
      const lb = svgEl('text', { x: bx + 12, y: bBot + 14, class: 'au-num-sub', 'text-anchor': 'middle' }, svg);
      lb.textContent = b.lbl;
      const vl = svgEl('text', { x: bx + 12, y: Math.max(bTop - 4, by - 4), class: 'au-num-ov', 'text-anchor': 'middle' }, svg);
      vl.textContent = String(Math.round(b.val));
    });

    if (mu === 0) {
      note.innerHTML = en
        ? '<strong>Pure Conservation (\u03bc\u2096 = 0):</strong> Notice <code>E_k + E_p = E_tot</code> stays constant everywhere! Maximum speed at the valley bottom depends only on height drop: <code>v = \u221a(2gh\u2080) = ' + fmt(Math.sqrt(2 * g * h0), 2) + ' m/s</code> \u2014 completely independent of mass!'
        : '<strong>Konservasi Murni (\u03bc\u2096 = 0):</strong> Amati bahwa <code>E_k + E_p = E_total</code> selalu tetap! Kelajuan maksimum di dasar lembah hanya bergantung pada tinggi awal: <code>v = \u221a(2gh\u2080) = ' + fmt(Math.sqrt(2 * g * h0), 2) + ' m/s</code> \u2014 sama sekali tak bergantung massa!';
    } else {
      note.innerHTML = en
        ? '<strong>Thermal Dissipation (\u03bc\u2096 = ' + fmt(mu, 2) + '):</strong> Friction converts mechanical energy into heat (red bar <code>E_th</code>). Total energy <code>E_k + E_p + E_th</code> is STILL conserved, so the cart can no longer climb back to height h\u2080.'
        : '<strong>Disipasi Kalor (\u03bc\u2096 = ' + fmt(mu, 2) + '):</strong> Gesekan mengubah energi mekanik menjadi kalor (batang merah <code>E_th</code>). Total <code>E_k + E_p + E_th</code> TETAP kekal, tetapi kereta tak lagi sanggup mencapai tinggi h\u2080.';
    }

    missions.check({
      mu, mass, eTot: st.eTot, ek: st.ek, eth: st.eth,
      sawLowMassV, sawHighMassV
    });
  }

  const missions = createLabMissions(host, 'energi', [
    {
      id: 'm1',
      idTxt: 'Misi 1 (Konservasi Murni): Dengan rel licin (\u03bc\u2096 = 0), luncurkan atau geser kereta ke dasar lembah hingga E_k \u2265 85% dari E_total dan E_termal = 0.',
      en: 'Mission 1 (Pure Conservation): With a frictionless track (\u03bc\u2096 = 0), roll or scrub the cart to the valley bottom so E_k \u2265 85% of E_total and E_thermal = 0.',
      hintId: 'Pastikan gesekan \u03bc\u2096 = 0,00 lalu klik "Lepaskan Kereta" atau geser slider Posisi ke sekitar tengah lembah (~10 m).',
      hintEn: 'Keep friction \u03bc\u2096 = 0.00, then click "Release Cart" or scrub Position near the valley bottom (~10 m).',
      test: s => s.mu === 0 && s.eth < 0.01 && s.ek >= 0.85 * s.eTot
    },
    {
      id: 'm2',
      idTxt: 'Misi 2 (Invariansi Massa): Pada \u03bc\u2096 = 0 di dasar lembah, uji massa ringan (m \u2264 2 kg) lalu massa berat (m \u2265 8 kg) \u2014 buktikan kelajuan v tetap identik!',
      en: 'Mission 2 (Mass Invariance): At \u03bc\u2096 = 0 in the valley bottom, test a light cart (m \u2264 2 kg) then a heavy cart (m \u2265 8 kg) \u2014 see speed v stay identical!',
      hintId: 'Tahan kereta di dasar lembah (\u03bc\u2096 = 0), geser Massa ke 2 kg (amati v), lalu geser Massa ke 8\u201310 kg (E_k naik 4\u20135\u00d7 tapi v tetap sama!).',
      hintEn: 'Place the cart in the valley bottom (\u03bc\u2096 = 0), set Mass to 2 kg (note v), then slide Mass to 8\u201310 kg (E_k multiplies yet v stays unchanged!).',
      test: s => s.sawLowMassV && s.sawHighMassV
    },
    {
      id: 'm3',
      idTxt: 'Misi 3 (Energi Termal): Aktifkan gesekan (\u03bc\u2096 \u2265 0,14) dan luncurkan kereta hingga energi kalor mencapai E_termal \u2265 35% dari E_total.',
      en: 'Mission 3 (Thermal Dissipation): Enable friction (\u03bc\u2096 \u2265 0.14) and roll the cart until thermal energy reaches E_thermal \u2265 35% of E_total.',
      hintId: 'Geser koefisien gesek \u03bc\u2096 ke 0,16 atau lebih, lalu tekan "Lepaskan Kereta" (atau geser Posisi jauh ke kanan) hingga batang merah E_th melebihi sepertiga E_total.',
      hintEn: 'Slide friction \u03bc\u2096 to 0.16 or higher, then press "Release Cart" (or scrub right) until the red E_th bar exceeds 35% of E_total.',
      test: s => s.mu >= 0.14 && s.eth >= 0.35 * s.eTot
    }
  ]);

  render();
  window.addEventListener('ka:langchange', render);
}

/* ==========================================================================
   SIMULASI FISIKA 8 — Laboratorium Tumbukan 1D (Elastis vs Tak Elastis)
   (momentum.html)
   Rel udara licin dua kereta luncur dengan koefisien restitusi e [0..1],
   tanda pusat massa konstan, neraca momentum & energi kinetik Sebelum vs
   Sesudah, serta 3 Misi Eksperimen Terpandu.
   ========================================================================== */
function initTumbukanLab() {
  const host = document.getElementById('widget-tumbukan');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const fmt = (v, dec = 2) => {
    const r = Math.abs(v) < 1e-9 ? 0 : v;
    const s = Number(r).toFixed(dec).replace('-', '\u2212');
    return isEn() ? s : s.replace('.', ',');
  };
  const fmtSign = (v, dec = 2) => {
    if (Math.abs(v) < 1e-6) return fmt(0, dec);
    return (v > 0 ? '+' : '\u2212') + fmt(Math.abs(v), dec);
  };

  // Parameters
  let m1 = 2, v1 = 4;
  let m2 = 2, v2 = 0;
  let eRest = 1.0;

  // Dynamic positions on normalized track [-10..+10 m]
  let x1 = -4.2, x2 = 2.2;
  let cv1 = v1, cv2 = v2;
  let collided = false;
  let sparkT = 0;
  let playing = false;
  let animId = null;
  let lastTs = 0;

  const halfW = m => 0.58 + Math.sqrt(m) * 0.20; // meters half-width of block

  function calcAfter() {
    const canHit = v1 > v2 + 1e-6;
    if (!canHit) return { canHit: false, v1p: v1, v2p: v2 };
    const v1p = (m1 * v1 + m2 * v2 - m2 * eRest * (v1 - v2)) / (m1 + m2);
    const v2p = (m1 * v1 + m2 * v2 + m1 * eRest * (v1 - v2)) / (m1 + m2);
    return { canHit: true, v1p, v2p };
  }

  function stopAnim() {
    playing = false;
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    syncPlayBtn();
  }

  function resetTrack() {
    stopAnim();
    x1 = -4.2; x2 = 2.2;
    cv1 = v1; cv2 = v2;
    collided = false;
    sparkT = 0;
    render();
  }

  function tick(ts) {
    if (!playing) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.035, (ts - lastTs) / 1000);
    lastTs = ts;

    if (sparkT > 0) sparkT = Math.max(0, sparkT - dt * 2.4);

    const w1 = halfW(m1), w2 = halfW(m2);
    let nx1 = x1 + cv1 * dt;
    let nx2 = x2 + cv2 * dt;

    if (!collided && (nx1 + w1 >= nx2 - w2) && cv1 > cv2) {
      // Exact impact time & position
      const gap = (x2 - w2) - (x1 + w1);
      const tHit = Math.max(0, Math.min(dt, gap / (cv1 - cv2)));
      x1 += cv1 * tHit;
      x2 += cv2 * tHit;
      const res = calcAfter();
      cv1 = res.v1p;
      cv2 = res.v2p;
      collided = true;
      sparkT = 1.0;
      const rem = dt - tHit;
      x1 += cv1 * rem;
      x2 += cv2 * rem;
      if (Math.abs(eRest) < 1e-6) {
        // Keep glued seamlessly
        const mid = (x1 + w1 + x2 - w2) / 2;
        x1 = mid - w1;
        x2 = mid + w2;
      }
    } else {
      x1 = nx1;
      x2 = nx2;
    }

    // Stop gracefully at track walls [-9.5, +9.5]
    if (x1 - w1 < -9.4 || x2 + w2 > 9.4 || (collided && Math.abs(cv1) < 0.02 && Math.abs(cv2) < 0.02 && sparkT <= 0.05)) {
      stopAnim();
    }
    render();
    if (playing) animId = requestAnimationFrame(tick);
  }

  function togglePlay() {
    if (playing) { stopAnim(); return; }
    if (collided || x1 - halfW(m1) < -9.2 || x2 + halfW(m2) > 9.2) {
      x1 = -4.2; x2 = 2.2; cv1 = v1; cv2 = v2; collided = false; sparkT = 0;
    }
    playing = true;
    lastTs = 0;
    syncPlayBtn();
    animId = requestAnimationFrame(tick);
  }

  const W = 560, H = 250;
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'gl-svg',
    role: 'img',
    'aria-label': 'Simulasi rel udara tumbukan 1D dua benda dengan grafik kekekalan momentum dan energi kinetik'
  });

  // Preset scenario chips
  const topBar = elDiv('au-topbar');
  const scenChips = elDiv('chips');
  const SCENS = [
    { id: 'Bola Biliar (e=1)', en: 'Billiards (e=1)', m1: 2, v1: 5, m2: 2, v2: 0, e: 1 },
    { id: 'Menyatu (e=0)', en: 'Stick Together (e=0)', m1: 3, v1: 4, m2: 3, v2: -2, e: 0 },
    { id: 'Truk vs Mobil', en: 'Truck vs Car', m1: 8, v1: 4, m2: 2, v2: -2, e: 0.6 },
    { id: 'Henti Total', en: 'Dead Stop', m1: 4, v1: 3, m2: 2, v2: -6, e: 0 }
  ].map((sc, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (idx === 0 ? ' active' : '');
    b.addEventListener('click', () => {
      m1 = sc.m1; v1 = sc.v1; m2 = sc.m2; v2 = sc.v2; eRest = sc.e;
      sl.m1.input.value = String(m1); sl.v1.input.value = String(v1);
      sl.m2.input.value = String(m2); sl.v2.input.value = String(v2);
      sl.e.input.value = String(eRest);
      scenChips.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === b));
      resetTrack();
    });
    scenChips.appendChild(b);
    return Object.assign({}, sc, { btn: b });
  });
  topBar.appendChild(scenChips);

  const canvas = elDiv('widget-canvas au-canvas');
  canvas.appendChild(svg);

  const controls = elDiv('widget-controls');
  const actRow = elDiv('rc-actions');
  const btnPlay = document.createElement('button');
  btnPlay.type = 'button'; btnPlay.className = 'au-submit-btn';
  btnPlay.addEventListener('click', togglePlay);
  const btnReset = document.createElement('button');
  btnReset.type = 'button'; btnReset.className = 'au-sec-btn';
  btnReset.addEventListener('click', resetTrack);
  actRow.appendChild(btnPlay);
  actRow.appendChild(btnReset);
  controls.appendChild(actRow);

  const slGrid = elDiv('cl-slider-grid');
  const sl = {};
  [
    ['m1', 'Massa m\u2081 (kg)', 'Mass m\u2081 (kg)', 1, 10, 1, 2],
    ['v1', 'Kecepatan v\u2081 (m/s)', 'Velocity v\u2081 (m/s)', -8, 8, 1, 4],
    ['m2', 'Massa m\u2082 (kg)', 'Mass m\u2082 (kg)', 1, 10, 1, 2],
    ['v2', 'Kecepatan v\u2082 (m/s)', 'Velocity v\u2082 (m/s)', -8, 8, 1, 0],
    ['e', 'Koefisien restitusi e', 'Restitution e', 0, 1, 0.05, 1]
  ].forEach(cfg => {
    const box = elDiv(cfg[0] === 'e' ? 'cl-sl-full' : 'cl-sl-item');
    const row = elDiv('ctrl-row');
    const l = document.createElement('label');
    const out = document.createElement('output');
    row.appendChild(l); row.appendChild(out);
    box.appendChild(row);
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = String(cfg[3]); inp.max = String(cfg[4]); inp.step = String(cfg[5]); inp.value = String(cfg[6]);
    box.appendChild(inp);
    slGrid.appendChild(box);
    sl[cfg[0]] = { input: inp, out, label: l, idTxt: cfg[1], enTxt: cfg[2] };
    inp.addEventListener('input', () => {
      m1 = parseFloat(sl.m1.input.value);
      v1 = parseFloat(sl.v1.input.value);
      m2 = parseFloat(sl.m2.input.value);
      v2 = parseFloat(sl.v2.input.value);
      eRest = parseFloat(sl.e.input.value);
      scenChips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      resetTrack();
    });
  });
  controls.appendChild(slGrid);

  const readout = elDiv('readout',
    '<div><span data-r="l_va"></span><b data-r="va"></b></div>' +
    '<div><span data-r="l_vb"></span><b data-r="vb"></b></div>' +
    '<div><span data-r="l_p"></span><b data-r="p"></b></div>' +
    '<div><span data-r="l_vcm"></span><b data-r="vcm"></b></div>' +
    '<div><span data-r="l_ek"></span><b data-r="ek"></b></div>' +
    '<div><span data-r="l_dek"></span><b data-r="dek"></b></div>');
  controls.appendChild(readout);
  const note = elDiv('w-note');
  controls.appendChild(note);

  const body = elDiv('widget-body au-body');
  body.appendChild(canvas);
  body.appendChild(controls);

  mount.innerHTML = '';
  mount.appendChild(topBar);
  mount.appendChild(body);

  const q = sel => readout.querySelector(sel);

  function syncPlayBtn() {
    const en = isEn();
    btnPlay.textContent = playing
      ? (en ? '\u23f8 Pause' : '\u23f8 Jeda')
      : (collided ? (en ? '\u25b6 Replay Collision' : '\u25b6 Ulangi Tabrakan') : (en ? '\u25b6 Collide!' : '\u25b6 Tabrakkan!'));
    btnReset.textContent = en ? '\u21ba Reset' : '\u21ba Reset Posisi';
  }

  function syncLabels() {
    const en = isEn();
    SCENS.forEach(s => { s.btn.textContent = en ? s.en : s.id; });
    Object.values(sl).forEach(s => { s.label.textContent = en ? s.enTxt : s.idTxt; });
    syncPlayBtn();
    q('[data-r="l_va"]').textContent = en ? 'After impact v\u2081\'' : 'Sesudah v\u2081\'';
    q('[data-r="l_vb"]').textContent = en ? 'After impact v\u2082\'' : 'Sesudah v\u2082\'';
    q('[data-r="l_p"]').textContent = en ? 'Total p (before = after)' : 'Momentum total p';
    q('[data-r="l_vcm"]').textContent = en ? 'Center of Mass v_cm' : 'Pusat Massa v_cm';
    q('[data-r="l_ek"]').textContent = en ? 'E_k before \u2192 after' : 'E_k awal \u2192 akhir';
    q('[data-r="l_dek"]').textContent = en ? 'Kinetic energy lost' : 'Energi kinetik hilang';
  }

  function render() {
    const en = isEn();
    syncLabels();
    const res = calcAfter();
    const pBefore = m1 * v1 + m2 * v2;
    const pAfter = m1 * res.v1p + m2 * res.v2p;
    const vcm = pBefore / (m1 + m2);
    const ekBefore = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    const ekAfter = 0.5 * m1 * res.v1p * res.v1p + 0.5 * m2 * res.v2p * res.v2p;
    const ekLost = Math.max(0, ekBefore - ekAfter);

    sl.m1.out.textContent = fmt(m1, 0) + ' kg';
    sl.v1.out.textContent = fmtSign(v1, 0) + ' m/s';
    sl.m2.out.textContent = fmt(m2, 0) + ' kg';
    sl.v2.out.textContent = fmtSign(v2, 0) + ' m/s';
    sl.e.out.textContent = fmt(eRest, 2);

    q('[data-r="va"]').textContent = res.canHit ? (fmtSign(res.v1p, 2) + ' m/s') : (en ? 'No hit' : 'Tak bertemu');
    q('[data-r="vb"]').textContent = res.canHit ? (fmtSign(res.v2p, 2) + ' m/s') : (en ? 'No hit' : 'Tak bertemu');
    q('[data-r="p"]').textContent = fmtSign(pBefore, 1) + ' kg\u00b7m/s';
    q('[data-r="vcm"]').textContent = fmtSign(vcm, 2) + ' m/s';
    q('[data-r="ek"]').textContent = fmt(ekBefore, 1) + ' \u2192 ' + fmt(ekAfter, 1) + ' J';
    q('[data-r="dek"]').textContent = fmt(ekLost, 1) + ' J (' + (ekBefore > 1e-6 ? Math.round((ekLost / ekBefore) * 100) : 0) + '%)';

    // --- Render SVG ---
    svg.innerHTML = '';
    const defs = svgEl('defs', {}, svg);
    const mkArr = (id, col) => {
      const m = svgEl('marker', { id, viewBox: '0 0 10 10', refX: '8', refY: '5', markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse' }, defs);
      svgEl('path', { d: 'M 0 1.5 L 9 5 L 0 8.5 z', fill: col }, m);
    };
    mkArr('cl-arr1', '#74532d');
    mkArr('cl-arr2', '#2f6c42');

    // Top Air-Track Bench
    svgEl('rect', { x: 14, y: 10, width: 532, height: 120, rx: 5, class: 'au-zoom-bg' }, svg);
    const trackY = 104;
    const xOfM = xm => 280 + xm * 25.5;

    // Track rail & ticks
    svgEl('rect', { x: 24, y: trackY, width: 512, height: 8, rx: 2, fill: 'var(--au-metal-mid)', stroke: 'var(--au-stroke)', 'stroke-width': 1 }, svg);
    for (let xm = -9; xm <= 9; xm += 3) {
      const tx = xOfM(xm);
      svgEl('line', { x1: tx, y1: trackY + 8, x2: tx, y2: trackY + 13, class: 'au-tick-ov' }, svg);
      const lb = svgEl('text', { x: tx, y: trackY + 22, class: 'au-num-ov', 'text-anchor': 'middle' }, svg);
      lb.textContent = String(xm);
    }

    // Center of mass diamond on track
    const xcm = (m1 * x1 + m2 * x2) / (m1 + m2);
    const cmX = xOfM(xcm);
    svgEl('polygon', {
      points: cmX + ',' + (trackY - 4) + ' ' + (cmX + 5) + ',' + (trackY + 4) + ' ' + cmX + ',' + (trackY + 12) + ' ' + (cmX - 5) + ',' + (trackY + 4),
      fill: 'var(--medal)', stroke: 'var(--chalk)', 'stroke-width': 0.8
    }, svg);
    const cmLbl = svgEl('text', { x: cmX, y: trackY + 22, class: 'au-badge-su', 'text-anchor': 'middle' }, svg);
    cmLbl.textContent = 'CM';

    // Draw Glider 1 & Glider 2
    const drawGlider = (xm, massKg, vel, fill, stroke, lbl, arrId) => {
      const hwPx = halfW(massKg) * 25.5;
      const hPx = 32 + Math.sqrt(massKg) * 4.5;
      const gx = xOfM(xm);
      const gy = trackY - hPx;
      svgEl('rect', { x: gx - hwPx, y: gy, width: hwPx * 2, height: hPx, rx: 4, fill, stroke, 'stroke-width': 1.4 }, svg);
      const t1 = svgEl('text', { x: gx, y: gy + hPx * 0.44, class: 'au-spec-lbl', 'text-anchor': 'middle' }, svg);
      t1.textContent = lbl;
      const t2 = svgEl('text', { x: gx, y: gy + hPx * 0.78, class: 'au-spec-sub', 'text-anchor': 'middle' }, svg);
      t2.textContent = massKg + ' kg';

      if (Math.abs(vel) >= 0.1) {
        const len = Math.max(18, Math.min(72, Math.abs(vel) * 8.5));
        const dirV = vel > 0 ? 1 : -1;
        const ay = gy - 11;
        svgEl('line', {
          x1: gx, y1: ay, x2: gx + dirV * len, y2: ay,
          stroke: stroke, 'stroke-width': 2.2, 'marker-end': 'url(#' + arrId + ')'
        }, svg);
        const vt = svgEl('text', { x: gx + dirV * (len * 0.5), y: ay - 5, class: 'au-num-sub', 'text-anchor': 'middle' }, svg);
        vt.textContent = fmtSign(vel, 1);
      }
    };
    drawGlider(x1, m1, cv1, '#8c6232', '#4c3214', 'm\u2081', 'cl-arr1');
    drawGlider(x2, m2, cv2, '#3b6944', '#23442a', 'm\u2082', 'cl-arr2');

    // Impact spark ring
    if (sparkT > 0.02) {
      const sx = xOfM(x1 + halfW(m1));
      svgEl('circle', {
        cx: sx, cy: trackY - 22, r: 6 + (1 - sparkT) * 18,
        fill: 'none', stroke: 'var(--medal)', 'stroke-width': 2.5 * sparkT, opacity: String(sparkT)
      }, svg);
    }

    const statusTag = svgEl('text', { x: 24, y: 26, class: 'au-zoom-tag' }, svg);
    statusTag.textContent = collided
      ? (en ? 'POST-COLLISION STATE' : 'KEADAAN SESUDAH TUMBUKAN')
      : (res.canHit ? (en ? 'READY TO COLLIDE' : 'SIAP BERTUMBUKAN') : (en ? 'GLIDERS MOVING APART (NO COLLISION)' : 'TIDAK AKAN BERTEMU (v\u2081 \u2264 v\u2082)'));

    // --- Bottom Panel: Momentum & Kinetic Energy Comparison Bars ---
    // Left box: Momentum
    svgEl('rect', { x: 14, y: 138, width: 260, height: 102, rx: 5, class: 'au-zoom-bg' }, svg);
    const pHead = svgEl('text', { x: 24, y: 155, class: 'au-zoom-tag' }, svg);
    pHead.textContent = en ? 'TOTAL MOMENTUM (CONSERVED!)' : 'MOMENTUM TOTAL (SELALU KEKAL!)';

    const pMax = Math.max(10, Math.abs(pBefore) * 1.25, Math.abs(m1 * v1) + Math.abs(m2 * v2));
    const pMid = 144;
    svgEl('line', { x1: pMid, y1: 164, x2: pMid, y2: 230, class: 'gl-axis' }, svg);
    const drawPBar = (y, val, lbl, col) => {
      const bw = Math.min(104, (Math.abs(val) / pMax) * 104);
      const bx = val >= 0 ? pMid : pMid - bw;
      if (bw > 0.5) svgEl('rect', { x: bx, y, width: bw, height: 18, rx: 2, fill: col }, svg);
      const l = svgEl('text', { x: 24, y: y + 13, class: 'au-num-ov' }, svg); l.textContent = lbl;
      const v = svgEl('text', { x: 264, y: y + 13, class: 'au-num-ov', 'text-anchor': 'end' }, svg); v.textContent = fmtSign(val, 1);
    };
    drawPBar(170, pBefore, en ? 'Before' : 'Awal', 'var(--signal)');
    drawPBar(202, pAfter, en ? 'After' : 'Akhir', 'var(--au-good)');

    // Right box: Kinetic Energy
    svgEl('rect', { x: 286, y: 138, width: 260, height: 102, rx: 5, class: 'au-zoom-bg' }, svg);
    const kHead = svgEl('text', { x: 296, y: 155, class: 'au-zoom-tag' }, svg);
    kHead.textContent = en ? 'KINETIC ENERGY (BEFORE vs AFTER)' : 'ENERGI KINETIK (AWAL vs AKHIR)';

    const kMax = Math.max(10, ekBefore * 1.15);
    const drawKBar = (y, val, lostVal, lbl, col) => {
      const x0 = 352, maxW = 140;
      const bw = Math.min(maxW, (val / kMax) * maxW);
      if (bw > 0.5) svgEl('rect', { x: x0, y, width: bw, height: 18, rx: 2, fill: col }, svg);
      if (lostVal > 0.2) {
        const lw = Math.min(maxW - bw, (lostVal / kMax) * maxW);
        svgEl('rect', { x: x0 + bw, y, width: lw, height: 18, rx: 2, fill: 'var(--au-err)', opacity: '0.45' }, svg);
      }
      const l = svgEl('text', { x: 296, y: y + 13, class: 'au-num-ov' }, svg); l.textContent = lbl;
      const v = svgEl('text', { x: 536, y: y + 13, class: 'au-num-ov', 'text-anchor': 'end' }, svg); v.textContent = fmt(val, 1) + ' J';
    };
    drawKBar(170, ekBefore, 0, en ? 'Before' : 'Awal', 'var(--signal)');
    drawKBar(202, ekAfter, ekLost, en ? 'After' : 'Akhir', 'var(--au-good)');

    if (!res.canHit) {
      note.innerHTML = en
        ? '<strong>No Collision:</strong> Since <code>v\u2081 \u2264 v\u2082</code>, the left glider never catches the right glider. Increase v\u2081 or make v\u2082 smaller/negative!'
        : '<strong>Tidak Bertumbukan:</strong> Karena <code>v\u2081 \u2264 v\u2082</code>, benda kiri tak akan mengejar benda kanan. Naikkan v\u2081 atau kecilkan/negatifkan v\u2082!';
    } else if (Math.abs(eRest - 1) < 1e-6) {
      note.innerHTML = en
        ? '<strong>Elastic Collision (e = 1):</strong> BOTH momentum and kinetic energy are 100% conserved! Notice relative speed of approach <code>' + fmt(v1 - v2, 1) + ' m/s</code> equals relative speed of separation <code>' + fmt(res.v2p - res.v1p, 1) + ' m/s</code>.'
        : '<strong>Lenting Sempurna (e = 1):</strong> Momentum DAN energi kinetik keduanya kekal 100%! Kelajuan pendekatan <code>' + fmt(v1 - v2, 1) + ' m/s</code> tepat sama dengan kelajuan perpisahan <code>' + fmt(res.v2p - res.v1p, 1) + ' m/s</code>.';
    } else if (Math.abs(eRest) < 1e-6) {
      note.innerHTML = en
        ? '<strong>Completely Inelastic (e = 0):</strong> Both gliders stick together at <code>v\' = v_cm = ' + fmtSign(vcm, 2) + ' m/s</code>. Momentum is 100% conserved while <code>' + fmt(ekLost, 1) + ' J</code> turns into heat &amp; sound!'
        : '<strong>Tidak Lenting Sama Sekali (e = 0):</strong> Kedua benda menyatu dengan kecepatan <code>v\' = v_cm = ' + fmtSign(vcm, 2) + ' m/s</code>. Momentum 100% kekal, sementara <code>' + fmt(ekLost, 1) + ' J</code> berubah menjadi kalor &amp; bunyi!';
    } else {
      note.innerHTML = en
        ? '<strong>Partially Inelastic (e = ' + fmt(eRest, 2) + '):</strong> Momentum remains strictly conserved while <code>' + fmt(ekLost, 1) + ' J</code> of kinetic energy dissipates.'
        : '<strong>Lenting Sebagian (e = ' + fmt(eRest, 2) + '):</strong> Momentum tetap kekal persis sementara <code>' + fmt(ekLost, 1) + ' J</code> energi kinetik hilang menjadi kalor.';
    }

    missions.check({
      collided, eRest, m1, m2, v1, v2, v1p: res.v1p, v2p: res.v2p, pBefore, ekLost
    });
  }

  const missions = createLabMissions(host, 'tumbukan', [
    {
      id: 'm1',
      idTxt: 'Misi 1 (Bola Biliar / Newton’s Cradle): Atur e = 1, m\u2081 = m\u2082, v\u2081 > 0, v\u2082 = 0, lalu tekan "Tabrakkan!" dan amati pertukaran kecepatan sempurna (v\u2081\' = 0).',
      en: 'Mission 1 (Billiard Swap): Set e = 1, m\u2081 = m\u2082, v\u2081 > 0, v\u2082 = 0, then hit "Collide!" and watch the exact velocity swap (v\u2081\' = 0).',
      hintId: 'Klik preset "Bola Biliar (e=1)" (atau atur m\u2081=m\u2082, v\u2081=4, v\u2082=0, e=1) lalu tekan tombol "Tabrakkan!".',
      hintEn: 'Click "Billiards (e=1)" (or set m\u2081=m\u2082, v\u2081=4, v\u2082=0, e=1) and press "Collide!".',
      test: s => s.collided && Math.abs(s.eRest - 1) < 1e-6 && s.m1 === s.m2 && s.v1 > 0 && s.v2 === 0 && Math.abs(s.v1p) < 0.05
    },
    {
      id: 'm2',
      idTxt: 'Misi 2 (Tumbukan Menyatu e = 0): Tabrakkan dua benda berlawanan arah (v\u2081 > 0, v\u2082 < 0) dengan e = 0; amati p kekal namun E_k berkurang!',
      en: 'Mission 2 (Completely Inelastic e = 0): Collide two opposing gliders (v\u2081 > 0, v\u2082 < 0) at e = 0; verify p stays conserved while E_k drops!',
      hintId: 'Atur restitusi e = 0,00, v\u2081 positif dan v\u2082 negatif (mis. klik preset "Menyatu (e=0)"), lalu tekan "Tabrakkan!".',
      hintEn: 'Set restitution e = 0.00, v\u2081 positive and v\u2082 negative (or click "Stick Together"), then hit "Collide!".',
      test: s => s.collided && Math.abs(s.eRest) < 1e-6 && s.v1 > 0 && s.v2 < 0 && s.ekLost > 0.5
    },
    {
      id: 'm3',
      idTxt: 'Misi 3 (Henti Sempurna): Dengan e = 0 dan v\u2081 > 0, v\u2082 < 0, cari kombinasi m\u2081v\u2081 + m\u2082v\u2082 = 0 lalu tabrakkan hingga keduanya berhenti diam (v\' = 0)!',
      en: 'Mission 3 (Dead Stop): With e = 0 and v\u2081 > 0, v\u2082 < 0, balance m\u2081v\u2081 + m\u2082v\u2082 = 0 and collide so both stop dead (v\' = 0)!',
      hintId: 'Agar momentum total nol, buat m\u2081\u00b7v\u2081 = \u2212m\u2082\u00b7v\u2082 (mis. m\u2081=4, v\u2081=+3 dan m\u2082=2, v\u2082=\u22126, e=0), lalu klik "Tabrakkan!".',
      hintEn: 'Balance total momentum to zero via m\u2081\u00b7v\u2081 = \u2212m\u2082\u00b7v\u2082 (e.g. m\u2081=4, v\u2081=+3 and m\u2082=2, v\u2082=\u22126, e=0), then click "Collide!".',
      test: s => s.collided && Math.abs(s.eRest) < 1e-6 && s.v1 > 0 && s.v2 < 0 && Math.abs(s.pBefore) < 0.05 && Math.abs(s.v1p) < 0.05
    }
  ]);

  render();
  window.addEventListener('ka:langchange', render);
}

/* ==========================================================================
   PENCARIAN GLOBAL LINTAS BAB (Ctrl+K / Cmd+K Command Palette)
   Mencari instan di seluruh 5 Bab (subbab), 8 Laboratorium, 20 Rumus
   Data Booklet, 78 Istilah Kamus ID-EN, serta halaman evaluasi & olimpiade.
   ========================================================================== */
function initGlobalSearch() {
  const triggers = document.querySelectorAll('.search-btn, [data-open-search]');
  const baseIndex = window.KA_SEARCH_INDEX || [];
  if (!triggers.length && !baseIndex.length) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let activeCat = 'all';
  let query = '';
  let selIdx = 0;
  let lastTrigger = null;

  const backdrop = document.createElement('div');
  backdrop.className = 'gs-backdrop';
  backdrop.hidden = true;

  const modal = document.createElement('div');
  modal.className = 'gs-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'gs-label');
  modal.hidden = true;

  modal.innerHTML =
    '<div class="gs-head">' +
      '<svg class="gs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<label id="gs-label" class="sr-only" for="gs-input">Cari lintas bab</label>' +
      '<input id="gs-input" type="search" class="gs-input" autocomplete="off" spellcheck="false">' +
      '<kbd class="gs-kbd">ESC</kbd>' +
    '</div>' +
    '<div class="gs-cats" data-gs="cats"></div>' +
    '<div class="gs-list" data-gs="list" role="listbox"></div>' +
    '<div class="gs-foot" data-gs="foot"></div>';

  document.body.appendChild(backdrop);
  document.body.appendChild(modal);

  const input = modal.querySelector('#gs-input');
  const catsEl = modal.querySelector('[data-gs="cats"]');
  const listEl = modal.querySelector('[data-gs="list"]');
  const footEl = modal.querySelector('[data-gs="foot"]');

  function buildAllItems() {
    const items = baseIndex.map(x => ({
      type: x.type || 'materi',
      id: x.id,
      en: x.en,
      subId: x.subId || '',
      subEn: x.subEn || '',
      kw: x.kw || '',
      href: x.href
    }));

    // Merge Data Booklet formulas
    (window.KA_FORMULAS || []).forEach(f => {
      items.push({
        type: 'rumus',
        id: f.id,
        en: f.en,
        subId: f.validId,
        subEn: f.validEn,
        kw: f.tex + ' ' + f.trapId + ' ' + f.trapEn,
        href: f.href,
        action: 'formula'
      });
    });

    // Merge Bilingual Glossary terms
    (window.KA_GLOS || []).forEach(g => {
      items.push({
        type: 'kamus',
        id: g.id + ' (' + g.en + ')',
        en: g.en + ' (' + g.id + ')',
        subId: g.defId || '',
        subEn: g.defEn || '',
        kw: (g.sym || '') + ' ' + (g.cat || ''),
        href: null,
        action: 'glossary'
      });
    });
    return items;
  }

  let cachedItems = null;
  let visibleResults = [];

  function scoreItem(it, tokens) {
    const hayTitle = (it.id + ' ' + it.en).toLowerCase();
    const hayAll = (hayTitle + ' ' + it.subId + ' ' + it.subEn + ' ' + it.kw).toLowerCase();
    for (let i = 0; i < tokens.length; i++) {
      if (!hayAll.includes(tokens[i])) return 0;
    }
    let sc = 1;
    tokens.forEach(tok => {
      if (hayTitle.startsWith(tok)) sc += 8;
      else if (hayTitle.includes(tok)) sc += 4;
      else sc += 1;
    });
    if (it.type === 'lab') sc += 1.5;
    if (it.type === 'materi') sc += 1;
    return sc;
  }

  function typeMeta(type, en) {
    const m = {
      materi: { id: 'Materi', en: 'Lesson' },
      lab:    { id: 'Lab',    en: 'Lab' },
      rumus:  { id: 'Rumus',  en: 'Formula' },
      kamus:  { id: 'Kamus',  en: 'Glossary' },
      page:   { id: 'Halaman', en: 'Hub' }
    }[type] || { id: 'Materi', en: 'Lesson' };
    return en ? m.en : m.id;
  }

  function render() {
    if (!cachedItems) cachedItems = buildAllItems();
    const en = isEn();
    input.placeholder = en
      ? 'Search lessons, labs, formulas, or glossary (e.g. Atwood, SUVAT, impulse)...'
      : 'Cari materi, lab, rumus, atau istilah (mis. Atwood, roller coaster, impuls, SUVAT)...';

    const cats = [
      ['all',    en ? 'All' : 'Semua'],
      ['materi', en ? 'Lessons' : 'Materi'],
      ['lab',    en ? '8 Labs' : '8 Lab'],
      ['rumus',  en ? 'Formulas' : 'Rumus'],
      ['kamus',  en ? 'Glossary' : 'Kamus']
    ];
    catsEl.innerHTML = cats.map(c =>
      '<button type="button" class="glos-cat' + (activeCat === c[0] ? ' active' : '') + '" data-gc="' + c[0] + '">' + esc(c[1]) + '</button>'
    ).join('');
    catsEl.querySelectorAll('[data-gc]').forEach(b => {
      b.addEventListener('click', () => { activeCat = b.dataset.gc; selIdx = 0; render(); input.focus(); });
    });

    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let pool = cachedItems.filter(it => activeCat === 'all' || it.type === activeCat || (activeCat === 'materi' && it.type === 'page'));

    if (tokens.length) {
      pool = pool
        .map(it => ({ it, sc: scoreItem(it, tokens) }))
        .filter(x => x.sc > 0)
        .sort((a, b) => b.sc - a.sc)
        .slice(0, 18)
        .map(x => x.it);
    } else {
      // Curated quick jumps when query is empty
      pool = pool.filter(it => it.type === 'lab' || it.type === 'page' || it.type === 'materi').slice(0, 12);
    }

    visibleResults = pool;
    if (selIdx >= visibleResults.length) selIdx = Math.max(0, visibleResults.length - 1);

    if (!visibleResults.length) {
      listEl.innerHTML = '<div class="gs-empty">' + (en
        ? 'No matches for &ldquo;' + esc(query) + '&rdquo;. Try keywords like <em>caliper</em>, <em>SUVAT</em>, <em>energy</em>, or <em>momentum</em>.'
        : 'Tidak ditemukan hasil untuk &ldquo;' + esc(query) + '&rdquo;. Coba kata kunci seperti <em>jangka sorong</em>, <em>SUVAT</em>, <em>energi</em>, atau <em>tumbukan</em>.') + '</div>';
    } else {
      listEl.innerHTML = visibleResults.map((it, idx) => {
        const title = en ? it.en : it.id;
        const sub = en ? it.subEn : it.subId;
        return '<button type="button" class="gs-item' + (idx === selIdx ? ' active' : '') + '" role="option" aria-selected="' + String(idx === selIdx) + '" data-gi="' + idx + '">' +
          '<span class="gs-type is-' + it.type + '">' + esc(typeMeta(it.type, en)) + '</span>' +
          '<span class="gs-body"><strong>' + esc(title) + '</strong>' +
            (sub ? '<em>' + esc(sub.length > 110 ? sub.slice(0, 108) + '\u2026' : sub) + '</em>' : '') +
          '</span>' +
          '<span class="gs-go" aria-hidden="true">\u21b5</span>' +
        '</button>';
      }).join('');
      listEl.querySelectorAll('[data-gi]').forEach(btn => {
        btn.addEventListener('click', () => activate(parseInt(btn.dataset.gi, 10) || 0));
        btn.addEventListener('mouseenter', () => {
          selIdx = parseInt(btn.dataset.gi, 10) || 0;
          listEl.querySelectorAll('.gs-item').forEach((el, i) => el.classList.toggle('active', i === selIdx));
        });
      });
    }

    footEl.innerHTML = en
      ? '<span><kbd>\u2191\u2193</kbd> Navigate &middot; <kbd>\u21b5</kbd> Open &middot; <kbd>Ctrl+K</kbd> Toggle</span><span>' + visibleResults.length + ' result(s)</span>'
      : '<span><kbd>\u2191\u2193</kbd> Pilih &middot; <kbd>\u21b5</kbd> Buka &middot; <kbd>Ctrl+K</kbd> Pintasan</span><span>' + visibleResults.length + ' hasil</span>';
  }

  function activate(idx) {
    const it = visibleResults[idx];
    if (!it) return;
    close();
    if (it.action === 'glossary' && typeof window.KA_openGlossary === 'function') {
      setTimeout(() => window.KA_openGlossary(lastTrigger), 80);
    } else if (it.href) {
      window.location.href = it.href;
    } else if (it.action === 'formula' && typeof window.KA_openFormulas === 'function') {
      setTimeout(() => window.KA_openFormulas(lastTrigger), 80);
    }
  }

  function open(trigger) {
    lastTrigger = trigger || null;
    query = '';
    input.value = '';
    selIdx = 0;
    render();
    backdrop.hidden = false;
    modal.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      modal.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    setTimeout(() => input.focus(), 40);
  }

  function close() {
    backdrop.classList.remove('open');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('open')) {
        backdrop.hidden = true;
        modal.hidden = true;
      }
    }, 180);
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  triggers.forEach(b => b.addEventListener('click', () => open(b)));
  backdrop.addEventListener('click', close);
  input.addEventListener('input', () => { query = input.value; selIdx = 0; render(); });

  document.addEventListener('keydown', e => {
    // Ctrl+K or Cmd+K toggles Global Search
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.hidden) open(null);
      else close();
      return;
    }
    // '/' shortcut when not typing in any field
    if (e.key === '/' && modal.hidden && !(e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName))) {
      e.preventDefault();
      open(null);
      return;
    }
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (visibleResults.length) {
        selIdx = (selIdx + 1) % visibleResults.length;
        render();
        const cur = listEl.querySelector('.gs-item.active');
        if (cur) cur.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visibleResults.length) {
        selIdx = (selIdx - 1 + visibleResults.length) % visibleResults.length;
        render();
        const cur = listEl.querySelector('.gs-item.active');
        if (cur) cur.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      activate(selIdx);
    }
  });

  window.addEventListener('ka:langchange', () => { if (!modal.hidden) render(); });
}

/* ==========================================================================
   DUKUNGAN OFFLINE PWA (Service Worker Registration + Offline Banner)
   ========================================================================== */
function initPWA() {
  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';

  // Daftarkan Service Worker pada origin aman (HTTPS / localhost / 127.0.0.1)
  if ('serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Indikator non-intrusif saat perangkat sedang offline
  let bar = null;
  function syncOnline() {
    const offline = typeof navigator.onLine === 'boolean' && !navigator.onLine;
    if (!offline) {
      if (bar) bar.hidden = true;
      return;
    }
    if (!bar) {
      bar = elDiv('pwa-offline-bar');
      bar.setAttribute('role', 'status');
      document.body.appendChild(bar);
    }
    bar.hidden = false;
    bar.textContent = isEn()
      ? 'Offline Mode \u2014 Cached physics lessons, labs & quizzes remain available.'
      : 'Mode Offline \u2014 Materi, lab & latihan fisika yang tersimpan tetap bisa dipakai.';
  }

  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  window.addEventListener('ka:langchange', syncOnline);
  syncOnline();
}

/* ==========================================================================
   LAB INTERAKTIF 09: LOMBA MENGGELINDING BENDA TEGAR & ORBIT KEPLER (Bab 05)
   ========================================================================== */
function initRotasiLab() {
  const host = document.getElementById('widget-rotasi');
  if (!host) return;
  const body = host.querySelector('.widget-body');
  if (!body) return;
  body.innerHTML = '';

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const fmt = (n, d = 2) => {
    const s = Number(n).toFixed(d);
    return isEn() ? s : s.replace('.', ',');
  };

  let mode = 'race'; // 'race' | 'orbit'
  let theta = 25;    // deg
  let mass = 3;      // kg
  let radius = 0.4;  // m
  let raceRunning = false;
  let raceDone = false;
  let raceT = 0;
  let raceRaf = null;

  let orbR = 2.4;    // in R_earth (R_E = 6.371e6 m)
  let orbM = 1.0;    // in M_earth (M_E = 5.972e24 kg)
  let orbPaused = false;
  let orbAngle = -Math.PI / 4;
  let orbRaf = null;
  let lastOrbTs = null;

  const G_CONST = 6.674e-11;
  const M_EARTH = 5.972e24;
  const R_EARTH = 6.371e6;
  const L_RAMP = 6.0; // m
  const G_ACC = 9.81;

  const RACERS = [
    { key: 'block', k: 0,    color: '#74532d', id: 'Balok Licin (k = 0)',      en: 'Frictionless Block (k = 0)' },
    { key: 'sphere', k: 0.4, color: '#2f6c42', id: 'Bola Pejal (k = 2/5)',     en: 'Solid Sphere (k = 2/5)' },
    { key: 'cyl',   k: 0.5,  color: '#8f6428', id: 'Silinder Pejal (k = 1/2)', en: 'Solid Cylinder (k = 1/2)' },
    { key: 'hoop',  k: 1.0,  color: '#9c3428', id: 'Cincin Tipis (k = 1)',     en: 'Hollow Hoop (k = 1)' }
  ];

  // Mode tabs
  const tabs = elDiv('rot-tabs');
  const tabRace = document.createElement('button');
  tabRace.type = 'button';
  tabRace.className = 'rot-tab active';
  const tabOrbit = document.createElement('button');
  tabOrbit.type = 'button';
  tabOrbit.className = 'rot-tab';
  tabs.append(tabRace, tabOrbit);

  const svgWrap = elDiv('w-svg-wrap');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 640 300');
  svg.setAttribute('role', 'img');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.display = 'block';
  svgWrap.appendChild(svg);

  // Controls containers
  const raceCtrl = elDiv('w-controls');
  const orbCtrl = elDiv('w-controls');
  orbCtrl.hidden = true;

  function makeRange(parent, min, max, step, val, unit, onInput) {
    const g = elDiv('w-field');
    const lbl = document.createElement('label');
    const nameEl = elSpan('');
    const valEl = document.createElement('strong');
    lbl.append(nameEl, valEl);
    const inp = document.createElement('input');
    inp.type = 'range';
    inp.min = String(min);
    inp.max = String(max);
    inp.step = String(step);
    inp.value = String(val);
    inp.addEventListener('input', () => onInput(parseFloat(inp.value)));
    g.append(lbl, inp);
    parent.appendChild(g);
    return { g, nameEl, valEl, inp, unit };
  }

  const fTheta = makeRange(raceCtrl, 10, 45, 1, theta, '\u00b0', v => {
    theta = v; resetRace(); render();
  });
  const fMass = makeRange(raceCtrl, 1, 10, 1, mass, ' kg', v => {
    mass = v; resetRace(); render();
  });
  const fRad = makeRange(raceCtrl, 0.2, 1.0, 0.1, radius, ' m', v => {
    radius = v; resetRace(); render();
  });

  const raceBtns = elDiv('w-actions');
  const btnGo = document.createElement('button');
  btnGo.type = 'button';
  btnGo.className = 'btn btn-primary';
  const btnReset = document.createElement('button');
  btnReset.type = 'button';
  btnReset.className = 'btn btn-ghost';
  raceBtns.append(btnGo, btnReset);

  const fOrbR = makeRange(orbCtrl, 1.2, 7.2, 0.02, orbR, ' R\u2295', v => {
    orbR = v; render();
  });
  const fOrbM = makeRange(orbCtrl, 0.5, 3.0, 0.1, orbM, ' M\u2295', v => {
    orbM = v; render();
  });

  const orbBtns = elDiv('w-actions');
  orbBtns.hidden = true;
  const btnGeo = document.createElement('button');
  btnGeo.type = 'button';
  btnGeo.className = 'btn btn-primary';
  const btnOrbPause = document.createElement('button');
  btnOrbPause.type = 'button';
  btnOrbPause.className = 'btn btn-ghost';
  orbBtns.append(btnGeo, btnOrbPause);

  const stats = elDiv('w-stats');
  const splitBars = elDiv('rot-race-bars');
  const note = elDiv('w-note');

  body.append(tabs, svgWrap, raceCtrl, raceBtns, orbCtrl, orbBtns, stats, splitBars, note);

  function calcRaceMetrics(racer) {
    const rad = theta * Math.PI / 180;
    const a = (G_ACC * Math.sin(rad)) / (1 + racer.k);
    const tFin = Math.sqrt((2 * L_RAMP) / a);
    const vFin = Math.sqrt(2 * a * L_RAMP);
    const s = Math.min(L_RAMP, 0.5 * a * raceT * raceT);
    const done = s >= L_RAMP - 1e-4;
    const transPct = 100 / (1 + racer.k);
    const rotPct = 100 - transPct;
    return { a, tFin, vFin, s, done, transPct, rotPct };
  }

  function calcOrbitMetrics() {
    const rMeters = orbR * R_EARTH;
    const mKg = orbM * M_EARTH;
    const vOrb = Math.sqrt((G_CONST * mKg) / rMeters); // m/s
    const vEsc = Math.sqrt(2) * vOrb;
    const periodSec = (2 * Math.PI * rMeters) / vOrb;
    const periodHrs = periodSec / 3600;
    const gField = (G_CONST * mKg) / (rMeters * rMeters);
    const keplerRatio = (periodHrs * periodHrs) / (orbR * orbR * orbR);
    return { vOrb, vEsc, periodHrs, gField, keplerRatio };
  }

  function resetRace() {
    if (raceRaf) { cancelAnimationFrame(raceRaf); raceRaf = null; }
    raceRunning = false;
    raceDone = false;
    raceT = 0;
  }

  function stepRace(prevTs) {
    const startWall = performance.now();
    const maxT = calcRaceMetrics(RACERS[3]).tFin;
    function frame(now) {
      if (!raceRunning) return;
      raceT = Math.min(maxT, (now - startWall) / 1000);
      if (raceT >= maxT - 1e-3) {
        raceT = maxT;
        raceRunning = false;
        raceDone = true;
      }
      render();
      if (raceRunning) raceRaf = requestAnimationFrame(frame);
    }
    raceRaf = requestAnimationFrame(frame);
  }

  function startOrbitLoop() {
    if (orbRaf) return;
    lastOrbTs = performance.now();
    function tick(now) {
      if (mode !== 'orbit') { orbRaf = null; return; }
      const dt = Math.min(0.05, (now - lastOrbTs) / 1000);
      lastOrbTs = now;
      if (!orbPaused) {
        const m = calcOrbitMetrics();
        const angularVis = (2 * Math.PI) / Math.max(2.2, Math.min(18, m.periodHrs * 0.65));
        orbAngle += angularVis * dt;
        drawOrbitSVG();
      }
      orbRaf = requestAnimationFrame(tick);
    }
    orbRaf = requestAnimationFrame(tick);
  }

  function drawRaceSVG() {
    const en = isEn();
    const x0 = 136, x1 = 586;
    const rad = theta * Math.PI / 180;
    const drop = Math.min(105, Math.max(46, Math.sin(rad) * 165));
    const yBase = 248;
    const laneStep = 44;

    let out =
      '<defs><linearGradient id="kaRampG" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="var(--ink-parchment)"/><stop offset="100%" stop-color="var(--ink-line-soft)"/>' +
      '</linearGradient></defs>' +
      '<rect x="0" y="0" width="640" height="300" fill="var(--ink-raised)"/>' +
      '<text x="20" y="24" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--chalk-mute)">' +
        (en ? 'INCLINE L = 6.0 m \u00b7 \u03b8 = ' : 'BIDANG MIRING L = 6,0 m \u00b7 \u03b8 = ') + theta + '\u00b0 \u00b7 m = ' + mass + ' kg \u00b7 R = ' + fmt(radius, 1) + ' m' +
      '</text>' +
      '<text x="620" y="24" text-anchor="end" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--signal)">' +
        't = ' + fmt(raceT, 2) + ' s' +
      '</text>' +
      '<line x1="' + x1 + '" y1="40" x2="' + x1 + '" y2="278" stroke="var(--signal)" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>' +
      '<text x="' + (x1 - 4) + '" y="46" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--signal)">FINISH</text>';

    RACERS.forEach((rc, i) => {
      const m = calcRaceMetrics(rc);
      const yTop = 58 + i * laneStep;
      const yBot = yTop + drop * 0.42;
      const frac = m.s / L_RAMP;
      const cx = x0 + frac * (x1 - x0);
      const cy = yTop + frac * (yBot - yTop);
      const slopeDeg = Math.atan2(yBot - yTop, x1 - x0) * 180 / Math.PI;
      const rPx = 11 + radius * 4;
      const spinDeg = (m.s / Math.max(0.15, radius)) * (180 / Math.PI);

      out +=
        '<line x1="' + x0 + '" y1="' + (yTop + rPx + 2) + '" x2="' + x1 + '" y2="' + (yBot + rPx + 2) + '" stroke="var(--ink-line)" stroke-width="2"/>' +
        '<text x="14" y="' + (yTop + 6) + '" font-family="var(--font-mono)" font-size="9.5" font-weight="600" fill="' + rc.color + '">' +
          (i + 1) + '. ' + (en ? rc.en.split(' (')[0] : rc.id.split(' (')[0]) +
        '</text>';

      if (rc.key === 'block') {
        out +=
          '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + slopeDeg.toFixed(1) + ')">' +
            '<rect x="-13" y="-10" width="26" height="20" rx="2" fill="' + rc.color + '" opacity="0.9"/>' +
            '<line x1="-8" y1="0" x2="8" y2="0" stroke="#fff" stroke-width="1.5" opacity="0.7"/>' +
          '</g>';
      } else {
        const fillOp = rc.key === 'hoop' ? '0.12' : rc.key === 'cyl' ? '0.68' : '0.92';
        const sw = rc.key === 'hoop' ? '4.5' : '2.2';
        out +=
          '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + spinDeg.toFixed(1) + ')">' +
            '<circle cx="0" cy="0" r="' + rPx.toFixed(1) + '" fill="' + rc.color + '" fill-opacity="' + fillOp + '" stroke="' + rc.color + '" stroke-width="' + sw + '"/>' +
            '<line x1="0" y1="' + (-rPx + 2).toFixed(1) + '" x2="0" y2="' + (rPx - 2).toFixed(1) + '" stroke="' + (rc.key === 'hoop' ? rc.color : '#fff') + '" stroke-width="1.6"/>' +
            '<circle cx="0" cy="' + (-rPx * 0.55).toFixed(1) + '" r="2.2" fill="' + (rc.key === 'hoop' ? rc.color : '#fff') + '"/>' +
          '</g>';
      }

      if (m.done) {
        out += '<text x="' + (x1 + 6) + '" y="' + (yBot + 4) + '" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="' + rc.color + '">' + fmt(m.tFin, 2) + 's</text>';
      }
    });

    svg.innerHTML = out;
  }

  function drawOrbitSVG() {
    const en = isEn();
    const cx = 320, cy = 152;
    const scale = 17.5; // px per R_earth
    const planetR = Math.max(15, Math.min(26, 17 * Math.pow(orbM, 0.33)));
    const orbPx = Math.min(130, orbR * scale);
    const geoPx = 6.62 * scale;
    const sx = cx + orbPx * Math.cos(orbAngle);
    const sy = cy + orbPx * Math.sin(orbAngle);

    // Tangent velocity vector & inward gravity vector
    const vx = -Math.sin(orbAngle) * 34;
    const vy = Math.cos(orbAngle) * 34;
    const fx = -Math.cos(orbAngle) * 28;
    const fy = -Math.sin(orbAngle) * 28;

    const m = calcOrbitMetrics();
    const isGeo = Math.abs(orbM - 1.0) < 0.06 && m.periodHrs >= 23.0 && m.periodHrs <= 25.0;

    svg.innerHTML =
      '<rect x="0" y="0" width="640" height="300" fill="#17120c"/>' +
      // Subtle starfield dots
      '<circle cx="54" cy="48" r="1.2" fill="#f3eadb" opacity="0.55"/><circle cx="132" cy="82" r="1" fill="#f3eadb" opacity="0.4"/>' +
      '<circle cx="520" cy="54" r="1.3" fill="#f3eadb" opacity="0.55"/><circle cx="585" cy="196" r="1.1" fill="#f3eadb" opacity="0.45"/>' +
      '<circle cx="92" cy="242" r="1.2" fill="#f3eadb" opacity="0.45"/><circle cx="486" cy="258" r="1" fill="#f3eadb" opacity="0.5"/>' +
      // Geostationary reference ring
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + geoPx.toFixed(1) + '" fill="none" stroke="#c89a54" stroke-width="1" stroke-dasharray="4 4" opacity="0.55"/>' +
      '<text x="' + (cx + geoPx + 6).toFixed(1) + '" y="' + (cy - 6) + '" font-family="var(--font-mono)" font-size="9.5" fill="#c89a54" opacity="0.9">GEO (6.62 R\u2295)</text>' +
      // Active orbit ring
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + orbPx.toFixed(1) + '" fill="none" stroke="' + (isGeo ? '#58b375' : '#e6d6bc') + '" stroke-width="1.8" opacity="0.88"/>' +
      // Central Planet
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (planetR + 5).toFixed(1) + '" fill="#5a88b5" opacity="0.18"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + planetR.toFixed(1) + '" fill="#3f6e99" stroke="#9ec5e6" stroke-width="1.4"/>' +
      '<text x="' + cx + '" y="' + (cy + 3.5) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="#fff">' + fmt(orbM, 1) + 'M\u2295</text>' +
      // Gravity arrow (inward)
      '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + (sx + fx).toFixed(1) + '" y2="' + (sy + fy).toFixed(1) + '" stroke="#e06b5c" stroke-width="2.2"/>' +
      // Tangent velocity arrow
      '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + (sx + vx).toFixed(1) + '" y2="' + (sy + vy).toFixed(1) + '" stroke="#58b375" stroke-width="2.2"/>' +
      // Satellite body
      '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="6" fill="#f3eadb" stroke="#74532d" stroke-width="1.8"/>' +
      // HUD Labels
      '<text x="18" y="24" font-family="var(--font-mono)" font-size="10.5" fill="#f3eadb">' +
        (en ? 'ORBIT r = ' : 'ORBIT r = ') + fmt(orbR, 2) + ' R\u2295 \u00b7 T = ' + fmt(m.periodHrs, 2) + (en ? ' h' : ' jam') +
      '</text>' +
      '<text x="18" y="284" font-family="var(--font-mono)" font-size="9.5" fill="#58b375">\u25ac v (tangent)</text>' +
      '<text x="122" y="284" font-family="var(--font-mono)" font-size="9.5" fill="#e06b5c">\u25ac F_g (centripetal)</text>' +
      (isGeo ? '<text x="622" y="24" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#58b375">\u2713 GEOSTATIONARY (T \u2248 24 h)</text>' : '');
  }

  function render() {
    const en = isEn();
    tabRace.textContent = en ? '1. Rolling Race (Moment of Inertia)' : '1. Lomba Menggelinding (Momen Inersia)';
    tabOrbit.textContent = en ? '2. Satellite Orbit & Kepler’s Law' : '2. Orbit Satelit & Hukum Kepler';
    tabRace.classList.toggle('active', mode === 'race');
    tabOrbit.classList.toggle('active', mode === 'orbit');

    raceCtrl.hidden = mode !== 'race';
    raceBtns.hidden = mode !== 'race';
    orbCtrl.hidden = mode !== 'orbit';
    orbBtns.hidden = mode !== 'orbit';
    splitBars.hidden = mode !== 'race';

    fTheta.nameEl.textContent = en ? 'Incline Angle \u03b8' : 'Sudut Bidang \u03b8';
    fTheta.valEl.textContent = theta + '\u00b0';
    fMass.nameEl.textContent = en ? 'Mass m (All Racers)' : 'Massa m (Semua Benda)';
    fMass.valEl.textContent = mass + ' kg';
    fRad.nameEl.textContent = en ? 'Radius R' : 'Jari-jari R';
    fRad.valEl.textContent = fmt(radius, 1) + ' m';

    btnGo.textContent = raceRunning
      ? (en ? 'Racing...' : 'Meluncur...')
      : (en ? '\u25b6 Start Rolling Race' : '\u25b6 Mulai Lomba Menggelinding');
    btnReset.textContent = en ? '\u21bb Reset' : '\u21bb Ulangi';

    fOrbR.nameEl.textContent = en ? 'Orbital Radius r' : 'Jari-jari Orbit r';
    fOrbR.valEl.textContent = fmt(orbR, 2) + ' R\u2295';
    fOrbM.nameEl.textContent = en ? 'Planet Mass M' : 'Massa Planet M';
    fOrbM.valEl.textContent = fmt(orbM, 1) + ' M\u2295';

    btnGeo.textContent = en ? 'Preset: Geostationary (24 h)' : 'Preset: Geostasioner (24 jam)';
    btnOrbPause.textContent = orbPaused
      ? (en ? '\u25b6 Resume Orbit' : '\u25b6 Lanjutkan Orbit')
      : (en ? '\u23f8 Pause Orbit' : '\u23f8 Jeda Orbit');

    if (mode === 'race') {
      drawRaceSVG();
      const sphereM = calcRaceMetrics(RACERS[1]);
      const hoopM = calcRaceMetrics(RACERS[3]);
      stats.innerHTML =
        '<div class="w-stat"><span>' + (en ? 'Solid Sphere a' : 'Percepatan Bola Pejal') + '</span><strong>' + fmt(sphereM.a, 2) + ' m/s&sup2;</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Solid Sphere v_fin' : 'Kelajuan Akhir Bola') + '</span><strong>' + fmt(sphereM.vFin, 2) + ' m/s</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Hollow Hoop a' : 'Percepatan Cincin Tipis') + '</span><strong>' + fmt(hoopM.a, 2) + ' m/s&sup2;</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Hollow Hoop v_fin' : 'Kelajuan Akhir Cincin') + '</span><strong>' + fmt(hoopM.vFin, 2) + ' m/s</strong></div>';

      splitBars.innerHTML = RACERS.map(rc => {
        const m = calcRaceMetrics(rc);
        return '<div class="rot-bar-card">' +
          '<strong style="color:' + rc.color + '">' + (en ? rc.en : rc.id) + '</strong>' +
          '<div class="rot-split-bar"><span class="rot-split-trans" style="width:' + m.transPct.toFixed(1) + '%"></span><span class="rot-split-rot" style="width:' + m.rotPct.toFixed(1) + '%"></span></div>' +
          '<small>' + (en ? 'Trans ' : 'Translasi ') + fmt(m.transPct, 1) + '% &middot; ' + (en ? 'Rot ' : 'Rotasi ') + fmt(m.rotPct, 1) + '% &middot; t = ' + fmt(m.tFin, 2) + ' s</small>' +
        '</div>';
      }).join('');

      note.innerHTML = en
        ? '<strong>Key Insight:</strong> Try changing mass <code>m</code> or radius <code>R</code> &mdash; every finish time stays <strong>100% identical</strong>! Because <code>a = g sin(\u03b8) / (1 + k)</code>, only the shape factor <code>k = I/(mR&sup2;)</code> decides who wins!'
        : '<strong>Intuisi Kunci:</strong> Coba ubah massa <code>m</code> atau jari-jari <code>R</code> &mdash; seluruh waktu finis tetap <strong>100% identik</strong>! Karena <code>a = g sin(\u03b8) / (1 + k)</code>, hanya faktor bentuk <code>k = I/(mR&sup2;)</code> yang menentukan pemenang!';
    } else {
      drawOrbitSVG();
      startOrbitLoop();
      const om = calcOrbitMetrics();
      stats.innerHTML =
        '<div class="w-stat"><span>' + (en ? 'Orbital Speed v' : 'Kelajuan Orbit v') + '</span><strong>' + fmt(om.vOrb / 1000, 2) + ' km/s</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Escape Speed v_esc' : 'Kelajuan Lepas') + '</span><strong>' + fmt(om.vEsc / 1000, 2) + ' km/s</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Orbital Period T' : 'Periode Orbit T') + '</span><strong>' + fmt(om.periodHrs, 2) + (en ? ' h' : ' jam') + '</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Kepler Ratio T&sup2;/r&sup3;' : 'Rasio Kepler T&sup2;/r&sup3;') + '</span><strong>' + fmt(om.keplerRatio, 3) + '</strong></div>';

      note.innerHTML = en
        ? '<strong>Kepler’s 3rd Law in Action:</strong> Keep planet mass <code>M</code> fixed and slide orbital radius <code>r</code> &mdash; notice <code>T&sup2;/r&sup3;</code> stays rock-steady while outer orbits move slower (<code>v \u221d 1/\u221ar</code>). At <code>r = 6.62 R\u2295</code> around Earth (<code>1.0 M\u2295</code>), <code>T = 24.0 h</code> (Geostationary Orbit)!'
        : '<strong>Hukum III Kepler Langsung Terlihat:</strong> Tahan massa planet <code>M</code> dan geser jari-jari <code>r</code> &mdash; amati rasio <code>T&sup2;/r&sup3;</code> selalu konstan, sedangkan orbit luar melaju lebih pelan (<code>v \u221d 1/\u221ar</code>). Pada <code>r = 6,62 R\u2295</code> di sekitar Bumi (<code>1,0 M\u2295</code>), periode tepat <code>24,0 jam</code> (Orbit Geostasioner)!';
    }

    const omCheck = calcOrbitMetrics();
    missions.check({
      mode, raceDone, mass, theta, orbM, periodHrs: omCheck.periodHrs
    });
  }

  tabRace.addEventListener('click', () => { mode = 'race'; render(); });
  tabOrbit.addEventListener('click', () => { mode = 'orbit'; render(); });
  btnGo.addEventListener('click', () => {
    if (raceRunning) return;
    raceDone = false;
    raceT = 0;
    raceRunning = true;
    render();
    stepRace();
  });
  btnReset.addEventListener('click', () => { resetRace(); render(); });
  btnGeo.addEventListener('click', () => {
    orbR = 6.62;
    orbM = 1.0;
    fOrbR.inp.value = '6.62';
    fOrbM.inp.value = '1.0';
    render();
  });
  btnOrbPause.addEventListener('click', () => {
    orbPaused = !orbPaused;
    render();
  });

  const missions = createLabMissions(host, 'rotasi', [
    {
      id: 'm1',
      idTxt: 'Misi 1 (Invariansi Massa): Di mode Lomba Menggelinding, atur massa berat (m \u2265 6 kg) lalu jalankan lomba sampai selesai \u2014 buktikan Bola Pejal tetap juara di antara benda menggelinding!',
      en: 'Mission 1 (Mass Invariance): In Rolling Race mode, set heavy mass (m \u2265 6 kg) and run the race to finish \u2014 verify the Solid Sphere still wins among rollers!',
      hintId: 'Pastikan di tab "1. Lomba Menggelinding", geser Massa m ke 6\u201310 kg, lalu klik "Mulai Lomba Menggelinding" hingga semua mencapai garis FINISH.',
      hintEn: 'Stay on "1. Rolling Race", slide Mass m to 6\u201310 kg, and click "Start Rolling Race" until all bodies cross FINISH.',
      test: s => s.mode === 'race' && s.raceDone && s.mass >= 6
    },
    {
      id: 'm2',
      idTxt: 'Misi 2 (Pembagian Energi 50/50): Di mode Lomba Menggelinding, atur sudut curam (\u03b8 \u2265 35\u00b0) dan jalankan lomba sampai finis untuk mengamati Cincin Tipis membagi energi tepat 50% translasi & 50% rotasi.',
      en: 'Mission 2 (50/50 Energy Split): In Rolling Race mode, set a steep ramp (\u03b8 \u2265 35\u00b0) and run to finish to observe the Hollow Hoop splitting energy 50% translational & 50% rotational.',
      hintId: 'Geser Sudut Bidang \u03b8 ke 35\u00b0\u201345\u00b0 lalu klik "Mulai Lomba Menggelinding" hingga selesai.',
      hintEn: 'Slide Incline Angle \u03b8 to 35\u00b0\u201345\u00b0 and click "Start Rolling Race" to completion.',
      test: s => s.mode === 'race' && s.raceDone && s.theta >= 35
    },
    {
      id: 'm3',
      idTxt: 'Misi 3 (Satelit Geostasioner): Pindah ke mode Orbit Satelit (M = 1,0 M\u2295) lalu atur jari-jari orbit r hingga periode T berada di 23,0\u201325,0 jam!',
      en: 'Mission 3 (Geostationary Orbit): Switch to Satellite Orbit mode (M = 1.0 M\u2295) and tune orbital radius r until period T lies in 23.0\u201325.0 hours!',
      hintId: 'Klik tab "2. Orbit Satelit & Hukum Kepler", pastikan M = 1,0 M\u2295, lalu geser r mendekati 6,62 R\u2295 (atau klik tombol Preset: Geostasioner).',
      hintEn: 'Open "2. Satellite Orbit & Kepler’s Law", keep M = 1.0 M\u2295, and tune r near 6.62 R\u2295 (or click Preset: Geostationary).',
      test: s => s.mode === 'orbit' && Math.abs(s.orbM - 1.0) < 0.06 && s.periodHrs >= 23.0 && s.periodHrs <= 25.0
    }
  ]);

  render();
  window.addEventListener('ka:langchange', render);
}


/* ==========================================================================
   SIMULASI FISIKA 10 — Tangki Apung Archimedes & Terowongan Venturi (fluida.html)
   Dual-mode interactive SVG lab:
   1. Archimedes Buoyancy Tank: live submerged fraction, displaced level rise,
      FBD arrows (W, F_A, N), 4 liquids & 4 materials.
   2. Venturi & Bernoulli Flow Tunnel: animated streamlines, live pressure
      piezometer columns, cavitation check & continuity speed multiplier.
   ========================================================================== */
function initFluidaLab() {
  const host = document.getElementById('widget-fluida');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const fmt = (v, d = 1) => {
    const s = Number(v).toFixed(d);
    return isEn() ? s : s.replace('.', ',');
  };

  const G_ACC = 10.0;
  const FLUIDS = [
    { key: 'oil',   rho: 800,   fill: 'rgba(204,152,48,0.34)',  stroke: '#b58122', id: 'Minyak (800)',     en: 'Oil (800)' },
    { key: 'water', rho: 1000,  fill: 'rgba(56,136,198,0.28)',  stroke: '#2e72a8', id: 'Air Tawar (1000)', en: 'Fresh Water (1000)' },
    { key: 'sea',   rho: 1025,  fill: 'rgba(34,118,142,0.34)',  stroke: '#1f6478', id: 'Air Laut (1025)',  en: 'Seawater (1025)' },
    { key: 'hg',    rho: 13600, fill: 'rgba(138,146,158,0.52)', stroke: '#6c7480', id: 'Raksa (13600)',    en: 'Mercury (13600)' }
  ];
  const MATERIALS = [
    { rho: 600,  id: 'Kayu (600)',       en: 'Wood (600)' },
    { rho: 917,  id: 'Es (917)',         en: 'Ice (917)' },
    { rho: 1000, id: 'Air (1000)',       en: 'Water (1000)' },
    { rho: 2700, id: 'Aluminium (2700)', en: 'Aluminum (2700)' }
  ];

  // State
  let mode = 'arch';          // 'arch' | 'venturi'
  let fluidKey = 'sea';       // default seawater so Iceberg mission is 1 click away!
  let rhoB = 600;             // kg/m^3
  let volL = 4;               // Liters (1 L = 0.001 m^3)

  let d1 = 12;                // cm
  let d2 = 6;                 // cm
  let v1 = 1.5;               // m/s
  let p1 = 140;               // kPa
  let flowPhase = 0;
  let flowPaused = false;
  let rafId = null;
  let lastTs = 0;

  mount.innerHTML = '';
  const body = elDiv('widget-body');
  mount.appendChild(body);

  // Mode tabs (reusing .rot-tabs/.rot-tab style)
  const tabs = elDiv('rot-tabs');
  const tabArch = document.createElement('button');
  tabArch.type = 'button';
  tabArch.className = 'rot-tab active';
  const tabVent = document.createElement('button');
  tabVent.type = 'button';
  tabVent.className = 'rot-tab';
  tabs.append(tabArch, tabVent);

  const svgWrap = elDiv('w-svg-wrap');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 640 300');
  svg.setAttribute('role', 'img');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.display = 'block';
  svgWrap.appendChild(svg);

  // Helper slider builder
  function makeRange(parent, min, max, step, val, onInput) {
    const g = elDiv('w-field');
    const lbl = document.createElement('label');
    const nameEl = elSpan('');
    const valEl = document.createElement('strong');
    lbl.append(nameEl, valEl);
    const inp = document.createElement('input');
    inp.type = 'range';
    inp.min = String(min);
    inp.max = String(max);
    inp.step = String(step);
    inp.value = String(val);
    inp.addEventListener('input', () => onInput(parseFloat(inp.value)));
    g.append(lbl, inp);
    parent.appendChild(g);
    return { g, nameEl, valEl, inp };
  }

  // --- Tab 1 Controls: Archimedes ---
  const archWrap = elDiv('flu-ctrl-wrap');
  const fluidRow = elDiv('chips');
  fluidRow.style.marginBottom = '0.55rem';
  const fluidBtns = FLUIDS.map(fl => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (fl.key === fluidKey ? ' active' : '');
    b.addEventListener('click', () => {
      fluidKey = fl.key;
      render();
    });
    fluidRow.appendChild(b);
    return { fl, btn: b };
  });

  const archCtrl = elDiv('w-controls');
  const fRhoB = makeRange(archCtrl, 200, 3000, 10, rhoB, v => { rhoB = v; render(); });
  const fVol = makeRange(archCtrl, 1, 10, 0.5, volL, v => { volL = v; render(); });

  const matRow = elDiv('chips');
  matRow.style.marginTop = '0.45rem';
  const matBtns = MATERIALS.map(m => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.addEventListener('click', () => {
      rhoB = m.rho;
      fRhoB.inp.value = String(rhoB);
      render();
    });
    matRow.appendChild(b);
    return { m, btn: b };
  });
  archWrap.append(fluidRow, archCtrl, matRow);

  // --- Tab 2 Controls: Venturi ---
  const ventWrap = elDiv('flu-ctrl-wrap');
  ventWrap.hidden = true;
  const ventCtrl = elDiv('w-controls');
  const fD1 = makeRange(ventCtrl, 8, 16, 1, d1, v => {
    d1 = v;
    if (d2 > d1 - 1) { d2 = d1 - 1; fD2.inp.value = String(d2); }
    render();
  });
  const fD2 = makeRange(ventCtrl, 3, 12, 1, d2, v => {
    d2 = Math.min(v, d1 - 1);
    fD2.inp.value = String(d2);
    render();
  });
  const fV1 = makeRange(ventCtrl, 0.5, 4.0, 0.1, v1, v => { v1 = v; render(); });
  const fP1 = makeRange(ventCtrl, 100, 200, 5, p1, v => { p1 = v; render(); });

  const ventBtns = elDiv('w-actions');
  const btnRatio2 = document.createElement('button');
  btnRatio2.type = 'button';
  btnRatio2.className = 'btn btn-primary';
  const btnRatio3 = document.createElement('button');
  btnRatio3.type = 'button';
  btnRatio3.className = 'btn btn-ghost';
  const btnFlowPause = document.createElement('button');
  btnFlowPause.type = 'button';
  btnFlowPause.className = 'btn btn-ghost';
  ventBtns.append(btnRatio2, btnRatio3, btnFlowPause);
  ventWrap.append(ventCtrl, ventBtns);

  const stats = elDiv('w-stats');
  const note = elDiv('w-note');

  body.append(tabs, svgWrap, archWrap, ventWrap, stats, note);

  function getArchMetrics() {
    const fl = FLUIDS.find(x => x.key === fluidKey) || FLUIDS[1];
    const volM3 = volL * 0.001;
    const weight = rhoB * volM3 * G_ACC;
    const subFrac = Math.min(1, rhoB / fl.rho);
    const vSub = volM3 * subFrac;
    const upthrust = fl.rho * G_ACC * vSub;
    const normal = Math.max(0, weight - upthrust);
    let state = 'float';
    if (Math.abs(rhoB - fl.rho) <= 12) state = 'neutral';
    else if (rhoB > fl.rho) state = 'sink';
    return { fl, weight, upthrust, normal, subFrac, vSubL: vSub * 1000, state };
  }

  function getVentMetrics() {
    const rho = 1000; // water
    const a1 = Math.PI * Math.pow((d1 / 100) / 2, 2);
    const a2 = Math.PI * Math.pow((d2 / 100) / 2, 2);
    const ratio = d1 / d2;
    const v2 = v1 * ratio * ratio;
    const qLs = a1 * v1 * 1000; // L/s
    const dP_kPa = 0.5 * rho * (v2 * v2 - v1 * v1) / 1000;
    const p2 = p1 - dP_kPa;
    const dhM = (dP_kPa * 1000) / (rho * G_ACC);
    return { a1, a2, ratio, v2, qLs, dP_kPa, p2, dhM, cavitate: p2 <= 0 };
  }

  function drawArchSVG(m) {
    const en = isEn();
    const tankX = 108, tankY = 54, tankW = 240, tankH = 216;
    const baseWaterY = 128;
    const risePx = Math.min(28, m.vSubL * 2.8);
    const waterY = baseWaterY - risePx;
    const blockSide = 44 + (volL - 1) * 3.4; // 44..75 px
    const bx = tankX + (tankW - blockSide) / 2;
    let by;
    if (m.state === 'sink') {
      by = tankY + tankH - blockSide - 2;
    } else if (m.state === 'neutral') {
      by = waterY + 34;
    } else {
      by = waterY - blockSide * (1 - m.subFrac);
    }

    // Block color based on density
    let blockFill = '#b08652', blockStroke = '#6d4c23';
    if (rhoB >= 890 && rhoB <= 940) { blockFill = '#d7ecf5'; blockStroke = '#5c8da6'; }
    else if (rhoB > 1600) { blockFill = '#9ba4b0'; blockStroke = '#4e5662'; }

    // Force arrow scaling (relative to max force)
    const maxF = Math.max(m.weight, m.upthrust, 1);
    const arrowScale = 64 / maxF;
    const wLen = Math.max(18, Math.min(72, m.weight * arrowScale));
    const faLen = Math.max(18, Math.min(72, m.upthrust * arrowScale));
    const cx = bx + blockSide / 2;
    const cy = by + blockSide / 2;

    const statusTxt = m.state === 'float'
      ? (en ? 'FLOATING (\u03c1_b < \u03c1_f)' : 'TERAPUNG (\u03c1_b < \u03c1_f)')
      : m.state === 'neutral'
        ? (en ? 'NEUTRALLY BUOYANT (\u03c1_b \u2248 \u03c1_f)' : 'MELAYANG (\u03c1_b \u2248 \u03c1_f)')
        : (en ? 'SUNK ON FLOOR (\u03c1_b > \u03c1_f)' : 'TENGGELAM DI DASAR (\u03c1_b > \u03c1_f)');
    const statusCol = m.state === 'sink' ? '#b9382c' : '#2c7a4b';

    const nArrow = m.normal > 0.1
      ? '<line x1="' + (cx + 16) + '" y1="' + (by + blockSide) + '" x2="' + (cx + 16) + '" y2="' + (by + blockSide - Math.max(14, Math.min(54, m.normal * arrowScale))) + '" stroke="#74532d" stroke-width="2.4"/>' +
        '<polygon points="' + (cx + 16) + ',' + (by + blockSide - Math.max(14, Math.min(54, m.normal * arrowScale)) - 5) + ' ' + (cx + 12) + ',' + (by + blockSide - Math.max(14, Math.min(54, m.normal * arrowScale)) + 2) + ' ' + (cx + 20) + ',' + (by + blockSide - Math.max(14, Math.min(54, m.normal * arrowScale)) + 2) + '" fill="#74532d"/>' +
        '<text x="' + (cx + 24) + '" y="' + (by + blockSide - 8) + '" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#74532d">N</text>'
      : '';

    // Waterline gauge ticks
    let ticks = '';
    for (let i = 0; i <= 5; i++) {
      const ty = tankY + tankH - i * 36;
      ticks += '<line x1="' + (tankX - 6) + '" y1="' + ty + '" x2="' + tankX + '" y2="' + ty + '" stroke="var(--chalk-mute)" stroke-width="1.2"/>';
    }

    svg.innerHTML =
      '<rect x="0" y="0" width="640" height="300" rx="6" fill="var(--ink-parchment)"/>' +
      // Status pill top-left
      '<text x="20" y="26" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="' + statusCol + '">' + statusTxt + '</text>' +
      '<text x="620" y="26" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" fill="var(--chalk-mute)">' +
        (en ? 'Submerged: ' : 'Tercelup: ') + fmt(m.subFrac * 100, 1) + '% (' + fmt(m.vSubL, 2) + ' L)' +
      '</text>' +
      // Reference initial water level line
      '<line x1="' + (tankX - 18) + '" y1="' + baseWaterY + '" x2="' + (tankX + tankW + 12) + '" y2="' + baseWaterY + '" stroke="var(--ink-line)" stroke-width="1" stroke-dasharray="4 3"/>' +
      '<text x="' + (tankX - 22) + '" y="' + (baseWaterY + 3) + '" text-anchor="end" font-family="var(--font-mono)" font-size="9" fill="var(--chalk-mute)">V\u2080</text>' +
      // Fluid fill
      '<rect x="' + (tankX + 1) + '" y="' + waterY.toFixed(1) + '" width="' + (tankW - 2) + '" height="' + (tankY + tankH - waterY).toFixed(1) + '" fill="' + m.fl.fill + '"/>' +
      '<line x1="' + tankX + '" y1="' + waterY.toFixed(1) + '" x2="' + (tankX + tankW) + '" y2="' + waterY.toFixed(1) + '" stroke="' + m.fl.stroke + '" stroke-width="2.2"/>' +
      // Block
      '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + blockSide.toFixed(1) + '" height="' + blockSide.toFixed(1) + '" rx="3" fill="' + blockFill + '" stroke="' + blockStroke + '" stroke-width="2"/>' +
      '<text x="' + cx.toFixed(1) + '" y="' + (cy + 3.5).toFixed(1) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="#2a1e12">' + rhoB + '</text>' +
      // Tank walls (drawn over fluid)
      '<path d="M ' + tankX + ' ' + tankY + ' L ' + tankX + ' ' + (tankY + tankH) + ' L ' + (tankX + tankW) + ' ' + (tankY + tankH) + ' L ' + (tankX + tankW) + ' ' + tankY + '" stroke="var(--chalk)" stroke-width="2.4" fill="none"/>' +
      ticks +
      // Displaced ΔV indicator
      '<line x1="' + (tankX + tankW + 10) + '" y1="' + waterY.toFixed(1) + '" x2="' + (tankX + tankW + 10) + '" y2="' + baseWaterY + '" stroke="' + m.fl.stroke + '" stroke-width="1.8"/>' +
      '<text x="' + (tankX + tankW + 16) + '" y="' + ((waterY + baseWaterY) / 2 + 3).toFixed(1) + '" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="' + m.fl.stroke + '">+\u0394V = ' + fmt(m.vSubL, 1) + ' L</text>' +
      // Weight Arrow W (downward red)
      '<line x1="' + (cx - 10) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx - 10) + '" y2="' + (cy + wLen).toFixed(1) + '" stroke="#b9382c" stroke-width="2.6"/>' +
      '<polygon points="' + (cx - 10) + ',' + (cy + wLen + 5).toFixed(1) + ' ' + (cx - 14.5) + ',' + (cy + wLen - 2).toFixed(1) + ' ' + (cx - 5.5) + ',' + (cy + wLen - 2).toFixed(1) + '" fill="#b9382c"/>' +
      '<text x="' + (cx - 20) + '" y="' + (cy + wLen + 2).toFixed(1) + '" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#b9382c">W</text>' +
      // Upthrust Arrow F_A (upward green)
      '<line x1="' + (cx + 10) + '" y1="' + cy.toFixed(1) + '" x2="' + (cx + 10) + '" y2="' + (cy - faLen).toFixed(1) + '" stroke="#2c7a4b" stroke-width="2.6"/>' +
      '<polygon points="' + (cx + 10) + ',' + (cy - faLen - 5).toFixed(1) + ' ' + (cx + 5.5) + ',' + (cy - faLen + 2).toFixed(1) + ' ' + (cx + 14.5) + ',' + (cy - faLen + 2).toFixed(1) + '" fill="#2c7a4b"/>' +
      '<text x="' + (cx + 20) + '" y="' + (cy - faLen + 3).toFixed(1) + '" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#2c7a4b">F_A</text>' +
      nArrow +
      // Right FBD Legend Box
      '<rect x="456" y="64" width="166" height="142" rx="5" fill="var(--ink-raised)" stroke="var(--ink-line)" stroke-width="1"/>' +
      '<text x="468" y="84" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--signal)">' + (en ? 'LIVE FBD READOUT' : 'DIAGRAM GAYA LIVE') + '</text>' +
      '<text x="468" y="106" font-family="var(--font-mono)" font-size="10" fill="#b9382c">W = mg = ' + fmt(m.weight, 1) + ' N</text>' +
      '<text x="468" y="128" font-family="var(--font-mono)" font-size="10" fill="#2c7a4b">F_A = ' + fmt(m.upthrust, 1) + ' N</text>' +
      '<text x="468" y="150" font-family="var(--font-mono)" font-size="10" fill="#74532d">' + (en ? 'Normal N = ' : 'Normal N = ') + fmt(m.normal, 1) + ' N</text>' +
      '<text x="468" y="176" font-family="var(--font-mono)" font-size="9.5" fill="var(--chalk-mute)">\u03c1_b / \u03c1_f = ' + fmt(rhoB / m.fl.rho, 2) + '</text>' +
      '<text x="468" y="194" font-family="var(--font-mono)" font-size="9.5" fill="var(--chalk-mute)">' + (en ? m.fl.en : m.fl.id) + ' kg/m\u00b3</text>';
  }

  function drawVentSVG(vm) {
    const en = isEn();
    const midY = 216;
    const h1 = d1 * 4.4;          // wide pipe height (35..70 px)
    const h2 = Math.max(14, d2 * 4.4);
    const top1 = midY - h1 / 2, bot1 = midY + h1 / 2;
    const top2 = midY - h2 / 2, bot2 = midY + h2 / 2;

    // Piezometer column heights (0..112 px mapped from 0..200 kPa)
    const colMax = 112;
    const colBase1 = top1;
    const colBase2 = top2;
    const fill1 = Math.max(6, Math.min(colMax, (p1 / 200) * colMax));
    const fill2 = Math.max(0, Math.min(colMax, (Math.max(0, vm.p2) / 200) * colMax));
    const topCol1 = colBase1 - fill1;
    const topCol2 = colBase2 - fill2;

    // Animated streamline particles (14 particles along 3 lanes)
    let dots = '';
    const lanes = [-0.52, 0, 0.52];
    for (let l = 0; l < lanes.length; l++) {
      for (let i = 0; i < 6; i++) {
        const u = (flowPhase + i / 6 + l * 0.11) % 1;
        // Nonlinear x mapping so particles move faster in throat (x in 250..390)
        const x = 36 + u * 568;
        let halfH = h1 / 2;
        let stretch = 7;
        if (x > 190 && x < 260) {
          const t = (x - 190) / 70;
          halfH = (h1 / 2) * (1 - t) + (h2 / 2) * t;
          stretch = 7 + t * Math.min(18, vm.ratio * 4);
        } else if (x >= 260 && x <= 380) {
          halfH = h2 / 2;
          stretch = 7 + Math.min(18, vm.ratio * 4);
        } else if (x > 380 && x < 450) {
          const t = (x - 380) / 70;
          halfH = (h2 / 2) * (1 - t) + (h1 / 2) * t;
          stretch = 7 + (1 - t) * Math.min(18, vm.ratio * 4);
        }
        const y = midY + lanes[l] * halfH;
        const inThroat = x >= 245 && x <= 395;
        dots += '<line x1="' + (x - stretch / 2).toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + stretch / 2).toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + (inThroat ? '#b9382c' : '#2e72a8') + '" stroke-width="2.4" stroke-linecap="round"/>';
      }
    }

    const cavNote = vm.cavitate
      ? '<text x="320" y="286" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#b9382c">\u26a0 ' +
        (en ? 'CAVITATION ZONE (P\u2082 \u2264 0 kPa \u2014 water vaporizes!)' : 'ZONA KAVITASI (P\u2082 \u2264 0 kPa \u2014 air mulai mendidih dingin!)') + '</text>'
      : '<text x="320" y="286" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--chalk-mute)">' +
        'v\u2082 / v\u2081 = (d\u2081/d\u2082)\u00b2 = ' + fmt(vm.ratio * vm.ratio, 2) + '\u00d7  \u00b7  \u0394P = ' + fmt(vm.dP_kPa, 1) + ' kPa' +
      '</text>';

    svg.innerHTML =
      '<rect x="0" y="0" width="640" height="300" rx="6" fill="var(--ink-parchment)"/>' +
      '<text x="20" y="24" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--signal)">' +
        (en ? 'VENTURI TUBE & BERNOULLI MANOMETERS' : 'TEROWONGAN VENTURI & MANOMETER BERNOULLI') + '</text>' +
      '<text x="620" y="24" text-anchor="end" font-family="var(--font-mono)" font-size="10" fill="var(--chalk-mute)">Q = ' + fmt(vm.qLs, 1) + ' L/s</text>' +
      // Venturi pipe body
      '<path d="M 32 ' + top1 + ' L 190 ' + top1 + ' C 225 ' + top1 + ' 235 ' + top2 + ' 260 ' + top2 + ' L 380 ' + top2 + ' C 405 ' + top2 + ' 415 ' + top1 + ' 450 ' + top1 + ' L 608 ' + top1 +
        ' L 608 ' + bot1 + ' L 450 ' + bot1 + ' C 415 ' + bot1 + ' 405 ' + bot2 + ' 380 ' + bot2 + ' L 260 ' + bot2 + ' C 235 ' + bot2 + ' 225 ' + bot1 + ' 190 ' + bot1 + ' L 32 ' + bot1 + ' Z" ' +
        'fill="rgba(56,136,198,0.18)" stroke="var(--signal)" stroke-width="2.2"/>' +
      // Manometer Column 1 (Wide section)
      '<rect x="108" y="' + (colBase1 - colMax) + '" width="22" height="' + colMax + '" fill="var(--ink-raised)" stroke="var(--chalk)" stroke-width="1.5"/>' +
      '<rect x="109" y="' + topCol1.toFixed(1) + '" width="20" height="' + fill1.toFixed(1) + '" fill="rgba(46,114,168,0.52)"/>' +
      '<text x="100" y="' + Math.max(46, topCol1 + 4).toFixed(1) + '" text-anchor="end" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#2e72a8">P\u2081 = ' + fmt(p1, 0) + ' kPa</text>' +
      // Manometer Column 2 (Throat)
      '<rect x="309" y="' + (colBase2 - colMax) + '" width="22" height="' + colMax + '" fill="var(--ink-raised)" stroke="var(--chalk)" stroke-width="1.5"/>' +
      (fill2 > 0 ? '<rect x="310" y="' + topCol2.toFixed(1) + '" width="20" height="' + fill2.toFixed(1) + '" fill="rgba(185,56,44,0.52)"/>' : '') +
      '<text x="340" y="' + Math.max(46, Math.min(colBase2 - 8, topCol2 + 4)).toFixed(1) + '" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#b9382c">P\u2082 = ' + fmt(vm.p2, 1) + ' kPa</text>' +
      // Height diff dashed guide
      '<line x1="132" y1="' + topCol1.toFixed(1) + '" x2="306" y2="' + topCol1.toFixed(1) + '" stroke="var(--medal)" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      // Streamline particles
      dots +
      // Speed labels
      '<text x="119" y="' + (bot1 + 16) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--chalk)">d\u2081=' + d1 + 'cm \u00b7 v\u2081=' + fmt(v1, 1) + ' m/s</text>' +
      '<text x="320" y="' + (bot2 + 18) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#b9382c">d\u2082=' + d2 + 'cm \u00b7 v\u2082=' + fmt(vm.v2, 2) + ' m/s</text>' +
      cavNote;
  }

  function stepFlow(ts) {
    if (mode !== 'venturi' || flowPaused || REDUCE_MOTION) { rafId = null; return; }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    flowPhase = (flowPhase + dt * (0.14 + v1 * 0.11)) % 1;
    drawVentSVG(getVentMetrics());
    rafId = requestAnimationFrame(stepFlow);
  }

  function ensureFlowLoop() {
    if (mode === 'venturi' && !flowPaused && !REDUCE_MOTION && !rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(stepFlow);
    } else if ((mode !== 'venturi' || flowPaused) && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function render() {
    const en = isEn();
    tabArch.textContent = en ? '1. Archimedes Buoyancy Tank' : '1. Tangki Apung Archimedes';
    tabVent.textContent = en ? '2. Venturi & Bernoulli Tunnel' : '2. Terowongan Venturi & Bernoulli';
    tabArch.classList.toggle('active', mode === 'arch');
    tabVent.classList.toggle('active', mode === 'venturi');

    archWrap.hidden = mode !== 'arch';
    ventWrap.hidden = mode !== 'venturi';

    fluidBtns.forEach(fb => {
      fb.btn.textContent = en ? fb.fl.en : fb.fl.id;
      fb.btn.classList.toggle('active', fb.fl.key === fluidKey);
    });
    matBtns.forEach(mb => {
      mb.btn.textContent = en ? mb.m.en : mb.m.id;
      mb.btn.classList.toggle('active', Math.abs(rhoB - mb.m.rho) <= 10);
    });

    fRhoB.nameEl.textContent = en ? 'Object Density \u03c1_b' : 'Massa Jenis Benda \u03c1_b';
    fRhoB.valEl.textContent = rhoB + ' kg/m\u00b3';
    fVol.nameEl.textContent = en ? 'Object Volume V' : 'Volume Benda V';
    fVol.valEl.textContent = fmt(volL, 1) + ' L';

    fD1.nameEl.textContent = en ? 'Wide Diameter d\u2081' : 'Diameter Pipa Besar d\u2081';
    fD1.valEl.textContent = d1 + ' cm';
    fD2.nameEl.textContent = en ? 'Throat Diameter d\u2082' : 'Diameter Leher d\u2082';
    fD2.valEl.textContent = d2 + ' cm';
    fV1.nameEl.textContent = en ? 'Inlet Speed v\u2081' : 'Kelajuan Masuk v\u2081';
    fV1.valEl.textContent = fmt(v1, 1) + ' m/s';
    fP1.nameEl.textContent = en ? 'Inlet Pressure P\u2081' : 'Tekanan Masuk P\u2081';
    fP1.valEl.textContent = p1 + ' kPa';

    btnRatio2.textContent = en ? 'Preset: 2:1 Ratio (4\u00d7 Speed)' : 'Preset: Rasio 2:1 (4\u00d7 Cepat)';
    btnRatio3.textContent = en ? 'Preset: 3:1 Ratio (9\u00d7 Speed)' : 'Preset: Rasio 3:1 (9\u00d7 Cepat)';
    btnFlowPause.textContent = flowPaused
      ? (en ? '\u25b6 Resume Flow' : '\u25b6 Lanjutkan Aliran')
      : (en ? '\u23f8 Pause Flow' : '\u23f8 Jeda Aliran');

    const am = getArchMetrics();
    const vm = getVentMetrics();

    if (mode === 'arch') {
      drawArchSVG(am);
      stats.innerHTML =
        '<div class="w-stat"><span>' + (en ? 'Weight W = mg' : 'Berat W = mg') + '</span><strong>' + fmt(am.weight, 1) + ' N</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Upthrust F_A' : 'Gaya Apung F_A') + '</span><strong>' + fmt(am.upthrust, 1) + ' N</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Apparent Weight N' : 'Berat Semu / Normal') + '</span><strong>' + fmt(am.normal, 1) + ' N</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Submerged Fraction' : 'Bagian Tercelup') + '</span><strong>' + fmt(am.subFrac * 100, 1) + '%</strong></div>';
      note.innerHTML = en
        ? '<strong>Archimedes Insight:</strong> Change volume <code>V</code> while floating &mdash; both <code>W</code> and <code>F_A</code> scale together, yet the <strong>submerged percentage</strong> stays fixed at <code>\u03c1_b / \u03c1_f = ' + fmt(am.subFrac * 100, 1) + '%</code>! Try dropping Aluminum (<code>2700 kg/m\u00b3</code>) into Mercury (<code>13600 kg/m\u00b3</code>) to see solid metal float!'
        : '<strong>Intuisi Archimedes:</strong> Ubah volume <code>V</code> saat benda terapung &mdash; baik <code>W</code> maupun <code>F_A</code> ikut membesar, namun <strong>persentase tercelup</strong> tetap tepat <code>\u03c1_b / \u03c1_f = ' + fmt(am.subFrac * 100, 1) + '%</code>! Coba masukkan Aluminium (<code>2700 kg/m\u00b3</code>) ke dalam Raksa (<code>13600 kg/m\u00b3</code>) dan lihat logam padat mengapung!';
    } else {
      drawVentSVG(vm);
      stats.innerHTML =
        '<div class="w-stat"><span>' + (en ? 'Volume Flow Q' : 'Debit Aliran Q') + '</span><strong>' + fmt(vm.qLs, 1) + ' L/s</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Throat Speed v\u2082' : 'Kelajuan Leher v\u2082') + '</span><strong>' + fmt(vm.v2, 2) + ' m/s</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Throat Pressure P\u2082' : 'Tekanan Leher P\u2082') + '</span><strong>' + fmt(vm.p2, 1) + ' kPa</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Pressure Drop \u0394P' : 'Penurunan \u0394P') + '</span><strong>' + fmt(vm.dP_kPa, 1) + ' kPa</strong></div>';
      note.innerHTML = en
        ? '<strong>Bernoulli Energy Exchange:</strong> Narrowing <code>d\u2082</code> boosts throat speed quadratically (<code>v\u2082 = v\u2081(d\u2081/d\u2082)\u00b2</code>). That surge in kinetic energy density <code>\u00bd\u03c1v\u00b2</code> directly drains static pressure <code>P\u2082</code>, dropping the red manometer column by <code>\u0394h = ' + fmt(vm.dhM, 2) + ' m</code>!'
        : '<strong>Tukar Energi Bernoulli:</strong> Menyempitkan <code>d\u2082</code> menaikkan kelajuan secara kuadratis (<code>v\u2082 = v\u2081(d\u2081/d\u2082)\u00b2</code>). Lonjakan energi kinetik <code>\u00bd\u03c1v\u00b2</code> itu langsung menyedot tekanan statis <code>P\u2082</code> sehingga kolom manometer merah anjlok setara <code>\u0394h = ' + fmt(vm.dhM, 2) + ' m</code> air!';
    }

    ensureFlowLoop();

    missions.check({
      mode, fluidKey, rhoB, subPct: am.subFrac * 100,
      ratio: vm.ratio, v1
    });
  }

  tabArch.addEventListener('click', () => { mode = 'arch'; render(); });
  tabVent.addEventListener('click', () => { mode = 'venturi'; render(); });
  btnRatio2.addEventListener('click', () => {
    d1 = 12; d2 = 6; v1 = 1.5;
    fD1.inp.value = '12'; fD2.inp.value = '6'; fV1.inp.value = '1.5';
    render();
  });
  btnRatio3.addEventListener('click', () => {
    d1 = 12; d2 = 4; v1 = 1.2;
    fD1.inp.value = '12'; fD2.inp.value = '4'; fV1.inp.value = '1.2';
    render();
  });
  btnFlowPause.addEventListener('click', () => {
    flowPaused = !flowPaused;
    render();
  });

  const missions = createLabMissions(host, 'fluida', [
    {
      id: 'm1',
      idTxt: 'Misi 1 (Rahasia Gunung Es): Di Tab Archimedes dengan Air Laut (1025), pilih atau atur balok Es (\u03c1_b = 900\u2013930 kg/m\u00b3) hingga bagian tercelupnya 87%\u201392%!',
      en: 'Mission 1 (Iceberg Secret): In Archimedes Tab with Seawater (1025), set Ice (\u03c1_b = 900\u2013930 kg/m\u00b3) and verify 87%\u201392% sits underwater!',
      hintId: 'Pastikan cairan "Air Laut (1025)" aktif, lalu klik tombol preset material "Es (917)".',
      hintEn: 'Select "Seawater (1025)", then click the material preset "Ice (917)".',
      test: s => s.mode === 'arch' && s.fluidKey === 'sea' && s.rhoB >= 900 && s.rhoB <= 930 && s.subPct >= 87 && s.subPct <= 92
    },
    {
      id: 'm2',
      idTxt: 'Misi 2 (Logam Mengapung di Raksa): Di Tab Archimedes, ganti cairan ke Raksa (13600) dan uji logam berat (\u03c1_b \u2265 2000 kg/m\u00b3) \u2014 amati ia terapung tinggi!',
      en: 'Mission 2 (Metal Floating on Mercury): In Archimedes Tab, switch liquid to Mercury (13600) and test heavy metal (\u03c1_b \u2265 2000 kg/m\u00b3) \u2014 watch it float high!',
      hintId: 'Klik chip "Raksa (13600)" lalu klik preset "Aluminium (2700)" \u2014 kurang dari 20% volumenya yang tercelup!',
      hintEn: 'Click "Mercury (13600)" then "Aluminum (2700)" \u2014 less than 20% of the metal submerges!',
      test: s => s.mode === 'arch' && s.fluidKey === 'hg' && s.rhoB >= 2000
    },
    {
      id: 'm3',
      idTxt: 'Misi 3 (Efek Venturi 4\u00d7 Cepat): Pindah ke Tab Venturi, atur rasio diameter d\u2081/d\u2082 \u2265 2,0 dengan v\u2081 \u2265 1,0 m/s agar kelajuan leher melonjak minimal 4\u00d7 dan tekanan anjlok!',
      en: 'Mission 3 (4\u00d7 Venturi Speedup): Switch to Venturi Tab, set diameter ratio d\u2081/d\u2082 \u2265 2.0 with v\u2081 \u2265 1.0 m/s so throat speed jumps at least 4\u00d7 while pressure drops!',
      hintId: 'Klik tab "2. Terowongan Venturi & Bernoulli" lalu klik tombol "Preset: Rasio 2:1 (4\u00d7 Cepat)" (atau atur d\u2081 = 12 cm, d\u2082 = 6 cm).',
      hintEn: 'Open "2. Venturi & Bernoulli Tunnel" and click "Preset: 2:1 Ratio (4\u00d7 Speed)" (or set d\u2081 = 12 cm, d\u2082 = 6 cm).',
      test: s => s.mode === 'venturi' && s.ratio >= 1.98 && s.v1 >= 1.0
    }
  ]);

  render();
  window.addEventListener('ka:langchange', render);
}

/* ==========================================================================
   SIMULASI FISIKA 11 — Pembangkit EBT (Sankey) & Neraca Iklim Bumi
   (energi-iklim.html)
   Dual-mode interactive SVG lab:
   1. Clean Power & Sankey Designer: Solar PV, Wind Turbine (v^3 law), Hydro
      with live proportional Sankey energy flow, homes powered & CO2 avoided.
   2. Earth Radiative Balance & Greenhouse Effect: CO2 ppm, Albedo alpha, and
      Solar Constant S0 with 1-layer greenhouse Stefan-Boltzmann physics!
   ========================================================================== */
function initIklimLab() {
  const host = document.getElementById('widget-iklim');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const isEn = () => window.KA_getLang && window.KA_getLang() === 'en';
  const fmt = (v, d = 1) => {
    const s = Number(v).toFixed(d);
    return isEn() ? s : s.replace('.', ',');
  };

  const SIGMA = 5.67e-8;
  const PRE_IND_C = 14.09; // exact baseline at S0=1361, alpha=0.30, CO2=280 ppm

  // State
  let mode = 'ebt';     // 'ebt' | 'iklim'
  let src = 'solar';    // 'solar' | 'wind' | 'hydro'
  // Solar params
  let solA = 100, solI = 850, solEff = 20;
  // Wind params
  let wndR = 20, wndV = 8, wndEff = 38;
  // Hydro params
  let hydQ = 6, hydH = 45, hydEff = 85;
  // Climate params
  let co2 = 425;        // ppm
  let albedo = 0.30;    // 0.10..0.60
  let s0 = 1361;        // W/m^2

  mount.innerHTML = '';
  const body = elDiv('widget-body');
  mount.appendChild(body);

  // Mode tabs
  const tabs = elDiv('rot-tabs');
  const tabEbt = document.createElement('button');
  tabEbt.type = 'button'; tabEbt.className = 'rot-tab active';
  const tabIkl = document.createElement('button');
  tabIkl.type = 'button'; tabIkl.className = 'rot-tab';
  tabs.append(tabEbt, tabIkl);

  const svgWrap = elDiv('w-svg-wrap');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 640 300');
  svg.setAttribute('role', 'img');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.display = 'block';
  svgWrap.appendChild(svg);

  function makeRange(parent, min, max, step, val, onInput) {
    const g = elDiv('w-field');
    const lbl = document.createElement('label');
    const nameEl = elSpan('');
    const valEl = document.createElement('strong');
    lbl.append(nameEl, valEl);
    const inp = document.createElement('input');
    inp.type = 'range';
    inp.min = String(min);
    inp.max = String(max);
    inp.step = String(step);
    inp.value = String(val);
    inp.addEventListener('input', () => onInput(parseFloat(inp.value)));
    g.append(lbl, inp);
    parent.appendChild(g);
    return { g, nameEl, valEl, inp };
  }

  // --- Tab 1: EBT Controls ---
  const ebtWrap = elDiv('flu-ctrl-wrap');
  const srcRow = elDiv('chips');
  const SRC_ITEMS = [
    { key: 'solar', id: 'Panel Surya (PLTS)', en: 'Solar PV' },
    { key: 'wind',  id: 'Turbin Angin (PLTB)', en: 'Wind Turbine' },
    { key: 'hydro', id: 'Bendungan (PLTA)', en: 'Hydroelectric' }
  ];
  const srcBtns = SRC_ITEMS.map(item => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip' + (item.key === src ? ' active' : '');
    b.addEventListener('click', () => { src = item.key; render(); });
    srcRow.appendChild(b);
    return { item, btn: b };
  });

  const solCtrl = elDiv('w-controls');
  const fSolA   = makeRange(solCtrl, 10, 250, 5, solA, v => { solA = v; render(); });
  const fSolI   = makeRange(solCtrl, 200, 1000, 25, solI, v => { solI = v; render(); });
  const fSolEff = makeRange(solCtrl, 10, 30, 1, solEff, v => { solEff = v; render(); });

  const wndCtrl = elDiv('w-controls');
  wndCtrl.hidden = true;
  const fWndR   = makeRange(wndCtrl, 5, 45, 1, wndR, v => { wndR = v; render(); });
  const fWndV   = makeRange(wndCtrl, 3, 15, 0.5, wndV, v => { wndV = v; render(); });
  const fWndEff = makeRange(wndCtrl, 20, 55, 1, wndEff, v => { wndEff = v; render(); });

  const hydCtrl = elDiv('w-controls');
  hydCtrl.hidden = true;
  const fHydQ   = makeRange(hydCtrl, 1, 20, 0.5, hydQ, v => { hydQ = v; render(); });
  const fHydH   = makeRange(hydCtrl, 10, 100, 5, hydH, v => { hydH = v; render(); });
  const fHydEff = makeRange(hydCtrl, 60, 92, 1, hydEff, v => { hydEff = v; render(); });

  ebtWrap.append(srcRow, solCtrl, wndCtrl, hydCtrl);

  // --- Tab 2: Climate Controls ---
  const iklWrap = elDiv('flu-ctrl-wrap');
  iklWrap.hidden = true;
  const scenRow = elDiv('chips');
  const SCENS = [
    { co2: 0,   alb: 0.30, id: 'Tanpa Atmosfer (0 ppm)', en: 'No Atmosphere (0 ppm)' },
    { co2: 280, alb: 0.30, id: 'Pra-Industri (280 ppm)', en: 'Pre-Industrial (280 ppm)' },
    { co2: 425, alb: 0.30, id: 'Saat Ini (425 ppm)',     en: 'Today (425 ppm)' },
    { co2: 700, alb: 0.24, id: 'Emisi Tinggi + Es Cair', en: 'High CO₂ + Ice Melt' }
  ];
  const scenBtns = SCENS.map(sc => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.addEventListener('click', () => {
      co2 = sc.co2;
      albedo = sc.alb;
      fCo2.inp.value = String(co2);
      fAlb.inp.value = String(albedo);
      render();
    });
    scenRow.appendChild(b);
    return { sc, btn: b };
  });

  const iklCtrl = elDiv('w-controls');
  const fCo2 = makeRange(iklCtrl, 0, 800, 5, co2, v => { co2 = v; render(); });
  const fAlb = makeRange(iklCtrl, 0.10, 0.60, 0.01, albedo, v => { albedo = v; render(); });
  const fS0  = makeRange(iklCtrl, 1250, 1450, 5, s0, v => { s0 = v; render(); });
  iklWrap.append(scenRow, iklCtrl);

  const stats = elDiv('w-stats');
  const note = elDiv('w-note');

  body.append(tabs, svgWrap, ebtWrap, iklWrap, stats, note);

  function calcEbt() {
    let pInW = 0, eff = 0.2, capFactor = 0.22;
    if (src === 'solar') {
      pInW = solI * solA;
      eff = solEff / 100;
      capFactor = 0.22; // ~5.3 peak sun hours/day
    } else if (src === 'wind') {
      const area = Math.PI * wndR * wndR;
      pInW = 0.5 * 1.225 * area * Math.pow(wndV, 3);
      eff = wndEff / 100;
      capFactor = 0.35;
    } else {
      pInW = 1000 * hydQ * 10 * hydH;
      eff = hydEff / 100;
      capFactor = 0.65;
    }
    const pOutW = pInW * eff;
    const pLossW = pInW - pOutW;
    const pInKW = pInW / 1000;
    const pOutKW = pOutW / 1000;
    const pLossKW = pLossW / 1000;
    const homes = Math.round(pOutKW / 1.3);
    const kwhYear = pOutKW * 8760 * capFactor;
    const co2Tons = (kwhYear * 0.90) / 1000;
    return { pInKW, pOutKW, pLossKW, effPct: eff * 100, homes, co2Tons };
  }

  function calcClimate() {
    const fIn = ((1 - albedo) * s0) / 4; // W/m^2 absorbed
    const tBareK = Math.pow(fIn / SIGMA, 0.25);
    let fTrap = 0;
    if (co2 > 0) {
      fTrap = Math.max(0, Math.min(0.94, 0.766 + 0.056 * Math.log(Math.max(10, co2) / 280)));
    }
    const tSurfK = Math.pow(fIn / (SIGMA * (1 - fTrap / 2)), 0.25);
    const tSurfC = tSurfK - 273.15;
    const tBareC = tBareK - 273.15;
    const anomalyC = tSurfC - PRE_IND_C;
    const backIR = 0.5 * fTrap * SIGMA * Math.pow(tSurfK, 4);
    return { fIn, tSurfK, tSurfC, tBareC, anomalyC, fTrap, backIR };
  }

  function drawEbtSVG(em) {
    const en = isEn();
    const totalH = 92;
    const outH = Math.max(10, totalH * (em.effPct / 100));
    const lossH = totalH - outH;
    const y0 = 96;

    // Left-side power plant illustration
    let plantG = '';
    if (src === 'solar') {
      plantG =
        '<circle cx="72" cy="74" r="18" fill="rgba(214,154,46,0.35)" stroke="#b87e1b" stroke-width="2"/>' +
        '<line x1="94" y1="88" x2="122" y2="118" stroke="#d4931d" stroke-width="2" stroke-dasharray="4 2"/>' +
        '<polygon points="62,174 168,144 196,178 90,208" fill="rgba(46,114,168,0.32)" stroke="#2e72a8" stroke-width="2"/>' +
        '<line x1="115" y1="159" x2="143" y2="193" stroke="#2e72a8" stroke-width="1"/>' +
        '<line x1="76" y1="191" x2="182" y2="161" stroke="#2e72a8" stroke-width="1"/>' +
        '<line x1="128" y1="198" x2="128" y2="238" stroke="var(--chalk)" stroke-width="3"/>' +
        '<line x1="98" y1="238" x2="158" y2="238" stroke="var(--chalk)" stroke-width="2.5"/>' +
        '<text x="128" y="258" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--chalk-mute)">A = ' + solA + ' m\u00b2 \u00b7 I = ' + solI + ' W/m\u00b2</text>';
    } else if (src === 'wind') {
      const rPx = Math.min(54, 24 + wndR * 0.65);
      const cx = 128, cy = 124;
      plantG =
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="238" stroke="var(--chalk)" stroke-width="4.5"/>' +
        '<line x1="96" y1="238" x2="160" y2="238" stroke="var(--chalk)" stroke-width="2.5"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + rPx.toFixed(1) + '" fill="rgba(46,114,168,0.08)" stroke="var(--ink-line)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + (cy - rPx).toFixed(1) + '" stroke="var(--signal)" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + rPx * 0.866).toFixed(1) + '" y2="' + (cy + rPx * 0.5).toFixed(1) + '" stroke="var(--signal)" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx - rPx * 0.866).toFixed(1) + '" y2="' + (cy + rPx * 0.5).toFixed(1) + '" stroke="var(--signal)" stroke-width="3.6" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="var(--chalk)"/>' +
        '<text x="128" y="258" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--chalk-mute)">R = ' + wndR + ' m \u00b7 v = ' + fmt(wndV, 1) + ' m/s</text>';
    } else {
      plantG =
        '<rect x="44" y="96" width="76" height="128" fill="rgba(46,114,168,0.28)" stroke="#2e72a8" stroke-width="1.8"/>' +
        '<polygon points="120,90 144,90 162,224 120,224" fill="var(--chalk-dim)" stroke="var(--chalk)" stroke-width="1.5"/>' +
        '<path d="M 120 184 L 182 214" stroke="#2e72a8" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="184" cy="214" r="14" fill="rgba(44,122,75,0.28)" stroke="#2c7a4b" stroke-width="2"/>' +
        '<text x="184" y="217.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" font-weight="700" fill="#2c7a4b">G</text>' +
        '<text x="122" y="258" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--chalk-mute)">Q = ' + fmt(hydQ, 1) + ' m\u00b3/s \u00b7 h = ' + hydH + ' m</text>';
    }

    const fmtP = kw => kw >= 1000 ? fmt(kw / 1000, 2) + ' MW' : fmt(kw, 1) + ' kW';

    svg.innerHTML =
      '<rect x="0" y="0" width="640" height="300" rx="6" fill="var(--ink-parchment)"/>' +
      '<text x="20" y="26" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--signal)">' +
        (en ? 'CLEAN POWER PLANT & LIVE SANKEY DIAGRAM' : 'PEMBANGKIT EBT & DIAGRAM SANKEY LIVE') + '</text>' +
      '<text x="620" y="26" text-anchor="end" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="#2c7a4b">\u03b7 = ' + fmt(em.effPct, 0) + '%</text>' +
      // Left plant card
      '<rect x="20" y="42" width="216" height="236" rx="5" fill="var(--ink-raised)" stroke="var(--ink-line)" stroke-width="1"/>' +
      plantG +
      // Right Sankey Panel
      '<rect x="248" y="42" width="372" height="236" rx="5" fill="var(--ink-raised)" stroke="var(--ink-line)" stroke-width="1"/>' +
      '<text x="264" y="64" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--chalk-mute)">' +
        (en ? 'PROPORTIONAL ENERGY FLOW (SANKEY)' : 'ALIRAN ENERGI PROPORSIONAL (SANKEY)') + '</text>' +
      // Input bar
      '<rect x="266" y="' + y0 + '" width="88" height="' + totalH + '" fill="rgba(116,83,45,0.24)" stroke="var(--signal)" stroke-width="1.5"/>' +
      '<text x="310" y="' + (y0 + totalH / 2 - 4) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--chalk)">P_in</text>' +
      '<text x="310" y="' + (y0 + totalH / 2 + 12) + '" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="var(--signal)">' + fmtP(em.pInKW) + '</text>' +
      // Useful electricity branch (straight right)
      '<path d="M 354 ' + y0 + ' L 478 ' + y0 + ' L 478 ' + (y0 - 6) + ' L 496 ' + (y0 + outH / 2) + ' L 478 ' + (y0 + outH + 6) + ' L 478 ' + (y0 + outH) + ' L 354 ' + (y0 + outH) + ' Z" fill="rgba(44,122,75,0.44)" stroke="#2c7a4b" stroke-width="1.3"/>' +
      '<text x="504" y="' + (y0 + outH / 2 - 3) + '" font-family="var(--font-mono)" font-size="10" font-weight="700" fill="#2c7a4b">' + fmtP(em.pOutKW) + '</text>' +
      '<text x="504" y="' + (y0 + outH / 2 + 11) + '" font-family="var(--font-mono)" font-size="8.8" fill="var(--chalk-mute)">' + (en ? 'Useful (' : 'Listrik (') + fmt(em.effPct, 0) + '%)</text>' +
      // Wasted heat branch (curving down)
      '<path d="M 354 ' + (y0 + outH) + ' L 392 ' + (y0 + outH) + ' C 422 ' + (y0 + outH) + ' 432 ' + (y0 + totalH + 22) + ' 454 ' + (y0 + totalH + 38) + ' L 454 ' + (y0 + totalH + 38 + Math.min(24, lossH * 0.45)) + ' L 414 ' + (y0 + totalH + 38 + Math.min(24, lossH * 0.45)) + ' C 398 ' + (y0 + totalH + 14) + ' 388 ' + (y0 + totalH) + ' 354 ' + (y0 + totalH) + ' Z" fill="rgba(185,56,44,0.34)" stroke="#b9382c" stroke-width="1.2"/>' +
      '<text x="464" y="' + (y0 + totalH + 46) + '" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="#b9382c">' + fmtP(em.pLossKW) + ' ' + (en ? 'Wasted' : 'Terbuang') + '</text>' +
      '<text x="464" y="' + (y0 + totalH + 60) + '" font-family="var(--font-mono)" font-size="8.8" fill="var(--chalk-mute)">(' + fmt(100 - em.effPct, 0) + '% ' + (en ? 'heat / losses' : 'kalor / gesekan') + ')</text>';
  }

  function drawClimateSVG(cm) {
    const en = isEn();
    const ghAlpha = co2 === 0 ? 0.04 : Math.min(0.46, 0.10 + (co2 / 800) * 0.36);
    const iceW = Math.max(16, Math.min(210, albedo * 320));
    let tempCol = '#2c7a4b';
    if (cm.tSurfC < 0) tempCol = '#2e72a8';
    else if (cm.anomalyC >= 2.0) tempCol = '#b9382c';
    else if (cm.anomalyC >= 1.2) tempCol = '#b87616';

    const backArrows = co2 > 0
      ? '<path d="M 412 198 Q 402 152 412 110" stroke="#b9382c" stroke-width="2.6" fill="none"/>' +
        '<polygon points="412,104 407,114 417,114" fill="#b9382c"/>' +
        '<path d="M 448 106 Q 460 152 450 194" stroke="#c85328" stroke-width="' + (1.6 + cm.fTrap * 2.4).toFixed(1) + '" fill="none"/>' +
        '<polygon points="449,200 444,190 455,191" fill="#c85328"/>' +
        '<text x="468" y="148" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="#c85328">' + (en ? 'Back IR: ' : 'IR Balik: ') + fmt(cm.backIR, 0) + ' W/m\u00b2</text>' +
        '<text x="468" y="163" font-family="var(--font-mono)" font-size="8.8" fill="var(--chalk-mute)">CO\u2082 = ' + co2 + ' ppm</text>'
      : '<path d="M 412 198 Q 402 120 412 48" stroke="#b9382c" stroke-width="2.4" fill="none"/>' +
        '<polygon points="412,42 407,52 417,52" fill="#b9382c"/>' +
        '<text x="426" y="138" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="#2e72a8">' + (en ? 'ALL IR escapes directly!' : 'Semua IR lolos ke angkasa!') + '</text>' +
        '<text x="426" y="153" font-family="var(--font-mono)" font-size="8.8" fill="var(--chalk-mute)">' + (en ? 'No GHG trapping (f = 0)' : 'Tanpa selimut GRK (f = 0)') + '</text>';

    const statusTag = cm.tSurfC < 0
      ? (en ? 'SNOWBALL EARTH (FROZEN)' : 'BUMI MEMBEKU (TANPA GRK)')
      : cm.anomalyC >= 2.0
        ? (en ? 'SEVERE WARMING (\u2265 +2.0 \u00b0C)' : 'PEMANASAN TINGGI (\u2265 +2,0 \u00b0C)')
        : (en ? 'HABITABLE CLIMATE' : 'IKLIM LAYAK HUNI');

    svg.innerHTML =
      '<rect x="0" y="0" width="640" height="300" rx="6" fill="var(--ink-parchment)"/>' +
      '<text x="20" y="24" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="' + tempCol + '">' + statusTag + '</text>' +
      '<text x="620" y="24" text-anchor="end" font-family="var(--font-mono)" font-size="11" font-weight="700" fill="' + tempCol + '">T = ' + (cm.tSurfC >= 0 ? '+' : '') + fmt(cm.tSurfC, 1) + ' \u00b0C (' + fmt(cm.tSurfK, 1) + ' K)</text>' +
      // Atmospheric GHG Layer
      '<rect x="20" y="66" width="600" height="44" rx="4" fill="rgba(185,118,44,' + ghAlpha.toFixed(2) + ')" stroke="var(--medal)" stroke-width="1.2" stroke-dasharray="5 3"/>' +
      '<text x="608" y="84" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="var(--medal)">' + (en ? 'ATMOSPHERE · CO\u2082 = ' : 'ATMOSFER · CO\u2082 = ') + co2 + ' ppm</text>' +
      '<text x="608" y="99" text-anchor="end" font-family="var(--font-mono)" font-size="8.8" fill="var(--chalk-mute)">' + (en ? 'IR trapping f = ' : 'Serapan IR f = ') + fmt(cm.fTrap * 100, 1) + '%</text>' +
      // Earth Surface + Dynamic Polar Ice Cap (proportional to albedo!)
      '<rect x="20" y="202" width="600" height="74" rx="4" fill="rgba(34,102,138,0.28)" stroke="#235c7c" stroke-width="1.5"/>' +
      '<rect x="21" y="203" width="' + iceW.toFixed(1) + '" height="30" rx="3" fill="#edf4f8" stroke="#9ab6c7" stroke-width="1"/>' +
      '<text x="' + (21 + iceW / 2).toFixed(1) + '" y="221" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" font-weight="700" fill="#2e5670">' + (en ? 'ICE' : 'ES') + ' (\u03b1=' + fmt(albedo, 2) + ')</text>' +
      '<text x="360" y="254" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" font-weight="700" fill="var(--chalk)">' +
        (en ? 'EARTH SURFACE · Anomaly vs 1850: ' : 'PERMUKAAN BUMI · Anomali vs 1850: ') + (cm.anomalyC >= 0 ? '+' : '') + fmt(cm.anomalyC, 2) + ' \u00b0C' +
      '</text>' +
      // Incoming Solar Short-wave
      '<line x1="122" y1="36" x2="164" y2="196" stroke="#d4931d" stroke-width="3.2"/>' +
      '<polygon points="166,202 157,192 167,189" fill="#d4931d"/>' +
      '<text x="20" y="52" font-family="var(--font-mono)" font-size="9.2" font-weight="700" fill="#a86f0b">S\u2080/4 = ' + fmt(s0 / 4, 0) + ' W/m\u00b2</text>' +
      // Reflected Albedo Ray
      '<line x1="146" y1="132" x2="212" y2="44" stroke="#2e72a8" stroke-width="' + (1.2 + albedo * 4.5).toFixed(1) + '" stroke-dasharray="4 2"/>' +
      '<polygon points="215,39 205,45 213,51" fill="#2e72a8"/>' +
      '<text x="222" y="52" font-family="var(--font-mono)" font-size="9.2" font-weight="700" fill="#2e72a8">' + (en ? 'Reflected: ' : 'Pantul: ') + fmt(albedo * (s0 / 4), 0) + ' W/m\u00b2</text>' +
      // Absorbed Flux Tag
      '<text x="176" y="190" font-family="var(--font-mono)" font-size="9.5" font-weight="700" fill="#2c7a4b">' + (en ? 'Absorbed: ' : 'Diserap: ') + fmt(cm.fIn, 0) + ' W/m\u00b2</text>' +
      backArrows;
  }

  function render() {
    const en = isEn();
    tabEbt.textContent = en ? '1. Clean Power & Sankey Diagram' : '1. Pembangkit EBT & Diagram Sankey';
    tabIkl.textContent = en ? '2. Earth Radiative Balance (CO\u2082 & Albedo)' : '2. Neraca Radiasi Bumi (CO\u2082 & Albedo)';
    tabEbt.classList.toggle('active', mode === 'ebt');
    tabIkl.classList.toggle('active', mode === 'iklim');

    ebtWrap.hidden = mode !== 'ebt';
    iklWrap.hidden = mode !== 'iklim';

    srcBtns.forEach(sb => {
      sb.btn.textContent = en ? sb.item.en : sb.item.id;
      sb.btn.classList.toggle('active', sb.item.key === src);
    });
    solCtrl.hidden = src !== 'solar';
    wndCtrl.hidden = src !== 'wind';
    hydCtrl.hidden = src !== 'hydro';

    fSolA.nameEl.textContent = en ? 'Panel Area A' : 'Luas Panel A';
    fSolA.valEl.textContent = solA + ' m\u00b2';
    fSolI.nameEl.textContent = en ? 'Sunlight Intensity I' : 'Intensitas Surya I';
    fSolI.valEl.textContent = solI + ' W/m\u00b2';
    fSolEff.nameEl.textContent = en ? 'PV Efficiency \u03b7' : 'Efisiensi Panel \u03b7';
    fSolEff.valEl.textContent = solEff + '%';

    fWndR.nameEl.textContent = en ? 'Blade Radius R' : 'Jari-jari Baling R';
    fWndR.valEl.textContent = wndR + ' m';
    fWndV.nameEl.textContent = en ? 'Wind Speed v' : 'Kelajuan Angin v';
    fWndV.valEl.textContent = fmt(wndV, 1) + ' m/s';
    fWndEff.nameEl.textContent = en ? 'Turbine Efficiency \u03b7' : 'Efisiensi Turbin \u03b7';
    fWndEff.valEl.textContent = wndEff + '%';

    fHydQ.nameEl.textContent = en ? 'Flow Rate Q' : 'Debit Air Q';
    fHydQ.valEl.textContent = fmt(hydQ, 1) + ' m\u00b3/s';
    fHydH.nameEl.textContent = en ? 'Drop Height h' : 'Tinggi Jatuh h';
    fHydH.valEl.textContent = hydH + ' m';
    fHydEff.nameEl.textContent = en ? 'Hydro Efficiency \u03b7' : 'Efisiensi PLTA \u03b7';
    fHydEff.valEl.textContent = hydEff + '%';

    scenBtns.forEach(sb => {
      sb.btn.textContent = en ? sb.sc.en : sb.sc.id;
      sb.btn.classList.toggle('active', co2 === sb.sc.co2 && Math.abs(albedo - sb.sc.alb) < 0.01);
    });
    fCo2.nameEl.textContent = en ? 'Atmospheric CO\u2082' : 'Konsentrasi CO\u2082';
    fCo2.valEl.textContent = co2 + ' ppm';
    fAlb.nameEl.textContent = en ? 'Surface Albedo \u03b1' : 'Albedo Permukaan \u03b1';
    fAlb.valEl.textContent = fmt(albedo, 2);
    fS0.nameEl.textContent = en ? 'Solar Constant S\u2080' : 'Konstanta Surya S\u2080';
    fS0.valEl.textContent = s0 + ' W/m\u00b2';

    const em = calcEbt();
    const cm = calcClimate();
    const fmtP = kw => kw >= 1000 ? fmt(kw / 1000, 2) + ' MW' : fmt(kw, 1) + ' kW';

    if (mode === 'ebt') {
      drawEbtSVG(em);
      stats.innerHTML =
        '<div class="w-stat"><span>' + (en ? 'Input Power P_in' : 'Daya Masukan P_in') + '</span><strong>' + fmtP(em.pInKW) + '</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Clean Output P_out' : 'Daya Listrik P_out') + '</span><strong>' + fmtP(em.pOutKW) + '</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Homes Powered' : 'Rumah Terlayani') + '</span><strong>' + em.homes.toLocaleString() + '</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'CO\u2082 Avoided / Yr' : 'CO\u2082 Dihemat / Thn') + '</span><strong>' + fmt(em.co2Tons, 0) + ' t</strong></div>';
      note.innerHTML = en
        ? '<strong>Clean Energy Insight:</strong> Switch to <em>Wind Turbine</em> and double wind speed <code>v</code> from <code>5</code> to <code>10 m/s</code> &mdash; watch electrical power jump <strong>8\u00d7</strong> (<code>P \u221d v\u00b3</code>)! Compare its Sankey arrow width against Hydroelectric (<code>85%</code>) and Solar PV (<code>20%</code>).'
        : '<strong>Intuisi Energi Bersih:</strong> Coba pindah ke <em>Turbin Angin</em> lalu gandakan kelajuan angin <code>v</code> dari <code>5</code> ke <code>10 m/s</code> &mdash; lihat daya listrik melonjak tepat <strong>8\u00d7 lipat</strong> (<code>P \u221d v\u00b3</code>)! Bandingkan pula lebar panah Sankey-nya dengan PLTA (<code>85%</code>) dan Panel Surya (<code>20%</code>).';
    } else {
      drawClimateSVG(cm);
      stats.innerHTML =
        '<div class="w-stat"><span>' + (en ? 'Absorbed Solar' : 'Fluks Surya Diserap') + '</span><strong>' + fmt(cm.fIn, 1) + ' W/m\u00b2</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Surface Temp T' : 'Suhu Permukaan T') + '</span><strong>' + (cm.tSurfC >= 0 ? '+' : '') + fmt(cm.tSurfC, 1) + ' \u00b0C</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Anomaly vs 1850' : 'Anomali vs 1850') + '</span><strong>' + (cm.anomalyC >= 0 ? '+' : '') + fmt(cm.anomalyC, 2) + ' \u00b0C</strong></div>' +
        '<div class="w-stat"><span>' + (en ? 'Downward Back-IR' : 'Radiasi Balik IR') + '</span><strong>' + fmt(cm.backIR, 0) + ' W/m\u00b2</strong></div>';
      note.innerHTML = en
        ? '<strong>Climate Physics Model:</strong> Without greenhouse gases (<code>CO\u2082 = 0 ppm</code>), Stefan\u2013Boltzmann equilibrium sits at <code>' + fmt(cm.tBareC, 1) + ' \u00b0C</code>! Raising CO\u2082 traps more outgoing IR, and if polar ice melts (lowering albedo <code>\u03b1</code> from <code>0.30</code> toward <code>0.22</code>), warming accelerates sharply!'
        : '<strong>Model Fisika Iklim:</strong> Tanpa gas rumah kaca (<code>CO\u2082 = 0 ppm</code>), kesetimbangan Stefan\u2013Boltzmann membuat Bumi beku di <code>' + fmt(cm.tBareC, 1) + ' \u00b0C</code>! Naiknya CO\u2082 menjebak lebih banyak IR, dan jika es kutub mencair (albedo <code>\u03b1</code> turun dari <code>0,30</code> ke <code>0,22</code>), pemanasan melesat jauh lebih cepat!';
    }

    missions.check({
      mode, src, wndV, wndR, pOutKW: em.pOutKW,
      co2, albedo, tSurfC: cm.tSurfC, anomalyC: cm.anomalyC
    });
  }

  tabEbt.addEventListener('click', () => { mode = 'ebt'; render(); });
  tabIkl.addEventListener('click', () => { mode = 'iklim'; render(); });

  const missions = createLabMissions(host, 'iklim', [
    {
      id: 'm1',
      idTxt: 'Misi 1 (Hukum Pangkat Tiga Angin): Di Tab 1 pilih Turbin Angin, atur R \u2265 25 m dan v \u2265 10 m/s hingga daya listrik P_out \u2265 400 kW!',
      en: 'Mission 1 (Cubic Wind Power): In Tab 1 select Wind Turbine, set R \u2265 25 m and v \u2265 10 m/s until electrical power P_out \u2265 400 kW!',
      hintId: 'Klik chip "Turbin Angin (PLTB)", lalu geser Jari-jari R \u2265 25 m dan Kelajuan Angin v \u2265 10 m/s.',
      hintEn: 'Click "Wind Turbine", then slide Radius R \u2265 25 m and Wind Speed v \u2265 10 m/s.',
      test: s => s.mode === 'ebt' && s.src === 'wind' && s.wndR >= 25 && s.wndV >= 10 && s.pOutKW >= 400
    },
    {
      id: 'm2',
      idTxt: 'Misi 2 (Bumi Tanpa Atmosfer): Pindah ke Tab 2 (Neraca Radiasi), turunkan CO\u2082 ke 0 ppm (\u03b1 = 0,30) dan saksikan Bumi membeku di bawah \u221215 \u00b0C!',
      en: 'Mission 2 (Airless Frozen Earth): Switch to Tab 2 (Radiative Balance), drop CO\u2082 to 0 ppm (\u03b1 = 0.30) and watch Earth freeze below \u221215 \u00b0C!',
      hintId: 'Buka tab "2. Neraca Radiasi Bumi" lalu klik preset "Tanpa Atmosfer (0 ppm)".',
      hintEn: 'Open "2. Earth Radiative Balance" and click "No Atmosphere (0 ppm)".',
      test: s => s.mode === 'iklim' && s.co2 === 0 && s.tSurfC < -15
    },
    {
      id: 'm3',
      idTxt: 'Misi 3 (Umpan Balik Es\u2013Albedo): Di Tab 2 dengan CO\u2082 \u2265 425 ppm, turunkan albedo \u03b1 \u2264 0,24 (simulasi es mencair) hingga pemanasan melampaui \u0394T \u2265 +3,0 \u00b0C!',
      en: 'Mission 3 (Ice\u2013Albedo Feedback): In Tab 2 with CO\u2082 \u2265 425 ppm, lower albedo \u03b1 \u2264 0.24 (melting ice) until warming exceeds \u0394T \u2265 +3.0 \u00b0C!',
      hintId: 'Di Tab 2, klik preset "Emisi Tinggi + Es Cair" (atau atur CO\u2082 \u2265 425 ppm dan geser Albedo \u03b1 \u2264 0,24).',
      hintEn: 'In Tab 2, click "High CO\u2082 + Ice Melt" (or set CO\u2082 \u2265 425 ppm and slide Albedo \u03b1 \u2264 0.24).',
      test: s => s.mode === 'iklim' && s.co2 >= 425 && s.albedo <= 0.24 && s.anomalyC >= 3.0
    }
  ]);

  render();
  window.addEventListener('ka:langchange', render);
}