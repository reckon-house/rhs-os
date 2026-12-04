/* cr-deal "Deal": Credits' heads and runs from window.TOC, each entry with a
   sans hand it rests in and a serif hand it is dealt into when lit; the
   hover (kit/xref.js) and the right side (kit/stage.js). Only the site's words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the hand a run rests in walks sans and serif together (no two neighbours
  // alike, each block at its own offset). When the hover deals, every lit
  // entry takes the serif cut nearest its rest hand in width and every other
  // entry the sans cut nearest, so the answer reads serif against sans.
  const SEQ = ['r', 'sb', 'c', 'si', 'h', 's', 'i', 'sc', 'n', 'hi', 's', 'c', 'sbi', 'r', 'si', 'h', 'sc', 'i', 'n', 's'];
  const SER = { r: 's', c: 'sc', h: 'sb', i: 'si', n: 'sn', hi: 'sbi', s: 's', si: 'si', sb: 'sb', sc: 'sc', sbi: 'sbi', sn: 'sn' };
  const SAN = { s: 'r', si: 'i', sb: 'h', sc: 'c', sbi: 'hi', sn: 'n', r: 'r', c: 'c', h: 'h', i: 'i', n: 'n', hi: 'hi' };
  const at = (i, o) => SEQ[(i + o) % SEQ.length];
  const cls = (h) => (h.startsWith('s') ? 's-' : 't-') + h;
  const tr = (i, o) => cls(at(i, o));
  const ent = (e, i, o, body, extra) => { const h = at(i, o);
    return `<a class="e ${cls(h)} ${extra || ''}" data-t="${cls(h)}" data-s="${cls(SER[h])}" data-u="${cls(SAN[h])}" data-key="${e.key}">${body}</a>`; };
  const run = (list, o, cls, of) => `<p class="run ${cls || ''}">${list.map((e, i) => ent(e, i, o, of ? of(e) : esc(e.label) + sup(e.count))).join(' ')}</p>`;
  const lab = (name, n) => `<div class="lab c">${esc(name)}${sup(n)}</div>`;
  const cap = (k) => { const s = T.studies[k], w = workBy[k];
    return `<a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p>`; };

  const head = (h) => {
    const l = T.lines.find((x) => x.key === h.line);
    const pics = h.leads.map((k, i) => { const s = T.studies[k];
      return `<figure class="c p${i + 1}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; }).join('');
    return `<div class="hd cap-${h.cap}${h.leads.length > 1 ? ' two' : ''}">
      <div class="stack"><a class="e w${h.l2 ? '' : ' l1-only'}" data-key="${l.key}"><span class="l1">${h.l1}${h.l2 ? '' : sup(l.count)}</span>${h.l2 ? `<span class="l2">${h.l2}${sup(l.count)}</span>` : ''}</a>
      ${pics}</div>
      <div class="cap"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(k)).join('')}</div>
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
  h += `<div class="blk">${lab('Work', 31)}${run(T.work, 0, 'run-work', (w) => esc(w.label) + sup(T.studies[w.k].year))}</div>`;

  // Apps, then Years and About (About needs no label, its first entry is the word)
  h += head(HEADS[1]);
  h += `<div class="blk">${lab('Years', 14)}${run(T.years, 3, 'run-years')}</div>`;
  h += `<div class="blk"><div class="abouts">${T.about.map((a, i) =>
    `<div>${ent(a, i, 7, esc(a.label) + sup(a.count))}<p class="c">${esc(a.lede)}</p></div>`).join('')}</div></div>`;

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
  const deal = document.createElement('div'); deal.className = 'deal'; toc.appendChild(deal);

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });

  // every dealt entry reserves the width of its widest hand, so the re-deal
  // never moves a word under the pointer
  const dealt = [...toc.querySelectorAll('[data-s]')];
  const hand = (el, c) => { el.classList.remove(el.dataset.t, el.dataset.s, el.dataset.u); el.classList.add(c); };
  const measure = () => {
    const w = new Map();
    const pass = (pick) => { dealt.forEach((el) => { el.style.width = ''; hand(el, pick(el)); }); dealt.forEach((el) => w.set(el, Math.max(w.get(el) || 0, el.getBoundingClientRect().width))); };
    pass((el) => el.dataset.s); pass((el) => el.dataset.u); pass((el) => el.dataset.t);
    dealt.forEach((el) => { el.style.width = Math.ceil(w.get(el)) + 'px'; });
  };
  // the serif hand is not on the page at rest, so load it before measuring
  const faces = ['400 20px "Bodoni Moda"', '500 20px "Bodoni Moda"', '800 20px "Bodoni Moda"', 'italic 500 20px "Bodoni Moda"', 'italic 800 20px "Bodoni Moda"',
    'italic 500 20px "AN Italic"', 'italic 800 20px "AN Italic"', '600 20px "AN Cond"', '400 20px "Avenir Next"', '600 20px "Avenir Next"', '800 20px "Avenir Next"'];
  (document.fonts ? Promise.all(faces.map((f) => document.fonts.load(f).catch(() => null))).then(() => document.fonts.ready) : Promise.resolve())
    .then(() => { measure(); STAGE.redraw && STAGE.redraw(); });

  // the deal: lit entries take their serif hand, the rested one Bodoni black
  // italic; the count stands up in the corner
  let shown = '', held = null;
  const show = (ev) => {
    const key = ev.detail.key;
    dealt.forEach((el) => hand(el, el.classList.contains('xr-self') || el.classList.contains('xr-hit') ? el.dataset.s : el.dataset.u));
    const e = XR.entry(key), study = key.startsWith('study/');
    const text = study ? String(T.studies[key.slice(6)].year) : String(e ? e.count : XR.studiesOf(key).length);
    deal.classList.toggle('yr', study);
    if (text !== shown) {
      shown = text;
      if (reduced) { deal.textContent = text; deal.classList.add('on'); }
      else { deal.classList.remove('on'); void deal.offsetWidth; deal.textContent = text; deal.classList.add('on'); }
    }
    STAGE.redraw && STAGE.redraw();
  };
  const clear = () => {
    if (held && toc.querySelector(`[data-key="${held}"]`)) { XR.show(held); return; }
    dealt.forEach((el) => hand(el, el.dataset.t));
    deal.classList.remove('on'); shown = '';
    STAGE.redraw && STAGE.redraw();
  };
  toc.addEventListener('xr:show', show);
  toc.addEventListener('xr:clear', clear);

  // click holds the deal while you scroll or cross to the cover; click again,
  // click anywhere else, or Escape releases it
  const release = () => { held = null; toc.classList.remove('held'); XR.clear(); };
  toc.addEventListener('click', (ev) => {
    const el = ev.target.closest && ev.target.closest('[data-key]');
    if (!el || (held && el.dataset.key === held)) { if (held) release(); return; }
    held = el.dataset.key; toc.classList.add('held'); XR.show(held);
  });
  addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && held) release(); });

  addEventListener('load', () => STAGE.redraw && STAGE.redraw());
  const n = new Set([...toc.querySelectorAll('[data-key]')].map((e) => e.dataset.key)).size;
  if (n < 233) console.warn('cr-deal: unique entries on the page', n);
})();
