/* nk-drop: builds the wall from TOC (kit/toc-data.js) and wires it with kit/xref.js, wires off.
   Order: the shout, the stat line, the drop (2026), the six sports with their lead pictures,
   Work as a product wall (the other 23, newest first) under a rail of the 14 years, then the
   black block: about, capabilities, tools, credits, figures. Every entry carries data-key. */
(function () {
  const T = window.TOC, toc = document.querySelector('.toc');
  const S = T.studies, ALL = Object.keys(S);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const union = (list) => { const u = new Set(); list.forEach((e) => e.studies.forEach((k) => { if (S[k]) u.add(k); })); return [...u]; };

  // the four counts of the stat line are synthetic keys: 18 years, 31 projects, 63 capabilities, 41 tools
  // each touches every study its set touches, so resting on one is the whole wall going black
  XR.map.set('all/years', { key: 'all/years', group: 'years', label: 'Years', count: T.years.length, studies: ALL });
  XR.map.set('all/work', { key: 'all/work', group: 'work', label: 'Work', count: T.work.length, studies: ALL });
  XR.map.set('all/capabilities', { key: 'all/capabilities', group: 'capabilities', label: 'Capabilities', count: T.capabilities.length, studies: union(T.capabilities) });
  XR.map.set('all/tools', { key: 'all/tools', group: 'tools', label: 'Tools', count: T.tools.length, studies: union(T.tools) });

  // a picture near 3:2 fills its plate; any other shape sits on the grey as a product does
  const fitc = (s) => (Math.abs(s.picW / s.picH - 1.5) < 0.13 ? 'cov' : 'con');
  const pics = (k) => {
    const s = S[k];
    return `<span class="pl ${fitc(s)}"><img class="p1" src="${s.pic}" alt="${esc(s.title)}">` +
      (s.pic2 ? `<img class="p2" src="${s.pic2}" alt="" loading="lazy">` : '') + `</span>`;
  };
  const cap = (s, kind) => `<span class="cap"><span class="t">${esc(s.title)}</span> <span class="y">${s.year}</span>` +
    (kind ? `<span class="k">${esc(s.kind)}</span>` : '') + `</span>`;
  const tile = (k, cls, i, kind) =>
    `<a class="tile rv ${cls || ''}" data-key="study/${k}" style="transition-delay:${(i % 5) * 40}ms">${pics(k)}${cap(S[k], kind)}</a>`;

  const leads = T.lines.map((l) => l.lead);
  const drop = T.work.filter((w) => S[w.k].year === 2026).map((w) => w.k);           // the newest: 2026
  const wall = T.work.map((w) => w.k).filter((k) => !leads.includes(k) && !drop.includes(k)); // the other 23, newest first

  const stats = [
    { key: 'all/years', n: '18', l: 'Years', count: 1 },
    { key: 'all/work', n: '31', l: 'Projects', count: 1 },
    { key: 'all/capabilities', n: '63', l: 'Capabilities', count: 1 },
    { key: 'all/tools', n: '41', l: 'Tools', count: 1 },
    { key: 'fig/2-000-stores', n: '2,000+', l: 'Stores' },
    { key: 'fig/3m', n: '$3M', l: 'Saved' },
    { key: 'fig/8-hours', n: '~8', l: 'Hours' },
  ];

  let h = '';
  h += `<div class="hd pad"><a class="mark" href="/">Reckon<i>*</i>House</a><span class="ix">Index</span></div>`;
  h += `<div class="hero pad"><h1><span class="ln"><span class="lt">Design across brand,</span></span><span class="ln"><span class="lt">product and place.</span></span></h1></div>`;
  h += `<div class="stats pad">` + stats.map((s, i) =>
    `<a class="stat rv" data-key="${s.key}" style="transition-delay:${i * 40}ms"><b${s.count ? ` data-n="${s.n}"` : ''}>${s.n}</b><small>${s.l}</small></a>`).join('') + `</div>`;

  // the drop
  h += `<section class="drop pad"><a class="yr rv" data-key="year/2026">2026</a><div class="dg">` +
    drop.map((k, i) => tile(k, i === 0 ? 'big' : 'small', i, true)).join('') + `</div></section>`;

  // the sports
  h += `<section class="sports pad"><div class="sh"><h2>${esc(T.groups[0].name)}<span>${T.lines.length}</span></h2></div><div class="sg">` +
    T.lines.map((l, i) => {
      const s = S[l.lead];
      return `<div class="sport"><a class="tile rv" data-key="${l.key}" style="transition-delay:${(i % 3) * 45}ms">${pics(l.lead)}` +
        `<span class="w">${esc(l.label)}<span class="n">${l.count}</span></span></a>` +
        `<a class="lead cap" data-key="study/${l.lead}"><span class="t">${esc(s.title)}</span> <span class="y">${s.year}</span></a></div>`;
    }).join('') + `</div></section>`;

  // the wall, with the years as its rail
  h += `<section class="wall pad"><div class="sh"><h2>${esc(T.groups[1].name)}<span>${T.work.length}</span></h2>` +
    `<h2>${esc(T.groups[2].name)}<span>${T.years.length}</span></h2></div>` +
    `<div class="years rv">` + T.years.map((y) => `<a data-key="${y.key}">${y.label}</a>`).join('') + `</div>` +
    `<div class="wg">` + wall.map((k, i) => tile(k, '', i)).join('') + `</div></section>`;

  // the black block
  const run = (list) => `<div class="run rv">` + list.map((e) => `<a data-key="${e.key}">${esc(e.label)}</a>`).join('') + `</div>`;
  const man = T.about.find((a) => a.key === 'about/ai');
  const rest = T.about.filter((a) => a !== man);
  h += `<section class="blk">`;
  h += `<div class="sec"><div class="sh"><h2>${esc(T.groups[3].name)}<span>${T.about.length}</span></h2></div>` +
    `<a class="man rv" data-key="${man.key}">${esc(man.lede)}</a>` +
    `<div class="abs">` + rest.map((a, i) => `<a class="ab rv" data-key="${a.key}" style="transition-delay:${i * 45}ms"><b>${esc(a.label)}</b><span>${esc(a.lede)}</span></a>`).join('') + `</div></div>`;
  h += `<div class="sec two"><div><div class="sh"><h2>${esc(T.groups[5].name)}<span>${T.capabilities.length}</span></h2></div>${run(T.capabilities)}</div>` +
    `<div><div class="sh"><h2>${esc(T.groups[6].name)}<span>${T.tools.length}</span></h2></div>${run(T.tools)}` +
    `<div class="sh sub"><h2>${esc(T.groups[7].name)}<span>${T.credits.length}</span></h2></div>${run(T.credits)}</div></div>`;
  h += `<div class="sec"><div class="sh"><h2>${esc(T.groups[4].name)}<span>${T.figures.length}</span></h2></div>${run(T.figures)}</div>`;
  h += `</section>`;
  toc.innerHTML = h;

  XR.init({ root: toc, wires: false, dimDefault: false, delay: 40 });

  // the shout fits the half: its widest line fills the measure; the manifesto fits on one line
  const h1 = toc.querySelector('.hero h1'), manEl = toc.querySelector('.man');
  const fitTo = (el, parts, max) => {
    el.style.fontSize = '100px';
    let w = 0; parts.forEach((l) => { w = Math.max(w, l.getBoundingClientRect().width); });
    el.style.fontSize = Math.min(max, 100 * el.clientWidth / w).toFixed(2) + 'px';
  };
  const fit = () => { fitTo(h1, h1.querySelectorAll('.lt'), 400); manEl.style.display = 'inline-block'; fitTo(manEl, [manEl], 44); manEl.style.display = 'block'; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll, once
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { root: toc, threshold: 0.06 });
  const arm = () => toc.querySelectorAll('.rv').forEach((el) => io.observe(el));

  // the counts run up like a scoreboard, 700ms, once
  const count = () => toc.querySelectorAll('.stat b[data-n]').forEach((b) => {
    const n = +b.dataset.n, t0 = performance.now(), d = 600;
    const f = (now) => { const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 3); b.textContent = Math.round(n * e); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });

  // wait for the faces the fit depends on, then fit, then let it move
  Promise.all([document.fonts.load('400 100px "Anton"'), document.fonts.load('700 20px "Oswald"'), document.fonts.ready]).catch(() => {}).then(() => {
    fit();
    requestAnimationFrame(() => { toc.classList.add('ready'); arm(); if (!reduce) count(); });
  });
  document.fonts.addEventListener('loadingdone', fit);
  addEventListener('resize', fit);
})();
