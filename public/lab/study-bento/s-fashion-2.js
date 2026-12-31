/* Loved by Nordstrom. The point: a heart everybody already knew did the work of a campaign. So the hearts fill in, in the black they are drawn in. */
KX.study('loved-by-nordstrom', ({ ph, flip, svg, set, wall, dom, src, loop, still }) => {
  const HRT = 'M12 21.2S3.1 15.600 1.300 10.300C.1 6.600 2.300 3.200 5.900 3c2.500-.1 4.700 1.300 6.100 3.600C13.400 4.300 15.600 2.900 18.100 3c3.600.2 5.800 3.600 4.600 7.300C20.900 15.600 12 21.200 12 21.200z';
  const INK = '#111111';
  /* where the heart sits on each tile, in shares of the tile */
  const AT = { ...Object.fromEntries(['helmut', 'red', 'chloe', 'great', 'moto', 'saddle', 'tibi', 'frame'].map((n) => [n, [.5, .7737, .066]])), fur: [.5, .7969, .076], port: [.5, .7969, .076] };
  const like = (n) => { const [x, y, w] = AT[n]; return `<svg class="kxh-t" viewBox="0 0 24 24" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%"><path d="${HRT}" fill="${INK}"/></svg>`; };
  const tile = (n, o = {}) => ph(n, .5, .5, 1, { over: like(n), bg: '#fff', fg: '#111', flat: 1, ...o });
  /* the whole tile on white in a card of any shape, so the label's name and Nordstrom's are never cut. bare = without the filled heart */
  const SHAPE = { fur: 1000 / 1398, port: 1000 / 1398 };
  const whole = (n, bare) => { const A = SHAPE[n] || 500 / 654; return set([[bare ? ph(n, .5, .5, 1, { bg: '#fff', flat: 1 }) : tile(n), (w, h) => ({ w: Math.min(w, h * A) / w, ar: A, cx: .5, cy: .5 })]], { bg: '#fff', fg: '#111', in: false }); };
  /* large black hearts, packed so that they touch: side to side, and each row resting on the shoulders of the next. a few of them open onto the photographs */
  const PIC = ['port', 'great', 'fur', 'red', 'chloe', 'helmut', 'moto', 'frame', 'saddle', 'tibi'], CROP = (n) => SHAPE[n] ? [.036, 198 / 1398, .928] : [.084, 100 / 654, .832];
  const hearts = (o = {}) => { const U = 'kh' + Math.random().toString(36).slice(2, 7); return svg((w, h) => {
    const c = o.cols || 3, W = w / c, k = W / 21.94, P = 14.75 * k, r = Math.ceil(h / P) + 1, y0 = (h - (r - 1) * P) / 2 - 11 * k; let t = `<defs><clipPath id="${U}"><path d="${HRT}"/></clipPath></defs>`;
    for (let y = 0; y < r; y++) for (let x = y % 2 ? -1 : 0; x < c; x++) { const n = PIC[(x * 3 + y * 4 + 3 + (o.from || 0)) % PIC.length], [a, b, q] = CROP(n), A = SHAPE[n] || 500 / 654, z = 22.6 / q;
      t += `<g transform="translate(${((x + (y % 2) / 2) * W - 1.03 * k).toFixed(2)} ${(y0 + y * P).toFixed(2)}) scale(${k.toFixed(4)})"><path d="${HRT}" fill="${INK}"/><g class="kxh-p" data-x="${x}" data-y="${y}" clip-path="url(#${U})"><image href="${src(n)}" x="${(.7 - a * z).toFixed(2)}" y="${(2.4 - b * z / A).toFixed(2)}" width="${z.toFixed(2)}" height="${(z / A).toFixed(2)}"/></g></g>`; }
    return t; }, { bg: '#fff', fg: '#111', cls: 'kxh', ms: 1700, ...o, go(s, k) { s.querySelectorAll('.kxh-p').forEach((p) => { const x = +p.dataset.x, y = +p.dataset.y; p.style.transitionDelay = (x + y) * 60 + 'ms'; p.classList.toggle('on', (x * 2 + y * 3 + k * 2 + 2) % 5 === 0); }); } }); };
  /* the small tiles as one dense pattern, since most of them are too low in resolution to run large. the hearts fill in across it. cols = tiles across */
  const HN = (n, x, y) => { const [a, b, w] = AT[n]; return `<svg class="kxh-n" viewBox="0 0 24 24" data-x="${x}" data-y="${y}" style="left:${a * 100}%;top:${b * 100}%;width:${w * 100}%"><path d="${HRT}" fill="${INK}"/></svg>`; };
  const pattern = (o = {}) => dom('<div class="kxh-w"></div>', { bg: '#fff', fg: '#111', ...o,
    size(e, w, h) { const b = e.querySelector('.kxh-w'), A = 500 / 654, c = o.cols || 7, W = w / c, H = W / A, r = Math.ceil(h / H), k = `${c}x${r}`; if (b._k !== k) { b._k = k; b.innerHTML = Array.from({ length: c * r }, (_, i) => { const x = i % c, y = Math.floor(i / c), n = T[(x + y * 3) % T.length]; return `<div><b><img src="${src(n)}" alt="">${HN(n, x, y)}</b></div>`; }).join(''); }
      [...b.children].forEach((d, i) => { d.style.cssText = `width:${W}px;height:${H}px;left:${(i % c) * W}px;top:${Math.floor(i / c) * H}px`; });
      e._s = (s) => b.querySelectorAll('.kxh-n').forEach((v) => { const x = +v.dataset.x, y = +v.dataset.y; v.style.transitionDelay = (x + y) * 45 + 'ms'; v.classList.toggle('on', [(x + y) % 3 === 0, (x + y) % 3 !== 2, true, (x + y) % 2 === 0][s % 4]); }); e._s(e._n || 0); },
    run: (e) => loop(o.ms || 1900, (i) => { e._n = i; e._s(i); }) });
  /* on a phone: one large heart. It turns over, black, a label's picture, black, the next (31 Dec 2026, his "a single larger heart and we flip the images inside of it") */
  const heart1 = () => { const O = ['red', 'fur', 'moto', 'great', 'chloe', 'port', 'helmut', 'saddle']; return dom(() => { const U = 'k1' + Math.random().toString(36).slice(2, 7); return `<div class="kxh-1"><svg viewBox="0 0 24 24"><defs><clipPath id="${U}"><path d="${HRT}"/></clipPath></defs><path d="${HRT}" fill="${INK}"/><g clip-path="url(#${U})" style="visibility:hidden">${O.map((n) => { const [a, b, q] = CROP(n), A = SHAPE[n] || 500 / 654, z = 23 / q; return `<image href="${src(n)}" x="${(.5 - a * z).toFixed(2)}" y="${(1.6 - b * z / A).toFixed(2)}" width="${z.toFixed(2)}" height="${(z / A).toFixed(2)}" style="visibility:hidden"/>`; }).join('')}</g></svg></div>`; }, { bg: '#fff', fg: '#111',
    size(e, w, h) { const b = e.querySelector('.kxh-1'), z = Math.min(w, h) * .82; b.style.cssText = `position:absolute;left:${(w - z) / 2}px;top:${(h - z) / 2}px;width:${z}px;height:${z}px`; },
    run(e) { const v = e.querySelector('svg'), I = [...v.querySelectorAll('image')]; let at = 0; const face = (k) => I.forEach((m, j) => { m.style.visibility = k % 2 && j === (k >> 1) % I.length ? 'visible' : 'hidden'; });
      return loop(1250, (i) => { if (still()) { face(1); return; } if (!i) { face(at); return; } at++; const p = 'perspective(900px) ', T = [{ transform: p + 'rotateY(0deg)', easing: 'cubic-bezier(.6, 0, 1, .6)' }, { transform: p + 'rotateY(90deg)' }]; v.animate(T, { duration: 260 }).finished.then(() => { face(at); v.animate([{ transform: p + 'rotateY(-90deg)', easing: 'cubic-bezier(0, .5, .2, 1)' }, { transform: p + 'rotateY(0deg)' }], { duration: 420 }); }, () => {}); }); } }); };
  const T = ['great', 'chloe', 'helmut', 'moto', 'red', 'saddle', 'frame', 'tibi'];
  return {
    phone: { 'heart/b': heart1() },
    name: 'Loved by Nordstrom', sub: 'Creative direction, campaign system', black: '#2A272B', dot: '#FFFFFF', front: 'c', wipe: ['iris', 'up', 'left'],
    names: { heart: 'The heart', tile: 'One tile', tier: 'The lead spot', feed: 'In the feed', place: 'Everywhere it ran' }, short: { heart: 'The heart', tile: 'The tile', tier: 'Lead spot', place: 'Everywhere' }, host: { feed: 'place' },
    open: { word: 'Loved', pic: ph('tablet', .5, .5, 1, { flat: 1 }), bg: '#6B5636', wc: '#FFFFFF', ink: 'w' },
    story: [
      ['os', 'Loved by Nordstrom', 'I led a campaign that put smaller designer labels', 'in front of Nordstrom’s customers.', ''],
      ['heart', 'The heart', 'The heart came from Instagram,', 'and everyone already knew what it meant.', ['fur', .5, .8]],
      ['tile', 'One tile', 'The tile worked for every label,', 'using photography each of them already had.', ['great', .5, .4]],
      ['tier', 'The lead spot', 'The lead spot went to one brand at a time,', 'with bigger, closer crops.', ['port', .5, .4]],
      ['place', 'Everywhere it ran', 'The heart ran in the feed, in email, online', 'and in the stores.', ['trench-r', .55, .5]],
    ],
    copy: [['', 'Nordstrom wanted its smaller designer labels noticed,', 'in the stores and online.'], ['heart', 'I borrowed the heart from Instagram and built a campaign on it,', 'with one tile for every label.'], ['tile', 'Merchandisers added brands every week', 'without writing a creative brief.'], ['place', 'It posted the second-highest engagement', 'in Nordstrom’s CRM program.']],
    notes: [['Creative direction and the tile', 'were mine.'], ['The idea didn’t change for two years,', 'whichever label was in the tile.']],
    scenes: { heart: flip([whole('fur')], { ink: 'none', bg: '#fff' }), tile: pattern({ cols: 5, ink: 'none' }), tier: flip([whole('fur'), whole('port')], { ms: 1800, dir: 'left', ink: 'none', bg: '#fff' }), place: ph('trench-r', .54, .5, 1, { ink: 'none' }) },
    face: { os: ph('trench-r', .57, .45, 1.25), heart: hearts({ cols: 2 }), tile: wall(T.map((n) => whole(n, 1)), { cols: 3, rows: 2, gap: 4, ms: 1100, bg: '#fff' }), tier: wall(T.map((n) => whole(n, 1)), { cols: 3, rows: 2, gap: 4, ms: 900, bg: '#fff', order: [4, 1, 3, 0, 5, 2] }), place: ph('tablet', .5, .62, 1.15) },
    tiles: { heart: ['port', .5, .767, 2.8], tile: ['chloe', .5, .4, 1.2], tier: ['port', .5, .4, 1.1], place: ['trench-r', .57, .45, 1.6] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      heart: { main: 'a', cells: {
        a: at([0, 7, 0, 3], whole('fur')), b: at([7, 5, 0, 2], hearts({ cols: 3, from: 2 })), s: say([7, 5, 2, 1], ...line('heart'), [INK, '#fff']),
        f1: fact([0, 5, 3, 1], 'Customers were already tapping it all day', 'without thinking about it.'), f2: fact([5, 4, 3, 1], 'We ran the tiles on Instagram too,', 'back where the heart came from.'), next: next([9, 3, 3, 1], 'tile') } },
      tile: { main: 'a', cells: {
        a: at([0, 12, 0, 3], pattern()), s: say([0, 12, 2, 1], ...line('tile')),
        f1: fact([0, 5, 3, 1], 'Helmut Lang shoots cold and minimal, The Great shoots warm,', 'and the tile suits both.'), f2: fact([5, 4, 3, 1], 'A small label could be in the campaign', 'without paying for a shoot.'), next: next([9, 3, 3, 1], 'tier') } },
      tier: { main: 'a', cells: {
        a: at([0, 6, 0, 2], whole('fur')), b: at([6, 6, 0, 2], whole('port')), c: at([7, 5, 2, 1], wall(T.map((n) => whole(n, 1)), { cols: 2, rows: 1, gap: 4, ms: 1100, bg: '#fff' })), s: say([0, 7, 2, 1], ...line('tier')),
        f1: fact([0, 5, 3, 1], 'Moving a brand up was a merchandiser’s call,', 'with no redesign behind it.'), f2: fact([5, 4, 3, 1], 'TIBI got the lead spot,', 'with the fur coat at full page.'), next: next([9, 3, 3, 1], 'feed') } },
      feed: full('trench-r', 'A TIBI tile, Loved by Nordstrom, in an Instagram feed on a phone in the fold of a trench coat', [[.56, .5, 2700]], 'place'),
      place: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['cord', .5, .5, 1]), s: say([0, 7, 2, 1], 'Everywhere it ran', 'The heart ran everywhere a customer might look,', 'and only one CRM program at Nordstrom had higher engagement.'), b: at([7, 5, 2, 1], wall(T.map((n) => whole(n, 1)), { cols: 4, rows: 1, gap: 4, ms: 1200, bg: '#fff' })),
        f1: fact([0, 4, 3, 1], 'I set the rules once,', 'and the merchandising team ran it for two years.'), f2: fact([4, 4, 3, 1], 'Helmut Lang, The Great, See by Chloé and TIBI', 'all went out with a heart on them.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { heart: [INK, '#FFFFFF', INK], tile: ['#D9C7B4', '#2A2119', '#8A6A4C'], tier: ['#BBAA8B', '#241D10', '#7C6A45'], feed: ['#B69A78', '#241A0E', '#83633D'], place: ['#605C66'] },
    keys: { heart: ['Campaigns', 'Social Media'], tile: ['Design Systems'], tier: ['Merchandising'], place: ['Omnichannel', 'Email Design'] },
    of: [[/heart|instagram/, 'heart'], [/tile|template|grid|icon/, 'tile'], [/tier|tibi|priority/, 'tier'], [/window|feed|social|email|channel/, 'place']],
  };
});

/* Jeffrey, the first online store. The point: the homepage changed as often as the store floor, inside a frame that never moved. */
KX.study('jeffrey-ecommerce', ({ ph, flip, tall, dom, src, ar, set, reel }) => {
  /* the phone holds still and the screens go by in it, one at a time */
  const phone = () => set([[flip(['s-home', 's-shoes', 's-rtw', 's-story', 's-bag'].map((n) => ph(n, .5, 0, 1, { flat: 1, bg: '#fff' })), { ms: 2100, dir: 'left', bg: '#fff' }), { ph: 1, sh: 1, cx: .5, cy: .5, h: .88, ar: 566 / 1354 }]], { bg: '#F1F1EE' });
  const HP = [['dries', 'Dries Van Noten'], ['val', 'Valentino'], ['vet', 'Vetements'], ['candy', 'Candy Crush'], ['summer', 'Summer shoes'], ['loewe', 'Loewe']];
  const take = (o = {}) => { const m = flip(HP.slice(o.from || 0).concat(HP.slice(0, o.from || 0)).map(([n]) => ph(n, .5, .5, 1, { flat: 1 })), { ms: o.ms || 1700, dir: o.dir || ['left', 'up'] }); return dom(() => `<div class="kxj"><img src="${src('mast')}" alt=""><div class="kx-f kxj-m">${m.html()}</div></div>`, { bg: '#fff', fg: '#111', ...o,
    size(e, w, h) { const b = e.querySelector('.kxj'), a = b.querySelector(':scope > img'), T = w / ar('mast') * .9; a.style.top = '0'; const f = b.querySelector(':scope > .kxj-m'); f.style.cssText = `top:${T}px;left:0;width:${w}px;height:${h - T}px`; m.size(f, w, h - T); }, run: (e) => m.run(e.querySelector('.kxj-m')) }); };
  return {
    name: 'Jeffrey NYC', sub: 'Digital strategy, brand, ecommerce', black: '#111111', dot: '#FFFF40', cream: '#FFFF40', front: 'a', wipe: ['left', 'up'],
    names: { home: 'The homepage', daisy: 'The Valentino takeover', floor: 'The store floor', pdp: 'Product pages', mark: 'What stayed fixed' }, short: { home: 'The homepage', floor: 'The floor', pdp: 'Product pages', mark: 'The frame' }, host: { daisy: 'home' },
    open: { word: '<i>Jeffrey</i>', pic: ph('sl', .5, .5, 1, { flat: 1 }), bg: '#FFFF40', wc: '#FFFF40', ink: 'none', ls: '-.05em' },
    story: [
      ['os', 'Jeffrey NYC', 'I led strategy, brand and design for Jeffrey New York’s first online store.', 'Demand rose by $5 million.', ''],
      ['home', 'The homepage', 'We put the stories ahead of the selling,', 'and a designer launch took over the whole homepage for as long as it ran.', ['dries', .15, .4]],
      ['floor', 'The store floor', 'The store rearranged its floor every season,', 'and the site was designed to move with it.', ['summer', .15, .6]],
      ['pdp', 'Product pages', 'On product pages the clothes get the screen,', 'with price and details small at either side.', ['pdp', .5, .1]],
      ['mark', 'What stayed fixed', 'The stories changed every week,', 'inside a logo, a typeface and a grid that didn’t.', ['logo', .5, .5]],
    ],
    copy: [['', 'Jeffrey had never sold online,', 'and the store was closer to a gallery than a shop.'], ['home', 'I built the strategy with the buying team and pitched it to Jeffrey himself,', 'with the stories ahead of the selling.'], ['floor', 'Then came the brand, the site and a set of templates', 'that let merchandising rebuild the store with new photos and copy.'], ['mark', 'New stories went up every week from then on,', 'and the design underneath never had to change.']],
    notes: [['The buying team walked me through how the floor worked', 'before we drew a page.'], ['Every piece in the store was placed by hand,', 'and the site had to look just as considered.']],
    scenes: { home: take({ ink: 'none' }), floor: flip([ph('candy', 0, .5, 1, { flat: 1 }), ph('summer', .54, .5, 1, { flat: 1 })], { ms: 1900, dir: ['up', 'left'], ink: 'none' }), pdp: ph('pdp', .5, .1, 1, { ink: 'none' }), mark: ph('phone', .5, .5, 1, { ink: 'none' }) },
    face: { os: take({ ms: 1500 }), home: flip([['dries', .5, .5, 1], ['vet', .5, .5, 1], ['loewe', .5, .4, 1.2], ['val', .67, .5, 1]], { ms: 1500, dir: ['up', 'left'] }), floor: reel(['loewe', 'val', 'dries', 'vet'], { ms: 1300, gap: 6, bg: '#fff' }), pdp: ph('pdp', .5, .1, 1.25), mark: ph('logo', .5, .5, 1.25) },
    tiles: { home: ['dries', .72, .4, 1.1], floor: ['candy', .5, .6, 1.1], pdp: ['loewe', .55, .5, 1.1], mark: ['logo', .5, .5, 1.3] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      home: { main: 'a', cells: {
        a: at([0, 12, 0, 2], take()), s: say([0, 7, 2, 1], ...line('home')), b: at([7, 5, 2, 1], take({ from: 3, ms: 1500, dir: ['up', 'left'] })),
        f1: fact([0, 5, 3, 1], 'Dries Van Noten, Valentino, Vetements and Loewe', 'each had the homepage to themselves.'), f2: fact([5, 4, 3, 1], 'Between launches the homepage ran its own stories,', 'a Candy Crush shoe story among them.'), next: next([9, 3, 3, 1], 'daisy') } },
      daisy: full('daisy', 'The Valentino homepage on a laptop in long grass and daisies', [[.5, .5, 2700]], 'floor'),
      floor: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['candy', 0, .5, 1]), b: at([0, 4, 2, 1], ['/lab/study-bento/p/jeffrey-spring/sim.avif', .5, .5, 1, { ar: 1 }]), c: at([4, 4, 2, 1], ['summer', .27, .5, 1]), e: at([8, 4, 2, 1], ['loewe', .45, .5, 1]), s: say([0, 7, 2, 1], ...line('floor'), ['#FFFF40', '#111111']),
        f1: fact([0, 5, 3, 1], 'Culture gets a place in the main menu,', 'right beside Women.'), f2: fact([5, 4, 3, 1], 'Merchandising laid out each new season', 'with fresh photographs and copy.'), next: next([9, 3, 3, 1], 'pdp') } },
      pdp: { main: 'a', cells: {
        a: at([0, 6, 0, 3], tall('pdp', [0, .55, 1])), b: at([6, 6, 0, 2], phone()), s: say([6, 6, 2, 1], ...line('pdp')),
        f1: fact([0, 5, 3, 1], 'Products are grouped the way the buyers grouped them', 'on the store floor.'), f2: fact([5, 4, 3, 1], 'We prototyped every interaction', 'before the development partners built it.'), next: next([9, 3, 3, 1], 'mark') } },
      mark: { main: 'b', cells: {
        a: at([7, 5, 0, 2], ['logo', .5, .5, 1]), b: at([0, 7, 0, 3], ['phone', .5, .5, 1]), s: say([7, 5, 2, 1], 'What stayed fixed', 'The logo, the type and the grid held still,', 'and every new story already looked like Jeffrey.', 'sb-k'),
        f1: fact([0, 4, 3, 1], 'The yellow comes from the logo.', 'Every other bright color belongs to the clothes.'), f2: fact([4, 4, 3, 1], 'For the first time you could shop Jeffrey', 'without being in the store.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { home: ['#FFD400', '#1A1500', '#B58F00'], daisy: ['#D98CB3', '#2B0F1D', '#A84F7E'], floor: ['#FF8F8A', '#2C0807', '#D2453F'], pdp: ['#111111'], mark: ['#FFFF40', '#111111', '#111111'] },
    keys: { home: ['Ecommerce', 'Web Design'], floor: ['Digital Strategy', 'Merchandising'], pdp: ['UX Architecture', 'Ecommerce'], mark: ['Brand System'] },
    of: [[/homepage|launch|takeover/, 'home'], [/floor|gallery|buying|season|edit/, 'floor'], [/product page|checkout|wireframe|ux/, 'pdp'], [/type|wordmark|grid|brand system/, 'mark']],
  };
});

/* Jeffrey, spring. The point: leaves cropped until they were the location. The leaves hold still and the dress changes. */
KX.study('jeffrey-spring', ({ ph, on, flip, set, wall, tall }) => {
  const nm = (t, x, y, z) => `<svg class="kxj-t" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"><text x="${x}" y="${y}" text-anchor="middle" style="font:500 ${z || 5.4}px 'Avenir Next',sans-serif;letter-spacing:.24em;fill:#111">${t}</text></svg>`;
  const DR = [ph('d-sim', .5, .5, 1, { over: nm('SIMONE ROCHA', 51, 48), flat: 1, bg: '#fff' }), ph('d-val', .5, .5, 1, { over: nm('VALENTINO', 51, 48), flat: 1, bg: '#fff' }), ph('d-jw', .5, .5, 1, { over: nm('JW ANDERSON', 51, 48), flat: 1, bg: '#fff' })];
  /* the dress in its frame of leaves. the tile keeps its own shape in any card, so the name, the dress and Shop Now are never cut */
  const worn = (g, look) => set([[ph(g[0], g[1], g[2], g[3], { flat: 1 }), { x: 0, y: 0, w: 1, h: 1 }], [ph(look, .5, .5, 1, { flat: 1, bg: '#fff' }), (w, h) => { const W = Math.min(w * .78, h * .82 * .86); return { w: W / w, ar: .86, cx: .5, cy: .5 }; }]], { bg: '#1F3A20', in: false });
  const frame = (o = {}) => set([[flip([ph('leaf', 1, .5, 1, { flat: 1 }), ph('l-val', .5, .3, 1, { flat: 1 }), ph('palm', 0, .5, 1, { flat: 1 })], { ms: o.ms || 1900, dir: ['left', 'right'] }), { x: 0, y: 0, w: 1, h: 1 }], [flip(DR, { ms: o.ms || 1900, dir: ['up', 'left'], bg: '#fff' }), Object.assign((w, h) => { const W = Math.min(w * (1 - 2 * (o.ix || .08)), h * (1 - 2 * (o.iy || .08)) * 1.05); return { w: W / w, ar: 1.05, cx: .5, cy: .5 }; }, { z: 3 })]], { bg: '#1F3A20', in: false, ...o });
  return {
    /* on a phone the leaves fill the card and a look lies on them in its white block, as in the campaign's own pieces (31 Dec 2026, his "fill the space with greenery and drop a look on it") */
    phone: { lead: worn(['l-val', .3, .2, 1.1], 'd-jw'), 'leaf/c': worn(['l-val', .7, .95, 1.5], 'd-sim') },
    name: 'Jeffrey Spring Campaign', sub: 'Creative direction, campaign', black: '#16231A', dot: '#A9D08C', front: 'a', wipe: ['left', 'right'],
    names: { leaf: 'The leaves', lap: 'The homepage', swap: 'One template', size: 'Phone and desktop' }, short: { lap: 'Homepage', swap: 'The dress', size: 'Every size' }, host: { lap: 'size' },
    open: { word: 'Spring', pic: ph('grid', .5, .5, 1, { flat: 1 }), bg: '#E6EBE2', wc: '#F28FBB', ink: 'none' },
    story: [
      ['os', 'Jeffrey Spring Campaign', 'Jeffrey New York wanted a location shoot on a studio budget.', 'I directed a spring campaign that never went outside.', ''],
      ['leaf', 'The leaves', 'I made monstera and palm leaves the location,', 'cropped until they looked like architecture.', ['leaf', 1, .5]],
      ['swap', 'One template', 'JW Anderson, Valentino and Simone Rocha shared one template,', 'each with a dress, a color and a crop of its own.', ['d-val', .5, .2]],
      ['size', 'Phone and desktop', 'The phone and the desktop use the same leaves and type,', 'laid out for each screen.', ['mob', .5, .4]],
    ],
    copy: [['', 'It was one of Jeffrey’s first spring launches,', 'with a studio-sized budget.'], ['leaf', 'I brought the location inside,', 'with monstera and palm leaves cropped very large.'], ['swap', 'We photographed the leaves once and built a template around them,', 'with a story each for JW Anderson, Valentino and Simone Rocha.'], ['size', 'That covered the whole season.', 'Nobody booked a flight.']],
    notes: [['Crops this extreme', 'make a small studio look large.'], ['The wordmark is the only italic', 'in the whole campaign.']],
    scenes: { leaf: flip([ph('leaf', .5, .5, 1, { flat: 1 }), ph('palm', .5, .5, 1, { flat: 1 }), ph('l-val', .5, .3, 1, { flat: 1 })], { ms: 1500, dir: ['left', 'right'], ink: 'none' }), swap: frame({ ink: 'none', ix: .14, iy: .14 }), size: ph('pink', .5, .5, 1, { ink: 'none' }) },
    face: { os: frame({ iy: .1 }), leaf: ph('l-val', .5, .3, 1), swap: flip([ph('leaf', 1, .5, 1), ph('palm', 0, .5, 1)], { ms: 1900, dir: 'right' }), size: tall('mob', [0, .5, 1]) },
    tiles: { leaf: ['palm', 0, .5, 1], swap: ['d-val', .5, .25, 1], size: ['dark', .55, .45, 1.4] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      leaf: { main: 'a', cells: {
        a: at([0, 5, 0, 3], ['l-val', .5, .5, 1]), b: at([5, 7, 0, 1], ['palm', .5, .55, 1]), c: at([5, 7, 1, 1], ['leaf', .5, .45, 1]), s: say([5, 7, 2, 1], ...line('leaf'), ['#1F3A20', '#E9F2DF']),
        f1: fact([0, 5, 3, 1], 'Crop the leaves this tight', 'and a white studio could be anywhere warm.'), f2: fact([5, 4, 3, 1], 'The leaves frame the dress', 'and stay out of its way.'), next: next([9, 3, 3, 1], 'swap') } },
      swap: { main: 'a', cells: {
        a: at([0, 8, 0, 3], frame({ ix: .22, iy: .22 })), b: at([8, 4, 2, 1], frame({ ms: 2300 })), s: say([8, 4, 0, 2], ...line('swap'), ['#E3A6C4', '#2B0F1D']),
        f1: fact([0, 5, 3, 1], 'We’d swap the dress and move the leaves,', 'and the next story was ready.'), f2: fact([5, 4, 3, 1], 'The palette comes from the clothes,', 'like JW Anderson’s blue stripes or Simone Rocha’s florals.'), next: next([9, 3, 3, 1], 'lap') } },
      lap: full('dark', 'The Valentino homepage open on a laptop in the dark', [[.57, .5, 2700]], 'size'),
      size: { main: 'a', cells: {
        a: at([0, 4, 0, 3], on('mob', { pad: .07, pv: .03, bg: '#E3A6C4', r: 14 })), b: at([4, 8, 0, 2], flip(['hpv', 'hps', 'grid'].map((n) => on(n, { pad: .035, bg: '#C9D8BC', flat: 1, r: 10 })), { ms: 2200, dir: ['left'] })), s: say([4, 8, 2, 1], 'Phone and desktop', 'One studio shoot supplied the whole spring,', 'in email, on the homepage and on social.'),
        f1: fact([0, 4, 3, 1], 'Each designer’s story', 'had a turn on the homepage.'), f2: fact([4, 4, 3, 1], 'The leaves are in every piece,', 'whatever the screen.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { leaf: ['#1F3A20'], swap: ['#E3A6C4', '#2B0F1D', '#A64E7C'], lap: ['#2C2C2E'], size: ['#C9D8BC', '#17230F', '#3E5A39'] },
    keys: { leaf: ['Art Direction', 'Photo Direction'], swap: ['Email & Web Templates', 'Campaigns'], size: ['Ecommerce', 'Responsive Design'] },
    of: [[/leaf|leaves|foliage|palm|studio/, 'leaf'], [/template|dress|valentino|anderson|rocha/, 'swap'], [/phone|desktop|homepage|email|format/, 'size']],
  };
});
