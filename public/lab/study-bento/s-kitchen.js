/* Hill Country kitchen. The point: four materials picked before the first cabinet was drawn, which is what lets old and new pieces
   share the room. So the story goes material by material. */
KX.study('hill-country-kitchen', ({ cam, ph, sw, flip, num, on }) => {
  const GREEN = '#4E5A39';
  return {
    name: 'Hill Country kitchen', sub: 'Interior design, layout to construction drawings', black: '#1E231A', dot: '#C99A45', front: 'a', wipe: ['up', 'left'],
    names: { room: 'The room', green: 'Sage green', marble: 'Marble', oak: 'White oak', brass: 'Brass', mix: 'Old and new', dining: 'The dining end' }, short: { dining: 'Dining' },
    host: { room: 'oak' },
    open: { word: 'Kitchen', pic: ph('main', .5, .5, 1, { flat: 1 }), bg: '#EDE8DC', wc: '#EFE9DB', ink: 'k' },
    story: [
      ['os', 'Hill Country kitchen', 'A Hill Country kitchen designed around four materials,', 'sage millwork, raw white oak, Calacatta marble and unlacquered brass.', ''],
      ['green', 'Sage green', 'Sage covers three walls, floor to ceiling,', 'in a matte finish that softens the Shaker profiles.', ['corner', .5, .3]],
      ['marble', 'Marble', 'Calacatta runs the perimeter and climbs the full wall behind the range,', 'a clean break between the green and the white.', ['marble', .3, .2]],
      ['oak', 'White oak', 'The island is detailed as furniture, on open legs,', 'and every sight line in the room crosses it.', ['main', .5, .8]],
      ['brass', 'Brass', 'Unlacquered brass runs through every pull, bolt and fixture,', 'and takes on a patina where hands go.', ['boltc', .5, .6]],
      ['mix', 'Old and new', 'I mixed periods on purpose,', 'with Shaker doors, steel windows and French pantry bolts.', ['bolt', .5, .5]],
      ['dining', 'The dining end', 'The dining end shifts darker,', 'with a stained table and leather safari chairs.', ['chair', .7, .3]],
    ],
    get tell() { return this.story.slice(0, 6); },
    copy: [['', 'This is a new kitchen in the Texas Hill Country,', 'designed to look better the more it’s used.'], ['green', 'Four materials were set before the first cabinet was drawn,', 'and every surface in the room comes back to them.'], ['brass', 'The oak deepens with age and the brass darkens with touch,', 'and both were chosen for it.'], ['oak', 'I handled space planning, millwork, specification and construction documents,', 'and stayed on site through installation.']],
    notes: [['It’s a working kitchen,', 'down to the firewood cubby in the island.'], ['The living room and the primary bath in the same house', 'are mine as well.']],
    scenes: {
      green: cam('bolt', [[.25, .4, 1.5, 1500], [.5, .5, 1]], { ink: 'w', cap: 'The pantry wall' }),
      marble: cam('marble', [[.4, .2, 1, 1700], [.5, .62, 1.25]], { cap: 'Behind the range' }),
      oak: cam('wide', [[.5, .62, 1.05, 1900], [.42, .7, 1.7]], { ink: 'w', sh: .5, cap: '' }),
      brass: cam('boltc', [[.5, .3, 1.3, 1300], [.5, .7, 1.3]], { ink: 'w', cap: 'One lever locks top and bottom' }),
      mix: cam('sink', [[.3, .4, 1.15, 1700], [.8, .4, 1.15]], { cap: '' }),
    },
    face: {
      os: sw([{ p: ['bolt', .22, .3, 2.2], n: 'Sage green' }, { p: ['marble', .4, .12, 1.5], n: 'Marble', fg: '#222' }, { p: ['main', .72, .83, 4.6], n: 'White oak' }, { p: ['boltc', .505, .62, 2.6], n: 'Brass' }], { bg: GREEN }),
      green: ph('clock', .5, .2, 1, { t: ['Matte', 'For soft shadows on the Shaker doors'], w: 1 }),
      marble: ph('vase', .45, .3, 1.1, { t: ['Calacatta', 'Gray and gold veining'], fg: '#111' }),
      oak: ph('main', .02, .85, 2.3, { t: 'The open end of the island', w: 1 }),
      brass: cam('range', [[.12, .35, 2, 1400], [.62, .32, 2.2, 1400], [.12, .8, 2, 1400]], { t: ['Pulls and knobs', 'The same brass throughout'], w: 1 }),
      mix: flip([['corner', .5, .32, 1.3, { t: ['Shaker doors', 'Traditional American'], w: 1 }], ['sink', .92, .4, 1.6, { t: ['Steel windows', 'Contemporary'], w: 1 }], ['bolt', .5, .5, 1.7, { t: ['Pantry bolts', 'French'], w: 1 }]], { ms: 2000, dir: ['left'] }),
    },
    tiles: { green: ['bolt', .2, .3, 1.8], marble: ['marble', .5, .1, 1.2], oak: ['main', .55, .86, 2.6], brass: ['boltc', .51, .62, 1.9], mix: ['vase', .8, .3, 1.2], dining: ['chair', .7, .35, 1.2] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      room: full('main', 'The kitchen from the dining side: a white oak island under two schoolhouse pendants, sage green cabinets and a marble backsplash behind it', [[.5, .5, 2600]], 'green'),
      green: { main: 'a', cells: {
        a: at([0, 5, 0, 3], ['corner', .5, .5]), b: at([5, 7, 0, 2], cam('bolt', [[.5, .45, 1, 2200], [.22, .82, 2.1, 1500]])),
        s: say([5, 4, 2, 1], ...line('green')), c: at([9, 3, 2, 1], ph('clock', .5, .3, 1.15, { t: 'The matte finish', w: 1 })),
        f1: fact([0, 5, 3, 1], 'There’s enough gray in the green for it to recede,', 'which brings the marble and the brass forward.'), f2: fact([5, 4, 3, 1], 'Satin would have read too contemporary,', 'and gloss would have competed with the oak.'), next: next([9, 3, 3, 1], 'marble') } },
      marble: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('marble', [[.5, .12, 1, 2000], [.5, .75, 1, 1800]])), s: say([0, 5, 2, 1], ...line('marble')), b: at([9, 3, 2, 1], ['vase', .2, .28, 1.5]), c: at([5, 4, 2, 1], cam('sink', [[.42, .42, 2.2, 1700], [.75, .72, 2, 1700]])),
        f1: fact([0, 5, 3, 1], 'The gold in the veining', 'picks up the brass.'), f2: fact([5, 4, 3, 1], 'The island top is a single slab', 'with no seam.'), next: next([9, 3, 3, 1], 'oak') } },
      oak: { main: 'a', cells: {
        a: at([0, 8, 0, 3], cam('wide', [[.42, .7, 1.9, 2000], [.36, .8, 2.6, 1500], [.6, .64, 2.2, 1500]])), n: at([8, 4, 2, 1], ['main', .02, .85, 2.3]), s: say([8, 4, 0, 2], ...line('oak'), ['#2B2115', '#F6EAD6']),
        f1: fact([0, 5, 3, 1], 'White oak finished only in penetrating oil', 'goes from pale honey to amber over the years.'), f2: fact([5, 4, 3, 1], 'Water rings and knife marks', 'are supposed to happen.'), next: next([9, 3, 3, 1], 'brass') } },
      brass: { main: 'a', cells: {
        a: at([0, 7, 0, 3], cam('boltc', [[.5, .25, 1, 1500], [.5, .8, 1.35, 1700]])), b: at([7, 5, 0, 2], cam('range', [[.6, .3, 1.7, 1900], [.14, .5, 1.9, 1700]])), s: say([7, 5, 2, 1], ...line('brass'), ['#C99A45', '#1F1505']),
        f1: fact([0, 5, 3, 1], 'Years from now, the brass will show', 'which drawers were opened most.'), f2: fact([5, 4, 3, 1], 'Cremone bolts run the height of the pantry doors,', 'a French detail that locks top and bottom with one lever.'), next: next([9, 3, 3, 1], 'mix') } },
      mix: { main: 'a', cells: {
        a: at([0, 4, 0, 2], ['clock', .5, .3, 1, { t: ['Shaker doors', 'Traditional American'], w: 1 }]), b: at([4, 4, 0, 2], ['sink', .95, .35, 1.7, { t: ['Steel windows', 'Contemporary'], w: 1 }]), c: at([8, 4, 0, 2], ['pan2', .55, .35, 1.2, { t: ['Pantry bolts', 'French'], w: 1 }]),
        s: say([0, 8, 2, 1], 'Old and new', 'The doors are American, the windows contemporary and the hardware French,', 'and four materials make them one room.'), d: at([8, 4, 2, 1], ['leg', .35, .3, 1.2]),
        f1: fact([0, 5, 3, 1], 'New construction can read flat,', 'and a mix of periods gives it some history.'), f2: fact([5, 4, 3, 1], 'The schoolhouse pendants and safari chairs', 'are there for the same reason.'), next: next([9, 3, 3, 1], 'dining') } },
      dining: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('wide', [[.95, .75, 1.35, 2400], [.4, .6, 1, 1900]])), b: at([8, 4, 2, 1], ['dining', .4, .4, 1.1]), s: say([0, 8, 2, 1], 'The dining end', 'The dining end is for the hours after the meal,', 'close to the range and finished like a room of its own.', ['#2A211C', '#F2E7DA']),
        f1: fact([0, 4, 3, 1], 'The oak and the leather are from the same palette,', 'a few shades darker.'), f2: fact([4, 4, 3, 1], 'The table is close enough to the range', 'to talk to whoever’s cooking.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { room: [GREEN], green: ['#4E5A39'], marble: ['#E3DBCF', '#2A2823', '#6F6655'], oak: ['#D9B27C', '#2A1B0A', '#8C5C22'], brass: ['#C99A45', '#1F1505', '#8A6114'], mix: ['#2F3A2C'], dining: ['#5A3D2B'] },
    keys: { green: ['Material Specification', 'Interiors'], marble: ['Material Specification'], oak: ['Construction Documentation', 'Space Planning'], brass: ['Fixture Selection'], mix: ['Interior Design'], dining: ['Interior Design', 'Space Planning'] },
    of: [[/brass|fixture|bolt|pull/, 'brass'], [/oak|island|planning/, 'oak'], [/marble/, 'marble'], [/sage|green|cabinet|material/, 'green'], [/dining|table|chair/, 'dining'], [/shaker|vintage|period/, 'mix']],
  };
});
