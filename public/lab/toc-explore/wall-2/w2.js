/* wall-2: builds the wall from TOC (kit/toc-data.js) and wires it with x2.js (wires on, nothing dims).
   Order: the mark, the stat line as the head (31 projects first, 18 years last), What I Make (six pictures,
   the word and its count under each, the lead study under that), Work (the clients as a rail, the 2026 pair
   big, the other 23 five across newest first, the 14 years as a quiet run), then the black block: about,
   capabilities, tools, figures. Every entry carries data-key. ?sports=3 sets the disciplines three across. */
(function () {
  const T = window.TOC, toc = document.querySelector('.toc');
  const S = T.studies, ALL = Object.keys(S);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const union = (list) => { const u = new Set(); list.forEach((e) => e.studies.forEach((k) => { if (S[k]) u.add(k); })); return [...u]; };

  // the four counts of the stat line are synthetic keys (as in 35): each rests on every study its set touches
  XR.map.set('all/work', { key: 'all/work', group: 'work', label: 'Work', count: T.work.length, studies: ALL });
  XR.map.set('all/capabilities', { key: 'all/capabilities', group: 'capabilities', label: 'Capabilities', count: T.capabilities.length, studies: union(T.capabilities) });
  XR.map.set('all/tools', { key: 'all/tools', group: 'tools', label: 'Tools', count: T.tools.length, studies: union(T.tools) });
  XR.map.set('all/years', { key: 'all/years', group: 'years', label: 'Years', count: T.years.length, studies: ALL });

  // a picture near 3:2 fills its frame; any other shape sits on the grey plate as a product does
  const fitc = (s) => (Math.abs(s.picW / s.picH - 1.5) < 0.13 ? 'cov' : 'con');
  const pics = (k, force) => {
    const s = S[k];
    return `<span class="pl ${force || fitc(s)}"><img class="p1" src="${s.pic}" alt="${esc(s.title)}">` +
      (s.pic2 ? `<img class="p2" src="${s.pic2}" alt="" loading="lazy">` : '') + `</span>`;
  };
  const cap = (s) => `<span class="cap"><span class="t">${esc(s.title)}</span><span class="k">${esc(s.kind)} <span class="y">${s.year}</span></span></span>`;
  const tile = (k, cls, i) => `<a class="tile rv ${cls || ''}" data-key="study/${k}" style="transition-delay:${(i % 5) * 40}ms">${pics(k)}${cap(S[k])}</a>`;

  const leads = T.lines.map((l) => l.lead);
  const pair = T.work.filter((w) => S[w.k].year === 2026).map((w) => w.k);                 // the newest two
  const wall = T.work.map((w) => w.k).filter((k) => !leads.includes(k) && !pair.includes(k)); // the other 23, newest first
  const stats = [
    { key: 'all/work', n: '31', l: 'Projects', count: 1, src: 1 },
    { key: 'all/capabilities', n: '63', l: 'Capabilities', count: 1, src: 1 },
    { key: 'all/tools', n: '41', l: 'Tools', count: 1, src: 1 },
    { key: 'fig/2-000-stores', n: '2,000+', l: 'Stores' },
    { key: 'fig/3m', n: '$3M', l: 'Saved' },
    { key: 'fig/8-hours', n: '~8', l: 'Hours' },
    { key: 'all/years', n: '18', l: 'Years', count: 1, src: 1 },
  ];
  if (/sports=3/.test(location.search)) toc.classList.add('s3');
  const g = (i) => esc(T.groups[i].name);

  let h = `<div class="hd pad"><a class="mark" href="/">Reckon<i>*</i>House</a></div>`;
  h += `<div class="stats pad">` + stats.map((s, i) =>
    `<a class="stat rv" data-key="${s.key}"${s.src ? ' data-src' : ''} style="transition-delay:${i * 40}ms"><b${s.count ? ` data-n="${s.n}"` : ''}>${s.n}</b><small>${s.l}</small></a>`).join('') + `</div>`;

  h += `<section class="sports pad"><div class="sh"><h2>${g(0)}<span>${T.lines.length}</span></h2></div><div class="sg">` +
    T.lines.map((l, i) => {
      const s = S[l.lead];
      return `<div class="sport"><a class="tile rv" data-key="${l.key}" style="transition-delay:${(i % 6) * 40}ms">${pics(l.lead, 'cov')}` +
        `<span class="w">${esc(l.label)}<small>${l.count}</small></span></a>` +
        `<a class="lead" data-key="study/${l.lead}"><span class="t">${esc(s.title)}</span> <span class="y">${s.year}</span></a></div>`;
    }).join('') + `</div></section>`;

  h += `<section class="work pad"><div class="sh"><h2>${g(1)}<span>${T.work.length}</span></h2><h2 class="r">${g(7)}<span>${T.credits.length}</span></h2></div>` +
    `<div class="rail rv">` + T.credits.map((c) => `<a class="chip" data-key="${c.key}">${esc(c.label)}</a>`).join('') + `</div>` +
    `<div class="dg">` + pair.map((k, i) => tile(k, i === 0 ? 'big' : 'small', i)).join('') + `</div>` +
    `<div class="wg">` + wall.map((k, i) => tile(k, '', i)).join('') + `</div>` +
    `<div class="yrs rv"><h2>${g(2)}<span>${T.years.length}</span></h2><div class="yr">` + T.years.map((y) => `<a data-key="${y.key}">${y.label}</a>`).join('') + `</div></div>` +
    `</section>`;

  const run = (list) => `<div class="run rv">` + list.map((e) => `<a data-key="${e.key}">${esc(e.label)}</a>`).join('') + `</div>`;
  const man = T.about.find((a) => a.key === 'about/ai'), rest = T.about.filter((a) => a !== man);
  h += `<section class="blk"><div class="sec"><div class="sh"><h2>${g(3)}<span>${T.about.length}</span></h2></div>` +
    `<a class="man rv" data-key="${man.key}">${esc(man.lede)}</a><div class="abs">` +
    rest.map((a, i) => `<a class="ab rv" data-key="${a.key}" style="transition-delay:${i * 45}ms"><b>${esc(a.label)}</b><span>${esc(a.lede)}</span></a>`).join('') + `</div></div>`;
  h += `<div class="sec two"><div><div class="sh"><h2>${g(5)}<span>${T.capabilities.length}</span></h2></div>${run(T.capabilities)}</div>` +
    `<div><div class="sh"><h2>${g(6)}<span>${T.tools.length}</span></h2></div>${run(T.tools)}</div></div>`;
  h += `<div class="sec"><div class="sh"><h2>${g(4)}<span>${T.figures.length}</span></h2></div>${run(T.figures)}</div></section>`;
  toc.innerHTML = h;

  XR.init({ root: toc, wires: true, delay: 40 });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { root: toc, threshold: 0.06 });
  const count = () => toc.querySelectorAll('.stat b[data-n]').forEach((b) => {
    const n = +b.dataset.n, t0 = performance.now(), d = 650;
    const f = (now) => { const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 3); b.textContent = Math.round(n * e); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  });
  document.fonts.ready.then(() => requestAnimationFrame(() => {
    toc.querySelectorAll('.rv').forEach((el) => io.observe(el));
    if (!reduce) count();
  }));
})();
