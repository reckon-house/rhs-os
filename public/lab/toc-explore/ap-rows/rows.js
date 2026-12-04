/* ap-rows "Rows": the index as numbered result rows, grouped in sections
   with a running head; accordions for the long lists, a scrubber for the
   years. Built from window.TOC; hover is kit/xref.js, right side kit/stage.js. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const pad2 = (n) => String(n).padStart(2, '0');
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const lineBy = Object.fromEntries(T.lines.map((l) => [l.key, l]));
  const TAG_LINE = { digital: 'line/digital', app: 'line/app', systems: 'line/systems', creative: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => RM.matches;
  const I = {
    arrow: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>',
    plus: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg>',
    minus: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h12"/></svg>',
  };
  const bigPic = (s) => s.pic2 ? { src: s.pic2, w: s.pic2W, h: s.pic2H, alt: s.pic2Alt || '' } : { src: s.pic, w: s.picW, h: s.picH, alt: '' };
  // the disciplines of a study as tags joined by a connector line: a box, then pills
  const ctags = (s) => `<span class="ct">${s.tags.map((t) => TAG_LINE[t]).filter((k) => lineBy[k]).map((k, i) =>
    `${i ? '<i class="ln"></i>' : ''}<span class="tg ${i ? 'pill' : 'box'}" data-key="${k}">${esc(lineBy[k].label)}</span>`).join('')}</span>`;
  // a section opens on its giant numeral and a square-bullet label
  const SECS = [];
  const open = (no, name, count, extra) => { SECS.push({ no, name });
    return `<div class="op"><div class="bign" aria-hidden="true">${no}</div><div class="lab"><i class="sq"></i>${esc(name)}<b class="cnt">${count}</b>${extra || ''}</div></div>`; };

  let h = `<div class="mark">${esc(T.mark)}</div>`;
  h += `<section class="lead"><div class="by">${T.byline.map((b, i) => `<span class="b${i}">${esc(b)}</span>`).join('')}</div>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="gr">${esc(T.statement.grey)}</span></p></section>`;
  // the running head (filled once the sections are known)
  h += `<div class="bar" id="bar"><span class="bar-t" id="bar-t"></span><span class="bar-n" id="bar-n"></span></div>`;

  // 01 What I Make: six big rows, the lead picture slides out beside the name
  h += `<section class="sec sec-make" data-sec="make">${open('01', 'What I Make', 6)}<div class="wis">${T.lines.map((l, i) => { const s = T.studies[l.lead];
    return `<a class="wi" data-key="${l.key}"><span class="no">${pad2(i + 1)}</span>
      <span class="tx"><span class="nm">${esc(l.label)}${sup(l.count)}</span><span class="sn">${esc(l.sentence)}</span></span>
      <figure class="th" style="--ar:${s.picW} / ${s.picH}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>
      <span class="ar">${I.arrow}</span></a>`; }).join('')}</div></section>`;

  // 02 Selected work: the rooms' cover grammar, with connector tags
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  h += `<section class="sec sec-feat" data-sec="feat">${open('02', 'Selected work', 6)}<div class="feats">${T.featuredStudies.map((f, i) => {
    const s = T.studies[f.k], w = workBy[f.k], p = bigPic(s);
    return `<article class="ft" style="--fill:${s.fill}">
      <div class="ft-k"><span class="ft-no">${pad2(i + 1)}</span>${ctags(s)}</div>
      <figure class="ft-p" data-key="${w.key}" style="--ar:${p.w} / ${p.h}"><img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy"></figure>
      <h3 class="ft-t" data-key="${w.key}">${esc(w.label)}</h3>
      <p class="ft-s">${esc(f.text)}</p>
      <div class="ft-c">${esc(s.kind)}<span class="y">${s.year}</span>${I.arrow}</div></article>`; }).join('')}</div></section>`;

  // 03 Work: 31 rows, a thumbnail that slides out on hover
  h += `<section class="sec sec-work" data-sec="work">${open('03', 'Work', 31)}<div class="rows">${T.work.map((w, i) => { const s = T.studies[w.k];
    return `<div class="row" data-key="${w.key}"><span class="no">${pad2(i + 1)}</span>
      <span class="tx"><span class="nm">${esc(w.label)}</span><span class="kd">${esc(s.kind)}<span class="y">${s.year}</span></span>${ctags(s)}</span>
      <figure class="th" style="--ar:${s.picW} / ${s.picH}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>
      <span class="ar">${I.arrow}</span></div>`; }).join('')}</div></section>`;

  // 04 About: five rows, each opening to its lede
  h += `<section class="sec sec-about" data-sec="about">${open('04', 'About', 5)}<div class="rows abs">${T.about.map((a, i) =>
    `<div class="row ab${i === 0 ? ' open' : ''}"><span class="no">${pad2(i + 1)}</span>
      <span class="tx"><a class="nm" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><span class="fold"><p class="ld">${esc(a.lede)}</p></span></span>
      <button class="tog" type="button" aria-expanded="${i === 0}"><span class="tog-t">${i === 0 ? 'Close' : 'Open'}</span>${i === 0 ? I.minus : I.plus}</button></div>`).join('')}</div></section>`;

  // accordions: a head row with the count, a body that opens on a height
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const crow = (e) => `<a class="cr" data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`;
  const acc = (id, body) => `<div class="acc" id="acc-${id}">
    <button class="acc-h" type="button" aria-expanded="false" aria-controls="accb-${id}"><span class="hits"></span><span class="tog-t">Open</span>${I.plus}</button>
    <div class="acc-b" id="accb-${id}" hidden><div class="acc-in">${body}</div></div></div>`;

  // 05 Figures: four big, the rest as compact rows in two columns
  const fb = byKey('figures'), leadF = new Set(T.figureLeads.map((f) => f.key));
  h += `<section class="sec sec-figs" data-sec="figs">${open('05', 'Figures', 60)}${acc('figs',
    `<div class="figleads">${T.figureLeads.map((f) => `<div class="fg" data-key="${f.key}"><span class="fn">${esc(f.label)}</span><p>${esc(f.text)}</p></div>`).join('')}</div>
     <div class="crows">${T.figures.filter((f) => !leadF.has(f.key)).map(crow).join('')}</div>`)}</section>`;

  // 06 Capabilities: five lead tags, two cards, the rest as compact rows
  const cb = byKey('capabilities'), leadC = new Set(T.capabilityLeads.list.concat(T.capabilityLeads.cards.map((c) => c.key)));
  h += `<section class="sec sec-caps" data-sec="caps">${open('06', 'Capabilities', 63)}${acc('caps',
    `<div class="tags">${T.capabilityLeads.list.map((k) => `<a class="tag" data-key="${k}">${esc(cb[k].label)}${sup(cb[k].count)}</a>`).join('')}</div>
     <div class="cards">${T.capabilityLeads.cards.map((c) => `<div class="card" data-key="${c.key}"><span class="nm">${esc(c.label)}${sup(cb[c.key].count)}</span><p>${esc(c.text)}</p></div>`).join('')}</div>
     <div class="crows">${T.capabilities.filter((c) => !leadC.has(c.key)).map(crow).join('')}</div>`)}</section>`;

  // 07 Tools: the Claude Code card, four bars, the rest as compact rows
  const tb = byKey('tools'), leadT = new Set(T.toolLeads.bars.concat(T.toolLeads.cards.map((c) => c.key)));
  const maxT = Math.max(...T.toolLeads.bars.map((k) => tb[k].count));
  h += `<section class="sec sec-tools" data-sec="tools">${open('07', 'Tools', 41)}${acc('tools',
    `<div class="cards one">${T.toolLeads.cards.map((c) => `<div class="card" data-key="${c.key}"><span class="nm">${esc(c.label)}${sup(tb[c.key].count)}</span><p>${esc(c.text)}</p></div>`).join('')}</div>
     <div class="bars">${T.toolLeads.bars.map((k) => `<div class="brow" data-key="${k}"><span class="nm">${esc(tb[k].label)}</span><i class="bl" style="--w:${tb[k].count / maxT}"></i><b>${tb[k].count}</b></div>`).join('')}</div>
     <div class="crows">${T.tools.filter((t) => !leadT.has(t.key)).map(crow).join('')}</div>`)}</section>`;

  // 08 Years: a scrubber; the years along it are the entries
  const YS = [...T.years].sort((a, b) => a.year - b.year);
  h += `<section class="sec sec-years" data-sec="years">${open('08', 'Years', 14)}
    <div class="scrub"><div class="ro"><span class="ry" id="ry">${YS[YS.length - 1].year}</span><span class="rc"><b class="rn" id="rn">${YS[YS.length - 1].count}</b><span class="rl">Work</span></span></div>
      <input class="sl" id="yr" type="range" min="0" max="${YS.length - 1}" step="1" value="${YS.length - 1}" aria-label="Years">
      <div class="ticks">${YS.map((y) => `<a class="tk" data-key="${y.key}"><i></i>${y.year}</a>`).join('')}</div></div></section>`;

  // 09 Worked With: compact rows, open
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<section class="sec sec-cred" data-sec="cred">${open('09', cg.name, 13)}<div class="crows">${T.credits.map(crow).join('')}</div></section>`;
  h += `<div class="foot"><span>${esc(T.byline[0])}</span><span>${esc(T.byline[1])}</span></div>`;
  toc.innerHTML = h;

  // the running head: the section the reader is in, and every number as a button
  const barN = document.getElementById('bar-n'), barT = document.getElementById('bar-t');
  barN.innerHTML = SECS.map((s, i) => `<button type="button" data-i="${i}" aria-label="${esc(s.name)}">${s.no}</button>`).join('');
  const secs = [...toc.querySelectorAll('.sec')];
  barN.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return;
    toc.scrollTo({ top: secs[+b.dataset.i].offsetTop - 44, behavior: still() ? 'auto' : 'smooth' }); });
  const bar = document.getElementById('bar');
  let curSec = -1;
  const track = () => {
    const y = toc.scrollTop + 60; let i = -1;
    secs.forEach((s, j) => { if (s.offsetTop <= y) i = j; });
    bar.classList.toggle('stuck', bar.getBoundingClientRect().top <= 0);
    if (i === curSec) return; curSec = i;
    barT.textContent = i < 0 ? '' : SECS[i].name;
    barN.querySelectorAll('button').forEach((b, j) => b.classList.toggle('on', j <= i));
  };
  toc.addEventListener('scroll', track, { passive: true }); track();

  XR.init({ root: toc, wires: false, dimDefault: false });
  const cover = document.querySelector('.cover');
  STAGE.init({ toc, cover, node: 'head' });

  // accordions and the About rows: open on a height
  const setTog = (b, on) => { b.setAttribute('aria-expanded', on); b.querySelector('.tog-t').textContent = on ? 'Close' : 'Open'; b.querySelector('.ic').outerHTML = on ? I.minus : I.plus; };
  toc.addEventListener('click', (ev) => {
    const ah = ev.target.closest('.acc-h');
    if (ah) { const acc = ah.closest('.acc'), body = acc.querySelector('.acc-b'), on = body.hidden;
      if (on) { body.hidden = false; const hh = body.scrollHeight;
        if (!still()) body.animate([{ height: '0px', opacity: 0 }, { height: hh + 'px', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
      else { const hh = body.scrollHeight;
        const done = () => { body.hidden = true; if (STAGE.redraw) STAGE.redraw(); };
        if (still()) done(); else body.animate([{ height: hh + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' }).finished.then(done); }
      acc.classList.toggle('open', on); setTog(ah, on);
      if (STAGE.redraw) setTimeout(STAGE.redraw, 500); return; }
    const tg = ev.target.closest('.tog');
    if (tg) { const r = tg.closest('.ab'), on = !r.classList.contains('open'); r.classList.toggle('open', on); setTog(tg, on);
      if (STAGE.redraw) setTimeout(STAGE.redraw, 400); }
  });

  // a closed accordion prints how many of its rows the hover reaches
  const accs = [...toc.querySelectorAll('.acc')];
  toc.addEventListener('xr:show', () => { accs.forEach((a) => { const n = a.querySelectorAll('.acc-b .xr-hit, .acc-b .xr-self').length;
    a.querySelector('.hits').textContent = n ? String(n) : ''; a.classList.toggle('lit', n > 0); }); });
  toc.addEventListener('xr:clear', () => accs.forEach((a) => { a.querySelector('.hits').textContent = ''; a.classList.remove('lit'); }));

  // the scrubber: drag it and the index lights that year; the readout counts
  const sl = document.getElementById('yr'), ry = document.getElementById('ry'), rn = document.getElementById('rn');
  const ticks = [...toc.querySelectorAll('.tk')];
  const tween = (el, to) => { const from = +el.textContent || 0; const id = (el._tw = (el._tw || 0) + 1);
    if (from === to || still()) { el.textContent = to; return; }
    const t0 = performance.now(); const step = (t) => { if (el._tw !== id) return; const p = Math.min(1, (t - t0) / 420), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  toc.addEventListener('transitionend', (ev) => { if (ev.target.classList && ev.target.classList.contains('nm') && STAGE.redraw) STAGE.redraw(); });
  const scrubTo = (i, light) => { const y = YS[i]; ry.textContent = y.year; tween(rn, y.count);
    ticks.forEach((t, j) => t.classList.toggle('at', j === i));
    sl.style.setProperty('--p', i / (YS.length - 1));
    if (light && XR.show) XR.show(y.key); };
  sl.addEventListener('input', () => scrubTo(+sl.value, true));
  sl.addEventListener('focus', () => scrubTo(+sl.value, true));
  // resting on a tick scrubs there too
  ticks.forEach((t, i) => t.addEventListener('pointerenter', () => { sl.value = i; scrubTo(i, false); }));
  scrubTo(+sl.value, false);
})();
