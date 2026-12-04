/* np-ledger · Ledger. Builds the eight spreads from window.TOC as numbered
   lines with leaders. Only the site's own words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const S = (k) => T.studies[k];
  // the Work label, not the study title: five rooms share a house's name
  const LB = (k) => (T.work.find((w) => w.k === k) || {}).label || S(k).title;
  const pad = (n) => String(n).padStart(2, '0');
  const group = (id) => T.groups.find((g) => g.id === id);
  const folio = (n) => `<div class="folio fl">${esc(T.mark)}</div><div class="folio fr">${n}</div>`;
  const sec = (name, n) => `<div class="sec">${name}<i>${n}</i></div>`;
  const vg = (word, cls) => `<h2 class="vg ${cls || ''}">${word}</h2>`;
  // a ledger line: number, label, leader, caption; optionally a sentence under
  const row = (key, n, label, cap, say, cls) => `<a class="row ${cls || ''}" data-key="${key}"><span class="no">${n}</span>` +
    (say ? `<span class="body"><span class="l1"><span class="lb">${label}</span><span class="ld"></span><span class="cp">${cap}</span></span><span class="say">${esc(say)}</span></span>`
         : `<span class="lb">${label}</span><span class="ld"></span><span class="cp">${cap}</span>`) + `</a>`;
  // a numbered feature: number, small picture, label, leader, caption, sentence
  const feat = (key, n, label, cap, say, picSrc) => `<a class="row feat" data-key="${key}"><span class="no">${n}</span>` +
    (picSrc ? `<img class="pic" alt="" src="${esc(picSrc)}">` : '') +
    `<span class="body"><span class="l1"><span class="lb">${label}</span><span class="ld"></span><span class="cp">${cap}</span></span><span class="say">${esc(say)}</span></span></a>`;
  const studyCap = (s) => `${s.year} · ${esc(s.kind)}`;

  let h = '';

  // 01 the cover: the mark cut by the edge, the six lines as the first ledger
  const f0 = T.featuredStudies[0];
  h += `<section class="sp sp-cover fix">${folio('01')}
    <h1 class="gm">${esc(T.mark)}</h1>
    ${sec('What I Make', group('lines').count)}
    <div class="led">${T.lines.map((l, i) => row(l.key, pad(i + 1), esc(l.label), l.count, l.sentence)).join('')}</div>
    <div class="tuck"><a class="row" data-key="study/${f0.k}" style="display:block"><img class="pic" alt="" src="${esc(S(f0.k).pic)}"><b>${esc(LB(f0.k))}</b> <span class="cp">${S(f0.k).year}</span></a></div>
  </section>`;

  // 02 Work: six numbered features, then 07 to 31
  const featKeys = new Set(T.featuredStudies.map((f) => f.k));
  const featured = T.featuredStudies, rest = T.work.filter((w) => !featKeys.has(w.k));
  h += `<section class="sp sp-work">${folio('02')}${vg('Work')}${sec('Work', group('work').count)}
    <div class="led">${featured.map((f, i) => feat('study/' + f.k, pad(i + 1), esc(LB(f.k)), studyCap(S(f.k)), f.text, S(f.k).pic)).join('')}</div>
    <div class="led rest">${rest.map((w, i) => row(w.key, pad(featured.length + i + 1), esc(LB(w.k)), studyCap(S(w.k)))).join('')}</div>
  </section>`;

  // 03 Years: the year is its own number, the count at the end of the leader
  h += `<section class="sp sp-years fix">${folio('03')}${vg('Years', 'w1')}${sec('Years', group('years').count)}
    <div class="led">${T.years.map((y) => row(y.key, '', y.label, y.count)).join('')}</div>
  </section>`;

  // 04 About: five lines with their ledes
  h += `<section class="sp sp-about fix">${folio('04')}${vg('About', 'w5')}${sec('About', group('about').count)}
    <div class="led">${T.about.map((a, i) => row(a.key, pad(i + 1), esc(a.label), a.count || '', a.lede)).join('')}</div>
  </section>`;

  // 05 Figures: four features, then 05 to 60 in two columns
  const fl = T.figureLeads, flKeys = new Set(fl.map((l) => l.key)), figMap = {}; T.figures.forEach((f) => (figMap[f.key] = f));
  const figRest = T.figures.filter((f) => !flKeys.has(f.key));
  h += `<section class="sp sp-figs">${folio('05')}${vg('Figures')}${sec('Figures', group('figures').count)}
    <div class="led">${fl.map((l, i) => feat(l.key, pad(i + 1), esc(l.label), figMap[l.key].count, l.text)).join('')}</div>
    <div class="led two rest">${figRest.map((f, i) => row(f.key, pad(fl.length + i + 1), esc(f.label), f.count)).join('')}</div>
  </section>`;

  // 06 Capabilities: five leads, two features, then the 63 in two columns
  const cl = T.capabilityLeads, capMap = {}; T.capabilities.forEach((c) => (capMap[c.key] = c));
  h += `<section class="sp sp-caps">${folio('06')}${vg('Capabilities', 'w1')}${sec('Capabilities', group('capabilities').count)}
    <div class="led lead5">${cl.list.map((k, i) => row(k, pad(i + 1), esc(capMap[k].label), capMap[k].count)).join('')}</div>
    <div class="led cards">${cl.cards.map((c, i) => feat(c.key, pad(cl.list.length + i + 1), esc(c.label), capMap[c.key].count, c.text)).join('')}</div>
    <div class="led two rest">${T.capabilities.map((c, i) => row(c.key, pad(i + 1), esc(c.label), c.count)).join('')}</div>
  </section>`;

  // 07 Tools: the Claude Code feature, four set large, then the 36 in two columns
  const tl = T.toolLeads, toolMap = {}; T.tools.forEach((t) => (toolMap[t.key] = t));
  const used = new Set([...tl.cards.map((c) => c.key), ...tl.bars]);
  const toolRest = T.tools.filter((t) => !used.has(t.key));
  h += `<section class="sp sp-tools">${folio('07')}${vg('Tools', 'w6')}${sec('Tools', group('tools').count)}
    <div class="led">${tl.cards.map((c, i) => feat(c.key, pad(i + 1), esc(c.label), toolMap[c.key].count, c.text)).join('')}</div>
    <div class="led bars">${tl.bars.map((k, i) => row(k, pad(tl.cards.length + i + 1), esc(toolMap[k].label), toolMap[k].count)).join('')}</div>
    <div class="led two rest">${toolRest.map((t, i) => row(t.key, pad(tl.cards.length + tl.bars.length + i + 1), esc(t.label), t.count)).join('')}</div>
  </section>`;

  // 08 Credits: thirteen lines, the colophon
  h += `<section class="sp sp-cred fix">${folio('08')}${vg('Worked With')}${sec('Worked With, Spotted by &amp; Featured In', group('credits').count)}
    <div class="led">${T.credits.map((c, i) => row(c.key, pad(i + 1), esc(c.label), c.count)).join('')}</div>
    <div class="colo">${T.byline.map((b) => `<span>${esc(b)}</span>`).join('')}</div>
  </section>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false });
  STAGE.init({ toc, cover: document.querySelector('.cover') });
})();
