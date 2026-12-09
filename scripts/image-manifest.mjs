/**
 * Image manifest — prompts authored for the AK site.
 *
 * BRAND_PREAMBLE is prepended to every job, so each job only describes its
 * subject. Style is locked here once: white bg, navy/grey/orange, Swiss/Apple
 * minimalism, no gradients/shadows/photos.
 *
 *   pages: [{ id, out, size, alt, prompt }]
 *   posts: [{ slug, hero:{size,alt,prompt}, inlines:[{size,alt,prompt}, ...] }]
 *
 * Per-post image COUNT is decided by the generator from the post's word count
 * (imageCountForWords). Author inline prompts in priority order — the generator
 * uses as many as the word count calls for (hero + first N inlines).
 */

export const BRAND_PREAMBLE = [
  'Premium editorial concept illustration in a confident flat modern vector style — the kind of metaphor-driven graphic a high-end B2B strategy brand uses to headline an article. NOT a labelled flowchart, NOT boxes-and-arrows, NOT a wireframe.',
  'Express ONE clear idea through a single concrete visual metaphor (a machine, a gear train, a balance scale, a tangle resolving into an orderly network, a signal, a gauge, a path).',
  'Background is pure flat white #FFFFFF, edge to edge and seamless — no cream, beige, grey wash, texture, border, or vignette.',
  'Strict brand palette ONLY: deep navy #1F3D73 is the dominant colour; a warm orange #F97316 is the single sparing accent — one focal glow / needle / highlight the eye lands on; medium-to-light grey (#475569 and #CBD5E1) is for secondary, background, or "before / noise" elements. Absolutely no other colours — no other blues, no teal, green, purple, yellow, or pastels.',
  'Deliberately combine two registers: fine confident line-art for context and secondary shapes, PLUS bold SOLID FILLED navy shapes for the focal subject. Orange is reserved for the one most important thing.',
  'Flat clean 2D geometry, generous negative space, everything on a tidy implied grid. A very subtle soft shadow or a soft orange radial glow is allowed for depth — but no heavy gradients, no 3D render, no photorealism, no skeuomorphic texture, no bevels.',
  'Restrained, intelligent, a little mechanical — like the illustration-diagrams in a top management-consultancy report. Let it breathe. No text or labels unless explicitly requested; if requested, keep them very short in a clean geometric sans-serif.',
].join(' ');

const W = '1536x1024';

export const pages = [
  {
    id: 'page-home-funnel',
    out: 'public/images/pages/home-funnel.webp',
    size: W,
    // Alt describes what is DRAWN, not what the section is about — the prompt below
    // renders a prospect-filtering metaphor, not the three-step engagement ladder.
    alt: 'A scatter of unqualified prospects drawn through a funnel and emerging as one committed client',
    prompt:
      'Metaphor: a wide scatter of thin grey line-dots (many unqualified prospects, all noise) on the left is drawn through a bold solid-filled navy funnel in the centre and emerges on the right as a single solid navy diamond lit with a soft orange radial glow — one committed client. The funnel is the confident focal object; the scattered dots are light grey line-art. Wide banner, lots of white space, no text.',
  },
  {
    id: 'page-clear-stages',
    out: 'public/images/pages/clear-stages.webp',
    size: W,
    alt: 'CLEAR in three stages: Package, Prove and Sell, Systemise',
    prompt:
      'Metaphor: three bold, solid-filled navy concept-icons in a confident row on one clean baseline, connected by a fine navy line with small orange nodes between them, each icon casting a very subtle soft shadow. (1) a solid navy cube being wrapped and sealed — packaging an offer; (2) two solid navy speech/proposal forms meeting with a small orange spark where they touch — proving and selling in real conversations; (3) a solid navy gear meshed with a smaller solid orange gear — a repeatable system running. Premium, generous white space, no text labels.',
  },
  {
    id: 'page-clear-pricing',
    out: 'public/images/pages/clear-pricing.webp',
    size: W,
    alt: 'CLEAR payment schedule over three months: 50,000 then 1 lakh then 1 lakh',
    prompt:
      'Metaphor: a confident three-milestone payment timeline on one bold navy baseline. Three solid-filled milestone circles with very subtle soft shadows — the first accented in solid orange with a soft glow to mark the start, the other two solid navy. One short word-label beneath each circle in a clean geometric sans-serif, exactly: "Month 1", "Month 2", "Month 3". Do NOT draw any currency amounts, rupee symbols or numbers other than 1, 2, 3. Premium, spare, lots of white space.',
  },
  {
    id: 'page-prc-flow',
    out: 'public/images/pages/prc-flow.webp',
    size: W,
    alt: 'Pipeline Reality Check: your data in, one week, a written verdict out',
    prompt:
      'Metaphor: three bold solid-filled navy concept-icons in a confident row on one clean baseline, joined by a fine navy line with small orange nodes, each with a very subtle soft shadow. (1) a solid navy stack of data rows / spreadsheet — twelve months of deals going in; (2) a solid navy clock or single calendar tile with a small orange marker — one week; (3) a solid navy report document with an orange wax-seal / verdict mark — a written verdict coming out. Premium, generous white space, no extra text.',
  },
  {
    id: 'page-postie-inbox',
    out: 'public/images/pages/postie-inbox.webp',
    size: W,
    alt: 'An empty page on one side, a neat stack of finished pages arriving in an inbox tray on the other',
    prompt:
      'Metaphor: the blank page problem solved. LEFT: a single thin grey outlined rectangle, completely empty, with a faint grey cursor mark in its top corner — the blank page, drawn light and lifeless. A fine navy line carries across the composition to the RIGHT, where a bold solid-filled navy inbox tray holds a neat, evenly stacked pile of finished navy pages with fine grey text-lines ruled on them; the top page in the stack is lit with a soft orange radial glow and carries one small solid orange mark. The stack is the confident focal object. Wide banner, generous white space, no text.',
  },
  {
    id: 'page-postie-doors',
    out: 'public/images/pages/postie-doors.webp',
    size: W,
    alt: 'Three closed grey doorways beside one open navy doorway with orange light coming through',
    prompt:
      'Metaphor: three doors that close and one that opens. THREE thin grey line-art doorways stand in a row, each firmly shut, drawn light and flat and slightly recessive. To their RIGHT, set apart with clear white space, ONE bold solid-filled navy doorway stands open, with a soft warm orange glow spilling out through the opening onto the floor line. All four doorways sit on one clean implied baseline. Restrained, architectural, generous negative space, no text or labels.',
  },
  {
    id: 'page-postie-week',
    out: 'public/images/pages/postie-week.webp',
    size: W,
    alt: 'An hour of setup feeding a gear that delivers posts on evenly spaced days',
    prompt:
      'Metaphor: one hour of setup, then a weekly rhythm running by itself. THREE bold solid-filled navy concept-icons in a confident row on one clean baseline, joined by a fine navy line with small solid orange nodes between them, each icon casting a very subtle soft shadow. (1) a solid navy clock face showing a single hour sweep — the onboarding hour; (2) a solid navy gear meshed with a smaller solid orange gear — the machinery running; (3) a row of four evenly spaced solid navy calendar tiles on one baseline, each carrying a small page mark, the nearest tile lit with a soft orange glow — posts landing on fixed days. Premium, spare, lots of white space, no text labels.',
  },
  {
    id: 'page-postie-filter',
    out: 'public/images/pages/postie-filter.webp',
    size: W,
    alt: 'A stream of drafts passing through filter gates, repeats falling away, one approved draft emerging',
    prompt:
      'Metaphor: the quality machinery that catches bad drafts. LEFT: a loose stream of thin grey line-art page shapes moving right, several of them visibly identical to each other — repetition, noise. CENTRE: two or three bold solid-filled navy filter gates or sieve bars stacked in sequence; the duplicate grey pages catch on the bars and fall away downward as light grey discards. RIGHT: a single solid-filled navy page emerges cleanly onto a baseline, lit with a soft orange radial glow and carrying one small solid orange check mark. Wide banner, mechanical and precise, generous white space, no text.',
  },
  {
    id: 'page-client-acquisition-system',
    out: 'public/images/pages/client-acquisition-system.webp',
    size: W,
    alt: 'A machine that turns scattered strangers into a steady line of clients',
    prompt:
      'Metaphor: a confident client-producing machine. LEFT: a loose scatter of thin grey line-dots — strangers, noise. CENTRE: a bold solid-filled navy machine housing with two meshed navy gears visible and one small orange indicator lamp glowing softly — the system, running. RIGHT: the dots emerge as an orderly, evenly spaced queue of solid navy circles on one clean baseline, the front circle lit with a soft orange glow — clients arriving on purpose. Wide banner, generous white space, no text.',
  },
  {
    id: 'page-client-acquisition-system-parts',
    out: 'public/images/pages/client-acquisition-system-parts.webp',
    size: W,
    alt: 'Five connected parts of one system, in a row on a single baseline',
    prompt:
      'Metaphor: five bold solid-filled navy concept-icons in a confident row on one clean baseline, joined by a fine navy line with small orange nodes between them, each with a very subtle soft shadow. (1) a solid navy cube wrapped with a band — one packaged offer; (2) a solid navy magnet drawing three small grey dots toward it — the right prospects arriving; (3) a solid navy open document with a small rising-graph mark — proof building trust; (4) two solid navy speech forms meeting with a small orange spark at the touch point — the sales conversation; (5) a solid navy circular loop-arrow enclosing a small orange core — delivered work feeding the next client. Premium, generous white space, no text labels.',
  },
  {
    id: 'page-client-acquisition-system-rhythm',
    out: 'public/images/pages/client-acquisition-system-rhythm.webp',
    size: W,
    alt: 'A steady weekly pulse running above a row of blank tiles',
    prompt:
      'Metaphor: a confident weekly rhythm. A long row of seven identical clean flat empty square tiles in light grey line-art runs along the bottom, evenly spaced, each tile completely blank inside. Above the tiles, one continuous bold navy pulse-line beats steadily left to right, with one small solid orange peak positioned directly above each tile — the same small effort, every single week, never stopping. At the far right the pulse-line ends in a solid navy circle lit with a soft orange glow — the compounding result. Wide banner, spare and mechanical, generous white space. ABSOLUTELY NO text, NO letters, NO numbers, NO words anywhere in the image — the tiles must be empty.',
  },
  {
    id: 'page-marketing-for-professional-services',
    out: 'public/images/pages/marketing-for-professional-services.webp',
    size: W,
    alt: 'An expert firm behind a closed door, and a stranger judging it from outside',
    prompt:
      'Metaphor: judging expertise you cannot see. On white, a single tall navy-outlined door, closed, standing flat-on at the centre-right of the frame. At the left, one small navy-outlined figure stands facing the door. Between them, three small navy-outlined panes set into the door at eye level, like windows, and only one of them is filled solid orange with crisp hard edges: the one thing the stranger can see through. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.',
  },
  {
    id: 'page-marketing-for-professional-services-parts',
    out: 'public/images/pages/marketing-for-professional-services-parts.webp',
    size: W,
    alt: 'Four parts that let a stranger trust an expert firm before the first meeting',
    prompt:
      'Subject: on white, four small navy-outlined shapes in an even row on one thin navy baseline, joined left to right by a thin navy line. (1) a narrow navy-outlined arrow pointing at a single dot: a clear position; (2) a navy-outlined open page with three short lines: published judgement; (3) a navy-outlined signal mast with two small arcs: presence; (4) a small navy-outlined square with one solid orange dot at its centre, crisp hard edges: a first step a stranger can take. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.',
  },
  {
    id: 'page-marketing-for-professional-services-rhythm',
    out: 'public/images/pages/marketing-for-professional-services-rhythm.webp',
    size: W,
    alt: 'A small weekly routine that keeps going through busy client months',
    prompt:
      'Subject: on white, a thin navy-outlined calendar grid of five columns and four rows. Most cells hold small navy-outlined stacked rectangles, like piled client files, some cells crowded. The leftmost column is different: ALL FOUR of its cells, top to bottom, each hold exactly one identical small solid orange square with crisp hard edges and no files at all, so four orange squares form one straight vertical line down the left side of the grid. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.',
  },
  {
    id: 'page-marketing-for-training-companies',
    out: 'public/images/pages/marketing-for-training-companies.webp',
    size: W,
    alt: "A training firm's topics filed in a pile, and one programme lifted out as a named outcome",
    prompt:
      'Metaphor: the topic pile versus one named outcome. On white, at the left, a neat navy-outlined stack of about eight identical flat rectangles, like brochures piled on a desk, all the same size and plain. From the top of the stack, one single rectangle has been lifted out and placed to the right, standing upright and slightly larger, with one small solid orange square with crisp hard edges at its top-left corner: the one programme a sponsor can name. A thin navy line joins the stack to the lifted card. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.',
  },
  {
    id: 'page-marketing-for-training-companies-parts',
    out: 'public/images/pages/marketing-for-training-companies-parts.webp',
    size: W,
    alt: 'Four parts that turn a training topic into a programme a buyer can sponsor',
    prompt:
      'Subject: on white, four small navy-outlined shapes in an even row on one thin navy baseline, joined left to right by a thin navy line. (1) a narrow navy-outlined arrow pointing at a single dot inside a small group of three dots: a problem and a group; (2) two small navy-outlined bars side by side, the right one taller: proof of change; (3) a navy-outlined signal mast with two small arcs: presence; (4) a small navy-outlined square with one solid orange dot at its centre, crisp hard edges: a first step a stranger can take. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.',
  },
  {
    id: 'page-marketing-for-training-companies-rhythm',
    out: 'public/images/pages/marketing-for-training-companies-rhythm.webp',
    size: W,
    alt: 'A small weekly routine that keeps running through busy delivery months',
    prompt:
      'Subject: on white, EXACTLY SEVEN tall navy-outlined rectangles of different heights standing side by side on one thin navy baseline, like a bar chart of a training calendar, tall in the middle and shorter at the ends. The rectangles are empty inside, no figures, no icons. Running straight through all seven rectangles at the same low height is one thin continuous navy line. On that line sit EXACTLY SEVEN identical small solid orange squares with crisp hard edges, ONE INSIDE EVERY SINGLE RECTANGLE with none skipped, so the orange squares form an unbroken evenly spaced row: the same small effort every week, whatever the season. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.',
  },
  {
    id: 'page-lead-generation-for-marketing-agencies',
    out:'public/images/pages/lead-generation-for-marketing-agencies.webp',
    size: W,
    alt: 'An agency sending leads out to clients while its own funnel sits empty',
    prompt:
      'Metaphor: the agency that fills everyone else\'s pipeline but not its own. On white, at the centre, one simple navy-outlined building shape with a flat roof. From its right side, four thin navy lines run out to four small navy-outlined funnels on the right, each funnel holding a few small navy dots. At the left of the building stands one more navy-outlined funnel, the same size, completely empty except for a single small solid orange dot resting at its narrow bottom, crisp hard edges. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.',
  },
  {
    id: 'page-lead-generation-for-marketing-agencies-channels',
    out: 'public/images/pages/lead-generation-for-marketing-agencies-channels.webp',
    size: W,
    alt: 'Ways work reaches an agency, and the few that it controls',
    prompt:
      'Subject: on white, EXACTLY SIX navy-outlined circles, the same size, in ONE straight horizontal row across the upper half of the frame, evenly spaced, no other circles anywhere. Each holds one different simple navy line icon, no repeats: two linked rings, a folded document, a magnifying glass, a paper plane, two overlapping squares, a small star. From the bottom of every circle a thin straight vertical line drops down to one wide navy-outlined rectangle below them. Exactly three of the six lines, the ones under the magnifying glass, the paper plane and the overlapping squares, are solid orange with crisp hard edges; the other three are navy. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.',
  },
  {
    id: 'page-lead-generation-for-marketing-agencies-parts',
    out: 'public/images/pages/lead-generation-for-marketing-agencies-parts.webp',
    size: W,
    alt: 'Four parts that turn an agency\'s capabilities into a reason to be chosen',
    prompt:
      'Subject: on white, EXACTLY FIVE shapes and one arrow, nothing else. At the left, a tall navy-outlined card with many short identical navy lines stacked down it, like a long menu. One single thin navy arrow points right from it. To the right of the arrow, four small navy-outlined shapes sit in an even row on one thin navy baseline: (1) a narrow arrow pointing at a single dot; (2) an open page with three short lines; (3) a signal mast with two small arcs; (4) a small square with one solid orange dot at its centre, crisp hard edges. No other arrows, squares or lines. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.',
  },
  {
    id: 'page-lead-generation-for-marketing-agencies-rhythm',
    out: 'public/images/pages/lead-generation-for-marketing-agencies-rhythm.webp',
    size: W,
    alt: 'A small weekly new-business routine that keeps running in busy delivery months',
    prompt:
      'Subject: on white, a long horizontal row of eight tall navy-outlined columns of different heights, like a bar chart of delivery workload, some very tall and some short, uneven. Running straight through all eight columns at the same low height is one thin continuous navy line, and on that line, one inside each column, sits one identical small solid orange square with crisp hard edges: the same small effort every week, whatever the workload. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.',
  },
  {
    id: 'page-about-pathway',
    out: 'public/images/pages/about-pathway.webp',
    size: W,
    alt: 'From strategy to a working pipeline',
    prompt:
      'Metaphor: a confident left-to-right transformation. LEFT: a dense tangle of overlapping thin navy lines knotted around a single small orange core — ad-hoc, referral-dependent selling, all noise. A bold solid orange arrow crosses the centre. RIGHT: the tangle resolves into a clean orderly node-network — solid-filled navy nodes joined by straight navy links, three nodes lit with a soft orange glow — a working, connected pipeline. Premium editorial concept illustration, lots of white space, no text.',
  },
];

