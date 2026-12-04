/* Hi-fi (round fifteen): the cards as the faces of a Braun-like player, from
   his "Modern Architecture" reference (the speaker grille, the black jog
   dial, the big light numerals with small units, the ruler, "01 /683").
   Sage, off-white and black; Avenir Next in two tones for the heads, light
   for the readouts. Only the index's own words.

   Alive at rest: the grille breathes outwards and the line it plays is
   marked; the figure readout steps along a ruler of all sixty figures; the
   player runs through all thirty-one studies, 01 /31; a needle tunes up and
   down the years; the capability meters flicker at their levels and the
   knob turns to the next; a light runs round the ring of tools; the
   partners' grille ripples; the About bar plays its five sections. */
(function () {
  const rad = (a) => (a * Math.PI) / 180;
  const pad2 = (n) => String(n).padStart(2, '0');
  // a speaker grille: dots on a sunflower spiral, each with its distance from the middle
  const grille = (n, R, dot) => Array.from({ length: n }, (_, i) => {
    const r = R * Math.sqrt((i + 0.6) / n), a = i * 137.508;
    return `<i style="left:${(50 + (r * Math.cos(rad(a))) / R * 50).toFixed(2)}%;top:${(50 + (r * Math.sin(rad(a))) / R * 50).toFixed(2)}%;--r:${(r / R).toFixed(3)};--s:${dot}px"></i>`;
  }).join('');
  const ICON = {
    play: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2.5L17.5 10L4 17.5Z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 28 20" aria-hidden="true"><path d="M14 2.5L1.5 10L14 17.5ZM27 2.5L14.5 10L27 17.5Z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 28 20" aria-hidden="true"><path d="M1 2.5L13.5 10L1 17.5ZM14 2.5L26.5 10L14 17.5Z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3.4v14H5zM11.6 3H15v14h-3.4z" fill="currentColor"/></svg>',
    dots: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="6.5" cy="6.5" r="2.4"/><circle cx="13.5" cy="6.5" r="2.4"/><circle cx="6.5" cy="13.5" r="2.4"/><circle cx="13.5" cy="13.5" r="2.4"/></svg>',
  };
  const DIAL = `<span class="hf-dial" aria-hidden="true"><i class="hf-d0">${ICON.dots}</i><i class="hf-d1">${ICON.next}</i><i class="hf-d2">${ICON.pause}</i><i class="hf-d3">${ICON.prev}</i><b></b></span>`;
  const two = (s) => { const i = s.indexOf(' '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1)]; };

  LOOKS.add('hifi', {
    name: 'Hi-fi',
    faces: {
      // the grille plays the six lines in turn
      lines: {
        html: (H) => `<div class="hf-lines"><span class="hf-gr" aria-hidden="true">${grille(150, 1, 6)}</span>
          <div class="hf-ll">${H.T.lines.map((e, i) => H.en(e, 'hf-li' + (i ? '' : ' cur'), `<b>${H.esc(e.label)}</b><span>${e.count}</span>`)).join('')}</div></div>`,
        live(k) {
          const l = k.qa('.hf-li'), g = k.q('.hf-gr'); let i = 0;
          k.every(2600, () => { i = (i + 1) % l.length; l.forEach((x, j) => x.classList.toggle('cur', j === i)); g.style.setProperty('--amp', (0.35 + H_amp(l[i])).toFixed(2)); });
          function H_amp(el) { const n = +el.querySelector('span').textContent; return Math.min(0.6, n / 30); }
        },
      },
      // a readout of the lead figure, on a ruler of all sixty figures
      figures: {
        html: (H) => { const leads = H.T.figureLeads, lk = new Set(leads.map((e) => e.key));
          return `<div class="hf-fig"><div class="hf-ro">${leads.map((e, i) => { const [a, b] = two(e.label);
            return H.en(e, 'stk-i hf-rd' + (i ? '' : ' on'), `<b>${H.esc(a)}</b><em>${H.esc(b)}</em>`); }).join('')}</div>
          <div class="hf-ru">${H.T.figures.map((e) => H.en(e, 'hf-tk' + (lk.has(e.key) ? ' lead' : ''), '<i></i>', ` data-n="${H.esc(e.label)}"`)).join('')}<span class="hf-ph" aria-hidden="true"></span></div></div>`; },
        live(k) {
          const r = k.qa('.hf-rd'), tk = k.qa('.hf-tk'), ph = k.q('.hf-ph'), keys = r.map((x) => x.dataset.key); let i = 0;
          const put = (j, anim) => { const t = tk.find((x) => x.dataset.key === keys[j]); if (!t) return; const x = t.offsetLeft + t.offsetWidth / 2;
            if (anim) ph.animate({ left: [ph.style.left || '0px', x + 'px'] }, { duration: 900, easing: 'cubic-bezier(.7,0,.2,1)' }); ph.style.left = x + 'px'; tk.forEach((y) => y.classList.toggle('cur', y === t)); };
          requestAnimationFrame(() => put(0));
          k.every(4300, () => { i = (i + 1) % r.length; put(i, true); k.step(r, i, { kf: { opacity: [0, 1], filter: ['blur(6px)', 'blur(0)'] }, out: { opacity: [1, 0] }, opt: { duration: 700, delay: 250, fill: 'backwards' } }); });
        },
      },
      // the player: every study in turn, 01 /31, on a ruler of their colours
      work: {
        html: (H) => { const W = H.T.work;
          return `<div class="hf-work"><span class="hf-pw">${W.map((w, i) => H.en(w, 'stk-i pic' + (i ? '' : ' on'), `<img alt="" loading="lazy" src="${H.esc(H.sm(H.S(w.k).pic))}">`, ` data-n="${H.esc(w.label)}"`)).join('')}</span>
          <div class="hf-pr"><div class="hf-ct" aria-hidden="true"><i class="hf-pl">${ICON.play}</i><b class="hf-no">01</b><span>/${W.length}</span></div>
            <div class="hf-tt" aria-hidden="true">${W.map((w, i) => `<span class="stk-i${i ? '' : ' on'}"><b>${H.esc(H.S(w.k).title)}</b><em>${H.esc(H.S(w.k).kind)}</em></span>`).join('')}</div>
            <div class="hf-tp" aria-hidden="true"><i>${ICON.prev}</i><i>${ICON.next}</i></div></div>
          <div class="hf-sr">${W.map((w, i) => H.en(w, 'hf-st' + (i ? '' : ' cur'), '<i></i>', ` data-n="${H.esc(w.label)}" style="--c:${H.S(w.k).fill}"`)).join('')}</div></div>`; },
        live(k) {
          const p = k.qa('.hf-pw .pic'), t = k.qa('.hf-tt .stk-i'), s = k.qa('.hf-st'), no = k.q('.hf-no'); let i = 0;
          k.every(2400, () => {
            i = (i + 1) % p.length;
            k.step(p, i, { kf: { opacity: [0, 1] }, opt: { duration: 500, easing: 'linear' } });
            k.step(t, i, { kf: { opacity: [0, 1], transform: ['translateY(6px)', 'none'] }, out: { opacity: [1, 0] }, opt: { duration: 420 } });
            s.forEach((x, j) => x.classList.toggle('cur', j === i));
            no.textContent = pad2(i + 1);
            no.animate({ opacity: [0.3, 1] }, { duration: 300 });
          });
        },
      },
      // a needle tunes up and down the years
      years: {
        html: (H) => { const Y = H.T.years, M = Math.max(...Y.map((e) => e.count));
          return `<div class="hf-years"><div class="hf-sc">${Y.map((e, i) => H.en(e, 'hf-yr' + (i ? '' : ' cur'), `<span>${e.label}</span><i style="--p:${(e.count / M).toFixed(3)}"></i>`)).join('')}<span class="hf-nd" aria-hidden="true"></span></div></div>`; },
        live(k) {
          const y = k.qa('.hf-yr'), nd = k.q('.hf-nd'); let i = 0, d = 1;
          const put = (j, anim) => { const r = y[j]; const top = r.offsetTop + r.offsetHeight / 2;
            if (anim) nd.animate({ top: [nd.style.top || top + 'px', top + 'px'] }, { duration: 1100, easing: 'cubic-bezier(.45,0,.2,1)' }); nd.style.top = top + 'px';
            y.forEach((x, n) => x.classList.toggle('cur', n === j)); };
          requestAnimationFrame(() => put(0));
          k.every(1500, () => { if (i + d < 0 || i + d >= y.length) d = -d; i += d; put(i, true); });
        },
      },
      // level meters for the five lead capabilities, and a knob
      capabilities: {
        html: (H) => { const L = H.T.capabilityLeads.list.map((key) => H.X(key));
          return `<div class="hf-caps"><div class="hf-ms">${L.map((e, i) => H.en(e, 'hf-m' + (i ? '' : ' cur'), `<b>${H.esc(e.label)}</b><span class="hf-seg">${Array.from({ length: 18 }, (_, j) => `<i class="${j < e.count ? 'on' : ''}${j >= e.count - 3 && j < e.count ? ' fl' : ''}${j === e.count - 1 ? ' pk' : ''}" style="--j:${j}"></i>`).join('')}</span><em>${e.count}</em>`, ` style="--q:${i}"`)).join('')}</div>
          <span class="hf-knob" aria-hidden="true"><b></b></span></div>`; },
        live(k) {
          const m = k.qa('.hf-m'), kn = k.q('.hf-knob b'); let i = 0;
          k.every(2800, () => { i = (i + 1) % m.length; m.forEach((x, j) => x.classList.toggle('cur', j === i)); kn.style.setProperty('--a', (-120 + i * 60) + 'deg'); });
        },
      },
      // the jog dial, with a ring of all forty-one tools round it
      tools: {
        html: (H) => { const lead = H.X(H.T.toolLeads.cards[0].key), skip = new Set([lead.key, ...H.T.toolLeads.bars]);
          const ring = [...H.T.toolLeads.bars.map((k) => H.X(k)), ...H.T.tools.filter((e) => !skip.has(e.key))];
          return `<div class="hf-tools"><span class="hf-ring">${ring.map((e, i) => H.en(e, 'hf-rt' + (i < 4 ? ' bar' : ''), '<i></i>', ` data-n="${H.esc(e.label)}" style="--a:${(i * 360 / ring.length).toFixed(2)}deg;--p:${Math.min(1, e.count / 8).toFixed(2)}"`)).join('')}</span>
          ${DIAL}<div class="hf-tx">${H.en(lead, 'hf-tl', H.esc(lead.label) + H.sup(lead.count))}<span class="hf-ts">${H.T.toolLeads.bars.map((key) => H.en(H.X(key), 'ts')).join(' ')}</span></div></div>`; },
        live(k) {
          const r = k.qa('.hf-rt'); let i = 0;
          k.every(260, () => { r.forEach((x, j) => x.classList.toggle('run', j === i)); i = (i + 1) % r.length; });
        },
      },
      // the thirteen partners as a grille: one in the middle, six round it, six more
      credits: {
        html: (H) => { const C = H.T.credits, pos = [[0, 0]].concat(Array.from({ length: 6 }, (_, i) => [1, i * 60 - 90]), Array.from({ length: 6 }, (_, i) => [2, i * 60 - 60]));
          return `<div class="hf-cred"><span class="hf-cg">${C.map((e, i) => { const [ring, a] = pos[i], r = ring * 32;
            return H.en(e, 'av hf-av' + (i ? '' : ' cur'), `<img alt="" src="${H.esc(H.sm(H.S(e.studies[0]).pic))}">`, ` data-n="${H.esc(e.label)}" style="left:calc(50% + ${(r * Math.cos(rad(a))).toFixed(1)}px);top:calc(50% + ${(r * Math.sin(rad(a))).toFixed(1)}px);--ring:${ring}"`); }).join('')}</span>
          <div class="hf-cn" aria-hidden="true">${C.map((e, i) => `<span class="stk-i${i ? '' : ' on'}">${H.esc(e.label)}</span>`).join('')}</div></div>`; },
        live(k) {
          const a = k.qa('.hf-av'), n = k.qa('.hf-cn .stk-i'); let i = 0;
          k.every(2200, () => { i = (i + 1) % a.length; a.forEach((x, j) => x.classList.toggle('cur', j === i)); k.step(n, i, { kf: { opacity: [0, 1] }, out: { opacity: [1, 0] }, opt: { duration: 380 } }); });
        },
      },
      // the bottom bar: 01 /05, the section, its lede, on a ruler of the five
      about: {
        html: (H) => { const A = H.T.about;
          return `<div class="hf-about"><div class="hf-ar">${A.map((e, i) => H.en(e, 'hf-as' + (i ? '' : ' cur'), H.esc(e.label) + H.sup(e.count))).join('')}</div>
          <div class="hf-ab"><div class="hf-ct" aria-hidden="true"><i class="hf-pl">${ICON.play}</i><b class="hf-no">01</b><span>/${pad2(A.length)}</span></div>
            <div class="hf-at" aria-hidden="true">${A.map((e, i) => `<span class="stk-i${i ? '' : ' on'}"><b>${H.esc(e.label)}</b><em>${H.esc(e.lede)}</em></span>`).join('')}</div>
            <div class="hf-tp" aria-hidden="true"><i>${ICON.prev}</i><i>${ICON.next}</i></div></div></div>`; },
        live(k) {
          const s = k.qa('.hf-as'), t = k.qa('.hf-at .stk-i'), no = k.q('.hf-no'); let i = 0;
          k.every(3400, () => { i = (i + 1) % s.length; s.forEach((x, j) => x.classList.toggle('cur', j === i)); k.step(t, i, { kf: { opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, out: { opacity: [1, 0] }, opt: { duration: 480 } }); no.textContent = pad2(i + 1); });
        },
      },
    },
  });
})();
