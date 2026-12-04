/* ch-minimap · Shadow (29 Oct 2026)

   The idea. The whole index drawn as a barcode in the mark's row: four
   lanes for the four columns, a tick for each of the 233 entries where
   its words sit, a faint block for each picture, a darker tick where a
   section starts. Rest on anything and the ticks of every related entry
   go ink, so the shape of the cross-reference shows at once, including
   the two screens of it you would have to scroll to; a needle marks the
   entry you are on. A hairline window shows where you are, and the strip
   stays at the head of the index as it scrolls, so the window travels
   and the map is always to hand.

   Try it. Rest on Digital, Creative Direction, 2023, Photoshop: watch the
   strip, not the page. Scroll: the window slides along the strip and the
   strip stays put. Click anywhere on the strip to go there. Leave an
   entry: its shape stays on the strip as a grey afterimage until the
   next one, so you can still click the cluster you saw.

   What it adds and where. One sticky, zero-height block (.chm) as the
   first child of #idx: a paper band over the top 42px while scrolled
   (so the strip has a ground as the index passes under it, with a
   hairline at its foot) and one svg, 563×19 at 1512, to the right of the
   mark. Nothing in the index moves;
   the index is no taller. No accent: ink and greys only. Motion: 200ms
   fills, the ticks lighting left to right over a quarter second as the
   site's hits light top to bottom, a 250ms needle; the afterimage fades
   in over 600ms; none under prefers-reduced-motion, and the click
   scrolls without smoothing there.

   Next. The section numbers (01–08) under the strip at their ticks; a
   drag on the window to scrub; the strip's lanes lighting the pictures'
   blocks with the study's own fill colour (the one colour the site
   allows). */
