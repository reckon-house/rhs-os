/* The study loader on the bento page (3 Dec 2026). He first asked "i'm also not sure the graphic loader fits the site
   anymore", then, after a grey reel card was tried, "let's go back to the black transition we had and just change the
   loader running across ... it was more just the line graph is all i meant". So the black curtain stays
   (density/curtain.js), and only the ruler of section names is swapped for the curtain's own "pictures" loader: a strip
   of the study's pictures that turn from grey to colour as the line runs under them. The pictures are the nicer ones
   only (rooms, mockups, editorial, print), the same taste as the opened cards' reels; a study with fewer than three
   keeps the ruler. ?load=ruler keeps the ruler everywhere. */
(function () {
  if (new URLSearchParams(location.search).get('load') === 'ruler') return;
  const GOOD = /mockup|lifestyle|laptop|phone|tablet|editorial|campaign|shoot|print|poster|window|display|storefront|billboard|kitchen|bath|living|bedroom|sitting|entry|foyer|interior|room|model|woman|portrait|store|album|cover|sleeve|hero|zine|packag|signage|landscape|chalet|house|home/i;
  const BAD = /-ui-|\bui\b|interface|screen|dashboard|form\b|login|registration|chat|consent|white|stats|config|report|overview|detail|card\b|wireframe|diagram|chart/i;
  const DEVICE = /mockup|lifestyle|laptop|tablet|resting|in-hand|held/i;
  const nice = (u) => { const t = String(u).split('/').pop(); return GOOD.test(t) && (!BAD.test(t) || DEVICE.test(t)); };
  const hook = () => {
    const C = window.Curtain; if (!C || !C.cover || !C.setMode) return false;
    if (C._bento) return true;
    C._bento = true;
    const cover = C.cover;
    C.cover = function (title, sub, meta) {
      const pics = ((meta && meta.pics) || []).filter(nice);
      C.setMode(pics.length >= 3 ? 'pictures' : 'contentsall');
      return cover.call(this, title, sub, Object.assign({}, meta, { pics: pics.length >= 3 ? pics : (meta && meta.pics) || [] }));
    };
    return true;
  };
  if (!hook()) { let n = 0; const t = setInterval(() => { if (hook() || ++n > 50) clearInterval(t); }, 100); }
})();
