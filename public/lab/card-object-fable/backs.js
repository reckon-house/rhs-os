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
   Nothing is fetched until the page has loaded and gone quiet, and only where fo.js runs: not with reduced motion;
   phones since 31 Dec 2026, once the cards have been shown.

   THE COUNTS ARE IN THE PICTURES: 62 figures, 31 studies, 63 capabilities, 40 tools, 13 names. When one changes,
   render that card again. The Blender kit and how to run it: /mnt/project-files/card-backs/ (bl/flat2.py for the parts, bl/real.py for the
   surfaces and the light). */
(function () {
  if (new URLSearchParams(location.search).get('fpic') === '0') return;
  const DIR = '/lab/card-object-fable/backs/real/', ACT = 1000;
  // the picture's edge colour, for the device's sides
  const BODY = { lines: [227, 225, 218], figures: [48, 47, 46], work: [226, 224, 217], capabilities: [226, 223, 216], tools: [49, 49, 47], credits: [227, 225, 218], about: [52, 52, 50] };
  const IRIS = DIR + 'iris.webp'; let blades = null;
  // a phone's opened card is half as tall again as the picture, so there each device goes on: vents, fins, ports, faders (foot-*.webp, 670 x 600
  // from y 960, its first and last 40 fading out; the kit: bl/foot.py, 31 Dec 2026)
  /* the night trial (31 Dec 2026, ?dark; /lab/dark/): the four pale devices have a graphite twin, rendered from the same scene with the same
     parts in the same places, so every act lines up. The three dark ones are the same pictures day and night */
  const NIGHT = '/lab/card-object-fable/backs/night/', NBODY = { lines: [66, 64, 60], work: [65, 64, 60], capabilities: [65, 63, 60], credits: [65, 64, 60] }, PALE = { lines: 1, work: 1, capabilities: 1, 'p-jacks': 1, credits: 1, 'p-cone-in': 1, 'p-cone-out': 1 };
  const dark = () => document.documentElement.classList.contains('dark'), body = (g) => (dark() && NBODY[g]) || BODY[g];
  const FOOT = document.documentElement.classList.contains('bento-m') && !dark(); // the lower parts are rendered by day only
  const here = {}, used = {}, sets = {}; // sets: a card's picture and its moving parts, for acts.js
  const u = (n) => (n / 6.7).toFixed(3) + 'cqw';
  const E = { in: 'cubic-bezier(.5,0,.9,.5)', out: 'cubic-bezier(.2,.8,.2,1)', io: 'cubic-bezier(.6,0,.2,1)' };
  const an = (e, kf, o) => e.animate(kf, Object.assign({ fill: 'both', easing: 'linear' }, o));
  const mk = (p, cls, css, tag) => { const e = document.createElement(tag || 'i'); e.className = cls; if (css) e.style.cssText = css; p.appendChild(e); return e; };
  const at = (x, y, w, h) => `left:${u(x)};top:${u(y)};width:${u(w)};height:${u(h)};`;
  // a piece of a picture, laid exactly over itself, so it can move on its own
  const crop = (p, url, x, y, w, h, css = '') => mk(p, 'cr', at(x, y, w, h) + `background-image:url("${url}");background-position:${u(-x)} ${u(-y)};` + css);
  /* the burn (29 Dec 2026, his "can it have the burn effect on flash instead of just blinking white?", then "more like a
     wave of heat coming out of the lens vs a flash would fill a room all at once ... can the burn just heat up the space then
     fade out? same burn as the bar with the hot contrast"): the Work card's flash is the band across the top (density/burn.js)
     over the whole card, with the band's numbers: blur 4, saturate 8, contrast 3 and the melt (its five filters) at full heat.
     Then "can the camera lens close, then it opens and maybe we bring back one flash of white like before with the burn": the
     blades shut and open, one white flash fills the card, and the burn is what is left as the white clears. The camera fades while it is still hot and the opened
     card comes up through the same heat (fo.js, res.burn), so one flash cools over both.
     Filter lists holding a url() can't be blended by the browser, so the heat is written out frame by frame. */
  const FLASH = { hold: -70, out: 320 }; // no fill to wait for: the camera starts to fade 310 ms after the flash and takes 320
  const BURN = 1100, heat = (q) => (q < 0.24 ? 1 : Math.pow(1 - (q - 0.24) / 0.76, 1.5));
  // an iPhone's Safari works out the melt on the processor, too slow at its 3x: there the heat is the blur, the colour and the contrast
  const burn = (el, t0, white) => {
    const melt = !!document.getElementById('burnMelt4') && !(FOOT && CSS.supports('-webkit-touch-callout', 'none')), kf = [], N = 52;
    for (let i = 0; i <= N; i++) { const h = heat(i / N), m = Math.min(4, Math.floor(h * 5)); kf.push({ filter: h < 0.004 ? 'none' : (melt && h > 0.06 ? `url(#burnMelt${m}) ` : '') + `blur(${(4 * h).toFixed(2)}px) saturate(${(1 + 7 * h).toFixed(2)}) contrast(${(1 + 2 * h).toFixed(2)})` }); }
    el.animate(kf, { duration: BURN, delay: t0 + (white ? 30 : 0), easing: 'linear' });
    // the flash: the whole card white within two frames, gone in a quarter of a second, with the heat already under it
    if (white) an(mk(white, '', 'position:absolute;inset:0;background:#fff'), { opacity: [0, 1, 1, 0], offset: [0, 0.1, 0.28, 1] }, { duration: 300, delay: t0, easing: 'ease-out' });
  };
  const circle = (p, url, x, y, r, css = '') => crop(p, url, x - r, y - r, 2 * r, 2 * r, 'border-radius:50%;' + css);

  /* ── the camera's act ── gets the back (p), t0 when it has landed and T how long it has. The other six are in acts.js */
  const DEV = {
    work: ({ p, t0, T, A }) => {
      // the blades: sixteen small pictures of the glass, wide open to shut (iris.webp); the still picture is the fourth
      const N = 16, w = mk(p, '', at(430, 127.5, 125, 125) + `border-radius:50%;background:url("${IRIS}") 0 0 / ${N * 100}% 100% no-repeat`);
      const run = (list, delay, duration) => an(w, list.map((n) => ({ backgroundPosition: `${(n / (N - 1) * 100).toFixed(3)}% 0`, easing: 'steps(1, end)' })), { duration, delay, fill: 'forwards' });
      const seq = (a, b) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a + i * Math.sign(b - a));
      if (!blades) w.remove(); // no strip: the lens stays as it is and the flash still fires
      an(w, { opacity: [0, 1] }, { duration: 1, delay: t0 });
      run([...seq(3, 15), 15], t0 + 90, 420);
      run([...seq(15, 0), 0], t0 + T - 200, 210);
      burn(p, t0 + T, A);
      return { out: 'fade', x: 492, y: 190, burn: t0 + T };
    },
  };

  /* ── loading ── one at a time, decoded before it is used, a hovered or focused card first */
  const wait = Object.keys(BODY), url = (g) => (dark() && PALE[g] ? NIGHT : DIR) + g + '.webp';
  const fetchOne = (g) => { const n = wait.indexOf(g); if (n < 0) return Promise.resolve(); wait.splice(n, 1); const i = new Image(); i.src = url(g); let d = i.decode(); const P = (window.FOACT && FOACT.parts[g]) || {}, S = { I: i }, more = Object.keys(P).map((k) => { const e = new Image(); e.src = url(P[k]); S[k] = e; return e.decode(); });
    if (FOOT) { const e = new Image(); e.src = url('foot-' + g); more.push(e.decode().then(() => { S.foot = e; }, () => {})); }
    if (more.length) d = Promise.all([d, ...more]); sets[g] = S; if (g === 'work') { const b = new Image(); b.src = IRIS; d = Promise.all([d, b.decode().then(() => { blades = b; }, () => {})]); } return d.then(() => { here[g] = i; }, () => {}); };
  const next = () => { if (wait.length) fetchOne(wait[0]).then(next); };

  // the others: how long they work, no fill to wait for, and how long the way out takes
  const tm = (g) => { const q = FOACT.time(g); return { act: q.act, hold: -380, out: q.cut }; };

  window.FOB = {
    burn, FLASH, // fo.js's own camera, the css one, flashes the same way
    // what fo.js calls once, when the cards have become objects
    load() {
      if (navigator.connection && navigator.connection.saveData) return;
      const M = document.documentElement, seen = () => M.classList.contains('at-index') || M.classList.contains('drag');
      const go = () => (window.requestIdleCallback || ((f) => setTimeout(f, 600)))(next, { timeout: 4000 });
      // a phone opens on the cover: the pictures wait until the cards are first shown
      const first = () => { if (!M.classList.contains('bento-m') || seen()) return go(); const mo = new MutationObserver(() => { if (seen()) { mo.disconnect(); go(); } }); mo.observe(M, { attributes: true, attributeFilter: ['class'] }); };
      if (document.readyState === 'complete') first(); else addEventListener('load', first, { once: true });
      const soon = (e) => { const t = e.target.closest && e.target.closest('#bx > .tile[data-g]'); if (t) fetchOne(t.dataset.g); };
      document.addEventListener('pointerover', soon, { passive: true }); document.addEventListener('focusin', soon);
    },
    // the start of a turn: settles whether this turn wears the picture, so it cannot change half way round
    use(g) { used[g] = !!here[g]; return used[g] ? Object.assign({ act: ACT, body: body(g) }, g === 'work' ? { ...FLASH, act: 860 } : tm(g)) : null; },
    relight() { Object.keys(BODY).filter((g) => PALE[g]).forEach((g) => { delete here[g]; if (!wait.includes(g)) wait.push(g); }); setTimeout(next, 300); }, // the lights went on or off: the pale four change pictures
    on: (g) => !!used[g], ready: (g) => !!here[g],
    html: (g) => `<div class="bkp" data-c="${g}"><img alt="" src="${url(g)}">${sets[g] && sets[g].foot ? `<img alt="" class="bk-ext" src="${url('foot-' + g)}">` : ''}${sets[g] && sets[g].foot ? '' : '<i class="bk-foot"></i>'}${g === 'lines' ? `<i class="needle" style="${at(139, 130, 2.6, 76)}"></i>` : ''}</div>`,
    act(a) {
      const p = a.back.querySelector('.bkp'), g = p.dataset.c, k = a.W / 670;
      if (!DEV[g]) { FOACT.play({ g, tile: a.tile, S: sets[g], obj: a.obj, rig: a.rig, W: a.W, H: a.full, t0: a.t0, dur: a.dur, body: body(g), paper: a.paper, radius: a.radius }); return { bg: 'card', fg: '#141210', out: 'own' }; }
      const r = DEV[g]({ p, t0: a.t0, T: a.ACT, A: a.A });
      // what the camera sounds like (sound.js): the leaves close and meet, open, the flash, and the heat going out of it
      if (window.SND && g === 'work') SND.act({ tile: a.tile, cues: [...(blades ? [['shut', 90, { x: 0.73 }], ['open', a.ACT - 200, { x: 0.73 }]] : []), ['flash', a.ACT + 8, { x: 0.6 }], ['cool', a.ACT + 40, { long: 1, dead: 1 }]], t0: a.t0, clock: a.obj.getAnimations()[0] });
      return { bg: r.bg || 'card', fg: '#141210', out: r.out || 'fade', fill: r.fill, burn: r.burn, at: { x: r.x * k, y: r.y * k } };
    },
  };
})();
