/* cr-bound "Bound": the Credits run as the thread through a whole issue.
   Six spreads, one per discipline, each composed differently; the runs
   now mix Bodoni Moda into the Avenir cuts. Then the hover (kit/xref.js)
   and the right side (kit/stage.js). */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };

  // the treatments a run walks through: Credits' six Avenir cuts plus three
  // Bodoni ones (roman, italic, capitals). No two neighbours alike, and the
  // walk wraps cleanly. Each block starts at its own offset.
  const SEQ = ['r', 'bi', 'h', 'c', 'b', 'i', 'n', 'bc', 'r', 'hi', 'b', 'c', 'bi', 'h', 'r', 'n', 'bc', 'i'];
  const tr = (i, o) => 't-' + SEQ[(i + o) % SEQ.length];
  const run = (list, o, cls, inner) => `<p class="run ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(i, o)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  const lab = (name, n) => `<div class="lab c">${esc(name)}${sup(n)}</div>`;
  const cap = (l, k) => { const s = T.studies[k], w = workBy[k];
    return `<a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p>`; };
  const fig = (k, i) => { const s = T.studies[k];
    return `<figure class="c p${i + 1}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; };

  // a stacked head (Credits' own): the discipline in two lines that pull
  // apart, the lead tucked into the gap
  const head = (h) => {
    const l = T.lines.find((x) => x.key === h.line);
    return `<div class="hd ${h.cls || ''} cap-${h.cap}${h.leads.length > 1 ? ' two' : ''}" data-sec="${esc(l.label)}" data-n="${l.count}" data-sp="${h.sp}">
      <div class="stack"><a class="e w${h.l2 ? '' : ' l1-only'}" data-key="${l.key}"><span class="l1">${h.l1}${h.l2 ? '' : sup(l.count)}</span>${h.l2 ? `<span class="l2">${h.l2}${sup(l.count)}</span>` : ''}</a>
      ${h.leads.map(fig).join('')}</div>
      <div class="cap"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(l, k)).join('')}</div>
    </div>`;
  };
  const line = (key) => T.lines.find((x) => x.key === key);

  let h = `<header class="rh"><span class="rh-m">${esc(T.mark)}</span><span class="rh-s"><b data-sec-out></b><i data-n-out></i></span></header>`;

  // 01 Digital (Credits' Avenir stack), then Work beside the numeral 31,
  // which is taller than the screen and holds, cropped through the top,
  // while the 31 studies run past it
  h += `<section class="sp sp-1">`;
  h += head({ line: 'line/digital', l1: 'Digi', l2: 'tal', leads: ['ivy-park'], cap: 'left', sp: 1 });
  h += `<div class="sp-work" data-sec="Work" data-n="31"><div class="num" aria-hidden="true"><span>3</span><span>1</span></div>
    <div class="side">${lab('Work', 31)}${run(T.work, 0, 'run-work', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) })}</div></div>`;
  h += `</section>`;

  // 02 Apps (quiet, Bodoni italic), the Years as one line of numerals, then
  // About as the book's page of almost nothing
  h += `<section class="sp sp-2">`;
  h += head({ line: 'line/app', l1: 'Apps', leads: ['arc'], cap: 'below', cls: 'hd-apps', sp: 2 });
  h += `<div class="blk blk-years" data-sec="Years" data-n="14">${lab('Years', 14)}${run(T.years, 3, 'run-years')}</div>`;
  const ab = T.about[0], rest = T.about.slice(1), abPic = T.studies['nordstrom-personalization'];
  h += `<div class="blk blk-about" data-sec="About" data-n="5">
    <a class="e lede" data-key="${ab.key}"><span class="kick">${esc(ab.label)}${sup(ab.count)}</span><span class="say">${esc(ab.lede)}</span></a>
    <figure class="c pic"><img src="${esc(abPic.pic)}" width="${abPic.picW}" height="${abPic.picH}" alt="" loading="lazy"></figure>
    <div class="abouts">${rest.map((a, i) => `<div><a class="e ${tr(i, 11)}" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="c">${esc(a.lede)}</p></div>`).join('')}</div></div>`;
  h += `</section>`;

  // 03 Systems standing up the gutter and holding, the two leads and then
  // the Figures (four leads as Bodoni numerals, the rest as a run) beside it
  const sys = line('line/systems');
  const fb = byKey('figures'), leadKeys = new Set(T.figureLeads.map((f) => f.key));
  h += `<section class="sp sp-3"><div class="sp-sys" data-sec="${esc(sys.label)}" data-n="${sys.count}" data-sp="3">
    <div class="gut"><a class="e vert" data-key="${sys.key}">${esc(sys.label)}${sup(sys.count)}</a></div>
    <div class="side">
      <div class="hd hd-sys cap-below two"><div class="stack">${['sally-os', 'nordstrom-personalization'].map(fig).join('')}</div>
        <div class="cap"><p class="sent c">${esc(sys.sentence)}</p>${['sally-os', 'nordstrom-personalization'].map((k) => cap(sys, k)).join('')}</div></div>
      <div class="blk blk-figs" data-sec="Figures" data-n="60">${lab('Figures', 60)}
        <div class="leads">${T.figureLeads.map((f, i) => `<div><a class="e big ${i % 2 ? 'ital' : ''}" data-key="${f.key}">${esc(f.label)}${sup(fb[f.key].count)}</a><p class="c">${esc(f.text)}</p></div>`).join('')}</div>
        ${run(T.figures.filter((f) => !leadKeys.has(f.key)), 5, 'j run-figs')}</div>
    </div></div></section>`;

  // 04 Campaigns in Bodoni capitals with the picture in the gap, then the
  // Capabilities: five leads set large, the run, the two cards as footnotes
  h += `<section class="sp sp-4">`;
  h += head({ line: 'line/creative', l1: 'Cam', l2: 'paigns', leads: ['robert-rodriguez'], cap: 'below', cls: 'hd-camp', sp: 4 });
  const cb = byKey('capabilities'), capLeads = new Set(T.capabilityLeads.list);
  h += `<div class="blk blk-caps" data-sec="Capabilities" data-n="63">${lab('Capabilities', 63)}
    <p class="run run-lead">${T.capabilityLeads.list.map((k, i) => `<a class="e ${['t-b', 't-hi', 't-bi', 't-h', 't-bc'][i]}" data-key="${k}">${esc(cb[k].label)}${sup(cb[k].count)}</a>`).join(' ')}</p>
    ${run(T.capabilities.filter((c) => !capLeads.has(c.key)), 9, 'j run-caps')}
    <div class="fn two">${T.capabilityLeads.cards.map((c) => `<div><a class="e" data-key="${c.key}">${esc(c.label)}${sup(cb[c.key].count)}</a><p class="c">${esc(c.text)}</p></div>`).join('')}</div></div>`;
  h += `</section>`;

  // 05 Branding (Credits' stack), then Tools: Claude Code as a pull quote
  // under an oversized mark, the 41 as a narrow centred run
  h += `<section class="sp sp-5">`;
  h += head({ line: 'line/branding', l1: 'Bran', l2: 'ding', leads: ['amber-shockey-co'], cap: 'left', sp: 5 });
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += `<div class="blk blk-tools" data-sec="Tools" data-n="41">${lab('Tools', 41)}
    <div class="pull"><span class="q" aria-hidden="true">&ldquo;</span><p class="say c">${esc(card.text)}</p><a class="e" data-key="${card.key}">${esc(card.label)}${sup(tb[card.key].count)}</a></div>
    ${run(T.tools, 2, 'run-tools')}</div>`;
  h += `</section>`;

  // 06 Interiors as a centred book page, the credits large to close, the
  // mark as the colophon
  const int = line('line/interiors'), ik = 'hill-country-kitchen';
  h += `<section class="sp sp-6"><div class="hd hd-int" data-sec="${esc(int.label)}" data-n="${int.count}" data-sp="6">
    <a class="e w" data-key="${int.key}">${esc(int.label)}${sup(int.count)}</a>${fig(ik, 0)}
    <div class="cap"><p class="sent c">${esc(int.sentence)}</p>${cap(int, ik)}</div></div>`;
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<div class="blk blk-cred" data-sec="${esc(cg.name)}" data-n="13">${lab(cg.name, 13)}${run(T.credits, 4, 'run-cred')}</div>`;
  h += `<div class="colophon c"><span>${esc(T.mark)}</span></div></section>`;

  toc.innerHTML = h;
  const folio = document.createElement('div'); folio.className = 'folio';
  folio.innerHTML = `<span>${esc(T.mark)}</span><b data-folio>01 / 06</b>`; document.body.appendChild(folio);

  // the running head and the folio follow the scroll
  const secs = [...toc.querySelectorAll('[data-sec]')], sps = secs.filter((s) => s.dataset.sp);
  const outS = toc.querySelector('[data-sec-out]'), outN = toc.querySelector('[data-n-out]'), outF = folio.querySelector('[data-folio]');
  let hover = null, last = '';
  const place = () => {
    const y = toc.scrollTop + 140;
    let cur = secs[0], sp = sps[0];
    secs.forEach((s) => { if (s.offsetTop <= y) cur = s; });
    sps.forEach((s) => { if (s.offsetTop - 200 <= y) sp = s; });
    const k = (hover ? 'h' + hover.key : cur.dataset.sec) + '|' + sp.dataset.sp;
    if (k === last) return; last = k;
    if (hover) { outS.textContent = hover.label; outN.textContent = hover.n; }
    else { outS.textContent = cur.dataset.sec; outN.textContent = cur.dataset.n; }
    outF.textContent = '0' + sp.dataset.sp + ' / 06';
  };
  toc.addEventListener('scroll', place, { passive: true });
  place();

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });
  // resting on an entry, the running head reads it out
  toc.addEventListener('xr:show', (ev) => { const e = XR.entry(ev.detail.key), isS = ev.detail.key.startsWith('study/');
    hover = { key: ev.detail.key, label: e ? e.label : '', n: isS ? T.studies[ev.detail.key.slice(6)].year : e ? e.count : '' }; last = ''; place(); });
  toc.addEventListener('xr:clear', () => { hover = null; last = ''; place(); });
})();
