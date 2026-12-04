/* dr-braun: builds the panel from TOC. Every entry has data-key; the ones
   wires may run to carry data-wire (the runs do not, so a hover draws a
   handful of hairlines rather than a thicket). */
(function () {
  const T = window.TOC, S = T.studies;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const byKey = (g) => Object.fromEntries(T[g].map((e) => [e.key, e]));
  const CAP = byKey('capabilities'), TOOL = byKey('tools'), FIG = byKey('figures');
  const group = (id) => T.groups.find((g) => g.id === id);
  const strip = (id) => `<header class="strip"><span>${esc(group(id).name)}</span><b>${group(id).count}</b></header>`;
  const meter = (n) => `<span class="meter"><i style="--n:${n}"></i><b>${n}</b></span>`;
  const count = (n) => n > 1 ? `<span class="n">${n}</span>` : `<span class="n"></span>`;
  const picOf = (k, which) => { const s = S[k]; return which === 2 && s.pic2 ? s.pic2 : s.pic; };
  const runOf = (list, skip, wire) => `<div class="run">` + list.filter((e) => !skip.has(e.key)).map((e) =>
    `<a data-key="${e.key}"${wire ? ' data-wire' : ''}><span>${esc(e.label)}</span>${count(e.count)}</a>`).join('') + `</div>`;

  let h = `<a class="mark" href="/">Reckon<i>*</i>House</a>`;

  /* what i make: six keys, each a window, the word, its meter and its sentence */
  h += strip('lines');
  const windowPic = { arc: 2 };                                      /* the phone is portrait; its second picture is a landscape */
  T.lines.forEach((l) => {
    const s = S[l.lead], w = T.work.find((e) => e.k === s.k);
    h += `<section class="mod key s4">
      <a class="pic" data-key="study/${s.k}" data-wire><span class="win"><img src="${picOf(s.k, windowPic[s.k])}" alt=""></span><span class="cap">${esc(w.label)}</span></a>
      <a class="ctl" data-key="${l.key}" data-wire><span class="word">${esc(l.label)}</span>${meter(l.count)}<span class="say">${esc(l.sentence)}</span></a>
    </section>`;
  });

  /* work: the register, all 31, newest first, in two halves */
  h += strip('work');
  const half = Math.ceil(T.work.length / 2);
  [T.work.slice(0, half), T.work.slice(half)].forEach((part) => {
    h += `<div class="reg">`;
    part.forEach((w) => { const s = S[w.k];
      h += `<a data-key="${w.key}" data-wire><span class="yr">${s.year}</span><span><span class="t">${esc(w.label)}</span> <span class="k">${esc(s.kind)}</span></span></a>`; });
    h += `</div>`;
  });

  /* years: the dial */
  h += strip('years');
  const Y0 = 2008, Y1 = 2026, x = (y) => 3 + ((y - Y0) / (Y1 - Y0)) * 94;
  h += `<div class="dial"><div class="axis"></div>`;
  for (let y = Y0; y <= Y1; y++) if (!T.years.some((e) => e.year === y)) h += `<i class="g" style="left:${x(y)}%"></i>`;
  T.years.forEach((e) => { h += `<a data-key="${e.key}" data-wire style="left:${x(e.year)}%"><i style="--n:${e.count}"></i><b>${e.label}</b></a>`; });
  h += `</div>`;

  /* about: label | sentence */
  h += strip('about');
  h += `<div class="tbl">`;
  T.about.forEach((a) => { h += `<a data-key="${a.key}" data-wire><span class="t">${esc(a.label)}${count(a.count)}</span><span class="say">${esc(a.lede)}</span></a>`; });
  h += `</div>`;

  /* figures: four readings | sentence, then the rest in four columns */
  h += strip('figures');
  h += `<div class="tbl ro">`;
  const figLeads = new Set(T.figureLeads.map((f) => f.key));
  T.figureLeads.forEach((f) => { h += `<a data-key="${f.key}" data-wire><span class="t"><span class="word">${esc(f.label)}</span>${count(FIG[f.key].count)}</span><span class="say">${esc(f.text)}</span></a>`; });
  h += `</div>`;
  h += runOf(T.figures, figLeads, false);

  /* capabilities: two cards (window, reading, sentence), the five leads as meters beside the first, then the rest */
  h += strip('capabilities');
  const capCardPic = { 'cap/engineering-ai-assisted': ['dsc', 2], 'cap/ecommerce-design': ['jeffrey-ecommerce', 2] };
  const capShown = new Set(T.capabilityLeads.list);
  const card = (key, label, text, pic, side) => `<div class="card"><section class="mod cd${side ? '' : ' full'} ${side ? 's8' : 's12'}"><a data-key="${key}" data-wire>
      <span class="win"><img src="${pic}" alt=""></span>
      <span class="body"><span class="word">${esc(label)}</span>${meter(byKeyOf(key).count)}<span class="say">${esc(text)}</span></span></a></section>${side || ''}</div>`;
  const byKeyOf = (key) => CAP[key] || TOOL[key];
  const bars = (keys) => `<section class="mod bars s4">` + keys.map((k) => { const e = byKeyOf(k);
    return `<a data-key="${k}" data-wire><span class="t">${esc(e.label)}</span>${meter(e.count)}</a>`; }).join('') + `</section>`;
  T.capabilityLeads.cards.forEach((c, i) => { capShown.add(c.key); const [k, w] = capCardPic[c.key];
    h += card(c.key, c.label, c.text, picOf(k, w), i === 0 ? bars(T.capabilityLeads.list) : null); });
  h += runOf(T.capabilities, capShown, false);

  /* tools: the Claude Code card with the four bars beside it, then the rest */
  h += strip('tools');
  const toolShown = new Set(T.toolLeads.bars);
  T.toolLeads.cards.forEach((c) => { toolShown.add(c.key); h += card(c.key, c.label, c.text, picOf('sally-os', 2), bars(T.toolLeads.bars)); });
  h += runOf(T.tools, toolShown, false);

  /* worked with, spotted by & featured in */
  h += strip('credits');
  h += runOf(T.credits, new Set(), true);

  document.getElementById('panel').innerHTML = h;
  XR.init({ root: document.querySelector('.toc'), wires: true, wireTo: (self, hit) => hit.hasAttribute('data-wire') });
})();
