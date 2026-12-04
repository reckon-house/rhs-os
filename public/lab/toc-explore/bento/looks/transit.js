/* Transit (round fifteen): the cards in the manner of his AI OS references
   (Slava Kornilov's iPhone Fold screens): big tight bold type in two tones,
   black over grey; round coloured bullets like a subway map; the black
   "05 Mix" box with two tape reels; the picture card under a big red word;
   the red list with arrows; the red "Exit" card; the sunburst; the watch;
   the "Create New Style" bar with its big arrow. Avenir Next Bold stands in
   for their grotesque. Only the index's own words.

   Alive at rest: the black words walk along the What I Make headline and
   their bullets hop; the reels turn and the box takes the next figure; the
   Work picture drifts and the next study comes up; the Years arrows turn
   over in a wave; the red card takes the next lead capability; the sunburst
   turns; the watch shows each partner in turn; the About bar walks its
   sections. */
(function () {
  const rad = (a) => (a * Math.PI) / 180;
  const pt = (a, r) => `${(Math.cos(rad(a)) * r).toFixed(2)},${(Math.sin(rad(a)) * r).toFixed(2)}`;
  // a tape reel: a white disc with three windows and a hub
  const wedge = (a, w, r0, r1) => `M${pt(a - w, r0)} L${pt(a - w, r1)} A${r1},${r1} 0 0 1 ${pt(a + w, r1)} L${pt(a + w, r0)} A${r0},${r0} 0 0 0 ${pt(a - w, r0)}Z`;
  const REEL = `<svg class="tr-reel" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="49" fill="currentColor"/>
    <g fill="var(--bg)" stroke="var(--bg)" stroke-width="7" stroke-linejoin="round">${[-90, 30, 150].map((a) => `<path d="${wedge(a, 24, 19, 36)}"/>`).join('')}</g>
    <circle r="10" fill="var(--bg)"/><path d="M0,-6 L5.2,3 L-5.2,3Z" fill="currentColor"/></svg>`;
  // the sunburst behind the Tools card
  const SUN = `<svg class="tr-sun" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({ length: 48 }, (_, i) => `<path d="M${pt(i * 7.5 - 1.6, 24)} L${pt(i * 7.5 - 0.5, 99)} L${pt(i * 7.5 + 0.5, 99)} L${pt(i * 7.5 + 1.6, 24)}Z"/>`).join('')}</svg>`;
  const ARROW = (cls = '') => `<svg class="tr-ar ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8.5 6H18v9.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"/></svg>`;
  const BUL = ['#F6CF1D', '#B7A6F4', '#F2509E', '#2BB04B', '#F26B1D', '#D9D3C7'];
  const two = (s) => { const i = s.indexOf(' '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1)]; };

  LOOKS.add('transit', {
    name: 'Transit',
    faces: {
      lines: {
        html: (H) => `<div class="tr-lines"><div class="tr-2t">${H.T.lines.map((e, i) => H.en(e, 'tw' + (i < 2 ? ' k' : ''), H.esc(e.label) + H.sup(e.count))).join(' ')}</div>
          <div class="tr-bul" aria-hidden="true">${H.T.lines.map((e, i) => `<i class="bu${i < 2 ? ' k' : ''}" style="--b:${BUL[i]}">${H.esc(e.label[0])}</i>`).join('')}</div></div>`,
        live(k) {
          const w = k.qa('.tw'), b = k.qa('.bu'); let i = 0;
          k.every(2300, () => {
            i = (i + 1) % w.length;
            w.forEach((x, j) => x.classList.toggle('k', j === i || j === (i + 1) % w.length));
            b.forEach((x, j) => { const on = j === i || j === (i + 1) % w.length; x.classList.toggle('k', on);
              if (j === (i + 1) % w.length) x.animate({ transform: ['translateY(0)', 'translateY(-9px)', 'translateY(0)'] }, { duration: 520, easing: 'cubic-bezier(.3,1.6,.5,1)' }); });
          });
        },
      },
      figures: {
        html: (H) => `<div class="tr-fig"><div class="tr-top"><span class="tr-cir"></span><span class="tr-box">${H.T.figureLeads.map((e, i) => H.en(e, 'stk-i fv' + (i ? '' : ' on'), `<b>${H.esc(two(e.label)[0])}</b>`)).join('')}</span></div>
          <div class="tr-reels">${REEL}${REEL}</div>
          <div class="tr-foot"><span class="tr-fl">${ARROW('l')}<span>Figures</span></span><span class="tr-fu" aria-hidden="true">${H.T.figureLeads.map((e, i) => `<span class="stk-i${i ? '' : ' on'}">${H.esc(two(e.label)[1])}</span>`).join('')}</span>
          <span class="tr-ix" aria-hidden="true"><b>01</b>/${String(H.T.figureLeads.length).padStart(2, '0')}</span></div></div>`,
        live(k) {
          const v = k.qa('.fv'), u = k.qa('.tr-fu .stk-i'), ix = k.q('.tr-ix b'); let i = 0;
          k.every(4200, () => {
            i = (i + 1) % v.length;
            k.step(v, i, { kf: { transform: ['translateY(100%)', 'none'] }, out: { transform: ['none', 'translateY(-100%)'] }, opt: { duration: 560, easing: 'cubic-bezier(.7,0,.2,1)' } });
            k.step(u, i, { kf: { opacity: [0, 1] }, out: { opacity: [1, 0] }, opt: { duration: 400 } });
            ix.textContent = String(i + 1).padStart(2, '0');
          });
        },
      },
      work: {
        html: (H) => `<div class="tr-work"><div class="tr-wr"><span class="tr-wt" aria-hidden="true">${H.featured.map((w, i) => `<span class="stk-i${i ? '' : ' on'}"><b>${H.esc(H.S(w.k).title)}</b><em>${H.esc(H.S(w.k).kind)}</em></span>`).join('')}</span>
          <span class="tr-pg" aria-hidden="true">${H.featured.map((w, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</span></div>
          <div class="tr-pics">${H.featured.map((w, i) => H.en(w, 'stk-i pic' + (i ? '' : ' on'), `<img alt="" src="${H.esc(H.S(w.k).pic)}">`, ` data-n="${H.esc(w.label)}"`)).join('')}
          <span class="tr-in" aria-hidden="true">${H.featured.map((w, i) => `<img class="stk-i${i ? '' : ' on'}" alt="" src="${H.esc(H.sm(H.S(H.featured[(i + 1) % H.featured.length].k).pic))}">`).join('')}</span></div></div>`,
        live(k) {
          const p = k.qa('.tr-pics > .pic'), t = k.qa('.tr-wt .stk-i'), n = k.qa('.tr-in .stk-i'), g = k.qa('.tr-pg i'); let i = 0;
          k.every(5200, () => {
            i = (i + 1) % p.length;
            k.step(p, i, { kf: { clipPath: ['inset(0 0 0 100% round 14px)', 'inset(0 0 0 0 round 14px)'] }, opt: { duration: 900, easing: 'cubic-bezier(.7,0,.2,1)' } });
            k.step(t, i, { kf: { opacity: [0, 1], transform: ['translateY(8px)', 'none'] } });
            k.step(n, i, { kf: { opacity: [0, 1], transform: ['scale(.8)', 'none'] }, opt: { delay: 300, fill: 'backwards' } });
            g.forEach((x, j) => x.classList.toggle('on', j <= i));
          });
        },
      },
      years: {
        html: (H) => `<div class="tr-years"><div class="tr-yl">${H.T.years.map((e, i) => H.en(e, 'yr2', `<i class="d">${e.count}</i><span class="y">${e.label}</span><b class="a${i % 2 ? '' : ' l'}" style="--i:${i}">${ARROW()}</b>`)).join('')}</div></div>`,
        live(k) {
          const a = k.qa('.yr2 .a'); let f = false;
          k.every(3600, () => { f = !f; a.forEach((x) => x.classList.toggle('fl', f)); });
        },
      },
      capabilities: {
        html: (H) => { const L = H.T.capabilityLeads.list.map((key) => H.X(key));
          return `<div class="tr-caps"><div class="tr-red"><span class="tr-cw">${L.map((e, i) => H.en(e, 'stk-i cw' + (i ? '' : ' on'))).join('')}</span></div>
          <div class="tr-row"><span class="tr-pan"><i class="bu tr-cc" style="--b:#F6CF1D" aria-hidden="true">${L.map((e, i) => `<span class="stk-i${i ? '' : ' on'}">${e.count}</span>`).join('')}</i></span>
          <span class="tr-pan"><i class="bu tr-ca" style="--b:#000" aria-hidden="true">${ARROW()}</i></span></div></div>`; },
        live(k) {
          const w = k.qa('.cw'), c = k.qa('.tr-cc .stk-i'), ar = k.q('.tr-ca svg'); let i = 0;
          k.every(3400, () => {
            i = (i + 1) % w.length;
            k.step(w, i, { kf: { transform: ['translateY(105%)', 'none'] }, out: { transform: ['none', 'translateY(-105%)'] }, opt: { duration: 600, easing: 'cubic-bezier(.7,0,.2,1)' } });
            k.step(c, i, { kf: { transform: ['translateY(110%)', 'none'] }, out: { transform: ['none', 'translateY(-110%)'] }, opt: { duration: 600, delay: 80, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'backwards' } });
            ar.animate({ transform: ['rotate(0deg)', 'rotate(360deg)'] }, { duration: 760, easing: 'cubic-bezier(.6,0,.2,1)' });
          });
        },
      },
      tools: {
        html: (H) => { const lead = H.X(H.T.toolLeads.cards[0].key);
          return `<div class="tr-tools">${SUN}<img class="tr-ph" alt="" aria-hidden="true" src="${H.esc(H.sm(H.S('arc').pic2 || H.S('arc').pic))}">
          <div class="tr-tx">${H.en(lead, 'tl', H.esc(lead.label) + H.sup(lead.count))}<span class="tr-ts">${H.T.toolLeads.bars.map((key) => { const e = H.X(key); return H.en(e, 'ts'); }).join(' ')}</span></div></div>`; },
      },
      credits: {
        html: (H) => `<div class="tr-cred"><div class="tr-watch" aria-hidden="true"><span class="tr-wf">${H.T.credits.map((e, i) => `<img class="stk-i${i ? '' : ' on'}" alt="" src="${H.esc(H.sm(H.S(e.studies[0]).pic))}">`).join('')}</span><i class="tr-crown"></i></div>
          <div class="tr-wn" aria-hidden="true">${H.T.credits.map((e, i) => `<span class="stk-i${i ? '' : ' on'}">${H.esc(e.label)}</span>`).join('')}</div>
          <div class="tr-avs">${H.T.credits.map((e, i) => H.en(e, 'av' + (i ? '' : ' cur'), `<img alt="" src="${H.esc(H.sm(H.S(e.studies[0]).pic))}">`, ` data-n="${H.esc(e.label)}"`)).join('')}</div></div>`,
        live(k) {
          const f = k.qa('.tr-wf .stk-i'), n = k.qa('.tr-wn .stk-i'), a = k.qa('.tr-avs .av'); let i = 0;
          k.every(2600, () => {
            i = (i + 1) % f.length;
            k.step(f, i, { kf: { opacity: [0, 1], transform: ['scale(1.25)', 'none'] }, opt: { duration: 700 } });
            k.step(n, i, { kf: { opacity: [0, 1] } });
            a.forEach((x, j) => x.classList.toggle('cur', j === i));
          });
        },
      },
      about: {
        html: (H) => `<div class="tr-about"><div class="tr-mid"><div class="tr-2t">${H.T.about.map((e, i) => H.en(e, 'tw' + (i ? '' : ' k'), H.esc(e.label) + H.sup(e.count))).join(' ')}</div>
          <div class="tr-led" aria-hidden="true">${H.T.about.map((e, i) => `<p class="stk-i${i ? '' : ' on'}">${H.esc(e.lede)}</p>`).join('')}</div></div>
          <span class="tr-big" aria-hidden="true">${ARROW()}</span></div>`,
        live(k) {
          const w = k.qa('.tw'), l = k.qa('.tr-led .stk-i'); let i = 0;
          k.every(3000, () => { i = (i + 1) % w.length; w.forEach((x, j) => x.classList.toggle('k', j === i)); k.step(l, i, { kf: { opacity: [0, 1], transform: ['translateY(6px)', 'none'] } }); });
        },
      },
    },
  });
})();
