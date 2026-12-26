/* ── COVER CONCEPTS, FABLE'S SET (16 Oct 2026): the driver ───────────
   Reads fragments.js the way crossref2.js CVR does (a line's studies'
   top pictures, opaque, 2400px or wider), holds the field black for the
   site's three and a half seconds, then runs the chosen concept on one
   line's pictures and goes back to black; the next run is the next
   line's. A click on a concept or a line plays it now.

   Each concept is one function, run(c), given the field, its size, the
   decoded pictures and the line. It builds what it needs inside c.box,
   moves it, and resolves when the field is black again; the driver
   clears up. c.wait and c.anim throw when the run was stopped under it
   (a click, a hidden tab), so a concept never has to check.

   Two tempos (16 Oct, after his reel reference, Massive Assembly's):
   even, each concept's own beats as first built, and reel, burst and
   hold: three pictures at 170 ms, one held for two seconds, two more at
   160, the last held, then out. c.beats carries that list on the reel
   tempo and is null on the even one; each concept reads it its own way.
   The reel runs 157 cuts in 95 s with a median gap of a quarter second
   and holds of up to six: the sizzle is the contrast, not the speed. */
(() => {
  const D = window.DENSITY;
  if (!D) return;
  const $ = (s) => document.querySelector(s);
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const STOP = Symbol("stopped");
  const EASE = {
    out: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    inout: "cubic-bezier(0.7, 0, 0.15, 1)",
    in: "cubic-bezier(0.6, 0, 0.9, 0.45)",
    burn: "cubic-bezier(0.72, 0, 0.18, 1)",
  };
  /* the same curves as functions, for the moves driven by hand */
  const fn = {
    in: (p) => p * p * p,
    out: (p) => 1 - Math.pow(1 - p, 3),
    inout: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    linear: (p) => p,
  };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const FIELD = $("#field"), BOX = $("#cvr"), NAME = $("#cvr-n"), SAY = $("#say");
  /* cut fourteen (15 Nov 2026): the bento's materials (looks/td.css, the Rams tone): the dark cards' warm
     charcoal for the black, their cream for the map's type and wires, a tile a step up from the charcoal,
     the card's corner and the pictures' */
  const BT = { ink: "#2D2A26", cream: "#ECE6DA", tile: "#3A3631", r: 18, pr: 12 };
  /* cut fifteen: the Range card's knobs (the Rams tone's --b1 to --b5), one for each of its five leads,
     any other value on one of them by its name; the words on a knob, as td.css sets them */
  BT.knobs = { "ai strategy": "#BFA07A", "ai integration": "#3B4B59", "product design": "#AF2E1B", "creative direction": "#736B1E", "interior design": "#CC6324" };
  /* and the capabilities the way runs along most, spread over them so the chips aren't all one colour */
  BT.also = { "art direction": "#736B1E", "design systems": "#3B4B59", "campaign design": "#BFA07A", "furniture curation": "#CC6324", "finish selection": "#BFA07A", "fixture sourcing": "#736B1E" };
  const knobOf = (v) => { const k = String(v || "").toLowerCase(), K = BT.knobs, ks = Object.values(K); if (K[k]) return K[k]; if (BT.also[k]) return BT.also[k]; let h = 7; for (const ch of k) h = (h * 31 + ch.charCodeAt(0)) | 0; return ks[Math.abs(h) % ks.length]; };
  const knobInk = (hex) => (hex === "#BFA07A" || hex === "#CC6324" ? BT.ink : BT.cream);
  const HTML = document.documentElement;
  const Q = new URLSearchParams(location.search);

  /* ── the data: what CVR reads ── */
  const study = new Map(D.studies.map((s) => [s.k, s]));
  const heroOf = (k) => { const s = study.get(k), p = s && s.top; return p && p.src && p.w >= 2400 && !p.alpha ? p : null; };
  const picsOf = (k) => { const seen = new Set(); return D.frags.filter((f) => f.kind === "pic" && f.k === k && f.src && !f.alpha && f.t768 && !seen.has(f.src) && seen.add(f.src)); };
  const LINES = D.lines
    .map((l) => ({ name: l.name, tag: l.tag, color: l.color, studies: l.studies, heroes: l.studies.map((k) => ({ k, p: heroOf(k) })).filter((x) => x.p) }))
    .filter((l) => l.heroes.length >= 3);
  const PER = 6;
  /* the reel tempo, per picture: how long each holds the field before
     the next arrives; the last one's is its hold before the out */
  const reelBeats = (n) => [...Array(n)].map((_, i) => (i === n - 1 ? 1500 : i === 3 ? 1900 : i < 3 ? 170 : 160));

  /* ── the statement, as the cover sets it ── */
  const sayBuild = () => {
    const st = D.statement || {};
    const links = (D.links || []).filter((l) => /^mailto:|linkedin\.com/.test(l.v));
    const linkA = (l) => { const mail = /^mailto:/.test(l.v); return '<a href="' + esc(l.v) + '"' + (mail ? ' class="em"' : "") + ">" + esc(mail ? l.v.slice(7) : l.k) + "</a>"; };
    const whole = (t) => esc(t).replace(/(\w+-\w+)/g, '<span class="nw">$1</span>');
    SAY.replaceChildren(
      el("div", "by", "<span>Work by Jeremy Prasatik</span>" + links.map(linkA).join("")),
      el("div", "say", whole(st.ink || "") + (st.grey ? ' <span class="g">' + whole(st.grey) + "</span>" : "")));
    const fit = () => { const gw = SAY.clientWidth, mx = Math.min(40, Math.max(24, gw * 0.048)); SAY.querySelector(".say").style.fontSize = mx + "px"; };
    fit(); addEventListener("resize", fit);
  };
  sayBuild();

  /* ── pictures: decoded once, cloned into the field ── */
  const cache = new Map();
  const load = (src) => {
    if (cache.has(src)) return cache.get(src);
    const p = new Promise((res) => {
      const im = new Image(); im.alt = ""; im.decoding = "async"; let done = false;
      const fin = (x) => { if (!done) { done = true; res(x); } };
      im.onload = () => (im.decode ? im.decode().then(() => fin(im), () => fin(im)) : fin(im)); im.onerror = () => fin(null);
      setTimeout(() => fin(im.complete && im.naturalWidth ? im : null), 6000);
      im.src = encodeURI(src);
    });
    cache.set(src, p); return p;
  };

  /* ── the reel's other material (16 Oct, his "uber reel" ask): the app
     clips the sizzle pages hold, the faces the studies declare in their
     data, a study's colours, and a clip loader ── */
  /* most clips move for only part of their length, and a run of a second
     shows a second and a half of one (17 Oct, his "one fast portion or
     flow" note): from and to bound where a run starts, in seconds, on the
     part that moves inside the crop. A.R.C.'s scan analyses with little
     change until five seconds, its item and reports pages sit still for
     two; Sally's email shows a white "Generating" page before its three
     sections arrive, and the Figma build fills from the canvas's left,
     its middle empty for the first half, which fx (where the crop
     centres across the clip) moves off */
  const CLIPS = [
    { k: "arc", src: "/lab/arc-sizzle/vid/scan@540.mp4", w: 540, h: 1174, from: 4.9, to: 5.6 },
    { k: "arc", src: "/lab/arc-sizzle/vid/home@540.mp4", w: 540, h: 1174 },
    { k: "arc", src: "/lab/arc-sizzle/vid/item@540.mp4", w: 540, h: 1174, from: 1.9, to: 2.5 },
    { k: "arc", src: "/lab/arc-sizzle/vid/reports@540.mp4", w: 540, h: 1174, from: 2.45, to: 2.9 },
    { k: "sally-os", src: "/lab/sally-sizzle/vid/email@1000.mp4", w: 1000, h: 678, from: 1.55, to: 1.65 },
    { k: "sally-os", src: "/lab/sally-sizzle/vid/figma@1000.mp4", w: 1000, h: 678, fx: 0.36, from: 2.9 },
  ];
  const FACES = [
    { k: "arc", face: "Ogg", weight: 400 },
    { k: "capitan-boot-co", face: "Northwest", weight: 400 },
    { k: "hill-country-oak", face: "Greatdome", weight: 400 },
    { k: "cosmo-prof", face: "Jost", weight: 200 },
  ];
  /* the uber's pictures (17 Oct, his "swap in more of the hero images
     and mockups from the case studies" ask, seventeen examples attached):
     the heroes and mockups of the bigger, newer projects he named, Ivy
     Park, A.R.C., Sally OS, Nordstrom personalization, the Hill Country
     kitchen and DSC, with his seventeen, which every run shows. x is one
     of his; h, a picture that can carry a hold. A path without a leading
     slash is under /case-studies; the Ivy Park signage is the board's
     webp, the original being 6.6 MB */
  const REEL = [
    ["ivy-park", "ivy-park/ivy-park-roller-skate-cover.jpg", "xh"],
    ["ivy-park", "ivy-park/ivy-park-campaign-assets-grid-overview.jpg", "xh"],
    ["ivy-park", "ivy-park/ivy-park-polygon-portrait-frame-logo.webp", "h"],
    ["ivy-park", "ivy-park/ivy-park-nordstrom-laptop-brand-experience-mockup.jpg", "h"],
    ["ivy-park", "ivy-park/ivy-park-nordstrom-mobile-experience-mockup.jpg", ""],
    ["ivy-park", "ivy-park/ivy-park-debut-collection-beanie-portrait-dancer.jpg", ""],
    ["ivy-park", "ivy-park/ivy-park-debut-collection-shop-the-look.jpg", ""],
    ["ivy-park", "/lab/board-thumbs/ivy-park/ivy-signage.webp", "xh"],
    ["arc", "hp/rhs-arc-app-project-select-phone.jpg", "xh"],
    ["arc", "arc/arc-multi-device-lifestyle-hero.jpg", "h"],
    ["arc", "arc/arc-app-tablet-kitchen-living-room-lifestyle.jpg", "h"],
    ["arc", "arc/arc-app-kitchen-project-selection-lifestyle.jpg", ""],
    ["arc", "arc/arc-app-vinyl-turntable-shelves-lifestyle.jpg", ""],
    ["arc", "arc/arc-three-screen-lifestyle-mockup.png", ""],
    ["arc", "arc/arc-five-screen-app-showcase.png", ""],
    ["arc", "arc/demo/stills/arc-hero-3840.jpg", ""],
    ["arc", "arc/demo/stills/arc-browse-plate-2400.jpg", ""],
    ["sally-os", "sally-os/heroes-2/sally-os-asset-hub-hero.jpg", "h"],
    ["sally-os", "sally-os/heroes-2/sally-os-asset-hub-platform-hero.jpg", "h"],
    ["sally-os", "sally-os/heroes-2/sally-os-asset-hub-detail.jpg", ""],
    ["sally-os", "sally-os/heroes-2/sally-os-brand-brain-hero.jpg", ""],
    ["sally-os", "sally-os/heroes-2/sally-os-utilities-marketplace-hero.jpg", ""],
    ["sally-os", "sally-os/sally-os-dashboard-grid-overview.png", ""],
    ["sally-os", "sally-os/sally-os-model-chat-interface.png", ""],
    ["sally-os", "sally-os/sally-os-model-selection-dual-view.png", ""],
    ["sally-os", "sally-os/sally-os-marketing-insight-dual-view.png", ""],
    ["sally-os", "sally-os/sally-os-product-asset-library.png", ""],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-homepage-laptop-mockup-hero.jpg", "xh"],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-beauty-queen-woman-floral-dress-autumn-leaves-boots-watches-bowling-balls-90s-revibe-editorial-lifestyle.jpg", "xh"],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-womens-fashion-lifestyle-products-floral-print-pajamas-pink-sweater-red-dress-black-boots-accessories-shopping-interface.jpg", "xh"],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-mobile-phone-fashion-shopping-app-interface-white-surface-daisies-outdoor-lifestyle.jpg", ""],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-woman-model-blue-floral-print-dress-black-white-geometric-strappy-heels-yellow-sofa-editorial.jpg", ""],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-mobile-app-interface-fashion-lookbook-handbag-blazer-white-background-product-display.jpg", ""],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-woman-model-black-leather-jacket-handbag-sunglasses-heels-white-studio-lifestyle-lookbook.jpg", ""],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-laptop-website-interface-fashion-ecommerce-floral-field-outdoor-lifestyle.jpg", ""],
    ["nordstrom-personalization", "nordstrom-personalization/nordstrom-personalization-system-design-mens-fashion-essentials-sunglasses-sneakers-blazer-chinos-leather-accessories-ecommerce-lifestyle.jpg", ""],
    ["nordstrom-framework", "hp/rhs-nordstrom-framework-on-our-list.jpg", "xh"],
    ["nordstrom-framework", "nordstrom-framework/hero1.png", ""],
    ["nordstrom-framework", "nordstrom-framework/hero3.png", ""],
    ["nordstrom-framework", "nordstrom-framework/hero4.png", ""],
    ["loved-by-nordstrom", "hp/rhs-loved-by-nordstrom-ipad.jpg", "xh"],
    ["loved-by-nordstrom", "loved-by-nordstrom/loved-by-nordstrom-gallery-wall-campaign-tiles-tibi-center.jpg", ""],
    ["loved-by-nordstrom", "loved-by-nordstrom/loved-by-nordstrom-iphone-instagram-stories-tibi-trench.jpg", ""],
    ["loved-by-nordstrom", "loved-by-nordstrom/loved-by-nordstrom-iphone-landing-page-corduroy-couch.jpg", ""],
    ["hill-country-kitchen", "hill-country-kitchen/hill-country-kitchen-island-pendants-marble-wide.jpg", "xh"],
    ["hill-country-kitchen", "hill-country-kitchen/hill-country-kitchen-wide-dining-island-windows.jpg", ""],
    ["hill-country-kitchen", "hill-country-kitchen/hill-country-kitchen-pantry-fridge-pendant-window.jpg", ""],
    ["hill-country-kitchen", "hill-country-kitchen/hill-country-kitchen-marble-backsplash-sink-detail.jpg", ""],
    ["hill-country-kitchen", "hill-country-kitchen/hill-country-kitchen-range-stove-brass-knobs-marble.jpg", ""],
    ["hill-country-kitchen", "hill-country-kitchen/hill-country-kitchen-dining-table-chairs-full.jpg", ""],
    ["hill-country-kitchen", "hill-country-kitchen/hill-country-kitchen-full-view-beams-runner-island.jpg", ""],
    ["hill-country-bath", "hill-country-bath/hill-country-bath-his-vanity-valet-stand-antique-mirror.jpg", "xh"],
    ["hill-country-bath", "hill-country-bath/hill-country-bath-her-vanity-wall-glass-cabinet-sconces.jpg", "xh"],
    ["hill-country-bath", "hill-country-bath/hill-country-bath-vanity-marble-globe-sconces-sage.jpg", ""],
    ["hill-country-bath", "hill-country-bath/hill-country-bath-freestanding-tub-wood-ceiling-painting.jpg", ""],
    ["dsc", "hp/rhs-dallas-sport-collective-laptop-stool.jpg", "h"],
    ["dsc", "hp/rhs-dallas-sport-collective-website-app.jpg", "h"],
    ["dsc", "dsc/dsc-marketing-site-phone-hero.jpg", "h"],
    ["dsc", "dsc/dsc-ai-scheduler-phone-hero.jpg", ""],
    ["dsc", "dsc/dsc-owner-calendar-week-phone.jpg", ""],
    ["dsc", "dsc/dsc-marketing-site-facilities-equipment.jpg", ""],
    ["dsc", "dsc/dsc-marketing-site-recovery-section.jpg", ""],
    ["robert-rodriguez", "robert-rodriguez/neiman-marcus-robert-rodriguez-woman-model-pink-blazer-cream-polka-dot-dress-orange-red-backdrop-editorial-campaign.jpg", "xh"],
    ["robert-rodriguez", "robert-rodriguez/neiman-marcus-robert-rodriguez-woman-yellow-blazer-white-pants-coral-heels-curly-hair-pink-orange-gradient-studio-editorial-portrait.jpg", "xh"],
    ["robert-rodriguez", "hp/rhs-robert-rodriguez-storefront-window.jpg", ""],
    ["robert-rodriguez", "robert-rodriguez/robert-rodriguez-logo-typography-gradient-orange-pink-coral-color-palette-branding-design.jpg", ""],
    ["capitan-boot-co", "capitan-boot-co/capitan-boot-co-western-original-desert-landscape-cattle-skull-logo-prickly-pear-cactus-agave-plants-arid-mountains-branding-campaign.jpg", "xh"],
    ["capitan-boot-co", "capitan-boot-co/capitan-boot-co-western-original-buffalo-silhouette-desert-landscape-mesa-mountains-sage-brush-terrain-branding-campaign.jpg", ""],
    ["capitan-boot-co", "capitan-boot-co/capitan-boot-co-western-original-logo-design-buffalo-bison-diamond-badge-mountain-desert-landscape-branding.jpg", ""],
    ["branding-graphics", "branding-graphics/branding-graphics-inna-foil-zine-orange-dress-lifestyle.jpg", "xh"],
    ["branding-graphics", "branding-graphics/okina.jpg", ""],
    ["branding-graphics", "branding-graphics/branding-graphics-abc-123-typography-poster-lifestyle.jpg", ""],
    ["branding-graphics", "branding-graphics/branding-graphics-up-up-and-away-balloon-poster-lifestyle.jpg", ""],
    ["black-white-type", "black-white-type/typography-patterns-the-fancy-poster-wood-surface-lifestyle.jpg", "xh"],
    ["black-white-type", "black-white-type/typography-patterns-stepper-poster-bench-lifestyle.jpg", ""],
    ["black-white-type", "black-white-type/typography-patterns-white-poster-gate-lifestyle.jpg", ""],
  ].map(([k, src, f]) => ({ k, p: { src: src[0] === "/" ? src : "/case-studies/" + src }, his: f.includes("x"), can: f.includes("h") }));
  /* a project as he names them: the Nordstrom studies are one, the
     kitchen, the bath and the living room are the Hill Country home */
  const GROUP = (k) => (/^nordstrom-|-nordstrom$/.test(k) ? "nordstrom" : /^hill-country-(kitchen|bath|living)$/.test(k) ? "hill" : ["ivy-park", "arc", "sally-os", "dsc"].includes(k) ? k : "other");
  /* a project for "not two in a row": the rest are each their own */
  const PROJ = (k) => (GROUP(k) === "other" ? k : GROUP(k));
  /* how many beyond his each run shows of the projects he named, Sally OS
     and DSC the most, as none of his seventeen are theirs */
  const MORE = { "ivy-park": 3, arc: 4, "sally-os": 6, "nordstrom-personalization": 1, "hill-country-kitchen": 2, dsc: 5 };
  /* the projects' own logos, for the uber's flipping marks; the DSC mark
     is black on white, so it multiplies into a white flood */
  const LOGOS = [
    { k: "ivy-park", src: "/brands/ivy-park.svg" },
    { k: "nordstrom-personalization", src: "/brands/nordstrom.svg" },
    { k: "arc", src: "/case-studies/arc/demo/patterns/logo-lockup.svg" },
    { k: "sally-os", src: "/lab/sally-demos/assets/Sally-Logo.svg" },
    { k: "dsc", src: "/lab/dsc-demos/assets/logo-mark.png", multiply: true },
    { k: "capitan-boot-co", src: "/case-studies/capitan-boot-co/buffalo-logo.png" },
  ];
  /* cut ten's marks (20 Oct): A.R.C.'s lockup reversed out of black (his
     "maybe the other could be on a black background and we reverse the
     logo"), Sally's on a warm sand drawn from its own caramel in place of
     its grey (his "maybe something warmer") */
  const REV10 = new Set(["arc"]), FLOOD10 = { "sally-os": "#E9CDB7" };
  /* cut eleven's ground for the apps' screens (20 Oct, his "let's pick
     something darker here - doesnt have to be black but the light green
     feels off"): the project's colour taken down to a deep shade of its
     own hue, A.R.C.'s sage to a dark olive */
  const deepOf = (hex) => {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "")); if (!m) return "#1a1a1a";
    const v = parseInt(m[1], 16), r = (v >> 16 & 255) / 255, g = (v >> 8 & 255) / 255, b = (v & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    const h = !d ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4, sat = Math.min(0.3, d / (1 - Math.abs(mx + mn - 1) || 1)), L = 0.17;
    const C = (1 - Math.abs(2 * L - 1)) * sat, X = C * (1 - Math.abs((h % 2) - 1)), o = L - C / 2;
    const rgb = h < 1 ? [C, X, 0] : h < 2 ? [X, C, 0] : h < 3 ? [0, C, X] : h < 4 ? [0, X, C] : h < 5 ? [X, 0, C] : [C, 0, X];
    return "#" + rgb.map((x) => Math.round((x + o) * 255).toString(16).padStart(2, "0")).join("");
  };
  /* cut five's sections (17 Oct, his "what if we did it in sections"):
     the site's own lines, each project in one. Ivy Park is in the digital
     line too, but reads as a campaign here */
  const SECTIONS = [
    { id: "apps", word: "Apps", keys: ["arc", "sally-os", "dsc"] },
    { id: "digital", word: "Digital", keys: ["nordstrom-personalization", "nordstrom-framework", "loved-by-nordstrom"] },
    { id: "campaigns", word: "Campaigns", keys: ["ivy-park", "robert-rodriguez", "capitan-boot-co", "branding-graphics", "black-white-type"] },
    { id: "interiors", word: "Interiors", keys: ["hill-country-kitchen", "hill-country-bath"] },
  ];
  const secOf = (k) => { const s = SECTIONS.find((x) => x.keys.includes(k)); return s ? s.id : inLine("interiors", k) ? "interiors" : inLine("app", k) ? "apps" : inLine("creative", k) || inLine("branding", k) ? "campaigns" : "digital"; };
  const lum = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "")); if (!m) return 0.5; const v = parseInt(m[1], 16); return (0.2126 * (v >> 16 & 255) + 0.7152 * (v >> 8 & 255) + 0.0722 * (v & 255)) / 255; };
  const colorsOf = (k) => {
    const st = study.get(k); let p = st && st.palette;
    if (Array.isArray(p)) p = p.map((x) => (typeof x === "string" ? x : x && x.hex));
    if (!p || !p.length) { const f = D.frags.find((f) => f.kind === "palette" && f.k === k); p = f ? f.colors.map((c) => c.hex) : []; }
    return p.filter((h) => /^#[0-9a-f]{6}$/i.test(h || ""));
  };
  /* the darkest of a study's colours carries a hold under the white
     statement; the brightest is for a flash the eye only just catches */
  const darkOf = (k) => { const p = colorsOf(k).filter((h) => lum(h) < 0.5); const st = study.get(k); return p.length ? p.sort((a, b) => lum(a) - lum(b))[0] : (st && st.fill) || "#1a1a1a"; };
  const brightOf = (k) => { const p = colorsOf(k); const st = study.get(k); return p.length ? p.sort((a, b) => lum(b) - lum(a))[0] : (st && st.fill) || "#F3F0ED"; };
  /* a type card's ground in cut four: the study's own colour, or its
     brightest where that is all but black, so no card reads as the black */
  const cardOf = (k) => { const st = study.get(k), f = st && st.fill; return f && /^#[0-9a-f]{6}$/i.test(f) && lum(f) >= 0.1 ? f : brightOf(k); };
  const vcache = new Map();
  const loadClip = (clip) => {
    if (vcache.has(clip.src)) return vcache.get(clip.src);
    const p = new Promise((res) => {
      const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.preload = "auto"; v.loop = true; v.src = clip.src;
      let done = false; const fin = (ok) => { if (!done) { done = true; res(ok ? v : null); } };
      v.addEventListener("canplaythrough", () => fin(true), { once: true });
      v.addEventListener("error", () => fin(false), { once: true });
      setTimeout(() => fin(v.readyState >= 2), 6000);
      v.load();
    });
    vcache.set(clip.src, p); return p;
  };
  /* a cropped clip's left edge, and where a run of ms at 1.5 starts */
  const clipX = (cl, W, w) => Math.min(0, Math.max(W - w, W / 2 - (cl.fx || 0.5) * w));
  const clipT = (cl, v, ms) => { const span = Math.max(0, (v.duration || 0) - (ms / 1000) * 1.5), b = Math.min(span, cl.to != null ? cl.to : span), a = Math.min(cl.from || 0, b); return a + Math.random() * (b - a); };
  /* the statement's three words, as the lines sort the studies: the
     interiors are place; the systems and the apps are product; the
     branding and the campaign work is brand (digital work that is also
     creative is a campaign, so brand; digital alone is product) */
  const inLine = (tag, k) => { const l = D.lines.find((x) => x.tag === tag); return !!(l && l.studies.includes(k)); };
  const actOf = (k) => (inLine("interiors", k) ? "place" : inLine("systems", k) || inLine("app", k) ? "product" : inLine("branding", k) || inLine("creative", k) ? "brand" : inLine("digital", k) ? "product" : "brand");
  const ACTS = ["brand", "product", "place"];
  const cv2 = document.createElement("canvas").getContext("2d");
  /* a logo's ink, the mean luminance of its opaque pixels, so a flood
     under it is chosen to contrast: a dark mark gets the bright colour */
  const inkOf = (im) => {
    try {
      const cv = document.createElement("canvas"), n = 48; cv.width = n; cv.height = n;
      const g = cv.getContext("2d"); g.drawImage(im, 0, 0, n, n);
      const d = g.getImageData(0, 0, n, n).data; let sum = 0, wt = 0;
      for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] / 255; if (a < 0.2) continue; sum += a * (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255; wt += a; }
      return wt ? sum / wt : 1;
    } catch (e) { return 1; }
  };
  const floodFor = (k, im) => (inkOf(im) < 0.45 ? brightOf(k) : darkOf(k));
  /* the font size at which a line of text fills a width, capped by a height */
  const fitSize = (text, weight, fam, maxW, maxH, track) => {
    cv2.font = weight + " 100px " + fam; const w = cv2.measureText(text).width * (1 + (track || 0)) || 1;
    return Math.max(12, Math.min(maxW * 100 / w, maxH));
  };

  /* ══════════════════════════════════════════════════════════════════
     THE CONCEPTS
     ══════════════════════════════════════════════════════════════════ */
  const CONCEPTS = [
    /* ── 1 · Tunnel ─────────────────────────────────────────────────
       Each picture opens as a small frame in the middle of the last one
       and grows until it is the field; the next is already opening
       inside it. The growth follows a camera moving at one speed toward
       a wall (size over distance), so it accelerates as it arrives. The
       last frame is black, and grows the same way. */
    {
      id: "tunnel", name: "Tunnel",
      dk: "Each picture opens inside the last and grows to fill the field, the camera moving forward through the work. The black is the last frame.",
      async run(c) {
        const { box, ims, beats } = c;
        const S0 = c.s0 || 0.13, DUR = 700, GAP = 0.6;
        const law = (p) => (p <= 1 ? S0 / (1 - p * (1 - S0)) : 1 + (p - 1) * 2.6);
        const active = []; let live = true;
        /* c.land (cut four): no black frame; the last picture fills the
           field on its own beat and settles there, and the next scene cuts
           in over it, so the push runs on for as long as the field shows it */
        const land = !!c.land;
        const tick = (now) => {
          if (!live || !c.alive() || (land && !box.isConnected)) return;
          /* a held frame slows to a stop once it fills the field (the camera
             pausing), instead of pushing on behind the next one */
          for (const a of active) { const p = Math.max(0, (now - a.t) / a.d), s = p > 1 && a.hold ? 1 + 0.2 * (1 - Math.exp(-(p - 1) * 2.4)) : law(p); a.node.style.transform = "scale(" + s.toFixed(4) + ")"; }
          for (let i = active.length - 1; i > 0; i--) if ((now - active[i].t) / active[i].d >= 1) { active.splice(0, i).forEach((a) => a.node.remove()); break; }
          requestAnimationFrame(tick);
        };
        /* on the reel tempo a burst's frames grow in a quarter second
           with the next already opening inside, the held one takes the
           full push and then sits, and the black cuts in hard */
        const dur = (i) => (!beats ? DUR : i === ims.length ? 240 : land && i === ims.length - 1 ? beats[i] : Math.min(DUR, Math.round(beats[i] * 1.6)));
        const gap = (i) => (!beats ? DUR * GAP : i === ims.length ? 240 : beats[i]);
        requestAnimationFrame(tick);
        const nodes = ims.map((_, i) => {
          const w = el("div", "tn"); w.appendChild(c.pic(i));
          /* the tunnel bends a little: each frame grows from a point just off the centre */
          w.style.transformOrigin = c.origin || (50 + (i % 2 ? 6 : -6)) + "% " + (50 + ((i >> 1) % 2 ? 5 : -5)) + "%";
          return w;
        });
        if (!land) nodes.push(el("div", "tn"));
        try {
          for (let i = 0; i < nodes.length; i++) {
            const w = nodes[i]; w.style.transform = "scale(" + S0 + ")"; w.style.zIndex = String(i + 1); box.appendChild(w);
            /* the first is already on its way when the run starts, so the
               field does not sit on a small picture before anything moves */
            const d = dur(i), back = i ? 0 : d * 0.45;
            active.push({ node: w, d, t: performance.now() - back, hold: !!beats && i < ims.length && (beats[i] >= 500 || (land && i === ims.length - 1)) });
            /* landing, each frame opens on its own beat, the first's head start and all */
            await c.wait(Math.max(0, Math.round(gap(i) - (land ? 0 : back))));
          }
          if (land) return;
          const last = nodes.length - 1;
          await c.wait(Math.max(0, Math.round(dur(last) - gap(last))) + 60);
        } finally { if (!land) live = false; }
      },
    },

    /* ── 2 · Contact sheet ─────────────────────────────────────────
       The field fills tile by tile, in a scatter, with the line's
       pictures at thumbnail size and a few of its studies' colours, on a
       2px black gutter. Full, it holds a beat; then the centre tile
       opens to the field with the line's lead picture, holds, closes
       back into its cell, and the sheet goes dark in another scatter. */
    {
      id: "sheet", name: "Contact sheet", thumbs: true,
      dk: "The field fills tile by tile with the line's pictures and a few of its colours, then one tile opens to full size and the sheet goes dark again.",
      async run(c) {
        const { box, W, H, thumbs, line, ims } = c, R = !!c.beats;
        const G = 2, cols = 5, rows = Math.max(3, Math.round(cols * H / W));
        const tw = (W - G * (cols - 1)) / cols, th = (H - G * (rows - 1)) / rows, N = cols * rows;
        const fills = line.studies.map((k) => study.get(k)).filter((s) => s && s.fill && !/^#(000000|141414|0E0E0E)$/i.test(s.fill)).map((s) => s.fill);
        const cells = []; let f = 0, tI = 0;
        for (let i = 0; i < N; i++) cells.push(i % 7 === 3 && fills.length ? { sw: fills[f++ % fills.length] } : { im: thumbs[tI++ % thumbs.length] });
        const rect = (i) => { const x = i % cols, y = (i / cols) | 0; return { l: x * (tw + G), t: y * (th + G) }; };
        const tiles = cells.map((cell, i) => {
          const r = rect(i), t = el("div", "tl");
          t.style.cssText = "left:" + r.l + "px;top:" + r.t + "px;width:" + tw + "px;height:" + th + "px";
          if (cell.sw) t.style.background = cell.sw; else t.appendChild(cell.im.cloneNode());
          return t;
        });
        const order = shuffle([...Array(N).keys()]);
        for (const i of order) { box.appendChild(tiles[i]); await c.wait(R ? 16 : 40); }
        await c.wait(R ? 180 : 320);
        const ci = ((rows / 2) | 0) * cols + ((cols / 2) | 0), r = rect(ci);
        const from = { left: r.l + "px", top: r.t + "px", right: (W - r.l - tw) + "px", bottom: (H - r.t - th) + "px" };
        const to = { left: "0px", top: "0px", right: "0px", bottom: "0px" };
        const bl = el("div", "bl"); Object.assign(bl.style, from); bl.appendChild(c.pic(0)); box.appendChild(bl);
        await c.anim(bl, [from, to], { duration: R ? 320 : 560, easing: EASE.inout, fill: "forwards" });
        await c.wait(R ? 1900 : 840);
        /* on the reel tempo the open tile cuts through two more and holds a third before it closes */
        if (R) for (let i = 1; i < Math.min(4, ims.length); i++) { bl.replaceChildren(c.pic(i)); await c.wait(i === 3 ? 1200 : 160); }
        await c.anim(bl, [to, from], { duration: R ? 240 : 440, easing: EASE.inout, fill: "forwards" });
        bl.remove();
        for (const i of shuffle(order.slice())) { tiles[i].remove(); await c.wait(R ? 12 : 24); }
      },
    },

    /* ── 3 · Columns ───────────────────────────────────────────────
       Four columns, the index's own count, each cutting through the
       line's pictures on its own beat so the field never cuts as one;
       then all four land at once on slices of one picture and read as
       a whole. The black comes back as the columns drop, left to right. */
    {
      id: "columns", name: "Columns",
      dk: "Four columns, the index's own count, each cutting on its own beat, then all four land on slices of one picture and read as a whole.",
      async run(c) {
        const { box, W, H, ims } = c, R = !!c.beats;
        const N = 4, G = 2, cw = (W - G * (N - 1)) / N, n = ims.length;
        const cols = [...Array(N)].map((_, j) => { const d = el("div", "col"); d.style.cssText = "left:" + j * (cw + G) + "px;width:" + cw + "px"; box.appendChild(d); return d; });
        const show = (j, i) => { const im = c.pic(i); im.style.cssText = "left:0;width:100%;height:100%;object-position:" + (j * 33) + "% 50%"; cols[j].replaceChildren(im); };
        const T = R ? c.span || 1200 : 2100, beats = R ? [150, 190, 170, 210] : [300, 380, 340, 420], offs = R ? [0, 70, 40, 110] : [0, 130, 60, 190], steps = [], B = c.beats || [];
        cols.forEach((_, j) => { let t = offs[j], k = j * 2; while (t < T) { steps.push({ t, j, i: k % n }); k++; t += beats[j]; } });
        steps.sort((a, b) => a.t - b.t);
        let last = 0;
        for (const s of steps) { await c.wait(s.t - last); last = s.t; show(s.j, s.i); }
        await c.wait(T - last);
        const whole = (i) => cols.forEach((col, j) => { const im = c.pic(i); im.style.cssText = "left:" + (-j * (cw + G)) + "px;width:" + W + "px;height:" + H + "px"; col.replaceChildren(im); });
        /* on the reel tempo: land and hold, one quick cut, land on the last and hold */
        if (c.flips === false) { await c.wait(c.rest || 260); } else if (R) { whole(n - 3); await c.wait(B[n - 3] || 1900); whole(n - 2); await c.wait(B[n - 2] || 160); whole(n - 1); await c.wait(B[n - 1] || 1400); }
        else { whole(n - 1); await c.wait(920); }
        await Promise.all(cols.map((col, j) => c.wait(j * (R ? 40 : 70)).then(() => c.anim(col, [{ transform: "translateY(0)" }, { transform: "translateY(102%)" }], { duration: R ? 220 : 340, easing: EASE.in, fill: "forwards" }))));
      },
    },

    /* ── 4 · The word ──────────────────────────────────────────────
       The line's name set large in the site's bold, the pictures cutting
       inside its letters. Then the letters open: the word grows until a
       stroke is wider than the field and the picture floods it. It
       holds, the word closes again around the picture, and the field
       cuts to black. */
    {
      id: "word", name: "The word",
      dk: "The line's name set large; the pictures cut inside its letters, then the letters open and the picture floods the field.",
      async run(c) {
        const { box, W, H, ims, line, beats } = c;
        if (document.fonts && document.fonts.load) await document.fonts.load("700 100px 'Avenir Next'").catch(() => {});
        const text = line.name;
        const cv = document.createElement("canvas").getContext("2d"); cv.font = "700 100px 'Avenir Next', 'Helvetica Neue', Arial, sans-serif";
        const tw = cv.measureText(text).width * (1 - 0.04 * 0.9);
        const FS = Math.min((0.9 * W * 100) / tw, 0.78 * H);
        const NS = "http://www.w3.org/2000/svg";
        const sv = document.createElementNS(NS, "svg"); sv.setAttribute("viewBox", "0 0 " + W + " " + H); sv.setAttribute("class", "wd");
        sv.innerHTML =
          '<defs><mask id="wdm" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" fill="#000"/>' +
          '<text x="' + W / 2 + '" y="0" fill="#fff" text-anchor="middle">' + esc(text) + "</text></mask></defs>" +
          '<image class="in" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice" mask="url(#wdm)"/>' +
          '<image class="full" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMid slice" opacity="0"/>';
        const inImg = sv.querySelector(".in"), full = sv.querySelector(".full"), txt = sv.querySelector("text");
        /* the word's size by hand, so the mask redraws each frame; the
           baseline follows so the capitals stay centred */
        const size = (s) => { const fs = FS * s; txt.setAttribute("font-size", fs); txt.setAttribute("y", H / 2 + fs * 0.355); };
        size(1);
        const href = (node, i) => node.setAttribute("href", ims[i].src);
        box.appendChild(sv);
        const n = ims.length;
        /* the cuts inside the letters take the beats; on the reel tempo
           the held one sits inside the word, and the open is the last hold */
        for (let i = 0; i < n - 1; i++) { href(inImg, i); await c.wait(beats ? beats[i] : i === 0 ? 440 : 290); }
        href(inImg, n - 1); href(full, n - 1);
        await c.wait(beats ? 200 : 300);
        const OPEN = beats ? 520 : 900, BIG = 16, CLOSE = beats ? 300 : 560;
        c.tween(OPEN, fn.in, (p) => size(1 + (BIG - 1) * p)).catch(() => {});
        await c.anim(full, [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1, offset: 0.82 }, { opacity: 1 }], { duration: OPEN, fill: "forwards" });
        await c.wait(beats ? beats[n - 1] : 720);
        c.tween(CLOSE, fn.out, (p) => size(BIG - (BIG - 1) * p)).catch(() => {});
        await c.anim(full, [{ opacity: 1 }, { opacity: 0, offset: 0.38 }, { opacity: 0 }], { duration: CLOSE, fill: "forwards" });
        await c.wait(beats ? 60 : 140);
        await c.anim(sv, [{ opacity: 1 }, { opacity: 0 }], { duration: beats ? 90 : 160, fill: "forwards" });
      },
    },

    /* ── 5 · Press ─────────────────────────────────────────────────
       A picture arrives as three plates, one for each of red, green and
       blue, screened on black, out of register by a few points, and
       they slide into register: the picture is whole when they meet.
       Every third one comes in from far out of register under a cream
       flash, the rest with a short slip. The last comes apart into black. */
    {
      id: "press", name: "Press",
      dk: "A picture arrives as three ink plates, slipped apart, and they slide into register the way a press does. The last one comes apart into black.",
      async run(c) {
        const { box, W, H, ims, beats } = c, n = ims.length;
        const plates = (i) => { const g = el("div", "pl"); ["r", "g", "b"].forEach((ch) => { const im = c.pic(i); im.classList.add(ch); g.appendChild(im); }); return g; };
        const reg = (g, dx, dy, ms) => Promise.all([
          c.anim(g.children[0], [{ transform: "translate(" + -dx + "px, " + -dy + "px)" }, { transform: "translate(0, 0)" }], { duration: ms, easing: EASE.out, fill: "forwards" }),
          c.anim(g.children[2], [{ transform: "translate(" + dx + "px, " + dy + "px)" }, { transform: "translate(0, 0)" }], { duration: ms, easing: EASE.out, fill: "forwards" }),
        ]);
        let prev = null;
        for (let i = 0; i < n; i++) {
          const g = plates(i); g.style.zIndex = String(i + 1); box.appendChild(g);
          /* the big ones, far out of register under the wash: every third,
             or on the reel tempo the held ones */
          const big = c.big != null ? !!c.big : beats ? beats[i] >= 1000 : i % 3 === 0, sgn = i % 2 ? -1 : 1;
          if (big) { const w = el("i", "wash"); box.appendChild(w); c.anim(w, [{ opacity: 0.8 }, { opacity: 0.2, offset: 0.4 }, { opacity: 0 }], { duration: 460, easing: EASE.burn }).then(() => w.remove(), () => w.remove()); }
          const ms = big ? c.slide || 540 : beats ? 150 : 220;
          if (big) await reg(g, sgn * W * 0.045, sgn * H * 0.016, ms); else await reg(g, sgn * 10, -sgn * 4, ms);
          if (prev) prev.remove(); prev = g;
          await c.wait(beats ? Math.max(0, beats[i] - ms) : big ? 320 : 240);
        }
        /* c.stay (cut four): the last stays whole, and the next scene cuts in over it */
        if (c.stay) return;
        const [r, g, b] = prev.children, OUT = beats ? 320 : 500;
        await Promise.all([
          c.anim(r, [{ transform: "translate(0, 0)", opacity: 1 }, { transform: "translate(" + -W * 0.11 + "px, " + -H * 0.035 + "px)", opacity: 0 }], { duration: OUT, easing: EASE.in, fill: "forwards" }),
          c.anim(g, [{ opacity: 1 }, { opacity: 0 }], { duration: OUT, easing: EASE.in, fill: "forwards" }),
          c.anim(b, [{ transform: "translate(0, 0)", opacity: 1 }, { transform: "translate(" + W * 0.11 + "px, " + H * 0.035 + "px)", opacity: 0 }], { duration: OUT, easing: EASE.in, fill: "forwards" }),
        ]);
      },
    },

    /* ── 6 · Drum ──────────────────────────────────────────────────
       The pictures stacked as one tall strip behind the field, 4px of
       black between them. It spins up through the strip, blurs with its
       speed, and brakes onto a picture with a small clunk; holds; spins
       again and lands on the last; then spins once more into the black
       at the end of the strip. */
    {
      id: "drum", name: "Drum",
      dk: "The pictures as a strip that spins through at speed, blurs, and brakes onto one; a second spin, a second landing, then it spins into black.",
      async run(c) {
        const { box, W, H, ims } = c, n = ims.length, G = 4, R = !!c.beats;
        const view = el("div", "dm-view"), strip = el("div", "dm"); view.appendChild(strip); box.appendChild(view);
        ims.forEach((_, i) => { const f = el("div", "f"); f.style.height = H + "px"; f.style.marginBottom = G + "px"; f.appendChild(c.pic(i)); strip.appendChild(f); });
        const k = el("div", "f"); k.style.height = H + "px"; strip.appendChild(k);
        const blur = document.getElementById("mblur");
        const yOf = (i) => -i * (H + G);
        let y = 0;
        const spin = async (to, ms) => {
          const from = y, over = yOf(to) - 9, dist = over - from; let last = from, lt = performance.now();
          view.style.filter = "url(#mbl)";
          await c.tween(ms, fn.inout, (p, now) => {
            const cur = from + dist * p; strip.style.transform = "translateY(" + cur.toFixed(2) + "px)";
            const v = Math.abs(cur - last) / Math.max(1, now - lt); blur.setAttribute("stdDeviation", "0 " + Math.min(22, v * 1.3).toFixed(1)); last = cur; lt = now;
          });
          blur.setAttribute("stdDeviation", "0 0"); view.style.filter = "";
          await c.tween(c.settle || 170, fn.out, (p) => { strip.style.transform = "translateY(" + (over + 9 * p).toFixed(2) + "px)"; });
          y = yOf(to);
        };
        /* a pause is ms, or (cut four) a function that resolves on the reel's beat */
        const pause = (x, d) => (typeof x === "function" ? x() : c.wait(x != null ? x : d));
        await pause(c.lead, R ? 120 : 280);
        /* the uber's way: named stops with their holds, then into black or not */
        if (c.stops) { for (const s of c.stops) { await spin(s.at, s.ms || 420); await pause(s.hold, 300); } if (!c.noOut) await spin(n, c.outMs || 260); return; }
        const a = Math.min(R ? 3 : 2, n - 2), B = c.beats || [];
        await spin(a, R ? 420 : 800); await c.wait(R ? B[a] || 1900 : 400);
        await spin(n - 1, R ? 380 : 980); await c.wait(R ? B[n - 1] || 1500 : 780);
        await spin(n, R ? 260 : 520);
      },
    },

    /* ── 7 · Inset ─────────────────────────────────────────────────
       From the reel's NYT section: a small picture sits in the black
       with the study's name beneath it, then a word alone on black,
       then the next picture, four cuts a second. One of them opens to
       the field and stays. A burst of two, the last held, and the field
       stutters between it and black on the way out. This one is the
       reel's tempo whatever the switch says. */
    {
      id: "inset", name: "Inset",
      dk: "From the reel: small pictures on black with the studies' names between them, four a second; one opens to the field and stays; a burst, a hold, a stutter out.",
      async run(c) {
        const { box, W, H, ims, frames, line } = c, n = ims.length;
        const title = (i) => { const s = frames[i] && study.get(frames[i].k); return (s && s.t) || line.name; };
        /* the word between pictures: the study's part, the last of its
           subtitle ("Interior design, kitchen" gives kitchen), the way the
           reel's words name a theme and not a client */
        const part = (i) => { const s = frames[i] && study.get(frames[i].k), p = s && s.s ? String(s.s).split(",").pop().trim() : ""; return p || title(i); };
        /* the inset: 44% of the field's width at the picture's own shape,
           no taller than half the field, centred above the middle so its
           name clears the statement's by-line */
        const rectOf = (i) => {
          const im = ims[i], ar = im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 1.5;
          let w = W * 0.44, h = w / ar; if (h > H * 0.5) { h = H * 0.5; w = h * ar; }
          return { l: (W - w) / 2, t: (H - h) / 2 - H * 0.1, w, h };
        };
        const inset = (i) => {
          const r = rectOf(i), d = el("div", "ins"), p = el("div", "p"); p.style.height = r.h + "px"; p.appendChild(c.pic(i));
          d.style.cssText = "left:" + r.l + "px;top:" + r.t + "px;width:" + r.w + "px";
          d.append(p, el("div", "cap", esc(title(i)))); return d;
        };
        const word = (t) => { const d = el("div", "wrd", esc(t)); d.style.fontSize = Math.min(34, Math.max(20, W * 0.041)) + "px"; d.style.paddingBottom = Math.round(H * 0.24) + "px"; return d; };
        const k = Math.min(3, n - 1);
        for (let i = 0; i < k; i++) {
          const a = inset(i); box.appendChild(a); await c.wait(170); a.remove();
          const b = word(part(i)); box.appendChild(b); await c.wait(170); b.remove();
        }
        const r = rectOf(k);
        const from = { left: r.l + "px", top: r.t + "px", right: (W - r.l - r.w) + "px", bottom: (H - r.t - r.h) + "px" };
        const to = { left: "0px", top: "0px", right: "0px", bottom: "0px" };
        const bl = el("div", "bl"); Object.assign(bl.style, from); bl.appendChild(c.pic(k)); box.appendChild(bl);
        await c.wait(120);
        await c.anim(bl, [from, to], { duration: 320, easing: EASE.inout, fill: "forwards" });
        await c.wait(1900);
        for (let i = k + 1; i < n; i++) { bl.replaceChildren(c.pic(i)); await c.wait(i === n - 1 ? 1500 : 160); }
        for (const ms of [70, 60, 70, 50]) { bl.style.visibility = bl.style.visibility ? "" : "hidden"; await c.wait(ms); }
        bl.remove();
      },
    },

    /* ── 8 · Uber reel ─────────────────────────────────────────────
       His ask after the seven: "do we mix it all and make it an uber
       reel, like a real motion graphics firm would", with "design
       elements from projects: a logo, a typeface, a repeated pattern, a
       snippet of one of the apps doing something, solid colour floods,
       quick blinking". Cut again from his notes on take 1: each trick
       three times, spread out, not in a row; the title cards say the
       project, not the room; no name tracking in; the clips cropped all
       the way in and fast; the drum through a bunch, twice; the logos
       and the faces flipping through in one section on their floods;
       the pattern filling in by its grid; the tunnel straight on, three
       frames, as the transition between sections; the columns one quick
       pass; and the drum spinning into black for the end. Its pictures
       since 17 Oct are the REEL pool: his seventeen in every run and more
       of the projects he named, one picture per project on the holds,
       his examples on the flips the eye can read. */
    {
      id: "uber", name: "Uber reel", per: 38,
      pick(L, want) {
        /* his seventeen, then more of the projects he named; on a line of
           its own, that line's part of the pool, topped up from its heroes
           when the pool holds little of it */
        const pool = L.tag === "all" ? REEL : REEL.filter((x) => L.studies.includes(x.k)), out = pool.filter((x) => x.his);
        for (const k of Object.keys(MORE)) {
          const rest = shuffle(pool.filter((x) => x.k === k && !x.his));
          /* a project none of his come from leads with one that can hold */
          if (!out.some((x) => x.can && GROUP(x.k) === GROUP(k))) { const j = rest.findIndex((x) => x.can); if (j > 0) rest.unshift(...rest.splice(j, 1)); }
          out.push(...rest.slice(0, MORE[k]));
        }
        for (const x of shuffle(pool.slice())) if (out.length < want && !out.includes(x)) out.push(x);
        for (const x of shuffle(L.heroes.slice())) if (out.length < Math.min(want, 12) && !out.some((y) => y.p.src === x.p.src)) out.push({ k: x.k, p: x.p, his: false, can: true });
        /* the seven holds (three press hits, four drum stops): one picture
           per project, and never the rest's on the last stop, which ends it */
        const one = new Map(); shuffle(out.filter((x) => x.can)).forEach((x) => { const g = GROUP(x.k); if (!one.has(g)) one.set(g, x); });
        const holds = shuffle([...one.values()]).slice(0, 7);
        for (const x of shuffle(out.filter((x) => x.can && !holds.includes(x)))) if (holds.length < 7) holds.push(x);
        const end = holds.length - 1, j = holds.findIndex((x) => GROUP(x.k) !== "other");
        if (end > 0 && GROUP(holds[end].k) === "other" && j >= 0) [holds[j], holds[end]] = [holds[end], holds[j]];
        return [...holds.map((x) => ({ ...x, hold: true })), ...shuffle(out.filter((x) => !holds.includes(x))).map((x) => ({ ...x, hold: false }))];
      },
      dk: "Everything cut the way a motion firm would: cuts, a press hit, the tunnel as a transition, a clip cropped in, the marks flipping, the drum through a bunch, numbers, the pattern filling in, columns once, the drum into black.",
      extras(L, frames) {
        /* the run's own projects only (17 Oct): the marks, the numbers, the
           pattern and the clips come from the studies its pictures do */
        const keys = [...new Set(frames.map((f) => f.k))];
        const alpha = D.frags.filter((f) => f.kind === "pic" && f.alpha && keys.includes(f.k) && f.src);
        /* the projects' own logos, the named projects' first */
        const logos = shuffle(LOGOS.filter((x) => keys.includes(x.k))).sort((a, b) => (GROUP(a.k) === "other") - (GROUP(b.k) === "other")).slice(0, 4);
        const patterns = shuffle(alpha.filter((f) => /pattern/i.test(f.src))).slice(0, 1);
        /* one number from each of two projects, out of each study's first
           two, which are its headline ones */
        const head = new Map();
        D.frags.filter((f) => f.kind === "num" && keys.includes(f.k) && /^[\d$]/.test(f.value) && f.label && f.label.length <= 20)
          .forEach((f) => { const a = head.get(f.k) || []; if (a.length < 2) head.set(f.k, [...a, f]); });
        const nums = shuffle([...head.values()].map((a) => a[Math.floor(Math.random() * a.length)])).slice(0, 2);
        const faces = shuffle(FACES.filter((x) => keys.includes(x.k))).slice(0, 3);
        /* two clips from two different studies where the pool has them */
        const byK = new Map(); shuffle(CLIPS.filter((x) => keys.includes(x.k))).forEach((x) => { if (!byK.has(x.k)) byK.set(x.k, x); });
        const clips = [...byK.values()].slice(0, 2);
        const pic = (f) => load(f.src).then((im) => im && { k: f.k, im, src: f.src, multiply: !!f.multiply });
        return Promise.all([
          Promise.all(logos.map(pic)), Promise.all(patterns.map(pic)), Promise.all(clips.map(loadClip)),
          document.fonts && document.fonts.load ? Promise.all(faces.map((x) => document.fonts.load(x.weight + " 100px '" + x.face + "'").catch(() => null))) : null,
        ]).then(([logos, patterns, videos]) => ({
          logos: logos.filter(Boolean), patterns: patterns.filter(Boolean),
          clips: clips.map((cl, j) => ({ cl, v: videos[j] })).filter((x) => x.v), nums, faces,
        }));
      },
      async run(c) {
        const { box, W, H, ims, frames, line } = c, X = c.extras || {}, n = ims.length;
        const by = (id) => CONCEPTS.find((x) => x.id === id);
        const kOf = (i) => frames[i % frames.length].k, pOf = (i) => PROJ(kOf(i));
        /* cut ten's changes ride on cut nine's code, cut eleven's on cut ten's, cut twelve's on cut eleven's */
        const ten = !!this.ten, eleven = !!this.eleven, twelve = !!this.twelve, bt = !!this.bento, bt2 = !!this.bento2, bz = !!this.zoom15;
        /* the pictures by role (17 Oct): the holds, in the pick's order,
           carry the press hits and the drum's stops; the rest flip, his
           examples where a flip is read and the others where the drum
           blurs past, never two of one project in a row, nor a flip of
           the project the next hold is from */
        const Hq = [], Fq = []; frames.forEach((f, i) => (f.hold ? Hq : Fq).push(i));
        let hAt = 0, lastP = "", left = Fq.slice(), vis = 19;
        const next = (avoid, his) => {
          if (!Fq.length) return hold();
          if (!left.length) left = Fq.slice();
          const nh = Hq.length ? pOf(Hq[hAt % Hq.length]) : "";
          const ok = (i) => pOf(i) !== lastP && pOf(i) !== nh && !avoid.includes(pOf(i));
          /* a project with more of the kind still to come is likelier, so
             no one project's pictures are left to bunch up at the end */
          const like = (i) => left.filter((x) => !!frames[x].his === !!frames[i].his && pOf(x) === pOf(i)).length;
          const one = (xs) => { const w = xs.map(like); let r = Math.random() * w.reduce((x, y) => x + y, 0); return xs.find((_, q) => (r -= w[q]) < 0) ?? xs[xs.length - 1]; };
          const near = (x) => pOf(x) !== lastP && !avoid.includes(pOf(x)), kind = (x) => !!frames[x].his === his;
          let i;
          for (const t of [(x) => ok(x) && kind(x), (x) => his && near(x) && kind(x), ok, near, () => true]) { const xs = left.filter(t); if (xs.length) { i = one(xs); break; } }
          left.splice(left.indexOf(i), 1); lastP = pOf(i); return i;
        };
        /* a flip the eye reads takes one of his a little more often than
           spreads the rest of his evenly through the nineteen such flips
           (four cuts, nine tunnel frames, the drums' first frames, four
           columns), so none is left for the drum's blur */
        const read = (avoid = []) => { const h = left.filter((i) => frames[i].his).length; return next(avoid, Math.random() < (h + 2) / Math.max(1, vis--)); };
        const hold = () => { const i = Hq.length ? Hq[hAt++ % Hq.length] : next([], true); lastP = pOf(i); return i; };
        const take = (m) => [...Array(m)].map(() => read());
        const nameOf = (k) => { const st = study.get(k); return (st && st.t) || line.name; };
        /* cut four's scenes draw in their own layer (top), cut three's in the field */
        let top = null;
        const clear = () => (top || box).replaceChildren();
        /* cut fourteen: a black flood (A.R.C. reversed) is the charcoal; the last flood is kept for the ripple */
        let fl14 = null;
        const flood = (hex) => { const d = el("div", "fl"); d.style.background = bt && hex === "#000" ? BT.ink : hex; (top || box).appendChild(d); fl14 = { d, hex }; return d; };
        const card = (cls, html) => { const d = el("div", "ub-card" + (cls ? " " + cls : ""), html); (top || box).appendChild(d); return d; };
        const SANS = "'Avenir Next', 'Helvetica Neue', Arial, sans-serif";
        const bigSize = (t, weight, maxW, maxH, track) => fitSize(t, weight, SANS, maxW, maxH, track);
        const black = async (ms) => { clear(); c.label(); await c.wait(ms); };

        /* the tricks, each a function, so the cut at the end reads as a cut */

        /* two quick cuts with the project's name between them */
        const cuts = async () => {
          c.mark("cuts"); const [a, b] = take(2);
          c.label(nameOf(kOf(a))); box.appendChild(c.pic(a)); await c.wait(160); clear();
          const t = nameOf(kOf(a)), d = card("wd1", "<b>" + esc(t) + "</b>"); d.querySelector("b").style.fontSize = Math.min(bigSize(t, 500, W * 0.7, H * 0.2), 44) + "px"; await c.wait(140); clear();
          c.label(nameOf(kOf(b))); box.appendChild(c.pic(b)); await c.wait(160); clear();
        };
        /* a press hit: one picture's plates slide into register under the wash, then come apart */
        const press = async () => { const i = hold(); c.label(nameOf(kOf(i))); c.mark("press"); await by("press").run(c.sub([i], [560], { big: true })); clear(); };
        /* the tunnel as a transition: three frames straight on, fast, into black */
        const tunnel = async () => { c.label(line.name); c.mark("tunnel"); await by("tunnel").run(c.sub(take(3), [110, 110, 110], { origin: "50% 50%", s0: 0.22 })); clear(); };
        /* a clip cropped all the way in, fast, drifting across a portion of the app */
        let clipAt = 0;
        /* cut five draws a section on its own projects' extras; the other cuts on the run's */
        let sec = null;
        const inSec = (k) => !sec || secOf(k) === sec.id;
        const clip = async (ms) => {
          const xs = X.clips || []; if (!xs.length) return;
          const { cl, v } = xs[clipAt++ % xs.length], k = cl.k; c.label(nameOf(k)); c.mark("clip");
          const d = el("div", "ub-crop"); d.style.background = darkOf(k);
          const port = cl.h > cl.w; let w = W, h = W * cl.h / cl.w; if (h < H) { h = H; w = H * cl.w / cl.h; }
          const z = port ? 1.0 : 1.6; w *= z; h *= z;
          v.style.cssText = "left:" + clipX(cl, W, w) + "px;top:" + ((H - h) / 2) + "px;width:" + w + "px;height:" + h + "px";
          d.appendChild(v); box.appendChild(d);
          try { v.playbackRate = 1.5; v.currentTime = clipT(cl, v, ms); const p = v.play(); if (p && p.catch) await p.catch(() => {}); } catch (e) {}
          const dx = port ? 0 : W * 0.16, dy = port ? H * 0.26 : 0;
          const drift = v.animate([{ transform: "translate(" + dx / 2 + "px, " + dy / 2 + "px)" }, { transform: "translate(" + -dx / 2 + "px, " + -dy / 2 + "px)" }], { duration: ms, easing: "linear", fill: "forwards" });
          try { await c.wait(ms); } finally { try { v.pause(); v.playbackRate = 1; drift.cancel(); v.style.cssText = ""; } catch (e) {} }
          clear();
        };
        /* the marks: the logos and the faces flipping through on their floods, one section */
        const markItems = () => {
          /* cut ten (his "we already show the ARC logo - we dont need this one"): no project's name in its face where its logo shows */
          const items = [], Lg = (X.logos || []).filter((x) => inSec(x.k)), Fc = (X.faces || []).filter((x) => inSec(x.k) && !(ten && Lg.some((l) => l.k === x.k)));
          while ((Lg.length || Fc.length) && items.length < 6) { if (Lg.length) items.push({ logo: Lg.shift() }); if (Fc.length && items.length < 6) items.push({ face: Fc.shift() }); }
          /* never one project's logo and its face back to back on the same colour */
          const kOfIt = (it) => (it.logo || it.face).k;
          for (let j = 1; j < items.length; j++) if (kOfIt(items[j]) === kOfIt(items[j - 1])) { const q = items.findIndex((it, i) => i > j && kOfIt(it) !== kOfIt(items[j - 1])); if (q > 0) [items[j], items[q]] = [items[q], items[j]]; }
          return items;
        };
        /* one mark on its flood: a logo, or a project's name in its own face */
        const drawMark = (it, j) => {
          if (it.logo) {
            const lg = it.logo, rv = ten && REV10.has(lg.k); c.label(nameOf(lg.k)); flood(rv ? "#000" : lg.multiply ? brightOf(lg.k) : (ten && FLOOD10[lg.k]) || floodFor(lg.k, lg.im));
            const im = lg.im.cloneNode(); im.className = "ub-logo"; if (lg.multiply && !rv) im.style.mixBlendMode = "multiply"; if (rv) im.style.filter = "brightness(0) invert(1)"; const ar = im.naturalWidth / im.naturalHeight || 1;
            let w = W * 0.36, h = w / ar; if (h > H * 0.4) { h = H * 0.4; w = h * ar; } im.style.width = w + "px"; im.style.height = h + "px";
            (top || box).appendChild(im);
          } else {
            const fc = it.face, t = nameOf(fc.k), bg = j % 2 ? brightOf(fc.k) : darkOf(fc.k); c.label(t); flood(bg);
            const d = card("face", "<b>" + esc(t) + "</b>"); d.style.color = lum(bg) > 0.5 ? "#111" : "#fff";
            const b = d.querySelector("b"); b.style.fontFamily = "'" + fc.face + "', " + SANS; b.style.fontWeight = fc.weight; b.style.letterSpacing = "0";
            b.style.fontSize = Math.min(fitSize(t, fc.weight, "'" + fc.face + "'", W * 0.72, H * 0.3), 160) + "px";
          }
        };
        const marks = async () => {
          const items = markItems(); if (!items.length) return;
          c.mark("marks");
          for (let j = 0; j < items.length; j++) { drawMark(items[j], j); await c.wait(130); clear(); }
        };
        /* the drum through a bunch: spins, brakes, spins, brakes, and on into black or not */
        const drumIdx = (m, stops, first) => {
          /* the stops' pictures are drawn first, so the frames beside them can be another project's */
          const p0 = lastP, at = new Map(stops.map((s) => [s.at, hold()])), idx = []; lastP = p0;
          for (let p = 0; p < m; p++) {
            if (at.has(p)) { idx.push(at.get(p)); lastP = pOf(at.get(p)); }
            /* cut seven's drum can start on the picture already on screen */
            else if (p === 0 && first != null) { idx.push(first); lastP = pOf(first); }
            else { const av = at.has(p + 1) ? [pOf(at.get(p + 1))] : []; idx.push(p === 0 ? read(av) : next(av, false)); }
          }
          return idx;
        };
        const drum = async (m, stops, out) => {
          c.label(line.name); c.mark("drum");
          await by("drum").run(c.sub(drumIdx(m, stops), [], { stops, noOut: !out })); clear();
        };
        /* two numbers as cards, the second on a flood */
        const numbers = async () => {
          const xs = X.nums || []; if (!xs.length) return; c.mark("numbers");
          for (let j = 0; j < xs.length; j++) {
            const f = xs[j]; c.label(nameOf(f.k)); if (j) flood(darkOf(f.k));
            const d = card("num", "<b>" + esc(f.value) + "</b><span class=\"cap\">" + esc(f.label) + "</span>");
            d.querySelector("b").style.fontSize = Math.min(bigSize(f.value, 700, W * 0.6, H * 0.34), 190) + "px";
            await c.wait(300); clear();
          }
        };
        /* the pattern filling in by its grid, from the top left corner, then held */
        const pattern = async () => {
          const pt = (X.patterns || [])[0]; if (!pt) return; c.label(nameOf(pt.k)); c.mark("pattern"); flood(darkOf(pt.k));
          const C = 6, Rw = Math.max(3, Math.round(C * H / W)), g = el("div", "ub-grid");
          g.style.gridTemplateColumns = "repeat(" + C + ", 1fr)"; g.style.gridTemplateRows = "repeat(" + Rw + ", 1fr)";
          const tiles = []; for (let r = 0; r < Rw; r++) for (let q = 0; q < C; q++) { const t = el("i"); t.style.backgroundImage = "url(" + encodeURI(pt.src) + ")"; g.appendChild(t); tiles.push({ t, o: r + q }); }
          box.appendChild(g);
          tiles.forEach(({ t, o }) => c.anim(t, [{ opacity: 0, transform: "scale(0.5)" }, { opacity: 1, transform: "scale(1)" }], { duration: 120, delay: o * 22, easing: EASE.out, fill: "forwards" }).catch(() => {}));
          await c.wait((C + Rw - 2) * 22 + 120 + 260); clear();
        };
        /* columns once: the strips fill, a beat, and they drop away */
        const columns = async () => { c.label(line.name); c.mark("columns"); await by("columns").run(c.sub(take(4), [], { span: 520, flips: false, rest: 240 })); clear(); };

        /* ── cut four (17 Oct) ──────────────────────────────────────
           The same tricks in the same order on the same kind of picks,
           two things changed. One beat under the whole reel, 120 to the
           minute: every cut lands on a sixteenth (125 ms), the flips take
           one or two, the holds a beat or two, and each scene ends on the
           grid, timed from the first picture so no wait drifts it. And no
           black between the tricks: each scene plays in a layer over the
           last, which keeps its last frame (a picture, a flood, a number)
           until the new one covers it; the tunnel, the pattern and the
           columns open over that frame. Black only before the flicker
           and after the last spin. */
        const S = 125;
        let t0 = 0;
        const to = (q) => c.wait(Math.max(0, Math.round(t0 + q * S - performance.now())));
        /* a new layer; the one under it stays, every older one goes (and a clip in it stops) */
        const lay = (see) => {
          [...box.children].slice(0, -1).forEach((x) => { if (x._off) x._off(); x.remove(); });
          const d = el("div", "ub-lay" + (see ? "" : " k")); box.appendChild(d); return (top = d);
        };
        /* two cuts an eighth each, the name on its project's colour between, the second held a beat */
        const cuts4 = async (s) => {
          c.mark("cuts"); const L = lay(), [a, b] = take(2), k = kOf(a), t = nameOf(k), bg = cardOf(k);
          c.label(t); L.appendChild(c.pic(a)); await to(s + 2);
          clear(); flood(bg); const d = card("wd1", "<b>" + esc(t) + "</b>"); d.style.color = lum(bg) > 0.5 ? "#111" : "#fff";
          d.querySelector("b").style.fontSize = Math.min(bigSize(t, 500, W * 0.7, H * 0.2), 44) + "px"; await to(s + 4);
          clear(); c.label(nameOf(kOf(b))); L.appendChild(c.pic(b)); await to(s + 8);
          return s + 8;
        };
        /* a press hit: the plates slide into register in a beat, and it holds whole for one */
        const press4 = async (s) => {
          const i = hold(); c.label(nameOf(kOf(i))); c.mark("press"); const L = lay();
          await by("press").run(c.sub([i], [4 * S], { big: true, slide: 4 * S, stay: true, box: L }));
          await to(s + 8); return s + 8;
        };
        /* the tunnel over the last frame: three frames a sixteenth apart, the third filling the field on the beat */
        const tunnel4 = async (s) => {
          c.label(line.name); c.mark("tunnel"); const L = lay(true);
          await by("tunnel").run(c.sub(take(3), [S, S, 2 * S], { origin: "50% 50%", s0: 0.22, land: true, box: L }));
          await to(s + 4); return s + 4;
        };
        /* the clip cropped in, two beats */
        const clip4 = async (s, len, open) => {
          const xs = (X.clips || []).filter((x) => inSec(x.cl.k)); if (!xs.length) return s;
          const { cl, v } = xs[clipAt++ % xs.length], k = cl.k; c.label(nameOf(k)); c.mark("clip");
          /* cut six opens it on a pinch of its project's colour; the others cut */
          const L = open ? await open(k) : lay(), d = el("div", "ub-crop"); d.style.background = darkOf(k);
          const port = cl.h > cl.w; let w = W, h = W * cl.h / cl.w; if (h < H) { h = H; w = H * cl.w / cl.h; }
          const z = port ? 1.0 : 1.6; w *= z; h *= z;
          v.style.cssText = "left:" + clipX(cl, W, w) + "px;top:" + ((H - h) / 2) + "px;width:" + w + "px;height:" + h + "px";
          d.appendChild(v); L.appendChild(d);
          const ms = len * S, dx = port ? 0 : W * 0.16, dy = port ? H * 0.26 : 0;
          try { v.playbackRate = 1.5; v.currentTime = clipT(cl, v, ms); const p = v.play(); if (p && p.catch) await p.catch(() => {}); } catch (e) {}
          const drift = v.animate([{ transform: "translate(" + dx / 2 + "px, " + dy / 2 + "px)" }, { transform: "translate(" + -dx / 2 + "px, " + -dy / 2 + "px)" }], { duration: Math.max(S, Math.round(t0 + (s + len) * S - performance.now())), easing: "linear", fill: "forwards" });
          /* it plays on under the next scene's first frame, and stops when its layer goes */
          L._off = () => { try { v.pause(); v.playbackRate = 1; drift.cancel(); v.style.cssText = ""; } catch (e) {} };
          await to(s + len); return s + len;
        };
        /* the marks a sixteenth each, the last held to the eighth */
        const marks4 = async (s) => {
          const items = markItems(); if (!items.length) return s;
          c.mark("marks"); lay();
          const end = s + 2 * Math.ceil(items.length / 2);
          for (let j = 0; j < items.length; j++) { clear(); drawMark(items[j], j); await to(j === items.length - 1 ? end : s + j + 1); }
          return end;
        };
        /* the drum: a sixteenth on its first frame, each spin and its settle landing on a beat, each stop held to its own */
        const drum4 = async (s, m, stops, out, open, first) => {
          c.label(line.name); c.mark("drum"); const idx = drumIdx(m, stops, first), d = open ? 2 : 0;
          /* cut six opens it on a curtain (the first frame revealed left to right) or a pinch of
             that frame's colour, and everything after waits the move's two sixteenths */
          const L = open === "pinch" ? await pinch(s, cardOf(kOf(idx[0]))) : open === "curtain" ? curtain(lay(true), 2) : lay();
          if (open === "curtain") to(s + 2).then(() => L.classList.add("k"), () => {});
          const st = stops.map((x) => ({ at: x.at, ms: x.spin * S, hold: () => to(s + d + x.to) }));
          await by("drum").run(c.sub(idx, [], { stops: st, noOut: !out, lead: () => to(s + d + 1), settle: S, outMs: 2 * S, box: L }));
          return s + d + stops[stops.length - 1].to;
        };
        /* two numbers a beat each, each on its project's colour */
        const numbers4 = async (s, max) => {
          const xs = (X.nums || []).filter((f) => inSec(f.k)).slice(0, max || 9); if (!xs.length) return s; c.mark("numbers"); lay();
          for (let j = 0; j < xs.length; j++) {
            const f = xs[j], bg = cardOf(f.k), dark = lum(bg) > 0.5; c.label(nameOf(f.k)); clear(); flood(bg);
            const d = card("num", "<b>" + esc(f.value) + "</b><span class=\"cap\">" + esc(f.label) + "</span>"); d.style.color = dark ? "#111" : "#fff";
            d.querySelector(".cap").style.color = dark ? "rgba(17, 17, 17, 0.6)" : "rgba(255, 255, 255, 0.6)";
            d.querySelector("b").style.fontSize = Math.min(bigSize(f.value, 700, W * 0.6, H * 0.34), 190) + "px";
            await to(s + 4 * (j + 1));
          }
          return s + 4 * xs.length;
        };
        /* the pattern filling in by its grid over the last frame, each tile on its own flood:
           the wave crosses in an eighth, a tile grows in a sixteenth, held to the third eighth */
        const pattern4 = async (s) => {
          const pt = (X.patterns || []).find((p) => inSec(p.k)); if (!pt) return s; c.label(nameOf(pt.k)); c.mark("pattern");
          const L = lay(true), bg = darkOf(pt.k), C = 6, Rw = Math.max(3, Math.round(C * H / W)), span = C + Rw - 2, g = el("div", "ub-grid");
          g.style.gridTemplateColumns = "repeat(" + C + ", 1fr)"; g.style.gridTemplateRows = "repeat(" + Rw + ", 1fr)";
          const tiles = []; for (let r = 0; r < Rw; r++) for (let q = 0; q < C; q++) { const t = el("i"); t.style.backgroundImage = "url(" + encodeURI(pt.src) + ")"; t.style.backgroundColor = bg; g.appendChild(t); tiles.push({ t, o: r + q }); }
          L.appendChild(g);
          tiles.forEach(({ t, o }) => c.anim(t, [{ opacity: 0, transform: "scale(0.5)" }, { opacity: 1, transform: "scale(1)" }], { duration: S, delay: Math.round((o * 2 * S) / span), easing: EASE.out, fill: "forwards" }).catch(() => {}));
          await to(s + 6); return s + 6;
        };
        /* columns once, over the last frame: they cut in two and two, then flip on sixteenths,
           two at a time at most and never one picture beside itself, landing on four; held a quarter */
        const columns4 = async (s) => {
          c.label(line.name); c.mark("columns"); const L = lay(true), ix = take(4);
          const N = 4, G = 2, cw = (W - G * (N - 1)) / N;
          const cols = [...Array(N)].map((_, j) => { const d = el("div", "col"); d.style.cssText = "left:" + j * (cw + G) + "px;width:" + cw + "px;visibility:hidden"; L.appendChild(d); return d; });
          const show = ([j, i]) => { const im = c.pic(ix[i]); im.style.cssText = "left:0;width:100%;height:100%;object-position:" + (j * 33) + "% 50%"; cols[j].style.visibility = ""; cols[j].replaceChildren(im); };
          const PLAN = [[[0, 0], [2, 2]], [[1, 1], [3, 3]], [[0, 2]], [[2, 0], [3, 1]], [[0, 3], [1, 2]], [[2, 1], [3, 0]]];
          for (let q = 0; q < PLAN.length; q++) { PLAN[q].forEach(show); if (q === 1) L.classList.add("k"); await to(s + q + 1); }
          await to(s + 8); return s + 8;
        };
        const cutFour = async () => {
          try {
            c.mark("flash"); lay(); flood(brightOf(kOf(0))); await c.wait(S); t0 = performance.now();
            let s = 0;
            s = await cuts4(s);
            s = await press4(s);
            s = await tunnel4(s);
            s = await clip4(s, 8);
            s = await marks4(s);
            s = await drum4(s, 8, [{ at: 3, spin: 2, to: 8 }, { at: 7, spin: 3, to: 16 }], false);
            s = await press4(s);
            s = await numbers4(s);
            s = await pattern4(s);
            s = await tunnel4(s);
            s = await columns4(s);
            s = await cuts4(s);
            s = await clip4(s, 8);
            s = await press4(s);
            s = await tunnel4(s);
            await drum4(s, 10, [{ at: 4, spin: 2, to: 8 }, { at: 9, spin: 3, to: 20 }], true);
          } finally { [...box.children].forEach((x) => { if (x._off) x._off(); }); }
        };

        /* ── cut five (17 Oct, his "what if we did it in sections") ──────
           Cut four's beat and layers, in chapters: the site's lines, each
           opened by its word on black and closed by a breath of black, and
           only the tricks that keep a picture whole, so no tunnel and no
           columns. A section draws on its own projects' pictures, logos,
           faces, numbers, clips and pattern. */
        const section = (S, flips) => {
          sec = S; Hq.length = 0; Fq.length = 0;
          frames.forEach((f, i) => { if (secOf(f.k) === S.id) (f.hold ? Hq : Fq).push(i); });
          hAt = 0; lastP = ""; left = Fq.slice(); vis = flips;
        };
        /* the section's word on black, an eighth */
        const word5 = async (s, S) => {
          c.mark(S.id); c.label(S.word); lay();
          const d = card("wd1", "<b>" + esc(S.word) + "</b>"); d.querySelector("b").style.fontSize = Math.min(bigSize(S.word, 500, W * 0.7, H * 0.2), 96) + "px";
          await to(s + 2); return s + 2;
        };
        /* the breath of black between sections, a beat */
        const rest5 = async (s) => { c.mark("black"); c.label(); lay(); await to(s + 4); return s + 4; };
        const cutFive = async () => {
          const [apps, digital, campaigns, interiors] = SECTIONS;
          try {
            c.mark("flash"); lay(); flood(brightOf(kOf(0))); await c.wait(S); t0 = performance.now();
            let s = 0;
            section(apps, 3); s = await word5(s, apps);
            s = await cuts4(s); s = await clip4(s, 6); s = await marks4(s); s = await numbers4(s, 1);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false);
            s = await rest5(s);
            section(digital, 3); s = await word5(s, digital);
            s = await cuts4(s); s = await marks4(s);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false);
            s = await press4(s);
            s = await rest5(s);
            section(campaigns, 1); s = await word5(s, campaigns);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false);
            s = await marks4(s); s = await press4(s); s = await pattern4(s);
            s = await rest5(s);
            section(interiors, 1); s = await word5(s, interiors);
            s = await press4(s);
            await drum4(s, 8, [{ at: 3, spin: 2, to: 8 }, { at: 7, spin: 3, to: 16 }], true);
          } finally { sec = null; [...box.children].forEach((x) => { if (x._off) x._off(); }); }
        };

        /* ── cut six (17 Oct, his "blend some of the faux reel transitions
           into this... swipes, curtains") ────────────────────────────────
           Cut five as it stands, with Faux Reel's moves (sizzle-reel.js)
           and the site's own swipe (crossref2.js) where a cut was hard: a
           chapter's word slides in as Faux Reel's title does; its first
           picture opens on a curtain from the left; the project's colour
           curtains over that and the name cuts onto it; the second picture
           pushes in from the right, the card shoved a third of the way off;
           a pinch, two bars of the project's colour, shuts on the last
           frame and opens on the clip, and on the last drum; and each
           chapter is swiped away to black. The quick things keep their
           hard cuts: the marks, the numbers, the drum's spins, the press
           and the pattern. A move takes two sixteenths (the pinch three)
           and lands on the grid, as every cut did. */
        const RE = "cubic-bezier(0.7, 0, 0.15, 1)";       /* Faux Reel's curve */
        const SWIPE = "cubic-bezier(0.45, 0, 0.2, 1)";    /* the site's swipe */
        /* a layer opened over the last one left to right, in q sixteenths */
        const curtain = (L, q, ez) => { L.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: q * S, easing: ez || RE, fill: "forwards" }); return L; };
        /* Faux Reel's pinch: two bars of a colour shut on the last frame by a sixteenth and a half,
           the next scene's layer is slipped in under them, and they open on it by the third */
        const pinch = async (s, bg) => {
          const P = lay(true);
          [["top:0", "translateY(-102%)"], ["bottom:0", "translateY(102%)"]].forEach(([at, off]) => {
            const b = el("i"); b.style.cssText = "position:absolute;left:0;right:0;height:50.5%;" + at + ";background:" + bg + ";transform:" + off; P.appendChild(b);
            b.animate([{ transform: off, easing: RE }, { transform: "translateY(0)", offset: 0.45, easing: "linear" }, { transform: "translateY(0)", offset: 0.55, easing: RE }, { transform: off }], { duration: 3 * S, fill: "forwards" });
          });
          await to(s + 1.5);
          [...box.children].forEach((x) => { if (x !== P) { if (x._off) x._off(); x.remove(); } });
          const L = el("div", "ub-lay k"); box.insertBefore(L, P); top = L;
          to(s + 3).then(() => P.remove(), () => {});
          return L;
        };
        /* the chapter's word slides in from the left over two sixteenths and holds one */
        const word6 = async (s, Sx) => {
          c.mark(Sx.id); c.label(Sx.word); lay();
          const d = card("wd1", "<b>" + esc(Sx.word) + "</b>"), b = d.querySelector("b");
          b.style.fontSize = Math.min(bigSize(Sx.word, 500, W * 0.7, H * 0.2), 96) + "px";
          b.animate([{ clipPath: "inset(-8% 100% -8% -8%)", transform: "translateX(-5%)" }, { clipPath: "inset(-8% -8% -8% -8%)", transform: "none" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          await to(s + 3); return s + 3;
        };
        /* the cuts on three beats: the first picture curtains in and holds; the project's colour
           curtains over it and the name cuts on; the second picture pushes in from the right */
        const cuts6 = async (s) => {
          c.mark("cuts"); const [a, b] = take(2), k = kOf(a), t = nameOf(k), bg = cardOf(k);
          c.label(t); const La = curtain(lay(true), 2); La.appendChild(c.pic(a)); await to(s + 2); La.classList.add("k"); await to(s + 4);
          const Lc = curtain(lay(true), 2); flood(bg); await to(s + 6); Lc.classList.add("k");
          const d = card("wd1", "<b>" + esc(t) + "</b>"); d.style.color = lum(bg) > 0.5 ? "#111" : "#fff";
          d.querySelector("b").style.fontSize = Math.min(bigSize(t, 500, W * 0.7, H * 0.2), 44) + "px"; await to(s + 8);
          c.label(nameOf(kOf(b))); const Lb = lay(); Lb.appendChild(c.pic(b));
          Lb.animate([{ transform: "translateX(100%)" }, { transform: "none" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          Lc.animate([{ transform: "none" }, { transform: "translateX(-30%)" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          await to(s + 12); return s + 12;
        };
        /* the chapter swiped away: black over the last frame, left to right, then three sixteenths of black */
        const rest6 = async (s) => { c.mark("black"); c.label(); curtain(lay(), 2, SWIPE); await to(s + 5); return s + 5; };
        const cutSix = async () => {
          const [apps, digital, campaigns, interiors] = SECTIONS;
          try {
            c.mark("flash"); lay(); flood(brightOf(kOf(0))); await c.wait(S); t0 = performance.now();
            let s = 0;
            section(apps, 3); s = await word6(s, apps);
            s = await cuts6(s); s = await clip4(s, 8, (k) => pinch(s, cardOf(k))); s = await marks4(s); s = await numbers4(s, 1);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false);
            s = await rest6(s);
            section(digital, 3); s = await word6(s, digital);
            s = await cuts6(s); s = await marks4(s);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false);
            s = await press4(s);
            s = await rest6(s);
            section(campaigns, 1); s = await word6(s, campaigns);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false, "curtain");
            s = await marks4(s); s = await press4(s); s = await pattern4(s);
            s = await rest6(s);
            section(interiors, 1); s = await word6(s, interiors);
            s = await press4(s);
            await drum4(s, 8, [{ at: 3, spin: 2, to: 8 }, { at: 7, spin: 3, to: 16 }], true, "pinch");
          } finally { sec = null; [...box.children].forEach((x) => { if (x._off) x._off(); }); }
        };

        /* ── cut seven (17 Oct, his "at the beginning we should use the
           larger, nicer images when we jump straight into the reel vs right
           into app usage", and "the text 'apps, campaigns, interiors' ...
           if we do we need to do something interesting with them") ────────
           Cut six's moves in a new order with new openings. Campaigns comes
           first, so the reel opens on its biggest pictures, apps third; and
           every chapter opens on one of its finest pictures (HEROES7). The
           chapter's word is cut out of the black in heavy capitals, its
           letters rising into place (the site's rise) with that picture
           showing through them; it holds, the field creeping in, and then
           zooms through the thickest stroke of a letter into the picture.
           uber7n, the same cut without the words: the picture rises from
           the foot instead. */
        const bez = (x1, y1, x2, y2) => (x) => {
          let t = x;
          for (let i = 0; i < 8; i++) { const u = 1 - t, f = 3 * x1 * t * u * u + 3 * x2 * t * t * u + t * t * t - x, d = 3 * x1 * u * u + 6 * (x2 - x1) * t * u + 3 * (1 - x2) * t * t; if (Math.abs(d) < 1e-6) break; t = Math.min(1, Math.max(0, t - f / d)); }
          const u = 1 - t; return 3 * y1 * t * u * u + 3 * y2 * t * t * u + t * t * t;
        };
        const RISE7 = bez(0.16, 1, 0.3, 1);       /* the site's rise (study-panel.css rv-mask) */
        const DPR = window.devicePixelRatio || 1;
        /* a word's knockout, laid out once: heavy condensed capitals (taller
           for their width, so more of the picture shows through) 88% of the
           field wide, each letter's place, and the zoom's point, the inside
           of the thickest stroke nearest the middle (a distance transform of
           the word drawn at rest), with the scale at which that stroke covers
           the whole field */
        /* the chapter words' face: heavy condensed capitals, or the face, weight and tracking a concept names */
        const KOFACE = "'" + (this.koFace || "Avenir Next Condensed") + "', " + SANS, KOW = this.koWeight || 800, KOSP = this.koTrack != null ? this.koTrack : 0.005;
        const koOf = (word) => {
          const chars = [...word.toUpperCase()], txt = chars.join(""), cv = document.createElement("canvas"); cv.width = W; cv.height = H;
          const g = cv.getContext("2d"), font = (px) => KOW + " " + px.toFixed(1) + "px " + KOFACE, sp = (px) => (KOSP * px).toFixed(2) + "px";
          g.font = font(100); g.letterSpacing = sp(100); const m0 = g.measureText(txt);
          const size = Math.min((100 * W * 0.88) / m0.width, (100 * H * 0.36) / m0.actualBoundingBoxAscent);
          g.font = font(size); g.letterSpacing = sp(size); g.textAlign = "left"; g.textBaseline = "alphabetic";
          const m = g.measureText(txt), asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
          const left = (W - m.width) / 2, base = H / 2 + (asc - desc) / 2 - H * 0.035, xs = chars.map((_, i) => left + g.measureText(txt.slice(0, i)).width);
          g.fillStyle = "#000"; chars.forEach((ch, i) => g.fillText(ch, xs[i], base));
          const a = g.getImageData(0, 0, W, H).data, N = W * H, d = new Float32Array(N);
          for (let i = 0; i < N; i++) d[i] = a[i * 4 + 3] > 127 ? 1e9 : 0;
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (!d[i]) continue; let v = d[i]; if (x > 0) v = Math.min(v, d[i - 1] + 3); if (y > 0) { v = Math.min(v, d[i - W] + 3); if (x > 0) v = Math.min(v, d[i - W - 1] + 4); if (x < W - 1) v = Math.min(v, d[i - W + 1] + 4); } d[i] = v; }
          for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const i = y * W + x; if (!d[i]) continue; let v = d[i]; if (x < W - 1) v = Math.min(v, d[i + 1] + 3); if (y < H - 1) { v = Math.min(v, d[i + W] + 3); if (x < W - 1) v = Math.min(v, d[i + W + 1] + 4); if (x > 0) v = Math.min(v, d[i + W - 1] + 4); } d[i] = v; }
          let top = 0; for (let i = 0; i < N; i++) if (d[i] > top) top = d[i];
          let at = 0, near = Infinity; for (let i = 0; i < N; i++) if (d[i] >= top * 0.85) { const x = i % W, y = (i - x) / W, q = (x - W / 2) ** 2 + (y - H * 0.465) ** 2; if (q < near) { near = q; at = i; } }
          const ox = at % W, oy = (at - ox) / W, r = Math.max(4, (d[at] / 3) * 0.9);
          const far = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - ox, y - oy)));
          return { chars, xs, base, asc, desc, pad: size * 0.08, font: font(size), sp: sp(size), ox, oy, smax: Math.max(2, (far / r) * 1.1), size, w: m.width };
        };
        /* one frame of the knockout, q sixteenths into the opening: the
           letters rise in a sixteenth and a fifth each, staggered over the
           first two; the field creeps in 3.5% over the next two, then zooms
           through over two more, accelerating */
        const drawKO = (g, K, q) => {
          g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, g.canvas.width, g.canvas.height);
          g.fillStyle = "#000"; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
          let sc = q > 2 ? 1 + 0.035 * Math.min(1, (q - 2) / 2) : 1;
          if (q > 4) { const z = Math.min(1, (q - 4) / 2); sc = 1.035 * Math.pow(K.smax / 1.035, z * z); }
          g.setTransform(DPR * sc, 0, 0, DPR * sc, DPR * K.ox * (1 - sc), DPR * K.oy * (1 - sc));
          g.globalCompositeOperation = "destination-out"; g.font = K.font; g.letterSpacing = K.sp; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = "#000";
          const band = K.asc + K.desc + 2 * K.pad, n = K.chars.length, dur = 1.2, stag = n > 1 ? (2 - dur) / (n - 1) : 0;
          g.save(); g.beginPath(); g.rect(-W, K.base - K.asc - K.pad, 3 * W, band); g.clip();
          K.chars.forEach((ch, i) => { const p = Math.min(1, Math.max(0, (q - i * stag) / dur)); if (p > 0) g.fillText(ch, K.xs[i], K.base + (1 - RISE7(p)) * band); });
          g.restore();
        };
        /* draw f(q) each frame from the grid, from sixteenth `from` until q reaches `until` */
        const each7 = (from, until, f) => new Promise((res, rej) => {
          const qAt = (now) => (now - t0) / S - from;
          const step = (now) => { if (!c.alive()) { rej(STOP); return; } const q = qAt(now); f(Math.max(0, q)); if (q < until) requestAnimationFrame(step); else res(); };
          f(Math.max(0, qAt(performance.now()))); requestAnimationFrame(step);
        });
        /* the chapter's queues, its opening picture taken out of them */
        const section7 = (Sx, flips) => {
          section(Sx, flips);
          let h = frames.findIndex((f) => f.open && secOf(f.k) === Sx.id);
          if (h < 0) return Hq.length ? hold() : read();
          [Hq, Fq].forEach((q) => { const j = q.indexOf(h); if (j >= 0) q.splice(j, 1); }); left = Fq.slice();
          return h;
        };
        /* the opening, with the word: eight sixteenths, the last two on the picture whole */
        const open7 = async (s, Sx, h, K) => {
          c.mark(Sx.id); c.label(Sx.word); const L = lay(), im = c.pic(h); L.appendChild(im);
          im.animate([{ transform: "scale(1.04)" }, { transform: "none" }], { duration: 8 * S, easing: EASE.out, fill: "forwards" });
          im.animate([{ filter: "brightness(1.22) saturate(1.12)" }, { filter: "brightness(1.22) saturate(1.12)", offset: 0.5 }, { filter: "none", offset: 0.85 }, { filter: "none" }], { duration: 8 * S, easing: "linear", fill: "forwards" });
          const cv = el("canvas"); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; L.appendChild(cv);
          const g = cv.getContext("2d"), done = each7(s, 6, (q) => drawKO(g, K, q));
          await to(s + 6); await done; cv.remove(); lastP = pOf(h); c.label(nameOf(kOf(h)));
          await to(s + 8); return s + 8;
        };
        /* the opening without it: the picture rises from the foot over three sixteenths and holds three */
        const rise7 = async (s, Sx, h) => {
          c.mark(Sx.id); c.label(nameOf(kOf(h))); const L = lay(true), im = c.pic(h); L.appendChild(im);
          L.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 3 * S, easing: EASE.out, fill: "forwards" });
          im.animate([{ transform: "scale(1.04)" }, { transform: "none" }], { duration: 6 * S, easing: EASE.out, fill: "forwards" });
          await to(s + 3); L.classList.add("k"); lastP = pOf(h); await to(s + 6); return s + 6;
        };
        /* cut six's cuts from the second beat on: the opening picture's project
           colour curtains over it with its name, and the next picture pushes in */
        const cuts7 = async (s, a) => {
          c.mark("cuts"); const k = kOf(a), t = nameOf(k), bg = cardOf(k), b = read();
          const Lc = curtain(lay(true), 2); flood(bg); await to(s + 2); Lc.classList.add("k");
          const d = card("wd1", "<b>" + esc(t) + "</b>"); d.style.color = lum(bg) > 0.5 ? "#111" : "#fff";
          d.querySelector("b").style.fontSize = Math.min(bigSize(t, 500, W * 0.7, H * 0.2), 44) + "px"; await to(s + 4);
          c.label(nameOf(kOf(b))); const Lb = lay(); Lb.appendChild(c.pic(b));
          Lb.animate([{ transform: "translateX(100%)" }, { transform: "none" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          Lc.animate([{ transform: "none" }, { transform: "translateX(-30%)" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          await to(s + 8); return s + 8;
        };
        const cutSeven = async () => {
          const [apps, digital, campaigns, interiors] = SECTIONS, words = this.words !== false;
          const KO = words ? new Map([campaigns, digital, apps, interiors].map((x) => [x.id, koOf(x.word)])) : null;
          const opening = (s, Sx, h) => (words ? open7(s, Sx, h, KO.get(Sx.id)) : rise7(s, Sx, h));
          try {
            let h = section7(campaigns, 1);
            c.mark("flash"); lay(); flood(brightOf(kOf(h))); await c.wait(S); t0 = performance.now();
            let s = 0;
            s = await opening(s, campaigns, h);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false, null, h);
            s = await marks4(s); s = await press4(s); s = await pattern4(s);
            s = await rest6(s);
            h = section7(digital, 3); s = await opening(s, digital, h);
            s = await cuts7(s, h); s = await marks4(s);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false);
            s = await press4(s);
            s = await rest6(s);
            h = section7(apps, 3); s = await opening(s, apps, h);
            s = await cuts7(s, h); s = await clip4(s, 8, (k) => pinch(s, cardOf(k))); s = await marks4(s); s = await numbers4(s, 1);
            s = await drum4(s, 7, [{ at: 3, spin: 2, to: 7 }, { at: 6, spin: 2, to: 14 }], false);
            s = await rest6(s);
            h = section7(interiors, 1); s = await opening(s, interiors, h);
            s = await press4(s);
            await drum4(s, 8, [{ at: 3, spin: 2, to: 8 }, { at: 7, spin: 3, to: 16 }], true, "pinch");
          } finally { sec = null; [...box.children].forEach((x) => { if (x._off) x._off(); }); }
        };

        /* ── cut eight (17 Oct, his notes on cut seven) ─────────────────
           Cut seven's order, each note answered. The chapter's word, once
           its letters have risen, shrinks to a row and repeats out from
           itself until the field is a pattern of it, the pictures in its
           letters flipping in waves, each row going white as a wave
           reaches it; the rows then go one by one, and under them is the
           opening picture on an endless artboard, copies of it on a black
           grid, the camera pushing in until it fills the field ("repeat them
           through the entire screen so it almost looks like a pattern ...
           the images inside ... blinking and doing things ... then it
           builds out ... one by one"; "giving the appearance of it being a
           never ending grid"). The press has no wash and snaps into
           register in two sixteenths from further out, then pulls back on
           its own artboard and runs ("more punchy", "a huge artboard that
           is never ending"). The prints: a second over the first from the
           other corner, then the third, large, in and out ("bring one of
           the other prints ... in the other direction 'over' this one").
           Every other mark fills the field, the logo on a grid or the name
           row on row. The drum's spins take three sixteenths (the last
           four) and pass each picture between stops twice ("a tad bit
           longer ... repeat the images they go through twice"). No name
           cards, no numbers. The apps play whole, never blown up past
           their recordings: A.R.C.'s phone recordings in a row nine
           tenths of the field tall, stepping along on the beat, then
           Sally's desktop recordings rising over them. */
        const RE8 = bez(0.7, 0, 0.15, 1);
        /* the endless artboard: copies of one picture on a three by three
           grid, a black gutter between, under a camera: its scale, and where
           it looks, in copies off the middle one */
        const GUT8 = Math.max(8, Math.round(W * 0.014));
        const cam8 = ({ s: z, x, y }) => {
          const tw = W + GUT8, th = H + GUT8;
          return "translate(" + W / 2 + "px, " + H / 2 + "px) scale(" + z + ") translate(" + (-(tw + W / 2) - x * tw).toFixed(1) + "px, " + (-(th + H / 2) - y * th).toFixed(1) + "px)";
        };
        const board8 = (L, i, at) => {
          const P = el("div", "ub-board");
          /* cut fourteen: each copy a card, the field's corner, on the charcoal */
          for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const im = c.pic(i); im.style.cssText = "left:" + q * (W + GUT8) + "px;top:" + r * (H + GUT8) + "px;width:" + W + "px;height:" + H + "px" + (bt ? ";border-radius:" + BT.r + "px" : ""); P.appendChild(im); }
          P.style.transform = cam8(at || { s: 1, x: 0, y: 0 }); L.appendChild(P); return P;
        };
        const fly8 = (P, a, b, q, ez) => P.animate([{ transform: cam8(a) }, { transform: cam8(b) }], { duration: q * S, easing: ez || SWIPE, fill: "forwards" });
        /* cut twelve (25 Oct, his "it lands in place and stops... a little
           inertia or natural ease at the end so it's not quite as abrupt"):
           what lands keeps a little of its motion until its cut. glide(k)
           eases from full speed to e^-k of it; land(k) is the damped
           approach, from rest, that is never quite still. Both sampled
           into CSS linear() easings */
        const lin12 = (f, n) => "linear(" + Array.from({ length: n + 1 }, (_, i) => (f(i / n) / f(1)).toFixed(4)).join(", ") + ")";
        const glide = (k) => lin12((u) => 1 - Math.exp(-k * u), 24);
        const land = (k) => lin12((u) => 1 - Math.exp(-k * u) * (1 + k * u), 32);
        /* a picture covering the field on a canvas, zoomed z about its middle and moved fx of the field */
        const cover8 = (x, im, z, fx) => { const iw = im.naturalWidth || W, ih = im.naturalHeight || H, k = Math.max(W / iw, H / ih) * z, w = iw * k, h = ih * k; x.drawImage(im, (W - w) / 2 + fx * W, (H - h) / 2, w, h); };
        /* the word as a pattern: rows a sixth and a half of the field tall,
           the capitals seven tenths of a row, the middle row where the big
           word stands, the word repeated along each row with a third of its
           size between, every other row half a word along */
        const pat8 = (K) => {
          const band = H / 6.5, sc = (band * 0.7) / K.asc, pitch = sc * (K.w + K.size * 0.3), yc = K.base - K.asc / 2, rows = [];
          for (let k = Math.floor((band / 2 - yc) / band); yc + k * band - band / 2 < H; k++)
            rows.push({ k, y0: Math.round(yc + k * band - band / 2), y1: Math.round(yc + k * band + band / 2), dir: k % 2 ? -1 : 1, ph: k % 2 ? pitch / 2 : 0 });
          const N = Math.ceil(W / pitch) + 2, xs = []; for (let i = -N; i <= N + 1; i++) xs.push(i * pitch);
          return { txt: K.chars.join(""), band, sc, pitch, yc, rows, xs };
        };
        /* the waves of new pictures through the rows: when, and which way */
        const WAVES8 = [{ at: 4.25, up: false }, { at: 5.5, up: true }, { at: 7, up: false }];
        const PULL8 = bez(0.45, 0, 0.2, 1);
        /* one frame of the opening, q sixteenths in:
           0–2    the big word's letters rise, the opening picture in them (cut seven's)
           2–4    the camera pulls back from the word until it is one of a
                  pattern of them filling the field: the pattern is laid out
                  at the word's size as it shrinks, so no two copies ever
                  touch, and every copy but the big one fades up as it comes
                  into view
           4–8    the rows run, each the other way from the ones beside it; at
                  four and a quarter, five and a half and seven a wave of new
                  pictures passes through them, each row white for a moment as
                  it arrives, and each picture creeps in and drifts against
                  its row
           8–11   the rows go one by one, each the way it ran, and take their
                  black with them */
        const drawP8 = (g, o, K, P, pics, q, order) => {
          const n = P.rows.length, D = DPR;
          for (const x of [g, o]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; x.filter = "none"; x.clearRect(0, 0, x.canvas.width, x.canvas.height); x.setTransform(D, 0, 0, D, 0, 0); }
          const run = (r) => { const t = q - 4; return r.dir * W * 0.045 * (t <= 0 ? 0 : t < 1 ? (t * t) / 2 : t - 0.5); };
          const go = (r, j) => r.dir * (W + 2 * P.pitch) * RE8(Math.min(1, Math.max(0, (q - 8 - 0.3 * order[j]) / 1.25)));
          const bandX = (r, j) => (q >= 8 ? (r.dir > 0 ? 0 : -2 * P.pitch) + go(r, j) : 0), bandW = q >= 8 ? W + 2 * P.pitch : W;
          g.fillStyle = bt ? BT.ink : "#000";
          if (q < 8) g.fillRect(0, 0, W, H);
          else P.rows.forEach((r, j) => g.fillRect(bandX(r, j), r.y0, bandW, r.y1 - r.y0));
          o.fillStyle = "#fff"; o.font = K.font; o.letterSpacing = K.sp; o.textAlign = "left"; o.textBaseline = "alphabetic";
          /* the word at scale sc of the big one, its middle at (cx, cy) */
          const word = (cx, cy, sc) => { o.setTransform(D * sc, 0, 0, D * sc, D * (cx - (sc * W) / 2), D * (cy - sc * P.yc)); o.fillText(P.txt, K.xs[0], K.base); };
          /* what is drawn so far, filled with a picture */
          const fill = (im, z, fx, bright) => { o.setTransform(D, 0, 0, D, 0, 0); o.globalCompositeOperation = "source-in"; if (bright) o.filter = "brightness(1.22) saturate(1.12)"; cover8(o, im, z, fx); o.filter = "none"; o.globalCompositeOperation = "source-over"; };
          const z0 = 1.1 - 0.06 * RISE7(Math.min(1, q / 4));
          if (q < 2) {
            const band = K.asc + K.desc + 2 * K.pad, m = K.chars.length, dur = 1.2, stag = m > 1 ? (2 - dur) / (m - 1) : 0;
            o.save(); o.beginPath(); o.rect(-W, K.base - K.asc - K.pad, 3 * W, band); o.clip();
            K.chars.forEach((ch, i) => { const p = Math.min(1, Math.max(0, (q - i * stag) / dur)); if (p > 0) o.fillText(ch, K.xs[i], K.base + (1 - RISE7(p)) * band); });
            o.restore(); fill(pics[0], z0, 0, true);
          } else if (q < 4) {
            /* the scale runs on a log scale, so the pull reads as one even move */
            /* cut twelve: the pull takes up the word's shrinking at the speed cut twelve's opening leaves it (drawP11), so there is no rest between */
            const v8 = Math.min(1, (q - 2) / 2), e = twelve ? v8 * (0.7 + v8 * (1.6 - 1.3 * v8)) : PULL8(v8), sc = Math.pow(P.sc, e), u = sc / P.sc, a = Math.min(1, e * 1.7);
            for (const r of P.rows) for (const x of P.xs) { o.globalAlpha = r.k === 0 && r.ph + x === 0 ? 1 : a; word(W / 2 + (r.ph + x) * u, P.yc + r.k * P.band * u, sc); }
            o.globalAlpha = 1; fill(pics[0], z0, 0, true);
          } else {
            /* cut eleven (his "the 3 sweeps of white on the text feels
               repetitive...i wonder if we work something else in?"): no
               white, and each change of picture its own move. The first
               rolls up into the letters, row by row down the field; the
               second lands on the beat as a negative, every row at once,
               the picture across the band and the letters cut out of it to
               the black for half a sixteenth; the third wipes across every
               row at once, each the way it runs */
            const row11 = (r, j) => {
              let at = 0, pass = null;
              WAVES11.forEach((w, wi) => { const t = w.at + j * (w.st / n); if (q >= t) at = wi + 1; else if (q >= t - w.win) pass = { wi, e: (q - t + w.win) / w.win }; });
              const dx = run(r) + (q >= 8 ? go(r, j) : 0), bx = bandX(r, j), bh = r.y1 - r.y0;
              /* a picture as the rows show it: the opening one as the pull left it, each new one creeping in from 106% */
              const pf = (a) => ({ im: pics[a % pics.length], z: a ? 1.06 + 0.05 * Math.min(1, Math.max(0, (q - WAVES11[a - 1].at) / 4)) : z0, fx: -r.dir * 0.014 * Math.min(1.5, (q - 4) / 3), br: !a });
              /* a picture over the field, moved down dy, tiled so a move never leaves a gap */
              const paint = (x, p, dy) => { x.save(); if (p.br) x.filter = "brightness(1.22) saturate(1.12)"; for (const k of dy ? [-1, 0, 1] : [0]) { x.setTransform(D, 0, 0, D, 0, D * (dy + k * H)); cover8(x, p.im, p.z, p.fx); } x.restore(); };
              const letters = () => { for (const x of P.xs) word(W / 2 + r.ph + x + dx, P.yc + r.k * P.band, P.sc); };
              o.save(); o.setTransform(D, 0, 0, D, 0, 0); o.beginPath(); o.rect(bx, r.y0, bandW, bh); o.clip();
              letters();
              if (!pass) { const p = pf(at); fill(p.im, p.z, p.fx, p.br); }
              else if (pass.wi === 1) {
                paint(o, pf(at + 1), 0);
                o.globalCompositeOperation = "destination-out"; letters(); o.globalCompositeOperation = "source-over";
              } else {
                /* the two pictures laid out on a scratch canvas, then put into the letters at once */
                if (!sc11) { sc11 = document.createElement("canvas"); sc11.width = o.canvas.width; sc11.height = o.canvas.height; }
                const x = sc11.getContext("2d"), e = RE8(pass.e);
                const area = (x0, y0, x1, y1, p, dy) => { x.save(); x.setTransform(D, 0, 0, D, 0, 0); x.beginPath(); x.rect(x0, y0, x1 - x0, y1 - y0); x.clip(); paint(x, p, dy); x.restore(); };
                x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, sc11.width, sc11.height);
                if (pass.wi === 0) { const yb = r.y1 - e * bh; area(-W, r.y0 - 2, 2 * W, yb, pf(at), -e * bh * 0.7); area(-W, yb, 2 * W, r.y1 + 2, pf(at + 1), (1 - e) * bh * 0.7); }
                else { const xb = r.dir > 0 ? e * W : (1 - e) * W, nl = r.dir > 0; area(nl ? -W : xb, r.y0 - 2, nl ? xb : 2 * W, r.y1 + 2, pf(at + 1), 0); area(nl ? xb : -W, r.y0 - 2, nl ? 2 * W : xb, r.y1 + 2, pf(at), 0); }
                o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = "source-in"; o.drawImage(sc11, 0, 0); o.globalCompositeOperation = "source-over";
              }
              o.restore();
            };
            P.rows.forEach((r, j) => {
              if (eleven) return row11(r, j);
              let at = 0, white = false;
              WAVES8.forEach((w, wi) => { const t = w.at + (w.up ? n - 1 - j : j) * (0.9 / n); if (q >= t) at = wi + 1; else if (q >= t - 0.35) white = true; });
              const dx = run(r) + (q >= 8 ? go(r, j) : 0);
              o.save(); o.setTransform(D, 0, 0, D, 0, 0); o.beginPath(); o.rect(bandX(r, j), r.y0, bandW, r.y1 - r.y0); o.clip();
              for (const x of P.xs) word(W / 2 + r.ph + x + dx, P.yc + r.k * P.band, P.sc);
              if (!white) {
                const since = at ? WAVES8[at - 1].at : 0, im = pics[at % pics.length];
                fill(im, at ? 1.06 + 0.05 * Math.min(1, (q - since) / 4) : z0, -r.dir * 0.014 * Math.min(1.5, (q - 4) / 3), !at);
              }
              o.restore();
            });
          }
          g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(o.canvas, 0, 0);
        };
        /* cut eleven's changes of picture in the pattern: when, how far apart from row to row, and how long each takes */
        const WAVES11 = [{ at: 4.5, st: 0.8, win: 0.45 }, { at: 5.75, st: 0, win: 0.5 }, { at: 7, st: 0, win: 0.75 }];
        let sc11 = null;
        /* cut eleven's opening (20 Oct, his "when the 3d lands here that
           image (on all sets of these) zooms in full screen then we get a
           transtion to the text!"): for its first d sixteenths the field is
           black under the map, whose camera goes on from the landing down
           into the card's picture until the picture is the field. The reel
           takes the picture from there, whole, and the word comes out of it:
           the letters from the size at which one stroke covers the field down
           to rest over two sixteenths, the black closing in round them (cut
           seven's zoom through a letter, run backwards), the picture
           brightening into the pattern's. From there the opening runs as cut
           ten's does from its pull */
        const IO11 = bez(0.65, 0, 0.35, 1);
        const drawP11 = (g, o, K, P, pics, q, order, d) => {
          if (q >= d + 2) return drawP8(g, o, K, P, pics, q - d, order);
          const D = DPR;
          for (const x of [g, o]) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; x.filter = "none"; x.clearRect(0, 0, x.canvas.width, x.canvas.height); x.setTransform(D, 0, 0, D, 0, 0); }
          g.fillStyle = bt ? BT.ink : "#000"; g.fillRect(0, 0, W, H);
          if (q < d) return;
          /* cut twelve: the word comes out at the dive's speed, slowing but
             still moving as it hands over to the pull (drawP8), where cut
             eleven's started from rest and came to rest; the picture's push
             with it */
          const u11 = Math.min(1, (q - d) / 2), e = twelve ? u11 * (1.5 - u11 * (0.4 + 0.1 * u11)) : IO11(u11), sc = Math.exp(Math.log(K.smax) * (1 - e)), z1 = 1.1 - 0.06 * RISE7(0.5);
          o.setTransform(D * sc, 0, 0, D * sc, D * K.ox * (1 - sc), D * K.oy * (1 - sc));
          o.fillStyle = "#fff"; o.font = K.font; o.letterSpacing = K.sp; o.textAlign = "left"; o.textBaseline = "alphabetic"; o.fillText(P.txt, K.xs[0], K.base);
          o.setTransform(D, 0, 0, D, 0, 0); o.globalCompositeOperation = "source-in";
          o.filter = "brightness(" + (1 + 0.22 * e).toFixed(3) + ") saturate(" + (1 + 0.12 * e).toFixed(3) + ")";
          cover8(o, pics[0], 1 + (z1 - 1) * e, 0); o.filter = "none"; o.globalCompositeOperation = "source-over";
          g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(o.canvas, 0, 0);
        };
        /* the rows' pictures: three of the chapter's besides the opening one, another project each where it can */
        const rowPics8 = (Sx, h, m) => {
          const all = shuffle(frames.map((_, i) => i).filter((i) => i !== h && secOf(frames[i].k) === Sx.id && frames[i].p.src !== frames[h].p.src));
          const out = [], seen = new Set([pOf(h)]);
          for (const i of all) if (out.length < m && !seen.has(pOf(i))) { out.push(i); seen.add(pOf(i)); }
          for (const i of all) if (out.length < m && !out.includes(i)) out.push(i);
          return out;
        };
        /* the opening, twelve sixteenths: the pattern on a canvas over the
           opening picture's artboard, which from the eighth pushes in from
           78% and a third of a copy off, landing whole on the twelfth */
        const KO8 = new Map(), PT8 = new Map();
        const open8 = async (s, Sx, h, n, d = 0) => {
          if (!KO8.has(Sx.id)) { const K = koOf(Sx.word); KO8.set(Sx.id, K); PT8.set(Sx.id, pat8(K)); }
          const K = KO8.get(Sx.id), P = PT8.get(Sx.id), far = { s: 0.78, x: -0.3, y: -0.2 };
          c.mark(Sx.id); c.label(Sx.word); const L = lay(), B = board8(L, h, far);
          const cv = el("canvas"); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; L.appendChild(cv);
          const off = document.createElement("canvas"); off.width = cv.width; off.height = cv.height;
          const pics = [h, ...rowPics8(Sx, h, 3)].map((i) => ims[i % ims.length]);
          /* the rows go top to bottom, or bottom to top in the second and fourth chapters */
          const order = P.rows.map((_, j) => (n % 2 ? P.rows.length - 1 - j : j));
          const g = cv.getContext("2d"), o = off.getContext("2d"), done = each7(s, 11.2 + d, (q) => (d ? drawP11(g, o, K, P, pics, q, order, d) : drawP8(g, o, K, P, pics, q, order)));
          await to(s + 8 + d); fly8(B, far, { s: 1, x: 0, y: 0 }, 4); c.label(nameOf(kOf(h)));
          await to(s + 11.2 + d); await done; cv.remove(); lastP = pOf(h);
          await to(s + 12 + d); return s + 12 + d;
        };
        /* the cut, with no name card: the next picture pushes in over the
           last, which is shoved a third of the way off, and creeps in */
        const cuts8 = async (s) => {
          c.mark("cuts"); const b = read(), La = top; c.label(nameOf(kOf(b)));
          const Lb = lay(), im = c.pic(b); Lb.appendChild(im);
          Lb.animate([{ transform: "translateX(100%)" }, { transform: "none" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          if (La) La.animate([{ transform: "none" }, { transform: "translateX(-30%)" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          im.animate([{ transform: "scale(1.08)" }, { transform: "none" }], { duration: 6 * S, easing: EASE.out, fill: "forwards" });
          await to(s + 6); return s + 6;
        };
        /* a press with punch: no wash, the plates a third further out of
           register snapping into it as the picture comes down from 108%.
           The plates are the middle copy of the picture's artboard, so the
           camera starts pulling back while they settle, to 84%, running a
           copy and a half across */
        /* cut fourteen, the dot screen (the bento's Work card, whose picture sharpens through one): the
           picture shows through a screen of dots that grow until they close up, over q sixteenths */
        const dots14 = (node, q) => {
          node.classList.add("bt-dots");
          node.animate([{ "--bt-dr": bz ? "1.2px" : "0.7px" }, { "--bt-dr": bz ? "11px" : "6px" }], { duration: q * S, easing: "cubic-bezier(0.35, 0.55, 0.45, 1)", fill: "forwards" })
            .finished.then(() => node.classList.remove("bt-dots"), () => {});
        };
        /* cut fourteen, the ripple (the bento's Worked With, its partners on rings going out to the card's
           corners): rings out from the middle of the field to its corners behind a mark, a tone off its
           flood, at a pace the reel keeps, so a flip to the next mark carries the rings on where they were */
        const RP14 = 6, RT14 = 12;
        const ripple14 = (f) => {
          if (!f || !f.d.isConnected) return;
          const M = Math.hypot(W, H) / 2 + 6, col = lum(f.hex) > 0.5 ? "rgba(31, 28, 25, 0.2)" : "rgba(236, 230, 218, 0.2)";
          const R = el("div", "bt-rp"), at = (performance.now() - t0) % (RT14 * S);
          for (let i = 0; i < RP14; i++) {
            const ring = el("i", "", "<svg viewBox=\"-1 -1 2 2\"><circle r=\"0.985\" fill=\"none\" stroke=\"" + col + "\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"/></svg>");
            ring.style.cssText = "width:" + 2 * M + "px;height:" + 2 * M + "px;margin:" + -M + "px 0 0 " + -M + "px";
            R.appendChild(ring);
            ring.animate([{ transform: "scale(0.03)", opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.75 }, { transform: "scale(1)", opacity: 0 }],
              { duration: RT14 * S, delay: -Math.round(at + (i * RT14 * S) / RP14), iterations: Infinity, easing: "linear" });
          }
          f.d.after(R);
        };
        const press8 = async (s) => {
          const i = hold(); c.label(nameOf(kOf(i))); c.mark("press"); const L = lay();
          const B = board8(L, i), mid = B.children[4], pl = el("div", "pl"); pl.style.cssText = mid.style.cssText;
          ["r", "g", "b"].forEach((ch) => { const im = c.pic(i); im.classList.add(ch); pl.appendChild(im); }); B.replaceChild(pl, mid);
          if (bt) dots14(pl, 3);
          const dx = W * 0.06, dy = H * 0.022, ez = "cubic-bezier(0.12, 0.9, 0.2, 1)";
          pl.children[0].animate([{ transform: "translate(" + -dx + "px, " + -dy + "px)" }, { transform: "none" }], { duration: 2 * S, easing: ez, fill: "forwards" });
          pl.children[2].animate([{ transform: "translate(" + dx + "px, " + dy + "px)" }, { transform: "none" }], { duration: 2 * S, easing: ez, fill: "forwards" });
          pl.animate([{ transform: "scale(1.08)" }, { transform: "none" }], { duration: 2 * S, easing: ez, fill: "forwards" });
          await to(s + 1);
          /* cut twelve: the pull-back is a damped glide, where the sixth is
             but four fifths of the way, still moving under the prints' grid
             until that covers it; cut eleven's came to rest by the sixth */
          if (twelve) fly8(B, { s: 1, x: 0, y: 0 }, { s: 0.8, x: 0.53, y: -0.2 }, 12, land(7));
          else fly8(B, { s: 1, x: 0, y: 0 }, { s: 0.84, x: 0.42, y: -0.16 }, 5, "cubic-bezier(0.4, 0, 0.12, 1)");
          await to(s + 6); return s + 6;
        };
        /* the prints: the first fills in by its grid from the top left, as
           cut seven's did; the second over it from the bottom right; the
           third, large, punches in from the middle in a sixteenth, holds
           one and is swiped away to black, which holds for the chapter's
           end */
        const pattern8 = async (s) => {
          const pts = (X.prints || []).filter((p) => inSec(p.k)); if (!pts.length) return rest6(s);
          const [a, b, big] = [pts[0], pts[1 % pts.length], pts[2 % pts.length]];
          c.label(nameOf(a.k)); c.mark("pattern");
          const L = lay(true), C = 6, Rw = Math.max(3, Math.round((C * H) / W)), span = C + Rw - 2;
          const grid = (pt, bg, back) => {
            const gr = el("div", "ub-grid"); gr.style.gridTemplateColumns = "repeat(" + C + ", 1fr)"; gr.style.gridTemplateRows = "repeat(" + Rw + ", 1fr)";
            const tiles = [];
            for (let r = 0; r < Rw; r++) for (let q = 0; q < C; q++) { const t = el("i"); t.style.backgroundImage = "url(" + encodeURI(pt.src) + ")"; t.style.backgroundColor = bg; gr.appendChild(t); tiles.push({ t, o: back ? Rw - 1 - r + (C - 1 - q) : r + q }); }
            L.appendChild(gr);
            /* cut twelve: once in, the grid goes on growing out of the corner its wave came from, slowing, until it is covered */
            if (twelve) { gr.style.transformOrigin = back ? "100% 100%" : "0 0"; gr.animate([{ transform: "none" }, { transform: "scale(1.05)" }], { duration: (back ? 4 : 7) * S, easing: glide(1.5), fill: "forwards" }); }
            tiles.forEach(({ t, o }) => t.animate([{ opacity: 0, transform: "scale(0.5)" }, { opacity: 1, transform: "scale(1)" }], { duration: S, delay: Math.round((o * 2 * S) / span), easing: EASE.out, fill: "forwards" }));
          };
          grid(a, darkOf(a.k), false); await to(s + 3);
          grid(b, "#F3F0ED", true); await to(s + 6);
          const Lb = lay(true), f = el("div", "ub-print"); f.style.backgroundImage = "url(" + encodeURI(big.src) + ")"; Lb.appendChild(f);
          /* cut twelve: the print punches in and keeps growing, slowly, until the swipe */
          if (twelve) f.animate([{ transform: "scale(0.3)", easing: "cubic-bezier(0.12, 0.9, 0.3, 0.97)" }, { transform: "none", offset: 0.25, easing: glide(2) }, { transform: "scale(1.04)" }], { duration: 4 * S, fill: "forwards" });
          else f.animate([{ transform: "scale(0.3)" }, { transform: "none" }], { duration: S, easing: "cubic-bezier(0.12, 0.9, 0.2, 1)", fill: "forwards" });
          await to(s + 7); [...box.children].forEach((x) => { if (x !== Lb) { if (x._off) x._off(); x.remove(); } });
          await to(s + 8); c.mark("black"); c.label();
          Lb.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], { duration: 2 * S, easing: SWIPE, fill: "forwards" });
          await to(s + 12); return s + 12;
        };
        /* a mark that fills the field: a logo as big as a pattern of it
           allows (a wordmark four tenths of the field wide, a mark a sixth),
           row on row, every other row half along and running the other way,
           the logos popping in as a wave from a corner in under a sixteenth;
           or a name in its own face, row on row, the rows sliding in from
           either side */
        const fillMark8 = (it, j, d = 2) => {
          if (it.logo) {
            const lg = it.logo, rv = ten && REV10.has(lg.k), bg = rv ? "#000" : lg.multiply ? brightOf(lg.k) : (ten && FLOOD10[lg.k]) || floodFor(lg.k, lg.im); c.label(nameOf(lg.k)); flood(bg);
            const ar = lg.im.naturalWidth / lg.im.naturalHeight || 1, wide = ar >= 2.5;
            let w = W * (wide ? 0.4 : ar >= 1.3 ? 0.26 : 0.17), h = w / ar; if (h > H * 0.2) { h = H * 0.2; w = h * ar; }
            const pit = w * (wide ? 1.3 : 1.6), rh = Math.max(h * (wide ? 2.1 : 1.6), H / 9), half = Math.ceil(H / 2 / rh), R = 2 * half + 1, N = Math.ceil(W / pit) + 3;
            const gr = el("div", "ub-mt"), back = j % 4 === 3, span = N + R - 2;
            for (let r = 0; r < R; r++) {
              const dir = r % 2 ? -1 : 1, x0 = -1.5 * pit + (r % 2 ? pit / 2 : 0), row = el("div", "ub-lr");
              row.style.cssText = "top:" + Math.round(H / 2 + (r - half) * rh - rh / 2) + "px;height:" + Math.round(rh) + "px;width:" + Math.round(N * pit) + "px";
              for (let q = 0; q < N; q++) {
                const cell = el("i"), im = lg.im.cloneNode(); im.removeAttribute("class");
                cell.style.width = Math.round(pit) + "px"; im.style.cssText = "width:" + Math.round(w) + "px;height:" + Math.round(h) + "px" + (lg.multiply && !rv ? ";mix-blend-mode:multiply" : "") + (rv ? ";filter:brightness(0) invert(1)" : "");
                cell.appendChild(im); row.appendChild(cell);
                /* the wave starts a quarter of a sixteenth in, so the first frame is never the bare flood */
                const o = back ? R - 1 - r + (N - 1 - q) : r + q;
                cell.animate([{ opacity: 0, transform: "scale(0.3)" }, { opacity: 1, transform: "none" }], { duration: Math.round(0.6 * S), delay: Math.round((o * 0.8 * S) / span - 0.25 * S), easing: EASE.out, fill: "both" });
              }
              gr.appendChild(row);
              /* cut twelve: the row runs for the fill's whole time (d), off the mark at cut eleven's speed and easing to a fifth of it, never still */
              if (twelve) row.animate([{ transform: "translateX(" + x0 + "px)" }, { transform: "translateX(" + (x0 + dir * 0.3 * pit * d * 0.518) + "px)" }], { duration: d * S, easing: glide(1.5), fill: "forwards" });
              else row.animate([{ transform: "translateX(" + x0 + "px)" }, { transform: "translateX(" + (x0 + dir * 0.6 * pit) + "px)" }], { duration: 2 * S, easing: "linear", fill: "forwards" });
            }
            (top || box).appendChild(gr);
          } else {
            const fc = it.face, t = nameOf(fc.k), bg = j % 2 ? brightOf(fc.k) : darkOf(fc.k), R = 5, rh = H / R; c.label(t); flood(bg);
            const gr = el("div", "ub-mt"); gr.style.color = lum(bg) > 0.5 ? "#111" : "#fff";
            const fs = Math.min(fitSize(t, fc.weight, "'" + fc.face + "'", W * 0.62, rh * 0.7), 150);
            for (let r = 0; r < R; r++) {
              const b = el("b", "", esc(Array(5).fill(t).join(" "))); b.style.cssText = "font-family:'" + fc.face + "', " + SANS + ";font-weight:" + fc.weight + ";font-size:" + fs + "px;height:" + rh + "px;line-height:" + rh + "px";
              gr.appendChild(b);
              const at = -W * (r % 2 ? 0.55 : 0.25), from = (r % 2 ? 1 : -1) * W * 0.5;
              /* cut twelve: the row slides in as before and keeps a little of the slide, drifting on until the cut */
              if (twelve) b.animate([{ transform: "translateX(" + (at + from) + "px)", opacity: 0, easing: "cubic-bezier(0.1, 0.8, 0.3, 0.97)" }, { transform: "translateX(" + at + "px)", opacity: 1, offset: 0.7 / d, easing: glide(1.5) }, { transform: "translateX(" + (at - Math.sign(from) * 0.016 * (d - 0.7) * W) + "px)", opacity: 1 }], { duration: Math.round(d * S), delay: Math.round(r * 0.12 * S), fill: "both" });
              else b.animate([{ transform: "translateX(" + (at + from) + "px)", opacity: 0 }, { transform: "translateX(" + at + "px)", opacity: 1 }], { duration: Math.round(0.7 * S), delay: Math.round(r * 0.12 * S), easing: EASE.out, fill: "both" });
            }
            (top || box).appendChild(gr);
          }
        };
        /* the marks: a flip a sixteenth, every other one (or a lone one) a fill of two, the last held to the eighth */
        const marks8 = async (s) => {
          const items = markItems(); if (!items.length) return s;
          c.mark("marks"); lay();
          const fills = items.map((_, j) => j % 2 === 1 || items.length === 1 || (ten && j === items.length - 1)), len = fills.reduce((a, f) => a + (f ? 2 : 1), 0), end = s + 2 * Math.ceil(len / 2);
          let t = s;
          for (let j = 0; j < items.length; j++) { clear(); if (fills[j]) fillMark8(items[j], j, (j === items.length - 1 ? end : t + 2) - t); else { drawMark(items[j], j); if (bt) ripple14(fl14); } t += fills[j] ? 2 : 1; await to(j === items.length - 1 ? end : t); }
          return end;
        };
        /* the drum, denser and longer: between stops the strip passes each
           picture twice, and a spin takes the sixteenths it is given; the
           spin into black takes three */
        const drum8 = async (s, m, stops, out, open, first) => {
          c.label(line.name); c.mark("drum");
          const base = drumIdx(m, stops, first), idx = [base[0]], pos = []; let prev = 0;
          for (const x of stops) { const mid = base.slice(prev + 1, x.at); idx.push(...mid, ...mid, base[x.at]); pos.push(idx.length - 1); prev = x.at; }
          idx.push(...base.slice(prev + 1));
          const d = open ? 2 : 0, L = open === "pinch" ? await pinch(s, cardOf(kOf(idx[0]))) : lay();
          const st = stops.map((x, j) => ({ at: pos[j], ms: x.spin * S, hold: () => to(s + d + x.to) }));
          await by("drum").run(c.sub(idx, [], { stops: st, noOut: !out, lead: () => to(s + d + 1), settle: S, outMs: 3 * S, box: L }));
          return s + d + stops[stops.length - 1].to;
        };
        /* the apps in use, nothing blown up past its recording: a pinch of
           the project's colour opens on A.R.C.'s phone recordings in a row,
           nine tenths of the field tall, a shade up and down in turn, every
           one playing; the row steps along a phone at a time on the beat;
           then Sally's desktop recordings rise over it, nearly the field
           wide, the second over the first */
        const screens8 = async (s) => {
          const xs = (X.screens || []).filter((x) => inSec(x.cl.k)); if (!xs.length) return clip4(s, 8, (k) => pinch(s, cardOf(k)));
          const ph = xs.filter((x) => x.cl.h > x.cl.w).slice(0, 5), dk = xs.filter((x) => x.cl.w >= x.cl.h).slice(0, 2), k0 = (ph[0] || dk[0]).cl.k;
          c.mark("screens"); c.label(nameOf(k0));
          const L = await pinch(s, eleven ? deepOf(cardOf(k0)) : cardOf(k0)), vids = [];
          L._off = () => vids.forEach((v) => { try { v.pause(); v.playbackRate = 1; v.style.cssText = ""; } catch (e) {} });
          const play = ({ cl, v }, f, ms) => {
            v.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block"; f.appendChild(v); vids.push(v);
            try { v.playbackRate = 1.5; v.currentTime = clipT(cl, v, ms); const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
          };
          const hh = Math.round(H * 0.86), ww = Math.round((hh * 880) / 1912), gap = Math.round(W * 0.03), pit = ww + gap, x0 = Math.round((W - (2 * ww + gap)) / 2);
          const row = el("div", "ub-row"); row.style.transform = "translateX(" + x0 + "px)"; L.appendChild(row);
          ph.forEach((x, j) => {
            const f = el("div", "ub-ph"); f.style.cssText = "left:" + j * pit + "px;top:" + Math.round((H - hh) / 2 + (j % 2 ? 1 : -1) * H * 0.025) + "px;width:" + ww + "px;height:" + hh + "px;border-radius:" + Math.round(ww * 0.1) + "px";
            row.appendChild(f); play(x, f, 7 * S);
          });
          const step = (a, b) => row.animate([{ transform: "translateX(" + (x0 - a * pit) + "px)" }, { transform: "translateX(" + (x0 - b * pit) + "px)" }], { duration: 1.5 * S, easing: RE, fill: "forwards" });
          await to(s + 3.5); if (ph.length > 2) step(0, 1);
          await to(s + 5.5); if (ph.length > 3) step(1, 2);
          await to(s + 7);
          if (dk.length) {
            const sc = el("i", "ub-scrim"); L.appendChild(sc); sc.animate([{ opacity: 0 }, { opacity: 0.6 }], { duration: 2 * S, easing: "linear", fill: "forwards" });
            const sw = Math.round(W * 0.92), sh = Math.round((sw * 1086) / 1600);
            for (let j = 0; j < dk.length; j++) {
              if (j) await to(s + 9.5);
              c.label(nameOf(dk[j].cl.k));
              const f = el("div", "ub-dk"); f.style.cssText = "left:" + Math.round((W - sw) / 2 + (j ? 1 : -1) * W * 0.02) + "px;top:" + Math.round((H - sh) / 2 + (j ? 1 : -1) * H * 0.045) + "px;width:" + sw + "px;height:" + sh + "px;border-radius:" + Math.round(sw * 0.008) + "px";
              L.appendChild(f); play(dk[j], f, 5 * S);
              f.animate([{ transform: "translateY(" + H + "px)" }, { transform: "none" }], { duration: 2 * S, easing: RE, fill: "forwards" });
            }
          }
          await to(s + 12); return s + 12;
        };
        const cutEight = async () => {
          const [apps, digital, campaigns, interiors] = SECTIONS;
          /* the words laid out before the flash, so no chapter waits on its distance transform */
          [campaigns, digital, apps, interiors].forEach((x) => { const K = koOf(x.word); KO8.set(x.id, K); PT8.set(x.id, pat8(K)); });
          try {
            let h = section7(campaigns, 1);
            c.mark("flash"); lay(); flood(brightOf(kOf(h))); await c.wait(S); t0 = performance.now();
            let s = 0;
            s = await open8(s, campaigns, h, 0);
            s = await drum8(s, 7, [{ at: 3, spin: 3, to: 8 }, { at: 6, spin: 3, to: 16 }], false, null, h);
            s = await marks8(s); s = await press8(s); s = await pattern8(s);
            h = section7(digital, 3); s = await open8(s, digital, h, 1);
            s = await cuts8(s); s = await marks8(s);
            s = await drum8(s, 7, [{ at: 3, spin: 3, to: 8 }, { at: 6, spin: 3, to: 16 }], false);
            s = await press8(s);
            s = await rest6(s);
            h = section7(apps, 3); s = await open8(s, apps, h, 2);
            s = await cuts8(s); s = await screens8(s); s = await marks8(s);
            s = await drum8(s, 7, [{ at: 3, spin: 3, to: 8 }, { at: 6, spin: 3, to: 16 }], false);
            s = await rest6(s);
            h = section7(interiors, 1); s = await open8(s, interiors, h, 3);
            s = await press8(s);
            await drum8(s, 8, [{ at: 3, spin: 3, to: 9 }, { at: 7, spin: 4, to: 18 }], true, "pinch");
          } finally { sec = null; [...box.children].forEach((x) => { if (x._off) x._off(); }); }
        };
        /* ── cut nine (19 Oct, his "is there a way we can work this concept
           into cut 8? i love where it's been headed and think this might be
           a HINT throughout - a subtle thread to shows up and could help
           connect things"). Cut eight with the index under it (threadOf,
           after the index concept): each chapter's word rises out of the map
           on its first project's card; the swipe that ends a chapter brings
           the map forward and the camera travels its wires to the next
           chapter's first project, so each break is as long as that way; a
           wire runs from one project to the next over the pictures four
           times (the pushes in the digital and apps chapters, the campaigns
           drum's first spin, the last drum's last); and it ends on the whole
           index with the reel's route lit through it. */
        let last9 = null, way9 = false;
        /* the chapter's opening picture, as section7 will take it */
        const opener9 = (Sx) => frames.findIndex((f) => f.open && secOf(f.k) === Sx.id);
        /* the way from the project last named to the next chapter's first, from the swipe at q; its length */
        const cross9 = (T, q, Sx) => {
          const i = opener9(Sx), len = i >= 0 && last9 ? T.lenOf(last9, kOf(i)) : 0; if (!len) return 0;
          T.cross(last9, kOf(i), q, len, ims[i % ims.length]); way9 = true; return len;
        };
        const open9 = (s, Sx, h, n, T) => {
          /* cut eleven: a chapter its way came to opens in its picture, two sixteenths longer */
          if (eleven && way9) { T.dive(kOf(h), s, ims[h % ims.length], n % 2 ? -1 : 1); way9 = false; return open8(s, Sx, h, n, 2); }
          T.open(kOf(h), s, ims[h % ims.length], !way9, n % 2 ? -1 : 1); way9 = false; return open8(s, Sx, h, n);
        };
        /* cut eight's push, the picture coming in one that shares a capability
           with the one on screen where the chapter has one, a wire drawn
           between them */
        const cuts9 = async (s, T, ka) => {
          /* another project, or where the chapter is all one (the Nordstrom studies) another of its studies */
          const j = [(i) => pOf(i) !== lastP, (i) => kOf(i) !== ka].map((f) => left.findIndex((i) => f(i) && T.shares(ka, kOf(i)))).find((x) => x >= 0) ?? -1;
          let b; if (j >= 0) { b = left.splice(j, 1)[0]; lastP = pOf(b); vis--; } else b = read();
          c.mark("cuts"); const La = top; c.label(nameOf(kOf(b)));
          const Lb = lay(), im = c.pic(b); Lb.appendChild(im);
          /* cut fifteen: the new picture comes in through the dot screen, the last one showing between its dots */
          if (bt2) dots14(Lb, 3);
          Lb.animate([{ transform: "translateX(100%)" }, { transform: "none" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          if (La) La.animate([{ transform: "none" }, { transform: "translateX(-30%)" }], { duration: 2 * S, easing: RE, fill: "forwards" });
          im.animate([{ transform: "scale(1.08)" }, { transform: "none" }], { duration: 6 * S, easing: EASE.out, fill: "forwards" });
          T.cutJoin(ka, kOf(b), s);
          await to(s + 6); return s + 6;
        };
        /* cut eight's drum, noting the project each stop lands on; given
           tries (spins, by the stop they land on), a wire from the picture
           the strip leaves to the one it lands on, on the first of them
           between two projects that share a capability, else the first
           between two projects */
        const drum9 = async (s, m, stops, out, open, first, T, tries) => {
          c.label(line.name); c.mark("drum");
          const base = drumIdx(m, stops, first), idx = [base[0]], pos = []; let prev = 0;
          for (const x of stops) { const mid = base.slice(prev + 1, x.at); idx.push(...mid, ...mid, base[x.at]); pos.push(idx.length - 1); prev = x.at; }
          idx.push(...base.slice(prev + 1));
          const d = open ? 2 : 0, L = open === "pinch" ? await pinch(s, cardOf(kOf(idx[0]))) : lay();
          if (tries) {
            const spin = (j) => ({ ia: j ? pos[j - 1] : 0, ib: pos[j], q0: s + d + (j ? stops[j - 1].to : 1) - 0.5, q1: s + d + stops[j].to });
            let ps = tries.map(spin).filter((p) => kOf(idx[p.ia]) !== kOf(idx[p.ib]));
            /* where no spin goes from one project to another, the first tried lands on another of the chapter's */
            if (!ps.length) {
              const p = spin(tries[0]), ka = kOf(idx[p.ia]), x = frames.findIndex((f, i) => f.can && !f.open && inSec(f.k) && f.k !== ka && !idx.includes(i));
              if (x >= 0) { idx[p.ib] = x; ps = [p]; }
            }
            ps = ps.map((p) => ({ ...p, ka: kOf(idx[p.ia]), kb: kOf(idx[p.ib]) }));
            const p = ps.find((x) => T.shares(x.ka, x.kb)) || ps[0];
            if (p) T.drumJoin(L, p.ia, p.ib, p.ka, p.kb, p.q0, p.q1);
          }
          const st = stops.map((x, j) => ({ at: pos[j], ms: x.spin * S, hold: () => { last9 = kOf(idx[pos[j]]); return to(s + d + x.to); } }));
          await by("drum").run(c.sub(idx, [], { stops: st, noOut: !out, lead: () => to(s + d + 1), settle: S, outMs: 3 * S, box: L }));
          return s + d + stops[stops.length - 1].to;
        };
        /* cut fifteen (his "i wonder if there's a solid color transition and a few more of the dots and
           circle elements"): a band of one of the bento's solid colours goes over each chapter break, in
           with the swipe (a sixteenth and a half), held while its dots come up (a card's worth of them,
           as big as the field), and out the same way two sixteenths on, onto the way already moving.
           The first and third are the Years card (brick, then burnt orange): the work's years as columns
           of dots, the next chapter's first project's year lit; the second is the Range card (its paper):
           the five leads' knobs, each with a row of dots, one a study, filled where the study has it, the
           next chapter's project in each knob's colour. On top of the map, so the way is under it */
        const YEARS15 = (() => { const m = new Map(); for (const st of D.studies) if (+st.y) m.set(+st.y, (m.get(+st.y) || 0) + 1); const ys = [...m.keys()], y0 = Math.min(...ys), y1 = Math.max(2026, ...ys); return Array.from({ length: y1 - y0 + 1 }, (_, i) => ({ y: y0 + i, n: m.get(y0 + i) || 0 })); })();
        const RANGE15 = Object.keys(BT.knobs).map((v) => ({ v, ks: new Set(D.frags.filter((f) => f.kind === "tool" && f.label === "Service" && f.value && foldV(f.value).toLowerCase() === v).map((f) => f.k)) }));
        const POP15 = "cubic-bezier(0.3, 1.45, 0.5, 1)";
        let nB15 = 0;
        const band15 = (q, k) => {
          const j = nB15++, range = j % 3 === 1, hex = ["#AF2E1B", "#EFEEE9", "#CC6324"][j % 3], T15 = bz ? 6 : 4.75;
          const b = el("div", "bt-band"); b.style.background = hex; FIELD.appendChild(b);
          const d0 = Math.max(0, t0 + q * S - performance.now());
          /* cut fifteen b: it stays until the zoom has opened it all the way (zoom15 below) */
          b.animate(bz ? [{ clipPath: "inset(0% 100% 0% 0%)", easing: SWIPE }, { clipPath: "inset(0% 0% 0% 0%)", offset: 1.5 / T15 }, { clipPath: "inset(0% 0% 0% 0%)" }]
            : [{ clipPath: "inset(0% 100% 0% 0%)", easing: SWIPE }, { clipPath: "inset(0% 0% 0% 0%)", offset: 1.5 / T15 }, { clipPath: "inset(0% 0% 0% 0%)", offset: 3.25 / T15, easing: SWIPE }, { clipPath: "inset(0% 0% 0% 100%)" }],
            { duration: T15 * S, delay: d0, fill: "both" }).finished.then(() => b.remove(), () => {});
          const dot = (x, y, d, bg, op, at) => {
            const i = el("i"); i.style.cssText = "left:" + x.toFixed(1) + "px;top:" + y.toFixed(1) + "px;width:" + d.toFixed(1) + "px;height:" + d.toFixed(1) + "px;background:" + bg + (op < 1 ? ";opacity:" + op : "");
            b.appendChild(i); i.animate([{ transform: "scale(0)" }, { transform: "none" }], { duration: Math.round((bz ? 0.5 : 0.6) * S), delay: Math.round(d0 + at * S), easing: POP15, fill: "both" });
            return { i, x: x + d / 2, y: y + d / 2, d, bg };
          };
          /* cut fifteen b: the dots start once the colour is in, and build faster (A0 + a step per column and row) */
          const A0 = bz ? 1.25 : 0.9, AI = bz ? 0.03 : 0.04, AR = bz ? 0.045 : 0.05, AK = bz ? 0.06 : 0.08, AS = bz ? 0.012 : 0.016;
          let Z = null, Zf = null;
          /* on the paper, the statement and the label go to the charcoal while the band is over them */
          if (range) { const o = { duration: Math.round((bz ? 4.45 : 2.5) * S), delay: Math.round(d0 + 0.75 * S) }, c1 = [{ color: BT.ink }, { color: BT.ink }], c2 = [{ color: "rgba(45, 42, 38, 0.5)" }, { color: "rgba(45, 42, 38, 0.5)" }];
            [SAY, NAME, ...SAY.querySelectorAll(".by, .by a")].forEach((n) => n && n.animate(c1, o)); SAY.querySelectorAll(".g").forEach((n) => n.animate(c2, o)); }
          const st = study.get(k) || {};
          if (!range) {
            const N = YEARS15.length, mx = Math.max(1, ...YEARS15.map((x) => x.n)), pit = Math.min((W * 0.86) / N, (H * 0.44) / mx), dd = pit * 0.72, x0 = (W - pit * N) / 2 + (pit - dd) / 2, base = H * 0.62;
            const on = j % 3 === 0 ? "#E4CFA6" : BT.ink;
            YEARS15.forEach((c, i) => { for (let r = 0, top = Math.max(1, c.n) - 1; r <= top; r++) {
              const o = dot(x0 + i * pit, base - r * pit - dd, dd, c.y === +st.y ? on : "#F3EDE4", c.n ? 1 : 0.3, A0 + i * AI + r * AR);
              if (r === top && c.y === +st.y) Z = o; if (r === top && c.n === mx && !Zf) Zf = o; } });
          } else {
            const ks = D.studies.map((x) => x.k), N = ks.length, cd = Math.min(H * 0.072, W * 0.062), rh = cd * 1.5, top = H * 0.6 - RANGE15.length * rh, L = W * 0.07, gx = L + cd + W * 0.04, pit = (W * 0.93 - gx) / N, dd = Math.min(pit * 0.56, cd * 0.34);
            RANGE15.forEach((row, ri) => {
              const y = top + ri * rh + rh / 2, col = BT.knobs[row.v];
              const kn = dot(L, y - cd / 2, cd, col, 1, A0 + ri * AK); if (!Zf) Zf = kn;
              ks.forEach((sk, si) => { const has = row.ks.has(sk), hit = has && sk === k, d = hit ? dd * 2.3 : dd; const o = dot(gx + si * pit + (pit - d) / 2, y - d / 2, d, hit ? col : has ? BT.ink : "#D3D1C8", 1, A0 + 0.05 + ri * AK + si * AS); if (hit && !Z) Z = o; });
            });
          }
          /* cut fifteen b (his "fills in with dots then one dot zooms large and it transitions to the next
             section"): the next chapter's dot swells (Z0 to Z1), then zooms open to the edges, the index
             showing inside it: a hole in the band at its centre (--bt-hr) and a disc of its colour over the
             hole, the same size, fading as it grows */
          if (bz && (Z || Zf)) {
            const z0 = Z || Zf, Z0 = 3, Z1 = 3.75, ZD = T15 - Z1, R = Math.hypot(Math.max(z0.x, W - z0.x), Math.max(z0.y, H - z0.y)) + 4, r0 = z0.d * 0.75;
            z0.i.animate([{ transform: "none" }, { transform: "scale(1.5)" }], { duration: Math.round((Z1 - Z0) * S), delay: Math.round(d0 + Z0 * S), easing: "cubic-bezier(0.3, 0, 0.2, 1)", fill: "forwards" });
            b.style.setProperty("--bt-hx", z0.x.toFixed(1) + "px"); b.style.setProperty("--bt-hy", z0.y.toFixed(1) + "px"); b.classList.add("bt-iris");
            const od = { duration: Math.round(ZD * S), delay: Math.round(d0 + Z1 * S), easing: "cubic-bezier(0.55, 0, 0.15, 1)", fill: "forwards" };
            b.animate([{ "--bt-hr": r0.toFixed(1) + "px" }, { "--bt-hr": R.toFixed(1) + "px" }], od);
            const zd = el("i", "bt-zd"); zd.style.cssText = "left:" + (z0.x - R).toFixed(1) + "px;top:" + (z0.y - R).toFixed(1) + "px;width:" + (2 * R).toFixed(1) + "px;height:" + (2 * R).toFixed(1) + "px;background:" + z0.bg;
            FIELD.appendChild(zd);
            zd.animate([{ transform: "scale(" + (r0 / R).toFixed(4) + ")", opacity: 1 }, { opacity: 0, offset: 0.4 }, { transform: "none", opacity: 0 }], od).finished.then(() => zd.remove(), () => {});
          }
        };
        /* the chapter swiped away to black, which brings the way to the next */
        const rest9 = async (s, T, Sx) => {
          if (bt2) { const i = opener9(Sx); band15(s, i >= 0 ? kOf(i) : null); }
          c.mark("black"); c.label(); curtain(lay(), 2, SWIPE);
          const end = s + Math.max(5, cross9(T, s, Sx)); await to(end); return end;
        };
        /* cut eight's prints, the swipe at their end bringing the way */
        const pattern9 = async (s, T, Sx) => {
          if (!(X.prints || []).some((p) => inSec(p.k))) return rest9(s, T, Sx);
          const run = pattern8(s); run.catch(() => {});
          await to(s + 7.75); if (bt2) { const i = opener9(Sx); band15(s + 8, i >= 0 ? kOf(i) : null); }
          const end = s + 8 + Math.max(4, cross9(T, s + 8, Sx));
          await run; await to(end); return end;
        };
        const cutNine = async () => {
          const [apps, digital, campaigns, interiors] = SECTIONS;
          [campaigns, digital, apps, interiors].forEach((x) => { const K = koOf(x.word); KO8.set(x.id, K); PT8.set(x.id, pat8(K)); });
          const T = threadOf(c, X, frames, ims, ten, eleven, twelve, bt ? (bt2 ? 2 : 1) : 0), lab = c.label, kOfT = new Map(D.studies.map((st) => [st.t, st.k]));
          /* the project last named is where the next way starts */
          c.label = (t) => { if (t && kOfT.has(t)) last9 = kOfT.get(t); lab(t); };
          const SP = [{ at: 3, spin: 3, to: 8 }, { at: 6, spin: 3, to: 16 }];
          try {
            let h = section7(campaigns, 1);
            c.mark("flash"); lay(); flood(brightOf(kOf(h))); await c.wait(S); t0 = performance.now(); T.begin(t0);
            let s = 0;
            s = await open9(s, campaigns, h, 0, T);
            s = await drum9(s, 7, SP, false, null, h, T, [0, 1]);
            s = await marks8(s); s = await press8(s); s = await pattern9(s, T, digital);
            h = section7(digital, 3); s = await open9(s, digital, h, 1, T);
            s = await cuts9(s, T, kOf(h)); s = await marks8(s);
            s = await drum9(s, 7, SP, false, null, null, T);
            s = await press8(s); s = await rest9(s, T, apps);
            h = section7(apps, 3); s = await open9(s, apps, h, 2, T);
            s = await cuts9(s, T, kOf(h)); s = await screens8(s); s = await marks8(s);
            s = await drum9(s, 7, SP, false, null, null, T);
            s = await rest9(s, T, interiors);
            h = section7(interiors, 1); s = await open9(s, interiors, h, 3, T);
            s = await press8(s);
            await drum9(s, 8, [{ at: 3, spin: 3, to: 9 }, { at: 7, spin: 4, to: 18 }], true, "pinch", null, T, [1, 0]);
            await T.finale(Math.ceil((performance.now() - t0) / S), last9);
          } finally { c.label = lab; T.end(); sec = null; [...box.children].forEach((x) => { if (x._off) x._off(); }); FIELD.querySelectorAll(".bt-band, .bt-zd").forEach((x) => x.remove()); }
        };

        /* ── cut thirteen (11 Nov 2026): the issue ───────────────────────
           His ask, an open test: the cover film's "editorial look and feel"
           pushed further, to see what a new model brings. Cut twelve's
           chapters, their order and their thread stay (the way out over the
           index between chapters, the camera down into the next chapter's
           picture, the fall into the index at the end). What is between is
           set again as the pages of a magazine, in the direction his index
           rounds took in November (Credits, Count, Duet: big numerals in a
           Didone, the site's Avenir Next in medium beside them, scale and
           black space, names as a run):

           a page    the site's margin, a running head in the by-line's caps
                     over a hairline (the chapter left, the project right),
                     and the statement's ground at the foot left clear, so
                     his sentence stands on black for most of the film
           contents  it opens on its own contents: Work and the index's
                     count, the four chapters and theirs on hairlines
           an opener the chapter's count as a numeral most of the page tall,
                     its name, its line from the index, and the opening
                     picture closed down from the field to a plate beside
                     them (the first chapter's rises into its plate)
           plates    a project at a time: its colour in the plate with its
                     name, then its pictures, each whole, the plate taking
                     each one's shape as a study's cover reel does, the
                     caption under a wide plate or beside a tall one with
                     the study's own sentence; some open to the field
           a sheet   six of the chapter's edge to edge, no seams, a wire
                     drawn from one to another with what they share, as the
                     index's wires are; one opens to the field
           a run     the line's projects by name, the medium and the Didone
                     by turns, small pictures in the line; one of those
                     opens to the field
           a proof   one picture's three plates into register in its plate,
                     corner marks round it
           marks     the apps' three marks in a row, white on the black
           screens   the apps in use, whole: three of A.R.C.'s phone
                     recordings in a row on the page, then Sally's desktop
                     ones as plates
           Two pages are paper (the marks, the last run), from the head of
           the field down to the statement's top. No drum, no word pattern,
           no floods: black, paper, type and the pictures. Every
           word is the index's own: a line's name, sentence and count, a
           project's name, kind and first sentence. */
        const RISE13 = "cubic-bezier(0.16, 1, 0.3, 1)", NS13 = "http://www.w3.org/2000/svg";
        const LTAG13 = { apps: "app", digital: "digital", campaigns: "creative", interiors: "interiors" };
        const cutThirteen = async () => {
          const [apps, digital, campaigns, interiors] = SECTIONS, ORDER = [campaigns, digital, apps, interiors];
          const T = threadOf(c, X, frames, ims, true, true, true), lab = c.label, kOfT = new Map(D.studies.map((st) => [st.t, st.k]));
          const lineOf = (Sx) => D.lines.find((l) => l.tag === LTAG13[Sx.id]) || { studies: [], sentence: "" };
          /* the page: the margin, the gutter, the head of the page, and the statement's top */
          const M = Math.round(Math.max(22, Math.min(36, W * 0.0295))), G = Math.round(M * 0.75), T0 = M * 2, SB = Math.round(H - Math.min(H * 0.36, 310));
          const ST = { x: M, y: T0, w: W - 2 * M, h: SB - T0 };
          const at = (q) => Math.max(0, Math.round(t0 + q * S - performance.now()));
          const px = (v) => Math.round(v) + "px";
          /* the running head, in the field over everything; the reel's own label is put away for the run */
          const HD = el("div", "ed-hd", "<span class=\"a\"></span><span class=\"b\"></span>"); HD.style.left = HD.style.right = M + "px"; FIELD.appendChild(HD);
          const hdA = HD.firstChild, hdB = HD.lastChild; let chap = "";
          NAME.style.visibility = "hidden";
          const head = (a) => { chap = a || ""; hdA.textContent = chap; };
          const name = (k) => { last9 = k; hdB.textContent = nameOf(k); };
          c.label = (t) => { if (t && kOfT.has(t)) last9 = kOfT.get(t); hdB.textContent = t && t !== chap ? t : ""; };
          /* type that rises through a mask, from grid time q over dq sixteenths */
          const rz = (html, cls) => { const m = el("span", "rz" + (cls ? " " + cls : "")); m.appendChild(el("span", "ri", html)); return m; };
          const rise = (m, q, dq) => m.firstChild.animate([{ transform: "translateY(140%)" }, { transform: "none" }], { duration: (dq || 4) * S, delay: at(q), easing: RISE13, fill: "both" });
          const page = (see) => { const L = lay(see); L.classList.add("ed"); return L; };
          /* a page of paper: from the head of the field down to the statement's top, risen from that line, its type in ink; the statement keeps its black */
          const paper = (L, q) => { const p = el("div", "ed-paper"); p.style.height = SB + "px"; L.appendChild(p); L.classList.add("pp"); p.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 2.5 * S, delay: at(q), easing: SWIPE, fill: "both" }); to(q + 2.5).then(() => L.classList.add("k"), () => {}); return p; };
          const baseOf = (d) => { const b = el("i", "ed-bl"); d.appendChild(b); return b.getBoundingClientRect().top - d.getBoundingClientRect().top; };
          /* a numeral in the Didone, its baseline on y and its left edge on x (or its right, on x), as wide as mw and its figures no taller than mh, each figure rising in turn */
          const numeral = (L, txt, x, y, mw, mh, right, q) => {
            const d = el("div", "ed-num"); d.style.fontSize = "100px"; [...txt].forEach((ch) => d.appendChild(rz(esc(ch)))); L.appendChild(d);
            const fs = Math.min((mw * 100) / Math.max(1, d.offsetWidth), mh / 0.7); d.style.fontSize = fs.toFixed(1) + "px";
            const b = baseOf(d); d.style.top = px(y - b); if (right) d.style.right = px(W - x - fs * 0.03); else d.style.left = px(x - fs * 0.035);
            /* each figure's mask ends just under the baseline, so a rising figure never shows below the line it stands on */
            [...d.querySelectorAll(".rz")].forEach((m, j) => { m.style.clipPath = "inset(-0.3em -0.15em " + Math.max(0, fs - b - fs * 0.02).toFixed(1) + "px -0.15em)"; rise(m, q + j * 0.6, 5); });
            return d;
          };
          /* a word in the site's medium, its capitals' top on y */
          const word = (L, txt, x, y, mw, max, q) => {
            const d = el("div", "ed-w"), fs = Math.min(fitSize(txt, 500, SANS, mw, max, -0.045), max); d.appendChild(rz(esc(txt))); d.style.fontSize = fs.toFixed(1) + "px"; d.style.left = px(x - fs * 0.04); L.appendChild(d);
            d.style.top = px(y - (baseOf(d) - 0.708 * fs)); rise(d.firstChild, q, 4); return { d, fs };
          };
          /* a picture's shape, and its plate on the page: a wide one the page's width with room for its caption under it, a tall one the page's height with a column beside it; side 1 sets it from the left */
          const arOf = (i) => { const im = ims[i % ims.length]; return (im.naturalWidth || 3) / (im.naturalHeight || 2); };
          const CAPH = 60;
          const rectFor = (i, side) => {
            const ar = arOf(i);
            if (ar >= 1.25) { let w = ST.w, h = w / ar; if (h > ST.h - CAPH) { h = ST.h - CAPH; w = h * ar; } return { x: Math.round(side ? ST.x : ST.x + ST.w - w), y: ST.y, w: Math.round(w), h: Math.round(h), land: true }; }
            let h = ST.h, w = h * ar; if (w > ST.w * 0.6) { w = ST.w * 0.6; h = w / ar; }
            return { x: Math.round(side ? ST.x : ST.x + ST.w - w), y: ST.y, w: Math.round(w), h: Math.round(h), land: false };
          };
          const plate = (L, r, cls) => { const p = el("div", cls || "ed-pl"); p.style.cssText = "left:" + r.x + "px;top:" + r.y + "px;width:" + r.w + "px;height:" + r.h + "px"; L.appendChild(p); return p; };
          /* a picture into its plate, easing in from 105% for as long as it shows, slowing but not stopping */
          const shoot = (p, i, q, from) => { const im = c.pic(i); p.appendChild(im); im.animate([{ transform: "scale(" + (from || 1.05) + ")" }, { transform: "none" }], { duration: Math.max(2, q) * S, easing: glide(2), fill: "forwards" }); return im; };
          /* a plate out to the field */
          const bleed = (p, r) => { p.style.zIndex = "5"; return p.animate([{ left: r.x + "px", top: r.y + "px", width: r.w + "px", height: r.h + "px" }, { left: "0px", top: "0px", width: W + "px", height: H + "px" }], { duration: 2.5 * S, easing: RE, fill: "forwards" }); };
          /* a project's kind as the index gives it; a room's is its discipline alone, the project being the house */
          /* a project's colour for its plate's first sixteenth: its own, or where that is all but black a dark grey, never a white */
          const tintOf = (k) => { const st = study.get(k), f = st && st.fill; return f && /^#[0-9a-f]{6}$/i.test(f) && lum(f) >= 0.1 ? f : "#1e1e1e"; };
          const kindOf = (k) => { const st = study.get(k), t = (st && st.s) || ""; return inLine("interiors", k) ? t.split(",")[0].trim() : t; };
          const caption = (L, k, r, side, q, still) => {
            const st = study.get(k), a = rz(esc(nameOf(k)), "n"), b = rz(esc(kindOf(k)), "k"), d = el("div", "ed-cap " + (r.land ? "land" : "port"));
            if (r.land) { d.style.cssText = "left:" + r.x + "px;top:" + (r.y + r.h + 14) + "px;width:" + r.w + "px"; d.append(a, b); }
            else {
              const w = ST.w - r.w - G; d.style.cssText = "left:" + (side ? r.x + r.w + G : ST.x) + "px;top:" + r.y + "px;width:" + w + "px;height:" + r.h + "px";
              a.style.fontSize = Math.max(20, Math.min(40, w * 0.105)).toFixed(1) + "px"; d.append(a, b);
              if (st && st.fact) { const f = rz(esc(st.fact), "f"); d.appendChild(f); if (!still) rise(f, q + 1, 3); }
            }
            L.appendChild(d); if (!still) { rise(a, q, 3); rise(b, q + 0.5, 3); }
          };
          /* the chapter's pictures, the opening one aside: the ones that can carry a hold and his own first */
          let Q = [];
          const begin = (Sx, h) => {
            const seen = new Set([frames[h].p.src]);
            Q = shuffle(frames.map((_, i) => i).filter((i) => i !== h && secOf(frames[i].k) === Sx.id)).filter((i) => !seen.has(frames[i].p.src) && seen.add(frames[i].p.src));
            Q.sort((a, b) => (frames[b].can ? 1 : 0) + (frames[b].his ? 1 : 0) - (frames[a].can ? 1 : 0) - (frames[a].his ? 1 : 0));
          };
          const grab = (...tests) => { for (const f of tests) { const j = Q.findIndex(f); if (j >= 0) return Q.splice(j, 1)[0]; } return Q.length ? Q.shift() : -1; };
          const pull = (...tests) => { for (const f of tests) { const j = Q.findIndex(f); if (j >= 0) return Q.splice(j, 1)[0]; } return -1; };
          const other = (k) => grab((i) => PROJ(kOf(i)) !== PROJ(k), (i) => kOf(i) !== k);
          const same = (k) => { const j = Q.findIndex((i) => kOf(i) === k); return j >= 0 ? Q.splice(j, 1)[0] : -1; };

          /* ── the contents, twelve sixteenths: Work and the index's count, the chapters and theirs ── */
          const contents13 = async (s) => {
            c.mark("contents"); head(""); hdB.textContent = "";
            const L = page(), colX = Math.round(ST.x + ST.w * 0.5 + G / 2), rh = Math.round(Math.max(44, Math.min(60, H * 0.056)));
            numeral(L, String(D.studies.length), ST.x, SB, ST.w * 0.44, H * 0.42, false, s + 0.25);
            word(L, "Work", ST.x, ST.y, ST.w * 0.4, Math.min(64, W * 0.06), s + 0.5);
            const rows = el("div", "ed-rows"); rows.style.cssText = "left:" + colX + "px;width:" + (ST.x + ST.w - colX) + "px;top:" + (SB - rh * ORDER.length) + "px";
            ORDER.forEach((Sx, j) => {
              const r = el("div", "r"), a = rz(esc(Sx.word), "n"), b = rz(String(lineOf(Sx).studies.length), "c"), ru = el("i", "ru"); r.style.height = rh + "px"; r.append(ru, a, b); rows.appendChild(r);
              ru.animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 3 * S, delay: at(s + 1 + j * 0.6), easing: RE, fill: "both" });
              rise(a, s + 1.6 + j * 0.6, 3); rise(b, s + 1.9 + j * 0.6, 3);
            });
            { const ru = el("i", "ru"); ru.style.top = "auto"; ru.style.bottom = "0"; rows.appendChild(ru); ru.animate([{ transform: "scaleX(0)" }, { transform: "none" }], { duration: 3 * S, delay: at(s + 1 + ORDER.length * 0.6), easing: RE, fill: "both" }); }
            L.appendChild(rows);
            await to(s + 12); return s + 12;
          };

          /* ── a chapter's opener, d sixteenths of black under the dive and
             twelve on the page: the picture at the field's size behind a
             window that closes to a plate (the first chapter's, which no
             dive brings, rises into its plate instead), and beside it the
             chapter's name at the head of the column, its line under that,
             and its count on the plate's foot. The plate sits right in the
             first and third chapters, left in the others ── */
          const open13 = async (s, Sx, h, n, d, first) => {
            const k = kOf(h), side = n % 2, ln = lineOf(Sx), L = page();
            c.mark(Sx.id); head(Sx.word); hdB.textContent = "";
            if (d) await to(s + d);
            const q = s + d, colW = Math.round(ST.w * 0.36), r = { x: side ? ST.x : ST.x + colW + G, y: ST.y, w: ST.w - colW - G, h: ST.h }, cx = side ? r.x + r.w + G : ST.x;
            name(k);
            const win = el("div", "ed-win"), im = c.pic(h); win.appendChild(im); L.appendChild(win);
            im.animate([{ transform: "scale(1.06)" }, { transform: "none" }], { duration: 12 * S, easing: glide(2.2), fill: "forwards" });
            const cut = "inset(" + r.y + "px " + (W - r.x - r.w) + "px " + (H - r.y - r.h) + "px " + r.x + "px)";
            if (first) win.animate([{ clipPath: "inset(" + (r.y + r.h) + "px " + (W - r.x - r.w) + "px " + (H - r.y - r.h) + "px " + r.x + "px)" }, { clipPath: cut }], { duration: 3.5 * S, delay: at(q + 1), easing: RE, fill: "both" });
            else win.animate([{ clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: cut }], { duration: 3 * S, delay: at(q + 1), easing: RE, fill: "both" });
            const t = first ? q : q + 2.25, wd = word(L, Sx.word, cx, ST.y, colW, Math.min(72, W * 0.066), t);
            const dk = el("div", "ed-dk"); dk.style.cssText = "left:" + cx + "px;top:" + Math.round(ST.y + wd.fs * 0.708 + 18) + "px;width:" + Math.min(colW, 270) + "px"; dk.appendChild(rz(esc(ln.sentence || ""))); L.appendChild(dk); rise(dk.firstChild, t + 1, 3);
            numeral(L, String(ln.studies.length), cx, SB, colW, Math.min(H * 0.36, ST.h - wd.fs - 110), false, t + 0.5);
            await to(q + 12); return q + 12;
          };

          /* ── plates: a project's colour in its plate for a sixteenth with
             its caption, then its picture, held; up to `more` further
             pictures of it, two sixteenths each, the plate taking each
             one's shape; and with `open`, the last out to the field and
             held that long ── */
          const plates13 = async (s, k0, o) => {
            const { hold = 6, more = 0, open = 0, side = 0 } = o || {}, i = other(k0); if (i < 0) return { s, k: k0 };
            const k = kOf(i); c.mark("plates"); name(k);
            let L = page(), r = rectFor(i, side), p = plate(L, r), q = s + 1 + hold; p.style.background = tintOf(k); caption(L, k, r, side, s);
            await to(s + 1); shoot(p, i, hold + (open && !more ? open + 2.5 : 0)); await to(q);
            for (let m = 0; m < more; m++) { const j = same(k); if (j < 0) break; L = page(); r = rectFor(j, side); p = plate(L, r); caption(L, k, r, side, q, true); shoot(p, j, 2 + (open && m === more - 1 ? open + 2.5 : 0), 1.03); q += 2; await to(q); }
            if (open) { bleed(p, r); q += 2.5 + open; await to(q); }
            return { s: q, k };
          };

          /* ── a proof: one picture's three plates, a sixteenth of the plate
             out of register, snap into it in two sixteenths as it comes
             down from 106%, corner marks round the plate; then it goes on
             growing a little, slowly ── */
          const press13 = async (s, k0, o) => {
            const { hold = 6, side = 0 } = o || {}, i = other(k0); if (i < 0) return { s, k: k0 };
            const k = kOf(i); c.mark("press"); name(k);
            const L = page(), r = rectFor(i, side), p = plate(L, r), pl = el("div", "pl"), ez = "cubic-bezier(0.12, 0.9, 0.2, 1)", dx = r.w * 0.055, dy = r.h * 0.02;
            ["r", "g", "b"].forEach((ch) => { const im = c.pic(i); im.classList.add(ch); pl.appendChild(im); }); p.appendChild(pl);
            pl.children[0].animate([{ transform: "translate(" + -dx + "px, " + -dy + "px)" }, { transform: "none" }], { duration: 2 * S, easing: ez, fill: "forwards" });
            pl.children[2].animate([{ transform: "translate(" + dx + "px, " + dy + "px)" }, { transform: "none" }], { duration: 2 * S, easing: ez, fill: "forwards" });
            pl.animate([{ transform: "scale(1.06)", easing: ez }, { transform: "none", offset: 2 / hold, easing: glide(1.5) }, { transform: "scale(1.025)" }], { duration: hold * S, fill: "forwards" });
            [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]].forEach(([x, y]) => { const m = el("i", "ed-reg"); m.style.left = x + "px"; m.style.top = y + "px"; L.appendChild(m); });
            caption(L, k, r, side, s);
            await to(s + hold); return { s: s + hold, k };
          };

          /* a wire on a page, as the index draws them: out from A to B over
             a sixteenth and a half from q0, a pin on each end with its
             project's name, what the two share on a pill at its middle, and
             drawn off after itself by q1 */
          const wire13 = (L, A, B, v, ta, tb, q0, q1) => {
            const sv = document.createElementNS(NS13, "svg"); sv.setAttribute("class", "ed-wire"); sv.setAttribute("viewBox", "0 0 " + W + " " + H);
            const dx = B[0] - A[0], dy = B[1] - A[1], wide = Math.abs(dx) >= Math.abs(dy), sag = Math.max(46, (wide ? Math.abs(dx) : Math.abs(dy)) * 0.2);
            const P = wide ? [A[0] + dx * 0.5, A[1] + sag, B[0] - dx * 0.5, B[1] + sag] : [A[0] + sag, A[1] + dy * 0.5, B[0] + sag, B[1] - dy * 0.5];
            const dP = "M" + A[0] + " " + A[1] + " C" + P[0] + " " + P[1] + " " + P[2] + " " + P[3] + " " + B[0] + " " + B[1];
            const pin = (x, y, t, left) => "<g class=\"pin\"><circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"6.5\" fill=\"none\" stroke=\"#fff\"/><circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"2.6\" fill=\"#fff\"/><text class=\"nm\" x=\"" + (left ? x - 13 : x + 13) + "\" y=\"" + (y + 3.8) + "\"" + (left ? " text-anchor=\"end\"" : "") + ">" + esc(t) + "</text></g>";
            sv.innerHTML = "<path class=\"sh\" d=\"" + dP + "\"/><path class=\"ln\" d=\"" + dP + "\"/>" + pin(A[0], A[1], ta, A[0] > W * 0.6) + pin(B[0], B[1], tb, B[0] > W * 0.6) + "<g class=\"pill\"><rect height=\"21\" rx=\"10.5\" fill=\"#000\" stroke=\"#fff\"/><text class=\"pv\" text-anchor=\"middle\">" + esc(String(v).toUpperCase()) + "</text></g>";
            L.appendChild(sv);
            const ln = sv.querySelector(".ln"), len = ln.getTotalLength(), mid = ln.getPointAtLength(len / 2), pill = sv.querySelector(".pill"), tx = pill.querySelector("text"), bw = tx.getComputedTextLength() + 20;
            pill.querySelector("rect").setAttribute("width", bw); pill.querySelector("rect").setAttribute("x", -bw / 2); pill.querySelector("rect").setAttribute("y", -10.5); tx.setAttribute("y", 3.6); pill.setAttribute("transform", "translate(" + mid.x.toFixed(1) + " " + mid.y.toFixed(1) + ")");
            const span = (q1 - q0) * S, on = (1.5 * S) / span, off = 1 - (1.4 * S) / span, IO = "cubic-bezier(0.65, 0, 0.35, 1)";
            sv.querySelectorAll("path").forEach((x) => { x.style.strokeDasharray = len + " " + (len + 4); x.animate([{ strokeDashoffset: len, easing: IO }, { strokeDashoffset: 0, offset: on }, { strokeDashoffset: 0, offset: off, easing: IO }, { strokeDashoffset: -len }], { duration: span, delay: at(q0), fill: "both" }); });
            /* each pin while the wire is on it, the pill while the wire runs through its middle */
            const show = (n, a, b) => n.animate([{ opacity: 0 }, { opacity: 0, offset: Math.max(0.001, a - 0.02) }, { opacity: 1, offset: a }, { opacity: 1, offset: b }, { opacity: 0, offset: Math.min(0.999, b + 0.02) }, { opacity: 0 }], { duration: span, delay: at(q0), fill: "both" });
            const pins = sv.querySelectorAll(".pin"); show(pins[0], 0.02, off + (1 - off) * 0.1); show(pins[1], on * 0.92, 0.975); show(pill, on * 0.55, off + (1 - off) * 0.5);
            return sv;
          };

          /* ── a sheet: five of the chapter's pictures edge to edge from the
             head of the field to the statement's top, no seams: the two
             widest across the first row, three across the second, each row
             wiped in the way the other is not; a wire from one to another
             that shares something with it; then the picture the wire came
             to opens to the field and holds ── */
          const sheet13 = async (s, k0, o) => {
            const { hold = 6, open = 4.5 } = o || {}, pick = []; let pk = k0;
            for (let n = 0; n < 5; n++) { const i = pull((x) => PROJ(kOf(x)) !== PROJ(pk), () => true); if (i < 0) break; pick.push(i); pk = kOf(i); }
            if (pick.length < 4) { Q.unshift(...pick); return { s, k: k0 }; }
            c.mark("sheet"); hdB.textContent = "";
            const two = pick.length < 5, wide = pick.slice().sort((a, b) => arOf(b) - arOf(a)), top = wide.slice(0, 2), foot = wide.slice(2);
            /* the order they were drawn in is kept within a row, so neighbours stay different projects where they were */
            [top, foot].forEach((row) => row.sort((a, b) => pick.indexOf(a) - pick.indexOf(b)));
            const L = page(), y1 = Math.round(SB * (two ? 0.5 : 0.53)), total = 4 + hold + 2.5 + open;
            const cells = [[top, 0, y1], [foot, y1, SB]].flatMap(([row, y0, yb], cy) => row.map((i, cx) => {
              const n = row.length, r = { x: Math.round((cx * W) / n), y: y0, w: Math.round(((cx + 1) * W) / n) - Math.round((cx * W) / n), h: yb - y0 }, p = plate(L, r, "ed-cell"), im = c.pic(i), dir = cy ? -1 : 1;
              p.appendChild(im);
              p.animate([{ clipPath: dir > 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 2.5 * S, delay: at(s + cy * 0.9 + (dir > 0 ? cx : n - 1 - cx) * 0.45), easing: SWIPE, fill: "both" });
              im.animate([{ transform: "scale(1.07) translateX(" + dir * 1.6 + "%)" }, { transform: "scale(1.07) translateX(" + -dir * 1.2 + "%)" }], { duration: total * S, easing: glide(1.6), fill: "forwards" });
              return { i, r, p, im, cy, k: kOf(i), mid: [Math.round(r.x + r.w * 0.5), Math.round(r.y + r.h * (cy ? 0.56 : 0.5))] };
            }));
            /* the wire: from the first row to the second, between two projects that share something (two rooms of one house, where the chapter is one house) */
            let pair = null;
            for (const far of [true, false]) { for (const b of cells.filter((x) => x.cy)) { for (const a of cells.filter((x) => !x.cy)) { if (a.k === b.k || (far && PROJ(a.k) === PROJ(b.k))) continue; const v = T.shareOf(a.k, b.k); if (v) { pair = { a, b, v }; break; } } if (pair) break; } if (pair) break; }
            const b = pair ? pair.b : cells[cells.length - 2], qb = s + 4 + hold;
            if (pair) wire13(L, pair.a.mid, pair.b.mid, pair.v, nameOf(pair.a.k), nameOf(pair.b.k), s + 3.5, qb + 0.5);
            await to(qb); name(b.k); bleed(b.p, b.r);
            b.im.animate([{ transform: "scale(1.03)" }, { transform: "none" }], { duration: (2.5 + open) * S, easing: glide(2), fill: "forwards" });
            await to(qb + 2.5 + open); return { s: qb + 2.5 + open, k: b.k };
          };

          /* ── a run: the line's projects as the index names them, the
             reel's own first, eight at most, set as one paragraph in the
             site's medium and the Didone by turns, each name whole on its
             line and risen in its turn; a small picture in the line after
             some. One of those is the reel's own picture of its project: it
             opens to the field, and holds ── */
          const run13 = async (s, Sx, o) => {
            const { hold = 8, open = 4.5, pp = false } = o || {}, ln = lineOf(Sx), seen = new Set(), ents = [], inReel = (k) => (frames.some((f) => f.k === k) ? 1 : 0);
            for (const k of [...ln.studies].sort((a, b) => inReel(b) - inReel(a))) { const t = nameOf(k); if (study.has(k) && !seen.has(t) && seen.add(t)) ents.push({ k, t }); }
            ents.length = Math.min(ents.length, 8); if (ents.length < 3) return s;
            const bi = pull((i) => ents.some((e) => e.k === kOf(i)) && arOf(i) >= 1.25, (i) => ents.some((e) => e.k === kOf(i))), bk = bi >= 0 ? kOf(bi) : null;
            c.mark("run"); hdB.textContent = "";
            const L = page(pp), t = pp ? s + 1.25 : s, R = el("div", "ed-run"); if (pp) paper(L, s); R.style.cssText = "left:" + M + "px;top:" + (T0 - 4) + "px;width:" + ST.w + "px"; let big = null;
            ents.forEach((e, j) => {
              const sp = el("span", "e " + (j % 2 ? "sf" : "ss")); sp.appendChild(rz(esc(e.t))); R.appendChild(sp); e.m = sp.firstChild;
              const th = X.thumbs && X.thumbs.get(e.k), mine = e.k === bk && !big;
              if (mine || (th && j % 2 === 0 && e.k !== bk)) {
                const ip = el("span", "ip"), im = mine ? c.pic(bi) : th.cloneNode(); im.className = "fr"; im.removeAttribute("style");
                const ar = mine ? arOf(bi) : (th.naturalWidth || 3) / (th.naturalHeight || 2); ip.style.width = (0.74 * Math.max(0.8, Math.min(1.7, ar))).toFixed(3) + "em";
                ip.appendChild(im); R.appendChild(ip); e.ip = ip; if (mine) big = e;
              }
              R.appendChild(document.createTextNode(" "));
            });
            L.appendChild(R);
            /* as large as the page allows: every name whole on a line, the paragraph no taller than the page, a short list no larger than the opener's word wants beside it */
            let fs = Math.min(104, W * 0.096); R.style.fontSize = fs + "px";
            const fits = () => R.offsetHeight <= ST.h * (ents.length > 5 ? 1 : 0.8) + 6 && ents.every((e) => e.m.parentNode.offsetWidth + (e.ip ? e.ip.offsetWidth + fs * 0.3 : 0) <= ST.w);
            while (fs > 22 && !fits()) { fs -= 2; R.style.fontSize = fs + "px"; }
            ents.forEach((e, j) => { rise(e.m, t + j * 0.5, 4); if (e.ip) e.ip.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 2 * S, delay: at(t + j * 0.5 + 1.75), easing: RE, fill: "both" }); });
            await to(s + hold); if (!big) return s + hold;
            const fr = FIELD.getBoundingClientRect(), b = big.ip.getBoundingClientRect(), r = { x: Math.round(b.left - fr.left), y: Math.round(b.top - fr.top), w: Math.round(b.width), h: Math.round(b.height) };
            name(bk); const p = plate(L, r), im = c.pic(bi); p.appendChild(im); bleed(p, r);
            im.animate([{ transform: "none" }, { transform: "scale(1.035)" }], { duration: (2.5 + open) * S, easing: glide(1.5), fill: "forwards" });
            await to(s + hold + 2.5 + open); return s + hold + 2.5 + open;
          };

          /* ── the apps in use, on the page (cut eight's screens, set again):
             A.R.C.'s phone recordings, three in a row the page's height,
             each risen in its turn from the statement's line and playing;
             then Sally's desktop recordings as plates with their caption,
             the second after the first ── */
          const screens13 = async (s) => {
            const xs = (X.screens || []).filter((x) => inSec(x.cl.k)), ph = xs.filter((x) => x.cl.h > x.cl.w).slice(0, 3), dk = xs.filter((x) => x.cl.w >= x.cl.h).slice(0, 2), vids = [];
            if (!ph.length && !dk.length) return s;
            const off = () => vids.forEach((v) => { try { v.pause(); v.playbackRate = 1; v.style.cssText = ""; } catch (e) {} });
            const play = ({ cl, v }, f, ms) => {
              v.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block"; f.appendChild(v); vids.push(v);
              try { v.playbackRate = 1.5; v.currentTime = clipT(cl, v, ms); const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
            };
            let q = s; c.mark("screens");
            if (ph.length) {
              const L = page(), n = ph.length, hh = ST.h, ww = Math.round((hh * ph[0].cl.w) / ph[0].cl.h), gap = n > 1 ? Math.min(Math.round((ST.w - n * ww) / (n - 1)), Math.round(ww * 0.3)) : 0, x0 = Math.round(ST.x + (ST.w - n * ww - (n - 1) * gap) / 2);
              L._off = off; name(ph[0].cl.k);
              /* the row stands in a window that ends on the statement's line, so a phone rises out of that line */
              const win = el("div", "ed-win"); win.style.bottom = (H - SB) + "px"; L.appendChild(win);
              ph.forEach((x, j) => {
                const f = el("div", "ub-ph"); f.style.cssText = "left:" + (x0 + j * (ww + gap)) + "px;top:" + ST.y + "px;width:" + ww + "px;height:" + hh + "px;border-radius:" + Math.round(ww * 0.1) + "px";
                win.appendChild(f); play(x, f, 9 * S);
                f.animate([{ transform: "translateY(" + (hh + 12) + "px)" }, { transform: "none" }], { duration: 4 * S, delay: at(q + j * 0.9), easing: RISE13, fill: "both" });
              });
              q += 10; await to(q);
            }
            for (let j = 0; j < dk.length; j++) {
              const x = dk[j], k = x.cl.k, L = page(), ar = x.cl.w / x.cl.h, len = j ? 5 : 6; L._off = off; name(k);
              let w = ST.w, h = w / ar; if (h > ST.h - CAPH) { h = ST.h - CAPH; w = h * ar; }
              const r = { x: Math.round(j % 2 ? ST.x + ST.w - w : ST.x), y: ST.y, w: Math.round(w), h: Math.round(h), land: true }, p = plate(L, r);
              p.style.background = "#fff"; play(x, p, len * S); caption(L, k, r, 1 - (j % 2), q, j > 0 && dk[j - 1].cl.k === k);
              q += len; await to(q);
            }
            return q;
          };

          /* ── the chapter's marks, two or three in a row across a page of
             paper, each in its own colour, risen in its turn with its
             project's name under it and a hairline between ── */
          const marks13 = async (s, Sx, len) => {
            const lg = (X.logos || []).filter((x) => secOf(x.k) === Sx.id).slice(0, 3); if (lg.length < 2) return s;
            c.mark("marks"); hdB.textContent = "";
            const L = page(true), cw = ST.w / lg.length, t = s + 1.25; paper(L, s);
            lg.forEach((x, j) => {
              const cell = el("div", "ed-mk"), im = x.im.cloneNode(), ar = x.im.naturalWidth / x.im.naturalHeight || 1, m = el("span", "mm"), cap = rz(esc(nameOf(x.k)), "k");
              cell.style.cssText = "left:" + Math.round(ST.x + j * cw) + "px;top:" + ST.y + "px;width:" + Math.round(cw) + "px;height:" + ST.h + "px";
              let w = cw * 0.62, h = w / ar; if (h > ST.h * 0.3) { h = ST.h * 0.3; w = h * ar; }
              im.removeAttribute("class"); im.style.cssText = "width:" + Math.round(w) + "px;height:" + Math.round(h) + "px" + (x.multiply ? ";mix-blend-mode:multiply" : "");
              /* the mask is a plain overflow and the mark itself moves: a mark that multiplies into the paper (black on a white ground) can only do so with nothing between them that stands alone */
              m.appendChild(im); cell.append(m, cap); im.animate([{ transform: "translateY(108%)" }, { transform: "none" }], { duration: 4 * S, delay: at(t + 0.25 + j * 0.8), easing: RISE13, fill: "both" });
              if (j) { const ru = el("i", "ru"); cell.appendChild(ru); ru.animate([{ transform: "scaleY(0)" }, { transform: "none" }], { duration: 3 * S, delay: at(t + j * 0.8), easing: RE, fill: "both" }); }
              L.appendChild(cell); rise(cap, t + 1 + j * 0.8, 3);
            });
            await to(s + len); return s + len;
          };

          try {
            let h = section7(campaigns, 1), s = 0, r;
            c.mark("open"); lay(); await c.wait(S); t0 = performance.now(); T.begin(t0);
            s = await contents13(s);
            /* campaigns: the opener, a project in three pictures, a second out to the field, a proof, the line's names */
            begin(campaigns, h); s = await open13(s, campaigns, h, 0, 0, true);
            r = await plates13(s, kOf(h), { hold: 6, more: 2, side: 1 });
            r = await plates13(r.s, r.k, { hold: 4, open: 4, side: 0 });
            r = await press13(r.s, r.k, { hold: 6, side: 1 });
            s = await run13(r.s, campaigns, { hold: 10, open: 4 });
            head(""); s = await rest9(s, T, digital);
            /* digital: the sheet, then a project in three */
            h = section7(digital, 3); begin(digital, h); way9 = false; T.dive(kOf(h), s, ims[h % ims.length], -1, true); s = await open13(s, digital, h, 1, 2);
            r = await sheet13(s, kOf(h), { hold: 6, open: 4 });
            r = await plates13(r.s, r.k, { hold: 5, more: 2, side: 0 });
            head(""); s = await rest9(r.s, T, apps);
            /* apps: the apps in use, a project, the marks, a second out to the field */
            h = section7(apps, 3); begin(apps, h); way9 = false; T.dive(kOf(h), s, ims[h % ims.length], 1, true); s = await open13(s, apps, h, 2, 2);
            s = await screens13(s);
            r = await plates13(s, last9 || kOf(h), { hold: 5, side: 1 });
            s = await marks13(r.s, apps, 8);
            r = await plates13(s, r.k, { hold: 4, open: 4, side: 0 });
            head(""); s = await rest9(r.s, T, interiors);
            /* interiors: the sheet, a proof, the line's names, and out */
            h = section7(interiors, 1); begin(interiors, h); way9 = false; T.dive(kOf(h), s, ims[h % ims.length], -1, true); s = await open13(s, interiors, h, 3, 2);
            r = await sheet13(s, kOf(h), { hold: 6, open: 4 });
            r = await press13(r.s, r.k, { hold: 6, side: 0 });
            s = await run13(r.s, interiors, { hold: 9, open: 5, pp: true });
            c.mark("black"); head(""); hdB.textContent = ""; curtain(lay(), 2, SWIPE); await to(s + 2);
            await T.finale(Math.ceil((performance.now() - t0) / S), last9);
          } finally { c.label = lab; NAME.style.visibility = ""; HD.remove(); T.end(); sec = null; [...box.children].forEach((x) => { if (x._off) x._off(); }); }
        };

        if (this.thirteen) return cutThirteen();
        if (this.nine) return cutNine();
        if (this.eight) return cutEight();
        if (this.seven) return cutSeven();
        if (this.six) return cutSix();
        if (this.five) return cutFive();
        if (this.four) return cutFour();

        /* the cut: a flicker in, then the tricks spread through, the
           tunnel between sections, and the drum spinning into black */
        const k0 = kOf(0); c.mark("flash"); flood(brightOf(k0)); await c.wait(80); await black(50);
        await cuts();
        await press();
        await tunnel();
        await clip(1100);
        await marks();
        await drum(8, [{ at: 3, ms: 420, hold: 220 }, { at: 7, ms: 460, hold: 560 }], true);
        await press();
        await numbers();
        await pattern();
        await tunnel();
        await columns();
        await cuts();
        await clip(1000);
        await press();
        await tunnel();
        await drum(10, [{ at: 4, ms: 460, hold: 220 }, { at: 9, ms: 520, hold: 900 }], true);
      },
    },

    /* ── 9 · The window ────────────────────────────────────────────
       His next question: "is there some common thread or element that
       works through the reel? something so it feels intentional". Two
       answers, built in: the window, one rectangle in the black, the
       field at 46%, that everything comes through (the small pictures
       and the words sit in it, the clip plays in it, a logo, the
       numbers and a type specimen sit in it, a picture blooms out of it
       for the holds, the tunnel's frames open from it, the last picture
       shrinks back into it); and the sentence, the statement's "brand,
       product and place" as three acts, each opened by its word in the
       window and cut on that act's studies. */
    {
      id: "window", name: "The window", per: 14,
      dk: "One rectangle in the black that everything comes through, and the statement's three words as three acts: brand, product, place.",
      pick(L, want) {
        /* the pool by act: five brand, four product, five place, from
           the line's heroes; a line without an act fills from the rest */
        const pool = shuffle(L.heroes.map((x) => ({ k: x.k, p: x.p, act: actOf(x.k) })));
        const quota = { brand: 5, product: 4, place: 5 }, out = [];
        for (const a of ACTS) out.push(...pool.filter((x) => x.act === a).slice(0, quota[a]));
        for (const x of pool) if (out.length < want && !out.includes(x)) out.push(x);
        return out.slice(0, want);
      },
      extras(L, frames) {
        const keys = L.tag === "all" ? D.studies.map((s) => s.k) : [...new Set(frames.map((f) => f.k))];
        const of = (act) => keys.filter((k) => actOf(k) === act);
        const alpha = D.frags.filter((f) => f.kind === "pic" && f.alpha && f.src);
        const logos = shuffle(alpha.filter((f) => of("brand").includes(f.k) && /logo|brand-circle/i.test(f.src))).slice(0, 1);
        const faces = shuffle(FACES.filter((x) => of("brand").includes(x.k))).slice(0, 1);
        const nums = shuffle(D.frags.filter((f) => f.kind === "num" && of("product").includes(f.k) && /^[\d$]/.test(f.value) && f.label && f.label.length <= 20))
          .sort((a, b) => (/stat/.test(b.where || "") ? 1 : 0) - (/stat/.test(a.where || "") ? 1 : 0)).slice(0, 2);
        const clips = CLIPS.filter((x) => of("product").includes(x.k)), clip = clips.length ? clips[Math.floor(Math.random() * clips.length)] : null;
        const pic = (f) => load(f.src).then((im) => im && { k: f.k, im, src: f.src });
        return Promise.all([
          Promise.all(logos.map(pic)), clip ? loadClip(clip) : null,
          document.fonts && document.fonts.load ? Promise.all(faces.map((x) => document.fonts.load(x.weight + " 100px '" + x.face + "'").catch(() => null))) : null,
        ]).then(([logos, video]) => ({ logos: logos.filter(Boolean), video, clip, nums, faces }));
      },
      async run(c) {
        const { box, W, H, ims, frames, line } = c, X = c.extras || {}, n = ims.length;
        const by = (id) => CONCEPTS.find((x) => x.id === id);
        const nameOf = (k) => { const st = study.get(k); return (st && st.t) || line.name; };
        const partOf = (k) => { const st = study.get(k), p = st && st.s ? String(st.s).split(",").pop().trim() : ""; return p || nameOf(k); };
        const clear = () => box.replaceChildren();
        const SANS = "'Avenir Next', 'Helvetica Neue', Arial, sans-serif";
        const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

        /* the window: the field at 46%, centred, a little above the middle */
        const S = 0.46, w = W * S, h = H * S, l = (W - w) / 2, t = (H - h) / 2 - H * 0.08;
        const RECT = { left: l + "px", top: t + "px", right: (W - l - w) + "px", bottom: (H - t - h) + "px" };
        const FULL = { left: "0px", top: "0px", right: "0px", bottom: "0px" };
        const win = (cls) => { const d = el("div", "win" + (cls ? " " + cls : "")); Object.assign(d.style, RECT); box.appendChild(d); return d; };
        const origin = "50% " + ((t / (H * (1 - S))) * 100).toFixed(1) + "%";

        /* the pool by act: indices into the pictures */
        const acts = { brand: [], product: [], place: [] };
        frames.forEach((f, i) => (acts[f.act || actOf(f.k)] || acts.brand).push(i));
        for (const a of ACTS) if (!acts[a].length) acts[a] = frames.map((_, i) => i);
        const take = (a, m) => { const out = []; for (let j = 0; j < m; j++) out.push(acts[a][j % acts[a].length]); acts[a] = acts[a].slice(m % acts[a].length).concat(acts[a].slice(0, m % acts[a].length)); return out; };
        const kOf = (i) => frames[i].k;
        const label = (act, k) => c.label(cap(act) + (k ? " · " + nameOf(k) : ""));

        /* the scenes in the window */
        const word = async (text, ms, weight) => { const d = win("txt"); const b = el("b", "", esc(text)); b.style.fontWeight = weight || 500; b.style.fontSize = Math.min(fitSize(text, weight || 500, SANS, w * 0.78, h * 0.42, -0.04), 96) + "px"; d.appendChild(b); await c.wait(ms); clear(); };
        const inset = async (i, ms) => { const d = win(); d.appendChild(c.pic(i)); label(frames[i].act || actOf(kOf(i)), kOf(i)); await c.wait(ms); clear(); };
        const bloom = async (i, ms) => { const d = win(); d.appendChild(c.pic(i)); await c.anim(d, [RECT, FULL], { duration: ms, easing: EASE.inout, fill: "forwards" }); return d; };

        /* ── Act I · brand ── */
        c.mark("brand"); label("brand");
        await word("brand", 380);
        for (const i of take("brand", 2)) await inset(i, 170);
        for (const lg of X.logos || []) {
          c.mark("logo"); label("brand", lg.k);
          const d = win("flood"); d.style.background = floodFor(lg.k, lg.im);
          const im = lg.im.cloneNode(); im.className = "ub-logo"; const ar = im.naturalWidth / im.naturalHeight || 1;
          let lw = w * 0.7, lh = lw / ar; if (lh > h * 0.62) { lh = h * 0.62; lw = lh * ar; } im.style.width = lw + "px"; im.style.height = lh + "px";
          d.appendChild(im); await c.wait(400); clear();
        }
        for (const fc of X.faces || []) {
          c.mark("type"); label("brand", fc.k);
          const d = win("txt"); const tx = nameOf(fc.k), b = el("b", "", esc(tx)); b.style.fontFamily = "'" + fc.face + "', " + SANS; b.style.fontWeight = fc.weight; b.style.letterSpacing = "0";
          const words = tx.split(/\s+/), longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");
          b.style.whiteSpace = "normal"; b.style.lineHeight = "0.95";
          b.style.fontSize = Math.min(fitSize(longest, fc.weight, "'" + fc.face + "'", w * 0.8, (h * 0.62) / Math.max(1, words.length)), 130) + "px";
          d.append(b, el("span", "cap", esc(fc.face))); await c.wait(460); clear();
        }
        {
          c.mark("bloom");
          const [a, ...rest] = take("brand", 3); label("brand", kOf(a));
          await bloom(a, 280); await c.wait(820); clear();
          c.mark("press"); label("brand");
          await by("press").run(c.sub(rest, [140, 1100])); clear();
        }

        /* ── Act II · product ── */
        c.mark("product"); label("product");
        await word("product", 380);
        if (X.video && X.clip) {
          const v = X.video, cl = X.clip, k = cl.k; c.mark("clip"); label("product", k);
          const d = win("flood"); d.style.background = darkOf(k);
          const port = cl.h > cl.w; let vh = port ? h : 0, vw = port ? vh * cl.w / cl.h : w; if (!port) vh = vw * cl.h / cl.w;
          const f = el("div", "ub-clip"); f.style.cssText = "left:" + ((w - vw) / 2) + "px;top:" + ((h - vh) / 2) + "px;width:" + vw + "px;height:" + vh + "px;border-radius:0";
          f.appendChild(v); d.appendChild(f);
          try { const span = Math.max(0, (v.duration || 0) - 2); v.currentTime = span > 0 ? Math.random() * span : 0; const p = v.play(); if (p && p.catch) await p.catch(() => {}); } catch (e) {}
          await c.wait(1600).finally(() => { try { v.pause(); } catch (e) {} });
          clear();
        }
        if ((X.nums || []).length) c.mark("numbers");
        for (const f of X.nums || []) {
          label("product", f.k);
          const d = win("txt num"); const b = el("b", "", esc(f.value)); b.style.fontWeight = 700; b.style.fontSize = Math.min(fitSize(f.value, 700, SANS, w * 0.7, h * 0.44, -0.04), 120) + "px";
          d.append(b, el("span", "cap", esc(f.label))); await c.wait(380); clear();
        }
        c.mark("drum"); label("product");
        await by("drum").run(c.sub(take("product", 4), [120, 120, 640, 520])); clear();

        /* ── Act III · place ── */
        c.mark("place"); label("place");
        await word("place", 380);
        c.mark("tunnel");
        await by("tunnel").run(c.sub(take("place", 4), [150, 150, 150, 760], { s0: S, origin })); clear();
        c.mark("columns");
        const cols = take("place", 4);
        await by("columns").run(c.sub(cols, [0, 700, 140, 560], { span: 600 })); clear();

        /* the last picture comes back into the window, holds, and the window blinks out */
        c.mark("close"); label("place", kOf(cols[3]));
        { const d = win(); Object.assign(d.style, FULL); d.appendChild(c.pic(cols[3]));
          await c.anim(d, [FULL, RECT], { duration: 300, easing: EASE.inout, fill: "forwards" });
          await c.wait(420);
          for (const ms of [70, 60, 70, 50]) { d.style.visibility = d.style.visibility ? "" : "hidden"; await c.wait(ms); }
          clear(); }
      },
    },
  ];
  /* cut four (17 Oct): the uber again, on one beat and with no black
     between its tricks; cut three stays as the uber, to compare */
  { const u = CONCEPTS.find((x) => x.id === "uber");
    CONCEPTS.push(Object.assign({}, u, { id: "uber4", name: "Uber reel, cut four", four: true,
      dk: "The uber on one beat, 120 to the minute, each trick cutting straight into the next: black only at the open and the end." })); }
  /* cut five (17 Oct): the uber in sections, the site's lines each a
     chapter, the tunnel and the columns out. Its pick is the uber's
     (his seventeen and more of the named projects) with the holds each
     section needs, one per project first; its extras are every project's
     own, so each section has logos, faces, numbers, clips and a pattern
     of its own to draw on */
  const MORE5 = { "ivy-park": 3, arc: 4, "sally-os": 5, dsc: 4, "nordstrom-personalization": 3, "nordstrom-framework": 1, "loved-by-nordstrom": 1, "hill-country-kitchen": 3, "hill-country-bath": 1 };
  const NEED5 = { apps: 2, digital: 3, campaigns: 3, interiors: 3 };
  const pick5 = () => {
    const out = REEL.filter((x) => x.his);
    for (const k of Object.keys(MORE5)) {
      const rest = shuffle(REEL.filter((x) => x.k === k && !x.his));
      if (!out.some((x) => x.can && x.k === k)) { const j = rest.findIndex((x) => x.can); if (j > 0) rest.unshift(...rest.splice(j, 1)); }
      out.push(...rest.slice(0, MORE5[k]));
    }
    const holds = [];
    for (const S of SECTIONS) {
      const can = shuffle(out.filter((x) => x.can && secOf(x.k) === S.id)), one = new Map();
      can.forEach((x) => { if (!one.has(x.k)) one.set(x.k, x); });
      const h = shuffle([...one.values()]).slice(0, NEED5[S.id]);
      for (const x of can) if (h.length < NEED5[S.id] && !h.includes(x)) h.push(x);
      holds.push(...h);
    }
    return [...holds.map((x) => ({ ...x, hold: true })), ...shuffle(out.filter((x) => !holds.includes(x))).map((x) => ({ ...x, hold: false }))];
  };
  const extras5 = (L, frames) => {
    const keys = [...new Set(frames.map((f) => f.k))];
    const alpha = D.frags.filter((f) => f.kind === "pic" && f.alpha && keys.includes(f.k) && f.src);
    const oneEach = (xs) => { const m = new Map(); shuffle(xs).forEach((x) => { if (!m.has(x.k)) m.set(x.k, x); }); return [...m.values()]; };
    const logos = LOGOS.filter((x) => keys.includes(x.k)), patterns = oneEach(alpha.filter((f) => /pattern/i.test(f.src)));
    const head = new Map();
    D.frags.filter((f) => f.kind === "num" && keys.includes(f.k) && /^[\d$]/.test(f.value) && f.label && f.label.length <= 20)
      .forEach((f) => { const a = head.get(f.k) || []; if (a.length < 2) head.set(f.k, [...a, f]); });
    const nums = shuffle([...head.values()].map((a) => a[Math.floor(Math.random() * a.length)]));
    const faces = FACES.filter((x) => keys.includes(x.k)), clips = oneEach(CLIPS.filter((x) => keys.includes(x.k)));
    const pic = (f) => load(f.src).then((im) => im && { k: f.k, im, src: f.src, multiply: !!f.multiply });
    return Promise.all([
      Promise.all(logos.map(pic)), Promise.all(patterns.map(pic)), Promise.all(clips.map(loadClip)),
      document.fonts && document.fonts.load ? Promise.all(faces.map((x) => document.fonts.load(x.weight + " 100px '" + x.face + "'").catch(() => null))) : null,
    ]).then(([logos, patterns, videos]) => ({
      logos: logos.filter(Boolean), patterns: patterns.filter(Boolean),
      clips: clips.map((cl, j) => ({ cl, v: videos[j] })).filter((x) => x.v), nums, faces,
    }));
  };
  { const u = CONCEPTS.find((x) => x.id === "uber");
    CONCEPTS.push(Object.assign({}, u, { id: "uber5", name: "Uber reel, cut five", five: true, per: 42, pick: pick5, extras: extras5,
      dk: "The uber in chapters, apps, digital, campaigns, interiors, each opened by its word and closed by a breath of black, on cut four's beat, with only the tricks that keep a picture whole." })); }
  /* cut seven (17 Oct): each chapter opens on one of its finest pictures,
     big photographs rather than app screens, one chosen each run */
  const HEROES7 = {
    campaigns: ["ivy-park/ivy-park-roller-skate-cover.jpg",
      "robert-rodriguez/neiman-marcus-robert-rodriguez-woman-model-pink-blazer-cream-polka-dot-dress-orange-red-backdrop-editorial-campaign.jpg",
      "robert-rodriguez/neiman-marcus-robert-rodriguez-woman-yellow-blazer-white-pants-coral-heels-curly-hair-pink-orange-gradient-studio-editorial-portrait.jpg",
      "capitan-boot-co/capitan-boot-co-western-original-desert-landscape-cattle-skull-logo-prickly-pear-cactus-agave-plants-arid-mountains-branding-campaign.jpg"],
    digital: ["nordstrom-personalization/nordstrom-personalization-system-design-woman-model-blue-floral-print-dress-black-white-geometric-strappy-heels-yellow-sofa-editorial.jpg",
      "nordstrom-personalization/nordstrom-personalization-system-design-beauty-queen-woman-floral-dress-autumn-leaves-boots-watches-bowling-balls-90s-revibe-editorial-lifestyle.jpg",
      "loved-by-nordstrom/loved-by-nordstrom-gallery-wall-campaign-tiles-tibi-center.jpg"],
    apps: ["arc/arc-app-tablet-kitchen-living-room-lifestyle.jpg", "arc/arc-app-kitchen-project-selection-lifestyle.jpg", "sally-os/heroes-2/sally-os-asset-hub-platform-hero.jpg"],
    interiors: ["hill-country-kitchen/hill-country-kitchen-island-pendants-marble-wide.jpg", "hill-country-kitchen/hill-country-kitchen-wide-dining-island-windows.jpg",
      "hill-country-bath/hill-country-bath-his-vanity-valet-stand-antique-mirror.jpg"],
  };
  /* cut five's pick, with each chapter's opening picture at the head of
     it, marked; if the picture was one of the chapter's holds, another of
     the chapter's pictures that can hold takes its place */
  const pickOf = (HS) => () => {
    const out = pick5();
    for (const S of SECTIONS) {
      const src = "/case-studies/" + shuffle(HS[S.id].slice())[0], r = REEL.find((x) => x.p.src === src); if (!r) continue;
      const at = out.findIndex((x) => x.p.src === src), was = at >= 0 ? out.splice(at, 1)[0] : null;
      if (was && was.hold) {
        const j = out.findIndex((x) => !x.hold && x.can && secOf(x.k) === S.id);
        if (j >= 0) out[j] = { ...out[j], hold: true };
        else { const y = REEL.find((x) => x.can && secOf(x.k) === S.id && x.p.src !== src && !out.some((o) => o.p.src === x.p.src)); if (y) out.push({ ...y, hold: true }); }
      }
      out.unshift({ ...r, hold: false, open: true });
    }
    return out;
  };
  const pick7 = pickOf(HEROES7);
  /* cut ten (20 Oct, his "let's use another image to be the main one for
     digital"): the 90s revibe picture he sent opens digital every run */
  const pick10 = pickOf({ ...HEROES7, digital: ["nordstrom-personalization/nordstrom-personalization-system-design-beauty-queen-woman-floral-dress-autumn-leaves-boots-watches-bowling-balls-90s-revibe-editorial-lifestyle.jpg"] });
  /* cut six (17 Oct, his "blend some of the faux reel transitions into
     this"): cut five with Faux Reel's moves and the site's swipe in place
     of its hard cuts, the same pick and extras */
  { const u = CONCEPTS.find((x) => x.id === "uber5");
    CONCEPTS.push(Object.assign({}, u, { id: "uber6", name: "Uber reel, cut six", five: false, six: true,
      dk: "Cut five with Faux Reel's curtains and the site's swipe blended in: each chapter's word slides on, its first picture opens left to right, the names ride colour curtains, a push brings in the second, a pinch opens the clip and the final drum, and every chapter is wiped away to black." })); }
  /* cut seven, with its chapter words cut out of the black, and without them */
  { const u = CONCEPTS.find((x) => x.id === "uber6");
    CONCEPTS.push(Object.assign({}, u, { id: "uber7", name: "Uber reel, cut seven", six: false, seven: true, pick: pick7,
      dk: "Cut six opening on campaigns, each chapter on one of its finest pictures: the chapter's word cut out of the black in heavy capitals, the picture showing through its letters as they rise, then a zoom through a letter into the picture." }));
    CONCEPTS.push(Object.assign({}, u, { id: "uber7n", name: "Uber reel, cut seven, no words", six: false, seven: true, words: false, pick: pick7,
      dk: "Cut seven without the chapter words: each chapter's finest picture rises from the foot out of the black." })); }
  /* cut eight's extras: cut five's, with every print of the run's
     projects, so one can come over another, and the apps' recordings at
     their full size, each of them, for the screens: A.R.C.'s phone
     recordings at 880 wide, Sally's desktop ones at 1600. From and to
     bound where a run starts, as CLIPS' do */
  const SCREENS = [
    { k: "arc", src: "/lab/arc-sizzle/vid/home@880.mp4", w: 880, h: 1912 },
    { k: "arc", src: "/lab/arc-sizzle/vid/item@880.mp4", w: 880, h: 1912, from: 1.9, to: 2.5 },
    { k: "arc", src: "/lab/arc-sizzle/vid/reports@880.mp4", w: 880, h: 1912, from: 2.45, to: 2.9 },
    { k: "arc", src: "/lab/arc-sizzle/vid/scan@880.mp4", w: 880, h: 1912, from: 4.9, to: 5.6 },
    { k: "arc", src: "/lab/arc-sizzle/vid/cover@880.mp4", w: 880, h: 1912 },
    { k: "sally-os", src: "/lab/sally-sizzle/vid/email@1600.mp4", w: 1600, h: 1086, from: 1.55, to: 1.65 },
    { k: "sally-os", src: "/lab/sally-sizzle/vid/figma@1600.mp4", w: 1600, h: 1086, from: 2.9 },
  ];
  const extras8 = (L, frames) => {
    const keys = [...new Set(frames.map((f) => f.k))];
    const prints = shuffle(D.frags.filter((f) => f.kind === "pic" && f.alpha && keys.includes(f.k) && f.src && /pattern/i.test(f.src)));
    const scr = SCREENS.filter((x) => keys.includes(x.k)), pic = (f) => load(f.src).then((im) => im && { k: f.k, im, src: f.src });
    return Promise.all([extras5(L, frames).catch(() => null), Promise.all(prints.map(pic)), Promise.all(scr.map(loadClip))])
      .then(([x, ps, vs]) => ({ ...(x || {}), prints: ps.filter(Boolean), screens: scr.map((cl, j) => ({ cl, v: vs[j] })).filter((y) => y.v) }));
  };
  /* cut eight (17 Oct), his notes on cut seven answered */
  { const u = CONCEPTS.find((x) => x.id === "uber7");
    CONCEPTS.push(Object.assign({}, u, { id: "uber8", name: "Uber reel, cut eight", seven: false, eight: true, extras: extras8,
      dk: "Cut seven with each chapter's word repeated into a pattern, the pictures in it flipping, building out onto the opening picture's endless artboard; a harder press; a print over a print, then a large one; logos filling the field; denser drums; the apps playing whole." })); }
  /* cut eight with the chapter words in the site's own face (17 Oct: "can we try it avenir next demi or medium on those? not condensed - it kinda looks like nike/futura and doesnt fit the rest of the font styling across the site"), tracked in a little as the site's display type is */
  { const u = CONCEPTS.find((x) => x.id === "uber8");
    CONCEPTS.push(Object.assign({}, u, { id: "uber8d", name: "Uber reel, cut eight, Avenir Next Demi Bold words", koFace: "Avenir Next", koWeight: 600, koTrack: -0.02, dk: "Cut eight with the chapter words in Avenir Next Demi Bold." }));
    CONCEPTS.push(Object.assign({}, u, { id: "uber8m", name: "Uber reel, cut eight, Avenir Next Medium words", koFace: "Avenir Next", koWeight: 500, koTrack: -0.02, dk: "Cut eight with the chapter words in Avenir Next Medium." })); }
  /* cut nine's extras: cut eight's, with every study's board picture for the index's cards */
  const extras9 = (L, frames) => Promise.all([extras8(L, frames), Promise.all(D.studies.map((s) => { const u = s.lead && (s.lead.t768 || s.lead.src); return u ? load(u) : null; }))])
    .then(([x, th]) => ({ ...x, thumbs: new Map(D.studies.map((s, i) => [s.k, th[i]]).filter((y) => y[1])) }));
  /* cut nine (19 Oct): cut eight in Demi Bold with the index through it */
  { const u = CONCEPTS.find((x) => x.id === "uber8d");
    CONCEPTS.push(Object.assign({}, u, { id: "uber9", name: "Uber reel, cut nine, the index through it", eight: false, nine: true, extras: extras9,
      dk: "Cut eight with the index under it: each chapter's word rises out of the map on its first project's card, the swipe at each chapter's end brings the map forward and the camera travels its wires to the next chapter's first project, four cuts draw a wire from one project to the next over the pictures, and it ends on the whole index with the reel's route lit through it." })); }
  /* cut ten (20 Oct), his notes on uber9-1: the wires curved wherever they
     show, every chapter's way to the next out over the whole index and in
     depth, digital opening on the 90s revibe picture, Sally's logos on a
     warmer ground, A.R.C.'s once, reversed on black */
  { const u = CONCEPTS.find((x) => x.id === "uber9");
    CONCEPTS.push(Object.assign({}, u, { id: "uber10", name: "Uber reel, cut ten, the index in depth", ten: true, pick: pick10,
      dk: "Cut nine with the wires curved wherever they show and every chapter's way to the next out over the whole index in depth: the cards lift off the pages to their own heights, the wires hang between them, the map tilts away and turns, then settles flat on the next chapter's first project. Digital opens on the 90s revibe picture, Sally's logos fill a warmer ground and A.R.C.'s shows once, reversed out of black." })); }
  /* cut eleven (20 Oct), his notes on uber10-1: each way between chapters
     ends in its picture and the word comes out of it, the word's pattern
     changes pictures three ways instead of three white sweeps, the wires
     over the pictures draw on and draw off, the apps' screens open on a
     deep shade of the project's colour, and the end pushes straight down
     into the index and into black */
  { const u = CONCEPTS.find((x) => x.id === "uber10");
    CONCEPTS.push(Object.assign({}, u, { id: "uber11", name: "Uber reel, cut eleven, into the pictures", eleven: true,
      dk: "Cut ten with each way between chapters ending in its picture: the camera lands on the card and goes on down until the picture fills the field, and the chapter's word comes out of it. The word's pattern changes pictures three ways (a roll, a negative, a wipe), the wires over the pictures draw on and draw off, the apps' screens open on a deep shade of the project's colour, and it ends falling straight down into the index, into black." })); }
  /* cut twelve (25 Oct): his notes on cut eleven, nothing at rest */
  { const u = CONCEPTS.find((x) => x.id === "uber11");
    CONCEPTS.push(Object.assign({}, u, { id: "uber12", name: "Uber reel, cut twelve, free flow", twelve: true,
      dk: "Cut eleven with nothing stopping dead: what lands keeps a little of its motion until its cut (the press board gliding on under the prints' grid, the marks' rows running on, the grids growing out of their corner, the big print still growing as it is swiped), and each chapter break is one camera move on a spline, out over the index, down through the card into its picture and back out adrift, slowing at its apex and on the card but never still." })); }

  /* cut thirteen (11 Nov 2026), an open test of the film's editorial look:
     cut twelve's chapters and thread, the pages between them set again as
     a magazine's (cutThirteen). Its pick is cut ten's with every picture
     the pool holds of the interiors and the digital chapter, since a
     sheet takes six at a time; its extras, cut nine's with the Didone */
  const pick13 = () => {
    const out = pick10(), have = new Set(out.map((x) => x.p.src)), more = ["hill-country-kitchen", "hill-country-bath", "nordstrom-personalization", "nordstrom-framework", "loved-by-nordstrom"];
    for (const x of REEL) if (more.includes(x.k) && !have.has(x.p.src)) out.push({ ...x, hold: false });
    return out;
  };
  const extras13 = (L, frames) => Promise.all([extras9(L, frames), document.fonts && document.fonts.load ? Promise.all([document.fonts.load("400 100px 'Bodoni Moda'"), document.fonts.load("500 100px 'Avenir Next'")]).catch(() => null) : null]).then(([x]) => x);
  { const u = CONCEPTS.find((x) => x.id === "uber12");
    CONCEPTS.push(Object.assign({}, u, { id: "uber13", name: "Uber reel, cut thirteen, the issue", thirteen: true, per: 60, pick: pick13, extras: extras13,
      dk: "Cut twelve's chapters and its way over the index, with the pages between set as a magazine's: it opens on its own contents, each chapter on its count as a numeral most of the page tall beside its opening picture, then plates with their captions on the page's margin, a sheet of six with a wire between two, the line's projects as a run of names with pictures in the line, a proof with its corner marks, the apps' marks in a row. Black, white type and the pictures; the statement's ground kept clear." })); }

  /* cut fourteen (15 Nov 2026), his "maybe one styled around our new
     bento design? ... the pacing and everything is nice and fast just
     some subtle tie-ins": cut twelve, every beat where it was, in the
     bento's materials (the Rams tone): the charcoal for the black, the
     cards' corners, the map's cards as tiles with chips, Worked With's
     ripple behind the marks and out of each landing, and the Work
     card's dot screen on the press */
  { const u = CONCEPTS.find((x) => x.id === "uber12");
    CONCEPTS.push(Object.assign({}, u, { id: "uber14", name: "Uber reel, cut fourteen, bento", bento: true,
      dk: "Cut twelve with every beat where it was, set in the bento's materials: the dark cards' warm charcoal where it was black, the artboard's copies, the drum's frames and the big print with the card's corner, the map's cards as tiles with their pills as chips, the marks on Worked With's ripple and a ripple out of each chapter's card as the way lands, and the press coming in through the Work card's dot screen." })); }

  /* cut fifteen (16 Nov 2026), his "this is good - could we push maybe a
     little more? i wonder if there's a solid color transition and a few
     more of the dots and circle elements - i dont think we need to
     overcorrect": cut fourteen, the same score, with a solid band over
     each chapter break (the Years card, the Range card, the Years card
     again), Range's knobs on the map's chips, pills, head and pins, and
     the pushes through the dot screen */
  { const u = CONCEPTS.find((x) => x.id === "uber14");
    CONCEPTS.push(Object.assign({}, u, { id: "uber15", name: "Uber reel, cut fifteen, bento pushed", bento2: true,
      dk: "Cut fourteen with every beat where it was, pushed a little: each chapter break goes under a band of one of the bento's solid colours with its dots (the Years card's columns on brick, the Range card's knobs and rows on its paper, the Years card again on burnt orange), the map's chips and lit pills, its moving head and the wires' pins over the pictures take Range's knobs, and the pushes into a new picture come through the dot screen." })); }

  /* cut fifteen b (16 Nov 2026), his notes on uber15-1: "maybe on screens
     like this it fills in with dots then one dot zooms large and it
     transitions to the next section - so it feels like something happens
     vs just a quick static screen. actually the solid color could
     transtion in THEN the dots quickly build in" and "the dots are so
     small it's hard to tell - maybe we make them a little larger?" */
  { const u = CONCEPTS.find((x) => x.id === "uber15");
    CONCEPTS.push(Object.assign({}, u, { id: "uber15b", name: "Uber reel, cut fifteen b, the bands zoom open", zoom15: true,
      dk: "Cut fifteen with every beat where it was: at each chapter break the colour wipes in first, its dots build quickly after, then the next chapter's dot swells and zooms open to the edges with the index inside it; and the dot screen is bigger (14px)." })); }

  /* ── the index, as a network (19 Oct, after the Off-Discipline thesis
     film he sent: "this is actually really cool concept - it's an
     animated visual representation of the index/toc ... i am wondering
     if this is the thread that could connect the sizzle across
     everything?"). The statement says the index is cross-referenced by
     discipline, capability, figure and tool; this draws those
     cross-references as a map: a card per study (its picture at the
     field's shape, its name, its lines, its capabilities and tools) and
     a wire wherever two studies share one. The camera travels the map a
     capability at a time: the wire draws ahead of it with the shared
     capability's name on it, the next card's wires light out of it, and
     the card opens into the field, where the sizzle's moments play (two
     stops cut through a few more of their project's pictures). The
     interiors share nothing with the rest, so they are reached over the
     whole map; the run ends on the whole index with the route lit
     through it, and the site's swipe takes it to black. One canvas,
     drawn each frame from the grid, so the type stays sharp at any zoom. */
  /* a value's spelling folded: "Adobe Photoshop" is Photoshop, "Design System" is Design Systems */
  const foldV = (v) => String(v || "").replace(/^Adobe\s+/i, "").replace(/\bSystem$/i, "Systems").trim();
  /* the network: a node per study, an edge per pair sharing a value, laid
     out by a force model with no randomness, so every run draws the same
     map (a golden-angle spiral, then springs along the edges, every card
     pushing every other away, a pull to the middle), then pushed apart
     until no two cards overlap; a cluster that shares nothing with the
     rest (the interiors) is then set beside the largest, on whichever
     side keeps the whole map nearest the shape it is shown in (aspect) */
  const netOf = (CW, CH, aspect) => {
    const S = D.studies, idx = new Map(S.map((s, i) => [s.k, i])), show = new Map(), has = new Map();
    for (const f of D.frags) if (f.kind === "tool" && idx.has(f.k) && f.value) {
      const v = foldV(f.value), key = v.toLowerCase(); if (!show.has(key)) show.set(key, v);
      if (!has.has(key)) has.set(key, new Set()); has.get(key).add(f.k);
    }
    const pair = new Map();
    for (const [key, ks] of has) { const a = [...ks]; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) { const p = [a[i], a[j]].sort().join("|"); if (!pair.has(p)) pair.set(p, []); pair.get(p).push(show.get(key)); } }
    const edges = [...pair].map(([p, vals]) => { const [a, b] = p.split("|"); return { a: idx.get(a), b: idx.get(b), vals }; });
    const N = S.length, P = S.map((_, i) => { const t = i * 2.39996323, r = 260 * Math.sqrt(i + 0.5); return { x: Math.cos(t) * r, y: Math.sin(t) * r, fx: 0, fy: 0 }; });
    for (let it = 0; it < 900; it++) {
      const cool = 1 - it / 900;
      for (const p of P) { p.fx = -p.x * 0.012; p.fy = -p.y * 0.012; }
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        let dx = P[j].x - P[i].x, dy = P[j].y - P[i].y; const d2 = Math.max(dx * dx + dy * dy, 400), d = Math.sqrt(d2), f = 2.6e6 / d2; dx /= d; dy /= d;
        P[i].fx -= dx * f; P[i].fy -= dy * f; P[j].fx += dx * f; P[j].fy += dy * f;
      }
      for (const e of edges) {
        const A = P[e.a], B = P[e.b]; let dx = B.x - A.x, dy = B.y - A.y; const d = Math.max(1, Math.hypot(dx, dy)), f = (d - 760) * 0.03 * Math.min(3, e.vals.length); dx /= d; dy /= d;
        A.fx += dx * f; A.fy += dy * f; B.fx -= dx * f; B.fy -= dy * f;
      }
      for (const p of P) { const m = Math.hypot(p.fx, p.fy), cap = 80 * cool + 3, k = m > cap ? cap / m : 1; p.x += p.fx * k; p.y += p.fy * k; }
    }
    const mx = CW * 1.35, my = CH * 1.25;
    for (let it = 0; it < 200; it++) {
      let moved = false;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = P[j].x - P[i].x, dy = P[j].y - P[i].y, ox = mx - Math.abs(dx), oy = my - Math.abs(dy);
        if (ox > 0 && oy > 0) { moved = true; if (ox / mx < oy / my) { const s = ((dx >= 0 ? 1 : -1) * ox) / 2; P[i].x -= s; P[j].x += s; } else { const s = ((dy >= 0 ? 1 : -1) * oy) / 2; P[i].y -= s; P[j].y += s; } }
      }
      if (!moved) break;
    }
    const link = S.map((_, i) => i), root = (i) => (link[i] === i ? i : (link[i] = root(link[i])));
    for (const e of edges) link[root(e.a)] = root(e.b);
    const groups = new Map(); S.forEach((_, i) => { const r = root(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); });
    const gs = [...groups.values()].sort((a, b) => b.length - a.length);
    const bounds = (ix) => ({ x0: Math.min(...ix.map((i) => P[i].x)) - CW / 2, x1: Math.max(...ix.map((i) => P[i].x)) + CW / 2, y0: Math.min(...ix.map((i) => P[i].y)) - CH / 2, y1: Math.max(...ix.map((i) => P[i].y)) + CH / 2 });
    let placed = gs[0].slice();
    for (const g of gs.slice(1)) {
      const B = bounds(placed), b = bounds(g);
      const side = { dx: B.x1 + CW * 0.9 - b.x0, dy: (B.y0 + B.y1) / 2 - (b.y0 + b.y1) / 2 }, over = { dx: (B.x0 + B.x1) / 2 - (b.x0 + b.x1) / 2, dy: B.y0 - CH * 0.6 - b.y1 };
      const off = (m) => { const w = Math.max(B.x1, b.x1 + m.dx) - Math.min(B.x0, b.x0 + m.dx), h = Math.max(B.y1, b.y1 + m.dy) - Math.min(B.y0, b.y0 + m.dy); return Math.abs(Math.log(w / h / (aspect || 1))); };
      const m = off(side) <= off(over) ? side : over;
      g.forEach((i) => { P[i].x += m.dx; P[i].y += m.dy; }); placed = placed.concat(g);
    }
    return { nodes: S.map((s, i) => ({ i, k: s.k, s, cx: P[i].x, cy: P[i].y, x: P[i].x - CW / 2, y: P[i].y - CH / 2 })), edges };
  };
  /* the route: each stop is reached along a value it shares with the one
     before (via), and opens on its hero; two cut through more of their
     pictures. The kitchen is reached over the whole map (jump) */
  const TOUR = [
    { k: "ivy-park", src: "ivy-park/ivy-park-roller-skate-cover.jpg", hold: 6 },
    { k: "loved-by-nordstrom", via: "Campaign Design", src: "hp/rhs-loved-by-nordstrom-ipad.jpg" },
    { k: "sally-os", via: "Design Systems", src: "sally-os/heroes-2/sally-os-asset-hub-hero.jpg",
      more: ["sally-os/heroes-2/sally-os-brand-brain-hero.jpg", "sally-os/heroes-2/sally-os-utilities-marketplace-hero.jpg", "sally-os/heroes-2/sally-os-asset-hub-platform-hero.jpg"] },
    { k: "arc", via: "Claude Code", src: "hp/rhs-arc-app-project-select-phone.jpg" },
    { k: "capitan-boot-co", via: "Brand Identity", src: "capitan-boot-co/capitan-boot-co-western-original-desert-landscape-cattle-skull-logo-prickly-pear-cactus-agave-plants-arid-mountains-branding-campaign.jpg" },
    { k: "robert-rodriguez", via: "Photoshop", src: "robert-rodriguez/neiman-marcus-robert-rodriguez-woman-model-pink-blazer-cream-polka-dot-dress-orange-red-backdrop-editorial-campaign.jpg",
      more: ["robert-rodriguez/neiman-marcus-robert-rodriguez-woman-yellow-blazer-white-pants-coral-heels-curly-hair-pink-orange-gradient-studio-editorial-portrait.jpg", "hp/rhs-robert-rodriguez-storefront-window.jpg"] },
    { k: "nordstrom-personalization", via: "Art Direction", src: "nordstrom-personalization/nordstrom-personalization-homepage-laptop-mockup-hero.jpg" },
    { k: "hill-country-kitchen", jump: true, src: "hill-country-kitchen/hill-country-kitchen-island-pendants-marble-wide.jpg" },
    { k: "chalet", via: "SketchUp", hold: 6 },
  ].map((x) => Object.assign({}, x, { src: x.src ? "/case-studies/" + x.src : (heroOf(x.k) || {}).src, more: (x.more || []).map((u) => "/case-studies/" + u) }));
  CONCEPTS.push({
    id: "index", name: "The index, as a network",
    dk: "The site's cross-references as a map: a card per project, a wire wherever two share a capability or a tool. The camera travels it a capability at a time, opening each stop into the field, and ends on the whole index with the route lit through it.",
    pick: () => TOUR.filter((t) => t.src).map((t) => ({ k: t.k, p: { src: t.src } })),
    /* every card's picture (the study's board thumbnail), and the stops' further pictures */
    extras: () => {
      const tsrc = D.studies.map((s) => (s.lead && (s.lead.t768 || s.lead.src)) || null), more = [...new Set(TOUR.flatMap((t) => t.more))];
      return Promise.all([Promise.all(tsrc.map((u) => (u ? load(u) : null))), Promise.all(more.map(load))]).then(([th, mo]) => ({
        thumbs: new Map(D.studies.map((s, i) => [s.k, th[i]]).filter((x) => x[1])),
        more: new Map(more.map((u, i) => [u, mo[i]]).filter((x) => x[1])),
      }));
    },
    async run(c) {
      const { box, W, H } = c, S = 125, DPR = window.devicePixelRatio || 1;
      const SANS = "'Avenir Next', 'Helvetica Neue', Arial, sans-serif";
      const bz = (x1, y1, x2, y2) => (x) => {
        let t = x;
        for (let i = 0; i < 8; i++) { const u = 1 - t, f = 3 * x1 * t * u * u + 3 * x2 * t * t * u + t * t * t - x, d = 3 * x1 * u * u + 6 * (x2 - x1) * t * u + 3 * (1 - x2) * t * t; if (Math.abs(d) < 1e-6) break; t = Math.min(1, Math.max(0, t - f / d)); }
        const u = 1 - t; return 3 * y1 * t * u * u + 3 * y2 * t * t * u + t * t * t;
      };
      const IO = bz(0.65, 0, 0.35, 1), DIVE = bz(0.6, 0, 0.3, 1), OUT = bz(0.2, 0.7, 0.2, 1), SWIPE = bz(0.45, 0, 0.2, 1), LIN = (t) => t;
      const cl = (v) => Math.max(0, Math.min(1, v));

      /* ── the cards: the picture at the field's shape (so a card opened
         is the field), then the name, the lines, and the capabilities and
         tools as pills, the ones the route's wires carry first ── */
      /* on a narrow field (a phone's) the cards are tall, so their words are set larger (TS) to read at the same size */
      const CW = 300, TH = (CW * H) / W, TS = Math.max(1, Math.min(1.8, (0.95 * H) / W)), CH = TH + 104 * TS, PAD = 14 * TS;
      /* the share of the field above the statement, where the map is framed whole */
      const REG = 0.7;
      const { nodes: NS, edges: ES } = netOf(CW, CH, W / (H * REG));
      const byK = new Map(NS.map((n) => [n.k, n]));
      const X = c.extras || {}, thumbs = X.thumbs || new Map(), more = X.more || new Map();
      const hero = new Map(c.frames.map((f, i) => [f.k, c.ims[i]]));
      const stops = TOUR.filter((t) => byK.has(t.k) && hero.has(t.k));
      if (stops.length < 3) return;
      const PW = 420, PH = Math.round((PW * TH) / CW);
      const cropOf = (im, w, h) => { const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, r = Math.min(iw / w, ih / h); return [(iw - w * r) / 2, (ih - h * r) / 2, w * r, h * r]; };
      const shot = (im) => { const cv = document.createElement("canvas"); cv.width = PW; cv.height = PH; const x = cv.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(im, ...cropOf(im, PW, PH), 0, 0, PW, PH); return { im, cr: cropOf(im, CW, TH), sm: cv }; };
      const mg = document.createElement("canvas").getContext("2d");
      const TF = (px) => "600 " + px.toFixed(2) + "px " + SANS, MF = "500 " + (11 * TS).toFixed(2) + "px " + SANS, PF = "600 " + (8.5 * TS).toFixed(2) + "px " + SANS, PLS = (0.72 * TS).toFixed(2) + "px";
      for (const n of NS) {
        const s = n.s, si = stops.findIndex((t) => t.k === n.k), st = stops[si];
        n.fill = /^#[0-9a-f]{6}$/i.test(s.fill || "") ? s.fill : cardOf(n.k); n.ink = s.ink || (lum(n.fill) > 0.5 ? "#000" : "#fff");
        n.shots = st ? [hero.get(n.k), ...st.more.map((u) => more.get(u)).filter(Boolean)].map(shot) : thumbs.has(n.k) ? [shot(thumbs.get(n.k))] : [];
        n.cuts = [];
        mg.font = TF(100); const tw = mg.measureText(s.t).width || 1;
        n.title = s.t; n.tsz = Math.min(20 * TS, ((CW - 2 * PAD) * 100) / tw); n.tw = (tw * n.tsz) / 100;
        n.meta = D.lines.filter((l) => l.studies.includes(n.k)).map((l) => l.name).join("  ·  "); mg.font = MF; n.mw = mg.measureText(n.meta).width;
        const own = D.frags.filter((f) => f.kind === "tool" && f.k === n.k).sort((a, b) => (a.label === "Service" ? 0 : 1) - (b.label === "Service" ? 0 : 1)).map((f) => foldV(f.value));
        const vals = [], add = (v) => { v = foldV(v); if (v && own.some((x) => x.toLowerCase() === v.toLowerCase()) && !vals.some((x) => x.toLowerCase() === v.toLowerCase())) vals.push(v); };
        if (st) { if (st.via) add(st.via); const nx = stops[si + 1]; if (nx && nx.via && !nx.jump) add(nx.via); }
        own.forEach(add);
        mg.font = PF; mg.letterSpacing = PLS; n.pills = []; let px = PAD, row = 0;
        for (const v of vals) {
          const t = v.toUpperCase(), w = mg.measureText(t).width + 12 * TS; if (w > CW - 2 * PAD) continue;
          if (px + w > CW - PAD) { row++; px = PAD; } if (row > 1) break;
          n.pills.push({ v, t, x: px, y: TH + (56 + row * 19) * TS, w, on: Infinity }); px += w + 4 * TS;
        }
        mg.letterSpacing = "0px";
      }

      /* ── the wires: a cubic out of the side of one card that faces the
         other, into the facing side of the other, as a node graph draws
         them; cards stacked more than side by side wire top to bottom ── */
      const port = (a, b) => {
        const dx = b.cx - a.cx, dy = b.cy - a.cy, d = Math.hypot(dx, dy) || 1;
        if (Math.abs(dx) >= Math.abs(dy) * 0.75) {
          const sx = dx >= 0 ? 1 : -1, x0 = a.cx + (sx * CW) / 2, x3 = b.cx - (sx * CW) / 2, y0 = a.cy + (dy / d) * CH * 0.3, y3 = b.cy - (dy / d) * CH * 0.3, k = Math.max(50, Math.abs(x3 - x0) * 0.5);
          return [x0, y0, x0 + sx * k, y0, x3 - sx * k, y3, x3, y3];
        }
        const sy = dy >= 0 ? 1 : -1, y0 = a.cy + (sy * CH) / 2, y3 = b.cy - (sy * CH) / 2, x0 = a.cx + (dx / d) * CW * 0.3, x3 = b.cx - (dx / d) * CW * 0.3, k = Math.max(50, Math.abs(y3 - y0) * 0.5);
        return [x0, y0, x0, y0 + sy * k, x3, y3 - sy * k, x3, y3];
      };
      const rev = (P) => [P[6], P[7], P[4], P[5], P[2], P[3], P[0], P[1]];
      for (const e of ES) { e.A = NS[e.a]; e.B = NS[e.b]; e.P = port(e.A, e.B); e.len = Math.hypot(e.B.cx - e.A.cx, e.B.cy - e.A.cy); e.t0 = Infinity; }
      const edgeOf = (m, n) => ES.find((e) => (e.A === m && e.B === n) || (e.A === n && e.B === m));
      const from = (e, n) => (e.A === n ? e.P : rev(e.P));
      /* the first t of a cubic, and its point at t */
      const cut = (P, t) => {
        const ax = P[0] + (P[2] - P[0]) * t, ay = P[1] + (P[3] - P[1]) * t, bx = P[2] + (P[4] - P[2]) * t, by = P[3] + (P[5] - P[3]) * t, cx = P[4] + (P[6] - P[4]) * t, cy = P[5] + (P[7] - P[5]) * t;
        const dx = ax + (bx - ax) * t, dy = ay + (by - ay) * t, ex = bx + (cx - bx) * t, ey = by + (cy - by) * t;
        return [P[0], P[1], ax, ay, dx, dy, dx + (ex - dx) * t, dy + (ey - dy) * t];
      };
      const at = (P, t) => { const u = 1 - t; return [u * u * u * P[0] + 3 * u * u * t * P[2] + 3 * u * t * t * P[4] + t * t * t * P[6], u * u * u * P[1] + 3 * u * u * t * P[3] + 3 * u * t * t * P[5] + t * t * t * P[7]]; };

      /* ── the camera: a view is a centre and the width of map it shows
         across the field; between two views it flies the smooth zoom and
         pan path (van Wijk and Nuij's, as d3's interpolateZoom), out as
         far as the distance needs and back in ── */
      const fly = (p0, p1, rho) => {
        const r2 = rho * rho, r4 = r2 * r2, [ux0, uy0, w0] = p0, [ux1, uy1, w1] = p1, dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy;
        const cosh = (x) => (Math.exp(x) + Math.exp(-x)) / 2, sinh = (x) => (Math.exp(x) - Math.exp(-x)) / 2, tanh = (x) => { const e = Math.exp(2 * x); return (e - 1) / (e + 1); };
        if (d2 < 1e-6) { const L = Math.log(w1 / w0) / rho; return (t) => [ux0 + t * dx, uy0 + t * dy, w0 * Math.exp(rho * t * L)]; }
        const d1 = Math.sqrt(d2), b0 = (w1 * w1 - w0 * w0 + r4 * d2) / (2 * w0 * r2 * d1), b1 = (w1 * w1 - w0 * w0 - r4 * d2) / (2 * w1 * r2 * d1);
        const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), L = (r1 - r0) / rho, ch = cosh(r0);
        return (t) => { const s = t * L, u = (w0 / (r2 * d1)) * (ch * tanh(rho * s + r0) - sinh(r0)); return [ux0 + u * dx, uy0 + u * dy, (w0 * ch) / cosh(rho * s + r0)]; };
      };
      const still = (v, k) => (t) => [v[0], v[1], v[2] / (1 + k * t)];      /* a hold, creeping in by k */
      /* reading a card: it fills half the field's height, or 62% of its width on a narrow (a phone's) field,
         a tenth of the field above the middle, clear of the statement */
      const ZR = Math.min((0.5 * H) / CH, (0.62 * W) / CW);
      const near = (n, w) => [n.cx, n.cy + (0.1 * w * H) / W, w];
      const readV = (n) => near(n, W / ZR);
      const backV = (n) => near(n, (W / ZR) * 1.25);
      const openV = (n) => [n.cx, n.y + TH / 2, CW];
      /* the whole map, in the part of the field above the statement */
      const fitV = (ns) => {
        const x0 = Math.min(...ns.map((n) => n.x)), x1 = Math.max(...ns.map((n) => n.x + CW)), y0 = Math.min(...ns.map((n) => n.y)), y1 = Math.max(...ns.map((n) => n.y + CH));
        const w = Math.max(x1 - x0, ((y1 - y0) * W) / (H * REG)) * 1.08;
        return [(x0 + x1) / 2, (y0 + y1) / 2 + ((0.5 - REG / 2) * w * H) / W, w];
      };
      const ALLV = fitV(NS);

      /* ── the score, in sixteenths of the uber's 120 to the minute: the
         camera's moves (SEG), the named moments (EV), the cards' and
         wires' arrivals, the route's wires (ROUTE) and the lit wires
         (FLASH) ── */
      const SEG = [], EV = [], ROUTE = [], FLASH = [];
      const seg = (q0, q1, f, e) => SEG.push({ q0, q1, f, e: e || LIN });
      for (const n of NS) n.born = Infinity;
      const ang = (n, m) => Math.atan2(m.cy - n.cy, m.cx - n.cx);
      /* a wire between two cards already on the map draws out of the later one */
      const knit = () => {
        for (const e of ES) if (e.t0 === Infinity && e.A.born < Infinity && e.B.born < Infinity) { const late = e.A.born >= e.B.born ? e.A : e.B; e.t0 = late.born + 0.25; e.src = late; e.dur = 1 + Math.min(1, e.len / 2400); }
      };
      /* a card's wires draw out of it, round it in turn, and each card they reach comes up as they arrive */
      const reveal = (n, q) => {
        if (n.born === Infinity) n.born = q;
        ES.filter((e) => (e.A === n || e.B === n) && e.t0 === Infinity).sort((a, b) => ang(n, a.A === n ? a.B : a.A) - ang(n, b.A === n ? b.B : b.A)).forEach((e, j) => {
          const m = e.A === n ? e.B : e.A; e.t0 = Math.max(q, n.born) + j * 0.06; e.src = n; e.dur = 1.1 + Math.min(1, e.len / 2400);
          if (m.born === Infinity) m.born = e.t0 + e.dur * 0.85;
        });
        knit();
      };
      const flash = (n, q) => FLASH.push({ n, q, es: ES.filter((e) => e.A === n || e.B === n).sort((a, b) => ang(n, a.A === n ? a.B : a.A) - ang(n, b.A === n ? b.B : b.A)) });
      const T = stops.map((st) => ({ st, n: byK.get(st.k) }));
      let q = 0, lastV = null;
      T.forEach(({ st, n }, i) => {
        if (i === 0) {
          /* the opening: the card on the black, its wires going out as the camera draws back to see where, and in */
          const v = readV(n), b = near(n, (W / ZR) * 2.4);
          n.born = 0; EV.push({ q: 0, f: () => c.label(n.s.t) });
          seg(0, 1.25, (t) => [v[0], v[1], v[2] * (1.08 - 0.08 * t)], OUT);
          reveal(n, 1); flash(n, 1);
          seg(1.25, 4, fly(v, b, 1.4), IO);
          seg(4, 6.5, fly(b, openV(n), 1.4), DIVE);
          q = 6.5;
        } else {
          const p = T[i - 1].n;
          if (st.jump) {
            /* no wire reaches it: out to the whole map, where its island comes up, and in */
            seg(q, q + 6, fly(lastV, ALLV, 1.4), IO); EV.push({ q: q + 5, f: () => { c.mark("map"); c.label(); } });
            n.born = q + 5; reveal(n, q + 5.5);
            const hv = [ALLV[0], ALLV[1], ALLV[2] / 1.02];
            seg(q + 6, q + 9, still(ALLV, 0.02), LIN);
            seg(q + 9, q + 15, fly(hv, backV(n), 1.4), IO);
            q += 15;
          } else {
            /* along the wire they share: it draws ahead of the camera, its value on it */
            const e = edgeOf(p, n);
            seg(q, q + 6, fly(lastV, backV(n), 1.4), IO);
            if (e) {
              const r = { e, P: from(e, p), p, n, v: st.via, q0: q + 0.75, q1: q + 5.25 }; ROUTE.push(r);
              const lit = (m, t) => m.pills.forEach((pl) => { if (st.via && pl.v.toLowerCase() === foldV(st.via).toLowerCase()) pl.on = Math.min(pl.on, t); });
              lit(p, r.q0); lit(n, r.q1);
            }
            n.born = Math.min(n.born, q + 3);
            q += 6;
          }
          /* the arrival: its wires light out of it as the camera settles, then it opens */
          EV.push({ q, f: () => c.label(n.s.t) });
          reveal(n, q); flash(n, q);
          seg(q, q + 1.5, fly(backV(n), readV(n), 1.4), OUT);
          seg(q + 1.5, q + 3.5, fly(readV(n), openV(n), 1.4), DIVE);
          q += 3.5;
        }
        /* the hold, creeping in; a stop with more pictures cuts through them, the last held */
        EV.push({ q, f: () => c.mark(n.k) });
        let h = n.shots.length > 1 ? 2 : st.hold || 4;
        for (let j = 1; j < n.shots.length; j++) { n.cuts.push(q + h); h += j === n.shots.length - 1 ? 3 : 1.5; }
        const ov = openV(n); seg(q, q + h, still(ov, 0.045), (t) => 1 - (1 - t) * (1 - t));
        lastV = [ov[0], ov[1], ov[2] / 1.045]; q += h;
      });
      /* the end: out to the whole index, the rest of it coming up round the route; a hold; the swipe */
      const lastN = T[T.length - 1].n, far = Math.max(1, ...NS.map((m) => Math.hypot(m.cx - lastN.cx, m.cy - lastN.cy)));
      seg(q, q + 8, fly(lastV, ALLV, 1.4), IO);
      NS.forEach((m) => { if (m.born === Infinity) m.born = q + 1.5 + (4 * Math.hypot(m.cx - lastN.cx, m.cy - lastN.cy)) / far; });
      knit();
      EV.push({ q: q + 8, f: () => { c.mark("index"); c.label(); } });
      seg(q + 8, q + 18, still(ALLV, 0.03), LIN);
      const SW = q + 18, END = q + 21;
      EV.push({ q: SW, f: () => c.mark("black") });
      for (const e of ES) e.S = e.t0 < Infinity ? from(e, e.src) : e.P;
      const LF = "600 10px " + SANS, LLS = "0.85px";
      mg.font = LF; mg.letterSpacing = LLS; for (const r of ROUTE) { r.T = (r.v || "").toUpperCase(); r.lw = mg.measureText(r.T).width; r.mid = at(r.P, 0.5); } mg.letterSpacing = "0px";

      const cam = (q) => { let s = SEG[0]; for (const x of SEG) { if (q >= x.q0) s = x; else break; } return s.f(s.e(cl((q - s.q0) / (s.q1 - s.q0)))); };

      /* ── a frame ── */
      const cv = el("canvas"); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%"; box.appendChild(cv);
      const g = cv.getContext("2d"); g.imageSmoothingQuality = "high";
      const wire = (P) => { g.beginPath(); g.moveTo(P[0], P[1]); g.bezierCurveTo(P[2], P[3], P[4], P[5], P[6], P[7]); g.stroke(); };
      const card = (n, q, z, vx0, vy0, vx1, vy1) => {
        const a = cl((q - n.born) / 0.75); if (a <= 0) return;
        if (n.x > vx1 || n.x + CW < vx0 || n.y > vy1 || n.y + CH < vy0) return;
        const e = OUT(a), sc = 0.94 + 0.06 * e;
        g.save(); g.globalAlpha = e;
        if (sc < 1) { g.translate(n.cx, n.cy); g.scale(sc, sc); g.translate(-n.cx, -n.cy); }
        g.beginPath(); g.roundRect(n.x, n.y, CW, CH, 1); g.fillStyle = n.fill; g.fill();
        let j = 0; while (j < n.cuts.length && q >= n.cuts[j]) j++;
        const sh = n.shots[Math.min(j, n.shots.length - 1)];
        if (sh) { g.save(); g.clip(); if (CW * z * DPR > PW * 1.15) g.drawImage(sh.im, ...sh.cr, n.x, n.y, CW, TH); else g.drawImage(sh.sm, n.x, n.y, CW, TH); g.restore(); }
        /* the words once they would read, grey bars before, as a far page's lines */
        const fine = (px) => px * z * DPR >= 6, ty = n.y + TH + 30 * TS, my = n.y + TH + 46 * TS;
        g.fillStyle = n.ink;
        if (fine(n.tsz)) { g.font = TF(n.tsz); g.fillText(n.title, n.x + PAD, ty); } else { g.globalAlpha = e * 0.5; g.fillRect(n.x + PAD, ty - n.tsz * 0.66, n.tw, n.tsz * 0.66); g.globalAlpha = e; }
        g.globalAlpha = e * 0.62;
        if (fine(11 * TS)) { g.font = MF; g.fillText(n.meta, n.x + PAD, my); } else g.fillRect(n.x + PAD, my - 7 * TS, n.mw, 7 * TS);
        g.globalAlpha = e;
        for (const p of n.pills) {
          const on = q >= p.on, x = n.x + p.x, y = n.y + p.y;
          g.beginPath(); g.roundRect(x, y, p.w, 15 * TS, 7.5 * TS);
          if (on) { g.fillStyle = n.ink; g.fill(); } else { g.globalAlpha = e * 0.45; g.strokeStyle = n.ink; g.lineWidth = 0.8; g.stroke(); g.globalAlpha = e; }
          if (fine(8.5 * TS)) { g.font = PF; g.letterSpacing = PLS; g.fillStyle = on ? n.fill : n.ink; g.fillText(p.t, x + 6 * TS, y + 10.6 * TS); g.letterSpacing = "0px"; }
        }
        g.restore();
      };
      const draw = (q) => {
        const [ux, uy, w] = cam(q), z = W / w, vh = (w * H) / W, vx0 = ux - w / 2, vx1 = ux + w / 2, vy0 = uy - vh / 2, vy1 = uy + vh / 2;
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = "#000"; g.fillRect(0, 0, cv.width, cv.height);
        g.setTransform(DPR * z, 0, 0, DPR * z, DPR * (W / 2 - ux * z), DPR * (H / 2 - uy * z));
        g.strokeStyle = "#fff"; g.lineCap = "round";
        /* the map's wires, hairlines */
        g.lineWidth = 1 / z; g.globalAlpha = 0.26;
        for (const e of ES) { if (q < e.t0) continue; const t = cl((q - e.t0) / e.dur); wire(t < 1 ? cut(e.S, OUT(t)) : e.S); }
        /* a card's wires lit on arrival, out of it, then fading back */
        g.lineWidth = 1.6 / z;
        for (const F of FLASH) {
          const dq = q - F.q; if (dq < 0 || dq > 4.5) continue;
          F.es.forEach((e, j) => { const t = cl((dq - j * 0.04) / 1.25), fade = 1 - cl((dq - 1.4 - j * 0.04) / 2.2); if (t <= 0 || fade <= 0) return; g.globalAlpha = 0.85 * fade; wire(cut(from(e, F.n), OUT(t))); });
        }
        /* the route, drawn ahead of the camera, and kept */
        for (const r of ROUTE) {
          if (q < r.q0) continue; const t = IO(cl((q - r.q0) / (r.q1 - r.q0)));
          g.globalAlpha = q < r.q1 + 3 ? 1 : 0.7; g.lineWidth = (q < r.q1 + 3 ? 2.2 : 1.6) / z; wire(t < 1 ? cut(r.P, t) : r.P);
          if (t < 1) { const [hx, hy] = at(r.P, t); g.globalAlpha = 1; g.beginPath(); g.arc(hx, hy, 3.4 / z, 0, Math.PI * 2); g.fillStyle = "#fff"; g.fill(); }
        }
        g.globalAlpha = 1;
        for (const n of NS) card(n, q, z, vx0, vy0, vx1, vy1);
        /* the route's values, on their wires at the field's own size; gone when the camera is inside a picture */
        g.setTransform(DPR, 0, 0, DPR, 0, 0);
        const see = cl((w - CW * 1.35) / (CW * 0.6)), put = [];
        /* the newest first; one running into a newer one fades by how far it does */
        if (see > 0) for (const r of ROUTE.slice().reverse()) {
          const p = cl((q - (r.q0 + (r.q1 - r.q0) * 0.45)) / 0.75); if (p <= 0 || !r.T) continue;
          const sx = (r.mid[0] - ux) * z + W / 2, sy = (r.mid[1] - uy) * z + H / 2, a = OUT(p), bw = r.lw + 18, bh = 21;
          if (sx < -bw || sx > W + bw || sy < -bh || sy > H + bh) continue;
          let hit = 0;
          for (const o of put) { const ox = bw / 2 + o.w / 2 + 6 - Math.abs(sx - o.x), oy = bh + 6 - Math.abs(sy - o.y); if (ox > 0 && oy > 0) hit = Math.max(hit, Math.min(1, ox / 24, oy / 12)); }
          if (hit >= 1) continue; put.push({ x: sx, y: sy, w: bw });
          g.save(); g.globalAlpha = a * see * (1 - hit); g.translate(sx, sy); const s = 0.8 + 0.2 * a; g.scale(s, s);
          g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = "#000"; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 1; g.stroke();
          g.font = LF; g.letterSpacing = LLS; g.fillStyle = "#fff"; g.textAlign = "left"; g.fillText(r.T, -r.lw / 2 + 0.4, 3.6); g.letterSpacing = "0px";
          g.restore();
        }
        /* the site's swipe: black over it, left to right */
        if (q > SW) { g.globalAlpha = 1; g.fillStyle = "#000"; g.fillRect(0, 0, W * SWIPE(cl((q - SW) / 2)), H); }
      };

      EV.sort((a, b) => a.q - b.q);
      const t0 = performance.now(); let ev = 0;
      await new Promise((res, rej) => {
        const step = () => {
          if (!c.alive()) { rej(STOP); return; }
          const q = (performance.now() - t0) / S;
          while (ev < EV.length && EV[ev].q <= q) EV[ev++].f();
          draw(q);
          if (q < END) requestAnimationFrame(step); else res();
        };
        step();
      });
    },
  });

  /* ── cut nine's thread (19 Oct, his "is there a way we can work this
     concept into cut 8? i love where it's been headed and think this might
     be a HINT throughout - a subtle thread to shows up and could help
     connect things ... i do like some of the random text blocks and
     paragraphs worked into it almost as a design element or texture - it
     visually kinda maps back to the toc"). The index's map, kept under cut
     eight: its cards set as the homepage sets them (the picture, the name,
     the grey line, the capabilities), its wires, and under both the site's
     own words in the TOC's columns (each line's word and sentence near its
     projects, the capabilities and the tools listed, every project's
     paragraphs round its card), the way the Off-Discipline film sets its
     pages under its network. It is drawn on a canvas lightened over the
     reel, so it shows only where the reel is black: round each chapter's
     word as it rises, between the rows of its pattern, and at the
     chapter's end, where the swipe to black brings it forward and the
     camera travels a lit wire, the value the two projects share on it, to
     the next chapter's first project, whose word then rises out of it.
     Inside the chapters a wire draws across four cuts, one project to the
     next, on a second canvas over the pictures. It ends on the whole index
     with the reel's route lit through it. Its own fixed sequence sets the
     pages, so the map is the same every run. */
  const threadOf = (c, X, frames, ims, ten, eleven, twelve, bt) => {
    /* cut fourteen: the map's type and wires in the cream, the chips with the charcoal's words */
    const WH = bt ? BT.cream : "#fff", INK = bt ? BT.ink : "#000";
    /* cut fifteen: Range's knobs on the chips, the lit pills, the way's head and the pins (NK, set per wire) */
    const bt2 = bt === 2; let NK = null;
    const { W, H } = c, S = 125, DPR = window.devicePixelRatio || 1;
    const SANS = "'Avenir Next', 'Helvetica Neue', Arial, sans-serif";
    const bz = (x1, y1, x2, y2) => (x) => {
      let t = x;
      for (let i = 0; i < 8; i++) { const u = 1 - t, f = 3 * x1 * t * u * u + 3 * x2 * t * t * u + t * t * t - x, d = 3 * x1 * u * u + 6 * (x2 - x1) * t * u + 3 * (1 - x2) * t * t; if (Math.abs(d) < 1e-6) break; t = Math.min(1, Math.max(0, t - f / d)); }
      const u = 1 - t; return 3 * y1 * t * u * u + 3 * y2 * t * t * u + t * t * t;
    };
    const IO = bz(0.65, 0, 0.35, 1), OUT = bz(0.2, 0.7, 0.2, 1), SWIPE = bz(0.45, 0, 0.2, 1), RE = bz(0.7, 0, 0.15, 1), LIN = (t) => t;
    const cl = (v) => Math.max(0, Math.min(1, v)), mix = (a, b, t) => a + (b - a) * t;
    let seed = 1337;
    const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

    /* ── the cards, as the homepage's: the picture at the field's shape,
       the name, the grey line, the capabilities and tools as pills; on a
       narrow field their words are set larger (TS) ── */
    const TS = Math.max(1, Math.min(1.8, (0.95 * H) / W));
    const CW = 300, TH = (CW * H) / W, CH = TH + 150 * TS, REG = 0.7;
    const { nodes: NS, edges: ES } = netOf(CW, CH, W / (H * REG));
    const byK = new Map(NS.map((n) => [n.k, n]));
    const TF = (px) => "600 " + px.toFixed(2) + "px " + SANS, RF = (px) => "400 " + px.toFixed(2) + "px " + SANS;
    const PF = "600 " + ((bt ? 9.5 : 8.5) * TS).toFixed(2) + "px " + SANS, PLS = bt ? "0px" : (0.72 * TS).toFixed(2) + "px";
    const mg = document.createElement("canvas").getContext("2d");
    /* a text broken to a width, at most max lines, the last cut short with an ellipsis */
    const wrap = (text, font, w, max) => {
      mg.font = font; const words = String(text || "").split(/\s+/).filter(Boolean), out = []; let line = "";
      for (const wd of words) {
        const t = line ? line + " " + wd : wd;
        if (line && mg.measureText(t).width > w) { out.push(line); line = wd; if (out.length === max) { out[max - 1] = out[max - 1].replace(/[,.;:]?$/, "…"); return out; } }
        else line = t;
      }
      if (line) out.push(line);
      return out;
    };
    const PW = 420, PH = Math.round((PW * TH) / CW);
    const cropOf = (im, w, h) => { const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, r = Math.min(iw / w, ih / h); return [(iw - w * r) / 2, (ih - h * r) / 2, w * r, h * r]; };
    const shot = (im) => { const cv = document.createElement("canvas"); cv.width = PW; cv.height = PH; const x = cv.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(im, ...cropOf(im, PW, PH), 0, 0, PW, PH); return { im, cr: cropOf(im, CW, TH), sm: cv }; };
    /* a card shows the reel's own picture of its project where the reel has one */
    const reel = new Map(); frames.forEach((f, i) => { if (!reel.has(f.k) && ims[i]) reel.set(f.k, ims[i]); });
    const thumbs = (X && X.thumbs) || new Map();
    const SERV = new Set(D.frags.filter((f) => f.kind === "tool" && f.label === "Service" && f.value).map((f) => foldV(f.value).toLowerCase()));
    for (const n of NS) {
      const s = n.s, im = reel.get(n.k) || thumbs.get(n.k);
      n.shot = im ? shot(im) : null; n.seen = Infinity;
      mg.font = TF(100); const tw = mg.measureText(s.t).width || 1;
      n.tsz = Math.min(20 * TS, (CW * 100) / tw); n.tw = (tw * n.tsz) / 100;
      n.fact = wrap(s.fact, RF(11 * TS), CW, 4).map((t) => { mg.font = RF(11 * TS); return { t, w: mg.measureText(t).width }; });
      const own = new Map();
      D.frags.filter((f) => f.kind === "tool" && f.k === n.k && f.value).sort((a, b) => (a.label === "Service" ? 0 : 1) - (b.label === "Service" ? 0 : 1))
        .forEach((f) => { const v = foldV(f.value); if (!own.has(v.toLowerCase())) own.set(v.toLowerCase(), v); });
      mg.font = PF; mg.letterSpacing = PLS; n.pills = []; let px = 0, row = 0;
      for (const v of own.values()) {
        const t = bt ? v : v.toUpperCase(), w = mg.measureText(t).width + 12 * TS; if (w > CW) continue;
        if (px + w > CW) { row++; px = 0; } if (row > 1) break;
        n.pills.push({ v, t, x: px, y: TH + (112 + row * 19) * TS, w, on: Infinity }); px += w + 4 * TS;
      }
      mg.letterSpacing = "0px";
    }

    /* ── the wires, as the index draws them ── */
    const port = (a, b) => {
      const dx = b.cx - a.cx, dy = b.cy - a.cy, d = Math.hypot(dx, dy) || 1;
      if (Math.abs(dx) >= Math.abs(dy) * 0.75) {
        const sx = dx >= 0 ? 1 : -1, x0 = a.cx + (sx * CW) / 2, x3 = b.cx - (sx * CW) / 2, y0 = a.cy + (dy / d) * CH * 0.3, y3 = b.cy - (dy / d) * CH * 0.3, k = Math.max(50, Math.abs(x3 - x0) * 0.5);
        return [x0, y0, x0 + sx * k, y0, x3 - sx * k, y3, x3, y3];
      }
      const sy = dy >= 0 ? 1 : -1, y0 = a.cy + (sy * CH) / 2, y3 = b.cy - (sy * CH) / 2, x0 = a.cx + (dx / d) * CW * 0.3, x3 = b.cx - (dx / d) * CW * 0.3, k = Math.max(50, Math.abs(y3 - y0) * 0.5);
      return [x0, y0, x0, y0 + sy * k, x3, y3 - sy * k, x3, y3];
    };
    const rev = (P) => [P[6], P[7], P[4], P[5], P[2], P[3], P[0], P[1]];
    for (const e of ES) { e.A = NS[e.a]; e.B = NS[e.b]; e.P = port(e.A, e.B); }
    /* cut ten (his "can we make the wires, wherever they show up, have a
       curve to them and not straight like this?"): each wire bowed off its
       straight line by a fifth of its length, every other one the other way */
    if (ten) ES.forEach((e, i) => {
      const P = e.P, L = Math.hypot(P[6] - P[0], P[7] - P[1]) || 1, b = (i % 2 ? -1 : 1) * Math.min(240, 0.22 * L), nx = (-(P[7] - P[1]) / L) * b, ny = ((P[6] - P[0]) / L) * b;
      e.P = [P[0], P[1], P[2] + nx, P[3] + ny, P[4] + nx, P[5] + ny, P[6], P[7]];
    });
    const edgeOf = (m, n) => (m && n ? ES.find((e) => (e.A === m && e.B === n) || (e.A === n && e.B === m)) : null);
    const from = (e, n) => (e.A === n ? e.P : rev(e.P));
    const cut = (P, t) => {
      const ax = P[0] + (P[2] - P[0]) * t, ay = P[1] + (P[3] - P[1]) * t, bx = P[2] + (P[4] - P[2]) * t, by = P[3] + (P[5] - P[3]) * t, cx = P[4] + (P[6] - P[4]) * t, cy = P[5] + (P[7] - P[5]) * t;
      const dx = ax + (bx - ax) * t, dy = ay + (by - ay) * t, ex = bx + (cx - bx) * t, ey = by + (cy - by) * t;
      return [P[0], P[1], ax, ay, dx, dy, dx + (ex - dx) * t, dy + (ey - dy) * t];
    };
    const at = (P, t) => { const u = 1 - t; return [u * u * u * P[0] + 3 * u * u * t * P[2] + 3 * u * t * t * P[4] + t * t * t * P[6], u * u * u * P[1] + 3 * u * u * t * P[3] + 3 * u * t * t * P[5] + t * t * t * P[7]]; };
    const adj = new Map(NS.map((n) => [n, []])); for (const e of ES) { adj.get(e.A).push(e.B); adj.get(e.B).push(e.A); }
    /* the fewest wires from one card to another */
    const path = (a, b) => {
      if (a === b) return [a];
      const prev = new Map([[a, null]]), Q = [a];
      while (Q.length) { const x = Q.shift(); for (const y of adj.get(x)) if (!prev.has(y)) { prev.set(y, x); if (y === b) { const out = [b]; for (let z = x; z; z = prev.get(z)) out.unshift(z); return out; } Q.push(y); } }
      return null;
    };
    /* what two projects share: a capability first, then a tool, then their line */
    const shared = (ka, kb) => {
      const a = byK.get(ka), b = byK.get(kb), e = edgeOf(a, b);
      if (e) return { e, v: e.vals.find((v) => SERV.has(v.toLowerCase())) || e.vals[0] };
      const l = D.lines.find((x) => x.studies.includes(ka) && x.studies.includes(kb));
      return l ? { e: null, v: l.name } : null;
    };

    /* ── the camera, as the index's: views, the smooth zoom between them ── */
    const fly = (p0, p1, rho) => {
      const r2 = rho * rho, r4 = r2 * r2, [ux0, uy0, w0] = p0, [ux1, uy1, w1] = p1, dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy;
      const cosh = (x) => (Math.exp(x) + Math.exp(-x)) / 2, sinh = (x) => (Math.exp(x) - Math.exp(-x)) / 2, tanh = (x) => { const e = Math.exp(2 * x); return (e - 1) / (e + 1); };
      if (d2 < 1e-6) { const L = Math.log(w1 / w0) / rho; return (t) => [ux0 + t * dx, uy0 + t * dy, w0 * Math.exp(rho * t * L)]; }
      const d1 = Math.sqrt(d2), b0 = (w1 * w1 - w0 * w0 + r4 * d2) / (2 * w0 * r2 * d1), b1 = (w1 * w1 - w0 * w0 - r4 * d2) / (2 * w1 * r2 * d1);
      const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), L = (r1 - r0) / rho, ch = cosh(r0);
      return (t) => { const s = t * L, u = (w0 / (r2 * d1)) * (ch * tanh(rho * s + r0) - sinh(r0)); return [ux0 + u * dx, uy0 + u * dy, (w0 * ch) / cosh(rho * s + r0)]; };
    };
    const still = (v, k) => (t) => [v[0], v[1], v[2] / (1 + k * t)];
    const ZR = Math.min((0.5 * H) / CH, (0.62 * W) / CW);
    const near = (n, w) => [n.cx, n.cy + (0.1 * w * H) / W, w];
    const readV = (n) => near(n, W / ZR), backV = (n) => near(n, (W / ZR) * 1.25);
    const fitV = (ns) => {
      const x0 = Math.min(...ns.map((n) => n.x)), x1 = Math.max(...ns.map((n) => n.x + CW)), y0 = Math.min(...ns.map((n) => n.y)), y1 = Math.max(...ns.map((n) => n.y + CH));
      const w = Math.max(x1 - x0, ((y1 - y0) * W) / (H * REG)) * 1.08;
      return [(x0 + x1) / 2, (y0 + y1) / 2 + ((0.5 - REG / 2) * w * H) / W, w];
    };
    const ALLV = fitV(NS);

    /* ── the pages: the site's own words in the TOC's columns. Each line's
       word and sentence by its projects, the capabilities and the tools as
       the homepage lists them, the statement and the Work list above and
       below the map, and every gap between the cards filled with the
       nearest project's own paragraphs, in blocks with breaks between ── */
    const B = { x0: Math.min(...NS.map((n) => n.x)), x1: Math.max(...NS.map((n) => n.x + CW)), y0: Math.min(...NS.map((n) => n.y)), y1: Math.max(...NS.map((n) => n.y + CH)) };
    const COL = 236 * TS, GUT = 30 * TS, LH = 15 * TS;
    /* cut ten: the pages run on far past the cards, so a tilted map runs away into words, not into black */
    const MX = ten ? 4.5 : 1.8, MY = ten ? 3.6 : 1.1, PX0 = B.x0 - CW * MX, PX1 = B.x1 + CW * MX, PY0 = B.y0 - CH * MY, PY1 = B.y1 + CH * MY;
    const COLS = []; for (let x = PX0; x + COL <= PX1; x += COL + GUT) COLS.push({ x, used: [], items: [] });
    const boxes = NS.map((n) => ({ x0: n.x - 18 * TS, x1: n.x + CW + 18 * TS, y0: n.y - 18 * TS, y1: n.y + CH + 6 * TS }));
    const free = (col, y, h) => y >= PY0 && y + h <= PY1 && !col.used.some(([a, b]) => y < b + LH * 0.5 && y + h > a - LH * 0.5) && !boxes.some((r) => r.x0 < col.x + COL && r.x1 > col.x && r.y0 < y + h && r.y1 > y);
    const tall = (ls) => ls.reduce((a, l) => a + l.h, 0);
    const set = (col, y, ls) => {
      let yy = y;
      for (const l of ls) { if (l.t) { mg.font = l.f; l.w = mg.measureText(l.t).width; } col.items.push(Object.assign(l, { x: col.x, y: yy + l.h * 0.74, top: yy })); yy += l.h; }
      col.used.push([y, yy]);
    };
    const T_ = (t, f, sz, a, h) => ({ t, f, sz, a, h });
    const rule = (a) => ({ rule: true, a, h: 9 * TS });
    const lineItem = (l) => [rule(0.3), T_(l.name, TF(30 * TS), 30 * TS, 0.95, 38 * TS), ...wrap(l.sentence, RF(12 * TS), COL - 24 * TS, 3).map((t) => T_(t, RF(12 * TS), 12 * TS, 0.5, 17 * TS)), { h: 8 * TS }];
    const head = (t) => [T_(t, TF(10.5 * TS), 10.5 * TS, 0.9, 20 * TS), rule(0.3)];
    const listOf = (vs) => vs.flatMap((v) => [T_(v, TF(14 * TS), 14 * TS, 0.86, 21 * TS), rule(0.13)]);
    const entry = (s) => [T_(s.t, TF(12 * TS), 12 * TS, 0.86, 16 * TS), T_(s.s || "", RF(10 * TS), 10 * TS, 0.45, 18 * TS)];
    const say = new Map(), upTo = new Map();
    for (const f of D.frags) if (f.kind === "line" && f.num !== true && f.text && f.where !== "meta" && byK.has(f.k)) {
      if (!say.has(f.k)) say.set(f.k, []);
      say.get(f.k).push({ t: f.text, head: f.weight === "head" || f.weight === "display" });
    }
    /* m lines of a project's own words, from where its last block stopped */
    const para = (k, m) => {
      const xs = say.get(k) || [], out = []; let i = upTo.get(k) || 0, guard = 0;
      while (xs.length && out.length < m && guard++ < 60) {
        const x = xs[i % xs.length]; i++;
        const f = x.head ? TF(11 * TS) : RF(11 * TS);
        for (const t of wrap(x.t, f, COL, 12)) { if (out.length >= m) break; out.push(T_(t, f, 11 * TS, x.head ? 0.82 : 0.48, LH)); }
      }
      upTo.set(k, i); return out;
    };
    const nearK = (x, y) => { let b = null, d = Infinity; for (const n of NS) { const e = Math.hypot(n.cx - x, n.cy - y); if (e < d && say.has(n.k)) { d = e; b = n.k; } } return b; };
    /* a block as near a point as there is room for it */
    const place = (ax, ay, ls) => {
      const h = tall(ls); let best = null;
      for (const col of COLS) {
        const dx = Math.abs(col.x + COL / 2 - ax); if (best && dx >= best.d) continue;
        for (let dy = 0; dy < PY1 - PY0; dy += LH) {
          if (best && Math.hypot(dx, dy) >= best.d) break;
          const y = free(col, ay - h / 2 + dy, h) ? ay - h / 2 + dy : free(col, ay - h / 2 - dy, h) ? ay - h / 2 - dy : null;
          if (y != null) { best = { col, y, d: Math.hypot(dx, dy) }; break; }
        }
      }
      if (best) set(best.col, best.y, ls);
    };
    for (const l of D.lines) {
      const ns = l.studies.map((k) => byK.get(k)).filter(Boolean); if (!ns.length) continue;
      place(ns.reduce((a, n) => a + n.cx, 0) / ns.length, ns.reduce((a, n) => a + n.cy, 0) / ns.length, lineItem(l));
    }
    const valsOf = (lab) => { const m = new Map(); D.frags.filter((f) => f.kind === "tool" && f.label === lab && f.value).forEach((f) => { const v = foldV(f.value), k = v.toLowerCase(); m.set(k, { v, n: ((m.get(k) || {}).n || 0) + 1 }); }); return [...m.values()].sort((a, b) => b.n - a.n).map((x) => x.v); };
    place(B.x0 - CW * 0.9, (B.y0 + B.y1) / 2, [...head("Capabilities"), ...listOf(valsOf("Service").slice(0, 18))]);
    place(B.x1 + CW * 0.9, (B.y0 + B.y1) / 2, [...head("Tools"), ...listOf(valsOf("Stack").slice(0, 18))]);
    place((B.x0 + B.x1) / 2, B.y1 + CH * 0.6, [...head("Work"), ...D.studies.flatMap(entry)].slice(0, 2 + 2 * 14));
    { const st = D.statement || {}; place(B.x0 + (B.x1 - B.x0) * 0.3, B.y0 - CH * 0.5, wrap((st.ink || "") + " " + (st.grey || ""), TF(16 * TS), COL, 10).map((t) => T_(t, TF(16 * TS), 16 * TS, 0.8, 21 * TS))); }
    /* how near a point is to a card, one at a card and nothing three cards' widths off */
    const busy = (x, y) => { let d = Infinity; for (const n of NS) d = Math.min(d, Math.hypot(n.cx - x, n.cy - y)); return cl(1.25 - d / (3 * CW)); };
    for (const col of COLS) {
      let y = PY0 + rnd() * LH * 6;
      while (y < PY1 - LH * 3) {
        if (!free(col, y, LH * 2)) { y += LH; continue; }
        if (rnd() > 0.3 + 0.7 * busy(col.x + COL / 2, y)) { y += LH * (3 + Math.floor(rnd() * 10)); continue; }
        let room = 2; while (room < 12 && free(col, y, LH * (room + 1))) room++;
        const m = Math.min(room, 3 + Math.floor(rnd() * 8)), k = nearK(col.x + COL / 2, y + (m * LH) / 2);
        const ls = !k ? [] : rnd() < 0.22 && m >= 5 ? [...entry(study.get(k)), ...para(k, m - 3)] : para(k, m);
        if (ls.length) set(col, y, ls);
        y += Math.max(LH, tall(ls)) + LH * (1 + Math.floor(rnd() * (rnd() < 0.35 ? 12 : 4)));
      }
    }
    for (const col of COLS) col.items.sort((a, b) => a.y - b.y);

    /* ── the score, in sixteenths from the reel's first beat: the camera's
       moves (SEG), how far forward the map is (ENV), the swipes that bring
       it (CLIP), the lit wires (ROUTE, FLASH), the cuts' wires over the
       pictures (JOIN) and the named moments (EV) ── */
    const SEG = [], ENV = [], CLIP = [], ROUTE = [], FLASH = [], JOIN = [], EV = [], DEEP = [];
    const seg = (q0, q1, f, e) => { SEG.push({ q0, q1, f, e: e || LIN }); SEG.sort((a, b) => a.q0 - b.q0); };
    const cam = (q) => { let s = SEG[0]; for (const x of SEG) { if (q >= x.q0) s = x; else break; } return s ? s.f(s.e(cl((q - s.q0) / (s.q1 - s.q0)))) : ALLV; };
    const pres = (q) => { let p = 0; for (const e of ENV) if (q >= e.q0 && q <= e.q1) p = Math.max(p, e.f(q)); return cl(p); };
    const clipOf = (q) => { for (const x of CLIP) if (q >= x.q0 && q < x.q1) return x.f(q); return null; };
    const ang = (n, m) => Math.atan2(m.cy - n.cy, m.cx - n.cx);
    const flash = (n, q) => FLASH.push({ n, q, es: ES.filter((e) => e.A === n || e.B === n).sort((a, b) => ang(n, a.A === n ? a.B : a.A) - ang(n, b.A === n ? b.B : b.A)) });
    const lite = (n, v, q) => { if (n && v) n.pills.forEach((p) => { if (p.v.toLowerCase() === v.toLowerCase()) p.on = Math.min(p.on, q); }); };
    const LF = (bt ? "600 12px " : "600 10px ") + SANS, LLS = bt ? "0px" : "0.85px";
    const route = (e, a, v, q0, q1, join) => {
      mg.font = LF; mg.letterSpacing = LLS; const T = bt ? v || "" : (v || "").toUpperCase(), lw = mg.measureText(T).width; mg.letterSpacing = "0px";
      const P = from(e, a); ROUTE.push({ P, T, lw, mid: at(P, 0.5), q0, q1, join, na: a, nb: e.A === a ? e.B : e.A }); lite(e.A, v, q1); lite(e.B, v, q1);
    };
    let END = Infinity, fin = null;

    /* a chapter opens: its card carries the chapter's opening picture; the
       map sits round the word as its letters rise, draws back with the
       pattern's pull to a field of cards and words, drifts under the rows,
       and is gone as the rows leave */
    const open = (k, q, im, first, dir) => {
      const n = byK.get(k); if (!n) return;
      if (im) n.shot = shot(im);
      n.seen = Math.min(n.seen, q);
      const p0 = first ? 0.75 : 1, r = readV(n), w1 = r[2] * 1.06, w2 = r[2] * 4.4;
      ENV.push({ q0: q - 0.01, q1: q + 9.5, f: (t) => { const u = t - q; return u < 2 ? mix(p0, 0.62, OUT(cl(u / 2))) : u < 8 ? mix(0.62, 0.5, (u - 2) / 6) : mix(0.5, 0, cl((u - 8) / 1.5)); } });
      if (first) { seg(q - 1, q, () => r); flash(n, q); }
      seg(q, q + 2, (t) => [r[0], r[1], r[2] * (1 + 0.06 * t)], OUT);
      seg(q + 2, q + 4, (t) => [r[0], r[1], w1 * Math.pow(w2 / w1, t)], bz(0.45, 0, 0.2, 1));
      seg(q + 4, q + 9.5, (t) => [r[0] + dir * 0.05 * w2 * t, r[1], w2 * (1 + 0.03 * t)], LIN);
      if (ten) DEEP.push({ q0: q + 2, q1: q + 9.6, p: 0.45, l: 0.55, y: dir * 0.5, f: (x) => OUT(cl((x - q - 2) / 2.5)) });
    };
    /* cut eleven (his "when the 3d lands here that image (on all sets of
       these) zooms in full screen then we get a transtion to the text!"):
       the way lands on the card as cut ten's does, and the camera goes on
       down into its picture until the picture is the field, two
       sixteenths, the picture's edges running out to the field's. The reel
       holds the picture from there and the map is gone while the word comes
       out of it; then the map draws back out of the card with the pattern's
       pull, as cut ten's opening does from its second sixteenth */
    /* cut thirteen: gone, the map stays away once the picture is the field, where cut twelve's draws back out of the card under the word */
    const dive = (k, q, im, dir, gone) => {
      if (twelve) return dive12(k, q, im, dir, gone);
      const n = byK.get(k); if (!n) return;
      if (im) n.shot = shot(im);
      n.seen = Math.min(n.seen, q);
      const r = readV(n), fv = [n.x + CW / 2, n.y + TH / 2, CW], w2 = r[2] * 4.4;
      /* the view at which the picture's place on the field has gone a part t of the way from where the landing left it to the field's edges */
      const k0 = W / r[2], x0 = (n.x - r[0]) * k0 + W / 2, y0 = (n.y - r[1]) * k0 + H / 2, ww = CW * k0;
      const inV = (t) => { const rw = mix(ww, W, t), rx = mix(x0, 0, t), ry = mix(y0, 0, t), w = (CW * W) / rw; return [n.x + CW / 2 - (rx + rw / 2 - W / 2) * (w / W), n.y + TH / 2 - (ry + (rw * H) / W / 2 - H / 2) * (w / W), w]; };
      ENV.push({ q0: q - 0.01, q1: q + 11.5, f: (t) => { const u = t - q; return u < 2 ? 1 : u < 4 ? 0 : u < 6 ? 0.62 * OUT(cl((u - 4) / 2)) : u < 10 ? mix(0.62, 0.5, (u - 6) / 4) : mix(0.5, 0, cl((u - 10) / 1.5)); } });
      seg(q, q + 2, inV, IO);
      seg(q + 2, q + 4, () => fv, LIN);
      seg(q + 4, q + 6, (t) => [mix(fv[0], r[0], t), mix(fv[1], r[1], t), fv[2] * Math.pow(w2 / fv[2], t)], bz(0.45, 0, 0.2, 1));
      seg(q + 6, q + 11.5, (t) => [r[0] + dir * 0.05 * w2 * t, r[1], w2 * (1 + 0.03 * t)], LIN);
      DEEP.push({ q0: q + 4, q1: q + 11.6, p: 0.45, l: 0.55, y: dir * 0.5, f: (x) => OUT(cl((x - q - 4) / 2.5)) });
    };
    /* a chapter ends: the swipe to black brings the map with it, on the
       last project's card; the camera draws back and travels the wires to
       the next chapter's first project (over the map where none reaches
       it), its wires lighting as it lands */
    const cross = (ka, kb, q, len, im) => {
      if (twelve) return cross12(ka, kb, q, len, im);
      if (ten) return cross10(ka, kb, q, len, im);
      const b = byK.get(kb), a = byK.get(ka) || b; if (!b) return;
      if (im) b.shot = shot(im);
      CLIP.push({ q0: q, q1: q + 2, f: (t) => [0, W * SWIPE(cl((t - q) / 2))] });
      ENV.push({ q0: q, q1: q + len + 0.01, f: () => 1 });
      const v0 = backV(a), v1 = [v0[0], v0[1], v0[2] * 1.12], t1 = q + len - 1.25, pth = a === b ? null : path(a, b);
      seg(q, q + 1.5, (t) => [v0[0], v0[1], v0[2] * (1 + 0.12 * t)], OUT);
      if (pth && pth.length >= 2 && pth.length <= 3) {
        const legs = pth.slice(1).map((n, i) => ({ p: pth[i], n })), span = (t1 - (q + 1.5)) / legs.length;
        let v = v1;
        legs.forEach(({ p, n }, i) => {
          const qa = q + 1.5 + i * span, qb = qa + span, to = backV(n);
          seg(qa, qb, fly(v, to, 1.4), IO); v = to;
          const e = edgeOf(p, n), sh = shared(p.k, n.k);
          if (e) route(e, p, sh && sh.v, qa + 0.3, qb - 0.15);
          n.seen = Math.min(n.seen, qb);
        });
      } else if (a !== b) seg(q + 1.5, t1, fly(v1, backV(b), 1.4), IO);
      else seg(q + 1.5, t1, () => v1, LIN);
      seg(t1, q + len, fly(backV(b), readV(b), 1.4), OUT);
      flash(b, t1); a.seen = Math.min(a.seen, q); b.seen = Math.min(b.seen, t1);
    };
    /* how long the way between two projects takes, in sixteenths: five on
       one card, six along a wire, eight along two or over the map */
    const lenOf = (ka, kb) => { const a = byK.get(ka), b = byK.get(kb); if (!a || !b) return 0; if (ten) return 12; if (a === b) return 5; const p = path(a, b); return p && p.length === 2 ? 6 : 8; };
    /* a wire across a push: from the picture going to the one coming in */
    const cutJoin = (ka, kb, q) => {
      const sh = ka !== kb && shared(ka, kb); if (!sh) return;
      JOIN.push({ kind: "cut", ka, kb, v: sh.v, q0: q, q1: q + 5.5 });
      const a = byK.get(ka), b = byK.get(kb); if (sh.e) route(sh.e, a, sh.v, q, q + 2, true);
      [a, b].forEach((n) => { if (n) n.seen = Math.min(n.seen, q); });
    };
    /* a wire through the drum: from the picture it spins away from to the one it lands on, read off the strip each frame */
    const drumJoin = (L, ia, ib, ka, kb, q0, q1) => {
      const sh = ka !== kb && shared(ka, kb); if (!sh) return;
      JOIN.push({ kind: "drum", L, ia, ib, ka, kb, v: sh.v, q0, q1 });
      const a = byK.get(ka), b = byK.get(kb); if (sh.e) route(sh.e, a, sh.v, q0, q1 - 2, true);
      [a, b].forEach((n) => { if (n) n.seen = Math.min(n.seen, q0); });
    };
    /* the end: the map comes up out of the black and draws back to the
       whole index, the reel's route lit through it; a hold; the swipe */
    const finale = (q, k) => {
      if (eleven) return finale11(q, k);
      ENV.push({ q0: q, q1: Infinity, f: (t) => OUT(cl((t - q) / 1.5)) });
      seg(q, q + 8, fly(byK.has(k) ? backV(byK.get(k)) : cam(q), ALLV, 1.4), IO);
      seg(q + 8, q + 16, still(ALLV, 0.03), LIN);
      CLIP.push({ q0: q + 16, q1: Infinity, f: (t) => [W * SWIPE(cl((t - q - 16) / 2)), W] });
      EV.push({ q, f: () => c.label() }, { q: q + 8, f: () => c.mark("index") }, { q: q + 16, f: () => c.mark("black") });
      EV.sort((x, y) => x.q - y.q);
      /* cut ten: out to the whole index in depth, settling flat through the hold */
      if (ten) DEEP.push({ q0: q, q1: q + 16, p: 1, l: 1, y: nX % 2 ? -1 : 1, f: (x) => { const u = x - q; return u < 6 ? IO(cl(u / 6)) : u < 9 ? 1 : 1 - IO(cl((u - 9) / 6)); } });
      END = q + 19;
      return new Promise((res, rej) => { fin = { res, rej }; });
    };
    /* cut eleven's end (his "can we try something here where it zooms
       straight to the screen and increase then transtions back to the black
       screen? might be an awesome end"): out to the whole index in depth as
       cut ten's, the route lit through it; the camera comes round to look
       straight down on it, the cards still up off the pages at their own
       heights; then it falls straight in, faster and faster and turning a
       little, the cards coming up past it, and the map goes into the black
       as the pages rush up */
    const finale11 = (q, k) => {
      const dir = nX % 2 ? -1 : 1, hv = [ALLV[0], ALLV[1], ALLV[2] / 1.03], R0 = (FOC * ALLV[2]) / W, E = (t) => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1);
      ENV.push({ q0: q, q1: Infinity, f: (t) => OUT(cl((t - q) / 1.5)) * (1 - IO(cl((t - q - 13.25) / 1.75))) });
      seg(q, q + 8, fly(byK.has(k) ? backV(byK.get(k)) : cam(q), ALLV, 1.4), IO);
      seg(q + 8, q + 11, (t) => [ALLV[0], ALLV[1], ALLV[2] / (1 + 0.03 * t)], LIN);
      seg(q + 11, q + 15, (t) => [hv[0], hv[1], hv[2] * Math.pow(0.012, t)], E);
      EV.push({ q, f: () => c.label() }, { q: q + 8, f: () => c.mark("index") }, { q: q + 15, f: () => c.mark("black") });
      EV.sort((x, y) => x.q - y.q);
      /* the cards' heights held where they are once it is out, so the fall goes past them */
      DEEP.push({ q0: q, q1: q + 18, g: (x) => {
        const u = x - q, up = IO(cl(u / 6)), flat = IO(cl((u - 8) / 3)), roll = E(cl((u - 11) / 4));
        return { p: up * (1 - flat), l: up, y: dir * (up * (1 - flat) + 0.6 * roll), R0: u >= 8 ? R0 : 0 };
      } });
      END = q + 18;
      return new Promise((res, rej) => { fin = { res, rej }; });
    };

    /* cut ten's way between chapters (20 Oct, his "i love how these zoom
       WAY out - it's an awesome look for all sections"): out over the whole
       index whatever the distance, the route lit along its wires as the
       camera crosses, in depth from the swipe until it comes down onto the
       next chapter's first project, where the map settles flat */
    let nX = 0;
    const way = (p0, p1, wp) => {
      const l0 = Math.log(p0[2]), l1 = Math.log(p1[2]), lp = Math.log(wp), up = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
      return (t) => { const s = IO(t), b = t < 0.5 ? up(t / 0.38) : up((1 - t) / 0.38); return [mix(p0[0], p1[0], s), mix(p0[1], p1[1], s), Math.exp(mix(l0, l1, s) + (lp - mix(l0, l1, 0.5)) * b)]; };
    };
    const cross10 = (ka, kb, q, len, im) => {
      const b = byK.get(kb), a = byK.get(ka) || b; if (!b) return;
      if (im) b.shot = shot(im);
      CLIP.push({ q0: q, q1: q + 2, f: (t) => [0, W * SWIPE(cl((t - q) / 2))] });
      ENV.push({ q0: q, q1: q + len + 0.01, f: () => 1 });
      const v0 = backV(a), v1 = [v0[0], v0[1], v0[2] * 1.12], pth = a === b ? null : path(a, b);
      const wp = Math.min(ALLV[2], Math.max(fitV(pth || [a, b])[2] * 1.5, ALLV[2] * 0.55, v1[2] * 3.5));
      seg(q, q + 1.5, (t) => [v0[0], v0[1], v0[2] * (1 + 0.12 * t)], OUT);
      seg(q + 1.5, q + len, way(v1, readV(b), wp), LIN);
      if (pth && pth.length >= 2) {
        const legs = pth.slice(1).map((n, i) => ({ p: pth[i], n })), q0 = q + 3, span = (q + len - 4 - q0) / legs.length;
        legs.forEach(({ p, n }, i) => { const qa = q0 + i * span, e = edgeOf(p, n), sh = shared(p.k, n.k); if (e) route(e, p, sh && sh.v, qa, qa + span); n.seen = Math.min(n.seen, qa + span); });
      }
      flash(b, q + len - 2.5); a.seen = Math.min(a.seen, q); b.seen = Math.min(b.seen, q + len - 2.5);
      DEEP.push({ q0: q, q1: q + len, p: 1, l: 1, y: nX++ % 2 ? -1 : 1, f: (x) => { const u = x - q; return u < 1 ? 0 : u < 4.5 ? IO((u - 1) / 3.5) : u < len - 4 ? 1 : 1 - IO(cl((u - len + 4) / 3.25)); } });
    };
    /* ── cut twelve (25 Oct, his "where it zooms and starts to come back
       in - there are a few 'pauses'... a little more natural 'free flow in
       space'"): a chapter break is one camera move. Cut eleven's was six,
       each from rest to rest: the push out, the way, the dive, the hold,
       the pull-back, the drift. Here the camera runs on one
       shape-preserving spline (Fritsch-Carlson) through the same views, in
       x, y and the log of the zoom: it never stops, only slows, at the
       apex over the index and on the card, and turns deep in the picture.
       The move is laid down on the swipe with the dive's first view, and
       laid down whole when the dive is called, on the card, since the
       drift's side is only known then ── */
    const pchip = (ts, ys) => {
      const n = ts.length, h = [], d = [], m = new Array(n).fill(0);
      for (let i = 0; i < n - 1; i++) { h[i] = ts[i + 1] - ts[i]; d[i] = (ys[i + 1] - ys[i]) / h[i]; }
      for (let i = 1; i < n - 1; i++) if (d[i - 1] * d[i] > 0) { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; m[i] = (a + b) / (a / d[i - 1] + b / d[i]); }
      const end = (h0, h1, d0, d1) => { const e = ((2 * h0 + h1) * d0 - h0 * d1) / (h0 + h1); return Math.sign(e) !== Math.sign(d0) ? 0 : Math.sign(d0) !== Math.sign(d1) && Math.abs(e) > 3 * Math.abs(d0) ? 3 * d0 : e; };
      m[0] = end(h[0], h[1], d[0], d[1]); m[n - 1] = end(h[n - 2], h[n - 3], d[n - 2], d[n - 3]);
      return (t) => { let i = 0; while (i < n - 2 && t > ts[i + 1]) i++; const u = cl((t - ts[i]) / h[i]), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h[i] * m[i] + (3 * u2 - 2 * u3) * ys[i + 1] + (u3 - u2) * h[i] * m[i + 1]; };
    };
    const spline = (ts, vs) => { const fx = pchip(ts, vs.map((v) => v[0])), fy = pchip(ts, vs.map((v) => v[1])), fw = pchip(ts, vs.map((v) => Math.log(v[2]))); return (t) => [fx(t), fy(t), Math.exp(fw(t))]; };
    const WAY12 = new Map();
    const lay12 = (q0, span, ts, vs, k) => { const i = SEG.findIndex((x) => x.k12 === k); if (i >= 0) SEG.splice(i, 1); const sp = spline(ts, vs); SEG.push({ q0, q1: q0 + span, f: (t) => sp(t * span), e: LIN, k12: k }); SEG.sort((a, b) => a.q0 - b.q0); };
    const cross12 = (ka, kb, q, len, im) => {
      const b = byK.get(kb), a = byK.get(ka) || b; if (!b) return;
      if (im) b.shot = shot(im);
      CLIP.push({ q0: q, q1: q + 2, f: (t) => [0, W * SWIPE(cl((t - q) / 2))] });
      ENV.push({ q0: q, q1: q + len + 0.01, f: () => 1 });
      const v0 = backV(a), r = readV(b), fv = [b.x + CW / 2, b.y + TH / 2, CW], pth = a === b ? null : path(a, b);
      const wp = Math.min(ALLV[2], Math.max(fitV(pth || [a, b])[2] * 1.5, ALLV[2] * 0.55, v0[2] * 1.12 * 3.5));
      /* the views: the last card pulled back, the apex over the index, the card, its picture filling the field */
      const ts = [0, len * 0.56, len, len + 2], vs = [v0, [mix(v0[0], r[0], 0.5), mix(v0[1], r[1], 0.5), wp], r, fv];
      WAY12.set(kb, { q, len, ts, vs }); lay12(q, len + 2, ts, vs, kb);
      if (pth && pth.length >= 2) {
        const legs = pth.slice(1).map((n, i) => ({ p: pth[i], n })), q0 = q + 3, span = (q + len - 4 - q0) / legs.length;
        legs.forEach(({ p, n }, i) => { const qa = q0 + i * span, e = edgeOf(p, n), sh = shared(p.k, n.k); if (e) route(e, p, sh && sh.v, qa, qa + span); n.seen = Math.min(n.seen, qa + span); });
      }
      flash(b, q + len - 2.5); a.seen = Math.min(a.seen, q); b.seen = Math.min(b.seen, q + len - 2.5);
      DEEP.push({ q0: q, q1: q + len, p: 1, l: 1, y: nX++ % 2 ? -1 : 1, f: (x) => { const u = x - q; return u < 1 ? 0 : u < 4.5 ? IO((u - 1) / 3.5) : u < len - 4 ? 1 : 1 - IO(cl((u - len + 4) / 3.25)); } });
    };
    const dive12 = (k, q, im, dir, gone) => {
      const n = byK.get(k); if (!n) return;
      if (im) n.shot = shot(im);
      n.seen = Math.min(n.seen, q);
      const r = readV(n), fv = [n.x + CW / 2, n.y + TH / 2, CW], w2 = r[2] * 4.4, w12 = WAY12.get(k); WAY12.delete(k);
      ENV.push({ q0: q - 0.01, q1: q + (gone ? 2 : 11.5), f: (t) => { const u = t - q; return u < 2 ? 1 : u < 4 ? 0 : u < 6 ? 0.62 * OUT(cl((u - 4) / 2)) : u < 10 ? mix(0.62, 0.5, (u - 6) / 4) : mix(0.5, 0, cl((u - 10) / 1.5)); } });
      /* the views on from the picture, while the word comes out of it and
         the map is away: on in to the turn, and back out to the picture's
         size on the canvas as the map returns, so it returns moving; then
         four fifths of the way out by the sixth and the rest adrift, where
         cut eleven was out by the sixth and stopped */
      const q0 = w12 ? w12.q : q, t0 = w12 ? w12.len : 0, ts = w12 ? w12.ts.slice() : [0, 2], vs = w12 ? w12.vs.slice() : [r, fv];
      ts.push(t0 + 3, t0 + 4, t0 + 6, t0 + 11.5);
      vs.push([fv[0], fv[1], fv[2] / 1.15], [fv[0], fv[1], fv[2] / 1.07], [mix(fv[0], r[0], 0.8), mix(fv[1], r[1], 0.8), w2 * 0.8], [r[0] + dir * 0.05 * w2, r[1], w2 * 1.03]);
      lay12(q0, t0 + 11.5, ts, vs, k);
      DEEP.push({ q0: q + 4, q1: q + 11.6, p: 0.45, l: 0.55, y: dir * 0.5, f: (x) => OUT(cl((x - q - 4) / 2.5)) });
    };

    /* ── a frame ── */
    const cvU = el("canvas"), cvO = el("canvas");
    [cvU, cvO].forEach((x) => { x.width = Math.round(W * DPR); x.height = Math.round(H * DPR); x.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none"; });
    cvU.style.mixBlendMode = "lighten";
    BOX.after(cvU, cvO);
    const g = cvU.getContext("2d"), o = cvO.getContext("2d"); g.imageSmoothingQuality = "high";
    const wire = (P) => { g.beginPath(); g.moveTo(P[0], P[1]); g.bezierCurveTo(P[2], P[3], P[4], P[5], P[6], P[7]); g.stroke(); };
    let font = "";
    const pages = (z, vx0, vx1, vy0, vy1, A) => {
      g.fillStyle = WH; g.textAlign = "left"; g.textBaseline = "alphabetic";
      for (const col of COLS) {
        if (col.x > vx1 || col.x + COL < vx0) continue;
        const its = col.items, ylo = vy0 - 40 * TS; let lo = 0, hi = its.length;
        while (lo < hi) { const m = (lo + hi) >> 1; if (its[m].y < ylo) lo = m + 1; else hi = m; }
        for (let i = lo; i < its.length && its[i].top < vy1; i++) {
          const it = its[i];
          if (it.rule) { g.globalAlpha = it.a * A; g.fillRect(it.x, it.top + 3 * TS, COL, 1 / z); continue; }
          if (!it.t) continue;
          g.globalAlpha = it.a * A;
          if (it.sz * z * DPR >= 5.5) { if (font !== it.f) { g.font = it.f; font = it.f; } g.fillText(it.t, it.x, it.y); }
          else { g.globalAlpha *= 0.55; g.fillRect(it.x, it.y - it.sz * 0.62, it.w, it.sz * 0.62); }
        }
      }
    };
    const card = (n, q, z, A, vx0, vy0, vx1, vy1, bk = 1) => {
      if (n.x > vx1 || n.x + CW < vx0 || n.y > vy1 || n.y + CH < vy0) return;
      const seen = q >= n.seen, fine = (px) => px * z * DPR >= 6;
      /* its black, so the pages and the wires stop at it */
      /* cut fourteen: a tile, the picture inset in it with its own corner (the bento's card) */
      if (bt) {
        const p = 12 * TS, tx = n.x - p, ty0 = n.y - p, tw = CW + 2 * p, th = CH + p + 6 * TS;
        g.beginPath(); g.roundRect(tx, ty0, tw, th, 16 * TS); g.globalAlpha = bk; g.fillStyle = "#000"; g.fill();
        g.globalAlpha = A; g.fillStyle = BT.tile; g.fill();
      } else { g.globalAlpha = bk; g.fillStyle = "#000"; g.fillRect(n.x - 10 * TS, n.y - 10 * TS, CW + 20 * TS, CH + 4 * TS); }
      if (n.shot) {
        g.globalAlpha = Math.pow(A, 2.2) * (seen ? 1 : 0.55);
        if (bt) { g.save(); g.beginPath(); g.roundRect(n.x, n.y, CW, TH, 9 * TS); g.clip(); }
        if (CW * z * DPR > PW * 1.15) g.drawImage(n.shot.im, ...n.shot.cr, n.x, n.y, CW, TH); else g.drawImage(n.shot.sm, n.x, n.y, CW, TH);
        if (bt) g.restore();
      }
      g.fillStyle = WH; const ty = n.y + TH + 30 * TS;
      g.globalAlpha = A * (seen ? 1 : 0.7);
      if (fine(n.tsz)) { const f = TF(n.tsz); if (font !== f) { g.font = f; font = f; } g.fillText(n.s.t, n.x, ty); } else { g.globalAlpha *= 0.5; g.fillRect(n.x, ty - n.tsz * 0.66, n.tw, n.tsz * 0.66); }
      g.globalAlpha = A * 0.55;
      n.fact.forEach((l, i) => { const y = n.y + TH + (50 + i * 15) * TS; if (fine(11 * TS)) { const f = RF(11 * TS); if (font !== f) { g.font = f; font = f; } g.fillText(l.t, n.x, y); } else g.fillRect(n.x, y - 7 * TS, l.w, 7 * TS); });
      for (const p of n.pills) {
        const on = q >= p.on, x = n.x + p.x, y = n.y + p.y;
        g.beginPath(); g.roundRect(x, y, p.w, 15 * TS, 7.5 * TS);
        /* cut fourteen: a chip, the cream a tenth on, the whole cream lit */
        if (bt) { g.globalAlpha = A * (on ? 1 : 0.12); g.fillStyle = bt2 && on ? knobOf(p.v) : WH; g.fill(); }
        else if (on) { g.globalAlpha = A * (8.5 * TS * z * DPR >= 4.5 ? 1 : 0.5); g.fillStyle = "#fff"; g.fill(); } else { g.globalAlpha = A * 0.4; g.strokeStyle = "#fff"; g.lineWidth = 0.8 / Math.max(z, 0.3); g.stroke(); }
        if (8.5 * TS * z * DPR >= 4.5) { g.globalAlpha = on ? A : A * 0.75; g.font = PF; font = PF; g.letterSpacing = PLS; g.fillStyle = on ? (bt2 ? knobInk(knobOf(p.v)) : INK) : WH; g.fillText(p.t, x + 6 * TS, y + 10.6 * TS); g.letterSpacing = "0px"; g.fillStyle = WH; }
      }
    };
    const map = (q, A) => {
      const [ux, uy, w] = cam(q), z = W / w, vh = (w * H) / W, vx0 = ux - w / 2, vx1 = ux + w / 2, vy0 = uy - vh / 2, vy1 = uy + vh / 2;
      g.save();
      const cx = clipOf(q); if (cx) { g.beginPath(); g.rect(cx[0] * DPR, 0, Math.max(0, cx[1] - cx[0]) * DPR, cvU.height); g.clip(); }
      g.setTransform(DPR * z, 0, 0, DPR * z, DPR * (W / 2 - ux * z), DPR * (H / 2 - uy * z));
      pages(z, vx0, vx1, vy0, vy1, A * 0.9);
      g.strokeStyle = WH; g.lineCap = "round";
      g.lineWidth = 1 / z; g.globalAlpha = 0.24 * A;
      for (const e of ES) wire(e.P);
      g.lineWidth = 1.6 / z;
      for (const F of FLASH) {
        const dq = q - F.q; if (dq < 0 || dq > 4.5) continue;
        F.es.forEach((e, j) => { const t = cl((dq - j * 0.04) / 1.25), fade = 1 - cl((dq - 1.4 - j * 0.04) / 2.2); if (t <= 0 || fade <= 0) return; g.globalAlpha = 0.85 * fade * A; wire(cut(from(e, F.n), OUT(t))); });
      }
      for (const r of ROUTE) {
        if (q < r.q0) continue; const t = IO(cl((q - r.q0) / (r.q1 - r.q0))), fresh = q < r.q1 + 3;
        g.globalAlpha = (fresh ? 1 : 0.75) * A; g.lineWidth = (fresh ? 2.2 : 1.6) / z; wire(t < 1 ? cut(r.P, t) : r.P);
        if (t < 1 && !r.join) { const [hx, hy] = at(r.P, t); g.globalAlpha = A; g.beginPath(); g.arc(hx, hy, 3.4 / z, 0, Math.PI * 2); g.fill(); }
      }
      for (const n of NS) card(n, q, z, A, vx0, vy0, vx1, vy1);
      /* the route's values on their wires, at the field's own size, once the map is far enough out to read as one */
      g.setTransform(DPR, 0, 0, DPR, 0, 0);
      const see = cl((w - CW * 1.35) / (CW * 0.6)), put = [];
      if (see > 0) for (const r of ROUTE.slice().reverse()) {
        const p = cl((q - (r.q0 + (r.q1 - r.q0) * 0.45)) / 0.75); if (p <= 0 || !r.T) continue;
        const sx = (r.mid[0] - ux) * z + W / 2, sy = (r.mid[1] - uy) * z + H / 2, a = OUT(p), bw = r.lw + (bt2 ? 37 : bt ? 22 : 18), bh = bt ? 25 : 21;
        if (sx < -bw || sx > W + bw || sy < -bh || sy > H + bh) continue;
        let hit = 0;
        for (const x of put) { const ox = bw / 2 + x.w / 2 + 6 - Math.abs(sx - x.x), oy = bh + 6 - Math.abs(sy - x.y); if (ox > 0 && oy > 0) hit = Math.max(hit, Math.min(1, ox / 24, oy / 12)); }
        if (hit >= 1) continue; put.push({ x: sx, y: sy, w: bw });
        g.save(); g.globalAlpha = a * see * (1 - hit) * A; g.translate(sx, sy); const s = 0.8 + 0.2 * a; g.scale(s, s);
        g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2);
        if (bt) { g.fillStyle = WH; g.fill(); } else { g.fillStyle = "#000"; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 1; g.stroke(); }
        g.font = LF; font = LF; g.letterSpacing = LLS; g.fillStyle = bt ? INK : "#fff"; g.textAlign = "left"; g.fillText(r.T, bt2 ? -bw / 2 + 25 : -r.lw / 2 + 0.4, bt ? 4.2 : 3.6); g.letterSpacing = "0px";
        if (bt2) { g.fillStyle = knobOf(r.T); g.beginPath(); g.arc(-bw / 2 + 12.5, 0, 6.5, 0, Math.PI * 2); g.fill(); }
        g.restore();
      }
      g.restore();
    };

    /* ── cut ten's depth (20 Oct, his "is there someway we can make it feel
       '3d'? is there a trick we can use to work something z index in
       maybe?"): the map drawn through a camera. Out on a way, the cards
       lift off the pages, each to its own height, their shadows left on
       the pages and the wires hanging between them; the camera tilts
       forward and turns a little, so the pages run away into the dark.
       Flat, it draws the map as cut nine does. DEEP holds how far each
       moment goes ── */
    const FOC = 0.95 * Math.max(W, H), TILT = 0.6, TURN = 0.16, LIFT = 0.26;
    NS.forEach((n, i) => { n.h3 = 0.25 + 0.75 * Math.pow((i * 0.6180339887) % 1, 1.5); });
    const deep = (q) => { let v = 0, x = null; for (const e of DEEP) if (q >= e.q0 && q <= e.q1) { if (e.g) return e.g(q); const u = e.f(q); if (u > v) { v = u; x = e; } } return x ? { p: x.p * v, l: x.l * v, y: x.y * v } : { p: 0, l: 0, y: 0 }; };
    /* the camera looks at the view's middle from as far as its width asks, tilted and turned */
    const view3 = (q) => {
      const [ux, uy, w] = cam(q), D3 = deep(q), R = (FOC * w) / W, ph = TILT * D3.p, ps = TURN * D3.y;
      const sp = Math.sin(ph), cp = Math.cos(ph), sy = Math.sin(ps), cy = Math.cos(ps);
      return { w, R, lift: LIFT * D3.l * (D3.R0 || R), C: [ux - R * sp * sy, uy + R * sp * cy, R * cp], F: [sp * sy, -sp * cy, -cp], U: [cp * sy, -cp * cy, sp], Rt: [cy, sy] };
    };
    /* where a point of the map at a height falls on the field, and how deep */
    const P3 = (V, x, y, h) => {
      const dx = x - V.C[0], dy = y - V.C[1], dz = h - V.C[2], dp = dx * V.F[0] + dy * V.F[1] + dz * V.F[2]; if (dp < V.R * 0.04) return null;
      return [W / 2 + (FOC * (dx * V.Rt[0] + dy * V.Rt[1])) / dp, H / 2 - (FOC * (dx * V.U[0] + dy * V.U[1] + dz * V.U[2])) / dp, dp];
    };
    /* the plane at a height as it lies round a point, set as the canvas's transform, so the map's own
       coordinates draw in place; its scale there */
    const AFF = (V, x, y, h) => {
      const dx = x - V.C[0], dy = y - V.C[1], dz = h - V.C[2], dp = dx * V.F[0] + dy * V.F[1] + dz * V.F[2]; if (dp < V.R * 0.04) return 0;
      const a = dx * V.Rt[0] + dy * V.Rt[1], b = dx * V.U[0] + dy * V.U[1] + dz * V.U[2], k = FOC / (dp * dp);
      const j11 = k * (V.Rt[0] * dp - a * V.F[0]), j12 = k * (V.Rt[1] * dp - a * V.F[1]), j21 = -k * (V.U[0] * dp - b * V.F[0]), j22 = -k * (V.U[1] * dp - b * V.F[1]);
      const sx = W / 2 + (FOC * a) / dp, sy = H / 2 - (FOC * b) / dp;
      g.setTransform(DPR * j11, DPR * j21, DPR * j12, DPR * j22, DPR * (sx - j11 * x - j12 * y), DPR * (sy - j21 * x - j22 * y));
      return Math.sqrt(Math.abs(j11 * j22 - j12 * j21));
    };
    /* the dark the far pages run into */
    const fogOf = (V, dp) => cl((2.5 - dp / V.R) / 1.5);
    /* where a point of the field meets the pages, or as far as the dark lets anything show */
    const ground = (V, sx, sy) => {
      const al = (sx - W / 2) / FOC, be = -(sy - H / 2) / FOC;
      const dx = V.F[0] + al * V.Rt[0] + be * V.U[0], dy = V.F[1] + al * V.Rt[1] + be * V.U[1], dz = V.F[2] + be * V.U[2];
      const t = dz < -1e-6 ? Math.min(-V.C[2] / dz, 2.6 * V.R) : 2.6 * V.R;
      return [V.C[0] + t * dx, V.C[1] + t * dy];
    };
    /* a wire's height along it: from one card's to the other's, hanging between */
    const zAt = (ha, hb, t) => Math.max(0, mix(ha, hb, t) - 1.1 * (ha + hb) * t * (1 - t));
    const wire3 = (V, P, ha, hb, t1, t0 = 0) => {
      const N = Math.max(4, Math.ceil(24 * (t1 - t0))); let on = false; g.beginPath();
      for (let i = 0; i <= N; i++) {
        const t = t0 + ((t1 - t0) * i) / N, [x, y] = at(P, t), p = P3(V, x, y, zAt(ha, hb, t));
        if (!p) { on = false; continue; }
        if (on) g.lineTo(p[0], p[1]); else { g.moveTo(p[0], p[1]); on = true; }
      }
      g.stroke();
    };
    const pages3 = (V, A, bb) => {
      g.fillStyle = WH; g.textAlign = "left"; g.textBaseline = "alphabetic";
      for (const col of COLS) {
        if (col.x > bb[2] || col.x + COL < bb[0]) continue;
        const its = col.items; let lo = 0, hi = its.length;
        while (lo < hi) { const m = (lo + hi) >> 1; if (its[m].y < bb[1]) lo = m + 1; else hi = m; }
        for (let i = lo; i < its.length && its[i].top < bb[3]; i++) {
          const it = its[i]; if (!it.rule && !it.t) continue;
          const hw = (it.rule ? COL : it.w) / 2, ax = it.x + hw, ay = it.rule ? it.top + 3 * TS : it.y - it.sz * 0.35, p = P3(V, ax, ay, 0); if (!p) continue;
          const f = fogOf(V, p[2]); if (f <= 0.01) continue;
          const s = FOC / p[2], rx = hw * s + 4, ry = 24 * TS * s;
          if (p[0] < -rx || p[0] > W + rx || p[1] < -ry || p[1] > H + ry) continue;
          const z = AFF(V, ax, ay, 0); if (!z) continue;
          g.globalAlpha = it.a * A * f;
          if (it.rule) { g.fillRect(it.x, it.top + 3 * TS, COL, 1 / z); continue; }
          if (it.sz * z * DPR >= 5.5) { if (font !== it.f) { g.font = it.f; font = it.f; } g.fillText(it.t, it.x, it.y); }
          else { g.globalAlpha *= 0.55; g.fillRect(it.x, it.y - it.sz * 0.62, it.w, it.sz * 0.62); }
        }
      }
    };
    /* a lifted card's shadow on the pages, the light from above and a little behind */
    const shade = (V, n, h, A) => {
      const ox = 0.08 * h, oy = 0.2 * h, z = AFF(V, n.cx + ox, n.cy + oy, 0); if (!z) return;
      const a = 0.3 * cl(h / (0.05 * V.R)) * A; g.fillStyle = "#000";
      for (let i = 0; i < 4; i++) { const sp = (10 + i * 18) * TS + 0.03 * h * i; g.globalAlpha = a; g.beginPath(); g.roundRect(n.x + ox - sp, n.y + oy - sp, CW + 2 * sp, CH + 2 * sp, sp); g.fill(); }
    };
    const map10 = (q, A) => {
      const V = view3(q), w = V.w, hOf = (n) => V.lift * n.h3;
      g.save();
      const cx = clipOf(q); if (cx) { g.beginPath(); g.rect(cx[0] * DPR, 0, Math.max(0, cx[1] - cx[0]) * DPR, cvU.height); g.clip(); }
      const gs = [[0, 0], [W / 2, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => ground(V, x, y));
      const bb = [Math.min(...gs.map((p) => p[0])) - CW, Math.min(...gs.map((p) => p[1])) - 40 * TS, Math.max(...gs.map((p) => p[0])) + CW, Math.max(...gs.map((p) => p[1])) + 40 * TS];
      pages3(V, A * 0.9, bb);
      if (V.lift > 1) for (const n of NS) shade(V, n, hOf(n), A);
      g.setTransform(DPR, 0, 0, DPR, 0, 0); g.strokeStyle = WH; g.fillStyle = WH; g.lineCap = "round"; g.lineJoin = "round";
      const nearOf = (dp) => (eleven ? cl((dp / V.R - 0.1) / 0.35) : 1);
      const fogW = (P, ha, hb) => { const [x, y] = at(P, 0.5), p = P3(V, x, y, zAt(ha, hb, 0.5)); return p ? fogOf(V, p[2]) * nearOf(p[2]) : 0; };
      g.lineWidth = 1;
      for (const e of ES) { const f = fogW(e.P, hOf(e.A), hOf(e.B)); if (f <= 0) continue; g.globalAlpha = 0.24 * A * f; wire3(V, e.P, hOf(e.A), hOf(e.B), 1); }
      g.lineWidth = 1.6;
      for (const F of FLASH) {
        const dq = q - F.q; if (dq < 0 || dq > 4.5) continue;
        F.es.forEach((e, j) => {
          const t = cl((dq - j * 0.04) / 1.25);
          /* cut eleven: drawn off after itself, not faded */
          if (eleven) { const t0 = cl((dq - 1.6 - j * 0.04) / 1.6); if (t <= 0 || t0 >= 1) return; g.globalAlpha = 0.85 * A; wire3(V, from(e, F.n), hOf(F.n), hOf(e.A === F.n ? e.B : e.A), OUT(t), OUT(t0)); return; }
          const fade = 1 - cl((dq - 1.4 - j * 0.04) / 2.2); if (t <= 0 || fade <= 0) return; g.globalAlpha = 0.85 * fade * A; wire3(V, from(e, F.n), hOf(F.n), hOf(e.A === F.n ? e.B : e.A), OUT(t));
        });
      }
      for (const r of ROUTE) {
        if (q < r.q0) continue; const t = IO(cl((q - r.q0) / (r.q1 - r.q0))), fresh = q < r.q1 + 3, ha = hOf(r.na), hb = hOf(r.nb);
        g.globalAlpha = (fresh ? 1 : 0.75) * A; g.lineWidth = fresh ? 2.2 : 1.6; wire3(V, r.P, ha, hb, t);
        if (t < 1 && !r.join) { const [hx, hy] = at(r.P, t), p = P3(V, hx, hy, zAt(ha, hb, t)); if (p) { g.globalAlpha = A; g.beginPath(); if (bt2) { g.fillStyle = knobOf(r.T); g.arc(p[0], p[1], 6.5, 0, Math.PI * 2); g.fill(); g.fillStyle = WH; } else { g.arc(p[0], p[1], 3.4, 0, Math.PI * 2); g.fill(); } } }
      }
      /* cut fourteen: as a way lands, three rings go out of the card over the pages (Worked With's ripple) */
      if (bt) for (const F of FLASH) {
        const dq = q - F.q; if (dq < 0 || dq > 4.2) continue;
        const n = F.n, z = AFF(V, n.cx, n.cy, hOf(n)); if (!z) continue;
        for (let i = 0; i < 3; i++) {
          const u = cl((dq - i * 0.45) / 3.2); if (u <= 0 || u >= 1) continue;
          const e = OUT(u), rr = CW * (0.62 + 1.9 * e);
          g.globalAlpha = 0.55 * A * Math.pow(1 - u, 1.4); g.lineWidth = 2.25 / z; g.strokeStyle = WH;
          g.beginPath(); g.arc(n.cx, n.cy, rr, 0, Math.PI * 2); g.stroke();
        }
        g.setTransform(DPR, 0, 0, DPR, 0, 0);
      }
      /* the cards, the farthest first */
      const vis = [];
      for (const n of NS) { const p = P3(V, n.cx, n.cy, hOf(n)); if (!p) continue; const s = FOC / p[2]; if (p[0] < -CW * s || p[0] > W + CW * s || p[1] < -CH * s || p[1] > H + CH * s) continue; vis.push({ n, dp: p[2] }); }
      vis.sort((a, b) => b.dp - a.dp);
      for (const { n, dp } of vis) { const nf = nearOf(dp), f = fogOf(V, dp) * nf; if (f <= 0) continue; const z = AFF(V, n.cx, n.cy, hOf(n)); if (z) card(n, q, z, A * f, -Infinity, -Infinity, Infinity, Infinity, nf); }
      /* the route's values on their wires, at the field's own size */
      g.setTransform(DPR, 0, 0, DPR, 0, 0);
      const see = cl((w - CW * 1.35) / (CW * 0.6)), put = [];
      if (see > 0) for (const r of ROUTE.slice().reverse()) {
        const p = cl((q - (r.q0 + (r.q1 - r.q0) * 0.45)) / 0.75); if (p <= 0 || !r.T) continue;
        const m = P3(V, r.mid[0], r.mid[1], zAt(hOf(r.na), hOf(r.nb), 0.5)); if (!m) continue;
        const sx = m[0], sy = m[1], a = OUT(p), bw = r.lw + (bt2 ? 37 : bt ? 22 : 18), bh = bt ? 25 : 21;
        if (sx < -bw || sx > W + bw || sy < -bh || sy > H + bh) continue;
        let hit = 0;
        for (const x of put) { const ox = bw / 2 + x.w / 2 + 6 - Math.abs(sx - x.x), oy = bh + 6 - Math.abs(sy - x.y); if (ox > 0 && oy > 0) hit = Math.max(hit, Math.min(1, ox / 24, oy / 12)); }
        if (hit >= 1) continue; put.push({ x: sx, y: sy, w: bw });
        g.save(); g.globalAlpha = a * see * (1 - hit) * A * fogOf(V, m[2]); g.translate(sx, sy); const s = 0.8 + 0.2 * a; g.scale(s, s);
        g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2);
        if (bt) { g.fillStyle = WH; g.fill(); } else { g.fillStyle = "#000"; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 1; g.stroke(); }
        g.font = LF; font = LF; g.letterSpacing = LLS; g.fillStyle = bt ? INK : "#fff"; g.textAlign = "left"; g.fillText(r.T, bt2 ? -bw / 2 + 25 : -r.lw / 2 + 0.4, bt ? 4.2 : 3.6); g.letterSpacing = "0px";
        if (bt2) { g.fillStyle = knobOf(r.T); g.beginPath(); g.arc(-bw / 2 + 12.5, 0, 6.5, 0, Math.PI * 2); g.fill(); }
        g.restore();
      }
      g.restore();
    };

    /* ── the wires over the pictures: a hairline with a dark edge so it
       reads on any picture, a node on each picture with its project's
       name, and the value they share on a pill ── */
    const CF = "600 10.5px " + SANS;
    const strand = (P, a) => {
      o.globalAlpha = a * 0.32; o.strokeStyle = "#000"; o.lineWidth = 3.2; o.beginPath(); o.moveTo(P[0], P[1]); o.bezierCurveTo(P[2], P[3], P[4], P[5], P[6], P[7]); o.stroke();
      o.globalAlpha = a; o.strokeStyle = WH; o.lineWidth = 1.3; o.stroke();
    };
    /* cut ten: a wire as a line through points */
    const strandL = (pts, a) => {
      if (pts.length < 2) return;
      o.beginPath(); o.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) o.lineTo(pts[i][0], pts[i][1]); o.lineJoin = "round";
      o.globalAlpha = a * 0.32; o.strokeStyle = "#000"; o.lineWidth = 3.2; o.stroke();
      o.globalAlpha = a; o.strokeStyle = WH; o.lineWidth = 1.3; o.stroke();
    };
    const node = (x, y, a, name, left, up) => {
      if (a <= 0 || y < -20 || y > H + 20) return;
      o.globalAlpha = a; o.save(); o.shadowColor = "rgba(0, 0, 0, 0.45)"; o.shadowBlur = 4; if (bt) o.fillStyle = WH;
      if (bt2 && NK) { o.beginPath(); o.arc(x, y, 7.5, 0, Math.PI * 2); o.fillStyle = NK; o.fill(); o.strokeStyle = WH; o.lineWidth = 2; o.stroke(); o.fillStyle = WH; }
      else {
      o.beginPath(); o.arc(x, y, 6.5, 0, Math.PI * 2); o.strokeStyle = WH; o.lineWidth = bt ? 1.5 : 1; o.stroke();
      o.beginPath(); o.arc(x, y, 2.6, 0, Math.PI * 2); o.fillStyle = WH; o.fill();
      }
      if (name) {
        o.font = CF; const tw = o.measureText(name).width, l = left || x + 12 + tw > W - 14;
        if (l) { o.textAlign = "right"; o.fillText(name, Math.min(x + 8, W - 14), y + 21); o.textAlign = "left"; }
        else o.fillText(name, x + 12, up ? y - 9 : y + 3.8);
      }
      o.restore();
    };
    const tag = (x, y, v, a) => {
      if (a <= 0) return;
      o.font = LF; o.letterSpacing = LLS; const T = bt ? v : v.toUpperCase(), lw = o.measureText(T).width, bw = lw + (bt2 ? 37 : bt ? 22 : 18), bh = bt ? 25 : 21;
      o.save(); o.globalAlpha = a; o.translate(x, y); const s = 0.85 + 0.15 * a; o.scale(s, s);
      o.beginPath(); o.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2);
      if (bt) { o.fillStyle = WH; o.fill(); } else { o.fillStyle = "#000"; o.fill(); o.strokeStyle = "#fff"; o.lineWidth = 1; o.stroke(); }
      o.fillStyle = bt ? INK : "#fff"; o.fillText(T, bt2 ? -bw / 2 + 25 : -lw / 2 + 0.4, bt ? 4.2 : 3.6);
      if (bt2) { o.fillStyle = knobOf(v); o.beginPath(); o.arc(-bw / 2 + 12.5, 0, 6.5, 0, Math.PI * 2); o.fill(); }
      o.restore(); o.letterSpacing = "0px";
    };
    /* a stretch of a wire, from t0 to t1 along it */
    const part = (P, t0, t1) => { const Q = cut(P, t1); return t0 <= 0 ? Q : rev(cut(rev(Q), 1 - t0 / t1)); };
    const nameOfK = (k) => (study.get(k) || {}).t || "";
    const yOfT = (P, y) => { let lo = 0, hi = 1; const up = P[7] >= P[1]; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if ((at(P, m)[1] < y) === up) lo = m; else hi = m; } return (lo + hi) / 2; };
    const joins = (q) => {
      o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, cvO.width, cvO.height); o.setTransform(DPR, 0, 0, DPR, 0, 0);
      for (const J of JOIN) {
        if (q < J.q0 || q > J.q1) continue;
        NK = bt2 ? knobOf(J.v) : null;
        const a = cl((q - J.q0) / 0.4) * (1 - cl((q - (J.q1 - 1.5)) / 1.5));
        if (J.kind === "cut") {
          /* the push's own curve: the picture going a third off left, the new one in from the right */
          const e = RE(cl((q - J.q0) / 2)), A = [W * (0.36 - 0.3 * e), H * 0.32], Bp = [W * (1 - e) + W * 0.64, H * 0.4];
          const k = Math.max(40, Math.abs(Bp[0] - A[0]) * 0.4), sg = ten ? Math.min(H * 0.26, Math.max(70, Math.abs(Bp[0] - A[0]) * 0.32)) : 0, P = [A[0], A[1], A[0] + k, A[1] + sg, Bp[0] - k, Bp[1] + sg, Bp[0], Bp[1]];
          if (eleven) {
            /* cut eleven (his "can we see them quickly draw from one point to
               the next then instead of fade out they would draw out?"): the
               wire runs out from the picture going to the one coming in in a
               sixteenth and a quarter, holds, then draws off after itself
               into the second; each pin shows while the wire is on it, the
               shared value while the wire runs through its middle */
            const a0 = cl((q - J.q0) / 0.4), t1 = IO(cl((q - J.q0 - 0.25) / 1.25)), t0 = IO(cl((q - J.q0 - 3.6) / 1.3));
            if (t1 > t0) strand(part(P, t0, t1), a0);
            node(A[0], A[1], a0 * (1 - cl(t0 / 0.08)), nameOfK(J.ka), false, true); node(Bp[0], Bp[1], cl((t1 - 0.85) / 0.15) * (1 - cl((t0 - 0.9) / 0.1)), nameOfK(J.kb), false);
            if (t1 > 0.5 && t0 < 0.55) { const [mx, my] = at(P, 0.5); tag(mx, my, J.v, OUT(cl((t1 - 0.5) / 0.3)) * (1 - cl((t0 - 0.4) / 0.15))); }
            continue;
          }
          const t = IO(cl((q - J.q0 - 0.25) / 1.75));
          if (t > 0) strand(t < 1 ? cut(P, t) : P, a);
          node(A[0], A[1], a, nameOfK(J.ka), false, true); node(Bp[0], Bp[1], a, nameOfK(J.kb), false);
          if (t > 0.5) { const [mx, my] = at(P, 0.5); tag(mx, my, J.v, a * OUT(cl((q - J.q0 - 1.2) / 0.6))); }
        } else {
          /* the strip's place, as the drum has set it */
          const st = J.L.querySelector(".dm"), m = st && /translateY\((-?[\d.]+)px\)/.exec(st.style.transform || ""), ty = m ? +m[1] : 0;
          const ya = ty + J.ia * (H + 4) + H * 0.34, yb = ty + J.ib * (H + 4) + H * 0.4, xa = W * 0.42, xb = W * 0.62, k = Math.max(60, Math.abs(yb - ya) * 0.45);
          if (ten) {
            /* cut ten: the wire swings from side to side down the strip, so wherever it shows it curves */
            /* cut eleven: drawn on down the strip from the picture it leaves to the one it lands on, then off after itself */
            const u1 = eleven ? IO(cl((q - J.q0 - 0.1) / 1.4)) : 1, u0 = eleven ? IO(cl((q - J.q1 + 1.5) / 1.4)) : 0, aa = eleven ? cl((q - J.q0) / 0.4) : a;
            const amp = W * 0.13, lam = H * 1.3, sg = J.ia % 2 ? -1 : 1, top = Math.max(ya + u0 * (yb - ya), -H * 0.4), bot = Math.min(ya + u1 * (yb - ya), H * 1.4), pts = [];
            if (bot > top) for (let y = top; ; y = Math.min(bot, y + 8)) { const u = (y - ya) / Math.max(1, yb - ya), env = Math.min(1, u * 5, (1 - u) * 5); pts.push([mix(xa, xb, u) + sg * amp * env * Math.sin((2 * Math.PI * (y - ya)) / lam), y]); if (y >= bot) break; }
            strandL(pts, aa);
            node(xa, ya, eleven ? aa * (1 - cl(u0 / 0.08)) : a, nameOfK(J.ka), false); node(xb, yb, eleven ? cl((u1 - 0.85) / 0.15) * (1 - cl((u0 - 0.9) / 0.1)) : a, nameOfK(J.kb), false);
            const y0 = Math.max(eleven ? top : ya, 0), y1 = Math.min(eleven ? bot : yb, H);
            if (y1 - y0 > 60 && pts.length) { const ym = (y0 + y1) / 2, pm = pts.reduce((b, p) => (Math.abs(p[1] - ym) < Math.abs(b[1] - ym) ? p : b)); tag(pm[0], pm[1], J.v, eleven ? aa * cl((u1 - u0 - 0.15) / 0.2) : a); }
            continue;
          }
          const P = [xa, ya, xa, ya + k, xb, yb - k, xb, yb];
          strand(P, a);
          node(xa, ya, a, nameOfK(J.ka), false); node(xb, yb, a, nameOfK(J.kb), false);
          const y0 = Math.max(ya, 0), y1 = Math.min(yb, H);
          if (y1 - y0 > 60) { const [mx, my] = at(P, yOfT(P, (y0 + y1) / 2)); tag(mx, my, J.v, a); }
        }
      }
    };

    /* ── the loop: the map and the wires each frame from the reel's grid ── */
    let t0 = 0, raf = 0, ev = 0, live = true;
    const draw = (q) => {
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, cvU.width, cvU.height);
      const A = pres(q); if (A > 0.003) (ten ? map10 : map)(q, A);
      joins(q);
    };
    const loop = () => {
      if (!live) return;
      if (!c.alive()) { live = false; if (fin) fin.rej(STOP); return; }
      const q = (performance.now() - t0) / S;
      while (ev < EV.length && EV[ev].q <= q) EV[ev++].f();
      draw(q);
      if (q >= END && fin) { const f = fin; fin = null; f.res(); }
      raf = requestAnimationFrame(loop);
    };
    return {
      begin(t) { t0 = t; loop(); },
      open, dive, cross, cutJoin, drumJoin, finale, lenOf,
      shares: (ka, kb) => ka !== kb && !!edgeOf(byK.get(ka), byK.get(kb)),
      /* cut thirteen: what two projects share, by name, for a wire drawn on a page */
      shareOf: (ka, kb) => { const sh = ka !== kb && byK.has(ka) && byK.has(kb) && shared(ka, kb); return sh && sh.e ? sh.v : null; },
      end() { live = false; cancelAnimationFrame(raf); cvU.remove(); cvO.remove(); },
    };
  };

  /* ══════════════════════════════════════════════════════════════════
     THE DRIVER
     ══════════════════════════════════════════════════════════════════ */
  const byId = (id) => CONCEPTS.find((x) => x.id === id);
  let concept = byId((Q.get("c") || "").toLowerCase()) || CONCEPTS[0];
  /* cut fourteen: the field and the layers in the bento's charcoal while its concept is up (fable.css, html[data-bt]) */
  const look = () => { if (concept && concept.bento) HTML.dataset.bt = concept.zoom15 ? "2" : "1"; else delete HTML.dataset.bt; };
  look();
  /* the Everything line: every study with a hero, for the uber reel (lineIdx -2) */
  const ALL = (() => { const h = D.studies.map((s) => ({ k: s.k, p: heroOf(s.k) })).filter((x) => x.p); return { name: "Selected work", tag: "all", studies: h.map((x) => x.k), heroes: h }; })();
  let lineIdx = (Q.get("line") || "").toLowerCase() === "all" ? -2 : Math.max(-1, LINES.findIndex((l) => l.tag === (Q.get("line") || "").toLowerCase()));  /* -1: every line in turn */
  let HOLD = Q.get("hold") === "1" ? 1000 : 3500;
  let TEMPO = Q.get("tempo") === "reel" ? "reel" : "even";
  if (Q.get("text") === "off") HTML.dataset.text = "off";
  let gen = 0, timer = null, li = Math.max(0, lineIdx), lap = 0, lastRun = null;
  /* marks: the named moments of a run (a scene starting), read by the
     record script for the review page's timeline */
  let MARKS = [];
  const recent = [];

  const clear = () => { BOX.replaceChildren(); NAME.classList.remove("on"); };
  const stop = () => { gen++; clearTimeout(timer); timer = null; clear(); };

  const pickLine = () => {
    if (lineIdx === -2) return ALL;
    if (lineIdx >= 0) return LINES[lineIdx];
    const L = LINES[li % LINES.length]; li++; if (li % LINES.length === 0) lap++; return L;
  };
  const pickFrames = (L, pinned, per) => {
    const want = per || PER, start = (lap * want) % L.heroes.length, order = [], pick = [];
    for (let i = 0; i < L.heroes.length; i++) order.push(L.heroes[(start + i) % L.heroes.length]);
    if (L === ALL) shuffle(order);
    order.forEach((x) => { if (pick.length < want && (pinned || !recent.includes(x.k))) pick.push(x); });
    order.forEach((x) => { if (pick.length < Math.min(want, 3) && !pick.includes(x)) pick.push(x); });
    pick.forEach((x) => recent.push(x.k)); recent.splice(0, Math.max(0, recent.length - want * 2));
    return pick;
  };
  /* the thumbnails a sheet deals: the line's studies' pictures, one from
     each study in turn so neighbours differ */
  const thumbsOf = (L) => {
    const per = L.studies.map((k) => picsOf(k)).filter((a) => a.length), out = [];
    for (let i = 0; out.length < 30 && per.some((a) => i < a.length); i++) per.forEach((a) => { if (a[i]) out.push(a[i].t768); });
    return out;
  };
  const prepare = () => {
    const L = pickLine(), frames = concept.pick ? concept.pick(L, concept.per || PER) : pickFrames(L, lineIdx >= 0, concept.per);
    const want = concept.thumbs ? thumbsOf(L) : [];
    const ex = concept.extras ? concept.extras(L, frames).catch(() => null) : Promise.resolve(null);
    return Promise.all([Promise.all(frames.map((x) => load(x.p.src))), Promise.all(want.map(load)), ex])
      .then(([ims, thumbs, extras]) => {
        const keep = frames.map((f, i) => ({ f, im: ims[i] })).filter((x) => x.im);
        return { L, frames: keep.map((x) => x.f), ims: keep.map((x) => x.im), thumbs: thumbs.filter(Boolean), extras };
      });
  };

  const run = async (ready) => {
    const my = ++gen;
    const { L, frames, ims, thumbs, extras } = await ready;
    if (my !== gen) return;
    if (document.hidden) { schedule(HOLD); return; }
    if (ims.length < 3) { schedule(HOLD); return; }
    const alive = () => my === gen;
    const c = {
      box: BOX, W: BOX.clientWidth, H: BOX.clientHeight, ims, frames, thumbs, line: L, alive, extras,
      beats: TEMPO === "reel" ? reelBeats(ims.length) : null,
      label: (t) => { NAME.textContent = t || L.name; },
      mark: (name) => { MARKS.push({ name, t: performance.now() }); },
      pic: (i) => { const im = ims[i % ims.length].cloneNode(); im.className = "fr"; return im; },
      wait: (ms) => new Promise((res, rej) => setTimeout(() => (alive() ? res() : rej(STOP)), ms)),
      anim: (node, kf, opts) => node.animate(kf, opts).finished.then(() => { if (!alive()) throw STOP; }, () => { if (!alive()) throw STOP; }),
      tween: (ms, ease, f) => new Promise((res, rej) => {
        const t0 = performance.now();
        const step = (now) => { if (!alive()) return rej(STOP); const p = Math.min(1, (now - t0) / ms); f(ease(p), now); if (p < 1) requestAnimationFrame(step); else res(); };
        requestAnimationFrame(step);
      }),
    };
    /* a scene of the uber reel runs another concept on a few of the
       pictures: the same field, its own pictures and beats */
    c.sub = (idx, beats, more) => {
      const sims = idx.map((i) => ims[i % ims.length]), sfr = idx.map((i) => frames[i % frames.length]);
      return Object.assign({}, c, { ims: sims, frames: sfr, beats, pic: (i) => { const im = sims[i % sims.length].cloneNode(); im.className = "fr"; return im; } }, more || {});
    };
    NAME.textContent = L.name; NAME.classList.add("on");
    look(); const t0 = performance.now(); MARKS = []; c.mark("start");
    try { await concept.run(c); } catch (e) { if (e !== STOP) console.warn(e); }
    if (my !== gen) return;
    c.mark("end");
    lastRun = { concept, L, n: ims.length, ms: performance.now() - t0, tempo: TEMPO };
    clear(); readout();
    schedule(HOLD);
  };
  /* the hold: black for ms, the next run's pictures asked for meanwhile */
  const schedule = (ms) => {
    clearTimeout(timer);
    const ready = prepare();
    timer = setTimeout(() => run(ready), ms);
  };
  const now = () => { stop(); run(prepare()); };

  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else schedule(HOLD); });

  /* ── the list and the switches ── */
  const CS = $("#cs"), LN = $("#lines"), CT = $("#ctl"), NOW = $("#now");
  $("#cnt").textContent = CONCEPTS.length;
  const address = () => {
    const q = new URLSearchParams();
    q.set("c", concept.id); if (lineIdx >= 0) q.set("line", LINES[lineIdx].tag); if (lineIdx === -2) q.set("line", "all"); if (TEMPO === "reel") q.set("tempo", "reel"); if (HOLD === 1000) q.set("hold", "1"); if (HTML.dataset.text === "off") q.set("text", "off");
    history.replaceState(null, "", "?" + q.toString());
  };
  const readout = () => {
    const r = lastRun;
    NOW.innerHTML = r
      ? "Last run: <b>" + esc(r.concept.name) + "</b> · " + esc(r.L.name) + " · " + r.n + " pictures · " + (r.ms / 1000).toFixed(1) + " s" + (r.tempo === "reel" ? " on the reel tempo" : "") + ", then " + (HOLD / 1000).toFixed(1) + " s of black"
      : "Black for " + (HOLD / 1000).toFixed(1) + " s, then <b>" + esc(concept.name) + "</b> on " + (lineIdx >= 0 ? esc(LINES[lineIdx].name) : lineIdx === -2 ? "everything" : "each line in turn");
  };
  const draw = () => {
    CS.replaceChildren(...CONCEPTS.map((x, i) => {
      const a = el("a", "c" + (x === concept ? " on" : ""), '<span class="t"><span class="n">' + (i + 1) + "</span>" + esc(x.name) + '</span><span class="dk">' + esc(x.dk) + "</span>");
      a.href = "#"; a.onclick = (e) => { e.preventDefault(); setConcept(x); };
      return a;
    }));
    const btn = (label, on, f) => { const b = el("button", on ? "on" : "", esc(label)); b.onclick = f; return b; };
    LN.replaceChildren(el("span", "k", "Line"), btn("Everything " + ALL.heroes.length, lineIdx === -2, () => setLine(-2)), btn("Each in turn", lineIdx === -1, () => setLine(-1)), ...LINES.map((l, i) => btn(l.name + " " + l.heroes.length, lineIdx === i, () => setLine(i))));
    const home = el("a", "", "The homepage, as it runs now"); home.href = "/";
    CT.replaceChildren(
      el("span", "k", "Tempo"), btn("Even, as built", TEMPO === "even", () => setTempo("even")), btn("The reel's: burst and hold", TEMPO === "reel", () => setTempo("reel")),
      el("span", "sep"),
      el("span", "k", "Hold"), btn("The site's 3.5 s", HOLD === 3500, () => setHold(3500)), btn("1 s", HOLD === 1000, () => setHold(1000)),
      el("span", "sep"),
      el("span", "k", "Text"), btn("Over it", HTML.dataset.text !== "off", () => setText(true)), btn("Off", HTML.dataset.text === "off", () => setText(false)),
      el("span", "sep"),
      btn("Replay", false, now), home);
    readout(); address();
  };
  const setConcept = (x) => { concept = x; draw(); now(); };
  const setLine = (i) => { lineIdx = i; if (i >= 0) li = i; draw(); now(); };
  const setHold = (ms) => { HOLD = ms; draw(); };
  const setTempo = (t) => { TEMPO = t; draw(); now(); };
  const setText = (on) => { HTML.dataset.text = on ? "on" : "off"; draw(); };
  addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (/^[1-9]$/.test(k) && CONCEPTS[+k - 1]) { setConcept(CONCEPTS[+k - 1]); e.preventDefault(); }
    else if (k === " ") { now(); e.preventDefault(); }
    else if (k === "ArrowRight" || k === "ArrowLeft") { const n = LINES.length, cur = lineIdx < 0 ? (li - 1 + n) % n : lineIdx; setLine((cur + (k === "ArrowRight" ? 1 : n - 1)) % n); e.preventDefault(); }
    else if (k === "t" || k === "T") setText(HTML.dataset.text === "off");
    else if (k === "r" || k === "R") setTempo(TEMPO === "reel" ? "even" : "reel");
  });

  /* so the shoot script can drive it: FABLE.play("press", "interiors") resolves when the field is black again */
  window.FABLE = {
    concepts: CONCEPTS.map((x) => x.id), lines: LINES.map((l) => l.tag),
    play(id, tag) {
      if (id) concept = byId(id) || concept;
      if (tag) { lineIdx = tag === "all" ? -2 : LINES.findIndex((l) => l.tag === tag); li = Math.max(0, lineIdx); }
      draw(); stop();
      return run(prepare()).then(() => { clearTimeout(timer); timer = null; });
    },
    hold(ms) { setHold(ms); },
    tempo(t) { TEMPO = t === "reel" ? "reel" : "even"; draw(); },
    marks() { return MARKS.map((m) => ({ name: m.name, at: performance.timeOrigin + m.t })); },
  };

  draw();
  schedule(HOLD);
})();
