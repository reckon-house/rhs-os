/* IN-PANEL (29 Oct 2026, the Instruments lane)

   The idea: a small instrument panel at the head of the first column, three
   Rams-styled readings of whatever you rest on. A dial of the six
   disciplines: at rest its six spokes are drawn to the six counts (the
   index's own shape); rest on anything and each spoke shrinks to that
   line's share of the entry's studies while a needle swings to the line
   the entry belongs to most. A counter window rolls to the entry's count
   of studies over the 31. A clock of the fourteen years, a tick each,
   draws the years in play longer and in ink and sweeps its hand to the
   latest, the span read out beneath. Rest on nothing and the panel shows
   the whole: 31, every line, 2008 to 2026, needles away.

   Try it: rest on Creative Direction (the needle swings to Campaigns, the
   counter rolls to 16, the clock reads 2012 to 2024); then on SketchUp
   (Interiors, 08, 2022 to 2023); then on A.R.C. (Apps, 01, 2025). Click an
   entry to hold it and the panel holds its reading.

   Adds: one section.grp.in-panel before What I Make in the first column,
   about 130px tall plus the column's 50px gap; the first column was not
   the tallest, so the index grows 92px, from 2533 to 2625 at 1512x945
   (3.6%).
   Nothing else moves; the site's own hover, wires and shelves are
   untouched. The words are the six lines' names and the years, the
   numbers the index's counts. No accent: ink and the site's greys only.

   Next: let the names on the dial be rested on (they are the lines, so the
   site's own hover could light the web from the panel); a fourth
   instrument, a meter of the capabilities' count, when the column has the
   room; the idle demonstration from the Motion lane, with the needle
   wandering the six while nobody is looking. */
