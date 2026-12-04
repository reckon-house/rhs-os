/* cr-scale "Moment": thirteen spreads from window.TOC, one enormous thing
   each, Credits' runs set small; then the hover (kit/xref.js) and the right
   side (kit/stage.js). Only the site's own words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };
  const line = (key) => T.lines.find((x) => x.key === key);
  const group = (id) => T.groups.find((g) => g.id === id);
  const pad = (n) => String(n).padStart(2, '0');
  const N = 13;

  // the treatments a run walks through: no two neighbours alike, never two
  // serifs in a row, and the walk wraps cleanly; each run starts at its own offset
  const SEQ = ['r', 'bc', 'h', 'bi', 'n', 'c', 'b', 'hi', 'r', 'bc', 'i', 'h', 'bi', 'c', 'r', 'b', 'n', 'hi', 'bc', 'i', 'h', 'r', 'bi', 'c'];
  const tr = (i, o) => 't-' + SEQ[(i + o) % SEQ.length];
  const run = (list, o, cls, inner) => `<p class="run ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(i, o)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  const folio = (i, name, n) => `<div class="fo fo-in c">${esc(name)}${sup(n)}</div><div class="fo fo-out c">${pad(i)} / ${N}</div>`;
  const E = (e, cls, inner) => `<a class="e ${cls || ''}" data-key="${e.key}">${inner != null ? inner : esc(e.label) + sup(e.count)}</a>`;
  // a lead study: picture, Work label, kind and year, its sentence; optionally the line's sentence first
  const lead = (k, cls, l) => { const s = T.studies[k], w = workBy[k];
    return `<div class="lead ${cls || ''}">${l ? `<p class="sent c">${esc(l.sentence)}</p>` : ''}
      <figure class="c"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>
      <div class="cap"><a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p></div></div>`; };
  const sp = (i, cls, inner, name, n) => `<section class="sp sp-${i} ${cls || ''}">${inner}${folio(i, name, n)}</section>`;
  const LINES = group('lines');
  let h = '';

  // 01 Digital: the word in Bodoni, flush to the gutter, off the outer edge
  const d = line('line/digital');
  h += sp(1, '', `<div class="mark c">${esc(T.mark)}</div>
    ${E(d, 'g out bo9 drift', esc(d.label) + sup(d.count))}
    ${lead(d.lead, 'at-in tr', d)}`, LINES.name, LINES.count);

  // 02 Work: 31 cut by the top of the page, the run in a narrow column at the foot
  h += sp(2, '', `<div class="g out bo9 c">31</div>
    ${run(T.work, 0, 'at-out', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) })}`, 'Work', 31);

  // 03 Apps: the count as one numeral, centred, the lead under it like a book page
  const a = line('line/app');
  h += sp(3, '', `${E(a, 'g mid sans', `<span class="n">${a.count}</span><span class="w">${esc(a.label)}</span>`)}
    ${lead(a.lead, 'stack', a)}`, LINES.name, LINES.count);

  // 04 Years: the fullest year enormous (it becomes the year you rest on), the rest tiny
  const yb = byKey('years'), Y = yb['year/2023'];
  h += sp(4, '', `${run(T.years.filter((y) => y !== Y), 3, 'at-out')}
    ${E(Y, 'g in sans drift gy', esc(Y.label) + `<span class="cnt">${Y.count}</span>`)}`, 'Years', 14);

  // 05 About: About's lede as the pull quote, the other four as a book page beneath
  const ab = byKey('about'), Q = ab['about/about'];
  h += sp(5, '', `<a class="e q" data-key="${Q.key}">${esc(Q.lede)}<span class="lab">${esc(Q.label)}${sup(Q.count)}</span></a>
    <div class="abouts">${T.about.filter((x) => x !== Q).map((x, i) => `<div>${E(x, tr(i, 7))}<p class="c">${esc(x.lede)}</p></div>`).join('')}</div>`, 'About', 5);

  // 06 Systems: the two lines pull apart, the two leads tucked into the gaps
  const s = line('line/systems'), sl = ['sally-os', 'nordstrom-personalization'];
  h += sp(6, '', `${E(s, 'g out sans wrap', `<span class="l1">Sys</span><span class="l2">tems${sup(s.count)}</span>`)}
    ${sl.map((k, i) => `<figure class="c p${i + 1}"><img src="${esc(T.studies[k].pic)}" width="${T.studies[k].picW}" height="${T.studies[k].picH}" alt="" loading="lazy"></figure>`).join('')}
    <div class="fn two at-out"><p class="sent c">${esc(s.sentence)}</p>${sl.map((k) => { const st = T.studies[k], w = workBy[k];
      return `<div>${E(w, '', esc(w.label))}<span class="kind c" style="display:block;color:var(--grey)">${esc(st.kind)} ${st.year}</span><p class="c">${esc(leadText(k))}</p></div>`; }).join('')}</div>`, LINES.name, LINES.count);

  // 07 Figures: $3M to the gutter (it becomes the figure you rest on), 59 justified, leads as footnotes
  const fb = byKey('figures'), big = fb['fig/3m'];
  h += sp(7, '', `${run(T.figures.filter((f) => f !== big), 5, 'at-in')}
    ${E(big, 'g out bo9 drift gf', esc(big.label) + `<span class="cnt">${big.count}</span>`)}
    <div class="fn two at-out">${T.figureLeads.filter((f) => f.key !== big.key).map((f) => `<div>${E(fb[f.key], '', esc(f.label) + sup(fb[f.key].count))}<p class="c">${esc(f.text)}</p></div>`).join('')}</div>`, 'Figures', 60);

  // 08 Campaigns: Bodoni italic, running off the outer edge, the lead at the head
  const c = line('line/creative');
  h += sp(8, '', `${E(c, 'g out boi drift', esc(c.label) + sup(c.count))}
    ${lead(c.lead, 'at-in tr lead2', c)}`, LINES.name, LINES.count);

  // 09 Capabilities: Creative Direction as the giant (it becomes the capability you rest on)
  const cb = byKey('capabilities'), G = cb['cap/creative-direction'], cards = T.capabilityLeads.cards;
  h += sp(9, '', `${E(G, 'g in bo7 wrap gc', esc(G.label) + `<span class="cnt">${G.count}</span>`)}
    <div class="fn two at-out">${cards.map((x) => `<div>${E(cb[x.key], '', esc(x.label) + sup(cb[x.key].count))}<p class="c">${esc(x.text)}</p></div>`).join('')}</div>
    ${run(T.capabilities.filter((x) => x !== G), 9, 'j')}`, 'Capabilities', 63);

  // 10 Branding: two heavy lines hung from the foot, the lead at the head
  const b = line('line/branding');
  h += sp(10, '', `${E(b, 'g out sans wrap', `<span class="l1">Bran</span><span class="l2">ding${sup(b.count)}</span>`)}
    ${lead(b.lead, 'at-in tr', b)}`, LINES.name, LINES.count);

  // 11 Tools: Claude Code as the giant (it becomes the tool you rest on), its sentence beside
  const tb = byKey('tools'), card = T.toolLeads.cards[0], TG = tb[card.key];
  h += sp(11, '', `${E(TG, 'g in sans wrap gt', esc(TG.label) + `<span class="cnt">${TG.count}</span>`)}
    <div class="card at-out"><p class="c">${esc(card.text)}</p></div>
    ${run(T.tools.filter((t) => t !== TG), 2, 'ctr')}`, 'Tools', 41);

  // 12 Interiors: a light Didone word centred over one small picture
  const n = line('line/interiors');
  h += sp(12, '', `${E(n, 'g mid bo4', esc(n.label) + sup(n.count))}
    ${lead(n.lead, 'stack', n)}`, LINES.name, LINES.count);

  // 13 Worked With: the ampersand from the section's own name, the names beneath
  const cg = group('credits');
  h += sp(13, '', `<div class="g mid boi c">&amp;</div>
    ${run(T.credits, 4, 'ctr')}
    <div class="lab credlab c">${esc(cg.name)}</div>`, 'Worked With', 13);

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });

  // the giant on the Years, Figures, Capabilities and Tools spreads is the
  // entry you rest on; it goes back to its lead when you leave
  const giants = { year: toc.querySelector('.gy'), fig: toc.querySelector('.gf'), cap: toc.querySelector('.gc'), tool: toc.querySelector('.gt') };
  const home = {};
  Object.entries(giants).forEach(([g, el]) => { home[g] = { html: el.innerHTML, key: el.dataset.key, fs: parseFloat(getComputedStyle(el).fontSize) }; });
  const fit = (el, base) => {
    el.style.fontSize = base + 'px';
    if (!el.classList.contains('wrap')) {
      const avail = toc.clientWidth - 56, w = el.scrollWidth;
      if (w > avail) el.style.fontSize = Math.max(60, base * avail / w) + 'px';
    }
  };
  const set = (el, g, e) => {
    el.innerHTML = esc(e.label) + `<span class="cnt">${e.count}</span>`;
    el.dataset.key = e.key;
    fit(el, home[g].fs);
  };
  toc.addEventListener('xr:show', (ev) => {
    const key = ev.detail.key, g = key.split('/')[0], el = giants[g];
    if (el && el.dataset.key !== key) {
      const e = XR.entry(key);
      if (e) { set(el, g, e); el.classList.remove('xr-hit'); el.classList.add('xr-self'); STAGE.redraw(); }
    }
  });
  toc.addEventListener('xr:clear', () => {
    Object.entries(giants).forEach(([g, el]) => { if (el.dataset.key !== home[g].key) { el.innerHTML = home[g].html; el.dataset.key = home[g].key; el.style.fontSize = ''; } });
  });
  addEventListener('resize', () => Object.entries(giants).forEach(([g, el]) => { if (el.dataset.key !== home[g].key) fit(el, home[g].fs); }));
})();
