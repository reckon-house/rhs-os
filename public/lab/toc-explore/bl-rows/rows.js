/* bl-rows "Roster": every section a big list from window.TOC, Selected work
   as rows that open into full-bleed pictures, a hover picture beside any
   row; then the hover (kit/xref.js) and the wired right side (kit/stage.js). */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  // the plate for a full-bleed picture: the study's own larger file (pic2,
  // ~3080px wide), else its lead picture (Faux Reel has no plate)
  const plate = (s) => (s.pic2 && s.pic2W ? s.pic2 : s.pic);
  const sup = (n) => `<sup>${n}</sup>`;
  const lab = (name, n) => `<h2 class="lab"><span>(${esc(name)})</span><b class="n" data-n="${n}">${RM ? n : 0}</b></h2>`;
  const PLUS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v11M2.5 8h11"/></svg>';
  const rows = (list, cls, of) => `<ul class="rows ${cls || ''}">${list.map((e) => `<li class="row rise">${of ? of(e) : `<a class="e" data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`}</li>`).join('')}</ul>`;
  const run = (list, cls) => `<p class="run ${cls || ''}">${list.map((e) => `<a class="e" data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`).join(', ')}</p>`;

  let h = `<div class="mark">${esc(T.mark)}</div>`;

  // the opening: the byline and the statement, set as the rooms' two-tone statement
  h += `<header class="opening"><div class="by">${T.byline.map((b) => `<span>${esc(b)}</span>`).join('')}</div>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="gr">${esc(T.statement.grey)}</span></p></header>`;

  // Selected work: six huge rows, open into full-bleed plates; a plus / cross button folds each
  h += `<section class="sec sel">${lab('Selected work', T.featuredStudies.length)}${T.featuredStudies.map((f, i) => {
    const s = T.studies[f.k], w = workBy[f.k], l = T.lines.find((x) => x.key === LINE_OF[f.line]);
    return `<article class="ft open" style="--fill:${esc(s.fill)}"><div class="ft-h"><div class="ft-hd"><span class="ft-k">${esc(l ? l.label : '')}</span>
      <a class="e ft-n" data-key="${w.key}">${esc(w.label)}</a></div>
      <button class="arrow" type="button" aria-expanded="true" aria-label="Close">${PLUS}</button></div>
      <div class="ft-b"><div class="ft-bi"><figure class="ft-p" data-key="${w.key}"><img src="${esc(plate(s))}" alt="${esc(s.pic2Alt || '')}" loading="${i ? 'lazy' : 'eager'}"></figure>
      <p class="ft-s">${esc(f.text)}</p><span class="ft-c">${esc(s.kind)}<i>${s.year}</i></span></div></div></article>`; }).join('')}</section>`;

  // What I make: six rows with their sentence
  h += `<section class="sec lines">${lab('What I make', T.lines.length)}${rows(T.lines, 'big', (l) =>
    `<a class="e" data-key="${l.key}">${esc(l.label)}${sup(l.count)}</a><p class="s">${esc(l.sentence)}</p>`)}</section>`;

  // Work: 31 rows at the biggest size, with a List / Grid toggle
  h += `<section class="sec work" data-view="list"><div class="labrow">${lab('Work', T.work.length)}
    <div class="seg" role="group"><button type="button" class="on" data-view="list">List</button><span>,</span><button type="button" data-view="grid">Grid</button></div></div>
    ${rows(T.work, 'big', (w) => { const s = T.studies[w.k];
      return `<a class="e" data-key="${w.key}">${esc(w.label)}<span class="k">${esc(s.kind)}</span></a>
        <figure class="gp"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; })}</section>`;

  // Capabilities: 63 rows a size down; the two cards keep their sentence under the row
  const cards = Object.fromEntries(T.capabilityLeads.cards.map((c) => [c.key, c.text]));
  h += `<section class="sec caps">${lab('Capabilities', T.capabilities.length)}${rows(T.capabilities, 'mid', (c) =>
    `<a class="e" data-key="${c.key}">${esc(c.label)}${sup(c.count)}</a>${cards[c.key] ? `<p class="s">${esc(cards[c.key])}</p>` : ''}`)}</section>`;

  // Figures as numbers: the four leads huge in Bodoni with their sentences, the rest as a run
  const fb = byKey('figures'), leadKeys = new Set(T.figureLeads.map((f) => f.key));
  h += `<section class="sec figs">${lab('Figures', T.figures.length)}<div class="figleads">${T.figureLeads.map((f) =>
    `<div class="fig rise"><a class="e fn" data-key="${f.key}">${esc(f.label)}</a><p class="fs">${esc(f.text)}</p></div>`).join('')}</div>
    ${run(T.figures.filter((f) => !leadKeys.has(f.key)), 'figrun rise')}</section>`;

  // Tools: Claude Code with its sentence, then 41 rows
  const tcard = T.toolLeads.cards[0];
  h += `<section class="sec tools">${lab('Tools', T.tools.length)}${rows(T.tools, 'mid', (t) =>
    `<a class="e" data-key="${t.key}">${esc(t.label)}${sup(t.count)}</a>${t.key === tcard.key ? `<p class="s">${esc(tcard.text)}</p>` : ''}`)}</section>`;

  // About: five rows with their ledes
  h += `<section class="sec about">${lab('About', T.about.length)}${rows(T.about, 'big', (a) =>
    `<a class="e" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="s">${esc(a.lede)}</p>`)}</section>`;

  // Years and Worked With: runs, low in the order
  h += `<section class="sec years">${lab('Years', T.years.length)}${run(T.years, 'yearrun rise')}</section>`;
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<section class="sec cred">${lab(cg.name, T.credits.length)}${run(T.credits, 'credrun rise')}</section>`;

  toc.innerHTML = h;

  // the hover picture: one element, placed beside the rested row on the gutter side
  const peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = '<img alt="">'; toc.appendChild(peek);
  const pimg = peek.querySelector('img');
  const hidePeek = () => peek.classList.remove('on');
  toc.addEventListener('xr:show', (ev) => {
    const { key, el } = ev.detail;
    const inWork = el.closest('.work');
    if (!el.closest('.rows, .run') || (inWork && inWork.dataset.view === 'grid')) return hidePeek();
    const ks = XR.studiesOf(key).filter((k) => T.studies[k]); if (!ks.length) return hidePeek();
    const s = T.studies[ks[0]];
    if (pimg.dataset.k !== s.k) { pimg.src = s.pic; pimg.dataset.k = s.k; }
    const r = el.getBoundingClientRect(), tr = toc.getBoundingClientRect();
    const line = r.height > 80 ? 40 : r.height / 2;
    // the picture keeps clear of the row's first line of ink (its kind too):
    // it shrinks to the air that is left, and steps aside when there is none
    const flip = document.documentElement.hasAttribute('data-flip');
    const rg = document.createRange(); rg.selectNodeContents(el.closest('.row, .fig, .run') || el);
    const full = 200, cy = r.top + line, fh = full * 0.7;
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

  // Selected work: the button folds the picture away and brings it back
  toc.querySelectorAll('.ft .arrow').forEach((b) => b.addEventListener('click', () => {
    const ft = b.closest('.ft'), body = ft.querySelector('.ft-b'), inner = ft.querySelector('.ft-bi');
    const open = !ft.classList.contains('open');
    if (open) inner.hidden = false;
    requestAnimationFrame(() => { ft.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? 'Close' : 'Open'); });
    const done = () => { if (!ft.classList.contains('open')) inner.hidden = true; if (window.STAGE && STAGE.redraw) STAGE.redraw(); };
    if (RM) { setTimeout(done, 20); } else body.addEventListener('transitionend', done, { once: true });
  }));

  // Work: List / Grid
  const work = toc.querySelector('.work');
  work.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    work.dataset.view = b.dataset.view;
    work.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
    hidePeek();
    setTimeout(() => { if (window.STAGE && STAGE.redraw) STAGE.redraw(); }, RM ? 20 : 420);
  }));

  // the counts count up as their label enters
  if (!RM) {
    const io = new IntersectionObserver((es) => es.forEach((x) => {
      if (!x.isIntersecting) return; io.unobserve(x.target);
      const n = +x.target.dataset.n, t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / 420), e = 1 - Math.pow(1 - p, 3); x.target.textContent = Math.round(n * e); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { root: toc, threshold: 0.1 });
    toc.querySelectorAll('.n[data-n]').forEach((c) => io.observe(c));
  }

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });
})();
