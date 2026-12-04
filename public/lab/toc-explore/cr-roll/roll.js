/* cr-roll "Roll": six spreads from window.TOC, each a held numeral with
   Credits' heads and runs rolling over it; then the hover (kit/xref.js)
   and the right side (kit/stage.js). Only the site's words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };
  const pad = (n) => String(n).padStart(2, '0');

  // the treatments a run walks through: Avenir and Bodoni dealt together, no
  // two neighbours of one family and weight. Each block starts at its own offset.
  const SEQ = ['r', 'sb', 'c', 'si', 'h', 's', 'i', 'sc', 'n', 'hi', 's', 'c', 'sb', 'r', 'si', 'h', 'sc', 'i', 'n', 's'];
  const tr = (i, o) => 't-' + SEQ[(i + o) % SEQ.length];
  const run = (list, o, cls, inner) => `<p class="run ink ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(i, o)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  // a block's label; on three spreads (Work, Capabilities, the credits) its
  // count stands as the held numeral behind the run, so the numeral is an
  // element of the rhythm, not a stamp on every spread
  const lab = (name, n, num) => (num ? `<div class="numh"><div class="num c">${n}</div></div><div class="lab ink c">${esc(name)}</div>` : `<div class="lab ink c">${esc(name)}${sup(n)}</div>`);
  const cap = (k) => { const s = T.studies[k], w = workBy[k];
    return `<a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p>`; };

  // a head: the numeral (the discipline's count) held under the spread, the
  // stacked word, the lead tucked in
  const head = (h) => {
    const l = T.lines.find((x) => x.key === h.line);
    const pics = h.leads.map((k, i) => { const s = T.studies[k];
      return `<figure class="c p${i + 1}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; }).join('');
    return `<div class="hd cap-${h.cap}${h.leads.length > 1 ? ' two' : ''}">
      <div class="stack"><a class="e w ink${h.l2 ? '' : ' l1-only'}" data-key="${l.key}"><span class="l1">${h.l1}${h.l2 ? '' : sup(l.count)}</span>${h.l2 ? `<span class="l2">${h.l2}${sup(l.count)}</span>` : ''}</a>
      ${pics}</div>
      <div class="cap ink"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(k)).join('')}</div>
    </div>`;
  };

  const HEADS = [
    { line: 'line/digital', l1: 'Digi', l2: 'tal', leads: ['ivy-park'], cap: 'left', blocks: ['Work'] },
    { line: 'line/app', l1: 'Apps', leads: ['arc'], cap: 'below', blocks: ['Years', 'About'] },
    { line: 'line/systems', l1: 'Sys', l2: 'tems', leads: ['sally-os', 'nordstrom-personalization'], cap: 'below', blocks: ['Figures'] },
    { line: 'line/creative', l1: 'Cam', l2: 'paigns', leads: ['robert-rodriguez'], cap: 'below', blocks: ['Capabilities'] },
    { line: 'line/branding', l1: 'Bran', l2: 'ding', leads: ['amber-shockey-co'], cap: 'left', blocks: ['Tools'] },
    { line: 'line/interiors', l1: 'Inte', l2: 'riors', leads: ['hill-country-kitchen'], cap: 'below', blocks: ['Worked With'] },
  ];
  const sec = (i, body) => `<section class="sec" data-n="${pad(i + 1)}" data-name="${esc(T.lines.find((x) => x.key === HEADS[i].line).label)}" data-blocks="${esc(HEADS[i].blocks.join(', '))}">${head(HEADS[i])}${body}</section>`;

  let h = `<header class="bar"><div class="mark c">${esc(T.mark)}</div><div class="where"><span class="w1"></span><b class="w2"></b><i class="w3"></i></div><i class="prog"></i></header>`;

  // Digital, then Work
  h += sec(0, `<div class="blk">${lab('Work', 31, true)}${run(T.work, 0, 'run-work', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) })}</div>`);

  // Apps, then the Years travelling and About
  // the years as two long lines travelling opposite ways; About needs no
  // label, its first entry is the word
  h += sec(1, `<div class="years">${lab('Years', 14)}${run(T.years.slice(0, 7), 3, 'run-years a')}${run(T.years.slice(7), 6, 'run-years b')}</div>
    <div class="blk"><div class="abouts ink">${T.about.map((a, i) =>
      `<div><a class="e ${tr(i, 7)}" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="c">${esc(a.lede)}</p></div>`).join('')}</div></div>`);

  // Systems, then Figures with the four leads as footnotes
  const fb = byKey('figures');
  h += sec(2, `<div class="blk">${lab('Figures', 60)}${run(T.figures, 5, 'j run-figs')}
    <div class="fn two ink">${T.figureLeads.map((f) => `<div><a class="e" data-key="${f.key}">${esc(f.label)}${sup(fb[f.key].count)}</a><p class="c">${esc(f.text)}</p></div>`).join('')}</div></div>`);

  // Campaigns, then Capabilities with the two cards as footnotes
  const cb = byKey('capabilities');
  h += sec(3, `<div class="blk">${lab('Capabilities', 63, true)}${run(T.capabilities, 9, 'run-caps')}
    <div class="fn two ink">${T.capabilityLeads.cards.map((c) => `<div><a class="e" data-key="${c.key}">${esc(c.label)}${sup(cb[c.key].count)}</a><p class="c">${esc(c.text)}</p></div>`).join('')}</div></div>`);

  // Branding, then Tools with Claude Code as the footnote
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += sec(4, `<div class="blk">${lab('Tools', 41)}${run(T.tools, 2, 'run-tools')}
    <div class="fn one ink"><div><a class="e" data-key="${card.key}">${esc(card.label)}${sup(tb[card.key].count)}</a><p class="c">${esc(card.text)}</p></div></div></div>`);

  // Interiors, then the credits to close
  const cg = T.groups.find((g) => g.id === 'credits');
  h += sec(5, `<div class="blk">${lab(cg.name, 13, true)}${run(T.credits, 4, 'run-cred')}</div>`);

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });

  // the running head keeps the place, and answers the hover with the rested
  // entry's name and count
  const w1 = toc.querySelector('.w1'), w2 = toc.querySelector('.w2'), w3 = toc.querySelector('.w3');
  const secs = [...toc.querySelectorAll('.sec')];
  let here = null, rested = null;
  const place = () => {
    const y = toc.scrollTop + 60;
    let s = secs[0]; for (const x of secs) if (x.offsetTop <= y) s = x;
    if (s !== here || !rested) { here = s; }
    if (rested) return;
    w1.textContent = s.dataset.name; w2.textContent = s.dataset.blocks; w3.textContent = s.dataset.n;
  };
  toc.addEventListener('xr:show', (ev) => {
    const key = ev.detail.key, e = XR.entry(key);
    rested = key;
    const n = e ? e.count : XR.studiesOf(key).length;
    w1.textContent = e ? e.label : (XR.entry('study/' + key.slice(6)) || {}).label || '';
    w2.textContent = key.startsWith('study/') ? String(T.studies[key.slice(6)].year) : 'Work';
    w3.textContent = key.startsWith('study/') ? '' : String(n);
  });
  toc.addEventListener('xr:clear', () => { rested = null; place(); });
  toc.addEventListener('scroll', place, { passive: true });
  place();

  // the scroll moves lit entries on their planes; the wires follow after the
  // frame settles (stage redraws on scroll already; this covers the last frame)
  let t = 0;
  toc.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => STAGE.redraw && STAGE.redraw(), 80); }, { passive: true });
  addEventListener('load', () => STAGE.redraw && STAGE.redraw());
  const n = new Set([...toc.querySelectorAll('[data-key]')].map((e) => e.dataset.key)).size;
  if (n < 233) console.warn('cr-roll: unique entries on the page', n);
})();
