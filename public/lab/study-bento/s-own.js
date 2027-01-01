/* West Texas. The point: a family trip, and the photographs carry it. Nearly every page is one picture. */
KX.study('big-bend', ({ ph, flip }) => {
  /* the Capitan campaign, whole: [picture, its shape] */
  const ads = [['buff', 1700 / 1708], ['river', 1700 / 1787], ['skull', 1700 / 1704], ['diamond', 1700 / 1551], ['frame', 2595 / 2181]].map(([n, ar]) => ph(KXU(`capitan-boot-co/${n}`), .5, .5, 1, { ar }));
  return {
    name: 'West Texas', sub: 'Photography, used in the Capitan campaign', black: '#20211D', dot: '#C7A06A', front: 'a', wipe: ['left'],
    names: { peak: 'The Chisos', park: 'Big Bend', canyon: 'Santa Elena Canyon', plants: 'Up close', store: 'Prada Marfa', used: 'Put to use', rise: 'Low sun', woods: 'Fence line', grid: 'Down the road', road: 'On the road' }, short: { canyon: 'The canyon', plants: 'Up close' }, host: { peak: 'park', store: 'used', rise: 'canyon', woods: 'canyon', grid: 'used', road: 'used' },
    open: { word: 'Texas', pic: ph('peak', .5, .2, 1, { flat: 1 }), bg: '#C9D3D4', wc: '#F4EFE4', ink: 'k' },
    story: [
      ['os', 'West Texas', 'I took these photographs on a family trip through West Texas,', 'and a few of them ended up in a boot campaign.', ''],
      ['park', 'Big Bend', 'Big Bend is one of the least visited national parks in the country.', 'Most of these were taken inside it.', ['range', .3, .4]],
      ['canyon', 'Santa Elena Canyon', 'At Santa Elena Canyon the Rio Grande', 'runs right along the foot of the rock.', ['elena', .88, .3]],
      ['plants', 'Up close', 'Up close, the desert is mostly prickly pear and yucca,', 'and greener than people expect.', ['plants', .2, .85]],
      ['used', 'Put to use', 'Capitan Boot Co. needed a desert behind its boots.', 'I already had one.', ['mesa', .3, .4]],
    ],
    copy: [['', 'This was a family trip,', 'and the camera came along.'], ['park', 'We went through Big Bend and up to Marfa,', 'and I came home with a folder of horizons.'], ['used', 'Later I was designing the brand for Capitan Boot Co.,', 'and the campaign needed a desert.'], ['', 'The logo went straight', 'onto my own photographs.']],
    notes: [['Prada Marfa is in here too,', 'alone on the side of U.S. 90.'], ['The mesas and the river in the Capitan ads', 'are the ones in these photographs.']],
    scenes: { park: ph('window', .5, .5, 1, {}), canyon: ph('canyon', .5, .4, 1, {}), plants: ph('range', .5, .5, 1, {}), used: ph('mesa', .5, .5, 1, { ink: 'w', sh: .35 }) },
    face: { os: flip([['range', .5, .5], ['mesa', .5, .5], ['dusk', .5, .5]], { ms: 1800, dir: 'left' }), park: flip([['mesa', .5, .3], ['haze', .5, .2], ['rise', .8, .4]], { ms: 1800, dir: 'left' }), canyon: ph('river', .7, .6, 1), plants: flip([['plants', .22, .78, 2.1], ['plants', .75, .22, 2.1], ['plants', .25, .25, 2.1], ['plants', .75, .8, 2.1]], { ms: 1500, dir: ['up', 'left'] }), used: ph(KXU('capitan-boot-co/buff'), .5, .5, 1, { ar: 1, t: ['Capitan Boot Co.', 'The campaign'], w: 1 }) },
    tiles: { park: ['mesa', .3, .2, 1.3], canyon: ['canyon', .7, .4], plants: ['plants', .22, .8, 2], used: ['dusk', .3, .5, 1.6] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      peak: full('peak', 'A sandstone peak in the Chisos Mountains over a field of green brush, with low clouds behind it', [[.55, .5, 3000]], 'park'),
      park: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['window', .5, .5, 1]), s: say([0, 7, 2, 1], ...line('park')), b: at([7, 5, 2, 1], ['haze', .5, .5, 1]),
        f1: fact([0, 5, 3, 1], 'These are the Chisos,', 'the mountains in the middle of the park.'), f2: fact([5, 4, 3, 1], 'They run from the Chisos Mountains', 'to the roadside near Marfa.'), next: next([9, 3, 3, 1], 'rise') } },
      rise: full('rise', 'The sun on the shoulder of a mountain, with cactus and dry grass in the foreground', [[.7, .5, 3000]], 'woods'),
      woods: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['woods', .5, .5, 1]), f1: fact([0, 9, 3, 1], 'Two photographs, one repeated behind the other', ''), next: next([9, 3, 3, 1], 'canyon') } },
      canyon: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['elena', .5, .47, 1]), s: say([7, 5, 2, 1], ...line('canyon'), ['#7F95A1', '#101A20']),
        f1: fact([0, 5, 3, 1], 'This bend in the river is in the Capitan ads,', 'with “Western Original” set over it.'), f2: fact([5, 4, 3, 1], 'The slope was in shade when we got there,', 'and the top of the rock was gold.'), next: next([9, 3, 3, 1], 'plants') } },
      plants: { main: 'a', cells: {
        a: at([0, 6, 0, 2], ['plants', .22, .78, 2]), b: at([6, 3, 0, 1], ['plants', .77, .2, 2]), c: at([9, 3, 0, 1], ['plants', .2, .22, 2]), d: at([6, 6, 1, 1], ['plants', .77, .82, 2]), s: say([0, 12, 2, 1], ...line('plants'), ['#3F4A2E', '#EEF0DE']),
        f1: fact([0, 5, 3, 1], 'Nearly all of it', 'has thorns.'), f2: fact([5, 4, 3, 1], 'The plants were shot in the same light as the hills,', 'and the two can run side by side.'), next: next([9, 3, 3, 1], 'store') } },
      store: full('prada', 'Prada Marfa, a small white storefront alone beside U.S. 90 under a wide pale sky', [[.5, .5, 3000]], 'grid'),
      grid: full('pgrid', 'A photograph of the empty highway laid over a grid of Prada Marfa, the same storefront repeated', [[.5, .5, 3000]], 'road'),
      road: { main: 'a', cells: {
        a: at([0, 7, 0, 3], ['road', .5, .5, 1]), b: at([7, 5, 0, 1.5], ['egrid', .5, .5, 1]), c: at([7, 5, 1.5, 1.5], ['pcrop', .72, .5, 1]),
        f1: fact([0, 9, 3, 1], 'Collages of the highway and the river, and the store up close', ''), next: next([9, 3, 3, 1], 'used') } },
      used: { main: 'a', cells: {
        a: at([0, 12, 0, 3], flip(ads, { ms: 2400, dir: 'left' })), s: say([0, 12, 2, 1], 'Put to use', 'Capitan got its desert', 'without booking a shoot.'),
        f1: fact([0, 4, 3, 1], 'Big skies and low hills', 'leave room for a logo.'), f2: fact([4, 4, 3, 1], 'I designed the Capitan brand as well,', 'and it has its own study here.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { peak: ['#B98F4E', '#20180A', '#7A5A2A'], park: ['#9AA0A2', '#14181A', '#56707D'], rise: ['#C7A06A', '#221704', '#7D5C2C'], canyon: ['#7F95A1', '#101A20', '#3F5A68'], plants: ['#3F4A2E'], store: ['#D8D2C6', '#25221D', '#56707D'], woods: ['#6B6A52'], grid: ['#D8D2C6', '#25221D', '#56707D'], road: ['#8C9AA0', '#14181A', '#56707D'], used: ['#4D402C'] },
    keys: { park: ['Photography', 'Campaigns'], canyon: ['Photography'], plants: ['Photography'], used: ['Campaigns'] },
    of: [[/capitan|campaign|boot|folder/, 'used'], [/canyon|river/, 'canyon'], [/park|big bend|chisos/, 'park']],
  };
});

