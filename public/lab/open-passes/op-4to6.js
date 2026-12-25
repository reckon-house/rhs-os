/* passes four to six: Instrument, Drawn to scale, Straight answers (see op.js) */
(function () {
  const { P, T, esc, S, E, YR, span, name, en, st, img, line, first, FIG, TOOLS, CAPS, CLIENTS, ABOUT, cnt } = OP;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lineOf = (k) => T.lines.filter((l) => l.studies.includes(k));

  /* a word in lit dots on a canvas, drawn by the site's own boards */
  const board = (cv, word, rows = 30) => { const D = window.LOOKS && LOOKS.dotkit; if (!D) return; const b = getComputedStyle(cv.parentNode), w = cv.parentNode.clientWidth - parseFloat(b.paddingLeft) - parseFloat(b.paddingRight), cols = Math.floor(w / 4.5), p = w / cols, cs = getComputedStyle(cv);
    D.ready(() => { if (!cv.isConnected) return; const c = D.cells(word, cols, rows, { fit: true, fs: rows * 0.92 }); D.paint(cv, cols, rows, p, c.on, cs.getPropertyValue('--lit').trim() || '#efe9dc', cs.getPropertyValue('--off').trim() || 'rgba(255,255,255,.1)'); }); };

  /* ── 4 Instrument: one thing at a time, with a control ── */
  // the control: a range input under the drawing (so it drags, clicks and takes arrow keys), and what it does
  const range = (n, label, v = 0) => `<input class="d-in" type="range" min="0" max="${n - 1}" step="1" value="${v}" aria-label="${esc(label)}">`;
  const drive = (r, t, n, show, { at = 0, ms = 3200, keys } = {}) => {
    const inp = r.querySelector('.d-in'), ks = keys ? [...r.querySelectorAll(keys)] : []; let i = -1, held = false;
    const go = (x) => { x = (x + n) % n; if (x === i) return; i = x; if (inp) { inp.value = i; r.style.setProperty('--at', n > 1 ? i / (n - 1) : 0); } ks.forEach((k, j) => k.setAttribute('aria-pressed', String(j === i))); show(i); };
    const take = () => { held = true; };
    if (inp) { inp.addEventListener('input', () => { take(); go(+inp.value); }); inp.addEventListener('pointerdown', take); inp.addEventListener('keydown', take); }
    ks.forEach((k, j) => { k.addEventListener('click', (e) => { e.stopPropagation(); take(); go(j); }); k.addEventListener('pointerenter', take); });
    r.querySelectorAll('[data-by]').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); take(); go(i + +b.dataset.by); }));
    r.addEventListener('pointerenter', () => { r._over = true; }); r.addEventListener('pointerleave', () => { r._over = false; });
    go(at); if (!still) OP.timer(t, () => { if (!held && !r._over) go(i + 1); }, ms); // it turns itself until someone takes it
    return go;
  };
  const pic = (r, k) => { const b = r.querySelector('.d-scr'); const n = new Image(); n.alt = ''; n.src = S(k).pic2 || S(k).pic; const old = [...b.children]; const put = () => { if (b._k !== k) return; b.appendChild(n); if (!still) n.animate({ opacity: [0, 1] }, 260); setTimeout(() => old.forEach((o) => o.remove()), 280); }; b._k = k; if (n.complete) put(); else n.onload = put; };
  const key = (l, x = '') => `<button type="button" class="d-key" aria-pressed="false">${x}<span>${esc(l)}</span></button>`;
  const shown = (l) => l.map(([s]) => s);
  P[4] = {
    work: () => `<div class="d-scr wide rw"></div><div class="d-read rw"><div class="d-t"></div><span class="op-n d-y"></span></div>
      <div class="d-dial rw"><div class="d-tk">${YR.map((s, i) => `<i${!i || YR[i - 1].year !== s.year ? ` data-y="’${String(s.year).slice(2)}"` : ''}></i>`).join('')}</div><b class="d-ptr"></b>${range(YR.length, 'Project', 12)}</div>`,
    lines: () => `<div class="d-tri rw"></div><div class="d-read rw"><div class="d-t"></div><span class="op-n d-y"></span></div><div class="d-keys k6 rw">${T.lines.map((e) => key(e.label)).join('')}</div>`,
    figures: () => `<div class="d-bd rw" aria-hidden="true"><canvas></canvas></div><div class="d-knob-row rw"><div class="d-knob"><div class="d-ring">${FIG.map((f, i) => `<i style="--i:${i}"></i>`).join('')}</div><div class="d-cap"><i></i></div>${range(FIG.length, 'Figure')}</div><div class="d-t"></div>
      <div class="d-pn"><button type="button" class="d-key" data-by="-1" aria-label="Previous"><span>Back</span></button><button type="button" class="d-key" data-by="1" aria-label="Next"><span>Next</span></button></div></div>`,
    capabilities: () => `<div class="d-mix rw"><div class="d-scr"></div><div class="d-t"></div><div class="d-pn"><button type="button" class="d-key" data-by="-1"><span>Back</span></button><button type="button" class="d-key" data-by="1"><span>Next</span></button></div></div>
      <div class="d-fad rw">${CAPS.map(([n, l]) => `<div class="d-f"><div class="d-tr">${[0, 1, 2, 3, 4, 5].map(() => '<i></i>').join('')}<b></b></div><h4><em></em>${n}</h4><div class="d-sk"></div></div>`).join('')}</div>`,
    tools: () => { const all = TOOLS.flatMap(([n, l]) => l); return `<div class="d-read o-top rw"><div class="d-t"></div><div class="b-strip"></div></div><div class="d-pad rw">${all.map((e) => `<button type="button" class="d-key" aria-pressed="false" data-k="${e.key}"><span>${esc(e.label.replace('Adobe ', '').replace('Fuji X-T30, 35mm prime', 'Fuji X-T30').replace('Model Context Protocol', 'MCP'))}</span></button>`).join('')}<button type="button" class="d-key go" data-by="1"><span>Next</span></button></div>`; },
    credits: () => `<div class="d-drum rw"><div class="d-win"><div class="d-rl">${T.credits.map((e) => `<button type="button" class="d-nm" aria-pressed="false">${esc(e.label)}</button>`).join('')}</div></div><div class="d-side"><div class="d-scr"></div><div class="d-t"></div></div></div>`,
    about: () => `<div class="d-ab rw"><div class="d-t"></div></div><div class="d-sw rw"><div class="d-slot"><b></b></div><div class="d-stops">${T.about.map((e) => `<button type="button" class="d-st" aria-pressed="false">${esc(e.label)}</button>`).join('')}</div>${range(T.about.length, 'About')}</div>`,
    live: {
      work: (r, t) => drive(r, t, YR.length, (i) => { const s = YR[i]; pic(r, s.k); r.querySelector('.d-t').innerHTML = `${st(s.k, 'op-d')}<p>${esc(s.fact)}</p>`; r.querySelector('.d-y').textContent = s.year; r.querySelectorAll('.d-tk i').forEach((x, j) => x.classList.toggle('on', j === i)); }, { at: YR.findIndex((s) => s.k === 'robert-rodriguez') }),
      lines: (r, t) => drive(r, t, 6, (i) => { const e = T.lines[i]; r.querySelector('.d-tri').innerHTML = [e.lead, ...e.studies.filter((k) => k !== e.lead)].slice(0, 3).map((k) => st(k, '', img(k, '', 1))).join(''); r.querySelector('.d-t').innerHTML = `${en(e.key, 'op-d', esc(e.label))}<p>${esc(e.sentence)}</p>`; r.querySelector('.d-y').textContent = cnt(e.count); }, { keys: '.d-keys .d-key', ms: 3800 }),
      figures: (r, t) => drive(r, t, FIG.length, (i) => { const f = FIG[i]; board(r.querySelector('canvas'), f.v.replace('Under 8 hours', '8 hours').replace(' minutes', ' min')); r.querySelector('.d-t').innerHTML = `${en(f.key, 'op-l', esc(f.who || 'Reckon House'))}<p>${esc(line(f.key) || f.say)}</p>`; r.querySelectorAll('.d-ring i').forEach((x, j) => x.classList.toggle('on', j === i)); }, { ms: 4200 }),
      capabilities: (r, t) => { const L = ['sally-os', 'arc', 'ivy-park', 'robert-rodriguez', 'hill-country-kitchen', 'dsc', 'nordstrom-personalization', 'jeffrey-ecommerce', 'capitan-boot-co', 'chalet', 'nordstrom-framework', 'neiman-marcus'], most = Math.max(...L.flatMap((k) => CAPS.map(([, l]) => l.filter((e) => e.studies.includes(k)).length)));
        drive(r, t, L.length, (i) => { const k = L[i]; pic(r, k); r.querySelector('.d-mix .d-t').innerHTML = `${st(k, 'op-d')}<p>${esc(S(k).kind)}, ${S(k).year}</p>`; r.querySelectorAll('.d-f').forEach((f, j) => { const l = CAPS[j][1].filter((e) => e.studies.includes(k)); f.style.setProperty('--v', (5 * l.length) / most); f.querySelector('h4 em').textContent = l.length; f.classList.toggle('on', l.length > 0); f.querySelector('.d-sk').innerHTML = l.map((e) => en(e.key)).join(''); }); }, { ms: 3800 }); },
      tools: (r, t) => { const ks = [...r.querySelectorAll('.d-pad .d-key:not(.go)')]; const s = ks.findIndex((k) => k.dataset.k === 'tool/claude-code');
        drive(r, t, ks.length, (i) => { const e = E(ks[i].dataset.k); r.querySelector('.d-t').innerHTML = `${en(e.key, 'op-d')}<p>${esc(first(line(e.key)) || cnt(e.count))}</p>`; r.querySelector('.b-strip').innerHTML = e.studies.slice(0, 5).map((k) => st(k, '', img(k))).join(''); }, { keys: '.d-pad .d-key:not(.go)', at: s, ms: 4200 }); },
      credits: (r, t) => drive(r, t, T.credits.length, (i) => { const e = T.credits[i], b = r.querySelectorAll('.d-nm')[i], rl = r.querySelector('.d-rl'); pic(r, e.studies[0]); rl.style.setProperty('--y', -(b.offsetTop + b.offsetHeight / 2) + 'px'); r.querySelectorAll('.d-nm').forEach((x, j) => { x.style.opacity = j === i ? 1 : Math.max(0.16, 0.5 - Math.abs(j - i) * 0.09); }); r.querySelector('.d-t').innerHTML = e.studies.map((k) => st(k, 'op-b')).join('') + `<p>${span(e.studies)}</p>`; }, { keys: '.d-nm', at: 2 }),
      about: (r, t) => drive(r, t, T.about.length, (i) => { const e = T.about[i], id = e.key.slice(6); r.querySelector('.d-t').innerHTML = `${en(e.key, 'd-huge', esc(e.lede))}${(ABOUT[id] || ['A page of the news I’ve picked, each with a short note on why.']).slice(0, 2).map((p) => `<p>${esc(p)}</p>`).join('')}`; }, { keys: '.d-st', ms: 6000 }),
    },
  };

  /* ── 5 Drawn to scale ─────────────────────────────────── */
  const Y0 = 2008, Y1 = 2026, YS = Array.from({ length: Y1 - Y0 + 1 }, (_, i) => Y0 + i);
  const axis = (every = 1) => `<div class="e-ax">${YS.map((y, i) => `<span>${i % every ? '' : '’' + String(y).slice(2)}</span>`).join('')}</div>`;
  const multi = YR.filter((s) => s.tags.length > 1).length;
  const bar = (w, l, v, cls = '') => `<div class="e-b ${cls}"><i style="width:${w}%"></i><span><b>${v}</b> ${l}</span></div>`;
  const spread = CAPS.flatMap(([, l]) => l).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  const crProj = [...new Set([...T.credits].sort((a, b) => b.count - a.count).flatMap((c) => c.studies))];
  const crName = [...T.credits].sort((a, b) => b.count - a.count || crProj.indexOf(a.studies[0]) - crProj.indexOf(b.studies[0]));
  P[5] = {
    work: () => `<div class="e-wk rw"><div class="e-pv"><div class="b-pic"></div><p class="b-say"></p></div><div class="e-cols">${YS.map((y) => `<div>${T.work.filter((w) => S(w.k).year === y).map((w) => st(w.k, 'e-t', img(w.k), ` tabindex="0" data-w="${w.k}"`)).join('')}</div>`).join('')}</div>${axis()}</div>`,
    lines: () => `<p class="op-lead rw"><b>${multi} of the ${YR.length} projects</b> <span>are more than one kind of work. Each column is a project, oldest on the left.</span></p><div class="e-mx rw"><div class="e-mr">${T.lines.map((l) => en(l.key, 'op-b', esc(l.label))).join('')}</div>
      <div class="e-mc">${YR.map((s) => { const on = T.lines.map((l) => l.studies.includes(s.k)), a = on.indexOf(true), b = on.lastIndexOf(true); return `<div class="e-c" tabindex="0" data-w="${s.k}" style="--a:${a};--b:${b}">${on.map((x, i) => (x ? en(T.lines[i].key, 'on', '') : '<i></i>')).join('')}</div>`; }).join('')}</div></div><div class="e-cap rw"><div class="b-pic"></div><p class="b-say"></p></div>`,
    figures: () => `<div class="e-fg"><div class="rw w2"><h4>${en('fig/8-hours', '', 'Cataloging a home of 1,168 items')}</h4>${bar(66.7, 'hours by hand, up to 192', '128', 'dim range')}${bar(4.2, 'hours with A.R.C.', 'Under 8')}</div>
      <div class="rw w2"><h4>${en('fig/three-minutes', '', 'An executive deck at Sally Beauty')}</h4>${bar(100, 'of a designer’s time', 'Half a day', 'dim')}${bar(1.25, 'now', '3 minutes')}</div>
      <div class="rw"><h4>${en('fig/95', '', 'Ivy Park, sold within days')}</h4><div class="e-100">${Array.from({ length: 100 }, (_, i) => `<i${i < 95 ? ' class="on"' : ''}></i>`).join('')}</div><p><b>95</b> of every 100</p></div>
      <div class="rw"><h4>Concept to live, in days</h4><div class="e-70">${Array.from({ length: 70 }, (_, i) => `<i class="${i < 1 ? 'a' : i < 42 ? 'b' : 'c'}"></i>`).join('')}</div><p>${st('sizzle', 'k a', '<b>1</b> Faux Reel')} ${st('ivy-park', 'k b', '<b>42</b> Ivy Park')} ${st('arc', 'k c', '<b>70</b> A.R.C.')}</p></div>
      <div class="rw w2"><h4>${en('fig/35', '', 'From an idea to a live page at Nordstrom')}</h4>${bar(100, 'the old templates', 'Before', 'dim')}${bar(65, 'less time on the new ones', '35%')}</div></div>`,
    capabilities: () => `<p class="op-lead rw"><b>The bigger the word,</b> <span>the more projects it’s in. ${esc(spread[0].label)} is in ${spread[0].count} of ${YR.length}.</span></p><p class="e-cl rw">${spread.map((e) => en(e.key, '', esc(e.label), ` style="font-size:${(13 + (e.count - 1) * 2.35).toFixed(1)}px"`)).join(' ')}</p>`,
    tools: () => { const l = TOOLS.flatMap(([, x]) => x).map((e) => ({ e, ys: [...new Set(e.studies.map((k) => S(k).year))].sort() })).sort((a, b) => a.ys[0] - b.ys[0] || b.ys[b.ys.length - 1] - a.ys[a.ys.length - 1] || b.ys.length - a.ys.length);
      const at = (y) => ((y - Y0 + 0.5) / YS.length) * 100; return `<div class="e-tl rw"><span></span>${axis(2)}</div>${l.map(({ e, ys }) => `<div class="e-tl rw">${en(e.key)}<div class="e-ln"><b style="left:${at(ys[0])}%;right:${100 - at(ys[ys.length - 1])}%"></b>${ys.map((y) => `<i style="left:${at(y)}%"></i>`).join('')}</div></div>`).join('')}`; },
    credits: () => `<div class="e-cr rw"><div class="e-l">${crName.map((e) => en(e.key, 'op-b', esc(e.label), ` data-n="${e.key}"`)).join('')}</div><svg aria-hidden="true"></svg><div class="e-r">${crProj.map((k) => st(k, '', `${img(k)}<span>${esc(name(k))}</span>`, ` data-s="${k}"`)).join('')}</div></div>`,
    about: () => `<div class="e-ab"><div class="rw"><div class="e-pp">${'<i></i>'.repeat(6)}</div><p><b>6 people.</b> The startup where I had my first job. I ran the marketing and wrote the front end for a custom CMS.</p></div>
      <div class="rw"><div class="e-pp">${'<i></i>'.repeat(27)}</div><p><b>27 people.</b> The team I directed at Nordstrom, across site, email and apps.</p></div>
      <div class="rw"><div class="e-2k"></div><p><b>2,000 stores.</b> The retailer that runs its marketing on the platform I made.</p></div></div>
      <div class="e-ak rw">${T.about.map((e) => `${en(e.key, 'op-b')}`).join('')}</div>`,
    live: {
      work: OP.follow('.e-t', (r, x) => { const k = x.dataset.w; OP.swap(r, k); r.querySelector('.b-say').innerHTML = `<b>${esc(name(k))}, ${S(k).year}.</b> ${esc(S(k).fact)}`; }),
      lines: OP.follow('.e-c', (r, x) => { const k = x.dataset.w; OP.swap(r, k); r.querySelector('.b-say').innerHTML = `${st(k, 'op-b', esc(name(k)) + ', ' + S(k).year)}<br>${esc(lineOf(k).map((l) => l.label).join(', '))}`; }),
      credits: (r) => { const box = r.querySelector('.e-cr'), svg = r.querySelector('svg'), b = svg.getBoundingClientRect(), W = b.width, H = box.clientHeight; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); const mid = (e) => { const q = e.getBoundingClientRect(); return q.top + q.height / 2 - b.top; };
        svg.innerHTML = T.credits.flatMap((c) => c.studies.map((k) => { const y0 = mid(r.querySelector(`[data-n="${c.key}"]`)), y1 = mid(r.querySelector(`[data-s="${k}"]`)); return `<path data-c="${c.key}" data-p="${k}" d="M2 ${y0}C${W * 0.5} ${y0} ${W * 0.5} ${y1} ${W - 2} ${y1}"/>`; })).join('');
        const lit = (e) => { const n = e && e.closest('[data-n], [data-s]'); r.classList.toggle('lit', !!n); if (!n) return; const c = n.dataset.n, p = n.dataset.s; const ps = [...svg.children].filter((x) => { const on = c ? x.dataset.c === c : x.dataset.p === p; x.classList.toggle('on', on); return on; });
          r.querySelectorAll('[data-n]').forEach((x) => x.classList.toggle('on', ps.some((q) => q.dataset.c === x.dataset.n))); r.querySelectorAll('[data-s]').forEach((x) => x.classList.toggle('on', ps.some((q) => q.dataset.p === x.dataset.s))); };
        box.addEventListener('pointerover', (e) => lit(e.target)); box.addEventListener('pointerleave', () => lit(null)); },
    },
  };

  /* ── 6 Straight answers ───────────────────────────────── */
  const q = (s) => `<h3 class="f-q rw">${s}</h3>`;
  const ROUTES = [['For AI and software', ['sally-os', 'dsc', 'arc']], ['For a store or a launch', ['ivy-park', 'nordstrom-personalization', 'robert-rodriguez']], ['For a brand', ['capitan-boot-co', 'j-christianson', 'amber-shockey-co']], ['For a home', ['hill-country-kitchen', 'chalet', 'fairview-sitting']]];
  const HIRE = { digital: 'ivy-park', app: 'arc', systems: 'sally-os', creative: 'robert-rodriguez', branding: 'capitan-boot-co', interiors: 'hill-country-kitchen' };
  const lastY = (e) => Math.max(...e.studies.map((k) => S(k).year));
  const PICK = ['sally-os', 'arc', 'ivy-park', 'robert-rodriguez', 'hill-country-kitchen', 'dsc', 'nordstrom-personalization', 'capitan-boot-co'];
  P[6] = {
    work: () => q('What should I look at first?') + ROUTES.map(([h, ks]) => `<div class="f-rt rw"><h4>${h}</h4>${ks.map((k) => st(k, 'a-w', `${img(k, '', 1)}<b>${esc(name(k))}</b><em>${esc(S(k).kind)}</em>`)).join('')}</div>`).join('')
      + `<div class="f-rt more rw"><h4>Everything else</h4><p>${T.work.filter((w) => !ROUTES.some(([, l]) => l.includes(w.k))).map((w) => st(w.k)).join(', ')}</p></div>`,
    lines: () => q('What can I hire you for?') + T.lines.map((e) => { const k = HIRE[e.key.slice(5)]; return `<div class="f-hr rw">${st(k, 'a-p', img(k))}<div>${en(e.key, 'op-l', esc(e.label))}<p>${esc(e.sentence)}</p></div><p class="f-eg">${st(k, '', esc(S(k).fact))}</p></div>`; }).join(''),
    figures: () => q('Did the work make a difference?') + [['It saved time', [['fig/three-minutes', 'An executive deck at Sally Beauty takes <b>3 minutes</b>. It used to take half a day.'], ['fig/8-hours', 'Cataloging a 1,168-item home takes <b>under 8 hours</b> with A.R.C. By hand it’s 128 or more.'], ['fig/35', 'An idea became a live page in <b>35% less time</b> at Nordstrom.']]],
      ['It saved money', [['study/sally-os', 'Sally Marketing OS saves <b>more than $1.5 million</b> a year.'], ['fig/3m', 'The new CMS at Nordstrom saved <b>$3M</b> over four years.'], ['fig/four-setups', 'One studio day and <b>four setups</b> covered the whole Robert Rodriguez campaign.']]],
      ['It sold, and people stayed', [['fig/95', '<b>95%</b> of the Ivy Park launch sold out within days.'], ['fig/22', 'Shoppers engaged with Nordstrom’s content <b>22%</b> more under the new framework.']]],
      ['The team got more done', [['fig/27', 'Building the creative teams in-house at Sally Beauty and Cosmo Prof made them <b>27%</b> more efficient.'], ['fig/30', 'PetSmart’s creative output went up <b>30%</b>.']]]].map(([h, l]) => `<div class="f-an rw"><h4>${h}</h4><div>${l.map(([k, s]) => (k.startsWith('study/') ? st(k.slice(6), 'f-s', s) : en(k, 'f-s', s))).join('')}</div></div>`).join(''),
    capabilities: () => q('What goes into one project?') + `<div class="f-pk rw">${PICK.map((k) => `<button type="button" class="f-p" aria-pressed="false" data-k="${k}">${img(k)}<span>${esc(name(k).replace(' by Beyoncé', '').replace(' Boot Co.', ''))}</span></button>`).join('')}</div><p class="b-say rw"></p>
      <div class="f-sk rw">${CAPS.map(([n, l]) => `<div><h4>${n}</h4>${l.map((e) => en(e.key)).join('')}</div>`).join('')}</div>`,
    tools: () => { const all = TOOLS.flatMap(([n, l]) => l.map((e) => ({ e, n }))), sp = all.filter((x) => x.n === 'Spaces'), now = all.filter((x) => x.n !== 'Spaces' && lastY(x.e) >= 2025), brand = all.filter((x) => !sp.includes(x) && !now.includes(x) && lastY(x.e) >= 2020), old = all.filter((x) => !sp.includes(x) && !now.includes(x) && !brand.includes(x));
      const g = (h, s, l, y) => `<div class="f-an rw"><h4>${h}</h4><div><p class="f-s">${s}</p><p class="f-l">${l.sort((a, b) => b.e.count - a.e.count).map((x) => en(x.e.key) + (y ? ` <i>${lastY(x.e)}</i>` : '')).join(', ')}</p></div></div>`;
      return q('What do you work in?') + g('Right now', `Mostly ${en('tool/claude-code', 'op-lk', 'Claude Code')}. The last two years of work also used these.`, now.filter((x) => x.e.key !== 'tool/claude-code')) + g('For homes', 'Drawings by hand and in CAD.', sp) + g('For brands and campaigns', 'The design programs, and a camera when I’m shooting it myself.', brand) + g('Not lately', 'With the year of the last project I used each one on.', old, 1); },
    credits: () => { const c = CLIENTS.map(E), o = T.credits.filter((e) => !CLIENTS.includes(e.key) && e.key !== 'credit/floor-decor'); return q('Who have you worked with?') + `<div class="f-an rw"><h4>Retailers and brands</h4><div class="f-cl">${c.map((e) => `<div>${en(e.key, 'op-l')}<p>${e.studies.map((k) => st(k)).join(', ')}</p></div>`).join('')}<p class="f-l">Also JCPenney, At Home, PetSmart and Sally Beauty</p></div></div>
      <div class="f-an rw"><h4>Awards</h4><div class="f-cl"><div>${en('credit/floor-decor', 'op-l')}<p>Named me Designer of the Quarter in 2023, for three bathrooms.</p></div><div><span class="op-l">Awwwards</span><p>Honors, for this site.</p></div></div></div>
      <div class="f-an rw"><h4>Spotted or featured the homes</h4><div class="f-tw">${o.map((e) => `<div>${en(e.key, 'op-b')}<p>${e.studies.map((k) => st(k)).join(', ')}</p></div>`).join('')}</div></div>`; },
    about: () => [['What do you do?', 'about', ['I design things and I build them. For twenty years that’s been digital products and stores, and for a couple of years it was custom homes.']], ['Do you design or do you code?', 'ai', ['Both. A.R.C. is an iPhone app for home inventory that I designed and coded end to end.']], ['Have you led a team?', 'design', ['Yes. At Nordstrom I directed a team of 27 across site, email and apps, and I built the in-house creative teams at Sally Beauty and Cosmo Prof.']],
      ['Can you work inside a big company?', 'process', ['I spent eight years at Nordstrom, where I worked with engineering to roll out a new CMS.']], ['What are you reading?', 'signal', ['Mostly AI news. The stories I keep are on Signal, with a note on what I make of each.']]].map(([h, k, l]) => `<div class="f-qa rw">${en('about/' + k, 'op-l', h)}<p>${l[0]}</p></div>`).join(''),
    live: {
      capabilities: (r, t) => { const bs = [...r.querySelectorAll('.f-p')]; let i = -1, held = false; const go = (x) => { i = x % bs.length; const k = bs[i].dataset.k; let n = 0; bs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); r.querySelectorAll('.f-sk .en').forEach((e) => { const on = E(e.dataset.key).studies.includes(k); n += on; e.classList.toggle('on', on); }); r.querySelector('.b-say').innerHTML = `${st(k, 'op-b')} took ${n} skills. ${esc(S(k).fact)}`; };
        bs.forEach((b, j) => b.addEventListener('click', (e) => { e.stopPropagation(); held = true; go(j); })); r.addEventListener('pointerenter', () => { held = true; }); go(0); if (!still) OP.timer(t, () => { if (!held) go(i + 1); }, 3600); },
    },
  };
})();
