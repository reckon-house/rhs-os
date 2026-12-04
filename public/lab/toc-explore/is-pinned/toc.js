/* is-pinned: one thing held per section (7 Nov 2026). Built from window.TOC, only the site's words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const S = T.studies, by = (g) => T[g], count = (g) => T.groups.find((x) => x.id === g).count;
  const work = by('work'), workOf = (k) => work.find((w) => w.k === k);
  const feat = T.featuredStudies;
  const lineId = { 'line/digital': 'digital', 'line/app': 'apps', 'line/systems': 'systems', 'line/creative': 'campaigns', 'line/branding': 'branding', 'line/interiors': 'interiors' };
  const pad = (n) => String(n).padStart(2, '0');
  const rh = (n, name, c) => `<div class="rh q"><b>${pad(n)}</b> ${esc(name)} <span>/${c}</span></div>`;
  const lead = (k, text, cls) => {
    const s = S[k], w = workOf(k);
    return `<a class="e ${cls || 'lead'}" data-key="study/${k}"><img alt="" src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}">` +
      `<span class="t">${esc(w ? w.label : s.title)}<span class="y">${s.year}</span></span>${text ? `<span class="s">${esc(text)}</span>` : ''}</a>`;
  };
  const row = (e, extra) => `<div class="row"><a class="e" data-key="${e.key}">${esc(e.label)}${extra || ''}</a><span class="n q">${e.count}</span></div>`;
  let h = `<header class="bar q"><div class="mark">${esc(T.mark)}</div><i class="prog"></i></header>`;

  // 01 what I make: six words held; sentences and lead studies pass
  const six = T.lines.map((l) => `<a class="e big" data-key="${l.key}">${esc(l.label)}<sup>${l.count}</sup></a>`).join('');
  const mk = T.lines.map((l) => {
    const leads = feat.filter((f) => f.line === lineId[l.key]).map((f) => lead(f.k, f.text)).join('');
    return `<div class="mkb"><p class="say" data-for="${l.key}"><b>${esc(l.label)}</b> ${esc(l.sentence)}</p>${leads}</div>`;
  }).join('');
  h += `<section class="sp">${rh(1, 'What I Make', count('lines'))}<div class="held six">${six}</div><div class="col">${mk}</div></section>`;

  // 02 work: each year held over its studies, replaced by the next
  const years = by('years');
  const yb = years.map((y) => {
    const mine = work.filter((w) => S[w.k].year === y.year);
    if (!mine.length) return '';
    const rows = mine.map((w) => `<div class="row"><a class="e" data-key="${w.key}">${esc(w.label)}<span class="k">${esc(S[w.k].kind)}</span></a></div>`).join('');
    return `<div class="yb"><div class="held"><a class="e year" data-key="${y.key}">${esc(y.label)}<sup>${y.count}</sup></a></div><div class="col">${rows}</div></div>`;
  }).join('');
  h += `<section class="sp">${rh(2, 'Work', count('work'))}<div class="yrs">${yb}</div></section>`;

  // 03 about: a picture held, the ledes pass
  const ab = by('about'), abPic = ab[0].studies.find((k) => S[k]);
  h += `<section class="sp">${rh(3, 'About', count('about'))}<div class="held">${lead(abPic, '', 'pic')}</div><div class="col">` +
    ab.map((a) => `<a class="e ab" data-key="${a.key}"><span class="k">${esc(a.label)}<span>/${a.count}</span></span><span class="l">${esc(a.lede)}</span></a>`).join('') + `</div></section>`;

  // 04 figures: the lead figure held, the rest pass; the four leads keep their sentences
  const figs = by('figures'), fl = T.figureLeads, held = fl[0], flOf = (k) => fl.find((f) => f.key === k);
  const isWord = (s) => /^[A-Za-z~]/.test(s) && !/\d/.test(s);
  const m = held.label.match(/^([^A-Za-z]+)\s+(.*)$/);
  const heldFig = `<a class="e big" data-key="${held.key}">${esc(m ? m[1] : held.label)}${m ? `<small>${esc(m[2])}</small>` : ''}<span class="s">${esc(held.text)}</span></a>`;
  const figRows = figs.filter((f) => f.key !== held.key).map((f) => {
    const l = flOf(f.key);
    return `<div class="row"><a class="e" data-key="${f.key}"><span class="f ${isWord(f.label) ? 'w' : ''}">${esc(f.label)}</span>${l ? `<span class="s">${esc(l.text)}</span>` : ''}</a><span class="n q">${f.count}</span></div>`;
  }).join('');
  h += `<section class="sp">${rh(4, 'Figures', count('figures'))}<div class="held fig">${heldFig}</div><div class="col"><div class="two">${figRows}</div></div></section>`;

  // 05 capabilities: the one with the most work held, 62 pass; the two cards keep their sentences
  const caps = by('capabilities'), cards = T.capabilityLeads.cards, cardOf = (k) => cards.find((c) => c.key === k);
  const capHeld = caps.reduce((a, c) => (c.count > a.count ? c : a));
  const capRows = caps.filter((c) => c.key !== capHeld.key).map((c) => { const cd = cardOf(c.key); return row(c, cd ? `<span class="s">${esc(cd.text)}</span>` : ''); }).join('');
  h += `<section class="sp">${rh(5, 'Capabilities', count('capabilities'))}<div class="held"><a class="e big" data-key="${capHeld.key}">${esc(capHeld.label)}<sup>${capHeld.count}</sup></a></div>
    <div class="col"><div class="two">${capRows}</div></div></section>`;

  // 06 tools: Claude Code held with its sentence, 40 pass
  const tools = by('tools'), card = T.toolLeads.cards[0], tHeld = tools.find((t) => t.key === card.key);
  h += `<section class="sp">${rh(6, 'Tools', count('tools'))}<div class="held"><a class="e big" data-key="${tHeld.key}">${esc(tHeld.label)}<sup>${tHeld.count}</sup><span class="s">${esc(card.text)}</span></a></div>
    <div class="col"><div class="two">${tools.filter((t) => t.key !== tHeld.key).map((t) => row(t)).join('')}</div></div></section>`;

  // 07 worked with: the credit with the most work held, 12 pass
  const cr = by('credits'), crHeld = cr.reduce((a, c) => (c.count > a.count ? c : a));
  h += `<section class="sp">${rh(7, 'Worked With', count('credits'))}<div class="held"><a class="e big" data-key="${crHeld.key}">${esc(crHeld.label)}<sup>${crHeld.count}</sup></a>
    <span class="cap q">${esc(T.groups.find((g) => g.id === 'credits').name)}<span>/${count('credits')}</span></span></div>
    <div class="col">${cr.filter((c) => c.key !== crHeld.key).map((c) => row(c)).join('')}</div></section>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover') });

  // a discipline's sentence lives beside its held word; it lights with it
  const says = [...toc.querySelectorAll('[data-for]')];
  toc.addEventListener('xr:show', () => {
    const lit = new Set([...toc.querySelectorAll('.xr-self, .xr-hit')].map((e) => e.dataset.key));
    says.forEach((p) => p.classList.toggle('on', lit.has(p.dataset.for)));
  });
  toc.addEventListener('xr:clear', () => says.forEach((p) => p.classList.remove('on')));
  addEventListener('load', () => STAGE.redraw && STAGE.redraw());
  const n = toc.querySelectorAll('[data-key]').length;
  if (n < 233) console.warn('is-pinned: entries on the page', n);
})();
