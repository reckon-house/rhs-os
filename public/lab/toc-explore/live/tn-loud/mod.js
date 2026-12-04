/* TN-LOUD: once mod.css is in, the page is asked to fit and pack itself
   again (XREF.fit(true)), so the lead names' fitted size and the masonry
   are measured with the tune's type and not the live page's; then the six
   words are fitted to their column as fitE does it, with the cap at 34px
   where crossref2.js stops at 26 (the page's own --fl keeps its value;
   mod.css reads --tn-fl). Re-fitted when the desk resizes. */
(() => {
  const HTML = document.documentElement, IDX = document.getElementById("idx"); if (!IDX) return;
  const CAP = 34;
  const fitWords = () => {
    const ls = [...IDX.querySelectorAll(".e.el")]; if (!ls.length) return;
    ls.forEach((a) => a.style.setProperty("--tn-fl", "100px"));
    const room = ls[0].clientWidth * 0.97;
    const fl = Math.min(...ls.map((a) => {
      const c = a.querySelector(".nr .cnt"), cw = c ? c.offsetWidth + (parseFloat(getComputedStyle(c).marginLeft) || 0) : 0;
      return ((room - cw) / a.querySelector(".t").offsetWidth) * 100;
    }));
    ls.forEach((a) => a.style.removeProperty("--tn-fl"));
    const v = Math.floor(Math.min(CAP, fl) * 4) / 4 + "px";
    if (HTML.style.getPropertyValue("--tn-fl") !== v) { HTML.style.setProperty("--tn-fl", v); if (window.XREF && XREF.rewire) XREF.rewire(); }
  };
  const cssIn = () => [...document.styleSheets].some((s) => s.href && /\/tn-loud\/mod\.css/.test(s.href));
  const go = () => { /* twice: fit() packs before it sizes the lead names, so the first pass packs on the live page's sizes and the second on the tune's */
    if (window.XREF && XREF.fit) { XREF.fit(true); XREF.fit(true); } fitWords(); if (window.XREF && XREF.rewire) XREF.rewire(); };
  if (cssIn()) go(); else { const l = document.querySelector('link[href*="/tn-loud/mod.css"]'); if (l) l.addEventListener("load", go, { once: true }); else setTimeout(go, 300); }
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(fitWords, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWords);
})();
