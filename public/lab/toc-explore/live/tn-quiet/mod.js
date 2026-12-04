/* TN-QUIET: once mod.css is in, the page is asked to fit and pack itself
   again (XREF.fit(true)), so the masonry is measured with the tune's type
   and not the live page's, and the wires are redrawn. Nothing else. */
(() => {
  const cssIn = () => [...document.styleSheets].some((s) => s.href && /\/tn-quiet\/mod\.css/.test(s.href));
  const go = () => { if (!window.XREF) return; if (XREF.fit) { XREF.fit(true); XREF.fit(true); } if (XREF.rewire) XREF.rewire(); };
  if (cssIn()) go(); else { const l = document.querySelector('link[href*="/tn-quiet/mod.css"]'); if (l) l.addEventListener("load", go, { once: true }); else setTimeout(go, 300); }
})();
