import type { CaseStudy } from "@/lib/types";

const IMG = "/case-studies/sally-design-system";

/* His brief, 1 Oct 2026: "i have been working on a new digital design
   system for Sally - HP and email concepts. i want to show the full
   spectrum from type, color, scale, image vs graphics, templates, how i
   designed these to work with the internal AI tool so they are
   dynamically created via a request form with connections to the DAM,
   product tool and brand guidelines - it pulls in lifestyle images,
   writes copy and pulls in skus and rewrites product descriptions. what
   took weeks now take minutes and scales like we never could." Then:
   "can we use live pages?"

   Every fact here is his: that message, and the rules, counts and set
   descriptions in his working folder (its CLAUDE.md, styles.css,
   blocks.jsx, the homepage canvas and the email sets). The live pages
   are his own, imported by scripts/lib/sally-system-import.mjs into
   public/lab/sally-system/; the rooms frame them (product-demo with
   folder "sally-system"). The stills are captured from those pages.

   Restructured 2 Oct 2026 on his calls: the study is creative "but it's
   also setup in a way to be built from the sally os engine", told in the
   order the work happens: the strategy, the concepts, the content stories
   (shop the look, the color code, the vivids), the building blocks, the
   engine and the range of briefs it fills, then the pushed pass. The
   stories, the machine and the brief grid are modules made for the room
   (public/lab/sally-push/m-*.html, framed in "fit" mode); the engine
   links to the Sally Marketing OS study and that study links back.

   The pushed pass, same day (his "let's do a pass so that everything has
   satoshi and that new look"): every frame shows a pushed page
   (public/lab/sally-push/) where one exists and otherwise his page with
   the pushed skin (query skin=pushed, public/lab/sally-push/skin.css);
   the stills were recaptured from the same pages. The type, color and
   image sections describe what is on screen now.

   Three acts, same day (his "this case study isnt working but i cant put
   my finger one why", "the strategy ... it's just stacked homepage
   heros", "maybe we just show one really good homepage or two"): the
   idea (a mini sizzle in place of the stacked heroes), the work (one
   homepage and a second, the three stories, two emails) and the system
   (the six rule chapters as one board, the engine with the reveal of the
   same kit card with its slots lit, then every brief). Act 2 shows the
   modules clean (?view=creative) so the reveal in act 3 lands.

   Later the same day, his "in the engine sections let's just show the OS
   creating assets - i dont think we need the sections above": the engine
   is the Marketing OS demos alone, brief to email and then the Figma
   build, with the card to the Sally Marketing OS study under them.

   3 Oct 2026, his "on my case study we're going to do one homepage
   sections with a tab - one will be the lookbook, one will be colorfest,
   one will be a promotion - this should help clean up the confusion.
   then we do 3 emails, same thing ... then below that we show the design
   system and some of the other things we were working on": one homepage
   frame with three tabs (the Lookbook with its takeover story, Colorfest,
   and The Sale, a promotion homepage made for it), one email frame with
   three tabs (The Gloss, Summer vivids, The Sale), then the kit, then the
   stories, the engine and the briefs. The Edit left the study.

   Later on 3 Oct, his "these feel like one section - the design system
   are the tokens and system that creates the assets in Jim, right? feels
   like we can simplify it": Every Brief folded into The Kit, the briefs
   module under the kit board as what the kit makes, and the closing became
   section 08. The same evening the phone mockup turned to Colorfest and
   both mockups tour their whole page. */

/* the pushed palette: scarlet, ink, the one soft grey, and two of the vivids
   sampled from his photographs (violet, teal) */
const REEL_COLORS = ["#E11324", "#1C1413", "#F4F3F1", "#442861", "#0E4043"];

