/* TN-TIGHT: parameters only (see mod.css). The stylesheet may land after
   the index has fitted its words to the old column, so fit once more
   under the new gutters and redraw the wires. */
(() => {
  if (!window.XREF) return;
  XREF.fit(true);
  requestAnimationFrame(() => { XREF.fit(true); XREF.rewire(); });
})();
