/* cr-vertical "Spine": eight spreads from window.TOC, each with its name
   standing up the outer edge, Credits' runs beside it; then the hover
   (kit/xref.js) and the right side (kit/stage.js). Only the site's own words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };
  const group = (id) => T.groups.find((g) => g.id === id);
  const pad = (n) => String(n).padStart(2, '0');
  const N = 8;

  // the treatments a run walks through: no two neighbours alike, never two
  // serifs in a row, and the walk wraps cleanly; each run starts at its own offset
  const SEQ = ['r', 'bc', 'h', 'bi', 'n', 'c', 'b', 'hi', 'r', 'bc', 'i', 'h', 'bi', 'c', 'r', 'b', 'n', 'hi', 'bc', 'i', 'h', 'r', 'bi', 'c'];
  const tr = (i, o) => 't-' + SEQ[(i + o) % SEQ.length];
  const run = (list, o, cls, inner) => `<p class="run ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(i, o)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  const E = (e, cls, inner) => `<a class="e ${cls || ''}" data-key="${e.key}">${inner != null ? inner : esc(e.label) + sup(e.count)}</a>`;
  // a spread: the vertical word in its band (fit = its length as a share of the
  // screen's height; top = anchored at the head so the crop falls at the foot),
  // then the body, then the folios
  const sp = (i, word, face, fit, body, name, n) => `<section class="sp sp-${i}">
    <div class="band c"><h2 class="vw ${face}" data-fit="${fit}">${word}</h2></div>
    <div class="body">${body}<div class="fo fo-in c">${esc(name)}${sup(n)}</div><div class="fo fo-out c">${pad(i)} / ${N}</div></div>
  </section>`;
  let h = '';

  // 01 What I Make: six spines, each on its lead picture, the leads' words beneath
  const LINES = group('lines');
  h += sp(1, esc(LINES.name), 'boi', 1, `<div class="mark c">${esc(T.mark)}</div>
    <div class="spines">${T.lines.map((l, i) => { const s = T.studies[l.lead];
      return `<div class="spine">${E(l, tr(i, 2))}<figure class="c"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure></div>`; }).join('')}</div>
    <div class="caps">${T.lines.map((l) => { const s = T.studies[l.lead], w = workBy[l.lead];
      return `<div><p class="sent c">${esc(l.sentence)}</p>${E(w, '', esc(w.label))}<span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(l.lead))}</p></div>`; }).join('')}</div>`,
    LINES.name, LINES.count);

  // 02 Work: the run hung from the top, the years as superiors
  h += sp(2, 'Work', 'sans', 1, run(T.work, 0, '', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) }), 'Work', 31);

  // 03 Years: the word hangs from the head at three quarters; the years stand as a picket at the foot
  h += sp(3, 'Years', 'bo4 top', 0.72, `<div class="picket">${T.years.map((y, i) => E(y, tr(i, 3))).join('')}</div>`, 'Years', 14);

  // 04 About: reads downward; the five entries as a book page with their ledes
  h += sp(4, 'About', 'sans down', 1, `<div class="abouts">${T.about.map((a, i) =>
    `<div>${E(a, tr(i, 7))}<p class="c">${esc(a.lede)}</p></div>`).join('')}</div>`, 'About', 5);

  // 05 Figures: cut by the top of the page, pinned while the run scrolls; the leads as footnotes
  const fb = byKey('figures');
  h += sp(5, 'Figures', 'boi', 1.16, `${run(T.figures, 5, '')}
    <div class="fn">${T.figureLeads.map((f) => `<div>${E(fb[f.key], '', esc(f.label) + sup(fb[f.key].count))}<p class="c">${esc(f.text)}</p></div>`).join('')}</div>`, 'Figures', 60);

  // 06 Capabilities: the long word at exactly the height, the run justified, the two cards as footnotes
  const cb = byKey('capabilities');
  h += sp(6, 'Capabilities', 'sans', 1, `${run(T.capabilities, 9, '')}
    <div class="fn two">${T.capabilityLeads.cards.map((c) => `<div>${E(cb[c.key], '', esc(c.label) + sup(cb[c.key].count))}<p class="c">${esc(c.text)}</p></div>`).join('')}</div>`, 'Capabilities', 63);

  // 07 Tools: a regular-weight word, Claude Code as the card, the run centred
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += sp(7, 'Tools', 'sans4', 1, `<div class="card">${E(tb[card.key], '', esc(card.label) + sup(tb[card.key].count))}<p class="c">${esc(card.text)}</p></div>
    ${run(T.tools.filter((t) => t.key !== card.key), 2, 'ctr')}`, 'Tools', 41);

  // 08 Worked With: larger than the page, cut at the head; the names large
  const cg = group('credits');
  h += sp(8, 'Worked With', 'sans', 1.3, `${run(T.credits, 4, '')}<div class="lab c">${esc(cg.name)}</div>`, 'Worked With', 13);

  toc.innerHTML = h;

  // fit every vertical word to the screen's height (times its share), then
  // measure the word's ink on a canvas and give its band exactly that width:
  // the line box is not the ink (a Didone's ascenders and descenders run past
  // it, a heavy sans fills less of it), so the box is offset so the ink, not
  // the box, sits on the margin
  const ctx = document.createElement('canvas').getContext('2d'), M = 28;
  const flipped = () => document.documentElement.hasAttribute('data-flip');
  const ink = (el, fs) => {
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    const m = ctx.measureText(el.textContent), L = parseFloat(cs.lineHeight) || fs * 1.1;
    if (m.fontBoundingBoxAscent == null || m.actualBoundingBoxAscent == null) return { w: fs * 0.9, over: 0, under: 0 };
    const lead = (L - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2;
    return { w: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
      over: lead + (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent),     // box edge to the ink on the glyphs' top side
      under: lead + (m.fontBoundingBoxDescent - m.actualBoundingBoxDescent) }; // box edge to the ink on the baseline side
  };
  // a word reading up (vertical-rl turned round) has its glyph tops on the box's left; reading down, on its right.
  // side is the edge the ink sits against: the index's band takes its outer edge, the cover's name takes its own outer edge
  const place = (el, fs, down, host, prop, side) => {
    const k = ink(el, fs), offL = down ? k.under : k.over, offR = down ? k.over : k.under;
    if (side === 'right') { el.style.right = (M - offR).toFixed(1) + 'px'; el.style.left = 'auto'; }
    else { el.style.left = (M - offL).toFixed(1) + 'px'; el.style.right = 'auto'; }
    host.style.setProperty(prop, Math.round(M + k.w + 18) + 'px');
  };
  const fitBands = () => {
    const H = toc.clientHeight;
    toc.querySelectorAll('.band').forEach((b) => {
      const w = b.querySelector('.vw'), f = parseFloat(w.dataset.fit || 1);
      w.style.fontSize = '100px';
      const len = w.getBoundingClientRect().height || 1;
      const fs = (100 * H * f) / len;
      w.style.fontSize = fs.toFixed(1) + 'px';
      place(w, fs, w.classList.contains('down'), b, '--bw', flipped() ? 'right' : 'left');
    });
    if (window.STAGE && STAGE.redraw) STAGE.redraw();
  };
  fitBands();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBands);
  addEventListener('resize', fitBands);

  XR.init({ root: toc, wires: false, dimDefault: false });
  const cover = document.querySelector('.cover');
  STAGE.init({ toc, cover, node: 'head' });

  // the focus's name stands up the cover's outer edge, fitted to its height
  toc.addEventListener('xr:show', () => {
    const n = cover.querySelector('.stg-n'), stg = cover.querySelector('.stg'); if (!n) return;
    n.style.fontSize = '100px';
    const len = n.getBoundingClientRect().height || 1, H = cover.clientHeight - 56;
    const fs = Math.min(260, (100 * H) / len);
    n.style.fontSize = fs.toFixed(1) + 'px';
    place(n, fs, false, stg, '--nbw', flipped() ? 'left' : 'right');
    STAGE.redraw();
  });
})();
