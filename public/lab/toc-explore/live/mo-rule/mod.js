/* mo-rule · "Rule" (Motion lane, scroll-linked)
   THE IDEA. A ruler stands in the gutter between the index and the cover:
   one hairline tick for every one of the 233 entries at its place on the
   whole index, as long as its reach (how many studies it touches), and a
   heavier tick for each section head. A bracket on the ruler is the glass:
   it slides as the index scrolls. Rest on any entry and only
   its ticks keep ink, so you see where its web reaches along the whole
   index, including the two screens below the fold. The asterisk in the
   mark turns once over the whole scroll, the progress dial.
   TRY IT. Scroll the index and watch the bracket and the number; rest on
   Creative Direction or Digital and read the ruler; click anywhere on the
   ruler to scroll the index there.
   WHAT IT ADDS. One fixed layer, #mo-rule, 18px wide in the gutter just
   left of --stl (the field's edge), nothing inside #idx. One CSS var, --mo-turn, on
   #mark. No accent.
   NEXT. Label the heavier ticks with the sections' numbers where they do
   not collide; let the bracket be dragged like a scrollbar's thumb; set
   the year ticks along the Work band. */
(() => {
  const IDX = document.getElementById("idx"), X = window.XREF, MARK = document.getElementById("mark");
  if (!IDX || !X) return;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.createElement("div"); root.id = "mo-rule"; root.setAttribute("aria-hidden", "true");
  root.innerHTML = '<div class="mr-lane"><i class="mr-end mr-top"></i><i class="mr-end mr-bot"></i><div class="mr-w"></div><span class="mr-n"></span></div>';
  document.body.appendChild(root);
  const lane = root.firstElementChild, win = lane.querySelector(".mr-w"), num = lane.querySelector(".mr-n");
  const ents = X.ENTRIES.filter((o) => o.a && o.a.isConnected);
  const heads = [...IDX.querySelectorAll("h2.eh")];
  const ticks = [], hticks = [];
  for (const o of ents) { const t = document.createElement("i"); t.className = "mr-t"; lane.appendChild(t); ticks.push(t); }
  for (const h of heads) { const t = document.createElement("i"); t.className = "mr-t h"; lane.appendChild(t); hticks.push(t); }
  /* geometry: the scale runs from --top to the glass's foot, mapping the
     whole scrollable index onto it */
  let T = 62, L = 860, k = 0.35, sh = 1, ch = 1, tops = [], bots = [];
  const topOf = (el, r0) => el.getBoundingClientRect().top - r0 + IDX.scrollTop;
  const fit = () => {
    const ir = IDX.getBoundingClientRect();
    const cs = getComputedStyle(document.documentElement);
    /* --stl is a calc(); the field and the stage sit at it, so read one of them */
    const edge = document.getElementById("field") || document.getElementById("stage");
    const stl = edge ? edge.getBoundingClientRect().left : ir.right + 18;
    T = (parseFloat(cs.getPropertyValue("--top")) || 22) + 40;
    /* the lane sits in the 22px between the last column's hit boxes and the
       field's edge at --stl, left of the wires' fan point */
    const right = stl - 4, left = right - 18;
    root.style.left = left + "px"; root.style.width = (right - left) + "px";
    ch = IDX.clientHeight; sh = Math.max(IDX.scrollHeight, ch); L = ch - T - 22; k = L / sh;
    lane.querySelector(".mr-top").style.top = T + "px"; lane.querySelector(".mr-bot").style.top = (T + L) + "px";
    const r0 = ir.top, W = right - left;
    tops = []; bots = [];
    ents.forEach((o, i) => {
      const r = o.a.getBoundingClientRect(); const top = r.top - r0 + IDX.scrollTop; tops.push(top); bots.push(top + r.height);
      const reach = Math.min(16, o.rel ? o.rel.size : 1);
      ticks[i].style.top = (T + top * k).toFixed(1) + "px"; ticks[i].style.width = Math.round(4 + (reach / 16) * (W - 6)) + "px";
    });
    heads.forEach((h, i) => { hticks[i].style.top = (T + topOf(h, r0) * k).toFixed(1) + "px"; });
    win.style.height = Math.max(8, ch * k).toFixed(1) + "px";
    onScroll();
  };
  /* the window and the readout follow the scroll on a frame */
  let raf = 0, lastN = -1;
  const onScroll = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const s = IDX.scrollTop;
      win.style.transform = "translateY(" + (T + s * k).toFixed(2) + "px)";
      let n = 0; for (let i = 0; i < tops.length; i++) if (tops[i] < s + ch - 4 && bots[i] > s + 4) n++;
      if (n !== lastN) { lastN = n; num.innerHTML = n + "<small>/" + tops.length + "</small>"; }
      if (MARK) MARK.style.setProperty("--mo-turn", ((s / Math.max(1, sh - ch)) * 360).toFixed(1) + "deg");
      if (IDX.scrollHeight !== sh) fit();
    });
  };
  IDX.addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => requestAnimationFrame(fit));
  if (window.ResizeObserver) { const em = IDX.querySelector(".emas"); if (em) new ResizeObserver(() => requestAnimationFrame(fit)).observe(em); }
  /* the web on the scale: mirror .on/.me/.lock from the entries */
  let mo = 0;
  const mirror = () => { ents.forEach((o, i) => { const c = o.a.classList; const on = c.contains("on") || c.contains("lock"); ticks[i].classList.toggle("on", on); ticks[i].classList.toggle("me", c.contains("me") || c.contains("lock")); }); };
  new MutationObserver(() => { cancelAnimationFrame(mo); mo = requestAnimationFrame(mirror); }).observe(IDX, { attributes: true, attributeFilter: ["class"], subtree: true });
  /* a click on the ruler scrolls the index so that place is in the middle of the glass */
  lane.addEventListener("click", (ev) => {
    const y = ev.clientY - T; const top = Math.max(0, Math.min(sh - ch, y / k - ch / 2));
    IDX.scrollTo({ top, behavior: still() ? "auto" : "smooth" });
  });
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(fit, 50));
  setTimeout(fit, 1500);
})();
