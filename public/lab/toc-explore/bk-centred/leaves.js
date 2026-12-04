/* bk-centred · Leaves (7 Nov 2026). Builds the book's pages from window.TOC.
   Every entry is an element with data-key; the folio marks track the page
   under the reader. Only the site's own words: labels, sentences, numerals. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const S = T.studies, WORK = byKey('work'), FIG = byKey('figures'), CAP = byKey('capabilities'), TOOL = byKey('tools');
  const leadKs = T.featuredStudies.map((f) => f.k);
  const others = T.work.filter((w) => !leadKs.includes(w.k));

  // a picture at a size its pixels allow: 300 wide for a landscape, 300 tall for a portrait
  const pic = (k, opt) => {
    const s = S[k]; if (!s) return '';
    const o = Object.assign({ w: 300, h: 300, before: false, src: s.pic, W: s.picW, H: s.picH }, opt || {});
    const r = o.W / o.H; let w = o.w, h = Math.round(w / r);
    if (h > o.h) { h = o.h; w = Math.round(h * r); }
    return `<figure class="pic${o.before ? ' before' : ''}" data-study="${k}"><img src="${esc(o.src)}" width="${w}" height="${h}" alt=""></figure>`;
  };
  const sup = (n) => `<sup>${n}</sup>`, sup1 = (n) => (n > 1 ? sup(n) : '');
  const a = (e, cls) => `<a data-key="${e.key}"${cls ? ` class="${cls}"` : ''}>${esc(e.label)}</a>`;
  const dot = ' <span class="dot">·</span> ';

  const pages = [];
  const page = (o, html) => pages.push({ o, html });

  // 1 · What I Make: the six disciplines stacked as the headline
  page({ sec: 'What I Make', n: 6, mr: '' },
    `<h1 class="hd"><span class="stack">${T.lines.map((e) => `<a data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`).join('</span><span class="stack">')}</span></h1>` +
    pic('ivy-park', { w: 280, h: 240 }));

  // 2 to 7 · the six lead studies, a page each; the titles break on sense
  const BREAKS = { 'ivy-park': 'Ivy Park|by Beyoncé', 'robert-rodriguez': 'Robert Rodriguez|x Neiman’s', 'nordstrom-personalization': 'Nordstrom|personalization',
    'sally-os': 'Sally|Marketing OS', 'hill-country-kitchen': 'Hill Country|home, kitchen' };
  const title = (k) => (BREAKS[k] || (WORK['study/' + k] || {}).label || S[k].title).split('|').map(esc).join('<br>');
  const saidLine = new Set();
  T.featuredStudies.forEach((f, i) => {
    const s = S[f.k], w = WORK['study/' + f.k];
    const line = T.lines.find((l) => l.key === 'line/' + ({ campaigns: 'creative', apps: 'app' }[f.line] || f.line));
    const before = i % 2 === 1;
    const head = `<h1 class="hd"><a data-key="${w.key}">${title(f.k)}</a></h1>`;
    const p = pic(f.k, { before, w: before ? 260 : 300, h: 300, src: s.pic2 || s.pic, W: s.pic2W || s.picW, H: s.pic2H || s.picH });
    let kick = '';
    if (line && !saidLine.has(line.key)) { saidLine.add(line.key); kick = `<p class="kicker top"><span class="lb">${esc(line.label)}</span>${esc(line.sentence)}</p>`; }
    page({ sec: 'Work', n: 31, mr: line ? line.label : '' },
      kick + (before ? p + head : head + p) +
      `<p class="say">${esc(f.text)}</p>` +
      `<p class="kicker">${esc(s.kind)} <span style="margin-left:10px">${s.year}</span></p>`);
  });

  // 8 to 12 · the rest of Work, five to a page, one of them big
  const groups = [
    ['dsc', ['sally-design-system', 'sizzle', 'chalet', 'fairview-entry']],
    ['black-white-type', ['fairview-sitting', 'floor-and-decor', 'hill-country-living', 'hill-country-bath']],
    ['big-bend', ['fairview-bedroom', 'you-by-sally', 'cosmo-prof', 'capitan-boot-co']],
    ['loved-by-nordstrom', ['j-christianson', 'hill-country-oak', 'nordstrom-beauty', 'jeffrey-spring']],
    ['neiman-marcus', ['amber-shockey-co', 'nordstrom-framework', 'jeffrey-ecommerce', 'branding-graphics']],
  ];
  const seen = new Set(leadKs);
  groups.forEach(([big, rest], i) => {
    [big, ...rest].forEach((k) => seen.add(k));
    const s = S[big], w = WORK['study/' + big];
    const years = [big, ...rest].map((k) => S[k].year);
    const before = i % 2 === 0;
    const head = `<h1 class="hd hd-s"><a data-key="${w.key}">${esc(w.label)}</a></h1>`;
    const p = pic(big, { before, w: before ? 240 : 280, h: 260 });
    page({ sec: 'Work', n: 31, mr: `${Math.max(...years)} · ${Math.min(...years)}` },
      (before ? p + head : head + p) +
      `<p class="kicker">${esc(s.kind)} <span style="margin-left:10px">${s.year}</span></p>` +
      `<div class="list">${rest.map((k) => { const r = S[k], e = WORK['study/' + k];
        return `<span class="it"><a data-key="${e.key}">${esc(e.label)}</a><span class="k">${esc(r.kind)}</span><span class="y">${r.year}</span></span>`; }).join('')}</div>`);
  });
  if (seen.size !== 31) console.error('Work: ' + seen.size + ' of 31 placed');

  // 13 · Years: a wrapped run of numerals
  page({ sec: 'Years', n: 14, mr: '' },
    `<h1 class="hd years">${T.years.map((e) => `<a data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`).join(' ')}</h1>`);

  // 14 · About: five heads with their ledes
  page({ sec: 'About', n: 5, mr: '', cls: 'about p-tight' },
    T.about.map((e) => `<div class="ab"><h1 class="hd"><a data-key="${e.key}">${esc(e.label)}</a>${e.count ? sup(e.count) : ''}</h1><p class="say">${esc(e.lede)}</p></div>`).join(''));

  // 15 · Figures, the four leads as the headline, their sentences small
  const figLeadKeys = T.figureLeads.map((f) => f.key);
  page({ sec: 'Figures', n: 60, mr: '' },
    `<h1 class="hd"><span class="stack">${T.figureLeads.map((f) => { const e = FIG[f.key]; return `<a data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`; }).join('</span><span class="stack">')}</span></h1>` +
    pic('sally-os', { w: 280, h: 220 }) +
    `<div class="leads">${T.figureLeads.map((f) => `<p class="lead">${esc(f.text)}</p>`).join('')}</div>`);
  // 16 · the other fifty-six, a centred run
  page({ sec: 'Figures', n: 60, mr: '' },
    `<div class="run">${T.figures.filter((e) => !figLeadKeys.includes(e.key)).map((e) => a(e) + sup1(e.count)).join(dot)}</div>`);

  // 17 · Capabilities: the five leads stacked, the two cards beneath
  const capLeadKeys = [...T.capabilityLeads.list, ...T.capabilityLeads.cards.map((c) => c.key)];
  page({ sec: 'Capabilities', n: 63, mr: '' },
    `<h1 class="hd hd-s"><span class="stack">${T.capabilityLeads.list.map((k) => { const e = CAP[k]; return `<a data-key="${e.key}">${esc(e.label)}${sup(e.count)}</a>`; }).join('</span><span class="stack">')}</span></h1>` +
    pic('arc', { w: 220, h: 250 }) +
    `<div class="leads">${T.capabilityLeads.cards.map((c) => { const e = CAP[c.key]; return `<p class="lead"><b><a data-key="${e.key}">${esc(e.label)}</a>${sup(e.count)}</b> ${esc(c.text)}</p>`; }).join('')}</div>`);
  // 18 · the other fifty-six
  page({ sec: 'Capabilities', n: 63, mr: '' },
    `<div class="run">${T.capabilities.filter((e) => !capLeadKeys.includes(e.key)).map((e) => a(e) + sup1(e.count)).join(dot)}</div>`);

  // 19 · Tools: the Claude Code card, the four bars, then the run
  const tc = T.toolLeads.cards[0], tcl = TOOL[tc.key];
  const barKeys = T.toolLeads.bars, toolLeadKeys = [tc.key, ...barKeys];
  page({ sec: 'Tools', n: 41, mr: '' },
    `<h1 class="hd"><a data-key="${tcl.key}">${esc(tcl.label)}</a>${sup(tcl.count)}</h1>` +
    pic('arc', { w: 220, h: 230, src: S.arc.pic2, W: S.arc.pic2W, H: S.arc.pic2H }) +
    `<p class="say">${esc(tc.text)}</p>` +
    `<div class="run" style="margin-top:34px">${barKeys.map((k) => a(TOOL[k]) + sup(TOOL[k].count)).join(dot)}</div>` +
    `<div class="run small">${T.tools.filter((e) => !toolLeadKeys.includes(e.key)).map((e) => a(e) + sup1(e.count)).join(dot)}</div>`);

  // 20 · Worked With: thirteen names, the style changing mid-line
  const styles = ['r', 'c', 'bi', 'i', 'b', 'c', 'r', 'bi', 'c', 'i', 'b', 'r', 'c'];
  page({ sec: T.groups.find((g) => g.id === 'credits').name, n: 13, mr: '' },
    `<div class="credits">${T.credits.map((e, i) => a(e, styles[i % styles.length])).join(' ')}</div>` +
    `<div class="byline">${T.byline.map((b) => `<span>${esc(b)}</span>`).join('')}</div>` +
    `<div class="mark-end">${esc(T.mark)}</div>`);

  // each page carries its own folio marks, as a printed page does
  toc.innerHTML = pages.map((p, i) =>
    `<section class="page ${p.o.cls || ''}" data-page="${i + 1}">` +
    `<span class="fo fo-tl">${esc(T.mark)}</span><span class="fo fo-tr">${esc(p.o.sec)}<b>${p.o.n}</b></span>` +
    `<span class="fo fo-ml">${i + 1}</span><span class="fo fo-mr">${esc(p.o.mr)}</span>` +
    `<div class="spine">${p.html}</div></section>`).join('');

  // the pictures step back with the entries they do not share a study with
  const figs = [...toc.querySelectorAll('.pic[data-study]')];
  toc.addEventListener('xr:show', (ev) => {
    const mine = new Set(XR.studiesOf(ev.detail.key));
    figs.forEach((f) => f.classList.toggle('dim', !mine.has(f.dataset.study)));
  });
  toc.addEventListener('xr:clear', () => figs.forEach((f) => f.classList.remove('dim')));

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover') });

  const n = toc.querySelectorAll('[data-key]').length;
  if (n !== 233) console.error('entries: ' + n + ' of 233');
})();
