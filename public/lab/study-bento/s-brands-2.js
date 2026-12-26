/* Amber Shockey & Co. The point: three collections drawn to sit on one table. Real plates, stacked, one swapped at a time. */
KX.study('amber-shockey-co', ({ cam, ph, on, flip, wall, dom, src, loop, still, EZ }) => {
  /* big, middle, small. blue and red never touch: the cream plate or the black one goes between them */
  const SEQ = ['bbb', 'bkb', 'bkk', 'rkk', 'rkr', 'kkr', 'krr', 'krk', 'kbk', 'kbb'], NM = { b: 'blue', k: 'black', r: 'red' }, LV = [['big', 1], ['mid', .635], ['sm', .4]];
  const stack = (o = {}) => dom(LV.map(([n], i) => 'bkr'.split('').map((c) => `<img class="abs-p" data-l="${i}" data-c="${c}" src="${src(`pl-${NM[c]}-${n}`)}" alt="">`).join('')).join(''), { bg: '#E9E4D8', fg: '#1F2434', ...o,
    size(e, w, h) { const D = (o.D || .96) * (o.fill ? Math.max(w, h) : Math.min(w, h)), x = w * (o.x == null ? .5 : o.x), y = h * (o.y == null ? .5 : o.y); e._w = w; const now = SEQ[(e._k || o.at || 0) % SEQ.length]; e.querySelectorAll('.abs-p').forEach((p) => { const l = +p.dataset.l, d = D * LV[l][1]; p.style.width = p.style.height = d + 'px'; p.style.left = x - d / 2 + 'px'; p.style.top = y - d / 2 + 'px'; p.style.zIndex = l * 10 + 1; p.classList.toggle('on', now[l] === p.dataset.c); }); },
    run(e) { const P = [...e.querySelectorAll('.abs-p')]; return loop(o.ms || 1500, (i) => { const k0 = e._k == null ? o.at || 0 : e._k; if (!i || still()) return; e._k = (k0 + 1) % SEQ.length; const a = SEQ[k0], b = SEQ[e._k], dir = i % 2 ? 1 : -1; [0, 1, 2].forEach((l) => { if (a[l] === b[l]) return; const A = P.find((p) => +p.dataset.l === l && p.dataset.c === a[l]), Z = P.find((p) => +p.dataset.l === l && p.dataset.c === b[l]); A.style.zIndex = l * 10 + 1; Z.style.zIndex = l * 10 + 5; Z.classList.add('on'); const n = Z.animate([{ transform: `translateX(${dir * (e._w * .5 + Z.offsetWidth * .55)}px) rotate(${dir * 150}deg)` }, { transform: 'none' }], { duration: 860, easing: EZ }); const end = () => { if (SEQ[e._k][l] !== a[l]) A.classList.remove('on'); }; n.finished.then(end, end); }); }); } });
  /* one place setting from each collection */
  const three = (o = {}) => wall([ph('blue', .385, .5, 1), ph('black', .37, .4, 1.1), ph('red', .375, .5, 1)], { cols: 3, rows: 1, ms: 9e5, ...o });
  const M = ['circ', 'dot', 'dragon', 'dia', 'cross', 'rdia'];
  return {
    name: 'Amber Shockey & Co.', sub: 'Product line, pattern design', black: '#1F2434', dot: '#7FA5C9', cream: '#F2EEE4', front: 'e', wipe: ['left', 'up'],
    names: { set: 'How a collection works', table: 'Blue florals, laid out', blue: 'Blue florals', black: 'Black linework',  red: 'Red dragons', mix: 'On one table' }, short: { set: 'The patterns', mix: 'Mixed' }, host: { table: 'blue' },
    open: { word: 'Amber', pic: ph('rack', .5, .5, 1, { flat: 1 }), bg: '#8E877C', wc: '#F1EBDD', ink: 'w' },
    story: [
      ['os', 'Amber Shockey & Co.', 'I designed the first tableware line for a startup called Amber Shockey & Co.', 'It has one rule, that every collection can share a table with the others.', ''],
      ['set', 'How a collection works', 'A collection starts with one dish', 'and builds to a full setting.', ['circ', .5, .5]],
      ['blue', 'Blue florals', 'Blue florals puts peonies at the rim', 'and a geometric pattern at the center.', ['peony', .5, .5]],
      ['black', 'Black linework', 'Black linework has no flowers and no bright color,', 'which makes it the one that goes with everything.', ['dot', .5, .5]],
      ['red', 'Red dragons', 'Some people only want one great plate.', 'Red dragons was designed for them.', ['m-dragon', .5, .3]],
      ['mix', 'On one table', 'Red dragons and black linework', 'were designed to be stacked.', ['pl-blue-mid', .5, .5]],
    ],
    copy: [['', 'Amber Shockey & Co. wanted three collections', 'that worked as one dish or a whole table.'], ['set', 'I wrote the rule before the patterns.', 'Each new collection has to sit beside the ones before it.'], ['blue', 'Blue florals, black linework and red dragons', 'stack and swap in any combination.'], ['mix', 'Someone can buy one cobalt dish now', 'and add a full red dragons setting two seasons later.']],
    notes: [['I designed the patterns, the products and the colors', 'as one job.'], ['The table can go quiet or very loud,', 'depending on what’s stacked.']],
    scenes: { set: three({ gap: 0, ink: 'none' }), blue: cam('blue', [[.38, .5, 1.02, 1800], [.66, .55, 1.25]], { ink: 'none' }), black: cam('black', [[.37, .4, 1.15, 1800], [.72, .4, 1.4]], { ink: 'none' }), red: cam('red', [[.375, .52, 1.25, 1800], [.72, .55, 1.4]], { ink: 'none' }), mix: stack({ D: 1.02, fill: 1, at: 3, ink: 'none' }) },
    face: { os: stack({ D: .98, fill: 1, x: .62 }), set: flip([ph('m-circ', .5, .5, 1), ph('m-dot', .5, .5, 1), ph('m-dragon', .5, .5, 1)], { ms: 1600, dir: ['left', 'up'] }), blue: ph('peony', .55, .5, 1.5), black: ph('m-dot', .5, .3, 1.7), red: ph('m-dragon', .3, .3, 2), mix: flip([ph('blue', .38, .5, 1), ph('black', .37, .45, 1), ph('red', .38, .52, 1)], { ms: 1700, dir: 'left' }) },
    tiles: { set: ['circ', .5, .5, 1.2], blue: ['peony', .5, .5, 1.3], black: ['m-dot', .5, .3, 1.4], red: ['m-dragon', .5, .28, 1.4], mix: ['blue', .7, .45, 1.6] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      set: { main: 'a', cells: {
        a: at([0, 12, 0, 2], three({ gap: 5 })), s: say([0, 7, 2, 1], ...line('set')), b: at([7, 5, 2, 1], wall(M.map((n) => ph(n, .5, .5, 1.12)), { cols: 3, rows: 2, gap: 0, ms: 9e5 })),
        f1: fact([0, 5, 3, 1], 'Each has a bold pattern for the plate', 'and a small accent to go with it.'), f2: fact([5, 4, 3, 1], 'Peonies, halftone dots and dragons', 'shouldn’t work together, and do.'), next: next([9, 3, 3, 1], 'table') } },
      table: full('blue', 'Blue floral plates in three sizes laid out on the peony pattern', [[.4, .5, 2700]], 'blue'),
      blue: { main: 'a', cells: {
        a: at([0, 7, 0, 2], ['rack', .485, .5, 1.05]), b: at([7, 5, 0, 1], cam('peony', [[.4, .5, 1, 1900], [.6, .4, 1.8, 1600]])), c: at([7, 5, 1, 1], ['m-circ', .5, .5, 1.25]), s: say([0, 12, 2, 1], ...line('blue'), ['#1F4D78', '#EEF3F6']),
        f1: fact([0, 5, 3, 1], 'Printed large,', 'the peonies turn into wallpaper.'), f2: fact([5, 4, 3, 1], 'One of the small dishes drops the flowers', 'and keeps the geometry.'), next: next([9, 3, 3, 1], 'black') } },
      black: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('black', [[.5, .4, 1, 2300], [.72, .5, 1.35, 1800]])), s: say([0, 8, 2, 1], ...line('black'), 'sb-k'), b: at([8, 4, 2, 1], ['m-dot', .5, .5, 1.08]),
        f1: fact([0, 5, 3, 1], 'The pattern is grids and halftone dots,', 'white on near black.'), f2: fact([5, 4, 3, 1], 'Black linework goes underneath,', 'and the brighter plate keeps its color.'), next: next([9, 3, 3, 1], 'red') } },
      
      red: { main: 'a', cells: {
        a: at([0, 8, 0, 2], cam('red', [[.375, .5, 1.25, 2000], [.72, .5, 1.25, 1800]])), b: at([8, 4, 0, 1], ['m-dragon', .5, .5, 1]), c: at([8, 4, 1, 1], ['rdia', .5, .5, 1.5]), s: say([0, 12, 2, 1], ...line('red'), ['#8E3F40', '#F7E9E2']),
        f1: fact([0, 5, 3, 1], 'The dragons curl through floral filigree,', 'the most ornate pattern of the three.'), f2: fact([5, 4, 3, 1], 'It’s the loudest plate in the line,', 'and black linework is what quiets it.'), next: next([9, 3, 3, 1], 'mix') } },
      mix: { main: 'a', cells: {
        a: at([0, 8, 0, 3], stack({ D: .98, fill: 1, at: 4 })), b: at([8, 4, 2, 1], on('pl-blue-mid', { ar: 1, pad: -.12, pv: -.42, bg: '#1F4D78' })), s: say([8, 4, 0, 2], 'On one table', 'I designed the three collections', 'and the rule for making a fourth.'),
        f1: fact([0, 4, 3, 1], 'Cream or black goes between the loud ones.', 'Cobalt and burgundy fight without it.'), f2: fact([4, 4, 3, 1], 'Each collection runs in several colorways,', 'which multiplies the combinations.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { set: ['#8E9BA0', '#10181B', '#4F6066'], table: ['#1F4D78'], blue: ['#1F4D78'], black: ['#1F2434'], spread: ['#8E3F40'], red: ['#8E3F40'], mix: ['#ECE6D5', '#1F2434', '#1F4D78'] },
    keys: { set: ['Pattern Design'], blue: ['Pattern Design', 'Branding'], black: ['Pattern Design'], red: ['Pattern Design'], mix: ['Branding'], table: ['Pattern Design'], spread: ['Pattern Design'] },
    of: [[/dragon|burgundy|red/, 'red'], [/black|linework|dot|halftone/, 'black'], [/blue|peon|floral|cobalt/, 'blue'], [/table|cream|buyer|layer/, 'mix'], [/pattern|collection|accent/, 'set']],
  };
});

/* You By Sally. The point: it began with people. Each shade is somebody, so a block of color opens to the person who wears it. */
KX.study('you-by-sally', ({ cam, ph, on, tall, flip, wall, sw, set, dom, loop, still }) => {
  const S = [['Iroiro Green', '#1F7A3D'], ['ion Brights Sky Blue', '#3377C4'], ['Iroiro Deep Blue', '#1722B5'], ['ion Brights Wintergreen', '#5FA07F'], ['ion Brights Radiant Orchid', '#A7448F'], ['Iroiro Neon Blue', '#2C88B8'], ['ion Brights Lavender', '#5560C4'], ['ion Brights Flamingo', '#CC2C58']], CR = [[.5, .42], [.42, .38], [.52, .34], [.48, .38], [.55, .36], [.5, .42], [.58, .32], [.5, .45]];
  const who = (i, z = 1, o) => ph(`c${i + 1}`, ...CR[i], z, o), pair = (ids, o = {}) => sw(ids.map((i) => ({ c: S[i][1], n: S[i][0], p: who(i, 1.04, { w: 1 }) })), { tint: 1, big: 3.6, ms: 1500, ...o });
  /* the chips on the back of the box, then one of them at the size the campaign used */
  const chips = (o = {}) => dom(S.map(([n, c]) => `<div class="ybs" style="background:${c}"></div>`).join('') + `<div class="ybs-t"></div>`, { bg: '#F4F1EC', fg: '#141414', ...o,
    size(e, w, h) { const X = [...e.querySelectorAll('.ybs')], t = e.querySelector('.ybs-t'), z = Math.min(w * .05, 22), g = z * .8, W = 8 * z + 7 * g; e._s = (k) => { const a = k % 4 ? (k - (k >> 2) - 1) % 8 : -1; X.forEach((x, i) => { const up = i === a; if (up) X.forEach((y) => { y.style.zIndex = y === x ? 3 : 1; }); x.style.left = (up ? 0 : (w - W) / 2 + i * (z + g)) + 'px'; x.style.top = (up ? 0 : (h - z) / 2) + 'px'; x.style.width = (up ? w : z) + 'px'; x.style.height = (up ? h : z) + 'px'; }); t.classList.toggle('on', a >= 0); if (a >= 0) t.textContent = S[a][0]; }; e._s(e._k == null ? o.at || 0 : e._k); }, run: (e) => loop(o.ms || 1300, (i) => { e._k = still() ? 1 : i + (o.at || 0); e._s(e._k); }) });
  const ALL = [0, 1, 2, 3, 4, 5, 6, 7];
  return {
    name: 'You By Sally', sub: 'Creative direction, national campaign', black: '#141414', dot: '#00B8D4', front: 'c', wipe: ['left', 'up'],
    names: { cast: 'The cast', mosaic: 'Everybody', pair: 'One shade each', swatch: 'Oversized swatches', case: 'On the street', grid: 'Phone to store' }, short: { pair: 'The shades', swatch: 'The swatches', grid: 'One grid' }, host: { mosaic: 'cast', case: 'grid' },
    open: { word: 'You', pic: ph('face', .5, .5, 1, { flat: 1 }), bg: '#C9488F', wc: '#19C3DE', ink: 'none' },
    story: [
      ['os', 'You By Sally', 'I led the in⁠-⁠house team behind You By Sally, a national hair color campaign.', 'It drew 79.5 million views in its first week and raised demand in the division by 22%.', ''],
      ['cast', 'The cast', 'The casting covered a wide range,', 'from a pediatric nurse and a 92-year-old with lavender hair to the company’s CEO.', ['c7', .6, .3]],
      ['pair', 'One shade each', 'Each person was matched with a shade', 'and the swatch sits right under the portrait.', ['c6', .5, .4]],
      ['swatch', 'Oversized swatches', 'The swatches are big enough', 'to pick a color from.', ['lock', .3, .5]],
      ['grid', 'Phone to store', 'One grid ran from an influencer’s bio page', 'to a six-foot sign in the store.', ['case', .2, .55]],
    ],
    copy: [['', 'Hair color usually sells from a shelf under fluorescent lights.', 'The brief was to make it something you’d be excited about.'], ['cast', 'The campaign started with a 15-second TikTok by Heather Chelan,', 'who had been turned down for jobs over the color of her hair.'], ['swatch', 'We paired everyone in the cast with a shade,', 'and their portraits set the look for the whole campaign.'], ['grid', 'The same portraits and swatches ran', 'online and in stores.']],
    notes: [['My team handled print, digital, social', 'and the in-store signs.'], ['The campaign colors are hot pink and cyan,', 'grounded with black.']],
    scenes: { cast: wall(ALL.map((i) => who(i)), { cols: 2, rows: 3, gap: 0, ms: 1300, ink: 'none' }), pair: pair([5, 6, 7, 0, 2], { ax: 'y', big: 9, ink: 'none' }), swatch: cam('bios', [[.25, .27, 2, 1700], [.75, .53, 2, 1700], [.25, .77, 2, 1700]], { ink: 'none' }), grid: cam('case', [[.42, .55, 1, 1800], [.42, .56, 1.75]], { ink: 'w', sh: .4 }) },
    face: { os: cam('mosaic', [[.5, .5, 1.05, 1700], [.5, .4, 1.9]]), cast: ph('bios', .32, .945, 1.9), pair: flip([ph('bios', .25, .39, 2.7), ph('bios', .75, .64, 2.7), ph('bios', .75, .889, 2.7)], { ms: 1500, dir: 'left' }), swatch: chips({ at: 1 }), grid: ph('scr', .5, .56, 1) },
    tiles: { cast: ['c7', .6, .35, 1.1], pair: ['c6', .5, .42, 1.1], swatch: ['lock', .5, .5, 1.6], grid: ['case', .3, .55, 1.6] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      cast: { main: 'a', cells: {
        a: at([0, 12, 0, 2], wall([0, 6, 2, 5, 4, 1, 7, 3].map((i) => who(i, 1.02)), { cols: 4, rows: 2, gap: 5, ms: 9e5 })), s: say([0, 12, 2, 1], 'The cast', '“Colored hair makes you feel young, makes you look young.”', 'Baddie Winkle, who was 92 at the time.'),
        f1: fact([0, 5, 3, 1], 'The CEO colored his hair blue and orchid and wore a suit', 'to show that colored hair can be professional.'), f2: fact([5, 4, 3, 1], 'The cast is the focus', 'of every layout.'), next: next([9, 3, 3, 1], 'mosaic') } },
      mosaic: full('mosaic', 'A wall of people with colored hair around the You By Sally paint swatch', [[.5, .5, 2700]], 'pair'),
      pair: { main: 'a', cells: {
        a: at([0, 12, 0, 2], pair([0, 5, 6, 7, 2, 4], { big: 9 })), s: say([0, 7, 2, 1], 'One shade each', 'Each swatch has the name', 'of the shade on it.'), b: at([7, 5, 2, 1], ['bios', .25, .39, 2.75]),
        f1: fact([0, 5, 3, 1], 'The shades are all Iroiro', 'and ion Brights.'), f2: fact([5, 4, 3, 1], 'Most of the wardrobe picks up the hair color,', 'like the blue leather jacket.'), next: next([9, 3, 3, 1], 'swatch') } },
      swatch: { main: 'a', cells: {
        a: at([0, 12, 0, 2], flip([ph('bios', .25, .385, 1.7), ph('bios', .75, .645, 1.7), ph('lock', .5, .5, 1)], { ms: 1900, dir: ['left', 'up'] })), b: at([7, 5, 2, 1], chips({ at: 1 })), s: say([0, 7, 2, 1], 'Oversized swatches', 'The samples on the back of a hair color box are too small to choose from.', 'We made ours large.', ['#00A9C6', '#04222A']),
        f1: fact([0, 5, 3, 1], 'The colors stay in the same order', 'at every size.'), f2: fact([5, 4, 3, 1], 'The campaign logo', 'is a swatch too.'), next: next([9, 3, 3, 1], 'case') } },
      case: full('case', 'You By Sally posters in a display case on an old stone wall', [[.42, .5, 2700]], 'grid'),
      grid: { main: 'a', cells: {
        a: at([0, 7, 0, 3], set([[cam('bio1', [[.5, 0, 1, 1700], [.5, 1, 1, 1500]]), { cx: .265, y: .05, w: .45, ar: .43, ph: 1 }], [cam('bio2', [[.5, 1, 1, 1500], [.5, 0, 1, 1700]]), { cx: .735, by: .05, w: .45, ar: .43, ph: 1 }]], { bg: '#F7C9DC' })), b: at([7, 5, 2, 1], tall('scr', [.04, .5, .97], {})), s: say([7, 5, 0, 2], 'Phone to store', 'Everyone in the cast got their own bio experience', 'where you could shop the exact colors they wore.'),
        f1: fact([0, 4, 3, 1], 'You By Sally won the Shorty Award', 'for beauty.'), f2: fact([4, 4, 3, 1], 'The email and the in-store signs', 'used the same design.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { cast: ['#D3185A'], mosaic: ['#D3185A'], pair: ['#2C88B8', '#04202E', '#1722B5'], swatch: ['#00A9C6', '#04222A', '#D3185A'], case: ['#C9A878', '#2A1C08', '#D3185A'], grid: ['#F7C9DC', '#3A0A20', '#D3185A'] },
    keys: { cast: ['Campaigns', 'Art Direction'], pair: ['Campaigns'], swatch: ['Branding', 'Campaigns'], grid: ['Digital', 'Email Design'], mosaic: ['Campaigns'], case: ['Retail'] },
    of: [[/swatch|chip|shade by eye/, 'swatch'], [/pair|suits|product/, 'pair'], [/grid|sign|bio|email|order/, 'grid'], [/cast|influencer|portrait/, 'cast']],
  };
});

/* Cosmo Prof. The point: photography went first. Every picture has to work as a thumbnail, then edge to edge, so the pictures do both. */
KX.study('cosmo-prof', ({ num, cam, ph, on, tall, flip, wall, set, dom, src, ar, loop, still, EZ }) => {
  const P = [['i-stroke', .42, .52], ['i-boxes', .5, .5], ['i-jar', .48, .52], ['i-tubes', .5, .5], ['i-brush', .5, .5]];
  /* a thumbnail lands on the last picture, then opens to the edges */
  const grow = (o = {}) => dom(P.map(([n], i) => `<div class="cpf" style="opacity:${i ? 0 : 1}"><div class="kx-mv"><img src="${src(n)}" alt=""></div></div>`).join(''), { bg: '#F4D9DC', ...o,
    size(e, w, h) { e.querySelectorAll('.cpf').forEach((x, i) => { const p = ph(P[i][0], P[i][1], P[i][2], 1, { flat: 1 }); p.size(x, w, h); }); },
    run(e) { const X = [...e.querySelectorAll('.cpf')]; let at = 0; return loop(o.ms || 2500, (i) => { if (!i || still()) return; const A = X[at], Z = X[at = (at + 1) % X.length], s = o.s || .24; X.forEach((x) => { x.style.zIndex = x === Z ? 3 : x === A ? 2 : 1; x.style.opacity = x === Z || x === A ? 1 : 0; }); Z.animate([{ transform: `translateY(70%) scale(${s})`, borderRadius: '30px', easing: 'cubic-bezier(.2,.8,.2,1)' }, { transform: `scale(${s})`, borderRadius: '30px', offset: .26, easing: 'linear' }, { transform: `scale(${s})`, borderRadius: '30px', offset: .56, easing: EZ }, { transform: 'none', borderRadius: '0px' }], { duration: 1750 }); }); } });
  return {
    name: 'Cosmo Prof', sub: 'Creative direction, ecommerce', black: '#0E0E0E', dot: '#F0C2C9', front: 'e', wipe: ['up', 'left'],
    names: { photo: 'Photography first', quad: 'The new pictures', frame: 'Small and large', home: 'The homepage', pros: 'For The Pros', phone: 'On the phone' }, short: { photo: 'Photography', frame: 'The frame', pros: 'The video', phone: 'The phone' }, host: { quad: 'photo' },
    open: { word: 'Cosmo', pic: ph('i-boxes', .5, .5, 1, { flat: 1 }), bg: '#EBBAC3', wc: '#0A0A0A', ink: 'none' },
    story: [
      ['os', 'Cosmo Prof', 'I led the rebrand and a new website for Cosmo Prof, where working stylists shop.', 'Engagement rose 12% after launch.', ''],
      ['photo', 'Photography first', 'The old pictures were dating the site.', 'We reshot the library before touching a layout.', ['i-jar', .5, .55]],
      ['frame', 'Small and large', 'Every photo is composed twice over,', 'for a thumbnail and for a full screen.', ['i-brush', .5, .5]],
      ['home', 'The homepage', 'The season’s launch gets the top of the homepage.', 'What a stylist usually buys comes next.', ['home-r', .1, .06]],
      ['pros', 'For The Pros', 'For The Pros is shoppable video.', 'A stylist can watch a technique and buy what’s in it.', ['pros-r', .72, .3]],
      ['phone', 'On the phone', 'The phone keeps the desktop’s order', 'and turns its tabs into swipes.', ['mobs-r', .5, .35]],
    ],
    copy: [['', 'Cosmo Prof’s site did its job', 'and looked dated next to the stylists using it.'], ['photo', 'I led the redesign from the photography up,', 'because no layout was going to save the old pictures.'], ['home', 'We shot a new library, made the homepage personal to each stylist', 'and made the videos shoppable.'], ['frame', 'Promotions, brand campaigns and education all run on one set of templates.', 'A launch no longer starts with a blank page.']],
    notes: [['I directed the photography, the brand and the templates,', 'with an in⁠-⁠house team from first shoot to launch.'], ['The new site also had to stay as fast', 'as the one it replaced.']],
    scenes: { photo: flip([ph('i-stroke', .42, .55, 1), ph('i-tubes', .5, .5, 1), ph('i-jar', .48, .52, 1), ph('i-brush', .5, .5, 1)], { ms: 1500, dir: ['left', 'up'], ink: 'none' }), frame: grow({ ink: 'none' }), home: cam('home-r', [[.5, .2, 1, 1800], [.5, .9, 1]], { ink: 'none' }), pros: cam('pros-r', [[.5, 0, 1, 1800], [.5, 1, 1]], { ink: 'none' }), phone: set([['mobs-r', { cx: .5, y: .09, w: .36, ar: .43, ph: 1 }]], { bg: '#F4D9DC', ink: 'none' }) },
    face: { os: flip([ph('home2-r', .5, .42, 1), ph('d-brush', .5, .5, 1), ph('d-jar', .5, .5, 1), ph('d-stroke', .5, .5, 1), ph('d-tubes', .5, .5, 1)], { ms: 1400, dir: 'left' }), photo: ph('quad', .5, .3, 1), frame: wall(P.map((x) => x), { cols: 5, rows: 1, gap: 5, ms: 9e5, pad: 0 }), home: ph('home2-r', .5, .42, 1), pros: ph('pros-r', .45, .82, 1.5), phone: tall('mobs-r', [.02, .5, .95]) },
    tiles: { photo: ['i-stroke', .35, .55, 1.3], frame: ['i-brush', .5, .75, 1.5], home: ['home-r', .3, .1, 1.15], pros: ['pros-r', .72, .2, 1.5], phone: ['mobs-r', .5, .3, 1.1] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      photo: { main: 'a', cells: {
        a: at([0, 7, 0, 2], ['i-stroke', .42, .55, 1]), b: at([7, 5, 0, 1], ['i-jar', .48, .55, 1]), c: at([7, 5, 1, 1], ['i-brush', .5, .5, 1]), s: say([0, 12, 2, 1], ...line('photo')),
        f1: fact([0, 5, 3, 1], 'I set the standard for a Cosmo Prof picture,', 'with stronger light and real shadows.'), f2: fact([5, 4, 3, 1], 'Every photo goes into one library,', 'and every template pulls from it.'), next: next([9, 3, 3, 1], 'quad') } },
      quad: full('quad', 'Four Cosmo Prof product photographs: a brush of hair color, two tubes, boxes of Shinefinity and three brushes', [[.5, .5, 2700]], 'frame'),
      frame: { main: 'a', cells: {
        a: at([0, 12, 0, 2], grow()), b: at([7, 5, 2, 1], ['d-brush', .5, .42, 1.15]), s: say([0, 7, 2, 1], ...line('frame'), ['#F0C2C9', '#2A0D13']),
        f1: fact([0, 5, 3, 1], 'A promotion, a brand campaign or a how-to page', 'drops into the same slots.'), f2: fact([5, 4, 3, 1], 'The design sits back', 'and the product brings the color.'), next: next([9, 3, 3, 1], 'home') } },
      home: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('home-r', [[.5, .2, 1, 2100], [.5, .9, 1, 1600]])), s: say([7, 5, 2, 1], ...line('home')), b: at([0, 7, 2, 1], ['home2-r', .5, .4, 1]),
        f1: fact([0, 5, 3, 1], 'Recommendations are personal to each stylist', 'once they sign in.'), f2: fact([5, 4, 3, 1], 'The rest of the catalog', 'follows underneath.'), next: next([9, 3, 3, 1], 'pros') } },
      pros: { main: 'a', cells: {
        a: at([0, 8, 0, 2], cam('pros-r', [[.36, .1, 1, 2100], [.5, .95, 1, 1700]])), b: at([8, 4, 0, 1], ['i-brush', .5, .5, 1.1]), c: at([8, 4, 1, 1], ['i-tubes', .25, .6, 1.8]), s: say([0, 12, 2, 1], ...line('pros'), 'sb-k'),
        f1: fact([0, 5, 3, 1], 'Each video lists the products it uses,', 'one tab away.'), f2: fact([5, 4, 3, 1], 'The full catalog sits right under it,', 'for anyone just restocking.'), next: next([9, 3, 3, 1], 'phone') } },
      phone: { main: 'a', cells: {
        a: at([0, 8, 0, 3], set([['mobs-r', { cx: .5, cy: .5, h: .9, ar: .43, ph: 1 }]], { bg: '#F4D9DC' })), b: at([8, 4, 2, 1], num(12, { suf: '%', pre: '+', bg: '#F0C2C9', fg: '#2A0D13', t: 'Engagement, after the redesign' })), s: say([8, 4, 0, 2], 'After the launch', 'Cosmo Prof came away with a new look, its own photo library', 'and one set of templates for everything it publishes.'),
        f1: fact([0, 4, 3, 1], 'The launch image crops to a tall frame', 'and keeps the product in it.'), f2: fact([4, 4, 3, 1], 'Stylists shop from behind the chair,', 'between clients.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { photo: ['#D88F5C', '#2C1506', '#A85B28'], quad: ['#E7B5BE', '#2A0D13', '#9C5763'], frame: ['#F0C2C9', '#2A0D13', '#9C5763'], home: ['#E9AFBB', '#2A0D13', '#9C5763'], pros: ['#0E0E0E'], phone: ['#F4D9DC', '#2A0D13', '#9C5763'] },
    keys: { photo: ['Photo Direction', 'Photography'], frame: ['Art Direction'], home: ['Ecommerce', 'Personalization'], pros: ['Ecommerce'], phone: ['Responsive Design'], quad: ['Photography'] },
    of: [[/phone|mobile|swipe|column/, 'phone'], [/video|pros/, 'pros'], [/homepage|logged|recommend|template|header/, 'home'], [/thumbnail|jost|neutral|frame/, 'frame'], [/photo|light|shadow|picture/, 'photo']],
  };
});
