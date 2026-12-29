/* Signal as a bento (27 Dec 2026, his "Signals could use a restyle to fit the current design ... It would need design and voice").
   Signal is not a case study: it is the AI he uses, a note on each. It takes the case studies' cards, rows and moves, and a face of its own.

   Every word comes from src/data/signal.ts through density/signal.js (npm run signal). What is here is the drawing: one picture for each note
   (DRAW), and the first card. Three first cards to choose from, ?sig=
     radio     a receiver: a lit board with the tool's name, a dial with a stop for each note, a knob. Drag the dial, turn the knob or press a
               preset; the board loses the station and finds the next one (the default)
     pictures  the case studies' own upright picture, each note with its drawing in it
     list      every note's line on one card, the lit one in ink
   The pages behind them are the same in all three. Loads after every other study, since it borrows the room scan from A.R.C.'s board. */
(function () {
  const R0 = (window.DENSITY_ROOMS || {}).signal, SB = window.SB; if (!R0 || !R0.story || !SB || !window.KX) return;
  const { still, loop, OUT } = SB.kit, SIG = (/^(radio|pictures|list)$/.exec(SB.kit.q.get('sig') || '') || ['radio'])[0];
  const E = R0.entries, IDS = E.map((e) => e.id), BY = Object.fromEntries(E.map((e) => [e.id, e])), K = 'signal';
  const RED = '#C2491D', INK = '#171614', CREAM = '#F6F1E9', LAMP = '#FFE7BE';
  /* a colour a note: its card, its page and the left side while it is open. A new note without one takes the dial's */
  const TONE = { tinyfish: '#1F5F66', 'claude-opus-5-5': '#A94F2F', 'claude-dispatch': '#2F4A7A', 'perceptron-mk1': '#5F6F43', 'dia-browser': '#6B3F5C', 'claude-sonnet-5': '#8A6518' };
  const tone = (id) => TONE[id] || RED, day = (e) => e.day.replace(/^(\w{3})\w*/, '$1');
  const STUDY = { 'sally-os': 'Sally Marketing OS', arc: 'A.R.C.' };
  let room = null; /* the board on the glass, for the dial, the presets and the list */

  /* ── nine by nine, like the case studies' own dot icons ── */
  const G = {
    tinyfish: ['.........', '..XXXX..X', '.X....XXX', 'X.X....X.', 'X......X.', '.X....XXX', '..XXXX..X', '.........', '.........'],
    'claude-opus-5-5': ['....X....', '.X..X..X.', '..X.X.X..', '...XXX...', 'XXXXXXXXX', '...XXX...', '..X.X.X..', '.X..X..X.', '....X....'],
    'claude-dispatch': ['XXXXX....', 'X...X....', 'X...X.X..', 'X...X..X.', 'X.XXXXXXX', 'X...X..X.', 'X...X.X..', 'X.X.X....', 'XXXXX....'],
    'perceptron-mk1': ['XXX...XXX', 'X.......X', 'X..XXX..X', '..X...X..', '..X.X.X..', '..X...X..', 'X..XXX..X', 'X.......X', 'XXX...XXX'],
    'dia-browser': ['XXXXXXXXX', 'X.X.X...X', 'XXXXXXXXX', 'X.......X', 'X.......X', 'X.......X', 'X.......X', 'X.......X', 'XXXXXXXXX'],
    'claude-sonnet-5': ['XXXXXXXXX', 'X.......X', 'X.XXXXX.X', 'X.......X', 'X.XXX...X', 'X.......X', 'XXXXXXXXX', '.XX......', '.X.......'],
  }, BLANK = Array(9).fill('XXXXXXXXX');
  const glyph = (id, off = 0) => `<svg class="sg-gl" viewBox="0 0 90 90" aria-hidden="true">${(G[id] || BLANK).join('').split('').map((c, i) => (c === 'X' || off ? `<circle cx="${(i % 9) * 10 + 5}" cy="${Math.floor(i / 9) * 10 + 5}" r="3.5"${c === 'X' ? '' : ` opacity="${off}"`}/>` : '')).join('')}</svg>`;

  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
  const ez = (x) => { x = Math.min(1, Math.max(0, x)); return x < .5 ? 4 * x * x * x : 1 - (2 - 2 * x) ** 3 / 2; };

  /* ── a drawing on a canvas: draw(ctx, w, h, seconds since it came up, its card). At rest, or with motion turned down, it holds at `hold` ── */
  const cv = (P, draw, o = {}) => P.dom('<canvas class="sg-cv"></canvas>', { ...o,
    size(e, w, h) { const c = e.querySelector('.sg-cv'), d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.width = w + 'px'; c.style.height = h + 'px'; c._d = d; c._w = w; c._h = h; e._t = e._t == null ? o.hold || 0 : e._t; e._p = (t) => { const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, c._w, c._h); draw(x, c._w, c._h, t, e); }; e._p(e._t); },
    run(e) { let r = 0, t0 = 0, last = 0; const c = e.querySelector('.sg-cv'), tick = (n) => { r = requestAnimationFrame(tick); if (n - last < 30 || document.hidden) return; last = n; e._t = (n - t0) / 1000; e._p(e._t); };
      return { on() { c.style.visibility = 'visible'; if (still()) { e._p(e._t = o.hold || 0); return; } if (r) return; t0 = performance.now(); r = requestAnimationFrame(tick); }, off() { cancelAnimationFrame(r); r = 0; c.style.visibility = ''; } }; } });
  const dot = (x, a, b, r) => { x.beginPath(); x.arc(a, b, Math.max(0, r), 0, 7); x.fill(); };
  const word = (x, s, a, b, z, w, col, al) => { x.font = `${w} ${z}px "Avenir Next", Avenir, "Helvetica Neue", sans-serif`; x.fillStyle = col; x.textAlign = al || 'left'; x.textBaseline = 'alphabetic'; x.letterSpacing = '-0.02em'; x.fillText(s, a, b); };

  /* what each note shows. big = on its own page */
  const draws = (P) => ({
    /* the market scan it feeds, on the screen it is read on */
    tinyfish: (o = {}) => (o.big ? P.dom(`<div class="sb-plate"><img src="/lab/study-bento/p-console-wide.webp" alt=""><div class="sb-scr" style="left:28.602%;top:31.372%;width:42.796%;height:38.953%"><img src="/case-studies/sally-os/portal/sally-os-portal-intel-market@1320.webp" alt="The market scan in Sally Marketing OS"></div><div class="sb-notch" style="left:47.36%;top:31.2%;width:5.45%;height:1.68%"></div></div>`, { bg: '#B9ADA3', ...o,
      size(e, w, h) { const pw = Math.max(w, Math.min(h * .94, w * .66) / .51527, h / .7457), ph = pw * 2237 / 3000; e.querySelector('.sb-plate').style.cssText = `left:${(w - pw) / 2 - pw * .0095}px;top:${Math.min(0, Math.max(h - ph, h * .5 - ph * .51))}px;width:${pw}px;height:${ph}px`; } })
      : P.num(13, { bg: TONE.tinyfish, fg: '#EAF3F0', fit: .8, t: ['New stories', 'In the first sweep'], ...o })),
    /* how many fixes the copy audit asked for, model by model: a dot is a fix */
    'claude-opus-5-5': (o = {}) => cv(P, (x, w, h, t, e) => { const N = [['Opus 4.6', 6], ['Opus 5', 1], ['Opus 5.5', 0]], u = parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1, z = (o.big ? 15 : 12.5) * (o.big ? u : 1), foot = o.big ? 22 : 62, top = o.big ? 52 + 50 * u : 46, cw = (w - 32) / 3, p = Math.min((h - top - foot - z * 1.8) / 6, cw * .62), r = p * .41, base = h - foot - z * 1.7;
      N.forEach(([n, k], i) => { const a = 16 + cw * i + r; for (let j = 0; j < 6; j++) { const y = base - r - j * p, on = j < k, q = ez((t - .25 - i * .35 - j * .09) / .5); x.fillStyle = `rgba(255,236,222,${on ? .16 + .84 * q : .16})`; dot(x, a, y, r * (on ? .5 + .5 * q : .5)); }
        word(x, n, 16 + cw * i, h - foot, z, 600, '#FFECDE'); if (o.big) word(x, k ? k + (k > 1 ? ' fixes' : ' fix') : 'None', 16 + cw * i, top - 14, 25 * u, 500, i === 2 ? '#FFECDE' : 'rgba(255,236,222,.62)'); }); },
      { bg: TONE['claude-opus-5-5'], fg: '#FFECDE', hold: 4, ...(o.big ? { l: 'Fixes needed across 18 briefs' } : { t: ['Fixes needed', 'Across 18 briefs'] }), ...o }),
    /* the phone sends a task, the Mac fills in the work */
    'claude-dispatch': (o = {}) => cv(P, (x, w, h, t) => { const cols = o.big ? 74 : 38, p = w / cols, rows = Math.floor(h / p), S = o.big ? 1 : .56, pw = Math.round(13 * S), phh = Math.round(24 * S), mw = Math.round(38 * S), mh = Math.round(24 * S), midY = Math.round(rows * (o.big ? .5 : .42)), gx = Math.round((cols - pw - mw) / (o.big ? 3.1 : 3.4)), ax = gx, bx = cols - gx - mw, ay = midY - (phh >> 1), by = midY - (mh >> 1), T = 6.4, s = t % T, go = ez((s - 1) / 1.1), done = Math.max(0, (s - 2.1) / 2.6), out = 1 - ez((s - 5.8) / .5);
      const lit = (i, j, a) => { x.fillStyle = `rgba(214,226,255,${a})`; dot(x, (i + .5) * p, (j + .5) * p, p * .36); };
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) lit(i, j, .07);
      const box = (a, b, W, H) => { for (let i = 1; i < W - 1; i++) { lit(a + i, b, .9); lit(a + i, b + H - 1, .9); } for (let j = 1; j < H - 1; j++) { lit(a, b + j, .9); lit(a + W - 1, b + j, .9); } };
      box(ax, ay, pw, phh); box(bx, by, mw, mh); const st = Math.max(3, Math.round(7 * S)), cx = bx + (mw >> 1); for (let j = 0; j < 2; j++) lit(cx, by + mh + j, .9), lit(cx - 1, by + mh + j, .9); for (let i = -st; i < st; i++) lit(cx + i, by + mh + 2, .9);
      const L = o.big ? [5, 8, 4] : [3, 4]; L.forEach((n, k) => { for (let i = 0; i < n; i++) if (s > .15 + (k * 6 + i) * .035) lit(ax + 2 + i, ay + (o.big ? 5 : 4) + k * (o.big ? 3 : 2), .95 * out); });
      const x0 = ax + pw, x1 = bx - 1; for (let i = x0; i <= x1; i++) { const q = (i - x0) / Math.max(1, x1 - x0), d = go * 1.3 - q; if (d > 0 && d < .3 && go < 1) lit(i, midY, 1 - d / .34); }
      const RW = o.big ? [[4, 12], [4, 26], [4, 20], [4, 30], [4, 16], [4, 24]] : [[2, 7], [2, 14], [2, 10], [2, 15]], gap = o.big ? 3 : 2, tot = RW.reduce((n, r) => n + r[1], 0); let c = 0; RW.forEach(([a, n], k) => { for (let i = 0; i < n; i++) if (c++ < tot * done) lit(bx + a + i, by + (o.big ? 4 : 3) + k * gap, .95 * out); }); },
      { bg: TONE['claude-dispatch'], fg: '#E4ECFF', hold: 5, ...(o.big ? {} : { t: ['Phone to Mac', 'A task and its work'] }), ...o }),
    'perceptron-mk1': (o = {}) => { const A = SB.BOARDS.arc, c = o.big && A && A.open.scan && Object.values(A.open.scan.cells)[0]; return o.big && c && /axs/.test(c.html()) ? { html: c.html, size: c.size, run: c.run, bg: '#CFC6B2', ink: 'none' } : P.ph(KXU('arc/wood'), .47, .4, 1.4, { ar: 1, ink: 'none', ...o }); },
    /* a surface that moves the way he likes a browser to: smoothly, and to the hand */
    'dia-browser': (o = {}) => cv(P, (x, w, h, t, e) => { const p = o.big ? 17 : 13, c = Math.ceil(w / p), r = Math.ceil(h / p), m = e._m || (e._m = { x: w * .5, y: h * .5, k: 0 }), to = e._to, a = t * .55; if (!e._l) { e._l = 1; const card = e.closest('.sb-c') || e; card.addEventListener('pointermove', (v) => { const b = e.getBoundingClientRect(); e._to = [v.clientX - b.left, v.clientY - b.top]; }); card.addEventListener('pointerleave', () => { e._to = null; }); }
      const gx = to ? to[0] : w * (.5 + .34 * Math.cos(a)), gy = to ? to[1] : h * (.46 + .3 * Math.sin(a * 1.7)); m.x += (gx - m.x) * .09; m.y += (gy - m.y) * .09; const rad = Math.min(w, h) * .62;
      for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) { const X = (i + .5) * p, Y = (j + .5) * p, d = Math.hypot(X - m.x, Y - m.y), q = Math.max(0, 1 - d / rad), s = q * q * (3 - 2 * q), v = .5 + .5 * Math.sin(d / 26 - t * 2.1); x.fillStyle = `rgba(250,226,240,${(.13 + .8 * s * (.55 + .45 * v)).toFixed(3)})`; dot(x, X, Y, p * (.11 + .33 * s * (.7 + .3 * v))); } },
      { bg: TONE['dia-browser'], fg: '#FAE2F0', hold: 1.3, ...(o.big ? {} : { t: ['Every browser', 'Gets about a week'] }), ...o }),
    /* the wait he took on, at its real length: one arrives, the other six tenths of a second later */
    'claude-sonnet-5': (o = {}) => cv(P, (x, w, h, t, e) => { const T = 4.2, s = t % T, u = parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1, z = o.big ? 15 * u : 12.5, L = [['Haiku 4.5', 1.5], ['Sonnet 5', 2.1]], x0 = 16, x1 = w - 16, foot = o.big ? 0 : 58, top = o.big ? 50 : 40, g = (h - top - foot) / 2, n = Math.floor((w - 32) / (o.big ? 17 : 12)), p = (x1 - x0) / n, R = o.big ? Math.max(1, Math.floor((g - 16 - z * 2.6) / p)) : 1, out = 1 - ez((s - 3.8) / .35);
      L.forEach(([m, d], k) => { const y = o.big ? top + g * k + g - 16 - (R - .5) * p : top + g * k + g * .66, f = Math.min(1, Math.max(0, (s - .2) / d)), done = f >= 1; word(x, m, x0, y - p * (o.big ? 1.3 : 1.2), z, 600, '#FFF1D2'); if (o.big && k) word(x, '+0.6 seconds', x1, y - p * 1.3, z, 500, `rgba(255,241,210,${done ? .8 * out : 0})`, 'right');
        for (let j = 0; j < R; j++) for (let i = 0; i < n; i++) { const on = (i + 1) / n <= f + 1e-6; x.fillStyle = `rgba(255,241,210,${on ? .2 + .76 * out : .2})`; dot(x, x0 + (i + .5) * p, y + j * p, p * (on ? .4 : .24)); } }); },
      { bg: TONE['claude-sonnet-5'], fg: '#FFF1D2', hold: 3, ...(o.big ? { l: 'How long each answer takes to arrive' } : { t: ['0.6 seconds slower', 'I switched anyway'] }), ...o }),
  });
  /* the blind read: sixteen pairs, a dot each */
  const blind = (P) => cv(P, (x, w, h, t) => { const p = Math.min((w - 32) / 4, (h - 48 - 64) / 4), r = p * .38; for (let i = 0; i < 16; i++) { const a = 16 + r + (i % 4) * p, b = 52 + r + Math.floor(i / 4) * p, q = ez((t - .3 - i * .07) / .4); if (i < 13) { x.fillStyle = `rgba(${rgb(TONE['claude-opus-5-5'])},${.15 + .85 * q})`; dot(x, a, b, r * (.5 + .5 * q)); } else { x.fillStyle = 'rgba(23,22,20,.16)'; dot(x, a, b, r * .5); } } }, { l: 'Blind read', hold: 4, t: ['13 of 16 for Opus 5.5', 'Against Opus 5'] });

  /* ── the receiver ── */
  const LETTER = { face: 'italic 400', fam: '"Bodoni 72", "Bodoni Moda", "Libre Bodoni", Didot, serif', th: .32 }; /* the lit boards on the left use the same italic */
  const cells = (text, cols, rows) => { const S = 4, c = document.createElement('canvas'); c.width = cols * S; c.height = rows * S; const x = c.getContext('2d', { willReadFrequently: true }), set = (z) => { x.font = `${LETTER.face} ${z}px ${LETTER.fam}`; return x.measureText(text); }; let z = rows * S * .98, m = set(z); const W = cols * S * .9; if (m.width > W) m = set(z *= W / m.width);
    const H = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; if (H > rows * S * .84) m = set(z *= rows * S * .84 / H); x.fillText(text, (cols * S - m.width) / 2, (rows * S - m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 + m.actualBoundingBoxAscent);
    const d = x.getImageData(0, 0, c.width, c.height).data, on = new Uint8Array(cols * rows); for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { let a = 0; for (let v = 0; v < S; v++) for (let q = 0; q < S; q++) a += d[((j * S + v) * c.width + i * S + q) * 4 + 3]; on[j * cols + i] = a >= S * S * 255 * LETTER.th ? 1 : 0; } return on; };
  const STOPS = ['os', ...IDS], NAME = (id) => (id === 'os' ? 'Signal' : BY[id].name);
  /* the lit board on its own: set(id) loses the station and finds the next one; noise(0 to 1) while the dial is between two */
  const lamp = (box) => { const c = box.querySelector('canvas'); let cols = 0, rows = 0, P = 4, dark = null, at = 'os', from = null, to = null, t0 = -1e9, nz = 0, r = 0, last = 0, up = false; const SEED = new Float32Array(9973).map(() => Math.random()), D = 900;
    const paint = (now) => { if (!cols) return; const d = c._d, x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.drawImage(dark, 0, 0); x.setTransform(d, 0, 0, d, 0, 0); const q = (now - t0) / D, s = now / 1000, f = Math.floor(now / 55), hi = new Path2D(), lo = new Path2D(), head = ((s * 26) % ((cols + 60) * 1.6)) - 20;
      for (let n = 0; n < cols * rows; n++) { const sd = SEED[n % 9973]; let on; if (q < 1) on = q < sd * .45 ? from[n] : q > .45 + sd * .5 ? to[n] : SEED[(n * 7 + f * 131) % 9973] > .8; else on = to[n]; if (nz) on = SEED[(n * 3 + 11) % 9973] < nz ? SEED[(n * 7 + f * 131) % 9973] > .84 : on; if (!on) continue; const i = n % cols, a = (i + .5) * P, b = (Math.floor(n / cols) + .5) * P, g = !still() && Math.abs(i - head) < 5, w = g || .5 + .5 * Math.sin(s * (1.2 + sd * 1.6) + sd * 40) > .34 ? hi : lo; w.moveTo(a + P * .37, b); w.arc(a, b, P * .37, 0, 7); }
      const L = window.ACC_LAMP || { c: LAMP, g: '255, 196, 110' }; x.fillStyle = L.c; x.globalAlpha = .66; x.fill(lo); x.globalAlpha = 1; x.shadowColor = `rgba(${L.g}, .85)`; x.shadowBlur = P * 1.5 * d; x.fill(hi); x.shadowBlur = 0; };
    const tick = (n) => { r = up ? requestAnimationFrame(tick) : 0; if (n - last < 40 || document.hidden) return; last = n; paint(n); };
    return { size() { const w = box.clientWidth, h = box.clientHeight; P = w > 500 ? 4 : 3; cols = Math.floor(w / P); rows = Math.floor(h / P); const d = (c._d = Math.min(2, devicePixelRatio || 1)); c.width = cols * P * d; c.height = rows * P * d; c.style.cssText = `width:${cols * P}px;height:${rows * P}px;left:${(w - cols * P) / 2}px;top:${(h - rows * P) / 2}px`; dark = document.createElement('canvas'); dark.width = c.width; dark.height = c.height; const x = dark.getContext('2d'); x.scale(d, d); x.fillStyle = 'rgba(255,235,205,.085)'; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) dot(x, (i + .5) * P, (j + .5) * P, P * .36); from = to = cells(NAME(at), cols, rows); paint(performance.now()); },
      set(id) { if (id === at || !cols) { at = id; return; } at = id; from = to; to = cells(NAME(id), cols, rows); t0 = still() ? -1e9 : performance.now(); if (!up || still()) paint(performance.now()); }, noise(v) { nz = v; }, on() { if (up || still()) return; up = true; r = requestAnimationFrame(tick); }, off() { up = false; } }; };

  /* the story's own pager moves the board, so the words, the card beside them and the preset follow the dial */
  const tune = (id) => { if (room) room.tell(STOPS.indexOf(id)); }, openNote = (id) => { if (room) room.open(id); };
  const radio = (P) => P.dom(() => `<div class="sg-led"><canvas></canvas></div>
      <div class="sg-dial"><div class="sg-tk"></div>${STOPS.map((id, i) => `<button type="button" class="sg-st" data-i="${i}" aria-label="${i ? NAME(id) : 'All notes'}"><span>${i ? day(BY[id]) : 'All'}</span></button>`).join('')}<i class="sg-nd"></i></div>
      <button type="button" class="sg-kn" aria-label="Next note"><i></i></button>`, { bg: '#F6F6F4', fg: INK, ink: 'k',
    size(e, w, h) { const q = (s) => e.querySelector(s), kn = Math.round(Math.min(104, h * .235)), low = Math.round(h * .3), x1 = w - 40 - kn - 30; q('.sg-led').style.cssText = `left:24px;right:24px;top:${Math.round(66 + h * .012)}px;bottom:${low + 14}px`;
      q('.sg-dial').style.cssText = `left:24px;width:${x1 - 24}px;height:${low - 20}px`; q('.sg-kn').style.cssText = `width:${kn}px;height:${kn}px;bottom:${Math.round((low - kn) / 2)}px`;
      const W = x1 - 24, n = STOPS.length, pad = 14, gap = (W - 2 * pad) / (n - 1); e._x = (i) => pad + gap * i; e._i = (x) => Math.min(n - 1, Math.max(0, (x - pad) / gap)); q('.sg-tk').innerHTML = Array.from({ length: (n - 1) * 8 + 1 }, (_, i) => `<i class="${i % 8 ? (i % 4 ? '' : 'm') : 'l'}" style="left:${(pad + gap * i / 8).toFixed(1)}px"></i>`).join('');
      e.querySelectorAll('.sg-st').forEach((b, i) => { b.style.left = e._x(i) + 'px'; }); e._lamp = e._lamp || lamp(q('.sg-led')); e._lamp.size(); if (e._to) e._to(e._at || 0, true);
      if (e._wired) return; e._wired = true; const D = q('.sg-dial'), N = q('.sg-nd'), Kn = q('.sg-kn'); let drag = false, raw = 0;
      const lay = (v) => { N.style.transform = `translateX(${e._x(v)}px)`; Kn.style.setProperty('--turn', -132 + 264 * v / (n - 1) + 'deg'); };
      e._to = (i, now) => { e._at = i; e.classList.toggle('drag', !!now); lay(i); if (now) requestAnimationFrame(() => e.classList.toggle('drag', drag)); e.querySelectorAll('.sg-st').forEach((b, j) => b.classList.toggle('on', j === i)); e._lamp.noise(0); e._lamp.set(STOPS[i]); };
      const here = (ev) => { const b = D.getBoundingClientRect(); return e._i((ev.clientX - b.left) * D.offsetWidth / b.width); };
      D.addEventListener('pointerdown', (ev) => { drag = true; D.setPointerCapture(ev.pointerId); raw = here(ev); e.classList.add('drag'); lay(raw); e._lamp.noise(Math.min(1, Math.abs(raw - Math.round(raw)) * 2.4)); });
      D.addEventListener('pointermove', (ev) => { if (!drag) return; raw = here(ev); lay(raw); const k = Math.round(raw); e._lamp.noise(Math.min(1, Math.abs(raw - k) * 2.4)); if (k !== e._at) { e._at = k; e._lamp.set(STOPS[k]); } });
      const up = () => { if (!drag) return; drag = false; e.classList.remove('drag'); const k = Math.round(raw); tune(STOPS[k]); e._to(k); }; D.addEventListener('pointerup', up); D.addEventListener('pointercancel', up);
      const stop = (ev) => ev.stopPropagation(); D.addEventListener('click', (ev) => { stop(ev); const b = ev.target.closest('.sg-st'); if (b && !ev.detail) tune(STOPS[+b.dataset.i]); }); /* a key on a stop; the hand has already tuned it */
      Kn.addEventListener('click', (ev) => { stop(ev); tune(STOPS[(e._at + 1) % n]); }); [D, Kn].forEach((x) => x.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') stop(ev); })); },
    run(e) { return { on() { e._lamp && e._lamp.on(); }, off() { e._lamp && e._lamp.off(); } }; } });

  /* ── every line on one card ── */
  const list = (P) => P.dom(() => `<div class="sg-ls">${E.map((e) => `<button type="button" data-id="${e.id}" style="--c:${tone(e.id)}">${glyph(e.id)}<b>${e.headline}</b><em>${day(e)}</em></button>`).join('')}</div>`, { bg: '#F6F6F4', ink: 'k',
    size(e, w, h) { const L = e.querySelector('.sg-ls'), u = parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1; let z = 25 * u; L.style.fontSize = z + 'px'; while (z > 15 && L.scrollHeight > L.clientHeight + 1) { z -= .5; L.style.fontSize = z + 'px'; }
      if (e._wired) return; e._wired = true; L.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; ev.stopPropagation(); openNote(b.dataset.id); }); L.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') ev.stopPropagation(); }); L.addEventListener('pointerover', (ev) => { const b = ev.target.closest('button'); if (b) tune(b.dataset.id); }); e._to = (i) => L.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j === i - 1)); } });

  /* ── the pages: the drawing, the note, one fact, the source ── */
  const big = (l, a, b) => `<h4>${l}</h4><div class="sb-ld" data-max="25">${a} <em>${b}</em></div>`, small = (l, t) => `<h4 style="color:var(--g)">${l}</h4><div class="sb-ld sb-run" data-max="15" data-foot="14">${t}</div>`;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const source = (e) => small(e.source, `<a class="sg-a" href="${esc(e.url)}" target="_blank" rel="noopener">${e.title || new URL(e.url).hostname.replace(/^www\./, '')}</a>`);
  /* where a note's drawing and words sit, so six pages in a row don't read as one template */
  const LAY = { tinyfish: { a: [0, 12, 0, 2], s: [0, 8, 2, 1], b: [8, 4, 2, 1] }, 'claude-opus-5-5': { a: [0, 8, 0, 2], b: [8, 4, 0, 2], s: [0, 12, 2, 1] }, 'claude-dispatch': { a: [0, 12, 0, 2], s: [0, 7, 2, 1], w: [7, 5, 2, 1] }, 'perceptron-mk1': { a: [0, 8, 0, 3], s: [8, 4, 0, 2], w: [8, 4, 2, 1] }, 'dia-browser': { a: [0, 12, 0, 2], s: [0, 8, 2, 1], w: [8, 4, 2, 1] }, 'claude-sonnet-5': { s: [0, 5, 0, 2], a: [5, 7, 0, 3], w: [0, 5, 2, 1] } }, ANY = { a: [0, 12, 0, 2], s: [0, 8, 2, 1], w: [8, 4, 2, 1] };

  KX.study(K, (P) => { const DR = draws(P), draw = (id, o) => (DR[id] ? DR[id](o) : P.dom(`<div class="sg-mk">${glyph(id)}</div>`, { bg: tone(id), fg: CREAM })), pic = SIG === 'pictures', hello = P.flip(IDS.map((id) => P.dom(`<div class="sg-mk">${glyph(id, .14)}</div>`, { bg: tone(id), fg: CREAM })), { ms: 1500, dir: ['up', 'left'], t: [E.length + ' notes', 'Newest ' + day(E[0])], fg: CREAM });
    const preset = (id) => P.dom(glyph(id), { bg: '#F6F6F4', fg: '#171614' });
    return {
      name: 'Signal', sub: R0.study.s, red: RED, black: INK, dot: SIG === 'radio' ? RED : '#E9A27F', front: pic ? 'c' : 'a', wipe: ['up', 'left'], quiet: false,
      names: Object.fromEntries(IDS.map((id) => [id, BY[id].name])),
      open: { word: 'Signal', pic: pic ? draw('perceptron-mk1', { big: 1 }) : SIG === 'list' ? list(P) : radio(P), bg: '#F6F6F4', wc: RED, ink: pic ? 'none' : 'k' },
      story: [['os', 'Signal', R0.study.fact, R0.study.rest], ...E.map((e) => [e.id, `${e.name} · ${day(e)}`, e.headline, e.more])],
      scenes: pic ? Object.fromEntries(IDS.map((id) => [id, { ...draw(id, { big: 1, l: '' }), ink: 'none' }])) : {},
      face: { os: hello, ...Object.fromEntries(IDS.map((id) => [id, draw(id, {})])) },
      tiles: Object.fromEntries(IDS.map((id) => [id, preset(id)])),
      pages: ({ next }) => Object.fromEntries(IDS.map((id, i) => { const e = BY[id], L = LAY[id] || ANY, D = draw(id, { big: 1 }), C = {}, nx = IDS[i + 1];
        C.a = { c: L.a, cls: 'kx-c', html: D.html, run: D.run, size(x, w, h) { const s = x.parentNode.style; s.setProperty('--bg', D.bg || '#F6F6F4'); s.setProperty('--fg', D.fg || '#111'); D.size && D.size(x, w, h); } };
        C.s = { c: L.s, html: () => big(e.name, e.headline, e.more) };
        const paint = (p) => ({ cls: 'kx-c', html: p.html, run: p.run, size(x, w, h) { const s = x.parentNode.style; s.setProperty('--bg', p.bg || '#F6F6F4'); s.setProperty('--fg', p.fg || '#111'); p.size && p.size(x, w, h); } });
        if (L.b) C.b = { ...paint(id === 'tinyfish' ? draw(id, { t: ['Stories the others missed', 'Gemini and Perplexity'] }) : blind(P)), c: L.b };
        /* what the thing is, on black: for anyone who has never heard of it */
        if (L.w) C.w = { c: L.w, cls: 'sb-k', html: () => big('What it is', e.about, '') };
        const facts = [...(L.w ? [] : [['What it is', e.about]]), ...(e.fact && id !== 'tinyfish' ? [e.fact] : []), ...(e.study && !L.b ? [['In use', `<a class="sg-a" href="#study/${e.study}">${STUDY[e.study]}</a>`]] : [])].slice(0, 1);
        const n = facts.length; C.f1 = { c: [0, n ? 4 : 9, 3, 1], html: () => source(e) }; if (n) C.f2 = { c: [4, 5, 3, 1], html: () => small(...facts[0]) };
        C.next = nx ? next([9, 3, 3, 1], nx) : { ...next([9, 3, 3, 1], IDS[0]) };
        return [id, { main: 'a', cells: C }]; })),
      hues: Object.fromEntries(IDS.map((id) => [id, [tone(id)]])),
      copy: R0.story.map(([t, g, to]) => [to || '', t, '']), notes: [['', ''], ['', '']],
    }; });

  /* the story page, in the case studies' way: whole sentences in ink or grey, each one a way into its note */
  const B = SB.BOARDS[K], C = B.open.os.cells; SB.ACCENT[K] = RED; B.keys = { os: [] }; B.cardOf = () => 'os';
  C.blk.html = () => `<h4>Signal</h4><div class="sb-tx">${R0.story.map(([t, g, to]) => { const [a, ...z] = t.split(' '), x = to ? `<span class="sb-nb"><i class="sb-chip sg-ch" style="background:${tone(to)}">${glyph(to)}</i>${a}</span> ${z.join(' ')}` : t; return `<span class="sb-se"${to ? ` data-go="${to}"` : ''}>${g ? `<em>${x}</em>` : x}</span>`; }).join(' ')}</div>`;
  C.blk.size = (e, w, h) => { const t = e.querySelector('.sb-tx'); let z = 25 * (parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1); t.style.fontSize = z + 'px'; while (z > 13 && t.offsetHeight > h - 70) { z -= .25; t.style.fontSize = z + 'px'; } };
  C.did = { c: [0, 9, 3, 1], html: () => small(...R0.note) }; delete C.built;

  /* the dial (or the list) follows the story */
  const os = B.rest.os, run0 = os.run; os.run = (e, b) => { const r = run0(e, b), s0 = b.show, x = e.querySelector('.kx-pic'); b.show = (id) => { s0(id); if (x && x._to) x._to(Math.max(0, STOPS.indexOf(id))); }; if (x && x._to) x._to(0, true); return r; };
  if (SIG === 'list') { os.c = [0, 12, 0, 3]; delete B.rest.say; delete B.rest.live; const T = IDS.map((id) => B.rest[id]); IDS.forEach((id) => delete B.rest[id]); /* the lit name under the list */
    B.rest.led = { c: [0, 12, 3, 1], cls: 'sb-k sg-strip', html: () => '<div class="sg-led"><canvas></canvas></div>', size(e) { e._lamp = e._lamp || lamp(e.querySelector('.sg-led')); e._lamp.size(); e._lamp.on(); lit = e._lamp; if (!e._w) { e._w = 1; e.parentNode.addEventListener('click', (v) => { v.stopPropagation(); openNote(now === 'os' ? IDS[0] : now); }); } } };
    const r1 = os.run; let lit = null, now = 'os'; os.run = (e, b) => { const r = r1(e, b), s1 = b.show; b.show = (id) => { s1(id); now = id; if (lit) lit.set(id); }; return r; }; }

  const SP = window.StudyPanel, r0 = SP.render; SP.render = (c, k, o) => { const r = r0(c, k, o); if (k === K && r && r.tell) room = r; return r; };

  const st = document.createElement('style'); st.textContent = `
.sg-cv { position: absolute; left: 0; top: 0; }
.sg-gl { display: block; fill: currentColor; }
.sg-mk { position: absolute; inset: 0; display: grid; place-items: center; } .sg-mk .sg-gl { width: 44%; max-width: 190px; margin-bottom: 30px; }
.sg-a { color: inherit; text-decoration: underline; text-underline-offset: 2px; text-decoration-thickness: 1px; }
.sb-chip.sg-ch { display: inline-grid; place-items: center; color: ${CREAM}; } .sg-ch .sg-gl { width: 58%; }
/* the lit board, in the same black frame as Figures and Tools on the left */
.sb .sg-led { position: absolute; border-radius: 6px; background: #0d0c0b; box-shadow: 0 0 0 1px #000, 0 0 0 8px #2b2926, 0 -1px 0 8px #45423e, 1px 2px 0 8px #0f0e0d, 3px 12px 18px 3px rgb(0 0 0 / .28); }
.sb .sg-led canvas { position: absolute; }
.sb .sg-strip .sg-led { inset: 20px 24px; } .sb .sg-strip .sb-pl, .sb .sg-strip ~ .sb-pl { display: none; }
.sg-dial { position: absolute; bottom: 14px; cursor: ew-resize; touch-action: none; user-select: none; -webkit-user-select: none; }
.sg-tk { position: absolute; left: 0; right: 0; top: 14px; height: 34px; } .sg-tk i { position: absolute; bottom: 0; width: 1.5px; margin-left: -.75px; height: 9px; background: rgb(23 22 20 / .28); } .sg-tk i.m { height: 14px; } .sg-tk i.l { height: 24px; background: rgb(23 22 20 / .8); }
.sg-st { all: unset; box-sizing: border-box; position: absolute; top: 0; height: 100%; width: 60px; translate: -50% 0; cursor: pointer; font-size: 12.5px; font-weight: 600; letter-spacing: -.005em; color: rgb(23 22 20 / .45); transition: color .3s; } .sg-st span { position: absolute; left: 0; right: 0; top: 58px; text-align: center; white-space: nowrap; } .sg-st:is(.on, :hover) { color: ${INK}; } .sg-st:focus-visible span { outline: 2px solid ${INK}; outline-offset: 3px; border-radius: 3px; }
.sg-nd { position: absolute; left: -1.5px; top: 2px; width: 3px; height: 50px; border-radius: 2px; background: #FF6A35; box-shadow: 0 0 10px 1px rgb(255 106 53 / .6); transition: transform .9s cubic-bezier(.3, 1.25, .4, 1); pointer-events: none; }
.sg-kn { all: unset; box-sizing: border-box; position: absolute; right: 40px; border-radius: 50%; cursor: pointer; background: linear-gradient(145deg, #4a4742, #23211f 62%); box-shadow: 0 0 0 1px #000, inset 0 1px 1px rgb(255 255 255 / .22), 5px 14px 20px -4px rgb(0 0 0 / .45), 2px 4px 6px rgb(0 0 0 / .25); }
.sg-kn::before { content: ''; position: absolute; inset: 13%; border-radius: 50%; background: linear-gradient(325deg, #3b3834, #262422 60%); box-shadow: 0 0 0 1px rgb(0 0 0 / .45); }
.sg-kn i { position: absolute; inset: 0; transform: rotate(var(--turn, -132deg)); transition: transform .9s cubic-bezier(.3, 1.25, .4, 1); } .sg-kn i::after { content: ''; position: absolute; left: 50%; top: 18%; width: 3px; height: 21%; margin-left: -1.5px; border-radius: 2px; background: #FF6A35; }
.sg-kn:focus-visible { outline: 2px solid ${INK}; outline-offset: 5px; } .drag :is(.sg-nd, .sg-kn i) { transition: none !important; }
/* the picture under a card takes no clicks of its own; these do */
.sb :is(.sg-dial, .sg-kn, .sg-ls) { pointer-events: auto; }
/* the presets */
.sb[data-k="${K}"] .kx-pt .kx-th { color: rgb(23 22 20 / .82); } .sb[data-k="${K}"] .kx-pt .kx-th .sg-gl { position: absolute; left: 15px; top: 17px; width: 36px; height: 36px; transition: color .3s; } .sb[data-k="${K}"] .kx-pt .sb-pl { display: none; }
.sb[data-k="${K}"] .kx-pt b { font-size: 12.5px; }
${IDS.map((id) => `.sb[data-k="${K}"] .sb-c[data-c="${id}"]:is(.now, :hover) { --tf: ${tone(id)}; } .sb[data-k="${K}"] .sb-c[data-c="${id}"]:is(.now, :hover) .sg-gl { color: ${tone(id)}; }`).join('\n')}
/* the list */
.sg-ls { position: absolute; left: 0; right: 0; top: 66px; bottom: 8px; display: flex; flex-direction: column; overflow: hidden; }
.sg-ls button { all: unset; box-sizing: border-box; cursor: pointer; flex: 1 0 auto; display: grid; grid-template-columns: 34px minmax(0, 1fr) 62px; gap: 20px; align-items: center; margin: 0 16px; padding: 10px 0; border-top: 1px solid rgb(17 17 17 / .1); color: rgb(17 17 17 / .42); transition: color .3s; }
.sg-ls .sg-gl { width: 34px; } .sg-ls b { font-weight: 500; letter-spacing: -.032em; line-height: 1.13; text-wrap: balance; } .sg-ls em { font-style: normal; font-size: 12.5px; font-weight: 600; text-align: right; }
.sg-ls button:is(.on, :hover, :focus-visible) { color: #111; } .sg-ls button:is(.on, :hover, :focus-visible) .sg-gl { color: var(--c); }
@media (prefers-reduced-motion: reduce) { .sg-nd, .sg-kn i { transition: none; } }
`; document.head.appendChild(st);
})();
