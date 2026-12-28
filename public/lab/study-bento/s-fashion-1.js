/* Neiman Marcus InSite. The point: a store's website that told stories like a magazine. Type as big as the photographs, colour where a
   location would have been, and one grid under the lot. */
KX.study('neiman-marcus', ({ ph, on, flip, dom, loop, still }) => {
  /* the stories' colours, stepped from pale to full a chip at a time. each story has its own blocks, the way its page was laid out:
     (x, y in shares of the card) gives the colour, or nothing where the paper stays white. the new blocks grow in over the last ones */
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (h, t) => `rgb(${hex(h).map((v) => Math.round(255 + (v - 255) * t)).join()})`;
  const ST = { rain: (x) => (x < .34 ? '#12A9E6' : x < .58 ? '#F2C21A' : x < .8 ? '#F0178A' : '#3E8E8A'), hot: (x) => (x < .62 ? '#F0178A' : '#FFE12E'), yellow: (x, y) => (x + y > .72 ? '#EBD10C' : ''), coral: (x) => (x < .62 ? '#F5352B' : '#FFE12E'), orange: (x, y) => (x + y < 1.12 ? '#F2443A' : '') };
  const chips = (names, o) => dom('<div class="kx-chp"><div></div><div></div></div>', { bg: '#fff', ...o,
    size(e, w, h) { const L = [...e.querySelector('.kx-chp').children], c = w / h > 2.2 ? 14 : 8, z = w / c, r = Math.ceil(h / z - .02);
      e._d = (l, k) => { const f = ST[names[k % names.length]]; let t = ''; for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) { const p = f((x + .5) / c, (y + .5) / r); t += `<i style="left:${(x * z).toFixed(1)}px;top:${(y * z).toFixed(1)}px;width:${(z + .6).toFixed(1)}px;height:${(z + .6).toFixed(1)}px;background:${p ? mix(p, Math.min(1, .2 + .8 * ((y + 1) / r) - (x % 3) * .07 + .07)) : '#fff'}" data-w="${x * 26 + y * 40}"></i>`; } l.innerHTML = t; };
      e._d(L[e._n % 2 || 0], e._n || 0); },
    run(e) { const L = [...e.querySelector('.kx-chp').children]; e._n = e._n || 0; return loop(o.ms, (i) => { e._n = i; const n = L[i % 2], was = L[1 - i % 2]; e._d(n, i); n.style.zIndex = 2; was.style.zIndex = 1; if (still()) return; [...n.children].forEach((q) => q.animate([{ transform: 'scale(0)' }, { transform: 'none' }], { duration: 520, delay: +q.dataset.w, easing: 'cubic-bezier(.62,0,.12,1)', fill: 'backwards' })); }); } });
  /* the small card runs one ahead of the large one, on the same beat, so it shows what is next */
  const ahead = (L) => [...L.slice(1), L[0]], whole = (n) => ph(n, .5, .5, 1, { flat: 1 });
  const SP = ['rb', 'helmut', 'theory', 'kelly', 'derek'], CO = ['hot', 'coral', 'orange', 'rain'], TY = ['minim', 'rocker', 'struct', 'social'], WR = ['bdenim', 'bikat', 'sikat', 'sdenim'];
  return {
    name: 'Neiman Marcus', sub: 'Editorial and art direction', black: '#24272C', dot: '#F0178A', front: 'e', wipe: ['left', 'up'],
    names: { names: 'Designer names', lap: 'On the site', color: 'Color for a location', type: 'Type from the concept', wear: 'Ways to wear' }, short: { names: 'Spotlights', color: 'Color stories', type: 'Concepts' }, host: { lap: 'type' },
    open: { word: 'InSite', pic: ph('rainlap', .5, .5, 1, { flat: 1 }), bg: '#5C7FA6', wc: '#FFFFFF', ink: 'w' },
    story: [
      ['os', 'Neiman Marcus', 'InSite was the editorial side of NeimanMarcus.com.', 'I led its design and art direction.', ''],
      ['names', 'Designer names', 'The designer got top billing,', 'set as large as the clothes.', ['rb', .15, .3]],
      ['color', 'Color for a location', 'There was no location budget.', 'We built the settings out of color.', ['hot', .6, .5]],
      ['type', 'Type from the concept', 'The type went into the photographer’s brief,', 'with scale, weight and position already set.', ['rocker', .4, .3]],
      ['wear', 'Ways to wear', 'Each outfit was written as an equation,', 'with the plus signs set oversized.', ['bikat', .72, .5]],
    ],
    copy: [['', 'Neiman Marcus wanted a website that felt like a magazine', 'and sold like a store.'], ['type', 'I led InSite, its editorial hub, where every story was a concept and a headline', 'before it was a photograph.'], ['color', 'Everything was shot in the studio,', 'and color and lettering did the traveling.'], ['wear', 'Three templates carried dozens of stories,', 'and merchandising published from them directly.']],
    notes: [['Sometimes the type broke the grid,', 'and we trusted the shopper to find the price.'], ['In print, a profile would have introduced the designer.', 'Here the lettering did it.']],
    scenes: { names: flip(SP.map((n) => ph(n, .5, .4, 1, { flat: 1 })), { ms: 1500, dir: ['left', 'up'], ink: 'none' }), color: flip(CO.map((n) => ph(n, .5, .4, 1, { flat: 1 })), { ms: 1500, dir: ['up', 'left'], ink: 'none' }), type: flip(TY.map((n) => ph(n, .5, .4, 1, { flat: 1 })), { ms: 1600, dir: ['left', 'up'], ink: 'none' }), wear: flip(WR.map((n) => ph(n, .5, .4, 1, { flat: 1 })), { ms: 1500, dir: ['up', 'left'], ink: 'none' }) },
    face: { os: flip([['flora', .5, .3, 1], ['classic', .5, .75, 1.1], ['yellow', .5, .3, 1], ['social', .55, .3, 1.1]], { ms: 1600, dir: ['up', 'left'] }), names: flip(ahead(SP).map(whole), { ms: 1500, dir: ['left', 'up'] }), color: chips(CO, { ms: 1500 }), type: flip(ahead(TY).map(whole), { ms: 1600, dir: ['left', 'up'] }), wear: flip(ahead(WR).map((n) => on(n, { pad: .03, bg: '#fff', flat: 1 })), { ms: 1500, dir: ['up', 'left'], bg: '#fff' }) },
    tiles: { names: ['rb', .16, .35, 1.8], color: ['hot', .6, .5, 1.6], type: ['rocker', .33, .3, 1.6], wear: ['bikat', .3, .35, 1.4] },
    pages: ({ at, say, fact, next, end, line, full }) => ({
      names: { main: 'a', cells: {
        a: at([0, 12, 0, 2], flip(SP.map((n) => ph(n, .5, .5, 1, { flat: 1 })), { ms: 1900, dir: ['left', 'up'] })), b: at([7, 5, 2, 1], flip(ahead(SP).map(whole), { ms: 1900, dir: ['left', 'up'] })), s: say([0, 7, 2, 1], ...line('names')),
        f1: fact([0, 5, 3, 1], 'Each designer got lettering of their own,', 'locked into the photograph.'), f2: fact([5, 4, 3, 1], 'It gave Derek Lam and Helmut Lang an introduction', 'to a wider luxury customer.'), next: next([9, 3, 3, 1], 'color') } },
      color: { main: 'a', cells: {
        a: at([0, 12, 0, 2], flip(['rain', 'hot', 'yellow', 'coral'].map((n) => ph(n, .5, .4, 1, { flat: 1 })), { ms: 2000, dir: ['left', 'up'] })), b: at([7, 5, 2, 1], chips(['rain', 'hot', 'yellow', 'coral'], { ms: 2000 })), s: say([0, 7, 2, 1], ...line('color')),
        f1: fact([0, 5, 3, 1], 'Every backdrop is a roll of paper', 'in one studio.'), f2: fact([5, 4, 3, 1], 'The backgrounds are pixelated on purpose,', 'for stories that only ever ran on a screen.'), next: next([9, 3, 3, 1], 'lap') } },
      lap: full('rocklap', 'The Rocker, an InSite jewelry story, open on a laptop on a black stool', [[.5, .5, 2600]], 'type'),
      type: { main: 'a', cells: {
        a: at([0, 12, 0, 2], flip(['minim', 'social', 'classic', 'rocker'].map(whole), { ms: 2100, dir: ['left', 'up'] })), s: say([0, 7, 2, 1], ...line('type')), c: at([7, 5, 2, 1], flip(ahead(['minim', 'social', 'classic', 'rocker']).map(whole), { ms: 2100, dir: ['left', 'up'] })),
        f1: fact([0, 5, 3, 1], 'For a quiet story the model stood still', 'on flat gray paper.'), f2: fact([5, 4, 3, 1], 'For a loud one, the pose left room', 'for a letter to cross the shoulder.'), next: next([9, 3, 3, 1], 'wear') } },
      wear: { main: 'a', cells: {
        a: at([0, 12, 0, 2], on('bikat', { pad: 0, bg: '#fff', flat: 1 })), b: at([0, 4, 2, 1], on('bdenim', { pad: .03, bg: '#fff', flat: 1 })), c: at([4, 4, 2, 1], on('sikat', { pad: .03, bg: '#fff', flat: 1 })), d: at([8, 4, 2, 1], on('sdenim', { pad: .03, bg: '#fff', flat: 1 })), s: say([0, 12, 2, 1], 'Ways to wear', 'Each outfit was written as an equation,', 'with the plus signs set oversized.'),
        f1: fact([0, 4, 3, 1], 'Merchandising could drop in new photography', 'and publish without a custom layout.'), f2: fact([4, 4, 3, 1], 'The ways-to-wear template ran dozens of times,', 'with the figure on one side and the type on the other.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { names: ['#D8AE45', '#221A08', '#8E6B1A'], color: ['#F0178A'], lap: ['#3B4650'], type: ['#A3232A'], wear: ['#E9E4DC', '#25221E', '#7E6A55'] },
    keys: { names: ['Editorial Design', 'Typography Design'], color: ['Art Direction'], type: ['Typography Design', 'Art Direction'], wear: ['Ecommerce'] },
    of: [[/color|pixel|pink|rainbow/, 'color'], [/name|designer|spotlight/, 'names'], [/type|typograph|concept|serif/, 'type'], [/wear|equation|grid|template|merchand/, 'wear']],
  };
});

/* Robert Rodriguez. The point: one day, one model, four setups, layered until they were a whole campaign. */
KX.study('robert-rodriguez', ({ ph, flip, pair, dom, loop, num }) => {
  /* the colour fields: coral, orange and pink fading into each other, never the same way twice */
  const BL = [['#FF2B1A', [38, -8], [-34, 20], [10, -34]], ['#FF9331', [18, 34], [36, -22], [-30, 26]], ['#FFB4D0', [-34, 6], [4, 36], [30, 14]], ['#FFE6EC', [-12, -30], [-30, -26], [34, -30]], ['#FF6A47', [4, 2], [20, 4], [-8, 8]]];
  const mesh = (o = {}) => dom(`<div class="kxm">${BL.map(([c]) => `<div style="--c:${c}"></div>`).join('')}</div>`, { bg: '#FF8C6B', fg: '#fff', ...o, size(e) { const D = [...e.querySelector('.kxm').children]; e._m = (k) => D.forEach((d, i) => { const [x, y] = BL[i][1 + ((k + (o.from || 0)) % 3)]; d.style.transform = `translate(${x}%, ${y}%) scale(${i === 4 ? 1.05 : 1.08})`; }); e._m(e._k || 0); }, run: (e) => loop(o.ms || 2100, (i) => { e._k = i; e._m(i); }) });
  return {
    name: 'Robert Rodriguez x Neiman’s', sub: 'Creative direction, design', black: '#2A1512', dot: '#FF9FBE', front: 'a', wipe: ['iris', 'up', 'left'],
    names: { shoot: 'Four portraits', layer: 'The double exposure', color: 'Mall glam', type: 'Archer', store: 'As a poster', run: 'Where it ran' }, short: { layer: 'Layered', run: 'Where it ran' }, host: { store: 'run' },
    open: { word: 'Robert', pic: ph('orange', .5, .3, 1, { flat: 1 }), bg: '#E4572C', wc: '#FFC4D6', ink: 'none', y: 0, top: 40 },
    story: [
      ['os', 'Robert Rodriguez', 'I directed Neiman Marcus’s campaign for Robert Rodriguez,', 'shot in one day with one model.', ''],
      ['layer', 'The double exposure', 'Close-ups sit over wide shots,', 'like film that went through the camera twice.', ['yellow', .65, .3]],
      ['color', 'Mall glam', 'The reference was the ’80s mall portrait,', 'with gradients in coral, orange and pink.', ['logo', .3, .3]],
      ['shoot', 'Four portraits', 'The budget bought one day in the studio,', 'and I planned it as four setups.', ['full', .55, .15]],
      ['type', 'Archer', 'The name is set very thin,', 'with the photograph showing through it.', ['type', .3, .15]],
      ['run', 'Where it ran', 'It ran in email, on social', 'and in Neiman Marcus stores.', ['gallery', .5, .5]],
    ],
    copy: [['', 'Neiman Marcus wanted a full campaign for Robert Rodriguez', 'and had the budget for a single day of shooting.'], ['shoot', 'I put the day into one model and four setups,', 'planned to layer over each other in the layouts.'], ['color', 'The look is a mall portrait studio around 1985,', 'gradients and all.'], ['run', 'We left the studio with the whole campaign', 'and no reason to go back.']],
    notes: [['I wrote the concept, directed the shoot', 'and designed the layouts.'], ['The double exposure was the concept', 'and how we made the budget work.']],
    scenes: { shoot: pair('full', flip([ph('tight', .5, .3, 1, { flat: 1 }), ph('polka', .5, .25, 1, { flat: 1 }), ph('twirl', .4, .3, 1, { flat: 1 })], { ms: 1500, dir: ['left', 'up'] }), { ink: 'none' }), layer: pair('yellow', [['full', .5, .05], ['tight', .55, .22]], { two: 1, ink: 'none' }), color: pair('orange', mesh({ from: 1 }), { ink: 'none' }), type: pair('logo', ['type', .5, .22], { ink: 'none' }), run: pair('shop', 'gallery', { ink: 'none' }) },
    face: { os: flip([ph('full', .5, .1, 1), ph('polka', .5, .15, 1), ph('twirl', .42, .1, 1)], { ms: 1500, dir: ['iris', 'up'] }), shoot: num(4, { bg: '#FFB4D0', fg: '#3A0F16', t: ['Portraits', 'One model, one afternoon'], ms: 900 }), layer: ph('orange', .7, .3, 1.3), color: mesh({ t: 'Coral, orange, pink' }), type: ph('type', .3, .28, 1.2), run: ph('gallery', .5, .5, 1.5) },
    tiles: { layer: ['yellow', .6, .25, 1], color: [mesh({ from: 1 })], shoot: ['full', .5, .12, 1.3], type: ['type', .3, .22, 1.5], run: ['shop', .45, .45, 1.4] },
    pages: ({ at, say, fact, next, end, line, full }) => ({
      layer: { main: 'a', cells: {
        a: at([0, 12, 0, 3], ['yellow', .44, .5, 1]), b: at([6, 3, 2, 1], ['full', .5, .12, 1.5, { t: 'Wide', w: 1 }]), c: at([9, 3, 2, 1], ['tight', .5, .22, 1, { t: 'Tight', w: 1 }]), s: say([0, 6, 2, 1], ...line('layer')),
        f1: fact([0, 5, 3, 1], 'Each pairing gave us a picture', 'we didn’t have time to shoot.'), f2: fact([5, 4, 3, 1], 'The face and the full look', 'share one frame.'), next: next([9, 3, 3, 1], 'color') } },
      color: { main: 'a', cells: {
        a: at([0, 8, 0, 2], ['orange', .5, .4, 1]), b: at([8, 4, 0, 2], mesh()), s: say([0, 12, 2, 1], ...line('color'), ['#FFB4D0', '#3A0F16']),
        f1: fact([0, 5, 3, 1], 'Soft focus, big hair', 'and a fan running just off camera.'), f2: fact([5, 4, 3, 1], 'Neiman Marcus asked for something current', 'with some romance left in it.'), next: next([9, 3, 3, 1], 'shoot') } },
      shoot: { main: 'a', cells: {
        a: at([0, 3, 0, 2], ['full', .5, .5, 1]), b: at([3, 3, 0, 2], ['tight', .55, .3, 1]), c: at([6, 3, 0, 2], ['twirl', .4, .3, 1]), d: at([9, 3, 0, 2], ['polka', .52, .3, 1]), s: say([0, 12, 2, 1], 'Four portraits', 'Each setup was shot to be layered over another,', 'with the layouts already worked out.'),
        f1: fact([0, 5, 3, 1], 'One model, two looks', 'and two backdrops.'), f2: fact([5, 4, 3, 1], 'We shot what the layouts called for', 'and nothing else.'), next: next([9, 3, 3, 1], 'type') } },
      type: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['logo', .5, .5, 1]), b: at([0, 6, 2, 1], ['type', .5, .25, 1]), c: at([6, 6, 2, 1], ['yellow', .5, .45, 1]), s: say([0, 7, 2, 1], ...line('type')),
        f1: fact([0, 5, 3, 1], 'The letters overlap', 'the way the photographs do.'), f2: fact([5, 4, 3, 1], 'The typeface is Archer,', 'with the small copy in a heavier weight.'), next: next([9, 3, 3, 1], 'store') } },
      store: full('gallery', 'The campaign framed as a poster on a gallery wall', [[.5, .5, 2700]], 'run'),
      run: { main: 'a', cells: {
        a: at([0, 12, 0, 2], ['shop', .5, .45, 1]), s: say([0, 7, 2, 1], 'Where it ran', 'Neiman Marcus paid for one day', 'and got a full campaign.'), b: at([7, 5, 2, 1], ['gallery', .5, .5, 1.1]),
        f1: fact([0, 4, 3, 1], 'Nothing had to be reshot.', 'There was no budget for it to be.'), f2: fact([4, 4, 3, 1], 'The day produced enough', 'for an email and a poster in the store.'), next: end([8, 4, 3, 1]) } },
    }),
    hues: { shoot: ['#E4572C'], layer: ['#F2C64B', '#2A1D05', '#A87A0C'], color: ['#FFB4D0', '#3A0F16', '#D6446F'], type: ['#FF6A47', '#2A0D05', '#C9421F'], store: ['#2A1512'], run: ['#E4572C'] },
    keys: { shoot: ['Art Direction'], layer: ['Photo Compositing'], color: ['Art Direction', 'Campaigns'], type: ['Typography Design'], run: ['Campaigns', 'Retail'] },
    of: [[/composit|layer|exposure/, 'layer'], [/typeface|archer|typograph/, 'type'], [/gradient|color|’80s|mall/, 'color'], [/model|setup|studio|day/, 'shoot'], [/store|social|email|window/, 'run']],
  };
});