/* Black & white type. The point: six patterns, and how far they go once color is off the table. So the board is black and white, and the
   patterns do the moving. */
KX.study('black-white-type', ({ cam, ph, on, pair, flip, field, sw, wall, tall, dom, loop, num }) => {
  const T = ['p-big', 'p-diag', 'p-dense', 'p-hor', 'p-grid', 'p-thick', 'p-half', 'p-bar', 'p-sparse', 'p-group', 'p-hair', 'p-dia'], W = { 'p-grid': [.5, .5, 1.5], 'p-dia': [.5, .5, 2.6], 'p-hair': [.5, .5, 1.2] }, sq = (n) => ph(n, ...(W[n] || [.5, .5, 1]), { flat: 1 }), one = { bg: '#fff', fg: '#111' };
  /* one dot, at the scale each print uses it */
  const SC = [['the fancy', 'Fine enough to print as gray', 7, .3], ['highball stepper', 'A shape in its own right', 104, .37], ['jack white', 'Pinpoints on a wide field', 46, .06]];
  const scale = (o) => dom('<div class="bw-dot"></div>', { bg: '#fff', fg: '#111', ...o, run(e) { const d = e.querySelector('.bw-dot'), t = e.querySelector('.sb-ft'), go = (k) => { const [a, b, s, r] = SC[k]; d.style.setProperty('--s', s + 'px'); d.style.setProperty('--r', r * s + 'px'); if (t) t.innerHTML = `<span>${a}<em>${b}</em></span>`; }; go(1); return loop(2200, (i) => go((i + 1) % 3)); } });
  return {
    name: 'Black & white type', sub: 'Lettering and pattern design', red: '#111111', black: '#0B0B0B', dot: '#FFFFFF', front: 'c', wipe: ['up', 'left', 'down', 'right'],
    names: { set: 'Six patterns', fancy: 'The fancy', step: 'Highball stepper', jack: 'Jack white', scale: 'Scale', wood: 'In print', bench: 'Indoors', gate: 'Outdoors' }, short: { step: 'Stepper' }, host: { wood: 'fancy', bench: 'step', gate: 'jack' },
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
    scenes: { set: flip([ph('stepper', .5, .5, 1, one), ph('white', .5, .5, 1, one), ph('fancy', .5, .5, 1, one)], { ms: 1700, dir: ['left', 'up'], ink: 'none', ...one }), fancy: ph('fancy', .5, .5, 1, { bg: '#fff', ink: 'none' }), step: ph('stepper', .5, .5, 1, { bg: '#fff', ink: 'none' }), jack: ph('white', .5, .5, 1, { bg: '#fff', ink: 'none' }), scale: ph('gate', .45, .5, 1, { ink: 'none' }) },
    face: { os: flip(T.map(sq), { ms: 900, mv: 420, dir: ['left', 'up'], ...one }), set: flip(T.map(sq), { ms: 900, mv: 420, dir: ['up', 'left'], ...one }), fancy: ph('wood', .3, .4, 1.4), step: ph('stepper', .55, .78, 2.6, { bg: '#fff' }), jack: ph('gate', .5, .45, 1.7), scale: scale({}) },
    tiles: { set: ['p-big', .5, .5, 1.6], fancy: ['fancy', .25, .55, 2], step: ['stepper', .5, .55, 2.2], jack: ['white', .8, .72, 2], scale: ['p-diag', .5, .5, 1.3] },
    pages: ({ at, say, fact, next, end, line, full }) => ({
      set: { main: 'a', cells: {
        a: at([0, 12, 0, 2], wall(['fancy', 'stepper', 'white'].map((n) => on(n, { bg: '#E4E4E0', pad: .06 })), { cols: 3, rows: 1, gap: 0, ms: 9e5, bg: '#E4E4E0' })), s: say([0, 7, 2, 1], ...line('set'), 'sb-k'), b: at([7, 5, 2, 1], wall(['p-big', 'p-dense', 'p-dia', 'p-hor', 'p-bar', 'p-diag'].map(sq), { cols: 3, rows: 2, gap: 3, ms: 9e5, bg: '#fff' })),
        f1: fact([0, 5, 3, 1], 'Spacing does the work of color.', 'A tight pattern prints dark and an open one prints light.'), f2: fact([5, 4, 3, 1], 'A few are reversed, white on black,', 'for the darkest tones.'), next: next([9, 3, 3, 1], 'wood') } },
      wood: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['wood', .5, .5, 1]), b: at([0, 6, 2, 1], ph('p-big', .5, .5, 1.4, one)), c: at([6, 6, 2, 1], ph('p-diag', .5, .5, 1, one)),
        f1: fact([0, 9, 3, 1], '“The fancy” as a print,', 'with its dots and stripes.'), next: next([9, 3, 3, 1], 'fancy') } },
      fancy: { main: 'a', cells: {
        a: at([0, 8, 0, 3], ph('fancy', .5, .5, 1, { bg: '#fff' })), b: at([7, 5, 2, 1], ['fancy', .28, .56, 5]), s: say([7, 5, 0, 2], ...line('fancy')),
        f1: fact([0, 5, 3, 1], 'Polka dots fill the “a”', 'and stripes cross the “F.”'), f2: fact([5, 4, 3, 1], 'Most of the sheet is empty,', 'with the lettering running off one corner.'), next: next([9, 3, 3, 1], 'bench') } },
      bench: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['bench', .5, .5, 1]), f1: fact([0, 9, 3, 1], '“Highball stepper” as a print,', 'the whole sheet.'), next: next([9, 3, 3, 1], 'step') } },
      step: { main: 'a', cells: {
        a: at([0, 8, 0, 3], ph('stepper', .5, .5, 1, { bg: '#fff' })), b: at([8, 4, 2, 1], cam('stepper', [[.62, .75, 2.6, 1800], [.5, .5, 2.2, 1800], [.8, .9, 3, 1600]], { bg: '#fff' })), s: say([8, 4, 0, 2], ...line('step'), 'sb-k'),
        f1: fact([0, 5, 3, 1], 'Blown up this far,', 'a dot is a shape in its own right.'), f2: fact([5, 4, 3, 1], 'One diagonal stripe fills a whole letter,', 'and the angle gives the stack some speed.'), next: next([9, 3, 3, 1], 'gate') } },
      gate: full('gate', 'Jack white as a print, leaning on a metal gate outdoors', [[.42, .5, 2700]], 'jack'),
      jack: { main: 'a', cells: {
        s: say([7, 5, 0, 2], ...line('jack')), a: at([0, 8, 0, 3], ph('white', .5, .5, 1, { bg: '#fff' })), b: at([7, 5, 2, 1], ['white', .75, .9, 3.4]),
        f1: fact([0, 5, 3, 1], 'The calligraphy at the top is thin enough', 'to pass for drawing.'), f2: fact([5, 4, 3, 1], 'The “A” and the “K” at the bottom', 'are the heaviest shapes on the sheet.'), next: next([9, 3, 3, 1], 'scale') } },
      scale: { main: 'a', cells: {
        a: at([0, 12, 0, 2], pair('stepper', ['stepper', .66, .8, 1.8])), b: at([7, 5, 2, 1], scale({ t: ['highball stepper', 'A shape in its own right'] })), s: say([0, 7, 2, 1], 'Scale', 'I build brand systems the way I built these,', 'with a few parts and strict rules.', 'sb-k'),
        f1: fact([0, 4, 3, 1], 'A dot that prints as gray in one', 'fills a capital letter in another.'), f2: fact([4, 4, 3, 1], 'The patterns are almost childlike,', 'which left room for the lettering to get complicated.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { set: ['#111111'], wood: ['#5A4330'], bench: ['#3B3937'], fancy: ['#FFFFFF', '#111111', '#111111'], step: ['#111111'], gate: ['#7D746A'], jack: ['#FFFFFF', '#111111', '#111111'], scale: ['#111111'] },
    keys: { set: ['Pattern Design', 'Branding'], fancy: ['Typography Design'], step: ['Typography Design'], jack: ['Typography Design'], scale: ['Art Direction'] },
    of: [[/pattern|tile|swatch|dot/, 'set'], [/fancy/, 'fancy'], [/stepper/, 'step'], [/jack/, 'jack'], [/typograph|scale|tone|weight/, 'scale']],
  };
});

