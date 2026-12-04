/* cr-serif "Duet": heads and two-family runs from window.TOC, then the hover
   (kit/xref.js) and the right side (kit/stage.js). */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };

  // the treatments a run walks through. Sans: r regular, c CAPITALS, h Heavy,
  // i Italic, n Condensed, hi Heavy Italic. Serif (Bodoni Moda): sr roman,
  // sc CAPITALS, si italic, sb bold, sbi bold italic, sic italic CAPITALS.
  // Each block has its own walk, no two neighbours alike, and the serif's
  // share climbs down the page: one in six, one in four, one in three, a
  // half, two in three, then all of it.
  const SEQ = {
    work: ['r', 'h', 'c', 'sr', 'i', 'h', 'n', 'r', 'hi', 'si', 'c', 'r', 'h', 'i', 'sc', 'n', 'r', 'hi'],
    years: ['h', 'i', 'sr', 'r', 'hi', 'n', 'si', 'r'],
    about: ['h', 'c', 'r', 'sc', 'i'],
    figs: ['r', 'sc', 'h', 'i', 'sr', 'c', 'hi', 'si', 'n', 'r', 'sb', 'c', 'i', 'h', 'sbi', 'r', 'n', 'sr'],
    caps: ['sr', 'h', 'si', 'c', 'sb', 'i', 'sc', 'r', 'sbi', 'n', 'sr', 'hi', 'sc', 'r', 'si', 'h', 'sb', 'i'],
    tools: ['sr', 'h', 'sc', 'si', 'r', 'sb', 'sic', 'i', 'sbi', 'sr', 'c', 'si', 'sb', 'n', 'sc', 'sr', 'hi', 'si'],
    cred: ['sr', 'sc', 'sbi', 'sb', 'si', 'sic', 'sr', 'sbi', 'sc', 'si', 'sb', 'sr', 'sic'],
  };
  const tr = (seq, i) => 't-' + seq[i % seq.length];
  const run = (list, seq, cls, inner) => `<p class="run ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(seq, i)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  const lab = (name, n) => `<div class="lab c">${esc(name)}${sup(n)}</div>`;
  const cap = (l, k) => { const s = T.studies[k], w = workBy[k];
    return `<a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p>`; };

  const head = (h) => {
    const l = T.lines.find((x) => x.key === h.line);
    // the lead's picture is a hover target for its study, so a study can be met twice
    const pics = h.leads.map((k, i) => { const s = T.studies[k];
      return `<figure class="p${i + 1}" data-key="study/${k}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; }).join('');
    return `<div class="hd cap-${h.cap}${h.leads.length > 1 ? ' two' : ''}${h.face ? ' ' + h.face : ''}">
      <div class="stack"><a class="e w${h.l2 ? '' : ' l1-only'}" data-key="${l.key}"><span class="l1">${h.l1}${h.l2 ? '' : sup(l.count)}</span>${h.l2 ? `<span class="l2">${h.l2}${sup(l.count)}</span>` : ''}</a>
      ${pics}</div>
      <div class="cap"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(l, k)).join('')}</div>
    </div>`;
  };

  // which face each head takes: the screen disciplines stay Heavy sans,
  // Campaigns is the hinge, Branding and Interiors are Bodoni
  const HEADS = [
    { line: 'line/digital', l1: 'Digi', l2: 'tal', leads: ['ivy-park'], cap: 'left' },
    { line: 'line/app', l1: 'Apps', leads: ['arc'], cap: 'below' },
    { line: 'line/systems', l1: 'Sys', l2: 'tems', leads: ['sally-os', 'nordstrom-personalization'], cap: 'below' },
    { line: 'line/creative', l1: 'Cam', l2: 'paigns', leads: ['robert-rodriguez'], cap: 'below', face: 'hinge' },
    { line: 'line/branding', l1: 'Bran', l2: 'ding', leads: ['amber-shockey-co'], cap: 'left', face: 'serif' },
    { line: 'line/interiors', l1: 'Inte', l2: 'riors', leads: ['hill-country-kitchen'], cap: 'below', face: 'serif light' },
  ];

  let h = `<div class="mark c">${esc(T.mark)}</div>`;

  // Digital, then Work
  h += head(HEADS[0]);
  h += `<div class="blk">${lab('Work', 31)}${run(T.work, SEQ.work, 'run-work', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) })}</div>`;

  // Apps, then Years and About
  h += head(HEADS[1]);
  h += `<div class="blk">${lab('Years', 14)}${run(T.years, SEQ.years, 'run-years')}</div>`;
  h += `<div class="blk">${lab('About', 5)}<div class="abouts">${T.about.map((a, i) =>
    `<div><a class="e ${tr(SEQ.about, i)}" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="c">${esc(a.lede)}</p></div>`).join('')}</div></div>`;

  // Systems, then Figures with the four leads as footnotes
  h += head(HEADS[2]);
  const fb = byKey('figures');
  h += `<div class="blk">${lab('Figures', 60)}${run(T.figures, SEQ.figs, 'j run-figs')}
    <div class="fn two">${T.figureLeads.map((f) => `<div><a class="e" data-key="${f.key}">${esc(f.label)}${sup(fb[f.key].count)}</a><p class="c">${esc(f.text)}</p></div>`).join('')}</div></div>`;

  // Campaigns, then Capabilities with the two cards as footnotes
  h += head(HEADS[3]);
  const cb = byKey('capabilities');
  h += `<div class="blk">${lab('Capabilities', 63)}${run(T.capabilities, SEQ.caps, 'run-caps')}
    <div class="fn two">${T.capabilityLeads.cards.map((c) => `<div><a class="e" data-key="${c.key}">${esc(c.label)}${sup(cb[c.key].count)}</a><p class="c">${esc(c.text)}</p></div>`).join('')}</div></div>`;

  // Branding, then Tools with Claude Code as the footnote
  h += head(HEADS[4]);
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += `<div class="blk">${lab('Tools', 41)}${run(T.tools, SEQ.tools, 'run-tools')}
    <div class="fn one"><div><a class="e" data-key="${card.key}">${esc(card.label)}${sup(tb[card.key].count)}</a><p class="c">${esc(card.text)}</p></div></div></div>`;

  // Interiors, then the credits to close, all in the serif
  h += head(HEADS[5]);
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<div class="blk">${lab(cg.name, 13)}${run(T.credits, SEQ.cred, 'run-cred')}</div>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false, dimDefault: false });
  const cover = document.querySelector('.cover');
  STAGE.init({ toc, cover, node: 'head' });

  // the focus takes the cut of the entry you rest on: its treatment class
  // travels to the name on the right (a head is Heavy, a serif head its own)
  const CUT = /^t-/;
  toc.addEventListener('xr:show', (ev) => {
    const el = ev.detail.el, n = cover.querySelector('.stg-n'); if (!n) return;
    let cut = [...el.classList].find((c) => CUT.test(c)) || '';
    if (!cut && el.classList.contains('w')) { const hd = el.closest('.hd');
      cut = hd.classList.contains('light') ? 't-sic' : hd.classList.contains('serif') ? 't-sc' : 't-h'; }
    [...n.classList].filter((c) => CUT.test(c)).forEach((c) => n.classList.remove(c));
    if (cut) n.classList.add(cut);
  });
})();
