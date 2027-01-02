/* Faux Reel. The point: no video, only stills cut fast. So everything that moves on this board is the tool itself (/lab/sizzle-reel.js, the
   component the study ships), playing photographs from his own projects. */
KX.study('sizzle', ({ cam, ph, on, flip, sw, demo, dom, loop, still }) => {
  const PIC = ['nordstrom-personalization/daisy', 'hill-country-bath/main', 'nordstrom-framework/hand', 'hill-country-kitchen/main', 'hill-country-oak/banner', 'j-christianson/window', 'capitan-boot-co/buff'].map(KXU);
  const COL = ['#0AA7CA', '#181B17', '#776549', '#F5EAE7', '#8A8784'], FG = ['#fff', '#fff', '#fff', '#111', '#fff'], RED = '#0A7F9A';
  const bus = new EventTarget();
  /* the component, filling its card. seq = beats by hand (its own .sequence), or a headline for the run it makes itself */
  const reel = (o = {}) => dom(`<div class="fxr"><img src="${PIC[o.first || 0]}" alt="">${o.over || ''}</div>`, { bg: '#0E0E0E', ...o,
    run(e) { const d = e.querySelector('.fxr'); let r = null; return { on() { d.style.visibility = 'visible'; if (still() || !customElements.get('sizzle-reel')) return; if (!r) { r = document.createElement('sizzle-reel'); Object.entries({ images: (o.pics || PIC).join(', '), colors: COL.join(', '), aspect: 'auto', speed: o.speed || 1, headline: o.head || '' }).forEach(([k, v]) => r.setAttribute(k, v)); if (o.seq) r.sequence = o.seq; r.addEventListener('beat', (x) => { if (o.bus) bus.dispatchEvent(new CustomEvent(o.bus, { detail: x.detail })); }); d.insertBefore(r, d.children[1] || null); } else r.index = null; }, off() { d.style.visibility = ''; if (r) r.index = r.index; } }; } });
  const im = (img, fx, ms, color) => ({ fx, img, ms, color });
  const SHOW = [im(0, 'shutter', 760), im(4, 'curtain', 700), im(1, 'pinch', 640, COL[0]), im(5, 'slat', 820), im(3, 'burn', 760), im(6, 'flash', 560, COL[2]), im(2, 'shutter', 720), im(4, 'pinch', 620, COL[1]), im(0, 'slat', 800), im(6, 'burn', 760), im(5, 'curtain', 700)];
  /* the first view: the run the component makes itself, plus the seventh photograph, ending on its name. It starts from the photograph the card opens with */
  const OPEN = [im(1, 'fade', 420), im(5, 'pinch', 520, COL[0]), im(2, 'slat', 700), im(3, 'burn', 640), { fx: 'ccurtain', color: COL[1], ms: 380 }, im(4, 'curtain', 720), im(6, 'shutter', 720), { fx: 'wordSlide', text: 'Faux Reel', color: COL[2], ms: 900 }, im(0, 'shutter', 760)];
  /* the fourteen, each doing the one thing it does */
  const FX = [['Shutter', 'shutter'], ['Curtain', 'curtain'], ['Slat', 'slat'], ['Burn', 'burn'], ['Fade', 'fade'], ['Cut', 'cut'], ['Color blink', 'flash'], ['Lens pinch', 'pinch'], ['Color wipe', 'ccurtain'], ['Color drop', 'ccurtainV'], ['Word', 'word'], ['Word slide', 'wordSlide'], ['Word build', 'wordBuild'], ['Word out', 'wordOut']];
  const one = ([, f], i) => { const a = i % 7, b = (i + 3) % 7, c = COL[[0, 2, 1][i % 3]], T = f.startsWith('word'), S = (x) => (T ? [{ fx: f, text: f === 'word' ? 'Reel' : 'Faux Reel', color: c, ms: 1150 }, im(x, 'cut', 900)] : f.startsWith('cc') ? [{ fx: f, color: c, ms: 700 }, im(x, 'cut', 1300)] : [im(x, f, 1500, c)]); return [...S(a), ...S(b)]; };
  const all = (c, r, o = {}) => { const L = o.pick ? o.pick.map((k) => FX[k]) : FX, C = o.cells || L.map((_, i) => [i % c, Math.floor(i / c), 1, 1]), P = L.map((x, i) => reel({ seq: one(x, o.pick ? o.pick[i] : i), first: i % 7 }));
    return dom(L.map((x, i) => `<div class="fxr-c">${P[i].html()}<b>${x[0]}</b></div>`).join('') + (!o.cells && c * r > 14 ? '<div class="fxr-c me"><span>Every cut</span></div>' : ''), { bg: '#E5E5E4', ...o,
      size(e, w, h) { const g = o.gap == null ? 10 : o.gap, W = (w - g * (c - 1)) / c, H = (h - g * (r - 1)) / r; [...e.querySelectorAll('.fxr-c')].forEach((x, i) => { const [a, b, cs, rs] = C[i] || [c - 1, r - 1, 1, 1]; x.style.cssText = `left:${a * (W + g)}px;top:${b * (H + g)}px;width:${W * cs + g * (cs - 1)}px;height:${H * rs + g * (rs - 1)}px;visibility:${x.style.visibility}`; }); },
      run(e) { const X = [...e.querySelectorAll('.fxr-c')], R = P.map((p, i) => p.run(X[i])); let T = []; return { on() { X.forEach((x) => { x.style.visibility = 'visible'; }); R.forEach((r, i) => T.push(setTimeout(r.on, i * 110))); }, off() { T.forEach(clearTimeout); T = []; R.forEach((r) => r.off()); X.forEach((x) => { x.style.visibility = ''; }); } }; } }); };
  /* the seven stills it is made of; the one on screen is lit */
  const sheet = (ev, o = {}) => dom(PIC.map((p) => `<div class="fxr-s"><img src="${p}" alt=""></div>`).join(''), { bg: '#fff', ...o,
    size(e, w, h) { const P = 12, g = 5, B2 = o.t ? 46 : P, C = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2]], W = (w - 2 * P - 2 * g) / 3, H = (h - P - B2 - 2 * g) / 3; [...e.querySelectorAll('.fxr-s')].forEach((x, i) => { const [a, b] = C[i]; x.style.cssText = `left:${P + a * (W + g)}px;top:${P + b * (H + g)}px;width:${i === 6 ? w - 2 * P : W}px;height:${H}px;visibility:${x.style.visibility}`; }); },
    run(e) { const X = [...e.querySelectorAll('.fxr-s')], f = (x) => { const b = x.detail.beat; if (b.img != null) X.forEach((y, i) => y.classList.toggle('on', i === b.img)); }; return { on() { X.forEach((x) => { x.style.visibility = 'visible'; }); X[0].classList.add('on'); bus.addEventListener(ev, f); }, off() { bus.removeEventListener(ev, f); X.forEach((x) => { x.style.visibility = ''; }); } }; } });
  /* the beats, each as long as it lasts */
  const NM = { ccurtain: 'Color wipe', ccurtainV: 'Color drop', flash: 'Color blink', pinch: 'Lens pinch', wordBuild: 'Word build', wordOut: 'Word out', wordSlide: 'Word slide' }, nm = (f) => NM[f] || f[0].toUpperCase() + f.slice(1);
  const beats = (ev, seq, o = {}) => dom(`<div class="fxr-n">${nm(seq[0].fx)}</div><div class="fxr-t" style="--on:${o.lit || RED}">${seq.map((b, i) => `<i class="${i ? '' : 'on'}" style="flex:${b.ms} 1 0"></i>`).join('')}</div>`, { bg: '#fff', ...o,
    size(e, w, h) { const u = 40; e.querySelector('.fxr-n').style.cssText = `bottom:16px`; e.querySelector('.fxr-t').style.cssText += `;top:16px;height:${h - 16 - 24 - u}px`; },
    run(e) { const X = [...e.querySelectorAll('.fxr-t i')], n = e.querySelector('.fxr-n'), f = (x) => { n.textContent = nm(x.detail.beat.fx); X.forEach((y, i) => y.classList.toggle('on', i === x.detail.index)); }; return { on() { bus.addEventListener(ev, f); }, off() { bus.removeEventListener(ev, f); } }; } });
  /* the reel's seven photographs come in and its five colours come out of them */
  const pull = (o = {}) => dom(PIC.map((p) => `<div class="fxr-p"><img src="${p}" alt=""></div>`).join('') + COL.map((c, i) => `<div class="fxr-p c" style="background:${c}"><span style="color:${FG[i]};text-shadow:none">${c}</span></div>`).join(''), { bg: '#fff', ...o,
    size(e, w, h) { const X = [...e.querySelectorAll('.fxr-p')], y = h * .62; X.forEach((x, i) => { const n = i < 7 ? 7 : 5, k = i < 7 ? i : i - 7; x.style.cssText += `;left:${k * w / n}px;width:${w / n + .5}px;top:${i < 7 ? 0 : y}px;height:${(i < 7 ? y : h - y) + .5}px`; }); },
    run(e) { const X = [...e.querySelectorAll('.fxr-p')]; let A = []; return { on() { X.forEach((x) => { x.style.visibility = 'visible'; }); if (still()) return; A = X.map((x, i) => x.animate([{ clipPath: i < 7 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 640, delay: i < 7 ? 80 + i * 90 : 1000 + (i - 7) * 110, easing: 'cubic-bezier(.7,0,.15,1)', fill: 'backwards' })); }, off() { A.forEach((a) => a.cancel()); X.forEach((x) => { x.style.visibility = ''; }); } }; } });
  /* the seven photographs at the size of their files, and the component at the size of its own */
  const KB = [838, 722, 789, 939, 1831, 852, 1828], ROW = [[6, 4, 3], [0, 1, 2, 5]];
  const weigh = (o = {}) => dom(PIC.map((p, i) => `<div class="fxr-p r"><img src="${p}" alt=""><span>${KB[i]} KB</span></div>`).join('') + '<div class="fxr-p me"><span>4.8 KB, the whole component</span></div>', { bg: '#fff', ...o,
    size(e, w, h) { const X = [...e.querySelectorAll('.fxr-p')], T = KB.reduce((a, b) => a + b, 0), F = 40, p = 10, g = 8, H = h - F - p, B = w - 2 * p; let y = p; ROW.forEach((r) => { const S = r.reduce((n, i) => n + KB[i], 0), hh = H * S / T; let x = 0; r.forEach((i) => { const ww = B * KB[i] / S; X[i].style.cssText = `left:${p + x}px;top:${y}px;width:${ww - (x + ww < B - 1 ? g : 0)}px;height:${hh - g}px;visibility:${X[i].style.visibility}`; x += ww; }); y += hh; }); const z = Math.sqrt(w * H * 4.8 / T), m = X[7]; m.style.cssText = `left:${w - 16 - z}px;top:${H + p + (F - z) / 2 - 4}px;width:${z}px;height:${z}px;visibility:${m.style.visibility}`; },
    run(e) { const X = [...e.querySelectorAll('.fxr-p')]; let A = []; return { on() { X.forEach((x) => { x.style.visibility = 'visible'; }); if (still()) return; A = X.map((x, i) => x.animate([{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: i === 7 ? 1100 : 60 + i * 90, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' })); }, off() { A.forEach((a) => a.cancel()); X.forEach((x) => { x.style.visibility = ''; }); } }; } });
  const SRC = '<script src="sizzle-reel.js"></script>\n\n<sizzle-reel\n  images="a.jpg, b.jpg, c.jpg"\n  colors="#0AA7CA, #181B17"\n  headline="Faux Reel"\n  speed="1">\n</sizzle-reel>', TK = SRC.match(/"[^"]*"|[^\s"]+|\s+/g).map((x) => { const t = x.replace(/&/g, '&amp;').replace(/</g, '&lt;'); return `<span>${x[0] === '"' ? `<em>${t}</em>` : t}</span>`; }).join('');
  const code = (o = {}) => dom(`<pre class="fxr-code">${TK}</pre>`, { bg: '#14181A', fg: '#F3F1EC', ...o, size(e) { e.querySelector('.fxr-code').style.top = o.top || '18px'; }, run(e) { const X = [...e.querySelectorAll('.fxr-code span')]; let t = 0, n = 0; const go = () => { X[n++].classList.add('on'); if (n < X.length) t = setTimeout(go, 34); }; return { on() { clearTimeout(t); n = 0; X.forEach((x) => { x.style.visibility = 'visible'; x.classList.toggle('on', still()); }); if (!still()) t = setTimeout(go, 500); }, off() { clearTimeout(t); X.forEach((x) => { x.style.visibility = ''; }); } }; } });
  const RUN = [im(0, 'shutter', 760), { fx: 'word', text: 'No', color: COL[2], ms: 420 }, im(4, 'pinch', 640, COL[0]), im(1, 'slat', 820), { fx: 'word', text: 'video', color: COL[0], ms: 420 }, im(3, 'burn', 760), im(6, 'curtain', 760), { fx: 'wordBuild', text: 'Just stills', color: COL[1], ms: 1150 }, { fx: 'wordOut', text: 'Just stills', color: COL[1], ms: 620 }, im(5, 'shutter', 760), im(2, 'flash', 560, COL[0])];
  return {
    name: 'Faux Reel', sub: 'Product, motion design and engineering', black: '#14181A', dot: '#6CC9DE', cream: '#F5EAE7', front: 'a', wipe: ['down', 'left'],
    names: { beat: 'The timing', cuts: 'The cuts', photos: 'The images', code: 'The code' }, short: { cuts: 'The cuts', photos: 'The images' },
    open: { word: 'Faux', pic: reel({ seq: OPEN, bus: 'os' }), bg: '#fff', wc: '#181B17', ink: 'none', max: .74 },
    story: [
      ['os', 'Faux Reel', 'I made Faux Reel to get a sizzle reel out of still photos,', 'with nothing to shoot, edit or host.', ''],
      ['beat', 'The timing', 'I built it with Claude Code', 'and stayed on the timing until it felt edited by hand.', [PIC[4], .4, .4]],
      ['cuts', 'The cuts', 'The cuts include wipes and blinks,', 'a film burn and a lens pinch.', [PIC[0], .5, .5]],
      ['photos', 'The images', 'Load your own images', 'and it cuts a new reel around them, colors included.', [PIC[3], .5, .6]],
      ['code', 'The code', 'The code weighs 4.8KB,', 'less than any one photo it plays.', [PIC[6], .5, .5]],
    ],
    copy: [['', 'A sizzle reel usually means a shoot, an edit and a video file to host.', 'I wanted one that runs on photos a team already has.'], ['beat', 'I built it in a day with Claude Code,', 'and most of the day went to timing.'], ['photos', 'Anyone can load their own photos', 'and get a reel back in their own colors.'], ['code', 'It drops into any website,', 'and new work can go up the day the photos are ready.']],
    notes: [['It dawned on me one night', 'that a sizzle reel could just be code.'], ['It’s open source,', 'and free to take from <a href="https://github.com/reckon-house/faux-reel" target="_blank" rel="noopener" style="color:inherit">GitHub</a>.']],
    scenes: { beat: reel({ seq: RUN, bus: 'beat', ink: 'none' }), cuts: all(4, 3, { pick: [0, 3, 8, 1, 7, 2, 11], cells: [[0, 0, 2, 2], [2, 0, 2, 1], [2, 1, 1, 1], [3, 1, 1, 1], [0, 2, 1, 1], [1, 2, 1, 1], [2, 2, 2, 1]], ink: 'none' }), photos: pull({ ink: 'none' }), code: weigh({ ink: 'none' }) },
    face: { os: sheet('os', { t: ['Seven stills', ''] }), beat: beats('beat', RUN), cuts: reel({ seq: SHOW, speed: 1.3 }), photos: sw(COL.map((c, i) => ({ c, fg: FG[i], n: '' })), { ax: 'y', big: 3, ms: 1000 }), code: code() },
    tiles: { beat: [PIC[4], .5, .45, 1.2, { ar: 1700 / 1022 }], cuts: [PIC[0], .5, .5, 1, { ar: 1 }], photos: [PIC[3], .5, .6, 1.3, { ar: 1700 / 1178 }], code: [PIC[6], .5, .5, 1.6, { ar: 1 }] }, quiet: false,
    pages: ({ at, say, fact, next, end, line }) => ({
      beat: { main: 'a', cells: {
        a: at([0, 12, 0, 2], reel({ seq: RUN, bus: 'pb' })), s: say([0, 7, 2, 1], ...line('beat')), b: at([7, 5, 2, 1], beats('pb', RUN)),
        f1: fact([0, 5, 3, 1], 'Each photo gets a beat', 'before the next one takes over.'), f2: fact([5, 4, 3, 1], 'The titles cut in hard,', 'right on the beat.'), next: next([9, 3, 3, 1], 'cuts') } },
      cuts: { main: 'a', cells: {
        a: at([0, 12, 0, 2], all(5, 3)), s: say([0, 12, 2, 1], ...line('cuts'), ['#0A7F9A', '#EAF7FB']),
        f1: fact([0, 5, 3, 1], 'The reel on this page is running live,', 'on photos from my own projects.'), f2: fact([5, 4, 3, 1], 'A few of the cuts are only for titles,', 'which get as much movement as the photos.'), next: next([9, 3, 3, 1], 'photos') } },
      photos: { main: 'a', cells: {
        a: at([0, 8, 0, 3], demo('/lab/study-bento/reel-lab.html', 600, { use: 1, title: 'The Faux Reel lab, where you can load your own images' })), b: at([8, 4, 2, 1], sw(COL.map((c, i) => ({ c, fg: FG[i], n: c })), { ax: 'y', big: 2.6, ms: 1100 })), s: say([8, 4, 0, 2], ...line('photos'), 'sb-k'),
        f1: fact([0, 5, 3, 1], 'Try it right here.', 'Your images never leave your computer.'), f2: fact([5, 4, 3, 1], 'Click any cut', 'to play it on its own.'), next: next([9, 3, 3, 1], 'code') } },
      code: { main: 'a', cells: {
        a: at([0, 8, 0, 2], weigh()), b: at([8, 4, 0, 2], code({ top: '64px' })), s: say([0, 12, 2, 1], 'The code', 'Paste these few lines into a website', 'and you have a sizzle reel.'),
        f1: fact([0, 4, 3, 1], 'It also exports a GIF or an MP4,', 'for the places that insist on a file.'), f2: fact([4, 4, 3, 1], 'The photos are the heavy part,', 'and you were loading those anyway.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { beat: ['#0A7F9A'], cuts: ['#14181A', '#F3F1EC', '#0A7F9A'], photos: ['#776549'], code: ['#F5EAE7', '#1C1E1B', '#776549'] },
    keys: { beat: ['Apps', 'Systems'], cuts: ['Apps'], photos: ['Apps', 'Product Design'], code: ['Systems'] },
    of: [[/kb|component|github|code|react|gzip/, 'code'], [/your|palette|color|upload/, 'photos'], [/transition|wipe|blink|pinch|burn/, 'cuts'], [/beat|timing|cut|title/, 'beat']],
  };
});

/* Sally design system. The point: the frame holds and the content changes, so AI can fill it. One brief in five shapes, three weeks of the
   homepage landing on the same footer, a hundred banners off one template. */
KX.study('sally-design-system', ({ cam, ph, tall, wall, on, flip, set, reel, sw, demo, dom, loop, still }) => {
  const R = '#E11324', I = '#1C1413', P = '#F4F3F1', V = '#442861', T = '#0E4043', SH = [['sq', 380], ['v45', 308], ['v916', 220], ['h169', 704], ['h31', 1188]], src = (n) => KXU('sally-design-system/' + n);
  const NAME = ['A seasonal campaign', 'A category drive', 'A sale', 'A cause', 'A loyalty push', 'A project', 'A new drop'];
  /* one brief in every shape, then the next brief in the same shapes. rows: which shapes share a row */
  const brief = (rows, o = {}) => dom(rows.flat().map((k) => `<div class="kx-wl" data-k="${k}"></div>`).join(''), { bg: P, fg: I, ...o,
    size(e, w, h) { const X = [...e.querySelectorAll('.kx-wl')], p = o.p == null ? 16 : o.p, g = o.gap || 8, F = o.t ? 50 : p; let y = p, n = 0; const hs = rows.map((r) => (w - 2 * p - g * (r.length - 1)) / (r.reduce((a, k) => a + SH[k][1], 0) / 396)), tot = hs.reduce((a, b) => a + b, 0) + g * (rows.length - 1), z = Math.min(1, (h - p - F) / tot); if (!o.top) y = p + Math.max(0, (h - p - F - tot * z) / 2); rows.forEach((r, i) => { const H = hs[i] * z; let x = p + (w - 2 * p) * (1 - z) / 2; r.forEach((k) => { const W = H * SH[k][1] / 396; X[n++].style.cssText = `left:${x}px;top:${y}px;width:${W}px;height:${H}px;border-radius:${Math.min(12, H * .07)}px;visibility:${X[n - 1].style.visibility}`; x += W + g * z; }); y += H + g; }); },
    run(e) { const X = [...e.querySelectorAll('.kx-wl')], t = e.querySelector('.sb-ft'), put = (x, k) => { const i = document.createElement('img'); i.src = src(`b${k + 1}-${SH[x.dataset.k][0]}`); i.alt = ''; i.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover'; x.appendChild(i); return i; }; let k = o.at || 0; X.forEach((x) => put(x, k)); if (t && o.nm) t.textContent = NAME[k];
      return loop(o.ms || 2100, (n) => { if (!n) { X.forEach((x) => { x.style.visibility = 'visible'; }); return; } k = (k + 1) % 7; X.forEach((x, j) => { const old = [...x.children], i = put(x, k); const go = () => i.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: still() ? 0 : 640, delay: j * 90, easing: 'cubic-bezier(.62,0,.12,1)', fill: 'backwards' }).finished.then(() => old.forEach((q) => q.remove()), () => old.forEach((q) => q.remove())); (i.decode ? i.decode().then(go, go) : go()); }); if (t && o.nm) t.textContent = NAME[k]; }); } });
  /* the homepage, one version at a time: it slides up to two more stops, then the next version comes in from the right. stops are in page widths, a minus sets that point on the card's foot. n: stops to use */
  const WK = [['wk-look', 2.3, [0, .5, -1.81]], ['wk-color', 3.4, [0, 1.66, 2.12]], ['wk-sale', 2.95, [0, .69, 1.64]]];
  const weeks = (o = {}) => dom(WK.map(([n]) => `<div class="kx-bx"><div class="kx-mv"><img src="${src(n)}" alt=""></div></div>`).join(''), { bg: '#fff', ...o,
    size(e, w, h) { [...e.querySelectorAll('.kx-bx')].forEach((x, i) => { const m = x.firstElementChild, [, k, S] = WK[i]; x.style.cssText = `inset:0;background:#fff;visibility:${x.style.visibility};transform:${x.style.transform || `translateX(${i ? 100 : 0}%)`}`; m.style.width = w + 'px'; m.style.height = w * k + 'px'; m._s = S.map((s) => -Math.round(Math.max(0, Math.min(s < 0 ? -s * w - h : s * w, w * k - h)))); m.style.transform = `translateY(${m._s[m._n || 0]}px)`; }); },
    run(e) { const X = [...e.querySelectorAll('.kx-bx')], M = X.map((x) => x.firstElementChild), go = (x, f, t, d) => { x.style.transform = t; if (d) x.animate([{ transform: f }, { transform: t }], { duration: d, easing: 'cubic-bezier(.62,0,.12,1)' }); };
      return loop(o.ms || 2000, (i) => { const N = o.n || 3, k = still() ? 0 : i % (3 * N), p = Math.floor(k / N), s = k % N, m = M[p], y = (n) => `translateY(${m._s[n]}px)`; X.forEach((x) => { x.style.visibility = 'visible'; }); m._n = s;
        if (s) return go(m, y(s - 1), y(s), 900);
        const q = (p + 2) % 3; m.style.transform = y(0); X.forEach((x, j) => { if (j !== p && !(i && j === q)) x.style.transform = 'translateX(100%)'; }); go(X[p], 'translateX(100%)', 'translateX(0%)', i ? 760 : 0); if (i) go(X[q], 'translateX(0%)', 'translateX(-100%)', 760); }); } });
  /* his shade code: a level, a tone, and the code they make. the swatches are the ones on the Colorfest page */
  const LV = ['#1a1411', '#2b1d16', '#3d2a1c', '#5a3a22', '#6e4828', '#8a5e34', '#a87c4a', '#c6a06a', '#ddc394', '#ece0bf'], TN = { A: ['ash', '#b9aa8d'], N: ['neutral', '#c2a173'], G: ['gold', '#cfa45e'], C: ['copper', '#c07a45'], R: ['red', '#a8503c'] }, rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const tone = (l, t) => { const b = rgb(LV[l - 1]), z = rgb(LV[7]), r = rgb(TN[t][1]); return `rgb(${b.map((v, i) => Math.min(255, Math.round(v * r[i] / z[i]))).join(',')})`; }, PICK = [[7, 'G'], [8, 'A'], [5, 'R'], [6, 'C'], [2, 'N'], [8, 'C']];
  const code = (o = {}) => dom(`<div class="sxd-c">7G</div><div class="sxd-r">${LV.map((c) => `<i style="background:${c}"></i>`).join('')}</div>`, { bg: P, fg: I, t: ['Level 7', 'gold'], ...o,
    size(e, w, h) { const c = e.querySelector('.sxd-c'), r = e.querySelector('.sxd-r'), H = Math.max(24, h * .15), z = Math.min((h - H - 90) / .78, w * .43); c.style.fontSize = z + 'px'; c.style.top = 20 + 'px'; r.style.height = H + 'px'; r.style.bottom = '52px'; },
    run(e) { const c = e.querySelector('.sxd-c'), X = [...e.querySelectorAll('.sxd-r i')], t = e.querySelector('.sb-ft'); return loop(1500, (i) => { const [l, n] = PICK[still() ? 0 : i % PICK.length]; c.textContent = l + n; c.style.color = tone(l, n); X.forEach((x, j) => x.classList.toggle('on', j === l - 1)); if (t) t.innerHTML = `Level ${l}<em>${TN[n][0]}</em>`; }); } });
  /* the colorist's chat over the model: the photograph holds still while the answer comes in */
  const chat = () => dom(['mia1', 'mia'].map((n) => `<img class="sxd-m" src="${src(n)}" alt="">`).join(''), { bg: '#E9D5C8',
    run(e) { const X = [...e.querySelectorAll('.sxd-m')], L = loop(2600, (i) => X[1].classList.toggle('on', still() || i % 2 === 1)); return { on() { X.forEach((x) => { x.style.visibility = 'visible'; }); L.on(); }, off() { L.off(); X.forEach((x) => { x.style.visibility = ''; }); } }; } });
  /* the typeface, a weight at a time */
  const WT = [[300, 'Light'], [500, 'Medium'], [700, 'Bold'], [900, 'Black']];
  const aa = (o = {}) => dom('<div class="sxd-a">Aa</div>', { bg: P, fg: I, t: ['Satoshi', 'Bold'], ...o, size(e, w, h) { const a = e.querySelector('.sxd-a'), z = Math.min((h - 70) / .74, (w - 30) / 1.25); a.style.fontSize = z + 'px'; a.style.left = 14 - z * .03 + 'px'; a.style.bottom = '58px'; }, run(e) { const a = e.querySelector('.sxd-a'), t = e.querySelector('.sb-ft'); return loop(1300, (i) => { const [w, n] = WT[still() ? 2 : i % 4]; a.style.fontWeight = w; if (t) t.innerHTML = `Satoshi<em>${n}</em>`; }); } });
  /* banners off one template, as many as fit */
  const stamp = (c, o = {}) => dom('<div class="kx-fd"></div>', { bg: '#fff', ...o,
    size(e, w, h) { const f = e.querySelector('.kx-fd'), g = 4, W = (w - g * (c + 1)) / c, H = W / 3, r = Math.ceil(h / (H + g)) + 1; f.innerHTML = Array.from({ length: c * r }, (_, i) => `<i style="left:${g + i % c * (W + g)}px;top:${g + Math.floor(i / c) * (H + g) - 6}px;width:${W}px;height:${H}px;border-radius:5px;background-size:cover"></i>`).join(''); f._s = (k) => [...f.children].forEach((x, i) => { const x0 = i % c, y = Math.floor(i / c); x.style.backgroundImage = `url(${src(`b${((x0 * 3 + y * 2 + k * 3) % 7 + 7) % 7 + 1}-h31`)})`; x.animate && f._up && x.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: still() ? 0 : 420, delay: (x0 + y) * 45, easing: 'cubic-bezier(.62,0,.12,1)', fill: 'backwards' }); }); f._s(f._k || 0); },
    run(e) { const f = e.querySelector('.kx-fd'); return loop(o.ms || 2600, (i) => { f._k = i; f._up = i > 0 || !o.calm; f._s(i); }); } });
  const mail = (n, a, b) => set([[n, { x: 0, y: 0, w: 1, ar: 780 / 1170 }]], { bg: P, fg: I, t: [a, b], in: false });
  return {
    name: 'Sally design system', sub: 'Creative strategy, design system', red: '#D01B33', black: I, dot: R, cream: P, front: 'f', wipe: ['up', 'left'],
    names: { ideas: 'Three ideas', frame: 'One homepage', lap: 'The Lookbook', mail: 'The emails', kit: 'The system', ai: 'One request' }, short: { frame: 'Homepage', ai: 'One request' }, host: { lap: 'frame' },
    open: { word: 'System', pic: ph('phone-pride', .5, .5, 1, { flat: 1 }), bg: P, wc: R, ink: 'none', f: 'KXSatoshi', wt: 700, ls: '-.05em' },
    story: [
      ['os', 'Sally design system', 'I set the creative strategy for Sally Beauty’s emails and homepage', 'and built the design system that people and AI both work from.', ''],
      ['ideas', 'Three ideas', 'The strategy leads with what competitors can’t easily copy,', 'which is color expertise, education and a store for people who color their own hair.', ['kitp', .5, .3]],
      ['frame', 'One homepage', 'The homepage can look completely different from week to week,', 'and customers still know whose it is.', ['t-color', .3, .5]],
      ['mail', 'The emails', 'One email reads like a beauty magazine and the next is a sale.', 'Both are built from one set of blocks.', ['sale', .4, .35]],
      ['kit', 'The system', 'Every email, homepage and banner runs on one set of type, color and blocks,', 'and a change to it reaches all of them.', ['b4-sq', .5, .4]],
      ['ai', 'One request', 'An email or a homepage that took weeks now takes minutes.', 'The team sends a request, and AI fills in the template.', ['fig', .2, .3]],
    ],
    copy: [['', 'An email or a homepage at Sally Beauty used to take weeks.', 'I set a new creative strategy for both, then built the system behind it.'], ['ideas', 'The strategy leads with color expertise and education,', 'which competitors can’t easily copy.'], ['frame', 'Type, color and a set of blocks hold the brand together', 'while the look changes every week.'], ['ai', 'One request brings back a finished piece in minutes,', 'with the photography, the copy and the products filled in by AI.']],
    notes: [['The system covers every digital template', 'the team sends or publishes.'], ['The type and color stay the same,', 'and the design holds however much the team makes.']],
    scenes: { ideas: sw([{ p: ['kitp', .5, .3], n: 'Do it yourself', s: 'Projects' }, { p: ['gloss', .5, .8, 1.35], n: 'Color expertise', s: '8,000+ shades' }, { p: ['mia', .8, .4, 1], n: 'Education', s: 'A licensed colorist' }], { big: 2, ms: 2000, ink: 'none' }), frame: weeks({ ink: 'none', n: 1, ms: 1500 }), mail: reel(['gloss', 'sale', 'vol', 'candy', 'newin'], { bg: '#E4DFDA', ar: 780 / 1170, ms: 1400, gap: 10, ink: 'none' }), kit: stamp(5, { ink: 'none' }), ai: demo('/lab/sally-demos/figma-build.html?framed=1', 1100, { poster: 'fig0', bg: '#2B2828', ink: 'none', title: 'A plugin building four emails from requests' }) },
    face: { os: aa(), ideas: code(), frame: set([[ph('m10', .5, 0, 1), { cx: .28, y: .12, w: .4, ar: 780 / 1688, ph: 1 }], [ph('m6', .5, 0, 1), { cx: .73, y: .24, w: .4, ar: 780 / 1688, ph: 1 }]], { bg: '#D9C8BE' }), mail: ph('sale', .5, .4, 1.05), kit: sw([{ c: R, n: 'Sally Scarlet' }, { c: I, n: 'Ink' }, { c: '#fff', fg: I, n: 'Paper' }, { c: V, n: 'Electric Violet' }, { c: T, n: 'Deep Sea Teal' }], { big: 3.4, ms: 1200 }), ai: brief([[0, 1, 2, 3], [4]], { ms: 1900, p: 14, gap: 6 }) },
    tiles: { ideas: ['kitp', .5, .3, 1.2], frame: ['t-color', .75, .5, 1.3], mail: ['vol', .5, .3, 1.05], kit: ['b4-h31', .84, .5, 1], ai: ['fig', .28, .3, 1.3] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      ideas: { main: 'a', cells: {
        a: at([0, 8, 0, 2], chat()), b: at([8, 4, 0, 1], code()), c: at([8, 4, 1, 1], tall('kit', [0, .57, 1], { bg: P, hold: 1500 })), s: say([0, 12, 2, 1], ...line('ideas'), [R, '#FFFFFF']),
        f1: fact([0, 5, 3, 1], 'Going platinum takes six steps,', 'and the store sells everything for it as one kit.'), f2: fact([5, 4, 3, 1], 'Picking the shade is the hard part,', 'and a licensed colorist will help for free.'), next: next([9, 3, 3, 1], 'frame') } },
      frame: { main: 'a', cells: {
        a: at([0, 12, 0, 2], weeks()), s: say([0, 7, 2, 1], ...line('frame')), b: at([7, 5, 2, 1], wall([['t-look', 'The Lookbook'], ['t-color', 'Colorfest'], ['t-sale', 'A sale']].map(([n, t]) => on(n, { bg: P, fg: I, pad: .05, t })), { cols: 3, rows: 1, gap: 0, ms: 9e5, bg: P })),
        f1: fact([0, 5, 3, 1], 'The Lookbook opens on a wall of shades.', 'Colorfest bills its brands like a festival lineup.'), f2: fact([5, 4, 3, 1], 'When there’s a sale,', 'the whole top of the page goes red.'), next: next([9, 3, 3, 1], 'lap') } },
      lap: full('lap', 'The Lookbook homepage on a laptop sitting on a wooden stool', [[.5, .5, 2700]], 'mail'),
      mail: { main: 'a', cells: {
        a: at([0, 4, 0, 2], mail('gloss', 'The Gloss', 'A magazine in the inbox')), b: at([4, 4, 0, 2], mail('vol', 'Summer vivids', 'A drop sold in big type')), c: at([8, 4, 0, 2], mail('sale', 'The Sale', 'Loud on purpose')), s: say([0, 12, 2, 1], ...line('mail')),
        f1: fact([0, 5, 3, 1], 'The Gloss has a masthead, pull quotes', 'and products worked into the story.'), f2: fact([5, 4, 3, 1], 'The sale email opens on the number', 'and gets out of the way.'), next: next([9, 3, 3, 1], 'kit') } },
      
      kit: { main: 'a', cells: {
        a: at([0, 12, 0, 2], brief([[0, 1, 2, 3], [4]], { bg: '#fff' })), b: at([8, 4, 2, 1], aa()), s: say([0, 8, 2, 1], ...line('kit')),
        f1: fact([0, 5, 3, 1], 'We changed the typeface partway through', 'and no layout moved.'), f2: fact([5, 4, 3, 1], 'An accessibility review asked for darker text.', 'It was one change, made once.'), next: next([9, 3, 3, 1], 'ai') } },
      ai: { main: 'a', cells: {
        a: at([0, 12, 0, 2], demo('/lab/sally-demos/figma-build.html?framed=1', 1100, { poster: 'fig0', bg: '#2B2828', title: 'A plugin building four emails from requests' })), s: say([0, 7, 2, 1], 'One request', 'I set the strategy and built the system,', 'and the team runs its own emails and homepages on it.', 'sb-k'), b: at([7, 5, 2, 1], stamp(3)),
        f1: fact([0, 4, 3, 1], 'In Figma, a plugin places the photography', 'and writes in the copy.'), f2: fact([4, 4, 3, 1], 'Banners come out a hundred at a time', 'from one template.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { ideas: [R], frame: [V], lap: ['#B08A5E', '#1D1208', '#442861'], mail: [R], hand: ['#C98A3C', '#1D1208', '#8A5218'], kit: [T], ai: [I, '#FFFFFF', R] },
    keys: { ideas: ['Digital', 'Systems'], frame: ['Digital', 'Web Design'], mail: ['Email Design', 'Digital'], kit: ['Systems', 'Design Systems'], ai: ['Systems'], lap: ['Digital'], hand: ['Digital'] },
    of: [[/request|ai |plugin|channel|minutes/, 'ai'], [/email|gloss|chassis|inbox/, 'mail'], [/homepage|nav|footer|lookbook|colorfest/, 'frame'], [/idea|ulta|sephora|colorist|platinum/, 'ideas'], [/token|type|kit|satoshi|module/, 'kit']],
  };
});
