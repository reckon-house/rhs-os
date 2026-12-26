/* The chalet. The point: rebuilt around its view of the trees. Cabin and mid-century is how it looks; the glass is why it works. */
KX.study('chalet', ({ cam, ph, sw, flip, num }) => {
  /* the width of the doors, drawn on the photograph (its own pixels, 1700 x 1144) */
  const SPAN = '<svg class="ch-sp" viewBox="0 0 1700 1144"><path pathLength="1" d="M737 449L1610 413"/><path pathLength="1" d="M737 428V470M1610 392V434"/><text x="1186" y="372">16 feet</text></svg>';
  return {
    name: 'Mountain View chalet', sub: 'Remodel, interior and exterior', black: '#1E2422', dot: '#D58A4E', front: 'f', wipe: ['up', 'door'],
    names: { house: 'The house', trees: 'Sixteen feet of glass', frame: 'The A-frame', mix: 'Cabin, mid-century', ext: 'The exterior', kit: 'The kitchen' }, short: { trees: 'The glass', mix: 'The mix' }, host: { house: 'ext' },
    open: { word: 'Chalet', pic: ph('three', .5, .35, 1, { flat: 1 }), bg: '#D9DAD3', wc: '#F3EEE4', ink: 'w', shade: .5 },
    story: [
      ['os', 'Mountain View chalet', 'This 1968 chalet was taken down to the studs.', 'I redesigned it around its view of the trees.', ''],
      ['trees', 'Sixteen feet of glass', 'Sixteen feet of glass doors', 'put the trees in view from every seat.', ['main', .7, .6]],
      ['frame', 'The A-frame', 'The ceiling is wood plank all the way up,', 'with a triangular window under the peak.', ['frame', .5, .6]],
      ['mix', 'Cabin, mid-century', 'It’s half cabin and half mid-century,', 'antlers and sputnik chandelier included.', ['sofa', .55, .3]],
      ['ext', 'The exterior', 'I took the siding dark', 'and the railings white.', ['three', .5, .5]],
      ['kit', 'The kitchen', 'I kept the kitchen white', 'and left the timber post showing.', ['kit', .8, .4]],
    ],
    copy: [['', 'The chalet still had its blue carpet,', 'and the outside disappeared into the evergreens on a cloudy day.'], ['ext', 'We took it down to the studs, kept the 1968 structure', 'and rebuilt everything else.'], ['trees', 'The main floor moved out toward the trees,', 'behind sixteen feet of glass.'], ['mix', 'It gained more than 400 square feet.', 'From the outside it’s still a cabin.']],
    notes: [['I was on it from the first plans', 'until the furniture went in.'], ['The house hadn’t been rethought', 'since the ’90s.']],
    scenes: { trees: cam('main', [[.72, .55, 1.05, 2400], [.25, .6, 1.25]], { ink: 'w', sh: .5 }), frame: cam('frame', [[.5, .8, 1, 1900], [.5, .1, 1]], { ink: 'w' }), mix: cam('sofa', [[.55, .3, 1, 1900], [.45, .9, 1.05]], { ink: 'w', sh: .5 }), ext: cam('ext', [[.5, .3, 1, 1700], [.52, .4, 1.9]], { ink: 'w', sh: .3 }), kit: cam('kit', [[.7, .5, 1, 1900], [.85, .4, 1.4]], { ink: 'none' }) },
    face: {
      os: flip([['side', .5, .55], ['sky', .5, .35], ['din', .5, .25], ['lights', .5, .3]], { ms: 1700, dir: ['up', 'left'] }),
      trees: num(16, { suf: ' ft', bg: '#C9D3C6', fg: '#1E2A22', t: 'Of glass, facing the canopy' }),
      frame: cam('din', [[.5, .12, 1.1, 1500], [.5, .5, 1.1, 1500]]),
      mix: flip([['antler', .5, .2, 1.1, { t: ['Antler mount', 'Cabin'], w: 1 }], ['frame', .52, .72, 2.4, { t: ['Sputnik chandelier', 'Mid-century'], w: 1 }], ['stag', .3, .55, 1.3, { t: ['Painted stone', 'Cabin'], w: 1 }], ['main', .33, .55, 2.4, { t: ['Malm fireplace', 'Mid-century'], w: 1 }]], { ms: 1500, dir: ['left', 'up'] }),
      ext: sw([{ c: '#43474E', n: 'Siding' }, { c: '#F1EEE8', fg: '#25221F', n: 'Railings' }, { c: '#2F4034', n: 'Evergreens' }], { ms: 1700 }),
      kit: ph('sofa', .93, .45, 1.9),
    },
    tiles: { trees: ['main', .75, .7, 1.4], frame: ['frame', .5, .7], mix: ['stag', .3, .3, 1.1], ext: ['three', .4, .4, 1.4], kit: ['kit', .85, .4, 1.3] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      house: full('ext', 'The chalet at the edge of the evergreens, dark siding and white railings above a rock garden', [[.52, .5, 2700]], 'trees'),
      trees: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('main', [[.7, .6, 1, 3200], [.15, .65, 1.15, 1700]], { over: SPAN })), s: say([0, 7, 2, 1], ...line('trees')), n: at([7, 5, 2, 1], num(400, { suf: '+', bg: '#C98A55', fg: '#26150A', t: 'Square feet added to the footprint' })),
        f1: fact([0, 5, 3, 1], 'Most of the new space', 'came from reworking the deck line.'), f2: fact([5, 4, 3, 1], 'The furniture stays plain.', 'It was never going to beat the view.'), next: next([9, 3, 3, 1], 'frame') } },
      frame: { main: 'a', cells: {
        a: at([0, 8, 0, 3], cam('frame', [[.5, .7, 1, 2100], [.52, .68, 1.7, 1700]])), b: at([8, 4, 0, 2], ['sky', .4, .1, 1.05]), s: say([8, 4, 2, 1], ...line('frame'), ['#764226', '#F6E8D8']),
        f1: fact([0, 5, 3, 1], 'Dark planks and white beams', 'trace the shape of the house.'), f2: fact([5, 4, 3, 1], 'A sputnik chandelier hangs in front of the window,', 'the least cabin thing in the cabin.'), next: next([9, 3, 3, 1], 'mix') } },
      mix: { main: 'a', cells: {
        a: at([0, 3, 1, 1], ['antler', .5, .15, 1, { t: 'Antlers', w: 1 }]), b: at([3, 3, 1, 1], ['stag', .32, .55, 1.6, { t: 'Painted stone', w: 1 }]), c: at([0, 6, 0, 1], ['main', .25, .9, 1.7, { t: 'Reclaimed pine', w: 1 }]),
        d: at([6, 3, 1, 1], ['frame', .52, .72, 2.2, { t: 'Sputnik', w: 1 }]), e: at([9, 3, 1, 1], ['main', .335, .6, 2, { t: 'Malm fireplace', w: 1 }]), g: at([6, 6, 0, 1], ['din', .4, .75, 1, { t: 'Walnut', w: 1 }]),
        s: say([0, 6, 2, 1], 'Cabin', 'The cabin side is reclaimed pine, exposed beams,', 'painted stone and antlers.', ['#764226', '#F6E8D8']), t: say([6, 6, 2, 1], 'Mid-century', 'The mid-century side is the chandelier,', 'the Malm fireplace and the walnut dining set.', ['#C9D3C6', '#1E2A22']),
        f1: fact([0, 5, 3, 1], 'The two meet in the living room,', 'where antlers hang over a tufted gray sofa.'), f2: fact([5, 4, 3, 1], 'I kept the furniture to a few good pieces,', 'and neither side takes over.'), next: next([9, 3, 3, 1], 'ext') } },
      ext: { main: 'a', cells: {
        a: at([0, 5, 0, 3], ['lights', .5, .35]), b: at([5, 7, 0, 2], cam('three', [[.45, .45, 1, 2100], [.25, .55, 1.6, 1700]])), s: say([5, 7, 2, 1], ...line('ext')),
        f1: fact([0, 5, 3, 1], 'I chose the color for gray days,', 'when the old house used to disappear.'), f2: fact([5, 4, 3, 1], 'The patio and the stairs are lit now,', 'with string lights overhead.'), next: next([9, 3, 3, 1], 'kit') } },
      kit: { main: 'a', cells: {
        a: at([0, 12, 0, 2], cam('kit', [[.6, .5, 1, 2000], [.86, .35, 1.5, 1600]])), b: at([7, 5, 2, 1], ['main', .8, .55, 1.15]), s: say([0, 7, 2, 1], 'The kitchen', 'Take away the timber post', 'and this could be anyone’s white kitchen.'),
        f1: fact([0, 4, 3, 1], 'The pine floor runs in', 'from the main room.'), f2: fact([4, 4, 3, 1], 'White cabinets and subway tile keep it bright', 'under all those evergreens.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { house: ['#2F4034'], trees: ['#C9D3C6', '#1E2A22', '#4E6B55'], frame: ['#764226'], mix: ['#C98A55', '#26150A', '#764226'], ext: ['#4A443F'], kit: ['#F1EEE8', '#25221F', '#A4622F'] },
    keys: { trees: ['Interiors', 'Interior Design'], frame: ['Interior Design'], mix: ['Furniture Curation', 'Fixture Sourcing'], ext: ['Exterior Direction'], kit: ['Finish Selection'] },
    of: [[/exterior|siding|patio|stairs/, 'ext'], [/tree|door|glass/, 'trees'], [/a-frame|ceiling|skylight|beam/, 'frame'], [/furniture|fixture|mid-century|cabin|pine/, 'mix'], [/kitchen|finish|square feet/, 'kit']],
  };
});

/* Floor & Decor. The point: one set of materials, picked together, made three rooms that don't look alike. */
KX.study('floor-and-decor', ({ cam, ph, sw, flip, wall, tall }) => {
  const mats = (o) => sw([{ p: ['shiplap', .3, .8, 2], n: 'Marble', fg: '#25221F' }, { p: ['brick', .22, .82, 4], n: 'White oak' }, { p: ['run', .55, .3, 1.8], n: 'Classic tile', fg: '#25221F' }], { big: 3, ...o });
  return {
    name: 'Floor & Decor', sub: 'Interior design, Designer of the Quarter', black: '#23272C', dot: '#D9A766', front: 'e', wipe: ['left', 'right'],
    names: { board: 'One moodboard', south: 'Urban southwest', farm: 'Modern farmhouse', glam: 'Quiet glam' },
    open: { word: 'Floor', pic: ph('brick', .5, .5, 1, { flat: 1 }), bg: '#D4DBE5', wc: '#F4F0E8', ink: 'w', shade: .55 },
    story: [
      ['os', 'Floor & Decor', 'Floor & Decor named my studio Designer of the Quarter', 'for three bathrooms in marble, white oak and tile.', ''],
      ['board', 'One palette', 'I chose all the materials on one moodboard', 'before any room was drawn.', ['shiplap', .3, .8]],
      ['south', 'Urban southwest', 'The urban southwest bath puts a matte black tub', 'between brick and warm oak.', ['brick', .42, .6]],
      ['farm', 'Modern farmhouse', 'The modern farmhouse bath is patterned tile and shiplap,', 'with brass on the cabinets.', ['powder', .5, .3]],
      ['glam', 'Quiet glam', 'Quiet glam runs veined marble floor to ceiling,', 'over a star tile floor.', ['glam', .5, .2]],
    ],
    copy: [['', 'I had three bathrooms to design at once,', 'an urban southwest, a modern farmhouse and a quiet glam.'], ['board', 'I picked the marble, the oak, the tile and the brass together,', 'before any drawings.'], ['farm', 'Each bathroom pulls from that palette', 'and takes it somewhere different.'], ['glam', 'Floor & Decor named the studio Designer of the Quarter', 'for the three of them.']],
    notes: [['I coordinated all three through the build,', 'hardware included.'], ['With the materials settled,', 'nobody was choosing tile halfway through construction.']],
    scenes: { board: cam('shiplap', [[.5, .5, 1.02, 1900], [.35, .85, 1.7]], { ink: 'k' }), south: cam('brick', [[.42, .6, 1.5, 1900], [.12, .6, 1.4]], { ink: 'w', sh: .5 }), farm: cam('powder', [[.5, .1, 1, 1900], [.5, .7, 1]], { ink: 'none' }), glam: cam('glam', [[.5, .1, 1, 1900], [.5, .6, 1]], { ink: 'w', sh: .5 }) },
    face: { os: flip([['brick', .42, .6, 1.4, { t: 'Urban southwest', w: 1 }], ['powder', .45, .5, 1, { t: 'Modern farmhouse', w: 1 }], ['glam', .5, .25, 1, { t: 'Quiet glam', w: 1 }]], { ms: 2000, dir: ['up', 'left'] }), board: mats({ ax: 'y' }), south: ph('brick', .85, .4, 1.35, { t: ['Marble tile', 'Beside the brick'], w: 1 }), farm: cam('powder', [[.5, .95, 1.1, 1600], [.4, .1, 1.1, 1600]], { t: ['Patterned floor', 'Brass on the vanity'], w: 1 }), glam: ph('run', .35, .3, 1.1, { t: ['Veined marble', 'In the shower'], w: 1 }) },
    tiles: { board: ['shiplap', .35, .85, 1.6], south: ['brick', .42, .6, 1.6], farm: ['powder', .4, .4, 1.1], glam: ['glam', .5, .18, 1.3] }, quiet: false,
    pages: ({ at, say, fact, next, end, line, full }) => ({
      board: { main: 'd', cells: {
        a: at([0, 3, 2, 1], ['shiplap', .2, .82, 2.6, { l: 'Marble' }]), b: at([3, 3, 2, 1], ['brick', .22, .84, 4, { t: 'White oak', w: 1 }]), c: at([6, 2, 2, 1], ['powder', .45, .99, 2.4, { t: 'Classic tile', pl: 1 }]), d: at([0, 7, 0, 2], ['niche', .5, .75, 1]), s: at([7, 5, 0, 2], { bg: '#2B2F35', fg: '#EFEAE2', html: say([0, 0, 0, 0], ...line('board')).html }), e: at([8, 2, 2, 1], ['powder', .35, .35, 2, { t: 'Brass', w: 1 }]), g: at([10, 2, 2, 1], ['glam', .5, .82, 1.6, { t: 'Star tile', w: 1 }]),
        f1: fact([0, 5, 3, 1], 'A matte black tub between brick and warm oak', 'looked risky until we saw them together.'), f2: fact([5, 4, 3, 1], 'Marble beside brick', 'makes a different room from marble beside shiplap.'), next: next([9, 3, 3, 1], 'south') } },
      south: full('brick', 'The urban southwest bath: a matte black tub against exposed brick, white oak cabinets and marble tile', [[.42, .5, 2700]], 'farm'),
      farm: { main: 'a', cells: {
        a: at([0, 5, 0, 3], cam('powder', [[.4, .5, 1, 2000], [.4, .95, 1.5, 1500]])), b: at([5, 7, 0, 2], cam('shiplap', [[.5, .5, 1, 2000], [.5, .85, 1.5, 1600]])), s: say([5, 7, 2, 1], ...line('farm')),
        f1: fact([0, 5, 3, 1], 'The patterned floor is busy on purpose,', 'with plain shiplap to calm it.'), f2: fact([5, 4, 3, 1], 'The brass turns up again', 'in the glam bath.'), next: next([9, 3, 3, 1], 'glam') } },
      glam: { main: 'a', cells: {
        a: at([0, 8, 0, 3], cam('glam', [[.5, .35, 1, 2200], [.5, .12, 1.5, 1600], [.5, .8, 1.3, 1600]])), b: at([8, 4, 2, 1], ['run', .4, .1, 1.2]), s: say([8, 4, 0, 2], 'Quiet glam', 'The Designer of the Quarter feature came with a video interview,', 'and all three rooms ran in the summer catalog.', ['#C9A46A', '#231808']),
        f1: fact([0, 4, 3, 1], 'A brass pendant shaped like a sea urchin', 'breaks up the vaulted ceiling.'), f2: fact([4, 4, 3, 1], 'All three baths use this marble,', 'and this one uses the most of it.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { board: ['#2B2F35'], south: ['#8C4A32'], farm: ['#D4DBE5', '#1F242A', '#56677A'], glam: ['#C9A46A', '#231808', '#8A682F'] },
    keys: { board: ['Material Selection', 'Finish Coordination'], south: ['Interiors'], farm: ['Interior Design'], glam: ['Interior Design'] },
    of: [[/material|moodboard|finish|marble/, 'board'], [/brick|southwest|tub/, 'south'], [/farmhouse|shiplap/, 'farm'], [/glam|urchin|star/, 'glam']],
  };
});
