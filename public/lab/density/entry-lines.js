/* ── THE HOMEPAGE LINES (27 Sept 2026) ────────────────────────────────
   His words: "it's like it needs a specific homepage pass leading the
   user into the case study itself. i dont think a verbatim pull from the
   case is going to work", and on Perceptron Mk1, "says nothing about Mk1,
   what the model does and why i used it".

   So an entry of the index can carry one line written for the homepage:
   what the thing is, and why it is in the work, leading into the studies
   its shelf stacks under it. Where an entry has a line, the shelf's head,
   the next-entry panel at a shelf's foot, and index E's large figures use
   it in place of the sentence pulled from a study. Where it has none, the
   pull still shows. The first sentence is set in ink and the rest in grey,
   as a study's lead is.

   Every line here is a DRAFT for his edit until he says otherwise. The
   facts in them come only from the studies and About, never from outside:
   no outcome, number or reason a study does not state. Keys are the
   entry's address without the # (fig/…, tool/…, cap/…, line/…).

   A line ties its entry back to what the work solved (27 Sept, his "for
   'figures' - to make them really make sense can we relate them back to
   what the project solved or did, ya know? that extra bit of context
   really sells it", then "do the same pass for tools and capabilities"):
   the ink sentence says the problem (what a number measured, what a tool
   was up against, what a project asked of a skill), the grey one what was
   built and what changed, each from the study's own words, quoted in a
   comment above the line. An entry whose study names no problem (a build
   timeline, a career fact, a tool only listed) stays plain. The rule is
   kept in CLAUDE.md too, so new work gets the same.

   The six lines (What I make) have no line here on purpose: their shelves
   keep the board's short sentence, "Native tools and AI products, built
   end to end." (27 Sept, a problem-first pass on them was tried, then his
   "actually i think them being shorter they way they were at first is
   better").

   To change a line, change the words; to take one away, delete it. */
