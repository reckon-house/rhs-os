"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { projects, type Project } from "@/data/projects";
import { railCategories } from "@/data/rail-categories";
import { closeStudy, trackStudyReturn } from "@/lib/study-close";
import styles from "./Masthead.module.css";

/* ── THE MARK NAMES THE LINE, HERE TOO ────────────────────────────
   The board's mark lists the shelves standing open beside it —
   "Reckon*House Interiors / Campaigns", the one in view in the heavier
   weight, each name a door. A study is one shelf's contents held open,
   so the bar says the same thing in the same grammar: the lines this
   study sits on, then the study.

   THE LINES ARE THE BOARD'S FIVE, and membership is read the way the
   board reads it: five of them off the study's own tags, and Apps off
   the list in rail-categories, which is the one shelf the corpus
   cannot separate by tag alone. Each is a door back to the board with
   that shelf standing open, which is what /#line/<tag> does (24 Dec
   2026: ?open=shelf: was the old board's address for it, and the
   homepage that replaced the board ignores it). */
const LINES: [string, string][] = [
  ["Digital", "digital"],
  ["Apps", "app"],
  ["Campaigns", "creative"],
  ["Branding", "branding"],
  ["Interiors", "interiors"],
];
const APP_IDS = new Set(
  railCategories.find((c) => c.query === "app development")?.ids ?? []
);
const onLine = (p: Project, tag: string) =>
  tag === "app" ? APP_IDS.has(p.id) : (p.tags as string[]).includes(tag);

/* ------------------------------------------------------------------ */
/*  Masthead                                                           */
/*                                                                     */
/*  The Pressing C top bar, ported from public/lab/swiss-spread.html:  */
/*    • 54px sticky bar — the wordmark, alone, left. Full-bleed past   */
/*      main's gutters via hero-breakout math.                         */
/*    • The burn pill: a backdrop-filter lens behind the type, driven  */
/*      by a heat value that climbs while the page scrolls and decays  */
/*      in three stages after it stops. Invisible over flat cream;     */
/*      over photography it goes off.                                  */
/*    • Dark-zone reversal: ink flips to paper while any               */
/*      [data-nav-dark] element overlaps the bar's band, crossfaded    */
/*      by the module's 0.28s color transition.                        */
/*                                                                     */
/*  Mount it as a direct child of SmoothScroll's content div, before   */
/*  {children} — sticky pins against <main>, the Lenis scroller, and   */
/*  a per-page wrapper would end the stick at that page's bounds.      */
/* ------------------------------------------------------------------ */

