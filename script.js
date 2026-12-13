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
  initScrollReveal();
  initCountUp();
  initScrollSpy();
  initYouTubeLite();
  initChecklist();
  initUnitCircle();
  initParabola();
  initGeoAngle();
  initLimitLab();
  initMatrixLab();
  initVectorLab();
  initDataLab();
  initAsimtotLab();
  initTurunanLab();
  initHornerLab();
  initCircleLab();
  initVolumeLab();
  initRegionLab();
  initTransformLab();
  initModelLab();
  initGerakLurus();
  initGedanken();
  initParabolaFisika();
  initDimensiLab();
  initVektorFisika();
  initBidangMiring();
  initOlimpiadePlanner();
  initGradeFilter();
  initExam();
  initKemajuan();
  initTema();
  initGlosarium();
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
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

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

/* ==========================================================================
   SIMULASI 1 — Lingkaran Satuan Interaktif (trigonometri.html)
   ========================================================================== */
function initUnitCircle() {
  const host = document.getElementById('widget-lingkaran');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, C = 170, R = 118;

  /* --- Bangun SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    class: 'uc-svg',
    role: 'img',
    'aria-label': 'Lingkaran satuan interaktif: seret titik untuk mengubah sudut'
  });

  svgEl('line', { x1: 14, y1: C, x2: SIZE - 14, y2: C, class: 'uc-axis' }, svg);
  svgEl('line', { x1: C, y1: 14, x2: C, y2: SIZE - 14, class: 'uc-axis' }, svg);
  [[C + R, C, '1', C + R - 4, C + 18], [C - R, C, '\u22121', C - R - 10, C + 18],
   [C, C - R, '1', C + 8, C - R + 4], [C, C + R, '\u22121', C + 8, C + R + 4]].forEach(t => {
    const vertical = t[0] === C;
    svgEl('line', vertical
      ? { x1: C - 4, y1: t[1], x2: C + 4, y2: t[1], class: 'uc-tick' }
      : { x1: t[0], y1: C - 4, x2: t[0], y2: C + 4, class: 'uc-tick' }, svg);
    const lbl = svgEl('text', { x: t[3], y: t[4], class: 'w-lbl' }, svg);
    lbl.textContent = t[2];
  });

  svgEl('circle', { cx: C, cy: C, r: R, class: 'uc-circ' }, svg);
  const arc = svgEl('path', { d: '', class: 'uc-arc' }, svg);
  const cosLine = svgEl('line', { x1: C, y1: C, x2: C, y2: C, class: 'uc-cos' }, svg);
  const sinLine = svgEl('line', { x1: C, y1: C, x2: C, y2: C, class: 'uc-sin' }, svg);
  const radLine = svgEl('line', { x1: C, y1: C, x2: C, y2: C, class: 'uc-rad' }, svg);
  const twin = svgEl('circle', { cx: C, cy: C, r: 6, class: 'uc-twin' }, svg);
  const point = svgEl('circle', { cx: C, cy: C, r: 6, class: 'uc-pt' }, svg);

  /* --- Bangun kontrol --- */
  const controls = elDiv('widget-controls');
  const row = elDiv('ctrl-row');
  const lab = document.createElement('label');
  lab.textContent = 'Sudut \u03b8';
  lab.setAttribute('for', 'uc-slider');
  const out = document.createElement('output');
  row.appendChild(lab); row.appendChild(out);
  controls.appendChild(row);

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0'; slider.max = '360'; slider.step = '1'; slider.value = '45';
  slider.id = 'uc-slider';
  slider.setAttribute('aria-label', 'Sudut theta dalam derajat');
  controls.appendChild(slider);

  const chips = elDiv('chips');
  [0, 30, 45, 60, 90, 120, 135, 150, 180, 270].forEach(d => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.dataset.deg = String(d);
    b.textContent = d + '\u00b0';
    b.addEventListener('click', () => { slider.value = String(d); render(d); });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  const readout = elDiv('readout',
    '<div><span>\u03b8 (derajat)</span><b data-r="deg"></b></div>' +
    '<div><span>Radian</span><b data-r="rad"></b></div>' +
    '<div><span>sin \u03b8</span><b data-r="sin"></b></div>' +
    '<div><span>cos \u03b8</span><b data-r="cos"></b></div>' +
    '<div><span>tan \u03b8</span><b data-r="tan"></b></div>' +
    '<div><span>Kuadran</span><b data-r="quad"></b></div>' +
    '<div><span>Sudut ber-sin sama</span><b data-r="twinsin"></b></div>' +
    '<div><span>Sudut ber-cos sama</span><b data-r="twincos"></b></div>');
  controls.appendChild(readout);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--tier-mudah)"></i>sin \u03b8</span>' +
    '<span><i class="dot" style="background:var(--signal)"></i>cos \u03b8</span>' +
    '<span><i class="dot" style="background:var(--medal)"></i>sudut \u03b8</span>');
  controls.appendChild(legend);

  const note = elDiv('w-note');
  note.textContent = 'Geser slider, klik sudut istimewa, atau seret langsung titik emas di lingkaran. Nilai sudut istimewa ditampilkan dalam bentuk eksak.';
  controls.appendChild(note);

  const body = elDiv('widget-body');
  const canvas = elDiv('widget-canvas');
  canvas.appendChild(svg);
  body.appendChild(canvas);
  body.appendChild(controls);
  mount.innerHTML = '';
  mount.appendChild(body);

  const q = sel => readout.querySelector(sel);

  /* --- Nilai eksak sudut istimewa --- */
  function exactTrig(deg) {
    const d = ((Math.round(deg) % 360) + 360) % 360;
    if (d % 30 !== 0 && d % 45 !== 0) return null;
    let ref;
    if (d <= 90) ref = d;
    else if (d <= 180) ref = 180 - d;
    else if (d <= 270) ref = d - 180;
    else ref = 360 - d;
    const base = {
      0: ['0', '1', '0'],
      30: ['1/2', '\u221a3/2', '\u221a3/3'],
      45: ['\u221a2/2', '\u221a2/2', '1'],
      60: ['\u221a3/2', '1/2', '\u221a3'],
      90: ['1', '0', '']
    }[ref];
    if (!base) return null;
    const sinPos = d > 0 && d < 180;
    const cosPos = d < 90 || d > 270;
    const sign = (str, pos) => (str === '0' ? '0' : (pos ? '' : '\u2212') + str);
    const s = sign(base[0], sinPos);
    const c = sign(base[1], cosPos);
    let t;
    if (ref === 90) t = 'tak terdefinisi';
    else if (base[2] === '0') t = '0';
    else t = (sinPos === cosPos ? '' : '\u2212') + base[2];
    return { s: s, c: c, t: t };
  }

  function radLabel(deg) {
    const raw = Math.round(deg);
    if (raw === 360) return '2\u03c0';
    const d = ((raw % 360) + 360) % 360;
    if (d === 0) return '0';
    if (d % 15 === 0) {
      const g = (a, b) => (b ? g(b, a % b) : a);
      const k = g(d, 180);
      const n = d / k, m = 180 / k;
      const num = n === 1 ? '\u03c0' : n + '\u03c0';
      return m === 1 ? num : num + '/' + m;
    }
    return (d * Math.PI / 180).toFixed(2) + ' rad';
  }

  function quadLabel(deg) {
    const d = ((Math.round(deg) % 360) + 360) % 360;
    if (d % 90 === 0) return 'Pada sumbu';
    if (d < 90) return 'I \u2014 semua positif';
    if (d < 180) return 'II \u2014 sin positif';
    if (d < 270) return 'III \u2014 tan positif';
    return 'IV \u2014 cos positif';
  }

  function arcPath(deg) {
    if (deg < 1 || deg >= 360) return '';
    const r0 = 28;
    const a = deg * Math.PI / 180;
    const ex = C + r0 * Math.cos(a);
    const ey = C - r0 * Math.sin(a);
    const large = deg > 180 ? 1 : 0;
    return 'M ' + (C + r0) + ' ' + C +
      ' A ' + r0 + ' ' + r0 + ' 0 ' + large + ' 0 ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
  }

  /* --- Render --- */
  function render(deg) {
    deg = Math.max(0, Math.min(360, Math.round(deg)));
    const rad = deg * Math.PI / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const px = C + R * cos;
    const py = C - R * sin;

    radLine.setAttribute('x2', px.toFixed(1));
    radLine.setAttribute('y2', py.toFixed(1));
    cosLine.setAttribute('x2', px.toFixed(1));
    sinLine.setAttribute('x1', px.toFixed(1));
    sinLine.setAttribute('y1', C);
    sinLine.setAttribute('x2', px.toFixed(1));
    sinLine.setAttribute('y2', py.toFixed(1));
    point.setAttribute('cx', px.toFixed(1));
    point.setAttribute('cy', py.toFixed(1));
    arc.setAttribute('d', arcPath(deg));

    out.textContent = deg + '\u00b0';
    q('[data-r="deg"]').textContent = deg + '\u00b0';
    q('[data-r="rad"]').textContent = radLabel(deg);

    const exact = exactTrig(deg);
    if (exact) {
      q('[data-r="sin"]').textContent = exact.s;
      q('[data-r="cos"]').textContent = exact.c;
      q('[data-r="tan"]').textContent = exact.t;
    } else {
      q('[data-r="sin"]').textContent = fmt3(sin);
      q('[data-r="cos"]').textContent = fmt3(cos);
      q('[data-r="tan"]').textContent = Math.abs(cos) < 1e-4 ? 'tak terdefinisi' : fmt3(Math.tan(rad));
    }
    q('[data-r="quad"]').textContent = quadLabel(deg);
    const tSin = ((180 - deg) % 360 + 360) % 360;
    const tCos = ((360 - deg) % 360 + 360) % 360;
    q('[data-r="twinsin"]').textContent = tSin + '\u00b0';
    q('[data-r="twincos"]').textContent = tCos + '\u00b0';
    const ta = tSin * Math.PI / 180;
    twin.setAttribute('cx', (C + R * Math.cos(ta)).toFixed(1));
    twin.setAttribute('cy', (C - R * Math.sin(ta)).toFixed(1));

    chips.querySelectorAll('.chip').forEach(ch => {
      ch.classList.toggle('active', Number(ch.dataset.deg) === (deg % 360));
    });
  }

  slider.addEventListener('input', () => render(Number(slider.value)));

  /* --- Seret titik di lingkaran --- */
  let dragging = false;
  const fromPointer = e => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;
    const x = (e.clientX - rect.left) * (SIZE / rect.width);
    const y = (e.clientY - rect.top) * (SIZE / rect.height);
    let deg = Math.atan2(C - y, x - C) * 180 / Math.PI;
    deg = Math.round(((deg % 360) + 360) % 360);
    for (let s = 0; s <= 360; s += 15) {
      if (Math.abs(deg - s) <= 4) { deg = s % 360; break; }
    }
    slider.value = String(deg);
    render(deg);
  };
  svg.addEventListener('pointerdown', e => {
    dragging = true;
    try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    fromPointer(e);
    e.preventDefault();
  });
  svg.addEventListener('pointermove', e => { if (dragging) fromPointer(e); });
  ['pointerup', 'pointercancel'].forEach(ev =>
    svg.addEventListener(ev, () => { dragging = false; }));

  render(45);
}

/* ==========================================================================
   SIMULASI 2 — Laboratorium Parabola (aljabar.html)
   ========================================================================== */
function initParabola() {
  const host = document.getElementById('widget-parabola');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const W = 360, H = 300, PAD = 24;
  const XMIN = -6, XMAX = 6, YMIN = -8, YMAX = 8;
  const px = x => PAD + (x - XMIN) / (XMAX - XMIN) * (W - 2 * PAD);
  const py = y => PAD + (YMAX - y) / (YMAX - YMIN) * (H - 2 * PAD);

  /* --- Bangun SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'pb-svg',
    role: 'img',
    'aria-label': 'Grafik interaktif fungsi kuadrat y = ax kuadrat + bx + c'
  });

  for (let x = XMIN; x <= XMAX; x++) {
    if (x !== 0) svgEl('line', { x1: px(x), y1: PAD, x2: px(x), y2: H - PAD, class: 'pb-grid' }, svg);
  }
  for (let y = YMIN; y <= YMAX; y += 2) {
    if (y !== 0) svgEl('line', { x1: PAD, y1: py(y), x2: W - PAD, y2: py(y), class: 'pb-grid' }, svg);
  }
  svgEl('line', { x1: PAD, y1: py(0), x2: W - PAD, y2: py(0), class: 'pb-axis' }, svg);
  svgEl('line', { x1: px(0), y1: PAD, x2: px(0), y2: H - PAD, class: 'pb-axis' }, svg);
  [['x', W - 16, py(0) - 7], ['y', px(0) + 9, PAD + 8],
   ['5', px(5) - 3, py(0) + 14], ['\u22125', px(-5) - 8, py(0) + 14],
   ['5', px(0) - 16, py(5) + 3], ['\u22125', px(0) - 22, py(-5) + 3]].forEach(t => {
    const lbl = svgEl('text', { x: t[1], y: t[2], class: 'w-lbl' }, svg);
    lbl.textContent = t[0];
  });

  const defs = svgEl('defs', {}, svg);
  const clip = svgEl('clipPath', { id: 'pb-clip' }, defs);
  svgEl('rect', { x: PAD, y: PAD, width: W - 2 * PAD, height: H - 2 * PAD }, clip);

  const plotG = svgEl('g', { 'clip-path': 'url(#pb-clip)' }, svg);
  const curve = svgEl('path', { d: '', class: 'pb-curve' }, plotG);
  const root1 = svgEl('circle', { r: 5, class: 'pb-root', display: 'none' }, plotG);
  const root2 = svgEl('circle', { r: 5, class: 'pb-root', display: 'none' }, plotG);
  const vertex = svgEl('circle', { r: 5, class: 'pb-vertex', display: 'none' }, plotG);

  /* --- Bangun kontrol --- */
  const controls = elDiv('widget-controls');
  const sliders = {};
  [['a', -3, 3, 0.5, 1], ['b', -6, 6, 0.5, -1], ['c', -8, 8, 0.5, -6]].forEach(cfg => {
    const name = cfg[0];
    const row = elDiv('ctrl-row');
    const lab = document.createElement('label');
    lab.textContent = 'Koefisien ' + name;
    lab.setAttribute('for', 'pb-' + name);
    const out = document.createElement('output');
    row.appendChild(lab); row.appendChild(out);
    controls.appendChild(row);

    const s = document.createElement('input');
    s.type = 'range';
    s.min = String(cfg[1]); s.max = String(cfg[2]);
    s.step = String(cfg[3]); s.value = String(cfg[4]);
    s.id = 'pb-' + name;
    s.setAttribute('aria-label', 'Koefisien ' + name);
    controls.appendChild(s);
    sliders[name] = { input: s, out: out };
    s.addEventListener('input', render);
  });

  const chips = elDiv('chips');
  [['x\u00b2 \u2212 x \u2212 6', 1, -1, -6],
   ['x\u00b2 \u2212 4x + 4', 1, -4, 4],
   ['x\u00b2 + 2x + 5', 1, 2, 5],
   ['\u2212\u00bdx\u00b2 + 2x + 3', -0.5, 2, 3]].forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = p[0];
    b.dataset.abc = p[1] + ',' + p[2] + ',' + p[3];
    b.addEventListener('click', () => {
      sliders.a.input.value = String(p[1]);
      sliders.b.input.value = String(p[2]);
      sliders.c.input.value = String(p[3]);
      render();
    });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  const readout = elDiv('readout',
    '<div class="full"><span>Persamaan</span><b data-r="eq"></b></div>' +
    '<div><span>Diskriminan D = b\u00b2 \u2212 4ac</span><b data-r="D"></b>' +
    '<div class="disc-badge" data-r="badge" hidden></div></div>' +
    '<div><span>Titik puncak</span><b data-r="vertex"></b></div>' +
    '<div class="full"><span>Akar real (titik potong sumbu-x)</span><b data-r="roots"></b></div>');
  controls.appendChild(readout);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--tier-mudah)"></i>akar</span>' +
    '<span><i class="dot" style="background:var(--medal)"></i>titik puncak</span>' +
    '<span><i class="dot" style="background:var(--signal)"></i>kurva</span>');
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

  const q = sel => readout.querySelector(sel);

  function eqString(a, b, c) {
    const terms = [];
    if (a !== 0) terms.push((a === 1 ? '' : a === -1 ? '\u2212' : fnum(a)) + 'x\u00b2');
    if (b !== 0) terms.push((b === 1 ? '' : b === -1 ? '\u2212' : fnum(b)) + 'x');
    if (c !== 0 || terms.length === 0) terms.push(fnum(c));
    let s = 'y = ' + terms[0];
    for (let i = 1; i < terms.length; i++) {
      const t = terms[i];
      s += t.charAt(0) === '\u2212' ? ' \u2212 ' + t.slice(1) : ' + ' + t;
    }
    return s;
  }

  function render() {
    const a = parseFloat(sliders.a.input.value);
    const b = parseFloat(sliders.b.input.value);
    const c = parseFloat(sliders.c.input.value);

    sliders.a.out.textContent = 'a = ' + fnum(a);
    sliders.b.out.textContent = 'b = ' + fnum(b);
    sliders.c.out.textContent = 'c = ' + fnum(c);

    /* Kurva */
    let d = '';
    const f = x => a * x * x + b * x + c;
    for (let x = XMIN; x <= XMAX + 1e-9; x += 0.08) {
      const yy = Math.max(-60, Math.min(60, f(x)));
      d += (d ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(yy).toFixed(1);
    }
    curve.setAttribute('d', d);

    q('[data-r="eq"]').textContent = eqString(a, b, c);

    const badge = q('[data-r="badge"]');
    const setMark = (el, x) => {
      if (x >= XMIN && x <= XMAX) {
        el.setAttribute('cx', px(x).toFixed(1));
        el.setAttribute('cy', py(0).toFixed(1));
        el.removeAttribute('display');
      } else {
        el.setAttribute('display', 'none');
      }
    };
    root1.setAttribute('display', 'none');
    root2.setAttribute('display', 'none');
    vertex.setAttribute('display', 'none');

    if (a === 0) {
      /* Garis lurus, bukan parabola */
      q('[data-r="D"]').textContent = '\u2014';
      badge.hidden = true;
      q('[data-r="vertex"]').textContent = '\u2014';
      if (b === 0) {
        q('[data-r="roots"]').textContent =
          c === 0 ? 'Semua nilai x memenuhi' : 'Tidak ada';
      } else {
        const r = -c / b;
        q('[data-r="roots"]').textContent = 'x = ' + fnum(r);
        setMark(root1, r);
      }
      note.textContent = 'a = 0 \u2192 grafik menjadi garis lurus y = bx + c, bukan parabola. Geser a menjauh dari 0 untuk melihat kurva kuadrat.';
      markPresets(a, b, c);
      return;
    }

    const D = b * b - 4 * a * c;
    const h = -b / (2 * a);
    const k = f(h);

    q('[data-r="D"]').textContent = fnum(D);
    badge.hidden = false;
    badge.classList.remove('pos', 'zero', 'neg');
    if (Math.abs(D) < 1e-9) {
      badge.classList.add('zero');
      badge.textContent = 'D = 0 \u00b7 akar kembar';
      q('[data-r="roots"]').textContent = 'x\u2081 = x\u2082 = ' + fnum(h);
      setMark(root1, h);
    } else if (D > 0) {
      badge.classList.add('pos');
      badge.textContent = 'D > 0 \u00b7 dua akar real';
      const sq = Math.sqrt(D);
      const r1 = (-b - sq) / (2 * a);
      const r2 = (-b + sq) / (2 * a);
      const lo = Math.min(r1, r2), hi = Math.max(r1, r2);
      q('[data-r="roots"]').textContent = 'x\u2081 = ' + fnum(lo) + ',  x\u2082 = ' + fnum(hi);
      setMark(root1, lo);
      setMark(root2, hi);
    } else {
      badge.classList.add('neg');
      badge.textContent = 'D < 0 \u00b7 tidak ada akar real';
      q('[data-r="roots"]').textContent = 'Tidak ada (parabola tidak memotong sumbu-x)';
    }

    q('[data-r="vertex"]').textContent = '(' + fnum(h) + ', ' + fnum(k) + ')';
    if (h >= XMIN && h <= XMAX && k >= YMIN && k <= YMAX) {
      vertex.setAttribute('cx', px(h).toFixed(1));
      vertex.setAttribute('cy', py(k).toFixed(1));
      vertex.removeAttribute('display');
    }

    note.textContent = a > 0
      ? 'a > 0 \u2192 parabola terbuka ke atas; titik puncak adalah nilai minimum.'
      : 'a < 0 \u2192 parabola terbuka ke bawah; titik puncak adalah nilai maksimum.';

    markPresets(a, b, c);
  }

  function markPresets(a, b, c) {
    chips.querySelectorAll('.chip').forEach(ch => {
      const abc = ch.dataset.abc.split(',').map(Number);
      ch.classList.toggle('active', abc[0] === a && abc[1] === b && abc[2] === c);
    });
  }

  render();
}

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
   SIMULASI 3 — Sudut Keliling Interaktif (geometri.html)
   Seret A, B (sudut pusat) dan C (sudut keliling) pada lingkaran.
   ========================================================================== */
