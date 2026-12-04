/* IN-SCALE (29 Oct 2026, the Instruments lane)

   The idea: every count in the index is drawn the way an instrument shows
   a value, as a scale. The years' pips become ticks standing on a baseline,
   one tick per study; the six disciplines get a band of ticks under their
   names, one per study against a 16-wide scale; the four tool bars become
   graduated meters with a needle at their value. Each tick is one study,
   so the instruments read the cross-reference: rest on anything and only
   the ticks of the studies it shares go ink, and a meter's baseline fills
   to the share of that tool's studies the entry touches.

   Try it: rest on Creative Direction and watch the bands under Digital and
   Campaigns fill while the ticks beside 2017 and 2023 go ink; rest on Apps
   and the Claude and Gemini meters fill to their needles; rest on 2023 and
   the Interiors band lights seven of its eight.

   Adds: span.in-band (ticks) inside each What I Make entry between the
   name and its sentence, about 13px each (the first column is not the
   tallest, so the index stays 2533px); data-k on the years' pips; --share
   on the tools' bars. The anchors keep their href, classes and words, so
   crossref2.js is untouched. No accent: ink and the site's greys only.

   Next: the five lead capabilities' superscripts as the same bands once the
   first column has the room; the four figure numerals with a gauge drawn
   from the comparison in their own sentence (three minutes against half a
   day, ~8 hours against 128 to 192). */
(() => {
  const X = window.XREF; if (!X || !X.ENTRIES || !X.GROUPS) return;
  const IDX = document.getElementById("idx"); if (!IDX) return;
  const ent = (a) => X.ENTRIES[+a.dataset.i];
  const work = X.GROUPS.find((g) => g.id === "work");
  const ORDER = new Map(); (work ? work.items : []).forEach((o, i) => ORDER.set(o.k, i));
  const byOrder = (ks) => ks.filter((k) => ORDER.has(k)).sort((a, b) => ORDER.get(a) - ORDER.get(b));
  const ticks = [];

  /* the years: each pip is one study, in the Work list's order */
  IDX.querySelectorAll(".e.ey").forEach((a) => {
    const o = ent(a); if (!o) return;
    const ks = byOrder([...o.rel]);
    a.querySelectorAll(".pips i").forEach((i, n) => { if (ks[n]) { i.dataset.k = ks[n]; ticks.push({ el: i, k: ks[n] }); } });
  });

  /* What I Make: a band of ticks under the name */
  IDX.querySelectorAll(".e.el").forEach((a) => {
    const o = ent(a); if (!o) return;
    const band = document.createElement("span"); band.className = "in-band"; band.setAttribute("aria-hidden", "true");
    byOrder([...o.rel]).forEach((k, n) => { const i = document.createElement("i"); i.dataset.k = k; i.style.setProperty("--d", n); band.appendChild(i); ticks.push({ el: i, k }); });
    const nr = a.querySelector(".nr"); if (nr) nr.insertAdjacentElement("afterend", band); else a.appendChild(band);
  });

  /* the tools: the needle's position is the site's own bar width */
  const meters = [];
  IDX.querySelectorAll(".e.etool").forEach((a) => {
    const o = ent(a), bar = a.querySelector(".bar"), i = bar && bar.querySelector("i"); if (!o || !bar || !i) return;
    const ks = byOrder([...o.rel]);
    meters.push({ bar, ks, w: (parseFloat(i.style.width) || 100) / 100 });
  });

  /* the reading: the rested (or held) entry's studies */
  let raf = 0, last = null;
  const read = () => {
    raf = 0;
    const me = IDX.querySelector(".e.me") || IDX.querySelector(".e.lock");
    const o = me ? ent(me) : null;
    const key = o ? o.key : "";
    if (key === last) return; last = key;
    const rel = o ? o.rel : null;
    ticks.forEach((t) => t.el.classList.toggle("hit", !!rel && rel.has(t.k)));
    meters.forEach((m) => {
      const n = rel ? m.ks.filter((k) => rel.has(k)).length : 0;
      m.bar.style.setProperty("--share", rel && m.ks.length ? ((n / m.ks.length) * m.w).toFixed(3) : 0);
    });
  };
  const sched = () => { if (!raf) raf = requestAnimationFrame(read); };
  const mo = new MutationObserver((rs) => { for (const r of rs) { const t = r.target; if (t === document.body || (t.nodeName === "A" && t.classList.contains("e"))) { sched(); return; } } });
  mo.observe(IDX, { subtree: true, attributes: true, attributeFilter: ["class"] });
  mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  read();
  if (X.rewire) X.rewire();
})();
