/* The Combo copy (his pick, 25 Dec 2026, and "the format is good and i think we move forward with it!"). The words are in
   s-zcombo-data.js, which loads first; s-zvoice.js holds Ivy Park's and turns it on. The pattern:
   - the story page is one block of plain sentences, about 110 words. The color changes between whole sentences, never inside one: black is what a
     skimmer reads, grey the rest. The circles are the ones the current page has. One card under it says what the job was.
   - then the pages take turns: a picture page has one caption and nothing else, a copy page two sentences and one fact. Photos never shrink for copy.
   - the job's own noun, the fact, stop. Nothing said on the story page is said again on a page.
   front = the lines on the first view (a second, grey sentence is allowed), label = a line's new name where the old one clashed, os = the story [sentence, grey, circle, the page it opens], note = its card,
   pages = {s: [label, two sentences], f: [label, fact] or a caption, in: the card the sentences go in when it isn't s, at: its place, cut: cards out, put: where the others go,
   face: {card: [the line whose small card on the front goes there, its place]}, pic: {card: [picture, its place, middle x, middle y, share of its width]}, words: {card: [[a caption as it was, as it is]]}}. */
(function () {
  if (!window.SB) return;
  const say = (t) => (Array.isArray(t) ? t.map(([a, g]) => (g ? `<em>${a}</em>` : a)).join(' ') : t), two = (x) => (Array.isArray(x) ? x : ['', x]);
  const big = (x) => { const [h, t] = two(x); return `<h4>${h}</h4><div class="sb-ld" data-max="25">${say(t)}</div>`; };
  const small = (x) => { const [h, t] = two(x); return `${h ? `<h4 style="color:var(--g)">${h}</h4>` : ''}<div class="sb-ld sb-run" data-max="15" data-foot="14">${t}</div>`; };
  /* was = the current story page, for its circles; a sentence with a page of its own opens it */
  const mix = (S, was) => { const C = was.match(/<i class="sb-chip">.*?<\/i>/g) || []; return `<div class="sb-tx">${S.map(([t, g, p, to]) => { const [a, ...z] = t.split(' '), x = C[p] ? `<span class="sb-nb">${C[p]}${a}</span> ${z.join(' ')}` : t; return `<span class="sb-se"${to ? ` data-go="${to}"` : ''}>${g ? `<em>${x}</em>` : x}</span>`; }).join(' ')}</div>`; };
  const fit = (e, w, h) => { const t = e.querySelector('.sb-tx'); let z = 25 * (parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1); t.style.fontSize = z + 'px'; while (z > 13 && t.offsetHeight > h - 70) { z -= .25; t.style.fontSize = z + 'px'; } };
  /* ── the tech specs, on the technical studies only (his "we miss the 'tech specs' that, right now in the industry, are things i can show off",
     25 Dec 2026): a page before the last one.
     A dot board, the steps wired to it and the parts each step uses (s-zspec.js draws it and holds which step uses what). The story page
     has a card that opens it. spec = {to: the page after it, card: the short version, path: [[step, what it does]], rows: [[part, what it is]]}. */
  const NEXT = (go, name, o) => ({ ...o, go, html: () => o.html().replace(/(<div class="sb-nm">).*?(<\/div>)/, `$1${name}$2`) });
  const tease = (S, c) => ({ c, cls: 'sb-go zs-t', go: 'spec', html: () => small(['Tech specs', S.card]) });
  const spec = (B, S, k) => { const i = B.order.indexOf(S.to), from = B.order[i - 1], F = B.open[from], n0 = F.cells.next; B.order.splice(i, 0, 'spec'); B.NAMES.spec = 'Tech specs';
    B.open[from] = { ...F, cells: { ...F.cells, next: NEXT('spec', 'Tech specs', n0) } };
    B.open.spec = { main: 'rows', cells: {
      rows: { c: [0, 12, 0, 3], cls: 'zs-x', spec: S, html: () => '<div class="zs-h"></div>',
        size(e, w, h) { const px = parseFloat(getComputedStyle(e).getPropertyValue('--ty-px')) || 1; if (e._spec) e._spec.stop(); e._spec = window.SPEC.mount(e.querySelector('.zs-h'), k, S, { w, h, px }); if (e._up) e._spec.play(true); },
        run(e) { const go = (on) => { e._up = on; if (e._spec) e._spec.play(on); }; return { on() { go(true); }, off() { go(false); } }; } },
      f1: { c: [0, 9, 3, 1], html: () => small(S.foot || ['Designed and built by', 'Jeremy Prasatik']) }, next: { ...NEXT(S.to, B.NAMES[S.to], n0), c: [9, 3, 3, 1] } } }; };
  const D = window.ZCD || {};
  /* what each study says now, kept so it can come back */
  const was = {}, name = (html) => (/<h4>(.*?)<\/h4>/.exec(html) || ['', ''])[1];
  const set = (on) => Object.entries(D).forEach(([k, d]) => { const B = window.SB.BOARDS[k]; if (!B) return; const w = was[k] || (was[k] = { open: { ...B.open }, lines: B.STORY.map((x) => [...x]), names: { ...B.NAMES }, flow: B.STORY.flow, order: [...B.order] });
    B.STORY.flow = on ? true : w.flow; Object.assign(B.NAMES, w.names, on ? d.label : null); B.STORY.forEach((x, i) => { x.splice(0, x.length, ...w.lines[i]); if (on && (d.front || {})[x[0]]) { [x[2], x[3] = ''] = [].concat(d.front[x[0]]); } if (on && (d.label || {})[x[0]]) x[1] = d.label[x[0]]; });
    ['os', ...Object.keys(d.pages)].forEach((id) => { const b = w.open[id]; if (!on) { B.open[id] = b; return; } const c = Object.fromEntries(Object.entries(b.cells).map(([q, x]) => [q, Object.assign({}, x)])), end = c.next.c[0], html0 = id === 'os' && b.cells.blk.html(); B.open[id] = { ...b, cells: c };
      if (id === 'os') { c.blk.html = () => `<h4>${name(html0)}</h4>${mix(d.os, html0)}`; c.blk.size = fit; c.did = { ...c.did, c: [0, d.spec ? 4 : end, 3, 1], html: () => small(d.note) }; delete c.built; if (d.spec) c.tech = tease(d.spec, [4, end - 4, 3, 1]); return; }
      const p = d.pages[id], q0 = p.in || 's'; Object.keys(c).forEach((q) => { if (/^f\d$/.test(q) && q !== 'f1' && q !== q0) delete c[q]; }); if (p.s) c[q0] = { c: p.at || c[q0].c, html: () => big(p.s) }; (p.cut || []).forEach((q) => delete c[q]); Object.entries(p.put || {}).forEach(([q, at]) => { c[q].c = at; });
      Object.entries(p.words || {}).forEach(([q, l]) => { const h = c[q].html; c[q].html = (...a) => l.reduce((t, [x, y]) => t.replace(x, y), h(...a)); });
      Object.entries(p.face || {}).forEach(([q, [l, at]]) => { c[q] = { ...B.FACE[l], c: at }; });
      Object.entries(p.pic || {}).forEach(([q, [n, at, x, y, k]]) => { c[q] = { c: at, html: () => `<div class="sb-sh"><img src="${KXU(n)}" alt="" style="position:absolute;max-width:none;width:${100 / k}%;height:auto;left:50%;top:50%;transform:translate(${-x * 100}%,${-y * 100}%)"></div>` }; });
      c.f1 = { c: [0, end, 3, 1], html: () => small(p.f) }; });
    B.order.splice(0, B.order.length, ...w.order); delete B.open.spec; if (on && d.spec) spec(B, d.spec, k); });
  window.ZC = { set, big, small, mix, spec, tease, has: (k) => !!D[k] };
})();
