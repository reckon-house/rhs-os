/* Sleeves (round fifteen): every card a picture, like a record sleeve, from
   the picture cards in his references ("Nature", "Organize the mailbox",
   "03 Bild / Music"): a study's picture to the edges, the section's pill
   and count over it, and the entry it shows set big in two tones, white
   and grey, the biggest cropped by the card's foot. Only the index's own
   words; the pictures are the studies each entry points to.

   Alive at rest: each card plays its own entries, one picture after
   another (the six lines, the four lead figures, the six featured studies,
   the fourteen years, the five lead capabilities, Claude Code and the
   four, the thirteen partners, the five About sections), each picture
   drifting while it shows. The cards keep their own time, so they never
   change together. */
(function () {
  const pad2 = (n) => String(n).padStart(2, '0');
  const two = (s) => { const i = s.indexOf(' '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 1)]; };
  // what each card plays: the entry, the study whose picture it shows, the big words and the small ones
  const ITEMS = {
    lines: (H) => H.T.lines.map((e) => ({ e, k: e.lead, big: e.label, sub: e.sentence })),
    figures: (H) => H.T.figureLeads.map((e) => { const [a, b] = two(e.label); return { e, ks: H.X(e.key).studies || [], big: a, sub: b }; }),
    work: (H) => H.featured.map((w) => ({ e: w, k: w.k, big: H.S(w.k).title, sub: H.S(w.k).kind })),
    years: (H) => H.T.years.map((e) => ({ e, ks: e.studies, big: e.label, sub: e.studies.map((k) => H.label(k)).join(', ') })),
    capabilities: (H) => H.T.capabilityLeads.list.map((key) => { const e = H.X(key); return { e, ks: e.studies, big: e.label, sub: e.studies.slice(0, 3).map((k) => H.label(k)).join(', ') }; }),
    tools: (H) => [H.T.toolLeads.cards[0].key, ...H.T.toolLeads.bars].map((key) => { const e = H.X(key); return { e, ks: e.studies, big: e.label, sub: e.studies.map((k) => H.label(k)).join(', ') }; }),
    credits: (H) => H.T.credits.map((e) => ({ e, ks: e.studies, big: e.label, sub: e.studies.map((k) => H.label(k)).join(', ') })),
    about: (H) => H.T.about.map((e) => ({ e, ks: e.studies || [], big: e.label, sub: e.lede })),
  };
  // the first picture of each card differs from every other card's, and a card never shows one picture twice
  const pick = (L, H, seen) => L.forEach((it, i) => {
    const c = it.ks ? it.ks.filter((k) => H.S(k)) : [];
    const k = c.find((k) => !seen.has(k) && !L.some((o, j) => j < i && o.k === k)) || c[0] || it.k;
    it.k = k; if (i === 0 && k) seen.add(k);
  });
  const SEEN = new Set();
  const PACE = { lines: 4300, figures: 4700, work: 5100, years: 2900, capabilities: 3900, tools: 4500, credits: 3300, about: 5500 };
  const face = (g) => ({
    html: (H) => { const L = ITEMS[g](H); pick(L, H, SEEN);
      return `<div class="sl"><span class="sl-pics" aria-hidden="true">${L.map((it, i) => it.k && H.S(it.k)
        ? `<img class="stk-i${i ? '' : ' on'}" alt="" loading="${i ? 'lazy' : 'eager'}" src="${H.esc(g === 'work' || g === 'figures' || g === 'lines' ? H.S(it.k).pic : H.sm(H.S(it.k).pic))}">`
        : `<i class="stk-i sl-none${i ? '' : ' on'}"></i>`).join('')}</span>
        <div class="sl-tx">${L.map((it, i) => H.en(it.e, 'stk-i sl-w' + (i ? '' : ' on'), `<em>${H.esc(it.sub || '')}</em><b>${H.esc(it.big)}</b>`)).join('')}</div>
        <span class="sl-ix" aria-hidden="true"><b>01</b>/${pad2(L.length)}</span></div>`; },
    live(k) {
      const p = k.qa('.sl-pics .stk-i'), w = k.qa('.sl-w'), ix = k.q('.sl-ix b'); let i = 0;
      // each card starts at its own moment
      setTimeout(() => k.every(PACE[g], () => {
        i = (i + 1) % w.length;
        k.step(p, i, { kf: { clipPath: ['inset(100% 0 0 0)', 'inset(0 0 0 0)'] }, opt: { duration: 900, easing: 'cubic-bezier(.7,0,.2,1)' } });
        k.step(w, i, { kf: { transform: ['translateY(40px)', 'none'], opacity: [0, 1] }, out: { opacity: [1, 0], transform: ['none', 'translateY(-14px)'] }, opt: { duration: 700, delay: 220, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' } });
        ix.textContent = pad2(i + 1);
      }), (Object.keys(PACE).indexOf(g) * 530) % 2400);
    },
  });
  LOOKS.add('sleeves', { name: 'Sleeves', faces: Object.fromEntries(Object.keys(ITEMS).map((g) => [g, face(g)])) });
})();
