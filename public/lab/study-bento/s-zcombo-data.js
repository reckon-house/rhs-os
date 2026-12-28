/* The Combo copy for every study but Ivy Park (that one is in s-zvoice.js). s-zcombo.js reads this and has the pattern in its head comment.
   One name for one thing, once a study: the kitchen's green is "sage" and nothing else (his note, 25 Dec 2026). */
window.ZCD = {
  'sally-os': {
    front: { why: 'Personalization used to be out of reach.', plan: ['The agent drafts each quarter’s plan from past results.', 'The team decides which campaigns to run.'], intel: 'The agent reads 14 trade publications.', chat: 'We work out the strategy in chat with the agent.', hub: 'The whole team works from one image library.', apps: ['When a job slows the team down, I build a small app for it.', 'The leadership deck used to take half a day and now takes three minutes.'], studio: 'The email in your inbox, the homepage and the sign in the store all start here.', team: ['The team gets hundreds of hours back a month.', 'Marketers spend them with customers, on launches and on local marketing.'], agent: 'A campaign is ready to review the day it’s briefed.' },
    os: [
      ['Sally Beauty has more than 2,000 stores, and every channel used to need its own version of everything.'],
      ['One asset took 20 to 40 hours, so most of the team’s time went to production.', 1],
      ['I set a strategy where AI does the drafting and people make the decisions.', 0, 0],
      ['Then I designed and built the platform the marketing org is now structured around.'],
      ['One AI agent works across strategy and execution, from market research to finished creative.', 1, 1, 'studio'],
      ['The creative team now spends its time on concepts, and the work has elevated the brand.', 0, 2, 'team'],
      ['We produce five times as much and save more than $1.5 million a year.']],
    note: ['Sally Beauty', 'Strategy, product, design and engineering'],
    pages: {
      intel: { in: 'say', s: ['The market', [['Every week the agent follows competitors, search demand and the trade press.'], ['Each finding comes with a suggestion for Sally.', 1]]], f: ['Competitor pricing', 'Used to be tracked by hand'] },
      chat: { cut: ['say'], f: 'The agent writing a campaign brief' },
      hub: { in: 'say', s: ['Asset Hub', [['Our own image library, built from scratch around how the team works.'], ['AI tags every image, and you search by describing the one you need.', 1]]], f: ['Image Studio', 'Turns product photos into studio shots'] },
      apps: { cut: ['say'], f: 'Four of the apps the team uses' },
      studio: { in: 'f2', at: [6, 6, 2, 1], s: ['Campaign Studio', [['One brief makes the full campaign for every channel.'], ['December’s holiday campaign came together in about 15 minutes.', 1]]], f: ['Final say', 'The team’s, with every round saved as its own version'] },
      team: { cut: ['say'], put: { who: [0, 12, 2, 1] }, f: 'What the agent does now, and what the team does' },
      agent: { in: 'say', at: [0, 12, 2, 1], s: ['Where it works', [['The agent works in the platform, Figma and InDesign, and follows the same brand standards as the team.'], ['The team’s feedback goes in every week.', 1]]], f: ['New models', 'Added as they’re released'] } },
    spec: { to: 'agent', card: 'Claude, Gemini, Perplexity, pgvector, MCP', foot: ['Models', 'Each job goes to the one that does it best'],
      path: [['A request', 'From the platform or from Claude'], ['The agent', 'More than 80 tools'], ['The harness', 'Memory and limits around the model'], ['A second model', 'Checks copy, figures and images'], ['The team', 'Approves the work']],
      rows: [['Strategy and copy', 'Claude'], ['Search', 'Gemini, pgvector'], ['Live research', 'Perplexity'], ['Product images', 'GPT Image'], ['Video', 'Perceptron Mk1'], ['Agent access', 'MCP server with OAuth'], ['Platform', 'Python and plain JavaScript'], ['Asset Hub', 'Next.js and Supabase'], ['Hosting', 'Railway and Vercel'], ['Runs on', 'Claude Agent SDK'], ['Memory', 'Team corrections'], ['Long jobs', 'Up to an hour']] } },
  'capitan-boot-co': {
    front: { os: 'I designed the brand and the campaign for Capitan Boot Co.', stamp: 'The buffalo is Capitan’s main mark.', skull: 'The bull skull works at any size.', type: 'The name looks cut by hand.', camp: 'The campaign is set in West Texas.' },
    os: [
      ['Capitan makes Western boots.'],
      ['It needed a brand that could take as much wear as the boots do.'],
      ['The main marks are a buffalo and a bull skull, drawn to be stamped into leather, stitched or printed.', 0, 0, 'stamp'],
      ['I chose the type and designed the labels and the ads.', 1, 1, 'type'],
      ['For the campaign I used my own photographs of Big Bend, from a family trip.', 0, 2, 'camp']],
    note: ['Western boots', 'Brand, art direction and photography'],
    pages: {
      stamp: { cut: ['s'], f: 'It’s one solid shape, simple enough to press into leather' },
      skull: { cut: ['s'], f: 'The bull skull on a photograph, and on the brand’s colors' },
      type: { s: ['The type', [['The name is in Oldman, a rough serif, and the labels are in Northwest, a heavy sans.']]], f: ['Palette', 'Cream, tan, olive and dark olive'] },
      camp: { cut: ['s'], f: 'The marks on my photographs of the desert' } } },
  'hill-country-oak': {
    front: { os: 'I designed the branding for Hill Country Oakworks, a Texas barrel maker.', ref: 'The oak tree is the main image.', parts: 'The look is made from three parts.', color: 'The colors come from the Texas landscape.', fit: 'The look holds up at any size.', type: 'The name is set very large.' },
    os: [
      ['Hill Country Oakworks makes whiskey barrels from Texas oak.'],
      ['It wanted Texas heritage without the Western cliché.'],
      ['I went to mid-century travel posters and old highway signs for the look.', 0, 0, 'ref'],
      ['It’s all flat color, heavy type and the silhouette of an oak.', 1, 1, 'parts'],
      ['I designed it for billboards, posters, phones and shirts.', 0, 2, 'fit']],
    note: ['Whiskey barrels', 'Creative direction and design'],
    pages: {
      ref: { s: ['The poster', [['The main poster shows the land the barrels come from.']]], f: ['Texture', 'Worn, in print and on screen'] },
      bill: { s: ['By the road', [['The name takes one half of the billboard and the oak takes the other.']]], f: 'The billboard in winter' },
      parts: { cut: ['s'], f: 'The colors, the oak and the type' },
      color: { cut: ['s'], f: 'They’re warm and sun-washed, with no red, white and blue.' },
      fit: { cut: ['s'], f: 'A phone lock screen' },
      type: { s: ['The type', [['The billboard, the poster and the shirt all use the same lettering.']]], f: ['On the shirt', 'The name and one line of type'] } } },
  'j-christianson': {
    front: { os: 'I named and branded J. Christianson, a fashion and home goods label.', mark: 'The circles change color from piece to piece.', tree: 'One drawing was meant for every product.', land: 'The circles can hold a color or a landscape.', fit: 'The logo is simple enough to be a lit sign.' },
    os: [
      ['The brand started without a name.'],
      ['I called it J. Christianson and designed the full identity.'],
      ['The logo is four circles in mid-century earth tones.', 0, 0, 'mark'],
      ['I drew a tree for the product graphics, with clothing, candles and prints in mind.', 1, 1, 'tree'],
      ['I also mocked up storefront signs and a billboard.', 0, 2, 'fit']],
    note: ['Fashion and home goods', 'Naming, logo and product graphics'],
    pages: {
      mark: { s: ['Four circles', [['They work as a logo, a pattern or a frame for a picture.']]], f: ['Wordmark', 'An engraved serif'] },
      tree: { cut: ['s'], f: 'The tree over the stripes, and on a hangtag' },
      window: { s: ['Framed', [['The tree and the stripes work as a print without the logo.']]], f: 'The print, framed on the street' },
      land: { cut: ['s'], f: 'Side by side, the four landscapes make the logo' },
      fit: { cut: ['s'], f: 'Mockups of the sign and the billboard' } } },
  'amber-shockey-co': {
    front: { os: 'I designed three tableware collections for a startup.', set: 'All three can share a table.', blue: 'The blue florals are peonies.', black: 'The black linework is the simplest of the three.', red: 'The red dragons are the most ornamental of the three.' },
    os: [
      ['Amber Shockey & Co. is a tableware startup.'],
      ['I designed its first three collections, blue florals, black linework and red dragons.', 0, 1, 'blue'],
      ['Any piece can go on a table with the others.', 0, 0, 'set'],
      ['I designed the patterns, the plates and the colors together.', 1, 2, 'red']],
    note: ['Tableware', 'Pattern, product and color'],
    pages: {
      set: { s: ['The collections', [['Each one has a main pattern, a second pattern and an accent.']]], f: ['Patterns', 'Peonies, halftone dots, dragons'] },
      blue: { cut: ['s'], f: 'Blue florals, with a geometric pattern at the center' },
      black: { s: ['Black linework', [['It’s plain enough to sit under a brighter plate.']]], f: ['Pattern', 'Grids and halftone dots, white on charcoal'] },
      red: { cut: ['s'], f: 'Red dragons, with floral filigree' } } },
  'you-by-sally': {
    front: { os: ['I led the in⁠-⁠house team on You By Sally, a national hair color campaign.', 'It drew 79.5 million views in its first week.'], cast: 'The casting covered a wide range.', pair: 'The shades are from Iroiro and ion Brights.', swatch: 'Every layout has a swatch of the shade.', grid: 'You could shop the exact shades each person wore.' },
    os: [
      ['The campaign started with a 15-second TikTok by Heather Chelan, who had been turned down for jobs over the color of her hair.'],
      ['The brief was to make hair color something you’d be excited about.', 1],
      ['The cast included a pediatric nurse and the company’s CEO.', 0, 0, 'cast'],
      ['Each portrait is paired with a swatch of that person’s shade.', 1, 1, 'pair'],
      ['My team handled print, digital, social and the in⁠-⁠store signs.', 0, 2, 'grid'],
      ['Demand in the division rose 22%, and the campaign won the Shorty Award for beauty.']],
    note: ['Sally Beauty', 'Creative direction'],
    pages: {
      cast: { s: ['The cast', [['“Colored hair makes you feel young, makes you look young.”'], ['Baddie Winkle, who was 92', 1]]], f: ['The CEO', 'Wore a suit to show that colored hair can be professional'] },
      pair: { cut: ['s'], f: 'The cast, with their shades' },
      swatch: { s: ['Oversized swatches', [['We made them large enough to see the color.']]], f: ['The campaign logo', 'Set on a swatch'] },
      grid: { s: ['Phone to store', [['The social pages, the emails and the in⁠-⁠store signs share one design.']]], f: ['Campaign colors', 'Hot pink and cyan, with black'] } } },
  'cosmo-prof': {
    front: { os: ['I led the redesign of Cosmo Prof’s website.', 'Engagement rose 12% after launch.'], photo: 'The old pictures dated the site.', frame: 'Every photo works as a thumbnail and at full width.', home: 'The season’s launch is at the top.', pros: 'Stylists can shop straight from a video.', phone: 'The phone and the desktop are one design.' },
    os: [
      ['Cosmo Prof sells salon supplies to working stylists.'],
      ['The website worked, but it looked dated.', 1],
      ['I started with new photography, then redesigned the site around it.', 0, 0, 'photo'],
      ['Stylists who sign in see a homepage made for them.', 0, 1, 'home'],
      ['Promotions, brand campaigns and education share one set of templates.', 1, 2, 'frame'],
      ['The type is Jost, and the colors are soft neutrals and black.']],
    note: ['Professional beauty', 'Art direction, brand and website'],
    pages: {
      photo: { s: ['The photography', [['I directed the shoot, with high contrast light and hard shadows.']]], f: ['Backgrounds', 'White and pink'] },
      frame: { cut: ['s'], f: 'The product photos on a background of cream swatches' },
      home: { s: ['The homepage', [['What a stylist usually buys comes right after the launch.']]], f: ['Header', 'Cut back to give the pictures more room'] },
      pros: { cut: ['s'], f: 'For The Pros, with the products one tab away' },
      phone: { s: ['On the phone', [['Launch photos are cropped tall to fill the screen.']]], f: ['The catalog', 'One column'] } } },
  'neiman-marcus': {
    front: { os: 'I led design and art direction for InSite, the editorial hub of NeimanMarcus.com.', names: 'Designers’ names ran as large as the photographs.', color: 'The backgrounds are colored paper.', type: 'The type and the photograph were designed together.', wear: 'Each outfit was written as an equation.' },
    os: [
      ['Neiman Marcus wanted its website to feel more like a magazine.'],
      ['InSite was where the fashion stories ran.', 1],
      ['We wrote the concept and the headline for every story before we shot it.', 0, 0, 'type'],
      ['Everything was shot in the studio, with color in place of a location.', 0, 1, 'color'],
      ['I designed three templates that covered dozens of stories.', 0, 2, 'wear'],
      ['Merchandising published from the templates directly.', 1]],
    note: ['Neiman Marcus', 'Design and art direction'],
    pages: {
      names: { s: ['Designer names', [['The lettering introduced each designer to the customer.']]], f: ['New to many customers', 'Derek Lam and Helmut Lang'] },
      color: { cut: ['s'], put: { b: [0, 12, 2, 1] }, f: 'Rainbow, hot pink, yellow and coral' },
      type: { s: ['The type', [['The mood of the story set the type and the pose.']]], f: ['“Minimalism”', 'The model stood still on gray paper'] },
      wear: { cut: ['s'], f: 'Ways to Wear, one of the three templates' } } },
  'robert-rodriguez': {
    front: { os: 'I directed Neiman Marcus’s campaign for Robert Rodriguez.', shoot: 'The layouts were worked out before the shoot.', layer: 'Two photographs overlap to make a third.', color: 'The gradients are coral, orange and pink.', type: 'You can see the photograph through the lettering.', run: 'It ran in email, on social and in stores.' },
    os: [
      ['Neiman Marcus wanted a full campaign for Robert Rodriguez and had the budget for one day of shooting.'],
      ['I wrote the concept, directed the shoot and designed the layouts.', 0, 0, 'shoot'],
      ['The idea came from the mall portrait studios of the ’80s.', 0, 1, 'color'],
      ['We took the glamour seriously and made it current.', 1],
      ['The same few pictures carried the whole campaign.', 0, 2, 'run']],
    note: ['Neiman Marcus', 'Concept, art direction and design'],
    pages: {
      shoot: { s: ['The shoot', [['I planned the day as four setups with one model.']]], f: ['Wardrobe', 'Two looks'] },
      layer: { cut: ['s', 'b', 'c'], f: 'The wide shot and the close-up, layered' },
      color: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'Soft focus, big hair and a fan just off camera' },
      type: { cut: ['s'], f: 'The designer’s name in Archer, set very thin' },
      run: { s: ['In stores', [['The gradients print as well on a poster as they look on a phone.']]], f: ['Also ran', 'In email and on social'] } } },
  'loved-by-nordstrom': {
    front: { os: 'I led a campaign that put smaller designer labels in front of Nordstrom’s customers.', heart: 'Every tile has the same heart.', tile: 'Each label kept its own look.', tier: 'There were two tiers, “Liked” and “Loved.”', place: 'It ran on Instagram, in email, online and in stores.' },
    os: [
      ['Nordstrom wanted its smaller designer labels noticed, in stores and online.'],
      ['I borrowed the heart from Instagram and built the campaign on it.', 0, 0, 'heart'],
      ['One tile design worked for every label, using photography they already had.', 1, 1, 'tile'],
      ['Merchandisers could add new labels every week.'],
      ['The campaign ran for two years and had the second-highest engagement in Nordstrom’s CRM program.', 0, 2, 'place']],
    note: ['Nordstrom', 'Creative direction and design'],
    pages: {
      heart: { s: ['The heart', [['People already knew what it meant.']]], f: ['Top of each tile', 'The label’s name'] },
      tile: { cut: ['s'], f: 'Tiles for FRAME, The Great, Helmut Lang, See by Chloé, TIBI and Rag & Bone' },
      tier: { s: ['Two tiers', [['“Loved” was the larger tile, reserved for one label at a time.']]], f: ['TIBI', 'A “Loved” tile for the fur coat'] },
      place: { cut: ['s'], put: { b: [0, 12, 2, 1] }, f: 'The campaign page on a phone, and a wall of tiles' } } },
  'jeffrey-ecommerce': {
    front: { os: ['I led strategy, brand and design for Jeffrey New York’s first online store.', 'Demand rose by $5 million.'], home: 'A designer launch took over the whole homepage.', floor: 'The site changed each season with the store.', pdp: 'The site is grouped the way the store is.', mark: 'The logo, the type and the grid stay the same.' },
    os: [
      ['The store felt more like a gallery than a shop.'],
      ['I built the strategy with the buying team and pitched it to Jeffrey himself.'],
      ['The site leads with stories, and the products come after.', 1, 0, 'home'],
      ['We designed the brand, the site and a set of templates.', 0, 2, 'mark'],
      ['Merchandising used the templates to put up new stories every week.', 1, 1, 'floor'],
      ['The site put Jeffrey on the map across the country.']],
    note: ['Jeffrey New York', 'Strategy, brand and design'],
    pages: {
      home: { s: ['The homepage', [['Dries Van Noten, Valentino, Vetements and Loewe each had a turn.']]], f: ['“Candy Crush”', 'The store’s own story, about shoes'] },
      floor: { cut: ['s'], f: 'Stories on shoes, dresses and bags' },
      pdp: { s: ['Product pages', [['The clothes are large, and the details are small at either side.']]], f: ['Prototyped', 'Every interaction, before development'] },
      mark: { cut: ['s'], put: { b: [0, 12, 0, 2], a: [0, 12, 2, 1] }, f: 'The site on a phone, and the yellow from the logo' } } },
  'jeffrey-spring': {
    front: { os: 'I directed a spring campaign for Jeffrey New York.', leaf: 'Oversized leaves are the backdrop.', swap: 'Three designers share one template.', size: 'The phone and the desktop use the same leaves.' },
    os: [
      ['This was one of Jeffrey New York’s first spring launches, and the budget was small.'],
      ['The goal was to elevate the brand with what we had.', 1],
      ['I used leaves as the backdrop.', 0, 0, 'leaf'],
      ['JW Anderson, Valentino and Simone Rocha each had their own story.', 0, 1, 'swap'],
      ['It ran all spring in email, on the homepage and on social.', 1, 2, 'size']],
    note: ['Jeffrey New York', 'Art direction and design'],
    pages: {
      leaf: { s: ['The leaves', [['Cropped this large, they stand in for a location.']]], f: ['The plants', 'Monstera and palm'] },
      swap: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'A dress, a color and a crop for each designer' },
      size: { s: ['Phone and desktop', [['The desktop homepage is the same layout with more room.']]], f: ['The wordmark', 'The only italic in the campaign'] } } },
  'hill-country-bath': {
    front: { os: 'I designed this primary bath and chose the fixtures, art and furniture.', lived: 'The denim jacket belongs to the owners.', marble: 'There are three marbles in the room.', hers: 'Her vanity gets the morning sun.', house: 'It’s designed to go with the kitchen.' },
    os: [
      ['I wanted this room to look lived in from the first day.'],
      ['The marbles are close to each other without matching.', 0, 0, 'marble'],
      ['The rest is antiques, vintage rugs and things the owners already had.', 0, 1, 'lived'],
      ['I also designed the kitchen and the living room in this house.', 1, 2, 'house']],
    note: ['Texas Hill Country', 'Interior design'],
    pages: {
      lived: { s: ['Lived in', [['We didn’t tidy up for the photographs.']]], f: ['The valet stand', 'From an antique shop'] },
      marble: { cut: ['s', 'd'], put: { a: [0, 4, 0, 3], b: [4, 4, 0, 3], c: [8, 4, 0, 3] }, f: 'Warm marble on the counters, cool in the shower' },
      morning: { f: 'Her vanity faces the east windows' },
      hers: { s: ['Her vanity', [['The globe sconces light the shiplap behind them.']]], f: ['Faucets', 'A vintage shape on modern plumbing'] },
      his: { cut: ['s'], put: { b: [8, 4, 0, 3] }, f: 'His vanity, with an antique mirror' },
      house: { s: ['Two rooms over', [['The cabinets are a lighter version of the kitchen’s sage.']]], f: ['In both rooms', 'Shiplap and a wood ceiling'] } } },
  'hill-country-living': {
    label: { wall: 'The fireplace wall' },
    front: { os: 'I designed this living room as the center of a Hill Country house.', wall: 'One of the paintings is by President Eisenhower.', age: 'The leather and the brass will darken over time.', shelf: 'The record player is on the fireplace wall.', window: 'Two tweed armchairs face each other.', open: 'The living room opens onto the kitchen.' },
    os: [
      ['This is the room everyone in the house ends up in.'],
      ['I picked materials that look better with age: limestone, reclaimed pine, brass and leather.', 0, 0, 'age'],
      ['Family heirlooms are mixed in with new pieces.', 1, 1, 'wall'],
      ['I designed the room, planned it with the builder and saw it through installation.']],
    note: ['Texas Hill Country', 'Interior design and installation'],
    pages: {
      wall: { s: ['The fireplace wall', [['The limestone runs floor to ceiling, with paintings all around it.']]], f: ['The Eisenhower', 'The small one on the right'] },
      age: { cut: ['s'], put: { a: [0, 6, 0, 1.5], b: [6, 6, 0, 1.5], c: [0, 6, 1.5, 1.5], d: [6, 6, 1.5, 1.5] }, f: 'Limestone, 1950s pine, brass and cognac leather' },
      shelf: { cut: ['s'], f: ['The records', 'Sturgill Simpson is out front, with some ZZ Top behind'] },
      window: { cut: ['s'], put: { b: [7, 5, 0, 3] }, f: 'The side table is a 1930s shoe salesman’s stool' },
      open: { s: ['The kitchen side', [['I designed the two rooms together.']]], f: ['In both rooms', 'Brass and leather'] } } },
  'fairview-bedroom': {
    front: { os: 'I designed the primary suite at The Fairview, from the bed to the copper tub.', violet: 'Every bedroom wall is the same color.', high: 'Wood beams run along the ridge.', texture: 'I picked the furniture for its texture.', bath: 'The tile is charcoal, floor to ceiling.' },
    os: [
      ['I started with one wall color, charcoal violet, and designed the whole suite around it.', 0, 0, 'violet'],
      ['The furniture is in blues and grays, with warm metals.', 1, undefined, 'texture'],
      ['The bedroom has a vaulted ceiling, a stone fireplace and a wall of windows facing the trees.', 0, 1, 'high'],
      ['Double doors open to the bath.', 1, 2, 'bath'],
      ['I picked every finish and fixture.']],
    note: ['The Fairview', 'Interior design'],
    pages: {
      violet: { s: ['Charcoal violet', [['It looks cooler or warmer depending on the light.']]], f: ['Picked to go with it', 'The velvet headboard and the faux fur'] },
      high: { cut: ['s'], put: { b: [6, 6, 0, 2], n: [6, 6, 2, 1] }, f: 'The brass and crystal chandelier, sized for the ceiling' },
      texture: { s: ['Texture', [['The colors are all close, and the materials are all different.']]], f: ['The sofa', 'Charcoal velvet, at the foot of the bed'] },
      bath: { cut: ['s'], f: 'The hammered copper tub' } } },
  'fairview-sitting': {
    front: { os: 'I designed this sitting room at The Fairview, without a TV.', chairs: 'Every seat is close enough to feel the fire.', fire: 'The stone runs all the way to the ceiling.', four: 'There’s no accent color.', corner: 'The bar is in a round black cabinet.' },
    os: [
      ['This room is for sitting and talking, with a fire and four velvet chairs.', 0, 0, 'fire'],
      ['The chairs swivel to face the fire or each other.', 1, 1, 'chairs'],
      ['I kept it to four materials, stone, velvet, brass and oak.', 0, 2, 'four'],
      ['The room is formal, a little glam and comfortable to sit in.', 1],
      ['I was on site for the installation.']],
    note: ['The Fairview', 'Interior design'],
    pages: {
      chairs: { s: ['Four chairs', [['The velvet is charcoal, and it picks up the firelight.']]], f: ['Ceiling beams', 'Painted the same charcoal'] },
      fire: { cut: ['s'], f: 'The oak mantel, with a round mirror over it' },
      four: { s: ['Four materials', [['The brass is rubbed by hand to take off the shine.']]], f: ['Behind the chairs', 'One black abstract painting'] },
      corner: { cut: ['s'], f: 'The bar cabinet, the abstract and the pampas grass' } } },
  'fairview-entry': {
    label: { before: 'Secondhand' },
    front: { os: 'I designed the entry at The Fairview around its front doors.', doors: 'The doors are French ironwork.', light: 'The sun reaches right across the floor.', before: 'These are the pieces I found.', bench: 'You can sit here and take your boots off.' },
    os: [
      ['The entry is two stories of iron and glass.', 0, 0, 'doors'],
      ['I kept everything else in the room out of the light’s way.', 1, undefined, 'light'],
      ['The runner, the bench and the art came secondhand.', 0, 1, 'before'],
      ['People come in with their hands full, and the bench is right by the door.', 0, 2, 'bench'],
      ['I also designed the sitting room and the primary suite.', 1]],
    note: ['The Fairview', 'Interior design'],
    pages: {
      doors: { s: ['The doors', [['The runner and the pendant line up with them.']]], f: ['Floor', 'White oak, from the doors through the house'] },
      light: { cut: ['s'], put: { b: [0, 6, 2, 1], c: [6, 6, 2, 1] }, f: 'Morning sun on limestone cream walls' },
      before: { s: ['The runner', [['It’s vintage wool, dark against a pale floor.']]], f: ['Over the bench', 'Slatted wood art'] },
      bench: { cut: ['s'], f: 'The leather bench, with a basket underneath' } } },
  chalet: {
    front: { os: 'I redesigned this 1968 chalet around its view of the trees.', trees: 'Every seat has the view.', frame: 'The ceiling is wood plank all the way up.', mix: 'Antlers hang over the sofa.', ext: 'The siding is dark and the railings are white.', kit: 'The kitchen is white, with the timber post left in.' },
    os: [
      ['The house still had its blue carpet and hadn’t been updated since the ’90s.'],
      ['We took it down to the studs, kept the structure and rebuilt everything else.', 0, 0, 'ext'],
      ['I extended the main floor toward the trees and put in a wall of glass doors.', 0, 1, 'trees'],
      ['The furniture is part cabin and part mid-century.', 1, 2, 'mix'],
      ['I worked on it from the first plans until the last piece went in.']],
    note: ['Built in 1968', 'Interior and exterior design'],
    pages: {
      trees: { s: ['The view', [['I kept the furniture plain so it doesn’t compete with the trees.']]], f: ['The new space', 'Mostly from reworking the deck'] },
      frame: { cut: ['s'], f: 'The A-frame, with a sputnik chandelier' },
      mix: { cut: ['t'], at: [0, 12, 2, 1], s: ['Cabin and mid-century', [['A Malm fireplace stands next to a mid-century dining set.']]], f: ['Walnut', 'The dining set, the coffee table and the ladder shelf'] },
      ext: { cut: ['s'], f: 'The deck and the front of the house' },
      kit: { s: ['The kitchen', [['The cabinets are Shaker, with subway tile.']]], f: ['Floor', 'Reclaimed pine, the same as the living room'] } } },
  'floor-and-decor': {
    front: { os: 'Floor & Decor named my studio Designer of the Quarter for these three bathrooms.', board: 'All three started on one moodboard.', south: 'The tub is matte black.', farm: 'It has patterned tile and shiplap.', glam: 'The brass pendant is shaped like a sea urchin.' },
    os: [
      ['I designed three bathrooms at once, an urban southwest, a modern farmhouse and a quiet glam.', 0, 0, 'farm'],
      ['They share one palette of marble, white oak, tile and brass.', 0, 1, 'board'],
      ['The proportions and the fixtures change from room to room.', 1],
      ['Floor & Decor featured the studio in its summer catalog and on its website.', 0, 2, 'glam']],
    note: ['Floor & Decor', 'Interior design and materials'],
    pages: {
      board: { s: ['One palette', [['I picked every material before I drew anything.']]], f: ['Tile', 'Hex, star and patterned'] },
      farm: { cut: ['s'], f: 'The modern farmhouse bathroom' },
      glam: { s: ['Quiet glam', [['This is the bathroom with the most marble.']]], f: ['Floor', 'Star tile'] } } },
  'nordstrom-personalization': {
    front: { os: ['I led the design of Nordstrom’s system for personalized content.', 'It brought in $1.7 million in added demand.'], tiles: 'Every page is made of three tile shapes.', shop: 'Three shoppers each see a different homepage.', phone: 'The system lays each page out again for the phone.', prod: 'There are no props, and the shadow is always the same.' },
    os: [
      ['Nordstrom had millions of customers to personalize for, and the pages couldn’t look machine-made.'],
      ['I designed a set of tiles that any page could be built from.', 0, 0, 'tiles'],
      ['Stories, brand features and buyers’ picks change with the customer.', 1, 1, 'shop'],
      ['I also directed the product photography.', 0, 2],
      ['The same shoe could run in a fashion story one day and a sale the next.', 1]],
    note: ['Nordstrom', 'Design direction and photography'],
    pages: {
      tiles: { s: ['Three tile shapes', [['Strict rules for combining them keep every page looking designed.']]], f: ['The shapes', 'Hero, vertical and square'] },
      shop: { cut: ['s'], f: 'Three homepages, built from the same tiles' },
      phone: { s: ['On the phone', [['The same tiles are stacked for a smaller screen.']]], f: ['At the top', 'Still one large picture'] },
      prod: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'Every product on white, from one eye level' } },
    spec: { to: 'prod', card: 'Three tile shapes, one photo library, Nordstrom CMS', foot: ['To lay out a page', 'An afternoon, for any merchandiser'],
      path: [['The photo library', 'Every tile draws from it'], ['The tiles', 'Each shape has its own job'], ['The rules', 'How the shapes go together'], ['The customer', 'Decides which stories come up'], ['The page', 'Put together by merchandising']],
      rows: [['Each photo', 'Works as a story or a listing'], ['Square', 'Products'], ['Hero', 'Photography'], ['Vertical', 'Either one'], ['Homepages', 'Young, designer and men’s'], ['Published in', 'Nordstrom CMS'], ['Email', 'Campaigns'], ['Website', 'Category pages']] } },

  'nordstrom-framework': {
    front: { os: ['I designed the framework that sorted Nordstrom’s stories into three sections.', 'Content engagement rose 22% over two years.'], pile: 'The homepage had no sections.', names: 'Each section got a name and an icon.', use: 'The sections run on the site and in email.', plan: 'The teams used the names in meetings before launch.' },
    os: [
      ['Nordstrom was publishing more stories than customers could follow.'],
      ['Three teams were filling one homepage.', 1, undefined, 'pile'],
      ['I designed three named sections, modeled on a magazine, and pitched them to all three teams.', 0, 0, 'names'],
      ['Some landing pages were built around a single section.', 1, 1, 'use'],
      ['Conversion rose 4%, and people stayed longer on the site and in the app.', 0, 2, 'plan']],
    note: ['Nordstrom', 'Strategy and design'],
    pages: {
      pile: { s: ['Before', [['New arrivals, brand launches and seasonal stories all ran at once.']]], f: ['Teams', 'Merchandising, marketing and editorial'] },
      names: { cut: ['s'], put: { a: [0, 6, 0, 3], c: [6, 6, 1, 1], d: [6, 6, 2, 1] }, f: 'The three names, each with its icon' },
      use: { s: ['In use', [['What’s Now was for new arrivals, On Our List for seasonal picks, and Wear to Where for occasion dressing.']]], f: ['Typeface', 'The same for all three'] },
      plan: { s: ['Two years on', [['Each brief named the section the story would run in.']]], f: ['On the phone', 'What’s Now, On Our List and Wear to Where'] } } },
  'nordstrom-beauty': {
    front: { os: 'I led the design of a beauty hub where Nordstrom customers could read, try on and buy.', hub: 'The hub is three story templates.', try: 'The shade changes on your face as you drag.', draw: 'You can buy without leaving the story.', num: 'Adds to bag rose 12% over a four-week test.' },
    os: [
      ['New beauty products launch every week, and the stories had to keep up.'],
      ['I designed templates that merchandising could update without a designer.', 0, 0, 'hub'],
      ['Customers could try on a lipstick with a selfie and add it to the bag from there.', 0, 1, 'try'],
      ['Products open in a drawer beside the story.', 0, 2, 'draw'],
      ['The layouts ran for three seasons before anyone asked for a change.', 1]],
    note: ['Nordstrom', 'Design direction'],
    pages: {
      hub: { s: ['The templates', [['Merchandising swaps the product, and the price, description and picture update.']]], f: ['Stories', '“Lips That Pop” and “Get That Glow”'] },
      try: { cut: ['s'], f: 'Every shade you can try on is a lipstick Nordstrom sold' },
      draw: { s: ['The drawer', [['It has the reviews, the price, the sizes and add to bag.']]], f: ['Measured', 'Adds to bag for each story'] } },
    spec: { to: 'draw', card: 'A try-on component, live product data, Nordstrom CMS', foot: ['After you pick a shade', 'Its reviews, price and add to bag come up'],
      path: [['The catalog', 'Fills in every product'], ['The templates', 'Merchandising picks the products'], ['The try-on', 'A selfie and a strip of color'], ['The drawer', 'Slides in from the side'], ['The numbers', 'Taken inside each story']],
      rows: [['Published in', 'Nordstrom CMS'], ['Photo', 'New, or from a Style Profile'], ['Component', 'Reusable for eyes, cheeks and nails'], ['Story behind it', 'Stays on screen'], ['Also tracked', 'Time on page and scroll depth'], ['Front end', 'HTML, CSS and JavaScript']] } },

  'big-bend': {
    front: { os: 'I took these photographs on a family trip through West Texas.', park: 'Most of these are from the national park.', canyon: 'This is the Rio Grande.', plants: 'These are prickly pear and yucca.', used: 'This one became an ad.' },
    os: [
      ['We went through Big Bend and up to Marfa, and I had my camera with me.', 0, 0, 'park'],
      ['Later I was designing the brand for Capitan Boot Co., and it needed photographs of the desert.'],
      ['I used a few of these, with the logo on top.', 1, 1, 'used'],
      ['Prada Marfa is in here too, a sculpture of a store on the side of U.S. 90.']],
    note: ['West Texas', 'Photography'],
    pages: {
      park: { s: ['Big Bend', [['It’s one of the least visited national parks in the country.']]], f: ['Mountains', 'The Chisos'] },
      canyon: { cut: ['s'], f: 'Santa Elena Canyon' },
      plants: { s: ['Up close', [['I shot the trip on a Fuji X-T30.']]], f: ['Lens', '35mm'] },
      used: { cut: ['s'], f: 'The Capitan Boot Co. campaign' } } },
  'black-white-type': {
    front: { os: 'I made three prints from six repeating patterns, in black ink on white paper.', set: 'Each pattern repeats in any direction.', fancy: 'The lettering runs off the edge of the sheet.', step: 'The letters are stacked.', jack: 'It’s thin calligraphy and heavy letters.', scale: 'The patterns change size from print to print.' },
    os: [
      ['I wanted to see how far I could get without color, photographs or gradients.'],
      ['I drew six simple patterns and filled the lettering with them.', 0, 0, 'set'],
      ['The difference from print to print is all scale and layering.', 1, 1, 'scale'],
      ['There was no client and no deadline.']],
    note: ['Personal project', 'Lettering and pattern'],
    pages: {
      set: { s: ['The patterns', [['Tight patterns look dark and open ones look light.']]], f: ['Some patterns', 'Reversed, white on black'] },
      wood: { f: '“The fancy” as a print' },
      bench: { f: '“Highball stepper” as a print' },
      fancy: { cut: ['s'], put: { b: [8, 4, 0, 3] }, f: '“The fancy,” with stripes and polka dots inside the letters' },
      step: { s: ['“Highball stepper”', [['The patterns are blown up very large.']]], f: ['Ink', 'Runs edge to edge'] },
      jack: { cut: ['s'], put: { b: [8, 4, 0, 3] }, f: '“Jack white,” with calligraphy thin enough to pass for drawing' },
      scale: { words: { b: [['A shape in its own right', 'The dots at full size']] }, s: ['Scale', [['The same dots print as gray in one and fill a whole letter in another.']]], f: ['The most open grid', '“Jack white”'] } } },
  'branding-graphics': {
    front: { os: 'I’ve made covers, posters and logos for musicians and small brands since 2008.', sleeve: 'The covers are folk, pop, ambient and DJ records.', poster: 'The landscapes are two photographs in one.', window: 'This is a 4 by 6 photograph, mocked up at window size.', logo: 'Each one was drawn for its client.' },
    os: [
      ['Some of these had a client and a deadline, and some were for friends starting something new.'],
      ['I did the type, the photography and the drawing myself.', 0, 0, 'sleeve'],
      ['The logos are for a fashion collective, a DJ, a lifestyle brand and others.', 0, 1, 'logo'],
      ['Some of it was shot on film and some was drawn by hand.', 1, 2, 'window']],
    note: ['Since 2008', 'Graphic design and photography'],
    pages: {
      sleeve: { cut: ['s'], f: 'They had to work on vinyl and as a thumbnail' },
      poster: { cut: ['s'], f: 'Landscapes, and posters made from patterns' },
      window: { s: ['The window', [['It’s a photograph of lights, out of focus.']]], f: ['“Bokeh’s Fall”', 'Orange and pink on black'] },
      logo: { cut: ['s'], f: 'Spear Collective, Hey SD, J. Christianson, DJ MIA and Okina' } } },
  arc: {
    label: { scan: 'Scan', value: 'Value', cover: 'Coverage', time: 'Time', made: 'The build' },
    front: { os: 'I designed and built A.R.C., an iPhone app that tells you whether your insurance would cover what you own.', scan: 'It works on one room at a time.', value: 'The total adds up by room and by category.', cover: 'The app compares the total with your policy.', time: 'It’s a lot faster than typing it all in.', made: 'It’s on the App Store now.' },
    os: [
      ['I had a renovated house full of things I’d collected over the years, and nothing that would hold up in an insurance claim.'],
      ['Every home inventory app I tried wanted me to type it all in, so I built A.R.C., an iPhone app that starts with the camera.', 0, 0, 'scan'],
      ['It shows you what you own, what it would cost to replace and whether your policy covers it.', 1, 1, 'cover'],
      ['I ran product, design, brand and engineering myself, with AI writing the code.', 0, 2, 'made'],
      ['It went from idea to the App Store in ten weeks.', 1]],
    note: ['iPhone app', 'On the <a href="https://apps.apple.com/us/app/a-r-c-home-inventory-ai/id6762497959" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px">App Store</a>'],
    pages: {
      scan: { s: ['Scan', [['Photograph or film a room and AI lists what’s in it.'], ['You check the list and fix anything it got wrong.', 1]]], f: ['It also notes', 'The material, the style and the condition'] },
      value: { cut: ['s'], put: { b: [7, 5, 0, 3] }, f: 'What it would cost to buy everything again today, whatever you originally paid' },
      cover: { s: ['Coverage', [['If your policy falls short, you see by how much.'], ['A PDF report is ready to send to your insurance agent.', 1]]], f: ['This sample home', '$11,630 short'] },
      time: { cut: ['s'], put: { b: [0, 12, 2, 1] }, f: 'A 16-room house takes about two hours. By hand it would take an estimated 16 to 24 working days.' },
      made: { s: ['The build', [['I spent the first two weeks testing whether AI could reliably name what’s in a room from an ordinary phone photo.']]], f: ['Weeks three to ten', 'Design, code, brand and launch'] } },
    spec: { to: 'made', card: 'Claude Sonnet 5.5, Perceptron Mk1, React, Supabase', foot: ['After each scan', 'You check the list and correct it'],
      path: [['The phone', 'A photo, or a sweep of the room'], ['A vision model', 'Claude for photos, Mk1 for video'], ['The list', 'Name, material, condition, price'], ['The policy check', 'The total against the limit'], ['The report', 'For the insurance agent']],
      rows: [['Photo recognition', 'Claude Sonnet 5.5'], ['Video recognition', 'Perceptron Mk1'], ['iPhone app', 'React and TypeScript in Capacitor'], ['Server', 'Node and Express'], ['Database', 'Postgres on Supabase'], ['Item categories', '13, sorted the way claims are'], ['Reports', 'PDF and spreadsheet'], ['Hosting', 'Railway'], ['Built with', 'Claude Code']] } },
  dsc: {
    front: { os: 'I designed and built the app that runs a gym in North Texas.', ask: 'It works with Claude and ChatGPT.', ok: 'The owner has the final say.', week: 'The owner can schedule a month in one sentence.', app: 'It opens on the athlete’s next session.', site: 'The photos are of the gym’s own members.' },
    os: [
      ['Dallas Sport Collective had grown to more than a hundred athletes and ran on notes, texts, emails and several apps with monthly fees.'],
      ['I built one app that handles sign-ups, waivers, scheduling and invoicing.', 0, 0, 'app'],
      ['The owner runs the schedule by typing or talking to an AI.', 0, undefined, 'week'],
      ['Athletes can ask their own AI what’s open and request a time.', 1, 1, 'ask'],
      ['Nothing is booked until the owner approves it.', 0, undefined, 'ok'],
      ['I also designed the gym’s brand and its website.', 0, 2, 'site']],
    note: ['Celina and McKinney, Texas', 'Brand, website and app'],
    pages: {
      ask: { put: { b: [7, 5, 0, 1] }, face: { s: ['ask', [7, 5, 1, 2]] }, f: 'An athlete asking AI for a session' },
      ok: { s: ['One tap', [['Each request goes into the owner’s queue.'], ['The athlete gets a reply as soon as it’s approved.', 1]]], f: ['Schedule questions', 'Answered by the AI right away'] },
      week: { cut: ['s'], put: { a: [7, 5, 0, 3] }, f: 'The owner booking a month of sessions by chat' },
      app: { s: ['The athlete app', [['New athletes sign up, sign the waiver and get a trainer.'], ['After that, their sessions and requests are all here.', 1]]], f: ['Programs', 'NFL Combine prep, prenatal fitness, physical therapy'] },
      site: { cut: ['s'], put: { a: [0, 12, 2, 1] }, f: 'The gym’s website' } },
    spec: { to: 'site', card: 'Next.js, Postgres, Claude, MCP', foot: ['Booking rules', 'Set by the owner in the app'],
      path: [['The athlete’s AI', 'Claude or ChatGPT'], ['The gym’s MCP server', 'Can read the schedule and send a request'], ['The booking rules', 'Trainer hours, double-bookings, floor space'], ['The owner', 'Approves the request'], ['The calendar', 'The session is booked']],
      rows: [['MCP server', '11 tools for athletes'], ['Scheduling agent', 'Claude, with 61 tools for the owner'], ['Sign-in for AI', 'OAuth 2.0'], ['Booking', 'One set of rules checks every session'], ['App', 'Next.js, React and TypeScript'], ['Database', 'Postgres, 38 tables'], ['Hosting', 'Vercel'], ['Built with', 'Claude Code']] } },
  sizzle: {
    front: { os: 'Faux Reel gives a team a sizzle reel without shooting a video.', beat: 'Most of the work went into the timing, because that’s what makes stills feel like video.', cuts: 'The cuts give each reel its own pace and personality.', photos: 'It takes its colors from your photos, so the reel matches your brand.', code: 'Anyone can add it to a site by pasting in a few lines.' },
    os: [
      ['Motion gets attention, but a sizzle reel usually takes a shoot, an editor and a video to host.'],
      ['Most teams already have good photos, and Faux Reel turns those into a reel.', 0, 0, 'beat'],
      ['Anyone can make one without opening an editing program.', 0, 1, 'photos'],
      ['It runs live on a website, and it saves as a GIF or an MP4 for everywhere else.', 1, 2, 'code'],
      ['I built it in a day with Claude Code and made it open source, so it’s free for anyone to use.']],
    note: ['Open source', 'Product, motion design and engineering'],
    pages: {
      beat: { s: ['The timing', [['Faux Reel holds on each photo for a beat, so people have time to see it.']]], f: ['Plays in', 'The browser, with no video to edit or host'] },
      cuts: { cut: ['s'], put: { a: [0, 12, 0, 3] }, f: 'Fourteen cuts let a team make very different reels from the same photos' },
      photos: { s: ['Your photos', [['You can try Faux Reel on your own photos before adding it to a site.'], ['Nothing is uploaded, so unreleased work is safe to try.', 1]]], f: ['Click any cut', 'To see how it changes the feel'] },
      code: { cut: ['s'], put: { a: [0, 8, 0, 3], b: [8, 4, 0, 3] }, f: 'Faux Reel adds almost nothing to what the photos already weigh' } },
    spec: { to: 'code', card: 'Web component, 4.8KB, no dependencies', foot: ['To install', 'One script tag'],
      path: [['Your photos', 'Two to eight of them'], ['The palette', 'Five colors pulled from the photos'], ['The cuts', 'Fourteen kinds, timed to a beat'], ['The reel', 'Live on a page, or a GIF or MP4']],
      rows: [['Format', 'Web component or React'], ['Size', '4.8KB gzipped'], ['Dependencies', 'None'], ['Motion', 'CSS animation'], ['Privacy', 'Photos stay in the browser'], ['Export', 'GIF and MP4, 131 frames'], ['License', 'MIT'], ['Built with', 'Claude Code']] } },
  'sally-design-system': {
    front: { os: 'The design system puts Sally Beauty’s color expertise at the center of its emails and homepage.', ideas: 'The strategy is to teach color as well as sell it.', frame: 'The homepage can change every week and still feel familiar to customers.', mail: 'The emails give customers a reason to open, even when there’s no sale.', kit: 'With a shared set of blocks, no one starts from scratch.', ai: 'The team makes the creative calls and AI does the repetitive work.' },
    os: [
      ['What sets Sally Beauty apart is how much its stores know about hair color.'],
      ['My strategy was to bring that knowledge into the emails and homepage, so customers come for advice as well as a good price.', 0, undefined, 'ideas'],
      ['Retail changes every week, and a sale, a launch and a how-to each need their own look.', 1, 1, 'frame'],
      ['One design system makes room for all of them and keeps the brand recognizable.', 0, 0, 'kit'],
      ['AI handles the production, so work that took weeks now takes minutes.', 1, 2, 'ai']],
    note: ['Sally Beauty', 'Creative strategy and design system'],
    pages: {
      ideas: { s: ['Education and expertise', [['The homepage connects customers with a licensed colorist, so they feel confident trying a new color at home.']]], f: ['In the store', 'The level and tone guide helps customers choose from more than 8,000 shades'] },
      frame: { cut: ['s', 'b'], put: { a: [0, 12, 0, 3] }, f: 'The system lets Sally lead with a story, a campaign or a promotion, based on what matters to customers that week' },
      mail: { words: { a: [['A magazine in the inbox', 'Inspiration for the next color']], b: [['A drop sold in big type', 'Makes a new color feel like an event']], c: [['Loud on purpose', 'Makes the deal clear in seconds']] }, s: ['The emails', [['The design system is flexible enough to teach and inspire as well as sell, so Sally can reach customers who aren’t ready to buy yet.']]], f: ['All three', 'The same blocks keep them recognizable as Sally'] },
      kit: { cut: ['s'], put: { a: [0, 8, 0, 3], b: [8, 4, 0, 3] }, f: 'Type and color are set once, so the brand can evolve without redesigning every layout' },
      ai: { s: ['One request', [['The team starts from finished layouts and spends the extra time on the concept.']]], f: ['Banners', 'One template carries a campaign to every size, with no resizing by hand'] } },
    spec: { to: 'ai', card: 'Design tokens, 35 blocks, a Figma plugin', foot: ['Used by', 'People and AI, on the same templates'],
      path: [['A request', 'Campaign, sale or new product'], ['Sally Marketing OS', 'Finds the photography and the products'], ['AI', 'Writes the copy'], ['The template', 'Flexible blocks, fixed type and color'], ['Figma', 'The plugin builds it for the team']],
      rows: [['Email', '14 blocks'], ['Homepage', '21 blocks, 11 concepts'], ['Banners', 'Five shapes, from square to 3:1'], ['Type', 'Satoshi, set as tokens'], ['Color', 'Tokens, checked for accessibility'], ['Templates', 'HTML, CSS and JavaScript'], ['Figma', 'A plugin that fills the templates'], ['Copy', 'Claude']] } },
  'hill-country-kitchen': {
    label: { green: 'Sage' },
    front: { os: 'I designed this kitchen for a house in the Texas Hill Country.', green: 'The cabinets go floor to ceiling on three walls.', marble: 'It covers the full wall behind the range.', oak: 'The island stands on legs like a piece of furniture.', brass: 'It’s unlacquered and will darken with use.', mix: 'New and vintage pieces share the room.' },
    os: [
      ['I designed the room around four materials: sage paint, white oak, Calacatta marble and unlacquered brass.', 0, 0, 'green'],
      ['I picked them before I drew the first cabinet.', 1],
      ['The oak is finished in oil and meant to show wear.', 0, 1, 'oak'],
      ['There’s room to walk all the way around the island.', 1, 2, 'room'],
      ['I took it from the first layout through the construction drawings and installation.'],
      ['I also designed the living room and the primary bath in this house.', 1]],
    note: ['Texas Hill Country', 'Interior design and construction drawings'],
    pages: {
      green: { s: ['Sage', [['It’s matte, because satin would have looked too contemporary.']]], f: ['Pantry doors', 'Full height, with brass bolts'] },
      marble: { cut: ['s'], put: { c: [0, 6, 2, 1], b: [6, 6, 2, 1] }, f: 'Calacatta marble, with gray and gold veining' },
      oak: { s: ['White oak', [['The island is the first thing you see from the entry.']]], f: ['Island top', 'One slab of marble, eight feet of counter'] },
      brass: { pic: { s: ['hill-country-kitchen/clock', [7, 5, 2, 1], .72, .3, .55] }, f: 'The pantry bolts, the range trim and a sconce' },
      mix: { s: ['Old and new', [['I mixed periods on purpose.']]], f: ['Pendants', 'Schoolhouse'] },
      dining: { cut: ['s'], put: { b: [0, 6, 2, 1], c: [6, 6, 2, 1] }, f: 'The dining end, with a dark stained table and leather chairs' } } },
};
