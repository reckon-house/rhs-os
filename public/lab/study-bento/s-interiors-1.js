/* The other two studies of the Hill Country house, and the Fairview's three. Each has its own point, so each has its own way in. */

/* The bath. The point: it was new, and it looked lived in the day it was finished. The marble is the second story. */
KX.study('hill-country-bath', ({ cam, ph, sw, flip, wall }) => ({
  name: 'Hill Country bath', sub: 'Interior design, fixtures, furniture and art', black: '#24231F', dot: '#C9B79C', front: 'c', wipe: ['right', 'up'],
  names: { lived: 'Lived in', marble: 'Three marbles', hers: 'Her vanity', his: 'His vanity', house: 'Two rooms over' },
  open: { word: 'Bath', pic: ph('his', .5, .5, 1, { flat: 1 }), bg: '#DAD3C8', wc: '#F1EADD', ink: 'w' },
  story: [
    ['os', 'Hill Country bath', 'This Hill Country bath had to look lived in from the first day.', 'I designed it with antiques, three marbles and what the owners already had.', ''],
    ['lived', 'Lived in', 'The valet stand came from an antique shop.', 'The denim jacket belongs to the owners.', ['his', .1, .45]],
    ['marble', 'Three marbles', 'The room uses three marbles,', 'related and deliberately not matched.', ['niche', .5, .5]],
    ['hers', 'Her vanity', 'Her vanity faces the east windows', 'and gets the morning sun.', ['main', .3, .4]],
    ['his', 'His vanity', 'His vanity gets the antique mirror,', 'hung between two globe sconces.', ['his', .5, .4]],
    ['house', 'Two rooms over', 'The kitchen is two rooms away.', 'I took its green a few shades lighter in here.', ['tub', .5, .5]],
  ],
  get tell() { return this.story.filter((x) => x[0] !== 'his'); },
    copy: [['', 'Four hundred square feet of stone, wood and metal', 'can easily end up looking like a showroom.'], ['marble', 'I chose three marbles for the counters, the shower and the floor,', 'far enough apart in tone to keep the room from going flat.'], ['lived', 'The rest is antiques, vintage rugs', 'and things the owners already had.'], ['house', 'The kitchen I designed is two rooms away,', 'in a darker version of this palette.']],
    notes: [['The olive tree leans toward the window,', 'and nobody has corrected it.'], ['The shower bench is cut from the same slab as the walls', 'and matched at the corner.']],
  scenes: { lived: cam('his', [[.06, .5, 1.9, 2600], [.06, .62, 1.6]], { ink: 'w', sh: .5 }), marble: cam('niche', [[.5, .2, 1, 1700], [.5, .8, 1]], { ink: 'k' }), hers: cam('main', [[.32, .5, 1, 1900], [.75, .5, 1]], { ink: 'none' }), house: cam('her', [[.5, .3, 1, 1900], [.5, .85, 1.1]], { ink: 'w', sh: .5 }) },
  face: {
    os: flip([['clay', .6, .5, 1], ['fauc', .4, .7, 1.2], ['vase', .5, .4, 1]], { ms: 1900, dir: ['up', 'left'] }),
    lived: ph('his', .1, .5, 3, { t: 'The owners’ own jacket', w: 1 }),
    marble: sw([{ p: ['sink', .8, .22, 2.4], n: 'Counters', fg: '#fff' }, { p: ['shower', .6, .55, 1.8], n: 'Shower walls', fg: '#fff' }, { p: ['niche', .72, .3, 3.4], n: 'The niche', fg: '#fff' }], { big: 3 }),
    hers: ph('vase', .5, .35, 1.1, { t: 'Morning, from the east', w: 1 }),
    house: ph('tub', .28, .55, 2.2, { t: 'Under the window', w: 1 }),
  },
  tiles: { lived: ['clay', .7, .4], marble: ['niche', .4, .5], hers: ['main', .3, .35, 1.6], his: ['his', .5, .3, 1.6], house: ['tub', .35, .5, 1.4] }, quiet: false,
  pages: ({ at, say, fact, next, end, line, full }) => ({
    lived: { main: 'a', cells: {
      s: say([8, 4, 0, 3], ...line('lived')), a: at([0, 8, 0, 2], ['his', .1, .42, 1.12]), b: at([0, 4, 2, 1], ['his', .45, .97, 1.5]), c: at([4, 4, 2, 1], ['tub', .4, .42, 2.6, { t: 'Older than the house', w: 1 }]),
      f1: fact([0, 5, 3, 1], 'The rugs are vintage,', 'and one is fraying at the edge.'), f2: fact([5, 4, 3, 1], 'Nobody straightened the room up', 'for the photographs.'), next: next([9, 3, 3, 1], 'marble') } },
    marble: { main: 'a', cells: {
      a: at([0, 4, 0, 2], ['sink', .85, .2, 1.7, { t: 'Counters', w: 1 }]), b: at([4, 4, 0, 2], ['shower', .62, .6, 1.25, { t: 'Shower walls', w: 1 }]), c: at([8, 4, 0, 2], ['niche', .75, .3, 2.6, { t: 'The niche', w: 1 }]),
      s: say([0, 7, 2, 1], ...line('marble')), d: at([7, 5, 2, 1], cam('niche', [[.3, .75, 1.2, 1700], [.7, .3, 1.3, 1500]])),
      f1: fact([0, 5, 3, 1], 'The marble is warm on the counters and cool in the shower,', 'with the hex floor in between.'), f2: fact([5, 4, 3, 1], 'I chose all three together,', 'which took longer than anything else in the room.'), next: next([9, 3, 3, 1], 'hers') } },
    
    hers: { main: 'a', cells: {
      a: at([0, 5, 0, 3], cam('main', [[.33, .5, 1, 2200], [.6, .5, 1, 1800]])), b: at([5, 7, 0, 1], ['fauc', .4, .72, 1.05]), s: say([5, 7, 1, 1], ...line('hers')), c: at([9, 3, 2, 1], ['vase', .55, .35]), d: at([5, 4, 2, 1], ['her', .5, .6, 1.15]),
      f1: fact([0, 5, 3, 1], 'The faucets are a vintage shape', 'on modern plumbing.'), f2: fact([5, 4, 3, 1], 'I kept the counter to a few pieces,', 'with room to actually get ready.'), next: next([9, 3, 3, 1], 'his') } },
    his: { main: 'a', cells: {
      a: at([0, 8, 0, 3], ['his', .5, .2, 1.65]), b: at([8, 4, 2, 1], ['sink', .45, .3, 1]), s: say([8, 4, 0, 2], 'His vanity', 'His side is mostly antiques,', 'and hers has the light.', ['#2B2A25', '#EFE8DC']),
      f1: fact([0, 5, 3, 1], 'The sconces match hers', 'and make the two sides a pair.'), f2: fact([5, 4, 3, 1], 'An old mirror between new sconces', 'keeps the wall from looking ordered from a catalog.'), next: next([9, 3, 3, 1], 'house') } },
    house: { main: 'a', cells: {
      a: at([0, 7, 0, 3], cam('her', [[.5, .25, 1, 2000], [.5, .8, 1, 1700]])), s: say([7, 5, 0, 2], 'Two rooms over', 'The kitchen is two rooms away.', 'I took its green a few shades lighter in here.', ['#C9C2B4', '#24231F']), b: at([7, 5, 2, 1], ph('/lab/study-bento/p/hill-country-kitchen/wide.webp', .3, .4, 1.05, { ar: 3080 / 2052, t: 'The kitchen', w: 1 })),
      f1: fact([0, 4, 3, 1], 'The kitchen’s brass becomes polished nickel in here,', 'and one marble becomes three.'), f2: fact([4, 4, 3, 1], 'The shiplap and the wood ceiling', 'carry over from the kitchen.'), next: end([8, 4, 3, 1]) } },
  }),
  hues: { lived: ['#8A6A4E'], marble: ['#CFC8BE', '#25231F', '#7A6E60'], morning: ['#C9A97A', '#231A0E', '#8A6A3E'], hers: ['#6F6D60'], his: ['#2F2E29'], house: ['#8B8A7A', '#17170F', '#5F6350'] },
  keys: { lived: ['Furniture Curation', 'Art Selection'], marble: ['Interior Design'], hers: ['Fixture Sourcing'], his: ['Furniture Curation'], house: ['Interiors'] },
  of: [[/marble|stone|slab|hex/, 'marble'], [/east|her vanity|sconce|faucet|fixture/, 'hers'], [/his vanity|mirror|valet/, 'his'], [/kitchen/, 'house'], [/furniture|art|vendor|rug/, 'lived']],
}));

