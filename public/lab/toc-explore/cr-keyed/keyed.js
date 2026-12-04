/* cr-keyed "Keyed": Credits' runs, but every treatment is read off the
   entry's own data. Size follows how much work it touches, weight its
   latest year, the family what that work is made of, italic whether it
   touches an app. A key at the foot says so; resting on an entry lights
   the key's steps it sits on. Then kit/xref.js and kit/stage.js. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sup = (n) => `<sup>${n}</sup>`;
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const leadText = (k) => { const f = T.featuredStudies.find((x) => x.k === k); return f ? f.text : T.studies[k].fact; };
  const MATTER = new Set(['creative', 'branding', 'interiors']), SCREEN = new Set(['digital', 'app', 'systems']);

  // the key, in the site's own numbers
  const SIZE = [[1, 1], [2, 3], [4, 7], [8, 12], [13, 99]];               // work touched -> s1..s5
  const REACH = [[0, 14], [15, 20], [21, 27], [28, 38], [39, 999]];       // for a study: entries touching it -> s1..s5
  const YEAR = [[0, 2017], [2018, 2022], [2023, 2025], [2026, 2099]];     // latest year -> w1..w4
  const step = (bands, n) => bands.findIndex(([a, b]) => n >= a && n <= b) + 1;

  // how much of the index points at each study
  const reach = {}; Object.keys(T.studies).forEach((k) => (reach[k] = 0));
  ['figures', 'capabilities', 'tools', 'credits'].forEach((g) => T[g].forEach((e) => e.studies.forEach((k) => { if (k in reach) reach[k]++; })));

  // the facts of an entry: its count, its latest year, whether its work is
  // mostly matter or mostly screens, whether it touches an app
  const facts = (e) => {
    const ks = (e.studies || []).filter((k) => T.studies[k]);
    let m = 0, s = 0, app = false, year = 0;
    ks.forEach((k) => { const st = T.studies[k]; st.tags.forEach((t) => { if (MATTER.has(t)) m++; if (SCREEN.has(t)) s++; }); if (st.tags.includes('app')) app = true; year = Math.max(year, st.year); });
    if (e.key.startsWith('year/')) year = e.year;
    if (e.key.startsWith('study/')) { const st = T.studies[e.k]; app = st.tags.includes('app'); year = st.year; }
    return { n: e.count, year, fam: m > s ? 'b' : 'a', app, ks };
  };
  const cls = (e) => {
    const f = facts(e), isS = e.key.startsWith('study/');
    const sz = isS ? step(REACH, reach[e.k]) : step(SIZE, f.n);
    const wt = f.year ? step(YEAR, f.year) : 1;
    return `s${sz} w${wt} f${f.fam}${f.app ? ' it' : ''}`;
  };
  const num = (e) => { const f = facts(e); return e.key.startsWith('study/') ? reach[e.k] : f.n; };

  const run = (list, c, inner) => `<p class="run ${c || ''}">${list.map((e) =>
    `<a class="e ${cls(e)}${inner && inner.wrap ? ' wrap' : ''}" data-key="${e.key}">${inner ? inner.of(e) : esc(e.label) + sup(e.count)}</a>`).join(' ')}</p>`;
  const lab = (name, n, note) => `<div class="lab c">${esc(name)}${sup(n)}${note ? `<span class="note">${note}</span>` : ''}</div>`;
  const cap = (l, k) => { const s = T.studies[k], w = workBy[k];
    return `<a class="e" data-key="${w.key}">${esc(w.label)}</a><span class="kind c">${esc(s.kind)} ${s.year}</span><p class="c">${esc(leadText(k))}</p>`; };

  // a head: the discipline keyed too (its size is its count, its weight
  // its latest year, its family its own line), the lead tucked in
  const head = (h) => {
    const l = T.lines.find((x) => x.key === h.line), f = facts(l);
    const pics = h.leads.map((k, i) => { const s = T.studies[k];
      return `<figure class="c p${i + 1}"><img src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}" alt="" loading="lazy"></figure>`; }).join('');
    const size = Math.round(60 + l.count * 7.5), st = ` style="top:-${Math.round(size * 0.66)}px"`;
    const hs = (n) => `<sup${st}>${n}</sup>`;
    return `<div class="hd cap-${h.cap}${h.leads.length > 1 ? ' two' : ''}">
      <div class="stack"><a class="e w ${cls(l)}${h.l2 ? '' : ' l1-only'}" data-key="${l.key}" style="font-size:${size}px"><span class="l1">${h.l1}${h.l2 ? '' : hs(l.count)}</span>${h.l2 ? `<span class="l2">${h.l2}${hs(l.count)}</span>` : ''}</a>
      ${pics}</div>
      <div class="cap"><p class="sent c">${esc(l.sentence)}</p>${h.leads.map((k) => cap(l, k)).join('')}</div>
    </div>`;
  };

  const HEADS = [
    { line: 'line/digital', l1: 'Digi', l2: 'tal', leads: ['ivy-park'], cap: 'left' },
    { line: 'line/app', l1: 'Apps', leads: ['arc'], cap: 'below' },
    { line: 'line/systems', l1: 'Sys', l2: 'tems', leads: ['sally-os', 'nordstrom-personalization'], cap: 'below' },
    { line: 'line/creative', l1: 'Cam', l2: 'paigns', leads: ['robert-rodriguez'], cap: 'below' },
    { line: 'line/branding', l1: 'Bran', l2: 'ding', leads: ['amber-shockey-co'], cap: 'below' },
    { line: 'line/interiors', l1: 'Inte', l2: 'riors', leads: ['hill-country-kitchen'], cap: 'below' },
  ];

  let h = `<div class="mark c">${esc(T.mark)}</div>`;

  // Digital, then Work (sized by how much of the index touches each study)
  h += head(HEADS[0]);
  h += `<div class="blk">${lab('Work', 31)}${run(T.work, 'run-work', { wrap: true, of: (w) => esc(w.label) + sup(T.studies[w.k].year) })}</div>`;

  // Apps, then Years and About
  h += head(HEADS[1]);
  h += `<div class="blk">${lab('Years', 14)}${run(T.years, 'run-years')}</div>`;
  h += `<div class="blk">${lab('About', 5)}<div class="abouts">${T.about.map((a) =>
    `<div><a class="e ${cls(a)}" data-key="${a.key}">${esc(a.label)}${sup(a.count)}</a><p class="c">${esc(a.lede)}</p></div>`).join('')}</div></div>`;

  // Systems, then Figures with the four leads as footnotes
  h += head(HEADS[2]);
  const fb = byKey('figures');
  h += `<div class="blk">${lab('Figures', 60)}${run(T.figures, 'j run-figs')}
    <div class="fn two">${T.figureLeads.map((f) => `<div><a class="e" data-key="${f.key}">${esc(f.label)}${sup(fb[f.key].count)}</a><p class="c">${esc(f.text)}</p></div>`).join('')}</div></div>`;

  // Campaigns, then Capabilities with the two cards as footnotes
  h += head(HEADS[3]);
  const cb = byKey('capabilities');
  h += `<div class="blk">${lab('Capabilities', 63)}${run(T.capabilities, 'j run-caps')}
    <div class="fn two">${T.capabilityLeads.cards.map((c) => `<div><a class="e" data-key="${c.key}">${esc(c.label)}${sup(cb[c.key].count)}</a><p class="c">${esc(c.text)}</p></div>`).join('')}</div></div>`;

  // Branding, then Tools with Claude Code as the footnote
  h += head(HEADS[4]);
  const tb = byKey('tools'), card = T.toolLeads.cards[0];
  h += `<div class="blk">${lab('Tools', 41)}${run(T.tools, 'run-tools')}
    <div class="fn one"><div><a class="e" data-key="${card.key}">${esc(card.label)}${sup(tb[card.key].count)}</a><p class="c">${esc(card.text)}</p></div></div></div>`;

  // Interiors, then the credits to close
  h += head(HEADS[5]);
  const cg = T.groups.find((g) => g.id === 'credits');
  h += `<div class="blk">${lab(cg.name, 13)}${run(T.credits, 'run-cred')}</div>`;

  toc.innerHTML = h;

  // the key, at the foot of the index: the steps, each set as itself
  const key = document.createElement('div'); key.className = 'key';
  key.innerHTML = `
    <div class="kr kr-size"><span class="kl">Size</span><span class="kt">Work</span>${['1', '2&#8202;&ndash;&#8202;3', '4&#8202;&ndash;&#8202;7', '8&#8202;&ndash;&#8202;12', '13+'].map((t, i) => `<b class="ks s${i + 1}" data-s="${i + 1}">${t}</b>`).join('')}<span class="kt kt-w">In Work: Figures, Capabilities, Tools, Worked With &middot; 3 to 55</span></div>
    <div class="kr kr-year"><span class="kl">Weight</span><span class="kt">Year</span>${['2008', '2018', '2023', '2026'].map((t, i) => `<b class="kw w${i + 1}" data-w="${i + 1}">${t}</b>`).join('')}</div>
    <div class="kr kr-fam"><span class="kl">Face</span><b class="kf fb" data-f="b">Campaigns, Branding, Interiors</b><b class="kf fa" data-f="a">Digital, Apps, Systems</b></div>
    <div class="kr kr-it"><span class="kl">Italic</span><b class="ki it" data-i="1">Apps</b></div>`;
  document.body.appendChild(key);
  const kOn = (sel) => key.querySelectorAll(sel).forEach((b) => b.classList.add('on'));
  const kOff = () => key.querySelectorAll('.on').forEach((b) => b.classList.remove('on'));

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head' });

  // resting on an entry: the key lights the steps it sits on, and the focus
  // on the right prints the numbers behind its treatment
  toc.addEventListener('xr:show', (ev) => {
    const el = ev.detail.el, k = ev.detail.key;
    key.classList.add('xr'); kOff();
    const m = el.className.match(/\bs(\d)\b.*?\bw(\d)\b.*?\bf([ab])\b/);
    if (m) { kOn(`[data-s="${m[1]}"]`); kOn(`[data-w="${m[2]}"]`); kOn(`[data-f="${m[3]}"]`); if (/\bit\b/.test(el.className)) kOn('[data-i]'); }
    const e = XR.entry(k) || (k.startsWith('study/') ? workBy[k.slice(6)] : null);
    if (!e) return;
    const f = facts(e), isS = k.startsWith('study/');
    const stg = document.querySelector('.cover .stg'); if (!stg) return;
    let ro = stg.querySelector('.stg-ro'); if (!ro) { ro = document.createElement('div'); ro.className = 'stg-ro'; stg.appendChild(ro); }
    ro.classList.toggle('top', isS);
    ro.innerHTML = (isS ? `<span>Figures, Capabilities,</span><span>Tools, Worked With<b>${reach[e.k]}</b></span>` : '') +
      (f.year ? `<span>${isS ? 'Year' : 'Latest'}<b>${f.year}</b></span>` : '') +
      `<span>${f.fam === 'b' ? 'Bodoni' : 'Avenir'}${f.app ? ' italic' : ''}</span>`;
  });
  toc.addEventListener('xr:clear', () => { key.classList.remove('xr'); kOff(); });
})();
