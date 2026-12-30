/* The other two studies of the Hill Country house, and the Fairview's three. Each has its own point, so each has its own way in. */

/* The bath. The point: it was new, and it looked lived in the day it was finished. The marble is the second story. */
KX.study('hill-country-bath', ({ cam, ph, sw, flip, wall }) => ({
  name: 'Hill Country bath', sub: 'Interior design, fixtures, furniture and art', black: '#24231F', dot: '#C9B79C', front: 'c', wipe: ['right', 'up'],
  names: { lived: 'Lived in', marble: 'One marble', morning: 'Morning light', hers: 'Her vanity', his: 'His vanity', house: 'Two rooms over' }, host: { morning: 'hers' },
  open: { word: 'Bath', pic: ph('his', .5, .5, 1, { flat: 1 }), bg: '#DAD3C8', wc: '#F1EADD', ink: 'w' },
  story: [
    ['os', 'Hill Country bath', 'This Hill Country bath had to look lived in from the first day.', 'I designed it with antiques, vintage rugs and one marble cut several ways.', ''],
    ['lived', 'Lived in', 'The valet stand came from an antique shop.', 'The denim jacket belongs to the owners.', ['his', .1, .45]],
    ['marble', 'One marble', 'The room uses one marble,', 'cut in different shapes and sizes.', ['niche', .5, .5]],
    ['hers', 'Her vanity', 'Her vanity faces the east windows', 'and gets the morning sun.', ['main', .3, .4]],
    ['his', 'His vanity', 'His vanity gets the antique mirror,', 'hung between two globe sconces.', ['his', .5, .4]],
    ['house', 'Two rooms over', 'The kitchen is two rooms away.', 'I took its green a few shades lighter in here.', ['tub', .5, .5]],
  ],
  get tell() { return this.story.filter((x) => x[0] !== 'his'); },
    copy: [['', 'Four hundred square feet of stone, wood and metal', 'can easily end up looking like a showroom.'], ['marble', 'The counters, the shower and the floor are all one marble,', 'cut in different shapes and sizes to keep the room from going flat.'], ['lived', 'The rest is antiques, vintage rugs', 'and things the owners already had.'], ['house', 'The kitchen I designed is two rooms away,', 'in a darker version of this palette.']],
    notes: [['The olive tree leans toward the window,', 'and nobody has corrected it.'], ['The shower bench is cut from the same slab as the walls', 'and matched at the corner.']],
  scenes: { lived: ph('his', .3, .5, 1, { ink: 'w', sh: .5 }), marble: cam('niche', [[.5, .2, 1, 1700], [.5, .8, 1]], { ink: 'k' }), hers: cam('main', [[.32, .5, 1, 1900], [.75, .5, 1]], { ink: 'none' }), house: cam('her', [[.5, .3, 1, 1900], [.5, .85, 1.1]], { ink: 'w', sh: .5 }) },
  face: {
    os: flip([['clay', .6, .5, 1], ['fauc', .4, .7, 1.2], ['vase', .5, .4, 1]], { ms: 1900, dir: ['up', 'left'] }),
    lived: ph('his', .1, .5, 3, { t: 'Denim and brass', w: 1 }),
    marble: sw([{ p: ['sink', .8, .22, 2.4], n: 'Counters', fg: '#fff' }, { p: ['shower', .6, .55, 1.8], n: 'Shower walls', fg: '#fff' }, { p: ['niche', .72, .3, 3.4], n: 'The niche', fg: '#fff' }], { big: 3 }),
    hers: ph('vase', .5, .35, 1.1, { t: 'Morning, from the east', w: 1 }),
    house: ph('tub', .28, .55, 2.2, { t: 'Under the window', w: 1 }),
  },
  tiles: { lived: ['clay', .7, .4], marble: ['niche', .4, .5], hers: ['main', .3, .35, 1.6], his: ['his', .5, .3, 1.6], house: ['tub', .35, .5, 1.4] }, quiet: false,
  pages: ({ at, say, fact, next, end, line, full }) => ({
    lived: { main: 'a', cells: {
      s: say([8, 4, 0, 2], ...line('lived')), a: at([0, 8, 0, 3], ['his', .3, .5, 1]), c: at([8, 4, 2, 1], ['tub', .4, .42, 2.6, { t: 'Older than the house', w: 1 }]),
      f1: fact([0, 5, 3, 1], 'The rugs are vintage,', 'and one is fraying at the edge.'), f2: fact([5, 4, 3, 1], 'Nobody straightened the room up', 'for the photographs.'), next: next([9, 3, 3, 1], 'marble') } },
    marble: { main: 'a', cells: {
      a: at([0, 4, 0, 2], ['sink', .85, .2, 1.7, { t: 'Counters', w: 1 }]), b: at([4, 4, 0, 2], ['shower', .62, .6, 1.25, { t: 'Shower walls', w: 1 }]), c: at([8, 4, 0, 2], ['niche', .75, .3, 2.6, { t: 'The niche', w: 1 }]),
      s: say([0, 7, 2, 1], ...line('marble')), d: at([7, 5, 2, 1], cam('niche', [[.3, .75, 1.2, 1700], [.7, .3, 1.3, 1500]])),
      f1: fact([0, 5, 3, 1], 'The marble is warm on the counters and cool in the shower,', 'with the hex floor in between.'), f2: fact([5, 4, 3, 1], 'I chose all three together,', 'which took longer than anything else in the room.'), next: next([9, 3, 3, 1], 'morning') } },
    morning: { main: 'a', cells: {
      a: at([0, 12, 0, 3], ['main', .53, .5, 1]), f1: fact([0, 9, 3, 1], 'Her vanity faces the east windows', 'and gets the morning sun.'), next: next([9, 3, 3, 1], 'hers') } },
    hers: { main: 'a', cells: {
      a: at([0, 5, 0, 3], ['her', .62, .5, 1]), b: at([5, 7, 0, 1], ['fauc', .4, .72, 1.05]), s: say([5, 7, 1, 1], ...line('hers')), c: at([9, 3, 2, 1], ['vase', .55, .35]), d: at([5, 4, 2, 1], ['main', .74, .42, 1.6]),
      f1: fact([0, 5, 3, 1], 'The faucets are a vintage shape', 'on modern plumbing.'), f2: fact([5, 4, 3, 1], 'I kept the counter to a few pieces,', 'with room to actually get ready.'), next: next([9, 3, 3, 1], 'his') } },
    his: { main: 'a', cells: {
      a: at([0, 8, 0, 3], ['his', .5, .1, 1]), b: at([8, 4, 2, 1], ['sink', .45, .3, 1]), s: say([8, 4, 0, 2], 'His vanity', 'His side is mostly antiques,', 'and hers has the light.', ['#2B2A25', '#EFE8DC']),
      f1: fact([0, 5, 3, 1], 'The sconces match hers', 'and make the two sides a pair.'), f2: fact([5, 4, 3, 1], 'An old mirror between new sconces', 'keeps the wall from looking ordered from a catalog.'), next: next([9, 3, 3, 1], 'house') } },
    house: { main: 'a', cells: {
      a: at([0, 7, 0, 3], cam('her', [[.5, .25, 1, 2000], [.5, .8, 1, 1700]])), s: say([7, 5, 0, 2], 'Two rooms over', 'The kitchen is two rooms away.', 'I took its green a few shades lighter in here.', ['#C9C2B4', '#24231F']), b: at([7, 5, 2, 1], ph(KXU('hill-country-kitchen/wide'), .3, .4, 1.05, { ar: 3080 / 2052, t: 'The kitchen', w: 1 })),
      f1: fact([0, 4, 3, 1], 'The kitchen’s brass becomes polished nickel in here,', 'and one marble becomes three.'), f2: fact([4, 4, 3, 1], 'The shiplap and the wood ceiling', 'carry over from the kitchen.'), next: end([8, 4, 3, 1]) } },
  }),
  hues: { lived: ['#8A6A4E'], marble: ['#CFC8BE', '#25231F', '#7A6E60'], morning: ['#C9A97A', '#231A0E', '#8A6A3E'], hers: ['#6F6D60'], his: ['#2F2E29'], house: ['#8B8A7A', '#17170F', '#5F6350'] },
  keys: { lived: ['Furniture Curation', 'Art Selection'], marble: ['Interior Design'], hers: ['Fixture Sourcing'], his: ['Furniture Curation'], house: ['Interiors'] },
  of: [[/marble|stone|slab|hex/, 'marble'], [/east|her vanity|sconce|faucet|fixture/, 'hers'], [/his vanity|mirror|valet/, 'his'], [/kitchen/, 'house'], [/furniture|art|vendor|rug/, 'lived']],
}));

