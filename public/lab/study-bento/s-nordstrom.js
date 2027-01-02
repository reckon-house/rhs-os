/* Nordstrom, personalized homepages. The point: three tile shapes, strict enough to run for millions. So the tiles themselves do the
   moving: the same six pictures, laid out again for the next shopper. */
KX.study('nordstrom-personalization', ({ cam, ph, pair, on, flip, set, dom, src, loop, tall, wall }) => {
  const IT = [['savvy', .6, 0], ['drama', .5, .25], ['t-bowl-c', .7, .4], ['mac', .5, .4], ['bag'], ['heel'], ['pashli'], ['moto'], ['sling']];
  const WIDE = [6, 3, [[0, 0, 3, 2], [3, 0, 1, 2], [4, 0, 2, 2], [0, 2, 1, 1], [1, 2, 1, 1], [2, 2, 1, 1], [3, 2, 1, 1], [4, 2, 1, 1], [5, 2, 1, 1]], [[3, 1, 3, 2], [0, 0, 1, 2], [1, 0, 2, 2], [3, 0, 1, 1], [0, 2, 1, 1], [4, 0, 1, 1], [1, 2, 1, 1], [5, 0, 1, 1], [2, 2, 1, 1]], [[1, 0, 3, 2], [5, 1, 1, 2], [3, 2, 2, 1], [0, 0, 1, 1], [4, 0, 1, 1], [0, 1, 1, 1], [5, 0, 1, 1], [4, 1, 1, 1], [0, 2, 3, 1]]];
  const TALL = [4, 5, [[0, 0, 4, 2], [0, 2, 2, 3], [2, 3, 2, 2], [2, 2, 1, 1], [3, 2, 1, 1]], [[0, 3, 4, 2], [2, 0, 2, 3], [0, 0, 2, 2], [0, 2, 1, 1], [1, 2, 1, 1]], [[1, 0, 3, 2], [2, 2, 2, 3], [0, 2, 2, 3], [0, 0, 1, 1], [0, 1, 1, 1]]];
  const restack = ([C, R, ...L], o = {}) => dom(() => IT.slice(0, L[0].length).map(([n, x = .5, y = .5]) => `<div class="kxt-i" style="background-image:url(${src(n)});background-position:${x * 100}% ${y * 100}%"></div>`).join(''), { bg: '#ECEAE6', fg: '#111', ...o,
    size(e, w, h) { const g = 5, cw = (w - g * (C - 1)) / C, rh = (h - g * (R - 1)) / R, X = [...e.querySelectorAll('.kxt-i')]; e._g = (k) => X.forEach((x, i) => { const [a, b, c, d] = L[k % L.length][i]; x.style.left = a * (cw + g) + 'px'; x.style.top = b * (rh + g) + 'px'; x.style.width = cw * c + g * (c - 1) + 'px'; x.style.height = rh * d + g * (d - 1) + 'px'; }); e._g(e._k || 0); }, run: (e) => loop(o.ms || 2100, (i) => { e._k = i; e._g(i); }) });
  const PR = (L) => L.map((n) => ph(n, .5, .5, 1, { flat: 1, bg: '#fff' }));
  const HP = [['young', 'The young customer', 'Savvy Mag'], ['women', 'The designer shopper', 'Summer to Fall Style'], ['men', 'The men’s shopper', 'High City Essentials']];
  /* on a phone the three homepages take turns as the large one (31 Dec 2026, his "can these rotate through so each has a second or two as the larger one?") */
  const turns = () => dom(HP.map(([n]) => `<div class="kxt-i kxt-w"><img src="${src(n)}" alt="" style="display:block;width:100%;height:100%;object-fit:cover;object-position:50% 0"></div>`).join(''), { bg: '#E5E5E3', size(e, w, h) { const X = [...e.querySelectorAll('.kxt-i')], g = 8, s = (w - g) / 2; e._g = (k) => X.forEach((x, i) => { const p = (i - k % 3 + 3) % 3; x.style.zIndex = p ? 1 : 2; x.style.left = (p === 2 ? s + g : 0) + 'px'; x.style.top = (p ? 0 : s + g) + 'px'; x.style.width = (p ? s : w) + 'px'; x.style.height = (p ? s : h - s - g) + 'px'; }); e._g(e._k || 0); }, run: (e) => loop(2400, (i) => { e._k = i; e._g(i); }) });
  return {
    phone: { 'shop/a': turns(), 'prod/a': wall(['heel', 'bag', 'moto', 'sling', 'varsity', 'pashli'].map((n) => ph(n, .5, .5, 1.35, { flat: 1 })), { cols: 2, rows: 3, gap: 0, pad: 0, ms: 9e5, bg: '#fff' }) },
    name: 'Nordstrom personalization', sub: 'Design system, creative direction', black: '#25281A', dot: '#D7C572', front: 'f', wipe: ['up', 'left'],
    names: { tiles: 'Three tile shapes', shop: 'Three shoppers', field: 'One shopper’s homepage', phone: 'On the phone', prod: 'The photography' }, short: { tiles: 'The tiles', shop: 'The shoppers', phone: 'The phone' }, host: { field: 'shop' },
    open: { word: 'Tiles', pic: ph('field', .5, .5, 1, { flat: 1 }), bg: '#6F7A35', wc: '#FFFFFF', ink: 'w', shade: .5 },
    story: [
      ['os', 'Nordstrom personalization', 'I led the design of Nordstrom’s first system for personalized content.', 'It brought in $1.7 million in added demand.', ''],
      ['tiles', 'Three tile shapes', 'Three tile shapes made every page,', 'one wide, one tall and one square.', ['beauty', .4, .3]],
      ['shop', 'Three shoppers', 'Three shoppers could open the homepage', 'and each see a different story.', ['savvy', .3, .7]],
      ['phone', 'On the phone', 'The system laid each page out again for the phone,', 'without a second version to build.', ['grass', .5, .4]],
      ['prod', 'The photography', 'I directed the product photography', 'to work as a lead story or a square in a grid.', ['pashli', .5, .55]],
    ],
    copy: [['', 'Nordstrom had millions of customers to personalize for,', 'and the pages couldn’t look machine-made.'], ['tiles', 'I set three tile shapes, the rules for combining them', 'and the photography that fills them.'], ['shop', 'Merchandisers could build a page in an afternoon.', 'The personalized pages added $1.7 million in demand.'], ['prod', 'Email and the category pages', 'moved onto the system next.']],
    notes: [['I directed Nordstrom’s ecommerce design team,', 'across the site, email and the apps.'], ['A shoe could lead a Saturday story', 'and turn up in Sunday’s clearance.']],
    scenes: { tiles: restack(WIDE, { ink: 'none' }), shop: pair(['savvy', .5, 0, 1], ['women', 'men'], { two: 1, ink: 'none' }), phone: pair('daisy', 'grass', { ink: 'none' }), prod: wall(PR(['pashli', 'sling', 'varsity', 'heel', 'bag', 'moto']), { cols: 3, rows: 2, gap: 0, ms: 9e5, bg: '#fff', ink: 'k' }) },
    face: { os: restack(WIDE), tiles: set([[ph('t-hero', .5, .5, 1, { t: 'Hero', w: 1, flat: 1 }), { x: 0, y: 0, w: .5, h: 1 }], [ph('drama', .5, .3, 1, { t: 'Vertical', w: 1, flat: 1 }), { x: .515, y: 0, w: .2, h: 1 }], [ph('bag', .5, .5, 1, { t: 'Square', flat: 1 }), { x: .73, y: 0, w: .27, h: 1 }]], { bg: '#ECEAE6' }), shop: flip([ph('women', .5, .2, 1.2), ph('young', .5, .2, 1.2)], { ms: 1700, dir: 'left' }), phone: restack(TALL), prod: flip([['varsity'], ['bag'], ['sling'], ['moto']], { ms: 1100, dir: ['up', 'left'], bg: '#fff', fg: '#111', t: 'One shadow throughout' }) },
    tiles: { tiles: ['beauty', .5, .75, 1.4], shop: ['savvy', .6, 0], phone: ['grass', .5, .4, 1.2], prod: ['heel', .5, .55, 1.2, { t: '' }] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      
      tiles: { main: 'a', cells: {
        a: at([0, 12, 0, 2], restack(WIDE)), b: at([5, 3, 2, 1], ['t-hero', .4, .5, 1, { t: 'Hero', w: 1 }]), c: at([8, 2, 2, 1], ['drama', .5, .3, 1, { t: 'Vertical', w: 1 }]), d: at([10, 2, 2, 1], ['bag', .5, .5, 1, { t: 'Square' }]), s: say([0, 5, 2, 1], ...line('tiles')),
        f1: fact([0, 5, 3, 1], 'The rules for combining them were strict,', 'which let us make pages for millions of customers.'), f2: fact([5, 4, 3, 1], 'A fashion story, a brand feature and a buyer’s picks', 'all came through the three shapes.'), next: next([9, 3, 3, 1], 'shop') } },
      shop: { main: 'a', cells: {
        ...Object.fromEntries(HP.map(([n], i) => ['abc'[i], at([[0, 8, 0, 2], [8, 4, 0, 1], [8, 4, 1, 1]][i], [n, .5, .5, 1])])), d: at([0, 12, 2, 1], wall(['bag', 'heel', 'moto', 'pashli', 'sling', 'varsity'].map((n) => on(n, { pad: 0, bg: '#fff', flat: 1 })), { cols: 6, rows: 1, gap: 0, bg: '#fff' })), s: say([0, 12, 2, 1], ...line('shop')),
        f1: fact([0, 5, 3, 1], 'I designed the logic', 'that decides who sees what.'), f2: fact([5, 4, 3, 1], 'Everyone visits the same address,', 'and the stories are what change.'), next: next([9, 3, 3, 1], 'field') } }, field: full('field', 'A personalized Nordstrom homepage on a laptop in a field of daisies', [[.45, .5, 2700]], 'phone'),
      phone: { main: 'a', cells: {
        a: at([0, 7, 0, 3], ['grass', .5, .5, 1]), b: at([7, 5, 0, 2], restack(TALL)), s: say([7, 5, 2, 1], ...line('phone'), ['#3E4412', '#F0EFD6']),
        f1: fact([0, 5, 3, 1], 'The pictures and the products stay,', 'in a new order.'), f2: fact([5, 4, 3, 1], 'A large picture still opens the page,', 'with the products underneath.'), next: next([9, 3, 3, 1], 'prod') } },
      prod: { main: 'a', cells: {
        a: at([0, 12, 0, 2], wall(PR(['heel', 'bag', 'moto', 'sling', 'varsity', 'pashli']), { cols: 3, rows: 2, gap: 0, ms: 9e5, bg: '#fff' })), s: say([0, 7, 2, 1], 'The photography', 'Any of these shots can go in any tile,', 'because I directed the photography and the layouts together.'), b: at([7, 5, 2, 1], cam('women', [[.55, .7, 1.35, 1900], [.55, .97, 1.35, 1700]])),
        f1: fact([0, 4, 3, 1], 'Every product was shot on white from one eye level,', 'with no props.'), f2: fact([4, 4, 3, 1], 'A fashion story and a row of products', 'look like one shoot.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { field: ['#615D24'], tiles: ['#D7C572', '#1E1C08', '#7D7220'], shop: ['#E07A6B', '#2A0D08', '#B2453A'], phone: ['#3E4412'], prod: ['#FFFFFF', '#111111', '#A62A2A'] },
    keys: { tiles: ['Design Systems', 'Modular'], shop: ['Personalization', 'Ecommerce'], phone: ['Responsive Design'], prod: ['Photo Direction', 'Art Direction'] },
    of: [[/photo|product|shadow|white/, 'prod'], [/phone|screen|resiz/, 'phone'], [/shopper|customer|personal/, 'shop'], [/tile|merchandiser/, 'tiles']],
  };
});

/* Nordstrom, the content framework. The point: it named things, and the names stuck. A pile of stories, then the same stories in sections. */
KX.study('nordstrom-framework', ({ ph, flip, pair, wall, num, dom, src, loop, still, list }) => {
  const A = 1817 / 1700, ROW = [['What’s Now', [[.486, .2045, 4.12], [.8714, .4251, 8.4], [.8786, .5368, 10.8], [.7986, .8356, 6.9], [.118, .7727, 5.4]]], ['On Our List', [[.807, .123, 8.4], [.788, .232, 10.8], [.9293, .232, 10.8], [.357, .7888, 5.5], [.5986, .7821, 6.4]]], ['Wear to Where', [[.12, .1751, 4.65], [.1429, .5174, 4.15], [.4193, .4579, 8.2], [.56, .21, 3.7, 'where', 1382 / 2073]]]];
  const BITS = ROW.flatMap(([, r], j) => Array.from({ length: 8 }, (_, i) => ({ j, i, c: r[(i * (j + 1) + j) % r.length] })).map((b, i) => ({ ...b, c: r[i % r.length] }))), rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const sort = (o = {}) => dom(`<div class="kxs">${BITS.map((b, n) => `<div class="kxs-i" style="background-image:url(${src(b.c[3] || 'wall')});z-index:${1 + Math.floor(rnd(n + 40) * 9)}"></div>`).join('')}${ROW.map(([n]) => `<div class="kxs-l">${n}</div>`).join('')}</div>`, { bg: '#FFFFFF', fg: '#141414', ...o,
    size(e, w, h) { const b = e.firstElementChild, X = [...b.querySelectorAll('.kxs-i')], L = [...b.querySelectorAll('.kxs-l')], T = o.top || 12, rh = (h - T - 12) / 3, lb = 28, s = rh - lb - 8, g = 6; L.forEach((l, j) => { l.style.top = T + j * rh + 4 + 'px'; });
      X.forEach((x, n) => { const [cx, cy, z, , a = A] = BITS[n].c; x.style.width = x.style.height = s + 'px'; x.style.backgroundSize = `${s * z}px auto`; x.style.backgroundPosition = `${-(cx * s * z - s / 2)}px ${-(cy * s * z * a - s / 2)}px`; });
      e._s = (k) => { b.classList.toggle('in', !!k); X.forEach((x, n) => { const { j, i } = BITS[n]; x.style.transitionDelay = k ? n * 14 + 'ms' : (n % 7) * 18 + 'ms'; x.style.transform = k ? `translate(${16 + i * (s + g)}px, ${T + j * rh + lb}px)` : `translate(${rnd(n) * (w + s * .4) - s * .5}px, ${rnd(n + 90) * (h + s * .2) - s * .4}px)`; }); }; e._s(e._k == null ? 1 : e._k); },
    run: (e) => loop(o.ms || 2500, (i) => { e._k = still() ? 1 : i % 2; e._s(e._k); }) });
  /* the phone on the turntable, one photograph with each section's cover on the screen in turn */
  const turn = () => flip(['turn-now', 'turn', 'turn-where'].map((x) => ph(x, .54, .5, 1, { flat: 1 })), { ms: 2400, mv: 900, dir: 'left' });
  return {
    name: 'Nordstrom framework', sub: 'Content strategy, naming, design', black: '#2B2623', dot: '#D9B48C', front: 'c', wipe: ['left', 'right'],
    names: { pile: 'Before', names: 'Three names', use: 'In use', plan: 'Two years on' }, short: { pile: 'Before', names: 'The names', use: 'In use', plan: 'The result' }, 
    open: { word: 'Sorted', pic: turn(), bg: '#6E706E', wc: '#FFFFFF', ink: 'none' },
    story: [
      ['os', 'Nordstrom framework', 'Nordstrom was publishing more stories than customers could follow.', 'I designed the framework that sorted them.', ''],
      ['pile', 'Before', 'New arrivals, brand launches and seasonal stories', 'were all fighting for one homepage.', ['wall', .47, .2]],
      ['names', 'Three names', 'I sorted everything into three sections', 'and gave each one a name and an icon.', ['now', .15, .4]],
      ['use', 'In use', 'Homepage and email stories ran under a section’s name and icon,', 'and customers knew what they were opening.', ['typing', .3, .5]],
      ['plan', 'Two years on', 'Content engagement rose 22% over two years,', 'and conversion 4% across every digital channel.', ['turn', .5, .4]],
    ],
    copy: [['', 'Three teams were filling one homepage,', 'with no structure for any of it.'], ['names', 'I designed a framework of three named sections, modeled on a magazine,', 'and pitched it to merchandising, marketing and editorial.'], ['use', 'Every story went under one of the three,', 'on the homepage, in email and on landing pages.'], ['plan', 'Over two years, engagement with the content rose 22%', 'and conversion rose 4%.']],
    notes: [['I came up with it, pitched it', 'and designed it.'], ['Each team kept its own stories', 'and gave up its own way of filing them.']],
    scenes: { pile: sort({ top: 40, ink: 'none' }), names: wall(['now', 'list', 'where'].map((n) => ph(n, .5, .5, 1, { flat: 1 })), { cols: 1, rows: 2, ms: 2000, dir: ['left', 'right'], ink: 'none' }), use: pair('typing', 'hand', { ink: 'none' }), plan: pair('lap', 'list', { ink: 'none' }) },
    face: { os: flip([['now', .4, .5, 1], ['list', .5, .5, 1], ['where', .5, .5, 1]], { ms: 1500, dir: ['left', 'right'] }), pile: ph('wall', .35, .75, 1.5), names: list(['What’s Now', 'On Our List', 'Wear to Where'], { big: 1, ms: 1200, bg: '#141414', fg: '#F6F1E9' }), use: ph('hand', .5, .4, 1.3), plan: num(22, { suf: '%', pre: '+', bg: '#141414', fg: '#F6F1E9', t: 'Content engagement, over two years' }) },
    tiles: { pile: ['wall', .48, .205, 2.7], names: ['now', .1, .4, 1], use: ['typing', .35, .5, 1.3], plan: ['list', .6, .35, 1.2] },
    pages: ({ at, say, fact, next, end, line, full }) => ({
      pile: { main: 'a', cells: {
        a: at([0, 12, 0, 2], sort()), s: say([0, 8, 2, 1], ...line('pile')), b: at([8, 4, 2, 1], ['wall', .5, .3, 1]),
        f1: fact([0, 5, 3, 1], 'Merchandising, marketing and editorial each had stories to run,', 'and a case for going first.'), f2: fact([5, 4, 3, 1], 'Email ran on one calendar and landing pages on another.', 'Customers got both.'), next: next([9, 3, 3, 1], 'names') } },
      names: { main: 'a', cells: {
        a: at([0, 6, 0, 2], list(['What’s Now', 'On Our List', 'Wear to Where'], { big: 1, ms: 1200, bg: '#141414', fg: '#F6F1E9' })), b: at([6, 6, 0, 1], ['list', .53, .4, 1]), c: at([6, 3, 1, 1], ['now', .5, .42, 1]), d: at([9, 3, 1, 1], ['where', .55, .45, 1]), s: say([0, 12, 2, 1], ...line('names')),
        f1: fact([0, 5, 3, 1], 'The names read like a contents page,', 'What’s Now and On Our List among them.'), f2: fact([5, 4, 3, 1], 'Wear to Where', 'covered occasion dressing.'), next: next([9, 3, 3, 1], 'use') } },
      
      use: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['typing', .5, .5, 1]), b: at([7, 5, 2, 1], ['hand', .5, .5, 1]), s: say([0, 7, 2, 1], ...line('use')),
        f1: fact([0, 5, 3, 1], 'Some sections earned', 'landing pages of their own.'), f2: fact([5, 4, 3, 1], 'All three share one typeface,', 'and the icons tell them apart.'), next: next([9, 3, 3, 1], 'plan') } },
      plan: { main: 'a', cells: {
        a: at([0, 8, 0, 3], turn()), b: at([8, 4, 2, 1], num(22, { suf: '%', pre: '+', bg: '#141414', fg: '#F6F1E9', t: 'Content engagement, over two years' })), s: say([8, 4, 0, 2], 'Two years on', 'The framework changed how the teams planned,', 'with every story assigned a section in the brief.'),
        f1: fact([0, 4, 3, 1], 'The names were in use in meetings', 'before customers ever saw them.'), f2: fact([4, 4, 3, 1], 'People also spent longer', 'on the site and in the app.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { pile: ['#FFFFFF', '#141414', '#7A5B44'], names: ['#1F3A56'], turn: ['#4A4E40'], use: ['#6B5A4C'], plan: ['#141414', '#F3EDE4', '#96683A'] },
    keys: { pile: ['Content Strategy'], names: ['Naming', 'Iconography'], use: ['Ecommerce', 'Email Design'], plan: ['Content Strategy'] },
    of: [[/22|engagement|calendar|planning/, 'plan'], [/name|icon|mark|section/, 'names'], [/email|landing|module/, 'use'], [/pile|sort|stor/, 'pile']],
  };
});

/* Nordstrom beauty. The point: every story could be shopped from where you were reading it. */
KX.study('nordstrom-beauty', ({ cam, ph, on, flip, tall, num, set, dom, src, ar, loop, still, script }) => {
  const SH = [[.1, .36, '#F0913A'], [.3, .5, '#E4522E'], [.5, .62, '#C92A40'], [.7, .4, '#CC3A74'], [.9, .6, '#7E2680']];
  /* the card is the shade you are on: it walks through them by itself, and a pointer on it picks the nearest one */
  const shade = (o = {}) => dom('<div class="kxg"></div><div class="kxg-b"><div class="kxg-d"></div></div>', { bg: '#E4522E', fg: '#fff', ...o, size(e, w, h) { const b = e.querySelector('.kxg-b'), T = o.l ? h * .5 : 16, F = o.t ? 60 : 16; b.style.top = Math.max(T, h - F - Math.min(h * .5, 190)) + 'px'; b.style.bottom = F + 'px'; e._g = (k) => { const [x, y, c] = SH[k % SH.length], d = b.firstElementChild; d.style.left = x * 100 + '%'; d.style.top = y * 100 + '%'; d.style.background = c; e.querySelector('.kxg').style.background = c; if (o.wear) wear(k); }; e._g(e._k == null ? (o.q || [0])[0] : e._k); }, run(e) { let hold = 0;
    e.addEventListener('pointermove', (ev) => { const r = e.querySelector('.kxg-b').getBoundingClientRect(), px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height; if (px < -.05 || px > 1.05 || py < -.1 || py > 1.1) return; let b = 0, m = 9; SH.forEach(([x, y], j) => { const d = Math.hypot(x - px, (y - py) * .6); if (d < m) { m = d; b = j; } }); hold = performance.now() + 2500; if (e._k !== b) { e._k = b; e._g(b); } });
    const Q = o.q || SH.map((_, i) => i); let qi = -1; return loop(o.ms || 1500, () => { if (performance.now() < hold) return; qi = (qi + 1) % Q.length; e._k = Q[qi]; e._g(e._k); }); } });
  /* the lipstick and the selfie, each photographed once and tinted in all five shades. they follow the shade card, whoever moves it */
  let cur = 2; const worn = new Set(), wear = (k) => { cur = k % SH.length; worn.forEach((f) => f(cur)); };
  const tint = (n, x, y, o = {}) => { const P = SH.map((_, i) => ph(n + i, x, y, 1, { flat: 1 })); return dom(() => P.map((p) => `<div class="kx-f kxg-t">${p.html()}</div>`).join(''), { ...o, size(e, w, h) { const X = [...e.querySelectorAll('.kxg-t')]; X.forEach((x, i) => P[i].size(x, w, h)); e._t = (k) => X.forEach((x, i) => x.classList.toggle('on', i === k)); e._t(cur); }, run: (e) => ({ on() { worn.add(e._t); e._t(cur); }, off() { worn.delete(e._t); } }) }); };
  /* the product comes in from the side and the story stays where it was */
  const draw = (o = {}) => { const base = ph('hub', .5, .38, 1, { flat: 1 }); return dom(() => `<div class="kxd-p">${base.html()}</div><div class="kxd-d"><img src="${src('drawer')}" alt=""></div>`, { bg: '#fff', fg: '#111', ...o, size(e, w, h) { const p = e.querySelector('.kxd-p'), d = e.querySelector('.kxd-d'); base.size(p, w, h); d.style.width = Math.min(w * .5, h * ar('drawer')) + 'px'; d.style.height = h + 'px'; d.firstElementChild.style.marginTop = '44px'; }, run: (e) => { const p = e.querySelector('.kxd-p'); return loop(o.ms || 2300, (i) => p.classList.toggle('in', still() || i % 2 === 0)); } }); };
  /* the stories as the phone showed them, side by side and running off the foot of the card */
  const phones = (ns, bg) => { const w = [0, .34, .34, .27, .21][ns.length], g = (1 - w * ns.length) / (ns.length + 1); return set(ns.map((n, i) => [ph(n, .5, 0, 1), { cx: g + w / 2 + i * (w + g), y: .12, w, ar: 558 / 1271, ph: 1 }]), { bg }); };
  return {
    name: 'Nordstrom beauty', sub: 'Product, UX and visual design', black: '#2B1714', dot: '#F08A5B', front: 'f', wipe: ['up', 'left'],
    names: { table: 'The hub', hub: 'The templates', selfie: 'The try-on', try: 'Every shade', draw: 'The drawer' }, short: { hub: 'The stories', try: 'The try-on' }, host: { table: 'hub', selfie: 'try', num: 'draw' },
    open: { word: 'Beauty', pic: ph('table', .5, .5, 1, { flat: 1 }), bg: '#8C8B8A', wc: '#D9542F', ink: 'none', y: 0, top: 60 },
    story: [
      ['os', 'Nordstrom beauty', 'I led the design of a beauty hub for Nordstrom', 'where customers could read a story, try on a shade and buy it on one page.', ''],
      ['hub', 'The templates', 'I handed merchandising three templates,', 'and they ran the hub for three seasons before anyone asked for a layout change.', ['hub', .2, .4]],
      ['try', 'The try-on', 'Customers tried on lipstick with a selfie', 'and bought the shade from there.', ['tryon', .5, .4]],
      ['draw', 'The drawer', 'Products open in a drawer beside the story,', 'with the reviews, the price and add to bag inside.', ['drawer', .5, .5]],
      ['num', 'Adds to bag', 'Adds to bag rose 12% over a four-week test.', 'Time on the page went up with it.', ['glow', .6, .2]],
    ],
    copy: [['', 'New beauty products launch every week,', 'and a finished story goes out of date about as fast.'], ['hub', 'I led the design of a hub on three templates,', 'where merchandisers change the products and leave the layout alone.'], ['try', 'Customers could try a shade on their own face', 'and add it to the bag from there.'], ['draw', 'It ran through three seasons', 'and raised adds to bag by 12% in a four-week test.']],
    notes: [['I led the team that designed the templates,', 'the try-on and the drawer.'], ['“Lips That Pop” and “Get That Glow” read as stories first,', 'with everything in them for sale.']],
    scenes: { hub: ph('lap', .5, .5, 1, { ink: 'none' }), try: ph('tryon', .5, .5, 1, { ink: 'none' }), draw: draw({ ink: 'none' }), num: ph('lips', .5, .42, 1, { bg: '#F2F2F2', ink: 'none' }) },
    face: { os: ph('hub', .5, .5, 1), hub: phones(['glow', 'serum', 'glowp'], '#E9D9D0'), try: shade({ t: ['Select your color', 'Every one is a product'], w: 0 }), draw: phones(['drawer', 'glowp'], '#D9542F'), num: num(12, { suf: '%', bg: '#D9542F', fg: '#fff', t: 'More adds to bag, over four weeks' }) },
    tiles: { hub: ['hub', .82, .42, 2], try: ['tryon', .57, .38, 1.5], draw: ['drawer', .5, .4, 1] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      table: full('lap', 'The beauty hub open on a laptop on a gray chair, with lipstick, a serum and blush on the page', [[.5, .5, 2700]], 'hub'),
      hub: { main: 'a', cells: {
        a: at([0, 12, 0, 2], phones(['glow', 'serum', 'glowp', 'drawer'], '#E9D9D0')), s: say([0, 7, 2, 1], 'The templates', 'A new product goes into a template', 'without a designer opening the page.'), c: at([7, 5, 2, 1], ['hub', .5, .5, 1]),
        f1: fact([0, 5, 3, 1], 'Merchandising changes the product,', 'and the price, the copy and the photo update with it.'), f2: fact([5, 4, 3, 1], 'Each story gets its own headline and photography', 'on top of the template.'), next: next([9, 3, 3, 1], 'selfie') } },
      selfie: full('tryon', 'The try-on open on a phone, with a selfie, the color gradient and the lipstick under it', [[.56, .5, 2700]], 'try'),
      try: { main: 'a', cells: {
        a: at([0, 6, 0, 2], tint('bul', .5, .5, { bg: '#fff' })), b: at([6, 6, 0, 2], tint('lip', .5, .5)), c: at([0, 12, 2, 1], shade({ l: 'Select your color', q: [2, 3, 4, 0, 1], ms: 2000, wear: 1 })), s: say([0, 12, 2, 1], ...line('try')),
        f1: fact([0, 5, 3, 1], 'Customers drag across a color gradient,', 'and every shade on it is a lipstick Nordstrom sold.'), f2: fact([5, 4, 3, 1], 'We launched it for lips', 'and built it to take eyes, cheeks and nails next.'), next: next([9, 3, 3, 1], 'draw') } },
      draw: { main: 'a', cells: {
        a: at([0, 12, 0, 2], draw()), s: say([0, 7, 2, 1], 'The drawer', 'Products open in a drawer,', 'and the story stays on screen.'), n: at([7, 5, 2, 1], num(12, { suf: '%', bg: '#D9542F', fg: '#fff', t: 'More adds to bag, over four weeks' })),
        f1: fact([0, 4, 3, 1], 'The numbers came in by story,', 'and merchandising could see which ones sold.'), f2: fact([4, 4, 3, 1], 'Reviews sit in there as well,', 'for anyone who wants a second opinion.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { table: ['#B0453A'], hub: ['#E9B9AE', '#2B1210', '#B0453A'], selfie: ['#3A3634'], try: ['#C92A40'], draw: ['#787878'] },
    keys: { hub: ['Ecommerce', 'Editorial Templates'], try: ['Personalization', 'UX Design'], draw: ['UX Design', 'Ecommerce'] },
    of: [[/try-on|selfie|shade|gradient/, 'try'], [/drawer|bag|12/, 'draw'], [/template|merchand|story|stories/, 'hub']],
  };
});
