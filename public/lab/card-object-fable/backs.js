/* ── backs.js, the backs as pictures (25 Dec 2026) ──
   His "i LOOOVVEEE the more detail version, wow - so awesome!!", then "Put them live". The same eight devices fo.js
   draws in css, modelled as solid objects and rendered in Blender: one picture a card, 670 x 1000 at 1.6x.
   Rendered again that afternoon to match the raised fronts (toc-explore/bento/raised.css): matte plastic, low parts and
   the site's own colours, then "a tad more realism/depth" in the buttons and knobs. His "i love it!"
   Photographed instead of drawn on 29 Dec 2026 (his "this is great!! even more realistic - let's move forward with it"): the
   same parts in the same places, with moulded grain, one low window light, steel screws and glass that reflects.
   They are in backs/real/: a browser keeps a picture for a day by its address (next.config.ts), so a new set needs a new one.
   Every length here is in the picture's own pixels (670 wide), turned into cqw, so a small tile and an opened card
   share one drawing. Each act cuts pieces out of the picture and moves them.

   fo.js asks this file for a card's back at the start of each turn. If the picture is not here yet (or the visitor
   asks for less data) it gets null and draws the css back as before; ?fpic=0 does the same for comparing.
   Nothing is fetched until the page has loaded and gone quiet, and only where fo.js runs: not on phones, not with
   reduced motion.

   THE COUNTS ARE IN THE PICTURES: 62 figures, 31 studies, 63 capabilities, 40 tools, 13 names. When one changes,
   render that card again. The Blender kit and how to run it: /mnt/project-files/card-backs/ (bl/flat2.py for the parts, bl/real.py for the
   surfaces and the light). */