window.ENTRY_LINES = {
  /* A.R.C.: "using Perceptron's Mk1 model to read the physical world from
     footage. Mk1 reasons across frames, tracks objects through space, and
     picks up the spatial context a single photo misses." */
  /* what it answered: A.R.C.: "picks up the spatial context a single photo misses"; "Video scanning runs on Perceptron's Mk1 model: sweep a room and Mk1 reasons across the footage in real time" */
  "tool/perceptron-mk1": "A single photo misses whatever is behind the sofa. A.R.C.'s video scan runs on Perceptron's Mk1, which reads the whole room as you sweep your phone across it.",

  /* Robert Rodriguez x Neiman's: "shot in one day and run across social,
     email, the stores, and editorial"; "Four photographs, one typeface
     family, and a color field make up the campaign. Every piece is some mix
     of those three" */
  /* what it answered: Robert Rodriguez: "shot in one day and run across social, email, the stores, and editorial" */
  "fig/four-photographs": "The whole Robert Rodriguez campaign for Neiman Marcus is four photographs, one typeface family and a color field. A single studio day had to cover email, social and the stores.",

  /* the two studies this figure stacks: the Hill Country kitchen ("Sage
     green is on most of what you see, raw white oak adds warmth, Calacatta
     marble runs the counters and the backsplash, and unlacquered brass is
     on the pulls, the knobs, and the faucet") and the Fairview sitting room
     ("The sitting room's palette is four materials: stone, velvet, brass
     and warm oak") */
  /* what it answered: Kitchen: "Four materials, picked before the first cabinet was drawn, cover every cabinet face, countertop, and piece of hardware in the Hill Country kitchen" */
  "fig/four-materials": "The Hill Country kitchen was settled in four materials before the first cabinet was drawn: sage green, white oak, marble and brass. The Fairview sitting room did it with four of its own.",

  /* About: "I spent eight years at Nordstrom, where I worked with engineering
     to roll out a new CMS ... At Nordstrom the new CMS saved $3M over four years." */
  "fig/3m": "The new CMS at Nordstrom saved $3M over four years. I worked with engineering to roll it out.",

  /* Sally Marketing OS: "It has 2,000+ stores with regional variation and
     runs dozens of campaigns at once"; "I design, build, and maintain the
     Sally Beauty Marketing OS from inside the team that uses it." About:
     "a marketing platform I came up with and built at Sally Beauty" */
  "fig/2-000-stores": "Sally Beauty has 2,000+ stores and dozens of campaigns running at any time. I design, build and maintain Sally Marketing OS, the platform behind them, from inside the team that uses it.",
  /* what it answered: Sally design system: "Nobody knows color like Sally: 8,000+ shades and real chemistry"; "Crack the code and the wall of boxes makes sense"; "The Color Authority teaches the shade code before it sells a box" */
  "fig/8-000": "Sally carries 8,000+ shades, and the wall only makes sense once you can read the code on the box. The Color Authority homepage teaches the code before it sells anything.",

  /* A.R.C.: the whole-home dashboard, "$49,630 documented across 8 rooms and
     73 items"; A.R.C. "compares what you have documented against your
     policy limit and shows the gap as a dollar amount." */
  "fig/49-630": "The home in A.R.C.'s demo comes to $49,630 across eight rooms. The app sets that against the policy limit and shows the gap in dollars.",

  /* Ivy Park: "The website went from moodboard to live in six weeks";
     "95% of the product sold out within days." */
  "fig/95": "Ivy Park by Beyoncé went live at Nordstrom six weeks after the first moodboard. 95% of the product sold out within days.",

  /* ── TOOLS (drafted 27 Sept, after his "these read right - draft the
     rest, tools next"). What the tool is, then where it is in the work.
     A tool a study only lists gets where it shows up, never a reason the
     study does not give. The counts are the studies that list it. ── */
  "tool/adobe-creative-suite": "Adobe's design apps show up across the interiors work, from the Fairview suite to the Mountain View chalet.",
  /* Nordstrom personalization: "The tiles resized for every screen, so one
     picture could be used many ways"; "The tiles all drew their pictures
     from one library." */
  /* what it answered: Nordstrom personalization: "Nordstrom's personalized homepages were all built on three tile shapes"; "The tiles all drew their pictures from one library"; "The tiles resized for every screen, so one picture could be used many ways". The millions-of-customers problem is cap/design-systems' */
  "tool/asset-library": "Every tile on Nordstrom's personalized homepages pulled from one asset library. The same picture could lead a story or sit in a grid, at any screen size.",
  /* what it answered: his note, 27 Sept: "autocad is indutry standard" */
  "tool/autocad": "Every room here was drawn in AutoCAD, the industry standard. It's in all eight interiors projects, from the Hill Country house to the Mountain View chalet.",
  /* Branding, Print & Apparel: "with a film camera for the photography".
     The 4x6 storefront is fig/4x6's. */
  "tool/camera": "The photography in Branding, Print & Apparel was shot on a film camera.",
  /* Robert Rodriguez: "Four photographs, one typeface family, and a color
     field make up the campaign." */
  /* what it answered: Robert Rodriguez lists Capture One in its stack and names no job for it, so the line stays plain: "The Robert Rodriguez label's spring campaign for Neiman Marcus, shot in one day" */
  "tool/capture-one": "The Robert Rodriguez shoot for Neiman Marcus went through Capture One, start to finish in one studio day.",
  /* Sally OS: "Claude runs the chat and gets the reasoning jobs: turning
     competitive signals into recommendations, drafting the campaign brief
     from raw intel, writing copy in the brand voice." */
  /* what it answered: Sally OS: "Tracking competitors was all manual"; "The information was all there, spread across people and formats, and nobody had pulled it together" */
  "tool/claude": "In Sally Marketing OS, Claude gets the reasoning jobs. It turns competitive signals into recommendations, drafts the campaign brief and writes in the brand voice.",
  /* DSC: "athletes can paste one URL into the AI they already use, whether
     that's Claude or ChatGPT, and ask it what's on their schedule,
     which trainer fits a goal, or to book Friday at 10am" */
  /* what it answered: DSC: "An athlete never has to open the app"; "paste one URL into the AI they already use" */
  "tool/claude-chatgpt": "Athletes at Dallas Sport Collective can book through the AI they already use, Claude or ChatGPT. They ask what's on their schedule, which trainer fits a goal, or for Friday at 10am.",
  /* A.R.C.: "Claude wrote the code from the start, and A.R.C. launched once I moved everything into Claude Code."
     Sally OS: "Claude Code was my development environment for all of it."
     About: "Claude Code is this site's CMS, design tool and build
     environment at once."
     Dallas Sport Collective, in his words (2 Oct 2026): "DSC is also a
     claude code project." */
  /* what it answered: A.R.C.: "Claude wrote the code from the start, and A.R.C. launched once I moved everything into Claude Code"; Faux Reel: "Faux Reel took a day to build with Claude Code"; About: "Claude Code is this site's CMS, design tool and build environment at once"; DSC, his word: "DSC is also a claude code project" */
  "tool/claude-code": "Claude Code is where I build. A.R.C., Sally Marketing OS, Dallas Sport Collective and this site were all made in it, and Faux Reel took a single day.",
  /* Faux Reel: "The whole reel runs in one box on the page, with CSS
     animation and no video file anywhere"; "The finished web component
     weighs 4.8KB gzipped" */
  /* what it answered: Faux Reel: "Faux Reel skips the footage and runs a stack of still photographs through fourteen transition types: wipes, blinks, a burn"; "The whole reel runs in one box on the page, with CSS animation and no video file anywhere". The sizzle-reel problem and the 4.8KB are fig/4-8kb's */
  "tool/css": "Faux Reel runs on CSS animation, with no video file anywhere. It takes a stack of still photographs through fourteen transitions in one box on the page.",
  /* Ivy Park: "The Ivy Park page needed components Nordstrom's CMS didn't
     have: parallax modules, animated polygon outlines, full-bleed video that
     played on scroll"; "The custom CMS components built for the project
     went into Nordstrom's shared library and powered other launches for
     two years." */
  "tool/custom-components": "Ivy Park's launch page needed parallax, animated polygon outlines and video that plays on scroll, and Nordstrom's CMS had none of them. We built them for the launch and left them in the shared library.",
  /* Loved by Nordstrom's own lead */
  /* what it answered: Loved by Nordstrom: "a Nordstrom mandate to lift smaller designer labels on the department store floor and the digital storefront at the same time. The answer was to borrow the heart icon from Instagram"; "Liked and Loved used the same icon and typography, so the merchandising team could raise or lower a brand's priority without touching the design" */
  "tool/editorial-systems": "Loved by Nordstrom had two settings. Everyday tiles got “Liked” and the hero slot got “Loved,” and merchandising could move a brand up without touching the design.",
  /* About: "writes and designs the emails, web assets and signage, and
     delivers them into Figma through a plugin I wrote" */
  /* what it answered: About: "writes and designs the emails, web assets and signage, and delivers them into Figma through a plugin I wrote" */
  "tool/figma": "Sally Marketing OS designs the emails, web assets and signage, then delivers them into Figma through a plugin I wrote. Cosmo Prof's new site was designed there too.",
  /* West Texas: "a family trip through Big Bend and the desert around
     Marfa". The backdrops are cap/photography's. */
  "tool/fuji-x-t30-35mm-prime": "The West Texas photographs were taken on a Fuji X-T30 with a 35mm lens, on a family trip through Big Bend and around Marfa.",
  /* Various design (Branding, Print & Apparel): "hand-drawn type where a
     piece called for it"; "the pop artist's sleeve has grunge compositing
     and hand-drawn type" */
  "tool/hand-rendering": "The type on the pop artist's album sleeve was drawn by hand. Branding, Print & Apparel does the same wherever a piece called for it.",
  /* Nordstrom beauty: "where every story is shoppable" */
  /* what it answered: Ivy Park: "its launch page had to be the store, the lookbook and the campaign at the same time" */
  "tool/html-css-js": "Ivy Park's launch page was written in HTML, CSS and JavaScript, hexagons included. Nordstrom's beauty hub was built the same way.",
  /* what it answered: nothing. Illustrator is only listed, in the stacks of Capitan Boot Co., J. Christianson, Branding, Print & Apparel and others ("Most of the work was done in Photoshop, Illustrator, and InDesign"); no study says what was drawn in it, so the line stays plain */
  "tool/illustrator": "Illustrator is in the brand work, from Capitan Boot Co. and J. Christianson to Branding, Print & Apparel.",
  /* what it answered: nothing. InDesign is only listed, in the stacks of Hill Country Oakworks, Neiman Marcus and others ("InSite was Neiman Marcus's digital editorial hub"), so the line stays plain */
  "tool/indesign": "InDesign is in the layout work, from the Hill Country Oakworks campaign to InSite, Neiman Marcus's editorial hub.",
  /* Jeffrey NYC: "every interaction from wireframe to checkout was prototyped" */
  /* what it answered: Jeffrey New York: "Jeffrey had never sold online. The store itself was closer to a gallery than a shop"; "every interaction from wireframe to checkout was prototyped" */
  "tool/invision": "Jeffrey New York had never sold online. Every interaction on its first site was prototyped in InVision, from wireframe to checkout, before anyone built it.",
  /* DSC: "an MCP server with eleven tools"; "The MCP server reads the same
     trainer profiles athletes see in the app, so a connected AI describes a
     coach from the actual record" */
  /* what it answered: DSC: "An athlete's AI can only ever request a booking"; "paste one URL into the AI they already use"; "it reads their real schedule and can put in a session request"; "Eleven tools on the MCP server cover the gym overview, the program list, trainer profiles and availability"; "any change the AI asks for waits as a pending request until the owner approves it" */
  "tool/model-context-protocol": "At Dallas Sport Collective, an athlete's AI can only ever put in a request. The gym's MCP server lets it read the real schedule and the trainer profiles, and the owner approves every change.",
  /* Sally OS: "The asset hub, the associate site, and the scoreboard are
     Next.js on Vercel." DSC: "Next.js on Vercel" */
  /* what it answered: his note, 27 Sept: "next.js and vercel being so flexible of a modern hostion application option". DSC: "Built: Marketing site, scheduling platform, MCP server"; "Stack: Next.js on Vercel" */
  "tool/next-js": "Very different builds share this base. Next.js runs Dallas Sport Collective's site and booking platform, along with Sally Marketing OS's asset hub, associate site and scoreboard.",
  /* Nordstrom CMS is in the stack of Ivy Park, Nordstrom beauty and
     Nordstrom personalization */
  /* what it answered: About: "At Nordstrom the new CMS saved $3M over four years". The three studies list "Nordstrom CMS" and none says it is the new one, so the line keeps the two apart */
  "tool/nordstrom-cms": "At Nordstrom I worked with engineering to roll out a new CMS, and it saved $3M over four years. Ivy Park's launch page, the beauty hub and the personalized homepages all used Nordstrom's CMS.",
  /* DSC: "OAuth 2.0 consent and short-lived tokens" */
  /* what it answered: DSC: "Connecting an AI runs through an OAuth consent screen with short-lived, rotating tokens, and access can be revoked from the dashboard in one tap" */
  "tool/oauth-2-0": "Athletes connect their own AI to Dallas Sport Collective through an OAuth 2.0 consent screen. The tokens are short-lived, and access can be revoked in one tap.",
  /* Sally OS: "OpenAI's GPT-Image-2.5 for studio photography"; "two passes
     through OpenAI's GPT-Image-2.5" (8 Oct 2026: A.R.C. reads its photos
     with Gemini 2.5 Flash, so it left this line for tool/gemini's) */
  /* what it answered: A.R.C.: "Home inventory apps ask you to type every item in by hand" */
  "tool/openai": "Sally Marketing OS gets its studio photography from OpenAI's GPT-Image-2.5 in two passes. The first strips the background to white, and the second lights the product like a studio shot.",
  /* A.R.C.: "returns a structured read: what the object is, what it is
     made of, its style, its condition, and a rough era or manufacture
     period"; "Each identified object is matched against market replacement
     data." No problem is stated for this step, so the line stays plain. */
  /* Sally OS: "Perplexity runs live web search"; "mention Ulta, Sephora,
     or Target Beauty and it pulls current pricing, promotions, social
     activity, and press coverage into the conversation" */
  /* Sally OS: "Perplexity runs live web search"; "mention Ulta, Sephora, or Target Beauty and it pulls current pricing, promotions, social activity, and press coverage into the conversation". No problem left here: the two-week one is fig/two-week's */
  "tool/perplexity": "When Ulta, Sephora or Target Beauty comes up in Sally Marketing OS, Perplexity goes and looks. Current pricing, promotions and press coverage come back into the conversation.",
  /* Loved by Nordstrom: "The template used whatever photography a brand
     had already licensed"; "Photography from a 1080-square social post
     scaled up to a 1440-wide web hero with a crop spec and no new art
     direction." */
  "tool/photography-licensing": "Loved by Nordstrom ran on photography each brand had already licensed. A crop spec took it from a social post up to a web hero.",
  /* the most-listed tool: twelve studies */
  /* what it answered: nothing. Photoshop is only listed (Robert Rodriguez's stack; Branding, Print & Apparel: "Most of the work was done in Photoshop, Illustrator, and InDesign"), and no study says the layering was done in it, so the line stays plain */
  "tool/photoshop": "Photoshop is in more of these projects than any other tool, from the album covers in Branding, Print & Apparel to the Robert Rodriguez campaign for Neiman Marcus.",
  "tool/playwright": "Faux Reel uses Playwright, which drives a real browser from code.",
  /* Sally OS: "a single-page app in plain HTML and JavaScript on a Python
     server, hosted on Railway. It has no framework and no build step on
     purpose". A.R.C.: "a Python backend and a Streamlit frontend" */
  "tool/python": "A.R.C.'s backend runs on Python, and the server behind Sally Marketing OS's portal does too. The portal itself is plain HTML and JavaScript, with no framework and no build step.",
  "tool/railway": "Sally Marketing OS's portal is hosted on Railway.",
  /* Faux Reel's own lead: "just stills cut fast enough to look like motion" */
  "tool/react": "React is part of Faux Reel, where still photographs are cut fast enough to look like motion.",
  "tool/sketch": "Jeffrey New York's first online store and the Cosmo Prof refresh both went through Sketch.",
  /* Floor & Decor: "three bathrooms"; "All three rooms use the same
     marble, white oak and classic tile." */
  "tool/sketchup": "All eight interiors projects were modeled in SketchUp, from the Fairview suite to Floor & Decor's three bathrooms.",
  /* A.R.C.: "A.R.C. runs on a Python backend and a Streamlit frontend,
     deployed on Vercel." */
  "tool/streamlit": "A.R.C.'s front end is Streamlit, on a Python backend deployed on Vercel.",
  /* Jeffrey Spring: "shot entirely in the studio"; "foliage doing the work
     of a location". You By Sally: "ten influencers" */
  /* what it answered: Jeffrey spring: "Jeffrey needed a spring campaign that looked like it had been shot on location, on a studio budget" */
  "tool/studio-photography": "Jeffrey's spring campaign never left the studio. Monstera leaves and palm fronds, cropped very large, stood in for a location.",
  /* Sally OS: "An admin review dashboard updates live over Supabase Realtime." */
  "tool/supabase": "Supabase holds the data for A.R.C. and Sally Marketing OS, where an admin dashboard updates live over it.",
  /* Sally OS: "pgvector for a single embedding index that covers documents,
     product photography, and video scenes at once, so one search runs
     across text and pictures" */
  /* what it answered: Sally OS: "Supabase holds all of it, with pgvector for a single embedding index that covers documents, product photography, and video scenes at once, so one search runs across text and pictures." No problem is stated for pgvector, so the line stays plain */
  "tool/supabase-pgvector": "One search in Sally Marketing OS covers documents, product photography and video scenes. pgvector keeps all of it in a single index on Supabase.",
  "tool/typescript": "TypeScript is part of Faux Reel, which builds a sizzle reel out of still photographs.",
  /* what it answered: his note, 27 Sept: "next.js and vercel being so flexible of a modern hostion application option" */
  "tool/vercel": "A.R.C. and Dallas Sport Collective both deploy on Vercel. Three of Sally Marketing OS's apps do as well, the asset hub, the associate site and the scoreboard.",
  /* Sally OS: "Gemini loads Sally's internal knowledge base at the start of
     every conversation: the brand guidelines, campaign history, product
     catalogs, regional variations, and performance data." */
  /* what it answered: Sally OS: "Loading Sally's knowledge base takes a million-token context window, which Gemini has"; "Gemini loads Sally's internal knowledge base at the start of every conversation" */
  "tool/gemini": "Gemini loads Sally's whole knowledge base at the start of every conversation in Sally Marketing OS. The brand guidelines, campaign history, product catalogs and performance data are there before anyone types. A.R.C. reads every photograph with Gemini 2.5 Flash.",

  /* ── FIGURES (drafted 27 Sept). What the number is, where it comes from,
     and a way into the study. Figures that share one sentence in a study
     (the insurance numbers, Ivy Park's weeks, Branding, Print & Apparel)
     each lead with their own number. Lines from About speak as him. ── */
  /* About */
  /* what it answered: About: "I spent eight years at Nordstrom, where I worked with engineering to roll out a new CMS and led the redesign of the digital experience, from marketing down to the product page"; "At Nordstrom I directed a team of 27 across site, email and apps". The CMS's $3M is fig/3m's */
  "fig/eight-years": "I spent eight years at Nordstrom and led the redesign of its digital experience, from marketing down to the product page.",
  /* what it answered: Sally OS: "Sally ships thousands of assets per month"; "I rebuilt each of those tools with AI and connected them into a single pipeline"; About: "a marketing platform I came up with and built at Sally Beauty"; "the marketing platform that a 2,000-store retailer now runs on daily" */
  /* his 24 Dec answer: "it's over 1.5m and 100's of hours a month in time. 5x multiplier in output"; 25 Dec, on publishing it: "yes!" */
  "fig/1-5m": "Sally Beauty's marketing org saves more than $1.5M a year with Sally Marketing OS, the platform I built for it. The team puts out five times the work and gets back hundreds of hours a month.",
  "fig/20-40-hours": "A marketing asset at Sally Beauty used to take 20-40 hours. Now it takes under an hour, reviews included.",
  "fig/2-000-store": "Sally Beauty is a 2,000-store retailer that ships thousands of marketing assets a month. I came up with Sally Marketing OS, and the marketing org runs on it every day.",
  /* what it answered: Ivy Park: "Ivy Park was Beyoncé's first activewear line. Nordstrom had the exclusive US partnership"; About: "led the US digital launch of Ivy Park by Beyoncé, six weeks from concept to live" */
  "fig/six-weeks": "Ivy Park was Beyoncé's first activewear line, and Nordstrom had it exclusively in the US. I led the digital launch, six weeks from concept to live.",
  "fig/1-3m": "For a couple of years I was deep in custom homes, leading interior design and selections on $1-3M builds. In 2023 Floor & Decor named me Designer of the Quarter.",
  /* About: "At Nordstrom the new CMS saved $3M over four years. Redesigning the UI and templates cut concept-to-web time 35%". HEAD's wording, kept; "in all" only lets the page split ink from grey after "$3M" */
  "fig/four-years": "Over four years, the new CMS at Nordstrom saved $3M in all. The redesigned UI and templates also cut concept-to-web time 35%.",
  /* Nordstrom framework: "Content engagement lifted 22% over two years,
     and demand went up with it."; "Four sections sort the stories on the
     homepage, in email, and on landing pages." */
  /* what it answered: Framework: "Nordstrom was producing more digital content than the site had structure for ... Customers got the whole pile and no way through it"; "Content engagement lifted 22% over two years, and demand went up with it" */
  "fig/22": "Nordstrom was publishing more than its site had structure for. I came up with a framework of four named sections, and over two years content engagement rose 22% and conversion 4% across every digital channel.",
  "fig/35": "Redesigning Nordstrom's UI and templates cut concept-to-web time 35%. That's the time from an idea to a live page.",
  "fig/27": "At Sally Beauty and CosmoProf I built the in-house creative teams and a new operating model. Execution efficiency went up 27%.",
  "fig/30": "At PetSmart, new site patterns, email templates and AI-assisted product photography lifted creative output 30%.",
  /* Faux Reel */
  /* what it answered: Faux Reel: "A sizzle reel is usually video that gets shot, edited, rendered and hosted"; "The finished web component weighs 4.8KB gzipped, smaller than any one of the photographs it plays" */
  "fig/4-8kb": "Faux Reel's player is 4.8KB, smaller than any photograph it plays. A sizzle reel usually has to be shot, edited, rendered and hosted.",
  /* Sally Marketing OS */
  /* what it answered: Sally OS: "that output breaks when the tools underneath it don't share context"; "I rebuilt each of those tools with AI and connected them into a single pipeline"; "Four months in, the Marketing OS is six deployed applications sharing one brain. It now reads the market and the customers on its own and proposes campaigns" */
  "fig/four-months": "I rebuilt Sally Beauty's marketing tools with AI in four months. They became Sally Marketing OS, six applications that share one brain, read the market and propose campaigns.",
  /* what it answered: Sally OS: "A question that used to mean a research request and a two-week turnaround gets answered in the same conversation where the strategy is being written" */
  "fig/two-week": "A research question at Sally Beauty used to mean a request and a two-week turnaround. Now live web search answers it, in the conversation where the strategy is being written.",
  "fig/three-minutes": "The executive deck at Sally Beauty used to take half a day of a designer's time. In Sally Marketing OS it's one click and three minutes, built from the campaign brief.",
  /* Sally OS: "The job went from half a day of a designer's time to one
     click and three minutes." */
  /* what it answered: Sally OS, the Social Copy Generator: "formatted for Instagram, TikTok, Facebook, and X"; "It takes about a minute to turn one brief into four channels" */
  "fig/four-channels": "One campaign brief becomes social copy for four channels in about a minute. Sally Marketing OS writes the versions for X, Instagram, TikTok and Facebook.",
  /* Dallas Sport Collective: "a six-trainer gym in North Texas"; "open
     seven days a week in Celina and McKinney, Texas, with a Frisco
     headquarters on the way"; "The full trainer roster and the program menu
     each get a screen of their own"; "The part I find the most fun is an
     MCP server with eleven tools" */
  /* what it answered: DSC: "the schedule underneath it all was a pile of texts, handwritten notes, emails, and a Google Sheet nobody fully trusted"; "grew from a handful of athletes to more than a hundred"; the stat "6 / Trainers / One shared calendar" */
  "fig/six-trainers": "Dallas Sport Collective kept six trainers and more than a hundred athletes on texts, notes and a spreadsheet. I built one shared calendar, and members book into it from the app or their own AI.",
  /* a figure tied back to what the work solved (27 Sept, his "for
     'figures' - to make them really make sense can we relate them back to
     what the project solved or did"). Sources: "the schedule underneath it
     all was a pile of texts, handwritten notes, emails, and a Google Sheet
     nobody fully trusted"; "one deterministic engine that checks trainer
     availability, double-bookings, floor capacity"; "The owner console is
     built for one person on the gym floor"; "approve each request with one
     tap" */
  "fig/eleven-programs": "Dallas Sport Collective runs eleven programs, from NFL Combine prep to prenatal fitness. One engine checks the trainer's time and the floor before any of them gets booked.",
  "fig/seven-days": "Dallas Sport Collective is open seven days a week across two locations. Requests come in from the app or an athlete's own AI, and the owner clears each one with a tap.",
  /* what it answered: DSC: "Eleven tools on the MCP server cover the gym overview, the program list, trainer profiles and availability, the athlete's sessions and pending requests, slot suggestions, booking requests, and cancellations"; "An athlete never has to open the app"; "ask it what's on their schedule, which trainer fits a goal"; "they ask a connected AI, and it reads their real schedule and can put in a session request". HEAD's line, kept */
  "fig/eleven-tools": "Dallas Sport Collective's MCP server has eleven tools, and an athlete never has to open the app. Their own AI reads the schedule, matches a trainer to a goal and requests the session.",
  /* A.R.C. */
  "fig/300-000-items": "The average American household holds around 300,000 items. Most homeowners have never added up what theirs are worth.",
  "fig/60": "About 60% of homeowners are underinsured, because they've never cataloged what they own. Other apps ask them to type it in by hand, and A.R.C. reads it from a photo.",
  /* A.R.C.: "A.R.C. is an iPhone app I designed and built for home inventory"; "A.R.C. went from concept to live product in ten weeks" */
  "fig/ten-weeks": "A.R.C. went from concept to the App Store in ten weeks. I ran the product, the brand and the launch, and Claude wrote the code.",
  "fig/50-70": "A standard homeowner's policy covers your belongings at 50-70% of what the house is insured for. A.R.C. tells you whether that's enough.",
  "fig/400-000": "A home insured at $400,000 usually carries $200,000-$280,000 for what's inside it. A.R.C. checks what you own against that number.",
  "fig/200-000-280-000": "A standard policy on a $400,000 home covers $200,000-$280,000 of belongings. A.R.C. puts what you own next to that limit.",
  /* "Done properly for an average home, that takes 40+ hours, and hardly
     anyone finishes."; "A room-by-room scan of a house takes minutes." */
  "fig/40-hours": "A proper home inventory takes 40+ hours by hand, and hardly anyone finishes. A.R.C. turns it into a scan, room by room.",
  /* "Thirteen item categories match the ones insurance claims use."; "A.R.C.
     never asks you to know any insurance terms." */
  "fig/thirteen-categories": "A.R.C. sorts everything into thirteen categories, the ones insurance claims use. You never have to know the terms.",
  "fig/five-years": "Five years after a policy is set, a home might be $50,000 short. Most people find out when something goes wrong, and A.R.C. shows them beforehand.",
  /* "You set the coverage amount when you buy the policy and it tends to
     sit there. Meanwhile the stuff inside the house keeps changing" */
  /* what it answered: A.R.C.: "You set the coverage amount when you buy the policy and it tends to sit there"; "Any gap between your documented total and your coverage shows as a dollar amount" */
  "fig/50-000": "A home covered five years ago might be $50,000 short today. The coverage got set once, and the house kept filling up.",
  /* A.R.C.: "A.R.C. is an iPhone app I designed and built for home inventory"; "Weeks 9-10 were the brand identity and visual system, the marketing site and the go-to-market work, and then launch" */
  "fig/weeks-9-10": "Weeks 9-10 closed out A.R.C.'s build, with the identity, the marketing site, the go-to-market and the launch.",
  /* "Both bars are for the same 1,168-item home. The hours by hand are an
     estimate, and the A.R.C. bar is the app's own pace across the whole
     home."; "Documenting a 1,168-item home in A.R.C. takes under eight
     hours." (the study's whole-home figures since 1 Oct 2026, his "73
     items per room" across his sixteen rooms) */
  "fig/128-192-hours": "Documenting a 1,168-item home by hand is an estimated 128 to 192 hours. A.R.C. does it in under eight.",
  "fig/8-hours": "A.R.C. documents a 1,168-item home in under eight hours. That's 16 to 24 times faster than doing it by hand.",
  "fig/10-weeks": "A.R.C. took 10 weeks, in five two-week steps. They were validation, architecture, the interface, the financial layer, and the brand and launch.",
  "fig/2-wks": "Every step of A.R.C.'s build got two weeks. There were five of them, starting with whether the idea worked at all.",
  /* Robert Rodriguez: "One model and four setups stretched into ..."; "The
     photographs were layered over each other so the same few pictures
     could carry a whole look." */
  /* what it answered: Robert Rodriguez: "The campaign's budget covered one day in the studio"; the section head, "One model and four setups stretched into an entire campaign." The layering is cap/photo-compositing's */
  "fig/four-setups": "Neiman Marcus had budget for one day in the studio. One model and four setups became the whole Robert Rodriguez campaign.",
  /* Hill Country home */
  /* what it answered: Kitchen: "The kitchen mixes periods on purpose. Shaker cabinet doors come out of traditional American kitchens, the steel-frame windows and open shelving are contemporary, the cremone bolts and schoolhouse pendants are European antique"; "The pantry doors close with cremone bolts, a French mechanism"; "It works as one room because the new and vintage pieces are in the same four finishes" */
  "fig/four-finishes": "The Hill Country kitchen mixes Shaker doors, steel windows and antique European door bolts. They share four finishes, which is what makes them one room.",
  /* what it answered: Kitchen: "used for cooking, gathering, and working in about equal measure"; "The island handles prep, serving, and seating at the same time"; "Eight feet of usable counter sits on the island, and the open shelving faces the dining side" */
  "fig/eight-feet": "The island in the Hill Country kitchen has eight feet of usable counter. The room gets used for cooking, gathering and working in about equal measure.",
  /* what it answered: Bath: "The counters are a warm-veined Calacatta, the shower walls a cooler, grayer slab stacked vertically, and the floor a hex marble mosaic. The three marbles were picked to go together, which keeps 400 square feet of hard surface from looking like a showroom" */
  "fig/400-square-feet": "The Hill Country bath is 400 square feet of hard surface, which is how bathrooms end up looking like showrooms. I used three marbles, a warm-veined Calacatta, a cooler gray slab and a hex mosaic.",
  /* Black & white type (Typography & Patterns): "The six shapes are dots
     at two scales, lines in three directions, and a diamond grid. The set
     is a pattern library of twelve tiles, made to mix and match. The tiles
     fill the letterforms, spill outside them, and sit behind them as
     backgrounds. Three lithographs came out of that set." */
  /* what it answered: Black & white type: "The question was how much range a small set of patterns could produce once color, photography and gradients were off the table" */
  "fig/twelve-tiles": "The Black & white type prints come from a library of twelve tiles. They're dots, lines and a diamond grid, all in black.",
  /* what it answered: Black & white type: "The same 45-degree stripe, at the same line weight, runs through both"; "blown up like that the angle gives the whole stack some speed" */
  "fig/45-degree": "The same 45-degree stripe runs through two of the Black & white type prints. In one it crosses an “F,” and in the other it fills an “R” from top to bottom.",
  /* Mountain View */
  /* what it answered: Chalet: "The Mountain View chalet was built in 1968 in the Pacific Northwest and hadn't been rethought since the '90s"; "The house was taken down to the studs"; "sliding glass doors 16 feet across on the main wall, so the tree canopy is what you look at from every seat in the room". "Living room" is from the hero's alt: "Mountain View chalet living room with ... glass doors 16 feet across framing the Pacific Northwest tree canopy" */
  "fig/16-feet": "The living room in the Mountain View chalet opens through sliding glass 16 feet across. Every seat looks into the trees.",
  /* Loved by Nordstrom */
  /* what it answered: Loved by Nordstrom: "a Nordstrom mandate to lift smaller designer labels on the department store floor and the digital storefront at the same time"; "Twelve months of tiles went out across social feeds, email sends, in-store signage, and web landing pages. The template used whatever photography a brand had already licensed" */
  "fig/twelve-months": "Loved by Nordstrom put smaller designer labels in social, email, in-store signage and web for twelve months. They ran on photography each brand already had.",
  /* what it answered: Loved by Nordstrom: "The template used whatever photography a brand had already licensed"; "Photography from a 1080-square social post scaled up to a 1440-wide web hero with a crop spec and no new art direction" */
  "fig/1080-square": "Loved by Nordstrom could start from a 1080-square social post. A crop spec took it up to a 1440-wide hero with no new photography.",
  /* what it answered: Loved by Nordstrom: "Loved by Nordstrom on the hero slots"; "scaled up to a 1440-wide web hero with a crop spec and no new art direction" */
  "fig/1440-wide": "A 1440-wide hero on Loved by Nordstrom could come from a brand's own social post. Nobody had to pay for a shoot to take the top slot.",
  /* Ivy Park: "Four weeks went to moodboards, wireframes and a concept
     pitch, then two weeks to building and shipping. The brief came in under
     NDA before the team had cleared their schedules" */
  /* what it answered: Ivy Park: "The brief came in under NDA before the team had cleared their schedules, and there were daily calls with Ivy Park while the creative direction got locked in"; "Four weeks went to moodboards, wireframes and a concept pitch". The store/lookbook/campaign brief is tool/html-css-js's */
  "fig/four-weeks": "The first four weeks of Ivy Park went to moodboards, wireframes and a concept pitch. The brief came in under NDA, with daily calls until the direction was set.",
  /* what it answered: Ivy Park: "then two weeks to building and shipping"; "The Ivy Park page needed components Nordstrom's CMS didn't have: parallax modules, animated polygon outlines" */
  "fig/two-weeks": "After the pitch we had two weeks to build and ship Ivy Park's launch page. Some of its components didn't exist at Nordstrom yet.",
  /* what it answered: Ivy Park: "The custom CMS components built for the project went into Nordstrom's shared library and powered other launches for two years" */
  "fig/two-years": "Nordstrom kept using Ivy Park's components for two years. They were built for one launch page and went on to power others.",
  /* what it answered: Various design: "The four album covers are each for a different act"; "The four covers go from folk to pop to ambient to a DJ"; "Every sleeve had to read at vinyl size and survive as a thumbnail" */
  "fig/four-album-covers": "The four covers in Branding, Print & Apparel go from folk to pop to ambient to a DJ. Each one has to work on a record shelf and as a thumbnail.",
  /* Various design: "Five logos went to five clients."; "Okina's logo is a
     planet-and-orbit wordmark in heavy black sans, and J. Christianson's is
     a four-circle mark". "Each one has its own look, made to fit that
     client" is fig/ten-years' (the study's lead); the collective and the DJ
     are fig/five-clients' */
  "fig/five-logos": "Branding, Print & Apparel has five logos for five clients. Okina's is a planet and its orbit in heavy black type, and J. Christianson's is four circles.",
  /* what it answered: Branding, Print & Apparel: "Each of the five logos was drawn for a different kind of client"; "Spear Collective's logo is wrapped in flowing botanical illustration, and DJ MIA's uses halftone dots and a geometric sans"; "Okina's logo"; "J. Christianson's is a four-circle mark" */
  "fig/five-clients": "Five logos went to Spear Collective, Hey SD, Okina, DJ MIA and J. Christianson. Spear Collective's is wrapped in botanical illustration, and DJ MIA's sits on halftone dots.",
  /* "The storefront photograph was shot on film and mocked up at street
     size." */
  /* what it answered: Branding, Print & Apparel: "Bokeh's Fall started as a 4x6 of defocused lights"; "One 4x6 film photograph was mocked up at the size of a storefront window" */
  "fig/4x6": "Bokeh's Fall is a 4x6 film photograph of lights out of focus, mocked up at the size of a storefront window.",

  /* ── CAPABILITIES (drafted 27 Sept). What the capability looks like in
     this work, from the leads of the studies its shelf stacks. The counts
     are the studies that list it. Since his "lean towards OVER doing it",
     entry-reach.js widens where each reaches, so the lines keep to
     examples and scope that hold, not counts. ── */
  /* what it answered: DSC: "the schedule underneath it all was a pile of texts, handwritten notes, emails, and a Google Sheet nobody fully trusted"; About: "a scheduling system where athletes and trainers book by talking to an AI, and the scheduling underneath stays deterministic" */
  "cap/ai-integration": "Athletes and trainers at Dallas Sport Collective book by talking to an AI. The scheduling underneath runs on fixed rules, and the AI can't bend them.",
  /* what it answered: Sally OS: "The Marketing OS uses five AI providers, each routed to what it is best at: Claude for reasoning, strategy, and copy; Gemini for embeddings and grounded research; Perplexity for live web search"; "strategy work and copywriting run on different Claude models on purpose". The shared-context problem is fig/four-months' */
  "cap/ai-strategy": "Sally Marketing OS runs on five AI providers, each on the job it does best. Claude does the reasoning and the writing, and Perplexity handles live web search.",
  /* what it answered: Branding, Print & Apparel: "The four album covers are each for a different act"; "nothing carries over from one sleeve to the next"; "The folk record's cover uses woodgrain collage and halftone geometry"; "the DJ's cover is a saturated portrait where the color carries the whole thing". The genre run is fig/four-album-covers' */
  "cap/album-art": "Four acts got four covers with nothing in common. The folk record is woodgrain collage, and the DJ's is a saturated portrait.",
  /* what it answered: Capitan Boot Co.: "Stamps blur and embossing flattens out, so every mark had to survive both and still read"; "Each mark has to read whether it's pressed into leather or stitched into denim"; "The buffalo was drawn as a stamp first and an illustration second" */
  "cap/apparel-graphics": "Capitan Boot Co.'s marks had to survive leather and denim. The buffalo was drawn as a stamp first and an illustration second.",
  /* what it answered: Neiman Marcus: "InSite was Neiman Marcus's digital editorial hub"; "There was no location budget, so graphic color blocks stood in for the places a bigger production would have flown to". Robert Rodriguez: "Glamour Shots and the other mall portrait studios were the campaign's starting point"; "Smooth mesh color fields replaced the mall studios' airbrushed backdrops and kept their warmth". The studio day is fig/four-setups'. "Twelve years" is the two studies' published dates, 2012 and 2024; the checker keeps the figure */
  "cap/art-direction": "Neiman Marcus's InSite had no location budget, and blocks of color stood in for the places a bigger production would have flown to. Twelve years later, the Robert Rodriguez campaign borrowed its backdrops from mall portrait studios.",
  /* what it answered: Hill Country living: "an original painting by Dwight D. Eisenhower hangs with landscape pieces in gilded frames" */
  "cap/art-selection": "The limestone wall in the Hill Country living room carries an original by Dwight D. Eisenhower. In the Fairview entry, a slatted wood piece and a dark abstract flank the bench.",
  /* what it answered: Nordstrom framework: "four named sections, each with its own icon and a typographic mark in one shared typeface"; "All the marks shared one typeface, and each section's icon was unique and recognizable." The too-much-content problem is fig/22's */
  "cap/brand-design": "Capitan Boot Co. and J. Christianson got whole brands, down to the logos. Nordstrom's content framework got four names, an icon for each and one typeface.",
  /* what it answered: J. Christianson: "J. Christianson is a fashion and home goods label, and the brand started from nothing: the name first, then the mark, the palette, the type, and the product graphics"; "built from the name outward" */
  "cap/brand-development": "J. Christianson started without a name. That came first, then the mark, the palette, the type and the product graphics.",
  /* what it answered: Capitan Boot Co.: "needed a brand that could take as much wear as they do"; "Every piece of the identity works stamped, stitched, embroidered, or printed" */
  "cap/brand-identity": "Capitan Boot Co. makes Western boots, and its brand has to take the wear they do. The logo, badges and lockups were drawn to work stamped, stitched, embroidered or printed.",
  /* what it answered: Jeffrey New York: "The site was built to change as often as the store did"; "Modular grids let the layouts change with the season, and the type hierarchy stayed sharp everywhere it showed up" */
  "cap/brand-system": "Jeffrey New York's layouts turned over with the season. The grid and the type underneath were the part that stayed.",
  /* what it answered: Hill Country Oakworks: "look like a heritage brand at both sizes"; "The campaign pulls from mid-century poster design" */
  "cap/campaign-design": "Hill Country Oakworks had to look like a heritage brand on a billboard and on a phone. One oak silhouette and warm blocks of color do it at every size.",
  /* what it answered: You By Sally: "Hair color usually sits on a drugstore shelf under fluorescent lights, and the brief was to make it something you would choose on purpose"; "The campaign started with the cast, ten influencers, and everything else came from their portraits" */
  "cap/campaign-direction": "You By Sally was cast before it was designed. There were ten influencers, and the look of the campaign came from their portraits.",
  /* Amber Shockey & Co.: "the patterns for its first three collections";
     "Each one is built to layer, from a single accent dish to the whole
     table." */
  /* what it answered: Amber Shockey & Co.: "makes tableware"; "every new collection has to sit next to the ones before it"; "each runs in several colorways, so the same set can go minimal or maximal depending on what it's paired with" */
  "cap/colorway-development": "Every Amber Shockey & Co. collection runs in several colorways, and each has to sit beside the last one. The same set can go minimal or maximal.",
  /* Hill Country kitchen, the one study that lists construction
     documentation: "The Hill Country kitchen from the ground up: cabinetry,
     island, dining area and the full material spec." AutoCAD and SketchUp
     are in the stack of all eight interiors studies. */
  /* what it answered: Hill Country kitchen, Scope: "Interior design, space planning, fixture selection, construction documentation"; Built: "The Hill Country kitchen from the ground up: cabinetry, island, dining area and the full material spec." No problem is stated, so the line stays plain */
  "cap/construction-documentation": "I drew the Hill Country kitchen from the ground up, with the cabinetry, the island, the dining area and the full material spec. Every interiors project here went through AutoCAD and SketchUp.",
  /* what it answered: Nordstrom framework: "all hit email and the site at the same time, with nothing sorting them"; "Four sections sort the stories on the homepage, in email, and on landing pages"; "The section names showed up in Nordstrom's planning meetings before the framework reached a customer" */
  "cap/content-strategy": "Four named sections sorted everything Nordstrom was publishing. Planning meetings were using the names before a customer ever saw them.",
  /* what it answered: Ivy Park: "The photography was supplied"; "Typography, layout, copy, animation and interaction were all open"; "The copy got written line by line as the pages took shape, in short present-tense sentences that talked straight to the reader" */
  "cap/copywriting": "Ivy Park's photography came supplied, and the copy didn't. It was written line by line as the pages took shape, in short present-tense sentences.",
  /* what it answered: Robert Rodriguez: "Neiman Marcus wanted the Robert Rodriguez campaign to feel current and still keep the brand's romantic side"; "The campaign's budget covered one day in the studio"; "The campaign mixes '80s mall glam with high fashion" */
  "cap/creative-direction": "The Robert Rodriguez campaign is '80s mall glam by way of high fashion. Neiman Marcus wanted it current, kept the romance and gave us one day in the studio.",
  /* what it answered: Nordstrom personalization: "Nordstrom needed personalized content for millions of customers, and it couldn't look like a machine had made it"; "square, hero, and vertical tiles, three shapes that could each resize and restack across phone and desktop"; "The tile rules were strict enough to run for millions of customers, and they're what made the pages come out different from each other" */
  "cap/design-systems": "Nordstrom needed pages for millions of customers, and they couldn't look machine-made. Three tile shapes and strict rules for combining them got us there.",
  /* what it answered: Cosmo Prof: "Cosmo Prof sells salon supplies to working stylists. The site was functional but dated"; "The job was to set a new visual direction and make products easier to find" */
  "cap/digital-design": "Cosmo Prof's homepage is personal to each stylist who signs in. The videos can be shopped while they play, and we cut the header back to give the products the screen.",
  /* what it answered: Jeffrey New York: "The store itself was closer to a gallery than a shop"; "put the stories ahead of the selling: designer launches as the big moments, new content every week" */
  "cap/digital-strategy": "Jeffrey New York's first site led with its stories. Designer launches were the main event, with something new every week.",
  /* what it answered: Jeffrey New York: "the job was to get that feeling onto a screen"; "Product pages opened on the photography, and navigation was organized around the edit instead of by category" */
  "cap/ecommerce-design": "The brief for Jeffrey New York's first store online was to keep the feeling of an edited gallery. Product pages open on the photography, and the navigation follows the buyers' edit.",
  /* what it answered: Neiman Marcus: "InSite was the editorial hub on the Neiman Marcus website"; "The mandate was to make the website feel like a magazine and sell product like a store, at the same time"; "Sometimes the type broke the grid, and the shopper was trusted to find the price anyway" */
  "cap/editorial-design": "InSite ran designer names as large as the photographs. It was Neiman Marcus's editorial hub, and it still had to sell like a store.",
  /* Nordstrom beauty: "The beauty hub ran on three modular story
     templates." */
  /* what it answered: Nordstrom beauty: "Beauty content ages fast. New products launch weekly and trends shift with the season"; "built so merchandising could swap products without touching the layout" */
  "cap/editorial-templates": "Nordstrom's beauty hub ran on three story templates. Beauty launches every week, and merchandising could change the products without touching the layout.",
  /* what it answered: Sally design system: "An email or a homepage at Sally Beauty used to take weeks to make"; "The emails stack up from fourteen blocks"; "Four email sets share one chassis"; "The templates are built for Sally's internal AI tool, which fills them from a request form with photography, copy and products" */
  "cap/email-design": "Someone at Sally Beauty fills in a request form, and AI builds the email from a set of fourteen blocks. That was weeks of work before.",
  /* what it answered: Jeffrey spring: "One kit covered email, the homepage and social"; About: "At PetSmart, new site patterns, email templates and AI-assisted product photography lifted creative output 30%" */
  "cap/email-web-templates": "At PetSmart, new email templates and site patterns helped lift creative output 30%. Jeffrey's spring campaign ran its email, homepage and social off one shoot.",
  /* what it answered: DSC: "Every booking, whether spoken out loud, requested by an athlete's connected AI, or made with a tap on the calendar, flows through one deterministic engine that checks trainer availability, double-bookings, floor capacity, allowed durations, and cancellation rules"; "The owner can say a whole week out loud". The request-only AI is tool/model-context-protocol's */
  "cap/engineering": "Bookings reach Dallas Sport Collective three ways: the owner says them out loud, an athlete's AI requests them, or someone taps the calendar. One engine checks every one for double-bookings, floor space and cancellation rules.",
  /* what it answered: A.R.C.: "I built A.R.C. end to end"; "Claude wrote the code from the start"; "A.R.C. went from concept to live product in ten weeks"; Faux Reel: "Faux Reel took a day to build with Claude Code, most of it spent finessing the timing" */
  "cap/engineering-ai-assisted": "I directed A.R.C. and Claude wrote the code, concept to live product in ten weeks. Faux Reel took a day, and most of that went to the timing.",
  /* what it answered: Ivy Park: "The polygon, a hexagon, showed up during concepting as a way to break the rectangular grid the photography came in" */
  "cap/experience-design": "The hexagon on Ivy Park's page was a way out of a rectangular grid. It runs from the hero banner through the product carousels and into the email headers.",
  /* what it answered: Mountain View: "an exterior that disappeared on cloudy days"; "The siding was repainted a gray-brown with a warm undertone and the railings white, and new fixtures light the patio and stairs at night" */
  "cap/exterior-direction": "The Mountain View chalet used to disappear on cloudy days. The siding is now a warm gray-brown, the railings are white, and the patio and stairs are lit at night.",
  /* what it answered: Floor & Decor: "named the studio Designer of the Quarter for choosing the hard surfaces in three residential bathrooms. Every project pulled from the same marble, white oak and classic tile, and each room used them differently" */
  "cap/finish-coordination": "Three bathrooms came out of one set of marble, white oak and classic tile. Floor & Decor named my studio Designer of the Quarter for them.",
  /* what it answered: Fairview suite: "The layers work together because the tonal range stays narrow: blues, grays, warm metals" */
  "cap/finish-selection": "The Fairview suite piles on velvet, linen, bouclé and faux fur. I kept the color to blues, grays and warm metals and let the textures differ.",
  /* what it answered: Hill Country bath: "The bath is softer than the Hill Country kitchen, two rooms away"; "swaps the brass for polished nickel fixtures" */
  "cap/fixture-selection": "The Hill Country bath has polished nickel where the kitchen has brass. Globe sconces hang at both vanities, with cross-handle faucets mounted to the wall.",
  /* Fairview suite: "a hammered copper clawfoot tub"; Mountain View: "a
     sputnik chandelier overhead" */
  "cap/fixture-sourcing": "The fixtures here run from a hammered copper clawfoot tub in the Fairview suite to a sputnik chandelier in the Mountain View chalet.",
  /* what it answered: DSC: "a back office that could keep up"; "Design and full-stack, brand to backend". The brand half is cap/web-design's */
  "cap/full-stack-engineering": "Dallas Sport Collective got a marketing site, an athlete app, an owner console and an MCP server. I designed and built all four.",
  /* what it answered: Mountain View: "The furniture is kept simple on purpose so it doesn't compete with what's outside the glass" */
  "cap/furniture-curation": "The Mountain View chalet looks straight out into the trees, and I kept the furniture plain on purpose. It's a gray sofa, a woven bench, a walnut dining set and a ladder shelf.",
  /* what it answered: A.R.C.: "Weeks 9-10 were the brand identity and visual system, the marketing site and the go-to-market work, and then launch" */
  "cap/go-to-market-strategy": "A.R.C.'s last two weeks were all brand, marketing site and launch plan. Ivy Park at Nordstrom had six weeks for everything.",
  /* what it answered: J. Christianson: "The product graphics come from a tree silhouette, drawn once and set over a striped field in the brand colors"; "The tree graphic was designed with apparel, candles, hangtags, and print in mind". The study no longer names a problem, so the line stays plain */
  "cap/graphic-design": "J. Christianson's product graphics come from one drawing of a tree. It sits over stripes in the brand colors, and it was designed for apparel, candles, hangtags and print.",
  /* what it answered: Sally design system: "An email or a homepage at Sally Beauty used to take weeks to make"; "The homepage has its own kit of twenty-one modules"; "every module has a desktop and a phone pair"; "Eleven homepage concepts came out of one kit" */
  "cap/homepage-design": "Sally Beauty's homepages all come from one kit. A sale and a beauty editorial can go up in the same month and look nothing alike.",
  /* About and Floor & Decor: Designer of the Quarter, 2023 */
  /* what it answered: Mountain View: "The Mountain View chalet was built in 1968 in the Pacific Northwest and hadn't been rethought since the '90s"; "taken down to the studs and rebuilt inside and out". Kitchen: "The kitchen mixes periods on purpose". Floor & Decor: "named the studio Designer of the Quarter for three bathrooms". About: "Floor & Decor named me Designer of the Quarter in 2023". Eight interiors studies */
  "cap/interior-design": "There are eight interiors here, from a 1968 chalet taken down to the studs to a Hill Country kitchen that mixes periods. Floor & Decor named me Designer of the Quarter in 2023 for three bathrooms.",
  /* what it answered: J. Christianson: "Its shape stays the same and its colors change with the setting, so the one mark can still be recognized"; Various design: "Five logos went to five clients" */
  "cap/logo-design": "J. Christianson's logo is four circles whose colors change with the setting. It's one of five logos in Branding, Print & Apparel.",
  /* what it answered: Capitan Boot Co.: "on a hangtag or across a banner"; "Capitan's identity is a primary logo, secondary badges, typographic lockups, and a set of illustrations" */
  "cap/logo-system": "Every Capitan Boot Co. mark had to read on a hangtag or across a banner. The set has a primary logo, badges, typographic lockups and illustrations.",
  /* what it answered: Fairview sitting room: "The sitting room's palette is four materials: stone, velvet, brass and warm oak, with no accent colors"; "There's no television in the room. The chairs face the fire and each other"; "The room is formal, a little glam, and comfortable to sit in" */
  "cap/material-selection": "The Fairview sitting room keeps to stone, velvet, brass and warm oak. It has no accent color and no television.",
  /* what it answered: Hill Country living: "The living room's materials were chosen for how they age"; "Every piece was chosen for how it will age, and none of it came as a set" */
  "cap/material-specification": "The Hill Country living room was specified for how it ages. The limestone, the 1950s pine and the brass are all meant to look better in ten years.",
  /* what it answered: Nordstrom framework: "Customers got the whole pile and no way through it"; "The four names sound like a magazine's sections" */
  "cap/naming": "Nordstrom's four content sections are called What's Now, On Our List, Where to Wear and Wear to Where. I wanted them to sound like a magazine's.",
  /* what it answered: Amber Shockey & Co.: "a hero pattern, a secondary, and an accent, made to layer from a single dish up to a full setting"; "Three collections are here: blue florals, black linework, red dragons. Each one sets something structured against something organic" */
  "cap/pattern-design": "Every Amber Shockey & Co. collection has a hero pattern, a secondary and an accent. The first three are blue florals, black linework and red dragons.",
  /* Various design: "the pop artist's sleeve has grunge compositing and
     hand-drawn type"; Robert Rodriguez: "Two frames from the same shoot,
     one tight and one wide, were layered as a double exposure" */
  /* what it answered: Robert Rodriguez: "The photographs were layered over each other so the same few pictures could carry a whole look"; "Two frames from the same shoot, one tight and one wide, were layered as a double exposure, so the overlap made a third picture that neither frame had on its own". The studio day is fig/four-setups' */
  "cap/photo-compositing": "Two frames, one tight and one wide, make each double exposure in the Robert Rodriguez campaign. The overlap gave us a third picture out of the same studio day.",
  /* Big Bend: "Photographs from a family trip through Big Bend and the desert
     around Marfa. | The trip was personal, and Capitan Boot Co. later used a
     few of the photographs as backdrops in its campaign." */
  "cap/photography": "I took the West Texas photographs on a family trip. A few of them later became backdrops for the Capitan Boot Co. campaign.",
  /* Cosmo Prof: "The templates set photography, type and layout once." */
  /* what it answered: Cosmo Prof: "The site was functional but dated"; "Work started with photography: high-contrast lighting, defined shadows and cleaner compositions"; "One set of templates carries promotions, brand campaigns and education modules" */
  "cap/photography-direction": "The Cosmo Prof refresh started with the photography, in high-contrast light with defined shadows. Everything the brand publishes now draws on it.",
  /* what it answered: Black & white type: "With no color to lean on, tone comes from spacing" */
  "cap/poster-design": "Three lithographs came out of six patterns, with no color and no photographs. All of the shading comes from how tightly the patterns are packed.",
  /* what it answered: Amber Shockey & Co.: "made to layer from a single dish up to a full setting"; J. Christianson: "The tree graphic was designed with apparel, candles, hangtags, and print in mind" */
  "cap/product-applications": "Amber Shockey & Co.'s patterns were designed for a single accent dish and for a whole table. J. Christianson's tree was drawn with apparel, candles and hangtags in mind.",
  /* what it answered: A.R.C.: "People skip home inventory because every app makes them type each item in by hand. A.R.C. works from the camera instead."; "Point it at a room, take a photo or a video, and the app identifies what is there, estimates replacement value, and categorizes everything in the same pass" */
  "cap/product-design": "People skip home inventory because every app makes them type. A.R.C. names what's in the room, prices it and files it, all from the camera.",
  /* what it answered: A.R.C., Development Timeline: "Weeks 1-2 went to checking the idea. Could computer vision reliably pick out household items from ordinary phone photos? ... It could, with a few caveats that ended up shaping the UX." The five steps are fig/10-weeks' */
  "cap/product-management": "Nothing got designed on A.R.C. until computer vision had proved it could read an ordinary room. The caveats from those first two weeks shaped the interface.",
  /* what it answered: Nordstrom personalization: "deliberate contrast, precise angles, and no styling props, so each image worked on its own as a story hero or stacked into a product grid" */
  "cap/product-photography-direction": "Every product for Nordstrom's personalized pages had to work as a lead story and as one square in a grid. We shot for contrast and precise angles, with no props.",
  /* what it answered: About: "writes and designs the emails, web assets and signage"; "across digital and 2,000+ stores"; You By Sally: "clean grids that ran on mobile, desktop and in-store signage" */
  "cap/retail-signage": "Sally Marketing OS makes the store signs along with the emails, for 2,000+ stores. You By Sally ran its oversized swatches on signs as well as phones.",
  /* what it answered: Fairview entry: "The light through those doors comes first. Everything else in the room is sized and placed to let it through" */
  "cap/space-planning": "The Fairview entry is two stories tall, and the light comes in through its French doors. I placed everything else to stay out of the way.",
  /* what it answered: Neiman Marcus: "On every InSite piece, the concept came first, then the shoot, then the styling and the layout. Designer spotlights featured names like Derek Lam and Helmut Lang"; "Ways-to-wear features styled one garment a few different directions." The magazine-and-store mandate is cap/editorial-design's */
  "cap/story-development": "At Neiman Marcus's InSite the concept came first, then the shoot, the styling and the layout. Derek Lam and Helmut Lang got designer spotlights, and other features styled one garment several ways.",
  /* what it answered: Jeffrey spring: "Monstera leaves and palm fronds were cropped big and used as graphic elements"; "The type got the same graphic treatment, stretched and layered for rhythm across three designer stories: JW Anderson, Valentino and Simone Rocha" */
  "cap/typography": "JW Anderson, Valentino and Simone Rocha share one Jeffrey campaign. The type was stretched and layered the way the leaves were cropped.",
  /* what it answered: Black & white type: "The amount of paper left around a letter sets the mood of the whole print" */
  "cap/typography-design": "Black & white type fills its letters with pattern, lets it spill out and runs it behind them. Color was off the table from the start.",
  /* what it answered: Jeffrey New York: "The work started with the buying team: how the floor was laid out, how pieces got grouped" */
  "cap/ux-architecture": "Jeffrey's first online store started on the shop floor, with how the buying team grouped the pieces. The navigation follows that instead of the usual categories.",
  /* Nordstrom beauty: "built as its own component so it could be reused
     for eye, cheek, or nail products" */
  /* what it answered: Nordstrom beauty: "drag across a color gradient to preview shades on their own face"; "Customers could buy the shade they chose without leaving the try-on modal" */
  "cap/ux-design": "Nordstrom's beauty hub let customers try a shade on their own face before buying it. They could upload a photo, drag across a color gradient and buy without leaving the try-on.",
  /* what it answered: Cosmo Prof: "Cosmo Prof sells salon supplies to working stylists"; "it needed to match the professionals using it"; "Typography moved to Jost, and the palette put soft neutrals against sharp black" */
  "cap/visual-design": "Cosmo Prof's stylists looked sharper than its site did. The refresh moved the type to Jost and set soft neutrals against hard black.",
  /* what it answered: DSC: "a brand that matched where the gym was headed"; "a marketing site in black and white, with heavy type and photography of actual members training" */
  "cap/web-design": "Dallas Sport Collective's site is black and white, with heavy type and photographs of members training. The founder wanted a brand that matched where the gym was headed.",
};

