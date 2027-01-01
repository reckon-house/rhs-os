/* The Combo copy for every study but Ivy Park (that one is in s-zvoice.js). s-zcombo.js reads this and has the pattern in its head comment.
   One name for one thing, once a study: the kitchen's green is "sage" and nothing else (his note, 25 Dec 2026). */
window.ZCD = {
  'sally-os': {
    front: { why: 'With more than 15 million customers, personalization was out of reach.', plan: ['Each quarter’s plan builds on what past campaigns taught us.', 'The agent drafts it, and the team decides which campaigns to run.'], intel: 'The agent reads news from across the beauty industry, so the team can plan around what’s happening that week.', chat: 'Talking a strategy through with the agent turns it into a brief the whole team can use.', hub: 'A custom library uses AI to help the team find and reuse the work Sally already has.', apps: ['The apps take on the work that slows the team down.', 'One of them records the weekly leadership meeting, turns the decisions into next steps and builds the strategy deck.'], studio: 'The email in your inbox, the homepage and the sign in the store are now made together.', team: ['The platform gives the team hundreds of hours back a month.', 'Marketers spend them with customers, on launches and on local marketing.'], agent: 'A campaign is ready to review the day it’s briefed.' },
    os: [
      ['Sally Beauty has more than 2,000 stores, and every channel used to need its own version of everything.'],
      ['One asset took 20 to 40 hours, so most of the team’s time went to production.', 1],
      ['My strategy was to have AI do the drafting so people could focus on the decisions.', 0, 0],
      ['Then I built the platform the marketing org is now structured around.'],
      ['Sally’s own brand, data and history are built into it, and that’s what sets it apart.', 1],
      ['One AI agent draws on all of that to carry a campaign from market research to finished creative.', 0, 1, 'studio'],
      ['The whole department now has time for strategy and concepts, and the work has elevated the brand.', 0, 2, 'team'],
      ['Sally now produces five times as much and saves more than $1.5 million a year.']],
    note: ['Sally Beauty', 'Strategy, product, design and engineering'],
    pages: {
      intel: { in: 'say', s: ['The market', [['The agent follows competitors, search demand and the trade press, and brings the team what matters.'], ['Each finding comes with a suggestion for Sally.', 1]]], f: ['Competitor pricing', 'Used to be tracked by hand'] },
      chat: { cut: ['say'], f: 'The agent writes the brief and starts on the email right from the chat' },
      hub: { in: 'say', s: ['Asset Hub', [['The library is built around how the team works, so the right asset is quick to find.'], ['AI tags each one, and you search by describing what you need.', 1]]], f: ['Image Studio', 'Gives product photos a studio finish without a shoot'] },
      apps: { cut: ['say'], f: 'Each app takes one repeated job off the team’s list' },
      studio: { in: 'f2', at: [6, 6, 2, 1], s: ['Campaign Studio', [['Campaign Studio takes one brief to every channel at once, which used to take weeks.'], ['December’s holiday campaign came together in about 15 minutes.', 1]]], f: ['Final say', 'The team’s, with every round saved as its own version'] },
      team: { cut: ['say'], put: { who: [0, 12, 2, 1] }, f: 'Taking production off the team made room for better concepts' },
      agent: { in: 'say', at: [0, 12, 2, 1], s: ['What it knows', [['The agent draws on data from across the Sally organization, so even a first draft looks and sounds like the brand.'], ['The team’s feedback goes in every week, and it works in Figma and InDesign too.', 1]]], f: ['New models', 'Added as they’re released'] } },
    spec: { to: 'agent', card: 'Claude, Gemini, Perplexity, pgvector, MCP', foot: ['Models', 'Each job goes to the one that does it best'],
      path: [['A request', 'From the platform or from Claude'], ['The agent', 'More than 80 tools'], ['The harness', 'Memory and limits around the model'], ['A second model', 'Checks copy, figures and images'], ['The team', 'Approves the work']],
      rows: [['Strategy and copy', 'Claude'], ['Search', 'Gemini, pgvector'], ['Live research', 'Perplexity'], ['Product images', 'GPT Image'], ['Video', 'Perceptron Mk1'], ['Agent access', 'MCP server with OAuth'], ['Platform', 'Python and plain JavaScript'], ['Asset Hub', 'Next.js and Supabase'], ['Hosting', 'Railway and Vercel'], ['Runs on', 'Claude Agent SDK'], ['Memory', 'Team corrections'], ['Long jobs', 'Up to an hour']] } },
  'capitan-boot-co': {
    front: { os: 'The brand ties a Western boot maker to West Texas.', stamp: 'The buffalo gives Capitan a mark that works without its name.', skull: 'The bull skull gives the brand a tougher mark for its ads and labels.', type: 'The lettering looks cut by hand, to go with boots that get worn hard.', camp: 'Setting bold marks against rugged, natural landscapes gives a Western brand its story.' },
    os: [
      ['Capitan makes Western boots.'],
      ['It needed a brand that could take as much wear as the boots do.'],
      ['The main marks are a buffalo and a bull skull, simple enough to be stamped into leather, stitched or printed.', 0, 0, 'stamp'],
      ['The type and the labels are rough and heavy to match.', 1, 1, 'type'],
      ['For the campaign I used my own photographs from a family trip to Big Bend.', 0, 2, 'camp']],
    note: ['Western boots', 'Brand, art direction and photography'],
    pages: {
      stamp: { cut: ['s'], f: 'One solid shape still reads on something as small as a hangtag' },
      skull: { cut: ['s'], f: 'The skull is easy to pick out over any background' },
      type: { s: ['The type', [['Oldman, a rough serif, gives the name its character, and Northwest, a heavy sans, keeps the labels easy to read.']]], f: ['Palette', 'Bone, tan and olive, to sit easily over the desert'] },
      camp: { cut: ['s'], f: 'The photographs show the kind of country these boots are made for' } } },
  'hill-country-oak': {
    front: { os: 'The branding for Hill Country Oakworks sells the Texas oak behind its whiskey barrels.', ref: 'The brand has the optimism of an old travel poster, with an oak where the landmark would be.', parts: 'An oak, flat color and heavy type are all the brand needs.', color: 'The colors are Texas at last light, with the nostalgia of a vintage print.', fit: 'The brand reads as clearly on a phone as it does from the highway.', type: 'Setting the name this large lets it carry a billboard, a poster or a shirt.' },
    os: [
      ['Hill Country Oakworks makes whiskey barrels from Texas oak.'],
      ['It wanted Texas heritage without the Western cliché.'],
      ['My references were mid-century travel posters and old highway signs, which could sell a place with very little.', 0, 0, 'ref'],
      ['Flat color, heavy type and the silhouette of an oak do the same for the barrels.', 1, 1, 'parts'],
      ['The branding is designed to work on billboards, posters, phones and shirts.', 0, 2, 'fit']],
    note: ['Whiskey barrels', 'Creative direction and design'],
    pages: {
      ref: { s: ['The poster', [['Every barrel starts as a Texas oak, and the poster gives the tree all the attention.']]], f: ['Texture', 'Worn, so it feels like it’s been around a while'] },
      bill: { s: ['By the road', [['Half name and half oak, the billboard gives a driver just two things to take in.']]], f: 'The warm colors stand out against a winter landscape' },
      parts: { cut: ['s'], f: 'Working from only three parts makes the next piece quick to design and easy to recognize' },
      color: { cut: ['s'], f: 'Sunburned colors and a cool teal say Texas without the red, white and blue' },
      fit: { cut: ['s'], f: 'The same three parts still work at the size of a lock screen' },
      type: { s: ['The type', [['The heavy letters feel familiar, like the old highway signs from a childhood road trip.']]], f: ['On the shirt', 'Kept simple, so people would want to wear it'] } } },
  'j-christianson': {
    front: { os: 'J. Christianson needed a name and an identity that could stretch from fashion to home goods.', mark: 'The logo can change color for each product and still be recognized.', tree: 'The tree was illustrated to go on every product, from clothing to candles.', land: 'The circles can hold a color or a landscape, which gives the brand more than one look.', fit: 'The logo is simple enough to read from across the street.' },
    os: [
      ['The brand started without a name.'],
      ['I called it J. Christianson and designed the identity from the name outward.'],
      ['The logo is four circles in mid-century earth tones, which suit clothing and home goods alike.', 0, 0, 'mark'],
      ['The tree adds a second graphic for the products, with clothing, candles and prints in mind.', 1, 1, 'tree'],
      ['Mockups of storefront signs and a billboard show how it would hold up at full size.', 0, 2, 'fit']],
    note: ['Fashion and home goods', 'Naming, logo and product graphics'],
    pages: {
      mark: { cut: ['s'], f: 'The circles and the tree suit whatever the label makes next, from kraft packaging to a canvas bag or a tee' },
      tree: { cut: ['s'], f: 'The tree brings a natural side to a brand with a modern, geometric logo' },
      window: { s: ['Framed', [['The tree and the stripes are distinctive enough to identify the brand, even with the name kept small.']]], f: 'A mockup of the print, framed on the street' },
      land: { cut: ['s'], f: 'Filled with landscapes, the logo doubles as a graphic for a shirt or a print' },
      fit: { cut: ['s'], f: 'Even at this size, the four circles can carry a sign on their own' } } },
  'amber-shockey-co': {
    front: { os: 'Three collections let a new tableware brand speak to very different tastes.', set: 'A customer could start with one dish, then mix and match the collections over time.', blue: 'Pattern on pattern makes the blue florals feel collected instead of matched.', black: 'The midnight blue linework is for someone who likes pattern more than bright color.', red: 'The red medallions are the boldest of the three, for someone who wants a statement piece.' },
    os: [
      ['Amber Shockey & Co. is a tableware startup.'],
      ['Its first three collections are blue florals, midnight linework and red medallions.', 0, 1, 'blue'],
      ['Any piece is meant to go on a table with the others.', 0, 0, 'set'],
      ['The patterns, the plates and the colors were designed together to make that work.', 1, 2, 'red']],
    note: ['Tableware', 'Pattern, product and color'],
    pages: {
      set: { s: ['The collections', [['Each one has a main and a secondary pattern, plus an accent, which gives a customer several ways to set a table.']]], f: ['Patterns', 'Peonies, halftone dots, dragon medallions'] },
      blue: { cut: ['s'], f: 'The geometric center keeps a traditional floral from feeling old-fashioned' },
      black: { s: ['Midnight linework', [['The blue is dark enough to sit under the florals or the medallions without competing.']]], f: ['Grids and halftone dots', 'A modern contrast to the florals'] },
      red: { cut: ['s'], f: 'With neutral pieces between them, the medallions and the florals can share a table' } } },
  'you-by-sally': {
    front: { os: ['You By Sally put people who wear bright hair color at the center of a national campaign.', 'It drew 79.5 million views in its first week.'], cast: 'The cast runs across age, style and job, so more customers can see themselves in it.', pair: 'The shades are from Iroiro and ion Brights, and each one is shown on a real person.', swatch: 'The swatch became the defining element of the campaign, from the storytelling to the product pages.', grid: 'Customers could go from a look they loved to the exact shades in it.' },
    os: [
      ['The campaign started with a 15-second TikTok by Heather Chelan, who had been turned down for jobs over the color of her hair.'],
      ['The brief was to make hair color something you’d be excited about.', 1],
      ['The cast included a pediatric nurse and the company’s CEO, to show that color belongs at work.', 0, 0, 'cast'],
      ['Each portrait is paired with a swatch, which ties the person’s story to a shade Sally sells.', 1, 1, 'pair'],
      ['It ran as one campaign across print, digital, social and the in⁠-⁠store signs.', 0, 2, 'grid'],
      ['Demand in the division rose 22%, and the campaign won the Shorty Award for beauty.']],
    note: ['Sally Beauty', 'Creative direction'],
    pages: {
      cast: { s: ['The cast', [['“Colored hair makes you feel young, makes you look young.”'], ['Baddie Winkle, who was 92', 1]]], f: ['The CEO', 'Wore a suit to show that colored hair can be professional'] },
      pair: { cut: ['s'], f: ['Heather Chelan', '“I use color to express myself and stay as true to myself as possible.”'] },
      swatch: { s: ['Oversized swatches', [['Big, thick strokes of color have as much personality as the people wearing it.']]], f: ['The campaign logo', 'The name is on a swatch, so you know right away it’s about color'] },
      grid: { s: ['Phone to store', [['Customers got to know the person first, which made the color about self-expression before it was about a sale.']]], f: ['Hot pink and cyan', 'Bright enough to hold up next to the hair'] } } },
  'cosmo-prof': {
    front: { os: ['A redesign and a new image direction brought Cosmo Prof up to date for working stylists.', 'Engagement rose 12% after launch.'], photo: 'New photography makes the site feel as current as the stylists who shop it.', frame: 'One set of photos serves the whole site, from a thumbnail to a full-width banner.', home: 'The homepage leads with what’s new, so stylists can keep up with the season.', pros: 'Stylists can learn from a video and shop it in the same place.', phone: 'Stylists get the full site on a phone, wherever they’re working.' },
    os: [
      ['Cosmo Prof sells salon supplies to working stylists.'],
      ['The website worked, but it looked dated.', 1],
      ['New photography came first, and it set the look of the site.', 0, 0, 'photo'],
      ['Stylists who sign in see a homepage made for them.', 0, 1, 'home'],
      ['Promotions, brand campaigns and education share one set of templates, which lets the team change the message without starting a new design.', 1, 2, 'frame'],
      ['Soft neutrals and black keep the attention on the products.']],
    note: ['Professional beauty', 'Art direction, brand and website'],
    pages: {
      photo: { s: ['The photography', [['High contrast light and hard shadows give everyday salon products some presence.']]], f: ['Backgrounds', 'Kept simple, so the color comes from the product'] },
      frame: { cut: ['s'], f: 'The drops are a graphic element that gives a simple product shot an editorial feel' },
      home: { s: ['The homepage', [['New brands and products come first, so stylists find them on the way to a routine order.']]], f: ['Header', 'Scaled back to let the story come through'] },
      pros: { cut: ['s'], f: 'Shoppable video makes it easy to buy what’s on screen' },
      phone: { s: ['On the phone', [['Full bleed imagery tells an impactful story, even on a small screen.']]], f: ['The catalog', 'One column, to keep the products large'] } } },
  'neiman-marcus': {
    front: { os: 'InSite brought fashion editorial to NeimanMarcus.com and made it easy to shop.', names: 'Big type is treated as art, so a designer’s name gets as much attention as the clothes.', color: 'Color and whimsy are defining traits of Neiman Marcus, so the stories leaned into both.', type: 'The design could go from minimal to maximal, depending on the brand or the story.', wear: 'A mix-and-match equation shows customers how to build the outfit themselves.' },
    os: [
      ['The editorial book was a foundation of the Neiman Marcus brand.'],
      ['InSite brought that kind of storytelling online, designed for the screen first.', 1],
      ['I led the program, and each quarter we set the story calendar with the merchant team.'],
      ['Then we wrote, shot and designed each story, starting with the concept and the headline.', 1, 0, 'type'],
      ['Everything was shot in the studio, and color set the scene.', 0, 1, 'color'],
      ['We made hundreds of stories, and no two were alike.', 0, 2, 'wear'],
      ['Each one was curated and crafted as its own piece of fashion art. This is only a handful of them.', 1]],
    note: ['Neiman Marcus', 'Design and art direction'],
    pages: {
      names: { s: ['Designer names', [['Each name is set in its own way, so the type says something about the designer before the copy does.']]], f: ['The designers', 'Rag & Bone, Helmut Lang, Theyskens’ Theory, Kelly Wearstler and Derek Lam'] },
      color: { cut: ['s'], put: { b: [0, 12, 2, 1] }, f: 'Bold color keeps luxury fashion from taking itself too seriously' },
      type: { s: ['The type', [['A quiet concept calls for restraint, and a bold one lets the type get loud.']]], f: ['The range', '“Minimalism,” “Classic Beauty,” “The Socialite” and “The Rocker”'] },
      wear: { cut: ['s'], f: 'A structured layout keeps the focus on how the pieces work together' } } },
  'robert-rodriguez': {
    front: { os: 'One afternoon of shooting turned the ’80s mall portrait into a high-fashion campaign for Neiman Marcus.', shoot: 'Four portraits in two looks were enough to fill every layout.', layer: 'Layering the portraits was the concept, and the whole shoot was planned around it.', color: 'The gradients recall the airbrushed backdrops everyone posed in front of at the mall.', type: 'The lettering turns the designer’s name into a piece of art.', run: 'The campaign ran online, on social and in print at Neiman Marcus stores.' },
    os: [
      ['Neiman Marcus wanted a full campaign for Robert Rodriguez, with only an afternoon to shoot it.'],
      ['My idea came from the mall portrait studios of the ’80s.', 0, 1, 'color'],
      ['The nostalgia is a little tongue-in-cheek, and the clothes still look like high fashion.', 1],
      ['Every layout was settled before anyone got to the studio.', 0, 0, 'shoot'],
      ['The same few pictures carried the whole campaign.', 0, 2, 'run']],
    note: ['Neiman Marcus', 'Concept, art direction and design'],
    pages: {
      shoot: { s: ['The shoot', [['Each portrait was shot for a layout we’d already designed.']]], f: ['On set', 'One model and two backdrops'] },
      layer: { cut: ['s', 'b', 'c'], f: 'The wide shot shows the outfit, and the close-up brings in the attitude' },
      color: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'Soft focus, big hair and a fan give the collection some nostalgia without turning it into a costume' },
      type: { cut: ['s'], f: 'Archer, set very thin, keeps the mood of the pictures soft' },
      run: { s: ['In stores', [['Framed on a wall, the poster brings back the portraits families took home from the mall.']]], f: ['Online', 'The email used the same portraits'] } } },
  'loved-by-nordstrom': {
    front: { os: 'The campaign gave smaller designer labels a place in front of Nordstrom’s customers.', heart: 'The heart makes each tile feel like a recommendation instead of an ad.', tile: 'One design gives very different labels a way to work together or on their own.', tier: 'The lead spot went to one label at a time, which gave it the kind of attention a big brand gets.', place: 'Customers could come across the same label on Instagram, in email and in a store.' },
    os: [
      ['Nordstrom wanted its smaller designer labels noticed, in stores and online.'],
      ['My idea was to borrow the heart from Instagram and build the campaign on it.', 0, 0, 'heart'],
      ['The labels supplied their own photography, and a frame that looks like a social post held it together.', 1, 1, 'tile'],
      ['Merchandisers could mix and match, and add new labels every week without a new shoot.'],
      ['The campaign ran for two years and had the second-highest engagement in Nordstrom’s CRM program.', 0, 2, 'place']],
    note: ['Nordstrom', 'Creative direction and design'],
    pages: {
      heart: { s: ['The heart', [['Customers already used a heart to say they loved something, so the campaign needed no explaining.']]], f: ['Top of each tile', 'The label’s name leads to build awareness, with Nordstrom as the anchor'] },
      tile: { cut: ['s'], f: 'Any mix of tiles still looks like one campaign, however different the photography is' },
      tier: { s: ['The lead spot', [['A bigger picture and a tighter crop help a customer remember the label.']]], f: ['TIBI', 'The fur coat and the portrait ran at full-page size'] },
      place: { cut: ['s'], put: { b: [0, 12, 2, 1] }, f: 'The campaign page gives a small label room to tell its story' } } },
  'jeffrey-ecommerce': {
    front: { os: ['The first online store brought Jeffrey New York to customers who couldn’t visit in person.', 'Demand rose by $5 million.'], home: 'Keeping the homepage clean and full width lets Jeffrey’s fun, whimsical style take over.', floor: 'The site can flex with a new season or a new trend, the same way the store does.', pdp: 'The product pages are minimal, so nothing distracts from the designer’s work.', mark: 'A consistent logo, type and grid leave room for each designer’s own style.' },
    os: [
      ['The store felt like a gallery with a playful side, and the site had to feel that way too.'],
      ['I built the strategy with the buying team and pitched it to Jeffrey himself.'],
      ['Designers and their stories come first, so customers get to know a collection before they shop it.', 1, 0, 'home'],
      ['Jeffrey’s brand, site and templates were designed together as one creative system.', 0, 2, 'mark'],
      ['Merchandising used the templates to put up new stories every week.', 1, 1, 'floor'],
      ['The site put Jeffrey on the map across the country.']],
    note: ['Jeffrey New York', 'Strategy, brand and design'],
    pages: {
      home: { s: ['The homepage', [['Dries Van Noten, Valentino, Vetements and Loewe each had the homepage to themselves, like an art installation in a store window.']]], f: ['“Candy Crush”', 'The store’s own story, about shoes'] },
      floor: { cut: ['s'], f: 'Stories on shoes, dresses and bags let customers shop Jeffrey’s edit' },
      pdp: { s: ['Product pages', [['The clothes are shown large, so customers focus on the piece before the details.']]], f: ['Prototyped', 'Every interaction, before development'] },
      mark: { cut: ['s'], put: { b: [0, 12, 0, 2], a: [0, 12, 2, 1] }, f: 'The only accent color is Jeffrey’s bold yellow, so the photography stands out' } } },
  'jeffrey-spring': {
    front: { os: 'The campaign gave Jeffrey New York a full spring launch on a small budget.', leaf: 'Oversized leaves were the concept that tied the whole season together.', swap: 'One style and layout gives three very different designers the same amount of room.', size: 'Product photography and leaves, laid out like a magazine story, made the launch feel much bigger.' },
    os: [
      ['This was one of Jeffrey New York’s first spring launches, and the budget was small.'],
      ['The goal was to elevate the brand with what we had.', 1],
      ['A backdrop of leaves says spring at a glance.', 0, 0, 'leaf'],
      ['JW Anderson, Valentino and Simone Rocha each had their own story within it.', 0, 1, 'swap'],
      ['It ran all spring in email, on the homepage and on social.', 1, 2, 'size']],
    note: ['Jeffrey New York', 'Art direction and design'],
    pages: {
      leaf: { s: ['The leaves', [['At this size, the leaves do the work of a location.']]], f: ['The plants', 'Monstera and palm'] },
      swap: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'Changing the crop and the color makes one backdrop feel like three stories' },
      size: { s: ['Phone and desktop', [['Big leaves and simple type let the campaign work across every device size.']]], f: ['One typeface', 'Saving the italic for the wordmark keeps Jeffrey’s name distinct'] } } },
  'hill-country-bath': {
    front: { os: 'This primary bath is designed to be used, with a vanity for each of the people who share it.', lived: 'Rough clay and aged brass keep a new bath from feeling like a hotel.', marble: 'Mixing the sizes and shapes of the marble gives the shower a character all its own.', hers: 'At her vanity, the morning sun brings out every texture, from the marble to the shiplap.', house: 'The bath and the kitchen are designed to feel like one house.' },
    os: [
      ['I wanted this room to look lived in from the first day.'],
      ['The counters, the shower and the floor are all the same marble, cut differently to set each one apart.', 0, 0, 'marble'],
      ['Antiques and vintage rugs bring in a mix of textures and styles.', 0, 1, 'lived'],
      ['I also designed the kitchen and the living room in this house.', 1, 2, 'house']],
    note: ['Texas Hill Country', 'Interior design'],
    pages: {
      lived: { s: ['Lived in', [['The rugs, the valet stand and the painting give a brand-new room some history.']]], f: ['The valet stand', 'From an antique shop'] },
      marble: { cut: ['s', 'd'], put: { a: [0, 4, 0, 3], b: [4, 4, 0, 3], c: [8, 4, 0, 3] }, f: 'Slabs on the counters, strips and hexagons in the shower' },
      morning: { f: 'Facing the vanity east means getting ready in daylight' },
      hers: { s: ['Her vanity', [['The globe sconces are hung at just the right height to light your face in the mirror.']]], f: ['Faucets', 'Mounted on the wall, which keeps the counter clear'] },
      his: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'His vanity looks vintage and works like a modern one' },
      house: { s: ['Two rooms over', [['One color palette connects the whole house, from the kitchen’s deep green to the lighter sage in here.']]], f: ['In both rooms', 'Shiplap and a wood ceiling'] } } },
  'hill-country-living': {
    label: { wall: 'The fireplace wall' },
    front: { os: 'The living room is designed for spending time together, with the kitchen on one side and the fire on the other.', wall: 'The TV is framed like the paintings beside it, which lets the stone and the art lead the room.', age: 'Keeping the walls and ceiling plain lets the natural materials bring in the warmth.', shelf: 'A record player and a shelf of vinyl make it a room to spend the evening in.', window: 'Two chairs turned toward each other give the big room a smaller place to talk.', open: 'Opening the living room to the kitchen keeps everyone together.' },
    os: [
      ['Nothing in this room was bought as a set.'],
      ['Each piece was chosen for how it will wear, from the reclaimed pine floor to the leather sofa.', 0, 0, 'age'],
      ['Family heirlooms mixed in with the new pieces keep it personal.', 1, 1, 'wall'],
      ['I designed the room, planned it with the builder and saw it through installation.']],
    note: ['Texas Hill Country', 'Interior design and installation'],
    pages: {
      wall: { s: ['The fireplace wall', [['Against rough limestone, the gilded frames feel relaxed instead of formal.']]], f: ['On the right', 'An original painting by President Eisenhower'] },
      age: { cut: ['s'], put: { a: [0, 6, 0, 1.5], b: [6, 6, 0, 1.5], c: [0, 6, 1.5, 1.5], d: [6, 6, 1.5, 1.5] }, f: 'Pine from the 1950s makes the new materials feel settled from the start' },
      shelf: { cut: ['s'], f: ['The records', 'Kept out where anyone can pick what plays next'] },
      window: { cut: ['s'], put: { b: [7, 5, 0, 3] }, f: 'The side table is a 1930s shoe salesman’s stool' },
      open: { s: ['The kitchen side', [['The two rooms were designed together, and the kitchen’s green cabinets are the backdrop for this one.']]], f: ['In both rooms', 'Brass and leather, to tie them together'] } } },
  'fairview-bedroom': {
    front: { os: 'The primary suite at The Fairview is designed as one space, from the bed to the copper tub.', violet: 'One deep color on every wall gives a big bedroom some glamour and keeps it cozy.', high: 'Exposed wood beams give a tall white ceiling some dimension and texture.', texture: 'Texture gives the room interest without adding more color.', bath: 'Picket tile carries the bedroom’s dark color into the bath and adds some pattern.' },
    os: [
      ['I started with one wall color, charcoal violet, and designed the whole suite around it.', 0, 0, 'violet'],
      ['Blues, grays and warm metals keep the furniture in the same family.', 1, undefined, 'texture'],
      ['It’s a dark color, but the vaulted ceiling and a wall of windows facing the trees let in plenty of light.', 0, 1, 'high'],
      ['The double doors frame the copper tub, so it’s part of the view from the bedroom.', 1, 2, 'bath'],
      ['I picked out the featured finishes in the bedroom and the bath.']],
    note: ['The Fairview', 'Interior design'],
    pages: {
      violet: { s: ['Charcoal violet', [['The color shifts with the light, which keeps a dark room from feeling flat.']]], f: ['Picked to go with it', 'The velvet headboard and the faux fur'] },
      high: { cut: ['s'], put: { b: [6, 6, 0, 2], n: [6, 6, 2, 1] }, f: 'The chandelier is large enough to hold its own under a fourteen-foot ceiling' },
      texture: { s: ['Texture', [['Keeping the palette tight puts the attention on the velvet, bouclé and marble.']]], f: ['The sofa', 'A quiet spot by the fire to get away and read'] },
      bath: { cut: ['s'], f: 'The copper brings some warmth to the picket tile' } } },
  'fairview-sitting': {
    front: { os: 'This sitting room at The Fairview is designed for good company.', chairs: 'Pulling the chairs in around the fire keeps the focus on the conversation.', fire: 'Taking the stone all the way up to the ceiling anchors the room.', four: 'Mixing rough stone with soft velvet and aged brass gives a quiet palette some depth.', corner: 'With the bar just a few steps away, everyone stays in the moment.' },
    os: [
      ['I left the TV out on purpose, so people come in here to sit by the fire and talk.', 0, 0, 'fire'],
      ['All four chairs swivel, toward the fire or toward whoever’s talking.', 1, 1, 'chairs'],
      ['The materials are simple, just stone, velvet, brass and oak.', 0, 2, 'four'],
      ['It’s formal and a little glam, but you’d still want to spend the whole evening here.', 1],
      ['I was also on site to oversee the installation and see it all come together.']],
    note: ['The Fairview', 'Interior design'],
    pages: {
      chairs: { s: ['Four chairs', [['Dark velvet picks up the firelight and makes a formal room feel warmer.']]], f: ['Ceiling beams', 'Painted the same charcoal'] },
      fire: { cut: ['s'], f: 'The round mirror adds a contrasting shape to all those straight lines of stone' },
      four: { s: ['Four materials', [['Brass with a softer finish gives the room some glow without feeling flashy.']]], f: ['Behind the chairs', 'One large painting, to balance the stone'] },
      corner: { cut: ['s'], f: 'Pampas grass softens a corner full of black iron and hard edges' } } },
  'fairview-entry': {
    label: { before: 'Vintage' },
    front: { os: 'The entry at The Fairview is designed around natural light.', doors: 'Doors this tall make a grand entrance, and the slim black iron keeps it modern.', light: 'Keeping the floor clear lets the morning sun reach all the way into the house.', before: 'The fade in a vintage rug keeps a formal entry from feeling too precious.', bench: 'One bench mixes leather, fur, metal and a woven basket to make a tall entry feel inviting.' },
    os: [
      ['With two stories of iron and glass, the entry didn’t need much.', 0, 0, 'doors'],
      ['I kept the rest simple and let the doors be the focus.', 1, undefined, 'light'],
      ['The rug is a vintage find, in an indigo that’s faded to a soft gray.', 0, 1, 'before'],
      ['You usually come home with your hands full, so there’s a bench right by the door.', 0, 2, 'bench'],
      ['I designed the sitting room and the primary suite in this house too.', 1]],
    note: ['The Fairview', 'Interior design'],
    pages: {
      doors: { s: ['The doors', [['Centering the rug and pendant on the doors gives such a tall space a calm symmetry.']]], f: ['Floor', 'White oak, from the doors through the house'] },
      light: { cut: ['s'], put: { b: [0, 6, 2, 1], c: [6, 6, 2, 1] }, f: 'A warm wall color takes in the morning sun without any glare' },
      before: { s: ['The rug', [['The dark wool grounds the natural white oak floor and still leaves most of it showing.']]], f: ['Over the bench', 'Slatted wood, to warm up all that iron and glass'] },
      bench: { cut: ['s'], f: 'The basket underneath gives shoes a place to go' } } },
  chalet: {
    front: { os: 'The redesign opens a 1968 chalet up to its view of the trees.', trees: 'Opening up the main floor brings the outdoors in, like an upscale treehouse.', frame: 'The wood plank ceiling keeps the house feeling like a cabin.', mix: 'The antlers were shed by reindeer at a local rescue, and they give the room a softer, lived-in feel.', ext: 'Going dark on the siding and white on the railings made a dated house feel like a mountain chalet.', kit: 'The timber post brings some age and character to a new kitchen.' },
    os: [
      ['The house still had its blue carpet and hadn’t been updated since the ’90s.'],
      ['We took it down to the studs, kept the structure and rebuilt everything else.', 0, 0, 'ext'],
      ['I extended the main floor toward the trees to make room for a wall of glass doors.', 0, 1, 'trees'],
      ['The furniture is part cabin and part mid-century, like the house.', 1, 2, 'mix'],
      ['I worked on it from the first plans until the last piece went in.']],
    note: ['Built in 1968', 'Interior and exterior design'],
    pages: {
      trees: { s: ['The view', [['Simple, minimal furniture lets your eye go straight to the trees.']]], f: ['The new space', 'Mostly from reworking the deck'] },
      frame: { cut: ['s'], f: 'The sputnik chandelier brings back the era the house was built in' },
      mix: { cut: ['t'], at: [0, 12, 2, 1], s: ['Cabin and mid-century', [['The Malm fireplace and the dining set suit the age of the house, so they look like they’ve always been here.']]], f: ['Walnut', 'Used throughout to ground a bright, open room'] },
      ext: { cut: ['s'], f: 'String lights make the patio somewhere to be after dark' },
      kit: { s: ['The kitchen', [['Classic white cabinets and subway tile leave the attention on timber reclaimed from the 1950s.']]], f: ['Floor', 'Reclaimed pine, the same as the living room'] } } },
  'floor-and-decor': {
    front: { os: 'Three bathrooms from one palette earned me Designer of the Quarter at Floor & Decor.', board: 'Starting from one moodboard keeps three very different rooms related.', south: 'The matte black tub looks softer next to brick and warm oak.', farm: 'Plain shiplap lets the patterned floor be the busiest thing in the room.', glam: 'The brass urchin light brings some warmth to a full wall of marble.' },
    os: [
      ['I designed three bathrooms at once, an urban southwest, a modern farmhouse and a quiet glam.', 0, 0, 'farm'],
      ['They share one palette of marble, white oak and classic tile.', 0, 1, 'board'],
      ['Changing the proportions and the fixtures gives each one its own personality.', 1],
      ['Floor & Decor featured the work in its summer catalog and on its website.', 0, 2, 'glam']],
    note: ['Floor & Decor', 'Interior design and materials'],
    pages: {
      board: { s: ['One palette', [['Picking the stone, wood and metal side by side took out the guesswork before any room was drawn.']]], f: ['Tile', 'Hex, star and patterned, to set the rooms apart'] },
      farm: { cut: ['s'], f: 'Shiplap, marble and reclaimed wood make a new bathroom look older than it is' },
      glam: { s: ['Quiet glam', [['The walls are all one marble, which lets the floor and the light stand out.']]], f: ['Floor', 'Star tile, for some pattern under all that marble'] } } },
  'nordstrom-personalization': {
    front: { os: ['Working with Nordstrom’s content framework, this system put the most relevant stories in front of each customer.', 'It brought in $1.7 million in added demand.'], tiles: 'Keeping it to three tile shapes made the system simple enough to use on every page.', shop: 'Each shopper gets different stories, and every page still looks like Nordstrom.', phone: 'The tiles restack to fit any screen, so customers get personalized content on every device.', prod: 'Consistent photography lets any product sit next to any other.' },
    os: [
      ['Nordstrom needed to personalize for millions of customers and still feel on brand and editorial.'],
      ['The answer was a content system that could build a different page for every customer from one set of tiles.', 0, 0, 'tiles'],
      ['Stories, brand features and buyers’ picks change with the customer, and the design holds them together.', 1, 1, 'shop'],
      ['It also changed how we shot products, so one photo could work anywhere on the site.', 0, 2],
      ['The same shoe could run in a fashion story one day and a sale the next.', 1]],
    note: ['Nordstrom', 'Design direction and photography'],
    pages: {
      tiles: { s: ['Three tile shapes', [['With strict rules for combining them, a page put together by data still looks designed.']]], f: ['The shapes', 'Hero, vertical and square'] },
      shop: { cut: ['s'], f: 'The system could serve three very different shoppers without a new design for each one' },
      phone: { s: ['On the phone', [['The content system is flexible enough to take the same stories from a desktop to a phone.']]], f: ['At the top', 'One large picture, to keep it feeling editorial'] },
      prod: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'White backgrounds and straight-on angles let one photo lead a story or sit in a grid' } },
    spec: { to: 'prod', card: 'Three tile shapes, one photo library, Nordstrom CMS', foot: ['To lay out a page', 'An afternoon, for any merchandiser'],
      path: [['The photo library', 'Every tile draws from it'], ['The tiles', 'Each shape has its own job'], ['The rules', 'How the shapes go together'], ['The customer', 'Decides which stories come up'], ['The page', 'Put together by merchandising']],
      rows: [['Each photo', 'Works as a story or a listing'], ['Square', 'Products'], ['Hero', 'Photography'], ['Vertical', 'Either one'], ['Homepages', 'Young, designer and men’s'], ['Published in', 'Nordstrom CMS'], ['Email', 'Campaigns'], ['Website', 'Category pages']] } },

  'nordstrom-framework': {
    front: { os: ['Nordstrom’s content framework gave every story a section, so customers could find what they wanted.', 'Content engagement rose 22% over two years.'], pile: 'Customers were missing the stories most relevant to them on a homepage with no sections.', names: 'Each section is a small brand of its own. The wordmark and icon make it easy to spot on the homepage or in an email.', use: 'Customers could follow a section from the site to their email.', plan: 'The section names became how three teams planned and talked about their work.' },
    os: [
      ['Nordstrom was publishing more stories than customers could follow.'],
      ['Three teams were filling one homepage without a shared plan.', 1, undefined, 'pile'],
      ['I borrowed an idea from editorial magazines, three branded sections, and pitched it to every team.', 0, 0, 'names'],
      ['A section could lead a homepage, an email or a whole landing page.', 1, 1, 'use'],
      ['It worked with Nordstrom’s personalization system, which matched the stories to each customer.', 1],
      ['Conversion rose 4%, and people stayed longer on the site and in the app.', 0, 2, 'plan']],
    note: ['Nordstrom', 'Strategy and design'],
    pages: {
      pile: { s: ['Before', [['New arrivals, brand launches and seasonal stories all competed for the same space.']]], f: ['Teams', 'Merchandising, marketing and editorial'] },
      names: { cut: ['s'], put: { a: [0, 6, 0, 3], c: [6, 6, 1, 1], d: [6, 6, 2, 1] }, f: 'Each name covers one kind of story, so customers know where to look' },
      use: { s: ['In use', [['Customers could go to What’s Now for new arrivals, On Our List for seasonal picks and Wear to Where for occasion dressing.']]], f: ['Typeface', 'The same for all three, so they read as a family'] },
      plan: { s: ['Two years on', [['Each brief named its section, which settled where a story would run before the work began.']]], f: ['On the phone', 'The same three sections'] } } },
  'nordstrom-beauty': {
    front: { os: 'The beauty hub let Nordstrom’s customers read about a product, try it on and buy it in one place.', hub: 'Three story ideas, each built as a template, keep the hub fresh without starting over each week.', try: 'Virtual try-on helps customers choose a lipstick they can’t test in person.', draw: 'Customers can shop while they’re still reading a story or playing with a shade.', num: 'Adds to bag rose 12% over a four-week test.' },
    os: [
      ['New beauty products launch every week, and the stories had to keep up.'],
      ['Templates let merchandising update a story without a designer.', 0, 0, 'hub'],
      ['Customers could try on a lipstick with a selfie and add it to the bag from there.', 0, 1, 'try'],
      ['Products open in a drawer beside the story.', 0, 2, 'draw'],
      ['The layouts ran for three seasons before anyone asked for a change.', 1]],
    note: ['Nordstrom', 'Design direction'],
    pages: {
      hub: { s: ['The templates', [['Products update dynamically: merchandising picks a new one, and its price, description and picture come with it.']]], f: ['Stories', '“Lips That Pop” and “Get That Glow”'] },
      try: { cut: ['s'], f: 'Every shade is one Nordstrom sold, so customers could buy exactly what they tried' },
      draw: { s: ['The drawer', [['Reviews, price and sizes are accessible right from the story, which saves a trip to the product page.']]], f: ['Measured', 'Adds to bag for each story, to see what was working'] } },
    spec: { to: 'draw', card: 'A try-on component, live product data, Nordstrom CMS', foot: ['After you pick a shade', 'Its reviews, price and add to bag come up'],
      path: [['The catalog', 'Fills in every product'], ['The templates', 'Merchandising picks the products'], ['The try-on', 'A selfie and a strip of color'], ['The drawer', 'Slides in from the side'], ['The numbers', 'Taken inside each story']],
      rows: [['Published in', 'Nordstrom CMS'], ['Photo', 'New, or from a Style Profile'], ['Component', 'Reusable for eyes, cheeks and nails'], ['Story behind it', 'Stays on screen'], ['Also tracked', 'Time on page and scroll depth'], ['Front end', 'HTML, CSS and JavaScript']] } },

  'big-bend': {
    front: { os: 'A few photographs from this family trip became the backdrop for a boot campaign.', park: 'The largest national park in Texas gives the photographs their sense of open space.', canyon: 'The canyon walls show how small you feel standing next to them.', plants: 'The close-ups add texture to a series of wide landscapes.', used: 'Pictures from a real trip give the campaign a setting that doesn’t feel staged.' },
    os: [
      ['We went through Big Bend and up to Marfa, and I had my camera with me.', 0, 0, 'park'],
      ['Parts of “No Country for Old Men” and “There Will Be Blood” were filmed out there, and you can see why.', 1],
      ['Later, Capitan Boot Co. needed the West Texas desert behind its boots, and I already had it.'],
      ['I used a few of these, with the logo on top.', 1, 1, 'used'],
      ['Prada Marfa is in here too, a sculpture of a store on the side of U.S. 90.']],
    note: ['West Texas', 'Photography'],
    pages: {
      park: { s: ['Big Bend', [['It’s one of the least visited national parks in the country.']]], f: ['Mountains', 'The Chisos'] },
      canyon: { cut: ['s'], f: 'Santa Elena Canyon, where the Rio Grande separates Texas from Mexico' },
      plants: { s: ['Up close', [['Getting in close shows how much manages to grow in a desert this dry.']]], f: ['Camera', 'Fuji X-T30, with a 35mm lens'] },
      used: { cut: ['s'], f: 'The campaign didn’t need a shoot of its own' } } },
  'black-white-type': {
    front: { os: 'These three prints started as a way to see how far lettering could go without color, photographs or gradients.', set: 'Six patterns set the limits, and each print pushes them somewhere different.', fancy: 'Cropping the type creates a push and pull between the letters and the open space.', step: 'The letters are stacked until the phrase becomes art.', jack: 'Leaving some strokes empty makes the filled ones stand out.', scale: 'The patterns work as a system. Changing the scale keeps it from getting repetitive.' },
    os: [
      ['There was no client and no deadline, only the limits I set for myself.'],
      ['Setting them was most of the work: black ink, white paper and six simple patterns.', 0, 0, 'set'],
      ['With so few parts, all of the variety has to come from scale and layering.', 1, 1, 'scale']],
    note: ['Personal project', 'Lettering and pattern'],
    pages: {
      set: { s: ['The patterns', [['Leaving color out keeps the focus on the letters and the shapes inside them.']]], f: ['The pattern library', 'Twelve tiles, made to mix and match'] },
      wood: { f: '“The fancy” is built from the same set of patterns as the other two prints' },
      bench: { f: '“Highball stepper” is about Jack White’s album “Lazaretto”' },
      fancy: { cut: ['s'], put: { b: [8, 4, 0, 3] }, f: 'In “The fancy,” the lettering and the patterns are the artwork' },
      step: { s: ['“Highball stepper”', [['The letters are packed tight, and a change of pattern keeps each one readable.']]], f: ['In one word', 'Serif, script and slab letters'] },
      jack: { cut: ['s'], put: { b: [8, 4, 0, 3] }, f: 'Overlapping the letters in “Jack white” makes one new shape out of four' },
      scale: { words: { b: [['A shape in its own right', 'The dots at full size']] }, s: ['Scale', [['Using the same dots in the background and in the letters ties the whole sheet together.']]], f: ['With the limits set', 'The rest was a lot of fun to make'] } } },
  'branding-graphics': {
    front: { os: 'Every piece here is unique to the brand or the story it was made for.', sleeve: 'The covers go from folk to pop to ambient, and each has a distinct look and feel that belongs to its music.', poster: 'Mixing photography, pattern, gradients and blending modes turns a poster into a story or a piece of art.', window: 'Bokeh photography becomes the art in the window and sets the mood for a brand’s story.', logo: 'Each logo was drawn from scratch to suit its client, from a DJ to a fashion collective.' },
    os: [
      ['The work shows a range of styles and techniques, chosen for what each project needed.'],
      ['Some of it was shot on film and some was drawn by hand.', 0, 2, 'window'],
      ['I did the type, the photography and the drawing myself.', 0, 0, 'sleeve'],
      ['The logos are for a fashion collective, a DJ, a lifestyle brand and many others.', 0, 1, 'logo'],
      ['Some had a client and a deadline, and some were for friends starting something new.', 1]],
    note: ['Since 2008', 'Graphic design and photography'],
    pages: {
      sleeve: { cut: ['s'], f: 'Each one had to read at vinyl size and survive as a thumbnail' },
      poster: { cut: ['s'], f: 'Layering photographs and patterns gives the prints their texture' },
      window: { s: ['The window', [['Lights shot out of focus become color and shape, simple enough to fill a whole window.']]], f: ['“Bokeh’s Fall”', 'A concept for a fall window, dark enough to glow at night'] },
      logo: { cut: ['s'], f: 'Botanicals for Spear Collective, halftone dots for DJ MIA, a bird for Hey SD and a planet for Okina' } } },
  arc: {
    label: { scan: 'Scan', value: 'Value', cover: 'Coverage', time: 'Time', made: 'The build' },
    front: { os: 'Try listing everything in your living room. A.R.C. is an iPhone app that does it for the whole house, then checks whether your insurance covers it.', scan: 'You hold up your phone, and the app writes the list.', value: 'The app adds up every room, and you can see which one is worth the most.', cover: 'You pick a coverage amount when you buy the policy, and then you keep buying things.', time: 'Doing this by hand takes so long that hardly anyone finishes.', made: 'I built it to document my own house, then put it on the App Store.' },
    os: [
      ['If our house had burned down, I couldn’t have proved to the insurance company what was in it.'],
      ['I downloaded every home inventory app I could find, and they all wanted me to type in everything we owned.', 1],
      ['A.R.C. uses the camera.', 0, 0, 'scan'],
      ['You walk through the house with your phone, and it lists what’s there and what it would cost to replace.'],
      ['Then it checks the total against your policy.', 1, 1, 'cover'],
      ['I didn’t have an engineering team. I made the decisions, and Claude wrote the code.', 0, 2, 'made'],
      ['Ten weeks after I had the idea, it was on the App Store.', 1]],
    note: ['iPhone app', 'On the <a href="https://apps.apple.com/us/app/a-r-c-home-inventory-ai/id6762497959" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px">App Store</a>'],
    pages: {
      scan: { s: ['Scan', [['You take a photo or a video of the room, and AI names what it sees.'], ['It isn’t always right. You look over the list and fix what it got wrong.', 1]]], f: ['It also notes', 'The material, the style and the condition'] },
      value: { cut: ['s'], put: { b: [7, 5, 0, 3] }, f: 'Every price is what you’d pay to replace the item today, even if you bought it ten years ago' },
      cover: { s: ['Coverage', [['If you’re short, the app tells you by how much, in dollars.'], ['It also makes a PDF of everything, with photos, for your insurance agent.', 1]]], f: ['This sample home', '$11,630 short'] },
      time: { cut: ['s'], put: { a: [0, 12, 0, 3] }, f: 'A 16-room house takes about two hours. By hand, that’s every weekend for two to three months.' },
      made: { s: ['The build', [['None of this worked unless AI could recognize things in an ordinary phone photo. I spent two weeks finding out, before I designed a single screen. It could, with a few caveats, and they shaped how the app works.']]], f: ['Weeks three to ten', 'Design, code, brand and launch'] } },
    spec: { to: 'made', card: 'Claude Sonnet 5.5, Perceptron Mk1, React, Supabase', foot: ['After each scan', 'You check the list and correct it if needed'],
      path: [['The phone', 'A photo, or a sweep of the room'], ['A vision model', 'Claude for photos, Mk1 for video'], ['The list', 'Name, material, condition, price'], ['The policy check', 'The total against the limit'], ['The report', 'For the insurance agent']],
      rows: [['Photo recognition', 'Claude Sonnet 5.5'], ['Video recognition', 'Perceptron Mk1'], ['iPhone app', 'React and TypeScript in Capacitor'], ['Server', 'Node and Express'], ['Database', 'Postgres on Supabase'], ['Item categories', '13, sorted the way claims are'], ['Reports', 'PDF and spreadsheet'], ['Hosting', 'Railway'], ['Built with', 'Claude Code']] } },
  dsc: {
    front: { os: 'One app replaced the texts, emails and phone messages a North Texas gym was running on.', ask: 'Athletes can ask for a session from their own Claude, ChatGPT or Gemini account.', ok: 'AI handles the back and forth, so the owner stays in control without managing every message.', week: 'Scheduling a month takes the owner one sentence.', app: 'Athletes always know when they train next.', site: 'The website sells the gym on its high-end equipment, its training technology and a brand to match.' },
    os: [
      ['Dallas Sport Collective had grown to more than a hundred athletes and ran on notes, texts, emails, phone messages and several apps with monthly fees.'],
      ['I built one app that handles sign-ups, waivers, scheduling and invoicing.', 0, 0, 'app'],
      ['The owner runs the schedule by typing or talking to an AI.', 0, undefined, 'week'],
      ['Athletes can ask their own AI what’s open and request a time.', 1, 1, 'ask'],
      ['Nothing is booked until the owner approves it.', 0, undefined, 'ok'],
      ['The gym’s brand and website were designed along with it.', 0, 2, 'site']],
    note: ['Celina and McKinney, Texas', 'Brand, website and app'],
    pages: {
      ask: { put: { b: [7, 5, 0, 1] }, face: { s: ['ask', [7, 5, 1, 2]] }, f: 'Athletes can check what’s open at any hour without texting the owner' },
      ok: { s: ['One tap', [['Requests land in one queue, so none of them get lost in a text thread.'], ['The athlete hears back as soon as it’s approved.', 1]]], f: ['Schedule questions', 'Answered by the AI right away'] },
      week: { cut: ['s'], put: { a: [7, 5, 0, 3] }, f: 'The AI works around the sessions already on the calendar' },
      app: { s: ['The athlete app', [['New athletes can sign up, sign the waiver and get a trainer in one place.'], ['After that, the app keeps their sessions and requests together.', 1]]], f: ['Programs', 'NFL Combine prep, prenatal fitness, physical therapy'] },
      site: { cut: ['s'], put: { a: [0, 12, 2, 1] }, f: 'The photography shows state-of-the-art machines at work, so athletes can see how the gym will give them an edge' } },
    spec: { to: 'site', card: 'Next.js, Postgres, Claude, MCP', foot: ['Booking rules', 'Set by the owner in the app'],
      path: [['The athlete’s AI', 'Claude, ChatGPT or Gemini'], ['The gym’s MCP server', 'Can read the schedule and send a request'], ['The booking rules', 'Trainer hours, double-bookings, floor space'], ['The owner', 'Approves the request'], ['The calendar', 'The session is booked']],
      rows: [['MCP server', '11 tools for athletes'], ['Scheduling agent', 'Claude, with 61 tools for the owner'], ['Sign-in for AI', 'OAuth 2.0'], ['Booking', 'One set of rules checks every session'], ['App', 'Next.js, React and TypeScript'], ['Database', 'Postgres, 38 tables'], ['Hosting', 'Vercel'], ['Built with', 'Claude Code']] } },
  sizzle: {
    front: { os: 'Faux Reel gives a team a sizzle reel without shooting a video.', beat: 'Most of the work went into the timing: that’s what makes stills feel like video.', cuts: 'The cuts give each reel its own pace and personality.', photos: 'It takes its colors from the images, so the reel always fits the story.', code: 'Anyone can add it to a site by pasting in a few lines.' },
    os: [
      ['Motion gets attention, but a sizzle reel usually takes a shoot, an editor and a video to host.'],
      ['Most teams already have good images, and Faux Reel turns those into a reel.', 0, 0, 'beat'],
      ['The colors, the headline and the speed are all easy to change, and no two reels have to look alike.', 0, 1, 'photos'],
      ['It runs live on a website, and it saves as a GIF or an MP4 for everywhere else.', 1, 2, 'code'],
      ['I built it in a day with Claude Code and made it open source, so it’s free for anyone to use.']],
    note: ['Open source', 'Product, motion design and engineering'],
    pages: {
      beat: { s: ['The timing', [['The reel lingers on one image and races past the next, which gives it the energy of a real edit.']]], f: ['Plays in', 'The browser, with no video to edit or host'] },
      cuts: { cut: ['s'], put: { a: [0, 12, 0, 3] }, f: 'Fourteen cuts let a team make very different reels from the same images' },
      photos: { s: ['The images', [['You can try Faux Reel on your own images before adding it to a site.'], ['Nothing is uploaded, so unreleased work is safe to try.', 1]]], f: ['Click any cut', 'To see how it changes the feel'] },
      code: { cut: ['s'], put: { a: [0, 8, 0, 3], b: [8, 4, 0, 3] }, f: 'Faux Reel adds almost nothing to what the images already weigh' } },
    spec: { to: 'code', card: 'Web component, 4.8 KB, no dependencies', foot: ['To install', 'One script tag'],
      path: [['The images', 'Two to eight of them'], ['The palette', 'Five colors pulled from the images'], ['The cuts', 'Fourteen kinds, timed to a beat'], ['The reel', 'Live on a page, or a GIF or MP4']],
      rows: [['Format', 'Web component or React'], ['Size', '4.8 KB gzipped'], ['Dependencies', 'None'], ['Motion', 'CSS animation'], ['Privacy', 'Images stay in the browser'], ['Export', 'GIF and MP4, 131 frames'], ['License', 'MIT'], ['Built with', 'Claude Code']] } },
  'sally-design-system': {
    front: { os: 'The design system brings Sally Beauty’s expertise, inspiration and value together in its emails and homepage.', ideas: 'The strategy is to make Sally a place to learn as well as shop.', frame: 'The homepage can move from a campaign to a brand launch to a promotion as quickly as the business does.', mail: 'The emails give customers a reason to open, even when there’s no sale.', kit: 'Every homepage and email is built from the same set of blocks, so changing direction doesn’t mean a new design.', ai: 'The team makes the creative calls and AI does the repetitive work.' },
    os: [
      ['What sets Sally Beauty apart is how much its stores know about beauty, from hair color to nails.'],
      ['My strategy was to bring that expertise into the emails and homepage, so customers come for advice and ideas as well as a good price.', 0, undefined, 'ideas'],
      ['Selling, launching and teaching each call for a different look.', 1, 1, 'frame'],
      ['One design system makes room for all of them and keeps the brand recognizable.', 0, 0, 'kit'],
      ['AI handles the production, so work that took weeks now takes minutes.', 1, 2, 'ai']],
    note: ['Sally Beauty', 'Creative strategy and design system'],
    pages: {
      ideas: { s: ['Education and expertise', [['The homepage connects customers with a licensed colorist, so they feel confident trying a new color at home.']]], f: ['In the store', 'The level and tone guide helps customers choose from more than 8,000 shades'] },
      frame: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'Sections can be swapped or reordered as priorities change' },
      mail: { words: { a: [['A magazine in the inbox', 'Inspiration for the next color']], b: [['A drop sold in big type', 'Makes a new color feel like an event']], c: [['Loud on purpose', 'Makes the deal clear in seconds']] }, s: ['The emails', [['The design system is flexible enough to teach and inspire as well as sell, which keeps Sally in touch with customers who aren’t ready to buy yet.']]], f: ['All three', 'The same blocks keep them recognizable as Sally'] },
      kit: { cut: ['s'], put: { a: [0, 8, 0, 3], b: [8, 4, 0, 3] }, f: 'Type and color are set once, so the brand can evolve without redesigning every layout' },
      ai: { s: ['One request', [['The system builds the everyday work with very little help, which gives the team more time to develop new concepts.']]], f: ['From one design', 'Every size a campaign needs, with no resizing by hand'] } },
    spec: { to: 'ai', card: 'Design tokens, 35 blocks, a Figma plugin', foot: ['Used by', 'People and AI, on the same templates'],
      path: [['A request', 'Campaign, sale or new product'], ['Sally Marketing OS', 'Finds the photography and the products'], ['AI', 'Writes the copy'], ['The template', 'Flexible blocks, fixed type and color'], ['Figma', 'The plugin builds it for the team']],
      rows: [['Email', '14 blocks'], ['Homepage', '21 blocks, 11 concepts'], ['Banners', 'Five shapes, from square to 3:1'], ['Type', 'Satoshi, set as tokens'], ['Color', 'Tokens, checked for accessibility'], ['Templates', 'HTML, CSS and JavaScript'], ['Figma', 'A plugin that fills the templates'], ['Copy', 'Claude']] } },
  'hill-country-kitchen': {
    label: { green: 'Sage' },
    front: { os: ['This kitchen is elegant without being precious.', 'A family can cook, spill and gather here.'], green: 'Running one color across the cabinets and the pantry keeps the room calm.', marble: 'The veining in the marble adds some movement without adding another color.', oak: 'The island is built like a worktable, and it’s meant to be used like one.', brass: 'Unlacquered brass darkens where it’s touched, so the kitchen looks more lived in every year.', mix: 'Vintage pieces make a new kitchen look like it came together over time.' },
    os: [
      ['Four materials let old and new pieces share the room: sage paint, white oak, Calacatta marble and unlacquered brass.', 0, 0, 'green'],
      ['They led the design, from the cabinets down to the smallest latch.', 1],
      ['The oak is finished in oil and meant to show wear.', 0, 1, 'oak'],
      ['There’s room around the island for someone to cook and everyone else to keep them company.', 1, 2, 'room'],
      ['I took it from the first layout through the construction drawings and installation.'],
      ['I also designed the living room and the primary bath in this house.', 1]],
    note: ['Texas Hill Country', 'Interior design and construction drawings'],
    pages: {
      green: { s: ['Sage', [['A matte finish keeps the color soft and stops the room from looking too contemporary.']]], f: ['Pantry doors', 'Full height, with brass bolts'] },
      marble: { cut: ['s'], put: { c: [0, 6, 2, 1], b: [6, 6, 2, 1] }, f: 'The marble separates the green cabinets from the white walls' },
      oak: { s: ['White oak', [['In a room of deep green, the pale oak makes the island the focal point.']]], f: ['Island top', 'One slab of marble, eight feet of counter'] },
      brass: { pic: { s: ['hill-country-kitchen/clock', [7, 5, 2, 1], .72, .3, .55] }, f: 'The same brass shows up on the bolts, the range and the sconce, which connects the old pieces to the new' },
      mix: { s: ['Old and new', [['The materials and the palette stay constant, which leaves the periods and styles free to mix.']]], f: ['Pendants', 'Schoolhouse style, to go with the vintage pieces'] },
      dining: { cut: ['s'], put: { b: [0, 6, 2, 1], c: [6, 6, 2, 1] }, f: 'The dark table and leather chairs make the dining end a place to stay after dinner' } } },
};