/* Various design. The point: every piece looks like who it was for, so nothing on this board matches. */
KX.study('branding-graphics', ({ ph, flip, on, reel, wall, set }) => {
  const VN = [['blue', '#F6DE9D'], ['cast', '#E2D7C3'], ['mia', '#EFADD1'], ['mvp', '#729D8A']], one = (n, bg, pad) => on(n, { bg, pad }), lg = (n, bg, o) => on(n, { bg, fg: '#111', pad: .22, ...o });
  return {
    name: 'Covers, posters and logos', sub: 'Art direction and design since 2008', black: '#1C2322', dot: '#F0AFD3', front: 'e', wipe: ['left', 'up', 'right', 'down'],
    names: { sleeve: 'Album covers', poster: 'Posters and prints', window: 'The window', logo: 'Logos', okina: 'Okina' }, short: { poster: 'Posters' }, host: { okina: 'logo' },
    open: { word: 'Various', pic: wall([ph('abc', .5, .5, 1, { flat: 1 }), ph('candy', .5, .5, 1, { flat: 1 })], { cols: 2, rows: 1, gap: 0, ms: 9e5 }), bg: '#8CC4DE', wc: '#121212', ink: 'none' },
    story: [
      ['os', 'Covers, posters and logos', 'I’ve made covers, posters and logos for musicians and small brands since 2008.', 'I do the type, the photography and the drawing myself.', ''],
      ['sleeve', 'Album covers', 'Every sleeve had to read at vinyl size', 'and survive as a thumbnail.', ['blue', .3, .4]],
      ['poster', 'Posters and prints', 'The landscapes are double exposures,', 'two photographs printed as one.', ['balloon', .72, .5]],
      ['window', 'The window', 'I took a 4 by 6 film photograph', 'up to the size of a storefront window.', ['bokeh', .4, .6]],
      ['logo', 'Logos', 'A fashion collective, a DJ and a lifestyle brand', 'each got a logo drawn from scratch.', ['okina', .5, .5]],
    ],
    copy: [['', 'Most of this was for musicians and small brands,', 'and some was for friends starting something new.'], ['sleeve', 'The folk, pop, ambient and DJ covers have nothing in common,', 'right down to how each name is drawn.'], ['logo', 'Five clients got logos,', 'and no two could trade.'], ['window', 'Some of it was shot on film', 'and some was drawn by hand.']],
    notes: [['Hey SD got a bird on a monogram.', 'Okina got a planet and its orbit.'], ['Some had a client and a deadline.', 'Others I made for myself.']],
    scenes: { sleeve: flip(VN.map(([n, bg]) => one(n, bg, .07)), { ms: 1700, dir: ['left', 'up'], ink: 'none' }), poster: ph('balloon', .5, .5, 1, { ink: 'k' }), window: ph('shop', .5, .5, 1, { ink: 'w' }), logo: ph('okina', .5, .5, 1, { ink: 'k' }) },
    face: { os: flip([['ribbon', .5, .5, 1.05], ['candy', .5, .5, 1.15], ['vines', .5, .5, 1.05], ['verse', .5, .5, 1.1]], { ms: 1400, dir: ['up', 'left', 'down', 'right'] }), sleeve: set(VN.map(([n], i) => [ph(n, .32, .5, 1.6, { flat: 1 }), { x: .035 + i * .24, cy: .5, w: .21, ar: 1, r: 4, sh: 1 }]), { bg: '#1C2322', fg: '#fff', t: 'The same sleeves as thumbnails' }), poster: reel(['lake', 'candy', 'sky', 'ribbon', 'green', 'vines'], { ms: 1300, gap: 6, bg: '#E4E1DB' }), window: ph('bokeh', .4, .6, 1.1, { t: ['Shot on film', 'A 4x6 print'], w: 1 }), logo: flip(['lspear', 'lsd', 'lmia', 'ljc', 'lok'].map((n) => lg(n, '#fff')), { ms: 1300, dir: ['left'] }) },
    /* on a phone each design has a card of its own, two or three to a slide, rather than one card they take turns in (31 Dec 2026, his "are we
       missing a lot of the other designs here?") */
    phone: { ...Object.fromEntries([...VN.map(([n], i) => ['sleeve/a' + (i ? i + 1 : ''), n]), ...['abc', 'candy-t', 'ribbon', 'vines', 'sky-t', 'verse-t', 'green', 'blush'].map((n, i) => ['poster/a' + (i ? i + 1 : ''), n]), ['logo/a5', 'okina']].map(([c, n]) => [c, ph(n, .5, .5, 1, { flat: 1 })])),
      ...Object.fromEntries([['lspear', .2], ['lsd', .24], ['ljc', .28], ['lmia', .2]].map(([n, pad], i) => ['logo/a' + (i ? i + 1 : ''), lg(n, '#fff', { pad })])) },
    tiles: { sleeve: ['mia', .5, .5, 1.1], poster: ['candy', .5, .5, 1.3], window: ['bokeh', .4, .6], logo: ['okina', .5, .5, 1.5] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      sleeve: { main: 'a', cells: {
        a: at([0, 12, 0, 3], flip(VN.map(([n, bg]) => one(n, bg, .13)), { ms: 2400, dir: ['left', 'up'] })), s: say([0, 12, 2, 1], ...line('sleeve')),
        f1: fact([0, 5, 3, 1], 'Folk is woodgrain and halftone,', 'and pop is hand-drawn type.'), f2: fact([5, 4, 3, 1], 'The ambient record got landscapes', 'drawn in layers of fine line.'), next: next([9, 3, 3, 1], 'poster') } },
      poster: { main: 'a', cells: {
        a: at([0, 12, 0, 3], flip(['balloon-t', 'lake-t', 'abc', 'sky-t', 'ribbon', 'candy-t', 'vines', 'verse-t'].map((n) => ph(n, .5, .5, 1, { flat: 1 })), { ms: 2400, dir: ['left', 'up'] })), s: say([0, 9, 2, 1], ...line('poster')),
        f1: fact([0, 5, 3, 1], 'Other posters drop the photograph', 'and run on pattern alone.'), f2: fact([5, 4, 3, 1], 'None of the posters had a brief,', 'which made them the place to try things.'), next: next([9, 3, 3, 1], 'window') } },
      
      window: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['shop', .5, .5, 1]), b: at([8, 4, 2, 1], ['bokeh', .4, .6, 1, { t: 'The original', w: 1 }]), s: say([0, 8, 2, 1], ...line('window'), ['#24130C', '#F9E3C8']),
        f1: fact([0, 5, 3, 1], 'The photograph is “Bokeh’s Fall,”', 'orange and pink lights on black.'), f2: fact([5, 4, 3, 1], 'Nothing in it is in focus,', 'and at that size it doesn’t need to be.'), next: next([9, 3, 3, 1], 'logo') } },
      logo: { main: 'a', cells: {
        a: at([0, 12, 0, 3], flip([['lspear', .31], ['lsd', .34], ['ljc', .27], ['lmia', .3], ['lok', .27]].map(([n, pad]) => lg(n, '#fff', { pad })), { ms: 2400, dir: ['left', 'up'] })), s: say([0, 12, 2, 1], ...line('logo')),
        f1: fact([0, 4, 3, 1], 'DJ Mia’s logo sits on three rows of dots,', 'and they run across the record sleeve too.'), f2: fact([4, 4, 3, 1], 'J. Christianson grew into a full brand,', 'with its own study here.'), next: end([8, 4, 3, 1]) } },
      
    }),
    hues: { sleeve: ['#F0AFD3', '#2A0F1E', '#C2417F'], poster: ['#D9B84A', '#1F1804', '#8A6E14'], sky: ['#8FAF93', '#10190F', '#4F7354'], window: ['#D9713A', '#1F0E05', '#B5501C'], logo: ['#D9E6DC', '#16211B', '#4C6F67'], okina: ['#6A2D7A'] },
    keys: { sleeve: ['Album Art', 'Graphic Design'], poster: ['Poster Design', 'Campaigns'], window: ['Camera', 'Photo Compositing'], logo: ['Logo Design', 'Branding'] },
    of: [[/album|sleeve|vinyl|record/, 'sleeve'], [/logo|wordmark/, 'logo'], [/storefront|bokeh|film|camera|composit/, 'window'], [/poster|print|landscape/, 'poster']],
  };
});
