/* bl-bands "Bands": black bands carry each section's word, the lists
   between them set big and centred, the long lists opening in place from a
   black arrow button; then the hover (kit/xref.js) and the wired right side
   (kit/stage.js). */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const plate = (s) => (s.pic2 && s.pic2W ? s.pic2 : s.pic);
  const sup = (n) => `<sup>${n}</sup>`;
  const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M3 8.5l5 5 5-5"/></svg>';
  // a band: the count in Bodoni, the word fitted to the half (fitBands)
  const band = (word, n, cls) => `<div class="bh ${cls || ''}"><b class="bn" data-n="${n}">${RM ? n : 0}</b><span class="bw">${esc(word)}</span></div>`;
  const item = (e, extra) => `<li class="row rise"><a class="e" data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>${extra || ''}</li>`;
  const run = (list, cls) => `<p class="run ${cls || ''}">${list.map((e) => `<a class="e" data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`).join(', ')}</p>`;
  // a list whose leads show and whose rest opens from a black arrow button
  const moreList = (leads, rest, of) => `<ul class="rows">${leads.map(of).join('')}</ul>
    <div class="morewrap"><ul class="rows more-rows" hidden>${rest.map((e, i) => of(e, i)).join('')}</ul></div>
    <button class="more" type="button" aria-expanded="false"><span class="ml">More</span><span class="mc">Close</span>${ARROW}</button>`;

  let h = `<div class="mark">${esc(T.mark)}</div>`;

  // the opening: byline and statement, centred like the manifesto's blocks
  h += `<header class="opening"><div class="by">${T.byline.map((b) => `<span>${esc(b)}</span>`).join('')}</div>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="gr">${esc(T.statement.grey)}</span></p></header>`;

  // Selected work: the first band holds the six features as plates on the black
  h += `<section class="sec sec-sel">${band('Selected work', T.featuredStudies.length, 'sel-head')}<div class="sel">${T.featuredStudies.map((f, i) => {
    const s = T.studies[f.k], w = workBy[f.k], l = T.lines.find((x) => x.key === LINE_OF[f.line]);
    return `<article class="sf" style="--fill:${esc(s.fill)}"><figure class="sf-p" data-key="${w.key}"><img src="${esc(plate(s))}" alt="${esc(s.pic2Alt || '')}" loading="${i ? 'lazy' : 'eager'}"></figure>
      <div class="sf-t"><a class="e sf-n" data-key="${w.key}"><i>${esc(w.label)}</i></a>
      <p class="sf-s">${esc(f.text)}</p><span class="sf-c">${esc(l ? l.label : '')}<i>${esc(s.kind)}</i><i>${s.year}</i></span></div></article>`; }).join('')}</div></section>`;

  // What I make: six rows with their sentence, on paper, no band
  h += `<section class="sec sec-lines"><h2 class="lab"><span>(What I make)</span><b>${T.lines.length}</b></h2><ul class="rows big">${T.lines.map((l) =>
    item(l, `<p class="s">${esc(l.sentence)}</p>`)).join('')}</ul></section>`;

  // Work: 31 rows, centred, under its band
  h += `<section class="sec sec-work">${band('Work', T.work.length)}<ul class="rows big">${T.work.map((w) => { const s = T.studies[w.k];
    return `<li class="row rise"><a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="k">${esc(s.kind)}</span></li>`; }).join('')}</ul></section>`;

  // Capabilities: the five leads and two cards show, the other 56 open from the button
  const cb = byKey('capabilities'), cardText = Object.fromEntries(T.capabilityLeads.cards.map((c) => [c.key, c.text]));
  const capLeadKeys = [...T.capabilityLeads.list, ...T.capabilityLeads.cards.map((c) => c.key)];
  const capLeads = capLeadKeys.map((k) => cb[k]).filter(Boolean), capRest = T.capabilities.filter((c) => !capLeadKeys.includes(c.key));
  h += `<section class="sec sec-caps">${band('Capabilities', T.capabilities.length)}${moreList(capLeads, capRest, (c, i) =>
    `<li class="row rise" style="--i:${i || 0}"><a class="e" data-key="${c.key}">${esc(c.label)}${sup(c.count)}</a>${cardText[c.key] ? `<p class="s">${esc(cardText[c.key])}</p>` : ''}</li>`)}</section>`;

  // Figures: the four leads huge with their sentence, the other 56 open as a run
  const fb = byKey('figures'), figLeadKeys = T.figureLeads.map((f) => f.key);
  const figRest = T.figures.filter((f) => !figLeadKeys.includes(f.key));
  h += `<section class="sec sec-figs">${band('Figures', T.figures.length)}<div class="figleads">${T.figureLeads.map((f) =>
    `<div class="fig rise"><a class="e fn" data-key="${f.key}">${esc(f.label)}</a><p class="fs">${esc(f.text)}</p></div>`).join('')}</div>
    <div class="morewrap"><div class="more-rows" hidden>${run(figRest, 'figrun')}</div></div>
    <button class="more" type="button" aria-expanded="false"><span class="ml">More</span><span class="mc">Close</span>${ARROW}</button></section>`;

  // Tools: Claude Code and the four bars show, the other 36 open from the button
  const tb = byKey('tools'), tcard = T.toolLeads.cards[0];
  const toolLeadKeys = [tcard.key, ...T.toolLeads.bars];
  const toolLeads = toolLeadKeys.map((k) => tb[k]).filter(Boolean), toolRest = T.tools.filter((t) => !toolLeadKeys.includes(t.key));
  h += `<section class="sec sec-tools">${band('Tools', T.tools.length)}${moreList(toolLeads, toolRest, (t, i) =>
    `<li class="row rise" style="--i:${i || 0}"><a class="e" data-key="${t.key}">${esc(t.label)}${sup(t.count)}</a>${t.key === tcard.key ? `<p class="s">${esc(tcard.text)}</p>` : ''}</li>`)}</section>`;

  // About: five rows with their ledes
  h += `<section class="sec sec-about">${band('About', T.about.length)}<ul class="rows big">${T.about.map((a) => item(a, `<p class="s">${esc(a.lede)}</p>`)).join('')}</ul></section>`;

  // Years and Worked With: runs, low in the order
  h += `<section class="sec sec-years">${band('Years', T.years.length)}${run(T.years, 'yearrun rise')}</section>`;
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<section class="sec sec-cred">${band('Worked with', T.credits.length)}<p class="full">${esc(cg.name)}</p>${run(T.credits, 'credrun rise')}</section>`;

  toc.innerHTML = h;

  // each band's word fitted to the width of the half, so it is as big as the half allows
  const fitBands = () => {
    const pad = parseFloat(getComputedStyle(toc).getPropertyValue('--pad')) || 28;
    const avail = toc.clientWidth - 2 * pad;
    toc.querySelectorAll('.bw').forEach((w) => {
      w.style.fontSize = '100px';
      // the word's own ink, not the block it sits in
      const rg = document.createRange(); rg.selectNodeContents(w);
      const r = rg.getBoundingClientRect().width || 1;
      w.style.fontSize = Math.max(60, Math.floor(100 * avail / r)) + 'px';
    });
    if (window.STAGE && STAGE.redraw) STAGE.redraw();
  };
  fitBands();
  if (document.fonts) document.fonts.ready.then(fitBands);
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fitBands, 120); });

  // the More buttons: the rest of a list opens in place, its rows rising in turn
  toc.querySelectorAll('.more').forEach((b) => b.addEventListener('click', () => {
    const sec = b.closest('.sec'), wrap = sec.querySelector('.morewrap'), rows = sec.querySelector('.more-rows');
    const open = !b.classList.contains('on');
    if (open) rows.hidden = false;
    requestAnimationFrame(() => { b.classList.toggle('on', open); sec.classList.toggle('opened', open); b.setAttribute('aria-expanded', String(open)); });
    const done = () => { if (!open) rows.hidden = true; if (window.STAGE && STAGE.redraw) STAGE.redraw(); };
    if (RM) setTimeout(done, 20); else wrap.addEventListener('transitionend', (ev) => { if (ev.target === wrap) done(); }, { once: true });
  }));

  // the hover picture: one element, beside the rested row on the gutter side
  const peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = '<img alt="">'; toc.appendChild(peek);
  const pimg = peek.querySelector('img');
  const hidePeek = () => peek.classList.remove('on');
  toc.addEventListener('xr:show', (ev) => {
    const { key, el } = ev.detail;
    if (!el.closest('.rows, .run, .figleads')) return hidePeek();
    const ks = XR.studiesOf(key).filter((k) => T.studies[k]); if (!ks.length) return hidePeek();
    const s = T.studies[ks[0]];
    if (pimg.dataset.k !== s.k) { pimg.src = s.pic; pimg.dataset.k = s.k; }
    const r = el.getBoundingClientRect(), tr = toc.getBoundingClientRect();
    const line = r.height > 80 ? 36 : r.height / 2;
    // the picture keeps clear of the row's first line of ink (its kind too):
    // it shrinks to the air that is left, and steps aside when there is none
    const flip = document.documentElement.hasAttribute('data-flip');
    const rg = document.createRange(); rg.selectNodeContents(el.closest('.row, .fig, .run') || el);
    const full = 170, cy = r.top + line, fh = full * 0.7;
    // every line the picture would cover, not only the first
    const lines = [...rg.getClientRects()].filter((q) => q.width > 1 && q.height > 1 && q.bottom > cy - fh / 2 && q.top < cy + fh / 2);
    const pad = parseFloat(getComputedStyle(toc).getPropertyValue('--pad')) || 28;
    const air = flip ? Math.min(...lines.map((q) => q.left), tr.right) - (tr.left + pad) - 14 : (tr.right - pad) - Math.max(...lines.map((q) => q.right), tr.left) - 14;
    const w = Math.min(full, Math.max(0, air));
    if (w < 96) return hidePeek();
    peek.style.width = w + 'px'; pimg.style.width = w + 'px'; pimg.style.height = Math.round(w * 0.7) + 'px';
    peek.style.top = Math.round(r.top - tr.top + toc.scrollTop + line) + 'px';
    peek.classList.add('on');
  });
  toc.addEventListener('xr:clear', hidePeek);

  // the band counts count up as the band enters
  if (!RM) {
    const io = new IntersectionObserver((es) => es.forEach((x) => {
      if (!x.isIntersecting) return; io.unobserve(x.target);
      const n = +x.target.dataset.n, t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / 420), e = 1 - Math.pow(1 - p, 3); x.target.textContent = Math.round(n * e); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { root: toc, threshold: 0.1 });
    toc.querySelectorAll('.bn[data-n]').forEach((c) => io.observe(c));
  }

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });
})();