function initGeoAngle() {
  const host = document.getElementById('widget-sudut-keliling');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, CX = 170, CY = 170, R = 118;
  const rad = d => d * Math.PI / 180;
  const norm = d => ((d % 360) + 360) % 360;
  const px = d => CX + R * Math.cos(rad(d));
  const py = d => CY - R * Math.sin(rad(d));
  const fmtDeg = v => String(Math.round(v * 10) / 10).replace('.', ',') + '\u00b0';

  /* --- Keadaan awal: sudut pusat 120\u00b0, C di puncak --- */
  let a = 330, b = 210, c = 90;

  /* --- Bangun SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    role: 'img',
    'aria-label': 'Simulasi sudut pusat dan sudut keliling: seret titik A, B, dan C pada lingkaran'
  });
  svgEl('circle', { cx: CX, cy: CY, r: R, class: 'uc-circ' }, svg);
  svgEl('circle', { cx: CX, cy: CY, r: 3, fill: '#33406a' }, svg);
  const oLbl = svgEl('text', { x: CX + 8, y: CY + 14, class: 'w-lbl' }, svg);
  oLbl.textContent = 'O';

  const chord = svgEl('line', { class: 'gc-chord' }, svg);
  const arcO = svgEl('path', { class: 'gc-arc-o', d: '' }, svg);
  const arcC = svgEl('path', { class: 'gc-arc-c', d: '' }, svg);
  const radA = svgEl('line', { class: 'gc-rad' }, svg);
  const radB = svgEl('line', { class: 'gc-rad' }, svg);
  const insA = svgEl('line', { class: 'gc-ins' }, svg);
  const insB = svgEl('line', { class: 'gc-ins' }, svg);
  const ptA = svgEl('circle', { r: 6, class: 'gc-pt gold' }, svg);
  const ptB = svgEl('circle', { r: 6, class: 'gc-pt gold' }, svg);
  const ptC = svgEl('circle', { r: 7, class: 'gc-pt blue' }, svg);
  const lblA = svgEl('text', { class: 'gc-lbl', 'text-anchor': 'middle' }, svg);
  const lblB = svgEl('text', { class: 'gc-lbl', 'text-anchor': 'middle' }, svg);
  const lblC = svgEl('text', { class: 'gc-lbl', 'text-anchor': 'middle' }, svg);
  lblA.textContent = 'A'; lblB.textContent = 'B'; lblC.textContent = 'C';

  /* --- Bangun kontrol --- */
  const controls = elDiv('widget-controls');

  const chips = elDiv('chips');
  [[60, '60\u00b0'], [90, '90\u00b0'], [120, '120\u00b0'], [180, '180\u00b0 (Thales)']].forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.dataset.deg = String(p[0]);
    btn.textContent = p[1];
    btn.addEventListener('click', () => {
      a = norm(270 + p[0] / 2);
      b = norm(270 - p[0] / 2);
      c = 90;
      render();
    });
    chips.appendChild(btn);
  });
  controls.appendChild(chips);

  const readout = elDiv('readout',
    '<div><span>Sudut pusat \u2220AOB</span><b data-r="pusat"></b></div>' +
    '<div><span>Sudut keliling \u2220ACB</span><b data-r="keliling"></b></div>' +
    '<div><span>Perbandingan</span><b data-r="rasio">2 : 1</b></div>' +
    '<div><span>Posisi titik C</span><b data-r="posisi"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--medal)"></i>sudut pusat</span>' +
    '<span><i class="dot" style="background:var(--signal)"></i>sudut keliling</span>');
  legend.style.marginTop = '0.9rem';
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

  function arcAt(ccx, ccy, r0, startDeg, spanCCW) {
    if (spanCCW <= 0.5 || spanCCW >= 359.5) return '';
    const sx = ccx + r0 * Math.cos(rad(startDeg));
    const sy = ccy - r0 * Math.sin(rad(startDeg));
    const e2 = startDeg + spanCCW;
    const ex = ccx + r0 * Math.cos(rad(e2));
    const ey = ccy - r0 * Math.sin(rad(e2));
    const large = spanCCW > 180 ? 1 : 0;
    return 'M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
      ' A ' + r0 + ' ' + r0 + ' 0 ' + large + ' 0 ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
  }

  /* --- Render --- */
  function render() {
    const ax = px(a), ay = py(a);
    const bx = px(b), by = py(b);
    const cx2 = px(c), cy2 = py(c);

    chord.setAttribute('x1', ax.toFixed(1)); chord.setAttribute('y1', ay.toFixed(1));
    chord.setAttribute('x2', bx.toFixed(1)); chord.setAttribute('y2', by.toFixed(1));
    radA.setAttribute('x1', CX); radA.setAttribute('y1', CY);
    radA.setAttribute('x2', ax.toFixed(1)); radA.setAttribute('y2', ay.toFixed(1));
    radB.setAttribute('x1', CX); radB.setAttribute('y1', CY);
    radB.setAttribute('x2', bx.toFixed(1)); radB.setAttribute('y2', by.toFixed(1));
    insA.setAttribute('x1', cx2.toFixed(1)); insA.setAttribute('y1', cy2.toFixed(1));
    insA.setAttribute('x2', ax.toFixed(1)); insA.setAttribute('y2', ay.toFixed(1));
    insB.setAttribute('x1', cx2.toFixed(1)); insB.setAttribute('y1', cy2.toFixed(1));
    insB.setAttribute('x2', bx.toFixed(1)); insB.setAttribute('y2', by.toFixed(1));
    ptA.setAttribute('cx', ax.toFixed(1)); ptA.setAttribute('cy', ay.toFixed(1));
    ptB.setAttribute('cx', bx.toFixed(1)); ptB.setAttribute('cy', by.toFixed(1));
    ptC.setAttribute('cx', cx2.toFixed(1)); ptC.setAttribute('cy', cy2.toFixed(1));

    const lp = (el, d) => {
      el.setAttribute('x', (CX + (R + 17) * Math.cos(rad(d))).toFixed(1));
      el.setAttribute('y', (CY - (R + 17) * Math.sin(rad(d)) + 4).toFixed(1));
    };
    lp(lblA, a); lp(lblB, b); lp(lblC, c);

    /* Busur yang dihadapi C = busur AB yang TIDAK memuat C */
    const ccwAB = norm(b - a);
    const cIn = norm(c - a) < ccwAB;
    const faced = cIn ? 360 - ccwAB : ccwAB;
    const startFaced = cIn ? b : a;
    const ins = faced / 2;

    arcO.setAttribute('d', arcAt(CX, CY, 30, startFaced, faced));

    const dCA = norm(Math.atan2(cy2 - ay, ax - cx2) * 180 / Math.PI);
    const dCB = norm(Math.atan2(cy2 - by, bx - cx2) * 180 / Math.PI);
    const sAB = norm(dCB - dCA);
    const insStart = sAB <= 180 ? dCA : dCB;
    const insSpan = sAB <= 180 ? sAB : 360 - sAB;
    arcC.setAttribute('d', arcAt(cx2, cy2, 22, insStart, insSpan));

    q('[data-r="pusat"]').textContent = fmtDeg(faced) + (faced > 180.5 ? ' \u00b7 refleks' : '');
    q('[data-r="keliling"]').textContent = fmtDeg(ins);
    q('[data-r="posisi"]').textContent =
      faced < 179.5 ? 'C di busur besar' :
      faced > 180.5 ? 'C di busur kecil' : 'C menghadap diameter';

    const badge = q('[data-r="badge"]');
    if (Math.abs(faced - 180) < 0.75) {
      badge.hidden = false;
      badge.textContent = 'Teorema Thales \u00b7 \u2220ACB = 90\u00b0';
    } else {
      badge.hidden = true;
    }

    note.textContent = faced > 180.5
      ? 'C kini di busur kecil: ia menghadap busur besar (refleks), jadi \u2220ACB = \u00bd \u00d7 busur besar. Dua posisi C di busur berbeda selalu berjumlah 180\u00b0 \u2014 itulah segiempat tali busur.'
      : 'Seret titik biru C menyusuri busur \u2014 \u2220ACB tidak berubah selama C tetap di busur yang sama. Seret A atau B (emas) untuk mengubah sudut pusatnya.';

    const minor = Math.min(ccwAB, 360 - ccwAB);
    chips.querySelectorAll('.chip').forEach(ch => {
      ch.classList.toggle('active', Math.round(minor) === Number(ch.dataset.deg));
    });
  }

  /* --- Seret titik --- */
  let dragKey = null;
  const svgXY = e => {
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return null;
    return {
      x: (e.clientX - rect.left) * (SIZE / rect.width),
      y: (e.clientY - rect.top) * (SIZE / rect.height)
    };
  };
  const angDist = (u, v) => {
    const d = norm(u - v);
    return Math.min(d, 360 - d);
  };
  function moveTo(p) {
    let deg = norm(Math.round(Math.atan2(CY - p.y, p.x - CX) * 180 / Math.PI));
    for (let s2 = 0; s2 <= 360; s2 += 15) {
      if (Math.abs(deg - s2) <= 3) { deg = s2 % 360; break; }
    }
    if (dragKey === 'a') {
      if (angDist(deg, b) < 8) return;
      a = deg;
    } else if (dragKey === 'b') {
      if (angDist(deg, a) < 8) return;
      b = deg;
    } else {
      c = deg;
    }
    render();
  }
  svg.addEventListener('pointerdown', e => {
    const p = svgXY(e);
    if (!p) return;
    let best = null, bd = 1e9;
    [['a', a], ['b', b], ['c', c]].forEach(k => {
      const d = Math.hypot(p.x - px(k[1]), p.y - py(k[1]));
      if (d < bd) { bd = d; best = k[0]; }
    });
    if (bd > 34) return;
    dragKey = best;
    try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    moveTo(p);
    e.preventDefault();
  });
  svg.addEventListener('pointermove', e => {
    if (!dragKey) return;
    const p = svgXY(e);
    if (p) moveTo(p);
  });
  ['pointerup', 'pointercancel'].forEach(ev =>
    svg.addEventListener(ev, () => { dragKey = null; }));

  render();
}

/* ==========================================================================
   SIMULASI 4 — Penjelajah Limit (prakalkulus.html)
   f(x) = (x^2 - 1)/(x - 1): bolong di x = 1, tetapi limitnya 2.
   ========================================================================== */
