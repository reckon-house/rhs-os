/* ── THE FRONT DESK (19 Oct 2026) ─────────────────────────────────────
   His pick of 19 Oct, "One front desk". Ask and booking were two things
   on the board (the field in the Connect column, the week under it) and
   neither came across to the index. Here they are one depth of the
   stage, at #desk, with three doors:
   - the cover: a line under the statement, in its type, "Ask it a
     question." Enter opens the desk with the question asked;
   - the byline: "Book 30 minutes" after LinkedIn opens it at the week;
   - the index: an entry under About after Signal, its name and line.

   The desk is set the way a shelf is: the running head (Ask, Close),
   then each question at the size a shelf's name opens at, the answer
   under it, and the studies the answer names as pictures butted edge to
   edge, each opening its room. The answers are /api/desk's (Opus 5.5 on
   the front-desk brief, src/lib/front-desk.ts). The conversation reads
   down, and the field for the next question follows the last answer.

   The week is /book's drawing (Week, variant F: the day that floods to
   ink with its hours beside it) at the desk's measure. It opens under an
   answer when the question was about hiring him or the answer names the
   booking page, and a booking carries the questions asked here, so they
   reach his inbox and the thread with it ("They had asked: ...") and he
   can read up before the call. A visitor with no questions books the
   same way.

   It sits over the stage rather than in it, so crossref2.js is left as
   it is: a room opened from an answer opens under the desk and the desk
   steps aside, and Close in the room comes back here. Escape and Close
   go back one step, as everywhere else on the page. ── */
