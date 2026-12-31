/* Transit x Dots (14 Nov 2026, round sixteen). His note on round fifteen:
   "i like transit and dots both a ton and wondering what a combo of just
   those two would look like?! i like the large headline in the 'about'
   section. i like the dots in the worked with...i wonder for that one if
   there's one larger circle in the middle and it moves like the apple
   watch ios and rotates through the different projects?" Then: "is there
   a HINT of theme we work in?" (him being a maker and an AI focused
   creative), and "when the cards open ... carry more of the theme inside
   of those and make them even more graphic".

   The cards: Transit's light ground and two-tone type; Dots' boards. What I
   Make is Transit's headline over a dot equalizer with the subway bullets;
   Figures, Work, Capabilities, Tools and About are the Dots cards (Work's
   huge word in Transit red); Years is Transit's red card holding the Dots
   year board; Worked With is a watch face, the partners on a honeycomb of
   dots with the one in the middle large, the face sliding to each partner
   in turn while the ones around it shrink towards the edge.

   The hint (on by default; Hint on the deck, or ?hint=0): of a model at
   work, the figure board generates its next figure out of noise, the next
   Work picture comes up through a dot screen and sharpens, the About word
   is typed out behind a caret; of a maker, the ground is a cutting mat and
   an opened card is laid on it with a rule along its top, and the tools are
   keys. Only the index's own words.

   Round seventeen (15 Nov 2026), his "can we try a less 'pop' palette? ...
   to knobs and dots have a less bright tone ... maybe we drop the textures
   in the background": ?tone=rams (Rams on the deck) takes its colours from
   his Dieter Rams palette cards (DR05, DR06 and the grid of them): knobs in
   brick, burnt orange, slate, tan, olive and bone; off-white and sage cards
   on a sage ground; warm charcoal where the cards were black; cream dots.
   The effects stay; the cutting mat and the grid on opened cards go.
   Then, commenting on the published page, "let's take the new accent
   colors we use on this version but apply to the pop version":
   ?tone=accents keeps pop's ground, white cards and black boards and takes
   the Rams accents (knobs, brick Years and Work, burnt caret and keys).
   The deck has Pop, Accents and Rams.

   Opened, every card is drawn in the same theme (bodies below): bullets,
   dot meters, boards, keys and big type instead of the old lists. */
