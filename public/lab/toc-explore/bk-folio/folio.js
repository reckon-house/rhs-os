/* bk-folio · Folio (7 Nov 2026). Builds the book's spreads from window.TOC:
   pages in order, paired verso and recto, numbered at the outer feet. Every
   entry is an element with data-key. Only the site's own words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const S = T.studies, WORK = byKey('work'), FIG = byKey('figures'), CAP = byKey('capabilities'), TOOL = byKey('tools');
  const GROUPS = Object.fromEntries(T.groups.map((g) => [g.id, g]));
  const sup = (n) => `<sup>${n}</sup>`, sup1 = (n) => (n > 1 ? sup(n) : '');
  const a = (e, cls) => `<a data-key="${e.key}"${cls ? ` class="${cls}"` : ''}>${esc(e.label)}</a>`;
  const dot = ' <span class="dot">·</span> ';
  const pic = (k, opt) => {
    const s = S[k]; if (!s) return '';
    const o = Object.assign({ w: 240, h: 240, before: false, src: s.pic, W: s.picW, H: s.picH }, opt || {});
    const r = o.W / o.H; let w = o.w, h = Math.round(w / r);
    if (h > o.h) { h = o.h; w = Math.round(h * r); }
    return `<figure class="pic${o.before ? ' before' : ''}" data-study="${k}"><img src="${esc(o.src)}" width="${w}" height="${h}" alt=""></figure>`;
  };

  // pages, in order; a spread is two of them
  const pages = [];
  const page = (sec, html, cls) => pages.push({ sec, html, cls: cls || '' });

  // 1 · title page   2 · contents (filled in once the pages are numbered)
  page('', `<h1 class="hd title">${esc(T.mark)}</h1><div class="byline">${T.byline.map((b) => `<span>${esc(b)}</span>`).join('')}</div>`, 'mid');
  page('', '%%CONTENTS%%', 'mid');

  // 3, 4 · What I Make, three to a page
  const lineHtml = (e) => `<div class="line"><h2 class="hd"><a data-key="${e.key}">${esc(e.label)}</a>${sup(e.count)}</h2><p class="say">${esc(e.sentence)}</p></div>`;
  page('What I Make', T.lines.slice(0, 3).map(lineHtml).join(''));
  page('What I Make', T.lines.slice(3).map(lineHtml).join(''));

  // 5 to 10 · the six lead plates, numbered 1 to 6, a page each
  const BREAKS = { 'ivy-park': 'Ivy Park|by Beyoncé', 'robert-rodriguez': 'Robert Rodriguez|x Neiman’s', 'nordstrom-personalization': 'Nordstrom|personalization',
    'sally-os': 'Sally|Marketing OS', 'hill-country-kitchen': 'Hill Country|home, kitchen', 'arc': 'A.R.C. - AI|Home Inventory' };
  const title = (k) => (BREAKS[k] || (WORK['study/' + k] || {}).label || S[k].title).split('|').map(esc).join('<br>');
  const feat = Object.fromEntries(T.featuredStudies.map((f) => [f.k, f.text]));
  T.work.forEach((w, i) => {
    if (i >= 6) return;
    const s = S[w.k], before = i % 2 === 1;
    const p = pic(w.k, { before, w: 250, h: before ? 230 : 260, src: s.pic2 || s.pic, W: s.pic2W || s.picW, H: s.pic2H || s.picH });
    const head = `<div class="num">${i + 1}</div><h2 class="hd plate"><a data-key="${w.key}">${title(w.k)}</a></h2>`;
    page('Work', (before ? p + head : head + p) + `<p class="say lead">${esc(feat[w.k])}</p><p class="kicker">${esc(s.kind)}<span>${s.year}</span></p>`);
  });

  // 11 to 16 · plates 7 to 31, two to a page, one picture a page
  const rest = T.work.slice(6);
  const perPage = [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3];
  let at = 0;
  perPage.forEach((n, pi) => {
    const slice = rest.slice(at, at + n); at += n;
    let picOn = pi % 2 === 0 ? 0 : slice.length - 1;
    // a white UI capture has no edge on white paper, so its page-mate takes the picture
    if (slice[picOn].k === 'sally-design-system') picOn = picOn === 0 ? 1 : 0;
    page('Work', slice.map((w, j) => {
      const s = S[w.k], no = 7 + rest.indexOf(w);
      const p = j === picOn ? pic(w.k, { w: 200, h: 170, before: j !== 0 }) : '';
      const head = `<div class="num">${no}</div><h2 class="hd small"><a data-key="${w.key}">${esc(w.label)}</a></h2><p class="kicker">${esc(s.kind)}<span>${s.year}</span></p>`;
      return `<div class="plate2">${j !== 0 && p ? p + head : head + p}</div>`;
    }).join(''));
  });
  if (at !== rest.length) console.error('Work: ' + (at + 6) + ' of 31 placed');

  // 17 · Years, a list with leader dots   18 · About
  page('Years', `<div class="years">${T.years.map((e) => `<a data-key="${e.key}"><span class="n">${esc(e.label)}</span><span class="ld"></span><span class="c">${e.count}</span></a>`).join('')}</div>`);
  page('About', T.about.map((e) => `<div class="ab"><h2 class="hd small"><a data-key="${e.key}">${esc(e.label)}</a>${sup1(e.count)}</h2><p class="say">${esc(e.lede)}</p></div>`).join(''));

  // 19, 20 · Figures: $3M as a numeral taller than its page, the other leads under it on the recto
  const leadKeys = T.figureLeads.map((f) => f.key);
  const three = FIG['fig/3m'], threeText = T.figureLeads.find((f) => f.key === 'fig/3m').text;
  page('Figures', `<h2 class="hd giant"><a data-key="${three.key}">${esc(three.label)}</a></h2><p class="say" style="max-width:20em">${esc(threeText)}</p>`, 'giant-pg');
  page('Figures', `<div class="leads">${T.figureLeads.filter((f) => f.key !== 'fig/3m').map((f) => { const e = FIG[f.key];
    return `<div class="ld"><h2 class="hd small"><a data-key="${e.key}">${esc(e.label)}</a>${sup1(e.count)}</h2><p class="say">${esc(f.text)}</p></div>`; }).join('')}</div>`, 'under');
  // 21, 22 · the other fifty-six, half a run on each page
  const figs = T.figures.filter((e) => !leadKeys.includes(e.key)), half = Math.ceil(figs.length / 2);
  page('Figures', `<div class="run">${figs.slice(0, half).map((e) => a(e) + sup1(e.count)).join(dot)}</div>`, 'mid');
  page('Figures', `<div class="run">${figs.slice(half).map((e) => a(e) + sup1(e.count)).join(dot)}</div>`, 'mid');

  // 23, 24 · Capabilities: five leads stacked and two cards; the run on the recto
  const capLeadKeys = [...T.capabilityLeads.list, ...T.capabilityLeads.cards.map((c) => c.key)];
  page('Capabilities',
    `<h2 class="hd"><span class="stack">${T.capabilityLeads.list.map((k) => { const e = CAP[k]; return `<a data-key="${e.key}">${esc(e.label)}</a>${sup(e.count)}`; }).join('</span><span class="stack">')}</span></h2>` +
    `<div class="cards">${T.capabilityLeads.cards.map((c) => { const e = CAP[c.key]; return `<p class="card"><b><a data-key="${e.key}">${esc(e.label)}</a>${sup(e.count)}</b> ${esc(c.text)}</p>`; }).join('')}</div>`);
  page('Capabilities', `<div class="run wide">${T.capabilities.filter((e) => !capLeadKeys.includes(e.key)).map((e) => a(e) + sup1(e.count)).join(dot)}</div>`, 'mid');

  // 25, 26 · Tools: the Claude Code card and the four bars; the run on the recto
  const tc = T.toolLeads.cards[0], tcl = TOOL[tc.key], barKeys = T.toolLeads.bars, toolLeadKeys = [tc.key, ...barKeys];
  page('Tools',
    `<h2 class="hd"><a data-key="${tcl.key}">${esc(tcl.label)}</a>${sup(tcl.count)}</h2>` +
    pic('arc', { w: 200, h: 170, src: S.arc.pic2, W: S.arc.pic2W, H: S.arc.pic2H }) +
    `<p class="say">${esc(tc.text)}</p>` +
    `<div class="bars">${barKeys.map((k) => a(TOOL[k]) + sup(TOOL[k].count)).join(dot)}</div>`);
  page('Tools', `<div class="run wide">${T.tools.filter((e) => !toolLeadKeys.includes(e.key)).map((e) => a(e) + sup1(e.count)).join(dot)}</div>`, 'mid');

  // 27 · Worked With   28 · the colophon
  const styles = ['r', 'c', 'bi', 'i', 'b', 'c', 'r', 'bi', 'c', 'i', 'b', 'r', 'c'];
  page(GROUPS.credits.name, `<div class="credits">${T.credits.map((e, i) => a(e, styles[i % styles.length])).join(' ')}</div>`, 'mid');
  page('', `<div class="colophon"><div class="mk">${esc(T.mark)}</div></div>`, 'mid');

  // the contents: each section, its count, the page it starts on
  const firstPage = (sec) => pages.findIndex((p) => p.sec === sec) + 1;
  const contents = T.groups.map((g) => {
    const sec = g.id === 'credits' ? g.name : g.name, p = firstPage(sec);
    return `<a data-go="${p}"><span class="n">${esc(g.name)}<span class="c">${g.count}</span></span><span class="ld"></span><span class="p">${p}</span></a>`;
  }).join('');
  pages[1].html = `<div class="contents">${contents}</div>`;

  // lay the pages out as spreads
  let h = '';
  for (let i = 0; i < pages.length; i += 2) {
    const v = pages[i], r = pages[i + 1] || { sec: '', html: '', cls: '' };
    h += `<section class="spread" data-spread="${i / 2 + 1}">` +
      `<div class="pg v ${v.cls}" data-page="${i + 1}"><span class="fo fo-head">${esc(T.mark)}</span><span class="fo fo-num">${i + 1}</span>${v.html}</div>` +
      `<div class="pg r ${r.cls}" data-page="${i + 2}"><span class="fo fo-head">${esc(r.sec || v.sec)}</span><span class="fo fo-num">${i + 2}</span>${r.html}</div>` +
      `</section>`;
  }
  toc.innerHTML = h;

  // the contents lines turn to their page
  toc.addEventListener('click', (ev) => {
    const go = ev.target.closest && ev.target.closest('[data-go]'); if (!go) return;
    const pg = toc.querySelector(`.pg[data-page="${go.dataset.go}"]`);
    if (pg) pg.closest('.spread').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // pictures step back with the entries they do not share a study with
  const figsEl = [...toc.querySelectorAll('.pic[data-study]')];
  toc.addEventListener('xr:show', (ev) => { const mine = new Set(XR.studiesOf(ev.detail.key)); figsEl.forEach((f) => f.classList.toggle('dim', !mine.has(f.dataset.study))); });
  toc.addEventListener('xr:clear', () => figsEl.forEach((f) => f.classList.remove('dim')));

  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover') });

  const n = toc.querySelectorAll('[data-key]').length;
  if (n !== 233) console.error('entries: ' + n + ' of 233');
})();