(() => {
  const D = window.D, X = window.XREF;
  if (!D || !X) return;
  const HTML = document.documentElement;
  const el = D.el, esc = D.esc;
  const phone = () => HTML.classList.contains("stack");
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HOUSE_TZ = "America/Chicago";
  const EMAIL = "hello@reckon.house";

  /* the copy, his where it already exists: the booking's two sentences
     are BOOK_LEDE and BOOK_DIM in src/data/booking.ts, the form's are
     Week's, the failures are the contact form's */
  const T = {
    door: "Ask it a question.",
    field: "Ask about the work.",
    next: "Ask another.",
    kind: "Ask",
    entry: ["Ask", "Ask about any of the work, or book thirty minutes with me."],
    byline: "Book 30 minutes",
    reading: "Reading the studies",
    lede: "Let’s talk about what you have in mind.",
    dim: "Pick a time that works, it’s a 30 minute call. If you want to send anything over first, I’ll read it before we talk.",
    rides: "Your questions from this page come with it:",
    tryThese: ["Do you work with small businesses?", "Why is the Hill Country kitchen green?", "How long did A.R.C. take?", "What’s it like to work with you?"],
    down: "Times are down right now. " + EMAIL + " works.",
    failed: "That didn’t go through. " + EMAIL + " reaches me directly.",
    busy: "That’s a lot of questions in a minute. Try again shortly, or write to " + EMAIL + ".",
  };

  const S = { turns: [], open: false, pushed: false, week: null, wkOpen: false, day: null, picked: null, gone: new Set(), sending: false, draft: "" };

  /* ── the studies, by the hrefs the route speaks in ── */
  const BY_H = new Map(D.studies.map((s) => ["/case-studies/" + s.h, s.k]));
  const keyOf = (href) => BY_H.get(href) || null;
  /* what a typed question is about, for the route's facts: the
     fragments it matches, summed by study, three at most (the route
     sends the first three studies' own prose). A follow-up keeps the
     last answer's studies, so "how long did that take" has a that. */
  const hrefsFor = (q) => {
    const by = new Map();
    D.search(q).slice(0, 80).forEach(({ f, score }) => { if (!D.isRoom(f.k) && D.study(f.k)) by.set(f.k, (by.get(f.k) || 0) + score); });
    const mine = [...by.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => D.href(k));
    const last = S.turns.length ? S.turns[S.turns.length - 1] : null;
    const kept = last && last.named ? last.named.slice(0, 2) : [];
    /* "that", "it", "they": the question leans on the last answer, so
       its studies go first and their own words ride with it */
    const leans = /\b(that|it|this|they|them|those|there|he|his)\b/i.test(q) && q.split(/\s+/).length < 9;
    return [...new Set(leans ? kept.concat(mine) : mine.concat(kept))].slice(0, 5);
  };

  /* ── the desk ── */
  const desk = el("div", "fd");
  desk.id = "desk";
  desk.setAttribute("role", "dialog");
  desk.setAttribute("aria-label", "Ask, and book a call");
  desk.setAttribute("data-lenis-prevent", "");
  const bar = el("div", "fd-bar");
  const kind = el("span", "fd-bar-k", T.kind);
  const shut = el("button", "fd-x", "Close"); shut.type = "button";
  bar.append(kind, el("span", "fd-bar-t"), shut);
  const body = el("div", "fd-body");
  const log = el("div", "fd-log"); log.setAttribute("aria-live", "polite");
  const ask = el("form", "fd-ask");
  const field = el("textarea", "fd-in");
  field.rows = 1; field.maxLength = 300; field.placeholder = T.field;
  field.setAttribute("enterkeyhint", "send");
  field.setAttribute("aria-label", "Ask about the work");
  const tries = el("p", "fd-try");
  T.tryThese.forEach((q, i) => {
    const a = el("a", "", esc(q)); a.href = "#desk"; a.dataset.q = q;
    if (i) tries.appendChild(document.createTextNode(" · "));
    tries.appendChild(a);
  });
  ask.append(field, tries);
  const wk = el("section", "fd-wk");
  body.append(log, ask, wk);
  desk.append(bar, body);
  document.body.appendChild(desk);

  /* a textarea that grows with what is typed, one line at rest */
  const grow = () => { field.style.height = "auto"; field.style.height = field.scrollHeight + "px"; };
  field.addEventListener("input", grow);

  /* keys typed here are the desk's: the page's own keys (the arrows
     step the focus, Escape steps back) must not hear them */
  desk.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); close(); return; }
    ev.stopPropagation();
  });
  field.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); ask.requestSubmit(); }
  });
  ask.addEventListener("submit", (ev) => { ev.preventDefault(); const q = field.value.trim(); if (q) { field.value = ""; grow(); put(q); } });
  tries.addEventListener("click", (ev) => { const a = ev.target.closest("a[data-q]"); if (!a) return; ev.preventDefault(); put(a.dataset.q); });
  shut.addEventListener("click", () => close());
  /* the running head gets its rule once the desk has moved, as a shelf's does */
  desk.addEventListener("scroll", () => { desk.classList.toggle("moved", desk.scrollTop > 4); }, { passive: true });

  /* ── open and close, with an address ── */
  const HASH = /^#desk(?:\/(book))?$/;
  const hashNow = () => { const m = HASH.exec(decodeURIComponent(location.hash)); return m ? { sub: m[1] || null } : null; };
  const show = (sub) => {
    if (!S.open) {
      S.open = true;
      desk.classList.add("on");
      document.body.classList.add("desked");
      /* back from a room the desk is where the visitor left it, at the
         answer whose picture they opened */
      if (!S.turns.length) desk.scrollTop = 0;
    }
    tries.hidden = S.turns.length > 0;
    field.placeholder = S.turns.length ? T.next : T.field;
    if (sub === "book") openWeek(true);
    else if (!S.turns.length && !phone()) setTimeout(() => field.focus({ preventScroll: true }), 60);
  };
  const hide = () => {
    if (!S.open) return;
    S.open = false;
    desk.classList.remove("on");
    document.body.classList.remove("desked");
  };
  const open = (sub) => {
    /* a shelf or room open under the desk is put away first, without a
       step of its own, so Back from the desk lands where it was */
    if (X.view && X.view.v !== "rest") X.go({ v: "rest" });
    const h = "#desk" + (sub ? "/" + sub : "");
    if (!hashNow()) { history.pushState({ desk: 1 }, "", h); S.pushed = true; }
    else history.replaceState({ desk: 1 }, "", h);
    show(sub);
  };
  const close = () => {
    if (!S.open) return;
    if (S.pushed && history.state && history.state.desk) { history.back(); return; }
    history.replaceState({ v: "rest" }, "", location.pathname + location.search);
    hide();
  };
  addEventListener("popstate", () => { const h = hashNow(); if (h) show(h.sub); else hide(); });
  /* Escape with the desk up is the desk's, wherever the focus is */
  addEventListener("keydown", (ev) => { if (ev.key === "Escape" && S.open) { ev.preventDefault(); ev.stopImmediatePropagation(); close(); } }, true);
  /* an index entry clicked while the desk is up opens under it: the
     desk steps aside so what was asked for shows. Its history stays, so
     Back returns to the desk. */
  const idx = document.getElementById("idx");
  if (idx) idx.addEventListener("click", (ev) => { if (S.open && !ev.target.closest(".fd-e")) hide(); }, true);
  /* an address opened cold: the page sets its own address once its type
     has loaded, and a #desk it does not know becomes the bare page, so
     the desk puts its own back after that */
  const cold = hashNow();
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => {
    if (!cold) return;
    history.replaceState({ desk: 1 }, "", "#desk" + (cold.sub ? "/" + cold.sub : ""));
    show(cold.sub);
  }, 0));

  /* ── a question, and its answer ── */
  const put = async (q, fromDoor) => {
    if (!S.open) open();
    tries.hidden = true;
    field.placeholder = T.next;
    const earlier = S.turns.map((t) => t.q);
    const hrefs = hrefsFor(q);
    const t = { q, named: [], book: false, node: el("article", "fd-turn") };
    S.turns.push(t);
    t.node.appendChild(el("h2", "fd-q", esc(q)));
    const say = el("p", "fd-a wait", T.reading);
    t.node.appendChild(say);
    log.appendChild(t.node);
    /* the new question goes to the top of the desk, under the head */
    requestAnimationFrame(() => {
      const top = t.node.offsetTop - bar.offsetHeight - 16;
      desk.scrollTo({ top: Math.max(0, top), behavior: still() || (fromDoor && t === S.turns[0]) ? "auto" : "smooth" });
    });
    let j = null, status = 0;
    try {
      const r = await fetch("/api/desk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q, hrefs, earlier }) });
      status = r.status; j = await r.json();
    } catch (e) { j = null; }
    say.classList.remove("wait");
    if (!j || !j.answer) {
      say.classList.add("off");
      say.innerHTML = esc(status === 429 ? T.busy : T.failed).replace(EMAIL, '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>");
      return;
    }
    const said = new Map((j.named || []).map((h, i) => [h, (j.titles || [])[i] || ""]));
    t.named = (j.named || []).filter((h) => keyOf(h));
    t.book = !!j.book;
    t.model = j.model;
    say.innerHTML = linked(j.answer, t.named.map(keyOf), t.named.map((h) => said.get(h)));
    say.classList.add("in");
    const pics = picsFor(t.named.map(keyOf).slice(0, 4));
    if (pics) t.node.appendChild(pics);
    if (t.book) openWeek(false);
    else ridesNow();
    if (!phone()) field.focus({ preventScroll: true });
  };

  /* the answer as the page sets it: the booking page opens the week
     here, the address writes, and each study the answer names opens its
     room. Escaped first, so the model's words are only ever text. */
  const rx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  /* each study by the index's name and by the model's, since the two
     differ for some ("Various design" is "Branding, Print & Apparel"),
     whole or cut where anyone would cut it */
  const linked = (answer, keys, said = []) => {
    let h = esc(answer);
    h = h.replace(/(?:https?:\/\/)?(?:www\.)?reckon\.house\/book\b/gi, '<a class="fd-bk" href="#desk/book">reckon.house/book</a>');
    h = h.replace(/hello@reckon\.house/g, '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>");
    keys.forEach((k, i) => {
      const names = [D.title(k), said[i] || ""].flatMap((n) => [n, n.split(/ - | by |\. | x /)[0]])
        .map((n) => n.trim()).filter((n, j, a) => n.length > 2 && a.indexOf(n) === j)
        .sort((x, y) => y.length - x.length);
      for (const n of names) {
        const re = new RegExp("(^|[^\\w>])(" + rx(esc(n)) + ")(?![^<]*</a>)", "i");
        if (re.test(h)) { h = h.replace(re, '$1<a class="fd-st" href="#study/' + k + '" data-k="' + k + '">$2</a>'); break; }
      }
    });
    return h;
  };

  /* the named studies as a shelf sets them: butted edge to edge, one
     height to a row, the widths summing to the desk; four make two rows */
  const picsFor = (keys) => {
    const fs = keys.map((k) => ({ k, f: (D.study(k) || {}).lead || (D.study(k) || {}).top })).filter((x) => x.f && x.f.w && x.f.h);
    if (!fs.length) return null;
    const box = el("div", "fd-pics");
    const rows = fs.length === 4 ? [fs.slice(0, 2), fs.slice(2)] : [fs];
    rows.forEach((row) => {
      const r = el("div", "fd-row");
      const sum = row.reduce((n, x) => n + x.f.w / x.f.h, 0);
      row.forEach((x) => {
        const fig = el("figure", "fd-it");
        fig.style.flex = (x.f.w / x.f.h / sum).toFixed(4) + " 1 0";
        const a = el("a", "fd-pic"); a.href = "#study/" + x.k; a.dataset.k = x.k;
        /* one picture alone is cropped to a band, so the answer's week
           and the next question stay near */
        a.style.aspectRatio = row.length === 1 ? String(Math.max(x.f.w / x.f.h, 1.6)) : x.f.w + " / " + x.f.h;
        a.appendChild(D.img(x.f, Math.round((desk.clientWidth || 760) * (x.f.w / x.f.h / sum))));
        const cap = el("figcaption", "fd-cap", D.cap(x.k));
        fig.append(a, cap);
        r.appendChild(fig);
      });
      box.appendChild(r);
    });
    return box;
  };

  /* a study named or pictured in an answer opens its room, under the
     desk, which steps aside; Close in the room comes back */
  log.addEventListener("click", (ev) => {
    const bk = ev.target.closest(".fd-bk");
    if (bk) { ev.preventDefault(); openWeek(true); return; }
    const a = ev.target.closest("a[data-k]");
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return;
    ev.preventDefault();
    hide();
    X.go({ v: "study", k: a.dataset.k, from: null }, { push: true, curtain: true });
  });

  /* ── the week ── */
  const fmt = {
    local: new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true }),
    wd: new Intl.DateTimeFormat("en-US", { weekday: "short" }),
    wd1: new Intl.DateTimeFormat("en-US", { weekday: "narrow", timeZone: "UTC" }),
    dd: new Intl.DateTimeFormat("en-US", { day: "2-digit", timeZone: "UTC" }),
    mo: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }),
  };
  const time = (at) => fmt.local.format(new Date(at)).replace(" ", "").toLowerCase();
  const zone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch (e) { return null; } })();

  const openWeek = async (scroll) => {
    if (!S.wkOpen) {
      S.wkOpen = true;
      wk.classList.add("on");
      drawWeek();
    }
    if (!S.week) {
      try {
        const r = await fetch("/api/book", { cache: "no-store" });
        const j = r.ok ? await r.json() : null;
        S.week = j && j.ok && Array.isArray(j.days) && j.days.length ? j : { down: true };
      } catch (e) { S.week = { down: true }; }
      const first = !S.week.down && S.week.days.find((d) => d.slots.some((s) => s.open));
      S.day = first ? first.date : null;
      drawWeek();
    }
    if (scroll) requestAnimationFrame(() => desk.scrollTo({ top: Math.max(0, wk.offsetTop - bar.offsetHeight - 8), behavior: still() ? "auto" : "smooth" }));
  };

  /* the week is drawn whole when its times arrive, a booking lands or a
     time is lost to someone else; a day opening and a time picked only
     move classes, so what is being typed in the claim is never redrawn */
  const drawWeek = () => {
    wk.innerHTML = "";
    const head = el("header", "fd-wk-head");
    head.appendChild(el("p", "fd-wk-s", esc(T.lede) + ' <span class="g">' + esc(T.dim) + "</span>"));
    wk.appendChild(head);
    if (S.booked) { wk.appendChild(S.booked); return; }
    if (!S.week) { wk.appendChild(el("p", "fd-say", "Loading the week")); return; }
    if (S.week.down) { wk.appendChild(el("p", "fd-say", esc(T.down))); return; }
    const days = S.week.days;
    const dateOf = (d) => new Date(d + "T12:00:00Z");
    const first = days.find((d) => d.slots.some((s) => s.open)) || days[0];
    const month = fmt.mo.format(dateOf(first.date));
    wk.appendChild(el("p", "fd-mo", month.toUpperCase()));
    const list = el("div", "fd-days"); list.setAttribute("role", "group"); list.setAttribute("aria-label", "Available times");
    days.forEach((d) => {
      const dt = dateOf(d.date);
      const n = d.slots.filter((s) => s.open && !S.gone.has(s.at)).length;
      const row = el("div", "fd-day" + (n ? "" : " shut"));
      row.dataset.date = d.date;
      const btn = el("button", "fd-dbtn"); btn.type = "button"; btn.disabled = !n;
      btn.setAttribute("aria-label", fmt.wd.format(dt) + " " + fmt.dd.format(dt) + " " + fmt.mo.format(dt) + ", " + (n ? n + " times open" : "nothing open"));
      const crossed = fmt.mo.format(dt) !== month;
      btn.innerHTML = '<span class="fd-num">' + fmt.dd.format(dt) + '</span><span class="fd-wd">' + fmt.wd1.format(dt) + (crossed ? '<span class="fd-mox">' + fmt.mo.format(dt) + "</span>" : "") + "</span>";
      /* the hand moves the drawer, and it never closes to nothing on its
         own: an open day is information (Week's rule) */
      btn.addEventListener("click", () => dayTo(S.day === d.date ? null : d.date));
      row.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && n) dayTo(d.date); });
      const ts = el("div", "fd-times");
      d.slots.forEach((s) => {
        if (s.open && !S.gone.has(s.at)) {
          const b = el("button", "fd-slot", time(s.at)); b.type = "button"; b.dataset.at = s.at;
          b.setAttribute("aria-pressed", "false");
          b.addEventListener("click", (e) => { e.stopPropagation(); pick(s.at); });
          ts.appendChild(b);
        } else {
          /* not a button, and it says nothing about why: most closed
             hours were never offered */
          const c = el("span", "fd-closed", time(s.at)); c.setAttribute("aria-disabled", "true");
          ts.appendChild(c);
        }
      });
      row.append(btn, ts, el("span", "fd-free", n ? n + " open" : "—"));
      list.appendChild(row);
    });
    wk.appendChild(list);
    if (zone && zone !== HOUSE_TZ) wk.appendChild(el("p", "fd-tz", "Times are yours. Mine are " + HOUSE_TZ.split("/")[1].replace("_", " ") + "."));
    wk.appendChild(claim());
    dayTo(S.day); pick(S.picked);
  };
  const dayTo = (date) => {
    S.day = date;
    wk.querySelectorAll(".fd-day").forEach((r) => {
      const on = r.dataset.date === date && !r.classList.contains("shut");
      r.classList.toggle("on", on);
      const b = r.querySelector(".fd-dbtn"); if (b) b.setAttribute("aria-expanded", on ? "true" : "false");
    });
  };
  const pick = (at) => {
    S.picked = at; S.why = "";
    wk.querySelectorAll(".fd-slot").forEach((b) => { const on = b.dataset.at === at; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    foot();
    if (at && !phone()) { const f = [...wk.querySelectorAll(".fd-claim .fd-field")].find((i) => !i.value.trim()); if (f) f.focus({ preventScroll: true }); }
  };

  /* the claim: name, email, a note, and the questions riding along */
  const F = { name: "", email: "", note: "" };
  let goBtn = null, whyLine = null;
  const foot = () => {
    if (!goBtn) return;
    goBtn.disabled = !S.picked || S.sending;
    goBtn.textContent = S.sending ? "Booking" : S.picked ? "Book " + fmt.wd.format(new Date(S.picked)) + " " + time(S.picked) : "Book 30 minutes";
    whyLine.textContent = S.why || "";
  };
  const claim = () => {
    const form = el("form", "fd-claim");
    const row = (id, label, tag, attrs) => {
      const w = el("div", "fd-frow" + (tag === "textarea" ? " wide" : ""));
      const l = el("label", "fd-lbl", esc(label)); l.htmlFor = "fd-" + id;
      const i = el(tag, "fd-field" + (tag === "textarea" ? " area" : "")); i.id = "fd-" + id; i.name = id;
      Object.assign(i, attrs || {}); i.value = F[id] || "";
      i.addEventListener("input", () => { F[id] = i.value; });
      w.append(l, i);
      return w;
    };
    form.append(
      row("name", "Name", "input", { type: "text", maxLength: 120, autocomplete: "name" }),
      row("email", "Email", "input", { type: "email", maxLength: 254, autocomplete: "email" }),
      row("note", "Feel free to leave a note", "textarea", { rows: 3, maxLength: 4000 })
    );
    const qs = S.turns.map((t) => t.q);
    if (qs.length) {
      const r = el("div", "fd-rides");
      r.appendChild(el("p", "fd-lbl", esc(T.rides)));
      r.appendChild(el("p", "fd-rq", qs.map((q) => "“" + esc(q) + "”").join(" · ")));
      form.appendChild(r);
    }
    const hp = el("input", "fd-hp"); hp.name = "company"; hp.type = "text"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.setAttribute("aria-hidden", "true");
    form.appendChild(hp);
    const ft = el("div", "fd-foot");
    goBtn = el("button", "fd-go"); goBtn.type = "submit";
    whyLine = el("span", "fd-why"); whyLine.setAttribute("role", "status");
    ft.append(goBtn, whyLine);
    form.appendChild(ft);
    form.addEventListener("submit", (ev) => { ev.preventDefault(); book(form); });
    foot();
    return form;
  };
  /* a question asked after the week is drawn rides along too */
  const ridesNow = () => { if (S.week && !S.week.down && !S.booked && S.wkOpen) { const c = wk.querySelector(".fd-claim"); if (c) { const n = claim(); c.replaceWith(n); } } };

  const book = async (form) => {
    if (!S.picked || S.sending) return;
    const name = F.name.trim(), email = F.email.trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      S.why = name ? "That email address looks wrong." : "A name, so I know who I’m meeting.";
      foot();
      return;
    }
    S.sending = true; S.why = ""; foot();
    /* the questions asked on the desk, as /api/book takes a transcript:
       they reach the thread and his alert ("They had asked: ...") */
    const transcript = S.turns.map((t) => t.q).slice(0, 24);
    let j = null, status = 0;
    try {
      const r = await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ at: S.picked, name, email, note: F.note.trim() || undefined, company: form.company.value, transcript }) });
      status = r.status; j = await r.json();
    } catch (e) { j = null; }
    S.sending = false;
    if (j && j.ok) {
      const done = el("div", "fd-done");
      done.appendChild(el("p", "fd-done-h", "Booked. 30 minutes" + (j.when ? ", " + esc(j.when) : "") + "."));
      done.appendChild(el("p", "fd-done-s", "A confirmation is on its way to your inbox." + (j.token ? " You can add anything else to the thread before we talk." : "")));
      if (j.token) { const p = el("p", "fd-done-s"); const a = el("a", "", "Open the thread"); a.href = "/thread/" + j.token; p.appendChild(a); done.appendChild(p); }
      S.booked = done;
      drawWeek();
      return;
    }
    /* the race is the one failure worth showing on the week as well as
       in words: the time they were looking at goes */
    if (status === 409) { S.gone.add(S.picked); S.picked = null; S.why = (j && j.why) || T.failed; drawWeek(); return; }
    S.why = (j && j.why) || T.failed;
    foot();
  };

  /* ── the doors ── */
  /* the cover: a line under the statement, set as the statement's grey
     half, that takes a question. The cover is drawn by script and drawn
     again on a resize, so the line goes back whenever it has gone, with
     whatever was typed in it. */
  const door = () => {
    const say = document.querySelector("#focus .rest > .say");
    if (!say || say.parentElement.querySelector(".fd-door")) return;
    const f = el("form", "fd-door");
    /* a textarea, so a long question wraps under the statement the way
       the statement wraps, rather than sliding out of sight */
    const i = el("textarea"); i.rows = 1; i.maxLength = 300; i.placeholder = T.door; i.value = S.draft;
    i.setAttribute("enterkeyhint", "send"); i.setAttribute("aria-label", "Ask about the work");
    i.style.fontSize = say.style.fontSize || getComputedStyle(say).fontSize;
    const fit = () => { i.style.height = "auto"; i.style.height = i.scrollHeight + "px"; };
    i.addEventListener("input", () => { S.draft = i.value; fit(); });
    i.addEventListener("keydown", (ev) => {
      ev.stopPropagation();
      if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); f.requestSubmit(); }
    });
    f.appendChild(i);
    f.addEventListener("submit", (ev) => { ev.preventDefault(); const q = i.value.trim(); if (!q) return; i.value = ""; S.draft = ""; fit(); i.blur(); open(); put(q, true); });
    say.insertAdjacentElement("afterend", f);
    requestAnimationFrame(fit);
  };
  /* the byline: "Book 30 minutes" after LinkedIn, as the plain index's
     tail has always said it */
  const byline = () => {
    const by = document.querySelector("#focus .rest > .by");
    if (!by || by.querySelector(".fd-by")) return;
    const a = el("a", "fd-by", esc(T.byline)); a.href = "#desk/book";
    a.addEventListener("click", (ev) => { ev.preventDefault(); open("book"); });
    by.appendChild(a);
  };
  /* the index: an entry under About after Signal, made from Signal's own
     so it is set exactly as its neighbours are. It carries no entry
     number, so the index's hover and click pass it by. */
  const entry = () => {
    const sig = document.querySelector('#idx a.e[href="#study/signal"]');
    if (!sig || sig.parentElement.querySelector(".fd-e")) return;
    const e = sig.cloneNode(true);
    e.classList.add("fd-e"); e.removeAttribute("data-i"); e.href = "#desk";
    const t = e.querySelector(".t"), dk = e.querySelector(".dk");
    if (t) t.textContent = T.entry[0];
    if (dk) dk.textContent = T.entry[1];
    e.addEventListener("click", (ev) => { if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; ev.preventDefault(); open(); });
    sig.insertAdjacentElement("afterend", e);
    const n = sig.closest("section") && sig.closest("section").querySelector(".eh .n");
    if (n && /^\d+$/.test(n.textContent.trim()) && !n.dataset.fd) { n.textContent = String(+n.textContent.trim() + 1); n.dataset.fd = "1"; }
  };
  const doors = () => { door(); byline(); entry(); };
  let mt = 0;
  const mo = new MutationObserver(() => { cancelAnimationFrame(mt); mt = requestAnimationFrame(doors); });
  ["focus", "idx"].forEach((id) => { const n = document.getElementById(id); if (n) mo.observe(n, { childList: true, subtree: true }); });
  doors();

  window.FRONT_DESK = { open, close, put, get turns() { return S.turns; } };
})();
