/* ed-almanac: builds the back-of-book index from TOC and wires it. */
(function () {
  const T = window.TOC, toc = document.querySelector('.toc');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const NUM = {}; T.work.forEach((e, i) => (NUM[e.k] = i + 1));
  const pad = (n) => String(n).padStart(2, '0');
  const S = (k) => T.studies[k];

  // plate references, as an index prints pages: 1–3, 5, 10–16
  const refs = (studies) => {
    const ns = [...new Set(studies.map((k) => NUM[k]).filter(Boolean))].sort((a, b) => a - b);
    const out = []; let i = 0;
    while (i < ns.length) {
      let j = i; while (j + 1 < ns.length && ns[j + 1] === ns[j] + 1) j += 1;
      out.push(j > i ? `${ns[i]}–${ns[j]}` : `${ns[i]}`); i = j + 1;
    }
    return out.map((x) => `<i>${x}</i>`).join(', ');
  };
  const entry = (e, cls, label, gloss) => {
    const r = refs(e.studies);
    return `<a class="e${cls ? ' ' + cls : ''}" data-key="${e.key}"><span class="l">${label}</span>${gloss ? ` <span class="s">${esc(gloss)}</span>` : ''}${r ? ` <span class="r">${r}</span>` : ''}</a>`;
  };
  const group = (name, count, items, lined) => `<p class="g${lined ? ' lined' : ''}"><b class="gh">${esc(name)}<small>${count}</small></b>${items.join(' ')}</p>`;

  let h = `<header class="mast"><a class="mark" href="/">Reckon<i>*</i>House</a></header>`;
  h += `<div class="book">`;

  // the plates
  h += `<div class="plates">` + T.work.map((e) => {
    const s = S(e.k);
    return `<a class="pl" data-key="${e.key}"><img src="${s.pic}" alt="${esc(s.title)}"><span class="pn"><b>${pad(NUM[e.k])}</b><span>${s.year}</span></span></a>`;
  }).join('') + `</div>`;

  // the index
  h += `<div class="index">`;
  h += group('What I Make', 6, T.lines.map((l) => entry(l, 'li', esc(l.label), l.sentence)), true);
  h += group('Work', 31, T.work.map((e) => `<a class="e w" data-key="${e.key}"><span class="l"><b>${NUM[e.k]}</b>${esc(e.label)} <small>${S(e.k).year}</small></span></a>`), true);
  h += group('Years', 14, T.years.map((y) => entry(y, '', esc(y.label))));
  h += group('About', 5, T.about.map((a) => entry(a, 'ab', esc(a.label), a.lede)), true);
  h += group('Figures', 60, T.figures.map((f) => entry(f, '', esc(f.label))));
  h += group('Capabilities', 63, T.capabilities.map((c) => entry(c, '', esc(c.label))));
  h += group('Tools', 41, T.tools.map((t) => entry(t, '', esc(t.label))));
  h += group('Worked With, Spotted by & Featured In', 13, T.credits.map((c) => entry(c, '', esc(c.label))));
  h += `</div></div>`;

  toc.innerHTML = h;
  XR.init({ root: toc, wires: true });
})();