function initLimitLab() {
  const host = document.getElementById('widget-limit');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const W = 360, H = 300, PAD = 30;
  const XMIN = -1, XMAX = 3, YMIN = -1, YMAX = 4;
  const A = 1, L = 2;
  const px = x => PAD + (x - XMIN) / (XMAX - XMIN) * (W - 2 * PAD);
  const py = y => PAD + (YMAX - y) / (YMAX - YMIN) * (H - 2 * PAD);
  const isHole = x => Math.abs(x - A) < 1e-9;

  const fmtId = (v, d) => {
    const r = Number(v).toFixed(d).replace(/\.?0+$/, '');
    return (r === '' || r === '-' ? '0' : r).replace('-', '\u2212').replace('.', ',');
  };

  /* --- Bangun SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    role: 'img',
    'aria-label': 'Grafik f(x) = (x kuadrat dikurang 1) per (x dikurang 1), bolong di x sama dengan 1'
  });

  for (let x = XMIN; x <= XMAX; x++) {
    if (x !== 0) svgEl('line', { x1: px(x), y1: PAD, x2: px(x), y2: H - PAD, class: 'pb-grid' }, svg);
  }
  for (let y = YMIN; y <= YMAX; y++) {
    if (y !== 0) svgEl('line', { x1: PAD, y1: py(y), x2: W - PAD, y2: py(y), class: 'pb-grid' }, svg);
  }
  svgEl('line', { x1: PAD, y1: py(0), x2: W - PAD, y2: py(0), class: 'pb-axis' }, svg);
  svgEl('line', { x1: px(0), y1: PAD, x2: px(0), y2: H - PAD, class: 'pb-axis' }, svg);
  [['x', W - 14, py(0) - 7], ['y', px(0) + 9, PAD + 6],
   ['1', px(1) - 3, py(0) + 14], ['2', px(0) - 14, py(2) + 4]].forEach(t => {
    const lbl = svgEl('text', { x: t[1], y: t[2], class: 'w-lbl' }, svg);
    lbl.textContent = t[0];
  });

  /* Garis y = x + 1 (nilai f untuk x != 1) */
  svgEl('line', {
    x1: px(XMIN), y1: py(XMIN + 1), x2: px(XMAX), y2: py(XMAX + 1), class: 'pb-curve'
  }, svg);

  const gx = svgEl('line', { class: 'lm-guide' }, svg);
  const gy = svgEl('line', { class: 'lm-guide' }, svg);
  const pt = svgEl('circle', { r: 6, class: 'lm-pt' }, svg);
  svgEl('circle', { cx: px(A), cy: py(L), r: 5.5, class: 'lm-hole' }, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const row = elDiv('ctrl-row');
  const lab = document.createElement('label');
  lab.setAttribute('for', 'lm-x');
  lab.textContent = 'Geser x mendekati 1';
  const out = document.createElement('output');
  row.appendChild(lab); row.appendChild(out);
  controls.appendChild(row);

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0'; slider.max = '2'; slider.step = '0.001'; slider.value = '0.5';
  slider.id = 'lm-x';
  slider.setAttribute('aria-label', 'Nilai x');
  controls.appendChild(slider);

  const chips = elDiv('chips');
  [0.9, 0.99, 0.999, 1, 1.001, 1.01, 1.1].forEach(v => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.dataset.x = String(v);
    b.textContent = fmtId(v, 3);
    b.addEventListener('click', () => { slider.value = String(v); render(); });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  const readout = elDiv('readout',
    '<div><span>x</span><b data-r="x"></b></div>' +
    '<div><span>f(x)</span><b data-r="fx"></b></div>' +
    '<div><span>Jarak x ke 1</span><b data-r="dx"></b></div>' +
    '<div><span>Jarak f(x) ke 2</span><b data-r="dy"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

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

  function render() {
    const x = parseFloat(slider.value);
    const hole = isHole(x);
    const fx = hole ? null : (x * x - 1) / (x - 1);

    out.textContent = 'x = ' + fmtId(x, 3);
    q('[data-r="x"]').textContent = fmtId(x, 3);

    const badge = q('[data-r="badge"]');
    if (hole) {
      [gx, gy, pt].forEach(el => el.setAttribute('display', 'none'));
      q('[data-r="fx"]').textContent = 'tak terdefinisi';
      q('[data-r="dx"]').textContent = '0';
      q('[data-r="dy"]').textContent = '\u2014';
      badge.hidden = false;
      badge.textContent = 'f(1) tak terdefinisi \u00b7 limitnya tetap 2';
      note.textContent = 'Tepat di x = 1, penyebutnya nol \u2014 titiknya bolong. Tapi limit tidak peduli nilai di titik itu, hanya nilai di sekitarnya. Geser sedikit ke kiri atau kanan.';
    } else {
      [gx, gy, pt].forEach(el => el.removeAttribute('display'));
      const X = px(x), Y = py(fx);
      pt.setAttribute('cx', X.toFixed(1));
      pt.setAttribute('cy', Y.toFixed(1));
      gx.setAttribute('x1', X.toFixed(1)); gx.setAttribute('y1', Y.toFixed(1));
      gx.setAttribute('x2', X.toFixed(1)); gx.setAttribute('y2', py(0).toFixed(1));
      gy.setAttribute('x1', X.toFixed(1)); gy.setAttribute('y1', Y.toFixed(1));
      gy.setAttribute('x2', px(0).toFixed(1)); gy.setAttribute('y2', Y.toFixed(1));

      q('[data-r="fx"]').textContent = fmtId(fx, 3);
      q('[data-r="dx"]').textContent = fmtId(Math.abs(x - A), 3);
      q('[data-r="dy"]').textContent = fmtId(Math.abs(fx - L), 3);
      badge.hidden = true;
      const d = Math.abs(x - A);
      note.textContent = d < 0.02
        ? 'Perhatikan: jarak f(x) ke 2 selalu sama persis dengan jarak x ke 1. Sedekat apa pun kamu mau, f(x) bisa dibuat sedekat itu ke 2 \u2014 itulah arti lim f(x) = 2.'
        : (x < A
          ? 'Kamu mendekat dari kiri. Makin dekat x ke 1, makin dekat f(x) ke 2.'
          : 'Kamu mendekat dari kanan. Perhatikan f(x) menuju angka yang sama: 2.');
    }

    chips.querySelectorAll('.chip').forEach(ch => {
      ch.classList.toggle('active', Math.abs(Number(ch.dataset.x) - x) < 1e-9);
    });
  }

  slider.addEventListener('input', render);
  render();
}

/* ==========================================================================
   SIMULASI 5 — Matriks sebagai Transformasi (matriks.html)
   Matriks 2x2 [[a,b],[c,d]] mengubah bidang; det = luas jajaran genjang.
   ========================================================================== */
function initMatrixLab() {
  const host = document.getElementById('widget-matriks');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, CX = 170, CY = 170, U = 42; // U px per satuan
  const RANGE = 3.5;
  const sx = x => CX + x * U;
  const sy = y => CY - y * U;
  const clamp = v => Math.max(-RANGE, Math.min(RANGE, v));
  const snap = v => {
    const r = Math.round(v * 2) / 2;
    return Math.abs(v - r) < 0.12 ? r : Math.round(v * 100) / 100;
  };
  const fmt = v => {
    let s = String(Math.round(v * 100) / 100);
    if (s === '-0') s = '0';
    return s.replace('-', '\u2212');
  };

  // Keadaan awal: sedikit geser (shear) supaya menarik
  let a = 1, b = 1, c = 0, d = 1.5;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    role: 'img',
    'aria-label': 'Bidang koordinat memperlihatkan matriks 2x2 mengubah persegi satuan menjadi jajaran genjang'
  });
  // grid
  for (let i = -4; i <= 4; i++) {
    if (i !== 0) {
      svgEl('line', { x1: sx(i), y1: sy(-4), x2: sx(i), y2: sy(4), class: 'pb-grid' }, svg);
      svgEl('line', { x1: sx(-4), y1: sy(i), x2: sx(4), y2: sy(i), class: 'pb-grid' }, svg);
    }
  }
  svgEl('line', { x1: sx(-4), y1: sy(0), x2: sx(4), y2: sy(0), class: 'pb-axis' }, svg);
  svgEl('line', { x1: sx(0), y1: sy(-4), x2: sx(0), y2: sy(4), class: 'pb-axis' }, svg);

  // persegi satuan asli (bayangan referensi)
  svgEl('rect', { x: sx(0), y: sy(1), width: U, height: U, class: 'mx-square' }, svg);

  // jajaran genjang hasil (diisi warna sesuai tanda determinan)
  const para = svgEl('polygon', { class: 'mx-para pos', points: '' }, svg);

  // panah marker (definisi sekali)
  const defs = svgEl('defs', {}, svg);
  const mk = (id, cls) => {
    const m = svgEl('marker', { id, markerWidth: 9, markerHeight: 9, refX: 6, refY: 3, orient: 'auto' }, defs);
    svgEl('path', { d: 'M0,0 L6,3 L0,6 Z', class: cls }, m).setAttribute('fill', 'currentColor');
    return m;
  };
  mk('mx-arrow-i', 'ai'); mk('mx-arrow-j', 'aj');

  const vecI = svgEl('line', { class: 'mx-vec-i', 'marker-end': 'url(#mx-arrow-i)' }, svg);
  const vecJ = svgEl('line', { class: 'mx-vec-j', 'marker-end': 'url(#mx-arrow-j)' }, svg);
  vecI.style.color = 'var(--signal)'; vecJ.style.color = 'var(--medal)';
  const dotI = svgEl('circle', { r: 7, fill: 'var(--signal)', stroke: 'var(--ink)', 'stroke-width': 2, style: 'cursor:grab' }, svg);
  const dotJ = svgEl('circle', { r: 7, fill: 'var(--medal)', stroke: 'var(--ink)', 'stroke-width': 2, style: 'cursor:grab' }, svg);
  const lblI = svgEl('text', { class: 'mx-vlbl i', 'text-anchor': 'middle' }, svg);
  const lblJ = svgEl('text', { class: 'mx-vlbl j', 'text-anchor': 'middle' }, svg);
  lblI.textContent = '\u00ee'; lblJ.textContent = '\u0135';

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');

  const chips = elDiv('chips');
  const presets = [
    ['Identitas', 1, 0, 0, 1],
    ['Rotasi 90\u00b0', 0, -1, 1, 0],
    ['Regang 2\u00d7', 2, 0, 0, 2],
    ['Geser', 1, 1, 0, 1],
    ['Singular', 1, 2, 1, 2]
  ];
  presets.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chip'; btn.textContent = p[0];
    btn.addEventListener('click', () => { a = p[1]; b = p[2]; c = p[3]; d = p[4]; syncSliders(); render(); });
    chips.appendChild(btn);
  });
  controls.appendChild(chips);

  // empat slider a,b,c,d
  const sliders = {};
  const mkSlider = (key, val, labelHtml) => {
    const row = elDiv('ctrl-row');
    row.innerHTML = '<label>' + labelHtml + '</label><output></output>';
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = '-3'; inp.max = '3'; inp.step = '0.25'; inp.value = String(val);
    inp.setAttribute('aria-label', 'elemen ' + key);
    inp.addEventListener('input', () => {
      const v = parseFloat(inp.value);
      if (key === 'a') a = v; else if (key === 'b') b = v; else if (key === 'c') c = v; else d = v;
      render();
    });
    sliders[key] = inp;
    controls.appendChild(row);
    controls.appendChild(inp);
    row.querySelector('output').dataset.k = key;
  };
  mkSlider('a', a, 'a <span style="color:var(--chalk-mute)">(kolom \u00ee, atas)</span>');
  mkSlider('c', c, 'c <span style="color:var(--chalk-mute)">(kolom \u00ee, bawah)</span>');
  mkSlider('b', b, 'b <span style="color:var(--chalk-mute)">(kolom \u0135, atas)</span>');
  mkSlider('d', d, 'd <span style="color:var(--chalk-mute)">(kolom \u0135, bawah)</span>');

  const readout = elDiv('readout',
    '<div><span>Determinan (ad \u2212 bc)</span><b data-r="det"></b></div>' +
    '<div><span>Luas jajaran genjang</span><b data-r="area"></b></div>' +
    '<div><span>Orientasi</span><b data-r="ori"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--signal)"></i>\u00ee = kolom 1</span>' +
    '<span><i class="dot" style="background:var(--medal)"></i>\u0135 = kolom 2</span>');
  legend.style.marginTop = '0.9rem';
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

  function syncSliders() {
    ['a', 'b', 'c', 'd'].forEach(k => {
      const v = k === 'a' ? a : k === 'b' ? b : k === 'c' ? c : d;
      if (sliders[k]) sliders[k].value = String(v);
    });
  }

  function render() {
    const ix = sx(a), iy = sy(c);   // kolom 1 = (a,c)
    const jx = sx(b), jy = sy(d);   // kolom 2 = (b,d)
    const ox = sx(0), oy = sy(0);
    const tipX = sx(a + b), tipY = sy(c + d);

    para.setAttribute('points',
      ox + ',' + oy + ' ' + ix + ',' + iy + ' ' + tipX + ',' + tipY + ' ' + jx + ',' + jy);

    vecI.setAttribute('x1', ox); vecI.setAttribute('y1', oy);
    vecI.setAttribute('x2', ix); vecI.setAttribute('y2', iy);
    vecJ.setAttribute('x1', ox); vecJ.setAttribute('y1', oy);
    vecJ.setAttribute('x2', jx); vecJ.setAttribute('y2', jy);
    dotI.setAttribute('cx', ix); dotI.setAttribute('cy', iy);
    dotJ.setAttribute('cx', jx); dotJ.setAttribute('cy', jy);
    lblI.setAttribute('x', ix + (a >= 0 ? 13 : -13)); lblI.setAttribute('y', iy + (c > 0 ? 16 : -8));
    lblJ.setAttribute('x', jx + (b >= 0 ? 13 : -13)); lblJ.setAttribute('y', jy + (d > 0 ? 16 : -8));

    const det = a * d - b * c;
    const flat = Math.abs(det) < 0.02;
    para.setAttribute('class', 'mx-para ' + (flat ? 'flat' : det > 0 ? 'pos' : 'neg'));

    q('[data-r="det"]').textContent = fmt(det);
    q('[data-r="area"]').textContent = fmt(Math.abs(det)) + ' satuan\u00b2';
    q('[data-r="ori"]').textContent = flat ? '\u2014' : det > 0 ? 'terjaga' : 'terbalik (cermin)';

    const badge = q('[data-r="badge"]');
    if (flat) {
      badge.hidden = false;
      badge.className = 'disc-badge';
      badge.style.color = 'var(--incorrect)';
      badge.style.borderColor = 'rgba(255,107,107,0.35)';
      badge.style.background = 'var(--incorrect-soft)';
      badge.textContent = 'det = 0 \u00b7 matriks SINGULAR (tak punya invers)';
    } else {
      badge.hidden = true;
    }

    note.textContent = flat
      ? 'Kedua kolom segaris, jadi persegi satuan gepeng menjadi ruas garis \u2014 luasnya nol. Di sinilah det = 0 dan invers tidak ada: transformasi "meremukkan" bidang dan tak bisa dibalik.'
      : det < 0
        ? 'Determinan negatif: jajaran genjang "terbalik" \u2014 \u0135 kini berada di sisi searah jarum jam dari \u00ee. Orientasi bidang tercermin, dan |det| tetap mengukur luasnya.'
        : 'Seret titik biru (\u00ee) dan emas (\u0135), atau geser slider a, b, c, d. Perhatikan: luas jajaran genjang selalu sama dengan |determinan|.';

    // update output tiap slider
    controls.querySelectorAll('output[data-k]').forEach(o => {
      const k = o.dataset.k;
      const v = k === 'a' ? a : k === 'b' ? b : k === 'c' ? c : d;
      o.textContent = fmt(v);
    });
  }

  /* --- Seret î / ĵ --- */
  let drag = null;
  const svgXY = e => {
    const r = svg.getBoundingClientRect();
    if (!r.width) return null;
    return { x: (e.clientX - r.left) * (SIZE / r.width), y: (e.clientY - r.top) * (SIZE / r.height) };
  };
  const toUnit = p => ({ x: clamp(snap((p.x - CX) / U)), y: clamp(snap((CY - p.y) / U)) });

  svg.addEventListener('pointerdown', e => {
    const p = svgXY(e); if (!p) return;
    const di = Math.hypot(p.x - sx(a), p.y - sy(c));
    const dj = Math.hypot(p.x - sx(b), p.y - sy(d));
    if (Math.min(di, dj) > 26) return;
    drag = di <= dj ? 'i' : 'j';
    try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    const u = toUnit(p);
    if (drag === 'i') { a = u.x; c = u.y; } else { b = u.x; d = u.y; }
    syncSliders(); render(); e.preventDefault();
  });
  svg.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = svgXY(e); if (!p) return;
    const u = toUnit(p);
    if (drag === 'i') { a = u.x; c = u.y; } else { b = u.x; d = u.y; }
    syncSliders(); render();
  });
  ['pointerup', 'pointercancel'].forEach(ev => svg.addEventListener(ev, () => { drag = null; }));

  render();
}

/* ==========================================================================
   SIMULASI 6 — Laboratorium Vektor (vektor.html)
   Seret ujung u dan v: resultan (aturan jajaran genjang), dot product,
   sudut antara, dan deteksi tegak lurus.
   ========================================================================== */
function initVectorLab() {
  const host = document.getElementById('widget-vektor');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, CX = 170, CY = 170, U = 28;
  const sx = x => CX + x * U;
  const sy = y => CY - y * U;
  const clamp = v => Math.max(-4, Math.min(4, v));
  const snapHalf = v => Math.round(v * 2) / 2;
  const fmt = v => {
    let s = String(Math.round(v * 100) / 100);
    if (s === '-0') s = '0';
    return s.replace('-', '\u2212').replace('.', ',');
  };
  const pair = (x, y) => '(' + fmt(x) + ', ' + fmt(y) + ')';

  // Keadaan awal
  let ux = 3, uy = 1, vx = 1, vy = 3;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    role: 'img',
    'aria-label': 'Bidang koordinat dengan dua vektor yang bisa diseret beserta resultannya'
  });
  for (let i = -5; i <= 5; i++) {
    if (i !== 0) {
      svgEl('line', { x1: sx(i), y1: sy(-5.5), x2: sx(i), y2: sy(5.5), class: 'pb-grid' }, svg);
      svgEl('line', { x1: sx(-5.5), y1: sy(i), x2: sx(5.5), y2: sy(i), class: 'pb-grid' }, svg);
    }
  }
  svgEl('line', { x1: 0, y1: sy(0), x2: SIZE, y2: sy(0), class: 'pb-axis' }, svg);
  svgEl('line', { x1: sx(0), y1: 0, x2: sx(0), y2: SIZE, class: 'pb-axis' }, svg);

  const defs = svgEl('defs', {}, svg);
  const mkArrow = id => {
    const m = svgEl('marker', { id, markerWidth: 9, markerHeight: 9, refX: 6, refY: 3, orient: 'auto' }, defs);
    const p = svgEl('path', { d: 'M0,0 L6,3 L0,6 Z' }, m);
    p.setAttribute('fill', 'currentColor');
  };
  mkArrow('vx-a-u'); mkArrow('vx-a-v'); mkArrow('vx-a-r');

  const guide1 = svgEl('line', { class: 'vx-guide' }, svg);
  const guide2 = svgEl('line', { class: 'vx-guide' }, svg);
  const resLn = svgEl('line', { class: 'vx-res', 'marker-end': 'url(#vx-a-r)' }, svg);
  const uLn = svgEl('line', { class: 'vx-u', 'marker-end': 'url(#vx-a-u)' }, svg);
  const vLn = svgEl('line', { class: 'vx-v', 'marker-end': 'url(#vx-a-v)' }, svg);
  resLn.style.color = 'var(--tier-mudah)';
  uLn.style.color = 'var(--signal)';
  vLn.style.color = 'var(--medal)';
  const dotU = svgEl('circle', { r: 7, fill: 'var(--signal)', stroke: 'var(--ink)', 'stroke-width': 2, style: 'cursor:grab' }, svg);
  const dotV = svgEl('circle', { r: 7, fill: 'var(--medal)', stroke: 'var(--ink)', 'stroke-width': 2, style: 'cursor:grab' }, svg);
  const lblU = svgEl('text', { class: 'vx-lbl u', 'text-anchor': 'middle' }, svg);
  const lblV = svgEl('text', { class: 'vx-lbl v', 'text-anchor': 'middle' }, svg);
  const lblR = svgEl('text', { class: 'vx-lbl r', 'text-anchor': 'middle' }, svg);
  lblU.textContent = 'u'; lblV.textContent = 'v'; lblR.textContent = 'u+v';

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');

  const chips = elDiv('chips');
  const presets = [
    ['3-4-5', 3, 0, 0, 4],
    ['Tegak Lurus', 2, 1, -1, 2],
    ['Sudut 120\u00b0', 2, 0, -1, 1.7320508],
    ['Berlawanan', 3, 1, -3, -1]
  ];
  presets.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chip'; btn.textContent = p[0];
    btn.addEventListener('click', () => { ux = p[1]; uy = p[2]; vx = p[3]; vy = p[4]; render(); });
    chips.appendChild(btn);
  });
  controls.appendChild(chips);

  const readout = elDiv('readout',
    '<div><span>Vektor u</span><b data-r="u"></b></div>' +
    '<div><span>Vektor v</span><b data-r="v"></b></div>' +
    '<div><span>Resultan u + v</span><b data-r="res"></b></div>' +
    '<div><span>Panjang |u + v|</span><b data-r="mag"></b></div>' +
    '<div><span>Dot product u \u00b7 v</span><b data-r="dot"></b></div>' +
    '<div><span>Sudut antara u, v</span><b data-r="ang"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--signal)"></i>u</span>' +
    '<span><i class="dot" style="background:var(--medal)"></i>v</span>' +
    '<span><i class="dot" style="background:var(--tier-mudah)"></i>resultan u+v</span>');
  legend.style.marginTop = '0.9rem';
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

  function render() {
    const rx = ux + vx, ry = uy + vy;
    const ox = sx(0), oy = sy(0);

    uLn.setAttribute('x1', ox); uLn.setAttribute('y1', oy);
    uLn.setAttribute('x2', sx(ux)); uLn.setAttribute('y2', sy(uy));
    vLn.setAttribute('x1', ox); vLn.setAttribute('y1', oy);
    vLn.setAttribute('x2', sx(vx)); vLn.setAttribute('y2', sy(vy));
    dotU.setAttribute('cx', sx(ux)); dotU.setAttribute('cy', sy(uy));
    dotV.setAttribute('cx', sx(vx)); dotV.setAttribute('cy', sy(vy));

    const magR = Math.hypot(rx, ry);
    const showRes = magR > 1e-9;
    resLn.setAttribute('display', showRes ? '' : 'none');
    lblR.setAttribute('display', showRes ? '' : 'none');
    if (showRes) {
      resLn.setAttribute('x1', ox); resLn.setAttribute('y1', oy);
      resLn.setAttribute('x2', sx(rx)); resLn.setAttribute('y2', sy(ry));
      lblR.setAttribute('x', sx(rx) + (rx >= 0 ? 18 : -18));
      lblR.setAttribute('y', sy(ry) + (ry >= 0 ? -8 : 16));
    }
    guide1.setAttribute('x1', sx(ux)); guide1.setAttribute('y1', sy(uy));
    guide1.setAttribute('x2', sx(rx)); guide1.setAttribute('y2', sy(ry));
    guide2.setAttribute('x1', sx(vx)); guide2.setAttribute('y1', sy(vy));
    guide2.setAttribute('x2', sx(rx)); guide2.setAttribute('y2', sy(ry));

    lblU.setAttribute('x', sx(ux) + (ux >= 0 ? 14 : -14));
    lblU.setAttribute('y', sy(uy) + (uy >= 0 ? -8 : 16));
    lblV.setAttribute('x', sx(vx) + (vx >= 0 ? 14 : -14));
    lblV.setAttribute('y', sy(vy) + (vy >= 0 ? -8 : 16));

    const dot = ux * vx + uy * vy;
    const mu = Math.hypot(ux, uy);
    const mv = Math.hypot(vx, vy);
    const hasBoth = mu > 1e-9 && mv > 1e-9;

    q('[data-r="u"]').textContent = pair(ux, uy);
    q('[data-r="v"]').textContent = pair(vx, vy);
    q('[data-r="res"]').textContent = pair(rx, ry);
    q('[data-r="mag"]').textContent = fmt(magR);
    q('[data-r="dot"]').textContent = fmt(dot);
    q('[data-r="ang"]').textContent = hasBoth
      ? String(Math.round(Math.acos(Math.max(-1, Math.min(1, dot / (mu * mv)))) * 180 / Math.PI * 10) / 10).replace('.', ',') + '\u00b0'
      : '\u2014';

    const perp = hasBoth && Math.abs(dot) < 1e-9;
    const badge = q('[data-r="badge"]');
    badge.hidden = !perp;
    if (perp) badge.textContent = 'u \u22a5 v \u00b7 dot product = 0';

    const cross = ux * vy - uy * vx;
    note.textContent = !hasBoth
      ? 'Salah satu vektor sedang nol \u2014 vektor nol tidak punya arah. Seret titiknya menjauh dari titik asal.'
      : !showRes
        ? 'Resultannya nol! Dua vektor sama besar dan berlawanan arah saling meniadakan \u2014 kondisi seimbang.'
        : perp
          ? 'Tegak lurus! Saat u \u22a5 v, berlaku |u+v|\u00b2 = |u|\u00b2 + |v|\u00b2 \u2014 Pythagoras hidup kembali dalam bahasa vektor.'
          : Math.abs(cross) < 1e-9
            ? (dot > 0
              ? 'Searah: resultannya memanjang di garis yang sama, |u+v| = |u| + |v|.'
              : 'Berlawanan arah pada satu garis: panjangnya saling mengurangi, |u+v| = | |u| \u2212 |v| |.')
            : 'Seret ujung panah biru (u) dan emas (v). Resultan hijau adalah diagonal jajaran genjang \u2014 itulah aturan jajaran genjang.';
  }

  /* --- Seret --- */
  let drag = null;
  const svgXY = e => {
    const r = svg.getBoundingClientRect();
    if (!r.width) return null;
    return { x: (e.clientX - r.left) * (SIZE / r.width), y: (e.clientY - r.top) * (SIZE / r.height) };
  };
  const toUnit = p => ({ x: clamp(snapHalf((p.x - CX) / U)), y: clamp(snapHalf((CY - p.y) / U)) });

  svg.addEventListener('pointerdown', e => {
    const p = svgXY(e); if (!p) return;
    const du = Math.hypot(p.x - sx(ux), p.y - sy(uy));
    const dv = Math.hypot(p.x - sx(vx), p.y - sy(vy));
    if (Math.min(du, dv) > 26) return;
    drag = du <= dv ? 'u' : 'v';
    try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    const t = toUnit(p);
    if (drag === 'u') { ux = t.x; uy = t.y; } else { vx = t.x; vy = t.y; }
    render(); e.preventDefault();
  });
  svg.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = svgXY(e); if (!p) return;
    const t = toUnit(p);
    if (drag === 'u') { ux = t.x; uy = t.y; } else { vx = t.x; vy = t.y; }
    render();
  });
  ['pointerup', 'pointercancel'].forEach(ev => svg.addEventListener(ev, () => { drag = null; }));

  render();
}