(function () {
  if (new URLSearchParams(location.search).get('fpic') === '0') return;
  const DIR = '/lab/card-object-fable/backs/real/', ACT = 1000;
  // the picture's edge colour, for the device's sides
  const BODY = { lines: [227, 225, 218], figures: [48, 47, 46], work: [226, 224, 217], capabilities: [226, 223, 216], tools: [49, 49, 47], credits: [227, 225, 218], about: [52, 52, 50] };
  const here = {}, used = {};
  const u = (n) => (n / 6.7).toFixed(3) + 'cqw';
  const E = { in: 'cubic-bezier(.5,0,.9,.5)', out: 'cubic-bezier(.2,.8,.2,1)', io: 'cubic-bezier(.6,0,.2,1)' };
  const an = (e, kf, o) => e.animate(kf, Object.assign({ fill: 'both', easing: 'linear' }, o));
  const mk = (p, cls, css, tag) => { const e = document.createElement(tag || 'i'); e.className = cls; if (css) e.style.cssText = css; p.appendChild(e); return e; };
  const at = (x, y, w, h) => `left:${u(x)};top:${u(y)};width:${u(w)};height:${u(h)};`;
  // a piece of a picture, laid exactly over itself, so it can move on its own
  const crop = (p, url, x, y, w, h, css = '') => mk(p, 'cr', at(x, y, w, h) + `background-image:url("${url}");background-position:${u(-x)} ${u(-y)};` + css);
  /* the burn (29 Dec 2026, his "can it have the burn effect on flash instead of just blinking white?"): the Work card's
     flash, in the site's own burn (the band across the top, density/burn.js, and the Faux Reel's cut). The shutter fires and
     the picture overheats: it melts (burn.js's five filters, stepped by the heat), blurs, and its colours run hot from the
     lens out; it cools for a moment, then burns through to the opened card, which comes up hot and settles (fo.js, res.burn).
     el is the picture, A the layer over it that carries the light (kept out of the filter, which would turn its amber
     neon); (x, y) is the lens and r how far the light reaches, in px. Filter lists holding a url() can't be blended by the
     browser, so the heat is written out frame by frame. */
  const BURN = 900, heat = (q) => (q < 0.09 ? q / 0.09 : q < 0.42 ? 1 - 0.62 * Math.sin((q - 0.09) / 0.33 * Math.PI / 2) : 0.38 + 0.62 * Math.pow((q - 0.42) / 0.58, 1.6));
  const burn = (el, A, x, y, r, t0) => {
    const melt = !!document.getElementById('burnMelt4'), kf = [];
    for (let i = 0; i <= 32; i++) { const h = heat(i / 32); kf.push({ filter: (melt ? `url(#burnMelt${Math.min(4, Math.floor(h * 5))}) ` : '') + `blur(${(3.5 * h).toFixed(2)}px) saturate(${(1 + 3.5 * h).toFixed(2)}) contrast(${(1 + 1.2 * h).toFixed(2)})` }); }
    // the light itself: white at the lens, the paper's cream, then a hot rim that eats outward. A small one as the shutter fires, then all the way
    const w = mk(A, '', `position:absolute;left:${(x - r).toFixed(1)}px;top:${(y - r).toFixed(1)}px;width:${(2 * r).toFixed(1)}px;height:${(2 * r).toFixed(1)}px;border-radius:50%;background:radial-gradient(closest-side, #fff 0, #fffdf9 46%, rgb(250 240 222 / .97) 60%, rgb(240 196 134 / .78) 73%, rgb(204 99 36 / .42) 86%, rgb(204 99 36 / 0))`);
    an(w, [{ scale: 0.05, opacity: 0 }, { scale: 0.27, opacity: 1, offset: 0.09, easing: 'ease-out' }, { scale: 0.13, opacity: 0.25, offset: 0.4, easing: 'cubic-bezier(.5,0,.9,.7)' }, { scale: 0.34, opacity: 1, offset: 0.6, easing: 'cubic-bezier(.3,0,.7,.7)' }, { scale: 1, opacity: 1, offset: 0.93 }, { scale: 1.05, opacity: 1 }], { duration: BURN, delay: t0 });
    an(el, kf, { duration: BURN, delay: t0, fill: 'forwards' });
  };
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
    work: ({ p, I, t0, T, A, k }) => {
      const ir = circle(p, I, 492, 190, 62); an(ir, [{ scale: 1, rotate: '0deg' }, { scale: 0.7, rotate: '38deg', offset: 0.35 }, { scale: 1.04, rotate: '-6deg', offset: 0.7 }, { scale: 0.62, rotate: '44deg' }], { duration: T * 0.8, delay: t0, easing: 'ease-in-out' });
      an(mk(p, '', at(430, 128, 124, 124) + 'border-radius:50%;box-shadow:inset 0 0 3cqw 2.2cqw #08080a'), { opacity: [0, 1] }, { duration: 120, delay: t0 });
      burn(p, A, 492 * k, 190 * k, 1500 * k, t0 + T - 440);
      return { out: 'fade', bg: 'card', x: 492, y: 190, fill: 150, burn: 1 };
    },
    capabilities: ({ p, t0, T }) => {
      for (let i = 0; i < 63; i++) { const [x, y] = jack(i), d = Math.hypot(i % 9, Math.floor(i / 9)) / 10; an(mk(p, 'lamp', at(x - 19, y - 19, 38, 38)), [{ opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.25, offset: 0.4 }, { opacity: 0.95, scale: 1 }], { duration: 260, delay: t0 + d * (T - 260), easing: E.out }); }
      const [x, y] = jack(35); return { out: 'fade', x, y, fill: 280 };
    },
    tools: ({ p, I, t0, T }) => {
      const r = (i) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      // forty keys, the last two of them two wide
      for (let i = 0; i < 40; i++) { const hot = i === 39, wide = i > 37, c = hot ? 4 : i % 6, w = Math.floor(i / 6), x = 33 + c * 100.8, y = 232 + w * 100.8, W = wide ? 195.6 : 94.8, d = t0 + (hot ? T - 150 : r(i) * (T - 320));
        an(crop(p, I, x, y, W, 94.8, `border-radius:${u(12)};`), [{ scale: 1, translate: '0 0' }, { scale: 0.93, translate: `0 ${u(3)}`, offset: 0.45 }, { scale: 1, translate: '0 0' }], { duration: 170, delay: d, fill: 'backwards' });
        if (!hot) an(mk(p, '', at(x + 3, y + 3, W - 6, 88) + `border-radius:${u(12)};background:${[5, 7, 11, 20, 27, 31].includes(i) ? '#C4571C;mix-blend-mode:multiply' : '#D98A2E;mix-blend-mode:hard-light'}`), { opacity: [0, 1] }, { duration: 60, delay: d + 70 }); }
      return { out: 'wipe', bg: '#CC6324', x: 535, y: 884, fill: 260 };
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
  const wait = Object.keys(BODY), url = (g) => DIR + g + '.webp';
  const fetchOne = (g) => { const n = wait.indexOf(g); if (n < 0) return Promise.resolve(); wait.splice(n, 1); const i = new Image(); i.src = url(g); return i.decode().then(() => { here[g] = i; }, () => {}); };
  const next = () => { if (wait.length) fetchOne(wait[0]).then(next); };

  window.FOB = {
    burn, // fo.js's own camera, the css one, flashes the same way
    // what fo.js calls once, when the cards have become objects
    load() {
      if (navigator.connection && navigator.connection.saveData) return;
      const go = () => (window.requestIdleCallback || ((f) => setTimeout(f, 600)))(next, { timeout: 4000 });
      if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
      const soon = (e) => { const t = e.target.closest && e.target.closest('#bx > .tile[data-g]'); if (t) fetchOne(t.dataset.g); };
      document.addEventListener('pointerover', soon, { passive: true }); document.addEventListener('focusin', soon);
    },
    // the start of a turn: settles whether this turn wears the picture, so it cannot change half way round
    use(g) { used[g] = !!here[g]; return used[g] ? { act: ACT, body: BODY[g] } : null; },
    on: (g) => !!used[g],
    html: (g) => `<div class="bkp" data-c="${g}"><img alt="" src="${url(g)}"><i class="bk-foot"></i>${g === 'lines' ? `<i class="needle" style="${at(139, 130, 2.6, 76)}"></i>` : ''}</div>`,
    act(a) {
      const p = a.back.querySelector('.bkp'), g = p.dataset.c, k = a.W / 670, r = DEV[g]({ p, I: url(g), t0: a.t0, T: a.ACT, A: a.A, k });
      return { bg: r.bg || 'card', fg: '#141210', out: r.out || 'fade', fill: r.fill, burn: r.burn, at: { x: r.x * k, y: r.y * k } };
    },
  };
})();
