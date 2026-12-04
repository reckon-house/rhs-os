/* rm-chapters "Chapters": the index as chapter rows that unfold into room
   sections, from window.TOC and window.PICS; then the hover (kit/xref.js),
   the right side (kit/stage.js), the fold, the running head and the readout. */
(function () {
  const T = window.TOC, P = window.PICS, toc = document.getElementById('toc');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const workBy = Object.fromEntries(T.work.map((w) => [w.k, w]));
  const label = (k) => (workBy[k] || {}).label || (XR.entry('study/' + k) || {}).label || T.studies[k].title;
  const line = (key) => T.lines.find((l) => l.key === key);
  const LINE_OF = { digital: 'line/digital', apps: 'line/app', systems: 'line/systems', campaigns: 'line/creative', branding: 'line/branding', interiors: 'line/interiors' };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad2 = (n) => String(n).padStart(2, '0');
  // levers (8 Nov 2026, his first notes on Chapters): ?hover=old brings back the
  // greying and the closed-chapter readout; ?top=pic the cover picture
  const Q = new URLSearchParams(location.search);
  const HOVER_OLD = Q.get('hover') === 'old', TOP_PIC = Q.get('top') === 'pic';
  document.documentElement.toggleAttribute('data-hover-old', HOVER_OLD);
  // the chapter rows (8 Nov 2026, his "smaller words for white space and the
  // larger numbers"): default 'count', a small label and the count as a big
  // light Bodoni numeral at the right (Rows' "02 ABOUT ... 5"); ?row=left the
  // numeral at the left with a rule out to the edge (Handover's "31"); ?row=big
  // the names huge as before
  document.documentElement.setAttribute('data-row', Q.get('row') || 'count');
  // Duet's lists (his "can we work the attached styling lists for Duets into
  // Chapters?"): each entry takes the next treatment in its block's walk, two
  // families. Sans: r regular, c CAPITALS, h Heavy, i Italic, n Condensed, hi
  // Heavy Italic. Serif (Bodoni Moda): sr roman, sc CAPITALS, si italic, sb bold,
  // sbi bold italic, sic italic CAPITALS. Walks copied from cr-serif/duet.js.
  const SEQ = {
    work: ['r', 'h', 'c', 'sr', 'i', 'h', 'n', 'r', 'hi', 'si', 'c', 'r', 'h', 'i', 'sc', 'n', 'r', 'hi'],
    years: ['h', 'i', 'sr', 'r', 'hi', 'n', 'si', 'r'],
    about: ['h', 'si', 'c', 'sb', 'i'],
    figs: ['r', 'sc', 'h', 'i', 'sr', 'c', 'hi', 'si', 'n', 'r', 'sb', 'c', 'i', 'h', 'sbi', 'r', 'n', 'sr'],
    caps: ['sr', 'h', 'si', 'c', 'sb', 'i', 'sc', 'r', 'sbi', 'n', 'sr', 'hi', 'sc', 'r', 'si', 'h', 'sb', 'i'],
    tools: ['sr', 'h', 'sc', 'si', 'r', 'sb', 'sic', 'i', 'sbi', 'sr', 'c', 'si', 'sb', 'n', 'sc', 'sr', 'hi', 'si'],
    cred: ['sr', 'sc', 'sbi', 'sb', 'si', 'sic', 'sr', 'sbi', 'sc', 'si', 'sb', 'sr', 'sic'],
    inter: ['si', 'h', 'sr', 'c', 'sbi', 'i', 'sc', 'r'],
    camp: ['h', 'si', 'c', 'sr', 'hi', 'sb', 'i', 'sc', 'n', 'sbi', 'r', 'si', 'h', 'sic', 'c'],
  };
  const tr = (seq, i) => 't-' + seq[i % seq.length];
  const drun = (list, seq, cls, of) => `<p class="drun ${cls || ''}">${list.map((e, i) =>
    `<a class="e ${tr(seq, i)}" data-key="${e.key}">${of ? of(e) : esc(e.label) + `<sup>${e.count}</sup>`}</a>`).join(' ')}</p>`;
  // The cloud (8 Nov 2026, his "is there a way to take the first 'word cloud' and
  // keep the font/weight the same but use color and maybe thumbnails mixed in to
  // differentiate the words?"): a room statement's grammar for a list. One cut
  // (Avenir Next Medium, the rooms' statement), the entries alternating ink and
  // grey, and every few a small picture of a study it touches set inline, the
  // way the rooms set theirs. ?cap=duet brings back the two-family run.
  const cloud = (list, cls, every) => { const used = new Set(); let n = 0;
    return `<p class="cloud ${cls || ''}">${list.map((e, i) => {
      let pic = '';
      if (i % (every || 4) === 0) {
        const k = e.studies.find((x) => P[x] && !used.has(x)) || e.studies.find((x) => P[x]);
        if (k) { used.add(k); pic = thumb(k); }
      }
      // an entry never breaks across lines, and its picture stays with it
      return `<span class="nb">${pic}<a class="e ${n++ % 2 ? 'cg' : 'ci'}" data-key="${e.key}">${esc(e.label)}<sup>${e.count}</sup></a></span>`;
    }).join(' ')}</p>`; };
  const PLUS = '<svg class="pm" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v14M3 10h14" fill="none" stroke="currentColor" stroke-width="1.25"/></svg>';

  const pic = (k, which, cls) => {
    const p = P[k], src = which === 'big' ? (p.big || p.small) : which === 'big2' ? (p.big2 || p.big || p.small) : p.small;
    return `<figure class="pl ${cls || ''}" data-key="study/${k}" style="--ar:${src.w}/${src.h}; --r:${(src.w / src.h).toFixed(4)}; --nw:${src.w}px">
      <span class="im"><img src="${esc(src.src)}" width="${src.w}" height="${src.h}" alt="" loading="lazy" decoding="async"></span></figure>`;
  };
  const cap = (k) => { const s = T.studies[k]; return `<figcaption class="cap"><span class="t">${esc(label(k))}</span><span class="g">${esc(s.kind)}</span><span class="y">${s.year}</span></figcaption>`; };
  const pair = (ks) => `<div class="prow">${ks.map((k) => pic(k, 'small', 'grow').replace('</figure>', cap(k) + '</figure>')).join('')}</div>`;
  const full = (k, which) => pic(k, which || 'big', 'full grow par').replace('</figure>', cap(k) + '</figure>');
  const thumb = (k) => { const p = P[k].small; return `<i class="th" data-key="study/${k}"><img src="${esc(p.src)}" alt="" loading="lazy"></i>`; };
  const row = (k, i) => { const s = T.studies[k];
    return `<li class="row" data-key="study/${k}"><b class="n">${pad2(i + 1)}</b><span class="t">${esc(label(k))}</span><span class="k">${esc(s.kind)}</span><span class="y">${s.year}</span></li>`; };
  const run = (list, cls) => `<p class="run ${cls || ''}">${list.map((e) => `<a class="e" data-key="${e.key}">${esc(e.label)}<sup>${e.count}</sup></a>`).join('<span class="sep">, </span>')}</p>`;

  // a chapter: the row (a button) and the panel it unfolds
  const chap = (no, name, count, inner, opt) => { const o = opt || {};
    return `<section class="chap${o.open ? ' open' : ''}" id="c-${no}" data-no="${no}" data-count="${count}">
      <button type="button" class="crow" aria-expanded="${o.open ? 'true' : 'false'}" aria-controls="p-${no}">
        <b class="n">${no}</b>
        <span class="nm"${o.key ? ` data-key="${o.key}"` : ''}>${esc(name)}</span>
        <span class="ct"><span class="cn">${count}</span></span>
        ${o.sentence ? `<span class="sn">${esc(o.sentence)}</span>` : ''}
        <span class="pmw">${PLUS}</span>
      </button>
      <div class="cpanel" id="p-${no}"><div class="cin"${o.open ? '' : ' inert'}>${inner}</div></div>
    </section>`; };

  // the four cross-reference words carry a lead's picture and open their chapters
  const XW = { discipline: ['ivy-park', 'c-02'], capability: ['arc', 'c-09'], figure: ['sally-os', 'c-08'], tool: ['dsc', 'c-10'] };
  const grey = esc(T.statement.grey).replace(/\b(discipline|capability|figure|tool)\b/g, (w) =>
    `<span class="xw">${thumb(XW[w][0])}<button class="x" type="button" data-go="${XW[w][1]}">${w}</button></span>`);

  let h = '';
  const c0 = T.featuredStudies[0].k;
  h += `<section class="open" id="s-00">
    ${TOP_PIC ? `${pic(c0, 'big2', 'full par cvr')}
    <p class="credit"><a data-key="study/${c0}"><span class="t">${esc(label(c0))}</span> <span class="g">${esc(T.studies[c0].kind)}</span></a><span class="y">${T.studies[c0].year}</span></p>` : ''}
    <h1 class="name">${esc(T.mark)}</h1>
    <p class="by">${T.byline.map((b, i) => `<span class="b${i}">${esc(b)}</span>`).join('')}</p>
    <p class="say"><span class="ink">${esc(T.statement.ink)}</span> <span class="g">${grey}</span></p></section>`;

  // 01 Selected work, open: a full-bleed lead, two pairs, a full-bleed close
  const feats = T.featuredStudies.map((f) => ({ k: f.k, text: f.text, line: line(LINE_OF[f.line]) }));
  const fstat = (f, big) => { const s = T.studies[f.k];
    return `<div class="fs${big ? ' big' : ''}"><span class="fk">${esc(f.line.label)}</span>
      <p class="say"><a class="ink" data-key="study/${f.k}">${esc(label(f.k))}.</a> <span class="g">${esc(f.text)}</span></p>
      <span class="kind">${esc(s.kind)} <span class="y">${s.year}</span></span></div>`; };
  const ratio = (k, which) => { const p = P[k], src = which === 'big' ? (p.big || p.small) : p.small; return (src.w / src.h).toFixed(4); };
  const art = (f, which, cls, big) => `<article class="ft" style="--r:${ratio(f.k, which)}">${pic(f.k, which, cls)}${fstat(f, big)}</article>`;
  const F = feats;
  // Selected work as a sheet (8 Nov 2026, his "can we make it images only and
  // fill that section edge to edge? ... a grid/sheet of images ... maybe the
  // rows scroll over each other...something simple but fun?"): the six
  // pictures, no words, edge to edge across the half in four rows (one, two,
  // one, two). Each row sticks under the running head and the next slides up
  // over it, a step lower so the edges stack; inside its row each picture
  // drifts a little against the scroll. ?sel=words brings back the features.
  // the widest file each study has, so a picture is never shown past its pixels;
  // a row of one takes its picture's own shape
  const bestOf = (k) => [P[k].big, P[k].big2, P[k].small].filter(Boolean).sort((x, y) => y.w - x.w)[0];
  const sheetPic = (k) => { const src = bestOf(k);
    return `<figure class="sh-p" data-key="study/${k}"><img src="${esc(src.src)}" alt="" loading="lazy" decoding="async"></figure>`; };
  const ROWS = [[F[1].k], [F[0].k, F[2].k], [F[3].k], [F[4].k, F[5].k]];
  const sheet = `<div class="sheet">${ROWS.map((r, i) => { const one = bestOf(r[0]);
    return `<div class="sh-row${r.length > 1 ? ' two' : ''}" style="--i:${i}${r.length > 1 ? '' : `;--ar:${one.w}/${one.h}`}">${r.map(sheetPic).join('')}</div>`; }).join('')}</div>`;
  if (Q.get('sel') === 'words') {
  h += chap('01', 'Selected work', F.length, `<div class="grid">
        ${art(F[1], 'big', 'full grow par', true)}
        <div class="prow two">${art(F[0], 'small', 'grow')}${art(F[2], 'small', 'grow')}</div>
        <div class="prow two">${art(F[3], 'small', 'grow')}${art(F[4], 'small', 'grow')}</div>
        ${art(F[5], 'big', 'full grow par', true)}</div>`, { open: true });
  } else h += chap('01', 'Selected work', F.length, sheet, { open: true });

  // 02 to 07: each discipline, its sentence on the row, its lead's second sentence inside
  const PLATES = {
    'line/digital': [['nordstrom-beauty', 'jeffrey-ecommerce']],
    'line/app': [['dsc', 'sizzle']],
    'line/systems': [['nordstrom-framework', 'sally-design-system']],
    'line/creative': [['hill-country-oak', 'big'], ['amber-shockey-co', 'you-by-sally']],
    'line/branding': [['black-white-type', 'j-christianson'], ['capitan-boot-co', 'big']],
    'line/interiors': [['chalet', 'big'], ['fairview-sitting', 'hill-country-living']],
  };
  // "mix things up a bit": each discipline opens into a different treatment
  // from the day's other options. Digital: Roster's big one-per-line names.
  // Apps: Bleeds' full plate on the lead's own colour. Systems: Rows' numbered
  // rows with connector tags. Campaigns: Bands' black field with a Duet run.
  // Branding: Filter's picture grid. Interiors: a Duet run over a pair.
  const MODE = { 'line/digital': 'roster', 'line/app': 'bleed', 'line/systems': 'tags', 'line/creative': 'band', 'line/branding': 'grid', 'line/interiors': 'duet' };
  const linesOf = (k) => T.lines.filter((l) => l.studies.includes(k)).map((l) => l.label);
  const tags = (k) => `<span class="tags">${linesOf(k).map((t, i) => `<span class="tg${i ? '' : ' box'}">${esc(t)}</span>`).join('<i class="tl"></i>')}</span>`;
  const inside = (l) => {
    const mode = MODE[l.key], ks = l.studies, lead = T.studies[l.lead];
    const plates = (PLATES[l.key] || []).map((r) => r[1] === 'big' ? full(r[0]) : pair(r)).join('');
    const say = `<p class="say lead"><span class="g">${thumb(l.lead)}${esc(lead.rest || lead.fact)}</span></p>`;
    if (mode === 'roster') return say + `<ol class="roster">${ks.map((k) => { const s = T.studies[k];
      return `<li><a class="rn" data-key="study/${k}">${esc(label(k))}<sup>${s.year}</sup></a><span class="rk">${esc(s.kind)}</span></li>`; }).join('')}</ol><div class="plates">${plates}</div>`;
    if (mode === 'bleed') { const p = P[l.lead], src = p.big2 || p.big || p.small;
      return `<div class="bleed" style="--fill:${lead.fill || '#222'}"><figure class="bl-p" data-key="study/${l.lead}"><img src="${esc(src.src)}" alt="" loading="lazy"></figure>
        <ol class="bl-list">${ks.map((k) => `<li><a data-key="study/${k}">${esc(label(k))}</a><span>${esc(T.studies[k].kind)} ${T.studies[k].year}</span></li>`).join('')}</ol></div>` + say; }
    if (mode === 'tags') return say + `<ol class="trows">${ks.map((k, i) => { const s = T.studies[k];
      return `<li><b class="n">${pad2(i + 1)}</b><div><a class="tn" data-key="study/${k}">${esc(label(k))}</a><span class="tk">${esc(s.kind)} <span>${s.year}</span></span>${tags(k)}</div><svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.25"/></svg></li>`; }).join('')}</ol><div class="plates">${plates}</div>`;
    if (mode === 'band') return say + `<div class="dband">${pic(l.lead, 'big', 'db-p')}${drun(ks.map((k) => ({ key: 'study/' + k, label: label(k), count: T.studies[k].year })), SEQ.camp, 'd-camp')}</div>`;
    if (mode === 'grid') return say + `<div class="pgrid">${ks.map((k) => { const s = T.studies[k];
      return `<figure class="gt">${pic(k, 'small', 'g-p')}<a class="gn" data-key="study/${k}">${esc(label(k))}</a><span class="gk">${esc(s.kind)} ${s.year}</span></figure>`; }).join('')}</div>`;
    return say + drun(ks.map((k) => ({ key: 'study/' + k, label: label(k), count: T.studies[k].year })), SEQ.inter, 'd-inter') + `<div class="plates">${plates}</div>`;
  };
  T.lines.forEach((l, i) => {
    h += chap(pad2(i + 2), l.label, l.count, inside(l), { key: l.key, sentence: l.sentence });
  });

  // 08 Figures: the black band, then the run
  h += chap('08', 'Figures', T.figures.length, `<div class="band">${T.figureLeads.map((f) =>
    `<div class="fm" data-key="${f.key}"><div class="fn">${esc(f.label)}</div><p class="fs">${esc(f.text)}</p></div>`).join('')}</div>${drun(T.figures, SEQ.figs, 'd-figs')}`);
  // 09 Capabilities, 10 Tools: cards then runs
  const cb = Object.fromEntries(T.capabilities.map((e) => [e.key, e])), tb = Object.fromEntries(T.tools.map((e) => [e.key, e]));
  h += chap('09', 'Capabilities', T.capabilities.length, `<div class="cards">${T.capabilityLeads.cards.map((c) =>
    `<div class="card" data-key="${c.key}"><h3>${esc(c.label)}<sup>${cb[c.key].count}</sup></h3><p>${esc(c.text)}</p></div>`).join('')}</div>${Q.get('cap') === 'duet' ? drun(T.capabilities, SEQ.caps, 'd-caps') : cloud(T.capabilities, 'c-caps', 4)}`);
  h += chap('10', 'Tools', T.tools.length, `<div class="cards one">${T.toolLeads.cards.map((c) =>
    `<div class="card" data-key="${c.key}"><h3>${esc(c.label)}<sup>${tb[c.key].count}</sup></h3><p>${esc(c.text)}</p></div>`).join('')}</div>${drun(T.tools, SEQ.tools, 'd-tools')}`);
  // 11 About, 12 Years, 13 Worked With
  h += chap('11', 'About', T.about.length, `<div class="stanzas">${T.about.map((a, i) =>
    `<div><a class="e ${tr(SEQ.about, i)}" data-key="${a.key}">${esc(a.label)}<sup>${a.count}</sup></a><p>${esc(a.lede)}</p></div>`).join('')}</div>`);
  h += chap('12', 'Years', T.years.length, drun(T.years, SEQ.years, 'd-years'));
  const cg = T.groups.find((g) => g.id === 'credits');
  h += chap('13', 'Worked With', T.credits.length, `<p class="full-name">${esc(cg.name)}</p>${drun(T.credits, SEQ.cred, 'd-cred')}`);

  // the running head: the mark, the chapter numbers, All and Close
  const SECS = [['01', 'Selected work'], ...T.lines.map((l, i) => [pad2(i + 2), l.label]), ['08', 'Figures'], ['09', 'Capabilities'], ['10', 'Tools'], ['11', 'About'], ['12', 'Years'], ['13', 'Worked With']];
  h = `<div class="bar"><div class="bar-in"><span class="bm">${esc(T.mark)}</span><nav class="chs">${SECS.map(([no, nm]) =>
    `<button type="button" class="ch" data-go="c-${no}"><b>${no}</b><i>${esc(nm)}</i></button>`).join('')}</nav>
    <span class="all"><button type="button" data-all="open">All</button><button type="button" data-all="close">Close</button></span></div></div>` + h;
  toc.innerHTML = h;

  // one size for all thirteen names: the longest fills the measure beside its count
  const name = toc.querySelector('.name'), nms = [...toc.querySelectorAll('.crow .nm')];
  const m = () => parseFloat(getComputedStyle(toc).getPropertyValue('--m'));
  const fitName = () => {
    name.style.fontSize = '100px';
    name.style.fontSize = Math.floor(100 * (toc.clientWidth - 2 * m()) / name.getBoundingClientRect().width * 0.995) + 'px';
  };
  const fitChaps = () => {
    toc.style.setProperty('--cw', '100px');
    const avail = toc.clientWidth - 2 * m() - 190;
    const widest = Math.max(...nms.map((n) => n.getBoundingClientRect().width));
    toc.style.setProperty('--cw', Math.floor(100 * avail / widest) + 'px');
  };
  const fitFigs = () => toc.querySelectorAll('.band .fm').forEach((fm) => {
    const fn = fm.querySelector('.fn'), max = +getComputedStyle(fm).getPropertyValue('--fmax');
    fm.style.setProperty('--fz', max + 'px');
    // the text's own width (a block's scrollWidth is its box, not its overflow)
    const rg = document.createRange(); rg.selectNodeContents(fn);
    const w = rg.getBoundingClientRect().width, cell = fm.clientWidth;
    if (cell && w > cell) fm.style.setProperty('--fz', Math.floor(max * cell / w) + 'px');
  });
  const fit = () => { fitName(); fitChaps(); fitFigs(); if (window.STAGE && STAGE.redraw) STAGE.redraw(); };
  fit();
  if (document.fonts) { document.fonts.ready.then(fit); document.fonts.load('400 100px "Bodoni Moda"').then(fit); }
  addEventListener('resize', fit);

  // the fold: a chapter opens on grid rows; once a close has run its inside
  // is display: none and inert, so a tucked entry is no hover target
  const chaps = [...toc.querySelectorAll('.chap')];
  const setOpen = (c, open) => {
    const cin = c.querySelector('.cin'), row = c.querySelector('.crow');
    if (open === c.classList.contains('open')) return;
    if (open) {
      cin.classList.remove('tucked'); cin.removeAttribute('inert'); void cin.offsetHeight;
      c.classList.add('open'); row.setAttribute('aria-expanded', 'true');
      fitFigs();
    } else {
      c.classList.remove('open'); row.setAttribute('aria-expanded', 'false'); cin.setAttribute('inert', '');
      const tuck = () => { if (!c.classList.contains('open')) cin.classList.add('tucked'); if (window.STAGE && STAGE.redraw) STAGE.redraw(); };
      if (reduced) tuck(); else c.querySelector('.cpanel').addEventListener('transitionend', tuck, { once: true });
    }
    if (window.STAGE && STAGE.redraw) setTimeout(STAGE.redraw, 60);
  };
  chaps.forEach((c) => { if (!c.classList.contains('open')) c.querySelector('.cin').classList.add('tucked'); });
  chaps.forEach((c) => c.querySelector('.crow').addEventListener('click', (ev) => {
    if (ev.target.closest('.nm[data-key]') && ev.detail > 1) return;
    setOpen(c, !c.classList.contains('open'));
  }));
  const go = (id, open) => { const c = document.getElementById(id); if (!c) return;
    if (open) setOpen(c, true);
    toc.scrollTo({ top: c.offsetTop - 44, behavior: reduced ? 'auto' : 'smooth' }); };
  toc.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go, true)));
  toc.querySelectorAll('[data-all]').forEach((b) => b.addEventListener('click', () => chaps.forEach((c) => setOpen(c, b.dataset.all === 'open'))));
  toc.querySelectorAll('.cpanel').forEach((p) => p.addEventListener('transitionend', () => { if (window.STAGE && STAGE.redraw) STAGE.redraw(); }));

  XR.init({ root: toc, wires: false, dimDefault: false });
  // ?wires=off: the right side still answers, no hairlines drawn
  STAGE.init({ toc, cover: document.querySelector('.cover'), node: 'head', wires: Q.get('wires') !== 'off' });
  toc.addEventListener('xr:show', (ev) => { const k = ev.detail.key; if (!k.startsWith('study/')) return;
    const s = document.querySelector('.cover .stg-s'); if (s && !s.textContent.trim()) s.textContent = T.studies[k.slice(6)].fact; });

  // the readout: a closed chapter's numeral becomes the count of its entries that light
  if (HOVER_OLD) toc.addEventListener('xr:show', () => chaps.forEach((c) => {
    const cn = c.querySelector('.cn');
    const lit = new Set([...c.querySelectorAll('.cin [data-key]')].filter((e) => e.classList.contains('xr-hit') || e.classList.contains('xr-self')).map((e) => e.dataset.key));
    const self = c.querySelector('.crow .nm.xr-self, .crow .nm.xr-hit');
    c.classList.toggle('lit', lit.size > 0 || !!self);
    cn.textContent = c.classList.contains('open') ? c.dataset.count : String(lit.size);
  }));
  if (HOVER_OLD) toc.addEventListener('xr:clear', () => chaps.forEach((c) => { c.classList.remove('lit'); c.querySelector('.cn').textContent = c.dataset.count; }));

  // the running head appears once the name has gone, and lights the chapter you are in
  const chs = [...toc.querySelectorAll('.ch')];
  let cur = '';
  const light = () => {
    const top = toc.scrollTop + 120; let on = '';
    chaps.forEach((c) => { if (c.offsetTop <= top) on = c.id; });
    if (on === cur) return; cur = on;
    chs.forEach((x) => x.classList.toggle('on', x.dataset.go === on));
  };
  const past = () => { toc.classList.toggle('past', toc.scrollTop > name.offsetTop + name.offsetHeight - 40); };
  toc.addEventListener('scroll', () => { past(); light(); }, { passive: true });
  past(); light();
})();
