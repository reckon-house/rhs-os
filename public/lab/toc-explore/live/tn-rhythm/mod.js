/* TN-RHYTHM: parameters only (see mod.css). The stylesheet may land after
   the index has fitted and packed itself on the old leadings, so fit once
   more under the new ones and redraw the wires. */
(() => {
  if (!window.XREF) return;
  XREF.fit(true);
  requestAnimationFrame(() => { XREF.fit(true); XREF.rewire(); });
})();
