/* av-mixed "Credits": heads and runs from window.TOC, then the hover
   (kit/xref.js) and the right side (kit/stage.js). */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };

  // the treatments a run walks through; no two neighbours alike, and the
  // walk wraps cleanly. Each block starts at its own offset.
  const SEQ = ['r', 'c', 'h', 'i', 'n', 'hi', 'r', 'i', 'c', 'h', 'r', 'n', 'i', 'h', 'c', 'hi', 'r', 'n'];
  const tr = (i, o) => 't-' + SEQ[(i + o) % SEQ.length];
  const run = (list, o, cls, inner) => `<p class="run ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(i, o)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  const lab = (name, n) => `<div class="lab c">${esc(name)}${sup(n)}</div>`;
  const cap = (l, k) => { const s = T.studies[k], w = workBy[k];
    return `<a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p>`; };

  const head = (h) => {
    const l = T.lines.find((x) => x.key === h.line);
    const pics = h.leads.map((k, i) => { const s = T.studies[k];
      return `<figure class="c p${i + 1}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; }).join('');
    return `<div class="hd cap-${h.cap}${h.leads.length > 1 ? ' two' : ''}">
      <div class="stack"><a class="e w${h.l2 ? '' : ' l1-only'}" data-key="${l.key}"><span class="l1">${h.l1}${h.l2 ? '' : sup(l.count)}</span>${h.l2 ? `<span class="l2">${h.l2}${sup(l.count)}</span>` : ''}</a>
      ${pics}</div>
      <div class="cap"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(l, k)).join('')}</div>
    </div>`;
  };

  const HEADS = [
    { line: 'line/digital', l1: 'Digi', l2: 'tal', leads: ['ivy-park'], cap: 'left' },
    { line: 'line/app', l1: 'Apps', leads: ['arc'], cap: 'below' },
    { line: 'line/systems', l1: 'Sys', l2: 'tems', leads: ['sally-os', 'nordstrom-personalization'], cap: 'below' },
    { line: 'line/creative', l1: 'Cam', l2: 'paigns', leads: ['robert-rodriguez'], cap: 'below' },
    { line: 'line/branding', l1: 'Bran', l2: 'ding', leads: ['amber-shockey-co'], cap: 'left' },
    { line: 'line/interiors', l1: 'Inte', l2: 'riors', leads: ['hill-country-kitchen'], cap: 'below' },
  ];

  let h = `<div class="mark c">${esc(T.mark)}</div>`;

  // Digital, then Work
  h += head(HEADS[0]);
  h += `<div class="blk">${lab('Work', 31)}${run(T.work, 0, 'run-work', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) })}</div>`;

  // Apps, then Years and About
  h += head(HEADS[1]);
  h += `<div class="blk">${lab('Years', 14)}${run(T.years, 3, 'run-years')}</div>`;
  h += `<div class="blk">${lab('About', 5)}<div class="abouts">${T.about.map((a, i) =>
    `<div><a class="e ${tr(i, 7)}" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="c">${esc(a.lede)}</p></div>`).join('')}</div></div>`;

  // Systems, then Figures with the four leads as footnotes
  h += head(HEADS[2]);
  const fb = byKey('figures');
  h += `<div class="blk">${lab('Figures', 60)}${run(T.figures, 5, 'j run-figs')}
    <div class="fn two">${T.figureLeads.map((f) => `<div><a class="e" data-key="${f.key}">${esc(f.label)}${sup(fb[f.key].count)}</a><p class="c">${esc(f.text)}</p></div>`).join('')}</div></div>`;

  // Campaigns, then Capabilities with the two cards as footnotes
  h += head(HEADS[3]);
  const cb = byKey('capabilities');
  h += `<div class="blk">${lab('Capabilities', 63)}${run(T.capabilities, 9, 'run-caps')}
    <div class="fn two">${T.capabilityLeads.cards.map((c) => `<div><a class="e" data-key="${c.key}">${esc(c.label)}${sup(cb[c.key].count)}</a><p class="c">${esc(c.text)}</p></div>`).join('')}</div></div>`;

  // Branding, then Tools with Claude Code as the footnote
  h += head(HEADS[4]);
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += `<div class="blk">${lab('Tools', 41)}${run(T.tools, 2, 'run-tools')}
    <div class="fn one"><div><a class="e" data-key="${card.key}">${esc(card.label)}${sup(tb[card.key].count)}</a><p class="c">${esc(card.text)}</p></div></div></div>`;

  // Interiors, then the credits to close
  h += head(HEADS[5]);
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<div class="blk">${lab(cg.name, 13)}${run(T.credits, 4, 'run-cred')}</div>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });
})();
