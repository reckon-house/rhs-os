/* np-stack · Broken words. Builds the eight spreads from window.TOC. Only
   the site's own words; numerals, rules and the quote mark are the only
   added marks. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const S = (k) => T.studies[k];
  const ent = (key, cls, inner, tag) => `<${tag || 'a'} class="ent ${cls || ''}" data-key="${key}">${inner}</${tag || 'a'}>`;
  const cnt = (n) => (n ? `<i>${n}</i>` : '');
  const folio = (n) => `<div class="folio fl">${esc(T.mark)}</div><div class="folio fr">${n}</div>`;
  const gut = (txt, r) => `<div class="gut ${r ? 'r' : ''}">${txt}</div>`;
  const group = (id) => T.groups.find((g) => g.id === id);
  const pic = (k, which) => { const s = S(k); const src = which === 2 && s.pic2 ? s.pic2 : s.pic; return `<img class="pic" alt="" src="${esc(src)}">`; };
  const feat = T.featuredStudies;
  const byKey = {}; T.work.forEach((w) => (byKey[w.k] = w));

  let h = '';

  // 01 the masthead: the mark broken across three lines, the six lines beside it
  h += `<section class="sp sp-cover fix">${folio('01')}${gut('What I Make · 6')}
    <h1 class="giant mast"><span>Reck</span><span class="l2">on*</span><span class="l3">house</span></h1>
    <div class="col lines">${T.lines.map((l) => ent(l.key, '', `<b>${esc(l.label)}</b>${cnt(l.count)}<span class="say">${esc(l.sentence)}</span>`)).join('')}</div>
    <div class="tuck">${ent('study/' + feat[0].k, '', `${pic(feat[0].k)}<div class="cap"><b>${esc(S(feat[0].k).title)}</b> ${S(feat[0].k).year}</div>`)}</div>
  </section>`;

  // 02 Work, the opener: WO / RK, the six lead studies as small pictures
  const f1 = feat[0], rest = feat.slice(1);
  h += `<section class="sp sp-work fix">${folio('02')}${gut('Work · ' + group('work').count)}
    <h2 class="giant"><span>Wo</span><span class="l2">rk</span></h2>
    <div class="col feat1">${ent('study/' + f1.k, '', `${pic(f1.k)}<b>${esc(S(f1.k).title)}</b>${cnt(S(f1.k).year)}<span class="say">${esc(f1.text)}</span>`)}</div>
    <div class="feats">${rest.map((f) => ent('study/' + f.k, '', `${pic(f.k)}<b>${esc(S(f.k).title)}</b><span class="kind">${esc(S(f.k).kind)} · ${S(f.k).year}</span><span class="say">${esc(f.text)}</span>`)).join('')}</div>
  </section>`;

  // 02b Work, the list: all 31 in three narrow columns, the count huge and light
  h += `<section class="sp sp-list">${folio('03')}${gut('Work · ' + group('work').count)}
    <div class="cols">${[0, 1, 2].map((c) => `<div>${T.work.filter((w, i) => i % 3 === c).map((w) => { const s = S(w.k); return ent(w.key, '', `<b>${esc(s.title)}</b><span class="kind">${esc(s.kind)} · ${s.year}</span>`); }).join('')}</div>`).join('')}</div>
    <div class="giant n w1">${group('work').count}</div>
  </section>`;

  // 03 Figures: the four leads as pull quotes, the other 56 as a run
  const leads = T.figureLeads, leadKeys = new Set(leads.map((l) => l.key));
  const brk = { 'fig/2-000-stores': ['2,000+', 'stores'], 'fig/three-minutes': ['three', 'minutes'], 'fig/8-hours': ['~8', 'hours'], 'fig/3m': ['$3M'] };
  const quote = (l, n) => `<div class="q q${n}"><span class="qm">“</span>
    ${ent(l.key, 'giant', brk[l.key].map((w, i) => `<span class="l${i + 1}">${esc(w)}</span>`).join(''), 'h3')}
    <p class="txt">${esc(l.text)}</p></div>`;
  h += `<section class="sp sp-figs">${folio('04')}${gut('Figures · ' + group('figures').count)}
    ${leads.map((l, i) => quote(l, i + 1)).join('')}
    <p class="runp">${T.figures.filter((f) => !leadKeys.has(f.key)).map((f) => ent(f.key, 'run', `${esc(f.label)}${cnt(f.count)}`)).join('<span class="sep">·</span>')}</p>
  </section>`;

  // 04 Capabilities: CAPA / BILI / TIES ultra light, five leads, two callouts, the 63
  const cl = T.capabilityLeads, capMap = {}; T.capabilities.forEach((c) => (capMap[c.key] = c));
  h += `<section class="sp sp-caps">${folio('05')}${gut('Capabilities · ' + group('capabilities').count)}
    <h2 class="giant w1"><span>Capa</span><span class="l2">bili</span><span class="l3">ties</span></h2>
    <div class="col leads">${cl.list.map((k, i) => ent(k, '', `<span class="no">0${i + 1}</span>${esc(capMap[k].label)}${cnt(capMap[k].count)}`)).join('')}</div>
    <div class="col cards">${cl.cards.map((c) => `<div class="card">${ent(c.key, '', esc(c.label) + cnt(capMap[c.key].count))}<span class="say">${esc(c.text)}</span></div>`).join('')}</div>
    <div class="all">${T.capabilities.map((c) => ent(c.key, '', `${esc(c.label)}${cnt(c.count)}`)).join('')}</div>
  </section>`;

  // 05 Tools: TO / OLS medium, the Claude Code column, four set large, the run of 36
  const tl = T.toolLeads, toolMap = {}; T.tools.forEach((t) => (toolMap[t.key] = t));
  const used = new Set([...tl.cards.map((c) => c.key), ...tl.bars]);
  h += `<section class="sp sp-tools">${folio('06')}${gut('Tools · ' + group('tools').count)}
    <h2 class="giant w5"><span>To</span><span class="l2">ols</span></h2>
    <div class="col cc">${tl.cards.map((c) => ent(c.key, '', `<b>${esc(c.label)}</b>${cnt(toolMap[c.key].count)}<span class="say">${esc(c.text)}</span>`)).join('')}</div>
    <div class="col bars">${tl.bars.map((k) => ent(k, '', `${esc(toolMap[k].label)}${cnt(toolMap[k].count)}`)).join('')}</div>
    <p class="runp">${T.tools.filter((t) => !used.has(t.key)).map((t) => ent(t.key, 'run', `${esc(t.label)}${cnt(t.count)}`)).join('<span class="sep">·</span>')}</p>
  </section>`;

  // 06 Years: the first and last huge and light, the twelve between rotated up the gutter
  const ys = T.years, yFirst = ys[0], yLast = ys[ys.length - 1];
  h += `<section class="sp sp-years fix">${folio('07')}${gut('Years · ' + group('years').count)}
    ${ent(yFirst.key, 'giant w1 y1', `${yFirst.label}${cnt(yFirst.count)}`, 'h2')}
    ${ent(yLast.key, 'giant w1 y2', `${yLast.label}${cnt(yLast.count)}`, 'h2')}
    <div class="ys">${ys.slice(1, -1).map((y) => ent(y.key, '', `${y.label}${cnt(y.count)}`)).join('')}</div>
  </section>`;

  // 07 About: the five with their ledes, ABOUT cut by the foot of the spread
  h += `<section class="sp sp-about fix">${folio('08')}${gut('About · ' + group('about').count, true)}
    <div class="col ab">${T.about.map((a) => ent(a.key, '', `<b>${esc(a.label)}</b>${cnt(a.count)}<span class="say">${esc(a.lede)}</span>`)).join('')}</div>
    <h2 class="giant"><span>About</span></h2>
  </section>`;

  // 08 Credits: the section name's own ampersand, the thirteen rotated up both gutters
  const cr = T.credits, half = Math.ceil(cr.length / 2);
  h += `<section class="sp sp-cred fix">${folio('09')}
    <h2 class="giant">&amp;</h2>
    <div class="name">Worked With,<br>Spotted by<br>&amp; Featured In<i>${group('credits').count}</i></div>
    <div class="cr l">${cr.slice(0, half).map((c) => ent(c.key, '', `${esc(c.label)}${cnt(c.count > 1 ? c.count : 0)}`)).join('')}</div>
    <div class="cr r">${cr.slice(half).map((c) => ent(c.key, '', `${esc(c.label)}${cnt(c.count > 1 ? c.count : 0)}`)).join('')}</div>
    <div class="colo">${T.byline.map((b) => `<span>${esc(b)}</span>`).join('')}</div>
  </section>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false });
  STAGE.init({ toc, cover: document.querySelector('.cover') });
})();
