/* an-paper: builds the document from kit/toc-data.js and runs its own cross-reference
   (the same job as kit/xref.js: rest on an entry and everything that shares a study with
   it stays lit, the rest steps back) with three things added for the house: a note in
   the margin beside the rested entry, a terracotta bar in the margin beside every related
   line (the marks do the wires' job; no lines are drawn across the text), and the same
   on keyboard focus. */
(function () {
  'use strict';
  const T = window.TOC, toc = document.querySelector('.toc');
  if (!T || !toc) return;

  /* ---- the data, indexed ---- */
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const MAP = new Map();
  ['lines', 'work', 'years', 'about', 'figures', 'capabilities', 'tools', 'credits'].forEach((g) =>
    (T[g] || []).forEach((e) => MAP.set(e.key, Object.assign({ group: g }, e))));
  const studiesOf = (key) => { const e = MAP.get(key); return e ? e.studies : key && key.startsWith('study/') ? [key.slice(6)] : []; };
  const workByK = {}; T.work.forEach((w, i) => (workByK[w.k] = Object.assign({ i }, w)));
  const titleOf = (k) => (workByK[k] ? workByK[k].label : T.studies[k] ? T.studies[k].title : k);
  const aboutOf = (pk) => T.about.find((a) => 'about:' + a.key.slice(6) === pk);
  const nameOf = (k) => (T.studies[k] ? titleOf(k) : (aboutOf(k) || { label: k }).label);
  const real = (ks) => ks.filter((k) => T.studies[k]);
  const words = (c) => (c === 1 ? '1 project' : c + ' projects');
  const G = {}; T.groups.forEach((g) => (G[g.id] = g));

  /* ---- small builders ---- */
  const sep = '<span class="sep">·</span>';
  const A = (key, inner, cls) => `<a class="e${cls ? ' ' + cls : ''}" data-key="${key}" href="#${key}">${inner}</a>`;
  const t = (s) => `<b class="t">${esc(s)}</b>`;
  const num = (c) => `<span class="n">${c}</span>`;
  let figN = 0;
  const fig = (k, which) => {
    const s = T.studies[k], src = which === 2 && s.pic2 ? s.pic2 : s.pic;
    figN += 1;
    return `<figure class="fig e" data-key="study/${k}" tabindex="0"><img src="${src}" alt="${esc(titleOf(k))}">` +
      `<figcaption><span class="fn">Fig. ${figN}</span>${esc(titleOf(k))}, ${s.year}</figcaption></figure>`;
  };
  const lab = (...ids) => ids.map((id) => `<p class="lab">${esc(G[id].name)} ${num(G[id].count)}</p>`).join('');
  const sec = (id, q, measure, margin) =>
    `<section class="sec" id="${id}"><div class="m"><h2>${q}</h2>${measure}</div><div class="strip"></div><div class="g">${margin}</div></section>`;
  const para = (key, label, text) => A(key, t(label) + `<span class="sn">${esc(text)}</span>`, 'para');

  /* ---- the head ---- */
  let h = `<header class="head"><a class="mark" href="/">Reckon<i>*</i>House</a><div class="strip"></div>` +
    `<form class="ask" action="#"><input type="text" placeholder="Ask" aria-label="Ask"></form></header>`;

  /* ---- What do you make? the six lines, with their sentences, as prose ---- */
  h += sec('q-make', 'What do you make?',
    `<div class="lines">${T.lines.map((l) => A(l.key, t(l.label) + `<span class="n">${words(l.count)}</span><span class="sn">${esc(l.sentence)}</span>`, 'line')).join('')}</div>`,
    lab('lines') + fig('ivy-park') + fig('robert-rodriguez'));

  /* ---- What have you made? the 31 by year, the 14 years as the scale ---- */
  const chron = T.years.map((y) => {
    const es = T.work.filter((w) => T.studies[w.k].year === y.year)
      .map((w) => A(w.key, t(w.label) + `<span class="k">${esc(T.studies[w.k].kind)}</span>`)).join(sep);
    return A(y.key, t(y.label), 'y') + `<p class="r">${es}</p>`;
  }).join('');
  h += sec('q-made', 'What have you made?', `<div class="chron">${chron}</div>`,
    lab('work', 'years') + fig('sally-design-system') + fig('arc', 2) + fig('hill-country-kitchen'));

  /* ---- For whom? the 13 credits ---- */
  h += sec('q-whom', 'For whom?',
    `<p class="run big">${T.credits.map((c) => A(c.key, t(c.label) + num(c.count))).join(sep)}</p>`, lab('credits'));

  /* ---- What did it come to? the four lead figures with their sentences, the rest beside what they measure ---- */
  const leadKeys = T.figureLeads.map((f) => f.key);
  const leads = T.figureLeads.map((f) => para(f.key, f.label, f.text)).join('');
  const groups = new Map();
  T.figures.filter((f) => !leadKeys.includes(f.key)).forEach((f) => {
    const ks = real(f.studies), gk = ks.length ? 'study:' + ks[0] : f.studies[0];
    if (!groups.has(gk)) groups.set(gk, []);
    groups.get(gk).push(f);
  });
  const rank = (gk) => gk.startsWith('study:') ? (3000 - T.studies[gk.slice(6)].year) * 100 + workByK[gk.slice(6)].i : 1e6 + T.about.findIndex((a) => 'about:' + a.key.slice(6) === gk);
  const rest = [...groups.keys()].sort((a, b) => rank(a) - rank(b)).map((gk) =>
    `<span class="gh">${esc(gk.startsWith('study:') ? titleOf(gk.slice(6)) : nameOf(gk))}</span> ` +
    groups.get(gk).map((f) => A(f.key, t(f.label))).join(', ')).join(sep);
  h += sec('q-came', 'What did it come to?', leads + `<p class="run">${rest}</p>`,
    lab('figures') + fig('sally-os') + fig('nordstrom-personalization'));

  /* ---- What are you good at? the five leads, the two sentences, the rest A to Z ---- */
  const capLeads = T.capabilityLeads.list.map((k) => { const e = MAP.get(k); return A(k, t(e.label) + `<span class="n">${words(e.count)}</span>`); }).join(sep);
  const capCards = T.capabilityLeads.cards.map((c) => para(c.key, c.label, c.text)).join('');
  const capUsed = new Set(T.capabilityLeads.list.concat(T.capabilityLeads.cards.map((c) => c.key)));
  const capRun = T.capabilities.filter((c) => !capUsed.has(c.key)).map((c) => A(c.key, t(c.label) + num(c.count))).join(sep);
  h += sec('q-good', 'What are you good at?', `<p class="run big">${capLeads}</p>` + capCards + `<p class="run">${capRun}</p>`,
    lab('capabilities') + fig('capitan-boot-co') + fig('amber-shockey-co') + fig('black-white-type'));

  /* ---- With what? the Claude Code sentence, the rest A to Z ---- */
  const toolCards = T.toolLeads.cards.map((c) => para(c.key, c.label, c.text)).join('');
  const toolUsed = new Set(T.toolLeads.cards.map((c) => c.key));
  const toolRun = T.tools.filter((c) => !toolUsed.has(c.key)).map((c) => A(c.key, t(c.label) + num(c.count))).join(sep);
  h += sec('q-with', 'With what?', toolCards + `<p class="run">${toolRun}</p>`, lab('tools') + fig('sizzle'));

  /* ---- Who is this? the five About sentences ---- */
  h += sec('q-who', 'Who is this?', T.about.map((a) => para(a.key, a.label, a.lede)).join(''), lab('about') + fig('chalet'));

  toc.innerHTML = h;
  toc.querySelector('.ask').addEventListener('submit', (ev) => ev.preventDefault());
  toc.addEventListener('click', (ev) => { const el = ev.target.closest && ev.target.closest('a[data-key]'); if (el) ev.preventDefault(); });

  /* ---- the cross-reference ---- */
  const marks = document.createElement('div'); marks.className = 'marks';
  const note = document.createElement('aside'); note.className = 'note'; note.hidden = true;
  note.setAttribute('aria-live', 'polite');
  toc.append(marks, note);

  const geom = () => {
    const cs = getComputedStyle(toc);
    const mw = parseFloat(cs.getPropertyValue('--mw')), strip = parseFloat(cs.getPropertyValue('--strip')), padR = parseFloat(cs.getPropertyValue('--pad-r'));
    const marginL = toc.clientWidth - padR - mw;
    return { mw, strip, marginL, stripL: marginL - strip };
  };
  const all = () => [...toc.querySelectorAll('[data-key]')];
  let cur = null, timer = 0;

  const show = (el) => {
    cur = el;
    const key = el.dataset.key, mine = new Set(studiesOf(key)), hits = [];
    toc.classList.add('xr');
    all().forEach((e) => {
      const self = e === el || e.dataset.key === key;
      const hit = !self && studiesOf(e.dataset.key).some((k) => mine.has(k));
      e.classList.toggle('xr-self', self); e.classList.toggle('xr-hit', hit);
      if (hit) hits.push(e);
    });
    draw(el, hits);
    write(el, key);
  };

  const draw = (el, hits) => {
    const rb = toc.getBoundingClientRect(), st = toc.scrollTop, g = geom();
    const box = (e) => { const r = e.getBoundingClientRect(); return [r.top - rb.top + st, r.height]; };
    const bars = [];
    hits.map(box).filter((b) => b[1] > 0).sort((a, b) => a[0] - b[0]).forEach(([top, hgt]) => {
      const last = bars[bars.length - 1];
      if (last && top <= last[0] + last[1] + 2) last[1] = Math.max(last[1], top + hgt - last[0]);
      else bars.push([top, hgt]);
    });
    const [selfT, selfH] = box(el);
    marks.style.left = g.stripL + 'px'; marks.style.width = g.strip + 'px'; marks.style.height = toc.scrollHeight + 'px';
    marks.innerHTML = bars.map(([top, hgt]) => `<i style="top:${top}px;height:${hgt}px"></i>`).join('') +
      `<i class="me" style="top:${selfT}px;height:${selfH}px"></i>`;
  };

  const write = (el, key) => {
    const e = MAP.get(key); let html = '';
    if (key.startsWith('study/')) {
      const k = key.slice(6), s = T.studies[k];
      html = `<img src="${s.pic}" alt="" style="aspect-ratio:${s.picW}/${s.picH}"><p class="nh">${esc(titleOf(k))}</p>` +
        `<p class="nb">${esc(s.kind)}, ${s.year}. ${esc(s.fact)}</p>`;
    } else if (e) {
      const n = real(e.studies).length;
      html = `<p class="nh">${esc(e.label)}${n ? `<span>${words(n)}</span>` : ''}</p>` +
        (e.studies.length ? `<p class="nb">${e.studies.map((k) => esc(nameOf(k))).join(', ')}</p>` : '');
    }
    note.innerHTML = html; note.hidden = false;
    const rb = toc.getBoundingClientRect(), st = toc.scrollTop, g = geom(), r = el.getBoundingClientRect();
    let top = r.top - rb.top + st - 2;
    const H = note.offsetHeight, vh = toc.clientHeight;
    if (top + H > st + vh - 20) top = Math.max(st + 20, st + vh - 20 - H);
    note.style.left = g.marginL + 'px'; note.style.width = g.mw + 'px'; note.style.top = top + 'px';
  };

  const clear = () => {
    cur = null; toc.classList.remove('xr');
    all().forEach((e) => e.classList.remove('xr-hit', 'xr-self'));
    marks.innerHTML = ''; note.hidden = true;
  };
  const focused = () => { const a = document.activeElement; return a && toc.contains(a) && a.matches('[data-key]:focus-visible') ? a : null; };
  const restore = () => { const f = focused(); if (f) { if (f !== cur) show(f); } else clear(); };

  toc.addEventListener('pointerover', (ev) => {
    const el = ev.target.closest && ev.target.closest('[data-key]');
    if (!el || !toc.contains(el) || el === cur) return;
    clearTimeout(timer); timer = setTimeout(() => show(el), 60);
  });
  toc.addEventListener('pointerout', (ev) => {
    const to = ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest('[data-key]');
    if (!to || !toc.contains(to)) { clearTimeout(timer); timer = setTimeout(restore, 120); }
  });
  toc.addEventListener('pointerleave', () => { clearTimeout(timer); restore(); });
  toc.addEventListener('focusin', (ev) => {
    const el = ev.target.closest && ev.target.closest('[data-key]');
    if (el) { clearTimeout(timer); show(el); }
  });
  toc.addEventListener('focusout', (ev) => {
    const to = ev.relatedTarget;
    if (!(to && toc.contains(to) && to.matches && to.matches('[data-key]'))) setTimeout(() => { if (!focused() && cur && !cur.matches(':hover')) clear(); }, 0);
  });

  window.XR = { studiesOf, entry: (k) => MAP.get(k), study: (k) => T.studies[k], map: MAP, clear,
    show: (key) => { const el = toc.querySelector(`[data-key="${key}"]`); if (el) show(el); return !!el; } };
})();
