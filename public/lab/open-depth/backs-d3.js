/* ── backs.js, the backs as pictures (25 Dec 2026) ──
   His "i LOOOVVEEE the more detail version, wow - so awesome!!", then "Put them live". The same eight devices fo.js
   draws in css, modelled as solid objects and rendered in Blender: one picture a card in backs/, 670 x 1000 at 1.6x.
   Every length here is in the picture's own pixels (670 wide), turned into cqw, so a small tile and an opened card
   share one drawing. Each act cuts pieces out of the picture and moves them.

   fo.js asks this file for a card's back at the start of each turn. If the picture is not here yet (or the visitor
   asks for less data) it gets null and draws the css back as before; ?fpic=0 does the same for comparing.
   Nothing is fetched until the page has loaded and gone quiet, and only where fo.js runs: not on phones, not with
   reduced motion.

   THE COUNTS ARE IN THE PICTURES: 60 figures, 31 studies, 63 capabilities, 41 tools, 13 names. When one changes,
   render that card again. The Blender kit and how to run it: /mnt/project-files/card-backs/ (bl/, build.py). */
(function () {
  if (new URLSearchParams(location.search).get('fpic') === '0') return;
  const DIR = '/lab/card-object-fable/backs/', DIR2 = '/lab/card-object-fable/backs-', SET = () => (document.documentElement.dataset.d3 === '2' ? 'deep/' : 'flat/'), ACT = 1000;
  const flat = () => +!!document.documentElement.dataset.d3, HOT = () => (flat() ? '#CC6324' : '#E8552A'); // Raised wears the matte backs
  // the picture's edge colour, for the device's sides
  const BODY = { lines: [232, 231, 226], figures: [52, 52, 51], work: [231, 230, 226], capabilities: [229, 228, 223], tools: [54, 53, 53], credits: [232, 231, 226], about: [56, 56, 55] };
  const BODIES = [{"lines": [240, 239, 235], "figures": [29, 29, 28], "work": [240, 239, 235], "capabilities": [238, 238, 233], "tools": [31, 30, 29], "credits": [241, 240, 235], "about": [34, 34, 32]}, {"lines": [236, 236, 231], "figures": [31, 31, 30], "work": [236, 235, 231], "capabilities": [233, 232, 228], "tools": [33, 33, 31], "credits": [236, 235, 231], "about": [36, 36, 34]}], BODY2 = () => BODIES[+(SET() === "deep/")];
  const here = {}, used = {};
  const u = (n) => (n / 6.7).toFixed(3) + 'cqw';
  const E = { in: 'cubic-bezier(.5,0,.9,.5)', out: 'cubic-bezier(.2,.8,.2,1)', io: 'cubic-bezier(.6,0,.2,1)' };
  const an = (e, kf, o) => e.animate(kf, Object.assign({ fill: 'both', easing: 'linear' }, o));
  const mk = (p, cls, css, tag) => { const e = document.createElement(tag || 'i'); e.className = cls; if (css) e.style.cssText = css; p.appendChild(e); return e; };
  const at = (x, y, w, h) => `left:${u(x)};top:${u(y)};width:${u(w)};height:${u(h)};`;
  // a piece of a picture, laid exactly over itself, so it can move on its own
  const crop = (p, url, x, y, w, h, css = '') => mk(p, 'cr', at(x, y, w, h) + `background-image:url("${url}");background-position:${u(-x)} ${u(-y)};` + css);
  const circle = (p, url, x, y, r, css = '') => crop(p, url, x - r, y - r, 2 * r, 2 * r, 'border-radius:50%;' + css);

  /* ── the acts ── each gets the back (p), its picture (I), t0 when it has landed and T how long it has */
  const jack = (i) => [66 + (i % 9) * 67.25, 134 + Math.floor(i / 9) * 106];
  const DEV = {
    lines: ({ p, I, t0, T }) => {
      an(p.querySelector('.needle'), { translate: ['0 0', `${u(84)} 0`, `${u(-62)} 0`, `${u(30)} 0`] }, { duration: T, delay: t0, easing: 'ease-in-out' });
      const g = circle(p, I, 474, 238, 164);
      an(g, [{ scale: 1 }, { scale: 1.07, offset: 0.16 }, { scale: 1, offset: 0.62 }, { scale: 1 }], { duration: T / 3, iterations: 3, delay: t0, easing: 'ease-out', fill: 'none' });
      for (let i = 0; i < 3; i++) an(mk(p, 'wave', at(302, 66, 344, 344)), [{ scale: 0.95, opacity: 0 }, { scale: 1.02, opacity: 0.55, offset: 0.1 }, { scale: 1.75, opacity: 0 }], { duration: 620, delay: t0 + i * T / 3, easing: 'ease-out' });
      an(g, [{ scale: 1 }, { scale: 6 }], { duration: 380, delay: t0 + T, easing: E.in, fill: 'forwards' });
      return { out: 'split', x: 474, y: 238 };
    },
    figures: ({ p, I, t0, T }) => {
      // the equals key goes down, the total blinks, and the tape runs
      const k = circle(p, I, 306, 432, 31); an(k, [{ scale: 1 }, { scale: 0.92, offset: 0.3 }, { scale: 1 }], { duration: 220, delay: t0, fill: 'none' });
      an(mk(p, '', at(204, 38, 140, 102) + 'background:#070404'), { opacity: [0, 0.94, 0, 0.94, 0, 0] }, { duration: 420, delay: t0 + 120, easing: 'steps(6)', fill: 'none' });
      const w = mk(p, '', at(386, 80, 240, 392) + 'overflow:hidden', 'div'), run = mk(w, '', `position:absolute;left:0;top:0;width:${u(240)};height:${u(720)}`, 'div');
      const bit = (y) => mk(run, 'cr', `position:absolute;left:0;top:${u(y)};width:${u(240)};height:${u(y ? 392 : 340)};background-image:url("${I}");background-position:${u(-386)} ${u(-80)}`); bit(332); bit(0); bit(-332);
      an(run, { translate: ['0 0', `0 ${u(332)}`] }, { duration: T - 260, delay: t0 + 240, easing: 'steps(26)' });
      return { out: 'wipe', x: 506, y: 86 };
    },
    work: ({ p, I, t0, T }) => {
      const ir = circle(p, I, 492, 190, 62); an(ir, [{ scale: 1, rotate: '0deg' }, { scale: 0.7, rotate: '38deg', offset: 0.35 }, { scale: 1.04, rotate: '-6deg', offset: 0.7 }, { scale: 0.62, rotate: '44deg' }], { duration: T * 0.8, delay: t0, easing: 'ease-in-out' });
      an(mk(p, '', at(430, 128, 124, 124) + 'border-radius:50%;box-shadow:inset 0 0 3cqw 2.2cqw #08080a'), { opacity: [0, 1] }, { duration: 120, delay: t0 });
      an(mk(p, '', `inset:0;background:radial-gradient(circle at ${u(492)} ${u(190)}, #fff 0, rgb(255 255 255 / .6) 26cqw, transparent 70cqw)`), { opacity: [0, 0.95, 0, 0, 0.95, 0.2], offset: [0, 0.1, 0.4, 0.55, 0.65, 1] }, { duration: 440, delay: t0 + T - 440 });
      return { out: 'fade', bg: '#FFFFFF', x: 492, y: 190, fill: 150 };
    },
    capabilities: ({ p, t0, T }) => {
      for (let i = 0; i < 63; i++) { const [x, y] = jack(i), d = Math.hypot(i % 9, Math.floor(i / 9)) / 10; an(mk(p, 'lamp', at(x - 19, y - 19, 38, 38)), [{ opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.25, offset: 0.4 }, { opacity: 0.95, scale: 1 }], { duration: 260, delay: t0 + d * (T - 260), easing: E.out }); }
      const [x, y] = jack(35); return { out: 'fade', x, y, fill: 280 };
    },
    tools: ({ p, I, t0, T }) => {
      const r = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      for (let i = 0; i < 41; i++) { const c = i % 6, w = Math.floor(i / 6), hot = i === 40, x = 33 + c * 100.8, y = 232 + w * 100.8, W = hot ? 195.6 : 94.8, d = t0 + (hot ? T - 150 : r(i) * (T - 320));
        an(crop(p, I, x, y, W, 94.8, `border-radius:${u(12)};`), [{ scale: 1, translate: '0 0' }, { scale: 0.93, translate: `0 ${u(3)}`, offset: 0.45 }, { scale: 1, translate: '0 0' }], { duration: 170, delay: d, fill: 'backwards' });
        if (!hot) an(mk(p, '', at(x + 3, y + 3, W - 6, 88) + `border-radius:${u(12)};background:${flat() ? '#C4571C' : HOT()};mix-blend-mode:${[5, 7, 11, 16, 25, 32].includes(i) ? 'multiply' : flat() ? 'lighten' : 'color-dodge'}`), { opacity: [0, 1] }, { duration: 60, delay: d + 70 }); }
      return { out: 'wipe', bg: HOT(), x: 535, y: 884, fill: 260 };
    },
    credits: ({ p, I, t0, T }) => {
      [[335, 316, 240, 1.05], [335, 800, 60, 1.12]].forEach(([x, y, r, k], j) => { const e = circle(p, I, x, y, r); an(e, [{ scale: 1 }, { scale: k, offset: 0.18 }, { scale: 0.99, offset: 0.55 }, { scale: 1 }], { duration: T / 3, iterations: 3, delay: t0 + j * 70, easing: 'ease-out', fill: 'none' }); });
      for (let i = 0; i < 3; i++) an(mk(p, 'wave', at(103, 84, 464, 464) + 'border-color:rgb(255 255 255 / .55)'), [{ scale: 0.35, opacity: 0 }, { scale: 0.5, opacity: 0.8, offset: 0.2 }, { scale: 1.02, opacity: 0 }], { duration: 560, delay: t0 + i * T / 3, easing: 'ease-out' });
      return { x: 335, y: 316 };
    },
    about: ({ p, I, t0, T }) => {
      const f = mk(p, '', at(66, 164, 208, 208) + 'border-radius:50%;background:repeating-conic-gradient(rgb(255 255 255 / .16) 0 14deg, transparent 26deg 51.4deg)');
      an(f, { rotate: ['0deg', '1500deg'] }, { duration: T + 500, delay: t0, easing: 'cubic-bezier(.5,0,1,1)' }); an(f, { opacity: [0, 1] }, { duration: 200, delay: t0 });
      an(mk(p, '', at(552, 174, 56, 80) + `border-radius:${u(6)};background:#ffb060;mix-blend-mode:plus-lighter`), { opacity: [0, 0.75] }, { duration: 80, delay: t0 + 40 });
      for (let i = 0; i < 5; i++) an(mk(p, 'lamp', at(62 + i * 124.5 - 26, 433, 52, 52)), { opacity: [0, 1] }, { duration: 90, delay: t0 + 200 + i * (T - 340) / 5 });
      return { x: 170, y: 268 };
    },
  };

  /* ── loading ── one at a time, decoded before it is used, a hovered or focused card first */
  const url = (g) => (flat() ? DIR2 + SET() : DIR) + g + '.webp', wait = Object.keys(BODY);
  const fetchOne = (g) => { const u = url(g); if (here[u]) return Promise.resolve(); const i = new Image(); i.src = u; return i.decode().then(() => { here[u] = i; }, () => {}); };
  const next = async () => { for (const g of wait) await fetchOne(g); };

  window.FOB = {
    // lab: change every back that is showing, in place
    async swap() { await next(); document.querySelectorAll('.bkp').forEach((p) => { p.querySelector('img').src = url(p.dataset.c); p.closest('.fo-back').style.background = `rgb(${(flat() ? BODY2() : BODY)[p.dataset.c].join(' ')})`; }); },
    // what fo.js calls once, when the cards have become objects
    load() {
      if (navigator.connection && navigator.connection.saveData) return;
      const go = () => (window.requestIdleCallback || ((f) => setTimeout(f, 600)))(next, { timeout: 4000 });
      if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
      const soon = (e) => { const t = e.target.closest && e.target.closest('#bx > .tile[data-g]'); if (t) fetchOne(t.dataset.g); };
      document.addEventListener('pointerover', soon, { passive: true }); document.addEventListener('focusin', soon);
    },
    // the start of a turn: settles whether this turn wears the picture, so it cannot change half way round
    use(g) { used[g] = !!here[url(g)]; return used[g] ? { act: ACT, body: (flat() ? BODY2() : BODY)[g] } : null; },
    on: (g) => !!used[g],
    html: (g) => `<div class="bkp" data-c="${g}"><img alt="" src="${url(g)}"><i class="bk-foot"></i>${g === 'lines' ? `<i class="needle" style="${at(139, 130, 2.6, 76)}"></i>` : ''}</div>`,
    act(a) {
      const p = a.back.querySelector('.bkp'), g = p.dataset.c, k = a.W / 670, r = DEV[g]({ p, I: url(g), t0: a.t0, T: a.ACT });
      return { bg: r.bg || 'card', fg: '#141210', out: r.out || 'fade', fill: r.fill, at: { x: r.x * k, y: r.y * k } };
    },
  };
})();

/* lab: a click on the switcher must not put the backs away first, so it is handed over before fo.js sees it */
addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('.op-bar button'); if (b) { e.stopImmediatePropagation(); e.preventDefault(); window.D3L && D3L.press(b); } }, true);