/* The living room. The point: everything in it was picked for how it will age, and nothing came as a set. */
KX.study('hill-country-living', ({ cam, ph, sw, flip, dom, loop }) => {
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
    scenes: { wall: cam('sym', [[.5, .2, 1, 1900], [.5, .85, 1.02]], { ink: 'none' }), age: cam('kit', [[.5, .8, 1.05, 1900], [.5, .1, 1.05]], { ink: 'k' }), shelf: ph('player', .45, .62, 1, { ink: 'none' }), window: ph('tweed', .5, .66, 1, { ink: 'none' }), open: ph('kit', .5, .35, 1, { ink: 'w', sh: .5 }) },
    face: {
      os: flip([['pampas', .45, .5], ['ladder', .4, .35], ['entry', .5, .5], ['chair', .7, .6, 1.2]], { ms: 1800, dir: ['left', 'up'] }),
      wall: ph('sym', .62, .31, 3, { t: 'The Eisenhower', w: 1 }),
      age: sw([{ p: ['sym', .585, .46, 5], n: 'Limestone', fg: '#2A2117' }, { p: ['kit', .5, .1, 3], n: 'Pine' }, { p: ['sym', .455, .1, 5], n: 'Brass', w: 1 }, { p: ['kit', .42, .74, 5], n: 'Leather' }]),
      shelf: ph('record', .4, .6, 1.15, { t: ['From the sofa', 'ZZ Top, Sturgill Simpson'], w: 1 }),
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
        a: at([0, 3, 0, 2], ['sym', .57, .53, 3.2, { t: 'Limestone', w: 1 }]), b: at([3, 3, 0, 2], ['kit', .5, .06, 1.8, { t: 'Reclaimed pine', w: 1 }]), c: at([6, 3, 0, 2], ['sym', .465, .155, 3.2, { t: 'Brass', w: 1 }]), d: at([9, 3, 0, 2], ['kit', .43, .78, 2.2, { t: 'Cognac leather', w: 1 }]),
        s: say([0, 12, 2, 1], ...line('age'), ['#8B4F32', '#F6EADB']),
        f1: fact([0, 5, 3, 1], 'The pine is from the 1950s,', 'on the floor and in the beams.'), f2: fact([5, 4, 3, 1], 'I chose the leather and the brass', 'because they darken with age.'), next: next([9, 3, 3, 1], 'shelf') } },
      shelf: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['player', .5, .5, 1]), s: say([8, 4, 0, 2], ...line('shelf'), ['#EFE6D6', '#241A14']),
        f1: fact([0, 5, 3, 1], 'The shelf is mid-century,', 'wood boards on dark metal.'), f2: fact([5, 4, 3, 1], 'There’s some ZZ Top', 'in there too.'), next: next([9, 3, 3, 1], 'window') } },
      window: { main: 'a', cells: {
        s: say([7, 5, 2, 1], ...line('window')), a: at([0, 7, 0, 3], cam('tweed', [[.5, .8, 1, 2000], [.5, .15, 1, 1700]])), b: at([7, 5, 0, 2], ['ladder', .55, .75, 1.05]),
        f1: fact([0, 5, 3, 1], 'The side table is a 1930s', 'shoe salesman’s stool.'), f2: fact([5, 4, 3, 1], 'They’re the quietest seats', 'in a large room.'), next: next([9, 3, 3, 1], 'open') } },
      open: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['kit', .5, .45, 1]), b: at([8, 4, 2, 1], ['entry', .5, .4]), s: say([0, 8, 2, 1], 'The kitchen side', 'Brass and leather run from this room', 'into the kitchen.'),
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
    notes: [['I picked the featured finishes,', 'in the bedroom and the bath.'], ['Few floor plans have room', 'for a copper tub and a bouclé ottoman.']],
  scenes: { violet: ph('wide', 1, .5, 1, { ink: 'w' }), high: cam('slip', [[.5, .05, 1, 1900], [.5, .95, 1]], { ink: 'w', sh: .4 }), texture: ph('nook', .5, .6, 1, { ink: 'w' }), bath: ph('door', .57, .5, 1, { ink: 'w' }) },
  face: {
    os: ph('tub', .5, .6, 1.05, { t: 'The copper tub', w: 1 }),
    violet: sw([{ c: '#2E2B3A', n: 'Morning' }, { c: '#474152', n: 'Midday' }, { c: '#5C4A52', n: 'Evening' }], { ms: 1500, big: 3 }),
    high: num(14, { suf: ' ft', bg: '#D9D3C8', fg: '#23212B', t: 'At the peak' }),
    texture: flip([['table', .75, .5, 1.1, { t: 'Solid marble', w: 1 }], ['throw', .5, .75, 1.1, { t: 'A knit throw on velvet', w: 1 }], ['nook', .25, .72, 1.8, { t: 'Bouclé', w: 1 }]], { ms: 1700, dir: ['left'] }),
    bath: ph('chand', .4, .35, 1.1, { t: 'Crystal, over the tub', w: 1 }),
  },
  tiles: { violet: ['wide', .62, .25, 1.5], high: ['slip', .4, .12, 1.3], texture: ['throw', .5, .7], bath: ['tub', .5, .6] }, quiet: false,
  pages: ({ at, say, fact, next, end, line, full }) => ({
    suite: full('sofa', 'The Fairview suite: charcoal violet walls, a brass and crystal chandelier under a wood beam, a velvet sofa at the foot of the bed and steel windows looking into the trees', [[.5, .5, 2700]], 'violet'),
    violet: { main: 'a', cells: {
      a: at([0, 12, 0, 2], ['wide', .5, .5, 1]), b: at([7, 5, 2, 1], sw([{ c: '#2E2B3A', n: 'Morning' }, { c: '#474152', n: 'Midday' }, { c: '#5C4A52', n: 'Evening' }], { ms: 1600, big: 3 })), s: say([0, 7, 2, 1], ...line('violet'), ['#34313F', '#F0E9DE']),
      f1: fact([0, 5, 3, 1], 'I chose the velvet headboard and the faux fur', 'against the wall color.'), f2: fact([5, 4, 3, 1], 'The stone, the ceiling and the rug stay pale,', 'which keeps the dark walls from closing in.'), next: next([9, 3, 3, 1], 'high') } },
    high: { main: 'a', cells: {
      a: at([0, 6, 0, 3], cam('slip', [[.5, .08, 1.02, 2200], [.5, .95, 1.02, 1700]])), n: at([6, 6, 1, 1], num(14, { suf: ' ft', bg: '#D9D3C8', fg: '#23212B', t: 'At the peak' })), b: at([6, 6, 0, 1], ['sofa', .45, .22, 1.7]), s: say([6, 6, 2, 1], ...line('high')),
      f1: fact([0, 5, 3, 1], 'It’s brass and crystal,', 'hung between exposed beams.'), f2: fact([5, 4, 3, 1], 'A smaller one hangs', 'over the tub.'), next: next([9, 3, 3, 1], 'texture') } },
    texture: { main: 'a', cells: {
      a: at([0, 4, 0, 2], ['table', .75, .5, 1, { t: 'Marble', w: 1 }]), b: at([8, 4, 0, 1], ['nook', .2, .7, 1.9, { t: 'Bouclé', w: 1 }]), c: at([4, 4, 0, 2], ['throw', .5, .75, 1, { t: 'A knit throw on velvet', w: 1 }]), d: at([8, 4, 1, 1], ['slip', .555, .83, 2.2, { t: 'Hammered brass', w: 1 }]), s: say([0, 12, 2, 1], ...line('texture')),
      f1: fact([0, 5, 3, 1], 'The side table is solid marble at the base,', 'beside an ottoman in bouclé.'), f2: fact([5, 4, 3, 1], 'The colors stay close together', 'and the textures don’t.'), next: next([9, 3, 3, 1], 'bath') } },
    bath: { main: 'a', cells: {
      a: at([0, 12, 0, 2], ['door', .5, .5, 1]), b: at([6, 6, 2, 1], ['tub', .5, .67, 1]), c: at([0, 6, 2, 1], ['chand', .5, .2, 1]), s: say([0, 8, 2, 1], 'Through the doors', 'I designed the bedroom and the bath as one room', 'with a pair of doors in the middle.', ['#B06A45', '#1C120C']),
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
    scenes: { chairs: cam('rear', [[.3, .5, 1, 1900], [.85, .5, 1]], { ink: 'none' }), fire: ph('arch', .55, .6, 1.35, { ink: 'k' }), four: ph('main', .5, .8, 1, { ink: 'w' }), corner: ph('arch', .5, .5, 1, { ink: 'k' }) },
    face: { os: ph('coffee', .5, .75, 1), chairs: turn({ t: 'Turned to each other' }), fire: cam('stone', [[.3, .3, 1, 1500], [.6, .8, 1.2, 1500]], { t: 'Ledgestone', w: 1 }), four: sw([{ p: ['stone', .2, .3, 1.8], n: 'Stone' }, { p: ['rear', .33, .6, 3.4], n: 'Velvet' }, { p: ['front', .62, .82, 5], n: 'Brass' }, { p: ['mantel', .5, .42, 5], n: 'Oak' }]), corner: ph('front', .26, .25, 1.6, { t: 'The bar cabinet', w: 1 }) },
    tiles: { chairs: ['rear', .32, .6, 1.5], fire: ['mantel', .5, .8, 1.5], four: ['coffee', .5, .7, 1.2], corner: ['front', .26, .2, 1.8] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      room: full('arch', 'The sitting room under black box beams, with four charcoal swivel chairs around a brass table in front of a stone fireplace', [[.55, .5, 2700]], 'chairs'),
      chairs: { main: 'b', cells: {
        a: at([7, 5, 2, 1], turn({ t: 'Turned to each other' })), b: at([0, 12, 0, 2], ['rear', .35, .5, 1]), s: say([0, 7, 2, 1], ...line('chairs')),
        f1: fact([0, 5, 3, 1], 'The velvet has enough sheen', 'to catch the firelight.'), f2: fact([5, 4, 3, 1], 'The brass table is within reach', 'of all four.'), next: next([9, 3, 3, 1], 'fire') } },
      fire: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['hearth', .5, .5, 1]), s: say([6, 6, 2, 1], ...line('fire'), ['#C9572B', '#1E0D05']),
        f1: fact([0, 5, 3, 1], 'Every chair sits close enough', 'to feel the heat.'), f2: fact([5, 4, 3, 1], 'A round mirror hangs over the beam,', 'the only curve on a wall of rectangles.'), next: next([9, 3, 3, 1], 'four') } },
      four: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['whole', .5, .8, 1]), b: at([7, 5, 2, 1], sw([{ p: ['stone', .2, .3, 1.3], n: 'Stone', s: 'Floor to ceiling' }, { p: ['rear', .33, .6, 2], n: 'Velvet', s: 'On the chairs' }, { p: ['coffee', .5, .82, 1.6], n: 'Brass', s: 'On the coffee table' }, { p: ['arch', .22, .9, 3], n: 'Oak', s: 'Underfoot' }], { big: 3.2, ms: 1900 })), s: say([0, 7, 2, 1], ...line('four')),
        f1: fact([0, 5, 3, 1], 'I left out an accent color', 'and let the brass do that job.'), f2: fact([5, 4, 3, 1], 'The brass is antiqued and rubbed by hand,', 'which takes the shine off.'), next: next([9, 3, 3, 1], 'corner') } },
      corner: { main: 'a', cells: {
        s: say([8, 4, 0, 3], 'The corner', 'After dinner it’s the fire, a drink', 'and whoever’s in the chairs.', ['#23201C', '#EDE4D4']), a: at([6, 6, 0, 3], ['pampas', .5, .5, 1]), b: at([0, 6, 0, 1.5], ['bar', .5, .5, 1]), c: at([0, 6, 1.5, 1.5], ['abstract', .5, .5, 1]),
        f1: fact([0, 4, 3, 1], 'The cabinet keeps the bar out of sight', 'until somebody wants a drink.'), f2: fact([4, 4, 3, 1], 'The abstract behind the chairs is black,', 'like the bar cabinet next to it.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { room: ['#875C33'], chairs: ['#4B5257'], fire: ['#C9572B', '#1E0D05', '#A8431C'], four: ['#B4ACA0', '#23201C', '#875C33'], corner: ['#23201C'] },
    keys: { chairs: ['Furniture Curation'], fire: ['Interiors', 'Interior Design'], four: ['Material specification', 'Finish Selection'], corner: ['Furniture Curation'] },
    of: [[/chair|swivel|furniture/, 'chairs'], [/material|finish|brass|velvet|oak/, 'four'], [/fire|stone|television|tv/, 'fire'], [/cabinet|beam|corner/, 'corner']],
  };
});