export const sallyDesignSystemCaseStudy: CaseStudy = {
  slug: "sally-design-system",
  title: "Sally Beauty Design System",
  category: { label: "Digital", href: "/category/digital" },
  subtitle:
    "A design system for Sally Beauty's emails and homepage, and the creative strategy behind it. | Every piece is built for the Sally Marketing OS to fill, so a request becomes finished work in minutes.",
  field: "Design Systems\nArt Direction\nEmail Design\nHomepage Design",
  author: "Jeremy Prasatik",
  published: "2026",
  status: "In progress",
  classification: ["Design Systems", "Art Direction", "Email Design", "Homepage Design"],
  services: ["Design Systems", "Art Direction", "Email Design", "Homepage Design"],
  stack: ["Claude", "Figma", "HTML/CSS/JS", "Satoshi"],
  links: [],
  heroImage: "",
  style: "pressing",
  sections: [
    // ── META ──
    {
      id: "meta",
      type: "meta",
      reel: {
        caption: "Preview · 7 frames · 2026",
        colors: REEL_COLORS,
        /* The study page this reel was made for now redirects to the room,
           and the room deals these frames: two after the abstract, the
           rest to the closing, the one section with no live page of its
           own. The Edit closes the reel; in the room that frame is the
           cover (LEAD_SAME). */
        images: [
          `${IMG}/sally-design-system-email-color-blocked-sale.jpg`,
          `${IMG}/sally-design-system-email-editorial-the-gloss.jpg`,
          `${IMG}/sally-design-system-homepage-concept-6-pride-takeover-mobile.jpg`,
          `${IMG}/sally-design-system-homepage-concept-10-the-edit-mobile.jpg`,
          `${IMG}/sally-design-system-email-punch-volume.jpg`,
          `${IMG}/sally-design-system-email-punch-candy.jpg`,
          `${IMG}/sally-design-system-homepage-concept-10-the-edit-desktop.jpg`,
        ],
      },
      title: "Sally Beauty\nDesign\nSystem",
      subtitle:
        "A design system for Sally Beauty's emails and homepage, and the creative strategy behind it. | Every piece is built for the Sally Marketing OS to fill, so a request becomes finished work in minutes.",
      field: "Design Systems  Art Direction  Email Design  Homepage Design",
      author: "Jeremy Prasatik",
      published: "2026",
      status: "In progress",
      classification: ["Design Systems", "Art Direction", "Email Design", "Homepage Design"],
      summary: [
        { label: "Built", value: "A design system for email and the homepage: 11 homepage concepts, 21 homepage modules, 14 email building blocks and 15 example emails." },
        { label: "Scope", value: "Creative strategy, design system, art direction, email and homepage design, templates built for the Marketing OS to fill." },
        { label: "Tools", value: "Claude, Figma, HTML/CSS/JS. Satoshi, from light to black." },
        { label: "Angle", value: "The creative and the engine are one system: every template is a set of slots the Marketing OS fills from a request." },
      ],
      abstract:
        "An email or a homepage at Sally Beauty used to take weeks to make.\n\nI designed a digital design system for both, starting from a strategy: three ideas Ulta and Sephora can't easily copy, a store for people who do it themselves, color expertise and education. It covers type, color, scale, when to use photography and when to use graphics, and the templates. So far it holds 11 homepage concepts at desktop and phone sizes, 21 homepage modules, 14 email building blocks and 15 example emails.\n\nEvery template is built for the Sally Marketing OS, which I also built. A request draws photography from the Asset Hub, products from the product tool and rules from the brand guidelines, and the AI fills the template in every shape a channel needs. Work that took weeks now takes minutes.",
    },

    // ── HERO ──
    {
      id: "hero",
      type: "hero",
      image: `${IMG}/sally-design-system-homepage-concept-10-the-edit-desktop.jpg`,
      alt: "Sally Beauty homepage concept 10, The Edit set as a magazine issue: The shade everyone will ask about, beside a portrait with copper curls",
      pressing: { choreo: { rise: true } },
    },

    // ════════════════════════════════════════
    // ACT 1 · SECTION 02 — THE IDEA
    // ════════════════════════════════════════
    {
      id: "idea-header",
      type: "section-header",
      label: "SECTION 02: THE IDEA",
      title: "Three ideas Ulta and Sephora",
      pressing: { mark: { n: "02", name: "The Idea" }, heldLine: "can't easily copy." },
    },
    {
      id: "idea-text",
      type: "text",
      size: "subhead",
      content: "A store for people who do it themselves, color expertise and education, each one a story the templates can tell.",
    },
    {
      id: "idea-footnote",
      type: "text",
      size: "base",
      fullWidth: true,
      content: "Nobody knows color like Sally: 8,000+ shades and real chemistry, and a licensed colorist checks the plan before anyone mixes, for free.",
    },
    /* MOCKUP 1 OF 4, his own (3 Oct 2026, "can you drop this into the case
       study as our first mockup?"): the Lookbook's takeover story on a
       laptop, made from homepage-lookbook-desktop-tall.jpg. Cropped to his
       box ("can we crop like that and go edge to edge with it?"), the
       laptop and the table's edge, so it runs the room's full width */
    /* and then the site scrolling in it (3 Oct 2026, his "is it possible to
       show the site scrolling in an image like this?"): m-laptop.html lays
       the live Lookbook onto the photograph's screen, mapped to its four
       corners, and scrolls it through the looks to the Platinum Kit; since
       his "can we scroll through the entire page for each?" it tours the
       whole page, held on the kit while its story plays */
    {
      id: "mock-1-lookbook-laptop",
      type: "product-demo",
      folder: "sally-push",
      demo: "m-laptop",
      mode: "fit",
      bleed: true,
      title: "The Lookbook",
      note: "on a laptop, the whole page, with a stop at the Platinum Kit.",
    },

    // ════════════════════════════════════════
    // ACT 2 · SECTION 03 — THE HOMEPAGE
    // ════════════════════════════════════════
    {
      id: "homepage-header",
      type: "section-header",
      label: "SECTION 03: THE HOMEPAGE",
      title: "One homepage,",
      pressing: { mark: { n: "03", name: "The Homepage" }, heldLine: "three kinds of week." },
    },
    {
      id: "homepage-text",
      type: "text",
      size: "subhead",
      content: "The Lookbook opens on a wall of the six shades. Colorfest bills the only-at-Sally brands like a festival lineup, and the sale turns the top of the page red.",
    },
    {
      id: "homepage-footnote",
      type: "text",
      size: "base",
      fullWidth: true,
      content: "All three share one nav, one footer and one grid, so a new week changes the content and leaves the frame alone.",
    },
    /* one frame, three tabs (3 Oct 2026, his "one homepage sections with a
       tab - one will be the lookbook, one will be colorfest, one will be a
       promotion - this should help clean up the confusion"). The Edit
       (the-color-issue) came out of the study with this */
    {
      id: "homepage-tabs",
      type: "product-demo",
      folder: "sally-push",
      demo: "lookbook-images",
      title: "Three homepages",
      stageWidth: 1440,
      viewHeight: 900,
      mode: "scroll",
      tabs: [
        { label: "The Lookbook", demo: "lookbook-images", title: "The Lookbook", note: "A takeover story of the six shades, then the shop." },
        { label: "Colorfest", demo: "colorfest", title: "Colorfest", note: "Two weeks of vivids, the only-at-Sally brands billed like a lineup." },
        { label: "The Sale", demo: "promotion", title: "The Sale", note: "Forty-eight hours, thirty percent off sitewide." },
      ],
    },
    /* MOCKUP 2 OF 4, his own (3 Oct 2026, "i'm also attaching a mobile
       image we can insert into the case study - i dropped a placeholder
       image into it but i think we'll do the same thing - add a mockup to
       it via code"): his phone on a wooden shelf, cropped wide like the
       laptop, with m-phone.html laying the live Lookbook onto its screen
       (device.js, shared with the laptop). Then his "let's try colorfest
       and can we scroll through the entire page for each?" and "on the
       colorfest homepage let's highlight the free hair color advice LCOD
       story": it plays Colorfest top to bottom, held on the free
       colorist's chat */
    {
      id: "mock-2-lookbook-phone",
      type: "product-demo",
      folder: "sally-push",
      demo: "m-phone",
      mode: "fit",
      bleed: true,
      title: "Colorfest",
      note: "on a phone, top to bottom, stopping for free hair color advice.",
    },

    // ════════════════════════════════════════
    // ACT 2 · SECTION 04 — THE EMAILS
    // ════════════════════════════════════════
    {
      id: "emails-header",
      type: "section-header",
      label: "SECTION 04: THE EMAILS",
      title: "Three emails",
      pressing: { mark: { n: "04", name: "The Emails" }, heldLine: "share one chassis." },
    },
    {
      id: "emails-text",
      type: "text",
      size: "subhead",
      content: "The Gloss treats Sally as a publication, a moment in the inbox and not a promo. Summer vivids sells the drop in big type, and the sale leads with its number.",
    },
    {
      id: "emails-footnote",
      type: "text",
      size: "base",
      fullWidth: true,
      content: "The punch set dials the chassis up three ways, type, color and charm, and every email ends on the same footer.",
    },
    /* MOCKUP 3 OF 4, a placeholder (2 Oct 2026, his "could you add those
       placeholders"): becomes an image section when his mockup arrives */
    {
      id: "mock-3-two-phones",
      type: "product-demo",
      folder: "sally-push",
      demo: "m-mock",
      query: "n=3",
      mode: "fit",
      title: "Mockup 3 of 4",
      note: "Placeholder: The Gloss and the sale on two phones.",
    },
    /* one frame, three tabs (3 Oct 2026, his "then we do 3 emails, same
       thing - a user can tab or toggle through") */
    {
      id: "emails-tabs",
      type: "product-demo",
      folder: "sally-push",
      demo: "the-gloss",
      title: "Three emails",
      stageWidth: 600,
      viewHeight: 1100,
      mode: "scroll",
      phone: true,
      tabs: [
        { label: "The Gloss", demo: "the-gloss", title: "The Gloss", note: "A full issue: masthead, pull quotes, and prose around the products." },
        { label: "Summer vivids", demo: "punch-volume", title: "Summer vivids", note: "The punch chassis at full volume: one giant line, two looks on their own colors." },
        { label: "The Sale", demo: "the-sale", title: "The Sale", note: "Forty-eight hours, one code, the whole store." },
      ],
    },

    // ════════════════════════════════════════
    // ACT 3 · SECTION 05 — THE KIT
    // ════════════════════════════════════════
    {
      id: "kit-header",
      type: "section-header",
      label: "SECTION 05: THE KIT",
      title: "Everything above comes",
      pressing: { mark: { n: "05", name: "The Kit" }, heldLine: "out of one kit." },
    },
    {
      id: "kit-text",
      type: "text",
      size: "subhead",
      content: "One type family, white paper with scarlet and ink, round corners, five shapes, fourteen email blocks and twenty-one homepage modules.",
    },
    {
      id: "kit-footnote",
      type: "text",
      size: "base",
      fullWidth: true,
      content: "Every type role and color is a token, so the move to Satoshi changed the tokens and left the layouts alone. A teammate's ADA review of the homepage darkened the muted text and set every eyebrow in solid ink or white.",
    },
    /* MOCKUP 4 OF 4, a placeholder (2 Oct 2026, his "could you add those
       placeholders"): becomes an image section when his mockup arrives */
    {
      id: "mock-4-every-channel",
      type: "product-demo",
      folder: "sally-push",
      demo: "m-mock",
      query: "n=4",
      mode: "fit",
      title: "Mockup 4 of 4",
      note: "Placeholder: every channel at once, from one brief.",
    },
    {
      id: "kit-board",
      type: "product-demo",
      folder: "sally-push",
      demo: "m-board",
      mode: "fit",
      title: "The kit, on one board",
      note: "The block and module names are the canvas's own labels.",
    },
    /* what the kit makes, folded in from a section of its own (3 Oct 2026,
       his "these feel like one section - the design system are the tokens
       and system that creates the assets in Jim, right? feels like we can
       simplify it"): every kind of brief in five shapes, under the board
       whose tokens and templates make them */
    {
      id: "briefs-text",
      type: "text",
      size: "base",
      fullWidth: true,
      content: "The same templates take a campaign, a category drive, a sale, a cause, a loyalty push, a project and a new drop. The split banners alone were built to stamp a hundred at a time.",
    },
    {
      id: "briefs-module",
      type: "product-demo",
      folder: "sally-push",
      demo: "m-briefs",
      query: "view=creative",
      mode: "fit",
      title: "Seven briefs",
      note: "in square, 4:5, 9:16, 16:9 and the 3:1 split banner, from one set of templates.",
    },

    // ════════════════════════════════════════
    // ACT 3 · SECTION 06 — THE STORIES
    // ════════════════════════════════════════
    /* the stories, as sections of the homepages (3 Oct 2026, his "we have
       these stories but they're not in context and not exactly 'real' so i
       feel like it would be hard for a user to understand what exactly they
       are", then "yea let's give it a try!"): doing it yourself is the
       Platinum Kit on the Lookbook, color expertise the color code on
       Colorfest, education the colorist band on The Sale. One frame, each
       tab opening its homepage at its story, working. The Idea's animation
       and the three stand-alone modules came out with this. Education moved
       to Colorfest once the free colorist became a story there (3 Oct 2026,
       his "let's highlight the free hair color advice LCOD story"), so the
       tab shows it working as the other two do */
    {
      id: "stories-header",
      type: "section-header",
      label: "SECTION 06: THE STORIES",
      title: "Each idea becomes",
      pressing: { mark: { n: "06", name: "The Stories" }, heldLine: "a section of the homepage." },
    },
    {
      id: "stories-text",
      type: "text",
      size: "subhead",
      content: "Going platinum takes six steps and about two hours, so the Lookbook sells it as one kit for $36.99. Colorfest turns color expertise into a code you can crack.",
    },
    {
      id: "stories-footnote",
      type: "text",
      size: "base",
      fullWidth: true,
      content: "A level and a tone name each shade, and the level runs from one, black, to ten, the lightest blonde. Every page links to a free licensed colorist, and on Colorfest the chat plays itself.",
    },
    {
      id: "stories-tabs",
      type: "product-demo",
      folder: "sally-push",
      demo: "lookbook-images",
      title: "The three stories",
      stageWidth: 1440,
      viewHeight: 900,
      mode: "scroll",
      tabs: [
        { label: "Do it yourself", demo: "lookbook-images", at: "kit", title: "Do it yourself", note: "On the Lookbook, under the looks: the Platinum Kit. Take a piece out and the price follows." },
        { label: "Color expertise", demo: "colorfest", at: "code", title: "Color expertise", note: "On Colorfest, after the lineup: pick a level, then a tone, and the code builds itself." },
        { label: "Education", demo: "colorfest", at: "lcod", title: "Education", note: "On Colorfest, under the picks: a licensed colorist answers a photo with a formula, and one tap shops it." },
      ],
    },

    // ════════════════════════════════════════
    // ACT 3 · SECTION 07 — THE ENGINE
    // ════════════════════════════════════════
    {
      id: "ai-header",
      type: "section-header",
      label: "SECTION 07: THE ENGINE",
      title: "One request",
      pressing: { mark: { n: "07", name: "The Engine" }, heldLine: "fills every channel." },
    },
    {
      id: "ai-text",
      type: "text",
      size: "subhead",
      content:
        "The request form connects the Marketing OS to the Asset Hub, the product tool and the brand guidelines. It brings in lifestyle photography, writes the copy, pulls in the SKUs and rewrites their product descriptions.",
    },
    {
      id: "ai-footnote",
      type: "text",
      size: "base",
      fullWidth: true,
      content:
        "Each new email fills a template from a brief, and the type and color stay the same, so the kit holds its shape at the volume Sally sends every month.",
    },
    {
      id: "ai-requests-demo",
      type: "product-demo",
      demo: "requests-email",
      title: "From brief to email",
      note: "A CRM request on the campaign board becomes an email with one press of Create Email.",
    },
    {
      id: "ai-figma-demo",
      type: "product-demo",
      demo: "figma-build",
      title: "From email to Figma",
      note: "The Figma plugin builds the requested emails in one press, the images first and then the copy.",
    },

    {
      id: "engine-link",
      type: "study-link",
      study: "sally-os",
      label: "The engine",
      note: "How the campaign board, the Asset Hub and the AI behind these templates were built.",
    },

    // ── Editorial headline ──
    {
      id: "headline-weeks",
      type: "editorial-headline",
      text: "What took weeks now takes minutes,\nand it scales like the team\nnever could",
    },


    // ════════════════════════════════════════
    // CLOSING
    // ════════════════════════════════════════
    {
      id: "closing-header",
      type: "section-header",
      label: "SECTION 08: CLOSING",
      title: "The homepage kit grew out",
      pressing: { mark: { n: "08", name: "One Stylesheet" }, heldLine: "of the email system." },
    },
    {
      id: "closing-text",
      type: "text",
      size: "subhead",
      content: "Both share the same tokens, the same fonts and the same voice.",
    },
    {
      id: "closing",
      type: "closing",
      services: ["Design Systems", "Art Direction", "Email Design", "Homepage Design"],
      stack: ["Claude", "Figma", "HTML/CSS/JS", "Satoshi"],
      links: [],
      content:
        "The voice is Sally as the beauty-obsessed best friend, the one who makes salon-level results doable at home.",
    },
  ],
};