/* ==========================================================================
   SIMULASI 7 — Laboratorium Data (statistika.html)
   Seret titik data pada garis bilangan: rata-rata (biru) mengejar pencilan,
   median (emas) bergeming. Menunjukkan ketahanan median.
   ========================================================================== */
function initDataLab() {
  const host = document.getElementById('widget-statistika');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const W = 340, H = 200, L = 24, R = 316, BASE = 150, MINV = 0, MAXV = 20;
  const sx = v => L + v * ((R - L) / (MAXV - MINV));
  const clamp = v => Math.max(MINV, Math.min(MAXV, v));
  const fmt = v => {
    let s = String(Math.round(v * 100) / 100);
    if (s === '-0') s = '0';
    return s.replace('-', '\u2212').replace('.', ',');
  };

  let data = [1, 3, 4, 4, 6, 7, 10];

  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H, role: 'img',
    'aria-label': 'Garis bilangan dengan titik data yang bisa diseret, penanda rata-rata dan median'
  });
  // sumbu + tik
  svgEl('line', { x1: L, y1: BASE, x2: R, y2: BASE, class: 'st-axis' }, svg);
  for (let t = 0; t <= 20; t += 5) {
    svgEl('line', { x1: sx(t), y1: BASE, x2: sx(t), y2: BASE + 6, class: 'st-tick' }, svg);
    const lbl = svgEl('text', { x: sx(t), y: BASE + 20, class: 'st-ticklbl' }, svg);
    lbl.textContent = String(t);
  }

  const meanLn = svgEl('line', { class: 'st-meanline', y1: 34, y2: BASE }, svg);
  const medLn = svgEl('line', { class: 'st-medianline', y1: 34, y2: BASE }, svg);
  const meanLbl = svgEl('text', { class: 'st-meanlbl', y: 28 }, svg);
  const medLbl = svgEl('text', { class: 'st-medianlbl', y: 28 }, svg);
  meanLbl.textContent = '\u0078\u0304'; // x̄
  medLbl.textContent = 'Med';

  const dotG = svgEl('g', {}, svg);
  let dotPos = []; // {i, cx, cy}

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const chips = elDiv('chips');
  const presets = [
    ['Simetris', [2, 3, 4, 5, 6, 7, 8]],
    ['Ada Pencilan', [2, 3, 4, 4, 5, 6, 18]],
    ['Menumpuk', [5, 5, 5, 6, 6, 7, 8]],
    ['Merata', [1, 4, 7, 10, 13, 16, 19]]
  ];
  presets.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = p[0];
    b.addEventListener('click', () => { data = p[1].slice(); render(); });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  const readout = elDiv('readout',
    '<div><span>Rata-rata (x\u0304)</span><b data-r="mean"></b></div>' +
    '<div><span>Median</span><b data-r="med"></b></div>' +
    '<div><span>Modus</span><b data-r="mod"></b></div>' +
    '<div><span>Jangkauan</span><b data-r="range"></b></div>' +
    '<div><span>Simpangan baku</span><b data-r="sb"></b></div>');
  controls.appendChild(readout);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--signal)"></i>rata-rata</span>' +
    '<span><i class="dot" style="background:var(--medal)"></i>median</span>');
  legend.style.marginTop = '0.9rem';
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

  const median = arr => {
    const s = arr.slice().sort((x, y) => x - y);
    const n = s.length, m = Math.floor(n / 2);
    return n % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };
  const modus = arr => {
    const freq = {};
    arr.forEach(v => { freq[v] = (freq[v] || 0) + 1; });
    let max = 0;
    for (const k in freq) if (freq[k] > max) max = freq[k];
    if (max <= 1) return null;
    return Object.keys(freq).filter(k => freq[k] === max).map(Number).sort((a, b) => a - b);
  };

  function render() {
    const n = data.length;
    const mean = data.reduce((a, b) => a + b, 0) / n;
    const med = median(data);
    const mo = modus(data);
    const rng = Math.max.apply(null, data) - Math.min.apply(null, data);

    // titik data (tumpuk yang bernilai sama)
    dotG.innerHTML = '';
    dotPos = [];
    const seen = {};
    data.forEach((v, i) => {
      const level = seen[v] || 0;
      seen[v] = level + 1;
      const cx = sx(v), cy = BASE - 10 - level * 15;
      const c = svgEl('circle', { cx, cy, r: 6, class: 'st-dot' }, dotG);
      c.dataset.i = i;
      dotPos.push({ i, cx, cy });
    });

    meanLn.setAttribute('x1', sx(mean)); meanLn.setAttribute('x2', sx(mean));
    medLn.setAttribute('x1', sx(med)); medLn.setAttribute('x2', sx(med));
    meanLbl.setAttribute('x', sx(mean));
    medLbl.setAttribute('x', sx(med));
    // Hindari tumpang tindih label saat rata-rata ≈ median
    if (Math.abs(sx(mean) - sx(med)) < 22) {
      meanLbl.setAttribute('y', 20); medLbl.setAttribute('y', 30);
    } else {
      meanLbl.setAttribute('y', 28); medLbl.setAttribute('y', 28);
    }

    q('[data-r="mean"]').textContent = fmt(mean);
    q('[data-r="med"]').textContent = fmt(med);
    q('[data-r="mod"]').textContent = mo ? mo.map(fmt).join(', ') : '\u2014 (tak ada)';
    const ragam = data.reduce((a, b) => a + (b - mean) * (b - mean), 0) / n;
    q('[data-r="range"]').textContent = fmt(rng);
    q('[data-r="sb"]').textContent = fmt(Math.sqrt(ragam));

    const gap = mean - med;
    note.textContent = Math.abs(gap) < 0.5
      ? 'Rata-rata dan median hampir berimpit \u2014 tanda data cukup simetris, tanpa pencilan yang menarik ke satu sisi.'
      : gap > 0
        ? 'Rata-rata berada di kanan median: ada nilai besar (pencilan tinggi) yang menyeret rata-rata. Median bergeming \u2014 itulah kenapa median lebih tahan pencilan.'
        : 'Rata-rata berada di kiri median: ada nilai kecil yang menyeret rata-rata ke bawah. Perhatikan median tetap di tempatnya.';
  }

  /* --- Seret titik --- */
  let drag = null;
  const svgXY = e => {
    const r = svg.getBoundingClientRect();
    if (!r.width) return null;
    return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
  };
  svg.addEventListener('pointerdown', e => {
    const p = svgXY(e); if (!p) return;
    let best = null, bd = 1e9;
    dotPos.forEach(d => {
      const dist = Math.hypot(p.x - d.cx, p.y - d.cy);
      if (dist < bd) { bd = dist; best = d; }
    });
    if (!best || bd > 22) return;
    drag = best.i;
    try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    data[drag] = clamp(Math.round((p.x - L) / ((R - L) / (MAXV - MINV))));
    render(); e.preventDefault();
  });
  svg.addEventListener('pointermove', e => {
    if (drag === null) return;
    const p = svgXY(e); if (!p) return;
    data[drag] = clamp(Math.round((p.x - L) / ((R - L) / (MAXV - MINV))));
    render();
  });
  ['pointerup', 'pointercancel'].forEach(ev => svg.addEventListener(ev, () => { drag = null; }));

  render();
}

/* ==========================================================================
   SIMULASI 8 — Penjelajah Asimtot (limit.html)
   f(x) = (ax+b)/(cx+d): asimtot tegak x = −d/c, datar y = a/c.
   Saat ad − bc = 0 kurva runtuh menjadi garis datar berlubang.
   ========================================================================== */
function initAsimtotLab() {
  const host = document.getElementById('widget-asimtot');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, CX = 170, CY = 170, U = 26;
  const sx = x => CX + x * U;
  const sy = y => CY - y * U;
  const fmt = v => {
    let s = String(Math.round(v * 100) / 100);
    if (s === '-0') s = '0';
    return s.replace('-', '\u2212').replace('.', ',');
  };

  let a = 2, b = 1, c = 1, d = -2;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE, role: 'img',
    'aria-label': 'Grafik fungsi rasional dengan asimtot tegak dan datar yang bisa diubah'
  });
  for (let i = -6; i <= 6; i += 2) {
    if (i !== 0) {
      svgEl('line', { x1: sx(i), y1: sy(-6.5), x2: sx(i), y2: sy(6.5), class: 'pb-grid' }, svg);
      svgEl('line', { x1: sx(-6.5), y1: sy(i), x2: sx(6.5), y2: sy(i), class: 'pb-grid' }, svg);
    }
  }
  svgEl('line', { x1: 0, y1: sy(0), x2: SIZE, y2: sy(0), class: 'pb-axis' }, svg);
  svgEl('line', { x1: sx(0), y1: 0, x2: sx(0), y2: SIZE, class: 'pb-axis' }, svg);

  const vaLn = svgEl('line', { class: 'as-va', y1: 0, y2: SIZE }, svg);
  const haLn = svgEl('line', { class: 'as-ha', x1: 0, x2: SIZE }, svg);
  const curve = svgEl('path', { class: 'as-curve', d: '' }, svg);
  const hole = svgEl('circle', { class: 'as-hole', r: 5 }, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');

  const chips = elDiv('chips');
  const presets = [
    ['Klasik', 2, 1, 1, -2],
    ['Hiperbola 1/x', 0, 1, 1, 0],
    ['Berlubang', 2, 4, 1, 2],
    ['Garis Lurus', 1, 2, 0, 2]
  ];
  presets.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chip'; btn.textContent = p[0];
    btn.addEventListener('click', () => { a = p[1]; b = p[2]; c = p[3]; d = p[4]; syncSliders(); render(); });
    chips.appendChild(btn);
  });
  controls.appendChild(chips);

  const sliders = {};
  const mkSlider = (key, val, labelHtml) => {
    const row = elDiv('ctrl-row');
    row.innerHTML = '<label>' + labelHtml + '</label><output></output>';
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = '-3'; inp.max = '3'; inp.step = '0.5'; inp.value = String(val);
    inp.setAttribute('aria-label', 'koefisien ' + key);
    inp.addEventListener('input', () => {
      const v = parseFloat(inp.value);
      if (key === 'a') a = v; else if (key === 'b') b = v; else if (key === 'c') c = v; else d = v;
      render();
    });
    sliders[key] = inp;
    controls.appendChild(row);
    controls.appendChild(inp);
    row.querySelector('output').dataset.k = key;
  };
  mkSlider('a', a, 'a <span style="color:var(--chalk-mute)">(pembilang ax + b)</span>');
  mkSlider('b', b, 'b <span style="color:var(--chalk-mute)">(pembilang ax + b)</span>');
  mkSlider('c', c, 'c <span style="color:var(--chalk-mute)">(penyebut cx + d)</span>');
  mkSlider('d', d, 'd <span style="color:var(--chalk-mute)">(penyebut cx + d)</span>');

  const readout = elDiv('readout',
    '<div><span>Asimtot tegak</span><b data-r="va"></b></div>' +
    '<div><span>Asimtot datar</span><b data-r="ha"></b></div>' +
    '<div><span>Potong sumbu-Y</span><b data-r="icp"></b></div>' +
    '<div><span>ad \u2212 bc</span><b data-r="det"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--signal)"></i>kurva f(x)</span>' +
    '<span><i class="dot" style="background:var(--incorrect)"></i>asimtot tegak</span>' +
    '<span><i class="dot" style="background:var(--medal)"></i>asimtot datar</span>');
  legend.style.marginTop = '0.9rem';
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

  function syncSliders() {
    ['a', 'b', 'c', 'd'].forEach(k => {
      const v = k === 'a' ? a : k === 'b' ? b : k === 'c' ? c : d;
      if (sliders[k]) sliders[k].value = String(v);
    });
  }

  function render() {
    const dt = a * d - b * c;
    const eps = 0.001;
    const undef = Math.abs(c) < eps && Math.abs(d) < eps;
    const linear = !undef && Math.abs(c) < eps;
    const degen = Math.abs(c) >= eps && Math.abs(dt) < eps;
    const hasAsym = Math.abs(c) >= eps && !degen;

    // kurva: sampling dengan pemutusan di dekat asimtot & luar jendela
    let dPath = '', pen = false;
    if (!undef) {
      for (let x = -6.5; x <= 6.5; x += 0.05) {
        const den = c * x + d;
        if (Math.abs(den) < 0.04) { pen = false; continue; }
        const y = (a * x + b) / den;
        if (Math.abs(y) > 8) { pen = false; continue; }
        dPath += (pen ? ' L ' : ' M ') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1);
        pen = true;
      }
    }
    curve.setAttribute('d', dPath);
    curve.setAttribute('display', dPath ? '' : 'none');

    if (hasAsym) {
      const xv = -d / c, yh = a / c;
      vaLn.setAttribute('x1', sx(xv)); vaLn.setAttribute('x2', sx(xv));
      haLn.setAttribute('y1', sy(yh)); haLn.setAttribute('y2', sy(yh));
      vaLn.setAttribute('display', ''); haLn.setAttribute('display', '');
    } else {
      vaLn.setAttribute('display', 'none'); haLn.setAttribute('display', 'none');
    }

    if (degen) {
      hole.setAttribute('cx', sx(-d / c)); hole.setAttribute('cy', sy(a / c));
      hole.setAttribute('display', '');
    } else {
      hole.setAttribute('display', 'none');
    }

    q('[data-r="va"]').textContent = hasAsym ? 'x = ' + fmt(-d / c) : '\u2014';
    q('[data-r="ha"]').textContent = hasAsym ? 'y = ' + fmt(a / c) : '\u2014';
    q('[data-r="icp"]').textContent = Math.abs(d) >= eps ? '(0, ' + fmt(b / d) + ')' : '\u2014';
    q('[data-r="det"]').textContent = fmt(dt);

    const badge = q('[data-r="badge"]');
    badge.hidden = !degen;
    if (degen) badge.textContent = 'ad \u2212 bc = 0 \u00b7 kurva runtuh: garis datar berlubang!';

    note.textContent = undef
      ? 'Fungsi tak terdefinisi \u2014 penyebutnya nol untuk semua x. Geser c atau d menjauh dari nol.'
      : linear
        ? 'Tanpa asimtot: penyebutnya konstan, jadi f(x) = (ax + b)/d hanyalah garis lurus biasa. Asimtot lahir dari penyebut yang bisa menuju nol.'
        : degen
          ? 'Pembilang adalah kelipatan penyebut \u2014 keduanya saling tercoret, dan kurva runtuh menjadi garis datar y = a/c dengan satu lubang di x = \u2212d/c. Ini determinan lagi: ad \u2212 bc = 0!'
          : 'Kurva menempel makin dekat ke garis putus-putus, tapi tak pernah menyentuhnya \u2014 itulah asimtot. Geser slider dan perhatikan asimtot tegak x = \u2212d/c serta datar y = a/c ikut berpindah.';

    controls.querySelectorAll('output[data-k]').forEach(o => {
      const k = o.dataset.k;
      const v = k === 'a' ? a : k === 'b' ? b : k === 'c' ? c : d;
      o.textContent = fmt(v);
    });
  }

  render();
}

/* ==========================================================================
   SIMULASI 9 — Laboratorium Turunan (kalkulus.html)
   Geser titik di sepanjang kurva: garis singgung emas mengikuti, dan
   gradiennya = f'(x). Saat f'(x) = 0: titik stasioner.
   ========================================================================== */
function initTurunanLab() {
  const host = document.getElementById('widget-turunan');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, CX = 170, CY = 170, U = 38;
  const sx = x => CX + x * U;
  const sy = y => CY - y * U;
  const clamp = v => Math.max(-4, Math.min(4, v));
  const snap = v => Math.round(v * 4) / 4;
  const fmt = v => {
    let s = String(Math.round(v * 100) / 100);
    if (s === '-0') s = '0';
    return s.replace('-', '\u2212').replace('.', ',');
  };

  const FUNCS = {
    'Parabola': { f: x => x * x / 2 - 2, fp: x => x },
    'Kubik': { f: x => (x * x * x - 3 * x) / 2, fp: x => (3 * x * x - 3) / 2 },
    'Sinus': { f: x => 2 * Math.sin(x), fp: x => 2 * Math.cos(x) }
  };
  let cur = 'Parabola';
  let x0 = 1;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE, role: 'img',
    'aria-label': 'Kurva dengan titik yang bisa digeser dan garis singgung yang mengikutinya'
  });
  for (let i = -4; i <= 4; i++) {
    if (i !== 0) {
      svgEl('line', { x1: sx(i), y1: sy(-4.4), x2: sx(i), y2: sy(4.4), class: 'pb-grid' }, svg);
      svgEl('line', { x1: sx(-4.4), y1: sy(i), x2: sx(4.4), y2: sy(i), class: 'pb-grid' }, svg);
    }
  }
  svgEl('line', { x1: 0, y1: sy(0), x2: SIZE, y2: sy(0), class: 'pb-axis' }, svg);
  svgEl('line', { x1: sx(0), y1: 0, x2: sx(0), y2: SIZE, class: 'pb-axis' }, svg);

  const tangent = svgEl('line', { class: 'kl-tangent' }, svg);
  const curve = svgEl('path', { class: 'kl-curve', d: '' }, svg);
  const dot = svgEl('circle', { r: 7, fill: 'var(--signal)', stroke: 'var(--ink)', 'stroke-width': 2, style: 'cursor:grab' }, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');

  const chips = elDiv('chips');
  Object.keys(FUNCS).forEach(name => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chip'; btn.textContent = name;
    btn.addEventListener('click', () => { cur = name; drawCurve(); render(); });
    chips.appendChild(btn);
  });
  controls.appendChild(chips);

  const row = elDiv('ctrl-row');
  row.innerHTML = '<label>posisi x <span style="color:var(--chalk-mute)">(geser titiknya juga bisa)</span></label><output></output>';
  const slider = document.createElement('input');
  slider.type = 'range'; slider.min = '-4'; slider.max = '4'; slider.step = '0.25'; slider.value = String(x0);
  slider.setAttribute('aria-label', 'posisi x');
  slider.addEventListener('input', () => { x0 = parseFloat(slider.value); render(); });
  controls.appendChild(row);
  controls.appendChild(slider);
  const out = row.querySelector('output');

  const readout = elDiv('readout',
    '<div><span>Titik x</span><b data-r="x"></b></div>' +
    '<div><span>Nilai f(x)</span><b data-r="fx"></b></div>' +
    '<div><span>Gradien f\u2032(x)</span><b data-r="dfx"></b></div>' +
    '<div><span>Perilaku kurva</span><b data-r="mode"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

  const legend = elDiv('legend',
    '<span><i class="dot" style="background:var(--signal)"></i>kurva f(x)</span>' +
    '<span><i class="dot" style="background:var(--medal)"></i>garis singgung</span>');
  legend.style.marginTop = '0.9rem';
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

  function drawCurve() {
    const f = FUNCS[cur].f;
    let dPath = '', pen = false;
    for (let x = -4.3; x <= 4.3; x += 0.05) {
      const y = f(x);
      if (Math.abs(y) > 4.6) { pen = false; continue; }
      dPath += (pen ? ' L ' : ' M ') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1);
      pen = true;
    }
    curve.setAttribute('d', dPath);
  }

  function render() {
    const f = FUNCS[cur].f, fp = FUNCS[cur].fp;
    const y0 = f(x0), m = fp(x0);

    dot.setAttribute('cx', sx(x0));
    dot.setAttribute('cy', sy(y0));
    // garis singgung: melintasi seluruh jendela melalui (x0, y0) bergradien m
    const xa = -7, xb = 7;
    tangent.setAttribute('x1', sx(xa)); tangent.setAttribute('y1', sy(y0 + m * (xa - x0)));
    tangent.setAttribute('x2', sx(xb)); tangent.setAttribute('y2', sy(y0 + m * (xb - x0)));

    const flat = Math.abs(m) < 0.01;
    q('[data-r="x"]').textContent = fmt(x0);
    q('[data-r="fx"]').textContent = fmt(y0);
    q('[data-r="dfx"]').textContent = fmt(m);
    q('[data-r="mode"]').textContent = flat ? 'stasioner' : m > 0 ? 'naik \u2197' : 'turun \u2198';

    const badge = q('[data-r="badge"]');
    badge.hidden = !flat;
    if (flat) badge.textContent = 'f\u2032(x) = 0 \u00b7 titik stasioner \u2014 puncak atau lembah!';

    note.textContent = flat
      ? 'Garis singgungnya mendatar sempurna: di sinilah kurva berhenti sejenak sebelum berbalik arah \u2014 kandidat nilai maksimum atau minimum. Inilah alasan syarat f\u2032(x) = 0 di soal optimasi.'
      : m > 0
        ? 'Gradien positif: kurva sedang menanjak. Makin curam tanjakannya, makin besar nilai f\u2032(x) \u2014 turunan adalah ukuran kecepatan naiknya.'
        : 'Gradien negatif: kurva sedang menurun. Geser titiknya sampai garis singgung mendatar untuk menemukan titik stasioner.';

    out.textContent = fmt(x0);
    if (slider.value !== String(x0)) slider.value = String(x0);
  }

  /* --- Seret titik --- */
  let drag = false;
  const svgXY = e => {
    const r = svg.getBoundingClientRect();
    if (!r.width) return null;
    return { x: (e.clientX - r.left) * (SIZE / r.width), y: (e.clientY - r.top) * (SIZE / r.height) };
  };
  svg.addEventListener('pointerdown', e => {
    const p = svgXY(e); if (!p) return;
    if (Math.hypot(p.x - sx(x0), p.y - sy(FUNCS[cur].f(x0))) > 28) return;
    drag = true;
    try { svg.setPointerCapture(e.pointerId); } catch (err) {}
    x0 = clamp(snap((p.x - CX) / U));
    render(); e.preventDefault();
  });
  svg.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = svgXY(e); if (!p) return;
    x0 = clamp(snap((p.x - CX) / U));
    render();
  });
  ['pointerup', 'pointercancel'].forEach(ev => svg.addEventListener(ev, () => { drag = false; }));

  drawCurve();
  render();
}