/* The living room. The point: everything in it was picked for how it will age, and nothing came as a set. */
KX.study('hill-country-living', ({ cam, ph, sw, flip, dom, loop }) => {
  const disc = (o) => dom(() => `<div class="hl-rec"><i></i><b></b></div>`, { bg: '#1D1A17', fg: '#F0E6D8', ...o, size(e, w, h) { const d = e.querySelector('.hl-rec'), z = h * 1.5; d.style.cssText = `width:${z}px;height:${z}px;left:${w * .62 - z / 2}px;top:${h * .3 - z / 2}px`; }, run(e) { const d = e.querySelector('.hl-rec'); let a = null; return { on() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; a = a || d.animate([{ rotate: '0deg' }, { rotate: '360deg' }], { duration: 1800, iterations: Infinity }); a.play(); }, off() { a && a.pause(); } }; } });
  return {
    name: 'Hill Country living room', sub: 'Interior design, furniture and art', black: '#241A14', dot: '#C98D4F', front: 'a', wipe: ['left', 'up'],
    names: { wall: 'The stone wall', room: 'The room', age: 'Four materials', shelf: 'The shelf', window: 'By the window', open: 'The kitchen side' }, short: { wall: 'Stone wall', age: 'Materials', open: 'Kitchen side' }, host: { room: 'wall' },
    open: { word: 'Living', pic: ph('wide', .5, .5, 1, { flat: 1 }), bg: '#2C1E16', wc: '#E9DCC6', ink: 'w', shade: .55 },
    story: [
      ['os', 'Hill Country living room', 'I designed this living room as the center of a Hill Country house,', 'with everything in it chosen to age well.', ''],
      ['wall', 'The stone wall', 'The small painting on the right is an original Eisenhower,', 'by the president himself.', ['sym', .5, .3]],
      ['age', 'Four materials', 'The room is limestone, reclaimed pine, brass and leather.', 'None of it has to be babied.', ['kit', .45, .75]],
      ['shelf', 'The shelf', 'The record collection gets the best wall in the house,', 'with Sturgill Simpson out front.', ['player', .4, .5]],
      ['window', 'By the window', 'The chairs are mid-century and the rug is Western.', 'I ran that mix through the whole room.', ['tweed', .4, .7]],
      ['open', 'The kitchen side', 'The living room opens onto the kitchen,', 'and I designed the two to be seen together.', ['kit', .6, .3]],
    ],
    copy: [['', 'This is the room everyone ends up in,', 'and it had to hold up to that.'], ['age', 'I kept it to four materials,', 'stone, reclaimed pine, brass and leather.'], ['wall', 'The furniture was collected over time around a fireplace wall', 'with an original Eisenhower on it.'], ['open', 'Each piece was picked for how it will look in ten years.', 'Nobody has to be careful in here.']],
    notes: [['I designed it, planned it with the builder and saw it through installation,', 'down to where the paintings hang.'], ['Family heirlooms sit beside the new pieces.', 'Nothing was bought as a set.']],
    scenes: { wall: cam('sym', [[.5, .2, 1, 1900], [.5, .85, 1.02]], { ink: 'none' }), age: cam('kit', [[.5, .8, 1.05, 1900], [.5, .1, 1.05]], { ink: 'k' }), shelf: cam('player', [[.45, .32, 1, 1700], [.42, .82, 1.15]], { ink: 'none' }), window: cam('tweed', [[.5, .85, 1, 2000], [.5, .2, 1]], { ink: 'none' }), open: ph('kit', .5, .35, 1, { ink: 'w', sh: .5 }) },
    face: {
      os: flip([['pampas', .45, .5], ['ladder', .4, .35], ['entry', .5, .5], ['chair', .7, .6, 1.2]], { ms: 1800, dir: ['left', 'up'] }),
      wall: ph('sym', .62, .31, 3, { t: 'The Eisenhower', w: 1 }),
      age: sw([{ p: ['wide', .83, .26, 2.6], n: 'Limestone', fg: '#2A2117' }, { p: ['kit', .5, .1, 3], n: 'Pine' }, { p: ['wide', .478, .23, 6], n: 'Brass', w: 1 }, { p: ['kit', .42, .74, 5], n: 'Leather' }]),
      shelf: disc({ t: ['On the shelf', 'ZZ Top, Sturgill Simpson'] }),
      window: ph('chair', .75, .62, 1.7, { t: 'Tweed on walnut frames', w: 1 }),
      open: ph('pampas', .4, .15, 1.6, { t: 'One room to the next', w: 1 }),
    },
    tiles: { wall: ['sym', .5, .25, 1.5], age: ['kit', .45, .72, 2.4], shelf: ['player', .4, .4, 1.3], window: ['tweed', .4, .75, 1.2], open: ['kit', .58, .35, 1.8] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      room: full('wide', 'The living room: a cognac leather sofa facing a floor-to-ceiling limestone fireplace, under pine beams and a brass chandelier', [[.55, .5, 2600]], 'wall'),
      wall: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('sym', [[.5, .28, 1, 2200], [.5, .9, 1, 1700]])), s: say([0, 7, 2, 1], ...line('wall')), b: at([7, 5, 2, 1], ['sym', .62, .31, 3.2, { t: 'The Eisenhower', w: 1 }]),
        f1: fact([0, 5, 3, 1], 'Around it are landscapes,', 'hung close in gilded frames.'), f2: fact([5, 4, 3, 1], 'The limestone runs floor to ceiling,', 'and the sofa faces it.'), next: next([9, 3, 3, 1], 'age') } },
      age: { main: 'a', cells: {
        a: at([0, 3, 0, 2], ['wide', .825, .26, 2.1, { t: 'Limestone' }]), b: at([3, 3, 0, 2], ['kit', .5, .06, 2.2, { t: 'Reclaimed pine', w: 1 }]), c: at([6, 3, 0, 2], ['wide', .478, .2, 3.4, { t: 'Brass', w: 1 }]), d: at([9, 3, 0, 2], ['kit', .43, .76, 3, { t: 'Cognac leather', w: 1 }]),
        s: say([0, 12, 2, 1], ...line('age'), ['#8B4F32', '#F6EADB']),
        f1: fact([0, 5, 3, 1], 'The pine is from the 1950s,', 'on the floor and in the beams.'), f2: fact([5, 4, 3, 1], 'I chose the leather and the brass', 'because they darken with age.'), next: next([9, 3, 3, 1], 'shelf') } },
      shelf: { main: 'a', cells: {
        a: at([0, 8, 0, 3], cam('player', [[.4, .5, 1, 2200], [.42, .47, 1.7, 1500], [.42, .8, 1.7, 1500]])), b: at([8, 4, 2, 1], disc({})), s: say([8, 4, 0, 2], ...line('shelf'), ['#EFE6D6', '#241A14']),
        f1: fact([0, 5, 3, 1], 'The shelf is mid-century,', 'wood boards on dark metal.'), f2: fact([5, 4, 3, 1], 'There’s some ZZ Top', 'in there too.'), next: next([9, 3, 3, 1], 'window') } },
      window: { main: 'a', cells: {
        s: say([7, 5, 2, 1], ...line('window')), a: at([0, 7, 0, 3], cam('tweed', [[.5, .8, 1, 2000], [.5, .15, 1, 1700]])), b: at([7, 5, 0, 2], ['ladder', .55, .75, 1.05]),
        f1: fact([0, 5, 3, 1], 'A leather stool sits between the two chairs,', 'with the Hill Country outside.'), f2: fact([5, 4, 3, 1], 'They’re the quietest seats', 'in a large room.'), next: next([9, 3, 3, 1], 'open') } },
      open: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('kit', [[.5, .45, 1, 2200], [.6, .4, 1.8, 1600]])), b: at([8, 4, 2, 1], ['entry', .5, .4]), s: say([0, 8, 2, 1], 'The kitchen side', 'Brass and leather run from this room', 'into the kitchen.'),
        f1: fact([0, 4, 3, 1], 'You can see one room from the other,', 'and every choice had to work in both.'), f2: fact([4, 4, 3, 1], 'The painted walls stay plain in both rooms,', 'and the texture comes from the materials.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { room: ['#2C1E16'], wall: ['#DDD2BB', '#2A2117', '#8B6B3E'], age: ['#8B4F32'], shelf: ['#1D1A17'], window: ['#6E6A62'], open: ['#4E5A39'] },
    keys: { wall: ['Art Selection', 'Interiors'], age: ['Material specification'], shelf: ['Furniture Curation'], window: ['Furniture Curation'], open: ['Interior Design'] },
    of: [[/art|painting|eisenhower|fireplace|limestone/, 'wall'], [/material|pine|leather|brass/, 'age'], [/record|shelf|vinyl/, 'shelf'], [/furniture|chair|window/, 'window'], [/kitchen|entry/, 'open']],
  };
});

