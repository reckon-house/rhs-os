/* West Texas. The point: a family trip, and the photographs carry it. Nearly every page is one picture. */
KX.study('big-bend', ({ cam, ph, flip, wall, reel, set, dom }) => {
  /* six horizons, one over another */
  const HZ = [['peak', .42], ['dusk', .5], ['haze', .28], ['range', .42], ['mesa', .3], ['rise', .52]];
  const horizons = (n) => dom(() => HZ.slice(0, n).map(([p]) => `<div class="kx-bx bb-h">${ph(p).html()}</div>`).join(''), { bg: '#9AA0A2', size(e, w, h) { const g = 5, z = (h - g * (n - 1)) / n; [...e.querySelectorAll('.bb-h')].forEach((x, i) => { x.style.cssText = `left:0;top:${i * (z + g)}px;width:${w}px;height:${z}px`; ph(HZ[i][0], .5, HZ[i][1], 1.05).size(x, w, z); x._w = w; }); }, run(e) { const X = [...e.querySelectorAll('.bb-h')]; return { on() { X.forEach((x, i) => x.animate([{ transform: `translateX(${i % 2 ? 100 : -100}%)` }, { transform: 'none' }], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000, delay: i * 90, easing: 'cubic-bezier(.62,0,.12,1)', fill: 'backwards' })); }, off() {} }; } });
  const CP = '/lab/study-bento/p/capitan-boot-co/';
  return {
    name: 'West Texas', sub: 'Photography, used in the Capitan campaign', black: '#20211D', dot: '#C7A06A', front: 'a', wipe: ['left'],
    names: { peak: 'The Chisos', park: 'Big Bend', canyon: 'Santa Elena Canyon', plants: 'Up close', store: 'Prada Marfa', used: 'Put to use', rise: 'Low sun' }, short: { canyon: 'The canyon', plants: 'Up close' }, host: { peak: 'park', store: 'used', rise: 'canyon' },
    open: { word: 'Texas', pic: ph('peak', .5, .2, 1, { flat: 1 }), bg: '#C9D3D4', wc: '#F4EFE4', ink: 'k' },
    story: [
      ['os', 'West Texas', 'I took these photographs on a family trip through West Texas,', 'and a few of them ended up in a boot campaign.', ''],
      ['park', 'Big Bend', 'Big Bend is one of the least visited national parks in the country.', 'Most of these were taken inside it.', ['range', .3, .4]],
      ['canyon', 'Santa Elena Canyon', 'At Santa Elena Canyon the Rio Grande', 'runs right along the foot of the rock.', ['elena', .6, .3]],
      ['plants', 'Up close', 'Up close, the desert is mostly prickly pear and yucca,', 'and greener than people expect.', ['plants', .2, .85]],
      ['used', 'Put to use', 'Capitan Boot Co. needed a desert behind its boots.', 'I already had one.', ['dusk', .3, .5]],
    ],
    copy: [['', 'This was a family trip,', 'and the camera came along.'], ['park', 'We went through Big Bend and up to Marfa,', 'and I came home with a folder of horizons.'], ['used', 'Later I was designing the brand for Capitan Boot Co.,', 'and the campaign needed a desert.'], ['', 'The logo went straight', 'onto my own photographs.']],
    notes: [['Prada Marfa is in here too,', 'alone on the side of U.S. 90.'], ['The mesas and the river in the Capitan ads', 'are the ones in these photographs.']],
    scenes: { park: cam('range', [[.3, .5, 1, 1900], [.8, .5, 1]], {}), canyon: cam('cliff', [[.5, .85, 1, 1900], [.5, .2, 1]], {}), plants: ph('haze', .5, .8, 1.02, {}), used: cam('dusk', [[.5, .5, 1, 1900], [.3, .5, 1.5]], {}) },
    face: { os: horizons(4), park: flip([['mesa', .5, .3], ['haze', .5, .2], ['rise', .8, .4]], { ms: 1800, dir: 'left' }), canyon: ph('river', .7, .6, 1), plants: flip([['plants', .22, .78, 2.1], ['plants', .75, .22, 2.1], ['plants', .25, .25, 2.1], ['plants', .75, .8, 2.1]], { ms: 1500, dir: ['up', 'left'] }), used: ph(CP + 'buff.webp', .5, .5, 1, { ar: 1, t: ['Capitan Boot Co.', 'The campaign'], w: 1 }) },
    tiles: { park: ['mesa', .3, .2, 1.3], canyon: ['cliff', .5, .4], plants: ['plants', .22, .8, 2], used: ['dusk', .3, .5, 1.6] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      peak: full('peak', 'A sandstone peak in the Chisos Mountains over a field of green brush, with low clouds behind it', [[.55, .5, 3000]], 'park'),
      park: { main: 'a', cells: {
        a: at([0, 12, 0, 2], horizons(6)), s: say([0, 7, 2, 1], ...line('park')), b: at([7, 5, 2, 1], ['haze', .5, .2, 1.4]),
        f1: fact([0, 5, 3, 1], 'Stacked up, the horizons', 'read as one long view.'), f2: fact([5, 4, 3, 1], 'They run from the Chisos Mountains', 'to the roadside near Marfa.'), next: next([9, 3, 3, 1], 'rise') } },
      rise: full('rise', 'The sun on the shoulder of a mountain, with cactus and dry grass in the foreground', [[.7, .5, 3000]], 'canyon'),
      canyon: { main: 'a', cells: {
        a: at([0, 7, 0, 3], cam('elena', [[.47, .15, 1.5, 2000], [.47, .85, 1.5, 1700]])), b: at([7, 5, 0, 2], ['river', .75, .65, 1]), s: say([7, 5, 2, 1], ...line('canyon'), ['#7F95A1', '#101A20']),
        f1: fact([0, 5, 3, 1], 'This bend in the river is in the Capitan ads,', 'with “Western Original” set over it.'), f2: fact([5, 4, 3, 1], 'The slope was in shade when we got there,', 'and the top of the rock was gold.'), next: next([9, 3, 3, 1], 'plants') } },
      plants: { main: 'a', cells: {
        a: at([0, 6, 0, 2], ['plants', .22, .78, 2]), b: at([6, 3, 0, 1], ['plants', .77, .2, 2]), c: at([9, 3, 0, 1], ['plants', .2, .22, 2]), d: at([6, 6, 1, 1], ['plants', .77, .82, 2]), s: say([0, 12, 2, 1], ...line('plants'), ['#3F4A2E', '#EEF0DE']),
        f1: fact([0, 5, 3, 1], 'Nearly all of it', 'has thorns.'), f2: fact([5, 4, 3, 1], 'The plants were shot in the same light as the hills,', 'and the two can run side by side.'), next: next([9, 3, 3, 1], 'store') } },
      store: full('prada', 'Prada Marfa, a small white storefront alone beside U.S. 90 under a wide pale sky', [[.5, .5, 3000]], 'used'),
      used: { main: 'a', cells: {
        a: at([0, 6, 0, 2], flip([['mesa', .5, .5], ['river', .5, .5]], { ms: 2600, dir: 'left', t: 'The photograph', w: 1 })), b: at([6, 6, 0, 2], flip([ph(CP + 'buff.webp', .5, .5, 1, { ar: 1 }), ph(CP + 'river.webp', .5, .5, 1, { ar: 1 })], { ms: 2600, dir: 'left', t: 'The campaign', w: 1 })), s: say([0, 12, 2, 1], 'Put to use', 'Capitan got its desert', 'without booking a shoot.'),
        f1: fact([0, 4, 3, 1], 'Big skies and low hills', 'leave room for a logo.'), f2: fact([4, 4, 3, 1], 'I designed the Capitan brand as well,', 'and it has its own study here.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { peak: ['#B98F4E', '#20180A', '#7A5A2A'], park: ['#9AA0A2', '#14181A', '#56707D'], rise: ['#C7A06A', '#221704', '#7D5C2C'], canyon: ['#7F95A1', '#101A20', '#3F5A68'], plants: ['#3F4A2E'], store: ['#D8D2C6', '#25221D', '#56707D'], used: ['#4D402C'] },
    keys: { park: ['Photography', 'Campaigns'], canyon: ['Photography'], plants: ['Photography'], used: ['Campaigns'] },
    of: [[/capitan|campaign|boot|folder/, 'used'], [/canyon|river/, 'canyon'], [/park|big bend|chisos/, 'park']],
  };
});

/* Black & white type. The point: six patterns, and how far they go once color is off the table. So the board is black and white, and the
   patterns do the moving. */
KX.study('black-white-type', ({ cam, ph, flip, field, sw, wall, tall, dom, loop, num }) => {
  const T = ['p-big', 'p-diag', 'p-dense', 'p-hor', 'p-grid', 'p-thick', 'p-half', 'p-bar', 'p-sparse', 'p-group', 'p-hair', 'p-dia'], W = { 'p-grid': [.5, .5, 1.5], 'p-dia': [.5, .5, 2.6], 'p-hair': [.5, .5, 1.2] }, sq = (n) => ph(n, ...(W[n] || [.5, .5, 1]), { flat: 1 }), one = { bg: '#fff', fg: '#111' };
  /* one dot, at the scale each print uses it */
  const SC = [['the fancy', 'Fine enough to print as gray', 7, .3], ['highball stepper', 'A shape in its own right', 104, .37], ['jack white', 'Pinpoints on a wide field', 46, .06]];
  const scale = (o) => dom('<div class="bw-dot"></div>', { bg: '#fff', fg: '#111', ...o, run(e) { const d = e.querySelector('.bw-dot'), t = e.querySelector('.sb-ft'), go = (k) => { const [a, b, s, r] = SC[k]; d.style.setProperty('--s', s + 'px'); d.style.setProperty('--r', r * s + 'px'); if (t) t.innerHTML = `<span>${a}<em>${b}</em></span>`; }; go(1); return loop(2200, (i) => go((i + 1) % 3)); } });
  return {
    name: 'Black & white type', sub: 'Lettering and pattern design', red: '#111111', black: '#0B0B0B', dot: '#FFFFFF', front: 'c', wipe: ['up', 'left', 'down', 'right'],
    names: { set: 'Six patterns', fancy: 'The fancy', step: 'Highball stepper', jack: 'Jack white', scale: 'Scale', wood: 'In print', gate: 'Outdoors' }, short: { step: 'Stepper' }, host: { wood: 'fancy', gate: 'jack' },
    open: { word: 'Type', pic: ph('gate', .4, .5, 1, { flat: 1 }), bg: '#fff', wc: '#111', ink: 'none' },
    story: [
      ['os', 'Black & white type', 'I made three prints from six repeating patterns,', 'in black ink on white paper.', ''],
      ['set', 'Six patterns', 'The kit is dots in two sizes, lines in three directions', 'and a diamond grid.', ['p-big', .5, .5]],
      ['fancy', 'The fancy', 'In “the fancy” the patterns fill the strokes,', 'with a few strokes left solid black.', ['fancy', .4, .5]],
      ['step', 'Highball stepper', '“Highball stepper” packs the patterns', 'into letters stacked on top of each other.', ['stepper', .5, .5]],
      ['jack', 'Jack white', '“Jack white” sets thin calligraphy', 'against heavy geometric letters.', ['white', .7, .6]],
      ['scale', 'Scale', 'All three prints use all six patterns,', 'each at a different scale.', ['p-diag', .5, .5]],
    ],
    copy: [['', 'I wanted to see how far a small set of parts could go', 'with no color, photographs or gradients.'], ['set', 'I allowed myself six patterns', 'and made three prints from them.'], ['scale', 'What changes is how large each pattern runs', 'and how much of the sheet it covers.'], ['', 'There was no client and no deadline.', 'Once the rules were set, the rest was fun.']],
    notes: [['I left out color', 'to keep the attention on the letters.'], ['One title is in script, one is in capitals', 'and one mixes the two.']],
    scenes: { set: flip([ph('stepper', .5, .5, 1, one), ph('white', .5, .5, 1, one), ph('fancy', .5, .5, 1, one)], { ms: 1700, dir: ['left', 'up'], ink: 'none', ...one }), fancy: cam('fancy', [[.4, .5, 1.02, 1700], [.3, .52, 2.1]], { bg: '#fff', ink: 'none' }), step: cam('bench', [[.5, .5, 1, 1900], [.6, .5, 1.8]], { ink: 'none' }), jack: cam('white', [[.6, .55, 1.02, 1700], [.8, .75, 2]], { bg: '#fff', ink: 'none' }), scale: flip([ph('fancy', .35, .6, 1.7, one), ph('stepper', .6, .72, 1.7, one), ph('white', .75, .72, 1.7, one)], { ms: 1600, dir: ['left', 'up'], ink: 'none', ...one }) },
    face: { os: flip(T.map(sq), { ms: 900, mv: 420, dir: ['left', 'up'], ...one }), set: flip(T.map(sq), { ms: 900, mv: 420, dir: ['up', 'left'], ...one }), fancy: ph('wood', .3, .4, 1.4), step: ph('stepper', .55, .78, 2.6, { bg: '#fff' }), jack: ph('gate', .5, .45, 1.7), scale: scale({}) },
    tiles: { set: ['p-big', .5, .5, 1.6], fancy: ['fancy', .25, .55, 2], step: ['stepper', .5, .55, 2.2], jack: ['white', .8, .72, 2], scale: ['p-diag', .5, .5, 1.3] },
    pages: ({ at, say, fact, next, end, line, full }) => ({
      set: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('stepper', [[.5, .74, 1.15, 2000], [.6, .5, 1.5, 1700], [.55, .85, 1.6, 1700]], { bg: '#fff' })), s: say([0, 7, 2, 1], ...line('set'), 'sb-k'), b: at([7, 5, 2, 1], wall(['p-big', 'p-dense', 'p-dia', 'p-hor', 'p-bar', 'p-diag'].map(sq), { cols: 3, rows: 2, gap: 3, ms: 9e5, bg: '#fff' })),
        f1: fact([0, 5, 3, 1], 'Spacing does the work of color.', 'A tight pattern prints dark and an open one prints light.'), f2: fact([5, 4, 3, 1], 'A few are reversed, white on black,', 'for the darkest tones.'), next: next([9, 3, 3, 1], 'wood') } },
      wood: full('wood', 'The fancy as a print, lying on a dark wood table', [[.45, .5, 2700]], 'fancy'),
      fancy: { main: 'a', cells: {
        a: at([0, 7, 0, 3], cam('fancy', [[.4, .6, 1, 2600], [.2, .5, 1.5, 1900]], { bg: '#fff' })), b: at([7, 5, 2, 1], ['fancy', .28, .56, 5]), s: say([7, 5, 0, 2], ...line('fancy')),
        f1: fact([0, 5, 3, 1], 'Polka dots fill the “a”', 'and stripes cross the “F.”'), f2: fact([5, 4, 3, 1], 'Most of the sheet is empty,', 'with the lettering running off one corner.'), next: next([9, 3, 3, 1], 'step') } },
      step: { main: 'a', cells: {
        a: at([0, 5, 0, 3], ['stepper', .6, .6, 1]), b: at([5, 7, 0, 2], cam('stepper', [[.62, .75, 2.6, 1800], [.5, .5, 2.2, 1800], [.8, .9, 3, 1600]], { bg: '#fff' })), s: say([5, 7, 2, 1], ...line('step'), 'sb-k'),
        f1: fact([0, 5, 3, 1], 'Blown up this far,', 'a dot is a shape in its own right.'), f2: fact([5, 4, 3, 1], 'One diagonal stripe fills a whole letter,', 'and the angle gives the stack some speed.'), next: next([9, 3, 3, 1], 'gate') } },
      gate: full('gate', 'Jack white as a print, leaning on a metal gate outdoors', [[.42, .5, 2700]], 'jack'),
      jack: { main: 'a', cells: {
        s: say([7, 5, 0, 2], ...line('jack')), a: at([0, 7, 0, 3], cam('white', [[.6, .55, 1, 2600], [.8, .72, 1.5, 1900]], { bg: '#fff' })), b: at([7, 5, 2, 1], ['white', .75, .9, 3.4]),
        f1: fact([0, 5, 3, 1], 'The calligraphy at the top is thin enough', 'to pass for drawing.'), f2: fact([5, 4, 3, 1], 'The “A” and the “K” at the bottom', 'are the heaviest shapes on the sheet.'), next: next([9, 3, 3, 1], 'scale') } },
      scale: { main: 'a', cells: {
        a: at([0, 12, 0, 2], wall([ph('fancy', .32, .62, 1.25, one), ph('stepper', .6, .72, 1.25, one), ph('white', .76, .7, 1.25, one)], { cols: 3, rows: 1, gap: 5, ms: 9e5 })), b: at([7, 5, 2, 1], scale({ t: ['highball stepper', 'A shape in its own right'] })), s: say([0, 7, 2, 1], 'Scale', 'I build brand systems the way I built these,', 'with a few parts and strict rules.', 'sb-k'),
        f1: fact([0, 4, 3, 1], 'A dot that prints as gray in one', 'fills a capital letter in another.'), f2: fact([4, 4, 3, 1], 'The patterns are almost childlike,', 'which left room for the lettering to get complicated.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { set: ['#111111'], wood: ['#5A4330'], fancy: ['#FFFFFF', '#111111', '#111111'], step: ['#111111'], gate: ['#7D746A'], jack: ['#FFFFFF', '#111111', '#111111'], scale: ['#111111'] },
    keys: { set: ['Pattern Design', 'Branding'], fancy: ['Typography Design'], step: ['Typography Design'], jack: ['Typography Design'], scale: ['Art Direction'] },
    of: [[/pattern|tile|swatch|dot/, 'set'], [/fancy/, 'fancy'], [/stepper/, 'step'], [/jack/, 'jack'], [/typograph|scale|tone|weight/, 'scale']],
  };
});

/* Various design. The point: every piece looks like who it was for, so nothing on this board matches. */
KX.study('branding-graphics', ({ cam, ph, flip, on, reel, wall, set, sw }) => {
  const VN = [['blue', '#F6DE9A'], ['cast', '#E8DDC8'], ['mia', '#F0AFD3'], ['mvp', '#71A08C']], v = (n, x) => ph(n, .5, .5, 1, x), lg = (n, bg, o) => on(n, { bg, fg: '#111', pad: .22, ...o });
  return {
    name: 'Covers, posters and logos', sub: 'Art direction and design since 2008', black: '#1C2322', dot: '#F0AFD3', front: 'e', wipe: ['left', 'up', 'right', 'down'],
    names: { sleeve: 'Album covers', poster: 'Posters and prints', window: 'The window', logo: 'Logos', okina: 'Okina' }, short: { poster: 'Posters' }, host: { okina: 'logo' },
    open: { word: 'Various', pic: wall([ph('abc', .5, .5, 1, { flat: 1 }), ph('mia', .32, .5, 1, { flat: 1 })], { cols: 2, rows: 1, gap: 0, ms: 9e5 }), bg: '#8CC4DE', wc: '#121212', ink: 'none' },
    story: [
      ['os', 'Covers, posters and logos', 'I’ve made covers, posters and logos for musicians and small brands since 2008.', 'I do the type, the photography and the drawing myself.', ''],
      ['sleeve', 'Album covers', 'Every sleeve had to read at vinyl size', 'and survive as a thumbnail.', ['blue', .3, .4]],
      ['poster', 'Posters and prints', 'The landscapes are double exposures,', 'two photographs printed as one.', ['balloon', .65, .4]],
      ['window', 'The window', 'I took a 4 by 6 film photograph', 'up to the size of a storefront window.', ['bokeh', .4, .6]],
      ['logo', 'Logos', 'A fashion collective, a DJ and a lifestyle brand', 'each got a logo drawn from scratch.', ['okina', .5, .5]],
    ],
    copy: [['', 'Most of this was for musicians and small brands,', 'and some was for friends starting something new.'], ['sleeve', 'The folk, pop, ambient and DJ covers have nothing in common,', 'right down to how each name is drawn.'], ['logo', 'Five clients got logos,', 'and no two could trade.'], ['window', 'Some of it was shot on film', 'and some was drawn by hand.']],
    notes: [['Hey SD got a bird on a monogram.', 'Okina got a planet and its orbit.'], ['Some had a client and a deadline.', 'Others I made for myself.']],
    scenes: { sleeve: flip(VN.map(([n]) => v(n)), { ms: 1500, dir: ['left', 'up'], ink: 'none' }), poster: cam('balloon', [[.5, .5, 1, 1900], [.65, .4, 1.6]], { ink: 'k' }), window: cam('shop', [[.4, .45, 1, 1900], [.4, .45, 1.7]], { ink: 'w' }), logo: ph('okina', .5, .5, 1, { ink: 'k' }) },
    face: { os: flip([['ribbon', .5, .5, 1.05], ['candy', .5, .5, 1.15], ['vines', .5, .5, 1.05], ['verse', .5, .5, 1.1]], { ms: 1400, dir: ['up', 'left', 'down', 'right'] }), sleeve: set(VN.map(([n], i) => [ph(n, .32, .5, 1.6, { flat: 1 }), { x: .035 + i * .24, cy: .5, w: .21, ar: 1, r: 4, sh: 1 }]), { bg: '#1C2322', fg: '#fff', t: 'The same sleeves as thumbnails' }), poster: reel(['lake', 'candy', 'sky', 'ribbon', 'green', 'vines'], { ms: 1300, gap: 6, bg: '#E4E1DB' }), window: ph('bokeh', .4, .6, 1.1, { t: ['Shot on film', 'A 4x6 print'], w: 1 }), logo: flip([lg('lspear', '#D9E6DC'), lg('lsd', '#F2E6DA'), lg('lmia', '#fff'), lg('ljc', '#E8D9C4'), lg('lok', '#D9D4EA')], { ms: 1300, dir: ['left'] }) },
    tiles: { sleeve: ['mia', .5, .5, 1.1], poster: ['candy', .5, .5, 1.3], window: ['bokeh', .4, .6], logo: ['okina', .5, .5, 1.5] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      sleeve: { main: 'a', cells: {
        a: at([0, 6, 0, 1], v('blue')), b: at([6, 6, 0, 1], v('mia')), c: at([0, 6, 1, 1], v('mvp')), d: at([6, 6, 1, 1], v('cast')), s: say([0, 8, 2, 1], ...line('sleeve')), e: at([8, 4, 2, 1], set(VN.map(([n], i) => [ph(n, .32, .5, 1.6, { flat: 1 }), { x: .1 + (i % 2) * .42, y: .1 + Math.floor(i / 2) * .42, h: .38, ar: 1, r: 3 }]), { bg: '#E4E1DB' })),
        f1: fact([0, 5, 3, 1], 'Folk is woodgrain and halftone,', 'and pop is hand-drawn type.'), f2: fact([5, 4, 3, 1], 'The ambient record got landscapes', 'drawn in layers of fine line.'), next: next([9, 3, 3, 1], 'poster') } },
      poster: { main: 'a', cells: {
        a: at([0, 5, 0, 2], ['balloon', .63, .47, 1.12]), b: at([5, 7, 0, 1], ['lake', .5, .5, 1]), c: at([5, 4, 1, 1], ['ribbon', .5, .5, 1]), d: at([9, 3, 1, 2], ['verse', .5, .5, 1]), s: say([0, 9, 2, 1], ...line('poster')),
        f1: fact([0, 5, 3, 1], 'Other posters drop the photograph', 'and run on pattern alone.'), f2: fact([5, 4, 3, 1], 'None of the posters had a brief,', 'which made them the place to try things.'), next: next([9, 3, 3, 1], 'window') } },
      
      window: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('shop', [[.45, .5, 1, 2200], [.38, .45, 1.7, 1700]])), b: at([8, 4, 2, 1], ['bokeh', .4, .6, 1, { t: 'The original', w: 1 }]), s: say([0, 8, 2, 1], ...line('window'), ['#24130C', '#F9E3C8']),
        f1: fact([0, 5, 3, 1], 'The photograph is “Bokeh’s Fall,”', 'orange and pink lights on black.'), f2: fact([5, 4, 3, 1], 'Nothing in it is in focus,', 'and at that size it doesn’t need to be.'), next: next([9, 3, 3, 1], 'logo') } },
      logo: { main: 'a', cells: {
        a: at([0, 5, 0, 2], lg('lspear', '#D9E6DC', { pad: .14 })), b: at([8, 4, 0, 1], lg('ljc', '#E8D9C4', { pad: .18 })), c: at([5, 3, 0, 2], lg('lsd', '#F2E6DA', { pad: .16 })), d: at([8, 4, 1, 1], lg('lmia', '#fff', { pad: .1 })), s: say([0, 8, 2, 1], ...line('logo')), e: at([8, 4, 2, 1], lg('lok', '#D9D4EA', { pad: .1 })),
        f1: fact([0, 4, 3, 1], 'DJ Mia’s logo sits on three rows of dots,', 'and they run across the record sleeve too.'), f2: fact([4, 4, 3, 1], 'J. Christianson grew into a full brand,', 'with its own study here.'), next: end([8, 4, 3, 1]) } },
      
    }),
    hues: { sleeve: ['#F0AFD3', '#2A0F1E', '#C2417F'], poster: ['#D9B84A', '#1F1804', '#8A6E14'], sky: ['#8FAF93', '#10190F', '#4F7354'], window: ['#D9713A', '#1F0E05', '#B5501C'], logo: ['#D9E6DC', '#16211B', '#4C6F67'], okina: ['#6A2D7A'] },
    keys: { sleeve: ['Album Art', 'Graphic Design'], poster: ['Poster Design', 'Campaigns'], window: ['Camera', 'Photo Compositing'], logo: ['Logo Design', 'Branding'] },
    of: [[/album|sleeve|vinyl|record/, 'sleeve'], [/logo|wordmark/, 'logo'], [/storefront|bokeh|film|camera|composit/, 'window'], [/poster|print|landscape/, 'poster']],
  };
});
