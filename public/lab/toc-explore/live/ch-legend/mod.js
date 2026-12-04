/* ch-legend · Legend (29 Oct 2026)

   The idea. Concept 21's legend worked into the live layout: at the foot
   of What I Make, a 6×31 matrix, one row per discipline in the site's own
   order (01–06), one column per study in the site's own numbering (01–31,
   oldest to newest), a bar where a study belongs to a discipline. Six
   barcodes that together say the six disciplines share the same 31
   studies, and read left to right as a chronology (Interiors is a block
   at the right, Digital runs the whole width). It lights with the
   cross-reference like everything else, and its columns are rest targets.

   Try it. Rest on Digital: its 16 columns go ink in every row they belong
   to. Rest on a study (the Ivy Park card): one column lights and its
   number appears over it. Rest on Creative Direction, 2023 or Photoshop:
   the shape of that entry's studies in time. Then rest on the legend
   itself and sweep across it: each column is the study it stands for, so
   the index steps through the 31 in order, wires and all. Click a column
   to open the study.

   What it adds and where. One block (.chl, about 75px) at the foot of the
   lines section in the first column: a head with the first and last
   study numbers, six rows (the line's number, 31 cells, the line's
   count), and 31 proxy anchors (a.e carrying the study's data-i and no
   href, so crossref2's own hover, intent delay and click handle them and
   the 233 real links stay the only links; nothing is re-implemented). The grid rules and the masonry are the site's own and
   take the block in. No accent: ink and greys only. Motion: 200ms eases,
   the columns lighting left to right over a quarter second as the site's
   own hits light top to bottom; none under prefers-reduced-motion.

   Next. Year ticks under the matrix where each year starts; the count of
   lit columns in the head when more than one is lit; the same matrix for
   the five capability leads (5×31) under Capabilities; at 1920, dots in
   place of bars where there is room. */
(() => {
  const X = window.XREF; if (!X || !X.GROUPS) return;
  const IDX = document.getElementById("idx");
  const sec = IDX && IDX.querySelector('.grp[data-g="lines"]'); if (!sec) return;
  const G = Object.fromEntries(X.GROUPS.map((g) => [g.id, g]));
  if (!G.lines || !G.work) return;
  const text = (el, q) => { const n = el && el.querySelector(q); return n ? n.textContent.trim() : ""; };
  /* the site's own reference numbers: a study's .wn, a line's .kk number */
  const wn = (o) => text(o.a, ".wn");
  const lines = G.lines.items.filter((o) => o.a);
  const work = G.work.items.filter((o) => o.a && wn(o)).sort((a, b) => wn(a).localeCompare(wn(b)));
  const N = work.length; if (!N || !lines.length) return;

  const box = document.createElement("div"); box.className = "chl"; box.setAttribute("aria-hidden", "true");
  let h = `<div class="chl-head"><i>${wn(work[0])}</i><i>${wn(work[N - 1])}</i><em class="chl-rd"></em></div>`;
  h += lines.map((o) => `<div class="chl-row"><b>${text(o.a, ".kk span")}</b><span class="chl-f">` +
    work.map((w, c) => `<i class="${o.rel && o.rel.has(w.k) ? "on" : ""}" style="--c:${c}"></i>`).join("") +
    `</span><em>${o.rel ? o.rel.size : ""}</em></div>`).join("");
  h += `<div class="chl-cols">` + work.map((w, c) => `<a class="e chl-c" data-i="${w.i}" role="presentation" style="--c:${c}"></a>`).join("") + `</div>`;
  box.innerHTML = h;
  sec.appendChild(box);

  const rows = [...box.querySelectorAll(".chl-row")];
  const cells = rows.map((r) => [...r.querySelectorAll(".chl-f i")]);
  const labels = rows.map((r) => r.querySelector("b"));
  const rd = box.querySelector(".chl-rd");

  /* the pitch: whole pixels, so the bars stay crisp */
  const fit = () => {
    const W = sec.clientWidth || 159;
    const p = Math.max(3, Math.floor((W - 18 - 17) / N));
    box.style.setProperty("--p", p + "px"); box.style.setProperty("--n", N);
  };
  fit();

  /* the lighting follows the site's own state: body.x, and .on/.me on the
     real entries, read once per frame after crossref2 paints */
  let raf = 0;
  const paint = () => {
    raf = 0;
    const x = document.body.classList.contains("x");
    const set = (el, c, on) => { if (el.classList.contains(c) !== on) el.classList.toggle(c, on); };
    set(box, "x", x);
    let me = -1;
    work.forEach((w, c) => {
      const on = x && w.a.classList.contains("on"), isMe = x && w.a.classList.contains("me");
      if (isMe) me = c;
      cells.forEach((cs) => { set(cs[c], "lit", on); set(cs[c], "me", isMe); });
    });
    lines.forEach((o, r) => set(labels[r], "lit", x && (o.a.classList.contains("on") || o.a.classList.contains("me"))));
    if (me >= 0) { rd.textContent = wn(work[me]); rd.style.setProperty("--c", me); set(box, "rd", true); }
    else set(box, "rd", false);
  };
  const soon = () => { if (!raf) raf = requestAnimationFrame(paint); };
  new MutationObserver((rs) => { if (rs.some((r) => !box.contains(r.target))) soon(); }).observe(IDX, { attributes: true, attributeFilter: ["class"], subtree: true });
  new MutationObserver(soon).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  paint();

  let rz = 0;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { fit(); if (X.rewire) X.rewire(); }, 120); });
  if (X.rewire) X.rewire();
})();