/* ==========================================================================
   SIMULASI 10 — Skema Horner (aljabar.html)
   Geser k dan saksikan pembagian sintetik terisi: sel terakhir adalah sisa,
   dan sisa itu persis P(k) (Teorema Sisa). Sisa nol ⟹ (x − k) faktor.
   ========================================================================== */
function initHornerLab() {
  const host = document.getElementById('widget-horner');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SUP = { 2: '\u00b2', 3: '\u00b3' };
  const PRESETS = [
    ['Tiga Akar', [1, -6, 11, -6]],
    ['Akar Kembar', [1, 0, -3, 2]],
    ['Satu Akar', [1, -2, 1, -2]],
    ['Tanpa Akar Bulat', [1, 0, -1, -1]]
  ];
  let coef = PRESETS[0][1].slice();
  let k = 1;

  const num = v => String(v).replace('-', '\u2212');
  const polyStr = cs => {
    const deg = cs.length - 1;
    let out = '';
    cs.forEach((c, i) => {
      if (c === 0) return;
      const pw = deg - i, a = Math.abs(c);
      const sign = out === '' ? (c < 0 ? '\u2212' : '') : (c < 0 ? ' \u2212 ' : ' + ');
      let term = (a === 1 && pw > 0) ? '' : String(a);
      if (pw === 1) term += 'x';
      else if (pw > 1) term += 'x' + (SUP[pw] || pw);
      out += sign + term;
    });
    return out || '0';
  };
  const divStr = kk => kk === 0 ? 'x' : 'x ' + (kk > 0 ? '\u2212 ' : '+ ') + Math.abs(kk);

  /* --- Tabel --- */
  const wrap = elDiv('hn-wrap');
  const table = document.createElement('table');
  table.className = 'hn-table';
  table.setAttribute('aria-label', 'Skema pembagian sintetik Horner');
  wrap.appendChild(table);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');

  const chips = elDiv('chips');
  PRESETS.forEach(p => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chip'; btn.textContent = p[0];
    btn.addEventListener('click', () => { coef = p[1].slice(); render(); });
    chips.appendChild(btn);
  });
  controls.appendChild(chips);

  const row = elDiv('ctrl-row');
  row.innerHTML = '<label>pembagi (x \u2212 k), nilai k</label><output></output>';
  const slider = document.createElement('input');
  slider.type = 'range'; slider.min = '-4'; slider.max = '4'; slider.step = '1'; slider.value = String(k);
  slider.setAttribute('aria-label', 'nilai k');
  slider.addEventListener('input', () => { k = parseInt(slider.value, 10); render(); });
  controls.appendChild(row);
  controls.appendChild(slider);
  const out = row.querySelector('output');

  const readout = elDiv('readout',
    '<div><span>Suku banyak P(x)</span><b data-r="poly"></b></div>' +
    '<div><span>Dibagi</span><b data-r="div"></b></div>' +
    '<div><span>Hasil bagi</span><b data-r="bagi"></b></div>' +
    '<div><span>Sisa</span><b data-r="sisa"></b></div>' +
    '<div><span>Nilai P(k)</span><b data-r="pk"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

  const note = elDiv('w-note');
  controls.appendChild(note);

  const body = elDiv('widget-body');
  const canvas = elDiv('widget-canvas');
  canvas.appendChild(wrap);
  body.appendChild(canvas);
  body.appendChild(controls);
  mount.innerHTML = '';
  mount.appendChild(body);

  const q = sel => controls.querySelector(sel);

  function render() {
    const r0 = coef[0];
    const r1 = r0 * k + coef[1];
    const r2 = r1 * k + coef[2];
    const sisa = r2 * k + coef[3];
    const p1 = r0 * k, p2 = r1 * k, p3 = r2 * k;
    const habis = sisa === 0;

    table.innerHTML =
      '<tr class="hn-line">' +
        '<td class="hn-k">' + num(k) + '</td>' +
        coef.map(c => '<td class="hn-coef">' + num(c) + '</td>').join('') +
      '</tr>' +
      '<tr>' +
        '<td class="hn-cap">\u00d7 k \u2198</td>' +
        '<td class="hn-prod"></td>' +
        '<td class="hn-prod">' + num(p1) + '</td>' +
        '<td class="hn-prod">' + num(p2) + '</td>' +
        '<td class="hn-prod">' + num(p3) + '</td>' +
      '</tr>' +
      '<tr>' +
        '<td class="hn-cap">jumlah \u2193</td>' +
        '<td class="hn-res" data-hn="r0">' + num(r0) + '</td>' +
        '<td class="hn-res" data-hn="r1">' + num(r1) + '</td>' +
        '<td class="hn-res" data-hn="r2">' + num(r2) + '</td>' +
        '<td class="hn-sisa' + (habis ? ' zero' : '') + '" data-hn="sisa">' + num(sisa) + '</td>' +
      '</tr>';

    q('[data-r="poly"]').textContent = polyStr(coef);
    q('[data-r="div"]').textContent = '(' + divStr(k) + ')';
    q('[data-r="bagi"]').textContent = polyStr([r0, r1, r2]);
    q('[data-r="sisa"]').textContent = num(sisa);
    q('[data-r="pk"]').textContent = num(sisa);

    const badge = q('[data-r="badge"]');
    badge.hidden = !habis;
    if (habis) badge.textContent = 'sisa = 0 \u00b7 (' + divStr(k) + ') adalah faktor P(x)!';

    note.textContent = habis
      ? 'Sisa nol! Menurut Teorema Faktor, (' + divStr(k) + ') membagi habis P(x) \u2014 artinya ' + num(k) + ' adalah salah satu akarnya. Tiga sel biru di baris bawah adalah koefisien hasil baginya.'
      : 'Sel emas di ujung baris bawah adalah sisanya \u2014 dan perhatikan, nilainya persis sama dengan P(k). Itulah Teorema Sisa. Geser k sampai sisanya nol untuk memergoki sebuah akar.';

    out.textContent = num(k);
    if (slider.value !== String(k)) slider.value = String(k);
  }

  render();
}

/* ==========================================================================
   SIMULASI 11 — Lingkaran Analitik (geometri.html)
   Geser pusat dan jari-jari; bentuk baku dan bentuk umum bergerak bersamaan,
   memperlihatkan bahwa A = -2a, B = -2b, C = a^2 + b^2 - r^2.
   ========================================================================== */
function initCircleLab() {
  const host = document.getElementById('widget-lingkaran-analitik');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, O = 170, U = 18.75;
  const sx = x => O + x * U;
  const sy = y => O - y * U;
  const num = v => String(v).replace('-', '\u2212');

  const term = (coef, v) => {
    if (coef === 0) return '';
    const mag = Math.abs(coef);
    return (coef < 0 ? ' \u2212 ' : ' + ') + ((mag === 1 && v) ? '' : mag) + v;
  };
  const bakuTerm = (v, c) =>
    c === 0 ? v + '\u00b2' : '(' + v + (c > 0 ? ' \u2212 ' : ' + ') + Math.abs(c) + ')\u00b2';

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    class: 'ca-svg',
    role: 'img',
    'aria-label': 'Bidang koordinat dengan lingkaran yang dapat diatur pusat dan jari-jarinya'
  });
  for (let i = -8; i <= 8; i++) {
    if (i === 0) continue;
    svgEl('line', { x1: sx(i), y1: sy(-8), x2: sx(i), y2: sy(8), class: 'ca-grid' }, svg);
    svgEl('line', { x1: sx(-8), y1: sy(i), x2: sx(8), y2: sy(i), class: 'ca-grid' }, svg);
  }
  svgEl('line', { x1: sx(-8), y1: sy(0), x2: sx(8), y2: sy(0), class: 'ca-axis' }, svg);
  svgEl('line', { x1: sx(0), y1: sy(-8), x2: sx(0), y2: sy(8), class: 'ca-axis' }, svg);
  [[sx(5) - 3, sy(0) + 15, '5'], [sx(-5) - 11, sy(0) + 15, '\u22125'],
   [sx(0) + 7, sy(5) + 4, '5'], [sx(0) + 7, sy(-5) + 4, '\u22125']].forEach(t => {
    const lbl = svgEl('text', { x: t[0], y: t[1], class: 'w-lbl' }, svg);
    lbl.textContent = t[2];
  });
  const circ = svgEl('circle', { cx: O, cy: O, r: 0, class: 'ca-circle' }, svg);
  const radLine = svgEl('line', { x1: O, y1: O, x2: O, y2: O, class: 'ca-rad' }, svg);
  const ctr = svgEl('circle', { cx: O, cy: O, r: 4.5, class: 'ca-center' }, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const S = {};

  const PRESETS = [
    ['Pusat di O', 0, 0, 3],
    ['Menyinggung Sumbu-X', 2, 3, 3],
    ['Melalui O', 3, 4, 5],
    ['Menyinggung Sumbu-Y', -2, 1, 2]
  ];
  const chips = elDiv('chips');
  PRESETS.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = p[0];
    b.addEventListener('click', () => {
      S.a.inp.value = String(p[1]);
      S.b.inp.value = String(p[2]);
      S.r.inp.value = String(p[3]);
      render();
    });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  function mk(key, label, min, max, val) {
    const row = elDiv('ctrl-row');
    row.innerHTML = '<label>' + label + '</label><output></output>';
    const inp = document.createElement('input');
    inp.type = 'range';
    inp.min = String(min); inp.max = String(max); inp.step = '1'; inp.value = String(val);
    inp.setAttribute('aria-label', label);
    inp.addEventListener('input', render);
    controls.appendChild(row);
    controls.appendChild(inp);
    S[key] = { inp: inp, out: row.querySelector('output') };
  }
  mk('a', 'Pusat a (mendatar)', -5, 5, 0);
  mk('b', 'Pusat b (tegak)', -5, 5, 0);
  mk('r', 'Jari-jari r', 1, 5, 3);

  const readout = elDiv('readout',
    '<div class="full"><span>Bentuk baku</span><b data-r="baku"></b></div>' +
    '<div class="full"><span>Bentuk umum</span><b data-r="umum"></b></div>' +
    '<div><span>Pusat</span><b data-r="pusat"></b></div>' +
    '<div><span>Jari-jari</span><b data-r="jari"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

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

  function render() {
    const a = parseInt(S.a.inp.value, 10);
    const b = parseInt(S.b.inp.value, 10);
    const r = parseInt(S.r.inp.value, 10);
    S.a.out.textContent = 'a = ' + num(a);
    S.b.out.textContent = 'b = ' + num(b);
    S.r.out.textContent = 'r = ' + r;

    circ.setAttribute('cx', sx(a)); circ.setAttribute('cy', sy(b));
    circ.setAttribute('r', (r * U).toFixed(1));
    ctr.setAttribute('cx', sx(a)); ctr.setAttribute('cy', sy(b));
    radLine.setAttribute('x1', sx(a)); radLine.setAttribute('y1', sy(b));
    radLine.setAttribute('x2', sx(a + r)); radLine.setAttribute('y2', sy(b));

    const A = -2 * a, B = -2 * b, Cc = a * a + b * b - r * r;
    q('[data-r="baku"]').textContent =
      bakuTerm('x', a) + ' + ' + bakuTerm('y', b) + ' = ' + (r * r);
    q('[data-r="umum"]').textContent =
      'x\u00b2 + y\u00b2' + term(A, 'x') + term(B, 'y') + term(Cc, '') + ' = 0';
    q('[data-r="pusat"]').textContent = '(' + num(a) + ', ' + num(b) + ')';
    q('[data-r="jari"]').textContent = String(r);

    let bd = '';
    if (a === 0 && b === 0) bd = 'berpusat di titik asal O';
    else if (Cc === 0) bd = 'melalui titik asal O';
    else if (Math.abs(b) === r) bd = 'menyinggung sumbu-X';
    else if (Math.abs(a) === r) bd = 'menyinggung sumbu-Y';
    const badge = q('[data-r="badge"]');
    badge.hidden = bd === '';
    if (bd) badge.textContent = bd;

    note.textContent = 'Bentuk umum lahir dari menjabarkan bentuk baku: A = \u22122a = ' + num(A) +
      ', B = \u22122b = ' + num(B) + ', dan C = a\u00b2 + b\u00b2 \u2212 r\u00b2 = ' + num(Cc) +
      '. Karena itu pusatnya selalu bisa dibaca balik sebagai (\u2212A/2, \u2212B/2).';
  }

  render();
}

/* ==========================================================================
   SIMULASI 12 — Laboratorium Benda Putar (kalkulus.html)
   Daerah di bawah kurva dicerminkan terhadap sumbu-X untuk membayangkan
   bendanya, lalu volumenya dihitung langsung dengan V = pi * integral y^2 dx.
   ========================================================================== */
function initVolumeLab() {
  const host = document.getElementById('widget-benda-putar');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const W = 340, H = 300, X0 = 32, AX = 150, SPAN = 284, HMAX = 96;
  const fmt = v => String(Math.round(v * 100) / 100).replace('.', ',');

  const PRESETS = [
    { name: 'Garis y = x', label: 'y = x', kuad: 'x\u00b2', f: x => x,
      vol: b => b * b * b / 3,
      cek: b => 'Bendanya kerucut berjari-jari ' + b + ' dan tinggi ' + b +
        '. Rumus bangun ruang \u2153\u03c0r\u00b2t memberi ' + fmt(b * b * b / 3) +
        '\u03c0 \u2014 sama persis dengan hasil integralnya.' },
    { name: 'Konstan y = 2', label: 'y = 2', kuad: '4', f: () => 2,
      vol: b => 4 * b,
      cek: b => 'Bendanya tabung berjari-jari 2 dan tinggi ' + b +
        '. Rumus \u03c0r\u00b2t memberi ' + fmt(4 * b) + '\u03c0 \u2014 cocok.' },
    { name: 'Akar y = \u221ax', label: 'y = \u221ax', kuad: 'x', f: x => Math.sqrt(x),
      vol: b => b * b / 2,
      cek: () => 'Mengkuadratkan \u221ax justru menyederhanakan: integralnya tinggal \u222bx dx. ' +
        'Itulah sebabnya soal benda putar sering memakai fungsi akar.' },
    { name: 'Parabola y = x\u00b2', label: 'y = x\u00b2', kuad: 'x\u2074', f: x => x * x,
      vol: b => Math.pow(b, 5) / 5,
      cek: () => 'Pangkatnya berlipat: y = x\u00b2 dikuadratkan menjadi x\u2074, sehingga volumenya tumbuh ' +
        'jauh lebih cepat daripada luas daerahnya.' }
  ];
  let pre = 0, b = 3;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'vr-svg',
    role: 'img',
    'aria-label': 'Daerah di bawah kurva beserta bayangan cerminnya untuk membayangkan benda putar'
  });
  const fillTop = svgEl('path', { d: '', class: 'vr-fill' }, svg);
  const fillBot = svgEl('path', { d: '', class: 'vr-fill mirror' }, svg);
  svgEl('line', { x1: X0 - 12, y1: AX, x2: X0 + SPAN + 8, y2: AX, class: 'vr-axis' }, svg);
  svgEl('line', { x1: X0, y1: 28, x2: X0, y2: H - 28, class: 'vr-axis' }, svg);
  const curveTop = svgEl('path', { d: '', class: 'vr-curve' }, svg);
  const curveBot = svgEl('path', { d: '', class: 'vr-curve mirror' }, svg);
  const cap = svgEl('line', { x1: 0, y1: 0, x2: 0, y2: 0, class: 'vr-cap' }, svg);
  const lblB = svgEl('text', { x: 0, y: AX + 18, class: 'w-lbl' }, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const chips = elDiv('chips');
  PRESETS.forEach((p, i) => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'chip'; btn.textContent = p.name;
    btn.addEventListener('click', () => { pre = i; render(); });
    chips.appendChild(btn);
  });
  controls.appendChild(chips);

  const row = elDiv('ctrl-row');
  row.innerHTML = '<label>Batas atas b</label><output></output>';
  const slider = document.createElement('input');
  slider.type = 'range'; slider.min = '1'; slider.max = '5'; slider.step = '1'; slider.value = String(b);
  slider.setAttribute('aria-label', 'Batas atas b');
  slider.addEventListener('input', () => { b = parseInt(slider.value, 10); render(); });
  controls.appendChild(row);
  controls.appendChild(slider);
  const out = row.querySelector('output');

  const readout = elDiv('readout',
    '<div><span>Kurva</span><b data-r="fungsi"></b></div>' +
    '<div><span>Batas</span><b data-r="batas"></b></div>' +
    '<div class="full"><span>Rumus</span><b data-r="rumus"></b></div>' +
    '<div><span>Volume</span><b data-r="volume"></b></div>');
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

  function render() {
    const P = PRESETS[pre];
    const N = 60;
    let ymax = 0;
    for (let i = 0; i <= N; i++) ymax = Math.max(ymax, P.f(b * i / N));
    if (ymax <= 0) ymax = 1;
    const kx = SPAN / b, ky = HMAX / ymax;
    const px = x => X0 + x * kx;
    const py = y => AX - y * ky;

    let up = '', dn = '';
    for (let i = 0; i <= N; i++) {
      const x = b * i / N, y = P.f(x);
      up += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + py(y).toFixed(1);
      dn += (i ? ' L ' : 'M ') + px(x).toFixed(1) + ' ' + (AX + (AX - py(y))).toFixed(1);
    }
    curveTop.setAttribute('d', up);
    curveBot.setAttribute('d', dn);
    fillTop.setAttribute('d', up + ' L ' + px(b).toFixed(1) + ' ' + AX + ' L ' + X0 + ' ' + AX + ' Z');
    fillBot.setAttribute('d', dn + ' L ' + px(b).toFixed(1) + ' ' + AX + ' L ' + X0 + ' ' + AX + ' Z');
    cap.setAttribute('x1', px(b).toFixed(1));
    cap.setAttribute('y1', py(P.f(b)).toFixed(1));
    cap.setAttribute('x2', px(b).toFixed(1));
    cap.setAttribute('y2', (AX + (AX - py(P.f(b)))).toFixed(1));
    lblB.setAttribute('x', px(b) - 4);
    lblB.textContent = String(b);

    out.textContent = 'b = ' + b;
    q('[data-r="fungsi"]').textContent = P.label;
    q('[data-r="batas"]').textContent = '0 sampai ' + b;
    q('[data-r="rumus"]').textContent = '\u03c0 \u222b ' + P.kuad + ' dx, dari 0 sampai ' + b;
    q('[data-r="volume"]').textContent = fmt(P.vol(b)) + '\u03c0';
    note.textContent = P.cek(b);
  }

  render();
}

