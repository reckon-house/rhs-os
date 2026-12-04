/* mo-parallax "Handover": the index choreographed by the scroll. Thumbnails
   in the statement fly into plates, section heads hand over, counts count,
   rules draw, and Work has a filter row, a Grid / List toggle and arrows. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const H = () => toc.clientHeight;

  // honest pictures: a plate across the half takes the full file (1536 wide
  // for every hp/ picture; Ivy Park and A.R.C. take their second picture)
  const full = (p) => p.replace(/@\d+(\.\w+)$/, '$1');
  const PLATE = { 'ivy-park': 'pic2', arc: 'pic2' };
  const plateSrc = (k) => { const s = T.studies[k], f = PLATE[k] || 'pic'; return { src: full(s[f]), w: s[f + 'W'], h: s[f + 'H'] }; };

  const ICON = {
    plus: '<svg class="ic" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>',
    arrow: '<svg class="ic arr" viewBox="0 0 14 12" aria-hidden="true"><path d="M1 6h11M8 1.5 12.5 6 8 10.5"/></svg>',
  };
  const SECS = [['01', 'Selected work', 6], ['02', 'What I Make', 6], ['03', 'Work', 31], ['04', 'About', 5], ['05', 'Figures', 60],
    ['06', 'Capabilities', 63], ['07', 'Tools', 41], ['08', 'Years', 14], ['09', T.groups.find((g) => g.id === 'credits').name, 13]];
  const bar = (no) => `<div class="sh"><span class="sh-n">${no}</span><span class="sh-t">${esc(SECS.find((s) => s[0] === no)[1])}</span><b class="sh-c" data-n="${SECS.find((s) => s[0] === no)[2]}"></b>
    <span class="sh-r">${SECS.map((s) => `<i${s[0] === no ? ' class="cur"' : ''}>${s[0]}</i>`).join('')}</span></div>`;
  const sec = (no, cls, inner) => `<section class="sec ${cls}" data-no="${no}">${bar(no)}<div class="sec-in">
    <div class="ct-row"><b class="ct" data-n="${SECS.find((s) => s[0] === no)[2]}">0</b><span class="rule"></span></div>${inner}</div></section>`;
  const run = (list, cls) => `<p class="run ${cls}">${list.map((e) => `<a class="e" data-key="${e.key}">${esc(e.label)}<sup>${e.count}</sup></a>`).join(' ')}</p>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const notes = (items, counts) => `<div class="fn">${items.map((f) =>
    `<div class="ln"><a class="e" data-key="${f.key}">${esc(f.label)}<sup>${counts[f.key].count}</sup></a><p>${esc(f.text)}</p></div>`).join('')}</div>`;

  // ── the opening: the statement with the six leads set inline in the line ──
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const feats = T.featuredStudies.map((f, i) => Object.assign({ i, w: workBy[f.k], s: T.studies[f.k], p: plateSrc(f.k), l: T.lines.find((x) => x.key === LINE_OF[f.line]) }, f));
  const thumbs = feats.map((f) => `<span class="th e" data-i="${f.i}" data-key="${f.w.key}" style="--ar:${f.p.w} / ${f.p.h}"><img src="${esc(f.p.src)}" alt="" width="${f.p.w}" height="${f.p.h}"></span>`).join('');
  let h = `<div class="mark">${esc(T.mark)}</div>`;
  h += `<section class="lead"><div class="by">${T.byline.map((b, i) => `<span class="b${i}">${esc(b)}</span>`).join('')}</div>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="ths">${thumbs}</span> <span class="gr">${esc(T.statement.grey)}</span></p></section>`;

  // 01 Selected work: six plates, each the landing place of its thumbnail
  h += sec('01', 'sel', `<div class="plates">${feats.map((f) => `<article class="pl">
      <span class="kick"><b>0${f.i + 1}</b>${esc(f.l.label)}</span>
      <div class="pf" data-i="${f.i}" style="--ar:${f.p.w} / ${f.p.h}"><img src="${esc(f.p.src)}" alt="" width="${f.p.w}" height="${f.p.h}" loading="lazy"></div>
      <a class="e pl-t" data-key="${f.w.key}">${esc(f.w.label)}</a><p class="pl-s">${esc(f.text)}</p><span class="pl-k">${esc(f.s.kind)} ${f.s.year}</span></article>`).join('')}</div>`);

  // 02 What I Make: the six disciplines as rows
  h += sec('02', 'make', `<div class="rows">${T.lines.map((l) => `<div class="row ln"><div class="row-in"><a class="e rt" data-key="${l.key}">${esc(l.label)}<sup>${l.count}</sup></a><p class="rs">${esc(l.sentence)}</p></div></div>`).join('')}</div>`);

  // 03 Work: the filter row, the toggle, then the rows (or tiles)
  const chips = `<div class="ctl"><div class="chips" role="group"><button class="chip on" data-f="">All</button>${T.lines.map((l) =>
      `<button class="chip" data-f="${l.key}" data-key="${l.key}">${esc(l.label)}<sup>${l.count}</sup></button>`).join('')}<button class="chip reset" data-f="" hidden>Reset</button></div>
    <div class="seg" role="group"><button class="on" data-v="list" aria-pressed="true">List</button><button data-v="grid" aria-pressed="false">Grid</button><i></i></div></div>`;
  const tagsOf = (k) => T.lines.filter((l) => l.studies.includes(k)).map((l) => l.key).join(' ');
  h += sec('03', 'work', chips + `<div class="rows" data-view="list">${T.work.map((w, i) => { const s = T.studies[w.k];
      return `<div class="row ln" data-k="${w.k}" data-lines="${tagsOf(w.k)}"><div class="row-in"><span class="ri">${String(i + 1).padStart(2, '0')}</span>
        <figure class="rp" style="--ar:${s.picW} / ${s.picH}"><img src="${esc(s.pic)}" alt="" width="${s.picW}" height="${s.picH}" loading="lazy"></figure>
        <a class="e rt" data-key="${w.key}">${esc(w.label)}</a><span class="rk">${esc(s.kind)}</span><span class="ry">${s.year}</span>${ICON.arrow}</div></div>`; }).join('')}</div>`);

  // 04 About: accordions, the first open
  h += sec('04', 'about', `<div class="accs">${T.about.map((a, i) => `<div class="acc${i ? '' : ' open'}">
      <button class="acc-h" aria-expanded="${i ? 'false' : 'true'}"><span class="e" data-key="${a.key}">${esc(a.label)}<sup>${a.count}</sup></span>${ICON.plus}</button>
      <div class="acc-b"><p>${esc(a.lede)}</p></div></div>`).join('')}</div>`);

  // 05 to 09: the runs
  h += sec('05', 'figs', run(T.figures, 'r-figs') + notes(T.figureLeads, byKey('figures')));
  h += sec('06', 'caps', run(T.capabilities, 'r-caps') + notes(T.capabilityLeads.cards, byKey('capabilities')));
  h += sec('07', 'tools', run(T.tools, 'r-tools') + notes(T.toolLeads.cards, byKey('tools')));
  h += sec('08', 'years', `<p class="run r-years">${T.years.map((y) => `<a class="e" data-key="${y.key}">${y.label}<sup>${y.count}</sup></a>`).join(' ')}</p>`);
  h += sec('09', 'cred', run(T.credits, 'r-cred'));
  // the flying pictures (fixed layer, one per lead)
  h += feats.map((f) => `<img class="fly" data-i="${f.i}" src="${esc(f.p.src)}" alt="" aria-hidden="true">`).join('');
  toc.innerHTML = h;

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });
  const redraw = () => { if (window.STAGE && STAGE.redraw) STAGE.redraw(); };

  // ── the flight: thumbnail to plate ─────────────────────────────────────
  const ths = [...toc.querySelectorAll('.th')], pfs = [...toc.querySelectorAll('.pf')], flys = [...toc.querySelectorAll('.fly')];
  const ease = (t) => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  let raf = 0;
  const fly = () => {
    raf = 0;
    const st = toc.scrollTop, vh = H();
    pfs.forEach((pf, i) => {
      const th = ths[i], f = flys[i];
      if (reduced) { th.classList.add('on'); pf.classList.add('on'); f.style.display = 'none'; return; }
      const fr = pf.getBoundingClientRect(), tr0 = th.getBoundingClientRect();
      // once the thumbnail has scrolled off the top, the flight starts just
      // above the edge instead (the same rect at the moment it leaves, so
      // nothing jumps), and the picture is in view for the whole flight
      const tr = { left: tr0.left, width: tr0.width, height: tr0.height, top: Math.max(tr0.top, -tr0.height - 8) };
      const docTop = fr.top + st;
      // the flight runs from the plate being 1.15 screens down to its top
      // sitting a tenth of a screen from the top; the first starts at rest
      const start = Math.max(0, docTop - vh * 0.98), end = docTop - vh * 0.08;
      const p = Math.min(1, Math.max(0, (st - start) / Math.max(1, end - start)));
      th.classList.toggle('on', p <= 0); pf.classList.toggle('on', p >= 1);
      if (p <= 0 || p >= 1) { f.style.display = 'none'; return; }
      const e = ease(p);
      const x = tr.left + (fr.left - tr.left) * e, y = tr.top + (fr.top - tr.top) * e;
      const w = tr.width + (fr.width - tr.width) * e, hh = tr.height + (fr.height - tr.height) * e;
      f.style.display = y + hh < 0 || y > vh ? 'none' : 'block';
      f.style.width = w.toFixed(1) + 'px'; f.style.height = hh.toFixed(1) + 'px';
      f.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
  };
  let swept = 0;
  const sweep = () => {
    const now = performance.now(); if (now - swept < 120) return; swept = now;
    const vh = H();
    toc.querySelectorAll('.sec:not(.in)').forEach((s) => { if (s.getBoundingClientRect().top < vh * 0.82) { s.classList.add('in'); s.querySelectorAll('.ct').forEach(countUp); } });
    toc.querySelectorAll('.ln:not(.in), .pl:not(.in), .chip:not(.in), .acc:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < vh) { el.style.setProperty('--d', '0ms'); el.classList.add('in'); } });
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(() => { fly(); sweep(); }); };
  toc.addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  if (document.fonts) document.fonts.ready.then(fly);
  fly();

  // ── a section lands: its count counts up, its rule draws, then its rows ──
  const countUp = (el) => {
    const n = +el.dataset.n; if (el.dataset.done) return; el.dataset.done = 1;
    if (reduced) { el.textContent = n; return; }
    const t0 = performance.now(), dur = 900;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - (1 - p) ** 3;
      el.textContent = Math.round(n * e); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const secIO = new IntersectionObserver((es) => es.forEach((en) => { if (!en.isIntersecting) return;
    const s = en.target; s.classList.add('in'); s.querySelectorAll('.ct').forEach(countUp); secIO.unobserve(s); }),
    { root: toc, rootMargin: '0px 0px -18% 0px', threshold: 0 });
  toc.querySelectorAll('.sec').forEach((s) => secIO.observe(s));
  // rows draw their lines as they enter, a short stagger per batch so a
  // fast scroll still ends drawn
  const lnIO = new IntersectionObserver((es) => { let i = 0; es.forEach((en) => { if (!en.isIntersecting) return;
    const el = en.target; el.style.setProperty('--d', (reduced ? 0 : Math.min(i++, 9) * 45) + 'ms'); el.classList.add('in'); lnIO.unobserve(el); }); },
    { root: toc, rootMargin: '0px 0px -6% 0px', threshold: 0 });
  toc.querySelectorAll('.ln, .pl, .chip, .acc').forEach((el) => lnIO.observe(el));

  // ── Work: the filter row and the toggle ────────────────────────────────
  const work = toc.querySelector('.work'), rows = work.querySelector('.rows'), chipsEl = work.querySelector('.chips'), reset = work.querySelector('.reset');
  const setFilter = (f) => {
    chipsEl.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c.dataset.f === f && !c.classList.contains('reset')));
    reset.hidden = !f;
    rows.querySelectorAll('.row').forEach((r) => r.classList.toggle('off', !!f && !(' ' + r.dataset.lines + ' ').includes(' ' + f + ' ')));
    work.dataset.filter = f;
    setTimeout(redraw, 420);
  };
  chipsEl.addEventListener('click', (ev) => { const c = ev.target.closest('.chip'); if (c) setFilter(c.dataset.f); });
  const seg = work.querySelector('.seg'), segI = seg.querySelector('i');
  work.querySelector('.ct-row').appendChild(seg);
  const setView = (v) => {
    seg.querySelectorAll('button').forEach((b) => { const on = b.dataset.v === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    rows.dataset.view = v;
    const b = seg.querySelector('.on'); segI.style.left = b.offsetLeft + 'px'; segI.style.width = b.offsetWidth + 'px';
    setTimeout(redraw, 420);
  };
  seg.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (b) setView(b.dataset.v); });
  if (document.fonts) document.fonts.ready.then(() => setView('list')); else setView('list');
  addEventListener('resize', () => setView(rows.dataset.view));
  rows.addEventListener('transitionend', redraw);

  // ── About: accordions ──────────────────────────────────────────────────
  toc.querySelectorAll('.acc-h').forEach((b) => b.addEventListener('click', () => {
    const a = b.closest('.acc'), open = !a.classList.contains('open');
    a.classList.toggle('open', open); b.setAttribute('aria-expanded', open); setTimeout(redraw, 380); }));
  toc.querySelector('.accs').addEventListener('transitionend', redraw);

  // for the shoot: the controls without a pointer
  window.HANDOVER = { filter: setFilter, view: setView, fly };
})();
