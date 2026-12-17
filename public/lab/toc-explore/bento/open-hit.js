/* The opened Figures card's four lead columns answer hover, click and tap as a whole (17 Dec 2026, his "on hover only
   the little headlines work - the dotted text and subcopy should be click/tap/hover too"). Only the little headline
   (.td-fv) is an entry; the dot board and the sentence under it were dead. The homepage finds an entry from any event
   with closest('.e') and reads its data-i, so the column takes the headline's class "e" and data-i: a hover or click
   anywhere in it is the headline's. The column gets no data-key, so live-bridge.js never tags it or makes it a wire's
   anchor; the wires and the lit state stay on the headline. LAB ONLY: loaded by /lab/density/crossref2-word.html. */
(function () {
  const go = () => {
    const bx = document.getElementById('bx'); if (!bx) return;
    /* and the Figures rows' thumbnail and name (his "the thumbnails and title arent click/hover like the stats here
       either"): each row belongs to a project (open-lists.js OWNER, its picture carries data-study), so both become
       that project's entry, like a project on the Work card (data-key study/<slug>): hover wires it, click opens it.
       Tagged here as live-bridge.js would (class e bxe, data-i), since setting an attribute doesn't wake its tagger */
    const X = window.XREF, KI = new Map(X ? X.ENTRIES.map((o, i) => [o.key, i]) : []);
    const wire = () => {
      bx.querySelectorAll('.td-fb').forEach((fb) => {
        const v = fb.querySelector('.td-fv[data-i]'); if (!v || fb.dataset.i === v.dataset.i) return;
        fb.classList.add('e', 'fb-hit'); fb.dataset.i = v.dataset.i;
      });
      bx.querySelectorAll('.ol-fr').forEach((r) => {
        const pic = r.querySelector('.ol-fp[data-study]'), k = pic && 'study/' + pic.dataset.study, i = k && KI.get(k);
        if (i == null) return;
        [pic, r.querySelector('.ol-fn')].forEach((el) => { if (!el || el.dataset.key) return;
          el.dataset.key = k; el.dataset.i = i; el.classList.add('e', 'bxe', 'fb-hit'); });
      });
    };
    wire();
    let q = 0;
    new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; wire(); }); })
      .observe(bx, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-i'] });
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', go); else go();
})();
