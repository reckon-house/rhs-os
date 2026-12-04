/* mo-bleed "Bleeds": six plates, one per discipline, each the lead study's
   picture on its colour with the discipline word across it; the index lists
   under them in the rooms' statement type; a cursor preview over Work. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const label = (k) => workBy[k] ? workBy[k].label : T.studies[k].title;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flip = () => document.documentElement.hasAttribute('data-flip');

  // honest pictures: the @768 thumb is 768px wide, so 384 CSS px is the most
  // it can carry; a plate across the half (748px) takes the full file, which
  // for every hp/ picture is 1536 wide (1120 for Ivy Park, so Ivy Park and
  // A.R.C., whose lead picture is a portrait phone, take their second picture)
  const full = (p) => p.replace(/@\d+(\.\w+)$/, '$1');
  const PLATE = { 'ivy-park': 'pic2', arc: 'pic2' };
  const plateSrc = (k) => { const s = T.studies[k], f = PLATE[k] || 'pic';
    return { src: full(s[f]), w: s[f + 'W'], h: s[f + 'H'] }; };
  const lum = (hex) => { const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };

  // a section's label, its count as the Bodoni highlight, then its list
  const sect = (no, name, count, cls, inner) =>
    `<section class="ls ${cls}" data-no="${no}"><div class="lh"><span class="no">${no}</span><span class="nm">${esc(name)}</span><b class="ct">${count}</b></div>${inner}</section>`;
  const run = (list, cls) => `<p class="run ${cls}">${list.map((e) =>
    `<a class="e" data-key="${e.key}">${esc(e.label)}<sup>${e.count}</sup></a>`).join(' ')}</p>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const notes = (items, counts) => `<div class="fn">${items.map((f) =>
    `<div><a class="e" data-key="${f.key}">${esc(f.label)}<sup>${counts[f.key].count}</sup></a><p>${esc(f.text)}</p></div>`).join('')}</div>`;

  // a plate: the lead's picture on its colour, the discipline word across it
  const LEADS = { 'line/digital': 'ivy-park', 'line/app': 'arc', 'line/systems': 'sally-os', 'line/creative': 'robert-rodriguez',
    'line/branding': 'amber-shockey-co', 'line/interiors': 'hill-country-kitchen' };
  const plate = (l, i) => { const k = LEADS[l.key], s = T.studies[k], p = plateSrc(k), w = workBy[k];
    const dark = lum(s.fill) < 0.36;
    return `<section class="plate${dark ? ' dark' : ''}" style="--fill:${s.fill}" data-no="0${i + 1}">
      <div class="stage">
        <div class="pn"><span class="no">0${i + 1}</span><b class="ct">${l.count}</b></div>
        <figure class="pic" style="--ar:${p.w} / ${p.h}"><img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="" loading="${i ? 'lazy' : 'eager'}">
          <div class="bars"><a class="bar e" data-key="${w.key}">${esc(w.label)}</a><span class="bar k">${esc(s.kind)} ${s.year}</span></div></figure>
        <a class="word e" data-key="${l.key}"><span>${esc(l.label)}</span></a>
        <p class="sent">${esc(l.sentence)}</p>
      </div></section>`; };

  // ── the page ────────────────────────────────────────────────────────────
  let h = `<div class="mark">${esc(T.mark)}</div>`;
  h += `<section class="lead"><div class="by">${T.byline.map((b, i) => `<span class="b${i}">${esc(b)}</span>`).join('')}</div>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="gr">${esc(T.statement.grey)}</span></p></section>`;

  // Selected work: the six features as rows, picture at one height, name,
  // sentence, kind; each row scrolls to its discipline's plate
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  h += `<section class="ls sel" data-no="00"><div class="lh"><span class="nm">Selected work</span><b class="ct">${T.featuredStudies.length}</b></div>
    <div class="feats">${T.featuredStudies.map((f) => { const s = T.studies[f.k], w = workBy[f.k], l = T.lines.find((x) => x.key === LINE_OF[f.line]);
      return `<article class="ft" data-go="${LINE_OF[f.line]}"><figure class="fp" data-key="${w.key}" style="--ar:${s.picW} / ${s.picH}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>
        <div class="ftx"><span class="fk">${esc(l.label)}</span><a class="e ft-t" data-key="${w.key}">${esc(w.label)}</a><p class="ft-s">${esc(f.text)}</p><span class="fc">${esc(s.kind)}</span></div></article>`; }).join('')}</div></section>`;

  const L = Object.fromEntries(T.lines.map((l) => [l.key, l]));
  // Digital, then Work
  h += plate(L['line/digital'], 0);
  h += sect('01', 'Work', T.work.length, 'work', `<div class="rows">${T.work.map((w, i) => { const s = T.studies[w.k];
    return `<div class="row" data-k="${w.k}"><span class="ri">${String(i + 1).padStart(2, '0')}</span><a class="e rt" data-key="${w.key}">${esc(w.label)}</a><span class="rk">${esc(s.kind)}</span><span class="ry">${s.year}</span></div>`; }).join('')}</div>`);
  // Apps, then About
  h += plate(L['line/app'], 1);
  h += sect('02', 'About', T.about.length, 'about', `<div class="abouts">${T.about.map((a) =>
    `<div><a class="e" data-key="${a.key}">${esc(a.label)}<sup>${a.count}</sup></a><p>${esc(a.lede)}</p></div>`).join('')}</div>`);
  // Systems, then Figures
  h += plate(L['line/systems'], 2);
  h += sect('03', 'Figures', T.figures.length, 'figs', run(T.figures, 'r-figs') + notes(T.figureLeads, byKey('figures')));
  // Campaigns, then Capabilities
  h += plate(L['line/creative'], 3);
  h += sect('04', 'Capabilities', T.capabilities.length, 'caps', run(T.capabilities, 'r-caps') + notes(T.capabilityLeads.cards, byKey('capabilities')));
  // Branding, then Tools
  h += plate(L['line/branding'], 4);
  h += sect('05', 'Tools', T.tools.length, 'tools', run(T.tools, 'r-tools') + notes(T.toolLeads.cards, byKey('tools')));
  // Interiors, then Years and the credits
  h += plate(L['line/interiors'], 5);
  h += sect('06', 'Years', T.years.length, 'years', `<p class="run r-years">${T.years.map((y) =>
    `<a class="e" data-key="${y.key}"><b>${y.label}</b><sup>${y.count}</sup></a>`).join(' ')}</p>`);
  const cg = T.groups.find((g) => g.id === 'credits');
  h += sect('07', cg.name, T.credits.length, 'cred', run(T.credits, 'r-cred'));
  h += `<div class="peek" aria-hidden="true"><img alt=""></div>`;
  toc.innerHTML = h;

  // the discipline word fills the measure: one size for all six, the one at
  // which the widest word (Campaigns) spans the half less its margins
  const fitWords = () => {
    const ws = [...toc.querySelectorAll('.plate .word span')]; if (!ws.length) return;
    toc.style.setProperty('--hw', '100px');
    const avail = toc.clientWidth - 2 * parseFloat(getComputedStyle(toc).getPropertyValue('--m'));
    const widest = Math.max(...ws.map((w) => w.getBoundingClientRect().width));
    toc.style.setProperty('--hw', Math.floor(100 * avail / widest) + 'px');
    if (window.STAGE && STAGE.redraw) STAGE.redraw();
  };
  fitWords();
  if (document.fonts) document.fonts.ready.then(fitWords);
  addEventListener('resize', fitWords);

  // a Selected work row scrolls to its discipline's plate
  toc.querySelectorAll('.ft').forEach((a) => a.addEventListener('click', () => {
    const t = toc.querySelector(`.plate .word[data-key="${a.dataset.go}"]`); if (!t) return;
    toc.scrollTo({ top: t.closest('.plate').offsetTop, behavior: reduced ? 'auto' : 'smooth' });
  }));

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });

  // a plate lands: its word, bars and sentence rise in (once)
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { root: toc, rootMargin: '-12% 0px -12% 0px', threshold: 0 });
  toc.querySelectorAll('.plate, .ls').forEach((p) => io.observe(p));
  toc.addEventListener('transitionend', (ev) => { if (ev.target.closest('.plate') && window.STAGE) STAGE.redraw(); });

  // the cursor preview over Work: a small picture that follows the pointer
  // with a little lag and shows the study the pointer is on
  const peek = toc.querySelector('.peek'), pim = peek.querySelector('img'), rows = toc.querySelector('.work .rows');
  let px = 0, py = 0, tx = 0, ty = 0, on = false, raf = 0, cur = '';
  const tick = () => {
    const k = reduced ? 1 : 0.18;
    px += (tx - px) * k; py += (ty - py) * k;
    peek.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
    if (on || Math.abs(tx - px) > 0.5 || Math.abs(ty - py) > 0.5) raf = requestAnimationFrame(tick); else raf = 0;
  };
  const aim = (ev) => { tx = ev.clientX + (flip() ? -24 - 200 : 24); ty = ev.clientY + 20;
    if (!raf) raf = requestAnimationFrame(tick); };
  rows.addEventListener('pointerenter', (ev) => { on = true; px = tx; py = ty; aim(ev); px = tx; py = ty; peek.classList.add('on'); });
  rows.addEventListener('pointermove', (ev) => { aim(ev);
    const row = ev.target.closest('.row'); const k = row && row.dataset.k;
    if (k && k !== cur) { cur = k; const s = T.studies[k]; pim.src = s.pic; pim.width = s.picW; pim.height = s.picH; peek.style.setProperty('--ar', `${s.picW} / ${s.picH}`); } });
  rows.addEventListener('pointerleave', () => { on = false; peek.classList.remove('on'); });
  // for the shoot: a way to show the preview without a pointer
  window.BLEED = { peek: (k, x, y) => { const s = T.studies[k]; cur = k; pim.src = s.pic; peek.style.setProperty('--ar', `${s.picW} / ${s.picH}`);
    px = tx = x; py = ty = y; peek.style.transform = `translate(${x}px, ${y}px)`; peek.classList.add('on'); } };
})();