(() => {
  const X = window.XREF, D = window.DENSITY; if (!X || !X.GROUPS || !X.ENTRIES) return;
  const IDX = document.getElementById("idx"); const col = IDX && IDX.querySelector(".emas .ecol"); if (!col) return;
  const G = (id) => X.GROUPS.find((g) => g.id === id);
  const gl = G("lines"), gy = G("years"), gw = G("work"); if (!gl || !gy || !gw) return;
  const LINES = gl.items, YEARS = gy.items.slice().sort((a, b) => +a.label - +b.label), WORK = gw.items;
  const STUDY = new Set(WORK.map((o) => o.k)); const N = WORK.length;
  const count = (rel) => { let n = 0; rel.forEach((k) => { if (STUDY.has(k)) n++; }); return n; };
  const MAXL = Math.max(1, ...LINES.map((o) => count(o.rel)));
  const tagOf = (k) => { const s = ((D && D.studies) || []).find((x) => x.k === k); return s && s.tags && s.tags[0]; };
  /* the line a study belongs to most: a lead card names it; the rest by
     their first tag */
  const lineOf = (o) => {
    const kk = o.a && o.a.classList.contains("ef") ? o.a.querySelector(".kk > span:first-child") : null;
    const name = kk && kk.textContent.trim();
    let l = name ? LINES.find((x) => x.label === name) : null;
    if (!l) { const t = tagOf(o.k); l = LINES.find((x) => x.line && x.line.tag === t); }
    return l || null;
  };

  const NS = "http://www.w3.org/2000/svg";
  const sv = (tag, at, parent) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; };
  const el = (tag, cls, parent, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
  const P = (c, r, deg) => { const a = ((deg - 90) * Math.PI) / 180; return [(c + r * Math.cos(a)).toFixed(2), (c + r * Math.sin(a)).toFixed(2)]; };

  const sec = el("section", "grp ec seen in-panel"); sec.dataset.g = "panel"; sec.setAttribute("aria-hidden", "true");

  /* the dial */
  const A = el("div", "ipa", sec);
  const dial = sv("svg", { viewBox: "0 0 48 48", class: "dial" }, A);
  sv("circle", { cx: 24, cy: 24, r: 23, class: "ring" }, dial);
  const spokes = LINES.map((o, i) => {
    const deg = i * 60, [tx1, ty1] = P(24, 19.5, deg), [tx2, ty2] = P(24, 23, deg), [x2, y2] = P(24, 19, deg);
    sv("line", { x1: tx1, y1: ty1, x2: tx2, y2: ty2, class: "tk" }, dial);
    const sp = sv("line", { x1: 24, y1: 24, x2, y2, class: "sp" }, dial); sp.style.strokeDasharray = "19"; return sp;
  });
  const needle = sv("line", { x1: 24, y1: 24, x2: 24, y2: 3, class: "nd" }, dial);
  sv("circle", { cx: 24, cy: 24, r: 1.6, class: "hub" }, dial);
  const names = el("div", "names", A);
  const nameEls = LINES.map((o) => el("span", "nm", names, o.label));

  /* the counter and the clock */
  const B = el("div", "ipb", sec);
  const odo = el("div", "odo", B);
  const digits = [0, 1].map(() => { const w = el("span", "od", odo); const i = el("i", "", w); for (let d = 0; d < 10; d++) el("b", "", i, String(d)); return i; });
  el("span", "of", odo, "/" + N);
  const ck = el("div", "ck", B);
  const clock = sv("svg", { viewBox: "0 0 40 40", class: "clock" }, ck);
  const [ax1, ay1] = P(20, 19, -150), [ax2, ay2] = P(20, 19, 150);
  sv("path", { d: `M${ax1} ${ay1} A19 19 0 1 1 ${ax2} ${ay2}`, class: "arc" }, clock);
  const yticks = YEARS.map((o, i) => {
    const deg = -150 + i * (300 / Math.max(1, YEARS.length - 1)), [x1, y1] = P(20, 19, deg), [x2, y2] = P(20, 13, deg);
    const t = sv("line", { x1, y1, x2, y2, class: "yt" }, clock); t.style.strokeDasharray = "6";
    return { el: t, o, deg, y: +o.label };
  });
  const hand = sv("line", { x1: 20, y1: 20, x2: 20, y2: 4.5, class: "hd" }, clock);
  sv("circle", { cx: 20, cy: 20, r: 1.4, class: "hub" }, clock);
  const yr = el("div", "yr", ck);
  col.insertBefore(sec, col.firstChild);

  /* a needle takes the short way round */
  const turn = (n, deg) => {
    const prev = n._deg == null ? deg : n._deg; let d = deg - ((((prev % 360) + 360) % 360)); if (d > 180) d -= 360; if (d < -180) d += 360;
    n._deg = prev + d; n.style.transform = `rotate(${n._deg}deg)`;
  };

  /* the reading */
  let raf = 0, last = null;
  const read = () => {
    raf = 0;
    const me = IDX.querySelector(".e.me") || IDX.querySelector(".e.lock");
    const o = me ? X.ENTRIES[+me.dataset.i] : null;
    const key = o ? o.key : "";
    if (key === last) return; last = key;
    const rel = o ? o.rel : null;
    sec.classList.toggle("live", !!rel);
    /* the dial */
    let best = -1, bestN = -1;
    LINES.forEach((l, i) => {
      let n = 0; if (rel) l.rel.forEach((k) => { if (rel.has(k)) n++; }); else n = count(l.rel);
      spokes[i].style.strokeDashoffset = (19 * (1 - n / MAXL)).toFixed(2);
      nameEls[i].classList.toggle("lit", !rel || n > 0);
      if (rel && n > bestN) { bestN = n; best = i; }
    });
    if (o && o.g && o.g.id === "lines") best = LINES.indexOf(o);
    else if (o && o.k) { const l = lineOf(o); if (l) best = LINES.indexOf(l); }
    if (rel && best >= 0) turn(needle, best * 60);
    /* the counter */
    const n = rel ? count(rel) : N;
    digits[0].style.setProperty("--n", Math.floor(n / 10) % 10); digits[1].style.setProperty("--n", n % 10);
    /* the clock */
    let lo = null, hi = null, latest = null;
    yticks.forEach((t) => {
      let on = !rel; if (rel) t.o.rel.forEach((k) => { if (rel.has(k)) on = true; });
      t.el.classList.toggle("on", on); t.el.style.strokeDashoffset = on ? 0 : 3;
      if (on) { if (lo == null || t.y < lo) lo = t.y; if (hi == null || t.y > hi) { hi = t.y; latest = t; } }
    });
    if (rel && latest) turn(hand, latest.deg);
    yr.textContent = lo == null ? "" : lo === hi ? String(hi) : lo + "–" + hi;
  };
  const sched = () => { if (!raf) raf = requestAnimationFrame(read); };
  const mo = new MutationObserver((rs) => { for (const r of rs) { const t = r.target; if (t === document.body || (t.nodeName === "A" && t.classList.contains("e"))) { sched(); return; } } });
  mo.observe(IDX, { subtree: true, attributes: true, attributeFilter: ["class"] });
  mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  read();
  if (X.rewire) X.rewire();
})();
