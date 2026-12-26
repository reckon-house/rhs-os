/* Ivy Park's Combo copy (his pick, 25 Dec 2026). The other thirty studies' words are in s-zcombo-data.js; the pattern and the shared parts are in
   s-zcombo.js, which loads first. This file writes Ivy Park's words onto its board (ivy.js) and turns Combo on for every study.
   front = the lines on the first view, os = the story page [sentence, grey, circle, the page it opens], notes = its small card,
   pages = {s: [label, sentences], f: the card at the foot, cut: cards taken out, put: where the pictures go once they are}. */
(function () {
  const B = window.SB && window.SB.BOARDS['ivy-park']; if (!B || !window.ZC) return;
  const IS = 'in\u2060-\u2060store', IH = 'in\u2060-\u2060house', { big, small, mix } = window.ZC;
  /* pictures only: the words come out of the middle of the page and the pictures take their room */
  const PIC = { page: { cut: ['say'], put: { ph: [8, 4, 0, 3] } }, grid: { cut: ['say'], put: { ph: [8, 4, 0, 3] } }, hex: { cut: ['say'], put: { og: [0, 6, 2, 1], ui: [6, 6, 2, 1] } }, crop: { cut: ['say'], put: { sh: [0, 12, 2, 1] } }, type: { cut: ['say'], put: { p1: [0, 12, 2, 1] } }, camp: { cut: ['say', 'fr'], put: { cg: [0, 8, 0, 3] } } };
  const v = { front: { os: 'I led the creative for the US launch of Ivy Park, Beyoncé’s first activewear line.', page: 'Video plays as you scroll.', grid: 'Every row of the page has its own layout.', crop: 'We cropped the photos ourselves.', launch: '95% of the product sold out within days.' },
      os: { mix: [
        ['Nordstrom was the only place in the US to buy Ivy Park.'],
        ['The brief came in under NDA with photography, a name and six weeks to launch. There was no brand guide.', 1],
        ['The type, layout, copy and motion were up to us.', 0, 0, 'crop'],
        [`We designed the launch page first and adapted the emails, social posts and ${IS} signs from it.`, 0, undefined, 'page'],
        ['We put a hexagon behind the athletes so the page wasn’t all rectangles.', 1, undefined, 'hex'],
        ['Nordstrom’s CMS couldn’t do scroll video or animated outlines, so we built those too. Other launches used them for the next two years.', 0, 1, 'page'],
        ['Beyoncé sent the team a video to say thank you.', 0, 2, 'camp']] },
      notes: [['Nordstrom, 2016', 'Creative direction and design']],
      pages: {
        page: { ...PIC.page, f: ['The launch page on desktop and on a phone'] },
        grid: { put: { ph: [8, 4, 0, 1], say: [8, 4, 1, 2] }, s: ['The grid', [['The spacing stays the same all the way down.'], ['The emails and the signs follow the same grid.', 1]]], f: [['Photos', 'Cropped again for each channel']] },
        hex: { ...PIC.hex, f: ['The hexagon outline and the product picker'] },
        crop: { s: ['Art direction', [['We set full figures next to tight crops.'], ['The portraits got space around them.', 1]]], f: [['Presented to', 'Beyoncé’s creative team']] },
        type: { ...PIC.type, f: ['Headline lettering'] },
        camp: { cut: ['fr'], put: { cg: [0, 6, 0, 3], sg: [6, 6, 0, 2], say: [6, 6, 2, 1] }, s: ['The team', [[`One ${IH} team made the page, the emails and the signs.`], ['We had a call with Ivy Park every day.', 1]]], f: [['Revisions', 'Turned around overnight']] } } };
  const st = document.createElement('style'); st.textContent = '.sb .sb-say .sb-tx { text-wrap: balance; }'; document.head.appendChild(st);
  /* the opening size is the one the page has in every study; a longer text comes down until it fits */
  const size = (e, w, h) => { const t = e.querySelector('.sb-tx'); let z = 25 * (parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1); t.style.fontSize = z + 'px'; while (z > 13 && t.offsetHeight > h - 70) { z -= .25; t.style.fontSize = z + 'px'; } };
  B.STORY.flow = true;
  B.STORY.forEach((x) => { const t = v.front[x[0]]; if (t) { x[2] = t; x[3] = ''; } });
  ['os', ...Object.keys(v.pages)].forEach((id) => { const b = B.open[id], c = Object.fromEntries(Object.entries(b.cells).map(([k, x]) => [k, { ...x }])), end = c.next.c[0]; B.open[id] = { ...b, cells: c };
    const foot = (a, f) => { a.html = () => small(f); a.c = [0, end, 3, 1]; };
    if (id === 'os') { c.blk.html = () => '<h4>Ivy Park by Beyoncé</h4>' + mix(v.os.mix, b.cells.blk.html()); c.blk.size = size; foot(c.did, v.notes[0]); delete c.built; return; }
    const p = v.pages[id]; Object.entries(p.put || {}).forEach(([k, at]) => { c[k].c = at; }); if (p.s) c.say.html = () => big(p.s);
    foot(c.f1, p.f[0]); delete c.f2; (p.cut || []).forEach((k) => { if (k[0] !== 'f' || k === 'fr') delete c[k]; }); });
  window.ZC.set(true);
})();