(() => {
  const X = window.XREF; if (!X || !X.ENTRIES) return;
  const IDX = document.getElementById("idx"), top = IDX && IDX.querySelector(".ixtop"), mark = document.getElementById("mark");
  if (!IDX || !top || !mark) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LANE = 4, GAP = 1, H = 4 * LANE + 3 * GAP;

  const box = document.createElement("div"); box.className = "chm"; box.setAttribute("aria-hidden", "true");
  box.innerHTML = '<div class="chm-band"></div><svg class="chm-map" xmlns="http://www.w3.org/2000/svg"></svg>';
  IDX.insertBefore(box, IDX.firstChild);
  const svg = box.querySelector("svg");
  let S = 0, W = 0, win = null, needle = null, ticks = [];
  const f1 = (n) => Math.round(n * 10) / 10;
  const rect = (x, y, w, h, c, extra) => `<rect class="${c}" x="${f1(x)}" y="${y}" width="${f1(w)}" height="${h}"${extra || ""}/>`;

  const build = () => {
    const cols = [...IDX.querySelectorAll(".emas > .ecol")]; if (!cols.length) return;
    const ir = IDX.getBoundingClientRect(), st = IDX.scrollTop;
    const y0 = (el) => el.getBoundingClientRect().top - ir.top + st;
    const lane = (el) => cols.indexOf(el.closest(".ecol"));
    const total = IDX.scrollHeight;
    const left = mark.offsetWidth + 28; W = Math.max(120, top.clientWidth - left);
    svg.style.left = left + "px"; svg.style.width = W + "px";
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
    S = W / total;
    let out = "";
    IDX.querySelectorAll(".grp.ec .e :is(.th.fth, .rl)").forEach((t) => { const l = lane(t); if (l < 0) return; out += rect(y0(t) * S, l * (LANE + GAP), t.getBoundingClientRect().height * S, LANE, "p"); });
    IDX.querySelectorAll(".grp.ec h2.eh").forEach((h2) => { const l = lane(h2); if (l < 0) return; out += rect(y0(h2) * S, l * (LANE + GAP), 1, LANE, "h"); });
    X.ENTRIES.forEach((o) => {
      const a = o.a; if (!a || !a.isConnected) return;
      const l = lane(a); if (l < 0) return;
      /* a tick is the entry's words (its label), not its whole box: a card
         with a picture and a sentence is a tick where its title sits */
      const lab = a.querySelector(".t") || a, r = lab.getBoundingClientRect(), inline = !!a.closest(".erun");
      const x = y0(lab) * S, w = Math.max(1, r.height * S - (inline ? 0 : 0.5));
      let y = l * (LANE + GAP), h = LANE;
      if (inline) { const c = cols[l].getBoundingClientRect(); y += Math.round((r.left - c.left) / c.width * (LANE - 1)); h = 1; }
      out += rect(x, y, w, h, "t", ` data-i="${o.i}" style="--d:${Math.round(x / W * 260)}ms"`);
    });
    out += `<rect class="chm-w" x="0.5" y="0.5" width="${f1(IDX.clientHeight * S - 1)}" height="${H - 1}"/>`;
    out += `<rect class="chm-n" x="0" y="0" width="1" height="${H}"/>`;
    svg.innerHTML = out;
    ticks = []; svg.querySelectorAll("rect.t").forEach((r) => { ticks[+r.dataset.i] = r; });
    win = svg.querySelector(".chm-w"); needle = svg.querySelector(".chm-n");
    scrolled(); paint(true);
  };

  /* the window and the needle move by transform only */
  let sraf = 0;
  const scrolled = () => {
    sraf = 0;
    if (win) win.style.transform = `translateX(${f1(IDX.scrollTop * S)}px)`;
    const stuck = IDX.scrollTop > 0; if (box.classList.contains("stuck") !== stuck) box.classList.toggle("stuck", stuck);
  };
  IDX.addEventListener("scroll", () => { if (!sraf) sraf = requestAnimationFrame(scrolled); }, { passive: true });

  /* the lighting follows the site's own state, read once per frame after
     crossref2 paints: body.x, .on and .me on the real entries */
  let raf = 0, had = false;
  const set = (el, c, on) => { if (el.classList.contains(c) !== on) el.classList.toggle(c, on); };
  const paint = (fresh) => {
    raf = 0;
    const x = document.body.classList.contains("x");
    if (x) {
      set(box, "g", false); set(box, "x", true); had = true;
      let me = null;
      X.ENTRIES.forEach((o) => { const t = ticks[o.i]; if (!t || !o.a) return; const on = o.a.classList.contains("on"); set(t, "on", on); if (o.a.classList.contains("me")) me = t; });
      if (needle && me) { needle.style.transform = `translateX(${me.getAttribute("x")}px)`; set(box, "me", true); } else set(box, "me", false);
    } else {
      set(box, "x", false); set(box, "me", false);
      if (fresh) { had = false; ticks.forEach((t) => t && set(t, "on", false)); }
      set(box, "g", had);
    }
  };
  const soon = () => { if (!raf) raf = requestAnimationFrame(() => paint(false)); };
  new MutationObserver((rs) => { if (rs.some((r) => !box.contains(r.target))) soon(); }).observe(IDX, { attributes: true, attributeFilter: ["class"], subtree: true });
  new MutationObserver(soon).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  /* a click on the strip goes there; crossref2 sees no entry under it and
     leaves it alone */
  svg.addEventListener("click", (ev) => {
    if (!S) return;
    const x = ev.clientX - svg.getBoundingClientRect().left;
    IDX.scrollTo({ top: Math.max(0, x / S - IDX.clientHeight / 2), behavior: still ? "auto" : "smooth" });
  });

  /* built once the layout is settled, and again when it moves */
  let bt = 0;
  const soonBuild = () => { clearTimeout(bt); bt = setTimeout(build, 160); };
  build();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(soonBuild);
  addEventListener("resize", soonBuild);
  if ("ResizeObserver" in window) { const ro = new ResizeObserver(soonBuild); const eg = IDX.querySelector(".eg"); if (eg) ro.observe(eg); }
})();