/* The entry. The point: the light through the doors came first, and everything else was placed to let it through. */
KX.study('fairview-entry', ({ cam, ph, flip, tall, svg, wall }) => {
  /* the doors, drawn from the photograph: the same 24 panes in the same places, each in three colors sampled from what shows through it. TIME
     regrades those colors through a day, starting at noon, which is how the photograph has them, and the wall around the doors goes with them */
  const PANE = [[15, 15, 77, 190, 'dfd3b0', 'e7ddc0', 'e8dfc7'], [115, 15, 103, 190, 'ddd1af', 'e7eef1', 'cee1f6'], [228, 15, 95, 190, 'ddd1af', 'e7eef1', 'cee1f6'], [346, 15, 95, 190, 'e1d3af', 'edede5', 'ddeaf8'], [452, 15, 102, 190, 'e1d3af', 'edede5', 'ddeaf8'], [576, 15, 77, 190, 'ebdfb8', 'f2e7c8', 'f1e5c7'],
    [13, 225, 77, 221, 'eae3cc', 'ede6d1', 'ebe4cf'], [13, 454, 77, 196, 'e8e0c9', 'e3dcc2', 'e2dbc0'], [13, 658, 77, 220, 'e5ddc2', 'e8e0c7', 'e5ddc5'], [577, 225, 77, 221, 'eae3cc', 'ede6d1', 'ebe4cf'], [577, 454, 77, 196, 'e8e0c9', 'e3dcc2', 'e2dbc0'], [577, 658, 77, 220, 'e5ddc2', 'e8e0c7', 'e5ddc5'],
    [138, 253, 79, 193, 'bfd9f0', 'cce1f3', 'd3e4f3'], [138, 454, 79, 195, 'dbeaf2', '8e9ea4', 'cecdb2'], [138, 658, 79, 194, 'd5cb9a', 'dcdcd3', 'd6d5c7'], [226, 253, 77, 193, 'c0daf0', 'cadff2', 'd2e4f2'], [226, 454, 77, 195, 'deecf4', '9ba797', 'dad6b1'], [226, 658, 77, 194, 'a9b088', 'd7d7d1', 'cbccc5'],
    [364, 253, 78, 193, 'c4dcf1', 'cee2f3', 'd7e7f4'], [364, 454, 78, 195, 'e1eef4', 'bebc84', 'c5c087'], [364, 658, 78, 194, 'cdcc9c', 'dcddd6', 'a2b0bb'], [451, 253, 78, 193, 'cbe0f3', 'd9e9f6', 'e0edf6'], [451, 454, 78, 195, 'e8f1f7', 'a0adae', 'd5d7b2'], [451, 658, 78, 194, 'd3c0a0', 'dad7c7', 'adb4b7']];
  /* what each hour does to a color: times, plus. then the wall, and its trim */
  const TIME = [['Noon', [1.06, 1.05, 1.04], [2, 2, 0], '#F1ECE1'], ['Late afternoon', [1.03, .87, .65], [10, 6, 2], '#EBD3A8'], ['Evening', [.27, .31, .39], [12, 16, 32], '#B3A491'], ['Morning', [.86, .82, .8], [26, 16, 14], '#E6DCD0']];
  const hour = (c, k) => 'rgb(' + [0, 2, 4].map((i, j) => Math.min(255, Math.round(parseInt(c.slice(i, i + 2), 16) * TIME[k][1][j] + TIME[k][2][j]))).join(',') + ')';
  const doors = (o) => svg((w, h) => { const U = 'fe' + Math.random().toString(36).slice(2, 7), A = 670 / 898, T = o.l ? 48 : 18, B = o.t ? 46 : 18, H = Math.min(h - T - B, (w - 36) / A), k = H / 898, x0 = (w - H * A) / 2, y0 = T + (h - T - B - H) / 2, R = (x, y, a, b, f, e = '') => `<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${f}"${e}/>`;
    return `<defs>${PANE.map((p, i) => `<linearGradient id="${U}${i}" x1="0" y1="0" x2="0" y2="1">${[4, 5, 6].map((c, j) => `<stop class="fe-p" offset="${[.08, .5, .94][j]}" data-c="${p[c]}" data-y="${p[1]}"/>`).join('')}</linearGradient>`).join('')}</defs><g transform="translate(${x0.toFixed(2)} ${y0.toFixed(2)}) scale(${k.toFixed(4)})">${R(0, 0, 670, 898, '#303135')}${R(108, 221, 227, 664, 'none', ' stroke="#191A1C" stroke-width="3"')}${R(335, 221, 227, 664, 'none', ' stroke="#191A1C" stroke-width="3"')}${PANE.map((p, i) => R(...p.slice(0, 4), `url(#${U}${i})`)).join('')}${R(313, 587, 6, 116, '#77787B', ' rx="3"')}${R(347, 587, 6, 116, '#77787B', ' rx="3"')}</g>`; },
    { bg: TIME[0][3], fg: '#1F1E1B', cls: 'fed', ms: 2400, ...o, go(s, k) { const n = k % 4; s.querySelectorAll('.fe-p').forEach((p) => { p.style.transitionDelay = Math.round((898 - p.dataset.y) * .35) + 'ms'; p.style.stopColor = hour(p.dataset.c, n); }); s.style.backgroundColor = TIME[n][3]; const t = s.parentNode.querySelector('.sb-ft'); if (t) t.textContent = TIME[n][0]; } });
  return {
    name: 'The Fairview entry', sub: 'Interior design, foyer', black: '#1F1E1B', dot: '#D9B77C', front: 'c', wipe: ['down', 'up'],
    names: { light: 'The light', doors: 'The doors', before: 'The rug', bench: 'The bench', run: 'The way in', office: 'From the office' }, short: { before: 'The pieces' }, host: { run: 'light', office: 'light' },
    open: { word: 'Entry', pic: ph('run', .5, .4, 1, { flat: 1 }), bg: '#E7DFD2', wc: '#F6EFE2', ink: 'k' },
    story: [
      ['os', 'The Fairview entry', 'You walk into The Fairview through a wall of iron and glass.', 'I designed the entry around the light it lets in.', ''],
      ['doors', 'The doors', 'Iron French doors fill the front of the house,', 'with more glass above and beside them.', ['up', .5, .5]],
      ['light', 'The light', 'Tall pieces stay at the sides,', 'and the sun reaches right across the floor.', ['palm', .5, .8]],
      ['before', 'The rug', 'The rug is a vintage find,', 'faded to a soft gray.', ['art', .55, .4]],
      ['bench', 'The bench', 'The leather bench is where boots come off', 'and bags get dropped.', ['bench', .6, .8]],
    ],
    copy: [['', 'The Fairview is a house with two stories of iron and glass', 'where most homes have a front door.'], ['doors', 'I lined up the runner and the pendant with the doors', 'and moved anything tall to the sides.'], ['before', 'The rug is vintage.', 'A formal entry could use some wear.'], ['bench', 'People come through here with their hands full,', 'and the bench was planned for that.']],
    notes: [['The palm and the coat tree share the corner', 'that gets the morning sun.'], ['The white oak starts at the front door', 'and runs through the house.']],
    scenes: { doors: cam('up', [[.5, .95, 1, 1900], [.5, .05, 1]], {}), light: cam('palm', [[.4, .8, 1, 1900], [.6, .5, 1.25]], { ink: 'w', sh: .4 }), before: ph('art', .35, .5, 1, { ink: 'none' }), bench: ph('bench', .8, .5, 1, { ink: 'none' }) },
    face: { os: ph('palm', .4, .85, 1.1), doors: doors({ t: 'Noon' }), light: ph('main', .3, .92, 2, { t: 'The floor, mid-morning' }), before: flip([['main', .55, .95, 2, { t: 'The rug', w: 1 }], ['bench', .6, .85, 1.3, { t: 'The bench', w: 1 }], ['art', .88, .42, 1.9, { t: 'The abstract', w: 1 }]], { ms: 1600, dir: ['left'] }), bench: ph('bench', .65, .95, 1.8, { t: 'Sheepskin, leather, steel', w: 1 }) },
    tiles: { doors: ['up', .5, .5, 1.2], light: ['palm', .4, .85], before: ['art', .6, .4, 1.3], bench: ['bench', .6, .85, 1.2] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      run: full('run', 'The Fairview entry looking down a vintage runner to floor-to-ceiling French doors, under an alabaster pendant', [[.5, .3, 2600], [.5, .8, 1800]], 'office', { from: [.5, 0] }),
      office: full('office', 'The burled wood sideboard in the foyer, seen straight on through the blue sliding doors of the office', [[.5, .5, 2700]], 'doors'),
      doors: { main: 'a', cells: {
        a: at([0, 7, 0, 3], cam('up', [[.5, .92, 1.04, 2000], [.5, .05, 1.04, 1700]])), b: at([7, 5, 0, 2], doors({ l: 'The front doors through a day', t: 'Noon' })), s: say([7, 5, 2, 1], ...line('doors')),
        f1: fact([0, 5, 3, 1], 'The runner, the pendant and the doors', 'all sit on one center line.'), f2: fact([5, 4, 3, 1], 'The alabaster pendant is oversized', 'for a ceiling two stories up.'), next: next([9, 3, 3, 1], 'light') } },
      light: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['main', .5, .5, 1]), b: at([8, 4, 2, 1], ['palm', .35, .9, 1]), c: at([8, 4, 2, 1], ['doors', .5, .6, 1]), s: say([0, 8, 2, 1], ...line('light'), ['#E9CF9B', '#2A1E08']),
        f1: fact([0, 5, 3, 1], 'The walls are a soft limestone cream,', 'which takes the light without glare.'), f2: fact([5, 4, 3, 1], 'A dark runner keeps the pale floor', 'from washing out.'), next: next([9, 3, 3, 1], 'before') } },
      before: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['art', .5, .5, 1]), s: say([0, 12, 2, 1], ...line('before')),
        f1: fact([0, 5, 3, 1], 'The wool runner is vintage,', 'and it’s the first thing you step on.'), f2: fact([5, 4, 3, 1], 'The slatted wood piece over the bench', 'was somebody else’s first.'), next: next([9, 3, 3, 1], 'bench') } },
      bench: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['bench', .5, .6, 1]), s: say([8, 4, 0, 2], 'The bench', 'People notice the doors', 'and then look for somewhere to take their boots off.', ['#2A2724', '#EFE7DA']),
        f1: fact([0, 4, 3, 1], 'The frame is thin metal like the doors,', 'with a basket underneath for whatever gets dropped.'), f2: fact([4, 4, 3, 1], 'Past here are the sitting room and the primary suite,', 'which I designed as well.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { run: ['#4B4A52'], office: ['#3F5E7C'], doors: ['#A9CDE2', '#12242E', '#3E6B84'], light: ['#E9CF9B', '#2A1E08', '#9A7430'], before: ['#5A4A3A'], bench: ['#2A2724'] },
    keys: { doors: ['Interiors', 'Interior Design'], light: ['Finish Selection'], before: ['Furniture Curation'], bench: ['Furniture Curation'] },
    of: [[/door|two-story|iron/, 'doors'], [/light|sun|wall|finish|chandelier/, 'light'], [/bench|boot|leather/, 'bench'], [/furniture|art|rug/, 'before']],
  };
});
