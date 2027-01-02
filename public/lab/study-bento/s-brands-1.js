/* Capitan Boot Co. The point: a brand made to take wear, so the buffalo was drawn as a stamp before anything else. It gets pressed into the card. */
KX.study('capitan-boot-co', ({ cam, ph, on, flip, dom, src, loop, still }) => {
  /* the mark, made one way. it comes down on the card like a stamp */
  const mark = (m, a, c, bg, fg, o = {}) => dom(`<div class="cpt ${c}" style="--m:url(${src(m)});--k:${bg}"><i></i></div>`, { bg, fg, ...o, size(e, w, h) { const d = e.querySelector('.cpt'), W = Math.min(w * (o.z || .66), h * .74 * a); d.style.cssText = `--m:url(${src(m)});--k:${bg};width:${W}px;height:${W / a}px;left:${(w - W) / 2}px;top:${(h - W / a) / 2 - (o.t ? 8 : 0)}px`; },
    run(e) { const i = e.querySelector('.cpt'); let n = null; return { on() { if (still()) return; n = i.animate([{ transform: 'translateY(-34%)', opacity: 0, easing: 'cubic-bezier(.6,0,.3,1)' }, { transform: 'translateY(2.5%)', opacity: 1, offset: .5, easing: 'cubic-bezier(.2,.8,.3,1)' }, { transform: 'none', opacity: 1 }], { duration: 640, delay: 200, fill: 'backwards' }); }, off() { n && n.cancel(); } }; } });
  /* the buffalo in leather, thread and ink, rendered in Blender. each one has a picture of the bare material too (its name with a 0), and the mark
     is pressed or sewn into that. the print holds still */
  const WAYS = [['Stamped', 'stamp', '#D9C49C', '#2A2A1A'], ['Embossed', 'emboss', '#8F5F35', '#FFF4E2'], ['Stitched', 'stitch', '#5A5945', '#F6F1E2'], ['Printed', 'print', '#23231A', '#EFEAD9']];
  const way = ([t, n, bg, fg], o = {}) => { const P = (n === 'print' ? [n] : [`${n}0`, n]).map((x) => ph(x, .5, .5, o.z || 1));
    return dom(P.map((p) => `<div class="cpw">${p.html()}</div>`).join(''), { bg, fg, t, ...o, size(e, w, h) { e.querySelectorAll('.cpw').forEach((x, i) => P[i].size(x, w, h)); },
      run(e) { const X = [...e.querySelectorAll('.cpw')]; let a = null; return { on() { X.forEach((x) => { x.style.visibility = 'visible'; }); if (still() || !X[1]) return;
        a = n === 'stitch' ? X[1].animate([{ clipPath: 'inset(0 76% 0 0)' }, { clipPath: 'inset(0 20% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 2000, delay: 250, fill: 'backwards', easing: 'cubic-bezier(.4,0,.3,1)' }) : X[1].animate([{ opacity: 0 }, { opacity: 1 }], { duration: 170, delay: 480, fill: 'backwards' }); }, off() { a && a.cancel(); X.forEach((x) => { x.style.visibility = ''; }); } }; } }); };
  /* the skull lockup, from a thumbnail to a banner */
  const SZ = [['Hangtag', .3], ['Label', .6], ['Banner', 1]];
  const sizes = (o) => dom(`<img class="cpt-s" src="${src('m-skull')}" alt="">`, { bg: '#5A5945', fg: '#EFEAD9', t: SZ[0][0], ...o, size(e, w, h) { const i = e.querySelector('.cpt-s'), W = Math.min(w * .86, h * 1.16); e._s = (k) => { const [n, z] = SZ[k % 3], f = e.querySelector('.sb-ft'); const v = W * z; i.style.width = v + 'px'; i.style.left = (w - v) / 2 + 'px'; i.style.top = (h - v * 596 / 1016) / 2 - (o && o.t === '' ? 0 : 8) + 'px'; if (f) f.textContent = n; }; e._s(e._k == null ? 0 : e._k); }, run: (e) => loop(1700, (i) => { e._k = still() ? 2 : i; e._s(e._k); }) });
  /* the skull on the photograph, then on the two brand colors. both pictures have it in the same place, so it holds still while the ground changes */
  const skull = (o = {}) => flip([ph('skull', .5, .5, 1, { flat: 1 }), ph('block', .5, .5, 1, { flat: 1 })], { ms: 2600, mv: 1000, dir: ['up', 'left'], ...o });
  return {
    name: 'Capitan Boot Co.', sub: 'Branding, design', black: '#2A2A1A', dot: '#C4B594', front: 'a', wipe: ['down', 'left'],
    names: { stamp: 'The buffalo', badge: 'Over the desert', skull: 'The bull skull', type: 'The type', river: 'Western original', camp: 'The campaign' }, short: { stamp: 'The buffalo', skull: 'The skull', type: 'The type', camp: 'The campaign' }, host: { badge: 'stamp', river: 'camp' },
    open: { word: 'Capitan', pic: ph('diamond', .5, .47, 1, { flat: 1 }), bg: '#8C9AA0', wc: '#EFE3C8', ink: 'w' },
    story: [
      ['os', 'Capitan Boot Co.', 'Capitan makes Western boots and needed a brand as hard-wearing as they are.', 'I designed all of it and shot the campaign.', ''],
      ['stamp', 'The buffalo', 'The buffalo had to work in leather and denim before it went on a screen,', 'which is why it’s drawn as a stamp.', ['buff', .5, .5]],
      ['skull', 'The bull skull', 'The bull skull works small on a hangtag and large on a banner,', 'from a single drawing.', ['sys', .5, .5]],
      ['type', 'The type', 'Capitan’s name is a hand-cut serif,', 'and a heavy sans handles the labels and banners.', ['type', .1, .3]],
      ['camp', 'The campaign', 'The campaign photographs are mine,', 'taken in Big Bend, the country these boots are for.', ['river', .5, .6]],
    ],
    copy: [['', 'Capitan Boot Co. needed a brand', 'that could take a beating.'], ['stamp', 'I set the rule up front.', 'Every mark had to survive stamping, stitching and embossing, or it was out.'], ['type', 'What passed was a small set of marks, two typefaces', 'and a palette pulled from the desert.'], ['camp', 'The campaign puts them straight onto my photographs', 'of Big Bend.']],
    notes: [['Every color, typeface and mark was tested', 'the way it would be produced.'], ['The heavy sans has a second cut with rounded corners,', 'for softer surfaces.']],
    scenes: { stamp: flip(WAYS.map((x) => way(x, { t: '', z: 1.3 })), { ms: 2900, mv: 560, dir: 'down', ink: 'none' }), skull: skull({ ink: 'none' }), type: mark('badge', 1212 / 544, 'cptp', '#EFEAD9', '#2A2A1A', { z: .86, ink: 'none' }), camp: flip([ph('river', .5, .4, 1), ph('frame', .5, .5, 1), ph('buff', .5, .45, 1)], { ms: 2100, dir: 'left', ink: 'none' }) },
    face: { os: flip(WAYS.map((x) => way(x)), { ms: 2900, mv: 520, dir: ['down', 'left'] }), stamp: cam('buff', [[.52, .5, 1.9, 1700], [.5, .5, 1]]), skull: sizes(), type: ph('type', 0, .3, 1), camp: cam('frame', [[.5, .5, 1, 1700], [.5, .5, 1.3]]) },
    tiles: { stamp: ['buff', .5, .5, 2], skull: ['sys', .5, .5, 1.5], type: ['type', 0, .3, 1.1], camp: ['river', .5, .75, 1] },
    pages: ({ at, say, fact, next, end, line, full }) => ({
      stamp: { main: 'a', cells: {
        a: at([0, 6, 0, 1.5], way(WAYS[0], { z: 1.1 })), b: at([6, 6, 0, 1.5], way(WAYS[1], { z: 1.1 })), c: at([0, 6, 1.5, 1.5], way(WAYS[2], { z: 1.1 })), d: at([6, 6, 1.5, 1.5], way(WAYS[3], { z: 1.1 })), s: say([0, 12, 2, 1], ...line('stamp')),
        f1: fact([0, 5, 3, 1], 'Stamps blur and embossing flattens,', 'and one solid shape survives both.'), f2: fact([5, 4, 3, 1], 'Scuff the boot', 'and you can still read the brand.'), next: next([9, 3, 3, 1], 'badge') } },
      badge: full('buff', 'The Capitan buffalo in cream over a photograph of mesas and desert brush', [[.5, .5, 2700]], 'skull'),
      skull: { main: 'a', cells: {
        a: at([0, 12, 0, 3], skull()), s: say([0, 12, 2, 1], ...line('skull')),
        f1: fact([0, 5, 3, 1], 'It’s drawn on a geometric grid,', 'which holds the proportions at any size.'), f2: fact([5, 4, 3, 1], '“Western Original” starts here', 'and carries into the campaign.'), next: next([9, 3, 3, 1], 'type') } },
      type: { main: 'a', cells: {
        a: at([0, 12, 0, 2], mark('badge', 1212 / 544, 'cptp', '#EFEAD9', '#2A2A1A', { z: .86 })), b: at([7, 5, 2, 1], cam('type', [[.5, .2, 1, 1900], [.5, .62, 1, 1700]])), s: say([0, 7, 2, 1], ...line('type'), ['#5A5945', '#F1ECDC']),
        f1: fact([0, 5, 3, 1], 'The palette is the desert,', 'in tan, olive and a brown that’s almost black.'), f2: fact([5, 4, 3, 1], 'The rough edges are drawn into the letters,', 'and the name arrives already broken in.'), next: next([9, 3, 3, 1], 'river') } },
      river: full('river', 'Western Original set in cream over a photograph of a river bending through desert hills', [[.5, .5, 2700]], 'camp'),
      camp: { main: 'a', cells: {
        a: at([0, 12, 0, 3], flip(['frame', 'diamond', 'river', 'buff'], { ms: 2400, mv: 900, dir: ['left', 'up'] })), s: say([0, 12, 2, 1], 'The campaign', 'I drew the marks and shot the desert behind them,', 'and Capitan had its labels and its ads.'),
        f1: fact([0, 4, 3, 1], 'The mark goes right on the photograph.', 'The ad needs nothing else.'), f2: fact([4, 4, 3, 1], 'I’d already photographed the desert on a family trip.', 'There was no shoot to wait for.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { stamp: ['#A98F69', '#211809', '#7A6240'], badge: ['#5A5945'], skull: ['#5A5945'], type: ['#EFEAD9', '#2A2A1A', '#7A6A46'], river: ['#8A9AA2', '#14191C', '#4E6069'], camp: ['#C4B594', '#2A2A1A', '#7A6A46'] },
    keys: { stamp: ['Logo Design', 'Branding'], skull: ['Logo Design', 'Branding'], type: ['Typography Design'], camp: ['Campaigns', 'Photography'], badge: ['Branding'], river: ['Campaigns', 'Photography'] },
    of: [[/photo|big bend|campaign|landscape/, 'camp'], [/type|northwest|oldman/, 'type'], [/skull|grid|proportion/, 'skull'], [/buffalo|stamp|mark|emboss/, 'stamp']],
  };
});

/* Hill Country Oakworks. The point: three parts (flat color, an oak, big type) that hold at any size. One frame turns into each piece. */
KX.study('hill-country-oak', ({ cam, ph, on, flip, sw, dom, src, loop }) => {
  const C = { cream: '#ECE2C5', must: '#ECC265', org: '#DA8849', brick: '#D45E3D', teal: '#8FBBA8', brown: '#382713' };
  /* each: left, top, width, height in % of the frame, and the corner */
  const F = [
    ['Billboard', 'Wide, with the name on the left', 2.9, 0, { teal: [50, 0, 26, 47, 0], sun: [73, -34, 26, 75.4, 50], brick: [0, 0, 50, 100, 0], tree: [55.5, 6, 36.5, 88.2, 0], land: [50, 90, 50, 10, 0], hill: [4, 46, 16.4, 14, 0], coun: [22.4, 46, 32.4, 14, 0], oak: [4, 66, 39.7, 14, 0], tex: [4, 86, 40, 9, 0, 0] }],
    ['Poster', 'The tree in the middle, three circles around it', 1.43, 0, { teal: [-14, -24, 57, 81.5, 50], sun: [44, -30, 48, 68.6, 50], brick: [-6, 52, 48, 68.6, 50], tree: [24.5, 14, 60, 71.5, 0], land: [0, 84, 100, 16, 0], hill: [6, 78, 18, 7, 0, 0], coun: [27, 78, 34, 7, 0, 0], oak: [6, 88, 50, 7, 0, 0], tex: [4, 74, 92, 12.6, 0] }],
    ['Phone', 'The name up top, the tree at the foot', .48, .13, { teal: [0, 52, 46, 26, 0], sun: [42, 48, 70, 33.6, 50], brick: [0, 0, 100, 52, 0], tree: [7, 60, 88, 35.2, 0], land: [0, 93.5, 100, 6.5, 0], hill: [8, 27, 33, 4.7, 0], coun: [8, 34.5, 66, 4.7, 0], oak: [8, 42, 80.5, 4.7, 0], tex: [8, 90, 80, 4, 0, 0] }],
  ];
  const L = [['teal', C.teal], ['sun', C.org], ['brick', C.brick], ['land', C.brown], ['tree', 'm-tree'], ['hill', 'w-hill'], ['coun', 'w-country'], ['oak', 'w-oakworks'], ['tex', 'w-texas']];
  const shape = (o = {}) => dom(`<div class="okw">${L.map(([k, c]) => `<div data-k="${k}" style="background:${c[0] === '#' ? c : `url(${src(c)}) 50% 50% / 100% 100% no-repeat`}"></div>`).join('')}</div>`, { bg: C.must, fg: C.brown, t: ['Billboard', ''], ...o,
    size(e, w, h) { const f = e.querySelector('.okw'), t = e.querySelector('.sb-ft'), X = [...f.children], P = o.pad || 26, B = o.t === '' ? P : 56; e._s = (k) => { const [n, s, a, r, G] = F[k % 3], W = Math.min(w - 2 * P, (h - P - B) * a), H = W / a; f.style.width = W + 'px'; f.style.height = H + 'px'; f.style.left = (w - W) / 2 + 'px'; f.style.top = P + (h - P - B - H) / 2 + 'px'; f.style.borderRadius = r * W + 'px'; f.style.setProperty('--b', r ? '5px' : '0px'); X.forEach((x) => { const [l, y, ww, hh, c, op] = G[x.dataset.k]; x.style.left = l + '%'; x.style.top = y + '%'; x.style.width = ww + '%'; x.style.height = hh + '%'; x.style.borderRadius = c + '%'; x.style.opacity = op == null ? 1 : op; }); if (t) t.innerHTML = `${n}<em>${s}</em>`; }; e._s(e._k || 0); },
    run: (e) => loop(o.ms || 2100, (i) => { e._k = i + (o.at || 0); e._s(e._k); }) });
  /* the oak and the name sewn onto a tee in each of the four colors, rendered in Blender. one tall picture, four tees */
  const tees = () => flip([0, 1, 2, 3].map((i) => ph('tagl', .5, (i + .5) / 4, 1.03, { flat: 1 })), { ms: 2300, mv: 700, dir: ['left', 'up'] });
  const tone = (t, bg, fg = C.brown) => dom('', { t, bg, fg });
  return {
    name: 'Hill Country Oakworks', sub: 'Campaign direction, branding', black: '#2E2113', dot: C.must, cream: '#F3EBD3', front: 'a', wipe: ['left', 'up'],
    names: { ref: 'The brief', bill: 'By the road', parts: 'Three parts', color: 'The colors', fit: 'Every size', man: 'On a shirt', type: 'The type' }, short: { fit: 'Every size' }, host: { bill: 'fit', man: 'type' },
    open: { word: 'Oakworks', pic: ph('banner', .5, .5, 1, { flat: 1 }), bg: '#4FA7C9', wc: C.must, ink: 'w', shade: .4 },
    story: [
      ['os', 'Hill Country Oakworks', 'Hill Country Oakworks makes whiskey barrels from Texas oak.', 'I directed its brand campaign.', ''],
      ['ref', 'The brief', 'They wanted Texas heritage without the Western cliché.', 'I went to travel posters and old highway signs instead.', ['poster', .55, .4]],
      ['parts', 'Three parts', 'Everything is built from flat color,', 'one oak and very heavy type.', ['sun', .3, .7]],
      ['color', 'The colors', 'The palette had to say Texas without red, white and blue.', 'It comes from the landscape at last light.', ['land', .3, .6]],
      ['fit', 'Every size', 'Each size gets a layout of its own,', 'a lock screen as much as a billboard.', ['phone', .5, .4]],
      ['type', 'The type', 'One set of letters runs on the billboard, the poster and the shirt,', 'with a new color and shadow each time.', ['word', .3, .5]],
    ],
    copy: [['', 'Hill Country Oakworks wanted to look like Texas heritage', 'and nothing like the brands already doing it.'], ['ref', 'Our references were mid-century travel posters', 'and the signs along old highways.'], ['parts', 'I cut the campaign down to three parts,', 'flat color, one oak and heavy type.'], ['fit', 'Every piece in the campaign rearranges them', 'for wherever it has to run.']],
    notes: [['I designed every piece of it,', 'down to the shirt.'], ['The shapes in the artwork', 'echo a whiskey barrel.']],
    scenes: { ref: ph('poster', .5, .57, 1, { ink: 'none' }), parts: flip([ph('oak', .5, .5, 1), ph('mark', .5, .8, 1), ph('oakt', .5, .5, 1)], { ms: 1900, dir: ['left', 'up'], ink: 'none' }), color: cam('land', [[.5, .8, 1, 1900], [.5, .3, 1]], { ink: 'none' }), fit: ph('phone', .5, .47, 1, { ink: 'none' }), type: ph('word', .5, .5, 1, { ink: 'none' }) },
    face: { os: ph('man', .55, .62, 1), ref: ph('land', .5, .6, 1), parts: ph('sun', .45, .5, 1.1), color: sw([{ c: C.must }, { c: C.org }, { c: C.brick }, { c: C.teal }, { c: C.brown }], { big: 3, ms: 1100 }), fit: shape({ t: '', pad: 14 }), type: on('tagt', { pad: .12, pv: .12, bg: '#E7D8AD' }) },
    tiles: { ref: ['poster', .6, .4, 1.2], parts: ['sun', .3, .7, 1.2], color: ['land', .4, .7], fit: ['phone', .5, .5, 1.5], type: ['word', .25, .55, 1.5] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      ref: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['poster', .5, .57, 1]), s: say([0, 12, 2, 1], ...line('ref'), [C.brick, '#FFF3DC']),
        f1: fact([0, 5, 3, 1], 'Big blocks of color, and type', 'you can read from a truck.'), f2: fact([5, 4, 3, 1], 'A worn texture goes over everything,', 'and a phone screen looks as printed as the poster.'), next: next([9, 3, 3, 1], 'bill') } },
      bill: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['bill', .5, .5, 1]), s: say([0, 12, 2, 1], 'By the road', 'The name takes one half of the billboard', 'and the tree takes the other.'),
        f1: fact([0, 9, 3, 1], 'The billboard', 'in winter.'), next: next([9, 3, 3, 1], 'parts') } },
      parts: { main: 'a', cells: {
        a: at([0, 7, 0, 2], ['oak', .5, .5, 1]), b: at([7, 5, 0, 2], on('tagt', { pad: .13, pv: .13, bg: '#E7D8AD' })), c: at([0, 12, 2, 1], sw([{ c: C.must }, { c: C.org }, { c: C.brick }, { c: C.teal }], { big: 2.4, ms: 1200 })), s: say([0, 12, 2, 1], ...line('parts')),
        f1: fact([0, 5, 3, 1], 'Once the three parts were set,', 'every new piece was a question of layout.'), f2: fact([5, 4, 3, 1], 'The oak is always one flat silhouette,', 'recognizable from the road.'), next: next([9, 3, 3, 1], 'color') } },
      color: { main: 'a', cells: {
        a: at([0, 12, 0, 2], tees()), s: say([0, 12, 2, 1], ...line('color')), b: at([0, 3, 2, 1], tone('Mustard', C.must)), c: at([3, 3, 2, 1], tone('Orange', C.org)), d: at([6, 3, 2, 1], tone('Brick', C.brick, '#FFF3DC')), e: at([9, 3, 2, 1], tone('Teal', C.teal)),
        f1: fact([0, 5, 3, 1], 'Teal is the sky, brick is the hills', 'and mustard is the fields.'), f2: fact([5, 4, 3, 1], 'The oak stays dark enough', 'to read against any of them.'), next: next([9, 3, 3, 1], 'fit') } },
      fit: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['phone', .5, .5, 1]), s: say([0, 12, 2, 1], ...line('fit'), 'sb-k'),
        f1: fact([0, 5, 3, 1], 'On the billboard the name takes one half', 'and the tree takes the other.'), f2: fact([5, 4, 3, 1], 'On a lock screen the tree drops to the bottom', 'and leaves the middle open.'), next: next([9, 3, 3, 1], 'man') } },
      man: full('man', 'A man in a white cowboy hat wearing a white shirt with the Hill Country Oakworks wordmark', [[.58, .5, 2700]], 'type'),
      type: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['word', .5, .5, 1]), s: say([0, 7, 2, 1], 'The type', 'I kept the rules short enough', 'for the next designer to work without me.', [C.must, C.brown]), b: at([7, 5, 2, 1], on('tagt', { pad: .1, pv: .14, bg: '#E7D8AD' })),
        f1: fact([0, 4, 3, 1], 'The lettering holds up on cotton', 'and at the side of the road.'), f2: fact([4, 4, 3, 1], 'On the shirt, the name', 'is enough.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { ref: [C.brick], bill: ['#6B5F45'], parts: [C.org, '#2A1606', '#B9602A'], color: [C.teal, '#12241D', '#3F7765'], fit: [C.must, '#2A1C05', '#B07A16'], man: ['#A9C4DA', '#10202C', '#3F6B8C'], type: [C.must, '#2A1C05', '#C1512F'] },
    keys: { ref: ['Art Direction', 'Campaigns'], parts: ['Art Direction', 'Graphic Design'], color: ['Branding'], fit: ['Campaigns'], bill: ['Campaigns'], man: ['Branding'], type: ['Typography Design'] },
    of: [[/type|greatdome|avenir/, 'type'], [/size|billboard|phone|screen|format/, 'fit'], [/color|palette|orange|mustard/, 'color'], [/clich|heritage|poster|sign|reference/, 'ref'], [/silhouette|tree|three/, 'parts']],
  };
});

/* J. Christianson. The point: a shape simple enough that only its colors have to change. Four circles, and everything they turn into. */
KX.study('j-christianson', ({ ph, on, flip, field, svg }) => {
  const Y = '#E5D443', O = '#E19D3F', R = '#D4602F', T = '#85B5AE', B = '#593D19', V = '#B6B548', W = '#FBF4E4';
  const CO = [[W, [T, O, R, B]], [B, [Y, O, R, T]], [T, [W, Y, B, R]], [V, [B, W, O, R]], [R, [W, Y, O, B]], [Y, [B, R, T, O]]];
  const mark = (o = {}) => svg((w, h) => { const r = Math.min(w, h) * (o.z || .19), g = r * 1.07, x = w / 2, y = h / 2; return `<rect class="jcn" width="${w}" height="${h}"/>${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => `<circle class="jcn" cx="${x + a * g}" cy="${y + b * g}" r="${r}"/>`).join('')}`; }, { bg: W, go: (s, k) => { const [b, c] = CO[(k + (o.at || 0)) % CO.length]; s.querySelector('rect').style.fill = b; s.querySelectorAll('circle').forEach((x, i) => { x.style.fill = c[i]; x.style.transitionDelay = i * 70 + 'ms'; }); }, ms: 1500, ...o });
  /* the whole logo, the circles over the name, on white, then brown, then teal. NAME = the name traced from the artwork, 2000 x 206 */
  const NAME = 'M331 161l-4 0-14-1-12-2-6-2-9-4-7-4-8-6-8-7-4-5-4-5-4-7-4-9-2-6-2-10 0-5 0-14 0-4 2-9 2-7 6-12 4-6 5-6 6-6 7-6 7-4 7-4 9-4 8-2 8-2 13-1 12 1 18 2 17 4 7 2 1 1 1 2 1 2 0 16 1 4 0 5 1 13 0 5-1 2-1 0-1-1-2-12-1-7-5-10-2-3-4-5-3-5-5-3-5-4-5-2-7-2-6-1-6-1-6 0-13 2-7 2-5 2-10 6-9 8-6 8-4 6-3 9-2 6-3 10-1 19 0 3 0 6 2 11 2 9 4 11 3 7 4 6 4 5 4 4 9 6 8 4 7 2 8 2 12 0 6 0 9-2 10-4 9-6 6-6 6-9 3-8 2-6 2-9 1-7 1-1 1 0 1 1 0 5-1 3-1 24-1 16-1 2-1 1-5 2-14 4-14 2zM14 205l-8 0-4-2-1-2 0-2 1-6 2-3 2-1 4-2 10 0 6 0 7-1 4-3 4-5 3-9 3-8 1-14 1-17 0-19 1-4 0-59-1-5 0-18 0-7-1-4-1-4-1-2-4-1-4-1-4 0-1-1-1 0 1-1 2 0 47 0 1 1 0 1-9 1-3 1-1 3-2 3-1 11 0 16 0 6 0 43 0 4 0 25 0 3 0 5-1 9-2 10-2 7-2 5-4 7-4 6-6 7-15 15-5 4-7 6zM936 74l0 0-1-3-1-8-2-8-2-5-2-2-6-6-3-3-4-1-7-2-19-1-2 0 0-1 4-1 3 0 10 0 7 0 13 2 10 2 3 1 1 2 0 7 0 3 0 9-1 4 0 8zM1643 74l0 0-1-3-1-8-2-8-2-5-2-2-6-6-3-3-4-1-6-2-20-1-2 0 1-1 3-1 3 0 10 0 8 0 12 2 11 2 2 1 1 2 0 7 0 3 0 9-1 4 0 8zM1772 160l-10 0-4 0-2-1-6-1-7-2-8-4-8-6-5-4-4-5-6-8-2-4-4-10-1-9-1-6 0-6 0-5 3-11 2-7 3-6 4-6 4-5 5-5 5-4 9-6 4-1 8-3 12-2 8 0 4 0 3 1 6 1 6 2 4 2 7 4 8 6 6 6 4 6 6 10 2 7 2 7 1 9 0 6-1 6-2 11-2 4-4 8-6 9-9 8-9 6-7 4-6 2zM989 80l0-7 1-4 0-2 0-3 1-13 0-13 1-2 1-1 3 0 17 0 11 0 6 1 0 0-2 1-10 0-7 1-4 1-3 3-3 2-4 6-2 5-2 10-2 3 0 8zM1095 78l-1 1-1-2-1-10-3-12-4-8-4-4-4-4-5-2-5-1-1 0 0-1 5 0 7 0 11 0 2 0 1 1 1 2 0 15 1 11-1 3 1 2 1 4zM1351 158l-3 0-5 0-13 0-7 0-7 0 0-1 0 0 5 0 2-1 1-2 0-3 0-4-2-6-6-16-5-9-1-2-2 0-9 0-5 1-15 0-4-1 0-1 5 0 15 0 4 0 8 0 2-1 0-1 0-1-5-13-19-44-1-1-1 0-1 2-1 4-3 6-1 4-3 6-1 3-5 12-1 3-3 7-3 8-1 2 0 2 1 2 0 1-3 1-2 4-6 20-1 9 0 4 1 2 4 2 3 1 6 0 1 0 0 1-2 0-4 0-4 0-4 0-12 0-6 0-4 0 1-1 4-1 2-2 2-1 4-6 4-8 8-17 5-13 3-7 0-3 4-6 0-3 3-7 1-3 3-7 1-3 3-7 1-2 1-2 1-4 1-2 7-17 1-1 3 0 1 0 1 1 27 64 3 8 15 35 4 7 4 4 3 2 6 1-1 1zM1501 158l-1 0-3-3-86-106-1 1 0 1 0 71 1 8 1 10 3 8 2 4 2 2 3 2 5 1 3 0 1 0 0 1-1 0-7 1-11-1-8 0-5 0-5 0 0-1 6-1 2-2 2-4 1-4 1-4 1-9 1-9 0-76-1-2-3-4-4-3-5-2-1-1 0 0 3-1 19 0 1 0 2 1 11 15 63 77 4 5 2 2 1-1 0-1 0-61-2-16-2-8-2-4-2-3-2-2-4-2-5 0-3 0-1-1 0 0 1-1 8 0 7 0 11 0 5 0 5 1 0 0 0 0-3 1-3 0-2 3-2 3-1 11-1 8 0 94 0 2zM1985 158l-2 0-3-3-85-106-1 1 0 1 0 71 0 8 2 10 2 8 3 4 2 2 3 2 5 1 3 0 1 0 0 1-1 0-8 1-10-1-9 0-5 0-4 0 0-1 5-1 3-2 2-4 1-4 1-4 1-9 0-9 1-76-1-2-3-4-4-3-6-2 0-1 0 0 3-1 19 0 1 0 1 1 12 15 63 77 4 5 2 2 0-1 1-1 0-61-2-16-2-8-2-4-2-3-2-2-4-2-5 0-3 0-1-1 0 0 1-1 8 0 6 0 12 0 5 0 5 1 0 0-6 1-2 3-2 3-2 11 0 8 0 94 0 2zM563 158l-3 0-5 0-12 0-5 0-8 0 0 0 0-1 0 0 6 0 3-2 1-2 2-6 0-10 0-37 0-2-2-1-12 0-9 1-28 0-10-1-2 1-1 1 0 1 0 37 1 4 0 4 1 6 0 2 2 3 4 1 4 0 1 0 0 1-1 0-7 0-5 0-12 0-6 1-4-1-2 0-1 0 0-1 1 0 2 0 3-1 3-2 1-3 1-5 0-9 0-80 0-9-1-6-2-3-2-2-3 0-2 0-1-1 0 0 1-1 2 0 4 0 6 0 12 0 5 0 7 0 1 1 0 0-1 1-4 0-4 1-2 2 0 2-1 6-1 9 0 35 0 2 1 1 3 1 41-1 17 1 2-1 0-1 0-38 0-9-2-7-1-2-3-1-6 0 0-1 0 0 0-1 8 0 4 0 14 0 5 0 7 1 0 0-1 1-3 0-3 0-1 1-2 2-1 8-1 8 0 81 1 8 1 8 1 2 3 1 6 1 0 1-1 0zM712 159l-5 0-4-1-3-2-3-3-5-10-15-31-4-6-4-5-3-3-4-2-5-1-5-1-9 0-1 1-1 1 0 41 0 8 2 8 2 3 4 1 4 0 0 0 0 1-8 0-5 0-14 0-4 0-7 0 0-1 1 0 5 0 2-1 1-2 2-5 1-19 0-73-1-10 0-5-2-3-2-2-3 0-3 0-1-1 0 0 7-1 6 0 30 0 3 0 10 1 6 1 6 2 5 2 4 3 5 4 2 4 1 4 1 6 0 7-2 5-2 3-2 2-3 3-3 2-6 3-13 5-1 1 0 0 1 1 3 0 5 2 3 2 4 4 4 6 6 11 11 22 3 6 4 5 2 2 3 2 8 1 0 1-1 0zM799 158l-3 0-5 0-12 0-6 0-8 0 0-1 1 0 4 0 3-1 1-1 1-1 2-6 1-13 0-76-1-12-1-5-1-3-1-1-4-1-5-1 0 0 0-1 5 0 3 0 5 0 13 0 5 0 8 1 0 0 0 1-4 0-4 0-1 1-1 2-2 8 0 10 0 77 0 9 1 8 2 3 2 1 7 1 0 1-1 0zM916 158l-3 0 0 0 2-1 2-1 4-2 4-4 3-4 1-5 1-4 0-6-2-6-2-3-5-6-3-2-7-4-12-6-16-7-8-4-6-4-5-4-4-4-2-3-1-4-1-5 0-6 2-8 2-4 4-6 5-3 7-5 5-2 5 0-2 2-3 0-4 3-3 2-4 4-2 5-1 5 1 7 1 4 3 5 6 6 5 4 8 3 24 11 12 6 4 4 4 4 2 3 3 5 1 6 0 5-1 6-3 6-4 6-5 5-6 4zM1056 158l-3 0-5 0-12 0-6 0-7 0 0-1 1 0 4 0 3-2 2-2 1-4 1-14 0-96-1-3 1 0 1-1 11 0 2 1 1 0-1 3 0 97 1 13 1 5 1 1 2 1 7 1 0 1-1 0zM1177 158l-3 0-5 0-12 0-6 0-8 0 0-1 1 0 4 0 3-1 1-1 1-1 2-6 1-13 0-76-1-12-1-5-1-3-1-1-4-1-5-1 0 0 0-1 5 0 3 0 5 0 13 0 5 0 8 1 0 0 0 1-4 0-4 0-1 1-1 2-2 8 0 10 0 77 0 9 1 8 2 3 2 1 7 1 0 1-1 0zM1623 158l-2 0-1 0 2-1 2-1 4-2 4-4 3-4 2-5 0-4 0-6-2-6-2-3-5-6-3-2-6-4-13-6-16-7-8-4-6-4-5-4-3-4-3-3-1-4-1-5 0-6 2-8 2-4 4-6 5-3 7-5 6-2 4 0-2 2-3 0-4 3-3 2-4 4-2 5-1 5 1 7 1 4 3 5 6 6 6 4 7 3 24 11 12 6 5 4 4 4 2 3 2 5 1 6 0 5-1 6-2 6-5 6-4 5-7 4zM1774 158l11-4 7-4 7-7 6-8 4-7 2-8 2-10 1-9 0-9 0-7-3-13-4-11-5-10-6-6-5-3-4-3-10-4-3 0-13 0-3 1-6 2-4 2-6 3-8 8-4 5-2 4-2 5-2 6-2 7-1 7-1 7 0 11 1 6 1 10 4 12 4 8 4 5 4 4 4 4 4 2 10 4 4 1zM660 92l6 0 2-2 2-1 6-4 5-5 2-3 2-4 1-6 0-7-1-6-2-5-4-5-3-3-4-2-8-2-3 0-3 0-14 0-1 1-2 3 0 6 0 44 1 1 1 0zM907 160l-2 0-12 0-13-1-16-3-4-1-1-1-1-2 0-43 0-2 1 0 0 0 1 1 0 6 1 5 1 10 2 6 4 8 4 5 5 4 4 2 9 3 6 1 15 1-1 1zM1615 160l-3 0-12 0-13-1-16-3-4-1-1-1-1-2 0-43 1-2 0 0 1 0 0 1 0 6 1 5 1 10 2 6 4 8 4 5 5 4 4 2 9 3 6 1 15 1-1 1zM1274 114l-12 0 1-1 11 0zM168 159l-6 0-4-1-3-3-2-4-1-7 1-3 2-3 2-2 5-2 5-1 5 2 4 4 2 4 0 7-2 4-2 2-2 2z';
  const LG = [['#FFFFFF', [T, O, R, B], B], [B, [Y, O, R, T], W], [T, [W, Y, B, R], '#3A2310']];
  const logo = (o = {}) => svg((w, h) => { const r = Math.min(w / 6.4, h / 5.4) * (o.z || .6), g = r * 1.07, x = w / 2, n = 6 * r / 2000, y = h / 2 - 1.42 * r + g - r * .65; return `<rect class="jcn" width="${w}" height="${h}"/>${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => `<circle class="jcn" cx="${x + a * g}" cy="${y + b * g}" r="${r}"/>`).join('')}<path class="jcn" fill-rule="evenodd" d="${NAME}" transform="translate(${x - 3 * r} ${y + g + r * 1.85}) scale(${n})"/>`; }, { bg: '#FFFFFF', fg: B, go: (s, k) => { const [b, c, t] = LG[k % 3]; s.querySelector('rect').style.fill = b; s.querySelector('path').style.fill = t; s.querySelectorAll('circle').forEach((x, i) => { x.style.fill = c[i]; x.style.transitionDelay = i * 70 + 'ms'; }); }, ms: 2300, ...o });
  /* the logo and the tree on things the label could sell, rendered in Blender. two to a picture: kraft over canvas, cotton over leather */
  const SW = { kraft: ['brown', .2415], canvas: ['brown', .7455], tee: ['olive', .25], hide: ['olive', .746] }, made = (k, o = {}) => ph(SW[k][0], .5, SW[k][1], o.z || 1.06, { flat: 1, ...o });
  /* the palette on its own: four plain stripes that change the way the logo does */
  const stripes = (o = {}) => svg((w, h) => [0, 1, 2, 3].map((i) => `<rect class="jcn" x="${w * i / 4 - .5}" width="${w / 4 + 1}" height="${h}"/>`).join(''), { bg: W, go: (s, k) => { const c = CO[k % CO.length][1]; s.querySelectorAll('rect').forEach((x, i) => { x.style.fill = c[i]; x.style.transitionDelay = i * 70 + 'ms'; }); }, ms: 1500, ...o });
  /* the dot pattern: four colours in one cluster, the rest brown or olive */
  const dots = (cols, o = {}) => field((x, y, k, c, r) => { const P = [[c - 3, r - 2], [Math.max(0, Math.floor(c / 4)), 0], [Math.floor(c / 2), Math.floor(r / 2)], [0, r - 2]], [a, b] = P[k % 4], i = x - a, j = y - b, on = i >= 0 && i < 2 && j >= 0 && j < 2; return { bg: on ? [[Y, R], [O, T]][j][i] : k % 2 ? V : B, sc: .88, br: '50%' }; }, { cols, bg: '#FFFFFF', ms: 1700, wave: (x, y) => (x + y) * 26, ...o });
  return {
    /* on a phone each made thing has a square of its own, with its mark in the middle */
    phone: { 'mark/b': made('kraft'), 'mark/c': made('tee'), 'mark/d': made('canvas'), 'mark/e': made('hide') },
    name: 'J. Christianson', sub: 'Brand development, design', black: '#2D2418', dot: O, cream: '#FAF2E2', front: 'f', wipe: ['up', 'left'],
    names: { mark: 'Four circles', shop: 'On the street', tree: 'One tree', window: 'Framed', land: 'Four landscapes', fit: 'Signs and billboards' }, short: { mark: 'Four circles', land: 'Landscapes', fit: 'Signs' }, host: { shop: 'mark', window: 'tree' },
    open: { word: 'Christianson', pic: ph('bill', .5, .45, 1, { flat: 1 }), bg: '#D9D2C2', wc: '#FBF4E4', ink: 'w', shade: .5, ls: '-.055em' },
    story: [
      ['os', 'J. Christianson', 'I named J. Christianson, a fashion and home goods label,', 'and designed the brand it would open with.', ''],
      ['mark', 'Four circles', 'The logo is four circles,', 'and only their colors ever change.', ['pat', .5, .5]],
      ['tree', 'One tree', 'I drew one tree over the brand’s stripes,', 'for clothing, candles, hangtags and print.', ['stripe', .5, .7]],
      ['land', 'Four landscapes', 'The circles can also hold a picture,', 'here a landscape in each of the four.', ['trees', .75, .19]],
      ['fit', 'Signs and billboards', 'The four circles fill a lit sign', 'and a whole billboard.', ['sign', .52, .5]],
    ],
    copy: [['', 'This label started', 'without a name.'], ['mark', 'I named it, then designed a four-circle logo, one tree', 'and a palette of mid-century earth tones.'], ['land', 'The logo works as a pattern, a frame', 'or a storefront sign without being redrawn.'], ['fit', 'I designed everything else from those parts,', 'candle labels and billboards included.']],
    notes: [['I led the naming, the logo, the colors', 'and the product graphics.'], ['I kept it to one version of the logo,', 'which is why it can go anywhere.']],
    scenes: { mark: logo({ ink: 'none', ms: 1600 }), tree: ph('window', .5, .5, 1, { ink: 'none' }), land: stripes({ ink: 'none' }), fit: ph('sign', .52, .47, 1.25, { ink: 'none' }) },
    face: { os: ph('stripe', .5, .3, 1, { bg: '#fff' }), mark: flip(['kraft', 'canvas', 'tee', 'hide'].map((k) => made(k)), { ms: 2300, dir: ['up', 'left'] }), tree: ph('stripe', .5, .72, 1.25, { bg: '#fff' }), land: ph('sign', .52, .45, 1.3), fit: ph('pat', .5, .5, 1, { bg: W }) },
    tiles: { mark: ['pat', .5, .5, 1.4], tree: ['stripe', .55, .72, 1.1], land: ['trees', .752, .19, 1.3], fit: ['shop', .67, .55, 1.5] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      shop: full('shop', 'Someone walking past a J. Christianson sign with the dot pattern on a sunlit storefront', [[.55, .5, 2700]], 'mark'),
      mark: { main: 'a', cells: {
        a: at([0, 6, 0, 1.5], logo()), b: at([6, 6, 0, 1.5], made('kraft')), c: at([0, 4, 1.5, 1.5], made('tee', { z: 1.62 })), d: at([4, 4, 1.5, 1.5], made('canvas', { z: 1.62 })), e: at([8, 4, 1.5, 1.5], made('hide', { z: 1.62 })), s: say([7, 5, 2, 1], ...line('mark')),
        f1: fact([0, 5, 3, 1], 'The logo stays recognizable on cream, brown,', 'teal or rust.'), f2: fact([5, 4, 3, 1], 'Repeated, it becomes a pattern,', 'with the brand colors gathered in one corner.'), next: next([9, 3, 3, 1], 'tree') } },
      tree: { main: 'a', cells: {
        a: at([0, 12, 0, 3], flip(['stripe', 'tag'].map((n) => on(n, { pad: .04, bg: '#fff', flat: 1 })), { ms: 2600, dir: ['up', 'left'], bg: '#fff' })), s: say([0, 12, 2, 1], ...line('tree'), [R, '#FFF1DF']),
        f1: fact([0, 5, 3, 1], 'The branches run off the stripes,', 'which keeps it from looking like a badge.'), f2: fact([5, 4, 3, 1], 'The stripes carry the label’s colors,', 'even with the name left off.'), next: next([9, 3, 3, 1], 'window') } },
      window: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['window', .5, .5, 1]), s: say([0, 12, 2, 1], 'Framed', 'The tree and stripes work as a print', 'without the logo.'),
        f1: fact([0, 9, 3, 1], 'The print,', 'framed on the street.'), next: next([9, 3, 3, 1], 'land') } },
      land: { main: 'a', cells: {
        a: at([0, 12, 0, 3], on('trees', { bg: '#fff', pad: .24 })), s: say([0, 12, 2, 1], ...line('land')),
        f1: fact([0, 5, 3, 1], 'Set together, the four landscapes', 'are the logo again.'), f2: fact([5, 4, 3, 1], 'The landscapes give the label a second set of graphics', 'without a second logo.'), next: next([9, 3, 3, 1], 'fit') } },
      fit: { main: 'a', cells: {
        s: say([7, 5, 2, 1], 'Signs and billboards', 'The logo works as small as a hangtag', 'and as large as a billboard.'), a: at([0, 12, 0, 2], ['bill', .5, .4, 1]), b: at([0, 7, 2, 1], ['sign', .52, .47, 1]), c: at([7, 5, 2, 1], mark({ z: .1, at: 2 })),
        f1: fact([0, 4, 3, 1], 'The sign carries the landscapes,', 'and the billboard is the four circles, very large.'), f2: fact([4, 4, 3, 1], 'The name runs small on both.', 'The circles have already introduced it.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { mark: [T, '#12211F', '#3C7A72'], shop: ['#593D19'], tree: [R, '#FFF1DF', '#D4602F'], window: ['#D8C9A6', '#2D2418', '#8A5A12'], land: [O, '#2A1804', '#B06F12'], fit: [Y, '#2B2604', '#8F7F0C'] },
    keys: { mark: ['Logo Design', 'Branding'], tree: ['Graphic Design', 'Pattern Design'], land: ['Graphic Design'], fit: ['Branding'], shop: ['Branding'], window: ['Branding'] },
    of: [[/landscape|round/, 'land'], [/tree|stripe|branch/, 'tree'], [/billboard|label|sign|size/, 'fit'], [/circle|mark|logo|dot/, 'mark']],
  };
});
