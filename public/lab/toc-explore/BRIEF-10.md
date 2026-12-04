# The index as rooms (8 Nov 2026): round ten of the TOC explorations

Read `BRIEF-8.md` in this folder first (what the index is, what must survive, the kit, the shoot tool, the house rules), then `BRIEF-9.md` (the flip). Everything there still holds unless this brief changes it.

## Where we are

Round eight turned the index (the left half of reckon.house) into magazine spreads. Round nine pushed the one he liked (Credits) eight ways. His favourite became **Count II** (`cr-count2/`, open it: `http://localhost:3000/lab/toc-explore/cr-count2/index.html`, read its `index.html` header, `count.js`, `count.css`, `count2.css`). These calls from it are now settled and carry into this round:

- **The byline and the statement open the index**, together ("Work by Jeremy Prasatik", email, LinkedIn, then "This is an index of design across brand, product and place." and its grey second sentence). The cover on the right keeps only its black at rest.
- **Section heads are whole words**, never broken mid-word.
- **Avenir Next is the main face.** Bodoni Moda is only for a big highlight (giant numerals, a readout), never for sentences, decks, ledes or small counts. His words: "let's keep avenir next as the main used font and the serif as only the big highlight font".
- **A Selected work section** shows the six featured studies (`TOC.featuredStudies`) as real features: discipline, picture, name, sentence, kind.
- **Years sits low** in the order ("the bigger sections are more important"). About, Tools and Worked With are small too.
- **A study's big readout is never its year** ("sometimes it can make things even feel old"). Count II shows its own figure or its kind instead.
- He edits by hand at times: semibold (600) headings, light grey for big numerals, looser leading in runs. Lean that way.

## The ask, in his words (8 Nov)

> "how would you take the TOC side and make it work as a system with how we've designed the case studies? right now it's small columns, small thumbnails - case studies are more rows, block sections. larger type like we've done, maybe some full bleed images mixed in too - push the 'experience' portion even more. i also think we push the interactivity - movement, parallax, large and small animations, micro animations, icons, UI elements maybe (accordions, sliders, etc). app meets editorial layout funness! i attached a bunch of inspiration - let's keep pushing it and explore!"

So the index and the case studies should read as **one system**. The index stops being small columns and small thumbnails and becomes rows and block sections, with the rooms' large type and full-bleed pictures, and it becomes something you use: it moves, it responds, it has controls.

## The case studies (the rooms): look at these first

Shots of three live rooms at 1512 are in `ref-10/` (`room-arc-0..5.png`, `room-hill-country-kitchen-0..5.png`, `room-sally-os-0..5.png`; the room is the right half). Count II for comparison: `ref-10/count2-1512.png`, `ref-10/count2-scroll-1.png`. The rooms' grammar:

- A full-bleed cover picture, then the study's name **huge** (Avenir Next Medium, about 80 to 90px, tight leading), then a **two-tone statement** at about 26px: the first sentence in ink, the rest in grey, with small pictures set inline in the line of text.
- Sections: a small label ("The Materials"), a two-tone statement line, then the body at 13px, then pictures: a pair at one height, a single plate across the measure, full-bleed plates.
- Two type styles only, statement and body ("Rooms carry two type styles, the big statement and the 13px body; copy under any head is body, no middle sizes"). Interest comes from scale, not weight.
- A thin running head bar with the room's name, its section numbers (01 02 03 ...) and Close.
- The room's own styles live in `/Volumes/ReckonHouse/RHS/OS/public/lab/density/study-panel.css` (read it for real values: sizes, leading, gaps, the inline-picture treatment). **Do not edit it**; copy values.

## His nine references

`inspo-10/`, look at each at full size:

