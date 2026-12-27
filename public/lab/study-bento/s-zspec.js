/* The tech spec page of a case study: Readout (his pick, 27 Dec 2026: "overall i love readout!"). A dot board on top; under it the steps, each with its
   own dot drawing at the end of a wire, and the parts that step uses. The board takes the step in use and shows what it works with, then its parts one at a
   time. Pictures and words change the way a case study opens (tx.js, 14 Lamps): what is up shrinks into lamps, the lamps take the next one's color, then they
   open onto it. The words are the study's own spec in s-zcombo-data.js; s-zcombo.js puts this on the page.
   LINK, by study: icons = a drawing for each step, pics = the board's picture for a step (spec/*.webp, 1680 x 440; without one it shows the drawing and the
   step's name), uses = the rows each step uses, base = the rows that belong to no one step, under = their label. */
(function () {
  const LINK = {
    arc: { red: '#5F6F43', black: '#20231A', lit: '#B9C48C', icons: ['phone', 'eye', 'list', 'check', 'page'], pics: ['arc-room'], uses: [[2], [0, 1, 3], [5, 4], [], [6]], base: [7, 8] },
    'sally-os': { red: '#DC1E35', black: '#191919', lit: '#FF5B6C', icons: ['chat', 'portal', 'search', 'check', 'team'], pics: [, , 'sos-homepages', , 'sos-email'], uses: [[6, 5], [0, 2, 3], [1, 7], [], []], base: [4, 8], under: 'Also in it' },
    dsc: { red: '#141414', black: '#0B0B0B', lit: '#FFFFFF', icons: ['claude', 'plug', 'rules', 'person', 'cal'], pics: ['dsc-athletes'], uses: [[2], [0], [3], [1, 4], [5]], base: [6, 7] },
    sizzle: { red: '#0A7F9A', black: '#14181A', lit: '#5CC9E0', icons: ['photo', 'swatch', 'cuts', 'reel'], pics: ['faux-photos', , , 'faux-title'], uses: [[4], [], [3], [0, 5]], base: [1, 2, 6, 7] },
    'sally-design-system': { red: '#D01B33', black: '#1C1413', lit: '#FF5B6C', icons: ['chat', 'portal', 'claude', 'lock', 'figma'], pics: [, 'sally-photography'], uses: [[], [], [7], [0, 1, 2, 3, 4, 5], [6]], base: [] },
  };
  /* 9 x 9 dot drawings, a row between bars */
  const G = {
    phone: '..XXXXX..|..X...X..|..X...X..|..X...X..|..X...X..|..X...X..|..XXXXX..|..XX.XX..|..XXXXX..', eye: '.........|..XXXXX..|.X.....X.|X..XXX..X|X..XXX..X|X..XXX..X|.X.....X.|..XXXXX..|.........',
    list: '.........|X.XXXXXXX|.........|X.XXXXX..|.........|X.XXXXXX.|.........|X.XXXX...|.........', check: '.........|........X|.......X.|......X..|X....X...|.X..X....|..XX.....|.........|.........',
    page: '.XXXXX...|.X...XX..|.X...XXX.|.X.....X.|.X.XXX.X.|.X.....X.|.X.XXX.X.|.X.....X.|.XXXXXXX.', chat: 'XXXXXXXXX|X.......X|X.XXXXX.X|X.......X|X.XXX...X|X.......X|XXXXXXXXX|.XX......|.X.......',
    portal: 'XXXX.XXXX|X..X.X..X|X..X.X..X|XXXX.XXXX|.........|XXXX.XXXX|X..X.X..X|X..X.X..X|XXXX.XXXX', search: '..XXX....|.X...X...|X.....X..|X.....X..|X.....X..|.X...X...|..XXXX...|......X..|.......XX',
    team: '..X...X..|.X.X.X.X.|..X...X..|.........|.XXX.XXX.|X...X...X|X...X...X|X...X...X|.........', claude: '....X....|.X..X..X.|..X.X.X..|...XXX...|XXXXXXXXX|...XXX...|..X.X.X..|.X..X..X.|....X....',
    plug: '..X...X..|..X...X..|.XXXXXXX.|.XXXXXXX.|.XXXXXXX.|..XXXXX..|...XXX...|....X....|....X....', rules: '..X......|XXXXXXXXX|..X......|......X..|XXXXXXXXX|......X..|...X.....|XXXXXXXXX|...X.....',
    person: '...XXX...|..XXXXX..|..XXXXX..|...XXX...|.........|..XXXXX..|.XXXXXXX.|XXXXXXXXX|XXXXXXXXX', cal: '..X...X..|XXXXXXXXX|X.......X|X.X.X.X.X|X.......X|X.X.XXX.X|X...XXX.X|X...XXX.X|XXXXXXXXX',
    photo: 'XXXXXXXXX|X.......X|X.X.....X|X.....X.X|X....XXXX|X.X.XXXXX|XXXXXXXXX|XXXXXXXXX|XXXXXXXXX', swatch: 'XXX...XXX|XXX...XXX|XXX...XXX|...XXX...|...XXX...|...XXX...|XXX...XXX|XXX...XXX|XXX...XXX',
    cuts: '....X....|X...X...X|X.X.X.X.X|X.X.X.X.X|XXXXXXXXX|X.X.X.X.X|X.X.X.X.X|X...X...X|....X....', reel: 'XXXXXXXXX|X.X...X.X|XXX...XXX|X.X...X.X|XXXXXXXXX|X.X...X.X|XXX...XXX|X.X...X.X|XXXXXXXXX',
    lock: '...XXX...|..X...X..|..X...X..|.XXXXXXX.|.XXXXXXX.|.XXX.XXX.|.XXX.XXX.|.XXXXXXX.|.XXXXXXX.', figma: 'XX.......|X.XX.....|.X..XX...|.X....XX.|..X....XX|..X..XX..|...X.X...|...X.X...|....X....',
  };
  Object.keys(G).forEach((k) => { G[k] = G[k].replace(/\|/g, ''); });
  const pic = (n) => `/lab/study-bento/spec/${n}.webp`;
  const NS = 'http://www.w3.org/2000/svg', still = () => matchMedia('(prefers-reduced-motion:reduce)').matches, f1 = (x) => (+x).toFixed(1);
  const el = (c, h, t) => { const e = document.createElement(t || 'div'); e.className = c || ''; if (h != null) e.innerHTML = h; return e; };
  const sv = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const V = (p, q) => { const m = (p[1] + q[1]) / 2; return `M${f1(p[0])} ${f1(p[1])}C${f1(p[0])} ${f1(m)} ${f1(q[0])} ${f1(m)} ${f1(q[0])} ${f1(q[1])}`; };
  let uid = 0;
  const btn = (i, html) => `<button type="button" class="sx-s" data-i="${i}">${html}</button>`;

  /* wires that are in use: drawn in one after another, each with a bead that runs along it and dots at the ends */
  const Live = (svg, stroke) => { let g = null; return (ds) => { if (g) { const o = g; o.classList.add('out'); setTimeout(() => o.remove(), 260); } g = sv('g', { class: 'sx-live' });
    ds.forEach(([d, p, q], i) => { const a = sv('path', { d, pathLength: 1, class: 'w' }); a.style.animationDelay = i * 90 + 'ms'; if (stroke) a.style.stroke = stroke; g.appendChild(a);
      [p, q].forEach((x, j) => { if (!x) return; const c = sv('circle', { cx: x[0], cy: x[1], r: 3, class: j ? 'q' : 'p' }); c.style.animationDelay = (j ? 560 : 0) + i * 90 + 'ms'; g.appendChild(c); });
      if (!still()) { const b = sv('circle', { r: 3.6, class: 'b' }); b.style.offsetPath = `path("${d}")`; b.style.animationDelay = 700 + i * 260 + 'ms'; g.appendChild(b); } });
    svg.appendChild(g); }; };
  const mid = (e, root) => { const a = e.getBoundingClientRect(), b = root.getBoundingClientRect(), z = b.width / root.offsetWidth || 1; return [(a.left + a.width / 2 - b.left) / z, (a.top + a.height / 2 - b.top) / z]; };
  const card = (x, y, w, h, c, html) => { const e = el('sx-c ' + (c || ''), html); e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; return e; };

  const Readout = ({ root, S, W, H: h, px, gap, svg }) => { const O = S.uses, n = S.path.length, th = Math.round(Math.min(h * (.385 + .075 * Math.max(0, Math.min(1, (h - 562) / 130))), (W - 42) / 3.7 + 60 + 24 * px)), T = card(0, 0, W, th, 'k', `<div class="sx-h" role="heading" aria-level="4">Tech specs</div><div class="sx-led"><canvas aria-hidden="true"></canvas></div><div class="sx-cap"><span></span></div>`);
      const wt = O.map((t) => (t.length > 4 ? 1.9 : 1)), cols = O.map((t, i) => `<div class="sx-co" style="flex:${wt[i]}">${btn(i, `${Ic(G[S.icons[i]])}<b>${S.path[i][0]}</b><span>${S.path[i][1]}</span>`)}<div class="ps${t.length > 4 ? ' two' : ''}">${t.map((r) => `<div class="sx-p" data-r="${r}"><span>${S.rows[r][0]}</span><b>${S.rows[r][1]}</b></div>`).join('')}</div></div>`).join('');
      const B = card(0, th + gap, W, h - th - gap, '', `<div class="sx-cs">${cols}</div>${S.base.length ? `<div class="sx-ba"><em>${S.under || 'Under all of it'}</em>${S.base.map((r) => `<div class="sx-p" data-r="${r}"><span>${S.rows[r][0]}</span><b>${S.rows[r][1]}</b></div>`).join('')}</div>` : ''}`); root.append(T, B, svg);
      /* room first: the type and the gaps as large as the longest column allows, then the board gives up a little height. Steps with parts under them are all as tall as the tallest, so the first rule runs straight across */
      const cs = B.querySelector('.sx-cs'), steps = [...cs.querySelectorAll('.sx-s')], fits = () => [...cs.children].every((e) => e.lastChild.offsetTop + e.lastChild.offsetHeight <= cs.offsetHeight - 6), set = (e, k) => Object.entries(k).forEach(([a, b]) => e.style.setProperty(a, b));
      const at = (cut, air, z) => { const t = Math.round(th * cut); T.style.height = t + 'px'; set(B, { top: t + gap + 'px', height: h - t - gap + 'px' }); set(cs, { '--air': air * Math.max(1, px), '--pz': z + 'px', '--st': 'auto' }); cs.style.setProperty('--st', Math.max(...steps.map((e, i) => (O[i].length ? e.offsetHeight : 0))) + 'px'); return fits(); };
      [[1, 1, 15], [.96, 1, 15], [.96, .9, 14.5], [.92, .9, 14.5], [.92, .85, 14], [.92, .8, 13.5], [.88, .8, 13.5], [.88, .75, 13], [.84, .75, 13], [.84, .7, 12.5], [.8, .7, 12.5], [.8, .6, 12], [.78, .5, 11.5]].some(([cut, air, z]) => at(cut, air, Math.max(11.5, z * (z > 14 ? px : Math.min(px, 1.1)))));
      const led = T.querySelector('.sx-led'), lb = led.offsetTop + led.offsetHeight, lx = W / 2, cv = led.firstChild, cw = led.clientWidth - 14, ch = led.clientHeight - 14, cap = T.querySelector('.sx-cap span'), kn = [...B.querySelectorAll('.sx-ic')].map((e) => [mid(e, root), e.clientHeight / 2 + 3]), D0 = kn.map(([k, r], i) => V([k[0], k[1] - r], [lx + (i - (n - 1) / 2) * 15, lb + 1]));
      const grad = (a, b) => { const id = 'sxg' + uid++, g = sv('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 0, y2: h }), s = (T.offsetHeight + gap / 2) / h; [[0, a], [s, a], [s, b], [1, b]].forEach(([o, c]) => g.appendChild(sv('stop', { offset: o, 'stop-color': c }))); let df = svg.querySelector('defs'); if (!df) svg.prepend(df = sv('defs')); df.appendChild(g); return `url(#${id})`; };
      const rs = grad('rgb(255 255 255/.32)', 'rgb(17 17 17/.24)'), on = grad('var(--lit)', 'var(--red)'); D0.forEach((d) => { const e = sv('path', { d, class: 'sx-rest' }); e.style.stroke = rs; svg.appendChild(e); });
      const live = Live(svg, on), P = [...B.querySelectorAll('.sx-p')], show = Board(cv, cw, ch, px), list = O.map((o, i) => { let a = 420; return [[{ pic: S.pics[i], glyph: G[S.icons[i]], word: S.path[i][0] }, S.path[i][1], -1], ...o.map((r) => [S.rows[r][1], S.rows[r][0], r])].map((x) => { const e = [...x, a]; a += show.ms(x[0]); e.end = a; return e; }); }); let t = [];
      S.pics.forEach((p) => { if (p) new Image().src = pic(p); }); /* in the cache before their step comes round */
      return { dwell: (i) => list[i][list[i].length - 1].end, step: (i) => { t.forEach(clearTimeout); t = []; live([[D0[i], null, [lx + (i - (n - 1) / 2) * 15, lb + 1]]]); /* the board opens on what the step is working with: its photograph, or its own dot drawing and name. Then the parts, one at a time */ list[i].forEach(([w, l, r, a]) => t.push(setTimeout(() => { show(w); cap.textContent = l; P.forEach((e) => e.classList.toggle('on', +e.dataset.r === r)); }, a))); }, stop: () => { t.forEach(clearTimeout); t = []; show.stop(); }, of: (r) => O.findIndex((x) => x.includes(r)), say: (r) => { t.forEach(clearTimeout); show(S.rows[r][1]); cap.textContent = S.rows[r][0]; P.forEach((e) => e.classList.toggle('on', +e.dataset.r === r)); } }; };

  /* a step's dot drawing, small: the board's own, at the end of its wire. The dots it doesn't use stay as a faint grid, and it lights a column at a time */
  const Ic = (g) => `<svg class="sx-ic" viewBox="0 0 9 9" aria-hidden="true">${[...g].map((v, i) => `<circle cx="${i % 9 + .5}" cy="${Math.floor(i / 9) + .5}" r="${v === 'X' ? .4 : .2}"${v === 'X' ? ` class="x" style="--c:${i % 9}"` : ''}/>`).join('')}</svg>`;

  /* the board: words set in a Bodoni italic and read off as dots, and photographs whole */
  const Board = (cv, w, h, px) => { const p = Math.min(4.1 * Math.max(.92, px), h / 29), co = Math.floor(w / p), ro = Math.floor(h / p), dp = Math.min(2, devicePixelRatio || 1); cv.width = w * dp; cv.height = h * dp; cv.style.width = w + 'px'; cv.style.height = h + 'px'; const c = cv.getContext('2d'), ox = (w - co * p) / 2, oy = (h - ro * p) / 2, BG = '#15120f'; let cur = null, old = null, t0 = 0, raf = 0;
    const face = (z) => `italic 700 ${Math.round(z)}px "Bodoni 72", "Bodoni 72 Oldstyle", "Libre Bodoni", Didot, serif`, page = (a, b) => { const e = document.createElement('canvas'); e.width = Math.ceil(a); e.height = Math.ceil(b); return e; }, sheet = (tw, th = ro) => page(tw, th).getContext('2d', { willReadFrequently: true });
    /* the lamps: the ones a case study opens with (tx.js, 14 Lamps), three board dots to a lamp */
    const z = p * 3, nx = Math.ceil(w / z), ny = Math.ceil(h / z), lx = (w - nx * z) / 2, ly = (h - ny * z) / 2, dice = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }, one = (v) => Math.max(0, Math.min(1, v)), ease = (v) => v * v * (3 - 2 * v);
    const at = Array.from({ length: nx * ny }, (_, q) => { const i = q % nx, j = Math.floor(q / nx); return (i / nx * .8 + j / ny * .2) * .9 + dice(i, j) * .1; }), lum = (r, g, b) => (r * .3 + g * .59 + b * .11) / 255;
    /* words, with a dot drawing in front of them if there is one. The strip is drawn once, as wide as the words, and slides under the board if they are too long for it */
    const read = (word, g) => { let k = sheet(8), q = ro * .84, f = face(q); const u = g ? Math.max(3, Math.floor(ro * .74 / 9)) : 0, gw = g ? u * 9 + Math.round(ro * .3) : 0; k.font = f; const wide = () => k.measureText(word).width + 6 + gw, fit = (min) => { while (q > min && wide() > co) { q -= 1; f = face(q); k.font = f; } }; fit(ro * .52); /* a little too long: smaller. A lot too long: it slides, or shrinks to fit where motion is off */ if (still() || wide() < co * 1.2) fit(ro * .2); const tw = Math.ceil(k.measureText(word).width) + 6 + gw, run = tw > co, n = run ? tw + 12 : co, x0 = run ? 4 : Math.round((co - tw) / 2); k = sheet(n); k.font = f; k.fillStyle = '#fff'; k.textBaseline = 'alphabetic'; k.fillText(word, x0 + 2 + gw, Math.round(ro / 2 + q * .3)); if (g) [...g].forEach((v, i) => { if (v === 'X') k.fillRect(x0 + 2 + i % 9 * u, Math.round((ro - 9 * u) / 2) + Math.floor(i / 9) * u, u - 1, u - 1); });
      const d = k.getImageData(0, 0, n, ro).data, e = page((ox * 2 + n * p) * dp, h * dp), o = e.getContext('2d'); o.scale(dp, dp); o.fillStyle = BG; o.fillRect(0, 0, e.width, h); for (let y = 0; y < ro; y++) for (let x = 0; x < n; x++) { const v = d[(y * n + x) * 4 + 3] / 255; o.fillStyle = v > .42 ? '#EBD3B2' : v > .18 ? 'rgba(235,211,178,.42)' : 'rgba(255,240,215,.085)'; o.beginPath(); o.arc(ox + (x + .5) * p, oy + (y + .5) * p, p * .36, 0, 7); o.fill(); }
      /* how much of the word is under each lamp */
      const lamp = at.map((_, q) => { const i = q % nx, j = Math.floor(q / nx), X = Math.round((lx + i * z - ox) / p), Y = Math.round((ly + j * z - oy) / p); let v = 0; for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) if (X + a >= 0 && X + a < n && Y + b >= 0 && Y + b < ro) v += d[((Y + b) * n + X + a) * 4 + 3] / 255; v = Math.min(1, v / 6); return { r: .17 + .25 * v, c: `rgb(${Math.round(92 + 163 * v)},${Math.round(76 + 160 * v)},${Math.round(58 + 146 * v)})` }; });
      return { e, lamp, over: run ? n - co : 0, sh: 0 }; };
    /* a photograph: whole, as large as the board, and the color of each lamp taken from it */
    const shot = (im) => { const e = page(w * dp, h * dp), o = e.getContext('2d'), fit = (k, W, H) => { const r = Math.max(W / im.naturalWidth, H / im.naturalHeight), a = im.naturalWidth * r, b = im.naturalHeight * r; k.imageSmoothingQuality = 'high'; k.drawImage(im, (W - a) / 2, (H - b) / 2, a, b); }; fit(o, e.width, e.height); const k = sheet(nx, ny); k.imageSmoothingQuality = 'high'; k.drawImage(e, lx * dp, ly * dp, nx * z * dp, ny * z * dp, 0, 0, nx, ny); const d = k.getImageData(0, 0, nx, ny).data;
      const lamp = at.map((_, q) => { const i = Math.max(1, Math.min(nx - 2, q % nx)), j = Math.max(1, Math.min(ny - 2, Math.floor(q / nx))), o4 = (j * nx + i) * 4, v = [d[o4], d[o4 + 1], d[o4 + 2]], b = Math.min(1.5, 235 / Math.max(90, ...v)); return { r: .15 + .27 * lum(...v) ** .7, c: `rgb(${v.map((x) => Math.min(255, Math.round(x * b)))})` }; }); return { e, lamp, over: 0, sh: 0, pic: 1 }; };
    const lay = (m) => m && c.drawImage(m.e, m.sh * p * dp, 0, w * dp, h * dp, 0, 0, w, h), dot = (q, r) => { const x = lx + (q % nx + .5) * z, y = ly + (Math.floor(q / nx) + .5) * z; c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }, box = (q) => c.rect(lx + q % nx * z - .3, ly + Math.floor(q / nx) * z - .3, z + .6, z + .6);
    const through = (m, L) => { if (!m || !L.length) return; c.save(); c.beginPath(); L.forEach(([q, r]) => (r >= .74 ? box(q) : dot(q, r * z))); c.clip(); lay(m); c.restore(); };
    /* what is up shrinks into lamps, the lamps take the color of what is next, then they open onto it. A photograph stays in lamps a moment longer */
    const draw = () => { const e = (performance.now() - t0), T = cur && cur.pic ? { run: 620, hold: 300 } : { run: 460, hold: 60 }, end = still() ? 0 : T.run + T.hold + 480, slide = cur && cur.over; if (slide) cur.sh = still() ? 0 : Math.round(one((e - end - 250) / (cur.over * 15)) * cur.over); c.setTransform(dp, 0, 0, dp, 0, 0); c.globalAlpha = 1; c.fillStyle = BG; c.fillRect(0, 0, w, h);
      if (e >= end) lay(cur); else { const A = [], N = [], M = []; at.forEach((a, q) => { const s = e - a * T.run, out = one(s / 170), up = one((s - 60) / 150), open = one((s - 210 - T.hold) / 270); if (out < 1) A.push([q, .74 * (1 - ease(out)) + (out ? 0 : .01)]); if (up > 0 && open < 1) M.push([q, up, open]); if (open > 0) N.push([q, .75 * open * (2 - open)]); });
        through(old, A); M.forEach(([q, up, open]) => { const l = cur.lamp[q], g = one(open * 1.7); c.fillStyle = l.c; c.globalAlpha = up; c.beginPath(); dot(q, z * (l.r * up + (.74 - l.r) * (cur.pic ? ease(g) : 0))); c.fill(); }); c.globalAlpha = 1; through(cur, N); }
      if (cur && (e < end || (slide && cur.sh < cur.over && !still()))) raf = requestAnimationFrame(draw); };
    let ask = 0; const put = (m) => { old = cur; cur = m; t0 = performance.now(); cancelAnimationFrame(raf); draw(); }, blank = read('');
    const show = (x) => { const q = ++ask; if (typeof x === 'string') return put(read(x)); if (!x.pic) return put(read(x.word, x.glyph)); const im = new Image(), go = (f) => () => { if (q === ask) put(f()); }; im.onload = go(() => { try { return shot(im); } catch (e) { return read(x.word, x.glyph); } }); im.onerror = go(() => read(x.word, x.glyph)); im.src = pic(x.pic); }; /* how long something needs to stay up: a photograph longer than a word, and words that slide until they've finished */ show.ms = (x) => { if (typeof x !== 'string') return x.pic ? 3400 : 2300; const o = read(x).over; return o ? 1700 + o * 15 + 900 : 2200; }; show.stop = () => { ask++; }; cur = blank; lay(blank); return show; };

  /* fills host at w x h; px = the page's type scale. Nothing moves until play(true): the board and its wires start when the page is up */
  const mount = (host, key, spec, { w, h, px }) => { const S = { ...LINK[key], ...spec }, root = el('sx'); host.innerHTML = ''; host.appendChild(root); root.style.cssText = `width:${w}px;height:${h}px;--px:${px}px;--red:${S.red};--black:${S.black};--lit:${S.lit}`;
    const svg = sv('svg', { class: 'sx-w', width: w, height: h, viewBox: `0 0 ${w} ${h}`, 'aria-hidden': 'true' }), c = Readout({ root, S, W: w, H: h, px, gap: 10, svg }); let n = 0, t = 0, hold = false, run = false; const B = [...root.querySelectorAll('button.sx-s')];
    const mark = () => B.forEach((b, i) => { b.classList.toggle('on', i === n); b.setAttribute('aria-pressed', i === n); });
    const next = () => { clearTimeout(t); if (run && !hold && !still()) t = setTimeout(() => go((n + 1) % S.path.length), c.dwell(n)); }, go = (i) => { n = i; mark(); if (run) c.step(i); next(); };
    /* resting on a step, or on a part, holds it */
    const stay = (i) => { hold = true; clearTimeout(t); if (i !== n) go(i); };
    root.addEventListener('pointerover', (e) => { const b = e.target.closest('button.sx-s'), r = e.target.closest('[data-r]'); if (b) stay(+b.dataset.i); else if (r) { const i = c.of(+r.dataset.r); if (i >= 0) { stay(i); c.say(+r.dataset.r); } } });
    root.addEventListener('pointerleave', () => { hold = false; next(); });
    root.addEventListener('focusin', (e) => { const b = e.target.closest('button.sx-s'); if (b && b.matches(':focus-visible')) stay(+b.dataset.i); });
    root.addEventListener('focusout', () => { hold = false; next(); });
    root.addEventListener('click', (e) => { const b = e.target.closest('button.sx-s'); if (b) go(+b.dataset.i); });
    mark(); return { play: (on) => { if (on === run) return; run = on; if (on) go(n); else { clearTimeout(t); c.stop(); } }, stop: () => { run = false; clearTimeout(t); c.stop(); } }; };
  window.SPEC = { mount, has: (k) => !!LINK[k] };
})();