/* The Fairview suite. The point: a glamorous room you can live in, held together by one wall color. */
KX.study('fairview-bedroom', ({ cam, ph, sw, flip, num, wall }) => ({
  name: 'The Fairview suite', sub: 'Interior design, finishes and furniture', black: '#23212B', dot: '#C9A66B', front: 'c', wipe: ['up', 'down'],
  names: { violet: 'Charcoal violet', high: 'Fourteen feet', texture: 'Texture first', bath: 'Through the doors', suite: 'The suite' }, short: { violet: 'The color', high: 'The height', texture: 'Texture', bath: 'The bath' }, host: { suite: 'violet', lived: 'texture' },
  open: { word: 'Suite', pic: ph('sofa', .5, .5, 1, { flat: 1 }), bg: '#34313F', wc: '#EFE7DA', ink: 'none' },
  story: [
    ['os', 'The Fairview suite', 'I designed the primary suite of a house called The Fairview', 'in one dark, warm palette, from the bed to the copper tub.', ''],
    ['violet', 'Charcoal violet', 'Every bedroom wall is charcoal violet.', 'It goes from cool to warm with the light.', ['wide', .3, .1]],
    ['high', 'Fourteen feet', 'An ordinary chandelier would disappear at fourteen feet.', 'This one is sized for the height.', ['slip', .4, .2]],
    ['texture', 'Texture first', 'The furniture was chosen for texture first,', 'in blues, grays and warm metals.', ['nook', .4, .7]],
    ['bath', 'Through the doors', 'Double doors open to a bath in charcoal tile,', 'with a hammered copper tub.', ['tub', .5, .6]],
  ],
    copy: [['', 'The suite is 600 square feet,', 'a bedroom and a bath that had to work together.'], ['violet', 'I put charcoal violet on every bedroom wall', 'and worked out from there.'], ['high', 'The ceiling peaks at fourteen feet,', 'with exposed beams along the ridge.'], ['bath', 'It’s a dark, glamorous suite', 'that still works on a Monday morning.']],
    notes: [['I picked every finish and fixture in it,', 'the claw feet on the tub included.'], ['Few floor plans have room', 'for a copper tub and a bouclé ottoman.']],
  scenes: { violet: cam('wide', [[.3, .5, 1, 2000], [.85, .5, 1]], { ink: 'w' }), high: cam('slip', [[.5, .05, 1, 1900], [.5, .95, 1]], { ink: 'w', sh: .4 }), texture: cam('nook', [[.5, .85, 1, 1900], [.6, .55, 1.3]], { ink: 'w' }), bath: cam('door', [[.57, .5, 1, 1900], [.6, .62, 1.9]], { ink: 'w' }) },
  face: {
    os: ph('tub', .5, .6, 1.05, { t: 'The copper tub', w: 1 }),
    violet: sw([{ c: '#2E2B3A', n: 'Morning' }, { c: '#474152', n: 'Midday' }, { c: '#5C4A52', n: 'Evening' }], { ms: 1500, big: 3 }),
    high: num(14, { suf: ' ft', bg: '#D9D3C8', fg: '#23212B', t: 'At the ridge' }),
    texture: flip([['table', .75, .5, 1.1, { t: 'Solid marble', w: 1 }], ['throw', .5, .75, 1.1, { t: 'A knit throw on velvet', w: 1 }], ['nook', .25, .72, 1.8, { t: 'Bouclé', w: 1 }]], { ms: 1700, dir: ['left'] }),
    bath: ph('chand', .4, .35, 1.1, { t: 'Crystal, over the tub', w: 1 }),
  },
  tiles: { violet: ['wide', .62, .25, 1.5], high: ['slip', .4, .12, 1.3], texture: ['throw', .5, .7], bath: ['tub', .5, .6] }, quiet: false,
  pages: ({ at, say, fact, next, end, line, full }) => ({
    suite: full('wide', 'The Fairview suite: charcoal violet walls, a brass and crystal chandelier, and steel windows looking into the trees', [[.42, .5, 2700], [.8, .5, 1900]], 'violet'),
    violet: { main: 'a', cells: {
      a: at([0, 7, 0, 2], ['sofa', .4, .62, 1]), b: at([7, 5, 2, 1], sw([{ c: '#2E2B3A', n: 'Morning' }, { c: '#474152', n: 'Midday' }, { c: '#5C4A52', n: 'Evening' }], { ms: 1600, big: 3 })), c: at([7, 5, 0, 2], ['wide', .95, .6, 1.5]), s: say([0, 7, 2, 1], ...line('violet'), ['#34313F', '#F0E9DE']),
      f1: fact([0, 5, 3, 1], 'I chose the velvet headboard and the faux fur', 'against the wall color.'), f2: fact([5, 4, 3, 1], 'The stone, the ceiling and the rug stay pale,', 'which keeps the dark walls from closing in.'), next: next([9, 3, 3, 1], 'high') } },
    high: { main: 'a', cells: {
      a: at([0, 6, 0, 3], cam('slip', [[.5, .08, 1.02, 2200], [.5, .95, 1.02, 1700]])), n: at([6, 6, 1, 1], num(14, { suf: ' ft', bg: '#D9D3C8', fg: '#23212B', t: 'At the ridge' })), b: at([6, 6, 0, 1], ['sofa', .45, .22, 1.7]), s: say([6, 6, 2, 1], ...line('high')),
      f1: fact([0, 5, 3, 1], 'It’s brass and crystal,', 'hung between exposed beams.'), f2: fact([5, 4, 3, 1], 'A smaller one hangs', 'over the tub.'), next: next([9, 3, 3, 1], 'texture') } },
    texture: { main: 'a', cells: {
      a: at([0, 4, 0, 2], ['table', .75, .5, 1, { t: 'Marble', w: 1 }]), b: at([8, 4, 0, 1], ['nook', .2, .7, 1.9, { t: 'Bouclé', w: 1 }]), c: at([4, 4, 0, 2], ['throw', .5, .75, 1, { t: 'A knit throw on velvet', w: 1 }]), d: at([8, 4, 1, 1], ['slip', .555, .83, 2.2, { t: 'Hammered brass', w: 1 }]), s: say([0, 12, 2, 1], ...line('texture')),
      f1: fact([0, 5, 3, 1], 'The side table is solid marble at the base,', 'beside an ottoman in bouclé.'), f2: fact([5, 4, 3, 1], 'The colors stay close together', 'and the textures don’t.'), next: next([9, 3, 3, 1], 'bath') } },
    bath: { main: 'a', cells: {
      a: at([0, 12, 0, 2], cam('door', [[.5, .5, 1, 2200], [.6, .6, 2, 1700]])), b: at([8, 4, 2, 1], ['tub', .5, .6, 1.05]), s: say([0, 8, 2, 1], 'Through the doors', 'I designed the bedroom and the bath as one room', 'with a pair of doors in the middle.', ['#B06A45', '#1C120C']),
      f1: fact([0, 4, 3, 1], 'The copper is on the inside.', 'Outside it’s matte black, on cast iron claw feet.'), f2: fact([4, 4, 3, 1], 'The charcoal tile runs floor to ceiling', 'on every wall around the tub.'), next: end([8, 4, 3, 1]) } },
  }),
  hues: { suite: ['#34313F'], violet: ['#474152'], high: ['#D9D3C8', '#23212B', '#4A4659'], texture: ['#58635A'], bath: ['#B06A45', '#1C120C', '#8A4A2A'] },
  keys: { violet: ['Finish Selection', 'Interiors'], high: ['Fixture Sourcing'], texture: ['Furniture Curation'], bath: ['Fixture Sourcing'] },
  of: [[/furniture|velvet|boucl|texture|chair/, 'texture'], [/ceiling|chandelier|vault|window|beam/, 'high'], [/bath|tub|tile|copper|ensuite/, 'bath'], [/wall|violet|color|finish/, 'violet']],
}));

