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
    return `<div class="hd cap-${h.cap}${h.leads.length > 1 ? ' two' : ''}">
      <div class="stack"><a class="e w${h.l2 ? '' : ' l1-only'}" data-key="${l.key}"><span class="l1">${h.l1}${h.l2 ? '' : sup(l.count)}</span>${h.l2 ? `<span class="l2">${h.l2}${sup(l.count)}</span>` : ''}</a>
      ${pics}</div>
      <div class="cap"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(l, k)).join('')}</div>
    </div>`;
  };
  // a spread: the pinned stage (numeral, label), then the list set over it
  const spread = (id, no, name, count, cls, list) =>
    `<section class="sp sp-${id} ${cls}" data-count="${count}" data-no="${no}">
      <div class="stage"><div class="num" aria-hidden="true">${count}</div>
        <div class="lab"><i>${no}</i>${esc(name)}<b>${count}</b></div></div>
      <div class="list">${list}</div></section>`;

  const HEADS = [
    { line: 'line/digital', l1: 'Digi', l2: 'tal', leads: ['ivy-park'], cap: 'left' },
    { line: 'line/app', l1: 'Apps', leads: ['arc'], cap: 'below' },
    { line: 'line/systems', l1: 'Sys', l2: 'tems', leads: ['sally-os', 'nordstrom-personalization'], cap: 'below' },
    { line: 'line/creative', l1: 'Cam', l2: 'paigns', leads: ['robert-rodriguez'], cap: 'below' },
    { line: 'line/branding', l1: 'Bran', l2: 'ding', leads: ['amber-shockey-co'], cap: 'left' },
    { line: 'line/interiors', l1: 'Inte', l2: 'riors', leads: ['hill-country-kitchen'], cap: 'below' },
  ];

  let h = `<div class="mark c">${esc(T.mark)}</div>`;

  // Digital, then Work over 31
  h += head(HEADS[0]);
  h += spread('work', '02', 'Work', 31, 'two', run(T.work, 0, 'run-work', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) }));

  // Apps, then Years over 14, then About around 5
  h += head(HEADS[1]);
  h += spread('years', '03', 'Years', 14, 'two far', run(T.years, 3, 'run-years'));
  h += `<section class="sp sp-about wrap" data-count="5" data-no="04"><div class="lab"><i>04</i>About<b>5</b></div>
    <div class="five num5" aria-hidden="true"></div>
    <div class="abouts">${T.about.map((a, i) =>
      `<div><a class="e ${tr(i, 7)}" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="c">${esc(a.lede)}</p></div>`).join('')}</div></section>`;

  // Systems, then Figures over an outlined 60, the four leads as footnotes
  h += head(HEADS[2]);
  const fb = byKey('figures');
  h += spread('figs', '05', 'Figures', 60, 'two line', run(T.figures, 5, 'run-figs') +
    `<div class="fn two">${T.figureLeads.map((f) => `<div><a class="e" data-key="${f.key}">${esc(f.label)}${sup(fb[f.key].count)}</a><p class="c">${esc(f.text)}</p></div>`).join('')}</div>`);

  // Campaigns, then Capabilities over an outlined 63, the two cards as footnotes
  h += head(HEADS[3]);
  const cb = byKey('capabilities');
  h += spread('caps', '06', 'Capabilities', 63, 'two line far', run(T.capabilities, 9, 'run-caps') +
    `<div class="fn two">${T.capabilityLeads.cards.map((c) => `<div><a class="e" data-key="${c.key}">${esc(c.label)}${sup(cb[c.key].count)}</a><p class="c">${esc(c.text)}</p></div>`).join('')}</div>`);

  // Branding, then Tools over an outlined 41, Claude Code as the footnote
  h += head(HEADS[4]);
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += spread('tools', '07', 'Tools', 41, 'two line', run(T.tools, 2, 'run-tools') +
    `<div class="fn one"><div><a class="e" data-key="${card.key}">${esc(card.label)}${sup(tb[card.key].count)}</a><p class="c">${esc(card.text)}</p></div></div>`);

  // Interiors, then the credits over an italic 13 to close
  h += head(HEADS[5]);
  const cg = T.groups.find((g) => g.id === 'credits');
  h += spread('cred', '08', cg.name, 13, 'two it far', run(T.credits, 4, 'run-cred'));

  toc.innerHTML = h;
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
  const fitEm = (n) => [...String(n)].reduce((a, c) => a + (DW[+c] || 0.55) - 0.03, 0);
  const restore = (sp) => {
    sp.classList.remove('ink');
    const num = sp.querySelector('.num'); if (!num) return;
    if (num.textContent !== sp.dataset.count || num.classList.contains('fit')) swap(num, sp.dataset.count, false);
  };
  let curSp = null;
  toc.addEventListener('xr:show', (ev) => {
    const { key, el } = ev.detail, sp = el.closest('.sp');
    if (curSp && curSp !== sp) restore(curSp);
    curSp = sp; if (!sp || sp.classList.contains('wrap')) return;
    const num = sp.querySelector('.num'), isStudy = key.startsWith('study/');
    sp.classList.add('ink');
    const n = isStudy ? String(T.studies[key.slice(6)].year) : String(XR.studiesOf(key).filter((k) => T.studies[k]).length);
    const fit = n.length > 2;
    if (num.textContent !== n || num.classList.contains('fit') !== fit) swap(num, n, fit);
  });
  toc.addEventListener('xr:clear', () => { if (curSp) restore(curSp); curSp = null; });
})();
