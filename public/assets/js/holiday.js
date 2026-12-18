/*!
 * Romance Engine — Holiday Layer (Christmas 2026 / New Year 2027)
 * Additive module: does not modify core markup or the main stylesheet.
 * Auto-activates on 25–26 Dec and 1–2 Jan, auto-cleans from 3 Jan.
 * Manual preview (for QA): ?holiday=christmas | ?holiday=newyear | ?holiday=off
 */
(() => {
  'use strict';

  const DISMISS_KEY = 'romance-engine-holiday-dismissed';
  const CHECK_INTERVAL = 10 * 60 * 1000; // re-evaluate every 10 minutes

  const COPY = {
    christmas: {
      id: { title: 'Selamat Natal {year}!', body: 'Damai dan kehangatan untuk Anda dan yang Anda cintai.' },
      en: { title: 'Merry Christmas {year}!', body: 'Peace and warmth to you and your loved ones.' }
    },
    newyear: {
      id: { title: 'Selamat Tahun Baru {year}!', body: 'Semoga tahun baru membawa kebahagiaan untuk Anda.' },
      en: { title: 'Happy New Year {year}!', body: 'May the new year bring good things your way.' }
    }
  };

  const state = { type: null, year: null, preview: false, rendered: false };

  /* ---------- helpers ---------- */

  const reducedMotion = () =>
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dismissedKey = (type, year) => `${type}-${year}`;

  const isDismissed = (type, year) => {
    try {
      return localStorage.getItem(DISMISS_KEY) === dismissedKey(type, year);
    } catch (_) {
      return false;
    }
  };

  const setDismissed = (type, year) => {
    try {
      localStorage.setItem(DISMISS_KEY, dismissedKey(type, year));
    } catch (_) {}
  };

  const randomBetween = (min, max) => min + Math.random() * (max - min);

  /* ---------- detection ---------- */

  function detectHoliday(now = new Date()) {
    let override = null;
    try {
      override = new URLSearchParams(window.location.search).get('holiday');
    } catch (_) {}

    const month = now.getMonth() + 1;
    const day = now.getDate();

    if (override === 'off') return { type: null, year: null, preview: false };
    if (override === 'christmas' || override === 'newyear') {
      const year = override === 'newyear' && month === 12 ? now.getFullYear() + 1 : now.getFullYear();
      return { type: override, year, preview: true };
    }

    // 🎄 Christmas window: 25–26 December
    if (month === 12 && (day === 25 || day === 26)) {
      return { type: 'christmas', year: now.getFullYear(), preview: false };
    }
    // 🎉 New Year window: 1–2 January
    if (month === 1 && (day === 1 || day === 2)) {
      return { type: 'newyear', year: now.getFullYear(), preview: false };
    }
    // 🧹 Cleanup: anything else renders nothing (auto-hide from 3 Jan)
    return { type: null, year: null, preview: false };
  }

  /* ---------- particles ---------- */

  function particleBudget(kind) {
    if (reducedMotion()) return 0;
    const width = window.innerWidth || 1024;
    const base = kind === 'christmas' ? 34 : 46;
    if (width < 480) return Math.round(base * 0.45);
    if (width < 900) return Math.round(base * 0.75);
    return base;
  }

  function buildParticles(layer, type) {
    layer.textContent = '';
    const count = particleBudget(type);
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const node = document.createElement('span');

      if (type === 'christmas') {
        node.className = 'holiday-particle holiday-snow';
        node.textContent = ['❅', '❆', '•'][i % 3];
        node.style.left = `${randomBetween(0, 100).toFixed(2)}%`;
        node.style.fontSize = `${randomBetween(10, 24).toFixed(1)}px`;
        node.style.setProperty('--s-opacity', randomBetween(0.55, 0.95).toFixed(2));
        node.style.setProperty('--s-sway', `${randomBetween(-40, 40).toFixed(1)}px`);
        node.style.animationDelay = `-${randomBetween(0, 12).toFixed(2)}s`;
        node.style.animationDuration = `${randomBetween(9, 20).toFixed(2)}s`;
      } else {
        node.className = 'holiday-particle holiday-confetti';
        node.style.left = `${randomBetween(0, 100).toFixed(2)}%`;
        node.style.width = `${randomBetween(5, 10).toFixed(1)}px`;
        node.style.height = `${randomBetween(9, 18).toFixed(1)}px`;
        node.style.background = ['#00d4ff', '#ff00c8', '#ffd700', '#00ff88', '#ff6b35', '#c0c0c0'][i % 6];
        node.style.color = node.style.background;
        node.style.setProperty('--c-opacity', randomBetween(0.6, 0.95).toFixed(2));
        node.style.setProperty('--c-sway', `${randomBetween(-46, 46).toFixed(1)}px`);
        node.style.animationDelay = `-${randomBetween(0, 10).toFixed(2)}s`;
        node.style.animationDuration = `${randomBetween(6, 13).toFixed(2)}s`;
      }

      fragment.appendChild(node);
    }

    layer.appendChild(fragment);
  }

  /* ---------- greeting card ---------- */

  function greetingText(type, year) {
    const lang = document.documentElement.lang === 'id' ? 'id' : 'en';
    const dict = COPY[type][lang] || COPY[type].en;
    return {
      title: dict.title.replace('{year}', String(year)),
      body: dict.body
    };
  }

  function buildCard(type, year) {
    const card = document.createElement('aside');
    card.className = 'holiday-card';
    card.setAttribute('role', 'status');
    card.setAttribute('aria-live', 'polite');

    const icon = document.createElement('span');
    icon.className = 'holiday-card-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = type === 'christmas' ? '🎄' : '🎉';

    const text = document.createElement('div');
    text.className = 'holiday-card-text';

    const title = document.createElement('strong');
    title.className = 'holiday-card-title';

    const body = document.createElement('span');
    body.className = 'holiday-card-body';

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'holiday-card-close';
    close.setAttribute('aria-label', 'Tutup ucapan');
    close.textContent = '×';
    close.addEventListener('click', () => {
      setDismissed(type, year);
      card.remove();
    });

    text.append(title, body);
    card.append(icon, text, close);
    return card;
  }

  function paintCardText(card, type, year) {
    if (!card) return;
    const { title, body } = greetingText(type, year);
    const titleNode = card.querySelector('.holiday-card-title');
    const bodyNode = card.querySelector('.holiday-card-body');
    if (titleNode) titleNode.textContent = title;
    if (bodyNode) bodyNode.textContent = body;
  }

  /* ---------- render / cleanup ---------- */

  function cleanup() {
    document.querySelectorAll('.holiday-layer, .holiday-card').forEach(node => node.remove());
    delete document.documentElement.dataset.holiday;
    state.type = null;
    state.year = null;
    state.preview = false;
    state.rendered = false;
  }

  function render() {
    const next = detectHoliday();

    if (!next.type) {
      cleanup();
      return;
    }

    const unchanged =
      state.rendered && state.type === next.type && state.year === next.year;
    if (unchanged) return;

    cleanup();

    state.type = next.type;
    state.year = next.year;
    state.preview = next.preview;
    state.rendered = true;

    const root = document.documentElement;
    root.dataset.holiday = next.type;

    const layer = document.createElement('div');
    layer.className = `holiday-layer holiday-layer-${next.type}`;
    layer.setAttribute('aria-hidden', 'true');
    buildParticles(layer, next.type);
    document.body.appendChild(layer);

    // Preview (QA) always shows the card; automatic mode respects dismissal.
    if (next.preview || !isDismissed(next.type, next.year)) {
      const card = buildCard(next.type, next.year);
      paintCardText(card, next.type, next.year);
      document.body.appendChild(card);
    }
  }

  /* ---------- lifecycle ---------- */

  function init() {
    render();

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) render();
    });

    window.setInterval(render, CHECK_INTERVAL);

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (!state.rendered) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const layer = document.querySelector('.holiday-layer');
        if (layer) buildParticles(layer, state.type);
      }, 400);
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
