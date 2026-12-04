/* ap-filter "Filter": the index as an app you filter. Built from window.TOC;
   the hover is kit/xref.js, the right side kit/stage.js. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const pad2 = (n) => String(n).padStart(2, '0');
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => RM.matches;

  // icons: one stroke weight, inline
  const I = {
    arrow: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>',
    plus: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg>',
    minus: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12"/></svg>',
    x: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>',
  };
  const label = (no, name, count, total) =>
    `<div class="lab"><i class="sq"></i><span class="no">${no}</span>${esc(name)}<b class="cnt" data-total="${total != null ? total : count}">${count}</b></div>`;

  // the big picture of a study: pic2 where there is one (the 768 cut), else pic
  const bigPic = (s) => s.pic2 ? { src: s.pic2, w: s.pic2W, h: s.pic2H, alt: s.pic2Alt || '' } : { src: s.pic, w: s.picW, h: s.picH, alt: '' };

  let h = `<div class="mark">${esc(T.mark)}</div>`;
  // the byline and the statement open the index (Count II's settled call), set
  // the way a room sets its two-tone statement
  h += `<section class="lead"><div class="by">${T.byline.map((b, i) => `<span class="b${i}">${esc(b)}</span>`).join('')}</div>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="gr">${esc(T.statement.grey)}</span></p></section>`;

  // the bar: Filter, the disciplines as chips, Reset; the years, Grid / List
  const chip = (e, g) => `<button class="chip e" type="button" data-key="${e.key}" data-g="${g}" aria-pressed="false">${esc(e.label)}${sup(e.count)}</button>`;
  h += `<div class="bar" id="bar">
    <div class="bar-r r1"><span class="fl">Filter</span><span class="chips">${T.lines.map((l) => chip(l, 'line')).join('<i class="cm">,</i>')}</span>
      <span class="seg" role="group"><button class="seg-b on" type="button" data-view="list" aria-pressed="true">List</button><i class="cm">,</i><button class="seg-b" type="button" data-view="grid" aria-pressed="false">Grid</button></span></div>
    <div class="bar-r r2"><span class="chips yrs">${T.years.map((y) => chip(y, 'year')).join('<i class="cm">,</i>')}</span>
      <button class="reset" type="button" hidden>Reset${I.x}</button></div>
  </div>`;

  // 01 Selected work: the six features in the rooms' grammar
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const feat = (f, i) => { const s = T.studies[f.k], w = workBy[f.k], l = T.lines.find((x) => x.key === LINE_OF[f.line]), p = bigPic(s);
    return `<article class="ft" data-k="${f.k}" data-tags="${s.tags.join(' ')}" data-year="${s.year}" style="--fill:${s.fill}">
      <div class="ft-k">${esc(l ? l.label : '')}<span class="ft-no">${pad2(i + 1)}</span></div>
      <figure class="ft-p" data-key="${w.key}" style="--ar:${p.w} / ${p.h}"><img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy"></figure>
      <h3 class="ft-t" data-key="${w.key}">${esc(w.label)}</h3>
      <p class="ft-s">${esc(f.text)}</p>
      <div class="ft-c">${esc(s.kind)}<span class="y">${s.year}</span>${I.arrow}</div>
    </article>`; };
  h += `<section class="sec sec-feat" data-sec="feat">${label('01', 'Selected work', 6, 6)}<div class="feats" id="feats">${T.featuredStudies.map(feat).join('')}</div></section>`;

  // 02 Work: 31 result rows, or a grid; the count as a giant Bodoni numeral
  const row = (w, i) => { const s = T.studies[w.k];
    return `<a class="row" data-key="${w.key}" data-k="${w.k}" data-tags="${s.tags.join(' ')}" data-year="${s.year}">
      <span class="no">${pad2(i + 1)}</span>
      <span class="tx"><span class="nm">${esc(w.label)}</span><span class="kd">${esc(s.kind)}<span class="y">${s.year}</span></span></span>
      <figure class="th" style="--ar:${s.picW} / ${s.picH}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>
      <span class="ar">${I.arrow}</span></a>`; };
  h += `<section class="sec sec-work" data-sec="work">
    <div class="work-hd">${label('02', 'Work', 31, 31)}<div class="big" id="big" aria-hidden="true">31</div></div>
    <div class="work list" id="work">${T.work.map(row).join('')}</div></section>`;

  // 03 About: five rows with their ledes (reference 8's list)
  h += `<section class="sec sec-about" data-sec="about">${label('03', 'About', 5, 5)}<div class="abouts">${T.about.map((a) =>
    `<div class="ab" data-key="${a.key}"><span class="nm">${esc(a.label)}${sup(a.count)}</span><p>${esc(a.lede)}</p></div>`).join('')}</div></section>`;

  // tag sets: a run of boxed tags, clamped, More opens it
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const tag = (e, cls) => `<a class="tag ${cls || ''}" data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`;
  const tagset = (id, list) => `<div class="tagset" id="ts-${id}"><div class="tags">${list.map((e) => tag(e)).join('')}</div></div>
    <button class="more" type="button" data-for="ts-${id}" aria-expanded="false"><span class="more-t">More</span>${I.plus}</button>`;

  // 04 Figures: the four leads as big figures with their sentences, the rest as tags
  const fb = byKey('figures'), leadF = new Set(T.figureLeads.map((f) => f.key));
  h += `<section class="sec sec-figs" data-sec="figs">${label('04', 'Figures', 60, 60)}
    <div class="figleads">${T.figureLeads.map((f) => `<div class="fg" data-key="${f.key}"><span class="fn">${esc(f.label)}</span><p>${esc(f.text)}</p></div>`).join('')}</div>
    ${tagset('figs', T.figures.filter((f) => !leadF.has(f.key)))}</section>`;

  // 05 Capabilities: five lead tags in ink, two cards, the rest as tags
  const cb = byKey('capabilities'), leadC = new Set(T.capabilityLeads.list.concat(T.capabilityLeads.cards.map((c) => c.key)));
  h += `<section class="sec sec-caps" data-sec="caps">${label('05', 'Capabilities', 63, 63)}
    <div class="tags leads">${T.capabilityLeads.list.map((k) => tag(cb[k], 'ink')).join('')}</div>
    <div class="cards">${T.capabilityLeads.cards.map((c) => `<div class="card" data-key="${c.key}"><span class="nm">${esc(c.label)}${sup(cb[c.key].count)}</span><p>${esc(c.text)}</p></div>`).join('')}</div>
    ${tagset('caps', T.capabilities.filter((c) => !leadC.has(c.key)))}</section>`;

  // 06 Tools: the Claude Code card, four bars, the rest as tags
  const tb = byKey('tools'), leadT = new Set(T.toolLeads.bars.concat(T.toolLeads.cards.map((c) => c.key)));
  const maxT = Math.max(...T.toolLeads.bars.map((k) => tb[k].count));
  h += `<section class="sec sec-tools" data-sec="tools">${label('06', 'Tools', 41, 41)}
    <div class="cards one">${T.toolLeads.cards.map((c) => `<div class="card" data-key="${c.key}"><span class="nm">${esc(c.label)}${sup(tb[c.key].count)}</span><p>${esc(c.text)}</p></div>`).join('')}</div>
    <div class="bars">${T.toolLeads.bars.map((k) => `<div class="brow" data-key="${k}"><span class="nm">${esc(tb[k].label)}</span><i class="bl" style="--w:${tb[k].count / maxT}"></i><b>${tb[k].count}</b></div>`).join('')}</div>
    ${tagset('tools', T.tools.filter((t) => !leadT.has(t.key)))}</section>`;

  // 07 Worked With: the thirteen credits as tags, open
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<section class="sec sec-cred" data-sec="cred">${label('07', cg.name, 13, 13)}<div class="tags">${T.credits.map((c) => tag(c)).join('')}</div></section>`;

  h += `<div class="foot"><span>${esc(T.byline[0])}</span><span>${esc(T.byline[1])}</span></div>`;
  toc.innerHTML = h;

  XR.init({ root: toc, wires: false, dimDefault: false });
  const cover = document.querySelector('.cover');
  STAGE.init({ toc, cover, node: 'head' });

  // ── the filter ──────────────────────────────────────────────────────────
  const sel = { line: new Set(), year: new Set() };
  const tagOf = { 'line/digital': 'digital', 'line/app': 'app', 'line/systems': 'systems', 'line/creative': 'creative', 'line/branding': 'branding', 'line/interiors': 'interiors' };
  const match = (el) => {
    const tags = el.dataset.tags.split(' '), y = el.dataset.year;
    const okL = !sel.line.size || [...sel.line].some((k) => tags.includes(tagOf[k]));
    const okY = !sel.year.size || sel.year.has('year/' + y);
    return okL && okY;
  };
  const kept = () => new Set([...toc.querySelectorAll('.row')].filter(match).map((r) => r.dataset.k));

  // FLIP: the survivors slide to their new places, the leavers fade, the
  // arrivals fade in
  const reflow = (box, apply) => {
    const items = [...box.children];
    if (still()) { apply(); if (STAGE.redraw) STAGE.redraw(); return; }
    const before = new Map(items.map((el) => [el, el.getBoundingClientRect()]));
    const wasOff = new Set(items.filter((el) => el.classList.contains('off')));
    apply();
    const after = new Map(items.map((el) => [el, el.getBoundingClientRect()]));
    items.forEach((el) => {
      const a = before.get(el), b = after.get(el), off = el.classList.contains('off');
      if (wasOff.has(el) && !off) { el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 360, delay: 120, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' }); return; }
      if (off || !a.width) return;
      const dx = a.left - b.left, dy = a.top - b.top, sx = a.width / b.width || 1;
      if (!dx && !dy && Math.abs(sx - 1) < 0.01) return;
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
    if (STAGE.redraw) STAGE.redraw();
  };
  const leave = (box, apply) => {
    const going = [...box.children].filter((el) => !el.classList.contains('off') && !match(el));
    if (still() || !going.length) { reflow(box, apply); return; }
    Promise.all(going.map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease', fill: 'forwards' }).finished))
      .then(() => { going.forEach((el) => el.getAnimations().forEach((an) => an.cancel())); reflow(box, apply); });
  };

  // counts that count: the small ones in the labels, the giant one over Work
  const tween = (el, to, dur) => {
    const from = +el.textContent || 0; if (from === to) return;
    if (still()) { el.textContent = to; return; }
    const t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const studiesIn = (ks) => (e) => e.studies.some((k) => ks.has(k));
  const recount = () => {
    const ks = kept(), on = sel.line.size || sel.year.size;
    toc.classList.toggle('filtered', !!on);
    const set = (sec, n) => { const c = toc.querySelector(`.sec-${sec} .cnt`); tween(c, n, 500); c.classList.toggle('part', n !== +c.dataset.total); };
    set('feat', T.featuredStudies.filter((f) => ks.has(f.k)).length);
    set('work', ks.size);
    set('figs', T.figures.filter(studiesIn(ks)).length);
    set('caps', T.capabilities.filter(studiesIn(ks)).length);
    set('tools', T.tools.filter(studiesIn(ks)).length);
    set('cred', T.credits.filter(studiesIn(ks)).length);
    tween(document.getElementById('big'), ks.size, 700);
    // a tag that touches nothing in the filter steps back but stays
    toc.querySelectorAll('.tag, .card, .brow, .fg, .ab').forEach((el) => {
      const e = XR.entry(el.dataset.key); el.classList.toggle('dim', !!on && !!e && !e.studies.some((k) => ks.has(k)));
    });
    // a year chip with nothing left under the chosen disciplines steps back too
    toc.querySelectorAll('.chip[data-g="year"]').forEach((c) => {
      const e = XR.entry(c.dataset.key);
      const any = !sel.line.size || e.studies.some((k) => T.studies[k] && [...sel.line].some((l) => T.studies[k].tags.includes(tagOf[l])));
      c.classList.toggle('dim', !any);
    });
    toc.querySelector('.reset').hidden = !on;
  };
  const apply = () => {
    const feats = document.getElementById('feats'), work = document.getElementById('work');
    const go = (box) => () => [...box.children].forEach((el) => el.classList.toggle('off', !match(el)));
    leave(feats, go(feats)); leave(work, go(work));
    recount();
  };
  toc.addEventListener('click', (ev) => {
    const c = ev.target.closest('.chip');
    if (c) { const g = c.dataset.g, k = c.dataset.key;
      if (sel[g].has(k)) sel[g].delete(k); else sel[g].add(k);
      c.classList.toggle('on', sel[g].has(k)); c.setAttribute('aria-pressed', sel[g].has(k));
      apply(); return; }
    if (ev.target.closest('.reset')) { sel.line.clear(); sel.year.clear();
      toc.querySelectorAll('.chip.on').forEach((x) => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      apply(); return; }
    const sb = ev.target.closest('.seg-b');
    if (sb) { const v = sb.dataset.view, work = document.getElementById('work');
      if (work.classList.contains(v)) return;
      toc.querySelectorAll('.seg-b').forEach((b) => { b.classList.toggle('on', b === sb); b.setAttribute('aria-pressed', b === sb); });
      reflow(work, () => { work.classList.remove('list', 'grid'); work.classList.add(v); }); return; }
    const m = ev.target.closest('.more');
    if (m) { const ts = document.getElementById(m.dataset.for), open = !ts.classList.contains('open');
      // open on a height so the tags below slide, not jump
      const h0 = ts.getBoundingClientRect().height;
      ts.classList.toggle('open', open);
      const h1 = ts.getBoundingClientRect().height;
      if (!still()) ts.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' });
      m.setAttribute('aria-expanded', open); m.querySelector('.more-t').textContent = open ? 'Close' : 'More';
      m.querySelector('.ic').outerHTML = open ? I.minus : I.plus;
      if (STAGE.redraw) setTimeout(STAGE.redraw, 400); }
  });
  // a chip pressed with the keyboard still cross-references
  toc.addEventListener('focusin', (ev) => { const c = ev.target.closest('[data-key]'); if (c && XR.show) XR.show(c.dataset.key); });

  // the bar casts a hairline once the index has scrolled under it
  const bar = document.getElementById('bar');
  toc.addEventListener('scroll', () => { bar.classList.toggle('stuck', bar.getBoundingClientRect().top <= 0); }, { passive: true });
})();