/* The sitting room. The point: it was made for the hour after dinner, and the fire has the spot a TV would. */
KX.study('fairview-sitting', ({ cam, ph, sw, flip, svg, on }) => {
  /* the plan: four swivel chairs that turn to each other, then to the fire */
  const turn = (o) => svg((w, h, u) => { const s = Math.min(w, h * 1.14), cx = w / 2, cy = h * .5, r = s * .125, dx = s * .27, dy = s * .165, P = [[-dx, -dy], [dx, -dy], [-dx, dy], [dx, dy]];
    return `<rect x="${cx - s * .26}" y="0" width="${s * .52}" height="${h * .075}" fill="#C9572B" class="fs-fire"/>` + `<circle cx="${cx}" cy="${cy}" r="${s * .1}" fill="#B98A45"/>` + P.map(([x, y], i) => { const a = Math.atan2(-y, -x) * 180 / Math.PI + 90, f = Math.atan2(-(cy + y), -x) * 180 / Math.PI + 90; return `<g transform="translate(${cx + x} ${cy + y})"><g class="fs-ch" data-a="${a.toFixed(1)}" data-f="${f.toFixed(1)}" style="transform:rotate(${a.toFixed(1)}deg)"><circle r="${r}" fill="#4B5257"/><path d="M${-r * .62} ${-r * .84}V${r * .12}A${r * .62} ${r * .62} 0 0 0 ${r * .62} ${r * .12}V${-r * .84}Z" fill="#7C858A"/></g></g>`; }).join(''); },
    { bg: '#E8E1D3', fg: '#2B2722', ms: 2300, ...o, go(s, k) { s.querySelectorAll('.fs-ch').forEach((g) => { g.style.transform = `rotate(${g.dataset[k % 2 ? 'f' : 'a']}deg)`; }); s.style.setProperty('--fire', k % 2 ? 1 : .35); const t = s.parentNode.querySelector('.sb-ft'); if (t) t.textContent = k % 2 ? 'Turned to the fire' : 'Turned to each other'; } });
  return {
    name: 'The Fairview sitting room', sub: 'Interior design', black: '#23201C', dot: '#C9572B', front: 'e', wipe: ['door', 'up'],
    names: { fire: 'The fire', chairs: 'Four chairs', four: 'Four materials', corner: 'The corner', room: 'The room' }, host: { room: 'fire' },
    open: { word: 'Sitting', pic: ph('front', .5, .5, 1, { flat: 1 }), bg: '#D8CDB9', wc: '#7A4F28', ink: 'w', shade: .55 },
    story: [
      ['os', 'The Fairview sitting room', 'This sitting room in The Fairview is for the hour after dinner.', 'I designed it without a TV.', ''],
      ['chairs', 'Four chairs', 'Four velvet chairs swivel', 'to face the fire or each other.', ['rear', .3, .6]],
      ['fire', 'The fire', 'The fire gets the wall a TV usually would,', 'in stacked stone with one oak beam across it.', ['mantel', .5, .5]],
      ['four', 'Four materials', 'Stone, velvet, brass and warm oak', 'make up most of the room.', ['coffee', .6, .7]],
      ['corner', 'The corner', 'The bar is in the corner behind the chairs,', 'in a round black cabinet.', ['front', .25, .3]],
    ],
    copy: [['', 'Most sitting rooms are arranged around a television.', 'This one is arranged around a fire and four chairs.'], ['fire', 'The fire takes the main wall,', 'in stacked stone up to the ceiling.'], ['chairs', 'The chairs turn to it or to each other,', 'which suits two people or a full house.'], ['four', 'I finished the room in brass and warm oak', 'and left most of the walls bare.']],
    notes: [['I picked the stone, the oak beam and the chairs,', 'and I was there when they went in.'], ['The beams overhead are painted charcoal', 'to match the velvet.']],
    scenes: { chairs: cam('rear', [[.3, .5, 1, 1900], [.85, .5, 1]], { ink: 'none' }), fire: cam('mantel', [[.5, .9, 1, 1700], [.5, .1, 1]], { ink: 'w', sh: .5 }), four: cam('coffee', [[.5, .8, 1, 1900], [.5, .15, 1]], { ink: 'w' }), corner: cam('arch', [[.35, .1, 1, 1900], [.35, .6, 1.7]], { ink: 'k' }) },
    face: { os: ph('coffee', .5, .75, 1), chairs: turn({ t: 'Turned to each other' }), fire: cam('stone', [[.3, .3, 1, 1500], [.6, .8, 1.2, 1500]], { t: 'Ledgestone', w: 1 }), four: sw([{ p: ['stone', .2, .3, 1.8], n: 'Stone' }, { p: ['rear', .33, .6, 3.4], n: 'Velvet' }, { p: ['front', .62, .82, 5], n: 'Brass' }, { p: ['mantel', .5, .42, 5], n: 'Oak' }]), corner: ph('front', .26, .25, 1.6, { t: 'The bar cabinet', w: 1 }) },
    tiles: { chairs: ['rear', .32, .6, 1.5], fire: ['mantel', .5, .8, 1.5], four: ['coffee', .5, .7, 1.2], corner: ['front', .26, .2, 1.8] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      room: full('arch', 'The sitting room under black box beams, with four charcoal swivel chairs around a brass table in front of a stone fireplace', [[.55, .5, 2700]], 'chairs'),
      chairs: { main: 'b', cells: {
        a: at([7, 5, 0, 2], turn({ t: 'Turned to each other' })), b: at([0, 7, 0, 3], cam('main', [[.72, .6, 1, 2000], [.35, .75, 1, 1700]])), s: say([7, 5, 2, 1], ...line('chairs')),
        f1: fact([0, 5, 3, 1], 'The velvet has enough sheen', 'to catch the firelight.'), f2: fact([5, 4, 3, 1], 'The brass table is within reach', 'of all four.'), next: next([9, 3, 3, 1], 'fire') } },
      fire: { main: 'a', cells: {
        a: at([0, 6, 0, 3], cam('mantel', [[.5, .85, 1, 2000], [.5, .12, 1, 1700]])), b: at([6, 6, 0, 2], ['stone', .55, .55, 1]), s: say([6, 6, 2, 1], ...line('fire'), ['#C9572B', '#1E0D05']),
        f1: fact([0, 5, 3, 1], 'Every chair sits close enough', 'to feel the heat.'), f2: fact([5, 4, 3, 1], 'A round mirror hangs over the beam,', 'the only curve on a wall of rectangles.'), next: next([9, 3, 3, 1], 'four') } },
      four: { main: 'a', cells: {
        a: at([0, 12, 0, 2], sw([{ p: ['stone', .2, .3, 1.3], n: 'Stone', s: 'Floor to ceiling' }, { p: ['rear', .33, .6, 2], n: 'Velvet', s: 'On the chairs' }, { p: ['coffee', .5, .82, 1.6], n: 'Brass', s: 'On the coffee table' }, { p: ['arch', .22, .9, 3], n: 'Oak', s: 'Underfoot' }], { big: 3.2, ms: 1900 })), s: say([0, 8, 2, 1], ...line('four')), b: at([8, 4, 2, 1], ['coffee', .5, .55, 1.3]),
        f1: fact([0, 5, 3, 1], 'I left out an accent color', 'and let the brass do that job.'), f2: fact([5, 4, 3, 1], 'The brass is antiqued and rubbed by hand,', 'which takes the shine off.'), next: next([9, 3, 3, 1], 'corner') } },
      corner: { main: 'a', cells: {
        s: say([8, 4, 0, 3], 'The corner', 'After dinner it’s the fire, a drink', 'and whoever’s in the chairs.', ['#23201C', '#EDE4D4']), a: at([0, 8, 0, 2], cam('front', [[.3, .3, 1.2, 1900], [.6, .7, 1.1, 1700]])), b: at([0, 4, 2, 1], ['pampas', .45, .35, 1]), c: at([4, 4, 2, 1], ['arch', .3, .55, 2.6]),
        f1: fact([0, 4, 3, 1], 'The cabinet keeps the bar out of sight', 'until somebody wants a drink.'), f2: fact([4, 4, 3, 1], 'The abstract behind the chairs is black,', 'like the bar cabinet next to it.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { room: ['#875C33'], chairs: ['#4B5257'], fire: ['#C9572B', '#1E0D05', '#A8431C'], four: ['#B4ACA0', '#23201C', '#875C33'], corner: ['#23201C'] },
    keys: { chairs: ['Furniture Curation'], fire: ['Interiors', 'Interior Design'], four: ['Material specification', 'Finish Selection'], corner: ['Furniture Curation'] },
    of: [[/chair|swivel|furniture/, 'chairs'], [/material|finish|brass|velvet|oak/, 'four'], [/fire|stone|television|tv/, 'fire'], [/cabinet|beam|corner/, 'corner']],
  };
});

/* The entry. The point: the light through the doors came first, and everything else was placed to let it through. */
KX.study('fairview-entry', ({ cam, ph, flip, tall, svg, wall }) => {
  /* the doors as a drawing: the panes go from morning to evening */
  const SKY = [['#E8EEF0', '#CFE0E8', '#F3E9CF'], ['#D3E6F0', '#A9CDE2', '#E9F0F0'], ['#F3DDB8', '#EFC48C', '#F6E9CF'], ['#6C7A94', '#3C4A66', '#8C7F90']], WHEN = ['Morning', 'Noon', 'Late afternoon', 'Evening'];
  const doors = (o) => svg((w, h) => { const H = h - (o.l ? 50 : 14) - (o.t ? 44 : 0), W = Math.min(w - 32, H * .82), x0 = (w - W) / 2, y0 = o.l ? 50 : 14, c = 6, r = 5, g = 3; let s = `<rect x="${x0 - 4}" y="${y0 - 4}" width="${W + 8}" height="${H + 8}" fill="#1F1E1B"/>`; for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) { const cw = W / c, ch = H / r; s += `<rect class="fe-p" data-i="${(i + j) % 3}" x="${(x0 + i * cw + g / 2).toFixed(1)}" y="${(y0 + j * ch + g / 2).toFixed(1)}" width="${(cw - g).toFixed(1)}" height="${(ch - g).toFixed(1)}" style="transition-delay:${(i + j) * 45}ms"/>`; } return s + `<rect x="${x0 + W / 2 - 3}" y="${y0 + H / 5}" width="6" height="${H * 4 / 5}" fill="#1F1E1B"/>`; }, { bg: '#E7DFD2', fg: '#1F1E1B', ms: 1700, ...o, go(s, k) { s.querySelectorAll('.fe-p').forEach((p) => { p.style.fill = SKY[k % 4][p.dataset.i]; }); const t = s.parentNode.querySelector('.sb-ft'); if (t) t.textContent = WHEN[k % 4]; } });
  return {
    name: 'The Fairview entry', sub: 'Interior design, foyer', black: '#1F1E1B', dot: '#D9B77C', front: 'c', wipe: ['down', 'up'],
    names: { light: 'The light', doors: 'The doors', before: 'Somewhere else first', bench: 'The bench', run: 'The way in' }, short: { before: 'The finds' }, host: { run: 'light' },
    open: { word: 'Entry', pic: ph('run', .5, .4, 1, { flat: 1 }), bg: '#E7DFD2', wc: '#F6EFE2', ink: 'k' },
    story: [
      ['os', 'The Fairview entry', 'You walk into The Fairview through a wall of iron and glass.', 'I designed the entry around the light it lets in.', ''],
      ['doors', 'The doors', 'Iron French doors fill the front of the house,', 'with more glass above and beside them.', ['up', .5, .5]],
      ['light', 'The light', 'Tall pieces stay at the sides,', 'and the sun reaches right across the floor.', ['palm', .5, .8]],
      ['before', 'Somewhere else first', 'The rug, the bench and the art are all secondhand,', 'found for this room.', ['art', .55, .4]],
      ['bench', 'The bench', 'The leather bench is where boots come off', 'and bags get dropped.', ['bench', .6, .8]],
    ],
    copy: [['', 'The Fairview is a house with two stories of iron and glass', 'where most homes have a front door.'], ['doors', 'I lined up the runner and the pendant with the doors', 'and moved anything tall to the sides.'], ['before', 'The rug, the bench and the art came secondhand.', 'A formal entry could use some wear.'], ['bench', 'People come through here with their hands full,', 'and the bench was planned for that.']],
    notes: [['The palm and the coat tree share the corner', 'that gets the morning sun.'], ['The white oak starts at the front door', 'and runs through the house.']],
    scenes: { doors: cam('up', [[.5, .95, 1, 1900], [.5, .05, 1]], {}), light: cam('palm', [[.4, .8, 1, 1900], [.6, .5, 1.25]], { ink: 'w', sh: .4 }), before: cam('art', [[.75, .4, 1, 1900], [.3, .4, 1]], { ink: 'none' }), bench: cam('bench', [[.6, .9, 1, 1900], [.6, .1, 1]], { ink: 'none' }) },
    face: { os: ph('palm', .4, .85, 1.1), doors: doors({ t: 'Morning' }), light: ph('main', .3, .92, 2, { t: 'The floor, mid-morning' }), before: flip([['main', .55, .95, 2, { t: 'The rug', w: 1 }], ['bench', .6, .85, 1.3, { t: 'The bench', w: 1 }], ['art', .88, .42, 1.9, { t: 'The abstract', w: 1 }]], { ms: 1600, dir: ['left'] }), bench: ph('bench', .65, .95, 1.8, { t: 'Sheepskin, leather, steel', w: 1 }) },
    tiles: { doors: ['up', .5, .5, 1.2], light: ['palm', .4, .85], before: ['art', .6, .4, 1.3], bench: ['bench', .6, .85, 1.2] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      run: full('run', 'The Fairview entry looking down a vintage runner to floor-to-ceiling French doors, under an alabaster pendant', [[.5, .3, 2600], [.5, .8, 1800]], 'doors', { from: [.5, 0] }),
      doors: { main: 'a', cells: {
        a: at([0, 7, 0, 3], cam('up', [[.5, .92, 1.04, 2000], [.5, .05, 1.04, 1700]])), b: at([7, 5, 0, 2], doors({ l: 'The front doors through a day', t: 'Morning' })), s: say([7, 5, 2, 1], ...line('doors')),
        f1: fact([0, 5, 3, 1], 'The runner, the pendant and the doors', 'all sit on one center line.'), f2: fact([5, 4, 3, 1], 'The alabaster pendant is oversized', 'for a ceiling two stories up.'), next: next([9, 3, 3, 1], 'light') } },
      light: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('main', [[.4, .9, 1, 2200], [.4, .2, 1, 1700]])), b: at([8, 4, 2, 1], ['palm', .35, .9, 1.4]), s: say([0, 8, 2, 1], ...line('light'), ['#E9CF9B', '#2A1E08']),
        f1: fact([0, 5, 3, 1], 'The walls are a soft limestone cream,', 'which takes the light without glare.'), f2: fact([5, 4, 3, 1], 'A dark runner keeps the pale floor', 'from washing out.'), next: next([9, 3, 3, 1], 'before') } },
      before: { main: 'b', cells: {
        s: say([5, 7, 2, 1], ...line('before')), a: at([5, 7, 0, 2], cam('art', [[.85, .4, 1.15, 1900], [.52, .45, 1.15, 1700]])), b: at([0, 5, 0, 3], ['run', .5, .95, 1.5]),
        f1: fact([0, 5, 3, 1], 'The wool runner is vintage,', 'and it’s the first thing you step on.'), f2: fact([5, 4, 3, 1], 'The slatted wood piece over the bench', 'was somebody else’s first.'), next: next([9, 3, 3, 1], 'bench') } },
      bench: { main: 'a', cells: {
        a: at([0, 8, 0, 3], cam('art', [[.62, .5, 1, 2200], [.55, .75, 1.6, 1700]])), b: at([8, 4, 2, 1], ['bench', .68, .85, 1.7]), s: say([8, 4, 0, 2], 'The bench', 'People notice the doors', 'and then look for somewhere to take their boots off.', ['#2A2724', '#EFE7DA']),
        f1: fact([0, 4, 3, 1], 'The frame is thin metal like the doors,', 'with a basket underneath for whatever gets dropped.'), f2: fact([4, 4, 3, 1], 'Past here are the sitting room and the primary suite,', 'which I designed as well.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { run: ['#4B4A52'], doors: ['#A9CDE2', '#12242E', '#3E6B84'], light: ['#E9CF9B', '#2A1E08', '#9A7430'], before: ['#5A4A3A'], bench: ['#2A2724'] },
    keys: { doors: ['Interiors', 'Interior Design'], light: ['Finish Selection'], before: ['Furniture Curation'], bench: ['Furniture Curation'] },
    of: [[/door|two-story|iron/, 'doors'], [/light|sun|wall|finish|chandelier/, 'light'], [/bench|boot|leather/, 'bench'], [/furniture|art|rug/, 'before']],
  };
});
