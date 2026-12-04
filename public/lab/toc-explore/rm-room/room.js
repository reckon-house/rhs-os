/* rm-room "One Room": the index built as one long case-study room from
   window.TOC and window.PICS; then the hover (kit/xref.js), the right side
   (kit/stage.js), the running head, the Grid / List toggle and the counts. */
(function () {
  const T = window.TOC, P = window.PICS, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const label = (k) => (workBy[k] || {}).label || (XR.entry('study/' + k) || {}).label || T.studies[k].title;
  const line = (key) => T.lines.find((l) => l.key === key);
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const featured = new Set(T.featuredStudies.map((f) => f.k));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad2 = (n) => String(n).padStart(2, '0');

  // a picture: the frame carries the ratio; big = the largest file (full-bleed), else the 768 cut
  const pic = (k, which, cls) => {
    const p = P[k], src = which === 'big' ? (p.big || p.small) : which === 'big2' ? (p.big2 || p.big || p.small) : which === 'small2' ? (p.small2 || p.small) : p.small;
    return `<figure class="pl ${cls || ''}" data-key="study/${k}" style="--ar:${src.w}/${src.h}; --r:${(src.w / src.h).toFixed(4)}; --nw:${src.w}px">
      <span class="im"><img src="${esc(src.src)}" width="${src.w}" height="${src.h}" alt="" loading="lazy" decoding="async"></span></figure>`;
  };
  const cap = (k) => { const s = T.studies[k]; return `<figcaption class="cap"><span class="t">${esc(label(k))}</span><span class="g">${esc(s.kind)}</span><span class="y">${s.year}</span></figcaption>`; };
  // a pair at one height: the rooms' row, each frame flexed by its ratio
  const pair = (ks) => `<div class="prow">${ks.map((k) => pic(k, 'small', 'grow').replace('</figure>', cap(k) + '</figure>')).join('')}</div>`;
  const full = (k, which) => pic(k, which || 'big', 'full grow par').replace('</figure>', cap(k) + '</figure>');
  const thumb = (k) => { const p = P[k].small; return `<i class="th" data-key="study/${k}"><img src="${esc(p.src)}" alt="" loading="lazy"></i>`; };

  // a section's label: number, name, count (the count counts up once when it arrives)
  const kick = (no, name, count) => `<div class="kick"><b>${no}</b><span class="kn">${esc(name)}</span><span class="kc" data-n="${count}">${count}</span></div>`;

  // a study row: number, Work label, kind, year; the whole row is the hover target
  const row = (k, i) => { const s = T.studies[k];
    return `<li class="row" data-key="study/${k}"><b class="n">${pad2(i + 1)}</b><span class="t">${esc(label(k))}</span><span class="k">${esc(s.kind)}</span><span class="y">${s.year}</span></li>`; };
  // a body-size run of entries with their counts
  const run = (list, cls) => `<p class="run ${cls || ''}">${list.map((e) => `<a class="e" data-key="${e.key}">${esc(e.label)}<sup>${e.count}</sup></a>`).join('<span class="sep">, </span>')}</p>`;

  // the four cross-reference words in the statement carry a lead study's picture and scroll to their sections
  const XW = { discipline: ['ivy-park', 's-02'], capability: ['arc', 's-09'], figure: ['sally-os', 's-08'], tool: ['dsc', 's-10'] };
  const grey = esc(T.statement.grey).replace(/\b(discipline|capability|figure|tool)\b/g, (w) =>
    `<span class="xw">${thumb(XW[w][0])}<button class="x" type="button" data-go="${XW[w][1]}">${w}</button></span>`);

  let h = '';
  // the cover: the first feature's second picture, full-bleed, with its credit line
  const c0 = T.featuredStudies[0].k;
  h += `<section class="open" id="s-00">
    ${pic(c0, 'big2', 'full par cvr')}
    <p class="credit"><a data-key="study/${c0}"><span class="t">${esc(label(c0))}</span> <span class="g">${esc(T.studies[c0].kind)}</span></a><span class="y">${T.studies[c0].year}</span></p>
    <h1 class="name">${esc(T.mark)}</h1>
    <p class="by">${T.byline.map((b, i) => `<span class="b${i}">${esc(b)}</span>`).join('')}</p>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="g">${grey}</span></p></section>`;

  // 01 Selected work: the six features as plates (Grid) or rows (List)
  const feats = T.featuredStudies.map((f) => ({ k: f.k, text: f.text, line: line(LINE_OF[f.line]) }));
  const fstat = (f, big) => { const s = T.studies[f.k];
    return `<div class="fs${big ? ' big' : ''}"><span class="fk">${esc(f.line.label)}</span>
      <p class="say"><a class="ink" data-key="study/${f.k}">${esc(label(f.k))}.</a> <span class="g">${esc(f.text)}</span></p>
      <span class="kind">${esc(s.kind)} <span class="y">${s.year}</span></span></div>`; };
  // a feature carries its picture's ratio, so a pair sits at one height
  const ratio = (k, which) => { const p = P[k], src = which === 'big' ? (p.big || p.small) : p.small; return (src.w / src.h).toFixed(4); };
  const fpl = (f, which, cls) => pic(f.k, which, cls);
  const art = (f, which, cls, big) => `<article class="ft" style="--r:${ratio(f.k, which)}">${fpl(f, which, cls)}${fstat(f, big)}</article>`;
  const F = feats;
  h += `<section class="sec feat" id="s-01" data-no="01">
    <div class="kickrow">${kick('01', 'Selected work', F.length)}
      <div class="seg" role="group"><button type="button" class="on" data-view="grid">Grid</button><button type="button" data-view="list">List</button></div></div>
    <div class="grid">
      ${art(F[1], 'big', 'full grow par', true)}
      <div class="prow two">${art(F[0], 'small', 'grow')}${art(F[2], 'small', 'grow')}</div>
      <div class="prow two">${art(F[3], 'small', 'grow')}${art(F[4], 'small', 'grow')}</div>
      ${art(F[5], 'big', 'full grow par', true)}
    </div>
    <ol class="rows list">${F.map((f, i) => row(f.k, i)).join('')}</ol>
  </section>`;

  // 02 to 07: each discipline as a room section. Its sentence in ink, its lead's
  // second sentence in grey after a thumbnail of the lead; its studies as rows;
  // then plates of studies the features do not show
  const PLATES = {
    'line/digital': [['nordstrom-beauty', 'jeffrey-ecommerce']],
    'line/app': [['dsc', 'sizzle']],
    'line/systems': [['nordstrom-framework', 'sally-design-system']],
    'line/creative': [['hill-country-oak', 'big'], ['amber-shockey-co', 'you-by-sally']],
    'line/branding': [['black-white-type', 'j-christianson'], ['capitan-boot-co', 'big']],
    'line/interiors': [['chalet', 'big'], ['fairview-sitting', 'hill-country-living']],
  };
  T.lines.forEach((l, i) => {
    const no = pad2(i + 2), lead = l.lead, s = T.studies[lead];
    const plates = (PLATES[l.key] || []).map((r) => r[1] === 'big' ? full(r[0]) : pair(r)).join('');
    h += `<section class="sec disc" id="s-${no}" data-no="${no}">
      ${kick(no, l.label, l.count)}
      <div class="hd" data-key="${l.key}"><p class="say"><span class="ink">${esc(l.sentence)}</span></p></div>
      <p class="say lead"><span class="g">${thumb(lead)}${esc(s.rest || s.fact)}</span></p>
      <ol class="rows">${l.studies.map(row).join('')}</ol>
      <div class="plates">${plates}</div>
    </section>`;
  });

  // 08 Figures: the rooms' black band of the four lead readouts, then the sixty as a run
  const fb = Object.fromEntries(T.figures.map((e) => [e.key, e]));
  h += `<section class="sec figs" id="s-08" data-no="08">${kick('08', 'Figures', T.figures.length)}
    <div class="band">${T.figureLeads.map((f) => `<div class="fm" data-key="${f.key}"><div class="fn">${esc(f.label)}</div><p class="fs">${esc(f.text)}</p></div>`).join('')}</div>
    ${run(T.figures)}</section>`;

  // 09 Capabilities: the two cards under hairlines, then the run
  const cb = Object.fromEntries(T.capabilities.map((e) => [e.key, e]));
  h += `<section class="sec caps" id="s-09" data-no="09">${kick('09', 'Capabilities', T.capabilities.length)}
    <div class="cards">${T.capabilityLeads.cards.map((c) => `<div class="card" data-key="${c.key}"><h3>${esc(c.label)}<sup>${cb[c.key].count}</sup></h3><p>${esc(c.text)}</p></div>`).join('')}</div>
    ${run(T.capabilities)}</section>`;

  // 10 Tools: the Claude Code card, then the run
  const tb = Object.fromEntries(T.tools.map((e) => [e.key, e]));
  h += `<section class="sec tools" id="s-10" data-no="10">${kick('10', 'Tools', T.tools.length)}
    <div class="cards one">${T.toolLeads.cards.map((c) => `<div class="card" data-key="${c.key}"><h3>${esc(c.label)}<sup>${tb[c.key].count}</sup></h3><p>${esc(c.text)}</p></div>`).join('')}</div>
    ${run(T.tools)}</section>`;

  // 11 About: five titled entries with their ledes
  h += `<section class="sec about" id="s-11" data-no="11">${kick('11', 'About', T.about.length)}
    <div class="cards">${T.about.map((a) => `<div class="card" data-key="${a.key}"><h3>${esc(a.label)}<sup>${a.count}</sup></h3><p>${esc(a.lede)}</p></div>`).join('')}</div></section>`;

  // 12 Years, 13 Worked With: runs
  h += `<section class="sec years" id="s-12" data-no="12">${kick('12', 'Years', T.years.length)}${run(T.years, 'yrs')}</section>`;
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<section class="sec cred" id="s-13" data-no="13">${kick('13', cg.name, T.credits.length)}${run(T.credits)}</section>`;

  // the running head: the mark and the section numbers, each a button
  const SECS = [['01', 'Selected work'], ...T.lines.map((l, i) => [pad2(i + 2), l.label]), ['08', 'Figures'], ['09', 'Capabilities'], ['10', 'Tools'], ['11', 'About'], ['12', 'Years'], ['13', 'Worked With']];
  h = `<div class="bar"><div class="bar-in"><span class="bm">${esc(T.mark)}</span><nav class="chs">${SECS.map(([no, nm]) =>
    `<button type="button" class="ch" data-go="s-${no}"><b>${no}</b><i>${esc(nm)}</i></button>`).join('')}</nav></div></div>` + h;
  toc.innerHTML = h;

  // the name fills the measure, as a room's title is fitted
  const name = toc.querySelector('.name');
  const fitName = () => {
    name.style.fontSize = '100px';
    const avail = toc.clientWidth - 2 * parseFloat(getComputedStyle(toc).getPropertyValue('--m'));
    const w = name.getBoundingClientRect().width;
    name.style.fontSize = Math.floor(100 * avail / w * 0.995) + 'px';
    if (window.STAGE && STAGE.redraw) STAGE.redraw();
  };
  // the band's figures are fitted to their cells, as the rooms fit theirs
  const fitFigs = () => toc.querySelectorAll('.band .fm').forEach((fm) => {
    const fn = fm.querySelector('.fn'), max = +getComputedStyle(fm).getPropertyValue('--fmax');
    fm.style.setProperty('--fz', max + 'px');
    // the text's own width (a block's scrollWidth is its box, not its overflow)
    const rg = document.createRange(); rg.selectNodeContents(fn);
    const w = rg.getBoundingClientRect().width, cell = fm.clientWidth;
    if (cell && w > cell) fm.style.setProperty('--fz', Math.floor(max * cell / w) + 'px');
  });
  const fit = () => { fitName(); fitFigs(); };
  fit();
  if (document.fonts) { document.fonts.ready.then(fit); document.fonts.load('400 100px "Bodoni Moda"').then(fit); }
  addEventListener('resize', fit);

  // go to a section (the statement's words, the running head's numbers)
  const go = (id) => { const t = document.getElementById(id); if (!t) return;
    toc.scrollTo({ top: t.offsetTop - 44, behavior: reduced ? 'auto' : 'smooth' }); };
  toc.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));

  // Grid / List on Selected work
  const feat = toc.querySelector('.feat');
  feat.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
    feat.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
    feat.dataset.view = b.dataset.view;
    if (window.STAGE && STAGE.redraw) STAGE.redraw();
  }));

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });
  // a study's focus carries its own first sentence (stage.js leaves it blank for Work entries)
  toc.addEventListener('xr:show', (ev) => { const k = ev.detail.key; if (!k.startsWith('study/')) return;
    const s = document.querySelector('.cover .stg-s'); if (s && !s.textContent.trim()) s.textContent = T.studies[k.slice(6)].fact; });

  // the running head appears once the name has gone, and lights the section you are in
  const bar = toc.querySelector('.bar'), chs = [...toc.querySelectorAll('.ch')];
  const secs = [...toc.querySelectorAll('.sec')];
  let cur = '';
  const light = () => {
    const top = toc.scrollTop + 120;
    let on = '';
    secs.forEach((s) => { if (s.offsetTop <= top) on = s.id; });
    if (on === cur) return; cur = on;
    chs.forEach((c) => c.classList.toggle('on', c.dataset.go === on));
  };
  const past = () => { toc.classList.toggle('past', toc.scrollTop > name.offsetTop + name.offsetHeight - 40); };
  toc.addEventListener('scroll', () => { past(); light(); }, { passive: true });
  past(); light();

  // a section's count counts up once, when its label first arrives
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return; io.unobserve(en.target);
      const el = en.target, n = +el.dataset.n, t0 = performance.now(), dur = 500;
      const step = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(n * e); if (p < 1) requestAnimationFrame(step); };
      el.textContent = '0'; requestAnimationFrame(step);
    }), { root: toc, threshold: 0.5 });
    toc.querySelectorAll('.kc').forEach((el) => io.observe(el));
  }
})();
