"use client";

/* ── PressingTransition ─────────────────────────────────────────────
 * The site's page transition: white curtain down, black curtain up
 * over it, then the black lifts from the bottom to reveal the page
 * that was loaded underneath. The name of what is arriving repeats
 * down both panels, and inverts with them.
 *
 * IT LIVES IN THE SHELL, and that is the whole point of this file. The
 * sequence was written in the homepage's lab and stayed there, so it
 * only ran for links inside the homepage, and it ended on
 * `location.href` — a full document load, which throws away everything
 * React had. Every other link on the site got the older BurnMelt
 * overlay instead, and on the homepage BOTH fired: BurnMelt listens on
 * document in the capture phase, so it caught the same click, burned,
 * and pushed a route while the curtain was still running. The arriving
 * page then played BurnMelt's fade-in on top of the reveal. That is
 * the "mixed with the old burn" this replaces.
 *
 * THE SEQUENCE OWNS THE NAVIGATION. Beats one and two run on the page
 * being left; the route is pushed under full black, where nothing is
 * visible to swap; beat three runs on the page that arrived. Nothing
 * else may cover the screen at any point, so BurnMelt is gone.
 *
 * AND IT ALWAYS RUNS TO LENGTH. A prefetched route resolves in a few
 * milliseconds, which would snap the black open before the eye has
 * registered it was ever closed, so the reveal waits on a floor as
 * well as on the router. At the other end, a heavy route holds the
 * black for seconds, and a still page under a still curtain reads as
 * a hang — so the stack redraws itself while it waits, and a lap is
 * never cut short. That redraw is a KEYFRAME ANIMATION rather than a
 * timer, and the difference is the whole reason it works: while a
 * heavy route commits, the main thread is gone, so a JavaScript loader
 * freezes exactly when it is needed. The compositor does not care.
 * A ceiling gives the page back if the route never arrives at all.
 */

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { registerCurtain, holdArrivals, releaseArrivals } from "@/lib/curtain";
/* THE CURTAIN BRINGS ITS OWN STYLES. They lived in the homepage's
   stylesheet, so a page that did not load that sheet (the daybook, the
   case studies) drew black words on a black panel, never lapped, and
   blinked instead of lifting. Generated from the lab by port-home.mjs,
   imported here because this is the one component on every route. */
import "./pressing-curtain.css";

/** How far apart the stacked lines arrive, and leave. Arriving is the
 *  flourish; leaving should not hold the page up. */
const STEP_IN = 0.03;
const STEP_OUT = 0.02;
/** The floor under the black. Long enough to read as a held beat. */
const HOLD_MIN_MS = 520;
/** Tail after a stagger's last line starts, covering its own duration. */
const IN_TAIL_MS = 360;
const OUT_TAIL_MS = 260;
/** The ceiling. A route that never arrives still gives the page back. */
const HOLD_MAX_MS = 4000;
/** Per-beat safety, in case a transitionend never fires (hidden tab). */
const BEAT_MAX_MS = 1400;
/** A STUDY'S OLD ADDRESS IS A DOCUMENT LOAD (24 Dec 2026). /case-studies/<slug>
 *  is a redirect to the study's room on the homepage, /#study/<key>, and
 *  the room's name is the part after the #. Pushed through the router the
 *  address is fetched as a route first; the fetch follows the redirect,
 *  the # is lost on the way, and the reader lands on the bare cover. That
 *  was every work tile and chip on /custom and every study link on the
 *  daybook. These leave the way a plain link does: the browser follows
 *  the redirect itself and keeps the room. */