/* ── THE PAGE'S OWN LONGER LINE (2 Oct 2026) ──────────────────────────
   His words, on Claude Code's shelf: "in the description portion i think
   we can say even more than what the TOC section has - claude code has
   become my design tool, thinking partner, CMS, etc. it's taken what
   might have been 5-7 other applications and put them into one tool.
   let's find a way to expand there some".

   A shelf's head uses this where it has one; the index's card and the
   next-panel at a shelf's foot keep the short line above. Same two-tone
   as every line: the first sentence in ink, the rest in grey. The facts
   are his, from that message and from the sentences quoted beside
   tool/claude-code above; "five to seven" is his estimate and keeps his
   "might have been". Draft for him to read aloud. To change it, change
   the words; to take it away, delete the key.

   Then he named them, asked what they were: "Figma, animation tools,
   research tools, coding tools, the need for webflow or framer, etc even
   the need for Jira or project management - it builds and keeps track
   of all of those things". Six, inside his five to seven, in his order;
   "animation tools, research tools, coding tools" is set as "animation,
   research and coding tools" so the word does not stand three times in
   one list. */
window.ENTRY_LONG = {
  /* About, Process and AI, lifted (25 Dec 2026, his "let's elevate these"). His own threads: "i identify first ... then get into the
     building/using AI", "strategy, workflow, execution on every project", people and agents on one team; examples from the studies */
  "about/about": "My best work usually starts before there’s a brief, with a problem I’ve noticed and a first version I’ve already built. Sally Marketing OS began that way. So did the framework Nordstrom’s teams planned their stories around. My degree is in management information systems and my career has been in design, which explains most of it.",
  "about/design": "The test I hold my work to is whether it solved the problem in a beautiful way. Robert Rodriguez got one studio day and came out of it with a full campaign. Ivy Park’s launch page needed parts Nordstrom’s site didn’t have, and we built them in two weeks. One palette covered three bathrooms for Floor & Decor, which named my studio Designer of the Quarter.",
  "about/process": "I set the strategy, design the workflow and stay on the work until it ships. At Sally Beauty that began with deciding what goes to AI and what stays with people, and the marketing org now puts out five times the work. Ivy Park went from moodboard to live in six weeks, and Nordstrom kept its components in use for two years. A.R.C. ran as five two-week steps and was on the App Store in ten weeks.",
  "about/ai": "I lead a team of people and AI agents, working in a platform I built. Sally Marketing OS drafts the plan, the copy and the creative, the team decides what runs, and the org saves more than $1.5 million a year. The owner of a gym in Dallas schedules a month by saying it out loud. A.R.C. turns photographs of a house into an inventory an insurance company can use. AI has pulled design, product and engineering into one job, and that’s simply how I work now.",
  "tool/claude-code": "Claude Code is where I build. A.R.C., Sally Marketing OS and Dallas Sport Collective were all made in it, and Faux Reel took a single day. It's also my design tool, my thinking partner, this site's CMS and its build environment. It has taken what might have been five to seven other applications and put them in one tool: Figma, animation, research and coding tools, Webflow or Framer, even Jira and project management. It builds and keeps track of all of it.",
};
