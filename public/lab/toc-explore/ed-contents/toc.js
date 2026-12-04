/* ed-contents: builds the contents spread from TOC and wires it. */
(function () {
  const T = window.TOC, toc = document.querySelector('.toc');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const NUM = {}; T.work.forEach((e, i) => (NUM[e.k] = i + 1));
  const pad = (n) => String(n).padStart(2, '0');
  const S = (k) => T.studies[k];
  const leadKeys = T.lines.map((l) => l.lead);           // the six lead studies, discipline order
  const bigPic = 'arc';                                   // the one that carries the opening spread
  const aboutPic = 'hill-country-kitchen';                // the second, lower down
  const stripKeys = leadKeys.filter((k) => k !== bigPic); // the five in the strip

  let n = 0;
  const dept = (name, count, body, margin) => {
    n += 1;
    return `<section class="dept"><div class="dh"><span class="dn">${pad(n)}</span><span class="dname">${esc(name)}</span><span class="dc">${count}</span>${margin || ''}</div><div class="db">${body}</div></section>`;
  };
  const run = (list, leads, withCount) => {
    const set = new Set(leads || []);
    const ordered = [...list.filter((e) => set.has(e.key)), ...list.filter((e) => !set.has(e.key))];
    return `<div class="run">` + ordered.map((e) =>
      `<a data-key="${e.key}"${set.has(e.key) ? ' class="is-lead"' : ''}>${esc(e.label)}${withCount ? `<small>${e.count}</small>` : ''}</a>`).join(' ') + `</div>`;
  };
  const plate = (k, cls, pic) => {
    const s = S(k); const src = pic || s.pic;
    return `<a class="${cls}" data-key="study/${k}"><img src="${src}" alt="${esc(s.title)}"><span class="cap"><b>${pad(NUM[k])}</b>${esc(s.title)}</span></a>`;
  };

  let h = `<header class="mast"><a class="mark" href="/">Reckon<i>*</i>House</a></header>`;

  // 01 what i make
  h += dept('What I Make', 6,
    `<div class="lines">` + T.lines.map((l) =>
      `<a class="line" data-key="${l.key}"><span class="ln">${esc(l.label)}<small>${l.count}</small></span><span class="ls">${esc(l.sentence)}</span></a>`).join('') + `</div>` +
    plate(bigPic, 'lead'));

  // 02 work
  const kinds = {}; T.work.forEach((e) => (kinds[e.k] = S(e.k).kind));
  h += dept('Work', 31,
    `<div class="wlist">` + T.work.map((e) => {
      const s = S(e.k);
      return `<a class="w" data-key="${e.key}"><span class="fo">${pad(NUM[e.k])}</span><span class="wt">${esc(e.label)}</span><span class="wy">${s.year}</span><span class="wk">${esc(s.kind)}</span></a>`;
    }).join('') + `</div>`,
    `<div class="strip">` + stripKeys.map((k) => plate(k, 'plate')).join('') + `</div>`);

  // 03 years
  h += dept('Years', 14, run(T.years, [], true));

  // 04 about
  h += dept('About', 5,
    `<div class="about">` + T.about.map((a) =>
      `<a class="ab" data-key="${a.key}"><b>${esc(a.label)}</b><span>${esc(a.lede)}</span></a>`).join('') + `</div>` +
    plate(aboutPic, 'about-pic', S(aboutPic).pic2));

  // 05 figures
  const leadFig = new Set(T.figureLeads.map((f) => f.key));
  h += dept('Figures', 60,
    `<div class="figleads">` + T.figureLeads.map((f) =>
      `<a class="fig" data-key="${f.key}"><span class="fn">${esc(f.label)}</span><span class="ft">${esc(f.text)}</span></a>`).join('') + `</div>` +
    run(T.figures.filter((f) => !leadFig.has(f.key)), []));

  // 06 capabilities, 07 tools, 08 credits
  h += dept('Capabilities', 63, run(T.capabilities, [...T.capabilityLeads.list, ...T.capabilityLeads.cards.map((c) => c.key)]));
  h += dept('Tools', 41, run(T.tools, [...T.toolLeads.cards.map((c) => c.key), ...T.toolLeads.bars]));
  h += dept('Worked With, Spotted by & Featured In', 13, run(T.credits, []));

  toc.innerHTML = h;
  XR.init({ root: toc, wires: true });
})();
