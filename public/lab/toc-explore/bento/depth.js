/* Depth (28 Nov 2026), his "is there a way we subtly give it some depth/3D look kinda like how the sizzle reel has
   moments/transitions with 3d and depth. just subtle hints to make them feel even more like worlds".

   Each card becomes a window onto a small world. The head (title, count, +) stays on the glass. What is inside sits
   at its own depth: under the pointer the near things move toward it and the far things the other way, a few pixels
   at most; at rest the same layers drift very slowly, each card on its own phase. The near things cast soft shadows
   on their card, the dot boards are set into theirs, the Tools ticker turns on a drum, and the card under the pointer
   lifts off the ground (depth.css), the way the sizzle's cut ten lifts the cards off the pages.

   Deep goes a little further: the layers move further, and each card's beat (a new picture, year, word or partner)
   comes in from a step further away, the tunnel's push, small.

   ?depth=flat|depth|deep (flat unless the address says otherwise); the deck's button and the D key step through them.
   Layers move with the individual `translate` and `scale` properties, so they never fight the cards' own transform
   animations, and nothing here moves a card itself, so opening and closing measure the cards as before. */
(function () {
  const H = document.documentElement;
  const MODES = ['flat', 'depth', 'deep'], NAME = { flat: 'Flat', depth: 'Depth', deep: 'Deep' };
  const AMP = { depth: 1, deep: 1.6 };
  let mode = MODES.includes(new URLSearchParams(location.search).get('depth')) ? new URLSearchParams(location.search).get('depth') : 'depth'; // Depth is standard (29 Nov 2026)
  const RM = matchMedia('(prefers-reduced-motion: reduce)');

  /* each card's layers: what to find on its face, and its depth in px at full tilt (+ near, − far) */
  const LAYERS = {
    lines: [['.td-2t', 4], ['.td-eq', -4]],
    figures: [['.dt-bd', -4], ['.dt-cap', 2]],
    work: [['.td-wh', -7], ['.td-wkn', 3], ['.td-wtx', 2], ['.td-wpp', 5]],
    years: [['.td-yr', 4], ['.td-yg', -3], ['.td-ya', -3]],
    capabilities: [['.td-cr > .bu', 4], ['.td-cr > .tw', 2], ['.td-cmx', -3], ['.td-crd', -1]],
    tools: [['.dt-tk', -3], ['.dt-tools > .tl', 3], ['.dt-bars', 1]],
    credits: [['.td-bg', -6], ['.td-hx', 3], ['.td-cn', 1]],
    about: [['.dt-big', -5], ['.dt-ab', 2]],
  };
  /* Deep: what comes in from further away on each card's beat, and how far (the scale it starts at) */
  const BEATS = [['.td-wpp .pic', 0.955], ['.td-wtx .stk-i', 0.94], ['.td-yr .stk-i', 0.9], ['.dt-big .stk-i', 0.93],
    ['.dt-fv .stk-i', 0.94], ['.td-cn .stk-i', 0.9]];

  const cards = new Map(); // tile -> { layers: [{ el, z, x, y }], x, y, tx, ty, ph }
  let nap = 0, hover = null, raf = 0, last = 0, frames = 0, deck = null;

  const tiles = () => [...document.querySelectorAll('#bx .tile:not(.ghost)')];
  const find = (t, sel) => [...t.querySelectorAll(sel)].filter((el) => !el.closest('.body'));
  const resolve = () => {
    tiles().forEach((t, i) => {
      const L = LAYERS[t.dataset.g]; if (!L) return;
      const c = cards.get(t) || { x: 0, y: 0, tx: 0, ty: 0, ph: i * 1.37 + 0.4, layers: [] };
      const keep = new Map(c.layers.map((l) => [l.el, l]));
      c.layers = L.flatMap(([sel, z]) => find(t, sel).map((el) => keep.get(el) || { el, z, x: NaN, y: NaN }));
      c.layers.forEach((l) => { l.el.style.willChange = 'translate'; });
      cards.set(t, c);
    });
  };
  const clear = () => {
    cards.forEach((c, t) => { c.layers.forEach((l) => { l.el.style.translate = ''; l.el.style.willChange = ''; }); t.classList.remove('dp-lift'); });
    cards.clear(); hover = null;
  };

  const tick = (now) => {
    raf = 0; if (mode === 'flat') return;
    // while a study is open the left rests (sb.js, .sb-calm), and so does the drift: 32 layers moved every frame behind it (2 Jan 2027)
    if (H.classList.contains('sb-calm')) { last = 0; raf = -1; nap = setTimeout(() => { raf = requestAnimationFrame(tick); }, 250); return; }
    const dt = Math.min(64, last ? now - last : 16.7); last = now;
    if (++frames % 90 === 0) resolve();
    const k = 1 - Math.pow(1 - 0.085, dt / 16.7), A = AMP[mode], still = RM.matches, s = now / 1000;
    cards.forEach((c, t) => {
      if (t.classList.contains('m-off')) return; // a phone's card off screen (m/m.js) holds its drift where it is
      const shut = t.classList.contains('open') || t.classList.contains('mini') || !t.isConnected;
      if (shut) { c.layers.forEach((l) => { if (l.x || l.y) { l.el.style.translate = ''; l.x = l.y = 0; } }); c.x = c.y = 0; return; }
      if (c !== hover) {
        // at rest, a slow drift: two slow sines, each card on its own phase (still for reduced motion)
        c.tx = still ? 0 : 0.42 * Math.sin(s * 0.37 + c.ph);
        c.ty = still ? 0 : 0.34 * Math.sin(s * 0.27 + c.ph * 1.7);
      }
      c.x += (c.tx - c.x) * k; c.y += (c.ty - c.y) * k;
      for (const l of c.layers) {
        const x = Math.round(c.x * l.z * A * 100) / 100, y = Math.round(c.y * l.z * A * 100) / 100;
        if (x === l.x && y === l.y) continue;
        l.x = x; l.y = y; l.el.style.translate = `${x}px ${y}px`;
      }
    });
    raf = requestAnimationFrame(tick);
  };
  const run = () => { if (!raf && mode !== 'flat') { last = 0; raf = requestAnimationFrame(tick); } };

  // the pointer: the card under it leans its layers toward it and lifts
  addEventListener('pointermove', (e) => {
    if (mode === 'flat' || e.pointerType === 'touch') return;
    const t = e.target.closest && e.target.closest('#bx .tile'), c = t && cards.get(t);
    const ok = c && !t.classList.contains('open') && !t.classList.contains('mini');
    const next = ok ? c : null;
    if (next !== hover) {
      cards.forEach((cc, tt) => tt.classList.toggle('dp-lift', cc === next));
      hover = next;
    }
    if (!next) return;
    const r = t.getBoundingClientRect(), cl = (v) => Math.max(-1, Math.min(1, v));
    next.tx = cl((e.clientX - r.left - r.width / 2) / (r.width / 2));
    next.ty = cl((e.clientY - r.top - r.height / 2) / (r.height / 2));
  }, { passive: true });
  const leave = () => { if (hover) { cards.forEach((c, t) => t.classList.remove('dp-lift')); hover = null; } };
  document.documentElement.addEventListener('pointerleave', leave);
  addEventListener('blur', leave);

  // Deep: each card's beat comes in from a step further away
  const pushed = new WeakMap();
  const beat = new MutationObserver((ms) => {
    if (mode !== 'deep' || RM.matches) return;
    for (const m of ms) {
      const el = m.target;
      if (!el.classList || !el.classList.contains('on') || /(^|\s)on(\s|$)/.test(m.oldValue || '') || el.closest('.body')) continue;
      const hit = BEATS.find(([sel]) => el.matches(sel)); if (!hit) continue;
      const at = performance.now(); if (at - (pushed.get(el) || 0) < 600) continue; pushed.set(el, at);
      el.animate({ scale: [String(hit[1]), '1'] }, { duration: 1100, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
  });

  const set = (m) => {
    mode = m; H.dataset.depth = m; H.classList.toggle('dp', m !== 'flat');
    const u = new URL(location.href); if (m === 'depth') u.searchParams.delete('depth'); else u.searchParams.set('depth', m);
    history.replaceState(history.state, '', u);
    if (m === 'flat') { clearTimeout(nap); if (raf) cancelAnimationFrame(raf); raf = 0; clear(); beat.disconnect(); }
    else {
      resolve(); run();
      beat.disconnect();
      const bx = document.getElementById('bx'); if (bx) beat.observe(bx, { attributes: true, attributeFilter: ['class'], attributeOldValue: true, subtree: true });
    }
    if (deck) { deck.textContent = NAME[m]; deck.classList.toggle('on', m !== 'flat'); }
  };
  const step = () => set(MODES[(MODES.indexOf(mode) + 1) % MODES.length]);

  // on the deck, beside the others: Flat, Depth, Deep
  const add = () => {
    const row = document.querySelector('.mo .mo-row'), pal = row && row.querySelector('[data-a=pal]');
    if (!pal) return false; if (row.querySelector('.dp-b')) return true;
    deck = document.createElement('button'); deck.className = 'td-tone dp-b';
    deck.title = 'Depth: each card as a small world (Flat, Depth, Deep). Press D to step through';
    deck.addEventListener('click', step);
    row.insertBefore(deck, pal); row.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal);
    deck.textContent = NAME[mode]; deck.classList.toggle('on', mode !== 'flat');
    return true;
  };
  /* D is the lab's key: on the live homepage only with ?lab or ?deck, or on his Mac (24 Dec 2026, see motion.js) */
  const KEYS = !window.BENTO_HOME || /[?&](lab|deck)\b/.test(location.search) || /^(localhost|127\.|\[::1\])/.test(location.hostname);
  if (KEYS) addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return;
    if (e.key === 'd' || e.key === 'D') step();
  });

  const start = () => {
    let n = 0; const t = setInterval(() => { if (add() || ++n > 60) clearInterval(t); }, 100);
    // wait for the cards' faces, then set the mode the address asks for
    let m = 0; const w = setInterval(() => { if (document.querySelector('#bx .tile .face') || ++m > 100) { clearInterval(w); set(mode); } }, 100);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.DEPTH = { set, get mode() { return mode; } };
})();
