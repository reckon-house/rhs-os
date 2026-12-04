/* cr-numeral "Count": Credits' heads and runs from window.TOC, each block
   over its count set as a Bodoni numeral; then the hover (kit/xref.js), the
   right side (kit/stage.js) and the numeral as a readout. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };

  // the treatments a run walks through (Credits'); each block starts at its own offset
  const SEQ = ['r', 'c', 'h', 'i', 'n', 'hi', 'r', 'i', 'c', 'h', 'r', 'n', 'i', 'h', 'c', 'hi', 'r', 'n'];
  const tr = (i, o) => 't-' + SEQ[(i + o) % SEQ.length];
  const run = (list, o, cls, inner) => `<p class="run ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(i, o)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  const cap = (l, k) => { const s = T.studies[k], w = workBy[k];
    return `<a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p>`; };

  const head = (h) => {
    const l = T.lines.find((x) => x.key === h.line);
    const pics = h.leads.map((k, i) => { const s = T.studies[k];
      return `<figure class="p${i + 1}" data-key="study/${k}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; }).join('');
    return `<div class="hd whole${h.leads.length > 1 ? ' two' : ''}">
      <a class="e w" data-key="${l.key}"><span class="l1">${h.l1}</span>${sup(l.count)}</a>
      <div class="row"><div class="cap"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(l, k)).join('')}</div>
      <div class="pics">${pics}</div></div>
    </div>`;
  };
  // a spread: the pinned stage (numeral, label), then the list set over it
  const spread = (id, no, name, count, cls, list) =>
    `<section class="sp sp-${id} ${cls}" data-count="${count}" data-no="${no}">
      <div class="stage"><div class="num" aria-hidden="true">${count}</div>
        <div class="lab"><i>${no}</i>${esc(name)}<b>${count}</b></div></div>
      <div class="list">${list}</div></section>`;

  // Count II (8 Nov 2026, his "instead of breaking them let's try it together
  // so it reads cleaner"): each discipline is one whole word on one line, all
  // six at one size, the size that lets the longest fill the measure (fitHeads)
  const HEADS = [
    { line: 'line/digital', l1: 'Digital', leads: ['ivy-park'] },
    { line: 'line/app', l1: 'Apps', leads: ['arc'] },
    { line: 'line/systems', l1: 'Systems', leads: ['sally-os', 'nordstrom-personalization'] },
    { line: 'line/creative', l1: 'Campaigns', leads: ['robert-rodriguez'] },
    { line: 'line/branding', l1: 'Branding', leads: ['amber-shockey-co'] },
    { line: 'line/interiors', l1: 'Interiors', leads: ['hill-country-kitchen'] },
  ];

  let h = `<div class="mark c">${esc(T.mark)}</div>`;
  // Count II: the cover's words lead the index (his "can we try taking the main
  // text from the content side and leading with it? ... it might read cleaner to
  // keep them together"): the byline and the statement, together, as the
  // index's opening; the cover keeps only its black (the reel, on the site)
  // The opening in Count's grammar (8 Nov 2026, his "how would you redesign it to
  // fit into the count look and feel?"): the ink sentence is set like a head
  // (Avenir Heavy at display size), the grey sentence like a head's deck (Bodoni
  // italic), the byline like a spread's label; and the four things the index is
  // "cross-referenced by" take the treatments and counts of their own sections
  // below, and scroll to them. ?open=cover keeps the cover's setting.
  const XS = { discipline: ['t-h', 6, '.hd.whole'], capability: ['t-c', T.capabilities.length, '.sp-caps'],
    figure: ['t-b', T.figures.length, '.sp-figs'], tool: ['t-n', T.tools.length, '.sp-tools'] };
  const grey = esc(T.statement.grey).replace(/\b(discipline|capability|figure|tool)\b/g, (w) =>
    `<a class="x ${XS[w][0]}" data-go="${XS[w][2]}">${w}<sup>${XS[w][1]}</sup></a>`);
  h += `<section class="lead"><div class="by">${T.byline.map((b, i) => `<span class="b${i}">${esc(b)}</span>`).join('')}</div>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="gr">${grey}</span></p></section>`;

  // Selected work (8 Nov 2026, his "we dont have a 'featured project' type of
  // section like we do on the current site - let's try some options within
  // count II"): the six lead studies the live index features (featuredStudies),
  // each with its discipline, picture, name, sentence and kind. ?feat=spread
  // (default): a spread over a drawn 6, set like a magazine's opening pages;
  // ?feat=cards: the live site's cards, two across; ?feat=heads: no section,
  // each discipline's lead grows into a feature under its word; ?feat=off: as
  // before. With a section, the heads drop their small lead captions.
  const FEAT = (location.search.match(/[?&]feat=(\w+)/) || [])[1] || 'spread';
  document.documentElement.setAttribute('data-feat', FEAT);
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const featItem = (f, i) => { const s = T.studies[f.k], w = workBy[f.k], l = T.lines.find((x) => x.key === LINE_OF[f.line]);
    return `<article class="ft ft-${i + 1}"><span class="ft-k">${esc(l ? l.label : '')}</span>
      <figure class="ft-p" data-key="${w.key}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>
      <a class="e ft-t" data-key="${w.key}">${esc(w.label)}</a><p class="ft-s">${esc(f.text)}</p><span class="ft-c">${esc(s.kind)}</span></article>`; };
  const feats = T.featuredStudies.map(featItem).join('');
  if (FEAT === 'spread') h += `<section class="sp sp-feat line" data-count="${T.featuredStudies.length}" data-no="01">
      <div class="stage"><div class="num" aria-hidden="true">${T.featuredStudies.length}</div>
        <div class="lab"><i>01</i>Selected work<b>${T.featuredStudies.length}</b></div></div>
      <div class="list"><div class="feats">${feats}</div></div></section>`;
  if (FEAT === 'cards') h += `<section class="feat-cards"><div class="fc-lab">Selected work<b>${T.featuredStudies.length}</b></div><div class="cards">${feats}</div></section>`;

  // Digital, then Work over 31
  h += head(HEADS[0]);
  h += spread('work', '02', 'Work', 31, 'two', run(T.work, 0, 'run-work', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) }));

  // Apps, then About around 5 (Years moved down, 8 Nov 2026: his "instead of a
  // years section so high on the page let's flip it much lower. the bigger
  // sections are more important")
  h += head(HEADS[1]);
  h += `<section class="sp sp-about wrap" data-count="5" data-no="03"><div class="lab"><i>03</i>About<b>5</b></div>
    <div class="five num5" aria-hidden="true"></div>
    <div class="abouts">${T.about.map((a, i) =>
      `<div><a class="e ${tr(i, 7)}" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="c">${esc(a.lede)}</p></div>`).join('')}</div></section>`;

  // Systems, then Figures over an outlined 60, the four leads as footnotes
  h += head(HEADS[2]);
  const fb = byKey('figures');
  h += spread('figs', '04', 'Figures', 60, 'two line', run(T.figures, 5, 'run-figs') +
    `<div class="fn two">${T.figureLeads.map((f) => `<div><a class="e" data-key="${f.key}">${esc(f.label)}${sup(fb[f.key].count)}</a><p class="c">${esc(f.text)}</p></div>`).join('')}</div>`);

  // Campaigns, then Capabilities over an outlined 63, the two cards as footnotes
  h += head(HEADS[3]);
  const cb = byKey('capabilities');
  h += spread('caps', '05', 'Capabilities', 63, 'two line far', run(T.capabilities, 9, 'run-caps') +
    `<div class="fn two">${T.capabilityLeads.cards.map((c) => `<div><a class="e" data-key="${c.key}">${esc(c.label)}${sup(cb[c.key].count)}</a><p class="c">${esc(c.text)}</p></div>`).join('')}</div>`);

  // Branding, then Tools over an outlined 41, Claude Code as the footnote
  h += head(HEADS[4]);
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += spread('tools', '06', 'Tools', 41, 'two line', run(T.tools, 2, 'run-tools') +
    `<div class="fn one"><div><a class="e" data-key="${card.key}">${esc(card.label)}${sup(tb[card.key].count)}</a><p class="c">${esc(card.text)}</p></div></div>`);

  // Interiors, then Years over 14, then the credits over an italic 13 to close
  h += head(HEADS[5]);
  h += spread('years', '07', 'Years', 14, 'two', run(T.years, 3, 'run-years'));
  const cg = T.groups.find((g) => g.id === 'credits');
  h += spread('cred', '08', cg.name, 13, 'two it far', run(T.credits, 4, 'run-cred'));

  toc.innerHTML = h;

  // one size for all six heads: the size at which the widest word fills the
  // measure, so every head reads whole on one line
  const fitHeads = () => {
    const ws = [...toc.querySelectorAll('.hd.whole .w .l1')];
    if (!ws.length) return;
    toc.style.setProperty('--hw', '100px');
    const avail = toc.clientWidth - 2 * parseFloat(getComputedStyle(toc).getPropertyValue('--pad')) - 26;
    const widest = Math.max(...ws.map((w) => w.getBoundingClientRect().width));
    toc.style.setProperty('--hw', Math.floor(100 * avail / widest) + 'px');
    if (window.STAGE && STAGE.redraw) STAGE.redraw();
  };
  fitHeads();
  // the opening's four cross-reference words scroll to their sections
  toc.querySelectorAll('.lead .x').forEach((a) => a.addEventListener('click', () => {
    const t = toc.querySelector(a.dataset.go); if (!t) return;
    toc.scrollTo({ top: t.offsetTop - 24, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  if (document.fonts) document.fonts.ready.then(fitHeads);
  addEventListener('resize', fitHeads);
  XR.init({ root: toc, wires: false, dimDefault: false });
  const cover = document.querySelector('.cover');
  STAGE.init({ toc, cover, node: 'head' });

  // About's 5: drawn on a canvas in the same cut, which is both the picture
  // the float shows and the shape the ledes wrap (shape-outside reads alpha)
  const five = toc.querySelector('.num5');
  const drawFive = () => {
    const flip = document.documentElement.hasAttribute('data-flip');
    const dpr = Math.min(2, devicePixelRatio || 1);
    // the glyph stands 105vh tall and bleeds off the outer edge, so half of it shows
    const target = innerHeight * 1.05, vis = toc.clientWidth * 0.5;
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = '400 100px "Bodoni Moda"';
    const m0 = probe.measureText('5');
    const fs = target / ((m0.actualBoundingBoxAscent + m0.actualBoundingBoxDescent) / 100);
    probe.font = `400 ${fs}px "Bodoni Moda"`;
    const m = probe.measureText('5');
    const gw = Math.ceil(m.actualBoundingBoxRight + m.actualBoundingBoxLeft), gh = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
    const c = document.createElement('canvas'); c.width = Math.round(gw * dpr); c.height = Math.round(gh * dpr);
    const x = c.getContext('2d'); x.scale(dpr, dpr);
    x.font = `400 ${fs}px "Bodoni Moda"`; x.fillStyle = '#000'; x.textBaseline = 'alphabetic';
    x.fillText('5', m.actualBoundingBoxLeft, m.actualBoundingBoxAscent);
    const url = c.toDataURL('image/png');
    five.style.width = gw + 'px'; five.style.height = gh + 'px';
    five.style.marginLeft = flip ? '30px' : -(gw - vis) + 'px';
    five.style.marginRight = flip ? -(gw - vis) + 'px' : '30px';
    five.style.backgroundImage = `url(${url})`; five.style.shapeOutside = `url(${url})`;
    if (window.STAGE && STAGE.redraw) STAGE.redraw();
  };
  const ready = document.fonts ? document.fonts.load('400 200px "Bodoni Moda"') : Promise.resolve();
  ready.then(drawFive);
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawFive, 150); });

  // the numeral is a readout: rest on an entry and its block's figure inks in
  // and becomes that entry's count of work; a study shows its year, fitted
  const swap = (el, text, fit) => {
    el.classList.add('swap'); el.textContent = text;
    el.classList.toggle('fit', !!fit);
    el.style.fontSize = fit ? `min(var(--num), calc((100cqw - 2 * var(--pad)) / ${fitEm(text).toFixed(3)}))` : '';
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('swap')));
  };
  // Bodoni Moda's digit advances in em, with the numeral's -0.03em tracking
  const DW = [0.6195, 0.4345, 0.5495, 0.5205, 0.5945, 0.5, 0.5595, 0.5045, 0.5495, 0.5595];
  const meas = document.createElement('canvas').getContext('2d');
  const fitEm = (n) => /^\d+$/.test(String(n)) ? [...String(n)].reduce((a, c) => a + (DW[+c] || 0.55) - 0.03, 0)
    : (meas.font = '400 100px "Bodoni Moda"', meas.measureText(String(n)).width / 100 - 0.03 * String(n).length + 0.04);
  const restore = (sp) => {
    sp.classList.remove('ink');
    const num = sp.querySelector('.num'); if (!num) return;
    if (num.textContent !== sp.dataset.count || num.classList.contains('fit')) swap(num, sp.dataset.count, false);
  };
  // What a study shows in the readout (8 Nov 2026, his "i like the idea of a
  // larger text visual here but i dont think the year is the right thing to
  // focus in on - sometimes it can make things even feel old"). Default: the
  // study's own figure, set big in Bodoni (A.R.C. ~8 hours, Faux Reel 4.8KB):
  // one that belongs to it alone, else the most particular one it shares
  // ... then, 8 Nov, his "is it more type/category vs number or year?": the
  // default is now the study's own figure where it has one (one it alone
  // carries, or one its sentence names), else its kind line, what the work
  // was (Capitan Boot Co. Branding, design). ?study=kind: always the kind;
  // ?study=line: the discipline; ?study=links: how many entries light up
  // with it; ?study=year: the year, as before.
  const STUDY = (location.search.match(/[?&]study=(\w+)/) || [])[1] || 'figure';
  const GROUPS = ['lines', 'years', 'about', 'figures', 'capabilities', 'tools', 'credits'];
  const touching = (k) => GROUPS.reduce((n, g) => n + T[g].filter((e) => e.studies.includes(k)).length, 0);
  const leadFig = new Set(T.figureLeads.map((f) => f.key));
  // the study's own words first: a figure its lead sentence names wins
  const said = (k) => { const s = T.studies[k], f = T.featuredStudies.find((x) => x.k === k);
    return [s.fact, s.rest, f && f.text].join(' ').toLowerCase(); };
  const inWords = (k, f) => said(k).includes(f.label.toLowerCase());
  const figureOf = (k) => T.figures.filter((f) => f.studies.includes(k))
    .sort((a, b) => (inWords(k, b) - inWords(k, a)) || (a.studies.length - b.studies.length) || (leadFig.has(b.key) - leadFig.has(a.key))
      || (/^[~$\d]/.test(b.label) - /^[~$\d]/.test(a.label)) || (a.label.length - b.label.length))[0];
  const lineOf = (k) => { const l = T.lines.find((x) => x.studies.includes(k)); return l ? l.label : ''; };
  const studyReadout = (k) => {
    if (STUDY === 'year') return String(T.studies[k].year);
    if (STUDY === 'links') return String(touching(k));
    // ?study=kind: what the work was, the study's own kind line (Interior design, kitchen)
    if (STUDY === 'kind') return T.studies[k].kind;
    // ?study=line: the discipline it sits under (Interiors)
    if (STUDY === 'line') return lineOf(k) || T.studies[k].kind;
    // a figure only when it is the study's own (it alone carries it, or its
    // sentence names it); otherwise what the work was, its kind line
    const f = figureOf(k);
    return f && (f.studies.length === 1 || inWords(k, f)) ? f.label : T.studies[k].kind;
  };
  let curSp = null;
  toc.addEventListener('xr:show', (ev) => {
    const { key, el } = ev.detail, sp = el.closest('.sp');
    if (curSp && curSp !== sp) restore(curSp);
    curSp = sp; if (!sp || sp.classList.contains('wrap')) return;
    const num = sp.querySelector('.num'), isStudy = key.startsWith('study/');
    sp.classList.add('ink');
    const n = isStudy ? studyReadout(key.slice(6)) : String(XR.studiesOf(key).filter((k) => T.studies[k]).length);
    const fit = n.length > 2;
    if (num.textContent !== n || num.classList.contains('fit') !== fit) swap(num, n, fit);
  });
  toc.addEventListener('xr:clear', () => { if (curSp) restore(curSp); curSp = null; });
})();
