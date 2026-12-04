/* Dots (round fifteen): the cards in the manner of his "Music" phone poster
   (the third of the new references) with the AI OS bullets: a black page;
   light grey and black cards; displays made of round dots, lit or faint,
   like an LED board; huge type cropped by the edge of a card; round
   coloured bullets; a big arrow beside a big light numeral. Avenir Next
   only, the dot lettering drawn from it. Only the index's own words.

   Alive at rest: the What I Make columns bounce like an equalizer; the
   Figures board re-forms its dots into the next lead figure; the Work card
   takes the next featured study and its dots dance; a column of the Years
   board lights in turn and reads out its year; the Capabilities arrow
   rises and the lit lead walks along; Claude Code runs along a ticker; the
   Worked With grid lights each partner in turn and its spare dots twinkle;
   the About band walks its sections, the lit one set huge and cropped.

   Round sixteen: Transit x Dots borrows these cards and turns on a hint of
   the work (html.hint): the figure board generates its next figure out of
   noise, the next Work picture comes up through a dot screen and sharpens,
   and the About word is typed out behind a caret. */
(function () {
  // the bullets: a colour and the colour written on it; a look that borrows these cards may retone them (--d1..6, --e1..6)
  const BUL = [['#F6CF1D', 1], ['#2BB04B', 2], ['#F26B1D', 3], ['#B7A6F4', 4], ['#F2509E', 5], ['#E9E9E7', 6]].map(([c, n]) => `var(--d${n}, ${c});--bt:var(--e${n}, #0A0A0A)`);
  const ARROW_UP = `<svg class="dt-up" viewBox="0 0 60 80" aria-hidden="true"><path d="M30 4 L56 34 L41 34 L41 78 L19 78 L19 34 L4 34 Z" fill="currentColor"/></svg>`;
  const ARROW = `<svg class="dt-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8.5 6H18v9.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"/></svg>`;
  const two = (s) => { const i = s.indexOf(' '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1)]; };
  const pad = (n) => String(n).padStart(2, '0');
  const dpr = () => Math.min(2, window.devicePixelRatio || 1);
  const css = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();
  const ready = (fn) => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(() => requestAnimationFrame(fn)));

  // a line of text as lit cells on a cols x rows board, set in Avenir Next
  function cells(text, cols, rows, o = {}) {
    // a page that swaps in its own lettering (figs.js: sharper dots, the Bodoni script, 3 Dec 2026) draws every board here too
    if (window.LOOKS && LOOKS.dotkit && LOOKS.dotkit.cells && LOOKS.dotkit.cells !== cells) return LOOKS.dotkit.cells(text, cols, rows, o);
    const c = document.createElement('canvas'); c.width = Math.max(cols, 4); c.height = rows;
    const x = c.getContext('2d');
    let fs = o.fs || rows * 0.98;
    const font = () => `${o.w || 700} ${fs.toFixed(2)}px "Avenir Next", sans-serif`;
    x.font = font();
    let m = x.measureText(text);
    if (o.fit && m.width > cols - 1) { fs *= (cols - 1) / m.width; x.font = font(); m = x.measureText(text); }
    const asc = m.actualBoundingBoxAscent, h = asc + m.actualBoundingBoxDescent;
    const left = o.left != null ? o.left : Math.round((cols - m.width) / 2);
    x.fillStyle = '#000'; x.fillText(text, left, Math.round((rows - h) / 2 + asc));
    const d = x.getImageData(0, 0, c.width, rows).data, on = new Uint8Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) on[j * cols + i] = d[(j * c.width + i) * 4 + 3] > (o.th || 120) ? 1 : 0;
    return { on, w: Math.ceil(m.width) };
  }
  // draw a board: lit cells in one colour, the rest faint
  function paint(cv, cols, rows, p, on, lit, faint) {
    if (window.LOOKS && LOOKS.dotkit && LOOKS.dotkit.paint && LOOKS.dotkit.paint !== paint) return LOOKS.dotkit.paint(cv, cols, rows, p, on, lit, faint); // figs.js: the bulbs
    const r = dpr(), W = cols * p, Hh = rows * p;
    if (cv.width !== Math.round(W * r)) { cv.width = Math.round(W * r); cv.height = Math.round(Hh * r); cv.style.width = W + 'px'; cv.style.height = Hh + 'px'; }
    const x = cv.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, W, Hh);
    const rad = p * 0.36;
    [[0, faint], [1, lit]].forEach(([v, col]) => {
      if (!col) return;
      x.beginPath();
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if ((on[j * cols + i] ? 1 : 0) === v) { const cx = (i + 0.5) * p, cy = (j + 0.5) * p; x.moveTo(cx + rad, cy); x.arc(cx, cy, rad, 0, Math.PI * 2); }
      x.fillStyle = col; x.fill();
    });
  }

  // Claude Code (or any word) running along a dot ticker
  function ticker(t, tk, cv, word, P) {
    const rows = Math.floor(tk.clientHeight / P); if (!rows) return;
    const probe = cells(word, 400, rows, { w: 700, left: 0, fs: rows * 1.12, th: 96 }), gap = 12, sc = probe.w + gap;
    const cols = sc * 2, on = new Uint8Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < sc; i++) { const v = i < 400 ? probe.on[j * 400 + i] : 0; on[j * cols + i] = v; on[j * cols + i + sc] = v; }
    paint(cv, cols, rows, P, on, css(t, '--on'), null);
    cv.style.animation = `dt-tick ${(sc * 0.09).toFixed(2)}s steps(${sc}) infinite`;
    cv.style.setProperty('--sw', -(sc * P) + 'px');
  }
  const hint = () => document.documentElement.classList.contains('hint');
  LOOKS.dotkit = { cells, paint, ready, css, ticker, hint };

  LOOKS.add('dots', {
    name: 'Dots',
    faces: {
      /* What I Make: an equalizer, a column of dots for each line, as tall as its count */
      lines: {
        html: (H) => `<div class="dt-lines"><div class="dt-eq" aria-hidden="true">${H.T.lines.map((e, i) => `<i class="dt-col" style="--k:${e.count};--d:${i}"><b></b></i>`).join('')}</div>
          <div class="dt-ln">${H.T.lines.map((e) => `<span>${H.en(e, 'w', H.esc(e.label) + H.sup(e.count))}</span>`).join('')}</div></div>`,
      },
      /* Figures: the lead figure on a dot board that re-forms into the next */
      figures: {
        html: (H) => `<div class="dt-fig"><div class="dt-bd" aria-hidden="true"><canvas class="dt-cv"></canvas><i class="dt-scan"></i></div>
          <div class="dt-cap"><span class="dt-fv">${H.T.figureLeads.map((e, i) => H.en(e, 'stk-i fv' + (i ? '' : ' on'), `<b>${H.esc(two(e.label)[0])}</b> <em>${H.esc(two(e.label)[1])}</em>`)).join('')}</span>
          <span class="dt-ix" aria-hidden="true"><b>01</b>/${pad(H.T.figureLeads.length)}</span></div></div>`,
        live(k) {
          const t = k.t, cv = k.q('.dt-cv'), bd = k.q('.dt-bd'), v = k.qa('.fv'), ix = k.q('.dt-ix b');
          const words = k.H.T.figureLeads.map((e) => two(e.label)[0]);
          const P = 3; let cols = 0, rows = 0, cur = null, i = 0, raf = 0; // one dot size on every board (3 Dec 2026)
          const board = (w) => cells(w, cols, rows, { fit: true, w: 700 }).on;
          const draw = (on) => paint(cv, cols, rows, P, on, css(t, '--fg'), css(t, '--faint'));
          const size = () => { cols = Math.floor(bd.clientWidth / P); rows = Math.floor(bd.clientHeight / P); if (!cols || !rows) { cols = 0; return; } cur = board(words[i]); draw(cur); };
          ready(size); addEventListener('resize', () => ready(size));
          k.every(4600, () => {
            i = (i + 1) % words.length;
            k.step(v, i, { kf: { opacity: [0, 1] }, out: { opacity: [1, 0] }, opt: { duration: 500, delay: 250, fill: 'backwards' } });
            ix.textContent = pad(i + 1);
            if (!cols) return;
            const from = cur, to = board(words[i]), gen = hint(), D = gen ? 1500 : 950, N = cols * rows, at = new Float32Array(N), now = from.slice();
            // the hint of a model at work: the old figure dissolves into noise and the new one settles out of it, cell by cell
            const sd = new Float32Array(N), nz = new Uint8Array(N); let nf = -1;
            for (let n = 0; n < N; n++) { at[n] = gen ? D * (0.4 + 0.6 * Math.pow(Math.random(), 0.8)) : ((n % cols) / cols) * D * 0.62 + Math.random() * D * 0.3; sd[n] = Math.random(); }
            cancelAnimationFrame(raf); const t0 = performance.now();
            const tick = () => {
              const el = performance.now() - t0;
              if (gen) {
                const f = Math.floor(el / 70); if (f !== nf) { nf = f; for (let n = 0; n < N; n++) nz[n] = Math.random() < 0.38 ? 1 : 0; }
                const rise = Math.min(1, el / (D * 0.32));
                for (let n = 0; n < N; n++) now[n] = el >= at[n] ? to[n] : sd[n] < rise ? nz[n] : from[n];
              } else for (let n = 0; n < N; n++) now[n] = el >= at[n] ? to[n] : from[n];
              draw(now);
              if (el < D) raf = requestAnimationFrame(tick); else { cur = to; draw(cur); }
            };
            raf = requestAnimationFrame(tick);
          });
        },
      },
      /* Work: the poster's phone, a black card with the study, its bullets and a dot meter, over a huge cropped word */
      work: {
        html: (H) => `<div class="dt-work"><span class="dt-huge" aria-hidden="true">Work</span>
          <div class="dt-wl" aria-hidden="true">${H.featured.map((w, i) => `<span class="stk-i${i ? '' : ' on'}"><b>${pad(i + 1)}</b>/${pad(H.featured.length)}</span>`).join('')}</div>
          <div class="dt-ph"><div class="dt-pp">${H.featured.map((w, i) => H.en(w, 'stk-i pic' + (i ? '' : ' on'), `<img alt="" src="${H.esc(H.sm(H.S(w.k).pic))}">`, ` data-n="${H.esc(w.label)}"`)).join('')}</div>
          <div class="dt-wt" aria-hidden="true">${H.featured.map((w, i) => { const s = H.S(w.k); return `<span class="stk-i${i ? '' : ' on'}"><b>${H.esc(s.title)}</b><em>${H.esc(s.kind)}</em>
            <span class="dt-bl"><i class="bu" style="--b:${BUL[i % 3]}">${pad(i + 1)}</i><i class="bu" style="--b:${BUL[(i + 1) % 3]}">${ARROW}</i><i class="bu yr" style="--b:#2A2A2A">${s.year}</i></span></span>`; }).join('')}</div>
          <div class="dt-mx" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--a:${((i * 37) % 7) + 1};--b:${((i * 53) % 5) + 2};--d:${(i * 0.13).toFixed(2)}s"></i>`).join('')}</div></div></div>`,
        live(k) {
          const p = k.qa('.dt-pp .pic'), t = k.qa('.dt-wt .stk-i'), l = k.qa('.dt-wl .stk-i'); let i = 0;
          k.every(5000, () => {
            i = (i + 1) % p.length;
            if (hint()) {
              k.step(p, i, { kf: { opacity: [0, 1] }, opt: { duration: 260, easing: 'linear' } });
              const im = p[i].querySelector('img');
              if (im) im.animate({ filter: ['blur(10px) saturate(0) contrast(1.6)', 'blur(4px) saturate(.4) contrast(1.2)', 'none'] }, { duration: 1300, easing: 'cubic-bezier(.4,0,.2,1)' });
              p[i].animate({ opacity: [1, 1, 0] }, { duration: 1300, easing: 'cubic-bezier(.4,0,.6,1)', pseudoElement: '::after' });
            } else k.step(p, i, { kf: { clipPath: ['inset(100% 0 0 0 round 12px)', 'inset(0 0 0 0 round 12px)'] }, opt: { duration: 760, easing: 'cubic-bezier(.7,0,.2,1)' } });
            k.step(t, i, { kf: { opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, out: { opacity: [1, 0] }, opt: { duration: 520 } });
            k.step(l, i, { kf: { transform: ['translateY(100%)', 'none'] }, out: { transform: ['none', 'translateY(-100%)'] }, opt: { duration: 520, easing: 'cubic-bezier(.7,0,.2,1)' } });
          });
        },
      },
      /* Years: a board of fourteen columns, a dot for each study; one column lights in turn and reads out */
      years: {
        html: (H) => { const Y = [...H.T.years].reverse();
          return `<div class="dt-years"><div class="dt-yr" aria-hidden="true">${Y.map((e, i) => `<span class="stk-i${i === Y.length - 1 ? ' on' : ''}">${e.label}<i class="bu" style="--b:#F6CF1D">${e.count}</i></span>`).join('')}</div>
          <div class="dt-yg">${Y.map((e, i) => H.en(e, 'yc' + (i === Y.length - 1 ? ' cur' : ''), `<i style="--k:${e.count}"></i>`, ` data-n="${e.label}"`)).join('')}</div>
          <div class="dt-ya" aria-hidden="true"><span>${Y[0].label}</span><span>${Y[Y.length - 1].label}</span></div></div>`; },
        live(k) {
          const c = k.qa('.yc'), r = k.qa('.dt-yr .stk-i'); let i = c.length - 1;
          k.every(1500, () => {
            i = (i + 1) % c.length;
            c.forEach((x, j) => x.classList.toggle('cur', j === i));
            k.step(r, i, { kf: { opacity: [0, 1], transform: ['translateY(40%)', 'none'] }, out: { opacity: [1, 0] }, opt: { duration: 420 } });
          });
        },
      },
      /* Capabilities: a big arrow and the count, the five leads on a black card with their counts as bullets */
      capabilities: {
        html: (H) => { const L = H.T.capabilityLeads.list.map((key) => H.X(key));
          return `<div class="dt-caps">${ARROW_UP}<div class="dt-in"><div class="dt-2t">${L.map((e, i) => H.en(e, 'tw' + (i ? '' : ' k'), H.esc(e.label))).join(' ')}</div>
          <div class="dt-cb" aria-hidden="true">${L.map((e, i) => `<i class="bu${i ? '' : ' k'}" style="--b:${BUL[i]}">${e.count}</i>`).join('')}</div>
          <i class="dt-mt" aria-hidden="true"></i></div></div>`; },
        live(k) {
          const w = k.qa('.dt-2t .tw'), b = k.qa('.dt-cb .bu'); let i = 0;
          k.every(2600, () => {
            i = (i + 1) % w.length;
            w.forEach((x, j) => x.classList.toggle('k', j === i));
            b.forEach((x, j) => { x.classList.toggle('k', j === i); if (j === i) x.animate({ transform: ['scale(1)', 'scale(1.22)', 'scale(1)'] }, { duration: 480, easing: 'cubic-bezier(.3,1.6,.5,1)' }); });
          });
        },
      },
      /* Tools: Claude Code running along a dot ticker, the four tools under it with dot meters */
      tools: {
        html: (H) => { const lead = H.X(H.T.toolLeads.cards[0].key);
          return `<div class="dt-tools"><div class="dt-tk" aria-hidden="true"><canvas class="dt-tc"></canvas></div>
          ${H.en(lead, 'tl', H.esc(lead.label) + H.sup(lead.count))}
          <div class="dt-bars">${H.T.toolLeads.bars.map((key) => { const e = H.X(key); return `<div class="dt-b">${H.en(e, 'r')}<i class="dt-m" style="--k:${e.count}" aria-hidden="true"></i></div>`; }).join('')}</div></div>`; },
        live(k) {
          const t = k.t, tk = k.q('.dt-tk'), cv = k.q('.dt-tc'), word = k.H.X(k.H.T.toolLeads.cards[0].key).label;
          const P = 3; // one dot size on every board (3 Dec 2026)
          const size = () => ticker(t, tk, cv, word, P);
          ready(size); addEventListener('resize', () => ready(size));
        },
      },
      /* Worked With: the partners set in a grid of dots, lit one at a time; the spare dots twinkle */
      credits: {
        html: (H) => { const C = H.T.credits, at = new Map(); let n = 0;
          for (let r = 0; r < 5 && n < C.length; r++) for (let c = r % 2; c < 6 && n < C.length; c += 2) at.set(r * 6 + c, n++);
          return `<div class="dt-cred"><div class="dt-cg">${Array.from({ length: 30 }, (_, i) => { const j = at.get(i), e = C[j];
            return j != null ? H.en(e, 'av' + (j ? '' : ' cur'), `<img alt="" src="${H.esc(H.sm(H.S(e.studies[0]).pic))}">`, ` data-n="${H.esc(e.label)}"`) : `<i class="dt-d" style="--d:${((i * 7) % 11) * 0.31}s" aria-hidden="true"></i>`; }).join('')}</div>
          <div class="dt-cn" aria-hidden="true">${C.map((e, i) => `<span class="stk-i${i ? '' : ' on'}">${H.esc(e.label)}</span>`).join('')}</div></div>`; },
        live(k) {
          const a = k.qa('.dt-cg .av'), n = k.qa('.dt-cn .stk-i'); let i = 0;
          k.every(2400, () => { i = (i + 1) % a.length; a.forEach((x, j) => x.classList.toggle('cur', j === i)); k.step(n, i, { kf: { opacity: [0, 1] }, out: { opacity: [1, 0] }, opt: { duration: 380 } }); });
        },
      },
      /* About: the sections walk along the top; the one lit is set huge and cropped by the foot of the band */
      about: {
        html: (H) => `<div class="dt-about"><div class="dt-big" aria-hidden="true">${H.T.about.map((e, i) => `<span class="stk-i${i ? '' : ' on'}">${H.esc(e.label)}</span>`).join('')}</div>
          <div class="dt-ab">${H.T.about.map((e, i) => H.en(e, 'tw' + (i ? '' : ' k'), H.esc(e.label) + H.sup(e.count))).join(' ')}</div>
</div>`,
        live(k) {
          const w = k.qa('.dt-ab .tw'), b = k.qa('.dt-big .stk-i'); let i = 0;
          // each big word as letters in a clip, a caret after it (shown only with the hint on)
          b.forEach((x) => { x.innerHTML = `<span class="dt-tx">${[...x.textContent].map((c) => `<i>${c === ' ' ? '&nbsp;' : k.H.esc(c)}</i>`).join('')}</span><i class="dt-cr"></i>`; });
          const type = (x) => {
            const tx = x.querySelector('.dt-tx'), L = [...tx.children], x0 = tx.getBoundingClientRect().left;
            const at = L.map((c) => c.getBoundingClientRect().right - x0), full = at[at.length - 1];
            const kf = [{ width: '0px' }, ...at.map((r, j) => ({ width: r + 'px', offset: (j + 1) / (at.length + 1) }))].map((f) => Object.assign(f, { easing: 'steps(1, end)' }));
            kf.push({ width: full + 'px' });
            tx.animate(kf, { duration: 70 * (at.length + 1), fill: 'backwards' });
          };
          k.every(3200, () => {
            i = (i + 1) % w.length;
            w.forEach((x, j) => x.classList.toggle('k', j === i));
            if (hint()) { k.step(b, i, { kf: { opacity: [1, 1] }, out: { opacity: [1, 0] }, opt: { duration: 160 } }); type(b[i]); }
            else k.step(b, i, { kf: { transform: ['translateY(60%)', 'none'] }, out: { transform: ['none', 'translateY(-110%)'] }, opt: { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)' } });
          });
        },
      },
    },
  });
})();
