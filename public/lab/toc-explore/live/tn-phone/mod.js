/* TN-PHONE: the phone tune is all in mod.css; the index packed before it loaded, so re-fit and re-wire. */
(() => { const X = window.XREF; if (!X) return; try { X.fit(true); } catch (e) { /* the site's own */ } try { X.rewire(); } catch (e) { /* the site's own */ } })();
