/* bk.js, lab only (25 Dec 2026). His ask: "what an opus 5.6 model on high would do with the back side of the bento cards ... a round of
   more detail and also 5-6 new concepts that might be fun". Seven sets of backs, each a render from Blender (the kit is
   /mnt/project-files/card-backs/bl), and one way of moving for each set. fo-bk.js is fo.js with small hooks that ask this
   file for the back's picture, its colour, its timing and its act; with no set chosen fo.js draws today's backs as before.
   Flags: ?bk=dev|house|forme|lining|model|lunch|game|today  ?backs=1. Keys: 1 to 8 for the sets, B to turn them over. */
(function () {
  const BASE = document.currentScript.src.replace(/bk\.js.*$/, '') + 'img/', D = window.BKD || {}, qs = new URLSearchParams(location.search);
  const SETS = [['', 'Today', 'The backs that are live now.'],
    ['dev', 'More detail', 'The same eight devices, modelled as real objects.'],
    ['house', 'Roof off', 'Every card is a room in one house. Open one and the day runs out.'],
    ['forme', 'Letterpress', 'The type that printed the card, locked up backwards. Open one and it gets inked.'],
    ['lining', 'Inside out', 'The inside of a garment, labels and all. Open one and it unzips onto the page.'],
    ['model', 'Model kit', 'Each device before it is built. Open one and the parts come off the frame.'],
    ['lunch', 'Lunch', 'An actual bento. The counts are the real ones: 31 rolls, 63 roe, 60 dango.'],
    ['game', 'Pocket games', 'Move the mouse to tilt the boards. Open a card and the ball finds the hole.']];
  const u = (n) => (n / 6.7).toFixed(3) + 'cqw', src = (s, c, l) => `${BASE}${s}-${c}${l ? '-' + l : ''}.webp`;
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const E = { in: 'cubic-bezier(.5,0,.9,.5)', out: 'cubic-bezier(.2,.8,.2,1)', io: 'cubic-bezier(.6,0,.2,1)' };
  const an = (e, kf, o) => e.animate(kf, Object.assign({ fill: 'both', easing: 'linear' }, o));
  const mk = (p, cls, css, tag) => { const e = document.createElement(tag || 'i'); e.className = cls; if (css) e.style.cssText = css; p.appendChild(e); return e; };
  const at = (x, y, w, h) => `left:${u(x)};top:${u(y)};width:${u(w)};height:${u(h)};`;
  // a piece of a picture, laid exactly over itself, so it can move on its own
  const crop = (p, url, x, y, w, h, css = '') => mk(p, 'cr', at(x, y, w, h) + `background-image:url("${url}");background-position:${u(-x)} ${u(-y)};` + css);
  const circle = (p, url, x, y, r, css = '') => crop(p, url, x - r, y - r, 2 * r, 2 * r, 'border-radius:50%;' + css);
  const pic = (p, url) => { const i = mk(p, '', '', 'img'); i.alt = ''; i.src = url; return i; };

  /* ── the acts ── each gets the back (p), the card (c), its picture (I), t0 when it has landed and T how long it has */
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
        if (!hot) an(mk(p, '', at(x + 3, y + 3, W - 6, 88) + `border-radius:${u(12)};background:#E8552A;mix-blend-mode:${[5, 7, 11, 16, 25, 32].includes(i) ? 'multiply' : 'color-dodge'}`), { opacity: [0, 1] }, { duration: 60, delay: d + 70 }); }
      return { out: 'wipe', bg: '#E8552A', x: 535, y: 884, fill: 260 };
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
  // the piece the chopsticks take: where it is and its outline
  const pill = (x, y, L, W, a) => { const t = a * Math.PI / 180, P = []; for (let i = 0; i < 40; i++) { const q = i / 40 * Math.PI * 2, c = Math.cos(q), s = Math.sin(q), e = (v) => Math.sign(v) * Math.abs(v) ** 0.72, X = e(c) * L / 2, Y = e(s) * W / 2; P.push([x + X * Math.cos(t) - Y * Math.sin(t), y - X * Math.sin(t) - Y * Math.cos(t)]); } return P; };
  const TAKE = { lines: [122, 122, () => pill(122, 122, 206, 92, 62)], figures: [305, 130, () => pill(305, 156, 252, 60, 90)], work: [335, 72, () => pill(335, 72, 126, 126, 0)], capabilities: [194, 200, () => pill(194, 200, 70, 70, 0)],
    credits: [335, 116, () => [[335, 20], [368, 44], [408, 122], [430, 158], [420, 184], [388, 192], [280, 192], [250, 184], [240, 158], [262, 122], [302, 44]]], about: [335, 62, () => pill(335, 62, 86, 86, 0)] };
  const ACT = {
    dev: (a) => DEV[a.c](a),
    house: ({ p, c, t0, T }) => {
      // the sun crosses, the lamps come on, and their light fills the room
      ['s3', 's5', 'night'].forEach((l, i) => an(pic(p, src('house', c, l)), { opacity: [0, 1] }, { duration: T * 0.34, delay: t0 + i * T * 0.31, easing: 'ease-in-out' }));
      const [x, y] = { work: [335, 160], lines: [335, 200], figures: [335, 200], capabilities: [335, 260], tools: [335, 330], credits: [335, 330], about: [335, 60] }[c] || [335, 200];
      an(mk(p, '', `inset:0;background:radial-gradient(circle at ${u(x)} ${u(y)}, #ffe2ad 0, rgb(255 196 110 / .5) 34cqw, transparent 90cqw);mix-blend-mode:screen`), { opacity: [0, 1] }, { duration: 260, delay: t0 + T - 160, easing: 'ease-in' });
      return { out: 'fade', x, y, fill: 320 };
    },
    forme: ({ p, c, t0, T, W, H }) => {
      // the brayer comes down once and leaves the type inked
      const h = H / W * 670, ink = pic(p, src('forme', c, 'ink')), r = pic(p, src('forme', 'brayer')), top = -200, end = h + 40;
      an(ink, { clipPath: [`inset(0 0 100% 0)`, `inset(0 0 ${(100 - (end + 80) / 10).toFixed(2)}% 0)`] }, { duration: T, delay: t0 }); an(r, { translate: [`0 ${u(top)}`, `0 ${u(end)}`] }, { duration: T, delay: t0 });
      ink.getAnimations()[0].effect.setKeyframes([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 100% 0)', offset: 120 / (end - top) }, { clipPath: `inset(0 0 ${Math.max(0, 100 - (end + 80) / 10).toFixed(2)}% 0)` }]);
      return { out: 'fade', x: 335, y: h * 0.45, fill: 240 };
    },
    lining: ({ p, c, I, t0, OUT, W, H, back, rig }) => {
      // the pull runs down and the two halves fall away from the card itself: no fill, the content is what is inside
      const h = H / W * 670, N = Math.max(14, Math.round(h / 34)), sh = h / N, img = p.querySelector('img'), K = 24, pull = p.querySelector('.pull'), run = 0.72;
      const hide = (e) => an(e, { visibility: ['visible', 'hidden'] }, { duration: 1, delay: t0 - 1 });
      hide(img); hide(p.querySelector('.bk-foot')); an(back, { backgroundColor: ['var(--body)', 'transparent'] }, { duration: 1, delay: t0 - 1 }); [...rig.children].forEach((e) => { if (e !== back) hide(e); });
      const py = (k) => 40 + (h + 120) * Math.min(1, k / run) ** 1.7, wd = (y, k) => { let best = 0; const s = py(k); if (s <= y) return 0; const lag = Math.min(1, (s - y) / (h * 0.75)), end = Math.max(0, (k - 0.6) / 0.4); best = 34 * Math.sqrt(lag) + 250 * lag ** 1.6; return best + (420 - best) * (end * end * (3 - 2 * end)); };
      for (let i = 0; i < N; i++) for (const s of [-1, 1]) {
        const y = i * sh, e = mk(p, 'cr', at(s < 0 ? 0 : 335, y, 335, sh + 0.8) + `background-image:url("${I}");background-position:${u(s < 0 ? 0 : -335)} ${u(-y)};visibility:hidden;transform-origin:${s < 0 ? '100%' : '0'} 0`), kf = [];
        for (let k = 0; k <= K; k++) { const a = wd(y, k / K), b = wd(y + sh, k / K); kf.push({ transform: `translateX(${u(s * a)}) skewX(${(Math.atan2(s * (b - a), sh) * 180 / Math.PI).toFixed(2)}deg)` }); }
        an(e, { visibility: ['hidden', 'visible'] }, { duration: 1, delay: t0 - 1 }); an(e, kf, { duration: OUT, delay: t0, fill: 'forwards' });
      }
      p.appendChild(pull); const pk = []; for (let k = 0; k <= K; k++) pk.push({ translate: `0 ${u(py(k / K) - 40)}` }); an(pull, pk, { duration: OUT, delay: t0, fill: 'forwards' });
      return { out: 'none' };
    },
    model: ({ p, c, t0, T }) => {
      const G = ((D.model || {})[c] || []).slice().sort((a, b) => a[1] - b[1] + (a[0] - b[0]) * 0.3), P = src('model', c, 'parts'), n = G.length;
      an(pic(p, src('model', c, 'frame')), { opacity: [0, 1] }, { duration: 1, delay: t0 });
      G.forEach(([x0, y0, x1, y1], i) => { const e = crop(p, P, x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6), d = t0 + (i / n) * (T - 380), s = i % 2 ? 1 : -1, big = Math.min(1, 60 / Math.max(x1 - x0, y1 - y0)) + 0.25;
        an(e, { opacity: [0, 1] }, { duration: 1, delay: t0 });
        an(e, [{ transform: 'none', easing: E.out }, { transform: `translateY(${u(-26)}) scale(1.14) rotate(${s * 9 * big}deg)`, offset: 0.36, easing: 'cubic-bezier(.5,0,1,.7)' }, { transform: `translate(${u(s * 50)}, ${u(1150)}) scale(1.5) rotate(${s * 150 * big}deg)` }], { duration: 720, delay: d, fill: 'forwards' }); });
      return { out: 'fade', x: 335, y: 240, fill: 300 };
    },
    lunch: ({ p, c, I, t0, T }) => {
      const st = (x, y) => { const s = pic(p, src('lunch', 'sticks')); s.style.left = u(x - 118); s.style.top = u(y - 486); return s; };
      if (!TAKE[c]) { // the tools card: the sticks go to the soy, and the soy takes the card
        const s = st(532, 612); an(s, [{ translate: `${u(420)} ${u(-420)}` }, { translate: '0 0', offset: 0.45 }, { translate: `${u(10)} ${u(-16)}`, offset: 0.6 }, { translate: '0 0', offset: 0.75 }, { translate: '0 0' }], { duration: T, delay: t0, easing: 'ease-out' });
        for (let i = 0; i < 3; i++) an(mk(p, 'wave', at(452, 530, 160, 160) + 'border-color:rgb(255 220 190 / .5)'), [{ scale: 0.1, opacity: 0.9 }, { scale: 1, opacity: 0 }], { duration: 420, delay: t0 + T * 0.45 + i * 130, easing: 'ease-out' });
        return { x: 532, y: 610 };
      }
      const [x, y, f] = TAKE[c], P = f(), xs = P.map((q) => q[0]), ys = P.map((q) => q[1]), x0 = Math.min(...xs) - 2, y0 = Math.min(...ys) - 2, w = Math.max(...xs) + 2 - x0, h = Math.max(...ys) + 2 - y0;
      an(pic(p, src('lunch', c, 'less')), { opacity: [0, 1] }, { duration: 1, delay: t0 });
      const sh = mk(p, '', at(x0, y0, w, h) + 'background:radial-gradient(closest-side, rgb(0 0 0 / .42), transparent)'), e = crop(p, I, x0, y0, w, h, `clip-path:polygon(${P.map((q) => `${u(q[0] - x0)} ${u(q[1] - y0)}`).join(',')})`), s = st(x, y);
      an(e, { opacity: [0, 1] }, { duration: 1, delay: t0 }); an(sh, { opacity: [0, 0, 1, 0], offset: [0, 0.42, 0.6, 1], translate: ['0 0', '0 0', `${u(24)} ${u(34)}`, `${u(120)} ${u(120)}`] }, { duration: T, delay: t0 });
      const lift = [{ offset: 0.42, translate: '0 0', scale: 1, easing: E.io }, { offset: 0.62, translate: `0 ${u(-14)}`, scale: 1.13, easing: E.in }, { translate: `${u(560)} ${u(-620)}`, scale: 1.4 }];
      an(e, [{ translate: '0 0', scale: 1 }, ...lift], { duration: T, delay: t0 }); an(s, [{ translate: `${u(420)} ${u(-420)}`, easing: E.out }, ...lift.map(({ scale, ...k }) => k)], { duration: T, delay: t0 });
      return { x, y, fill: 300 };
    },
    game: ({ p, c, t0, T }) => {
      // the ball rolls its line, drops, and the hole opens onto the card
      const g = D.game[c], b = p.querySelector('.ballx'), G = g.c[g.goal], R = g.r || 11, P = (g.path.length ? g.path : LINE[c] || [g.balls[0], G]).map((q) => q.slice(0, 2)); let L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      const tot = L[L.length - 1], pos = (d) => { let i = 1; while (i < P.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; }, kf = [], n = 60;
      for (let i = 0; i <= n; i++) { const k = i / n, [x, y] = pos(tot * (k < 0.15 ? k * k / 0.255 : (k - 0.075) / 0.925)); kf.push({ transform: `translate(${u(x - R)}, ${u(y - R)})` }); }
      const m = (T - 170) / T, end = kf[n].transform; kf.forEach((f, i) => { f.offset = i / n * m; f.opacity = 1; }); kf[n].opacity = 1; kf.push({ transform: end + ' scale(.66)', opacity: 0, offset: 1 });
      p.live = false; an(b, kf, { duration: T, delay: t0, fill: 'both' });
      [...p.querySelectorAll('.ballx')].slice(1).forEach((e, i) => { const q = g.balls[i + 1]; e.style.transform = `translate(${u(q[0] - R)}, ${u(q[1] - R)})`; });
      return { out: 'iris', x: G[0], y: G[1] };
    },
  };
  const LINE = { work: null, about: [[40, 34], [200, 33], [420, 33], [590, 35], [612, 52], [606, 88]] };
  const TIME = { dev: { act: 1000 }, house: { act: 1500 }, forme: { act: 1050 }, lining: { act: 60, fill: 0, hold: 0, out: 1250 }, model: { act: 1150 }, lunch: { act: 1200 }, game: { act: 1300, fill: 0, hold: 0, out: 520 } };

  /* ── the pocket games, live ── the boards lean the way the mouse is from the middle of the window; balls meet the walls,
     pins and letters that game.py wrote out, and a slow ball over a cup drops in and is put back at the start */
  const games = new Set(); let raf = 0, gx = 0, gy = 0.5, last = 0;
  addEventListener('pointermove', (e) => { gx = Math.max(-1, Math.min(1, (e.clientX / innerWidth - 0.25) * 2.6)); gy = Math.max(-1, Math.min(1, (e.clientY / innerHeight - 0.5) * 2.2)); }, { passive: true });
  const near = (px, py, w) => { const dx = w[2] - w[0], dy = w[3] - w[1], k = Math.max(0, Math.min(1, ((px - w[0]) * dx + (py - w[1]) * dy) / (dx * dx + dy * dy || 1))); return [w[0] + dx * k, w[1] + dy * k]; };
  const step = (G, dt) => {
    const g = G.g, R = g.r || 11, rad = R + (g.t || 0) / 2;
    for (const b of G.b) {
      if (b.in) { b.k = Math.max(0, b.k - dt * 5); if ((b.in -= dt) <= 0) { b.in = 0; b.k = 1; b.x = b.x0; b.y = b.y0; b.vx = b.vy = 0; } continue; }
      b.vx += gx * 900 * dt; b.vy += gy * 900 * dt; const f = Math.exp(-0.55 * dt); b.vx *= f; b.vy *= f; const v = Math.hypot(b.vx, b.vy); if (v > 620) { b.vx *= 620 / v; b.vy *= 620 / v; }
      b.x += b.vx * dt; b.y += b.vy * dt;
      const hit = (cx, cy, r) => { const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy); if (d >= r || d < 1e-4) return; const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny; b.x = cx + nx * r; b.y = cy + ny * r; if (vn < 0) { b.vx -= 1.42 * vn * nx; b.vy -= 1.42 * vn * ny; } };
      for (const w of g.w) { if (b.x < Math.min(w[0], w[2]) - rad || b.x > Math.max(w[0], w[2]) + rad || b.y < Math.min(w[1], w[3]) - rad || b.y > Math.max(w[1], w[3]) + rad) continue; const q = near(b.x, b.y, w); hit(q[0], q[1], rad); }
      for (const q of g.p) hit(q[0], q[1], R + q[2]);
      for (const q of G.b) if (q !== b && !q.in) hit(q.x, q.y, 2 * R);
      b.x = Math.max(17 + R, Math.min(653 - R, b.x)); b.y = Math.max(17 + R, Math.min(G.h - R, b.y));
      for (const q of g.c) { const d = Math.hypot(b.x - q[0], b.y - q[1]); if (d < q[2] * 0.86) { b.vx += (q[0] - b.x) * 26 * dt; b.vy += (q[1] - b.y) * 26 * dt; if (d < q[2] * 0.6 && Math.hypot(b.vx, b.vy) < 330) { b.in = 1.5; b.x = q[0]; b.y = q[1]; break; } } }
    }
  };
  const loop = (t) => { raf = 0; const dt = Math.min(0.032, (t - last) / 1000 || 0.016); last = t;
    games.forEach((G) => { if (!G.p.isConnected || G.p.live === false) { games.delete(G); return; } for (let i = 0; i < 3; i++) step(G, dt / 3); const R = G.g.r || 11; G.b.forEach((b, i) => { G.e[i].style.transform = `translate(${u(b.x - R)}, ${u(b.y - R)}) scale(${(0.7 + 0.3 * b.k).toFixed(3)})`; G.e[i].style.opacity = b.k < 0.05 ? 0 : 1; }); });
    if (games.size) raf = requestAnimationFrame(loop); };
  const wake = (p) => { const g = D.game[p.dataset.c]; const h = Math.min(983, p.clientHeight / p.clientWidth * 670 - 4); games.add({ p, g, h, e: [...p.querySelectorAll('.ballx')], b: g.balls.map(([x, y]) => [x, Math.min(y, h - 40)]).map(([x, y]) => ({ x, y, x0: x, y0: y, vx: 0, vy: 0, in: 0, k: 1 })) }); if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  const BK = (window.BK = { set: '', SETS,
    on: () => !!BK.set,
    body: (g) => (BK.set && D.body && D.body[BK.set + '-' + g] ? rgb(D.body[BK.set + '-' + g]) : null),
    edges: () => !BK.set || BK.set === 'dev',
    time: () => (BK.set ? TIME[BK.set] : null),
    html: (g) => { const s = BK.set, I = src(s, g); let x = '';
      if (s === 'dev' && g === 'lines') x = `<i class="needle" style="${at(139, 130, 2.6, 76)}"></i>`;
      if (s === 'lining') x = `<img class="pull" alt="" src="${src('lining', 'pull')}" style="top:${u(-108)}">`;
      if (s === 'game') { const G = D.game[g], R = G.r || 11; x = G.balls.map(([a, b]) => `<i class="ballx" style="width:${u(2 * R)};height:${u(2 * R)};transform:translate(${u(a - R)}, ${u(b - R)})"></i>`).join('') + '<i class="lid"></i>'; }
      return `<div class="bkp" data-c="${g}"><img alt="" src="${I}"><i class="bk-foot"></i>${x}</div>`; },
    act: (a) => { const p = a.back.querySelector('.bkp'), g = p.dataset.c, r = ACT[BK.set](Object.assign(a, { p, c: g, I: src(BK.set, g), T: a.ACT })), k = a.W / 670; p.appendChild(p.querySelector('.lid') || document.createComment(''));
      return { bg: r.bg || 'card', fg: '#141210', out: r.out || 'fade', fill: r.fill, at: r.x != null ? { x: r.x * k, y: r.y * k } : null }; },
    live: (o) => { const p = o.rig.querySelector('.bkp'); if (p && BK.set === 'game') wake(p); },
    layers: { house: ['s3', 's5', 'night'], forme: ['ink'], model: ['frame', 'parts'], lunch: ['less'] },
  });
  /* ── loading: a set's eight pictures first, then what its act needs, once the page is quiet ── */
  const got = {}, load = (url) => got[url] || (got[url] = new Promise((r) => { const i = new Image(); i.onload = i.onerror = () => r(i); i.src = url; BK['_' + url] = i; }));
  const CARDS = ['lines', 'figures', 'work', 'years', 'capabilities', 'tools', 'credits', 'about'], EXTRA = { lining: [src('lining', 'pull')], game: [src('game', 'ball')], forme: [src('forme', 'brayer')], lunch: [src('lunch', 'sticks')] };
  BK.load = async (s) => { if (!s) return; await Promise.all(CARDS.map((c) => load(src(s, c))).concat((EXTRA[s] || []).map(load))); setTimeout(() => CARDS.forEach((c) => c !== 'years' && (BK.layers[s] || []).forEach((l) => (s !== 'lunch' || TAKE[c]) && load(src(s, c, l)))), 300); };

  /* ── the switcher ── */
  const ready = () => { if (!window.FO || !FO.backs) return setTimeout(ready, 80);
    const bar = document.createElement('div'); bar.className = 'bk-bar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Card backs');
    bar.innerHTML = SETS.map(([s, n, d]) => `<button data-s="${s}">${n}<em>${d}</em></button>`).join('') + '<button class="flip">Show backs</button>'; document.body.appendChild(bar);
    const flip = bar.querySelector('.flip');
    const sync = () => { bar.querySelectorAll('[data-s]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.s === BK.set))); const on = FO.isBacks(); flip.setAttribute('aria-pressed', String(on)); flip.textContent = on ? 'Show fronts' : 'Show backs'; };
    let seq = 0; const pick = async (s, show = true) => { const k = ++seq; await BK.load(s); if (k !== seq || FO.busy()) return; BK.set = s; const open = BX.tiles.some((t) => BX.isOpen(t)); if (!open) FO.swap(show); sync(); try { history.replaceState(null, '', location.pathname + location.search.replace(/([?&])(bk|backs)=[^&]*/g, '').replace(/^&/, '?') + location.hash); } catch (e) {} };
    BK.pick = pick; bar.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b === flip) { FO.backs(!FO.isBacks()); sync(); } else pick(b.dataset.s); });
    addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey || (e.target.closest && e.target.closest('textarea, input'))) return; const n = +e.key; if (n >= 1 && n <= SETS.length) pick(SETS[n - 1][0]); if (e.key === 'b' || e.key === 'B') { FO.backs(!FO.isBacks()); sync(); } });
    setInterval(sync, 400); sync(); const q0 = qs.get('bk'); setTimeout(() => pick(q0 === 'today' ? '' : q0 || 'dev', qs.get('backs') !== '0'), 900); };
  ready();
})();