const DOC = /^\/case-studies\/[a-z0-9-]+\/?(?:[?#]|$)/;


export function PressingTransition() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  /** Resolved by the pathname effect when the document has actually
   *  swapped, so the reveal is keyed to the real thing rather than to
   *  an optimistic timer. */
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (arrived.current) {
      arrived.current();
      arrived.current = null;
    }
  }, [pathname]);

  /* ── THE PAGE THAT ARRIVED OWNS BEAT 3 ────────────────────────────
     The site's own links push a route under full black and this
     component lifts it, all in one document. A link from OUTSIDE React
     — the lab board is a static page, so its "Full case study" is a
     real navigation — ends the leaving page at full black and lands
     here with nothing to lift, so the study blinked in.

     The head script has already drawn that curtain, lines and all,
     before this document could be seen, so there is nothing to build
     and nothing to place: hold it long enough to read as a curtain
     rather than a flash, then lift it. Arrivals are held while it
     does, so the study's own headline reveals AFTER the black is gone
     instead of behind it. */
  useEffect(() => {
    const cover = document.getElementById("ptArrive");
    /* CLAIMED BEFORE ANYTHING IS AWAITED. The head script lifts the
       cover on its own timer if nothing claims it, since its removal
       used to depend on this effect running at all (layout.tsx). This
       is the effect running, so the timer stands down and the lift
       below plays. */
    if (cover) cover.dataset.owned = "1";
    /* the gate is held by the flag from the first import, so every way
       out of here has to open it */
    const give = () => {
      cover?.remove();
      document.documentElement.classList.remove("pt-arriving");
      releaseArrivals();
    };
    if (!cover) {
      give();
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      give();
      return;
    }

    let done = false;
    let alive = true;
    holdArrivals();
    const black = cover.querySelector<HTMLElement>(".ptb");
    const finish = () => {
      if (done) return;
      done = true;
      give();
    };

    /* The same three moves the site makes for its own routes, in the
       same order: hold the floor so a fast arrival cannot snap the
       black open before the eye has registered it closed; let the lap
       finish so no line is caught mid-flight; reverse the delays so
       they leave from the bottom, which is the direction the lifting
       clip removes them in. */
    void (async () => {
      await new Promise((r) => setTimeout(r, HOLD_MIN_MS));
      await painted();
      if (!alive) return;
      await stopWaiting(cover);
      if (!alive) return;
      let lines = 0;
      cover.querySelectorAll<HTMLElement>(".ptstack").forEach((stack) => {
        lines = stack.children.length;
        Array.from(stack.children).forEach((line, i) => {
          (line as HTMLElement).style.setProperty(
            "--d",
            ((lines - 1 - i) * STEP_OUT).toFixed(3) + "s"
          );
        });
      });

      /* Beat 3 is over when BOTH the curtain and the last line are
         done. Waiting only on the curtain removes the cover while
         lines are still leaving. play()'s own ending, on the cover. */
      const outMs = (lines - 1) * STEP_OUT * 1000 + OUT_TAIL_MS;
      await Promise.all([
        beat("pt-3", black as Element, cover),
        new Promise((r) => setTimeout(r, outMs)),
      ]);
      finish();
    })();

    return () => {
      alive = false;
      finish();
    };
    /* once, on the document that arrived */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** One beat: add the class, wait for the PANEL's own transition.
   *  transitionend bubbles, so every stacked line inside reports too —
   *  without the target check the first line to land ends the beat and
   *  the sequence collapses to about a third of its length. */
  const beat = useCallback((cls: string, el: Element, on?: HTMLElement) => {
    const root = on || rootRef.current!;
    return new Promise<void>((resolve) => {
      let done = false;
      const end = (e?: Event) => {
        if (done || (e && e.target !== el)) return;
        done = true;
        el.removeEventListener("transitionend", end);
        resolve();
      };
      el.addEventListener("transitionend", end);
      root.classList.add(cls);
      setTimeout(end, BEAT_MAX_MS);
    });
  }, []);

  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  /* Stop the wait animation only at a lap boundary, so no line is
     caught mid-flight. The first line has no delay, so it laps first;
     the keyframes hold their settled state long enough that when it
     does, every staggered line behind it is settled too. */
  const stopWaiting = useCallback((root: HTMLElement) => {
    return new Promise<void>((resolve) => {
      if (!root.classList.contains("pt-wait")) return resolve();
      const first = root.querySelector<HTMLElement>(".ptw .ptstack .ptl");
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        first?.removeEventListener("animationiteration", finish);
        root.classList.remove("pt-wait");
        resolve();
      };
      first?.addEventListener("animationiteration", finish);
      /* a floor under the boundary wait: one lap, plus the stagger */
      setTimeout(finish, 2000);
    });
  }, []);

  /* PAINTED, not merely committed. A route commits its pathname while
     it may still have thousands of nodes left to draw, and the same is
     true of a React state swap under the black: setState resolves long
     before the browser has put anything on the glass. Two frames after
     the commit it has. The timeout keeps a page that never settles
     from holding the screen. */
  const painted = () =>
    new Promise<void>((resolve) => {
      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        resolve();
      };
      requestAnimationFrame(() => requestAnimationFrame(go));
      setTimeout(go, 900);
    });

  /* THE CHANGE ITSELF IS A PARAMETER. It was always router.push, which
     is why the sequence could only ever be a navigation; a daybook
     filter rebuilds a list and changes no route, and had to grow its
     own quieter animation to get the same beat. Now the push is one
     commit among others. See src/lib/curtain.ts. */
  const play = useCallback(
    async (title: string, sub: string, commit: () => void | Promise<void>) => {
      const root = rootRef.current;

      /* THE COMMIT HAPPENS EITHER WAY. Both of these used to be plain
         returns, which was safe while the only commit was a navigation
         the click handler had already declined to intercept. It is not
         safe now: a commit that is also a state change would simply be
         dropped, and a filter would light up with the list unchanged
         behind it. No curtain is a missing animation; no commit is a
         broken page.

         Reduced motion lands here for non-link callers only. A link
         never reaches play() at all under it, because the click handler
         leaves the anchor alone and lets the browser navigate. */
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!root || busy.current || reduced) {
        await commit();
        return;
      }
      busy.current = true;

      /* What is loading, repeated until it fills the page. The count is
         MEASURED rather than fixed: a line is whatever the type
         actually renders at, so the stack fills a phone and a display
         alike. */
      const stacks = [
        root.querySelector<HTMLElement>(".ptw .ptstack")!,
        root.querySelector<HTMLElement>(".ptb .ptstack")!,
      ];
      stacks.forEach((el) => (el.innerHTML = ""));
      const probe = document.createElement("span");
      probe.className = "ptl";
      probe.style.cssText = "position:absolute;visibility:hidden;opacity:1";
      probe.textContent = title || "—";
      /* The probe carries the SUB too, because the line that has to fit
         is the whole line. Measuring the title alone said a name fitted
         while the category beside it ran off the edge. */
      if (sub) {
        const t = document.createElement("span");
        t.className = "sub";
        t.textContent = "  " + sub;
        probe.appendChild(t);
      }
      stacks[0].appendChild(probe);
      const lineH = probe.getBoundingClientRect().height || 44;

      /* ── AND THE SIZE IS MEASURED, not just the count ──────────────
         nowrap is what makes each repeat one line, so a line too wide
         for the screen does not wrap, it is cut — which on a phone is
         every long name: "Sally Marketing OS Product design,
         engineering" runs about 430px at the clamp's 20px floor inside
         375px of glass.

         So the type is scaled to the longest line rather than trusted
         to a clamp that cannot know how long a project's name is. Down
         only: a short name keeps the size the stylesheet asked for. */
      /* THE CONTENT BOX, not clientWidth. clientWidth INCLUDES padding,
         and the stack carries a gutter: measured at 375 while the line
         it holds had 335 to live in. Scaling against the wrong number
         fit the line to the box it was compared with and overflowed
         the box it was actually in, by exactly the padding. */
      const sc = getComputedStyle(stacks[0]);
      const stackW = Math.max(
        1,
        (stacks[0].clientWidth || window.innerWidth) -
          (parseFloat(sc.paddingLeft) || 0) -
          (parseFloat(sc.paddingRight) || 0)
      );
      const lineW = probe.scrollWidth;
      const cssSize = parseFloat(getComputedStyle(probe).fontSize) || 20;
      probe.remove();

      /* A floor, because a very long name scaled to fit outright would
         set the whole curtain in something unreadable. Below it the
         CATEGORY goes instead: the name is the thing the reader needs
         and the category is the part that can be spared. */
      /* 14, measured rather than picked. At 15 exactly two of the
         thirty cards on the site lost their category — A.R.C. wanting
         15.0 and Robert Rodriguez 14.7 — which is a real loss of
         information to save three tenths of a pixel. At 14 every card
         keeps its category, and the name alone was verified to fit at
         full size for all thirty, so the drop below can never leave a
         line that still overruns. */
      const MIN = 14;
      let size = cssSize;
      let dropSub = false;
      if (lineW > stackW && stackW > 0) {
        size = cssSize * (stackW / lineW);
        if (size < MIN) {
          size = cssSize;
          dropSub = true;
        }
      }
      stacks.forEach((el) => {
        el.style.setProperty("--ptfs", size.toFixed(2) + "px");
        el.classList.toggle("pt-nosub", dropSub);
      });

      const gut =
        parseFloat(
          getComputedStyle(root).getPropertyValue("--gut")
        ) || 40;
      const avail = window.innerHeight - gut * 2;
      const lines = Math.max(3, Math.round(avail / lineH));
      stacks.forEach((el) =>
        el.style.setProperty("--ptlh", (avail / lines).toFixed(2) + "px")
      );
      for (let i = 0; i < lines; i++) {
        stacks.forEach((el) => {
          const line = document.createElement("span");
          line.className = "ptl";
          line.style.setProperty("--d", (i * STEP_IN).toFixed(3) + "s");
          line.textContent = title || "";
          if (sub) {
            const t = document.createElement("span");
            t.className = "sub";
            t.textContent = "  " + sub;
            line.appendChild(t);
          }
          el.appendChild(line);
        });
      }

      /* ── AND THEN CHECK THE REAL ONE ──────────────────────────────
         Everything above is a prediction made from a probe. This is
         the correction, measured on the line that actually rendered:
         if it still overruns, shrink by exactly the ratio it overran
         by. It costs one layout read and it is what makes this hold
         for names nobody has written yet — the probe can be wrong
         about the box, about the font that had loaded, about anything,
         and the rendered line cannot. */
      const real = stacks[0].querySelector<HTMLElement>(".ptl");
      if (real && real.scrollWidth > stackW + 1) {
        const corrected = size * (stackW / real.scrollWidth);
        if (corrected >= MIN) {
          size = corrected;
        } else {
          size = cssSize;
          dropSub = true;
        }
        stacks.forEach((el) => {
          el.style.setProperty("--ptfs", size.toFixed(2) + "px");
          el.classList.toggle("pt-nosub", dropSub);
        });
      }

      const white = root.querySelector(".ptw")!;
      const black = root.querySelector(".ptb")!;
      root.classList.add("pt-run");
      /* Commit the lines' start state before the class that animates
         them. Built and revealed in the same task, they have never
         been rendered hidden, so there is nothing to transition FROM
         and all of them arrive at once. Reading layout forces the
         frame. */
      void (root as HTMLElement).offsetHeight;

      await beat("pt-1", white); /* white falls */
      await beat("pt-2", black); /* black rises over it */

      /* ── the swap, under full black ──
         Nothing is visible here, which is the only safe place to
         change the document. The wait is on the real arrival AND a
         floor, so a prefetched route cannot snap the black open before
         it has registered as closed, and a stalled one cannot hold the
         screen forever. */
      /* The class goes on BEFORE the commit. Once React starts
         committing a heavy route the main thread is gone, and a class
         added after that would not land until the work was already
         over. Started here, the compositor carries it straight
         through. */
      root.classList.add("pt-wait");

      /* painted() is applied HERE and not inside each commit, so
         "on screen" is guaranteed once for every kind of change rather
         than being a thing each caller has to remember. A setState
         resolves long before the browser has drawn it. */
      let ready = false;
      void Promise.resolve(commit())
        .then(painted)
        .then(() => {
          ready = true;
        });

      /* the floor: a prefetched route must not snap the black open
         before the eye has registered it closed */
      const started = performance.now();
      await wait(HOLD_MIN_MS);
      /* then simply wait. The stack is redrawing itself on the
         compositor the whole time, so this loop does nothing but
         watch the clock — which is the point: on a heavy route it
         does not get to run at all for a while. */
      while (!ready && performance.now() - started < HOLD_MAX_MS) {
        await wait(80);
      }
      arrived.current = null;
      /* let the lap finish before the reveal */
      await stopWaiting(root as HTMLElement);


      /* The arriving page starts at its own top, and it has to happen
         while the black is still down or the jump is visible. */
      document.querySelector("main")?.scrollTo({ top: 0, behavior: "auto" });

      /* Reverse every line's delay before the last beat: they leave
         from the bottom, which is the direction the lifting clip
         already removes them in. Per stack, not across both —
         querySelectorAll returns document order, so indexing across
         the pair would give the two panels different sequences and
         break their registration. */
      stacks.forEach((stack) => {
        Array.from(stack.children).forEach((line, i) => {
          (line as HTMLElement).style.setProperty(
            "--d",
            ((lines - 1 - i) * STEP_OUT).toFixed(3) + "s"
          );
        });
      });

      /* Beat 3 is over when BOTH the curtain and the last line are
         done. Waiting only on the curtain resets the overlay while
         lines are still leaving, and hiding the panel cuts the stagger
         off mid-flight. */
      const outMs = (lines - 1) * STEP_OUT * 1000 + OUT_TAIL_MS;
      await Promise.all([
        beat("pt-3", black),
        new Promise((r) => setTimeout(r, outMs)),
      ]);

      root.className = "pt";
      busy.current = false;
    },
    [beat, stopWaiting]
  );

  /* THE NAVIGATION, AS A COMMIT. The arrival promise is armed BEFORE
     the push, because a prefetched route can resolve inside it. */
  const goTo = useCallback(
    (href: string) => () => {
      /* under full black, so nothing is seen to swap; the promise never
         settles because this document is on its way out, and the
         ceiling gives the page back if the load never comes */
      if (DOC.test(href)) {
        window.location.assign(href);
        return new Promise<void>(() => {});
      }
      const landed = new Promise<void>((resolve) => {
        arrived.current = resolve;
      });
      router.push(href);
      return landed.then(() => {
        arrived.current = null;
      });
    },
    [router]
  );

  /* Published for the leaves that want the sequence without a
     navigation. Registered on mount, withdrawn on unmount, and
     curtain() runs the commit bare when nothing is registered. */
  useEffect(() => registerCurtain(play), [play]);

  useEffect(() => {
    const reduce = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0) return;
      /* A modified click opens a new tab; the page being left should
         not draw a curtain over itself for it. */
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/")) return; /* external, hash, mailto */
      if (a.getAttribute("target") === "_blank") return;
      if (href === pathname) return;
      if (reduce()) {
        /* plain navigation, no curtain; a study's old address still has
           to be a document load, or Link pushes it and the room is lost */
        if (DOC.test(href)) {
          e.preventDefault();
          e.stopPropagation();
          window.location.assign(href);
        }
        return;
      }

      /* CAPTURE, and the event stops here. Next's <Link> attaches its
         own click handler to the anchor, so a document listener on the
         bubble phase runs after the route has already been pushed —
         which is exactly what happened: the curtain never played and
         the page simply changed. Capture runs document-first, and
         stopping propagation is what keeps Link from navigating out
         from under the sequence. */
      e.preventDefault();
      e.stopPropagation();
      /* The destination names itself. Work frames carry the project and
         its category in the label; anything else falls back to its own
         text, which is what a footer link or a filter would want. */
      const lbl = a.querySelector(".lbl");
      const sub = lbl?.querySelector(".sub")?.textContent?.trim() ?? "";
      const title =
        (lbl ? lbl.textContent?.replace(sub, "") : a.textContent)?.trim() ?? "";
      void play(title, sub, goTo(href));
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, play, goTo]);

  return (
    <div className="pt" id="pt" ref={rootRef} aria-hidden="true">
      <div className="ptw">
        <div className="ptstack" />
      </div>
      <div className="ptb">
        <div className="ptstack" />
      </div>
    </div>
  );
}
