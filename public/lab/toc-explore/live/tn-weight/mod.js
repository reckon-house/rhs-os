/* tn-weight: parameters only (mod.css). Once the stylesheet and the fonts are
   in, the index is refitted, so the masonry packing and the cell grid are
   measured on the tune's sizes, not the live ones. */
(() => {
  const link = [...document.querySelectorAll('link[rel="stylesheet"]')].find((l) => /\/tn-weight\/mod\.css/.test(l.href));
  const css = link && !link.sheet ? new Promise((ok) => { link.addEventListener("load", ok, { once: true }); link.addEventListener("error", ok, { once: true }); }) : Promise.resolve();
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.all([css, fonts]).then(() => { if (window.XREF && XREF.fit) XREF.fit(true); });
})();
