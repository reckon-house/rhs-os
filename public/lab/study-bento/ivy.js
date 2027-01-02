/* Ivy Park by Beyoncé as a bento (22 Dec 2026, his "i think we're close to trying Ivy Park next!"). Lab only:
   /lab/density/crossref2-bstudy.html#study/ivy-park. sb.js is the engine (the resting view, the pages, the wires, the
   loader); this is the study: its words, its pictures, and the parts that move.

   Everything on it is the launch's own work, cut from the full-size page he designed (Nordstrom/ivy park/experience,
   .playwright-mcp/ivy/crops.py) and the study's own pictures (crops2.py). The hexagon is only ever an outline behind a rectangular picture, never a crop (his answer,
   8 Oct 2026). Client work: no "I". */
(function () {
  const SB = window.SB; if (!SB || !SB.kit) return;
  const { el, loop, script, still, EZ, OUT, run, note, lead, nx, sayCard, liveCard, copyPage, photoPage } = SB.kit;
  /* photographs are AVIF; cut-outs, lettering and the lightest ones are WebP */
  const I = '/lab/study-bento/ivy/', WEBP = /^(cut-|fig-|t-|(f-duo|f-wall|h-hex|h-hexh|m-sign|o-wall|ph-cobalt|ph-curl|ph-dancer|ph-skate)$)/, src = (n) => `${I}${n}.${WEBP.test(n) ? 'webp' : 'avif'}`, im = (n, p) => `<img src="${src(n)}" alt=""${p ? ` style="object-position:${p}"` : ''}>`;
  const PTS = '-50,0 -25,-43.3 25,-43.3 50,0 25,43.3 -25,43.3';
  const hex = (c) => `<span class="iv-h ${c || ''}"><svg viewBox="-50 -43.3 100 86.6"><polygon points="${PTS}"/></svg></span>`;

  /* round two (22 Dec 2026, 9:27 PM, his "this one can just be more about the design, the creative, the grids, crops"): the weeks and
     the sell-out share the last line, and the brief, the grid and the crops get lines of their own. Facts from the page's copy
     (scripts/edits/ivy-park.json, src/data/ivy-park-case-study.ts) or read off the comp itself. */
  const STORY = [
    ['os', 'Ivy Park by Beyoncé', 'I led creative for the launch of Beyoncé’s first activewear line,', 'a US exclusive for Nordstrom.', ''],
    ['page', 'The page', 'The store, the lookbook and the campaign ran', 'as one continuous scroll.', 'ph-hoodie'],
    ['brief', 'The brief', 'The brief was a name and a set of photographs.', 'Four weeks later the full concept went to Beyoncé’s creative team.', 'ph-arms'],
    ['grid', 'The grid', 'Every row gets a new composition', 'on one fixed spacing rule.', 'ph-beanie'],
    ['hex', 'The hexagon', 'A single hexagon became the signature of the launch,', 'from the athlete portraits to the product picker.', 'ph-pink'],
    ['crop', 'Art direction', 'The art direction is editorial,', 'full figures set against tight crops.', 'ph-duo'],
    ['type', 'The type', 'Headlines run at the scale of the photography,', 'from hairline to heavy bold in a single line.', 'ph-dancer'],
    ['camp', 'The campaign', 'We designed the page first,', 'and its layouts went on to email, social and <span style="white-space:nowrap">in-store</span> signs.', 'ph-vest'],
    ['launch', 'The launch', 'Six weeks from moodboard to launch, and 95% of the product sold out within days.', 'Nordstrom kept using the components for another two years.', 'ph-cap'],
  ];
  /* the front, cut from nine lines to five ("these all look pretty stripped out and we have a bunch of images rotating in the main hero now -
     can we inventory what we have and cut down?", 22 Dec 2026, 11:24 PM): one picture a line, no figure on a flat colour, and between them
     the five still light all six tiles (ALSO). The copy page tells it in five as well. */
  const TELL = [STORY[0], STORY[1], STORY[4],   /* the hexagon is the launch's defining shape, so it opens the study too (27 Dec 2026) */
    ['grid', 'The grid', 'Every row gets a new composition,', 'held together by one spacing rule and a single hexagon.', 'ph-beanie'],
    ['crop', 'Art direction', 'The brief was a name and a set of photographs.', 'Four weeks later the full concept went to Beyoncé’s creative team.', 'ph-duo'], STORY[8]];
  const ALSO = { crop: ['type'] };
  const NAMES = { os: 'Ivy Park by Beyoncé', page: 'The page', grid: 'The grid', hex: 'The hexagon', crop: 'Art direction', type: 'The type', camp: 'The campaign', wall: 'The wall', studio: 'The station', rain: 'The rain' };
  const HOST = { brief: 'page', launch: 'camp', wall: 'page', studio: 'hex', rain: 'type' };   /* lines without a card of their own light, and open, the nearest one; the full-frame photographs close onto one */
  const chip = (n) => `<i class="sb-chip">${im(n, { 'ph-hoodie': '22% 0', 'ph-arms': '55% 0', 'ph-dancer': '45% 0', 'ph-vest': '45% 12%', 'ph-cap': '50% 0', 'ph-beanie': '50% 12%', 'ph-duo': '40% 0' }[n])}</i>`;

  /* a window onto part of a picture: cx, cy = its middle, hf = its height as a share of the picture's, ar = its shape, iar = the picture's */
  const win = (n, iar, cx, cy, hf, ar) => { const k = iar / (hf * ar); return `<img src="${src(n)}" alt="" style="position:absolute;max-width:none;width:${k * 100}%;height:${100 / hf}%;left:${(.5 - cx * k) * 100}%;top:${(.5 - cy / hf) * 100}%">`; };
  /* ── the first card ──
     Two kinds of picture take turns: the giant word with somebody new in front of it, and the work itself filling the card (his "let's mix a few
     more hero images into this one", the five he sent). A word: [line, picture, its backdrop, the word's colour, height of the figure, its middle, how
     far down it starts]. A picture: [line, its class, its html, what it does while it is up]; every one rests in its last state. */
  const INK = '#157CA3', PALE = '#F4F6F6';
  const SOFT = 'cubic-bezier(.3,.1,.15,1)', SHOT = ['o-pink', .8105, .575, .29, .42];
  /* where the laptop's page stops, in the page picture's own pixels (1100 x 12335), and back to the top */
  const LSTOPS = [83, 800, 1560, 2080, 2960, 4110, 5420, 8600, 9690, 83];
  /* its screen in the photograph (1900 x 1150), under the bar: top left, top right, bottom right, bottom left */
  const LQUAD = [[494.2, 307.2], [1285.2, 136.6], [1395.2, 604.4], [607.6, 800.2]];
  /* a flat W x H box laid onto four corners */
  const lay = (W, H, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) => { const a1 = x1 - x2, b1 = y1 - y2, a2 = x3 - x2, b2 = y3 - y2, a3 = x0 - x1 + x2 - x3, b3 = y0 - y1 + y2 - y3, d = a1 * b2 - a2 * b1, g = (a3 * b2 - a2 * b3) / d, q = (a1 * b3 - a3 * b1) / d;
    return `matrix3d(${[(x1 - x0 + g * x1) / W, (y1 - y0 + g * y1) / W, 0, g / W, (x3 - x0 + q * x3) / H, (y3 - y0 + q * y3) / H, 0, q / H, 0, 0, 1, 0, x0, y0, 0, 1].map((v) => +v.toFixed(9)).join(',')})`; };
  const SC = [
    ['os', 'fig-skate', '', PALE, 0, 0, 0],
    /* the whole launch page scrolls on the laptop's screen, under the photograph's own Nordstrom bar, which stays put (his "have it scroll on
       the screen here? leaving the nordstrom nav bar persistent?", 29 Dec 2026) */
    ['page', 'im-lap', `<img src="${src('h-laptop')}" alt=""><div class="lp"><img src="${src('page')}" alt=""></div>`, (p) => { const n = LSTOPS.length - 1, k = []; LSTOPS.forEach((y, i) => { const t = { translate: `0 ${-y / 123.35}%` }; k.push({ ...t, offset: i / n }); if (i < n) k.push({ ...t, offset: (i + .4) / n, easing: 'cubic-bezier(.55,0,.2,1)' }); }); return [p('.lp img', k, { duration: 10000, delay: 1000, iterations: Infinity })]; }],
    /* the hexagon page's own picture: the portrait, the seven outlines and the field behind them */
    ['hex', 'im-hex', () => hexHtml(), () => []],
    /* the whole collection, row by row: "can we use this new one so we can scroll vertically and not have to zoom in?" (23 Dec 2026, 12:03 AM) */
    ['grid', 'im-col', `<img src="${src('h-grid')}" alt="">`, (p) => { const y = (n) => ({ translate: `0 var(--y${n})` }); return [p('img', [y(0), { ...y(0), offset: .25, easing: EZ }, { ...y(1), offset: .38 }, { ...y(1), offset: .5, easing: EZ }, { ...y(2), offset: .63 }, { ...y(2), offset: .77, easing: EZ }, { ...y(3), offset: .9 }, y(3)], { duration: 5000 })]; }],
    ['crop', 'im-crop', `<div class="hf"><img class="un" src="${src(SHOT[0])}" alt=""><u class="ve"></u><div class="fm"><div></div><s></s><s></s><s></s><s></s></div></div><div class="ct"></div>`,
      (p) => [p('.ve', [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 1150, easing: EZ }), p('.fm', [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 750, easing: EZ }), p('.ct', [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 950, delay: 1450, easing: EZ })]],
    ['launch', 'im-sign', `<img src="${src('h-sign')}" alt="">`, (p) => [p('img', [{ translate: '0 -7%' }, { translate: '0 -8%', offset: .42, easing: EZ }, { translate: '0 -23%' }], { duration: 2100 })]],
  ];
  const isPic = (x) => typeof x[3] === 'function';
  /* Chrome can leave a part that has been animated hidden after its parent is shown again (the model went missing the second time round), so a
     scene's moving parts are told as well; .playwright-mcp/bstudy/ghost.cjs looks for it */
  const vis = (x, on) => [x, ...x.querySelectorAll('.iv-fig, .iv-tn, .fm, .ve, .iv-im > img'), ...(x.matches('.iv-im') ? x.children : [])].forEach((e) => { e.style.visibility = on ? 'visible' : 'hidden'; });
  const hero = { c: [0, 12, 0, 2], cls: 'sb-os iv-os', html: () => SC.map(([id, f, bg, w], i) => typeof w === 'function' ? `<div class="iv-sc iv-im ${f}" data-s="${id}" style="visibility:hidden">${typeof bg === 'function' ? bg() : bg}</div>` : `<div class="iv-sc" data-s="${id}" style="${i ? 'visibility:hidden' : ''}"><div class="sb-plate iv-wall"${bg ? ` style="background:${bg}"` : ''}>${bg ? '' : im('ph-skate')}</div><div class="sb-word" style="color:${w}"><span>Ivy</span></div><div class="iv-tn">${hex()}</div><div class="sb-plate iv-fig">${im(f)}</div></div>`).join('')
      + '<div class="sb-id">Ivy Park by Beyoncé<span>Creative direction, design</span></div><div class="sb-cap"></div>'
      + ['Digital', 'Campaigns'].map((x) => `<span class="sb-on sp-line">${x}</span>`).join('') + '<span class="sp-meta"><span class="sp-kk"><span class="sb-on y">2016</span></span></span>',
    size(e, w, h) { e.dataset.s = e.dataset.s || 'os'; { const l = e.closest('.sb-rest'), f = l && l.querySelector('.sb-fa[data-f=os]'); f && burst(f); }
      { const t = e.querySelector('.im-col > img'), k = w / 1754, end = 3914 - h / k; [0, 1222, 1902, 3914].forEach((y, i) => t.style.setProperty('--y' + i, -Math.min(y, end) * k + 'px')); }
      { const t = e.querySelector('.im-lap .lp'), k = Math.max(w / 1900, h / 1150), X = (w - 1900 * k) * .42, Y = (h - 1150 * k) * .4, W = Math.round(1240 * k), H = Math.round(W * .582); t.style.width = W + 'px'; t.style.height = H + 'px'; t.style.transform = lay(W, H, LQUAD.map(([x, y]) => [X + x * k, Y + y * k])); }
      /* the studio photograph whole on the left half, and the crop made from it on the right */
      { const [n, a, cx, cy, hf] = SHOT, c = e.querySelector('.im-crop'), un = c.querySelector('.un'), fm = c.querySelector('.fm'), w2 = w / 2 - 2, f = w2 / h, W = Math.max(w2, h * a), H = W / a, L = (w2 - W) / 2, T = Math.min(0, Math.max(h - H, h * .5 - cy * H)), fw = hf * f / a;
        un.style.cssText = `position:absolute;max-width:none;width:${W}px;height:${H}px;left:${L}px;top:${T}px`; fm.style.cssText = `left:${L + (cx - fw / 2) * W}px;top:${T + (cy - hf / 2) * H}px;width:${fw * W}px;height:${hf * H}px;visibility:${fm.style.visibility}`;
        { const x = e.querySelector('.im-hex'); x.querySelector('.iv-st7').style.setProperty('--h', Math.min(h * .88, w * .8) + 'px'); if (still()) hexOn(x); }
        c.querySelector('.ct').innerHTML = fm.firstElementChild.innerHTML = win(n, a, cx, cy, hf, f); }
      e.querySelectorAll('.sb-word').forEach((wd, i) => { const sp = wd.firstElementChild; if (!i) { wd.style.fontSize = '100px'; e._f = 100 * (w - 34) / sp.offsetWidth; } const f = Math.min(e._f, (h - 86) / .7); wd.style.fontSize = f + 'px'; wd.style.left = (w - sp.offsetWidth * 1) / 2 - f * .055 + 'px'; wd.style.top = h - f * .7 - 14 + 'px'; });
      e.querySelectorAll('.iv-sc').forEach((s, i) => { if (isPic(SC[i])) return; const [, , bg, , k, x, d] = SC[i], g = s.querySelector('.iv-fig'), m = g.firstElementChild, fit = () => { const a = m.naturalWidth / m.naturalHeight || .6;
          if (!bg) { const W = Math.max(w, h * a) * 1.02, H = W / a, st = `left:${(w - W) * .5}px;top:${(h - H) * .42}px;width:${W}px;height:${H}px`; g.style.cssText = st; s.querySelector('.iv-wall').style.cssText = st; return; }
          const H = h * k, W = H * a; g.style.cssText = `left:${w * x - W / 2}px;${d === 'top' ? 'top:0' : `bottom:${h * d}px`};width:${W}px;height:${H}px`; }; m.complete && m.naturalWidth ? fit() : m.addEventListener('load', fit, { once: true }); fit();
        const t = s.querySelector('.iv-tn'), z = h * 1.18; t.style.cssText = `left:${w * (bg ? x : .5) - z / 2}px;top:${h * .5 - z / 2}px;width:${z}px;height:${z}px`; });
    },
    run(e, B) { const P = [...e.querySelectorAll('.iv-sc')]; let at = 0, go = []; e.dataset.s = 'os';
      const word = (n) => !isPic(SC[n]), fig = (x) => x.querySelector('.iv-fig');
      B.show = (id) => { const n = SC.findIndex((x) => x[0] === id); if (n < 0 || n === at) return; const was = at, A = P[at], Z = P[n], D = still() ? 0 : 900; at = n; e.dataset.s = id;
        P.forEach((x) => { x.getAnimations().forEach((a) => a.cancel()); x.style.zIndex = x === Z ? 2 : x === A ? 1 : 0; vis(x, x === Z || x === A); });
        const o = { duration: D, easing: EZ }, old = go; go = []; Z.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], o).finished.then(() => { if (P[at] !== A) { vis(A, false); old.forEach((a) => a.cancel()); } }, () => {});
        if (!D) return;
        if (id === 'hex') go = [hexOn(Z)]; else if (!word(n)) go = SC[n][3]((q, k, t) => Z.querySelector(q).animate(k, { fill: 'both', ...t }));
        else { if (SC[n][2]) fig(Z).animate([{ translate: '0 38%' }, { translate: '0 0' }], { duration: 1250, easing: 'cubic-bezier(.3,.1,.1,1)' }); else Z.querySelector('.sb-word').animate([{ translate: '0 105%' }, { translate: '0 0' }], { duration: 1200, delay: 260, easing: EZ, fill: 'backwards' }); Z.querySelector('.iv-tn').animate([{ rotate: '0deg' }, { rotate: '60deg' }], { duration: 1300, easing: EZ }); }
        if (word(was)) { if (SC[was][2]) fig(A).animate([{ translate: '0 0' }, { translate: '0 -7%' }], o); if (word(n)) A.querySelector('.iv-tn').animate([{ rotate: '0deg' }, { rotate: '60deg' }], { duration: 1300, easing: EZ }); } };
      return { on() { go.forEach((a) => a.playState === 'paused' && a.play()); }, off() { go.forEach((a) => a.playState === 'running' && a.pause()); } }; } };

  /* ── the page being made: moodboard, wireframe (his first one, 21 Jan 2016), type, pictures, colour, live ── */
  const sheet = (s) => `<div class="iv-pg" data-s="${s}"><div class="mb">${['ph-rain', 'ph-pink', 'ph-court', 'ph-curl', 'ph-beanie', 'ph-rings', 'ph-duo', 'ph-dancer'].map((n) => `<i>${im(n)}</i>`).join('')}</div>
    <b class="bx a"><i>Image</i>${im('ph-share', '50% 34%')}</b><b class="bx c"><i>Image</i>${im('ph-arms', '50% 0')}</b><b class="bx d"><i>Image</i>${im('ph-rain', '60% 30%')}</b><b class="bx e"><i>Image</i>${im('ph-cobalt')}</b><b class="bx f"><i>Image</i>${im('ph-duo', '40% 0')}</b><b class="tx"><u></u><u></u><u></u></b>${hex()}<b class="ty"><img src="${src('t-confidence')}" alt=""><img src="${src('t-strength')}" alt=""></b><div class="lv">${im('page')}</div></div>`;
  /* down the finished page, stopping where the page itself stops */
  const STOPS = [0, 1180, 2560, 3420, 5060, 7180, 8260, 9420, 11200, 12560, 15060, 17000, 19300];
  const tour = (m, box, ms) => { let a = null; return { on() { if (still()) return; if (a) { a.play(); return; } const go = () => { const H = m.offsetHeight, h = box.clientHeight, S = [...STOPS.map((y) => Math.min(y / 21866 * H, H - h)), 0], n = S.length - 1, k = []; S.forEach((y, i) => { const t = `translateY(${-y}px)`, o = i / n; if (i < n) { k.push({ transform: t, offset: o, easing: 'linear' }, { transform: t, offset: o + .42 / n, easing: 'cubic-bezier(.6,0,.2,1)' }); } else k.push({ transform: t, offset: 1 }); }); a = m.animate(k, { duration: ms || 30000, iterations: Infinity }); }; m.complete && m.naturalWidth ? go() : m.addEventListener('load', go, { once: true }); }, off() { a && a.pause(); } }; };

  /* ── the launch's own lettering, piece by piece ── */
  const LK = [
    `<div class="iv-lk" data-k="0"><s>IVY</s>${`<img class="l1" src="${src('t-courage')}" alt=""><img class="l2" src="${src('t-is')}" alt=""><img class="l3" src="${src('t-power')}" alt="">`}</div>`,
    `<div class="iv-lk two" data-k="1"><s>4</s>${`<img class="l1" src="${src('t-confidence')}" alt=""><img class="l2" src="${src('t-is')}" alt=""><img class="l3" src="${src('t-strength')}" alt="">`}</div>`];
  const letter = (L, dir) => { if (still()) return; const [a, b, c] = ['.l1', '.l2', '.l3'].map((x) => L.querySelector(x)), g = L.querySelector('s');
    if (dir > 0) { g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1100, easing: OUT, fill: 'backwards' }); a.animate([{ clipPath: 'inset(-5% 100% -5% 0)', translate: '-9% 0' }, { clipPath: 'inset(-5% 0 -5% 0)', translate: '0 0' }], { duration: 1000, delay: 160, easing: EZ, fill: 'backwards' }); b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 860, fill: 'backwards' }); c.animate([{ clipPath: 'inset(0 -5% 100% -5%)', translate: '0 -14%' }, { clipPath: 'inset(0 -5% 0 -5%)', translate: '0 0' }], { duration: 900, delay: 760, easing: EZ, fill: 'backwards' }); } };

  /* the launch page's own lettering as outlines: the logo from the artwork in the layered file, Courage is Power redrawn over the comp letter for letter */
