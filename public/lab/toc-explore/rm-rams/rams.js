/* rm-rams: builds the sheet from TOC and runs the readout. The cross-
   reference uses the kit's helpers (XR.studiesOf, XR.entry) with its own
   hover loop, because the hover here is a readout and margin marks, not
   wires: no SVG is drawn. Same classes as kit/xref.js: .xr on the root,
   .xr-self on the rested entry, .xr-hit on every related entry. */
(function () {
  const T = window.TOC, S = T.studies, root = document.getElementById('toc');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* the order: by year, oldest first, stable on the site's own order within a year */
  const work = T.work.map((e, i) => Object.assign({ i }, e)).sort((a, b) => (S[a.k].year - S[b.k].year) || (a.i - b.i));
  const NO = {}; work.forEach((e, i) => { NO[e.k] = String(i + 1).padStart(2, '0'); });
  const aboutLabel = (pseudo) => { const a = T.about.find((x) => x.key === 'about/' + pseudo.slice(6)); return a ? a.label : ''; };
  /* the reference a term prints: the numbers of the studies it touches, then any about page it comes from */
  const refs = (studies, selfKey) => {
    const nums = studies.filter((k) => NO[k]).map((k) => NO[k]).sort();
    const ab = studies.filter((k) => k.startsWith('about:') && 'about/' + k.slice(6) !== selfKey).map(aboutLabel).filter(Boolean);
    return { nums, ab };
  };
  const refText = (studies, selfKey) => {
    const r = refs(studies, selfKey);
    let s = r.nums.join(' ');
    if (r.nums.length === 1 && !r.ab.length) s += ' ' + S[studies.find((k) => NO[k])].title;
    if (r.ab.length) s += (s ? ' · ' : '') + r.ab.join(', ');
    return s;
  };
  const frame = 111 / 72;
  const pickPic = (s) => { const a = s.picW / s.picH, b = s.pic2W ? s.pic2W / s.pic2H : null; return b && Math.abs(b - frame) < Math.abs(a - frame) ? s.pic2 : s.pic; };

  const row = (cls, key, cells) => `<a class="r ${cls}" data-key="${key}"><span class="m"></span>${cells}</a>`;
  const head = (label, count, id, blank) => `<div class="h${blank ? ' blank' : ''}"${id ? ` id="${id}"` : ''}><span class="m"></span><span>${esc(label)}</span><span class="n">${count}</span></div>`;

  let h = '';
  /* head: the mark, then the readout; at rest the readout holds the sheet's contents */
  h += `<header class="hd" id="hd"><div class="hd-mark"><a class="mark" href="/">Reckon<i>*</i>House</a></div>` +
    `<div class="hd-read"><div class="ro ro1" id="ro1"></div><div class="ro ro2" id="ro2"></div></div></header>`;
  const groups = [['What I Make', 6, 's-lines'], ['Work', 31, 's-work'], ['Years', 14, 's-years'], ['About', 5, 's-about'],
    ['Figures', 60, 's-figures'], ['Capabilities', 63, 's-caps'], ['Tools', 41, 's-tools'], ['Credits', 13, 's-credits']];
  const contents = groups.map((g) => `<a href="#${g[2]}">${g[0]}<span class="n">${g[1]}</span></a>`).join('');

  h += `<div class="sheet">`;
  /* the catalogue strip: the six lead studies, one frame each, numbered */
  h += `<div class="strip">` + T.lines.map((l) => { const s = S[l.lead];
    return `<a data-key="study/${l.lead}"><img src="${pickPic(s)}" alt="${esc(s.title)}"><span class="cap"><span class="m"></span><span>${NO[l.lead]}</span></span></a>`; }).join('') + `</div>`;

  /* What I Make: six rows, count and lead study in their columns */
  h += `<div class="t tight" id="s-lines">` + head('What I Make', 6) + T.lines.map((l) =>
    row('ln', l.key, `<span class="l l12">${esc(l.label)}</span><span class="n">${l.count}</span>` +
      `<span><span class="no">${NO[l.lead]}</span> ${esc(S[l.lead].title)}</span><span class="g">${esc(l.sentence)}</span>`)).join('') + `</div>`;

  /* Years as a scale */
  const y0 = 2008, y1 = 2026, pad = 14;
  const x = (y) => `calc(${pad}px + (100% - ${2 * pad}px) * ${(y - y0) / (y1 - y0)})`;
  const byYear = {}; work.forEach((e) => { (byYear[S[e.k].year] = byYear[S[e.k].year] || []).push(e.k); });
  let sc = `<div class="scale"><div class="sc-rule"></div>`;
  Object.keys(byYear).forEach((y) => { const ks = byYear[y], n = ks.length;
    ks.forEach((k, i) => { sc += `<a class="tk" data-key="study/${k}" style="left:calc(${x(+y)} + ${(i - (n - 1) / 2) * 3}px)"></a>`; }); });
  T.years.forEach((yr) => { sc += `<a class="yr" data-key="${yr.key}" style="left:${x(yr.year)}"><span class="m"></span>${yr.label}</a>`; });
  sc += `</div>`;
  h += `<div class="t" id="s-years">` + head('Years', 14) + sc + `</div>`;

  /* Work: the main table, No., title, kind, year */
  h += `<div class="t" id="s-work">` + head('Work', 31) + work.map((e) => { const s = S[e.k];
    return row('w', e.key, `<span class="no">${NO[e.k]}</span><span class="l">${esc(s.title)}</span><span class="g">${esc(s.kind)}</span><span class="n">${s.year}</span>`); }).join('') + `</div>`;

  /* About: label, count, lede */
  h += `<div class="t" id="s-about">` + head('About', 5) + T.about.map((a) =>
    row('ab', a.key, `<span class="l">${esc(a.label)}</span><span class="n">${a.count}</span><span class="g wrap">${esc(a.lede)}</span>`)).join('') + `</div>`;

  /* Figures: the four leads with their sentences, then the rest in two columns with their references */
  const leadKeys = T.figureLeads.map((f) => f.key);
  h += `<div class="t" id="s-figures">` + head('Figures', 60) + T.figureLeads.map((f) => { const e = XR.entry(f.key);
    return row('fl', f.key, `<span class="n l">${esc(f.label)}</span><span class="g">${esc(refText(e.studies, f.key))}</span><span class="g wrap">${esc(f.text)}</span>`); }).join('');
  const rest = T.figures.filter((f) => !leadKeys.includes(f.key));
  const half = Math.ceil(rest.length / 2);
  const figRows = (arr) => arr.map((f) => row('fg', f.key, `<span class="n l">${esc(f.label)}</span><span class="g">${esc(refText(f.studies, f.key))}</span>`)).join('');
  h += `<div class="cols c2" style="margin-top:8px"><div>${figRows(rest.slice(0, half))}</div><div>${figRows(rest.slice(half))}</div></div></div>`;

  /* Capabilities, Tools, Credits: columns of label and count, A to Z */
  const az = (a, b) => a.label.localeCompare(b.label, 'en', { sensitivity: 'base' });
  const termRows = (arr) => arr.map((e) => row('cp', e.key, `<span class="l">${esc(e.label)}</span><span class="n">${e.count}</span>`)).join('');
  const split3 = (arr) => { const n = Math.ceil(arr.length / 3); return [arr.slice(0, n), arr.slice(n, 2 * n), arr.slice(2 * n)]; };
  const caps = T.capabilities.slice().sort(az), c3 = split3(caps);
  h += `<div class="t" id="s-caps"><div class="cols c3">` +
    `<div>${head('Capabilities', 63)}${termRows(c3[0])}</div><div>${head('', '', null, true)}${termRows(c3[1])}</div><div>${head('', '', null, true)}${termRows(c3[2])}</div></div>`;
  h += `<div class="t tight">` + T.capabilityLeads.cards.map((c) =>
    row('nt', c.key, `<span class="l">${esc(c.label)}</span><span class="g wrap">${esc(c.text)}</span>`)).join('') + `</div></div>`;

  const tools = T.tools.slice().sort(az), tn = Math.ceil(tools.length / 2);
  const credits = T.credits.slice().sort(az);
  h += `<div class="t" id="s-tools"><div class="cols c3">` +
    `<div>${head('Tools', 41)}${termRows(tools.slice(0, tn))}</div><div>${head('', '', null, true)}${termRows(tools.slice(tn))}</div>` +
    `<div id="s-credits">${head('Credits', 13)}${termRows(credits)}</div></div>`;
  h += `<div class="t tight">` + T.toolLeads.cards.map((c) =>
    row('nt', c.key, `<span class="l">${esc(c.label)}</span><span class="g wrap">${esc(c.text)}</span>`)).join('') + `</div></div>`;
  h += `</div>`;
  root.innerHTML = h;

  /* the readout */
  const hd = document.getElementById('hd'), ro1 = document.getElementById('ro1'), ro2 = document.getElementById('ro2');
  const rest_ = () => { hd.classList.remove('on'); ro1.innerHTML = contents; ro2.textContent = ''; };
  const groupCount = (g, k) => (T[g] || []).filter((e) => e.studies.includes(k)).length;
  const read = (key) => {
    hd.classList.add('on');
    if (key.startsWith('study/')) {
      const k = key.slice(6), s = S[k];
      ro1.innerHTML = `<span class="no"><b>${NO[k]}</b></span> <b>${esc(s.title)}</b><span class="cnt"></span>${esc(s.kind)} · ${s.year}`;
      const names = T.lines.filter((l) => l.studies.includes(k)).map((l) => l.label).concat(T.about.filter((a) => a.studies.includes(k)).map((a) => a.label));
      const counts = [['Capabilities', 'capabilities'], ['Tools', 'tools'], ['Figures', 'figures'], ['Credits', 'credits']]
        .map((g) => [g[0], groupCount(g[1], k)]).filter((g) => g[1]).map((g) => `${g[0]} ${g[1]}`);
      ro2.textContent = names.concat(counts).join(' · ');
      return;
    }
    const e = XR.entry(key); if (!e) return;
    const r = refs(e.studies, key);
    let line = `<b>${esc(e.label)}</b><span class="cnt">${e.count}</span>`;
    if (r.nums.length) line += `<span class="no">No. <b>${r.nums.join(' ')}</b></span>`;
    if (r.ab.length) line += `<span class="no">${r.nums.length ? ' · ' : ''}${esc(r.ab.join(', '))}</span>`;
    ro1.innerHTML = line;
    ro2.textContent = e.studies.filter((k) => NO[k]).sort((a, b) => NO[a] < NO[b] ? -1 : 1).map((k) => S[k].title).join(', ');
  };
  rest_();

  /* the hover loop, the kit's semantics without wires */
  const els = () => [...root.querySelectorAll('[data-key]')];
  let cur = null, t = 0;
  const clear = () => { cur = null; root.classList.remove('xr'); els().forEach((el) => el.classList.remove('xr-hit', 'xr-self')); rest_(); };
  const show = (el) => {
    cur = el; const key = el.dataset.key, mine = new Set(XR.studiesOf(key));
    root.classList.add('xr');
    els().forEach((x) => { const self = x === el || x.dataset.key === key;
      x.classList.toggle('xr-self', self); x.classList.toggle('xr-hit', !self && XR.studiesOf(x.dataset.key).some((k) => mine.has(k))); });
    read(key);
  };
  root.addEventListener('pointerover', (ev) => {
    const el = ev.target.closest && ev.target.closest('[data-key]');
    if (!el || !root.contains(el) || el === cur) return;
    clearTimeout(t); t = setTimeout(() => show(el), 60);
  });
  root.addEventListener('pointerleave', () => { clearTimeout(t); clear(); });
  root.addEventListener('pointerout', (ev) => {
    const to = ev.relatedTarget && ev.relatedTarget.closest && ev.relatedTarget.closest('[data-key]');
    if (!to || !root.contains(to)) { clearTimeout(t); t = setTimeout(clear, 120); }
  });
  XR.show = (key) => { const el = root.querySelector(`[data-key="${key}"]`); if (el) show(el); return !!el; };
  XR.clear = clear;
})();
