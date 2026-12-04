/* is-issue: builds the seven spreads from window.TOC (7 Nov 2026). Only the site's words. */
(function () {
  const T = window.TOC, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const S = T.studies, by = (g) => T[g], count = (g) => T.groups.find((x) => x.id === g).count;
  const work = by('work'), workOf = (k) => work.find((w) => w.k === k);
  const feat = T.featuredStudies, featOf = (line) => feat.filter((f) => f.line === line);
  const lineKey = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const lineId = (key) => Object.keys(lineKey).find((id) => lineKey[id] === key);
  const pad = (n) => String(n).padStart(2, '0');
  const lead = (k, text, cls) => {
    const s = S[k], w = workOf(k);
    return `<a class="e lead ${cls || ''}" data-key="study/${k}"><img alt="" src="${esc(s.pic)}" width="${s.picW}" height="${s.picH}">` +
      `<span class="t">${esc(w ? w.label : s.title)}<span class="y">${s.year}</span></span>${text ? `<span class="s">${esc(text)}</span>` : ''}</a>`;
  };
  const rh = (n, name, c) => `<div class="rh q"><b>${pad(n)}</b> ${esc(name)} <span>/${c}</span></div>`;
  let h = '';

  // the running head: the masthead, and the hairline that grows with the scroll
  h += `<header class="bar q"><div class="mark">${esc(T.mark)}</div><i class="prog"></i></header>`;

  // 00 the cover: the lead study of the lead discipline, small, under the masthead
  const cv = feat[0];
  h += `<section class="sp sp-cover">${lead(cv.k, cv.text)}
    <div class="strip q">${T.groups.map((g) => `<span>${esc(g.name)}<b>${g.count}</b></span>`).join('')}</div></section>`;

  // 01 what I make: the contents, six giant words with their lead studies tucked beside them
  h += `<section class="sp">${rh(1, 'What I Make', count('lines'))}<ol class="make">` + T.lines.map((l, i) => {
    const leads = featOf(lineId(l.key)).map((f) => lead(f.k, f.text)).join('');
    return `<li class="mk"><span class="no q">${pad(i + 1)}</span>
      <a class="e word" data-key="${l.key}">${esc(l.label)}<sup>${l.count}</sup><span class="s">${esc(l.sentence)}</span></a>
      <div class="leads">${leads}</div></li>`;
  }).join('') + `</ol></section>`;

  // 02 work: the 31 holds on the left; the studies scroll past under their years
  const years = by('years');
  let list = '';
  years.forEach((y) => {
    const mine = work.filter((w) => S[w.k].year === y.year);
    if (!mine.length) return;
    list += `<li class="yr"><a class="e year" data-key="${y.key}">${esc(y.label)}</a><i class="q"></i><span class="q">/${y.count}</span></li>`;
    mine.forEach((w) => { list += `<li class="st"><a class="e" data-key="${w.key}">${esc(w.label)}<span class="k">${esc(S[w.k].kind)}</span></a></li>`; });
  });
  h += `<section class="sp">${rh(2, 'Work', count('work'))}<div class="work">
    <div class="pin"><div class="num q">${count('work')}</div><div class="lab q">Years<span>/${count('years')}</span></div></div>
    <ol class="list">${list}</ol></div></section>`;

  // 03 about: five ledes, one picture that holds
  const ab = by('about'), abPic = ab[0].studies.find((k) => S[k]);
  h += `<section class="sp">${rh(3, 'About', count('about'))}<div class="about"><div class="ledes">` +
    ab.map((a) => `<a class="e ab" data-key="${a.key}"><span class="k">${esc(a.label)}<span>/${a.count}</span></span><span class="l">${esc(a.lede)}</span></a>`).join('') +
    `</div>${lead(abPic, '', 'hold')}</div></section>`;

  // 04 figures: four lead numerals stack on the left while the 56 pass on the right
  const figs = by('figures'), fl = T.figureLeads, flKeys = new Set(fl.map((f) => f.key));
  const isWord = (s) => /^[A-Za-z~]/.test(s) && !/\d/.test(s);
  const numeral = (label) => {
    // "2,000+ stores" -> the numeral big, the noun small; words stay words, in italic
    const m = label.match(/^([^A-Za-z]+)\s+(.*)$/);
    if (m) return `${esc(m[1])}<small>${esc(m[2])}</small>`;
    return isWord(label) ? `<em>${esc(label)}</em>` : esc(label);
  };
  const stack = fl.map((f) => `<a class="e fl" data-key="${f.key}"><span class="n">${numeral(f.label)}</span></a><i></i>`).join('');
  const sents = fl.map((f) => `<a class="e fs" data-key="${f.key}"><b>${esc(f.label)}</b> ${esc(f.text)}</a>`).join('');
  const grid = figs.filter((f) => !flKeys.has(f.key)).map((f) => `<a class="e f ${isWord(f.label) ? 'w' : ''}" data-key="${f.key}">${esc(f.label)}<span>${f.count}</span></a>`).join('');
  h += `<section class="sp">${rh(4, 'Figures', count('figures'))}<div class="figs"><div class="stack">${stack}</div>
    <div class="sent">${sents}<div class="grid">${grid}</div></div></div></section>`;

  // 05 capabilities: five giant words, the narrow column, two callouts
  const caps = by('capabilities'), cl = T.capabilityLeads, big = new Set(cl.list), cards = cl.cards, cardKeys = new Set(cards.map((c) => c.key));
  const capOf = (k) => caps.find((c) => c.key === k);
  const bigs = cl.list.map((k) => { const c = capOf(k); return `<span class="bigw"><a class="e big" data-key="${k}">${esc(c.label)}<sup>${c.count}</sup></a></span>`; }).join('');
  const col = caps.filter((c) => !big.has(c.key) && !cardKeys.has(c.key)).map((c) => `<a class="e c" data-key="${c.key}">${esc(c.label)}<span>${c.count}</span></a>`).join('');
  const callouts = cards.map((c) => `<a class="e co" data-key="${c.key}"><span class="t">${esc(c.label)}</span><span class="s">${esc(c.text)}</span></a>`).join('');
  h += `<section class="sp">${rh(5, 'Capabilities', count('capabilities'))}<div class="caps"><div class="bigs">${bigs}</div><div class="col">${col}</div></div>
    <div class="callouts">${callouts}</div></section>`;

  // 06 tools: the Claude Code card as a pull quote, the rest as a credits run that changes style mid-line
  const tools = by('tools'), tl = T.toolLeads, card = tl.cards[0], toolOf = (k) => tools.find((t) => t.key === k);
  const run = tools.filter((t) => t.key !== card.key).map((t, i) => `<a class="e r r${i % 4}" data-key="${t.key}">${esc(t.label)}<sub>${t.count}</sub></a>`).join(' ');
  h += `<section class="sp">${rh(6, 'Tools', count('tools'))}<div class="tools"><div class="pq"><span class="qm q">“</span>
    <a class="e quote" data-key="${card.key}">${esc(card.text)}<span class="t">${esc(card.label)}<span>/${toolOf(card.key).count}</span></span></a></div>
    <p class="run">${run}</p></div></section>`;

  // 07 worked with: the colophon
  const cr = by('credits');
  h += `<section class="sp">${rh(7, 'Worked With', count('credits'))}<div class="colo"><div class="lab q">${esc(T.groups.find((g) => g.id === 'credits').name)}<span>/${count('credits')}</span></div>
    <p class="names">${cr.map((c) => `<a class="e cr" data-key="${c.key}">${esc(c.label)}<span>${c.count}</span></a>`).join(' <i class="dot q">·</i> ')}</p>
    <div class="end q">${esc(T.mark)}</div></div></section>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: false, dimDefault: false });
  STAGE.init({ toc, cover: document.querySelector('.cover') });

  // sticky things move against the scroll; the wires follow (stage redraws on scroll already,
  // this covers the frame after fonts and pictures settle)
  addEventListener('load', () => STAGE.redraw && STAGE.redraw());
  const n = toc.querySelectorAll('[data-key]').length;
  if (n < 233) console.warn('is-issue: entries on the page', n);
})();
