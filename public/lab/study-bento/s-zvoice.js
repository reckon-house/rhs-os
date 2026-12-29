/* Ivy Park's Combo copy (his pick, 25 Dec 2026). The other thirty studies' words are in s-zcombo-data.js; the pattern and the shared parts are in
   s-zcombo.js, which loads first. This file writes Ivy Park's words onto its board (ivy.js) and turns Combo on for every study.
   names = lines renamed (his "i dont want to say 'page' in one place and 'experience' in others", 26 Dec 2026), front = the lines on the first view, os = the story page [sentence, grey, circle, the page it opens], notes = its small card, spec = the tech spec page (s-zcombo.js),
   pages = {s: [label, sentences], f: the card at the foot, cut: cards taken out, put: where the pictures go once they are}. */
(function () {
  const B = window.SB && window.SB.BOARDS['ivy-park']; if (!B || !window.ZC) return;
  const IS = 'in\u2060-\u2060store', IH = 'in\u2060-\u2060house', { big, small, mix, spec, tease } = window.ZC;
  /* pictures only: the words come out of the middle of the page and the pictures take their room */
  const PIC = { page: { cut: ['say'], put: { ph: [8, 4, 0, 3] } }, grid: { cut: ['say'], put: { ph: [8, 4, 0, 3] } }, hex: { cut: ['say'], put: { og: [0, 6, 2, 1], ui: [6, 6, 2, 1] } }, type: { cut: ['say'] } };
  const v = { names: { page: 'The launch experience', crop: 'Creative direction' },
      front: { os: 'The launch introduced Ivy Park, Beyoncé’s first activewear line, to customers across the US.', page: 'A national launch on Beyoncé’s scale had to feel big on every device.', hex: 'A hexagon taken from the garments became the defining shape of the launch.', grid: 'Nobody had seen Ivy Park before. Repeating one grid and one hexagon gave customers something to recognize.', crop: 'Cropping in close brings customers face to face with the women wearing Ivy Park.', launch: '95% of the product sold out within days.' },
      os: { mix: [
        ['In 2016 Beyoncé launched Ivy Park, her first activewear line, with Nordstrom as the exclusive US partner.'],
        [`I led creative direction at Nordstrom with an ${IH} team.`],
        ['The brief arrived under NDA with photography, a name and six weeks to launch.', 1],
        ['There was no definitive brand guide, which left us room to help shape the look.', 0, 0, 'crop'],
        ['We talked with the Ivy Park team every day and designed it all, from the online launch experience to the signs in stores.', 0, 1, 'page'],
        ['Within days, 95% of the product had sold out, and Beyoncé sent the team a personal thank-you video.', 1, 2, 'camp']] },
      notes: [['Nordstrom, 2016', 'Creative direction and design']],
      spec: { to: 'camp', card: 'Custom components, CSS motion, Nordstrom CMS', foot: ['Custom components', 'Nordstrom used them for two more years'],
        path: [['The photographs', 'Supplied with the brief'], ['The hexagon', 'Turns slowly as you scroll'], ['The type', 'Scales with the screen'], ['The video', 'Plays as you scroll'], ['Shop the look', 'Inside the launch experience']],
        rows: [['Movement', 'Parallax'], ['Rotation', 'One CSS transform'], ['Sizes', '12 to 200 pixels'], ['Width', 'Edge to edge'], ['Published in', 'Nordstrom CMS'], ['Front end', 'HTML, CSS and JavaScript']] },
      pages: {
        page: { ...PIC.page, f: ['The launch experience is a brand story and a shoppable lookbook, so customers could go from inspiration to purchase in one place.'] },
        grid: { s: ['The grid', [['A tight grid keeps the launch consistent, whichever channel a customer came from.']]], f: [['Studio photos', 'Cropped again for each channel']] },
        hex: { ...PIC.hex, f: ['The hexagon came from the garments, so the brand element leads back to the product.'] },
        crop: { s: ['Creative direction', [['The design, copy and motion treat activewear like luxury fashion.']]], f: [['Presented to', 'Beyoncé’s creative team']] },
        type: { ...PIC.type, f: ['Large headlines give the launch the same confidence as the brand.'] },
        studio: { s: ['The station', [['One photograph and one line carry the brand into the station.']]], f: [['Headline', '“Confidence is Strength”']] },
        rain: { s: ['The rain', [['We wrote the copy alongside the design, so the words and photography feel like one piece.']]], f: [['The headlines', 'Empowerment is the foundation of Ivy Park, so every headline is there to make women feel strong']] },
        camp: { cut: ['fr'], put: { say: [0, 12, 2, 1] }, s: ['The campaign', [['The launch experience set the look for everything, from the emails to the store signs.']]], f: [['Revisions', 'Turned around overnight']] } } };
  const st = document.createElement('style'); st.textContent = '.sb .sb-say .sb-tx { text-wrap: balance; } .sb .iv-pt b { right: 10px; white-space: normal; }'; document.head.appendChild(st);
  /* the opening size is the one the page has in every study; a longer text comes down until it fits */
  const size = (e, w, h) => { const t = e.querySelector('.sb-tx'); let z = 25 * (parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1); t.style.fontSize = z + 'px'; while (z > 13 && t.offsetHeight > h - 70) { z -= .25; t.style.fontSize = z + 'px'; } };
  B.STORY.flow = true;
  B.STORY.forEach((x) => { const t = v.front[x[0]]; if (t) { x[2] = t; x[3] = ''; } if (v.names[x[0]]) x[1] = v.names[x[0]]; });
  Object.assign(B.NAMES, v.names);
  ['os', ...Object.keys(v.pages)].forEach((id) => { const b = B.open[id], c = Object.fromEntries(Object.entries(b.cells).map(([k, x]) => [k, { ...x }])), end = c.next.c[0]; B.open[id] = { ...b, cells: c };
    const foot = (a, f) => { a.html = () => small(f); a.c = [0, end, 3, 1]; };
    if (id === 'os') { c.blk.html = () => '<h4>Ivy Park by Beyoncé</h4>' + mix(v.os.mix, b.cells.blk.html()); c.blk.size = size; foot(c.did, v.notes[0]); c.did.c = [0, 4, 3, 1]; c.tech = tease(v.spec, [4, end - 4, 3, 1]); delete c.built; return; }
    const p = v.pages[id]; Object.entries(p.put || {}).forEach(([k, at]) => { c[k].c = at; }); if (p.s) c.say.html = () => big(p.s);
    foot(c.f1, p.f[0]); delete c.f2; (p.cut || []).forEach((k) => { if (k[0] !== 'f' || k === 'fr') delete c[k]; }); });
  spec(B, v.spec, 'ivy-park');
  window.ZC.set(true);
})();