(function () {
  // the six bullets (knobs): a colour and the colour of what is written on it, set per tone in td.css
  const BUL = [1, 2, 3, 4, 5, 6].map((n) => `var(--b${n});--bt:var(--t${n})`);
  const pad = (n) => String(n).padStart(2, '0');
  const two = (s) => { const i = s.indexOf(' '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1)]; };
  const ARROW = (cls = '') => `<svg class="td-arw ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8.5 6H18v9.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"/></svg>`;
  const html = document.documentElement, Q = new URLSearchParams(location.search);

  /* the sunburst from Transit's Tools card (his "i loved the sunburst rotating ... wonder if that would work in the
     middle of the 'worked with' card? something subtle"): thin rays from just outside the middle circle, fading out,
     turning once every 90 seconds behind the face */
  const SUN = `<svg class="td-sun" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => {
    const p = (a, r) => `${(Math.cos(a * Math.PI / 180) * r).toFixed(2)},${(Math.sin(a * Math.PI / 180) * r).toFixed(2)}`, a = i * (360 / 44);
    return `<path d="M${p(a - 1.5, 31)} L${p(a - 0.45, 99)} L${p(a + 0.45, 99)} L${p(a + 1.5, 31)}Z"/>`; }).join('')}</svg>`;

  /* the watch: a honeycomb of 37 places (rings 0 to 3); partners sit in the
     middle seven and every other place of ring two, dots everywhere else */
  const hexes = (R) => {
    const out = [];
    for (let q = -R; q <= R; q++) for (let r = -R; r <= R; r++) {
      const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)); if (ring > R) continue;
      out.push({ q, r, ring, a: Math.atan2(r * 0.866, q + r / 2) });
    }
    // ring by ring, round each ring by angle; every other place of a ring is marked
    out.sort((a, b) => a.ring - b.ring || a.a - b.a);
    let n = 0, pr = -1; out.forEach((h) => { if (h.ring !== pr) { n = 0; pr = h.ring; } h.side = n++ % 2; });
    return out;
  };
  const HEX = hexes(3);
  // Worked With's element (?wf=): ripple (his pick, 15 Nov 2026, the default), grille, bezel or the sunburst
  const WFM = () => (['ripple', 'grille', 'bezel', 'sun'].includes(Q.get('wf')) ? Q.get('wf') : 'ripple');
  const SLOT = HEX.map((h, i) => (h.ring <= 1 || (h.ring === 2 && h.side === 0)) ? 'av' : 'dot');

  LOOKS.add('td', {
    name: 'Transit × Dots',
    mix: { figures: 'dots', tools: 'dots', about: 'dots' },
    faces: {
      /* What I Make: Transit's headline in two tones beside a dot equalizer, each column on its subway bullet */
      lines: {
        html: (H) => `<div class="td-lines"><div class="tr-2t td-2t">${H.T.lines.map((e, i) => H.en(e, 'tw' + (i < 2 ? ' k' : ''), H.esc(e.label) + H.sup(e.count))).join(' ')}</div>
          <div class="td-eq" aria-hidden="true">${H.T.lines.map((e, i) => `<span class="td-c${i < 2 ? ' k' : ''}" style="--b:${BUL[i]};--k:${e.count};--d:${i}"><i class="td-col"><b></b></i><i class="bu">${H.esc(e.label[0])}</i></span>`).join('')}</div></div>`,
        live(k) {
          const w = k.qa('.tw'), c = k.qa('.td-c'); let i = 0;
          k.every(2300, () => {
            i = (i + 1) % w.length; const on = (j) => j === i || j === (i + 1) % w.length;
            w.forEach((x, j) => x.classList.toggle('k', on(j)));
            c.forEach((x, j) => { x.classList.toggle('k', on(j));
              if (j === (i + 1) % w.length) x.querySelector('.bu').animate({ transform: ['translateY(0)', 'translateY(-8px)', 'translateY(0)'] }, { duration: 520, easing: 'cubic-bezier(.3,1.6,.5,1)' }); });
          });
        },
      },
      /* Years: Transit's red card holding the Dots year board; the lit year walks along and reads out big */
      years: {
        html: (H) => { const Y = [...H.T.years].reverse();
          return `<div class="td-years"><div class="td-yr" aria-hidden="true">${Y.map((e, i) => `<span class="stk-i${i === Y.length - 1 ? ' on' : ''}">${e.label}<i class="bu">${e.count}</i></span>`).join('')}</div>
          <div class="td-yg">${Y.map((e, i) => H.en(e, 'yc' + (i === Y.length - 1 ? ' cur' : ''), `<i style="--k:${e.count}"></i>`, ` data-n="${e.label}"`)).join('')}</div>
          <div class="td-ya" aria-hidden="true"><span>${Y[0].label}</span><span>${Y[Y.length - 1].label}</span></div></div>`; },
        live(k) {
          const c = k.qa('.yc'), r = k.qa('.td-yr .stk-i'); let i = c.length - 1;
          k.every(1500, () => {
            i = (i + 1) % c.length;
            c.forEach((x, j) => x.classList.toggle('cur', j === i));
            k.step(r, i, { kf: { opacity: [0, 1], transform: ['translateY(40%)', 'none'] }, out: { opacity: [1, 0] }, opt: { duration: 420 } });
          });
        },
      },
      /* Worked With: the watch face */
      credits: {
        html: (H) => { let n = 0; const C = H.T.credits;
          return `<div class="td-watch"><div class="td-hx"><div class="td-bg" aria-hidden="true"></div>${HEX.map((h, i) => { if (SLOT[i] === 'av' && n < C.length) { const e = C[n++];
              return H.en(e, 'av td-hc' + (n === 1 ? ' cur' : ''), `<img alt="" src="${H.esc(H.sm(H.S(e.studies[0]).pic))}">`, ` data-n="${H.esc(e.label)}" data-h="${i}"`); }
            return `<i class="td-hc td-hd" data-h="${i}" style="--d:${((i * 7) % 11) * 0.31}s" aria-hidden="true"></i>`; }).join('')}</div>
          <div class="td-cn" aria-hidden="true">${C.map((e, i) => `<span class="stk-i${i ? '' : ' on'}">${H.esc(e.label)}</span>`).join('')}</div></div>`; },
        live(k) {
          const box = k.q('.td-hx'), bg = k.q('.td-bg'), av = k.qa('.td-hc.av'), nm = k.qa('.td-cn .stk-i');
          let cells = k.qa('.td-hc'), HX = HEX, f = 0, last = null, built = '';
          /* most of the dots lie outside the face (it clips them): those hold no twinkle and no move, and one that comes
             in picks its twinkle up where it would have been */
          const T0 = performance.now(), idle = new WeakSet();
          const wake = (x, on) => {
            if (on === !idle.has(x)) return;
            if (!on) { idle.add(x); x.style.animation = 'none'; return; }
            idle.delete(x); x.style.animation = '';
            x.style.animationDelay = -((parseFloat(x.style.getPropertyValue('--d')) || 0) + (performance.now() - T0) / 1000) + 's';
          };
          const mode = WFM(), D = () => Math.min(58, box.clientWidth / 3);
          /* the field fills the card at any width (his "when the card is a single column can whatever element we land on
             fill the entire screen?"): the honeycomb grows rings of dots until it reaches the card's corners from any
             partner in the middle, and the backdrop is drawn out to the corners too */
          const grow = () => {
            const W = box.clientWidth, Hh = box.clientHeight, R = Math.ceil(Math.hypot(W, Hh) / 2 / (D() * 0.866)) + 2;
            if (R <= HX[HX.length - 1].ring) return;
            const from = HX.length; HX = hexes(R);
            box.insertAdjacentHTML('beforeend', HX.slice(from).map((h, j) => `<i class="td-hc td-hd" data-h="${from + j}" style="--d:${(((from + j) * 7) % 11) * 0.31}s" aria-hidden="true"></i>`).join(''));
            cells = [...box.querySelectorAll('.td-hc')]; last = null;
          };
          // the element behind the middle partner (?wf=, on the deck): grille, bezel, ripple or the sunburst
          const back = () => {
            const W = box.clientWidth, Hh = box.clientHeight;
            /* ripple, bezel and the sunburst run under the card's title and the partner's name too (his "let's have the ripple
               fill the card and not have the top and bottom blocked"): their layer sits on the whole card, centred on the
               middle partner, and reaches the card's farthest corner; the grille stays in the face */
            const card = box.parentElement, wide = mode !== 'grille';
            if (wide && bg.parentElement !== card) card.insertBefore(bg, card.firstChild);
            const cx = wide ? box.offsetLeft + W / 2 : W / 2, cy = wide ? box.offsetTop + Hh / 2 : Hh / 2;
            if (wide) Object.assign(bg.style, { left: cx + 'px', top: cy + 'px' });
            const CW = wide ? card.clientWidth : W, CH = wide ? card.clientHeight : Hh;
            const M = Math.hypot(Math.max(cx, CW - cx), Math.max(cy, CH - cy)) + 4, key = mode + Math.round(M / 10);
            if (key === built) return; built = key;
            if (mode === 'sun') { bg.innerHTML = SUN; return; }
            if (mode === 'bezel') {
              // a watch's minute track, ring after ring out to the corners: a tick every 6 degrees, the five-minute ones
              // longer, each ring turning slowly, the next one the other way
              let out = '';
              for (let r = 44, j = 0; r < M; r += 26, j++) {
                const n = 60 * Math.max(1, Math.round(r / 90)), L = (i) => (i % (n / 12) ? 3.5 : 8);
                const d = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, c = Math.cos(a), s2 = Math.sin(a);
                  return `M${(c * r).toFixed(1)} ${(s2 * r).toFixed(1)}L${(c * (r - L(i))).toFixed(1)} ${(s2 * (r - L(i))).toFixed(1)}`; }).join('');
                out += `<svg class="td-bz" viewBox="${-r} ${-r} ${2 * r} ${2 * r}" style="width:${2 * r}px;height:${2 * r}px;margin:${-r}px 0 0 ${-r}px;--o:${Math.max(0.35, 1 - j * 0.09).toFixed(2)};animation-duration:${120 + j * 30}s;animation-direction:${j % 2 ? 'reverse' : 'normal'}"><path d="${d}"/></svg>`;
              }
              bg.innerHTML = out; return;
            }
            if (mode === 'ripple') {
              // rings going out from the middle partner to the corners, one after another, and one more each time the face moves on
              bg.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="td-rp" style="width:${2 * M}px;height:${2 * M}px;margin:${-M}px 0 0 ${-M}px;animation-delay:${-i * 2}s"></i>`).join('')
                + `<i class="td-rp td-rpx" style="width:${2 * M}px;height:${2 * M}px;margin:${-M}px 0 0 ${-M}px"></i>`;
              return;
            }
            // grille: a speaker's perforated face across the whole card, the holes a little larger round the middle partner
            const dpr = window.devicePixelRatio || 1, cv = document.createElement('canvas'), x = cv.getContext('2d'), P = 9;
            cv.className = 'td-gr'; cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
            Object.assign(cv.style, { width: W + 'px', height: Hh + 'px', marginLeft: -W / 2 + 'px', marginTop: -Hh / 2 + 'px' });
            x.scale(dpr, dpr); x.fillStyle = getComputedStyle(box).getPropertyValue('--grc').trim() || '#D9D3C7';
            for (let j = 0, y = (Hh / 2) % P; y < Hh; y += P * 0.866, j++) for (let xx = ((W / 2) % P) + (j % 2) * P / 2 - P; xx < W + P; xx += P) {
              const d = Math.hypot(xx - W / 2, y - Hh / 2) / Math.max(W, Hh), r = 0.9 + 1.25 * Math.max(0, 1 - d * 2.2);
              x.beginPath(); x.arc(xx, y, r, 0, Math.PI * 2); x.fill();
            }
            bg.replaceChildren(cv);
          };
          // where every place sits with partner f in the middle, and how big (the watch's lens: big in the middle, small at the edge)
          const floor = 0.16;
          const at = (fi) => {
            const W = box.clientWidth, Hh = box.clientHeight, cx = W / 2, cy = Hh / 2, d0 = D();
            const P = (h) => [d0 * (h.q + h.r / 2), d0 * h.r * 0.866], c0 = P(HX[+av[fi].dataset.h]);
            const xy = [], tr = cells.map((x) => { const p = P(HX[+x.dataset.h]), X = p[0] - c0[0], Y = p[1] - c0[1], d = Math.hypot(X, Y);
              const s = Math.max(floor, 1 - Math.pow(d / (d0 * 1.95), 1.6)), base = x.classList.contains('av') ? 60 : 12;
              xy.push([cx + X, cy + Y]);
              return `translate(${(cx + X - base / 2).toFixed(1)}px,${(cy + Y - base / 2).toFixed(1)}px) scale(${s.toFixed(3)})`; });
            tr.xy = xy; tr.W = W; tr.H = Hh; return tr;
          };
          // whether a dot is in the face at either end of its move, or could cross it on the way
          const seen = (tr, j, from) => { const [x1, y1] = tr.xy[j], [x0, y0] = from ? from.xy[j] : tr.xy[j], m = 8;
            return Math.max(x0, x1) > -m && Math.min(x0, x1) < tr.W + m && Math.max(y0, y1) > -m && Math.min(y0, y1) < tr.H + m; };
          const set = (tr, anim) => cells.forEach((x, j) => {
            const on = x.classList.contains('av') || seen(tr, j, anim && last);
            if (!x.classList.contains('av')) wake(x, on);
            if (on && anim && last) x.animate({ transform: [last[j], tr[j]] }, { duration: 900, easing: 'cubic-bezier(.55,0,.25,1)' });
            x.style.transform = tr[j];
          });
          const place = (anim) => { const tr = at(f); set(tr, anim); last = tr; };
          // place it once the card has its size, and again whenever that changes
          const fit = () => { if (!box.clientHeight) return; grow(); back(); place(false); };
          if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else requestAnimationFrame(fit);
          k.every(2600, () => {
            f = (f + 1) % av.length;
            av.forEach((x, j) => x.classList.toggle('cur', j === f));
            place(true);
            const px = mode === 'ripple' && bg.querySelector('.td-rpx');
            if (px) px.animate({ transform: ['scale(.1)', 'scale(1)'], opacity: [1, 0] }, { duration: 2400, delay: 450, easing: 'cubic-bezier(.2,.6,.3,1)', fill: 'backwards' });
            k.step(nm, f, { kf: { opacity: [0, 1], transform: ['translateY(6px)', 'none'] }, out: { opacity: [1, 0] }, opt: { duration: 420, delay: 300, fill: 'backwards' } });
          });
        },
      },
      /* Work, one layer (15 Nov 2026, his "these two cards have cards within cards - can we simplify them ... the image
         could be bigger in the work card - maybe similar to the transit work card ... potentially just extending the
         image?"): the study's picture takes the right of the card to its edges; its number, name, kind and bullets sit
         on the card itself, over the huge cropped word. The hint brings the next picture up through a dot screen. */
      work: {
        html: (H) => { const F = H.featured, N = F.length;
          return `<div class="td-wk"><span class="dt-huge td-wh" aria-hidden="true">Work</span>
          <div class="td-wkn" aria-hidden="true">${F.map((w, i) => `<span class="stk-i${i ? '' : ' on'}"><b>${pad(i + 1)}</b>/${pad(N)}</span>`).join('')}</div>
          <div class="td-wtx" aria-hidden="true">${F.map((w, i) => { const s = H.S(w.k); return `<span class="stk-i${i ? '' : ' on'}"><b>${H.esc(s.title)}</b><em>${H.esc(s.kind)}</em>
            <span class="td-bs"><i class="bu" style="--b:${BUL[i % 3]}">${pad(i + 1)}</i><i class="bu" style="--b:${BUL[(i + 1) % 3]}">${ARROW()}</i><i class="bu yr">${s.year}</i></span></span>`; }).join('')}</div>
          <div class="td-wpp">${F.map((w, i) => H.en(w, 'stk-i pic' + (i ? '' : ' on'), `<img alt="" src="${H.esc(H.S(w.k).pic)}">`, ` data-n="${H.esc(w.label)}"`)).join('')}</div></div>`; },
        live(k) {
          const p = k.qa('.td-wpp .pic'), t = k.qa('.td-wtx .stk-i'), l = k.qa('.td-wkn .stk-i'); let i = 0;
          k.every(5000, () => {
            i = (i + 1) % p.length;
            if (html.classList.contains('hint')) {
              k.step(p, i, { kf: { opacity: [0, 1] }, opt: { duration: 260, easing: 'linear' } });
              const im = p[i].querySelector('img');
              if (im) im.animate({ filter: ['blur(10px) saturate(0) contrast(1.6)', 'blur(4px) saturate(.4) contrast(1.2)', 'none'] }, { duration: 1300, easing: 'cubic-bezier(.4,0,.2,1)' });
              p[i].animate({ opacity: [1, 1, 0] }, { duration: 1300, easing: 'cubic-bezier(.4,0,.6,1)', pseudoElement: '::after' });
            } else k.step(p, i, { kf: { clipPath: ['inset(0 0 0 100%)', 'inset(0 0 0 0)'] }, opt: { duration: 820, easing: 'cubic-bezier(.7,0,.2,1)' } });
            k.step(t, i, { kf: { opacity: [0, 1], transform: ['translateY(10px)', 'none'] }, out: { opacity: [1, 0] }, opt: { duration: 520 } });
            k.step(l, i, { kf: { transform: ['translateY(100%)', 'none'] }, out: { transform: ['none', 'translateY(-100%)'] }, opt: { duration: 520, easing: 'cubic-bezier(.7,0,.2,1)' } });
          });
        },
      },
      /* Capabilities, one layer and about overlap (15 Nov 2026, his "the capabilities card also has a lot of overlap
         within it ... the idea is more breadth and overlap"): the five leads, each on its bullet, against a board of the
         studies they reach, a column a study. A column lights where leads meet in one study and reads out its name.
         Only the lit column shows (31 Dec 2026): every project marked made AI, his current work, look like the side job. */
      capabilities: {
        html: (H) => { const L = H.T.capabilityLeads.list.map((key) => H.X(key));
          const C = H.T.work.map((w) => w.k).filter((k) => L.some((e) => e.studies.includes(k)));
          return `<div class="td-caps" style="--nc:${C.length}">${L.map((e, i) => `<div class="td-cr" style="--b:${BUL[i]}"><i class="bu" aria-hidden="true"></i>${H.en(e, 'tw')}
            <span class="td-cmx" aria-hidden="true">${C.map((k, c) => `<i class="${e.studies.includes(k) ? 'y' : ''}" data-c="${c}"></i>`).join('')}</span></div>`).join('')}
          <div class="td-crd" aria-hidden="true" data-cols="${H.esc(C.map((k) => H.S(k).title).join('|'))}"></div></div>`; },
        live(k) {
          const rows = k.qa('.td-cr'), rd = k.q('.td-crd'), names = rd.dataset.cols.split('|');
          // the columns where two or more leads meet, in the work's order
          const meet = names.map((_, c) => c).filter((c) => rows.filter((r) => r.querySelector(`.td-cmx i[data-c="${c}"]`).classList.contains('y')).length > 1);
          let j = -1;
          const show = (c) => {
            rows.forEach((r) => { r.querySelectorAll('.td-cmx i').forEach((d) => d.classList.toggle('c', +d.dataset.c === c)); r.classList.toggle('k', r.querySelector(`.td-cmx i[data-c="${c}"]`).classList.contains('y')); });
            rd.textContent = names[c]; rd.animate({ opacity: [0, 1], transform: ['translateY(5px)', 'none'] }, { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
          };
          j = 0; show(meet[0]);
          k.every(2200, () => { j = (j + 1) % meet.length; show(meet[j]); });
        },
      },
    },

    /* ── the opened cards ─────────────────────────────────── */
    bodies: {
      lines: (H) => `<div class="td-b td-bl">${H.T.lines.map((e, i) => `<div class="td-l rw en" data-key="${H.esc(e.key)}" style="--b:${BUL[i]};--k:${e.count}">
        <div class="td-lh"><i class="bu">${H.esc(e.label[0])}</i>${H.en(e, 'w', H.esc(e.label) + H.sup(e.count))}</div>
        <i class="td-dm" aria-hidden="true"><b></b></i><p class="sen">${H.esc(e.sentence)}</p>
        <div class="td-th">${e.studies.map((k) => H.th(k, 'td-av')).join('')}</div></div>`).join('')}</div>`,
      figures: (H) => { const lead = new Set(H.T.figureLeads.map((e) => e.key));
        return `<div class="td-b td-bf"><div class="td-fl">${H.T.figureLeads.map((e) => `<div class="td-fb rw"><div class="td-bd" aria-hidden="true"><canvas class="td-cv" data-w="${H.esc(two(e.label)[0])}"></canvas></div>
          ${H.en(e, 'td-fv', `<b>${H.esc(two(e.label)[0])}</b> <em>${H.esc(two(e.label)[1])}</em>`)}<p class="sen">${H.esc(e.text)}</p></div>`).join('')}</div>
          <div class="td-fc">${H.T.figures.filter((e) => !lead.has(e.key)).map((e) => H.en(e, 'td-ch rw' + (two(e.label)[0].length > 7 ? ' wd' : ''), `<b>${H.esc(two(e.label)[0])}</b><em>${H.esc(two(e.label)[1])}</em>${e.count > 1 ? `<i class="td-n">${e.count}</i>` : ''}`)).join('')}</div></div>`; },
      work: (H) => { const F = H.featured, rest = H.T.work.filter((w) => !w.featured);
        return `<div class="td-b td-bw"><div class="td-wf">${F.map((w, i) => { const s = H.S(w.k); return `<div class="td-wc rw en" data-key="${H.esc(w.key)}">${H.th(w.k, 'td-wp')}
          ${H.en(w, 't', H.esc(s.title))}<em>${H.esc(s.kind)}</em>
          <span class="td-bs" aria-hidden="true"><i class="bu" style="--b:${BUL[i % 3]}">${pad(i + 1)}</i><i class="bu" style="--b:${BUL[(i + 1) % 3]}">${ARROW()}</i><i class="bu yr">${s.year}</i></span></div>`; }).join('')}</div>
          <div class="td-wl">${rest.map((w, i) => { const s = H.S(w.k); return `<div class="td-wr rw en" data-key="${H.esc(w.key)}"><i class="td-wn" style="--c:${s.fill}">${pad(i + F.length + 1)}</i>${H.th(w.k, 'td-wt')}
          <span class="td-wx">${H.en(w, 't', H.esc(s.title))}<em>${H.esc(s.kind)}</em></span><span class="td-wy">${s.year}</span>${ARROW(i % 2 ? 'dn' : '')}</div>`; }).join('')}</div></div>`; },
      years: (H) => { const Y = [...H.T.years].reverse();
        return `<div class="td-b td-by"><div class="td-yb">${Y.map((e) => `<div class="td-yx rw">${H.en(e, 'td-yk', `<i class="td-yd" style="--k:${e.count}"></i><b>${e.label}</b>`)}</div>`).join('')}</div>
          <div class="td-yl">${H.T.years.map((e, i) => `<div class="td-yr2 rw"><b>${e.label}</b><span class="ys">${e.studies.map((k) => `<span data-study="${k}">${H.esc(H.label(k))}</span>`).join('')}</span>${ARROW(i % 2 ? 'dn' : '')}</div>`).join('')}</div></div>`; },
      capabilities: (H) => { const cards = H.T.capabilityLeads.cards, ck = new Set(cards.map((c) => c.key)), lead = H.T.capabilityLeads.list;
        const list = H.T.capabilities.filter((e) => !ck.has(e.key)).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
        return `<div class="td-b td-bc"><div class="td-cc">${cards.map((c, i) => { const e = H.X(c.key); return `<div class="td-cd rw"><i class="bu" style="--b:${BUL[i ? 2 : 0]}">${e.count}</i>
          <div class="td-ct">${H.en(e, 'w', H.esc(e.label))}</div><p class="sen">${H.esc(c.text)}</p>${ARROW()}</div>`; }).join('')}</div>
          <div class="td-cm">${list.map((e) => { const li = lead.indexOf(e.key); return `<div class="td-mr rw${li >= 0 ? ' ld' : ''}" style="--k:${Math.min(18, e.count)};--b:${li >= 0 ? BUL[li] : 'currentColor'}">${H.en(e, 'r')}<i class="td-dm" aria-hidden="true"><b></b></i><span class="ct">${e.count}</span></div>`; }).join('')}</div></div>`; },
      tools: (H) => { const c = H.T.toolLeads.cards[0], ce = H.X(c.key), skip = new Set([c.key, ...H.T.toolLeads.bars]);
        const keys = H.T.tools.filter((e) => !skip.has(e.key)).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
        return `<div class="td-b td-bt"><div class="td-tl rw"><div class="dt-tk td-tk" aria-hidden="true"><canvas class="dt-tc td-tc"></canvas></div>
          <div class="td-tt">${H.en(ce, 'w', H.esc(ce.label) + H.sup(ce.count))}<p class="sen">${H.esc(c.text)}</p></div>
          <div class="td-tb">${H.T.toolLeads.bars.map((k) => { const e = H.X(k); return `<div class="dt-b">${H.en(e, 'r')}<i class="dt-m" style="--k:${e.count}" aria-hidden="true"></i></div>`; }).join('')}</div></div>
          <div class="td-keys">${keys.map((e) => H.en(e, 'td-key rw', `<span class="kn">${e.count}</span><span class="kl">${H.esc(e.label)}</span>`)).join('')}</div></div>`; },
      credits: (H) => { const C = H.T.credits;
        // a honeycomb: rows of four, five and four, the outer rows set half a place in
        const col = (i) => (i < 4 ? i * 2 + 2 : i < 9 ? (i - 4) * 2 + 1 : (i - 9) * 2 + 2);
        return `<div class="td-b td-bk">${C.map((e, i) => `<div class="td-k rw en" data-key="${H.esc(e.key)}" style="grid-column:${col(i)} / span 2">${H.th(e.studies[0], 'td-ka')}
          ${H.en(e, 'w', H.esc(e.label) + (e.count > 1 ? H.sup(e.count) : ''))}<span class="meta">${e.studies.map((k) => H.esc(H.label(k))).join(', ')}</span></div>`).join('')}</div>`; },
      about: (H) => `<div class="td-b td-ba">${H.T.about.map((e, i) => `<div class="td-a rw"><span class="td-an" aria-hidden="true">${pad(i + 1)}</span><span class="td-aw">${H.en(e, 'w', H.esc(e.label) + H.sup(e.count))}${i ? '' : '<i class="dt-cr" aria-hidden="true"></i>'}</span><p class="sen">${H.esc(e.lede)}</p></div>`).join('')}</div>`,
    },

    boot(BX) {
      const D = LOOKS.dotkit;
      if (Q.get('hint') !== '0') html.classList.add('hint');
      // the tone: pop (round sixteen), rams (round seventeen, from his Dieter Rams palettes, calmer knobs and dots) or
      // accents (pop's paper and boards with the Rams accents, his comment on the published page);
      // the cutting mat under the cards only in pop, unless ?mat= says otherwise
      // Worked With's element (?wf=), for the css
      html.dataset.wf = WFM();
      const TQ = Q.get('tone') || html.dataset.bentoTone, tone = ['rams', 'accents'].includes(TQ) ? TQ : 'pop'; html.dataset.tone = tone;
      if (Q.get('mat') === '1' || (Q.get('mat') !== '0' && tone === 'pop')) html.classList.add('mat');
      // the opened cards draw their boards once they are open and have a size
      const draw = (t) => {
        if (t.dataset.g === 'figures') t.querySelectorAll('.td-cv').forEach((cv) => {
          const bd = cv.parentElement, P = 3, cols = Math.floor(bd.clientWidth / P), rows = Math.floor(bd.clientHeight / P); if (!cols || !rows) return;
          D.paint(cv, cols, rows, P, D.cells(cv.dataset.w, cols, rows, { fit: true, w: 700 }).on, D.css(t, '--on'), D.css(t, '--faint'));
        });
        if (t.dataset.g === 'tools') { const tk = t.querySelector('.td-tk'), cv = t.querySelector('.td-tc'); if (tk && cv) D.ticker(t, tk, cv, BX.T.toolLeads.cards[0].label, 3); }
      };
      BX.tiles.forEach((t) => new MutationObserver(() => { if (BX.isOpen(t)) D.ready(() => draw(t)); }).observe(t, { attributes: true, attributeFilter: ['class'] }));
      if (BX.tiles.some((t) => BX.isOpen(t))) D.ready(() => BX.tiles.forEach((t) => BX.isOpen(t) && draw(t)));
      // Hint, on the deck beside Still
      const add = () => {
        const deck = document.querySelector('.mo .mo-row'), pal = deck && deck.querySelector('[data-a=pal]');
        if (!pal || deck.querySelector('.td-hint')) return;
        const b = document.createElement('button'); b.className = 'td-hint'; b.textContent = 'Hint'; b.title = 'The hint of a maker and of a model at work';
        const sync = () => b.classList.toggle('on', html.classList.contains('hint'));
        b.addEventListener('click', () => { html.classList.toggle('hint'); sync(); });
        deck.insertBefore(b, pal); sync();
        // the tones, beside it: Pop (round sixteen), Accents (pop with the Rams accents) and Rams
        [['pop', 'Pop', 'The bright colours of round sixteen'], ['accents', 'Accents', 'Pop, with the accents of the Rams palettes'],
         ['rams', 'Rams', 'Calmer tones, from the Dieter Rams palettes']].forEach(([id, name, title]) => {
          const r = document.createElement('button'); r.textContent = name; r.title = title; r.className = 'td-tone';
          r.classList.toggle('on', html.dataset.tone === id);
          r.addEventListener('click', () => { const u = new URL(location.href); u.searchParams.set('tone', id); u.searchParams.delete('mat'); location.href = u.toString(); });
          deck.insertBefore(r, pal);
        });
        // Lighter: Avenir one step lighter everywhere (weights.css; his 15 Nov "move the heavy/bold weights to bold/semi bold")
        const lt = document.createElement('button'); lt.className = 'td-tone td-wt'; lt.textContent = 'Lighter'; lt.title = 'Bold drawn as DemiBold, Heavy as Bold';
        lt.classList.toggle('on', new URLSearchParams(location.search).get('weight') !== 'full');
        lt.addEventListener('click', () => { const u = new URL(location.href); if (u.searchParams.get('weight') === 'full') u.searchParams.delete('weight'); else u.searchParams.set('weight', 'full'); location.href = u.toString(); });
        deck.insertBefore(lt, pal);
        // Worked With's element, stepping through Ripple, Grille, Bezel and the old Sunburst
        const WF = [['ripple', 'Ripple'], ['grille', 'Grille'], ['bezel', 'Bezel'], ['sun', 'Sunburst']], wi = WF.findIndex((w) => w[0] === html.dataset.wf);
        const fb = document.createElement('button'); fb.className = 'td-tone td-wfb on'; fb.textContent = WF[wi][1]; fb.title = 'Worked With: the element behind the middle partner (click for the next)';
        fb.addEventListener('click', () => { const u = new URL(location.href); u.searchParams.set('wf', WF[(wi + 1) % WF.length][0]); location.href = u.toString(); });
        deck.insertBefore(fb, pal);
        deck.insertBefore(Object.assign(document.createElement('i'), { className: 'sep' }), pal);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(add, 1)); else setTimeout(add, 1);
    },
  });
})();
