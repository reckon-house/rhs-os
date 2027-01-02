/* A.R.C. The point: one photo of a room turns into a list with values on it, and the list says whether the policy covers it. So the board
   reads a real photo, stacks the home up in dollars and holds it against the line. */
KX.study('arc', ({ cam, ph, on, flip, set, sw, num, dom, loop, script, still }) => {
  const C = { sage: '#B1BC94', gold: '#C4A265', deep: '#5F6F43', ink: '#1C1E16', cream: '#F1EEE2', sand: '#DCD6C2', black: '#20231A' };
  /* a line goes across the photograph once and everything it passes gets its name. items: name, category, x, y, w, h, where the name goes */
  const scan = (n, a, items, o = {}) => dom(`<div class="kx-mv axs"><img src="${n}" alt=""><div class="axs-l"></div>${items.map(([m, c, x, y, w, h, s]) => `<div class="axs-b ${s || ''}" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%;--d:${Math.round(260 + (x + w / 2) * 2300)}ms"><b>${m}<em>${c}</em></b></div>`).join('')}</div>`, { bg: '#CFC6B2', ...o,
    size(e, w, h) { const m = e.querySelector('.axs'), W = Math.max(w, h * a), H = W / a; m.style.cssText = `width:${W}px;height:${H}px;transform:translate(${Math.min(0, Math.max(w - W, w / 2 - (o.x || .5) * W))}px,${Math.min(0, Math.max(h - H, h / 2 - (o.y || .5) * H))}px);visibility:${m.style.visibility}`; m._w = W; },
    run(e) { const m = e.querySelector('.axs'), l = m.querySelector('.axs-l'), L = loop(6400, () => { if (still()) { m.classList.add('all'); return; } m.classList.remove('go'); void m.offsetWidth; m.classList.add('go'); l.animate([{ transform: 'translateX(0)', opacity: 0 }, { opacity: 1, offset: .06 }, { opacity: 1, offset: .94 }, { transform: `translateX(${m._w}px)`, opacity: 0 }], { duration: 2650, easing: 'linear' }); }); return { on() { m.style.visibility = 'visible'; L.on(); }, off() { L.off(); m.classList.remove('go'); m.style.visibility = ''; } }; } });
  const ROOM = [['Painting', 'Artwork', .5, .174, .163, .236], ['Record player', 'Music', .443, .45, .052, .062, 'r'], ['Sofa', 'Furniture', .12, .575, .43, .375, 'i'], ['Armchair', 'Furniture', .676, .56, .22, .36, 'u'], ['Chandelier', 'Fixtures', .427, .03, .125, .19]];
  const WALL = [['Painting', 'Artwork', .585, .005, .39, .19], ['Record player', 'Music', .335, .335, .18, .16, 'u'], ['Speaker', 'Electronics', .558, .397, .155, .098], ['Bookshelf', 'Furniture', .215, .478, .645, .465, 'u']];
  /* the demo home by category, at the height each is worth. the four are on the app's own screen, the rest is what is left of the total */
  const HOME = [['Everything else', '', 9405, C.sand, C.ink], ['Electronics', '7 items', 3900, C.cream, C.ink], ['Vehicles', '1 item', 5000, C.gold, C.ink], ['Artwork', '4 items', 8750, C.sage, C.ink], ['Furniture', '29 items', 22575, C.deep, '#F3F1E4']];
  const worth = (o = {}) => dom(`<div class="axv">${HOME.map(([a, b, v, c, f]) => `<div style="background:${c};color:${f}"><span>${a}${b ? `<em>${b}</em>` : ''}</span><span>$${v.toLocaleString('en-US')}</span></div>`).join('')}</div>`, { bg: C.ink, ...o,
    size(e, w, h) { const X = [...e.querySelector('.axv').children], T = HOME.reduce((n, x) => n + x[2], 0), lo = 40, free = h - lo * X.length; X.forEach((x, i) => { x.style.height = lo + free * HOME[i][2] / T + 1 + 'px'; }); },
    run(e) { const X = [...e.querySelector('.axv').children].reverse(); return { on() { X.forEach((x) => { x.style.visibility = 'visible'; }); if (!still()) X.forEach((x, i) => x.animate([{ transform: `translateY(-${x.offsetTop + x.offsetHeight + 10}px)` }, { transform: 'none' }], { duration: 760, delay: 120 + i * 190, easing: 'cubic-bezier(.62,0,.12,1)', fill: 'backwards' })); }, off() { X.forEach((x) => { x.style.visibility = ''; }); } }; } });
  /* a home that was covered when the policy was bought, and what has come into it since */
  const NEW = ['New furniture', 'An upgraded appliance', 'Gifts', 'Pieces from your parents'];
  const limit = (o = {}) => dom(`<div class="axp"><div class="axp-0" style="background:${C.deep};color:#F3F1E4"><span>What was in the house when you bought the policy</span></div>${NEW.map((n, i) => `<div class="axp-n" style="background:${i % 2 ? '#D3B478' : C.gold};color:${C.ink}">${n}</div>`).join('')}<div class="axp-r" style="color:${C.ink}"><span style="color:#F3F1E4">Your policy limit</span></div><div class="axp-t" style="color:${C.ink}">A larger home, $50,000 short after five years</div></div>`, { bg: C.cream, fg: C.ink, ...o,
    size(e, w, h) { const a = h * .5, z = Math.max(30, h * .076), q = (s) => e.querySelector(s); q('.axp-0').style.cssText += `;bottom:0;height:${a}px;align-items:flex-end;padding-bottom:14px`; q('.axp-r').style.bottom = a - 1 + 'px'; e.querySelectorAll('.axp-n').forEach((x, i) => { x.style.bottom = a + i * z + 'px'; x.style.height = z + .5 + 'px'; x.style.transitionDelay = '0ms'; }); q('.axp-t').style.bottom = a + 4 * z + 12 + 'px'; q('.axp-t').style.fontSize = w < 380 ? (w - 34) / 13.6 + 'px' : ''; },
    run(e) { const X = [...e.querySelectorAll('.axp-n')], t = e.querySelector('.axp-t'); return loop(900, (i) => { const k = still() ? 4 : i % 9; X.forEach((x, j) => x.classList.toggle('on', j < k)); t.classList.toggle('on', k > 3); }); } });
  /* the time as a calendar (31 Dec 2026, his "is there maybe another way to illustrate this? ... not sure the loops make sense", of the dial that
     stood here). The card's own sentence, drawn: twelve weeks, and 192 hours by hand at eight a day is both days of every weekend in them. They
     go one by one while the hours add up. Then the two hours the app takes, to the same scale: a quarter of one Saturday. A wide card has the
     weeks side by side, an upright one has them under each other */
  const WKS = 12, weekends = () => dom(`<h4>Every weekend, eight hours a day</h4><div class="axw">${Array.from({ length: WKS * 7 }, (_, i) => `<i class="${i % 7 > 4 ? 'we' : ''}">${i < 7 ? `<s>${'MTWTFSS'[i]}</s>` : ''}<u></u></i>`).join('')}</div><div class="sb-ft axw-h">By hand<em><b>192</b> hours</em></div><div class="sb-ft axw-a">In A.R.C.<em>About two hours</em></div>`, { bg: C.black, fg: C.cream,
    size(e, w, h) { const g = e.querySelector('.axw'), wide = w > h * 1.15, top = 52, foot = 72, side = wide ? 38 : 16, W = w - side - 16, HH = h - top - foot - (wide ? 0 : 20), gap = w > 600 ? 5 : 4; g.classList.toggle('wide', wide); g.style.cssText = `left:${side}px;top:${top + (wide ? 0 : 20)}px;width:${W}px;height:${HH}px;gap:${gap}px`; },
    run(e) { const D = [...e.querySelectorAll('.axw .we')], b = e.querySelector('.axw-h b'), full = () => { D.forEach((x) => x.classList.add('on')); D[0].classList.add('app'); e.classList.add('two'); b.textContent = 192; };
      return script(async (w) => { if (still()) { full(); return; } for (;;) {
        e.classList.remove('two'); D.forEach((x) => x.classList.remove('on', 'app')); b.textContent = 0; await w(700);
        for (let i = 0; i < D.length; i++) { D[i].classList.add('on'); b.textContent = (i + 1) * 8; await w(150 - i * 2.6); }
        await w(1500); e.classList.add('two'); await w(650); D[0].classList.add('app'); await w(5600); } }); } });
  /* the reports screen on a phone, running off the foot of the card */
  const report = (o = {}) => set([['reports-r', { cx: .5, y: .1, w: .76, ar: 800 / 1738, ph: 1 }]], { bg: C.sage, ...o });
  return {
    name: 'A.R.C.', sub: 'Product, design and engineering', black: '#20231A', dot: C.sage, cream: C.cream, front: 'c', wipe: ['up', 'left'],
    names: { scan: 'One photo', vinyl: 'Adding a record player', value: 'What it’s worth', cover: 'The policy', time: 'The time', kitchen: 'On the counter', made: 'Ten weeks' }, short: { value: 'Value', cover: 'Coverage' }, host: { vinyl: 'scan', kitchen: 'time' },
    open: { word: 'A.R.C.', pic: ph('/case-studies/hp/rhs-arc-app-project-select-phone-clean.jpg', .5, .5, 1, { ar: 1600 / 2169, flat: 1 }), bg: '#8E9090', wc: '#F6F2E4', ink: 'none', ls: '-.05em' },
    story: [
      ['os', 'A.R.C.', 'I designed and built A.R.C., an iPhone app that tells you', 'whether your insurance would cover what you own.', ''],
      ['scan', 'One photo', 'Photograph a room', 'and get back a list of what’s in it.', [KXU('hill-country-living/player'), .4, .4]],
      ['value', 'What it’s worth', 'Each item is priced at what it would cost to replace,', 'which is the number insurance works from.', ['dash', .6, .25]],
      ['cover', 'The policy', 'It sets that total against your policy', 'and shows you what isn’t covered.', ['reports', .3, .12]],
      ['time', 'The time', 'By hand, a whole house is 16 to 24 days of work.', 'With A.R.C. it’s about two hours.', ['kitchen', .5, .6]],
      ['made', 'Ten weeks', 'I ran product, design and engineering,', 'with Claude writing the code.', ['grid', .5, .5]],
    ],
    copy: [['', 'Most homeowners have never added up what they own.', 'About 60% of them are underinsured.'], ['scan', 'I built an app that does it from a photo of the room,', 'down to the gap in the policy.'], ['time', 'A house that takes weeks by hand', 'takes about two hours.'], ['made', 'There was no agency and no engineering team.', 'I directed it, and Claude wrote the code.']],
    notes: [['I downloaded every home inventory app I could find first.', 'They all start with typing.'], ['I named it, branded it and launched it.', 'It’s on the <a href="https://apps.apple.com/us/app/a-r-c-home-inventory-ai/id6762497959" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px">App Store</a>.']],
    scenes: { scan: scan(KXU('hill-country-living/player'), 1700 / 1617, WALL, { x: .53, ink: 'none' }), value: cam('rooms', [[.5, .3, 1, 1900], [.5, .8, 1]], { ink: 'none' }), cover: report({ ink: 'none' }), time: ph('kitchen', .52, .5, 1, { ink: 'none' }), made: ph('vinyl', .52, .5, 1, { ink: 'none' }) },
    face: { os: ph('multi', .5, .5, 1), scan: ph('wood', .47, .4, 1.55), value: num(49630, { pre: '$', bg: C.sage, fg: C.ink, t: ['The demo home', 'To replace what’s in it'] }), cover: num(50000, { pre: '$', bg: C.gold, fg: C.ink, t: ['Short after five years', 'On a larger home'] }), time: num(2, { suf: ' hours', bg: C.cream, fg: C.deep, t: ['A 16-room house', 'By hand, 16 to 24 workdays'], ms: 700 }), made: ph('grid', .5, .5, 1) },
    tiles: { scan: [KXU('hill-country-living/player'), .42, .42, 1.5, { ar: 1700 / 1617 }], value: ['rooms', .5, .35, 1.1], cover: ['dash', .5, .13, 1], time: ['kitchen', .51, .6, 1.4], made: ['grid', .5, .5, 1.1] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      scan: { main: 'a', cells: {
        a: at([0, 12, 0, 2], scan(KXU('hill-country-living/wide'), 1700 / 1178, ROOM)), s: say([0, 7, 2, 1], ...line('scan')), b: at([7, 5, 2, 1], cam('wood', [[.47, .36, 1.5, 1900], [.47, .62, 1.5, 1700]])),
        f1: fact([0, 5, 3, 1], 'It notes the material, the style', 'and the condition of each one.'), f2: fact([5, 4, 3, 1], 'Video works as well,', 'one sweep per room.'), next: next([9, 3, 3, 1], 'vinyl') } },
      vinyl: full('vinyl', 'The A.R.C. app on a phone lying on black leather, with a record player being added to the inventory', [[.5, .5, 2700]], 'value'),
      value: { main: 'a', cells: {
        a: at([0, 7, 0, 3], cam('rooms', [[.5, .3, 1, 2100], [.5, .8, 1, 2100]])), b: at([7, 5, 0, 2], worth()), s: say([7, 5, 2, 1], ...line('value')),
        f1: fact([0, 5, 3, 1], 'The home in this demo', 'comes to $49,630 in replacement value.'), f2: fact([5, 4, 3, 1], 'Items are sorted the way a claim is,', 'with none of the insurance vocabulary.'), next: next([9, 3, 3, 1], 'cover') } },
      cover: { main: 'a', cells: {
        s: say([7, 5, 2, 1], ...line('cover')), a: at([0, 7, 0, 3], set([['dash', { cx: .5, y: .1, w: .76, ar: 800 / 1738, ph: 1 }]], { bg: C.sage })), b: at([7, 5, 0, 2], limit()),
        f1: fact([0, 5, 3, 1], 'Enter the policy limit', 'and the gap comes back in dollars.'), f2: fact([5, 4, 3, 1], 'The report goes to your agent,', 'one room or the whole house.'), next: next([9, 3, 3, 1], 'time') } },
      time: { main: 'a', cells: {
        a: at([0, 12, 0, 2], weekends()), s: say([0, 7, 2, 1], ...line('time')),
        f1: fact([0, 5, 3, 1], 'The slow part is the spreadsheet,', 'where you describe, price and photograph every object.'), f2: fact([5, 4, 3, 1], 'The app drafts that list,', 'and you correct it.'), next: next([9, 3, 3, 1], 'made') } },
      
      made: { main: 'b', cells: {
        a: at([9, 3, 2, 1], sw([{ c: C.sand, fg: C.ink, n: 'Weeks 1 and 2', s: 'Checking the idea' }, { c: C.sage, fg: C.ink, n: 'Weeks 3 and 4', s: 'Architecture' }, { c: C.deep, n: 'Weeks 5 and 6', s: 'Interface and build' }, { c: C.gold, fg: C.ink, n: 'Weeks 7 and 8', s: 'The financial layer' }, { c: C.ink, n: 'Weeks 9 and 10', s: 'Brand and launch' }], { ax: 'y', big: 2.8, ms: 1500 })),
        b: at([0, 12, 0, 2], ph('tablet', .5, .5, 1)), c: at([6, 3, 2, 1], ph('grid', .5, .5, 1)), s: say([0, 6, 2, 1], 'Ten weeks', 'It took ten weeks', 'from first idea to launch.'),
        f1: fact([0, 4, 3, 1], 'The first two weeks went to one question,', 'whether a phone could really tell what’s in a room.'), f2: fact([4, 4, 3, 1], 'It could.', 'Eight weeks later it was on the <a href="https://apps.apple.com/us/app/a-r-c-home-inventory-ai/id6762497959" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px">App Store</a>.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { scan: [C.gold, '#241A08', '#8A6420'], vinyl: ['#20231A'], value: [C.sage, '#1D2213', '#5F6F43'], cover: ['#5F6F43'], time: [C.sand, C.ink, '#5F6F43'], kitchen: ['#9A6B3A', '#FFF6E8', '#8A5A28'], made: [C.sage, '#1D2213', '#5F6F43'] },
    keys: { scan: ['Apps', 'Systems'], value: ['Apps'], cover: ['Apps', 'Systems'], time: ['Systems'], made: ['Branding', 'Apps'], vinyl: ['Apps'], kitchen: ['Apps'] },
    of: [[/policy|coverage|limit|insur/, 'cover'], [/value|worth|categor|\$/, 'value'], [/photo|video|scan|recogni|vision/, 'scan'], [/hour|faster|by hand/, 'time'], [/week|claude|brand|app store|logo/, 'made']],
  };
});

/* Dallas Sport Collective. The point: an athlete books by asking the AI they already use, and the owner says yes with one tap. The board is
   his black and white, and the request goes across it. */
KX.study('dsc', ({ cam, ph, tall, on, flip, set, demo, dom, loop, script, still, wall, src }) => {
  const K = '#0B0B0B', G = '#8E8E8E', L = '#E6E6E4';
  /* the request, the tap and the session, in the words of his own screens */
  const S0 = '<small>Athlete, in Claude, ChatGPT or Gemini</small><div class="dxc-m" style="right:0;background:#0B0B0B;color:#fff">Let’s request to book 8am on Monday!</div><div class="dxc-m" style="left:0;background:#EFEFED">Done, your request is in. Status: <b>pending Scott’s approval</b>.</div>';
  const S1 = '<small>Booking requests · 1</small><p class="dxc-q"><b>Marcus Chen</b> <em>wants</em> <b>Scott</b></p><p><em>Mon, Jun 15 · 8:00 AM · 60 min</em></p><div class="dxc-a"><span class="dxc-b">Approve</span> <em style="margin-left:.9em">Decline</em></div>';
  const S2 = '<small style="color:#8f8f8f">Up next</small><p class="dxc-w"><strong>Monday</strong></p><p>8:00 AM · 60 min · with Scott</p>';
  const book = (o = {}) => dom(`<div class="dxc a">${S0}</div><div class="dxc b">${S1}</div><div class="dxc c" style="background:#0B0B0B;color:#fff;--fg:#fff">${S2}</div>`, { bg: G, fg: '#111', ...o,
    size(e, w, h) { const X = [...e.children].filter((x) => x.classList.contains('dxc')), row = o.row, g = 12, P = o.pad || 18, W = row ? (w - 2 * P - 2 * g) / 3 : w - 2 * P, z = Math.min(1.35, W / (row ? 208 : 262), row ? 9 : (h - 2 * P) / 224); X.forEach((x, i) => { const H = row ? h - 2 * P : [Math.min(h - 2 * P, 232 * z), 176 * z, 138 * z][i]; x.style.cssText += `;--z:${z};left:${P + (row ? i * (W + g) : 0)}px;top:${row ? P : (h - H) / 2}px;width:${W}px;height:${H}px;padding:${16 * z}px`;
        const q = (s) => x.querySelector(s); if (!i) { const m = x.querySelectorAll('.dxc-m'); x.querySelector('small').style.cssText = ''; m[0].style.cssText += `;top:${row ? H * .26 : 48 * z}px;right:${14 * z}px;left:${40 * z}px`; m[1].style.cssText += `;top:auto;bottom:${16 * z}px;left:${14 * z}px;right:${30 * z}px`; }
        if (i === 1) { q('.dxc-q').style.cssText = `font-size:${22 * z}px;letter-spacing:-.02em;margin:${row ? H * .3 : 16 * z}px 0 ${4 * z}px;line-height:1.1`; q('.dxc-a').style.cssText = `position:absolute;left:${16 * z}px;bottom:${16 * z}px`; }
        if (i === 2) q('.dxc-w').style.cssText = `font-size:${37 * z}px;line-height:1;margin:${row ? H * .5 : 26 * z}px 0 ${8 * z}px`; }); },
    run(e) { const [a, b, c] = [...e.children].filter((x) => x.classList.contains('dxc')), M = [...a.querySelectorAll('.dxc-m')], show = (x, on, at) => { x.style.opacity = on ? 1 : at; x.style.visibility = 'visible'; }, end = () => { M.forEach((m) => m.classList.add('on')); };
      const F = (i) => { const k = i % 7, row = o.row, st = k < 3 ? 0 : k < 5 ? 1 : 2; if (still()) { end(); [a, b, c].forEach((x, j) => show(x, row || j === 1, 0)); return; }
        M[0].classList.toggle('on', k >= 0); M[1].classList.toggle('on', k >= 1); b.classList.toggle('tap', k === 4); if (row) [a, b, c].forEach((x, j) => show(x, j <= st, .16)); else [a, b, c].forEach((x, j) => { const on = j === st; if (on && x.style.opacity !== '1' && i) x.animate([{ transform: 'translateY(60px) scale(.96)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1)' }); show(x, on, 0); }); };
      [a, b, c].forEach((x) => { x.style.transition = o.row ? 'opacity .35s' : 'opacity .18s'; }); const Lp = loop(1050, F); return { on() { Lp.on(); }, off() { Lp.off(); [a, b, c].forEach((x) => { x.style.visibility = 'hidden'; }); } }; } });
  /* a month from one sentence, in the app's own week view (31 Dec 2026, his "can we just make this look like the real calendar?"): two days to a row, the
     count of sessions and a black pill for each. Thirteen Mondays, Wednesdays and Fridays, three already taken, ten booked on "commit" */
  const WEEKS = [['Jun 14 \u2014 Jun 20', [14, 15, 16, 17, 18, 19, 20], [1, 3, 5]], ['Jun 21 \u2014 Jun 27', [21, 22, 23, 24, 25, 26, 27], [1, 3, 5]], ['Jun 28 \u2014 Jul 4', [28, 29, 30, 1, 2, 3, 4], [1, 3, 5]], ['Jul 5 \u2014 Jul 11', [5, 6, 7, 8, 9, 10, 11], [1, 3, 5]], ['Jul 12 \u2014 Jul 18', [12, 13, 14, 15, 16, 17, 18], [1]]], WHAT = ['Schedule Marcus with Scott every Monday, Wednesday and Friday at 3pm', '13 sessions proposed', '3 conflicts skipped, 10 ready', '\u201ccommit\u201d', '10 sessions on the calendar'];
  const arrow = (d) => `<b class="dxw-a"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d ? 'M3 8h10M9 4l4 4-4 4' : 'M13 8H3M7 4L3 8l4 4'}"/></svg></b>`;
  const month = (o = {}) => dom(`<div class="dxw"><div class="dxw-h"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L5 8l5 5"/></svg>Calendar</div><div class="dxw-n">${arrow(0)}<span><small>Week of</small><strong></strong></span>${arrow(1)}<em>Today</em></div><div class="dxw-g">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<i><small>${d}</small><strong></strong><q><b></b><small></small></q><u><small>3:00pm</small><b>Marcus Chen</b><small>Scott</small></u></i>`).join('')}</div></div>`, { bg: '#fff', fg: '#111', t: [WHAT[0], ''], ...o,
    size(e, w, h) { const F = o.foot || 74, T = o.top ? 40 : 0, b = e.querySelector('.dxw'), H = h - T - F, z = Math.min(w / 372, H / 440); b.style.cssText = `top:${T}px;width:${w / z}px;height:${H / z}px;transform:scale(${z})`; if (!b._p) paint(e, 0, 0); },
    run(e) { const t = e.querySelector('.sb-ft'), T = []; const step = (q) => { while (T.length) clearTimeout(T.pop()); if (t) t.textContent = WHAT[q]; paint(e, q < 3 ? 0 : 1, q); if (q === 4) (still() ? [4] : [2, 3, 4]).forEach((k, i) => T.push(setTimeout(() => paint(e, k, q), still() ? 0 : i * 900))); };
      /* beside the chat, the calendar waits for the chat to say where it is */
      if (o.sync && !still()) { const f = (ev) => { if (ev.origin === location.origin && ev.data && ev.data.dscMonth != null && ev.data.dscMonth !== e._q) step(e._q = ev.data.dscMonth); }; return { on() { step(e._q = 0); addEventListener('message', f); }, off() { removeEventListener('message', f); while (T.length) clearTimeout(T.pop()); } }; }
      return loop(1700, (i) => { const k = still() ? 4 : i % 7; if (k < 5) step(k); }); } });
  /* one week of it: k = which week, q = how far the request has come */
  const paint = (e, k, q) => { const b = e.querySelector('.dxw'), [n, D, S] = WEEKS[k], turn = b._k !== k; b._k = k; b._p = 1; b.querySelector('.dxw-n strong').textContent = n;
    [...b.querySelectorAll('.dxw-g > i')].forEach((x, d) => { const on = S.includes(d); x.className = `${k === 0 && d === 1 ? 'now ' : ''}${on ? 'has ' : ''}${on && k === 0 && q === 2 ? 'skip' : ''}`; x.querySelector('strong').textContent = D[d]; x.querySelector('q b').textContent = on ? 1 : '\u2014'; x.querySelector('q small').textContent = on ? 'session' : 'sessions'; const u = x.querySelector('u'); if (turn && on && k && !still()) u.animate([{ opacity: 0, transform: 'translateY(10px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 120 + d * 70, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }); }); };
  /* on a phone each step of the request has the whole card, set large, one after another (31 Dec 2026, his "each step fills the space and animates") */
  const stepP = (cls, html, bg, fg) => dom(`<div class="dxs ${cls}">${html}</div>`, { bg, fg, size(e, w, h) { const b = e.querySelector('.dxs'), z = Math.min(w / 366, h / 380); b.style.cssText = `--z:${z}`; }, run(e) { const b = e.querySelector('.dxs'); let t = 0; return { on() { clearTimeout(t); b.classList.toggle('go', still()); t = setTimeout(() => b.classList.add('go'), 60); }, off() { clearTimeout(t); t = setTimeout(() => b.classList.remove('go'), 900); } }; } });
  const steps = () => flip([
    stepP('a', '<small>Athlete, in Claude, ChatGPT or Gemini</small><p class="m1">Let\u2019s request to book 8am on Monday!</p><p class="m2">Done, your request is in. Status: <b>pending Scott\u2019s approval</b>.</p>', '#FFFFFF', '#111'),
    stepP('b', '<small>Booking requests \u00b7 1</small><p class="q">Marcus Chen <em>wants</em> Scott</p><p class="w">Mon, Jun 15 \u00b7 8:00 AM \u00b7 60 min</p><p class="k"><span>Approve</span><i>Decline</i></p>', '#C9C9C5', '#111'),
    stepP('c', '<small>Up next</small><p class="d">Monday</p><p class="w">8:00 AM \u00b7 60 min \u00b7 with Scott</p>', '#0B0B0B', '#fff')], { ms: 2900, mv: 720, dir: ['left'] });
  const phone = (n, cx, y, w) => [n, { cx, y, w, ar: 390 / 844, ph: 1 }];
  /* his two screens side by side: the request in the chat, and the owner's list with Approve on it */
  const both = (o = {}) => set([['s-req', { cx: .275, y: .13, w: .43, ar: 390 / 498, r: 14, sh: 1 }], ['s-home', { cx: .745, y: .13, w: .43, ar: 390 / 603, r: 14, sh: 1 }]], { bg: '#BDBDBA', ...o });
  return {
    phone: { 'week/a': month({ foot: 62, sync: 1 }), 'ok/a': steps(), 'app/a': flip(['s-login', 's-dash', 's-bio'].map((n) => set([[n, { cx: .5, cy: .5, h: .9, ar: 390 / 844, ph: 1 }]], { bg: G, in: false })), { ms: 2600, mv: 900, dir: ['left'], bg: G }) },
    name: 'Dallas Sport Collective', sub: 'Brand, website and AI scheduling app', red: '#141414', black: K, dot: '#FFFFFF', cream: L, front: 'f', wipe: ['left', 'up'],
    names: { ask: 'Ask your AI', chat: 'Mid-chat', ok: 'One tap', week: 'A month at once', app: 'The athlete app', phone: 'The site, on a phone', site: 'The site' }, short: { ask: 'Ask', week: 'The schedule', app: 'The app' }, host: { chat: 'ask', phone: 'site' },
    open: { word: 'DSC', pic: ph('lap', .5, .5, 1, { flat: 1 }), bg: K, wc: '#FFFFFF', ink: 'w', wt: 900 },
    story: [
      ['os', 'Dallas Sport Collective', 'I designed and built the app that runs Dallas Sport Collective, a gym in North Texas, and the website in front of it.', 'One app replaced the notes, the texts and a stack of monthly subscriptions.', ''],
      ['ask', 'Ask your AI', 'An athlete can ask Claude, ChatGPT or Gemini for a session', 'and get an answer from the gym’s live schedule.', ['chat', .5, .5]],
      ['ok', 'One tap', 'The AI can request a session.', 'Approval is one tap, by a person at the gym.', ['s-home', .3, .15]],
      ['week', 'A month at once', 'One sentence from the owner', 'puts a month of sessions on the calendar.', ['week', .5, .45]],
      ['app', 'The athlete app', 'Athletes have an app of their own,', 'and it opens on their next session.', ['s-bio', .7, .2]],
      ['site', 'The site', 'The website is heavy black type', 'around photographs of the gym’s own members.', ['fac', .3, .7]],
    ],
    copy: [['', 'The gym ran more than a hundred athletes on notes, texts and emails,', 'plus several apps with monthly fees.'], ['week', 'One app now covers sign-ups, waivers, scheduling and invoicing,', 'and the owner tells it what to do in a sentence.'], ['ask', 'Athletes can request sessions through their own AI,', 'and the gym approves each one.'], ['site', 'I set which decisions the AI could make', 'and which ones stay with a person.']],
    notes: [['I designed the brand, the product and the app,', 'and built it with Claude Code.'], ['Invoicing and check-ins run in the app too,', 'and the old subscriptions are gone.']],
    scenes: { ask: ph('chat', .52, .5, 1, { ink: 'none' }), ok: book({ row: 1, pad: 40, bg: '#BDBDBA', ink: 'none' }), week: set([['week', { cx: .5, y: .1, w: .46, ar: 725 / 1200, ph: 1 }]], { bg: '#DEDEDA', ink: 'none' }), app: set([phone('s-login', .29, .09, .48), phone('s-dash', .74, .2, .48)], { bg: '#BDBDBA', ink: 'none' }), site: wall(['g-racks', 'g-run', 'g-field'], { cols: 3, rows: 1, gap: 0, ink: 'none' }) },
    face: { os: book({ bg: L, pad: 14 }), ask: dom(() => `<div style="position:absolute;inset:0;background:#fff"><img src="${src('s-avail')}" alt="" style="display:block;width:100%"></div>`, { bg: '#fff' }), ok: ph('s-req', .5, .62, 1.15), week: month(), app: ph('s-bio', .5, .3, 1), site: ph('phone', .43, .5, 1) },
    tiles: { ask: ['chat', .52, .45, 1.3], ok: ['s-home', .3, .13, 1.2], week: ['week', .5, .45, 1], app: ['s-bio', .6, .2, 1], site: ['g-run', .5, .45, 1] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      ask: { main: 'a', cells: {
        a: at([0, 7, 0, 3], demo('/lab/study-bento/dsc-ask.html?framed=1', 420, { poster: 'ath-18', title: 'An athlete asking an AI assistant for a session' })), b: at([7, 5, 2, 1], ph('s-conn', .5, .12, 1)), s: say([7, 5, 0, 2], ...line('ask'), 'sb-k'),
        f1: fact([0, 5, 3, 1], 'Setup is one link,', 'pasted into the AI they already use.'), f2: fact([5, 4, 3, 1], 'They can find a time, request it or cancel', 'without leaving the chat.'), next: next([9, 3, 3, 1], 'chat') } },
      chat: full('chat', 'The scheduling chat on a phone lying where concrete meets asphalt', [[.52, .5, 2700]], 'ok'),
      ok: { main: 'a', cells: {
        a: at([0, 12, 0, 2], book({ row: 1, pad: 40, bg: '#BDBDBA' })), s: say([0, 7, 2, 1], 'One tap', 'I drew the line at booking.', 'Nothing goes on the calendar until a person at the gym says yes.'), b: at([7, 5, 2, 1], ph('s-req', .5, .52, 1)),
        f1: fact([0, 5, 3, 1], 'Schedule questions get answered on the spot,', 'from the calendar the gym runs on.'), f2: fact([5, 4, 3, 1], 'Once it’s approved,', 'the athlete hears back and the session is booked.'), next: next([9, 3, 3, 1], 'week') } },
      week: { main: 'b', cells: {
        a: at([7, 5, 0, 2], month({ top: 58, foot: 62, sync: 1 })), b: at([0, 7, 0, 3], demo('/lab/study-bento/dsc-month.html?framed=1', 400, { poster: 'own-13', title: 'The owner scheduling a month in one message' })), s: say([7, 5, 2, 1], ...line('week')),
        f1: fact([0, 5, 3, 1], 'The owner can type the request', 'or say it out loud.'), f2: fact([5, 4, 3, 1], 'Conflicts get flagged', 'and wait for the owner’s call.'), next: next([9, 3, 3, 1], 'app') } },
      app: { main: 'a', cells: {
        a: at([0, 12, 0, 2], set([phone('s-login', .19, .1, .285), phone('s-dash', .5, .1, .285), phone('s-bio', .81, .1, .285)], { bg: G })), s: say([0, 12, 2, 1], ...line('app')),
        f1: fact([0, 5, 3, 1], 'New athletes sign up, sign the waiver and get a trainer', 'before their first session.'), f2: fact([5, 4, 3, 1], 'Every request is listed', 'with its answer beside it.'), next: next([9, 3, 3, 1], 'phone') } },
      phone: full('phone', 'The Dallas Sport Collective site on a black phone on bare concrete', [[.45, .5, 2700]], 'site'),
      site: { main: 'b', cells: {
        s: say([7, 5, 2, 1], 'The site', 'The brand, the website and the app were designed as one job,', 'and they’re live at both of the gym’s locations.', 'sb-k'), a: at([0, 7, 2, 1], wall(['g-run', 'g-field', 'g-kit'], { cols: 3, rows: 1, gap: 6, bg: '#F6F6F4' })), b: at([0, 12, 0, 2], ph('rec', .5, .5, 1)),
        f1: fact([0, 4, 3, 1], 'The photographs bring all the color,', 'and they were shot where the athletes train.'), f2: fact([4, 4, 3, 1], 'The black, the white and the heavy type', 'carry through to the login screen.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { ask: ['#141414'], chat: ['#8E8E8E', '#0B0B0B', '#141414'], ok: [L, '#111111', '#141414'], week: ['#141414'], app: ['#8E8E8E', '#0B0B0B', '#141414'], phone: [L, '#111111', '#141414'], site: ['#141414'] },
    keys: { ask: ['Systems', 'Apps'], ok: ['Systems', 'Apps'], week: ['Systems'], app: ['Apps', 'Product Design'], site: ['Digital', 'Web Design'], chat: ['Apps'], phone: ['Digital'] },
    of: [[/marketing site|black and white|photograph|brand/, 'site'], [/approve|request|consent/, 'ok'], [/month|week|schedul|batch|standing|voice/, 'week'], [/dashboard|trainer|program|sign|waiver|roster/, 'app'], [/mcp|claude|chatgpt|ask|ai/, 'ask']],
  };
});