/* ==========================================================================
   SIMULASI 13 — Laboratorium Daerah Penyelesaian (aljabar.html)
   Irisan beberapa setengah bidang dihitung langsung: setiap pasang garis
   batas dipotongkan, titik yang memenuhi SEMUA kendala disimpan sebagai
   titik pojok, lalu diurutkan melingkar menjadi poligon.
   ========================================================================== */
function initRegionLab() {
  const host = document.getElementById('widget-daerah');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, OX = 36, OY = 304, U = 27, VMAX = 10, EPS = 1e-9;
  const px = x => OX + x * U;
  const py = y => OY - y * U;
  const fmt = v => String(Math.round(v * 100) / 100).replace('.', ',');
  const pt = p => '(' + fmt(p.x) + ', ' + fmt(p.y) + ')';

  /* Kendala ditulis a·x + b·y (op) c; disimpan ternormalisasi jadi a·x + b·y <= c */
  const K = (a, b, op, c) => ({ a: a, b: b, op: op, c: c });
  const norm = k => k.op === '\u2265' ? { a: -k.a, b: -k.b, c: -k.c } : { a: k.a, b: k.b, c: k.c };
  const teks = k => {
    const kiri = (k.a === 0 ? '' : (k.a === 1 ? 'x' : k.a === -1 ? '\u2212x' : k.a + 'x')) +
      (k.b === 0 ? '' : (k.a === 0 ? (k.b === 1 ? 'y' : k.b === -1 ? '\u2212y' : k.b + 'y')
        : (k.b > 0 ? ' + ' : ' \u2212 ') + (Math.abs(k.b) === 1 ? 'y' : Math.abs(k.b) + 'y')));
    return kiri + ' ' + k.op + ' ' + String(k.c).replace('-', '\u2212');
  };

  const PRESETS = [
    { name: 'Segitiga', base: [K(1, 0, '\u2265', 0), K(0, 1, '\u2265', 0)], akhir: [1, 1, '\u2264'], k: 4 },
    { name: 'Dua Kendala', base: [K(1, 0, '\u2265', 0), K(0, 1, '\u2265', 0), K(2, 1, '\u2264', 8)], akhir: [1, 2, '\u2264'], k: 10 },
    { name: 'Berbatas x', base: [K(1, 0, '\u2265', 0), K(0, 1, '\u2265', 0), K(1, 1, '\u2264', 6)], akhir: [1, 0, '\u2264'], k: 3 },
    { name: 'Tanpa Irisan', base: [K(1, 0, '\u2265', 0), K(0, 1, '\u2265', 0), K(1, 1, '\u2264', 2)], akhir: [1, 1, '\u2265'], k: 5 }
  ];
  let pre = 0, kVal = PRESETS[0].k;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    class: 'fr-svg',
    role: 'img',
    'aria-label': 'Bidang koordinat dengan daerah penyelesaian sistem pertidaksamaan linear'
  });
  for (let i = 1; i <= VMAX; i++) {
    svgEl('line', { x1: px(i), y1: py(0), x2: px(i), y2: py(VMAX), class: 'fr-grid' }, svg);
    svgEl('line', { x1: px(0), y1: py(i), x2: px(VMAX), y2: py(i), class: 'fr-grid' }, svg);
  }
  svgEl('line', { x1: px(0) - 10, y1: py(0), x2: px(VMAX) + 8, y2: py(0), class: 'fr-axis' }, svg);
  svgEl('line', { x1: px(0), y1: py(0) + 10, x2: px(0), y2: py(VMAX) - 8, class: 'fr-axis' }, svg);
  [[px(5) - 3, py(0) + 16, '5'], [px(10) - 6, py(0) + 16, '10'],
   [px(0) - 14, py(5) + 4, '5'], [px(0) - 20, py(10) + 4, '10']].forEach(t => {
    const lbl = svgEl('text', { x: t[0], y: t[1], class: 'w-lbl' }, svg);
    lbl.textContent = t[2];
  });
  const lineLayer = svgEl('g', {}, svg);
  const poly = svgEl('polygon', { points: '', class: 'fr-poly' }, svg);
  const dotLayer = svgEl('g', {}, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const chips = elDiv('chips');
  PRESETS.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = p.name;
    b.addEventListener('click', () => { pre = i; kVal = p.k; slider.value = String(kVal); render(); });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  const row = elDiv('ctrl-row');
  row.innerHTML = '<label>Batas kendala terakhir</label><output></output>';
  const slider = document.createElement('input');
  slider.type = 'range'; slider.min = '0'; slider.max = '10'; slider.step = '1'; slider.value = String(kVal);
  slider.setAttribute('aria-label', 'Batas kendala terakhir');
  slider.addEventListener('input', () => { kVal = parseInt(slider.value, 10); render(); });
  controls.appendChild(row);
  controls.appendChild(slider);
  const out = row.querySelector('output');

  const readout = elDiv('readout',
    '<div class="full"><span>Sistem pertidaksamaan</span><b data-r="sistem"></b></div>' +
    '<div><span>Banyak titik pojok</span><b data-r="banyak"></b></div>' +
    '<div><span>Maks f = 3x + 2y</span><b data-r="maks"></b></div>' +
    '<div class="full"><span>Titik pojok</span><b data-r="pojok"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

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

  /* Potongan garis batas dengan kotak tampilan, untuk digambar */
  function ruas(n) {
    const cand = [];
    const push = (x, y) => {
      if (x >= -EPS && x <= VMAX + EPS && y >= -EPS && y <= VMAX + EPS) cand.push({ x: x, y: y });
    };
    if (Math.abs(n.b) > EPS) { push(0, n.c / n.b); push(VMAX, (n.c - n.a * VMAX) / n.b); }
    if (Math.abs(n.a) > EPS) { push(n.c / n.a, 0); push((n.c - n.b * VMAX) / n.a, VMAX); }
    if (cand.length < 2) return null;
    let best = null, jauh = -1;
    for (let i = 0; i < cand.length; i++) {
      for (let j = i + 1; j < cand.length; j++) {
        const d = Math.hypot(cand[i].x - cand[j].x, cand[i].y - cand[j].y);
        if (d > jauh) { jauh = d; best = [cand[i], cand[j]]; }
      }
    }
    return jauh > EPS ? best : null;
  }

  function render() {
    const P = PRESETS[pre];
    const kendala = P.base.concat([K(P.akhir[0], P.akhir[1], P.akhir[2], kVal)]);
    const N = kendala.map(norm);

    /* Titik pojok = perpotongan tiap pasang garis yang memenuhi semua kendala */
    const sudut = [];
    for (let i = 0; i < N.length; i++) {
      for (let j = i + 1; j < N.length; j++) {
        const det = N[i].a * N[j].b - N[j].a * N[i].b;
        if (Math.abs(det) < EPS) continue;
        const x = (N[i].c * N[j].b - N[j].c * N[i].b) / det;
        const y = (N[i].a * N[j].c - N[j].a * N[i].c) / det;
        if (N.every(n => n.a * x + n.b * y <= n.c + 1e-7)) {
          const kunci = x.toFixed(6) + ',' + y.toFixed(6);
          if (!sudut.some(s => s.kunci === kunci)) sudut.push({ x: x, y: y, kunci: kunci });
        }
      }
    }
    if (sudut.length > 2) {
      const cx = sudut.reduce((a, s) => a + s.x, 0) / sudut.length;
      const cy = sudut.reduce((a, s) => a + s.y, 0) / sudut.length;
      sudut.sort((p1, p2) => Math.atan2(p1.y - cy, p1.x - cx) - Math.atan2(p2.y - cy, p2.x - cx));
    }

    /* Gambar */
    lineLayer.innerHTML = '';
    N.forEach(n => {
      const r = ruas(n);
      if (r) svgEl('line', {
        x1: px(r[0].x), y1: py(r[0].y), x2: px(r[1].x), y2: py(r[1].y), class: 'fr-line'
      }, lineLayer);
    });
    poly.setAttribute('points', sudut.map(s => px(s.x).toFixed(1) + ',' + py(s.y).toFixed(1)).join(' '));
    dotLayer.innerHTML = '';
    sudut.forEach(s => svgEl('circle', { cx: px(s.x), cy: py(s.y), r: 4.5, class: 'fr-vertex' }, dotLayer));

    /* Panel */
    out.textContent = 'batas = ' + kVal;
    q('[data-r="sistem"]').textContent = kendala.map(teks).join(',  ');
    q('[data-r="banyak"]').textContent = String(sudut.length);
    q('[data-r="pojok"]').textContent = sudut.length ? sudut.map(pt).join('  \u00b7  ') : '\u2014';

    const kosong = sudut.length === 0;
    let maks = null;
    sudut.forEach(s => {
      const f = 3 * s.x + 2 * s.y;
      if (maks === null || f > maks.f + EPS) maks = { f: f, s: s };
    });
    q('[data-r="maks"]').textContent = maks ? fmt(maks.f) : '\u2014';

    const badge = q('[data-r="badge"]');
    badge.hidden = !kosong;
    if (kosong) badge.textContent = 'irisannya kosong \u00b7 tidak ada penyelesaian';

    note.textContent = kosong
      ? 'Kendala-kendalanya saling bertentangan, jadi tak ada satu pun titik yang memenuhi semuanya. Geser batasnya sampai daerahnya muncul kembali.'
      : 'Program linear tak perlu menguji seluruh daerah \u2014 cukup titik pojoknya. Di sini f = 3x + 2y mencapai ' +
        fmt(maks.f) + ' di titik ' + pt(maks.s) + '.';
  }

  render();
}

/* ==========================================================================
   SIMULASI 14 — Laboratorium Transformasi (geometri.html)
   Sebuah segitiga siku-siku tak simetris dipetakan oleh transformasi terpilih,
   diulang n kali. Karena bangunnya tak simetris, pencerminan benar-benar
   terlihat membalik. Lencana menyala saat komposisinya kembali jadi identitas.
   ========================================================================== */
function initTransformLab() {
  const host = document.getElementById('widget-transformasi');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const SIZE = 340, C0 = 170, SPAN = 148;
  const fmt = v => {
    let t = String(Math.round(v * 100) / 100);
    if (t === '-0') t = '0';
    return t.replace('-', '\u2212');
  };
  const tp = p => '(' + fmt(p.x) + ', ' + fmt(p.y) + ')';

  const ASLI = [{ x: 1, y: 1 }, { x: 4, y: 1 }, { x: 1, y: 3 }];
  const luas = pts => Math.abs(pts.reduce((s, p, i) => {
    const q = pts[(i + 1) % pts.length];
    return s + p.x * q.y - q.x * p.y;
  }, 0)) / 2;

  const TRANS = [
    { nama: 'Translasi (3, 2)', aturan: '(x + 3, y + 2)', m: null,
      f: p => ({ x: p.x + 3, y: p.y + 2 }) },
    { nama: 'Refleksi Sumbu-X', aturan: '(x, \u2212y)', m: [1, 0, 0, -1],
      f: p => ({ x: p.x, y: -p.y }) },
    { nama: 'Refleksi y = x', aturan: '(y, x)', m: [0, 1, 1, 0],
      f: p => ({ x: p.y, y: p.x }) },
    { nama: 'Rotasi 90\u00b0', aturan: '(\u2212y, x)', m: [0, -1, 1, 0],
      f: p => ({ x: -p.y, y: p.x }) },
    { nama: 'Rotasi 180\u00b0', aturan: '(\u2212x, \u2212y)', m: [-1, 0, 0, -1],
      f: p => ({ x: -p.x, y: -p.y }) },
    { nama: 'Dilatasi 2\u00d7', aturan: '(2x, 2y)', m: [2, 0, 0, 2],
      f: p => ({ x: 2 * p.x, y: 2 * p.y }) }
  ];
  let pre = 3, n = 1;

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + SIZE + ' ' + SIZE,
    class: 'tf-svg',
    role: 'img',
    'aria-label': 'Bidang koordinat memperlihatkan sebuah segitiga beserta bayangannya setelah transformasi'
  });
  const gridLayer = svgEl('g', {}, svg);
  const axisX = svgEl('line', { class: 'tf-axis' }, svg);
  const axisY = svgEl('line', { class: 'tf-axis' }, svg);
  const poliAsli = svgEl('polygon', { points: '', class: 'tf-asli' }, svg);
  const poliBayangan = svgEl('polygon', { points: '', class: 'tf-bayangan' }, svg);
  const dotLayer = svgEl('g', {}, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const chips = elDiv('chips');
  TRANS.forEach((t, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = t.nama;
    b.addEventListener('click', () => { pre = i; render(); });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  const row = elDiv('ctrl-row');
  row.innerHTML = '<label>Diterapkan berulang</label><output></output>';
  const slider = document.createElement('input');
  slider.type = 'range'; slider.min = '1'; slider.max = '4'; slider.step = '1'; slider.value = '1';
  slider.setAttribute('aria-label', 'Banyak pengulangan transformasi');
  slider.addEventListener('input', () => { n = parseInt(slider.value, 10); render(); });
  controls.appendChild(row);
  controls.appendChild(slider);
  const out = row.querySelector('output');

  const readout = elDiv('readout',
    '<div><span>Aturan</span><b data-r="aturan"></b></div>' +
    '<div><span>Matriks</span><b data-r="matriks"></b></div>' +
    '<div class="full"><span>Bayangan titik sudut</span><b data-r="bayangan"></b></div>' +
    '<div><span>Luas asli</span><b data-r="luas-asli"></b></div>' +
    '<div><span>Luas bayangan</span><b data-r="luas"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge" hidden></span>';
  controls.appendChild(badgeWrap);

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

  function render() {
    const T = TRANS[pre];
    let img = ASLI.slice();
    for (let i = 0; i < n; i++) img = img.map(T.f);

    /* Skala otomatis agar bangun asli dan bayangannya selalu muat */
    let R = 5;
    ASLI.concat(img).forEach(p => { R = Math.max(R, Math.abs(p.x) + 1, Math.abs(p.y) + 1); });
    R = Math.ceil(R);
    const U = SPAN / R;
    const sx = x => C0 + x * U;
    const sy = y => C0 - y * U;
    const step = R <= 6 ? 1 : R <= 12 ? 2 : R <= 30 ? 5 : 10;

    gridLayer.innerHTML = '';
    for (let i = -R; i <= R; i += step) {
      if (i === 0) continue;
      svgEl('line', { x1: sx(i), y1: sy(-R), x2: sx(i), y2: sy(R), class: 'tf-grid' }, gridLayer);
      svgEl('line', { x1: sx(-R), y1: sy(i), x2: sx(R), y2: sy(i), class: 'tf-grid' }, gridLayer);
    }
    axisX.setAttribute('x1', sx(-R)); axisX.setAttribute('y1', sy(0));
    axisX.setAttribute('x2', sx(R)); axisX.setAttribute('y2', sy(0));
    axisY.setAttribute('x1', sx(0)); axisY.setAttribute('y1', sy(-R));
    axisY.setAttribute('x2', sx(0)); axisY.setAttribute('y2', sy(R));

    const pts = arr => arr.map(p => sx(p.x).toFixed(1) + ',' + sy(p.y).toFixed(1)).join(' ');
    poliAsli.setAttribute('points', pts(ASLI));
    poliBayangan.setAttribute('points', pts(img));
    dotLayer.innerHTML = '';
    ASLI.forEach(p => svgEl('circle', { cx: sx(p.x), cy: sy(p.y), r: 3, class: 'tf-titik asal' }, dotLayer));
    img.forEach(p => svgEl('circle', { cx: sx(p.x), cy: sy(p.y), r: 4, class: 'tf-titik' }, dotLayer));

    /* Panel */
    out.textContent = n + '\u00d7';
    q('[data-r="aturan"]').textContent = '(x, y) \u2192 ' + T.aturan;
    q('[data-r="matriks"]').innerHTML = T.m
      ? '<span class="tf-mat">' + fmt(T.m[0]) + '&nbsp;&nbsp;' + fmt(T.m[1]) + '<br>' +
        fmt(T.m[2]) + '&nbsp;&nbsp;' + fmt(T.m[3]) + '</span>'
      : '\u2014 bukan perkalian';
    q('[data-r="bayangan"]').textContent = img.map(tp).join('  \u00b7  ');
    q('[data-r="luas-asli"]').textContent = fmt(luas(ASLI));
    q('[data-r="luas"]').textContent = fmt(luas(img));

    const kembali = img.every((p, i) =>
      Math.abs(p.x - ASLI[i].x) < 1e-9 && Math.abs(p.y - ASLI[i].y) < 1e-9);
    const badge = q('[data-r="badge"]');
    badge.hidden = !kembali;
    if (kembali) badge.textContent = 'kembali ke bentuk semula \u00b7 identitas';

    note.textContent = kembali
      ? 'Diterapkan ' + n + ' kali, transformasi ini membatalkan dirinya sendiri dan bangunnya kembali persis ke tempat asal.'
      : (T.m === null
        ? 'Translasi menggeser tanpa mengubah bentuk, ukuran, maupun arah hadapnya \u2014 dan karena tidak mempertahankan titik asal, ia tak bisa ditulis sebagai perkalian matriks 2\u00d72.'
        : (luas(img) === luas(ASLI)
          ? 'Luasnya tetap ' + fmt(luas(ASLI)) + ' satuan: pencerminan dan rotasi memindahkan bangun tanpa mengubah ukurannya.'
          : 'Setiap panjang terkali 2, sehingga luasnya terkali 2\u00b2 = 4 tiap penerapan \u2014 kini ' +
            fmt(luas(img)) + ' satuan.'));
  }

  render();
}

/* ==========================================================================
   SIMULASI 15 — Laboratorium Model Fungsi (prakalkulus.html)
   Empat kumpulan data nyata. Selisih, selisih kedua, dan rasionya dihitung
   berdampingan supaya terlihat MANA yang tetap — dari situlah keluarga
   modelnya ditentukan, lalu parameternya dibaca balik dari data.
   ========================================================================== */
function initModelLab() {
  const host = document.getElementById('widget-model');
  if (!host) return;
  const mount = host.querySelector('.widget-mount');
  if (!mount) return;

  const W = 340, H = 250, PL = 40, PR = 12, PT = 16, PB = 32;
  const XMAX = 8;

  const num = v => {
    let t = String(Math.round(v * 1000) / 1000);
    if (t === '-0') t = '0';
    return t.replace('-', '\u2212').replace('.', ',');
  };
  const deret = a => a.length ? a.map(num).join('  \u00b7  ') : '\u2014';

  const DATA = [
    { nama: 'Sewa Skuter', ket: 'Biaya (ribu Rp) setelah x jam', y: [6, 10, 14, 18, 22, 26] },
    { nama: 'Koloni Bakteri', ket: 'Bakteri (ribu) pada jam ke-x', y: [2, 6, 18, 54, 162, 486] },
    { nama: 'Lintasan Bola', ket: 'Tinggi bola (m) pada detik ke-x', y: [0, 15, 20, 15, 0] },
    { nama: 'Kadar Obat', ket: 'Kadar obat (mg) setelah x jam', y: [64, 32, 16, 8, 4, 2] }
  ];
  let pre = 0, nPred = 6;

  function analisis(y) {
    const d1 = [], d2 = [], r = [];
    for (let i = 1; i < y.length; i++) d1.push(y[i] - y[i - 1]);
    for (let i = 1; i < d1.length; i++) d2.push(d1[i] - d1[i - 1]);
    for (let i = 1; i < y.length; i++) r.push(y[i - 1] === 0 ? NaN : y[i] / y[i - 1]);
    const tetap = a => a.length > 0 && a.every(v => Math.abs(v - a[0]) < 1e-9);

    if (tetap(d1)) {
      const m = d1[0], c = y[0];
      let t = 'f(x) = ' + (m === 1 ? '' : m === -1 ? '\u2212' : num(m)) + 'x';
      if (c !== 0) t += (c > 0 ? ' + ' : ' \u2212 ') + Math.abs(c);
      return { d1: d1, d2: d2, r: r, keluarga: 'Linear', model: t,
        diagnosis: 'selisih tetap ' + num(m) + ' \u2192 linear',
        f: x => m * x + c };
    }
    if (tetap(d2)) {
      const a = d2[0] / 2, b = d1[0] - a, c = y[0];
      let t = 'f(x) = ' + (a === 1 ? '' : a === -1 ? '\u2212' : num(a)) + 'x\u00b2';
      if (b !== 0) t += (b > 0 ? ' + ' : ' \u2212 ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'x';
      if (c !== 0) t += (c > 0 ? ' + ' : ' \u2212 ') + Math.abs(c);
      return { d1: d1, d2: d2, r: r, keluarga: 'Kuadratik', model: t,
        diagnosis: 'selisih kedua tetap ' + num(d2[0]) + ' \u2192 kuadratik',
        f: x => a * x * x + b * x + c };
    }
    const a = y[0], b = r[0];
    return { d1: d1, d2: d2, r: r, keluarga: 'Eksponensial',
      model: 'f(x) = ' + num(a) + ' \u00b7 ' + num(b) + '\u02e3',
      diagnosis: 'rasio tetap ' + num(b) + ' \u2192 eksponensial',
      f: x => a * Math.pow(b, x) };
  }

  /* --- SVG --- */
  const svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    class: 'mf-svg',
    role: 'img',
    'aria-label': 'Diagram pencar data beserta kurva model yang cocok'
  });
  const gridLayer = svgEl('g', {}, svg);
  const axisX = svgEl('line', { class: 'mf-axis' }, svg);
  const axisY = svgEl('line', { class: 'mf-axis' }, svg);
  const curve = svgEl('path', { d: '', class: 'mf-curve' }, svg);
  const dotLayer = svgEl('g', {}, svg);

  /* --- Kontrol --- */
  const controls = elDiv('widget-controls');
  const chips = elDiv('chips');
  DATA.forEach((d, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = d.nama;
    b.addEventListener('click', () => { pre = i; render(); });
    chips.appendChild(b);
  });
  controls.appendChild(chips);

  const row = elDiv('ctrl-row');
  row.innerHTML = '<label>Prediksi pada x</label><output></output>';
  const slider = document.createElement('input');
  slider.type = 'range'; slider.min = '0'; slider.max = String(XMAX); slider.step = '1';
  slider.value = String(nPred);
  slider.setAttribute('aria-label', 'Nilai x untuk prediksi');
  slider.addEventListener('input', () => { nPred = parseInt(slider.value, 10); render(); });
  controls.appendChild(row);
  controls.appendChild(slider);
  const out = row.querySelector('output');

  const readout = elDiv('readout',
    '<div class="full"><span>Data f(x)</span><b data-r="data"></b></div>' +
    '<div class="full"><span>Selisih \u0394</span><b data-r="d1"></b></div>' +
    '<div class="full"><span>Selisih kedua</span><b data-r="d2"></b></div>' +
    '<div class="full"><span>Rasio</span><b data-r="rasio"></b></div>' +
    '<div><span>Keluarga</span><b data-r="keluarga"></b></div>' +
    '<div><span>Model</span><b data-r="model"></b></div>' +
    '<div class="full"><span>Prediksi</span><b data-r="prediksi"></b></div>');
  controls.appendChild(readout);

  const badgeWrap = elDiv('');
  badgeWrap.innerHTML = '<span class="disc-badge gold" data-r="badge"></span>';
  controls.appendChild(badgeWrap);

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

  function render() {
    const D = DATA[pre];
    const A = analisis(D.y);

    /* Skala: sumbu-y mengikuti data saja supaya titiknya tetap terbaca */
    const ymin = Math.min(0, ...D.y);
    const ymax = Math.max(...D.y) * 1.12;
    const sx = x => PL + (x / XMAX) * (W - PL - PR);
    const sy = y => H - PB - ((y - ymin) / (ymax - ymin)) * (H - PT - PB);
    const muat = y => y >= ymin && y <= ymax;

    gridLayer.innerHTML = '';
    for (let i = 0; i <= XMAX; i++) {
      svgEl('line', { x1: sx(i), y1: sy(ymin), x2: sx(i), y2: sy(ymax), class: 'mf-grid' }, gridLayer);
    }
    axisX.setAttribute('x1', sx(0)); axisX.setAttribute('y1', sy(0));
    axisX.setAttribute('x2', sx(XMAX)); axisX.setAttribute('y2', sy(0));
    axisY.setAttribute('x1', sx(0)); axisY.setAttribute('y1', sy(ymin));
    axisY.setAttribute('x2', sx(0)); axisY.setAttribute('y2', sy(ymax));

    /* Kurva model, dipotong saat keluar bingkai */
    let d = '', turun = true;
    for (let i = 0; i <= 160; i++) {
      const x = XMAX * i / 160, y = A.f(x);
      if (!muat(y)) { turun = true; continue; }
      d += (turun ? 'M ' : ' L ') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1);
      turun = false;
    }
    curve.setAttribute('d', d);

    dotLayer.innerHTML = '';
    D.y.forEach((v, i) => svgEl('circle', { cx: sx(i), cy: sy(v), r: 4, class: 'mf-dot' }, dotLayer));
    const yp = A.f(nPred);
    if (muat(yp)) svgEl('circle', { cx: sx(nPred), cy: sy(yp), r: 5, class: 'mf-pred' }, dotLayer);

    /* Panel */
    out.textContent = 'x = ' + nPred;
    q('[data-r="data"]').textContent = deret(D.y);
    q('[data-r="d1"]').textContent = deret(A.d1);
    q('[data-r="d2"]').textContent = deret(A.d2);
    q('[data-r="rasio"]').textContent = A.r.some(v => !isFinite(v)) ? '\u2014' : deret(A.r);
    q('[data-r="keluarga"]').textContent = A.keluarga;
    q('[data-r="model"]').textContent = A.model;
    q('[data-r="prediksi"]').textContent = 'f(' + nPred + ') = ' + num(yp);
    q('[data-r="badge"]').textContent = A.diagnosis;

    const luar = nPred > D.y.length - 1;
    note.textContent = D.ket + '. Yang membedakan ketiga keluarga bukan bentuk grafiknya, melainkan pola perubahannya \u2014 di sini ' +
      A.diagnosis + '.' + (luar
        ? ' Prediksi di x = ' + nPred + ' berada di luar jangkauan data, jadi ini ekstrapolasi: sahih hanya bila polanya benar-benar berlanjut.'
        : ' Prediksi di x = ' + nPred + ' masih di dalam jangkauan data.');
  }

  render();
}

/* ==========================================================================
   SIMULASI UJIAN (simulasi.html)
   Menarik soal acak dari bank hasil panen, menjalankan pewaktu, dan menahan
   seluruh pembahasan sampai peserta menekan Selesai.
   ========================================================================== */
function initExam() {
  const akar = document.getElementById('exam-root');
  if (!akar || !window.KA_BANK) return;

  const BANK = window.KA_BANK.soal;
  const LABEL = window.KA_BANK.label;
  const q = sel => akar.querySelector(sel);
  const r = key => akar.querySelector('[data-r="' + key + '"]');
  const layar = nama => akar.querySelector('[data-layar="' + nama + '"]');

  const DASAR = ['mudah', 'sedang'];
  const LANJUT = ['sulit', 'olimpiade'];
  const pilihan = { paket: 'semua', tingkat: 'semua', jumlah: '20', waktu: '90' };

  let sesi = null, jamId = null;

  /* ---------- Alat ---------- */
  const acak = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const jam = d => {
    const m = Math.floor(Math.abs(d) / 60), s = Math.abs(d) % 60;
    return (d < 0 ? '-' : '') + m + ':' + String(s).padStart(2, '0');
  };
  const bacaRiwayat = () => {
    try {
      const v = JSON.parse(localStorage.getItem('ka-riwayat') || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  };
  const simpanRiwayat = rec => {
    try {
      const arr = bacaRiwayat();
      arr.push(rec);
      while (arr.length > 60) arr.shift();      // simpan 60 percobaan terakhir
      localStorage.setItem('ka-riwayat', JSON.stringify(arr));
    } catch (e) {}
  };
  const rumus = el => {
    if (typeof renderMathInElement === 'function') {
      renderMathInElement(el, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
        throwOnError: false
      });
    }
  };

  function tersedia() {
    let s = BANK;
    if (pilihan.paket !== 'semua') s = s.filter(x => x.mapel === pilihan.paket);
    else s = s.filter(x => !x.mapel.startsWith('tka'));
    if (pilihan.tingkat !== 'semua' && !pilihan.paket.startsWith('tka')) {
      const izin = pilihan.tingkat === 'dasar' ? DASAR : LANJUT;
      s = s.filter(x => izin.includes(x.tier));
    }
    return s;
  }

  /* ---------- Layar 1: penyiapan ---------- */
  akar.querySelectorAll('[data-pilih]').forEach(grup => {
    grup.addEventListener('click', e => {
      const b = e.target.closest('.chip');
      if (!b) return;
      grup.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      b.classList.add('active');
      pilihan[grup.dataset.pilih] = b.dataset.nilai;
      ringkas();
    });
  });

  function ringkas() {
    const ada = tersedia();
    const minta = pilihan.jumlah === 'semua' ? ada.length : Math.min(+pilihan.jumlah, ada.length);
    const detik = +pilihan.waktu * minta;
    const namaPaket = pilihan.paket === 'semua' ? 'sembilan mapel' : LABEL[pilihan.paket];
    let t = '<strong>' + minta + ' soal</strong> akan diambil acak dari ' + ada.length +
      ' soal ' + namaPaket;
    t += detik ? ' &middot; waktu <strong>' + jam(detik) + '</strong>' : ' &middot; <strong>tanpa batas waktu</strong>';
    if (ada.length === 0) t = 'Tidak ada soal yang cocok dengan saringan ini.';
    else if (minta < +pilihan.jumlah) t += '<br><em>Hanya ' + ada.length + ' soal tersedia, jadi semuanya dipakai.</em>';
    r('ringkas').innerHTML = t;
    q('[data-aksi="mulai"]').disabled = ada.length === 0;
  }

  /* ---------- Menjalankan sesi ---------- */
  function mulai() {
    const ada = tersedia();
    if (!ada.length) return;
    const n = pilihan.jumlah === 'semua' ? ada.length : Math.min(+pilihan.jumlah, ada.length);
    sesi = {
      soal: acak(ada).slice(0, n),
      jawab: new Array(n).fill(null),
      ragu: new Array(n).fill(false),
      kini: 0,
      sisa: +pilihan.waktu * n,
      berbatas: +pilihan.waktu > 0,
      mulaiPada: Date.now()
    };
    tampil('kerja');
    petaBangun();
    tampilSoal();
    if (sesi.berbatas) {
      jamId = setInterval(() => {
        sesi.sisa--;
        r('jam').textContent = jam(sesi.sisa);
        r('jam').classList.toggle('kritis', sesi.sisa <= 60);
        if (sesi.sisa <= 0) selesai(true);
      }, 1000);
      r('jam').textContent = jam(sesi.sisa);
    } else {
      r('jam').textContent = '∞';
    }
  }

  function tampil(nama) {
    ['setup', 'kerja', 'hasil'].forEach(x => { layar(x).hidden = x !== nama; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function petaBangun() {
    r('peta').innerHTML = sesi.soal.map((_, i) =>
      '<button type="button" class="exam-kotak" data-ke="' + i + '">' + (i + 1) + '</button>').join('');
    r('peta').onclick = e => {
      const b = e.target.closest('.exam-kotak');
      if (b) { sesi.kini = +b.dataset.ke; tampilSoal(); }
    };
  }

  function petaSegar() {
    [...r('peta').children].forEach((b, i) => {
      b.classList.toggle('terjawab', sesi.jawab[i] !== null);
      b.classList.toggle('ragu', sesi.ragu[i]);
      b.classList.toggle('kini', i === sesi.kini);
    });
    const n = sesi.jawab.filter(x => x !== null).length;
    r('terjawab').textContent = n + ' terjawab';
    r('maju').textContent = 'Soal ' + (sesi.kini + 1) + ' dari ' + sesi.soal.length;
    r('garis').style.width = (n / sesi.soal.length * 100) + '%';
    q('[data-aksi="ragu"]').classList.toggle('aktif', sesi.ragu[sesi.kini]);
  }

  function kartuSoal(s, ke, jawab, kunci) {
    const tag = s.tipe === 'tf' ? '<span class="quiz-tag tf">Benar–Salah</span>'
      : s.tipe === 'multi' ? '<span class="quiz-tag multi">Pilihan Ganda Kompleks</span>' : '';
    let t = '<div class="exam-kepala"><span class="exam-nomor">' + (ke + 1) + '</span>' +
      '<span class="exam-asal">' + LABEL[s.mapel] + '</span></div>' +
      '<p class="quiz-question">' + s.soal + '</p>' + tag +
      (s.gambar || '');

    if (s.tipe === 'tf') {
      t += '<div class="tf-list">' + s.baris.map((b, i) => {
        const dipilih = jawab ? jawab.split(',')[i] : '';
        return '<div class="tf-row"><p>' + b.p + '</p><div class="tf-btns">' +
          ['B', 'S'].map(v => '<button type="button" class="tf-btn' +
            (dipilih === v ? ' aktif' : '') +
            (kunci ? (b.a === v ? ' benar' : (dipilih === v ? ' salah' : '')) : '') +
            '" data-baris="' + i + '" data-tf="' + v + '"' + (kunci ? ' disabled' : '') + '>' +
            (v === 'B' ? 'Benar' : 'Salah') + '</button>').join('') +
          '</div></div>';
      }).join('') + '</div>';
    } else {
      const dipilih = jawab ? jawab.split(',') : [];
      const benar = s.jawab.split(',');
      t += '<div class="quiz-options ' + (s.kelas || '') + '">' + s.opsi.map(o => {
        let k = 'quiz-option';
        if (dipilih.includes(o.l)) k += ' dipilih';
        if (kunci) {
          if (benar.includes(o.l)) k += ' correct';
          else if (dipilih.includes(o.l)) k += ' incorrect';
        }
        return '<button type="button" class="' + k + '" data-option="' + o.l + '"' +
          (kunci ? ' disabled' : '') + '>' + o.h + '</button>';
      }).join('') + '</div>';
    }
    return t;
  }

  function tampilSoal() {
    const s = sesi.soal[sesi.kini];
    const kotak = r('soal');
    kotak.innerHTML = kartuSoal(s, sesi.kini, sesi.jawab[sesi.kini], false);
    rumus(kotak);
    petaSegar();

    if (s.tipe === 'tf') {
      kotak.querySelectorAll('.tf-btn').forEach(b => b.onclick = () => {
        const kini = (sesi.jawab[sesi.kini] || new Array(s.baris.length).fill('').join(',')).split(',');
        kini[+b.dataset.baris] = b.dataset.tf;
        sesi.jawab[sesi.kini] = kini.every(x => x) ? kini.join(',') : kini.join(',');
        if (!kini.some(x => x)) sesi.jawab[sesi.kini] = null;
        tampilSoal();
      });
    } else if (s.tipe === 'multi') {
      kotak.querySelectorAll('.quiz-option').forEach(b => b.onclick = () => {
        const kini = sesi.jawab[sesi.kini] ? sesi.jawab[sesi.kini].split(',') : [];
        const i = kini.indexOf(b.dataset.option);
        if (i >= 0) kini.splice(i, 1); else kini.push(b.dataset.option);
        kini.sort();
        sesi.jawab[sesi.kini] = kini.length ? kini.join(',') : null;
        tampilSoal();
      });
    } else {
      kotak.querySelectorAll('.quiz-option').forEach(b => b.onclick = () => {
        sesi.jawab[sesi.kini] = b.dataset.option;
        if (sesi.kini < sesi.soal.length - 1) { sesi.kini++; tampilSoal(); }
        else tampilSoal();
      });
    }
  }

  /* ---------- Penilaian ---------- */
  const cocok = (s, j) => {
    if (!j) return false;
    if (s.tipe === 'tf') return j === s.jawab;
    const a = j.split(',').sort().join(','), b = s.jawab.split(',').sort().join(',');
    return a === b;
  };

  function selesai(paksa) {
    if (!paksa) {
      const kosong = sesi.jawab.filter(x => x === null).length;
      const pesan = kosong
        ? 'Masih ada ' + kosong + ' soal yang belum dijawab. Selesaikan sekarang?'
        : 'Selesaikan dan lihat hasilnya?';
      if (!window.confirm(pesan)) return;
    }
    if (jamId) { clearInterval(jamId); jamId = null; }
    const benar = sesi.soal.filter((s, i) => cocok(s, sesi.jawab[i])).length;
    const total = sesi.soal.length;
    const pakai = Math.round((Date.now() - sesi.mulaiPada) / 1000);
    const persen = Math.round(benar / total * 100);

    const komentar = persen >= 85 ? 'Sangat baik — pertahankan ritmenya.'
      : persen >= 70 ? 'Bagus. Rapikan bagian yang masih goyah di bawah.'
      : persen >= 50 ? 'Separuh jalan. Pembahasan di bawah adalah tempat terbaik memulai.'
      : 'Belum apa-apa — ini justru daftar belanja belajarmu.';

    /* Bandingkan dengan riwayat SEBELUM menyimpan hasil ini, supaya
       perbandingannya melawan percobaan lampau, bukan dirinya sendiri. */
    const lampau = bacaRiwayat();
    let jejak = '';
    if (lampau.length === 0) {
      jejak = 'Simulasi pertamamu tersimpan. Mulai sekarang kemajuanmu terekam.';
    } else {
      const persenLampau = lampau.map(x => x.persen);
      const tertinggi = Math.max.apply(null, persenLampau);
      const rerata = Math.round(persenLampau.reduce((a, b) => a + b, 0) / persenLampau.length);
      if (persen > tertinggi) jejak = 'Rekor baru — sebelumnya tertingginya ' + tertinggi + '%.';
      else if (persen === tertinggi) jejak = 'Menyamai rekor terbaikmu, ' + tertinggi + '%.';
      else if (persen >= rerata) jejak = 'Di atas rata-ratamu (' + rerata + '%). Terus naik.';
      else jejak = 'Rata-ratamu sejauh ini ' + rerata + '%. Percobaan berikutnya bisa lebih baik.';
    }

    r('skor').innerHTML =
      '<div class="skor-angka"><strong>' + benar + '</strong><span>/ ' + total + '</span></div>' +
      '<div class="skor-persen">' + persen + '%</div>' +
      '<p class="skor-komentar">' + komentar + '</p>' +
      '<p class="skor-jejak">' + jejak + '</p>' +
      '<p class="skor-waktu">Waktu terpakai ' + jam(pakai) +
      (paksa ? ' · <strong>waktu habis</strong>' : '') + '</p>';

    const per = {};
    sesi.soal.forEach((s, i) => {
      const k = LABEL[s.mapel];
      per[k] = per[k] || { benar: 0, total: 0 };
      per[k].total++;
      if (cocok(s, sesi.jawab[i])) per[k].benar++;
    });

    /* Simpan hasil ke riwayat. Rincian per-mapel disimpan memakai KODE mapel
       (bukan label tampilan) agar halaman Kemajuan bisa menerjemahkan namanya. */
    const perKode = {};
    sesi.soal.forEach((s, i) => {
      perKode[s.mapel] = perKode[s.mapel] || { b: 0, t: 0 };
      perKode[s.mapel].t++;
      if (cocok(s, sesi.jawab[i])) perKode[s.mapel].b++;
    });
    simpanRiwayat({
      t: Date.now(), benar: benar, total: total, persen: persen, detik: pakai,
      paket: pilihan.paket, tingkat: pilihan.tingkat, per: perKode
    });
    r('rincian').innerHTML = '<div class="table-scroll"><table class="math-table"><thead><tr>' +
      '<th style="text-align:left;">Mapel</th><th>Benar</th><th>Soal</th><th>Capaian</th></tr></thead><tbody>' +
      Object.entries(per).sort((a, b) => a[1].benar / a[1].total - b[1].benar / b[1].total)
        .map(([k, v]) => '<tr><td style="text-align:left;">' + k + '</td><td>' + v.benar +
          '</td><td>' + v.total + '</td><td>' + Math.round(v.benar / v.total * 100) + '%</td></tr>').join('') +
      '</tbody></table></div>';

    r('review').innerHTML = sesi.soal.map((s, i) => {
      const ok = cocok(s, sesi.jawab[i]);
      const jw = sesi.jawab[i] || '—';
      return '<div class="exam-review-item ' + (ok ? 'benar' : 'salah') + '">' +
        '<div class="review-status">' + (ok ? '✓ Benar' : '✗ ' + (sesi.jawab[i] ? 'Salah' : 'Tidak dijawab')) + '</div>' +
        kartuSoal(s, i, sesi.jawab[i], true) +
        '<div class="review-kunci">Jawabanmu <strong>' + jw + '</strong> &middot; kunci <strong>' + s.jawab + '</strong></div>' +
        '<div class="review-bahas">' + s.bahas + '</div>' +
        '<a class="review-tautan" href="' + s.sumber + '">Buka materi ' + LABEL[s.mapel] + ' →</a>' +
        '</div>';
    }).join('');

    tampil('hasil');
    rumus(r('rincian'));
    rumus(r('review'));
  }

  /* ---------- Tombol ---------- */
  akar.addEventListener('click', e => {
    const b = e.target.closest('[data-aksi]');
    if (!b) return;
    const a = b.dataset.aksi;
    if (a === 'mulai') mulai();
    else if (a === 'selesai') selesai(false);
    else if (a === 'mundur' && sesi.kini > 0) { sesi.kini--; tampilSoal(); }
    else if (a === 'maju' && sesi.kini < sesi.soal.length - 1) { sesi.kini++; tampilSoal(); }
    else if (a === 'ragu') { sesi.ragu[sesi.kini] = !sesi.ragu[sesi.kini]; petaSegar(); }
    else if (a === 'ulang') { if (jamId) clearInterval(jamId); sesi = null; tampil('setup'); }
  });

  document.addEventListener('keydown', e => {
    if (layar('kerja').hidden || !sesi) return;
    if (e.key === 'ArrowLeft' && sesi.kini > 0) { sesi.kini--; tampilSoal(); }
    if (e.key === 'ArrowRight' && sesi.kini < sesi.soal.length - 1) { sesi.kini++; tampilSoal(); }
  });

  ringkas();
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
    if (meta) meta.setAttribute('content', t === 'gelap' ? '#0f1613' : '#faf9f5');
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
   HALAMAN KEMAJUAN (kemajuan.html)
   Membaca riwayat simulasi dari localStorage lalu menggambarnya: ringkasan,
   grafik nilai dari waktu ke waktu, perkembangan tiap mapel, dan daftar
   percobaan terakhir. Tak memuat bank soal — cukup catatan tersimpan.
   ========================================================================== */
function initKemajuan() {
  const akar = document.getElementById('kemajuan-root');
  if (!akar) return;

  const KODE_MAPEL = ['aljabar', 'trigonometri', 'geometri', 'prakalkulus', 'limit',
    'matriks', 'vektor', 'statistika', 'kalkulus'];
  const r = key => akar.querySelector('[data-r="' + key + '"]');

  const baca = () => {
    try {
      const v = JSON.parse(localStorage.getItem('ka-riwayat') || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  };

  /* Nama mapel/paket dibungkus <span data-i18n> agar ikut berpindah bahasa. */
  const namaMapel = kode => {
    if (kode === 'tka') return '<span data-i18n="tka.umum">Matematika Umum</span>';
    if (kode === 'tka-lanjut') return '<span data-i18n="tka.lanjut">Matematika Lanjut</span>';
    return '<span data-i18n="m.' + kode + '">' + kode + '</span>';
  };
  const namaPaket = kode => {
    if (kode === 'semua') return '<span data-i18n="kem.campuran">Campuran</span>';
    return namaMapel(kode);
  };
  const namaTingkat = kode => {
    const k = kode === 'dasar' ? 'kem.dasar' : kode === 'lanjut' ? 'kem.lanjut' : 'kem.semuaTingkat';
    const teks = kode === 'dasar' ? 'Dasar' : kode === 'lanjut' ? 'Lanjut' : 'Semua Tingkat';
    return '<span data-i18n="' + k + '">' + teks + '</span>';
  };

  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const tanggal = ms => {
    const d = new Date(ms);
    const jj = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear() + ', ' + jj + '.' + mm;
  };
  const svgEl = (tag, attr, induk) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const k in attr) el.setAttribute(k, attr[k]);
    if (induk) induk.appendChild(el);
    return el;
  };

  /* ---------- Grafik nilai dari waktu ke waktu ---------- */
  function grafik(data) {
    const W = 640, H = 260, PL = 38, PR = 16, PT = 20, PB = 34;
    const titik = data.slice(-20);           // paling banyak 20 titik terakhir
    const n = titik.length;
    const svg = svgEl('svg', {
      viewBox: '0 0 ' + W + ' ' + H, class: 'kem-svg', role: 'img',
      'aria-label': 'Grafik persentase nilai simulasi dari waktu ke waktu'
    });
    const sx = i => n === 1 ? (PL + (W - PL - PR) / 2) : PL + (i / (n - 1)) * (W - PL - PR);
    const sy = p => H - PB - (p / 100) * (H - PT - PB);

    [0, 25, 50, 75, 100].forEach(g => {
      svgEl('line', { x1: PL, y1: sy(g), x2: W - PR, y2: sy(g), class: 'kem-grid' }, svg);
      svgEl('text', { x: PL - 8, y: sy(g) + 4, class: 'kem-tick', 'text-anchor': 'end' }, svg)
        .textContent = g;
    });

    if (n >= 2) {
      let d = '';
      titik.forEach((t, i) => { d += (i ? ' L ' : 'M ') + sx(i).toFixed(1) + ' ' + sy(t.persen).toFixed(1); });
      // area lembut di bawah garis
      const area = d + ' L ' + sx(n - 1).toFixed(1) + ' ' + sy(0) + ' L ' + sx(0).toFixed(1) + ' ' + sy(0) + ' Z';
      svgEl('path', { d: area, class: 'kem-area' }, svg);
      svgEl('path', { d: d, class: 'kem-garis' }, svg);
    }
    titik.forEach((t, i) => {
      svgEl('circle', { cx: sx(i), cy: sy(t.persen), r: n === 1 ? 6 : 4, class: 'kem-dot' }, svg);
    });
    return svg;
  }

  /* ---------- Perkembangan tiap mapel (paling awal → paling akhir) ---------- */
  function perMapel(data) {
    const jejak = {};                         // kode -> [{t, persen}]
    data.forEach(rec => {
      const per = rec.per || {};
      for (const kode in per) {
        const v = per[kode];
        if (!v || !v.t) continue;
        (jejak[kode] = jejak[kode] || []).push({ t: rec.t, persen: Math.round(v.b / v.t * 100), soal: v.t });
      }
    });
    return Object.keys(jejak).map(kode => {
      const arr = jejak[kode].sort((a, b) => a.t - b.t);
      const awal = arr[0].persen, akhir = arr[arr.length - 1].persen;
      const soal = arr.reduce((s, x) => s + x.soal, 0);
      return { kode: kode, awal: awal, akhir: akhir, delta: akhir - awal, kali: arr.length, soal: soal };
    }).sort((a, b) => a.akhir - b.akhir);     // terlemah dulu
  }

  /* ---------- Peta Latihan: kemajuan kuis di halaman materi ---------- */
  const URUT_MAPEL = ['aljabar', 'trigonometri', 'geometri', 'prakalkulus', 'limit',
    'matriks', 'vektor', 'statistika', 'kalkulus', 'tka', 'tka-lanjut'];
  function bacaLatihan() {
    try {
      const v = JSON.parse(localStorage.getItem('ka-latihan') || '{}');
      return (v && typeof v === 'object') ? v : {};
    } catch (e) { return {}; }
  }
  function petaLatihan() {
    const data = bacaLatihan();
    const halaman = Object.keys(data).filter(h => data[h] && Object.keys(data[h]).length);
    if (!halaman.length) { r('latihanWrap').hidden = true; return { adaData: false }; }

    let tuntasTier = 0, totalTier = 0, adaTier = 0;
    const baris = URUT_MAPEL.filter(h => data[h]).map(h => {
      const tiers = data[h];
      const kunci = Object.keys(tiers);
      const jumlahTier = kunci.length;
      const tuntas = kunci.filter(k => tiers[k].done).length;
      const benar = kunci.reduce((s, k) => s + (tiers[k].best || 0), 0);
      const soal = kunci.reduce((s, k) => s + (tiers[k].total || 0), 0);
      tuntasTier += tuntas; totalTier += jumlahTier; adaTier += kunci.filter(k => (tiers[k].dijawab || 0) > 0).length;
      return { kode: h, jumlahTier: jumlahTier, tuntas: tuntas, benar: benar, soal: soal,
        persen: soal ? Math.round(benar / soal * 100) : 0 };
    });

    r('latihanWrap').hidden = false;
    r('latihanRingkas').innerHTML =
      '<strong>' + tuntasTier + '</strong>/' + totalTier +
      ' <span data-i18n="kem.tingkatTuntas">tingkat dituntaskan sempurna</span>' +
      ' &middot; <strong>' + baris.length + '</strong> <span data-i18n="kem.mapelDisentuh">mapel telah dilatih</span>';

    r('latihan').innerHTML = '<div class="table-scroll"><table class="math-table"><thead><tr>' +
      '<th style="text-align:left;"><span data-i18n="kem.mapel">Mapel</span></th>' +
      '<th><span data-i18n="kem.tingkatTuntasSingkat">Tuntas</span></th>' +
      '<th><span data-i18n="kem.skorTerbaik">Skor terbaik</span></th></tr></thead><tbody>' +
      baris.map(m => {
        const lencana = m.tuntas === m.jumlahTier
          ? '<span class="kem-lencana-penuh">✓ ' + m.tuntas + '/' + m.jumlahTier + '</span>'
          : '<span class="kem-lencana">' + m.tuntas + '/' + m.jumlahTier + '</span>';
        return '<tr><td style="text-align:left;">' + namaMapel(m.kode) + '</td>' +
          '<td>' + lencana + '</td>' +
          '<td>' + m.benar + '/' + m.soal + ' · ' + m.persen + '%</td></tr>';
      }).join('') + '</tbody></table></div>';
    return { adaData: true };
  }

  /* ---------- Gambar ulang seluruh halaman ---------- */
  function render() {
    const data = baca().slice().sort((a, b) => a.t - b.t);
    const latih = petaLatihan();

    // Halaman dianggap "kosong" hanya bila TAK ada simulasi DAN tak ada latihan.
    const kosong = data.length === 0 && !latih.adaData;
    r('kosong').hidden = !kosong;
    r('isi').hidden = kosong;
    if (kosong) { sinkronBahasa(); return; }

    // Blok yang khusus butuh riwayat simulasi disembunyikan bila belum ada.
    const adaUji = data.length > 0;
    r('ringkas').hidden = !adaUji;
    r('grafikWrap').hidden = !adaUji;
    r('daftarWrap').hidden = !adaUji;
    if (!adaUji) { sinkronBahasa(); return; }

    const persenSemua = data.map(x => x.persen);
    const terbaik = Math.max.apply(null, persenSemua);
    const rerata = Math.round(persenSemua.reduce((a, b) => a + b, 0) / persenSemua.length);
    const totalSoal = data.reduce((s, x) => s + x.total, 0);

    r('ringkas').innerHTML =
      kartuAngka(data.length, 'kem.jumlahUji', 'Simulasi selesai') +
      kartuAngka(terbaik + '%', 'kem.terbaik', 'Nilai terbaik') +
      kartuAngka(rerata + '%', 'kem.rerata', 'Rata-rata') +
      kartuAngka(totalSoal, 'kem.totalSoal', 'Total soal dikerjakan');

    const g = r('grafik');
    g.innerHTML = '';
    g.appendChild(grafik(data));

    const mp = perMapel(data);
    if (mp.length) {
      r('mapelWrap').hidden = false;
      r('mapel').innerHTML = '<div class="table-scroll"><table class="math-table"><thead><tr>' +
        '<th style="text-align:left;"><span data-i18n="kem.mapel">Mapel</span></th>' +
        '<th><span data-i18n="kem.pertama">Awal</span></th>' +
        '<th><span data-i18n="kem.terakhir">Terakhir</span></th>' +
        '<th><span data-i18n="kem.arah">Arah</span></th>' +
        '<th><span data-i18n="kem.dilatih">Dilatih</span></th></tr></thead><tbody>' +
        mp.map(m => {
          const arah = m.delta > 0 ? '<span class="kem-naik">▲ +' + m.delta + '</span>'
            : m.delta < 0 ? '<span class="kem-turun">▼ ' + m.delta + '</span>'
            : '<span class="kem-datar">— 0</span>';
          const kaliTxt = m.kali === 1
            ? '1×'
            : m.kali + '×';
          return '<tr><td style="text-align:left;">' + namaMapel(m.kode) + '</td>' +
            '<td>' + m.awal + '%</td><td>' + m.akhir + '%</td><td>' + arah + '</td>' +
            '<td>' + kaliTxt + ' · ' + m.soal + ' <span data-i18n="kem.soalSingkat">soal</span></td></tr>';
        }).join('') + '</tbody></table></div>';
    } else {
      r('mapelWrap').hidden = true;
    }

    r('daftar').innerHTML = data.slice().reverse().map(rec =>
      '<div class="kem-baris">' +
        '<div class="kem-baris-nilai"><strong>' + rec.persen + '%</strong>' +
          '<span>' + rec.benar + '/' + rec.total + '</span></div>' +
        '<div class="kem-baris-info">' +
          '<span class="kem-baris-paket">' + namaPaket(rec.paket) +
            (rec.paket === 'semua' ? ' · ' + namaTingkat(rec.tingkat) : '') + '</span>' +
          '<span class="kem-baris-tgl">' + tanggal(rec.t) + '</span>' +
        '</div>' +
      '</div>').join('');

    sinkronBahasa();
  }

  function kartuAngka(nilai, kunci, fallback) {
    return '<div class="kem-angka"><strong>' + nilai + '</strong>' +
      '<span data-i18n="' + kunci + '">' + fallback + '</span></div>';
  }

  // Terjemahkan elemen yang baru dibuat ke bahasa yang sedang aktif.
  function sinkronBahasa() {
    if (window.KA_terapkanBahasa) {
      window.KA_terapkanBahasa(document.documentElement.lang || 'id');
    }
  }

  // Tombol hapus (riwayat simulasi + peta latihan)
  const hapus = akar.querySelector('[data-aksi="hapus"]');
  if (hapus) hapus.addEventListener('click', () => {
    const teks = document.documentElement.lang === 'en'
      ? 'Delete all saved progress — mock exam history and practice map? This cannot be undone.'
      : 'Hapus seluruh kemajuan tersimpan — riwayat simulasi dan peta latihan? Tindakan ini tak bisa dibatalkan.';
    if (!window.confirm(teks)) return;
    try { localStorage.removeItem('ka-riwayat'); } catch (e) {}
    try { localStorage.removeItem('ka-latihan'); } catch (e) {}
    render();
  });

  render();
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
  }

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
  mkArrow('pj-arr-vx', '#1c7448');
  mkArrow('pj-arr-vy', '#9a7118');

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
  }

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
  }

  wrap.appendChild(chips);
  wrap.appendChild(stageBox);
  wrap.appendChild(statusBox);
  wrap.appendChild(slWrap);
  wrap.appendChild(btnRow);
  mount.innerHTML = '';
  mount.appendChild(wrap);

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
  [['vf-a', '#123f2b'], ['vf-b', '#9a7118'], ['vf-r', '#1c7448']].forEach(m => {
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
  }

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
  [['ip-arr-mg', '#6a726c'], ['ip-arr-n', '#123f2b'], ['ip-arr-f', '#9a7118']].forEach(m => {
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
  }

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