1. `1-magazine-bleed-pages.png`: full-bleed photographs with huge condensed type over them, page numerals, two text columns over the picture.
2. `2-v-over-photo.png`: one giant letter over a portrait, a caption set in black highlight bars, a multiple-exposure picture.
3. `3-kobe-letters-script.png`: giant sans letters with a script letter crossing a portrait cut-out, a coloured ground, date numerals, a tiny menu.
4. `4-mecha-tags-rows.png`: tags joined by a connector line (a box and a pill), a serif statement, a wireframe drawing, numbered rows ("01 TOMORROW RECYCLING ... MORE").
5. `5-manifesto-bands.png`: condensed heavy caps, centred blocks, hand-drawn doodles in the type, a black band with huge caps.
6. `6-filter-grid-list.png`: an app's filter as text (Club, Music, Quiz), a Reset pill, a Grid / List toggle, full pictures with "No. 4".
7. `7-big-event-rows.png`: very large grotesque text rows, a picture with captions sitting on it.
8. `8-services-list.png`: "(Services)" label then a big statement, a picture, then a big list of services, a black button with an arrow.
9. `9-swdl-app-editorial.png`: an editorial app: square-bullet labels, small mono capitals, bold heads, boxed filter tags (ARTICLE, VIDEO, PODCAST), result rows with thumbnails, back buttons, full-bleed pictures, black and white screens.

## What this round may use (new)

- **UI elements:** filters and filter chips, Reset, a Grid / List toggle, segmented controls, accordions, sliders or scrubbers, tabs, tags joined by connector lines, buttons with arrows, back links. They must work (real `<button>`s, keyboard-reachable), never fight the cross-reference hover, and never hide an entry for good: a filter or a closed accordion may tuck entries away, but every one of the 233 must be reachable and become a hover target when shown. Say in your header which entries start hidden and how a reader reaches them.
- **Microcopy:** one-word control labels are allowed (All, Filter, Reset, Grid, List, Open, Close, More, Back, Next). Name every one you add in your header. Still no new sentences, taglines or descriptions: the site's own words only.
- **Icons:** inline stroke SVG only (arrows, plus and minus, chevrons, a close cross, a square bullet), drawn at one stroke weight. No emoji, no icon fonts.
- **Motion:** he is asking for more of it now: parallax, scroll-driven reveals, pictures that grow from a thumbnail to full bleed, counters that count, lines that draw, cursor-following previews, micro-animations on hover and press. Keep it crafted (easing, timing, distance), let it serve the type, and respect `prefers-reduced-motion`. Scroll-driven CSS (`animation-timeline: view()` / `scroll()`) and sticky positioning work in his browser (Dia, Chromium). Call `STAGE.redraw()` whenever your motion moves a lit entry.
- **Full-bleed pictures** inside the index half: use each study's own pictures (`pic`, `pic2` with their sizes). A picture full-bleed across the half should be the larger file: swap `@384` for `@768` in the path where one exists (check the file exists under `/Volumes/ReckonHouse/RHS/OS/public`), and never show a picture larger than its pixels allow (native width ÷ 2 is the largest honest CSS width).
- **Colour:** still no colour coding of categories. A study's own colour (`studies[k].fill`) may be used as a ground when that study is the subject (its feature, its hover), the way the rooms use a study's palette. Black bands are fine.

## House rules (unchanged)

Write only inside your own concept folders under `/Volumes/ReckonHouse/RHS/OS/public/lab/toc-explore/`. Do not edit `kit/`, `_starter/`, `cr-count2/`, `index.html`, `live/`, another concept's folder, anything under `public/lab/density/` (the live site) or anything outside `public/lab/toc-explore/`. No git. No network. Every one of the 233 entries stays a `data-key` hover target (reachable as above). Print Work labels, never `studies[k].title`. Wires through `kit/stage.js` to the right side, restyled in your type. No em dashes anywhere a reader sees. Nothing under 9px. Every concept must read as designed with `?flip=1` too. The dev server at `localhost:3000` is already running: do not start, stop or restart it. You may start from a copy of `cr-count2/` or from `_starter/`.

## How to work

Build, shoot, look at every shot at full size, fix. **At least three rounds per concept**, each shooting normal and flipped. Motion and UI do not show in stills: write a small Playwright script of your own (see the shoot tool for how to launch Chromium from `node_modules/playwright-core`) that clicks your controls, opens an accordion, moves a slider, hovers, and shoots each state. Check by script that all 233 unique keys are present and that each hidden one can be shown.

## Report back

A short final message. Per concept: id, a one or two word name, the idea in one plain sentence for the room's caption (no em dashes), which references and which room traits it uses, the controls and motions it has, any one-word labels added, the faces, its height in screens at 1512x945, the best three shot paths (one flipped, one showing a control in use), and anything rough you know about.