export function Masthead() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const burnRef = useRef<HTMLDivElement>(null);
  const [overDark, setOverDark] = useState(false);
  const router = useRouter();

  /* the page a study's close goes back to, kept as the routes change
     (src/lib/study-close.ts) */
  useEffect(() => {
    trackStudyReturn(pathname ?? "");
  }, [pathname]);

  // ── The nav-burn heat driver, values straight from the prototype. ──
  useEffect(() => {
    const burn = burnRef.current;
    if (!burn) return;

    // Under prefers-reduced-motion the burn stays cold: heat pinned to 0,
    // the driver never writes, and the pill rests at the stylesheet's
    // neutral filter values. The reversal driver below still runs —
    // legibility over the dark footer is not motion.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReducedChange = () => {
      if (!reduced.matches) return;
      // Drop the inline styles so the module's rest state shows through.
      burn.style.backdropFilter = "";
      burn.style.removeProperty("-webkit-backdrop-filter");
      burn.style.background = "";
    };
    reduced.addEventListener("change", onReducedChange);

    let heat = 0;
    let lastScroll = 0;
    let raf = 0;

    const onInput = () => {
      lastScroll = Date.now();
    };

    // The page scrolls inside <main>, which Lenis owns in wrapper mode —
    // it animates native scrollTop, so scroll events fire there. A bare
    // window "scroll" listener never fires in this shell. wheel/touchmove
    // on window catch the gesture a beat before the scroller moves.
    const main = document.querySelector("main");
    main?.addEventListener("scroll", onInput, { passive: true });
    window.addEventListener("wheel", onInput, { passive: true });
    window.addEventListener("touchmove", onInput, { passive: true });

    const tick = () => {
      raf = requestAnimationFrame(tick);
      // The VisibilityPause convention: freeze while html[data-paused] is
      // set, so a backgrounded tab spends nothing on the burn.
      if (document.documentElement.hasAttribute("data-paused")) return;
      if (reduced.matches) {
        heat = 0;
        return;
      }

      // Three stages: climb hard while moving, hold with a slow bleed for
      // two seconds after you stop, then fade out properly. The middle
      // stage is what stops it flickering on and off during short bursts.
      const since = Date.now() - lastScroll;
      if (since < 500) heat += (1 - heat) * 0.06;
      else if (since < 2500) heat += (0 - heat) * 0.015;
      else heat += (0 - heat) * 0.03;
      if (heat < 0.005) heat = 0;

      const sat = 1 + heat * 7;
      const con = 1 + heat * 2;
      const blr = heat * 4;
      const css = `blur(${blr}px) saturate(${sat}) contrast(${con})`;
      // CSS-native filters work on all browsers; the SVG displacement is
      // progressive enhancement. Safari cannot resolve the url() reference
      // in backdrop-filter, so the -webkit- property skips it (the same
      // guard NavRail ships).
      burn.style.backdropFilter = `url(#mastheadMelt) ${css}`;
      burn.style.setProperty("-webkit-backdrop-filter", css);
      burn.style.background = `rgba(243, 240, 237, ${0.05 + heat * 0.1})`;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      reduced.removeEventListener("change", onReducedChange);
      main?.removeEventListener("scroll", onInput);
      window.removeEventListener("wheel", onInput);
      window.removeEventListener("touchmove", onInput);
    };
  }, []);

  // ── The nav reverses over dark ground. Ink type is invisible on the
  // black footer; rather than sampling pixels, dark blocks declare
  // themselves with [data-nav-dark] and this checks whether any of them
  // currently overlaps the bar. Scroll-driven with an rAF debounce, the
  // same sampling shape as NavRail's overDark driver. ──
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;

    let raf = 0;
    // Starts null so the first check always commits, even when the answer
    // matches a previous route's stale state.
    let last: boolean | null = null;

    const check = () => {
      const nav = navRef.current;
      if (!nav) return;
      // The test is the nav's BAND, not its box: the burn pill is inset
      // from the bar's full height, and using the box flips the type a few
      // pixels before the dark edge actually arrives under it.
      const b = nav.getBoundingClientRect();
      const top = b.top + 6;
      const bot = b.bottom - 6;
      let hit = false;
      for (const el of Array.from(document.querySelectorAll("[data-nav-dark]"))) {
        const r = el.getBoundingClientRect();
        // A zero-height zone is a fill before it has risen; skip it.
        if (r.height < 2) continue;
        if (r.top < bot && r.bottom > top) {
          hit = true;
          break;
        }
      }
      if (hit !== last) {
        last = hit;
        setOverDark(hit);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };

    // Zones are queried fresh on every check, so re-running on route change
    // is all it takes to pick up a new page's dark blocks.
    check();
    main.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      main.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

/* ── THE BAR IS THE MARK ────────────────────────────────────────
     It carried a question field and the address, and both belonged to
     an older shape of the site. The field was a door dressed as a
     chat: it answered nothing here, it pushed the question to `/`,
     and since the board took `/` nothing there reads a `?q=`. The
     address left the homepage when the board's cover line took its
     slot, so a study was the last place still printing it; Connect
     holds it, on every page, with the rest of how to reach him.

     What is left is the mark, which is the door to the board, and the
     board is where the asking happens: its field is the page. The
     study's own way on is at its foot, a push past the end. */
  const study = pathname?.startsWith("/case-studies/")
    ? projects.find((p) => p.href === pathname) ?? null
    : null;
  const lines = study ? LINES.filter(([, tag]) => onLine(study, tag)) : [];
  const shelf = lines[0]?.[1];
  const family = shelf ? projects.filter((p) => onLine(p, shelf)) : [];
  /* the next one along the shelf, wrapping; a study with no page of
     its own is not an offer */
  const nextOnLine = study && family.length > 1
    ? family[(family.indexOf(study) + 1) % family.length]
    : null;
  const next = nextOnLine?.href ? nextOnLine : null;

  /* A PAGE OF COLUMNS DRAWS ITS OWN LINE. The daybook and /custom are
     laid out the way the board is, so they carry the board's cover
     line (the mark over the rail, the count over the last column), and
     a bar here would be a second masthead over the first. After every
     hook, so the order React counts never changes between routes. */
  if (
    pathname === "/daybook" ||
    pathname === "/custom" ||
    pathname === "/book"
  )
    return null;
  return (
    <>
      {/* The melt: turbulence displacing whatever the burn pill has behind
          it. Its own id — the id is namespaced so any future second burn surface cannot collide. */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter
          id="mastheadMelt"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.025"
            numOctaves="3"
            seed="8"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="2" result="smoothNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothNoise"
            scale="18"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <nav
        ref={navRef}
        /* id and is-rev are STABLE hooks, deliberately outside the CSS
           module. The homepage's own stylesheet and its driver both
           reach this bar — the question field travels into it — and a
           hashed class name is not something another file can name. */
        id="nav"
        className={[styles.nav, overDark && styles.rev, overDark && "is-rev"]
          .filter(Boolean).join(" ")}
      >
        <div ref={burnRef} data-burn className={styles.burn} aria-hidden="true" />
        {/* data-mark is a stable hook for the same reason id="nav" is:
            the homepage's field measures its travel against the
            wordmark's left edge, and a CSS-module class name is hashed
            at build time, so no other file can name it. */}
        {/* THE ASTERISKS ARE PART OF THE NAME. They were already the
            written form everywhere else — SITE_NAME is "Reckon*House",
            and the board says "Reckon*House is what gets made,
            House*Staples is what holds it up" — so the bar was the last
            place still spelling it as three loose words. The joint is
            what lets the name split two ways, which is the whole idea,
            and it only reads that way when it is set.

            aria-label because a screen reader says the glyph out loud.
            The name is three words to anyone listening. */}
        <span className={styles.lockup}>
          <Link
            href="/"
            /* / is a static page by rewrite, so a prefetch of it only 404s */
            prefetch={false}
            data-mark
            className={styles.mark}
            aria-label="Reckon House"
          >
            Reckon<i>*</i>House
          </Link>
          {study && (
            <span className={styles.fam}>
              {lines.map(([label, tag]) => (
                /* a plain anchor, not a Link: the board is a static
                   document and the row it stands up is read from the
                   address, so this is a page load by design */
                <a key={tag} href={`/#line/${tag}`}>
                  {label}
                </a>
              ))}
              <span className={styles.here}>{study.title}</span>
            </span>
          )}
        </span>
        {/* WHERE THE HOUSE WOULD GO NEXT, which is what the board's own
            study column offers in its head: the next study on this
            one's first line, wrapping at the end of the shelf. The
            board picks its next off the visit's trail; a page has no
            trail, so the shelf's own order stands in. */}
        {study && (
          /* THE WAY OUT, THEN THE WAY ON. The board's study column heads
             itself with the study's × and then Next, and the page says
             the same two things in the same order. Close is a button,
             not a link: where it goes is decided when it is pressed. */
          <span className={styles.ways}>
            <button
              type="button"
              className={styles.close}
              onClick={() => closeStudy((href) => router.push(href))}
              aria-label="Close the case study"
            >
              Close<span className={styles.x} aria-hidden="true">&times;</span>
            </button>
            {next && (
              /* a Link, unlike the lines beside the mark: this one stays
                 inside the app, where the router keeps the scroller and
                 the route's own transition. Those go to the board, which
                 is a static document. */
              <Link className={styles.next} href={next.href!}>
                <span className={styles.g}>Next:</span> {next.title}
              </Link>
            )}
          </span>
        )}
      </nav>
    </>
  );
}