// helper to keep entries terse
const img = (alt, prompt) => ({ size: W, alt, prompt });

export const posts = [
 {
 slug: 'stop-relying-on-referrals',
 hero: img(
 'A pipeline tap held by another hand versus a tap you own',
 'Metaphor: two water taps side by side feeding one pipeline channel below. LEFT: a light grey line-art tap turned by a detached grey hand from outside the frame — flow you do not control, drops falling irregularly. RIGHT: a bold solid-filled navy tap with its own handle, a steady even stream falling, the stream lit with a soft orange glow — flow you own. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'The feast-or-famine revenue wave',
 'Subject: a single bold navy line on a small clean axis rising into a high crest then collapsing into a deep trough, repeating twice — a boom-and-bust wave. One small solid orange dot marks the bottom of a trough. Beside it, a faint light-grey straight steady line shows the alternative. Minimal, calm, white background, no text.'
 ),
 img(
 'Trust, timing and framing rebuilt as three deliberate blocks',
 'Subject: three bold solid-filled navy blocks being placed onto one clean baseline by a fine line-art crane hook, the middle block accented with a small soft orange glow. To the left, faint grey outlines of the same three blocks floating loose — the advantages a referral carries by luck. Flat, spare, generous white space, no text.'
 ),
 img(
 'Four weeks, four small deliberate steps',
 'Subject: four clean flat calendar tiles in a confident row on one baseline, each holding one simple solid navy mark: a list, a wrapped cube, a clock face, a document. A fine navy line threads through all four with a small orange node at the final tile. Minimal, tidy grid, white background, no text.'
 ),
 img(
 'Two streams feeding one pipeline',
 'Subject: two channels converging into one wider channel. The upper channel is light grey line-art with irregular dots — referrals, arriving on luck. The lower channel is bold solid navy with evenly spaced dots — the deliberate channel. Where they merge, the combined stream is navy with one orange-lit dot at the front. Flat, spare, no text.'
 ),
 ],
 },
 {
 slug: 'lead-generation-for-service-business',
 hero: img(
 'A huge volume funnel versus one precise path to a few right clients',
 'Metaphor: a contrast banner. LEFT: a very large light-grey line-art funnel being filled by a dense cloud of tiny grey dots, a few dropping out below — the SaaS volume machine, all noise. RIGHT: a single bold solid navy path drawn from one navy figure directly to a short tidy row of five solid navy diamonds, the first diamond lit with a soft orange glow — few, chosen, right. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'The two leads worth having: a warm path and a lit beacon',
 'Subject: a two-panel minimal diagram. LEFT panel: three solid navy circles joined by fine lines, the connecting line highlighted — a warm introduction path through people who know each other. RIGHT panel: one small lighthouse-like beacon in solid navy casting a soft orange light cone, with two grey dots turning toward it — problem-aware prospects finding you. Flat, spare, white background, no text.'
 ),
 img(
 'A founder-sized week powering four small channels',
 'Subject: one small solid navy hourglass at the left, from which four fine navy lines run to four simple solid navy icons in a row: an envelope, a handshake, a document, a podium. One line carries a small orange node. The lines are thin and short — a little time, deliberately split. Minimal, tidy, white background, no text.'
 ),
 img(
 'Qualifying out: many enter, few pass, on purpose',
 'Subject: a bold solid navy gate or sieve in the centre of the frame. From the left, a loose crowd of light grey line-art shapes of mixed sizes approaches; to the right of the gate only three solid navy diamonds continue on a clean baseline, the front one lit with a soft orange glow. A few grey shapes turn politely away below. Flat, spare, no text.'
 ),
 img(
 'Lead generation as one gear inside a larger machine',
 'Subject: a train of four meshed flat gears. One gear is solid orange and slightly highlighted — lead generation; the other three are solid navy — offer, follow-up, closing. All four visibly mesh; none turns alone. Generous white space, flat 2D, subtle soft shadows, no text.'
 ),
 ],
 },
 {
 slug: 'founder-led-sales-trap',
 hero: img(
 'Every deal routed through one narrow point: the founder',
 'Metaphor: many fine grey lines from the left, each starting at a small grey circle — prospects — all converging into one narrow bold gap occupied by a single solid navy figure, then fanning out on the right as only a few finished navy diamonds. The figure glows softly orange at the centre — brilliant, and a bottleneck. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'Three bodies of knowledge locked in one vault',
 'Subject: a bold solid navy vault door, slightly ajar, with a soft orange glow escaping the gap. Inside, three simple shapes are visible in outline: a checklist, a speech form, a balance scale — the qualification instinct, the stories, the deal judgement. Flat, spare, subtle shadow, white background, no text.'
 ),
 img(
 'The sale, documented: from one head to four pages',
 'Subject: a small solid navy head-profile on the left; four fine lines flow from it to four clean flat document tiles standing in a row on one baseline, each with a simple navy mark — a checklist, a question mark, a quote block, a rule line. The third document is accented with a small orange corner. Minimal, tidy, no other text.'
 ),
 img(
 'Handing over the sale in stages, not in one leap',
 'Subject: a staircase of four broad flat steps rising left to right. On each step a baton-like solid navy bar is passed from one small navy figure to another; on the top step only one figure remains, lit with a soft orange glow — the part that stays the founder’s. Flat, spare, clean baseline, white background, no text.'
 ),
 img(
 'The founder reserved for the few deals that need them',
 'Subject: a row of eight small deal-circles on one clean baseline; six are solid navy and connected below to a simple gear — handled by the system; two larger circles at the right are lit with a soft orange glow and connect upward by a fine line to one small solid navy figure — the founder, applied only where it matters. Minimal, no text.'
 ),
 ],
 },
 {
 slug: 'how-to-productize-your-service',
 hero: img(
 'Bespoke chaos packaged into one clear offer with a price',
 'Metaphor: a transformation banner. LEFT: a loose pile of mismatched light-grey line-art shapes tangled with a thin thread — bespoke everything, reinvented each time. A bold solid orange arrow crosses the centre. RIGHT: one confident solid navy cube, cleanly wrapped with a band, with a small flat tag attached whose edge is solid orange — one named, priced, repeatable offer. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'Four commitments that make one package: scope, outcome, price, timeline',
 'Subject: four flat square tiles clicking together into one larger square, drawn slightly apart so the joins show. Three tiles are solid navy with simple marks — a boundary frame, a target, a clock; the fourth tile is solid navy with a small solid orange price-tag mark. Subtle soft shadows, tidy grid, white background, no text.'
 ),
 img(
 'Choosing the one engagement your history already proves',
 'Subject: a tidy grid of twelve light grey line-art project shapes; one shape near the centre is solid navy, ringed by a fine orange circle with a soft glow — the engagement run many times, valued, and worth packaging. Everything else stays quiet grey. Minimal, generous white space, no text.'
 ),
 img(
 'A stated price on the door instead of a negotiation',
 'Subject: a single solid navy storefront-like doorway on a clean baseline, with one flat clear tag hanging beside it, the tag solid orange and blank — the price, stated up front. Approaching from the left, three small grey line-art figures, the first stepping confidently toward the door. Flat, spare, no text.'
 ),
 img(
 'A productised front door, a custom back room',
 'Subject: a simple flat floor-plan view: a small bold solid navy doorway at the front lit with a soft orange glow — the packaged offer — opening into a larger, quieter room drawn in fine grey line-art containing three loose bespoke shapes — the custom work behind it. One fine navy path runs from the door into the room. Minimal, no text.'
 ),
 ],
 },
 {
 slug: 'best-b2b-marketing-bangalore-wont-fix-offer',
 hero: img(
 'Marketing amplifies whatever offer it is given',
 'Metaphor: a flat side-view of a simple megaphone form drawn in bold solid navy, pointing right. Feeding into its mouthpiece from the left is a tangled, wavering fine grey line — the vague offer. Emerging from the bell on the right, the same wavering line, only larger and repeated three times — vagueness, amplified. Beneath the megaphone one small solid orange square sits untouched, the signal that was never fed in. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'Three agencies replaced, one offer unchanged',
 'Subject: three identical light-grey line-art amplifier boxes in a row on one clean baseline, each crossed out with a single fine grey stroke. Feeding all three from the left is one continuous bold solid navy tangled knot — the same unchanged offer passed to each. A small orange arrow curves back from the third box toward the knot, pointing at the real problem. Flat, spare, white background, no text.'
 ),
 img(
 'Two checks separate a marketing problem from an offer problem',
 'Subject: a simple flat two-way junction: one fine grey path enters from the left and splits at a small solid navy signpost into two clean paths. The upper path ends at a small navy megaphone icon; the lower path ends at a small navy package-box icon with a solid orange corner tag. Minimal, tidy geometry, generous white space, no text.'
 ),
 img(
 'Sharpen the offer first, then promotion compounds',
 'Subject: a left-to-right sequence on one baseline: a light grey blurred-edge blob, then a fine navy arrow into a crisp solid navy diamond — the sharpened offer — then a second arrow into three evenly spaced navy diamonds rising like steps, the last one accented with a soft orange glow. Flat, spare, clean rhythm, white background, no text.'
 ),
 ],
 },
 {
 slug: 'value-based-pricing-for-consultants',
 hero: img(
 'Price the outcome, not the hours',
 'Metaphor: a transformation banner. LEFT: a light grey line-art clock face with a thin counter strip beneath it, ticking off hours — expertise metered by time. A bold solid orange arrow crosses the centre. RIGHT: one confident solid navy upward step-line ending in a small peak, with a flat clean tag attached whose edge is solid orange — the outcome, priced as a whole. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'Three anchors set a value-based price',
 'Subject: a simple flat balance illustration: one clean horizontal baseline carrying three evenly spaced solid navy markers of rising height — the cost of the problem, the value of solving it, the cost of alternatives. Between the second and third stands one distinct flat tag with a solid orange edge, placed where the price belongs. Tidy geometry, white background, no text.'
 ),
 img(
 'A small fee beside a large problem',
 'Subject: a flat side-by-side comparison on one baseline: LEFT a large solid navy block with a fine crack running through it — the yearly cost of the problem; RIGHT, much smaller, a neat solid orange square — the fee. A fine grey bracket spans the gap between their heights, making the difference the argument. Minimal, generous white space, no text.'
 ),
 img(
 'Raise prices at the natural boundary',
 'Subject: a single fine grey timeline running left to right with evenly spaced small navy ticks; at one tick a clean vertical solid navy gate-line crosses the timeline, and beyond it the line continues slightly higher and in bolder navy, with one small solid orange dot marking the gate — the renewal where the new price begins. Flat, spare, no text.'
 ),
 ],
 },
 {
 slug: 'scale-beyond-the-founder',
 hero: img(
 'The founder steps out and the business keeps running',
 'Metaphor: a flat side-view of a simple machine made of three connected solid navy gears on one clean baseline, all turning. To the right, a single bold navy figure icon walks away from the machine along the baseline. Where the figure once stood inside the machine, a small solid orange gear has taken its place and meshes cleanly with the others. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 "Sorting the founder's work into keep and delegate",
 'Subject: a flat sorting diagram: on the left one tall stack of fine grey line-art task cards; from it two clean navy arrows diverge right into two columns. The upper column holds two solid navy cards, the short list only the founder keeps. The lower column holds five light grey cards, one stamped with a small solid orange checkmark, ready to hand over. Tidy geometry, white background, no text.'
 ),
 img(
 'Project spikes versus a steady retainer floor',
 'Subject: a minimal flat chart form: a fine grey jagged spiky line runs left to right, rising and crashing, the feast and famine of project revenue. Beneath it a calm solid navy horizontal band spans the full width, the recurring revenue floor, with one small solid orange dot at its right end. One clean baseline, generous white space, no text.'
 ),
 ],
 },
 {
 slug: 'ai-for-client-acquisition',
 hero: img(
 'AI as an accelerator bolted onto a working machine',
 'Metaphor: a flat side-view of a simple conveyor-belt machine drawn in fine grey and navy line-art, moving three solid navy circles left to right along one clean baseline. Bolted on top of the machine sits one compact solid orange booster module with two small speed lines behind each circle, showing the same machine now running faster. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'The bright line between AI grunt work and human trust moments',
 'Subject: a flat two-zone diagram split by one thin vertical orange line. Left zone: three small grey line-art icons in a tidy column, a document, a magnifying glass, a checklist, the repeatable grunt work. Right zone: two bold solid navy figure icons facing each other in conversation, the human trust moment. Clean geometry, white background, no text.'
 ),
 img(
 'A weekly rhythm with AI preparing each step',
 'Subject: a minimal flat weekly strip: five evenly spaced squares in a row on one baseline, four in fine grey line-art and one solid navy, each with a small dot beneath. A thin navy line threads through all five, and one small solid orange gear sits below the strip feeding a short arrow up into it. Tidy, spare, generous white space, no text.'
 ),
 ],
 },
 {
 slug: 'cold-outreach-for-consultants',
 hero: img(
 'One aimed message versus a scatter of ignored ones',
 'Metaphor: a flat composition of many fine grey line-art paper-plane icons scattered loosely across the upper area, all drifting in different directions. Below them, one bold solid navy paper plane flies on a single clean orange dotted trajectory line straight toward one solid navy circle target at the right. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'The four-part problem-first message structure',
 'Subject: exactly four horizontal rectangular bars stacked vertically with even gaps, aligned on one clean left edge, drawn as fine navy outlines on a completely plain pure-white background. Only the second bar from the top is filled solid orange; the other three stay as empty outlines. Nothing else in the frame, no texture, no pattern, no extra shapes, no text.'
 ),
 img(
 'Three spaced follow-ups, then the long game',
 'Subject: a flat horizontal timeline on one thin grey baseline: three evenly spaced solid navy envelope icons left to right, each slightly smaller than the last, with fine grey tick marks between them. After the third, the baseline continues as a long calm orange dotted line toward a small navy circle far right. Spare, clean, generous white space, no text.'
 ),
 ],
 },
 {
 slug: 'sales-system-for-small-service-business',
 hero: img(
 'Deals leaking between stages of an ad-hoc sales pipeline',
 'Metaphor: a flat horizontal pipe drawn in fine navy line-art running left to right across the frame, made of five short segments joined by small gaps. From three of the gaps, small solid navy droplets fall downward and pool on a thin grey baseline. One single orange droplet falls from the widest gap. Flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'The five stages of a service sale, from enquiry to won',
 'Subject: exactly five solid navy circles in one straight horizontal row with even spacing, connected by a single thin grey line running through their centres. The circles grow very slightly larger from left to right. Only the last circle on the right is filled solid orange instead of navy. Completely plain pure-white background, nothing else in the frame, no text.'
 ),
 img(
 'The weekly pipeline review: three questions, thirty minutes',
 'Subject: a simple flat kanban board of five tall narrow navy-outlined columns side by side on white. A few small rounded rectangle cards sit inside the columns as fine navy outlines. One single card is filled solid orange and sits in the third column. A small navy circular clock icon floats above the board at the top right. Spare, clean, generous white space, no text.'
 ),
 img(
 'Handing the first three stages to someone else',
 'Subject: two flat navy line-art hands drawn in profile, one on the left passing a small flat rectangular clipboard to the other on the right. The clipboard shows three short horizontal navy lines. A single thin orange dotted line runs from the right hand onward to the right edge. Flat premium vector, generous white space, no text.'
 ),
 ],
 },
 {
 slug: 'ad-agency-from-big-clients-to-many-small',
 hero: img(
 'Shifting from a few big clients to many small ones',
 'Subject: a flat conceptual banner contrasting two simple states joined by a thin orange arrow. Left: one large navy circle. Right: a tidy grid of many small navy circles. Minimal text, lots of white space.'
 ),
 inlines: [
 img(
 'Owning the result instead of delivering the brief',
 'Subject: a minimal two-state diagram. Left: a navy document icon. Thin orange arrow. Right: a simple target / outcome icon. Spare, clean, plenty of white space.'
 ),
 ],
 },
 {
 slug: 'advertising-agency-one-sellable-offer',
 hero: img(
 'Scattered services converging into one sellable offer',
 'Subject: a flat conceptual banner. On the left, several small scattered navy shapes of different kinds; thin grey lines funnel them toward a single clean navy rectangle on the right, outlined and accented in orange. Lots of white space.'
 ),
 inlines: [
 img(
 'Packaging chaos into one thing with a name and a price',
 'Subject: a minimal diagram of a single packaged offer — one clean rectangle with a small price tag detail in orange. Around it, a few faint grey scattered shapes being drawn in. Flat, spare, white background.'
 ),
 ],
 },
 {
 slug: 'ai-adoption-business-model-problem',
 hero: img(
 'AI adoption is a business-model shift, not a tool',
 'Subject: a flat conceptual banner contrasting two simple line trends on a small axis. One straight diagonal navy line. Beside it, a line that stays flat then steps sharply upward, accented in orange. Minimal, calm, white background.'
 ),
 inlines: [
 img(
 'Effort-driven work versus leverage',
 'Subject: a minimal two-panel diagram. Left panel: many small navy figures all pushing. Right panel: one small navy figure beside a simple system block, output arrow larger, accented in orange. Flat, spare.'
 ),
 ],
 },
 {
 slug: 'aida-to-ai-messaging-frameworks-workflows',
 hero: img(
 'A classic framework transformed into an AI workflow',
 'Subject: a flat conceptual banner. On the left a simple navy funnel shape; a thin orange arrow; on the right a simple connected workflow of small nodes and a gear. Minimal, white background.'
 ),
 inlines: [
 img(
 'The AIDA funnel: Attention, Interest, Desire, Action',
 'Subject: a minimal vertical four-stage funnel narrowing top to bottom, each stage a thin horizontal band with a short label:,,. Navy bands, grey labels, the bottom stage accented in orange. Clean, spare.'
 ),
 img(
 'From framework to operational workflow',
 'Subject: a minimal left-to-right transformation. A single navy box, a thin orange arrow, then a row of three small connected step-nodes,. Flat, evenly aligned, white background.'
 ),
 ],
 },
 {
 slug: 'boutique-law-firm-productised-advisory',
 hero: img(
 'From reactive practice to proactive advisory',
 'Subject: a flat conceptual banner with two states joined by a thin orange arrow. Left: a simple alert / lightning icon. Right: a simple repeating-calendar icon. Navy line-art, grey labels, white background.'
 ),
 inlines: [
 img(
 'An offer a stranger can say yes to',
 'Subject: a minimal diagram of one clean navy rectangle with a small orange checkmark beside it, and a simple figure approaching from the left. Flat, spare, white background.'
 ),
 ],
 },
 {
 slug: 'branding-agency-niche-specialisation',
 hero: img(
 'From generalist to known for one thing',
 'Subject: a flat conceptual banner. Left: a cluster of several faint grey identical icons. Thin orange arrow. Right: one single bold navy icon. Minimal, lots of white space.'
 ),
 inlines: [
 img(
 'Selling the outcome, not the deliverables',
 'Subject: a minimal two-state diagram. Left: a small stack of navy deliverable icons (files, shapes). Thin orange arrow. Right: a single target icon, accented in orange. Flat, clean.'
 ),
 ],
 },
 {
 slug: 'cog-vs-brand-purchase-blog-article',
 hero: img(
 'Bought as a cog versus chosen as a brand',
 'Subject: a flat conceptual banner contrasting two states. Left: a single small navy gear sitting inside a larger faint machine outline. Right: one standalone navy mark / badge, accented in orange. A thin divider between them. White background, minimal.'
 ),
 inlines: [
 img(
 'The cog purchase: one component in the client machine',
 'Subject: a minimal diagram of one small navy gear meshed among several faint grey gears inside a large rounded outline. Spare, flat, white background.'
 ),
 img(
 'The brand purchase: chosen by name',
 'Subject: a minimal diagram of one standalone navy badge / mark accented in orange, with a small figure pointing to it. Lots of white space, flat.'
 ),
 ],
 },
 {
 slug: 'complete-guide-marketing-systems-scale-beyond-referrals',
 hero: img(
 'From referral dependency to a marketing system',
 'Subject: a flat conceptual banner with two states joined by a thin orange arrow. Left: a single fragile node with one thin thread. Right: a simple connected system of nodes and a gear. Navy line-art, white background.'
 ),
 inlines: [
 img(
 'The cost of referral dependency: an unpredictable pipeline',
 'Subject: a minimal line chart with a single jagged, erratic navy line on a thin axis, with one orange dip marked to show a quiet stretch. Spare, flat, white background.'
 ),
 img(
 'A five-stage framework for building marketing systems',
 'Subject: a minimal horizontal five-step process. Five small evenly spaced navy nodes connected by one thin line, numbered 1 to 5, short generic labels under each. Grey labels, the final node accented in orange. Clean, evenly aligned.'
 ),
 img(
 'A 90-day roadmap in three phases',
 'Subject: a minimal horizontal timeline split into three equal segments,,, each with a small milestone dot. Navy line and dots, grey labels, the final segment accented in orange. Flat, spare.'
 ),
 img(
 'Measuring system success',
 'Subject: a minimal row of three simple gauge / metric icons side by side, each a thin semicircle dial with a needle, short labels beneath. Navy dials, grey labels, one dial’s needle accented in orange. Flat, clean, white background.'
 ),
 ],
 },
 {
 slug: 'consultant-family-business-succession-niche',
 hero: img(
 'A niche in family-business succession',
 'Subject: a flat conceptual banner of generational handover — two simple navy figure-nodes connected by a thin line, a small baton passing between them accented in orange. Minimal, lots of white space.'
 ),
 inlines: [],
 },
 {
 slug: 'corporate-trainer-speak-like-a-leader',
 hero: img(
 'Repositioned training: speak like a leader',
 'Subject: a flat conceptual banner of a simple navy line-art figure at a small podium addressing a few seats, a short speech-line accented in orange. Minimal, white background.'
 ),
 inlines: [],
 },
 {
 slug: 'creative-agency-breaking-feast-and-famine',
 hero: img(
 'From feast-and-famine to a steady pipeline',
 'Subject: a flat conceptual banner with two line trends. A wildly spiky navy line, and beside or below it a smooth steady navy line accented in orange. Thin axis, minimal, white background.'
 ),
 inlines: [
 img(
 'Anchoring to a moment the buyer can feel',
 'Subject: a minimal diagram of a thin horizontal timeline with one clearly marked navy moment-point accented in orange, and a small offer node attached to it. Spare, flat, white background.'
 ),
 ],
 },
 {
 slug: 'creative-founder-artist-or-business-blog-article',
 hero: img(
 'The creative founder torn between art and business',
 'Subject: a flat conceptual banner contrasting two states separated by a thin divider. Left: one expressive, irregular freeform navy brush-stroke shape — unrepeatable art. Right: a tidy grid of identical small solid navy squares — a repeatable business, one square accented in orange. Minimal, lots of white space.'
 ),
 inlines: [
 img(
 'The choice: artist or business owner',
 'Subject: a minimal diagram of a single thin navy path splitting at a clear fork into two branches. One branch ends in an expressive freeform shape, the other in a simple solid navy gear accented in orange. Flat, spare, white background.'
 ),
 ],
 },
 {
 slug: 'disqualify-prospects-generate-revenue-blog-article',
 hero: img(
 'Disqualifying prospects: a filter that protects selling time',
 'Subject: a flat conceptual banner. A wide scatter of faint grey dots on the left passes through a bold solid navy filter / gate in the centre; only a few solid navy dots emerge on the right, one lit with a soft orange glow. Minimal, lots of white space.'
 ),
 inlines: [
 img(
 'Fixed selling time consumed by the wrong conversations',
 'Subject: a minimal diagram of one thin horizontal time-bar, most of it filled with faint grey segments — hours lost to the wrong prospects — with a small remaining solid navy segment accented in orange. Spare, flat, white background.'
 ),
 img(
 'A three-part disqualification system',
 'Subject: a minimal horizontal three-step flow: three small solid navy nodes joined by thin arrows — a simple profile card, a signal / megaphone, a short checklist — the checklist node accented in orange. Clean, evenly aligned, white background.'
 ),
 ],
 },
 {
 slug: 'founder-led-agencies-stop-scaling',
 hero: img(
 'The founder bottleneck versus a distributed system',
 'Subject: a flat conceptual banner with two states joined by a thin orange arrow. Left: many thin lines all converging into one single navy node. Right: lines distributed across several small connected nodes. White background, minimal.'
 ),
 inlines: [
 img(
 'When the founder closes everything',
 'Subject: a minimal diagram: several small navy lead-nodes on the left, all funnelling through one central navy figure-node accented in orange, a single output on the right. Flat, spare.'
 ),
 img(
 'From a service into a packaged offer',
 'Subject: a minimal left-to-right transformation. A loose cluster of faint grey service shapes, a thin orange arrow, one clean navy rectangle. Evenly aligned, white background.'
 ),
 ],
 },
 {
 slug: 'linkedin-content-system-scales-without-burnout',
 hero: img(
 'One idea multiplied into many posts',
 'Subject: a flat conceptual banner. A single navy idea-node on the left, thin grey lines fanning out to several small post-cards on the right, one card accented in orange. Minimal, white background.'
 ),
 inlines: [
 img(
 'The content pipeline: capture, batch, schedule',
 'Subject: a minimal horizontal three-step workflow. Three small navy nodes joined by thin arrows with. Grey labels, the final node accented in orange. Flat, evenly aligned.'
 ),
 img(
 'Repurposing one pillar into many formats',
 'Subject: a minimal hub-and-spoke diagram. One central navy node, thin grey spokes to several small outer nodes labelled with short format words, one outer node accented in orange. Spare, white background.'
 ),
 ],
 },
 {
 slug: 'mql-sql-handshake-fixing-drop-off',
 hero: img(
 'The handoff between marketing and sales',
 'Subject: a flat conceptual banner of two simple navy nodes and with a baton passing between them across a thin orange connecting line. Minimal, white background.'
 ),
 inlines: [
 img(
 'The black hole between marketing and sales',
 'Subject: a minimal diagram of two navy nodes and separated by a gap, with a few small lead-dots falling down into the gap, one dot accented in orange. Spare, flat, white background.'
 ),
 img(
 'Aligned lead definitions: MQL versus SQL',
 'Subject: a minimal side-by-side of two simple navy criteria cards and, each with two or three short bullet lines, the card accented in orange. Clean, evenly aligned.'
 ),
 img(
 'A service-level handoff process',
 'Subject: a minimal horizontal flow: node, thin arrow through a small labelled gate, node. Navy nodes and line, grey labels, the gate accented in orange. Flat, spare.'
 ),
 ],
 },
 {
 slug: 'offer-architecture-predictable-lead-engine',
 hero: img(
 'Simple flat blocks assembled into one packaged offer',
 'Subject: a clean, flat, front-facing conceptual banner of a packaged offer — three or four simple flat rectangles neatly stacked and aligned into one tidy column, shown straight-on with no perspective. Strictly flat 2D line-art, no isometric view, no 3D, no shading. Navy rectangles with thin outlines and exactly one orange rectangle as the keystone. Minimal or no text. Wide banner, generous white space.'
 ),
 inlines: [
 img(
 'Offer architecture as a three-layer stack building to predictable leads',
 'Subject: a minimal diagram of an offer architecture as a vertical stack of three labelled layers, connected by thin upward arrows. Bottom layer, middle layer, top layer. Navy layers, grey labels, an orange accent on the top layer only. Flat, aligned, spare, lots of white space.'
 ),
 img(
 'A five-level offer ladder',
 'Subject: a minimal ascending five-step ladder / staircase, left low to right high, each step a thin navy bar slightly higher than the last, short generic labels, value rising. Navy steps, grey labels, the top step accented in orange. Flat, clean, white background.'
 ),
 ],
 },
 {
 slug: 'pitch-networking-events-lead-with-problem',
 hero: img(
 'At networking events, lead with the problem',
 'Subject: a flat conceptual banner of a single navy figure speaking, with a simple orange question-mark / problem icon above the audience that makes several small audience-nodes lean in. Minimal, white background.'
 ),
 inlines: [
 img(
 'Leading with the niche versus leading with the problem',
 'Subject: a minimal two-panel diagram. Left: a narrow navy funnel with few nodes entering. Right: a wide navy funnel with many nodes entering, accented in orange. Flat, spare, white background.'
 ),
 img(
 'A problem-first pitch structure',
 'Subject: a minimal horizontal three-step flow with, three small navy nodes joined by thin arrows, the first node accented in orange. Clean, evenly aligned.'
 ),
 ],
 },
 {
 slug: 'positioning-matrix-b2b-services',
 hero: img(
 'A positioning matrix with a single point in the premium quadrant',
 'Subject: a clean conceptual banner illustration of strategic positioning. A simple 2x2 grid with thin axes and a single dot plotted in the top-right quadrant. Minimal or no text. Navy grid lines and the plotted dot, grey axis ticks, a soft orange highlight on the top-right quadrant where the dot sits. Wide banner composition, lots of white space.'
 ),
 inlines: [
 img(
 'A 2x2 positioning matrix highlighting the defendable, premium quadrant',
 'Subject: a minimal 2x2 positioning matrix diagram. Horizontal axis (low to high), vertical axis (low to high). Four lightly outlined quadrants; the top-right quadrant and gently highlighted, with a single dot marked inside it. Navy axes and labels, grey gridlines, an orange highlight on the premium quadrant only. Clean Swiss diagram, well spaced.'
 ),
 img(
 'The three positioning dimensions: pain, urgency, value',
 'Subject: a minimal diagram of three horizontal slider bars stacked vertically,,, each with a small marker. Navy bars and markers, grey labels, the slider marker accented in orange to mark the high-value intersection. Flat, spare, white background.'
 ),
 ],
 },
 {
 slug: 'praise-trap-admired-but-not-paid',
 hero: img(
 'Admired but not paid',
 'Subject: a flat conceptual banner contrasting two simple icons joined by a thin divider. Left: a small clapping / applause icon. Right: a simple wallet or rupee icon, accented in orange. Minimal, white background.'
 ),
 inlines: [
 img(
 'Where the line sits between free value and paid work',
 'Subject: a minimal diagram of a single thin horizontal line with a clearly marked navy boundary point accented in orange; left side, right side. Spare, flat, white background.'
 ),
 img(
 'A three-metric diagnostic',
 'Subject: a minimal row of three simple gauge icons side by side, each a thin semicircle dial with a needle and a short label beneath. Navy dials, grey labels, one needle accented in orange. Flat, clean, white background.'
 ),
 ],
 },
 {
 slug: 'price-objections-start-with-your-pipeline',
 hero: img(
 'A thin pipeline weakens price conviction',
 'Subject: a flat conceptual banner with two states joined by a thin orange arrow. Left: a nearly empty pipeline with one node and a downward price arrow. Right: a full pipeline with several nodes and a steady price, accented in orange. Minimal, white background.'
 ),
 inlines: [
 img(
 'Three structural models instead of a discount',
 'Subject: a minimal side-by-side of three simple navy option-cards, each with a short generic label, evenly spaced, the third card accented in orange. Flat, clean, white background.'
 ),
 ],
 },
 {
 slug: 'pricing-signals-what-your-rates-tell-prospects',
 hero: img(
 'Your price is a signal',
 'Subject: a flat conceptual banner of a single navy price-tag icon emitting a few thin concentric signal arcs, one arc accented in orange. Minimal, lots of white space.'
 ),
 inlines: [
 img(
 'The mixed message: premium positioning, budget price',
 'Subject: a minimal two-state diagram. Left: a high navy marker paired with a low price marker, with a small orange clash / mismatch mark. Right: both markers aligned at the same height. Flat, spare, white background.'
 ),
 img(
 'Pricing signals from budget to premium',
 'Subject: a minimal horizontal scale from on the left to on the right, with three or four small marker points along a thin navy line, the end accented in orange. Grey labels, clean, evenly spaced.'
 ),
 ],
 },
 {
 slug: 'risks-of-referral-dependency-blog-article',
 hero: img(
 'A pipeline hanging by a single thread',
 'Subject: a flat conceptual banner of a single navy node suspended by one thin thread accented in orange, conveying fragility through minimal line-art. Lots of white space.'
 ),
 inlines: [
 img(
 'A single point of failure: one referral source',
 'Subject: a minimal diagram of several small navy lead-nodes all connected to one single source node accented in orange. Spare, flat, white background.'
 ),
 img(
 'What to build instead: diversified channels',
 'Subject: a minimal diagram of three or four small navy channel-nodes each feeding into one central pipeline node, balanced and connected, one channel accented in orange. Flat, evenly aligned.'
 ),
 ],
 },
 {
 slug: 'social-media-followers-to-clients',
 hero: img(
 'Turning followers into clients',
 'Subject: a flat conceptual banner of a simple funnel: a wide band of many small navy follower-dots at the top narrowing down to a few client-nodes at the bottom accented in orange. Minimal, white background.'
 ),
 inlines: [
 img(
 'From followers to engagement to clients',
 'Subject: a minimal horizontal three-step flow with, three small navy nodes joined by thin arrows, the final node accented in orange. Clean, evenly aligned.'
 ),
 ],
 },
 {
 slug: 'video-studio-out-of-the-editing-rate-trap',
 hero: img(
 'From videos by the unit to a packaged set',
 'Subject: a flat conceptual banner with two states joined by a thin orange arrow. Left: several identical small navy video-clip icons priced per unit. Right: one bundled navy package, accented in orange. Minimal, white background.'
 ),
 inlines: [
 img(
 'Becoming a category, not a commodity',
 'Subject: a minimal two-state diagram. Left: a row of identical faint grey commodity squares. Thin orange arrow. Right: one distinct navy shape standing apart. Flat, spare, white background.'
 ),
 ],
 },
 {
 slug: 'seo-for-consultants',
 hero: img(
 'A few chosen pages outranking a pile of unread posts',
 'Metaphor: on the left, a tall untidy stack of many small identical grey document rectangles, slightly askew, fading in tone towards the bottom. On the right, standing clear of the stack, exactly five neat navy-outlined document rectangles arranged in a tidy vertical column with even spacing, the topmost one filled solid orange. Fine navy line-art, flat premium vector, generous white space, no text.'
 ),
 inlines: [
 img(
 'Three reasons a consultant blog goes nowhere',
 'Subject: three small flat navy line-art vignettes in a single horizontal row, evenly spaced on white. Left: a speech bubble pointing at two identical figures facing each other. Middle: a scattered cluster of many small squares with no centre. Right: a simple round clock with a short line-arrow beside it. One small orange dot sits under the middle vignette. Spare, clean, no text.'
 ),
 img(
 'Buyer intent beats search volume',
 'Subject: two vertical bars side by side on a thin grey baseline. Left bar is very tall and drawn as a faint grey outline, hollow. Right bar is much shorter but filled solid orange, with a small solid navy circle sitting on top of it like a marker. Flat 2D, plain white background, generous white space, no text.'
 ),
 img(
 'A pillar page surrounded by linked spokes',
 'Subject: one large solid navy circle at the centre with eight small navy-outlined circles arranged evenly around it, each joined to the centre by a thin grey line; the neighbouring small circles are also joined to each other by fainter grey lines forming a ring. One of the eight small circles is filled solid orange. Flat vector, pure-white background, no text.'
 ),
 img(
 'Pages keep working long after you stop writing them',
 'Subject: a single smooth navy line curve on white, starting flat at the lower left, rising slowly, then steepening gently towards the upper right, drawn over a faint grey horizontal baseline. Three small solid orange dots sit on the curve at even horizontal intervals. Minimal, no axes labels, no text.'
 ),
 ],
 },
  {
    slug: 'positioning-for-consulting-firms',
    hero: img(
      'One claimed position among identical unclaimed slots',
      'Metaphor: a neat 4x3 grid of identical hollow grey rounded rectangles like empty name-tag slots, evenly spaced on white. Exactly one slot, slightly off-centre, is drawn in solid navy with a small solid orange flag pin planted on its top edge, as if claimed. Fine navy line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A position is the intersection of problem, buyer, and method',
        'Subject: three large thin navy-outlined circles overlapping in a classic three-way arrangement on white, drawn with fine even line weight. The small central area where all three circles overlap is filled solid orange. No labels, no text, flat 2D vector, generous white space.'
      ),
      img(
        'The narrow position goes deeper and earns more',
        'Subject: two simple downward wedge shapes side by side over a thin grey baseline. Left: a very wide, shallow wedge drawn as a faint grey outline, barely dipping below the line. Right: a narrow wedge in solid navy reaching much deeper below the line, with a small solid orange circle at its lowest tip. Flat 2D, pure-white background, no text.'
      ),
    ],
  },
  {
    slug: 'how-to-differentiate-b2b-services-firm',
    hero: img(
      'Four identical firms, one that cannot be mistaken for the others',
      'Metaphor: exactly four tall rounded rectangles like blank website cards, evenly spaced in one row on white with clear gaps between them, never overlapping. Three cards are faint grey outlines with the same three short grey lines inside. The third card from the left is filled solid navy and carries one small solid orange square at its top-right where the others have a grey line. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Four sources of difference: refuse, package, guarantee, publish',
        'Subject: a two-by-two grid of four navy line-art icons of equal size on white, centred in the frame with generous space around the grid. Top-left: a ring with one diagonal slash through it. Top-right: a closed cube box. Bottom-left: a shield outline. Bottom-right: a single sheet of paper with three short horizontal lines. Only the cube has a small solid orange dot at its top corner. Nothing else in the frame. Flat 2D vector, uniform fine line weight, no text.'
      ),
      img(
        'Show the mechanism: proof, not adjectives',
        'Subject: left half shows a thin grey speech bubble outline containing three short wavy grey placeholder lines, faint. Right half shows an open navy line-art mechanism: three interlocking gears drawn in fine navy outline, with exactly one gear tooth filled solid orange. A thin grey vertical divider separates the halves. Flat 2D, pure-white background, no text.'
      ),
      img(
        'Position first, then differentiation, then messaging',
        'Subject: three thin navy horizontal bars stacked vertically like steps of a staircase descending left to right on white, each bar connected to the next by a short navy downward arrow. The topmost bar has a small solid orange circle at its left end. Flat 2D vector, fine even line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'b2b-messaging-framework',
    hero: img(
      'Four blocks reordered so the buyer reads them in the right sequence',
      'Metaphor: a single vertical column of four stacked rounded rectangles of equal size on white, evenly spaced with clear gaps. The top block is filled solid navy; the three below are faint grey outlines. A slim orange curved arrow on the right side sweeps from the bottom of the column up to the top block, indicating a reordering. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'The buyer\u2019s four questions in order: problem, outcome, method, proof',
        'Subject: four thin navy-outlined circles in one horizontal row on white, connected left to right by three short straight navy arrows. The first circle on the left is filled solid orange; the other three stay as fine navy outlines. Nothing else in the frame. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'One written message, four surfaces saying it identically',
        'Subject: a small solid navy square at the centre of the frame, with four fine navy lines radiating out to four identical faint grey rounded rectangles arranged at the corners, like screens. Each grey rectangle contains the same single short navy horizontal line in the same position. One thin orange ring surrounds the central navy square. Flat 2D vector, pure-white background, no text.'
      ),
      img(
        'Positioning decided first, then the words that carry it',
        'Subject: a fine navy line-art foundation block at the bottom, wide and solid navy, with a lighter navy outlined block resting squarely on top of it, and a small solid orange triangle marker sitting on the upper block. A thin grey dotted line runs along the join between the two blocks. Flat 2D vector, pure-white background, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'brand-building-for-professional-services',
    hero: img(
      'A reputation that travels beyond the circle that already knows you',
      'Metaphor: on white, a small tight cluster of solid navy dots enclosed by a thin grey circle in the left third of the frame. From the cluster, three concentric fine navy arcs ripple outward to the right, reaching a loose scatter of small navy-outlined dots spread across the right of the frame. One small solid orange dot sits at the centre of the cluster. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Three assets that compound: a point of view, a body of work, a recognisable name',
        'Subject: three fine navy line-art objects in one horizontal row on white, evenly spaced: a single navy-outlined speech bubble on the left, a neat stack of five thin navy-outlined sheets in the middle, and a navy-outlined name tag shape on the right with one short solid orange bar across it. Nothing else in the frame. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small, steady weekly rhythm instead of a burst followed by silence',
        'Subject: two thin horizontal lines stacked on white. On the upper line, drawn in faint grey, four small grey dots sit crowded together at the far left end, and the rest of the line is bare. On the lower line, drawn in navy, ten identical small solid navy dots sit at perfectly even intervals from end to end, like beads on a string, and only the last dot on the right is solid orange. All dots are the same size. Flat 2D vector, pure-white background, generous white space, no text.'
      ),
      img(
        'The signal that matters: an enquiry that arrives without an introduction',
        'Subject: a fine navy-outlined envelope at the centre of the frame on white, with a small solid orange circle marker at its top-right corner. To its left, a faint grey dotted line trails in and stops short of the envelope, never touching it. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A position decided first, then the brand that amplifies it',
        'Subject: a short solid navy horizontal bar at the left, from which a fine navy-outlined megaphone opens to the right, with three thin arcs radiating from its mouth; the two outer arcs are navy and the smallest arc nearest the mouth is orange. Flat 2D vector, pure-white background, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'b2b-brand-awareness-small-firms',
    hero: img(
      'A narrow beam reaching a small named group instead of a wide wash over a crowd',
      'Metaphor: on white, a small solid navy circle at the far left of the frame. From it, a single narrow solid navy beam extends to the right and lands on a tight group of five small navy-outlined dots near the right edge; the dot at the centre of the group is solid orange. Above and below the beam, a very wide faint grey fan of thin lines spreads across the frame and fades out, reaching a loose scatter of tiny faint grey dots that the beam ignores. Fine line-art plus one bold solid beam, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Awareness for a services firm is a named list, not a share of a crowd',
        'Subject: two objects side by side on white. On the left, a large faint grey pie chart drawn as a thin circle with one small wedge shaded light grey. On the right, a single navy-outlined sheet of paper with a short column of ten thin solid navy horizontal lines like entries in a list, and the third line is solid orange. Nothing else in the frame. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Three places the hundred already spend attention, and a firm present in each',
        'Subject: three fine navy-outlined circles in one horizontal row on white, evenly spaced, each containing a loose cluster of small navy dots. One identical small solid orange dot sits inside each of the three circles. Far apart from the row, in the top corners, a few faint grey empty circles with nothing inside them. Flat 2D vector, uniform fine line weight, pure-white background, generous white space, no text.'
      ),
      img(
        'One opinion, repeated from many angles, becomes familiar without becoming a pitch',
        'Subject: a single solid navy circle at the centre of the frame on white. Seven thin navy lines radiate outward from it at even angles, like spokes, each ending in a small navy-outlined circle. One of the seven end circles, at the upper right, is solid orange. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Paid visibility amplifies a message that already works; it cannot create one',
        'Subject: a small solid navy square at the left on white, from which a fine navy-outlined megaphone shape opens to the right. Inside the mouth of the megaphone sits one small solid orange circle. To the far right, three thin navy arcs, each larger than the last. Flat 2D vector, pure-white background, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'founder-brand-vs-company-brand',
    hero: img(
      'A founder brand handing its weight to the firm over time',
      'Metaphor: on white, a single solid navy circle at the left, like a head, sitting on a thin navy line. From it, a fine navy arrow curves rightward and downward into a navy-outlined rectangle, like a building or a nameplate, at the right. Inside the rectangle, one small solid orange square. The circle is slightly larger than the rectangle at the left; the composition reads left to right as a transfer. Fine line-art plus one bold solid form, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'The founder holding up the firm, with nothing yet underneath the logo',
        'Subject: a wide thin navy-outlined rectangle floating near the top of the frame on white, like a roof or a nameplate. It rests on a single solid navy vertical line at the left, like one pillar. Under the rest of the rectangle, where more pillars would be, three faint grey dotted vertical lines. A small solid orange dot sits at the top of the one solid pillar. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Sorting what stays with the founder from what the firm should own',
        'Subject: two navy-outlined columns side by side on white, separated by a thin vertical navy line. The left column holds three small solid navy circles stacked vertically. The right column holds three small navy-outlined squares stacked vertically. One thin navy arrow crosses from the left column to the right column at mid-height, and the square it points at is solid orange. Flat 2D vector, uniform fine line weight, pure-white background, generous white space, no text.'
      ),
      img(
        'Equity moving from the founder to the firm along three channels',
        'Subject: a single solid navy circle at the left of the frame on white. Three thin parallel navy lines run from it to the right, evenly spaced, each ending at a small navy-outlined square stacked vertically at the right edge. The middle square is solid orange. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'The blended model: founder voice in front, firm-owned method and proof behind',
        'Subject: on white, a small solid navy circle in the foreground at the lower left. Behind it and slightly to the right, a larger navy-outlined rectangle, and behind that a still larger faint grey rectangle, the three overlapping like layered cards receding. One small solid orange dot sits on the front circle. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'b2b-marketing-consultant-india',
    hero: img(
      'Choosing an advisor from a crowd of identical vendors',
      'Metaphor: on white, a neat grid of twelve small navy-outlined squares, all identical, filling the left two thirds of the frame. To the right, standing apart with generous space around it, one slightly larger navy-outlined circle with a small solid orange dot at its centre. A single fine navy line runs from the grid to the circle. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A sales symptom traced back to its three marketing causes',
        'Subject: on white, one small solid navy circle at the right of the frame. Three thin navy lines branch leftward from it, like roots, each ending at a small navy-outlined square stacked vertically at the left. The top square is solid orange. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Five questions that sort advisors from vendors',
        'Subject: on white, a thin navy-outlined funnel shape in the centre of the frame, wide at the top and narrow at the bottom. Above it, a scatter of small navy-outlined circles. Five thin horizontal navy lines cross the funnel at even intervals, like a sieve. Below the narrow end, a single small solid orange circle. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'From first conversation to a system the firm runs itself',
        'Subject: on white, a thin navy horizontal line running left to right across the frame, with four small navy-outlined circles spaced evenly along it like milestones. The final circle at the right is larger and solid navy, with a small solid orange dot beside it. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'business-growth-consultant',
    hero: img(
      'Release the handbrake before pressing harder',
      'Metaphor: on white, a simple navy-outlined car handbrake lever seen from the side, drawn in fine line-art, tilted down to the released position. A thin curved navy arrow arcs beside it showing the downward release. The small button at the tip of the lever is solid orange. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'The handbrake, not the engine',
        'Subject: on white, four small navy-outlined circles in a row across the frame, each joined to the next by a short thin navy line, like links in a chain. The second circle is solid orange. Above the row, a single thin navy arrow points right, blocked at the orange circle by a short vertical navy bar. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Four stages, in order',
        'Subject: on white, four navy-outlined steps rising from left to right like a simple staircase, each step a plain rectangle in fine navy line. A small solid orange dot sits on the top step. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Separating diagnosis from a ready-made prescription',
        'Subject: on white, a simple navy-outlined magnifying glass on the left of the frame held over a small navy-outlined square grid. To the right, with generous space between, a single navy-outlined clipboard. A thin navy line runs from the magnifying glass to the clipboard, and one small solid orange tick sits on the clipboard. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'lead-generation-for-professional-services',
    hero: img(
      'Being the name that comes to mind at the trigger moment',
      'Metaphor: on white, a small navy-outlined bell on the left of the frame with three short fine navy lines radiating from it, as if it has just rung. To the right, with generous space between, a row of five small navy-outlined circles; the nearest one is solid orange. A single fine navy line runs from the bell to the orange circle. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A trigger event, and the firm that comes to mind',
        'Subject: on white, a thin navy horizontal timeline across the frame. At one point along it, a small solid orange lightning-bolt shape sits just above the line. From that point, one fine navy line rises to a single navy-outlined square above. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'From a first visit to a first conversation',
        'Subject: on white, three small navy-outlined shapes in a row from left to right: a rectangle like a web page, a short arrow, and two overlapping speech-bubble outlines. The final speech bubble has a small solid orange dot inside it. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'The same system, tuned to each profession',
        'Subject: on white, one navy-outlined circle in the centre of the frame with four thin navy lines running out to four smaller navy-outlined circles, each with a different tiny navy icon inside (a balance scale, a document, a light bulb, a person). One small solid orange dot sits at the centre circle. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'ai-marketing-consultant',
    hero: img(
      'Marketing judgement first, the machine second',
      'Metaphor: on white, a simple navy-outlined hand-drawn compass rose on the left of the frame, and to its right a small neat navy-outlined gear. A single fine navy line runs from the compass needle to the gear, so the compass clearly directs the gear. The compass needle tip is solid orange. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A new motor bolted onto the old factory floor',
        'Subject: on white, a plan view of a simple factory floor drawn in thin navy lines: one long horizontal shaft across the frame with five small navy-outlined squares (machines) hanging below it on thin belt lines. At the centre of the shaft, one navy-outlined circle (the motor) with a small solid orange dot inside it. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'The dull parts of the weekly rhythm, handed to the machine',
        'Subject: on white, a thin navy circular loop in the centre of the frame with five small navy-outlined circles spaced evenly around it, like stations on a weekly cycle. Three of the stations have a tiny navy gear inside them; one station at the top is solid orange and empty of any gear. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Separating marketing judgement from tool enthusiasm',
        'Subject: on white, a thin navy-outlined sieve shape in the centre of the frame, drawn as a shallow bowl with a fine grid across it. Above it, a scatter of small navy-outlined squares and circles. Below it, only one small solid orange circle has passed through. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-consultant-for-agencies',
    hero: img(
      'The agency that markets everyone but itself',
      'Metaphor: on white, a row of five small navy-outlined houses along the bottom of the frame, each with a tiny solid navy lit window. At the left, one slightly larger navy-outlined workshop building with its own window left empty and outlined only. Thin navy lines run from the workshop to each of the five houses. A single small solid orange dot sits in the empty window of the workshop. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A delivery-heavy month followed by an empty pipeline three months later',
        'Subject: on white, a simple horizontal timeline in thin navy line. Above it, a row of evenly spaced vertical navy bars that are tall on the left and fall to almost nothing on the right, like a tide going out. Below the timeline, a second row of bars that are short on the left and rise on the right, offset by a gap. One small solid orange marker sits on the timeline at the lowest point of the gap. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Moving from a full-service menu to one clear specialisation',
        'Subject: on white, at the left, a tall navy-outlined rectangle divided into eight equal horizontal rows, like a long menu card. A thin navy arrow points right to a single small navy-outlined square card standing alone, with one solid orange dot at its centre. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'The agency treated as its own client, with a weekly new-business routine',
        'Subject: on white, a thin navy-outlined calendar grid of five columns and four rows. Every cell in the first column holds an identical small solid orange square, a straight vertical line of four orange squares, like the same slot kept every week. A few other cells hold small navy-outlined squares, irregularly placed. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-ip-firms',
    hero: img(
      'An IP firm found only through introductions',
      'Metaphor: on white, a single navy-outlined vault door, round and flat-on, at the centre of the frame, closed. A thin navy chain of four small outlined circles leads to it from the left edge, like a line of people passing a name along. A single small solid orange dot sits at the centre of the vault door, like a keyhole. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        "A firm visible only when a request arrives, versus one present throughout the buyer's year",
        'Subject: on white, two parallel horizontal navy timelines, one above the other. On the upper timeline, a single small navy-outlined square sits only at the far right end. On the lower timeline, small navy-outlined squares sit at even intervals along its whole length, and one of them, at the far right end, is filled solid orange with crisp hard edges and pure white directly around it. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Open-ended work turned into a small defined first engagement',
        'Subject: on white, at the left, a long thin navy line that wanders in loose irregular loops and trails off with no end. A thin navy arrow points right to a single small navy-outlined square with neat straight edges and one solid orange dot at its centre. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine that keeps running through busy delivery months',
        'Subject: on white, a thin navy-outlined calendar grid of five columns and four rows. Most cells are densely filled with small navy-outlined stacked rectangles, like piled files. Every cell in the second column holds one identical small solid orange square, a straight vertical line of four, kept clear of the files. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-ai-consulting-firms',
    hero: img(
      'An AI consulting firm that shows its reasoning among firms that only make the claim',
      'Metaphor: on white, a neat horizontal row of seven identical small navy-outlined signboards, evenly spaced, all blank and flat-on. The fifth signboard is slightly taller and, instead of being blank, shows a small navy-outlined flowchart of three connected boxes, with a single small solid orange dot on the last box. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Many firms making the same claim, one firm showing its reasoning',
        'Subject: on white, a grid of twelve identical small navy-outlined speech bubbles, three rows of four, each containing the same short navy horizontal line. One bubble in the second row instead contains three small navy-outlined steps rising left to right, with a solid orange dot on the top step. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'An open-ended AI project turned into a small defined first step',
        'Subject: on white, at the left, a large navy-outlined cloud shape with a tangle of thin navy lines inside it and no clear edge where they end. A thin navy arrow points right to a single small navy-outlined square with neat straight edges and one solid orange dot at its centre. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine that keeps running through delivery weeks',
        'Subject: on white, a thin navy-outlined horizontal track of eight equal segments, like weeks. Above most segments sit tall stacks of small navy-outlined rectangles of uneven height, like piles of delivery work. Directly on the track, under every segment, sits one identical small solid orange circle, an unbroken evenly spaced line of eight. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A firm described by its tools, versus one described by the problem it solves',
        'Subject: on white, two panels side by side. Left panel: a loose scatter of six small navy-outlined geometric shapes (a circle, a hexagon, a triangle, a square, a diamond, a small grid) with no connection between them. Right panel: a single navy-outlined gear meshed neatly into a navy-outlined keyhole shape, with one small solid orange dot where they meet. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-hr-consulting-firms',
    hero: img(
      'The HR firm a company already knows when something goes wrong',
      'Metaphor: on white, a navy-outlined wall-mounted utility box with its small door swung open. Inside the door, in place of writing, sits one small navy-outlined rectangular card with a single solid orange dot on it. Beside the box, a thin navy zigzag line like a tripped circuit. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A firm listing everything it does, versus one known for one kind of company',
        'Subject: on white, two panels side by side. Left panel: a tall navy-outlined list of eight identical short horizontal lines, like a long menu. Right panel: a single navy-outlined small factory building, and beside it one short thick navy line with one solid orange dot at its end. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A steady line of small signals kept up through quiet months, before one urgent call',
        'Subject: on white, a thin navy horizontal timeline running left to right. Along it sit ten small evenly spaced navy-outlined envelopes. At the far right end, a navy-outlined telephone handset with one solid orange dot beside it. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A large open-ended HR project turned into a small defined first step',
        'Subject: on white, at the left, a large navy-outlined organisation chart of many small connected boxes, loosely drawn and sprawling. A thin navy arrow points right to a single small navy-outlined clipboard with three short navy lines on it and one solid orange tick mark. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine that keeps running through busy client weeks',
        'Subject: on white, a thin navy-outlined horizontal track of eight equal segments, like weeks. Above some segments sit tall navy-outlined stacks of folders of uneven height, like busy client weeks. Directly on the track, under every segment, sits one identical small solid orange circle, an unbroken evenly spaced line of eight. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-digital-marketing-agencies',
    hero: img(
      'A digital agency whose own marketing is the sample of its work',
      'Metaphor: on white, a navy-outlined tailor\'s dress form (a mannequin torso on a thin stand) wearing a neatly fitted navy-outlined shirt, with a navy-outlined measuring tape draped around its neck. One small solid orange button on the shirt. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A firm offering every digital service, versus one known for one kind of client',
        'Subject: on white, two panels side by side. Left panel: a navy-outlined full circle divided into eight equal wedges, each wedge holding a tiny different navy-outlined icon shape, all the same weight. Right panel: the same navy-outlined circle with only one wedge filled solid orange and the other seven left empty. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A buyer inspecting the agency\'s own channels before the first meeting',
        'Subject: on white, a navy-outlined magnifying glass held over a navy-outlined smartphone. On the phone screen, three small navy-outlined rectangles stacked like posts in a feed, the top one marked with one small solid orange dot. To the right, a small navy-outlined closed door, not yet opened. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small paid first step leading to a longer retainer',
        'Subject: on white, a short navy-outlined single step at the left with one small solid orange dot on it, followed to the right by a long navy-outlined horizontal bar divided into twelve equal segments, like months. A thin navy arrow joins the step to the bar. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine for the agency\'s own marketing, kept up through busy delivery weeks',
        'Subject: on white, a thin navy-outlined horizontal track of eight equal segments, like weeks. Above most segments sit navy-outlined stacks of small browser-window rectangles of uneven height, like piles of client work. Directly on the track, under every segment, sits one identical small solid orange circle, an unbroken evenly spaced line of eight. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-branding-agencies',
    hero: img(
      'Brand work as gold without a hallmark: the buyer cannot see what is inside',
      'Metaphor: on white, two identical navy-outlined gold bars (simple trapezoid ingots) side by side. The left bar is plain. The right bar carries one small solid orange circular stamp on its face. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A studio that takes every kind of brand work, beside one known in a single field',
        'Subject: on white, two panels side by side. Left panel: a navy-outlined flag pole with six small navy-outlined flags pointing in different directions, all the same size. Right panel: a navy-outlined small hill with one single flag planted on top, the flag filled solid orange. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A finished mark with the reasoning behind it laid out for the buyer to see',
        'Subject: on white, three small navy-outlined squares in a horizontal row, evenly spaced, each holding a different simple navy-outlined shape (a triangle, a circle, a diamond). The left and right squares each have a thin navy diagonal line struck through them. The middle square is not struck through and has one small solid orange dot directly below it. Outlines only, white interiors, nothing behind the squares. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small first engagement that opens into the full identity programme',
        'Subject: on white, a horizontal row of five navy-outlined squares joined by a thin navy line, like stages in sequence. The first square at the left is clearly smaller than the rest and is filled solid orange. The other four are equal, larger, and outlined only with pure white interiors. No screens, no devices, no grey. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine that carries on through heavy project months',
        'Subject: on white, a thin navy-outlined horizontal track of eight equal segments, like weeks. Above the track, a navy-outlined wave rises into two tall peaks and falls into two deep troughs, like busy and quiet months. Directly on the track, under every segment, sits one identical small solid orange circle, an unbroken evenly spaced line of eight. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-web-design-agencies',
    hero: img(
      'Web design sold by the page, like a house quoted by the square foot',
      'Metaphor: on white, a simple navy-outlined house floor plan seen from above, a rectangle divided into six rooms by thin navy lines, all rooms with pure white interiors. One single room is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A studio building every kind of website, beside one known for a single kind of client',
        'Subject: on white, two panels side by side. Left panel: six small identical navy-outlined browser windows (plain rectangles with a thin top bar) scattered at slightly different angles, all with white interiors. Right panel: one single larger navy-outlined browser window, upright and centred, its thin top bar filled solid orange. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A website judged by what it brings in, not by the number of pages',
        'Subject: on white, a navy-outlined stack of five identical thin horizontal sheets on the left, like pages. A thin navy arrow runs from the stack to the right, ending at one single solid orange circle. Outlines only, white interiors, nothing else. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A paid blueprint that comes before the build',
        'Subject: on white, a horizontal row of five navy-outlined squares joined by a thin navy line, like stages in sequence. The first square at the left is clearly smaller than the rest, is filled solid orange, and sits before the others. The other four are equal, larger, and outlined only with pure white interiors. No screens, no devices, no grey. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine that carries on through launch weeks',
        'Subject: on white, a thin navy-outlined horizontal track of eight equal segments, like weeks. Above the track, a navy-outlined line of bars of uneven height, two very tall and the rest short, like busy and quiet weeks. Directly on the track, under every segment, sits one identical small solid orange circle, an unbroken evenly spaced line of eight. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-ad-agencies',
    hero: img(
      'The idea handed over free, with only the execution paid for',
      'Metaphor: on white, one single navy-outlined gift box seen from the front, a plain square box with a simple ribbon bow on top, white interior. Inside the box outline sits one small solid orange circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Several agencies pitch a full campaign, and one is chosen',
        'Subject: on white, one horizontal row of exactly six identical upright navy-outlined rectangles, evenly spaced, like six presentation boards standing side by side. Five have pure white interiors. Exactly one, the fourth from the left, is filled solid orange. Nothing else on the canvas: no lines between them, no circles, no arrows. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A menu of media and capabilities, beside one campaign a stranger can buy',
        'Subject: on white, two panels side by side. Left panel: eight small navy-outlined squares of equal size scattered loosely at slightly different angles, all with white interiors. Right panel: one single larger navy-outlined square, upright and centred, filled solid orange. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Expectations agreed before the campaign, so one bad month does not end the account',
        'Subject: on white, a simple line chart with thin navy axes and one navy line that rises steadily from left to right with one single clear dip in the middle. The point at the bottom of the dip is marked with one small solid orange circle. The line continues rising after the dip. No grid, no numbers, no labels. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine that carries on through pitch season',
        'Subject: on white, a thin navy-outlined horizontal track of eight equal segments, like weeks. Above the track, a navy-outlined line of bars of uneven height, one very tall and the rest short, like a pitch week among quiet weeks. Directly on the track, under every segment, sits one identical small solid orange circle, an unbroken evenly spaced line of eight. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'marketing-for-performance-marketing-agencies',
    hero: img(
      'A marksheet, with one number that everything is judged on',
      'Metaphor: on white, one single navy-outlined upright sheet of paper seen from the front, white interior, with five short evenly spaced horizontal navy lines inside it like rows on a report. At the right end of the middle row sits one small solid orange circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Every agency shows the same big number, so a buyer cannot tell them apart',
        'Subject: on white, one horizontal row of exactly five identical upright navy-outlined rectangles, evenly spaced, like five hoardings standing side by side, all with white interiors. In the centre of each rectangle sits one identical small solid orange circle, the same size and position in all five. Nothing else on the canvas: no lines between them, no arrows. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A marksheet with two columns: what the agency controls and what the client controls',
        'Subject: on white, one large navy-outlined upright rectangle divided into two equal columns by one thin vertical navy line. Each column holds four short horizontal navy lines stacked evenly. In the left column each line ends in one small solid orange circle. In the right column each line ends in one small navy-outlined circle with a white interior. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Testing an account before taking it on, so only the ones that can be moved come through',
        'Subject: on white, a thin vertical navy line in the centre with one small gap in the middle, like a gate. To the left of it, six small navy-outlined circles with white interiors, loosely grouped. To the right of it, exactly two small solid orange circles. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly routine that carries on through sale season',
        'Subject: on white, a thin navy-outlined horizontal track of eight equal segments, like weeks. Above the track, one thin navy line that runs low and flat with one single tall sharp peak in the middle, like a sale week among quiet weeks. Directly on the track, under every segment, sits one identical small solid orange circle, an unbroken evenly spaced line of eight. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'get-clients-for-corporate-training',
    hero: img(
      'A long menu of training programmes, with one dish the firm is known for',
      'Metaphor: on white, one tall navy-outlined upright rectangle like a long restaurant menu card, white interior, filled with twelve short evenly spaced horizontal navy lines. Beside it on the right, standing apart, one small navy-outlined square card with a white interior holding one single small solid orange circle in its centre. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A training proposal turned into a single page that L&D can carry upstairs',
        'Subject: on white, on the left a loose stack of four overlapping navy-outlined sheets of paper with white interiors. One thin navy arrow points right to a single upright navy-outlined sheet with a white interior holding exactly five short horizontal navy lines, the top line ending in one small solid orange circle. Nothing else on the canvas: no other arrows or marks. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Many training programmes in a list, with one lifted out as the programme the firm leads with',
        'Subject: on white, one vertical column of eight identical small navy-outlined horizontal rectangles with white interiors, evenly stacked like a list. One slot near the middle of the column is empty, and the rectangle that belongs there sits raised to the right of the column, slightly larger, with one small solid orange circle inside it. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A feedback score that fades after the training day, and one that is checked again weeks later',
        'Subject: on white, a simple line chart with no axes. Two separate thin navy lines both begin at the same point at the upper left. The lower line curves steeply down and ends near the bottom right. The upper line stays high and almost level all the way to the right edge, and three small solid orange circles sit evenly spaced along this upper line only. The two lines are clearly far apart on the right. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'One training account branching out into other departments of the same company',
        'Subject: on white, one large navy-outlined rectangle divided by thin straight navy lines into a regular grid of two rows and three columns: six equal square rooms with white interiors. The top-left room holds one small solid orange circle. The room to its right and the room below it each hold one small navy-outlined circle with a white interior. The other three rooms are completely empty. No lines connect the circles. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'get-public-speaking-clients',
    hero: img(
      'A talk as the sample, the engagement as the product',
      'Metaphor: on white, on the left one small navy-outlined podium shape, a narrow upright trapezoid with a short vertical navy line rising from its top like a microphone stand. One thin navy arrow points right from the podium to a single large navy-outlined square card with a white interior holding one solid orange circle in its centre. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'A small event budget beside a much larger company budget',
        'Subject: on white, two navy-outlined upright rectangles with white interiors standing side by side on the same baseline. The left one is short, about a quarter of the height of the right one. The right one is tall and holds one small solid orange circle near its top. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Two listeners in a large audience, marked as the ones to follow up with',
        'Subject: on white, a regular grid of small navy-outlined circles with white interiors, six columns by five rows, evenly spaced like seats in an audience. Exactly two of the circles, in different rows and not adjacent, are solid orange instead. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Three offers stepping up from a talk to a full programme',
        'Subject: on white, three navy-outlined squares with white interiors arranged left to right on one baseline, each larger than the one before, like three steps. The smallest on the left, the largest on the right. The largest square holds one solid orange circle in its centre. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A speaker page that leads with the problem it solves, not a showreel',
        'Subject: on white, one navy-outlined landscape rectangle like a web page with a thin horizontal navy line across the top like a browser bar. Inside, in the upper left, one short thick horizontal navy line like a headline, with three thinner shorter navy lines beneath it. In the lower right corner, one small solid orange circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'get-leadership-training-clients',
    hero: img(
      'A row of identical shopfronts with one that stands apart',
      'Metaphor: on white, a row of five small navy-outlined upright rectangles with white interiors standing side by side on one baseline like shopfronts, each with a thin horizontal navy line near its top like a signboard. The fourth one from the left is slightly taller than the others and holds one solid orange circle in its centre. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Three groups of leaders, with one chosen as the firm\'s position',
        'Subject: on white, three navy-outlined circles of equal size arranged in a horizontal row with generous gaps between them. The middle circle contains one smaller solid orange circle at its centre. The other two are empty with white interiors. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'The classroom as the smallest part of how leaders develop',
        'Subject: on white, one wide navy-outlined horizontal bar divided by two thin vertical navy lines into three segments of very different widths: a very wide left segment, a narrower middle segment, and a small right segment. The small right segment is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A signature programme with the sponsor built in',
        'Subject: on white, four small navy-outlined squares with white interiors in a horizontal row on one baseline, connected by a thin horizontal navy line running through their centres like steps in a sequence. Above the row, centred, one solid orange circle with a thin vertical navy line dropping from it to the connecting line. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A past participant now senior in another company',
        'Subject: on white, on the left one small navy-outlined circle with a white interior. One thin navy arrow curves up and to the right from it, ending at a larger navy-outlined circle placed higher on the canvas. The larger circle holds one small solid orange circle at its centre. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'get-clients-for-ca-firm',
    hero: img(
      'A row of identical doors with one that people seek out',
      'Metaphor: on white, a row of five small navy-outlined upright rectangles with white interiors standing side by side on one baseline like doors, each with a tiny navy dot as a handle. Three thin navy dotted paths approach from the lower edge of the canvas and all converge on the fourth door, which holds one solid orange circle at its centre. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Identical compliance services compared only on fee',
        'Subject: on white, four identical navy-outlined rectangles with white interiors in a horizontal row, each holding the same three thin horizontal navy lines like a document. Below each rectangle a short vertical navy bar, the bars descending in height from left to right. The shortest bar on the right is solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A practice that grows from compliance into advisory',
        'Subject: on white, a wide low navy-outlined rectangle forming a base, with a narrower navy-outlined rectangle stacked centred on top of it, and a smaller solid orange square stacked centred on top of that, like a three-step stack. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Other advisors around the client, with the firm at the table',
        'Subject: on white, one navy-outlined circle at the centre with a white interior. Around it, five small navy-outlined squares with white interiors evenly spaced in a ring, and one small solid orange square in the same ring. Thin navy lines connect each square to the centre circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A new practice building its first ring of clients',
        'Subject: on white, one solid orange circle at the centre, surrounded by a ring of six small navy-outlined circles with white interiors evenly spaced around it, each connected to the centre by a thin navy line. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'thought-leadership-for-services-firms',
    hero: img(
      'An open kitchen: letting buyers watch the firm think',
      'Metaphor: on white, a large navy-outlined rectangle like a pane of glass, with two thin diagonal navy glint lines in its upper corner. Behind the glass, a simple navy-outlined cooking pot on a short navy line for a counter, with three thin wavy navy lines of steam rising from it. The lid handle of the pot is a small solid orange circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Fine line-art, flat premium vector, generous white space, no text.'
    ),
    inlines: [
      img(
        'Volume is not a point of view',
        'Subject: on white, on the left a dense grid of twelve small identical navy-outlined squares with white interiors. On the right, with generous space between, one single navy-outlined square of the same size holding a small solid orange arrow pointing up. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Five forms of published thinking',
        'Subject: on white, five small navy-outlined circles with white interiors arranged in a gentle arc across the frame, each joined to a single small solid orange circle below the arc by a thin navy line, like spokes meeting at one point. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'From idea to conversation',
        'Subject: on white, a thin navy horizontal line across the frame with four small navy-outlined circles spaced along it, the gaps between them widening slightly from left to right. At the right end of the line, two small navy-outlined speech bubbles overlap, and one of them is solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'The argument stays human; the drafting can be shared',
        'Subject: on white, a navy-outlined fountain pen nib on the left of the frame. On the right, with generous space between, three thin navy horizontal lines like lines of text. A small solid orange dot sits at the tip of the nib. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'how-to-market-a-consulting-firm',
    hero: img(
      'The tailor in a new city: good work the market has not met yet',
      'Metaphor: on white, a simple navy-outlined shirt on a navy-outlined hanger, centred. To its right, with generous space between, a thin navy horizontal line like a street with three small navy-outlined doorways along it. A single small solid orange button sits on the shirt front. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
    ),
    inlines: [
      img(
        "Four parts of a consulting firm's marketing",
        'Subject: on white, four navy-outlined squares with white interiors in a horizontal row, joined left to right by thin navy lines. The fourth square on the right holds a small solid orange circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Channels that fit a consulting firm',
        'Subject: on white, a navy-outlined circle in the centre with five thin navy lines radiating out to five small navy-outlined circles around it. Two of the five outer circles are filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A weekly rhythm',
        'Subject: on white, seven small navy-outlined squares in a horizontal row like the days of a week, evenly spaced. One square near the start of the row is filled solid orange. Below the row, a thin navy line with a small curved arrow returning from its right end to its left end. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'b2b-marketing-strategy-for-services',
    hero: img(
      'A captain sets the field: strategy is choosing where to stand',
      'Metaphor: on white, a large navy-outlined oval like a cricket ground seen from above, with a small navy-outlined rectangle at its centre for the pitch. Six small navy dots are placed clustered on one side of the oval, leaving the other side deliberately empty. One small solid orange dot sits among the cluster. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
    ),
    inlines: [
      img(
        'Five decisions in a marketing strategy',
        'Subject: on white, five navy-outlined circles stacked vertically and joined top to bottom by a thin navy line, like steps in a sequence. The second circle from the top is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'One idea, reused across channels',
        'Subject: on white, one solid orange circle on the left with three thin navy lines branching out to the right, each ending at a small navy-outlined rectangle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A marketing strategy on one page',
        'Subject: on white, a single navy-outlined sheet of paper, portrait, centred, with five short thin navy horizontal lines on it like five written lines. A small solid orange tick mark sits beside the first line. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Strategy, then a weekly routine',
        'Subject: on white, a navy-outlined square on the left joined by a thin navy arrow to a horizontal row of seven small navy-outlined squares on the right. One of the seven small squares is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'ai-lead-generation',
    hero: img(
      'A wide net catches everything; the right catch is one',
      'Metaphor: on white, a large navy-outlined square fishing net drawn as a simple grid of thin navy lines, hanging from two thin navy poles that meet at the top like a cantilevered shore net. Many tiny navy-outlined circles sit inside the net. Exactly one small solid orange circle sits among them. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
    ),
    inlines: [
      img(
        'Four jobs AI does in lead generation',
        'Subject: on white, four navy-outlined circles in a horizontal row, evenly spaced, joined left to right by a thin navy line. The second circle from the left is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Research and draft by AI, judgement by a person',
        'Subject: on white, a navy-outlined rectangle on the left representing a draft, with three thin navy horizontal lines inside it, joined by a thin navy arrow to a simple navy-outlined human head and shoulders silhouette on the right. A small solid orange tick mark sits beside the head. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'AI amplifies the message it is given',
        'Subject: on white, one small navy-outlined circle on the left with many thin navy lines fanning out to the right in a wide cone, each ending at a tiny navy dot. Only one of the tiny dots, near the centre of the cone, is solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A small weekly setup: list, research, write, review',
        'Subject: on white, a horizontal row of seven small navy-outlined squares like days of a week. Above one of the squares sits a short stack of four thin navy horizontal lines. That one square is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'account-based-marketing-for-services',
    hero: img(
      'A known list, each one invited by hand',
      'Metaphor: on white, a grid of twelve small navy-outlined envelopes arranged in three neat rows of four, evenly spaced. Exactly one envelope is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
    ),
    inlines: [
      img(
        'Broad lead generation versus a chosen list of accounts',
        'Subject: on white, two panels side by side. Left panel: a scatter of many tiny navy-outlined circles spread loosely. Right panel: five navy-outlined squares in a tidy vertical column. The top square on the right is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Each account gets its own touch',
        'Subject: on white, one navy-outlined square on the left joined by three thin navy lines to three different small navy-outlined shapes on the right: a circle, a triangle and a small rectangle. The circle is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Measure accounts moving, not leads counted',
        'Subject: on white, four tall thin navy-outlined rectangles (outline only, white inside, not filled) standing on a baseline in a row. The leftmost is the tallest and each one to its right is shorter, so the shortest stands at the far right. A small solid orange circle sits on top of the shortest, rightmost rectangle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Several people inside one account',
        'Subject: on white, a large navy-outlined rectangle like a building outline containing three simple navy-outlined human head and shoulders silhouettes in a row. The tallest silhouette has a small solid orange dot above it. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'personal-branding-for-consultants',
    hero: img(
      'The name people say when you are not in the room',
      'Metaphor: on white, three small navy-outlined speech bubbles arranged in a loose arc, each with a thin navy line pointing down to the same single point below them. At that point sits one small solid orange circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
    ),
    inlines: [
      img(
        'Posting amplifies whatever you are already known for',
        'Subject: on white, a simple navy-outlined loudspeaker on the left facing right. In front of it, three concentric navy arcs spread outward. Between the speaker and the first arc sits one small shape: a solid orange circle. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Profile, posts and conversations on one problem',
        'Subject: on white, three navy-outlined rectangles of equal size side by side like cards, evenly spaced. Each card holds a few thin navy horizontal lines. A single thin navy line runs underneath all three cards, joining them. One small solid orange dot sits in the centre card. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'One problem, one body of work, one place to be seen',
        'Subject: on white, a short neat stack of five thin navy-outlined rectangles like papers, standing on a baseline. Beside the stack stands one navy-outlined circle on a thin vertical stem like a signpost. The top paper of the stack is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A reputation that travels without you',
        'Subject: on white, a small navy-outlined circle on the left connected by thin navy lines to four navy-outlined circles, each of which connects onward to two more small navy circles further right, like a spreading tree. The original circle on the left is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'linkedin-lead-generation',
    hero: img(
      'The stall people stop at, not the brochure in the aisle',
      'Metaphor: on white, a simple navy-outlined exhibition stall seen from the front: two thin posts, a flat roof line and a blank banner rectangle across the top. Inside the stall, one small navy-outlined figure. In front of the stall, three small navy-outlined figures stand in a short queue. The blank banner is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
    ),
    inlines: [
      img(
        'The aisle pitch versus the stall people stop at',
        'Subject: on white, split into two halves by empty space. Left half: many small navy-outlined rectangles like brochures scattered loosely and tilted in different directions. Right half: one neat navy-outlined rectangle with a single thin navy line leading to it from a small navy-outlined circle. The single neat rectangle on the right has a solid orange top edge. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Profile, posts and conversations, in order',
        'Subject: on white, three navy-outlined shapes in a row from left to right, joined by thin navy arrows: a tall rectangle like a profile card with a small circle at the top, a square holding three thin horizontal lines like a post, and two overlapping speech bubbles. The two speech bubbles on the right are the last step; one of them is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Organic presence first, paid reach as an amplifier',
        'Subject: on white, a simple navy-outlined house-like stall shape standing on a baseline. To its left, a small navy-outlined megaphone points towards it with three short navy lines. The stall has a small solid orange door. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A weekly rhythm: post, comment, converse, follow up',
        'Subject: on white, a row of five equal navy-outlined squares like days of a week, evenly spaced along a thin navy baseline. Each square holds one or two thin navy horizontal lines. Small navy dots sit under every square. The last square on the right holds a small solid orange tick mark. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
  {
    slug: 'ideal-customer-profile',
    hero: img(
      'One ideal client picked out from a crowd of possible ones',
      'Metaphor: on white, a loose grid of about twenty small identical navy-outlined building shapes, simple rectangles with a few window dots. One building near the centre is filled solid orange. A thin navy circle drawn around the orange building, like a selection ring. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
    ),
    inlines: [
      img(
        'Five parts: the firm, the problem, the trigger, the buyer, the fit',
        'Subject: on white, five navy-outlined rounded rectangles stacked vertically like a one-page form, evenly spaced, each holding two thin navy horizontal lines. A thin navy line runs down the left side joining all five. The fifth rectangle at the bottom has a small solid orange tick mark at its right edge. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'A narrow profile that leaves most of the market outside',
        'Subject: on white, a wide scatter of many small navy-outlined circles across the canvas. A thin navy funnel shape sits in the middle; only three small circles sit inside its narrow lower opening, and those three are filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'The company first, then the people inside it',
        'Subject: on white, one large navy-outlined building shape on the left. A thin navy arrow points right to three small navy-outlined person figures standing side by side. The middle figure is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
      img(
        'Seven touches landing on the same few people',
        'Subject: on white, seven thin navy arrows arriving from different directions, all converging on one small cluster of three navy-outlined circles in the centre. The centre circle is filled solid orange. Nothing else on the canvas. Strictly flat colour: no glow, no halo, no gradient, no shadow. Flat 2D vector, uniform fine line weight, generous white space, no text.'
      ),
    ],
  },
];