var IVT = { logo: `<svg class="iv-lg" viewBox="0 0 752.4 539.2" role="img" aria-label="Ivy Park"><svg width="752.4" height="329.5" viewBox="0 0 752.4 329.5"><path d="M13.79 329.35L118.50 329.35L118.50 0.00L13.79 0.00L13.79 329.35ZM643.50 0.00L592.76 119.93L542.48 0.00L346.79 0.00L292.82 218.18L238.85 0.00L126.30 0.00L225.47 329.34L357.40 329.34L447.85 31.73L539.25 207.11L539.25 329.34L644.42 329.34L644.42 207.11L752.36 0.00L643.50 0.00Z"/></svg><svg y="336.5" width="752.4" height="202.7" viewBox="0 336.5 752.4 202.7"><path fill-rule="evenodd" d="M61.88 428.78L79.19 428.78C88.84 428.78 95.41 427.00 98.92 423.45C102.42 419.91 104.17 414.59 104.17 407.49C104.17 400.39 102.37 395.07 98.78 391.52C95.18 387.98 88.65 386.20 79.19 386.20L61.88 386.20L61.88 428.78ZM0.00 336.53L78.62 336.53C94.71 336.53 108.14 338.37 118.93 342.06C129.71 345.75 138.28 350.77 144.62 357.11C150.95 363.45 155.45 370.92 158.10 379.53C160.75 388.14 162.07 397.37 162.07 407.20C162.07 417.24 160.70 426.60 157.96 435.30C155.21 444.01 150.72 451.53 144.47 457.87C138.23 464.21 129.71 469.22 118.93 472.91C108.14 476.60 94.80 478.45 78.91 478.45L61.88 478.45L61.88 539.19L0.00 539.19L0.00 336.53ZM205.84 336.53L139.98 539.19L203.56 539.19L212.36 506.55L276.51 506.55L285.59 539.19L350.59 539.19L285.31 336.53L205.84 336.53ZM244.44 389.04L262.89 456.31L225.99 456.31L244.44 389.04ZM421.36 427.36L442.81 427.36C452.40 427.36 459.22 425.56 463.26 421.96C467.31 418.37 469.33 412.98 469.33 405.79C469.33 398.60 467.31 393.20 463.26 389.61C459.22 386.01 452.40 384.21 442.81 384.21L421.36 384.21L421.36 427.36ZM530.07 402.95C530.07 416.57 527.47 428.21 522.27 437.86C517.06 447.51 509.73 455.37 500.27 461.42L542.28 539.19L476.43 539.19L444.07 474.19L421.36 474.19L421.36 539.19L360.62 539.19L360.62 336.53L447.62 336.53C463.16 336.53 476.19 338.28 486.72 341.78C497.24 345.28 505.72 350.01 512.16 355.97C518.60 361.93 523.20 368.98 525.95 377.12C528.70 385.26 530.07 393.86 530.07 402.95M672.12 336.53L618.76 403.80L618.76 336.53L554.33 336.53L554.33 539.19L618.76 539.19L618.76 478.73L634.94 459.15L676.95 539.19L747.06 539.19L676.66 412.03L739.68 336.53L672.12 336.53Z"/></svg></svg>`,
  courage: `<svg class="iv-cp" viewBox="0 0 1052 94" role="img" aria-label="Courage is Power"><g class="c"><path pathLength="1" d="M75.7 15.30A43.83 43.83 0 1 0 75.7 79.20"/><path pathLength="1" d="M129.98 3.22A44.1 44 0 1 0 130 3.22Z"/><path pathLength="1" d="M190 4.7V59.9A31.25 31.25 0 0 0 252.5 59.9V4.7"/><path pathLength="1" d="M273 90.2V4.65H304A25.93 25.93 0 0 1 304 56.5H273M306 56.5L327 90.2"/><path pathLength="1" d="M339.2 90.2L377 2.6L414.6 90.2M350.4 63.3H403.4"/><path pathLength="1" d="M488.7 15.30A43.83 43.83 0 1 0 458.74 91.08C471 91.08 482 87.6 489.6 82.4V50.6H460"/><path pathLength="1" d="M556.5 4.66H506V90H556.5M506 45.2H551"/></g><g class="i" transform="translate(588 61.2)"><path transform="matrix(.04 0 0 -.04 -2.69 29)" d="M102 19C102 9 111 0 121 0H161C171 0 180 9 180 19V681C180 691 171 700 161 700H121C111 700 102 691 102 681Z"/><path transform="matrix(.04 0 0 -.04 7 29)" d="M63 71C76 59 156 -10 274 -10C391 -10 490 66 490 170C490 286 403 337 268 392C184 427 133 466 133 533C133 575 165 643 271 643C332 643 395 601 402 597C418 588 428 592 437 606C441 612 445 619 449 625C461 644 449 656 443 659C443 659 370 710 272 710C113 710 59 600 59 532C59 418 125 373 235 325C350 277 410 236 410 167C410 108 357 57 276 57C187 57 114 127 107 133C93 145 82 137 72 124C67 118 62 111 57 105C45 86 55 78 63 71Z"/></g><g class="p" transform="translate(648 0)"><path transform="matrix(0.1222 0 0 -0.1222 -12.47 90.2)" d="M102 19C102 9 110 0 121 0H159C169 0 178 9 178 19V254H343C465 254 566 355 566 479C566 600 465 700 342 700H121C110 700 102 691 102 681ZM178 328V624H337C419 624 489 562 489 481C489 395 419 328 337 328Z"/><path transform="matrix(0.1222 0 0 -0.1222 59.71 90.2)" d="M51 349C51 149 210 -10 410 -10C610 -10 770 149 770 349C770 549 610 710 410 710C210 710 51 549 51 349ZM121 349C121 508 251 640 410 640C569 640 700 508 700 349C700 190 569 60 410 60C251 60 121 190 121 349Z"/><path transform="matrix(0.1222 0 0 -0.1222 154.73 90.2)" d="M226 4C228 -4 236 -10 244 -10H260C267 -10 274 -5 277 1L447 542H452L625 1C628 -5 635 -10 642 -10H658C666 -10 674 -4 676 4L865 676C869 690 861 700 847 700H805C797 700 789 693 787 686L651 168H647L477 699C475 705 468 710 460 710H442C433 710 427 705 425 699L258 168H254L115 686C113 693 105 700 97 700H55C41 700 33 690 37 676Z"/><path transform="matrix(0.1222 0 0 -0.1222 263.68 90.2)" d="M102 19C102 9 110 0 121 0H515C526 0 534 9 534 19V48C534 58 526 67 515 67H179V322H466C476 322 485 330 485 341V370C485 380 476 389 466 389H179V633H515C526 633 534 642 534 652V681C534 691 526 700 515 700H121C110 700 102 691 102 681Z"/><path transform="matrix(0.1222 0 0 -0.1222 333.70 90.2)" d="M102 19C102 9 110 0 121 0H160C170 0 179 9 179 19V274H370L503 9C505 5 510 0 519 0H570C587 0 594 16 587 29L450 283C537 318 598 395 598 487C598 606 500 700 380 700H121C110 700 102 691 102 681ZM181 340V627H375C452 627 519 562 519 486C519 404 452 340 375 340Z"/></g></svg>` };
  /* the logo's two lines rise into place; Courage is written on, then Power rises beside it, one line along the foot of the photograph */
  const logoIn = (e) => e.querySelectorAll('.iv-lg svg > path').forEach((x, i) => x.animate([{ transform: `translateY(${i ? 210 : 336}px)` }, { transform: 'none' }], { duration: 1000, delay: 700 + i * 110, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
  /* "Ivy Park is for everybody and every body", redrawn over the launch page's own setting letter for letter */
  const EVERY = `<svg class="iv-ev" viewBox="20 24 1050 178" role="img" aria-label="Ivy Park is for everybody and every body"><g class="t"><path pathLength="1" d="M26.5 26.9V81.1"/><path pathLength="1" d="M37.9 26.9L61 81.5L84.1 26.9"/><path pathLength="1" d="M91.9 26.9L112.5 54.5L133.1 26.9M112.5 54.5V81.1"/><path pathLength="1" d="M160.9 81.1V26.9H177.5A17.6 17.6 0 0 1 177.5 62.1H160.9"/><path pathLength="1" d="M193.9 81.1L217.5 26.5L241.1 81.1M201.7 63.2H233.3"/><path pathLength="1" d="M252.9 81.1V26.9H273A15.8 15.8 0 0 1 273 58.6H252.9M274 58.6L289.1 81.1"/><path pathLength="1" d="M300.9 26.9V81.1M332.1 26.9L301.9 54.3L333.1 81.1"/><path pathLength="1" d="M362.5 26.9V81.1"/><path pathLength="1" d="M377.9 74.9C381.1 77.9 387.4 81.1 395.3 81.1C404.2 81.1 411.1 75.8 411.1 69.1C411.1 61.4 404.4 57.6 393.2 53.3C384.5 50 379.2 46.4 379.2 38.9C379.2 34.2 383 26.9 395 26.9C401.6 26.9 406.6 29.9 408.6 31.2"/><path pathLength="1" d="M475.1 26.9H442.9V81.1M442.9 54.7H471.9"/><path pathLength="1" d="M483.9 54A28.1 27.6 0 1 1 540.1 54A28.1 27.6 0 1 1 483.9 54Z"/><path pathLength="1" d="M553.9 81.1V26.9H574A15.8 15.8 0 0 1 574 58.6H553.9M575 58.6L590.1 81.1"/><path pathLength="1" d="M655.1 26.9H622.9V81.1H655.1M622.9 53.5H652.2"/><path pathLength="1" d="M666.9 26.9L690 81.5L713.1 26.9"/><path pathLength="1" d="M756.1 26.9H723.9V81.1H756.1M723.9 53.5H753.2"/><path pathLength="1" d="M771.9 81.1V26.9H792A15.8 15.8 0 0 1 792 58.6H771.9M793 58.6L808.1 81.1"/><path pathLength="1" d="M814.9 26.9L835.5 54.5L856.1 26.9M835.5 54.5V81.1"/><path pathLength="1" d="M865.9 26.9H885.7A12.7 12.7 0 0 1 885.7 52.4H865.9M885.7 52.4H885.7A14.4 14.4 0 0 1 885.7 81.1H865.9V26.9"/><path pathLength="1" d="M910.9 54A28.1 27.6 0 1 1 967.1 54A28.1 27.6 0 1 1 910.9 54Z"/><path pathLength="1" d="M979.9 26.9H996A27.1 27.1 0 0 1 996 81.1H979.9Z"/><path pathLength="1" d="M1025.9 26.9L1046.5 54.5L1067.1 26.9M1046.5 54.5V81.1"/></g><g class="b"><g><path transform="matrix(0.1012 0 0 -0.1021 21.00 199.2)" d="M23 0H63C72 0 78 6 80 11L153 176H508L582 11C584 6 590 0 599 0H639C654 0 662 13 656 26L354 699C351 705 346 710 337 710H327C318 710 313 705 310 699L6 26C0 13 8 0 23 0ZM181 238 327 566H335C384 457 432 347 481 238Z"/></g><g><path transform="matrix(0.1018 0 0 -0.1021 102.62 199.2)" d="M102 19C102 9 111 0 121 0H156C167 0 175 9 175 19V563C175 563 176 563 176 563L635 -10H653C663 -10 672 -2 672 8V681C672 691 663 700 653 700H618C607 700 599 691 599 681V148C598 148 598 148 597 148L146 710H121C111 710 102 702 102 692Z"/></g><g><path transform="matrix(0.1012 0 0 -0.1021 196.68 199.2)" d="M102 19C102 9 110 0 120 0H344C537 0 695 157 695 351C695 543 537 700 344 700H120C110 700 102 691 102 681ZM178 69V632H328C492 632 611 515 611 351C611 186 492 69 328 69Z"/></g><g><path transform="matrix(0.1019 0 0 -0.1021 324.61 199.2)" d="M102 19C102 9 110 0 121 0H515C526 0 534 9 534 19V48C534 58 526 67 515 67H179V322H466C476 322 485 330 485 341V370C485 380 476 389 466 389H179V633H515C526 633 534 642 534 652V681C534 691 526 700 515 700H121C110 700 102 691 102 681Z"/></g><g><path transform="matrix(0.1012 0 0 -0.1021 400.90 199.2)" d="M309 1C312 -5 319 -10 326 -10H336C344 -10 350 -5 353 1L657 674C663 687 655 700 640 700H600C592 700 585 694 583 689L334 129H330L81 689C79 694 73 700 64 700H24C9 700 1 687 7 674Z"/></g><g><path transform="matrix(0.1019 0 0 -0.1021 482.61 199.2)" d="M102 19C102 9 110 0 121 0H515C526 0 534 9 534 19V48C534 58 526 67 515 67H179V322H466C476 322 485 330 485 341V370C485 380 476 389 466 389H179V633H515C526 633 534 642 534 652V681C534 691 526 700 515 700H121C110 700 102 691 102 681Z"/></g><g><path transform="matrix(0.1008 0 0 -0.1021 558.72 199.2)" d="M102 19C102 9 110 0 121 0H160C170 0 179 9 179 19V274H370L503 9C505 5 510 0 519 0H570C587 0 594 16 587 29L450 283C537 318 598 395 598 487C598 606 500 700 380 700H121C110 700 102 691 102 681ZM181 340V627H375C452 627 519 562 519 486C519 404 452 340 375 340Z"/></g><g><path transform="matrix(0.1003 0 0 -0.1021 641.60 199.2)" d="M243 19C243 9 251 0 262 0H301C311 0 320 9 320 19V338L564 671C572 684 564 700 548 700H501C494 700 488 695 485 691L283 412L81 691C78 695 72 700 65 700H18C2 700 -6 684 2 671L243 337Z"/></g><g><path transform="matrix(0.1011 0 0 -0.1021 749.69 199.2)" d="M102 19C102 9 110 0 121 0H349C478 0 567 81 567 193C567 285 500 334 447 356C494 383 545 439 545 516C545 621 462 700 340 700H121C110 700 102 691 102 681ZM177 386V631H340C417 631 460 583 460 511C460 441 417 386 340 386ZM175 67V317H340C418 317 483 265 483 194C483 122 430 67 357 67Z"/></g><g><path transform="matrix(0.1015 0 0 -0.1021 828.82 199.2)" d="M51 349C51 149 210 -10 410 -10C610 -10 770 149 770 349C770 549 610 710 410 710C210 710 51 549 51 349ZM121 349C121 508 251 640 410 640C569 640 700 508 700 349C700 190 569 60 410 60C251 60 121 190 121 349Z"/></g><g><path transform="matrix(0.1012 0 0 -0.1021 922.68 199.2)" d="M102 19C102 9 110 0 120 0H344C537 0 695 157 695 351C695 543 537 700 344 700H120C110 700 102 691 102 681ZM178 69V632H328C492 632 611 515 611 351C611 186 492 69 328 69Z"/></g><g><path transform="matrix(0.1003 0 0 -0.1021 1012.60 199.2)" d="M243 19C243 9 251 0 262 0H301C311 0 320 9 320 19V338L564 671C572 684 564 700 548 700H501C494 700 488 695 485 691L283 412L81 691C78 695 72 700 65 700H18C2 700 -6 684 2 671L243 337Z"/></g></g></svg>`;
  const everyIn = (e) => { const q = (x) => [...e.querySelectorAll('.iv-ev ' + x)], fill = 'backwards'; q('.t path').forEach((x, i) => x.animate([{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: .08 }, { strokeDashoffset: 0 }], { duration: 800, delay: 520 + i * 26, easing: EZ, fill })); q('.b g').forEach((x, i) => x.animate([{ opacity: 0, translate: '0 46px' }, { opacity: 1, translate: '0 0' }], { duration: 620, delay: 900 + i * 34, easing: 'cubic-bezier(.16,1,.3,1)', fill })); };
  const courageIn = (e) => { const q = (x) => [...e.querySelectorAll('.iv-cp ' + x)], bk = 'backwards'; q('.c path').forEach((x, i) => x.animate([{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: .08 }, { strokeDashoffset: 0 }], { duration: 900, delay: 950 + i * 70, easing: EZ, fill: bk })); q('.i').forEach((x) => x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 1750, fill: bk })); q('.p path').forEach((x, i) => x.animate([{ opacity: 0, translate: '0 46px' }, { opacity: 1, translate: '0 0' }], { duration: 650, delay: 1550 + i * 80, easing: 'cubic-bezier(.16,1,.3,1)', fill: bk })); };

  /* ── the grid as channels ── "here instead of the sizes can we show the different channels they could be use in somehow? then let's fill the
     space too and not leave room on the sides" (22 Dec 2026, 11:37 PM). Two sheets, each filling the card; a frame is drawn as its channel
     first (its bar, its buttons, its name), then the picture fills it. */
  const ic = (d, w = 16) => `<svg viewBox="0 0 ${w} 16" style="width:calc(${w}px * var(--u));height:calc(16px * var(--u))"><path d="${d}"/></svg>`;
  const IC = { mail: ic('M1.5 3.5h13v9h-13zM1.5 4l6.5 5 6.5-5'), heart: ic('M8 13.6C4.4 10.900 2 8.800 2 6.100A3.100 3.100 0 0 1 8 4.900 3.100 3.100 0 0 1 14 6.100C14 8.800 11.600 10.900 8 13.600Z'), talk: ic('M2 7.700a6 5.500 0 1 1 3 4.800L2.200 13.400 3.100 10.800A5.500 5.500 0 0 1 2 7.700Z'), send: ic('M14 2L1.800 6.500 7 9 9.500 14.200ZM14 2L7 9'), bat: ic('M1 4.500h17v7H1zM20 6.800v2.400M3 6.500h10v3H3z', 22) };
  const CH = {
    story: ['Story', 'o-vest', '51% 0', 'A model in a grey hooded vest', (n) => `<div class="ov"><div class="br"><s></s><s></s><s></s><s></s></div><div class="who"><s class="av"></s>${n}</div><div class="rp"><s></s>${IC.heart}</div></div>`],
    page: ['Website', 'ph-cap', '50% 0', 'A model in a white cap and mesh coat', 0, (n) => `<s class="dt"></s><s class="dt"></s><s class="dt"></s><span class="ad">${n}</span>`],
    mail: ['Email', 'o-arms', '50% 0', 'A model in a white mesh jacket', 0, (n) => `${IC.mail}${n}<s class="ln"></s>`],
    post: ['Social post', 'o-cobalt', '50% 30%', 'A model in cobalt leggings', 0, (n) => `<s class="av"></s>${n}`, () => IC.heart + IC.talk + IC.send],
    phone: ['Phone', 'o-pink', '50% 0', 'A model in a pink sweatshirt', () => '<s class="hm"></s>', (n) => `${n}<s class="gp"></s>${IC.bat}`],
    car: ['Carousel', 'ph-hoodie', '20% 0', 'A model in a grey Ivy Park hoodie', 0, 0, (n) => `${n}<s class="gp"></s><s class="dt"></s><s class="dt"></s><s class="dt"></s>`],
    shop: ['Product page', 'ph-curl', '52% 50%', 'A model in a black and lilac outfit', 0, 0, (n) => `${n}<s class="gp"></s><s class="sw" style="--c:#141617"></s><s class="sw" style="--c:#B9AFC6"></s><s class="sw" style="--c:#157CA3"></s>`],
    sign: ['Store sign', 'ph-beanie', '50% 0', 'A model pulling down a black Ivy Park beanie', 0, 0, (n) => `<s class="bo"></s><s class="gp"></s>${n}<s class="gp"></s><s class="bo"></s>`],
    ban: ['Banner', 'f-rings', '0 40%', 'The campaign lead kneeling with both hands on gym rings', (n) => `<div class="ov"><span class="nm">${n}</span><div class="iv-bl">${IVT.logo}<span class="bt">Shop now</span></div></div>`],
  };
  const chan = (k, i) => { const [n, p, at, alt, over, top, foot] = CH[k]; return `<div class="iv-n n-${k}" style="--i:${i}">${top ? `<div class="t">${top(n)}</div>` : ''}<div class="p"><svg class="x" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L100 100M100 0L0 100"/></svg><div class="im"><img src="${src(p)}" alt="${alt}" style="object-position:${at}"></div>${over ? over(n) : ''}</div>${foot ? `<div class="f">${foot(n)}</div>` : ''}</div>`; };
  const CSA = () => `<div class="r" style="flex:62">${chan('story', 0)}${chan('page', 1)}</div><div class="r" style="flex:38">${chan('mail', 2)}${chan('post', 3)}${chan('phone', 4)}</div>`,
    CSB = () => `<div class="r" style="flex:69"><div class="c">${chan('car', 0)}${chan('shop', 1)}</div>${chan('sign', 2)}</div><div class="r" style="flex:31">${chan('ban', 3)}</div>`;
  const channels = () => { const on = still() ? ' p1 p2' : ''; return `<div class="iv-chs"><div class="iv-sh${on}">${CSA()}</div><div class="iv-sh b${on}">${CSB()}</div></div>`; };
  const chanRun = (e) => { const m = e.querySelector('.iv-chs'), S = [...m.children]; return script(async (w) => { S.forEach((x) => { x.className = x.className.replace(/ p\d/g, ''); }); m.classList.remove('dn'); await w(350); for (let k = 0; ; k ^= 1) { const a = S[k], b = S[k ^ 1]; a.classList.add('p1'); await w(1700); a.classList.add('p2'); await w(5200); m.classList.toggle('dn', !k); await w(450); b.classList.add('p1'); await w(750); a.classList.remove('p1', 'p2'); } }); };

  /* ── the photographs as they came, and the crop that was made from each: [picture, its shape, the crop's middle, the crop's height] ── */
  const CROPS = [['o-vest', .8223, .43, .3, .5], ['o-pink', .8105, .575, .27, .42], ['o-duo', .8291, .36, .27, .48], ['o-arms', .8108, .38, .31, .54]];   /* the studio pictures: the ones on location ran as they were shot */

  /* ── one picture, every shape it had to go in ── */
  const SHAPES = [['Banner', 'Wide and shallow'], ['Email', 'Tall enough to scroll'], ['Social post', 'Square'], ['Store sign', 'Head to toe']];
  const reshape = (e) => { const g = e.querySelector('.iv-fr'), t = e.querySelector('.sb-ft, .iv-st'); return loop(2700, (i) => { const k = i % 4; g.dataset.k = k; if (t) t.innerHTML = t.classList.contains('iv-st') ? SHAPES[k][0] : SHAPES[k][0] + `<em>${SHAPES[k][1]}</em>`; }); };
  const frame = `<div class="iv-fr" data-k="0"><div>${im('ph-vest')}</div></div>`;

  /* the photo fills the card; the outline turns behind the model, who is cut out again on top of it */
  const turnHtml = (name) => { const P = [['arms', '50% 0'], ['cobalt', '50% 6%'], ['hoodie', '40% 0']], set = (k, c) => `<div class="iv-por ${c}">${P.map(([n, at], i) => `<i style="${i ? 'visibility:hidden' : ''}">${im(k + n, at)}</i>`).join('')}</div>`; return set('o-', '') + hex('big') + set('cut-', 'fg') + `<h4>${name}</h4>`; };
  const turnRun = (e, ms) => { const S = [...e.querySelectorAll('.iv-por')].map((x) => [...x.children]), big = e.querySelector('.iv-h.big'), n = S[0].length; let k = 0; const mv = (ev) => { const r = e.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5; e.style.setProperty('--mx', x.toFixed(3)); e.style.setProperty('--my', y.toFixed(3)); }; e.addEventListener('pointermove', mv);
          return loop(ms, (i) => { if (!i) return; const was = k; k = (k + 1) % n; const o = { duration: 1000, easing: EZ }; S.forEach((P, fg) => { const A = P[was], Z = P[k]; P.forEach((x) => { x.style.zIndex = x === Z ? 2 : 1; x.style.visibility = x === A || x === Z ? 'visible' : 'hidden'; }); if (fg) A.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], o); Z.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], o).finished.then(() => { if (P[k] !== A) A.style.visibility = 'hidden'; }, () => {}); }); big.dataset.k = k; big.animate([{ rotate: '0deg' }, { rotate: '60deg' }], { duration: 1400, easing: EZ }); }); };
  /* beside the words: the one part they are about, doing its job */
  const WEEKS = [['Moodboards', 'Week one'], ['Wireframes', 'Weeks two to four'], ['Concepts', 'Weeks two to four'], ['Motion studies', 'Weeks two to four'], ['Build', 'Weeks five and six'], ['Live', 'Weeks five and six']];
  const SHEET = [[['o-rain', 1.683], ['o-pink', .81], ['o-vest', .822]], [['o-arms', .811], ['o-fence', 1.497], ['o-duo', .829]], [['o-cobalt', .83], ['o-hoodie', .815], ['o-skate', 1.608]]];
  const contact = `<div class="iv-ct">${SHEET.map((R) => `<div>${R.map(([n, a]) => `<img src="${src(n)}" alt="" style="flex:${a} 1 0;aspect-ratio:${a}">`).join('')}</div>`).join('')}</div>`;
  const FACE = {
    os: { html: () => `<canvas class="iv-fld"></canvas><h4>The launch</h4><div class="sb-ft">Nordstrom, 2016<em>Exclusive US partner</em></div>`,
      /* "let's do a dense fun pattern like we did on the image here" (22 Dec 2026, 11:36 PM) */
run: (e) => burst(e) },
    launch: { html: () => `<h4>Six weeks</h4><div class="iv-one">${sheet(still() ? 6 : 1)}</div><div class="sb-ft">${still() ? 'Live<em>Weeks five and six</em>' : 'Moodboards<em>Week one</em>'}</div>`,
      run(e) { const g = e.querySelector('.iv-pg'), t = e.querySelector('.sb-ft'); return loop(1500, (i) => { const k = i % 8; if (k > 5) return; g.dataset.s = k + 1; t.innerHTML = `${WEEKS[k][0]}<em>${WEEKS[k][1]}</em>`; }); } },
    page: { html: () => `<div class="iv-ph">${im('m-phone', '49% 50%')}</div><h4>On a phone</h4>` },
    hex: { html: () => `<div class="iv-hxf">${turnHtml('Online')}</div>`, run: (e) => turnRun(e, 2300) },
    type: { html: () => `<h4>In mixed weights</h4>${LK.join('')}`, run(e) { const L = [...e.querySelectorAll('.iv-lk')]; return loop(4600, (i) => { L.forEach((x, j) => { x.style.visibility = j === i % 2 ? 'visible' : 'hidden'; }); letter(L[i % 2], 1); }); } },
    camp: { html: () => `<h4>One picture</h4>${frame}<div class="sb-ft">Banner<em>Wide and shallow</em></div>`, run: reshape },
brief: { html: () => contact + '<h4>As supplied</h4>' },
    grid: { html: () => contact + '<h4>Studio photos</h4>' },
    crop: { html: () => `<h4>The crop</h4><div class="iv-cw"><div>${win('o-duo', .8291, .36, .24, .46, .71)}</div></div>` },
  };
  const COLOR = { os: [INK, PALE], page: ['#3E4147', '#fff'], brief: ['rgb(17 17 17)', '#fff'], grid: ['rgb(17 17 17)', '#fff'], hex: ['#AEB7BB', '#fff'], crop: ['#F6F6F4', '#111'], type: ['#fff', '#111'], camp: ['#E8D9D5', '#111'], launch: ['#F6F6F4', '#111'] };

  /* the parts below: black and white until it is their turn, the way the page went from grey into colour as it scrolled */
  const TILE = { page: ['ph-arms', '55% 0', 1.35], grid: ['ph-hoodie', '18% 4%', 1.74], hex: ['ph-pink', '50% 14%', 1], crop: ['ph-duo', '24% 4%', 1.5], type: ['ph-cobalt', '48% 6%', 2.2], camp: ['ph-vest', '50% 11%', 1.5] };
  const PART = (id, x) => ({ c: [x, 2, 3, 1], cls: 'sb-pt iv-pt', part: true, html: () => `<div class="iv-ph"><img src="${src(TILE[id][0])}" alt="" style="object-position:${TILE[id][1]};scale:${TILE[id][2]};transform-origin:${TILE[id][1]}"></div><b>${NAMES[id].replace(/^The (.)/, (_, c) => c.toUpperCase())}</b>` });
  const REST = { os: hero, say: sayCard(TELL), live: liveCard(TELL, FACE, COLOR), page: PART('page', 0), grid: PART('grid', 2), hex: PART('hex', 4), crop: PART('crop', 6), type: PART('type', 8), camp: PART('camp', 10) };

  /* ── the pages ── */
  const pic = (n, p, c) => ({ cls: 'iv-pic ' + (c || ''), html: () => `<div class="sb-sh"><img class="sb-img" src="${src(n)}" alt="" style="object-position:${p || '50% 50%'}"></div>` });
  const at = (c, x) => Object.assign({ c }, x), say = (c, i, cls) => ({ c, cls, html: () => lead(STORY[i][1], STORY[i][2], STORY[i][3]) }), fact = (c, t, g) => ({ c, html: () => run(t, g) });
  const next = (c, id) => at(c, nx(id, NAMES));
  /* his first Ivy Park study had this portrait in a hexagon with seven hairline hexagons turning around it (HexPolygon.tsx, April 2026; "it was
     really nice...wondering if we can find it and use here", 22 Dec 2026). The path, the seven, their size, their angles and how fast they go against
     each other are that file's; they turn seven times quicker, start out closed on the portrait's edge, and pass behind her head (h-hexh = the
     head cut out of the same picture, fading out at the collar). */
  const RING = 'M2.98962 693.072L0.34596 229.765L397.617 0.400769L797.53 234.344L800.174 697.651L402.903 927.015L2.98962 693.072Z';
  const RINGS = (() => { let q = 42; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647; return [...Array(7).keys()].map((i) => { const v = .4 * (1 + (rnd() * .8 - .4)) * (i % 2 ? -1 : 1) * (.5 + i * .15) * .96; return [360 / 7 * i + rnd() * 15, v * 7]; }); })();
  /* "let's add more hex's outside of the image - right now there are 3 but i think we can go much more dense!" (22 Dec 2026): a field of fine
     hexagons from the portrait's edge past the card's corners, on one canvas. Each is turned a little further than the one inside it; every few
     seconds that turn changes in one quick move that travels outward, and the whole field keeps turning slowly under it. */
  const field = (e, o = {}) => {
    const cv = e.querySelector('.iv-fld'), st = e.querySelector('.iv-st7'), g = cv.getContext('2d'), { N = 40, ink = '#17191A', cy: CY = .515, a: [A0, A1] = [.62, .44], core = 0 } = o, TW = [1.5, -1, 3.4, .35, -2.4], STEP = 3600, MV = 1500, LAG = 20, rad = Math.PI / 180;
    const bz = (x) => { let a = 0, b = 1, t = x; for (let i = 0; i < 16; i++) { t = (a + b) / 2; const u = 1 - t, X = 3 * u * u * t * .62 + 3 * u * t * t * .12 + t * t * t; X < x ? a = t : b = t; } const u = 1 - t; return 3 * u * t * t + t * t * t; };
    let raf = 0, t0 = 0, at0 = 0, at = 0, w = 0, h = 0, R0 = 0, mx = 0, my = 0;
    const size = () => { const k = Math.min(2, devicePixelRatio || 1); w = cv.offsetWidth; h = cv.offsetHeight; R0 = core ? h * core : st.offsetWidth / 2; if (cv.width !== Math.round(w * k)) cv.width = Math.round(w * k); if (cv.height !== Math.round(h * k)) cv.height = Math.round(h * k); g.setTransform(k, 0, 0, k, 0, 0); };
    const draw = (t) => {
      g.clearRect(0, 0, w, h); g.strokeStyle = g.fillStyle = ink; g.lineWidth = .8; const cx = w / 2, cy = h * CY, Rm = Math.hypot(w / 2, h * Math.max(CY, 1 - CY)) / .866 + 8;
      mx += ((parseFloat(e.style.getPropertyValue('--mx')) || 0) - mx) * .08; my += ((parseFloat(e.style.getPropertyValue('--my')) || 0) - my) * .08;
      for (let n = 0; n < N; n++) {
        const f = n / (N - 1), inn = Math.min(1, Math.max(0, (t - 380 - n * 16) / 1150)), out = bz(inn); if (!inn) continue;
        const q = Math.max(0, t - 1500 - n * LAG), c = Math.floor(q / STEP), m = bz(Math.min(1, (q % STEP) / MV)), a = TW[c ? (c - 1) % TW.length : 0], b = TW[c % TW.length], tw = a + (b - a) * m;
        const R = R0 * 1.012 + (Rm - R0) * (f * .72 + f * f * .28) * out, th = (t * .0022 + n * tw * out) * rad, px = cx - mx * 26 * (.4 + f), py = cy - my * 26 * (.4 + f);
        g.globalAlpha = (A0 - A1 * Math.sqrt(f)) * Math.min(1, inn * 5); g.beginPath();
        for (let i = 0; i < 6; i++) { const u = th + i * Math.PI / 3; g[i ? 'lineTo' : 'moveTo'](px + R * Math.cos(u), py + R * Math.sin(u)); } g.closePath(); g.stroke();
      }
      if (core) { const u0 = t * .012 * rad; g.globalAlpha = 1; g.beginPath(); for (let i = 0; i < 6; i++) { const u = u0 + i * Math.PI / 3; g[i ? 'lineTo' : 'moveTo'](cx - mx * 10 + R0 * .84 * Math.cos(u), cy - my * 10 + R0 * .84 * Math.sin(u)); } g.closePath(); g.fill(); }
    };
    const tick = (now) => { raf = requestAnimationFrame(tick); at = at0 + now - t0; draw(at); };
    const on = () => { size(); if (still()) return draw(4000); if (raf) return; at0 = core ? 0 : at; t0 = performance.now(); raf = requestAnimationFrame(tick); }; let first = !!core;
    new ResizeObserver(() => { size(); if (first && w) { first = false; on(); } else draw(still() ? 4000 : at); }).observe(cv);
    return { on, off() { cancelAnimationFrame(raf); raf = 0; } };
  };
  /* the launch card's own field: made once, as soon as the board has its size, so it is already opening while the pictures load */
  const burst = (e) => { if (e._F) return e._F; e.addEventListener('pointermove', (ev) => { const b = e.getBoundingClientRect(); e.style.setProperty('--mx', ((ev.clientX - b.left) / b.width - .5).toFixed(3)); e.style.setProperty('--my', ((ev.clientY - b.top) / b.height - .5).toFixed(3)); }); return (e._F = field(e, { N: 36, ink: PALE, cy: .47, a: [.95, .5], core: .11 })); };
  const spin = (e) => { const F = field(e); let A = null; const mv = (ev) => { const b = e.getBoundingClientRect(); e.style.setProperty('--mx', ((ev.clientX - b.left) / b.width - .5).toFixed(3)); e.style.setProperty('--my', ((ev.clientY - b.top) / b.height - .5).toFixed(3)); }; e.addEventListener('pointermove', mv);
    return { on() { F.on(); if (still()) return; if (A) { A.forEach((a) => a.play()); return; }
      A = [...e.querySelectorAll('.iv-rg')].map((g, i) => { const [a, v] = RINGS[i], a0 = Math.round((a - 30) / 60) * 60 + 30; g.animate([{ rotate: a0 + 'deg', scale: 1.2, opacity: 0 }, { rotate: a0 + 'deg', scale: 1.2, opacity: 1, offset: .22, easing: 'cubic-bezier(.5,0,.1,1)' }, { rotate: a + 'deg', scale: 1, opacity: 1 }], { duration: 2300, delay: 420 + i * 55, fill: 'backwards' }); return g.firstElementChild.animate([{ rotate: '0deg' }, { rotate: (v < 0 ? -360 : 360) + 'deg' }], { duration: 360000 / Math.abs(v), iterations: Infinity }); }); },
      off() { F.off(); A && A.forEach((a) => a.pause()); } }; };
  const hexHtml = () => `<canvas class="iv-fld"></canvas><div class="iv-st7"><img src="${src('h-hex')}" alt="A model with freckles and a pink sweatshirt inside a hexagon, with the Ivy Park logo">${RINGS.map(([a]) => `<span class="iv-rg" style="rotate:${a.toFixed(1)}deg"><svg viewBox="0 0 801 928"><path d="${RING}"/></svg></span>`).join('')}<img class="ov" src="${src('h-hexh')}" alt=""></div>`;
  /* the same turning field as a scene of the first card: it answers like an animation, so the card can hold it and let it go */
  const hexOn = (x) => { const s = x._S || (x._S = spin(x)), a = { playState: 'running', play() { s.on(); a.playState = 'running'; }, pause() { s.off(); a.playState = 'paused'; }, cancel() { a.pause(); } }; s.on(); return a; };
  const S = {
    os: copyPage(NAMES.os, [
      ['os', '', 'Ivy Park was Beyoncé’s first activewear line, sold in the US only at Nordstrom.', 'I led creative from the first concept through rollout.', ''],
      ['brief', '', 'The brief arrived as photography and a name.', 'Type, layout, motion and copy were ours to define.', 'ph-arms'],
      ['page', '', 'One page carried the store, the lookbook and the campaign,', 'and its layouts went on to email, social and <span style="white-space:nowrap">in-store</span> signs.', 'ph-hoodie'],
      ['launch', '', 'It was live in six weeks, and 95% of the product sold out within days.', 'Nordstrom used the components we built for another two years.', 'ph-cap'],
    ], (id) => HOST[id] || id, chip, [
      ['Designed, written and built <span style="white-space:nowrap">in-house</span>', 'by the team I led at Nordstrom.'],
      ['We presented to Beyoncé’s creative team', 'and turned revisions around overnight.']], nx('page', NAMES)),
    page: { main: 'pg', cells: {
      pg: { c: [0, 8, 0, 3], cls: 'iv-full', html: () => `<div class="iv-scr">${im('page')}</div>`, run: (e) => tour(e.querySelector('.iv-scr img'), e.querySelector('.iv-scr'), 42000) },
      ph: at([8, 4, 0, 2], pic('m-phone', '50% 40%')), say: say([8, 4, 2, 1], 1),
      f1: fact([0, 5, 3, 1], 'No other US store carried the line,', 'so this page was the launch.'),
      f2: fact([5, 4, 3, 1], 'Nordstrom’s CMS couldn’t do the motion we wanted,', 'and we wrote new components for it.'), next: next([9, 3, 3, 1], 'hex') } },
    wall: photoPage(src('f-wall'), 'The campaign lead in an Ivy Park bodysuit, walking out of the shadow of a tall concrete wall', 1.5, [[(v) => Math.min(.3815, .267 - .1875 * Math.min(1, v / .6) + v / 2), .5, 2800]], nx('grid', NAMES), { html: `<div class="iv-ov wl">${IVT.logo}</div>`, play: logoIn }),
    grid: { main: 'gd', cells: {
      gd: { c: [0, 7, 0, 3], cls: 'iv-board', html: channels, run: chanRun },
      ph: at([7, 5, 0, 2], pic('f-rings', '28% 50%')), say: at([7, 5, 2, 1], { html: () => lead('The grid', 'The page became the system', 'for email, social and <span style="white-space:nowrap">in-store</span> signage.') }),
      f1: fact([0, 5, 3, 1], 'No two rows share a layout.', 'The spacing is identical throughout.'),
      f2: fact([5, 4, 3, 1], 'Each channel took its own crop,', 'from the widest banner to a phone.'), next: next([9, 3, 3, 1], 'studio') } },
    hex: { main: 'hx', cells: {
      hx: { c: [0, 12, 0, 2], cls: 'iv-spin', html: () => '<h4>The outline</h4>' + hexHtml(),
        size(e, w, h) { e.querySelector('.iv-st7').style.setProperty('--h', Math.min(h * .88, w * .8) + 'px'); },
        run: spin },
      og: { c: [0, 3, 2, 1], cls: 'iv-hexs', html: () => turnHtml('Online'), run: (e) => turnRun(e, 4300) },
      ui: at([3, 3, 2, 1], { cls: 'iv-ui', html: () => `<h4>The picker</h4><div class="sb-sh">${im('ui-pick')}</div>` }), say: say([6, 6, 2, 1], 4),
      f1: fact([0, 4, 3, 1], 'It rotates behind the athletes on scroll', 'and gives flat photography some depth.'),
      f2: fact([4, 5, 3, 1], 'With no brand guide in place,', 'repetition did the work of one.'), next: next([9, 3, 3, 1], 'wall') } },
    studio: { main: 'sg', cells: {
      sg: at([0, 8, 0, 3], { cls: 'iv-pic', html: () => `<div class="sb-sh"><img class="sb-img" src="${src('f-sign')}" alt="An Ivy Park poster on a lit sign in a train station, a model in a gray hooded vest with the words Confidence is Strength down its sides" style="object-position:50% 60%"></div>` }), say: say([8, 4, 0, 3], 7),
      f1: fact([0, 9, 3, 1], 'The poster and the launch page', 'came from the same layouts.'), next: next([9, 3, 3, 1], 'crop') } },
    crop: { main: 'cr', cells: {
      cr: { c: [0, 6, 0, 2], cls: 'iv-orig', html: () => `<h4>The photograph</h4>${CROPS.map(([n, a], i) => `<div class="iv-or" data-i="${i}"${i ? ' style="visibility:hidden"' : ''}><img src="${src(n)}" alt=""><u class="ve"></u><div class="fm"><div></div><s></s><s></s><s></s><s></s></div></div>`).join('')}`,
        size(e, w, h) { const f = w / h; e.querySelectorAll('.iv-or').forEach((o, i) => { const [n, a, cx, cy, hf] = CROPS[i], W = Math.max(w, h * a), H = W / a; o.style.cssText = `left:${-Math.min(Math.max(cx * W - w * .56, 0), W - w)}px;top:${-Math.min(Math.max(cy * H - h * .5, 0), H - h)}px;width:${W}px;height:${H}px;visibility:${o.style.visibility}`; const m = o.querySelector('.fm'), fw = hf * f / a; m.style.cssText = `left:${(cx - fw / 2) * 100}%;top:${(cy - hf / 2) * 100}%;width:${fw * 100}%;height:${hf * 100}%`; m.firstElementChild.innerHTML = win(n, a, cx, cy, hf, f); }); },
        run(e) { const O = [...e.querySelectorAll('.iv-or')]; let k = 0; return loop(4600, (i) => { const C = e.closest('.sb').querySelector('.iv-cut'), K = C ? [...C.querySelectorAll('.iv-ci')] : []; if (K.length && !K[0].innerHTML) K.forEach((x, j) => { const [n, a, cx, cy, hf] = CROPS[j]; x.innerHTML = win(n, a, cx, cy, hf, C.offsetWidth / C.offsetHeight); });
          const was = k; k = i % O.length; O.forEach((o, j) => { o.style.visibility = j === k ? 'visible' : 'hidden'; }); K.forEach((x, j) => { x.style.zIndex = j === k ? 2 : 1; x.style.visibility = j === k || j === was ? 'visible' : 'hidden'; }); if (still()) return;
          const o = O[k]; o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: OUT }); o.querySelector('.ve').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 900, easing: EZ, fill: 'backwards' }); o.querySelector('.fm').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 600, easing: EZ, fill: 'backwards' });
          if (K[k]) { K[k].animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 950, delay: 1350, easing: EZ, fill: 'backwards' }); } }); } },
      ct: { c: [6, 6, 0, 2], cls: 'iv-cut', html: () => `${CROPS.map((_, i) => `<div class="iv-ci"${i ? ' style="visibility:hidden"' : ''}></div>`).join('')}<h4>As framed</h4>` }, say: say([0, 12, 2, 1], 5),
      f1: fact([0, 5, 3, 1], 'The photography was supplied,', 'and the drama came from the crop.'),
      f2: fact([5, 4, 3, 1], 'Product runs in full color', 'against black-and-white portraiture.'), next: next([9, 3, 3, 1], 'type') } },
    type: { main: 'ty', cells: {
      /* two headlines, one at a time over the whole page. the rain photograph on the next page says Courage is Power */
      ty: { c: [0, 12, 0, 3], cls: 'iv-type', html: () => `<h4>In mixed weights</h4><div class="iv-ts ev"><img src="${src('f-duo')}" alt="Two models back to back, one in a black mesh top and one in a hooded bra top">${EVERY}</div><div class="iv-ts pk" style="visibility:hidden"><img src="${src('o-skate')}" alt="The campaign lead leaning down to lace a roller skate"><div class="tk"><img src="${I + 'w-physical.svg'}" alt="Physical accomplishment sharpens mental focus"><img src="${I + 'w-physical.svg'}" alt=""></div></div>`,
        run(e) { const T = [...e.querySelectorAll('.iv-ts')], h4 = e.querySelector('h4'), t = e.querySelector('.tk'); let A = null, on = false;
          const go = () => { if (!on || A || still()) return; const S = t.firstElementChild.offsetWidth + parseFloat(getComputedStyle(t).columnGap); A = t.animate([{ transform: 'none' }, { transform: `translateX(${-S}px)` }], { duration: S / 120 * 1000, iterations: Infinity }); }, m = t.firstElementChild; m.addEventListener('load', go, { once: true });
          const L = loop(6200, (i) => { const k = i % 2; T.forEach((x, j) => { x.style.visibility = j === k || (i && !still()) ? 'visible' : 'hidden'; x.style.zIndex = j === k ? 2 : 1; }); if (still()) return; /* the last one stays under the new one until it has covered it, so the card is never blank */ if (i) setTimeout(() => { if (T[k].style.zIndex === '2') T[1 - k].style.visibility = 'hidden'; }, 1100);
            if (i) T[k].animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1050, easing: EZ }); if (!k) everyIn(T[0]); else if (A) A.currentTime = 0; });
          return { on() { on = true; L.on(); if (A) A.play(); else if (m.complete && m.naturalWidth) go(); }, off() { on = false; L.off(); if (A) A.pause(); } }; } }, say: say([7, 5, 2, 1], 6),
      f1: fact([0, 5, 3, 1], 'We wrote the headlines as we designed them,', 'line by line.'),
      f2: fact([5, 4, 3, 1], '“Confidence is Strength” and “Courage is Power”', 'ended up carrying the campaign.'), next: next([9, 3, 3, 1], 'rain') } },
    rain: { main: 'rn', cells: {
      rn: { c: [0, 12, 0, 2], cls: 'iv-pic iv-rain', html: () => `<div class="sb-sh"><img class="sb-img" src="${src('f-rain')}" alt="The campaign lead with arms folded on a wet basketball court, women skipping rope in the rain behind"></div><div class="iv-ov rn">${IVT.courage}</div>`, run: (e) => ({ on() { if (!still()) courageIn(e); }, off() {} }) },
      say: say([0, 12, 2, 1], 6), f1: fact([0, 9, 3, 1], 'We wrote the headlines as we designed them,', 'line by line.'), next: next([9, 3, 3, 1], 'camp') } },
    camp: { main: 'cg', cells: {
      cg: at([0, 12, 0, 2], pic('f-rings')),
      say: { c: [0, 8, 2, 1], html: () => lead('The launch', '95% of the product sold out within days,', 'and Beyoncé sent the team a video to say thank you.') }, fr: { c: [8, 4, 2, 1], cls: 'iv-shape', html: () => `<h4>One picture</h4>${frame}<div class="iv-st">Banner</div>`, run: reshape },
      f1: fact([0, 4, 3, 1], 'The creative direction was settled on daily calls', 'with the Ivy Park team.'),
      f2: fact([4, 4, 3, 1], 'Ivy Park never had a master design file.', 'The look held because one team built all of it.'), next: { c: [8, 4, 3, 1], cls: 'sb-nx sb-go sb-wp', study: true } } },
  };

  SB.BOARDS['ivy-park'] = { STORY: TELL, beats: { page: 10800 }, FACE, NAMES, HOST, ALSO, cap: '', rest: REST, open: S, story: TELL.map((_, i) => i), order: ['os', 'page', 'hex', 'wall', 'grid', 'studio', 'crop', 'type', 'rain', 'camp'],
    keys: { os: ['Campaigns', 'Digital', 'Creative Direction', '2016', 'Nordstrom'], page: ['Digital', 'Experience Design', 'Ecommerce Design'], grid: ['Experience Design', 'Digital'], hex: ['Experience Design', 'Creative Direction'], crop: ['Creative Direction'], type: ['Copywriting', 'Creative Direction'], wall: ['Creative Direction'], studio: ['Creative Direction'], rain: ['Creative Direction'], camp: ['Campaigns', 'Campaign Design'] },
    cardOf(f) { const s = ((f.value || '') + ' ' + (f.text || '')).toLowerCase(); if (/copywrit/.test(s)) return 'type'; if (/campaign|signage|email/.test(s)) return 'camp'; if (/ecommerce|component|cms|digital/.test(s)) return 'page'; if (/experience/.test(s)) return 'grid'; return 'os'; } };
  /* the left, page by page: [the Say hi card, the words on it, the giant word] */
  SB.HUES['ivy-park'] = { page: ['#4C5359'], wall: ['#2E2D2C', '#F3EDE4', INK], studio: ['#0F74A8', '#F3F8FB', INK], rain: ['#141414', '#F3EDE4', INK], grid: ['#9CCBDD', '#0B2530', '#0D8FB8'], hex: ['#0A7397'], crop: ['#141414', '#F3EDE4', INK], type: ['#1D4FB0'], camp: ['#141414', '#F3EDE4', '#5C5247'] };
})();
