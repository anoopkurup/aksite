// ============================================================================
// SEO content map — the single source of truth for the SEO build.
//
// Drives: per-page metadata, JSON-LD schema selection, breadcrumbs, internal
// linking (up-links + sibling cross-links), sitemap inclusion, and the publish
// drip. The `status` field is the gate: ONLY `status: 'live'` pages render
// index,follow and appear in the sitemap. Everything else is noindex and is
// excluded from the sitemap — that is how we build many pages but flip few live.
//
// See SEO/claude-SEO-instructions.md (§3, §6) and SEO/seo-build-checklist.md.
//
// Conventions for this site (decided 2026-06-26):
//   - Primary CTA sitewide is ALWAYS Get in touch (/contact). The `clearLetter`
//     only *themes* a page's CLEAR handoff copy; it never introduces a
//     competing CTA. (CLAUDE.md: exactly one primary CTA.)
//   - Pillar lives at /client-acquisition-system; everything else under /blog.
// ============================================================================

export type PageType = 'pillar' | 'subpillar' | 'spoke' | 'vertical';

export type ClearLetter = 'C' | 'L' | 'E' | 'A' | 'R';

export type SchemaType =
  | 'BlogPosting'
  | 'Article'
  | 'BreadcrumbList'
  | 'FAQPage'
  | 'Service'
  | 'Person';

export type PublishWave = 1 | 2 | 3 | 4 | 5 | 6;

// status gates indexability — only 'live' renders index,follow + appears in sitemap
export type PageStatus = 'scaffold' | 'brief' | 'authored' | 'approved' | 'live';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageBrief {
  /** The angle / thesis — what makes this page worth reading, in one line. */
  angle: string;
  /** H2/H3 outline the body should follow. */
  outline: string[];
  /** The CLEAR handoff line (themed to clearLetter, but CTA = contact). */
  handoffLine: string;
  /** FAQ questions (answers drafted at authoring time → FAQPage schema). */
  faqs?: FaqItem[];
}

export interface Page {
  /** Last URL segment; unique across the map. */
  slug: string;
  url: string;
  type: PageType;
  /** <title> + H1 source (keep <60 chars for <title>). */
  title: string;
  /** Meta description (<155 chars). */
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  clearLetter?: ClearLetter;
  /** Slug to link UP to (pillar / subpillar). Undefined for the top hub. */
  parent?: string;
  /** Slugs to cross-link as siblings. */
  siblings?: string[];
  schema: SchemaType[];
  publishWave: PublishWave;
  status: PageStatus;
  brief?: PageBrief;
}

const PILLAR = 'client-acquisition-system';

// ============================================================================
// The 35 SEO pages. All seeded as `scaffold` — nothing is live until its wave
// is active AND its body content is approved (Policy B: drafted → reviewed).
// Wave 5 (Aug 2026): the consulting-first clusters — positioning &
// differentiation, visibility & brand, and service-intent consultant pages.
// ============================================================================

export const SEO_PAGES: Page[] = [
  // ---- WAVE 1 — core methodology ------------------------------------------
  {
    slug: 'stop-relying-on-referrals',
    url: '/blog/stop-relying-on-referrals',
    type: 'spoke',
    title: 'How to Stop Relying on Referrals for Clients',
    metaDescription:
      'Referrals feel free but leave your pipeline at the mercy of other people. Here is how B2B service firms build a system that produces clients on purpose.',
    primaryKeyword: 'stop relying on referrals',
    secondaryKeywords: [
      'referral dependency',
      'feast or famine consulting',
      'how to get clients beyond referrals',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['founder-led-sales-trap'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 1,
    // Published 2026-07-24 (Wave 1, spoke 1 of 4).
    status: 'live',
    brief: {
      angle:
        'Referrals are a great source but a terrible system — the flagship piece that names the pain and points to the pillar.',
      outline: [
        'The feast-or-famine cycle every referral-dependent firm knows',
        'Why referrals feel free but cost you control of the pipeline',
        'The three things a referral has that you can rebuild deliberately (trust, timing, framing)',
        'What a client-acquisition system replaces referrals with (not instead of — on top of)',
        'A 30-day first step that does not require more luck',
      ],
      handoffLine:
        'Want to know how dependent your pipeline really is?',
      faqs: [
        {
          question: 'Are referrals bad for a consulting business?',
          answer:
            'No. Referred clients are usually your best clients: pre-sold, trusting, and easy to start with. The problem is depending on them, because you control neither their timing nor their fit. Keep taking referrals; build a deliberate channel alongside them so a quiet month is an inconvenience, not a crisis.',
        },
        {
          question: 'How do I get clients without relying on referrals?',
          answer:
            'Build the parts a referral gives you for free: trust, timing, and framing. Package one clear offer, write a named list of organisations that fit it, publish something useful weekly, and reach out directly in small, researched batches. Two to three protected hours a week, sustained, is enough to start.',
        },
        {
          question: 'How long does it take to reduce referral dependency?',
          answer:
            'Expect the first non-referral conversations within a month of starting a weekly rhythm, and the first closed client within one to two quarters, since B2B service sales decide slowly. Meaningful independence, where referrals are a bonus rather than the whole pipeline, typically takes six to twelve months of consistency.',
        },
      ],
    },
  },
  {
    slug: PILLAR,
    url: `/${PILLAR}`,
    type: 'pillar',
    title: 'Client Acquisition System for Service Businesses',
    metaDescription:
      'A client acquisition system is the repeatable way B2B service firms win clients without depending on referrals. Here is how to build one.',
    primaryKeyword: 'client acquisition system',
    secondaryKeywords: [
      'predictable client acquisition',
      'how to get clients without referrals',
      'client acquisition strategy for service business',
    ],
    clearLetter: 'E',
    parent: undefined,
    siblings: [],
    schema: ['Article', 'BreadcrumbList', 'FAQPage'],
    publishWave: 1,
    // Published 2026-07-23 (Wave 1, pillar). Spokes flip live one at a time.
    status: 'live',
    brief: {
      angle:
        'The hub: define the system end-to-end and link down to every spoke. 2,500+ words, the page everything points at.',
      outline: [
        'What a client acquisition system actually is (and is not)',
        'Why service firms stall: founder-led sales, referral dependency, no repeatable routine',
        'The five parts of the system (mapped to CLEAR: Clarify, Lead, Engage, Acquire, Retain)',
        'How the parts connect into a weekly routine',
        'Where most firms should start',
        'Deep links out to each spoke',
      ],
      handoffLine:
        'See which part of your system is weakest.',
      faqs: [
        {
          question: 'What is a client acquisition system?',
          answer:
            'It is the repeatable set of activities that takes your firm from stranger to paying client on purpose: one packaged offer, a deliberate flow of right-fit leads, proof and follow-up that build trust, a documented sales conversation, and machinery that turns delivered work into the next client. Written down, running weekly.',
        },
        {
          question: 'How is client acquisition different from lead generation?',
          answer:
            'Lead generation is one part of the machine: producing conversations with the right prospects. Getting clients is the whole journey, from the offer those leads are shown, through follow-up and the sales conversation, to renewals and introductions after delivery. More leads fix nothing if the other parts leak.',
        },
        {
          question: 'How much does it cost to build a client acquisition system?',
          answer:
            'Built yourself, the cost is mostly discipline: two to three protected hours a week for a couple of quarters, and almost no tooling. If you want it installed with an experienced hand, that is the consulting work I do; engagements are scoped after a conversation.',
        },
      ],
    },
  },
  {
    slug: 'lead-generation-for-service-business',
    url: '/blog/lead-generation-for-service-business',
    type: 'spoke',
    title: 'Lead Generation for Consultants & Service Firms',
    metaDescription:
      'Most lead-generation advice is built for SaaS, not consultants. Here is how B2B service firms generate qualified leads that actually convert.',
    primaryKeyword: 'lead generation for consultants',
    secondaryKeywords: [
      'lead generation for service business',
      'how to get consulting clients',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['cold-outreach-for-consultants', 'founder-led-sales-trap', 'lead-generation-for-professional-services', 'how-to-market-a-consulting-firm', 'linkedin-lead-generation'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 1,
    // Published 2026-07-27 (Wave 1, spoke 3 of 5).
    status: 'live',
    brief: {
      angle:
        'Lead gen for high-trust service sales is different from volume SaaS funnels — quality over quantity.',
      outline: [
        'Why SaaS lead-gen playbooks fail consultants',
        'The two leads that matter: warm-introduction-ready and problem-aware',
        'Channels that fit a founder’s time (not a marketing team’s budget)',
        'Qualifying out fast so you sell less but close more',
        'Connecting lead gen to the rest of the system',
      ],
      handoffLine:
        'Not sure your leads are the problem?',
    },
  },
  {
    slug: 'founder-led-sales-trap',
    url: '/blog/founder-led-sales-trap',
    type: 'spoke',
    title: 'The Founder-Led Sales Trap (and How to Escape)',
    metaDescription:
      'When you are the only one who can close, growth stops the moment you get busy. Here is how to get out of founder-led sales without losing the magic.',
    primaryKeyword: 'founder-led sales',
    secondaryKeywords: [
      'getting out of founder-led sales',
      'sales for founders',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['stop-relying-on-referrals', 'lead-generation-for-service-business', 'business-growth-consultant'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 1,
    // Published 2026-08-01 (Wave 1, spoke 4 of 5).
    status: 'live',
    brief: {
      angle:
        'Founder-led sales is a feature early and a ceiling later — name the trap and the way out.',
      outline: [
        'Why founders close better than anyone (and why that becomes the problem)',
        'The three things locked inside the founder’s head',
        'Documenting the sale before delegating it',
        'The first sales routine you can hand off',
        'What stays the founder’s job forever',
      ],
      handoffLine:
        'Find out how much of your sale only you can do.',
    },
  },
  {
    slug: 'how-to-productize-your-service',
    url: '/blog/how-to-productize-your-service',
    type: 'spoke',
    title: 'How to Productize Your Service (Step by Step)',
    metaDescription:
      'A productized service is easier to sell, price, and scale. Here is how to package what you do into one clear offer your firm can repeat.',
    primaryKeyword: 'how to productize a service',
    secondaryKeywords: ['productized service', 'productized consulting'],
    clearLetter: 'L',
    parent: PILLAR,
    siblings: ['value-based-pricing-for-consultants'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 1,
    // Published 2026-08-05 (Wave 1, spoke 5 of 5 — wave complete).
    status: 'live',
    brief: {
      angle:
        'Productizing is the lever that makes everything downstream (pricing, sales, scaling) easier.',
      outline: [
        'Why bespoke-everything keeps you stuck',
        'The anatomy of a productized offer (scope, outcome, price, timeline)',
        'Finding the one offer to lead with',
        'Naming and pricing it so it sells itself',
        'When to stay custom (and when not to)',
      ],
      handoffLine:
        'Is your offer clear enough to repeat?',
      faqs: [
        {
          question: 'What is a productized service?',
          answer:
            'A service packaged like a product: a named engagement with a fixed scope, a defined outcome, a stated price, and a set timeline, all decided in advance and written on one page. Buyers can understand it, compare it, and say yes to it without a bespoke proposal cycle.',
        },
        {
          question: 'Can consulting really be productized?',
          answer:
            'Most of it, yes. Look at your delivery history: the engagements you have quietly run eight or ten times already have a repeatable shape, and that is what you package. Genuinely novel, high-stakes advisory work stays custom, and usually arrives through the packaged offer that made strangers trust you.',
        },
      ],
    },
  },

  // ---- WAVE 2 — complete the core + high-intent ---------------------------
  {
    slug: 'best-b2b-marketing-bangalore-wont-fix-offer',
    url: '/blog/best-b2b-marketing-bangalore-wont-fix-offer',
    type: 'spoke',
    title: 'The Best B2B Marketing in Bangalore Won’t Fix This',
    metaDescription:
      'Founders in Bangalore keep hiring better marketing to fix a pipeline problem marketing can’t solve. The real issue is usually the offer. Here is why.',
    primaryKeyword: 'best b2b marketing in bangalore',
    secondaryKeywords: [
      'b2b marketing agency bangalore',
      'b2b lead generation bangalore',
    ],
    clearLetter: 'L',
    parent: PILLAR,
    siblings: [],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 2,
    // Published 2026-08-09 (Wave 2, spoke 1 of 7).
    status: 'live',
    brief: {
      angle:
        'The ONE local asset — intercept the “marketing agency Bangalore” query and reframe: better marketing can’t fix a broken offer. Do NOT compete as an agency.',
      outline: [
        'What founders search for when leads dry up',
        'Why “better marketing” rarely moves the needle',
        'The offer problem hiding behind the marketing problem',
        'How to tell which one you actually have',
        'Fixing the offer first (then marketing compounds)',
      ],
      handoffLine:
        'Marketing problem or offer problem?',
    },
  },
  {
    slug: 'value-based-pricing-for-consultants',
    url: '/blog/value-based-pricing-for-consultants',
    type: 'spoke',
    title: 'Value-Based Pricing for Consultants: A Guide',
    metaDescription:
      'Charging by the hour caps your income and rewards being slow. Here is how consultants move to value-based pricing without scaring clients off.',
    primaryKeyword: 'value-based pricing for consultants',
    secondaryKeywords: [
      'how to price consulting services',
      'how to price a productized service',
    ],
    clearLetter: 'A',
    parent: PILLAR,
    siblings: ['how-to-productize-your-service', 'scale-beyond-the-founder'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 2,
    // Published 2026-08-15 (Wave 2, spoke 2 of 7).
    status: 'live',
    brief: {
      angle:
        'Price the outcome, not the hours — the pricing companion to productizing.',
      outline: [
        'Why hourly pricing punishes expertise',
        'What “value” means to a B2B buyer (and how to find it)',
        'Pricing a productized offer',
        'Handling the “why so expensive?” conversation',
        'Raising prices on existing clients',
      ],
      handoffLine:
        'Is pricing your weakest link?',
      faqs: [
        {
          question: 'What is value-based pricing?',
          answer:
            'Pricing an engagement as a share of what the outcome is worth to the client, instead of charging for the hours it takes. The value is quantified first, in the client’s own numbers: what the problem costs them in a year and what solving it is worth. The fee then sits well below that first-year value, typically ten to twenty percent of it, and is stated as a fixed price with no hours mentioned.',
        },
        {
          question: 'How do I move from hourly to value-based pricing?',
          answer:
            'New clients simply get the new model from today. For existing clients, make the change at a natural boundary, a renewal or the next new engagement, with plain notice: from January, engagements are priced per outcome rather than per hour. Grandfather a treasured relationship or two for a defined period if you must, and expect to lose a client at the bottom of the list who was buying cheap hours. That loss is the system working.',
        },
      ],
    },
  },
  {
    slug: 'scale-beyond-the-founder',
    url: '/blog/scale-beyond-the-founder',
    type: 'spoke',
    title: 'How to Scale a Consulting Business Beyond You',
    metaDescription:
      'Growth stalls when everything runs through the founder. Here is how to scale a consulting business by removing yourself from the parts that don’t need you.',
    primaryKeyword: 'how to scale a consulting business',
    secondaryKeywords: [
      'scaling a consulting business',
      'how to scale a consulting firm',
      'remove yourself from your business',
      'recurring revenue for consultants',
      'retainer model',
    ],
    clearLetter: 'R',
    parent: PILLAR,
    siblings: ['value-based-pricing-for-consultants', 'business-growth-consultant'],
    // FAQs + FAQPage added 2026-10-30: GSC showed ~12 "scale a consulting
    // business" variants at positions 14–30, with no FAQ block to answer them.
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 2,
    status: 'live',
    brief: {
      angle:
        'Scaling is subtraction — take the founder out of what doesn’t need them.',
      outline: [
        'The founder bottleneck, mapped',
        'What only the founder should do',
        'Systems, templates, and the first hire',
        'Recurring revenue and retainers as stability',
        'Scaling the system, not the hours',
      ],
      handoffLine:
        'See how dependent the business is on you.',
      faqs: [
        {
          question: 'How long does it take to scale a consulting business?',
          answer:
            'Longer than founders hope and shorter than they fear. Mapping the bottleneck takes a week. Codifying your most common engagement into a process someone else can run takes a few months of steady work. A revenue floor and a marketing system that produces enquiries without you take a year or more to settle. The order matters more than the speed.',
        },
        {
          question: 'Should I productise my consulting before I scale it?',
          answer:
            'Usually, yes. A bespoke engagement can only be delivered by the person whose judgement shapes it. A defined offer with a fixed scope and a named outcome can be taught, priced, and sold by someone other than you. If your work refuses to be written down, the offer is probably still too shapeless to scale.',
        },
        {
          question: 'Who should be the first hire in a small consulting firm?',
          answer:
            'Rarely a junior copy of yourself. The first hire should take the work that does not need your judgement: delivery support, research, coordination, operations. That buys back the hours only you can spend on positioning, senior relationships, and the thinking clients actually pay for.',
        },
        {
          question: 'Can a boutique consulting firm scale without losing quality?',
          answer:
            'Yes, if the founder stays the one who sets and checks the standard rather than the one who does every piece of work. Quality drops when people deliver from memory and guesswork. It holds when the method is written down, the quality bar is explicit, and the founder reviews outcomes instead of doing every task.',
        },
      ],
    },
  },
  {
    slug: 'ai-for-client-acquisition',
    url: '/blog/ai-for-client-acquisition',
    type: 'spoke',
    title: 'AI for Client Acquisition: What Actually Works',
    metaDescription:
      'AI won’t replace your judgement, but it will remove the grunt work from client acquisition. Here is where it helps founder-led firms and where it doesn’t.',
    primaryKeyword: 'ai for client acquisition',
    secondaryKeywords: [
      'ai for b2b sales',
      'ai sales automation',
      'ai for consultants',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['sales-system-for-small-service-business', 'seo-for-consultants', 'ai-marketing-consultant', 'ai-lead-generation'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 2,
    status: 'live',
    brief: {
      angle:
        'The differentiator — practical AI in the acquisition system, not hype.',
      outline: [
        'Where AI genuinely saves a founder time',
        'Research, drafting, and qualification with AI',
        'What AI should never touch in a high-trust sale',
        'A simple AI-assisted weekly routine',
        'Tools vs. system — why the system still matters',
      ],
      handoffLine:
        'Before automating, see what to fix first.',
    },
  },
  {
    slug: 'cold-outreach-for-consultants',
    url: '/blog/cold-outreach-for-consultants',
    type: 'spoke',
    title: 'Cold Outreach for Consultants That Doesn’t Suck',
    metaDescription:
      'Most cold outreach gets ignored because it leads with you, not the prospect’s problem. Here is how founder-led consultants do outreach that earns replies.',
    primaryKeyword: 'cold outreach for consultants',
    secondaryKeywords: [
      'cold email for consultants',
      'how to get clients on linkedin',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['lead-generation-for-service-business', 'seo-for-consultants', 'ai-lead-generation', 'account-based-marketing-for-services', 'linkedin-lead-generation'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 2,
    status: 'live',
    brief: {
      angle:
        'Outreach that leads with the prospect’s problem, not your credentials.',
      outline: [
        'Why most cold outreach fails',
        'Picking a list worth writing to',
        'The problem-first message structure',
        'LinkedIn vs. email for consultants',
        'Following up without being annoying',
      ],
      handoffLine:
        'Outreach only works if the offer lands.',
    },
  },
  {
    slug: 'sales-system-for-small-service-business',
    url: '/blog/sales-system-for-small-service-business',
    type: 'spoke',
    title: 'Build a Repeatable Sales Process (Service Firms)',
    metaDescription:
      'A repeatable sales process means you stop reinventing every deal. Here is how small service firms build one, with a CRM that fits the founder.',
    primaryKeyword: 'repeatable sales process',
    secondaryKeywords: [
      'sales process for service business',
      'CRM for consultants',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['ai-for-client-acquisition'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 2,
    // Published 2026-08-24 (Wave 2, spoke 6 of 7).
    status: 'live',
    brief: {
      angle:
        'A sales process simple enough that a busy founder actually follows it.',
      outline: [
        'Why ad-hoc selling leaks deals',
        'The five stages every service sale moves through',
        'A CRM setup that takes minutes, not days',
        'The weekly review that keeps the pipeline honest',
        'Handing the process to someone else',
      ],
      handoffLine:
        'See how leaky your pipeline is right now.',
    },
  },
  {
    slug: 'seo-for-consultants',
    url: '/blog/seo-for-consultants',
    type: 'spoke',
    title: 'SEO for Consultants: Rank Without a Big Team',
    metaDescription:
      'You don’t need a content factory to rank. Here is how founder-led consultants use focused SEO and thought leadership to get found by the right buyers.',
    primaryKeyword: 'seo for consultants',
    secondaryKeywords: [
      'thought leadership for consultants',
      'content marketing for consultants',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['cold-outreach-for-consultants', 'ai-for-client-acquisition', 'thought-leadership-for-services-firms', 'how-to-market-a-consulting-firm'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 2,
    // Published 2026-08-28 (Wave 2, spoke 7 of 7 — wave complete).
    status: 'live',
    brief: {
      angle:
        'Lowest-priority spoke — focused SEO for a solo expert, not a media operation.',
      outline: [
        'Why most consultant blogs go nowhere',
        'Writing for buyers, not for volume',
        'The pillar-and-spoke structure (meta: this very site)',
        'Turning expertise into rankable pages',
        'How long it really takes',
      ],
      handoffLine:
        'Traffic without a system doesn’t convert.',
    },
  },

  // ---- WAVE 3 — marketing & creative agency family (PARKED Aug 2026) ------
  // Parked by the thought-leader repositioning: the "get clients for X" frame
  // belongs to the old sales positioning. Reframe each brief to "marketing and
  // positioning for X" (see marketing-consultant-for-agencies as the template)
  // before authoring. Wave 5 publishes first.
  {
    // Reframed 2026-09-30 from the "client acquisition" frame to the
    // consulting-first "marketing for X" angle. Primary kept: it is the only
    // agency-owner term with India volume (90/mo); "marketing for agencies"
    // is dominated by people looking to hire an agency.
    slug: 'lead-generation-for-marketing-agencies',
    url: '/lead-generation-for-marketing-agencies',
    type: 'subpillar',
    title: 'Lead Generation for Marketing Agencies in India',
    metaDescription:
      'Agencies generate leads for clients and wait on referrals for their own. How an agency builds a pipeline it controls, without free pitches.',
    primaryKeyword: 'lead generation for marketing agencies',
    secondaryKeywords: [
      'leads for marketing agencies',
      'lead generation for digital marketing agencies',
      'how to market a marketing agency',
      'how to market a digital marketing agency',
      'agency marketing strategy',
      'marketing agency growth strategy',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: [],
    schema: ['Article', 'BreadcrumbList', 'FAQPage'],
    publishWave: 3,
    // Published 2026-09-30 (Wave 3 hub, pulled forward so its live child
    // marketing-consultant-for-agencies has a parent to link up to).
    status: 'live',
    brief: {
      angle:
        'Sub-pillar hub for marketing and creative agencies, proof-led from past agency engagements. Sales symptom (feast and famine, a few big accounts, pitches lost on price, free audits that go nowhere) → marketing cause (a capabilities menu instead of a position, craft shown instead of proof, no small paid first step). Links down to verticals 14–18 as they go live.',
      outline: [
        'Why lead generation for marketing agencies is harder than it looks',
        'Where agency clients actually come from',
        'The proof problem: every agency says it gets results',
        'Why free audits and spec pitches keep agencies stuck',
        'An agency marketing strategy in four parts',
        'How it changes by type of agency',
        'A new-business rhythm that survives delivery',
        'What working with me looks like',
      ],
      handoffLine: 'Selling leads, short on your own?',
      faqs: [
        {
          question: 'How do marketing agencies get clients?',
          answer:
            'Most agencies in India get the majority of their clients from referrals, repeat work and the founder’s network. The agencies that grow steadily add three things on top: a clear position a stranger can remember, public proof of how they think and what their work changed, and a small paid first engagement that lets a new buyer try them. Pitches, cold outreach and search all work better once those three are in place.',
        },
        {
          question: 'What is the best lead generation strategy for a digital marketing agency?',
          answer:
            'Narrow first, then publish. A digital agency that serves one sector or solves one problem can write specific content, run specific outreach and show specific case studies, which a generalist cannot. Pair that with steady conversations with past clients and a paid audit as the entry point. Paid ads for the agency itself rarely work early, because every competitor is bidding on the same words.',
        },
        {
          question: 'Should an agency do free audits or spec work to win clients?',
          answer:
            'Rarely. Free audits attract people shopping for free advice, and spec work trains buyers to judge you on a guess made without a brief. A short, paid, clearly scoped diagnostic does the same job better: it filters for serious buyers, shows your thinking on their real problem, and often turns into the larger engagement.',
        },
        {
          question: 'How can I market my agency with no budget?',
          answer:
            'Most of what works for an agency costs time, not money: a point of view published weekly in the founder’s name, five genuine conversations a week with past clients and warm contacts, and one case study a quarter from work already delivered. The constraint is usually not budget. It is that client work always comes first, so the routine needs an owner and a fixed slot.',
        },
      ],
    },
  },
  {
    // Reframed 2026-10-02 from "how to get clients for a digital marketing
    // agency" (sales-advice frame, no India volume data) to the "marketing
    // for X" frame; the old phrase stays as a secondary keyword.
    slug: 'marketing-for-digital-marketing-agencies',
    url: '/blog/marketing-for-digital-marketing-agencies',
    type: 'vertical',
    title: 'Marketing for Digital Marketing Agencies: Client Zero',
    metaDescription:
      'Buyers inspect a digital agency’s own marketing before the first call. How to turn it into your best case study and stop competing on price.',
    primaryKeyword: 'marketing for digital marketing agencies',
    secondaryKeywords: [
      'how to get clients for a digital marketing agency',
      'how to find clients for a digital marketing agency',
      'how to promote a digital marketing agency',
      'how to get clients for a digital marketing agency in india',
      'how to get international clients for digital marketing',
    ],
    clearLetter: 'E',
    parent: 'lead-generation-for-marketing-agencies',
    siblings: [
      'marketing-consultant-for-agencies',
      'marketing-for-branding-agencies',
      'marketing-for-web-design-agencies',
      'marketing-for-ad-agencies',
      'marketing-for-performance-marketing-agencies',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 3,
    // Published 2026-10-02 (Wave 3, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: digital marketing agencies in India. The one firm whose own marketing is a sample of the product, inspected by the buyer before the first call. Sales symptom (compared on deliverables per rupee, free audits that go nowhere, clients who leave at month three) → marketing cause ("360-degree" position, the agency’s own channels neglected, no paid first step). The agency treats itself as client zero.',
      outline: [
        'What digital agency buyers actually want',
        'Why digital agencies get compared on price',
        'Positioning past “360-degree digital marketing”',
        'Client zero: your own marketing is the first case study',
        'The offer that wins retainers',
        'Where digital marketing agency clients come from in India',
        'A weekly routine for client zero',
        'What marketing consulting for a digital agency looks like',
      ],
      handoffLine: 'A digital agency with no digital marketing of its own?',
    },
  },
  {
    // Reframed 2026-10-06 from "how to get clients for a branding agency"
    // (sales-advice frame, no India volume data) to the "marketing for X"
    // frame; the old phrase stays as a secondary keyword.
    slug: 'marketing-for-branding-agencies',
    url: '/blog/marketing-for-branding-agencies',
    type: 'vertical',
    title: 'Marketing for Branding Agencies: Gold Without a Hallmark',
    metaDescription:
      'A buyer cannot judge brand work by looking, so they compare taste and price. How a branding agency makes its thinking visible and gets chosen for it.',
    primaryKeyword: 'marketing for branding agencies',
    secondaryKeywords: [
      'how to get clients for a branding agency',
      'how to get clients for a branding agency in india',
      'branding agency clients',
      'branding agency lead generation',
      'how to market a branding agency',
    ],
    clearLetter: 'L',
    parent: 'lead-generation-for-marketing-agencies',
    siblings: [
      'marketing-consultant-for-agencies',
      'marketing-for-digital-marketing-agencies',
      'marketing-for-web-design-agencies',
      'marketing-for-ad-agencies',
      'marketing-for-performance-marketing-agencies',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 3,
    // Published 2026-10-06 (Wave 3, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: branding and design agencies in India. Selling the intangible: the buyer cannot inspect the thinking, so they judge what they can see. Sales symptom ("just the logo", free concepts, proposals compared on revisions, feast and famine) → marketing cause (a positioning firm with no position, portfolios that show artefacts instead of reasoning, no paid first step). The agency builds its own hallmark. Proof from cs-03 and cs-07.',
      outline: [
        'Why branding is a hard sell',
        'Why branding agencies get judged on taste and price',
        'A positioning firm with no position',
        'The hallmark: show the reasoning, not only the logo',
        'Packaging brand work into a first step',
        'Where branding agency clients come from in India',
        'A weekly routine that survives a rebrand deadline',
        'What marketing consulting for a branding agency looks like',
      ],
      handoffLine: 'A branding agency judged on taste and price?',
    },
  },
  {
    // Reframed 2026-10-09 from "how to get clients for a web design agency"
    // (sales-advice frame, no India volume data) to the "marketing for X"
    // frame; the old phrase stays as a secondary keyword.
    slug: 'marketing-for-web-design-agencies',
    url: '/blog/marketing-for-web-design-agencies',
    type: 'vertical',
    title: 'Marketing for Web Design Agencies: The Per-Page Quote',
    metaDescription:
      'Web design agencies get quoted by the page and compared line by line. How a studio sells what the website is for, and stops competing on price.',
    primaryKeyword: 'marketing for web design agencies',
    secondaryKeywords: [
      'how to get clients for a web design agency',
      'how to get web design clients in india',
      'web design agency clients',
      'web design leads',
      'how to market a web design agency',
    ],
    clearLetter: 'L',
    parent: 'lead-generation-for-marketing-agencies',
    siblings: [
      'marketing-consultant-for-agencies',
      'marketing-for-digital-marketing-agencies',
      'marketing-for-branding-agencies',
      'marketing-for-ad-agencies',
      'marketing-for-performance-marketing-agencies',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 3,
    // Published 2026-10-09 (Wave 3, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: web design and development studios in India. The contractor quoted per square foot versus the architect asked what to build. Sales symptom ("how much for a ten-page website?", quotes compared row by row, free mock-ups, the freelancer at a fifth of the price, launch then silence) → marketing cause ("websites for everyone", portfolios of screenshots, an enquiry form that itself asks for page count and budget, no paid first step). The studio sells what the website is for. Proof from cs-02 and cs-03.',
      outline: [
        'Why web design gets quoted by the page',
        'Why web design agencies get compared line by line',
        'A position past “we build websites”',
        'Sell what the website is for',
        'A blueprint before the build',
        'After launch: the revenue most studios leave behind',
        'Where web design agency clients come from in India',
        'A weekly routine that survives launch week',
        'What marketing consulting for a web design agency looks like',
      ],
      handoffLine: 'A web design agency quoted by the page?',
    },
  },
  {
    // Reframed 2026-10-11 from "how to get clients for an ad agency"
    // (sales-advice frame, no India volume data) to the "marketing for X"
    // frame; the old phrase stays as a secondary keyword.
    slug: 'marketing-for-ad-agencies',
    url: '/blog/marketing-for-ad-agencies',
    type: 'vertical',
    title: 'Marketing for Ad Agencies: The Free Idea',
    metaDescription:
      'Ad agencies give the idea away in the pitch and get paid for the execution. How an agency puts a price on its thinking and keeps clients longer.',
    primaryKeyword: 'marketing for ad agencies',
    secondaryKeywords: [
      'how to get clients for an ad agency',
      'how to get clients for an ad agency in india',
      'ad agency clients',
      'advertising agency new business',
      'how to market an advertising agency',
    ],
    clearLetter: 'E',
    parent: 'lead-generation-for-marketing-agencies',
    siblings: [
      'marketing-consultant-for-agencies',
      'marketing-for-digital-marketing-agencies',
      'marketing-for-branding-agencies',
      'marketing-for-web-design-agencies',
      'marketing-for-performance-marketing-agencies',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 3,
    // Published 2026-10-11 (Wave 3, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: advertising agencies in India. The travel agent whose advice was free because the airline paid commission: the agency idea was the sweetener on the media commission, and the buyer still expects it free. Sales symptom (six-agency free pitches, retainers argued by headcount, clients who leave after the first campaign, three accounts paying the salaries) → marketing cause ("full-service integrated agency", a menu of media, a showreel instead of cases, no paid first step). Retention as new business: expectations that survive a bad month. Proof from cs-01 and cs-08.',
      outline: [
        'Why the idea became free',
        'Why ad agencies pitch for free and lose on price',
        'A position past “full-service advertising agency”',
        'One campaign a stranger could buy',
        'Why ad clients leave after the first campaign',
        'Where ad agency clients come from in India',
        'A new-business routine that survives pitch season',
        'What marketing consulting for an ad agency looks like',
      ],
      handoffLine: 'An ad agency giving the idea away?',
    },
  },
  {
    // Reframed 2026-10-13 from "how to get clients for a performance marketing
    // agency" (sales-advice frame, no India volume data) to the "marketing
    // for X" frame; the old phrase stays as a secondary keyword.
    slug: 'marketing-for-performance-marketing-agencies',
    url: '/blog/marketing-for-performance-marketing-agencies',
    type: 'vertical',
    title: 'Marketing for Performance Marketing Agencies: The Marksheet',
    metaDescription:
      'A performance agency sends the client a marksheet every month, and gets judged on one number it only half controls. How to be chosen for more than that.',
    primaryKeyword: 'marketing for performance marketing agencies',
    secondaryKeywords: [
      'how to get clients for a performance marketing agency',
      'how to get clients for a performance marketing agency in india',
      'performance marketing agency clients',
      'performance agency lead generation',
      'how to market a performance marketing agency',
    ],
    clearLetter: 'A',
    parent: 'lead-generation-for-marketing-agencies',
    siblings: [
      'marketing-consultant-for-agencies',
      'marketing-for-digital-marketing-agencies',
      'marketing-for-branding-agencies',
      'marketing-for-web-design-agencies',
      'marketing-for-ad-agencies',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 3,
    // Published 2026-10-13 (Wave 3, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: performance marketing agencies in India. The coaching-centre hoarding and the marksheet: the one agency that sends a report home every month, judged on a number that depends on a student it does not control. Sales symptom ("what ROAS can you guarantee?", free audits, the fee compared as a percentage, "the leads are junk", clients gone in month three) → marketing cause ("ROI-driven", a ROAS figure and blurred dashboards on every site, no paid first step). A two-column marksheet, accounts qualified before they are taken, a fee for the job and not the spend. Proof from cs-08.',
      outline: [
        'Why the marksheet cuts both ways',
        'Why performance marketing agencies get compared on cost per lead',
        'The overpromise trap',
        'A position past “ROI-driven performance marketing”',
        'Qualifying for accounts you can actually move',
        'Pricing on value, not on ad spend',
        'Where performance marketing agency clients come from in India',
        'A weekly routine that survives sale season',
        'What marketing consulting for a performance agency looks like',
      ],
      handoffLine: 'A performance agency judged on one number?',
    },
  },

  // ---- WAVE 4 — training & coaching (PARKED Aug 2026, same reframe rule) ---
  {
    // Reframed 2026-10-16 from "corporate training lead generation" (no India
    // volume; the SERP is lead-generation *courses*) to the "marketing for X"
    // frame. "how to market corporate training" carries the owner intent.
    // "how to get corporate training clients" stays with the child vertical.
    slug: 'marketing-for-training-companies',
    url: '/marketing-for-training-companies',
    type: 'subpillar',
    title: 'Marketing for Corporate Training Companies in India',
    metaDescription:
      'Training is bought as a topic and compared on day rate. How a corporate training firm markets the problem it solves, and gets past the L&D brochure pile.',
    primaryKeyword: 'how to market corporate training',
    secondaryKeywords: [
      'marketing for training companies',
      'how to market corporate training programs',
      'corporate training lead generation',
      'marketing for corporate trainers',
      'how to grow a training company',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: [],
    schema: ['Article', 'BreadcrumbList', 'FAQPage'],
    publishWave: 4,
    // Published 2026-10-16 (Wave 4 hub, training & coaching).
    status: 'live',
    brief: {
      angle:
        'Sub-pillar hub for corporate training and coaching firms, proof-led from the communication-trainer engagement. Sales symptom (L&D conversations that drift, day-rate haggling, one or two repeat accounts, the "send us your calendar" brush-off) → marketing cause (training sold as a topic instead of a business problem, aimed at L&D instead of the person who owns the problem, nothing public that shows outcomes, no small first step). Links down to 20–22 as they go live.',
      outline: [
        'Why corporate training is hard to market',
        'Who actually buys corporate training',
        'The topic trap: why good trainers get compared on day rate',
        'How to market corporate training: four parts',
        'Content and LinkedIn for training companies',
        'Corporate training lead generation in India: where the work comes from',
        'How it changes by type of training',
        'A weekly routine that survives training season',
        'What marketing consulting for a training company looks like',
      ],
      handoffLine: 'Excellent in the room, invisible outside it?',
      faqs: [
        {
          question: 'How do I market corporate training programmes?',
          answer:
            'Market the problem, not the topic. Name the business problem a programme solves and the group it is for, show what changed for past participants, be visible to the business heads who own that problem as well as to L&D, and offer a small first step such as a short diagnostic or a pilot cohort. A brochure of topics, however well designed, gets compared on day rate.',
        },
        {
          question: 'How do corporate training companies get clients in India?',
          answer:
            'Most get them through repeat L&D buyers, past participants who move into new roles, and the founder’s network. The firms that grow steadily add a sharp position, published proof of outcomes, and relationships with the business heads who feel the problem. Vendor empanelment helps you get paid, but it rarely decides who gets chosen.',
        },
        {
          question: 'Should a training company run free demo sessions?',
          answer:
            'Rarely as a habit. A free demo puts you on a shortlist with every other trainer who offered one, and it shows delivery style, not results. A short, paid needs assessment or a pilot with one cohort does the job better: it filters for buyers with a real budget and shows how you think about their specific problem.',
        },
        {
          question: 'Is LinkedIn useful for marketing corporate training?',
          answer:
            'Yes, for B2B training in India it is where L&D heads and business leaders look you up before they reply. It works when the trainer posts in their own name about what they see in rooms: the mistakes managers repeat, what changed after a programme, what they advise against. It works poorly as a feed of workshop photographs and certificates.',
        },
      ],
    },
  },
  {
    // Reframed 2026-10-19 to the consulting point of view (the catalogue
    // problem, the approval note, proof past the feedback form, growing
    // inside accounts). Slug and keyword kept: the hub owns "how to market
    // corporate training", and this is the only child term with India volume.
    slug: 'get-clients-for-corporate-training',
    url: '/blog/get-clients-for-corporate-training',
    type: 'vertical',
    title: 'How to Get Corporate Training Clients: The Menu Problem',
    metaDescription:
      'A training firm with forty programmes looks like a multi-cuisine restaurant: able to cook everything, trusted for nothing. How to get chosen for one thing.',
    primaryKeyword: 'how to get corporate training clients',
    secondaryKeywords: [
      'how to get clients for corporate training',
      'how to get corporate training clients online',
      'corporate training sales',
      'L&D clients',
    ],
    clearLetter: 'E',
    parent: 'marketing-for-training-companies',
    siblings: [
      'get-public-speaking-clients',
      'get-leadership-training-clients',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 4,
    // Published 2026-10-19 (Wave 4, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: the multi-programme corporate training firm. The multi-cuisine restaurant: a forty-programme catalogue that can cook everything and is trusted for nothing. Sales symptom ("send us your calendar", day-rate counter-offers, the same three repeat accounts) → marketing cause (no signature programme, proposals L&D cannot forward upstairs, feedback forms as the only proof). Signature programme named for the outcome, the approval note, proof of change via built-in follow-up, pricing per programme not per day, growing inside existing accounts. Proof from cs-04.',
      outline: [
        'Why a long training catalogue loses',
        'How corporate training clients actually decide',
        'The note L&D has to write',
        'From catalogue to a signature programme',
        'Reaching the problem-owner, not just L&D',
        'Proof beyond the feedback form',
        'How to get corporate training clients online',
        'Pricing past the day rate',
        'Growing inside the accounts you already have',
        'A weekly routine for a firm that is always delivering',
        'What marketing consulting for a corporate training firm looks like',
      ],
      handoffLine: 'Good in the room, lost in the catalogue?',
    },
  },
  {
    // Reframed 2026-10-21 to the consulting point of view: the talk is the
    // sample, not the product; the gig buyer (event budget) vs the company
    // buyer (leadership budget); the offer behind the stage. Anchored to
    // B2B/corporate, NOT B2C motivational, which is what the SERP is full of.
    slug: 'get-public-speaking-clients',
    url: '/blog/get-public-speaking-clients',
    type: 'vertical',
    title: 'How to Get Public Speaking Clients: The Talk Is the Sample',
    metaDescription:
      'Applause, forty LinkedIn requests, no clients. For B2B speakers and communication trainers the talk is the sample. How to build what sits behind it.',
    primaryKeyword: 'how to get public speaking clients',
    secondaryKeywords: [
      'communication skills training clients',
      'how to get paid speaking gigs',
      'how to get public speaking clients online',
      'corporate speaking engagements',
    ],
    clearLetter: 'L',
    parent: 'marketing-for-training-companies',
    siblings: [
      'get-clients-for-corporate-training',
      'get-leadership-training-clients',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 4,
    // Published 2026-10-21 (Wave 4, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: the B2B speaker and communication trainer. The sweet-shop sample: a talk is the tasting at the counter, not the thing the shop makes its money on. Sales symptom (a full calendar of free and token-fee talks, applause, LinkedIn requests, "send us your profile and fee", the same two companies booking) → marketing cause (the talk treated as the product; selling to event organisers who buy a slot instead of companies that buy an outcome; positioned by topic, "communication skills", not by the problem a business head owns; nothing to buy behind the stage; no follow-up routine). The offer ladder behind the stage, the two-people rule, naming for the outcome. Proof from cs-04.',
      outline: [
        'Why B2B speaking is a different business from keynotes',
        'How to get paid speaking gigs, and why it is the wrong goal',
        'What a company is actually buying when it books you',
        'Turning a talk into a corporate engagement',
        'Packaging communication training behind the stage',
        'Where corporate speaking work comes from in India',
        'How to get public speaking clients online',
        'Pricing: the honorarium and the programme',
        'The pipeline behind the stage',
        'What marketing consulting for a speaker looks like',
      ],
      handoffLine: 'Applause in the room, silence in the inbox?',
    },
  },
  {
    slug: 'get-leadership-training-clients',
    url: '/blog/get-leadership-training-clients',
    type: 'vertical',
    title: 'How to Get Leadership Training Clients',
    metaDescription:
      'Leadership development is a crowded promise. Here is how to differentiate, package, and win corporate leadership-training clients on purpose.',
    primaryKeyword: 'how to get leadership training clients',
    secondaryKeywords: [
      'leadership development clients',
      'executive coaching clients',
    ],
    clearLetter: 'L',
    parent: 'marketing-for-training-companies',
    siblings: [
      'get-clients-for-corporate-training',
      'get-public-speaking-clients',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 4,
    status: 'live',
    brief: {
      angle: 'Vertical: leadership development — differentiating a crowded promise.',
      outline: [
        'Why “leadership training” all sounds the same',
        'Finding a sharper position',
        'Packaging a programme buyers trust',
        'The acquisition routine',
      ],
      handoffLine:
        'Find your weakest link.',
    },
  },

  // ---- WAVE 4 — professional & advisory (PARKED Aug 2026, same reframe ----
  // rule; exception: marketing-for-ip-firms is first-hand
  // authority and can be pulled forward once reframed) ----------------------
  {
    // Reframed 2026-09-25 from "client acquisition for professional services"
    // (zero India search data) to the "marketing for X" frame.
    slug: 'marketing-for-professional-services',
    url: '/marketing-for-professional-services',
    type: 'subpillar',
    title: 'Marketing for Professional Services Firms in India',
    metaDescription:
      "Buyers can't judge expert work before they hire it, so they buy on trust or on fees. How a professional services firm earns trust before the first call.",
    primaryKeyword: 'marketing for professional services',
    secondaryKeywords: [
      'marketing for professional services firms',
      'marketing strategy for professional services',
      'content marketing for professional services firms',
      'digital marketing for professional services',
      'marketing plan for professional services',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: [],
    schema: ['Article', 'BreadcrumbList', 'FAQPage'],
    publishWave: 4,
    // Published 2026-09-25 (Wave 4 hub, pulled forward after its IP vertical).
    status: 'live',
    brief: {
      angle:
        'Sub-pillar hub for professional & advisory firms. Buyers cannot judge expertise before buying, so they fall back on referrals or fees. Sales symptom (price comparison, silent proposals, referral-only) → marketing cause (nothing public answers "do you understand my problem, can I trust your judgement, what is working with you like"). Links down to 24–27 as they go live.',
      outline: [
        'Why marketing professional services feels awkward',
        'What buyers of professional services are really buying',
        'A marketing strategy for professional services firms',
        'Content marketing for professional services firms',
        'Digital and social media marketing: where it fits',
        'A marketing plan a busy practice can run',
        'How marketing changes by type of firm',
        'What marketing consulting for a professional firm looks like',
      ],
      handoffLine: 'Good at the work, quiet on the marketing?',
      faqs: [
        {
          question: 'What is the best marketing strategy for a professional services firm?',
          answer:
            'One that answers a buyer’s three questions before the first meeting: do you understand my problem, can I trust your judgement, and what will it be like to work with you. In practice that means a clear position, published work that shows how you think, presence where buyers look when the need appears, and a small first engagement a stranger can try. Tactics come after those four.',
        },
        {
          question: 'Does digital marketing work for professional services?',
          answer:
            'Yes, when it is the right kind. Search and LinkedIn work well because buyers of expert services research before they call, and they work best when they carry genuinely useful content from people inside the firm. Paid ads work poorly on their own, because they add reach without adding trust.',
        },
        {
          question: 'How is marketing professional services different from marketing products?',
          answer:
            'A product can be seen, compared and often tried before purchase. Expert advice cannot, so buyers judge the people instead. That makes trust, reputation and visible judgement the core of the marketing, and it makes volume tactics built for products, such as discounts and broad advertising, much less useful.',
        },
        {
          question: 'Can CA firms and law firms in India do marketing?',
          answer:
            'Both work under professional rules that limit advertising and solicitation, so check your institute’s current guidelines before doing anything promotional. Publishing useful knowledge, speaking at events and being easy to find online are generally allowed, and they are the most effective parts of professional services marketing anyway.',
        },
      ],
    },
  },
  {
    // Reframed 2026-09-24 from "how to get clients for an IP consulting firm"
    // (zero India search data) to the "marketing for X" frame, and pulled
    // forward ahead of the rest of Wave 4.
    slug: 'marketing-for-ip-firms',
    url: '/blog/marketing-for-ip-firms',
    type: 'vertical',
    title: 'Marketing for IP Firms: Getting Clients Beyond Referrals',
    metaDescription:
      "Patent search, drafting and analytics firms do their best work under someone else's name. How an IP services firm gets known, from someone who ran one.",
    primaryKeyword: 'marketing for ip firms',
    secondaryKeywords: [
      'marketing for ip firms in india',
      'how to get IPR clients',
      'patent firm marketing',
      'marketing for patent search firms',
    ],
    clearLetter: 'E',
    parent: 'marketing-for-professional-services',
    siblings: [
      'b2b-marketing-consultant-india',
      'marketing-for-ai-consulting-firms',
      'marketing-for-hr-consulting-firms',
      'get-clients-for-ca-firm',
      'lead-generation-for-professional-services',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 4,
    // Published 2026-09-24 (pulled forward from Wave 4).
    status: 'live',
    brief: {
      angle:
        'Vertical: IP services firms (private limited companies doing patent search, drafting, landscapes and analytics; no legal opinions). Anoop’s own background (built and exited an IPR firm). Sales symptom (referral-only, price-per-search comparison) → marketing cause (white-labelled work, no position, nothing a stranger can try).',
      outline: [
        'What IP buyers actually evaluate',
        'Your best work carries someone else’s name',
        'Building trust before the request arrives',
        'Positioning past “full-service IP support”',
        'Packaging IP work so a stranger can buy it',
        'A marketing routine for a niche field',
        'What marketing consulting for an IP firm looks like',
      ],
      handoffLine: 'An IP firm that only grows by introduction?',
    },
  },
  {
    // Reframed 2026-09-28 from "how to get clients for an AI consulting firm"
    // (zero India search data; the adjacent demand is "ai consulting business")
    // to the "marketing for X" frame.
    slug: 'marketing-for-ai-consulting-firms',
    url: '/blog/marketing-for-ai-consulting-firms',
    type: 'vertical',
    title: 'Marketing for AI Consulting Firms: Proof Over Hype',
    metaDescription:
      'Every firm now claims AI. Buyers have seen pilots fail and cannot tell who is real. How an AI or data consulting firm earns trust before the first call.',
    primaryKeyword: 'marketing for ai consulting firms',
    secondaryKeywords: [
      'how to get clients for an ai consulting firm',
      'how to market ai consulting services',
      'ai consulting business',
      'ai business consulting',
      'boutique ai consulting firms',
      'ai consulting business in india',
    ],
    clearLetter: 'E',
    parent: 'marketing-for-professional-services',
    siblings: [
      'marketing-for-ip-firms',
      'marketing-for-hr-consulting-firms',
      'get-clients-for-ca-firm',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 4,
    // Published 2026-09-28 (Wave 4, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: boutique AI and data consulting firms. Anoop’s vantage: automating his own work since 2006 and installing AI systems in service firms. Sales symptom (long pilots that stall, price comparison with freelancers and big firms, enquiries that are curiosity not intent) → marketing cause (everyone claims AI, so nothing public shows judgement; no position by problem or industry; no small first step that de-risks the buyer).',
      outline: [
        'Why AI consulting is hard to buy',
        'Everyone claims AI now',
        'Positioning by problem, not by technology',
        'Proof of judgement: what you would not build',
        'A first engagement that lowers the risk',
        'Where AI consulting clients come from in India',
        'What marketing consulting for an AI firm looks like',
      ],
      handoffLine: 'An AI firm that sounds like every other AI firm?',
    },
  },
  {
    // Reframed 2026-09-28 from "how to get clients for HR consulting" (10
    // searches/month in India) to the "marketing for X" frame.
    slug: 'marketing-for-hr-consulting-firms',
    url: '/blog/marketing-for-hr-consulting-firms',
    type: 'vertical',
    title: 'Marketing for HR Consulting Firms: Known Before the Crisis',
    metaDescription:
      'Companies call an HR consultant when something breaks, and they call the one they already know. How an HR consultancy gets known before that day.',
    primaryKeyword: 'marketing for hr consulting firms',
    secondaryKeywords: [
      'how to get clients for hr consulting business',
      'marketing strategies for hr consulting',
      'how to market your hr consulting business',
      'marketing for hr consulting firms in india',
      'hr consultancy clients',
    ],
    clearLetter: 'E',
    parent: 'marketing-for-professional-services',
    siblings: [
      'marketing-for-ip-firms',
      'marketing-for-ai-consulting-firms',
      'get-clients-for-ca-firm',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 4,
    // Published 2026-09-28 (Wave 4, reframed).
    status: 'live',
    brief: {
      angle:
        'Vertical: HR consultancies in India (HR set-up, policies and compliance, compensation, performance systems, outsourced HR for growing companies). HR help is bought in a moment of pain, from whoever is already known. Sales symptom (enquiries only when something breaks, price comparison against recruiters and payroll vendors, projects that end and never renew) → marketing cause (generic "end-to-end HR solutions" position, nothing public between crises, no small first step).',
      outline: [
        'When companies actually buy HR help',
        'Why HR consultancies get compared on price',
        'Positioning past “end-to-end HR solutions”',
        'Staying known before the crisis',
        'A first engagement a stranger can buy',
        'Where HR consulting clients come from in India',
        'A marketing routine for a busy practice',
        'What marketing consulting for an HR firm looks like',
      ],
      handoffLine: 'An HR firm that only gets the call after something breaks?',
    },
  },
  {
    // Reframed 2026-10-28: dropped the "lower priority, keep light" stub for a
    // full vertical built on the ICAI angle (no soliciting, so get found).
    // "how to get clients for a CA firm" has no India volume data; the
    // secondaries carry what little the category searches for.
    slug: 'get-clients-for-ca-firm',
    url: '/blog/get-clients-for-ca-firm',
    type: 'vertical',
    title: 'How to Get Clients for a CA Firm',
    metaDescription:
      'A CA cannot solicit work, so most practices wait for referrals. How a CA firm in India gets found instead: a sharper position and advisory work.',
    primaryKeyword: 'how to get clients for a CA firm',
    secondaryKeywords: [
      'marketing for chartered accountants',
      'digital marketing for chartered accountants',
      'marketing strategy for chartered accountants',
      'personal branding for CA',
      'accounting firm clients',
      'CA practice lead generation',
    ],
    clearLetter: 'E',
    parent: 'marketing-for-professional-services',
    siblings: [
      'marketing-for-ip-firms',
      'marketing-for-ai-consulting-firms',
      'marketing-for-hr-consulting-firms',
      'lead-generation-for-professional-services',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 4,
    // Published 2026-10-28 (Wave 4, reframed; closes Wave 4).
    status: 'live',
    brief: {
      angle:
        'Vertical: CA practices in India. A CA is inherited like the family doctor, and ICAI rules bar soliciting work, so most practices wait for referrals. Sales symptom (referral-only growth, compliance fees haggled down by rivals and filing software) → marketing cause (sold as interchangeable compliance, nothing public to be found by). The rules close off chasing, not being found: position, packaged advisory, knowledge sharing.',
      outline: [
        'Why CA practices stay referral-bound',
        'What the ICAI rules actually close off',
        'Why compliance work ends in a fee haggle',
        'Positioning past “audit, tax and compliance”',
        'Packaging advisory beyond compliance',
        'Getting found without asking for work',
        'How to get your first clients as a new CA practice',
        'A marketing routine that survives tax season',
        'What marketing consulting for a CA firm looks like',
      ],
      handoffLine: 'A CA practice that only grows when a client mentions you?',
    },
  },

  // ---- WAVE 5 — consulting-first clusters (Aug 2026 repositioning) ---------
  // ACTIVE WAVE (decided 2026-08-31): publishes next, ahead of waves 3–4, in
  // the order listed here. Blog category for drafts: cluster 1 → "Positioning
  // and pricing"; cluster 2 → "Getting clients beyond referrals". The two
  // service-intent pages go last, once the ideas pages exist to link down from.
  // After each publish, consider taking the featured slot for its category.
  // Cluster 1: positioning & differentiation
  {
    slug: 'positioning-for-consulting-firms',
    url: '/blog/positioning-for-consulting-firms',
    type: 'spoke',
    title: 'Positioning for Consulting Firms',
    metaDescription:
      'Most consulting firms describe themselves the same way. Here is how to choose a position your market actually cares about, and own it.',
    primaryKeyword: 'positioning for consultants',
    secondaryKeywords: [
      'consulting firm positioning',
      'how to position a consulting business',
      'niche positioning for consultants',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['how-to-differentiate-b2b-services-firm', 'b2b-messaging-framework', 'how-to-market-a-consulting-firm', 'b2b-marketing-strategy-for-services', 'account-based-marketing-for-services', 'personal-branding-for-consultants', 'ideal-customer-profile'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 5,
    // Published 2026-08-31 (Wave 5, spoke 1 of 8 — positioning cluster anchor).
    status: 'live',
    brief: {
      angle:
        'The positioning cluster anchor: a position is a choice of problem, buyer, and method that competitors have not claimed — not a tagline. Seeds from the live positioning-matrix post.',
      outline: [
        'Why “strategy consulting for growing businesses” positions nobody',
        'The three choices that make a position: problem, buyer, method',
        'The narrowing fear (and why narrower firms bill more)',
        'How to test a position before you commit to it',
        'Writing it down: one sentence a stranger can repeat',
      ],
      handoffLine: 'Not sure what your firm should be known for?',
      faqs: [
        {
          question: 'What does positioning mean for a consulting firm?',
          answer:
            'Positioning is the choice of which problem you solve, for which buyer, and why your way of solving it beats the alternatives. It is a business decision, not a marketing slogan; the slogan only records the decision. A firm without that decision competes with everyone and is chosen mostly on price.',
        },
        {
          question: 'Will narrowing my positioning cost me revenue?',
          answer:
            'Usually the opposite. A narrower position makes you the obvious choice for a specific buyer, which raises win rates and fees, and referrals become easier because people can repeat what you do. You can still take work outside the niche; you just stop marketing for it.',
        },
      ],
    },
  },
  {
    slug: 'how-to-differentiate-b2b-services-firm',
    url: '/blog/how-to-differentiate-b2b-services-firm',
    type: 'spoke',
    // Retargeted 2026-10-30: GSC showed Google matching this page to
    // "differentiate professional services firm" (46 impr, pos ~80), not the
    // original "b2b company" keyword. Slug unchanged.
    title: 'How to Differentiate a Professional Services Firm',
    metaDescription:
      'When prospects cannot tell you apart, they choose on price. Here is how a professional services firm builds real differentiation, beyond claiming quality.',
    primaryKeyword: 'how to differentiate a professional services firm',
    secondaryKeywords: [
      'how to differentiate a b2b company',
      'differentiation strategy for services',
      'how to stand out from competitors b2b',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['positioning-for-consulting-firms', 'b2b-messaging-framework', 'ideal-customer-profile'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 5,
    // Published 2026-09-02 (Wave 5, spoke 2 of 8 — positioning cluster).
    status: 'live',
    brief: {
      angle:
        '“We do quality work” is not differentiation — real difference comes from choices competitors will not copy: who you refuse, how you package, what you guarantee, what you publish.',
      outline: [
        'The sameness test: swap your logo onto a competitor’s site',
        'Why quality, experience, and passion differentiate nothing',
        'Four sources of difference competitors will not copy',
        'Proving difference instead of claiming it',
        'When differentiation is really a positioning problem',
      ],
      handoffLine: 'Sounding like every other firm in your market?',
    },
  },
  {
    slug: 'b2b-messaging-framework',
    url: '/blog/b2b-messaging-framework',
    type: 'spoke',
    title: 'A B2B Messaging Framework That Sells Services',
    metaDescription:
      'A messaging framework for B2B services firms: what to say, in what order, so prospects understand what you do and why it is worth paying for.',
    primaryKeyword: 'b2b messaging framework',
    secondaryKeywords: [
      'messaging framework for services',
      'value proposition for consultants',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['positioning-for-consulting-firms', 'how-to-differentiate-b2b-services-firm', 'ideal-customer-profile'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 5,
    // Published 2026-09-07 (Wave 5, spoke 3 of 8 — positioning cluster complete).
    status: 'live',
    brief: {
      angle:
        'Messaging fails from order, not vocabulary — say the problem before the method and the outcome before the credentials, then keep every page saying the same thing.',
      outline: [
        'Why smart firms produce confusing messaging',
        'The order that works: problem, outcome, method, proof',
        'One message hierarchy, every channel (site, LinkedIn, proposals)',
        'The founder test: can you say it out loud without a script?',
        'Keeping messaging consistent as the team writes',
      ],
      handoffLine: 'Does your messaging say what only you can say?',
      faqs: [
        {
          question: 'What is a messaging framework?',
          answer:
            'A messaging framework is the written hierarchy of what your firm says about itself: the problem you solve, the outcome you produce, how you work, and the proof, in that order. It exists so every page, proposal, and post says the same thing instead of each one improvising.',
        },
        {
          question: 'How is messaging different from positioning?',
          answer:
            'Positioning is the decision about who you serve and why you win; messaging is the language that carries that decision. Weak messaging is often a symptom of a positioning decision that was never made, which is why rewriting the words alone rarely fixes it.',
        },
      ],
    },
  },

  // Cluster 2: visibility & brand
  {
    slug: 'brand-building-for-professional-services',
    url: '/blog/brand-building-for-professional-services',
    type: 'spoke',
    title: 'Brand Building for Professional Services Firms',
    metaDescription:
      'Professional services firms live on trust, yet most have no brand beyond their referral circle. Here is how to build one deliberately.',
    primaryKeyword: 'brand building for professional services',
    secondaryKeywords: [
      'professional services branding',
      'b2b brand strategy for small firms',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['b2b-brand-awareness-small-firms', 'founder-brand-vs-company-brand', 'thought-leadership-for-services-firms', 'personal-branding-for-consultants'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 5,
    // Published 2026-09-10 (Wave 5, spoke 4 of 8 — visibility & brand cluster anchor).
    status: 'live',
    brief: {
      angle:
        'Trust businesses need brands most and build them least — a services brand is a reputation made repeatable, and it compounds like interest.',
      outline: [
        'What a brand actually is for a services firm (not a logo)',
        'Why referral-dependent firms feel branded but are not',
        'The three assets: a point of view, a body of work, a recognisable name',
        'A brand-building rhythm a busy firm can sustain',
        'Measuring a brand without vanity metrics',
      ],
      handoffLine: 'Great work, but nobody has heard of you?',
      faqs: [
        {
          question: 'Do small professional services firms really need a brand?',
          answer:
            'Yes, because they sell trust, and a brand is trust that arrives before you do. Without one, every deal starts from zero or depends on a referrer lending you their credibility. A brand does not require an ad budget; it requires a consistent point of view published where your buyers already look.',
        },
        {
          question: 'How long does brand building take for a B2B firm?',
          answer:
            'Expect early signals, such as inbound enquiries that mention your content, within one to two quarters of consistent publishing. A brand that meaningfully pre-sells you typically takes a year or more. The pace depends far more on consistency than on volume.',
        },
      ],
    },
  },
  {
    slug: 'b2b-brand-awareness-small-firms',
    url: '/blog/b2b-brand-awareness-small-firms',
    type: 'spoke',
    title: 'B2B Brand Awareness Without an Ad Budget',
    metaDescription:
      'Brand awareness is not an ad budget problem. Here is how a small B2B firm becomes known to its next hundred buyers without burning cash.',
    primaryKeyword: 'b2b brand awareness',
    secondaryKeywords: [
      'how to build brand awareness b2b',
      'brand visibility for consultants',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['brand-building-for-professional-services', 'founder-brand-vs-company-brand'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 5,
    // Published 2026-09-12 (Wave 5, spoke 5 of 8 — visibility & brand cluster).
    status: 'live',
    brief: {
      angle:
        'Awareness for a services firm is narrow and deep, not broad — become known to a named hundred buyers, not “the market”. Reach without relevance is rent, not equity.',
      outline: [
        'The awareness trap: copying consumer-brand playbooks',
        'Name the hundred: awareness as a list, not a percentage',
        'Showing up where those hundred already look',
        'Repetition without self-promotion: the point-of-view engine',
        'When paid visibility is worth it (and when it is a bonfire)',
      ],
      handoffLine: 'Visible to your referral circle, invisible beyond it?',
    },
  },
  {
    slug: 'founder-brand-vs-company-brand',
    url: '/blog/founder-brand-vs-company-brand',
    type: 'spoke',
    title: 'Founder Brand vs Company Brand in B2B Services',
    metaDescription:
      'The founder’s name opens doors the company name cannot. Here is how to use a founder brand without the business depending on it forever.',
    primaryKeyword: 'founder brand vs company brand',
    secondaryKeywords: [
      'personal brand vs business brand',
      'founder personal branding b2b',
    ],
    clearLetter: 'R',
    parent: PILLAR,
    siblings: ['brand-building-for-professional-services', 'b2b-brand-awareness-small-firms', 'thought-leadership-for-services-firms', 'personal-branding-for-consultants'],
    schema: ['BlogPosting', 'BreadcrumbList'],
    publishWave: 5,
    // Published 2026-09-15 (Wave 5, spoke 6 of 8 — visibility & brand cluster).
    status: 'live',
    brief: {
      angle:
        'The founder brand is a feature early and a risk later — the same shape as founder-led sales. Use it deliberately, then transfer its equity to the firm on a schedule.',
      outline: [
        'Why the founder’s name outperforms the logo (and should, early)',
        'The dependence problem: valuation, hiring, and holidays',
        'What stays personal, what moves to the firm',
        'Building the transfer: named methods, team voices, firm-owned proof',
        'The blended model most B2B services firms should run',
      ],
      handoffLine: 'Is the brand the business, or is it you?',
    },
  },

  // Cluster 3: service-intent consultant pages
  {
    slug: 'b2b-marketing-consultant-india',
    url: '/blog/b2b-marketing-consultant-india',
    type: 'vertical',
    title: 'B2B Marketing Consultant in India: A Buyer’s Guide',
    metaDescription:
      'What a B2B marketing consultant actually does, when hiring one makes sense, and the questions that separate advisors from vendors.',
    primaryKeyword: 'b2b marketing consultant india',
    secondaryKeywords: [
      'marketing consultant for b2b companies',
      'hire a marketing consultant india',
    ],
    clearLetter: 'A',
    parent: PILLAR,
    siblings: ['marketing-consultant-for-agencies', 'marketing-for-ip-firms', 'ai-marketing-consultant', 'business-growth-consultant'],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service', 'FAQPage'],
    publishWave: 5,
    status: 'live',
    brief: {
      angle:
        'Service-intent page: an honest buyer’s guide to hiring a B2B marketing consultant in India, written by one — what the work is, when to hire, when not to, and the questions that expose a vendor dressed as an advisor.',
      outline: [
        'What a marketing consultant does that an agency does not',
        'The problems worth hiring for: positioning, visibility, lead generation',
        'When you should not hire one (capacity, product, founder time)',
        'Questions to ask before you engage anyone (including me)',
        'How I work, and what a first conversation looks like',
      ],
      handoffLine: 'Wondering whether a consultant is the right next step?',
      faqs: [
        {
          question: 'What does a B2B marketing consultant do?',
          answer:
            'A consultant diagnoses why marketing is not producing sales, then fixes the causes: positioning, messaging, visibility, and the lead generation rhythm. Unlike an agency, the deliverable is a working system and the capability to run it, not a stream of executed campaigns billed monthly.',
        },
        {
          question: 'When should a B2B services firm hire a marketing consultant?',
          answer:
            'When the work is good but new business is unpredictable: clients arrive only through referrals, prospects cannot tell you apart from competitors, or marketing activity keeps starting and stopping without producing a pipeline. If the constraint is delivery capacity or a weak service itself, fix that first.',
        },
      ],
    },
  },
  {
    slug: 'marketing-consultant-for-agencies',
    url: '/blog/marketing-consultant-for-agencies',
    type: 'vertical',
    title: 'Marketing Consultant for Agencies and Studios',
    metaDescription:
      'Agencies market everyone but themselves. Here is what marketing consulting looks like for an agency, and when it pays for itself.',
    primaryKeyword: 'marketing consultant for agencies',
    secondaryKeywords: [
      'agency marketing strategy',
      'new business strategy for agencies',
    ],
    clearLetter: 'A',
    parent: 'lead-generation-for-marketing-agencies',
    siblings: [
      'b2b-marketing-consultant-india',
      'marketing-for-digital-marketing-agencies',
      'marketing-for-branding-agencies',
      'marketing-for-web-design-agencies',
      'marketing-for-ad-agencies',
      'marketing-for-performance-marketing-agencies',
    ],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service'],
    publishWave: 5,
    status: 'live',
    brief: {
      angle:
        'Service-intent vertical: the cobbler’s-children problem solved from outside — why agencies, of all firms, benefit from an external marketing consultant for their own growth.',
      outline: [
        'Why agencies are the worst marketers of themselves',
        'The client-work excuse, and what it costs in pipeline',
        'What an outside consultant sees that the agency cannot',
        'Positioning an agency past “full service”',
        'A new-business rhythm that survives busy delivery months',
      ],
      handoffLine: 'An agency with no marketing of its own?',
    },
  },

  // ---- WAVE 6 — evidence-led (Oct 2026) ----------------------------------
  // Pages added once the 35-page map was complete, chosen from GSC queries
  // the site already surfaces for but has no page to answer.
  {
    slug: 'ai-marketing-consultant',
    url: '/blog/ai-marketing-consultant',
    type: 'vertical',
    title: 'AI Marketing Consultant: What to Hire One For',
    metaDescription:
      'What an AI marketing consultant should do for a B2B services firm, where AI earns its place in marketing, where it does not, and what to ask before hiring.',
    primaryKeyword: 'ai marketing consultant',
    secondaryKeywords: [
      'ai marketing consultant india',
      'ai in b2b marketing',
      'ai for professional services marketing',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['ai-for-client-acquisition', 'b2b-marketing-consultant-india', 'ai-lead-generation'],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service', 'FAQPage'],
    publishWave: 6,
    // Published 2026-10-30 (Wave 6, page 1). GSC: "ai marketing consultant"
    // surfacing at pos ~63 with no page targeting it.
    status: 'live',
    brief: {
      angle:
        'Service-intent buyer’s guide: AI is an accelerant, so the marketing has to work before AI can speed it up. Marketing judgement first, tools second; written by an operator who has automated his own work since 2006.',
      outline: [
        'What an AI marketing consultant actually does (vs AI agency, vs AI consultant)',
        'The marketing has to work before AI can speed it up',
        'Where AI earns its place in B2B services marketing',
        'What AI should not do for a services firm',
        'Questions to ask before you hire an AI marketing consultant',
        'How I work as an AI marketing consultant',
      ],
      handoffLine: 'Thinking about AI for your marketing?',
      faqs: [
        {
          question: 'What does an AI marketing consultant do?',
          answer:
            'A good one makes your marketing work first, then makes it faster and cheaper to run with AI. That means settling who you serve and what you say, choosing a few channels, and building AI into the repetitive parts of the weekly routine: research, first drafts, repurposing, sorting enquiries, and reporting. The judgement stays with your firm.',
        },
        {
          question: 'Is AI marketing worth it for a small B2B services firm?',
          answer:
            'Yes, once the basics are in place. AI makes whatever you already do faster, so it pays off when your positioning and message are clear and you have a routine worth running every week. Pointed at vague marketing, it mostly produces more vague marketing.',
        },
        {
          question: 'How much does an AI marketing consultant cost in India?',
          answer:
            'It depends on scope more than on the AI. The main drivers are whether the marketing itself needs fixing first, how many workflows are being built, and whether your team or the consultant runs them afterwards. Be wary of an ongoing subscription to tools only the consultant can operate; a fair engagement ends with workflows your firm owns.',
        },
        {
          question: 'Will AI replace marketing consultants?',
          answer:
            'It is replacing the parts of marketing work that were never the valuable part: first drafts, research summaries, reporting. The parts a services firm actually pays an adviser for, deciding who to serve, what to say, and what not to do, depend on judgement about your market. That is getting more valuable as AI makes generic content free.',
        },
      ],
    },
  },
  {
    slug: 'lead-generation-for-professional-services',
    url: '/blog/lead-generation-for-professional-services',
    type: 'spoke',
    title: 'Lead Generation for Professional Services Firms',
    metaDescription:
      'Professional services clients arrive at a trigger moment, looking for someone they already trust. How a firm generates leads by being that someone.',
    primaryKeyword: 'lead generation for professional services',
    secondaryKeywords: [
      'lead generation for professional services firms',
      'how can a professional services company generate leads',
      'lead generation for consulting companies',
    ],
    clearLetter: 'E',
    parent: 'marketing-for-professional-services',
    siblings: ['lead-generation-for-service-business', 'get-clients-for-ca-firm', 'marketing-for-ip-firms', 'b2b-marketing-strategy-for-services', 'ai-lead-generation', 'account-based-marketing-for-services'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-11-01 (Wave 6, page 2). GSC: "lead generation for
    // professional services" / "consulting companies" at pos 60–90, matched to
    // the consultants spoke. This spoke sits under the professional services hub.
    status: 'live',
    brief: {
      angle:
        'Professional services leads start with a trigger event, not a campaign. Lead generation is making sure the firm is the obvious name, or the first useful answer, when the trigger arrives.',
      outline: [
        'Why lead generation feels wrong to most professionals',
        'Every professional services lead starts with a trigger',
        'Three ways clients find a professional services firm',
        'Turn attention into a conversation',
        'Should you hire a lead generation company?',
        'How it changes by type of firm',
        'Measure where your clients really come from',
      ],
      handoffLine: 'Good at the work, but enquiries still arrive only by chance?',
      faqs: [
        {
          question: 'How can a professional services firm generate leads?',
          answer:
            'Map the trigger events that make someone need your service, then make sure you are found or remembered at that moment. In practice that means deliberate referral relationships with adjacent professionals, useful pages that answer the questions buyers search when the trigger arrives, and a visible point of view through writing or speaking. Then make the next step easy: a clear statement of who you help, a low-risk first step, and a same-day reply.',
        },
        {
          question: 'Can a law or CA firm in India do lead generation without advertising?',
          answer:
            'Yes. The professional rules restrict soliciting work and advertising, so outreach and promotional campaigns are largely off the table. Being findable, publishing useful knowledge, speaking, and building relationships with other professionals generally remain open, and they are the channels that work best for trust-based services anyway. Check the current rules of your own professional body before publishing anything promotional.',
        },
        {
          question: 'Is LinkedIn good for lead generation in professional services?',
          answer:
            'It is good for the third source: being known for your thinking before anyone needs you. A partner who posts a clear, useful view when a new rule or ruling lands becomes familiar to the right people. It is poor as a cold outreach channel for most professional firms, because automated connection requests and pitches undermine the trust you are selling.',
        },
        {
          question: 'How long does lead generation take to work for a professional services firm?',
          answer:
            'Faster fixes, like a clearer website, a defined first step, and same-day replies, can change enquiries within weeks. Search pages and published thinking take several months of steady work before they bring enquiries you can measure, and they keep paying for years after. Deliberate referral relationships sit in between.',
        },
      ],
    },
  },
  {
    slug: 'business-growth-consultant',
    url: '/blog/business-growth-consultant',
    type: 'vertical',
    title: 'Business Growth Consultant: What One Should Fix First',
    metaDescription:
      'What a business growth consultant should do for a B2B services firm, why growth stalls in marketing rather than sales, and what to ask before you hire.',
    primaryKeyword: 'business growth consultant',
    secondaryKeywords: [
      'business scaling consultant',
      'business growth strategy consultant',
      'small business growth consultant',
      'scale up consulting',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['scale-beyond-the-founder', 'b2b-marketing-consultant-india', 'founder-led-sales-trap'],
    schema: ['BlogPosting', 'BreadcrumbList', 'Service', 'FAQPage'],
    publishWave: 6,
    // Published 2026-11-10 (Wave 6, page 3). GSC: ~11 "business scaling
    // consultant" / "scale-up consulting" variants at pos 11–88 with no page;
    // DataForSEO puts the volume on "business growth consultant" (India).
    status: 'live',
    brief: {
      angle:
        'Service-intent buyer’s guide: growth stalls on a handbrake (vague position, no visibility, burst marketing, founder bottleneck), not a weak engine. Release it before pressing harder.',
      outline: [
        'What a business growth consultant actually does (strategy/ops vs sales coach vs marketing)',
        'Why growth stalls in a B2B services firm',
        'Growing a firm is not the same as scaling it',
        'What a good growth consultant should fix first',
        'When you should not hire a growth consultant',
        'Questions to ask before you hire a business growth consultant',
        'How I work as a growth consultant',
      ],
      handoffLine: 'Growth has stalled and you are not sure why?',
      faqs: [
        {
          question: 'What does a business growth consultant do?',
          answer:
            'It depends on the kind. Strategy and operations consultants work on the business model, organisation, and expansion. Sales coaches work on the people who sell. A marketing growth consultant fixes why good buyers are not finding or choosing the firm: positioning, visibility, and a repeatable way of generating enquiries. For most B2B services firms the stall sits in that last area.',
        },
        {
          question: 'What is the difference between growing and scaling a business?',
          answer:
            'Growth means more revenue. Scaling means revenue grows faster than the effort, cost, and founder time needed to produce it. A consulting firm can grow by working longer hours and hiring as fast as it wins work; it scales when new clients arrive without the founder personally finding each one.',
        },
        {
          question: 'How much does a business growth consultant charge in India?',
          answer:
            'Fees vary widely with the scope, the size of the practice, and whether the consultant advises or also delivers. Compare engagements on what you will own at the end, such as a clear position, a message, and a routine your team runs, rather than on the monthly figure. Be wary of anything that only works while the consultant stays.',
        },
        {
          question: 'When should a B2B services firm hire a growth consultant?',
          answer:
            'When the work is good, delivery has room for more clients, and enquiries still depend on referrals and the founder. Do not hire one when you cannot deliver more work, when clients are leaving unhappy, or when the founder is not willing to change anything about who the firm serves or how it sells.',
        },
      ],
    },
  },
  {
    slug: 'thought-leadership-for-services-firms',
    url: '/blog/thought-leadership-for-services-firms',
    type: 'spoke',
    title: 'Thought Leadership for B2B Services Firms',
    metaDescription:
      'What thought leadership means for a B2B services firm, examples that work, and how to build a point of view that brings in enquiries.',
    primaryKeyword: 'thought leadership',
    secondaryKeywords: [
      'what is thought leadership',
      'thought leadership examples',
      'thought leadership strategy',
      'thought leadership marketing',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['seo-for-consultants', 'brand-building-for-professional-services', 'founder-brand-vs-company-brand', 'how-to-market-a-consulting-firm', 'b2b-marketing-strategy-for-services', 'personal-branding-for-consultants'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-11-12 (Wave 6, page 4). GSC had no uncovered query; picked from
    // the DataForSEO topic list: "thought leadership" 1,600/mo India, mostly
    // definitional, and no live page targets the head term.
    status: 'live',
    brief: {
      angle:
        'The open kitchen: a buyer cannot inspect a service before buying it, so published thinking is the glass that lets them watch you work. Thought leadership is a point of view on the client’s problem, not content volume.',
      outline: [
        'What is thought leadership?',
        'What thought leadership is not',
        'Why it matters more for a services firm',
        'Thought leadership examples for a B2B services firm',
        'How to build a thought leadership strategy without a content team',
        'How thought leadership turns into enquiries',
        'What AI changed about thought leadership',
      ],
      handoffLine: 'Know your field, but nobody outside your network can see it?',
      faqs: [
        {
          question: 'What is the concept of thought leadership?',
          answer:
            'Thought leadership means publishing a clear, useful point of view on your clients’ problems, consistently enough that the right buyers come to see your firm as the one that understands those problems best. It is a description buyers give you after they have read your thinking, not a title you give yourself.',
        },
        {
          question: 'Can you give me some examples of thought leadership?',
          answer:
            'For a B2B services firm the forms that work are an argument the firm will defend in one sentence, a named way of diagnosing the client’s problem, patterns drawn from the firm’s own work, a respectful disagreement with common advice in the field, and worked examples that show the reasoning behind a decision. Commentary on industry news is not one of them.',
        },
        {
          question: 'Is thought leadership the same as content marketing?',
          answer:
            'No. Content marketing is the publishing activity: articles, posts, newsletters, talks. Thought leadership is what that publishing says. A firm can publish every day and have no thought leadership, because nothing it publishes is a position a reader could disagree with.',
        },
        {
          question: 'How long does thought leadership take to bring in clients?',
          answer:
            'Expect six to twelve months of steady publishing before it shows up in enquiries. The early signs come sooner: prospects quoting a piece back to you, first calls that start from the problem rather than your credentials, and fewer conversations about price.',
        },
        {
          question: 'Can a small firm do thought leadership without a content team?',
          answer:
            'Yes. One protected slot a week is enough: one idea, written properly, then reused as posts, talks, and conversation openers. AI can produce first drafts, but the argument and the examples have to come from the firm’s own work, or the result is generic content.',
        },
      ],
    },
  },
  {
    slug: 'how-to-market-a-consulting-firm',
    url: '/blog/how-to-market-a-consulting-firm',
    type: 'spoke',
    title: 'How to Market a Consulting Firm',
    metaDescription:
      'How to market a consulting firm when clients buy judgement they cannot inspect: positioning first, then proof, visibility, and an easy first step.',
    primaryKeyword: 'how to market a consulting firm',
    secondaryKeywords: [
      'consulting marketing',
      'marketing for consulting services',
      'how to market your consulting services',
      'marketing strategy for consulting firms',
      'digital marketing for consulting',
    ],
    clearLetter: 'E',
    parent: 'marketing-for-professional-services',
    siblings: ['positioning-for-consulting-firms', 'lead-generation-for-service-business', 'thought-leadership-for-services-firms', 'seo-for-consultants', 'b2b-marketing-strategy-for-services', 'personal-branding-for-consultants'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-11-15 (Wave 6, page 5). DataForSEO topic list #1:
    // "consulting marketing" 1,300/mo India, split intent (hire vs market your
    // own firm); this page takes the second and links to the hiring guide.
    status: 'live',
    brief: {
      angle:
        'The tailor in a new city: skill travels, reputation does not. A consulting firm sells judgement buyers cannot inspect, so marketing must answer three silent questions for strangers. Strategy = position, proof, visibility, a way in; most firms have one or two.',
      outline: [
        'Why marketing a consulting firm is different',
        'Start with positioning, not channels',
        'A marketing strategy for a consulting firm: the four parts',
        'Digital marketing for consulting firms: which channels earn their place',
        'Turning attention into enquiries',
        'A weekly marketing routine for a busy consulting firm',
        'How to measure consulting marketing',
      ],
      handoffLine: 'Great work, but only the people who know you can find it?',
      faqs: [
        {
          question: 'How do I market my consulting services?',
          answer:
            'Decide your position first: the problem you solve, for which buyer, with what method. Then turn past engagements into proof, pick two channels your buyers already use (usually your own writing, LinkedIn, or industry events), and offer a small first step such as a short diagnostic. Keep it on a weekly rhythm rather than in bursts.',
        },
        {
          question: 'What is the best marketing strategy for a consulting company?',
          answer:
            'There is no single best channel. A strategy that works for a small consulting firm has four parts: a clear position, proof from past work, visibility where buyers already look, and an easy first step into working together. Most firms that say their marketing is not working are missing one of the four.',
        },
        {
          question: 'What is marketing consulting?',
          answer:
            'Marketing consulting is outside advice on a firm’s positioning, marketing strategy, and lead generation, as opposed to an agency that runs campaigns. It is a different thing from marketing a consulting firm, which is what this guide covers. A consulting firm can do its own marketing; outside help is useful when the positioning is unclear or the founder has no time to build the system.',
        },
        {
          question: 'How long does it take for marketing to bring a consulting firm clients?',
          answer:
            'Expect six to twelve months of steady work before marketing produces enquiries reliably on its own. Earlier signs show up within a few months: prospects quoting your ideas back to you, and first calls that start from their problem rather than your credentials.',
        },
        {
          question: 'Will AI replace consultants?',
          answer:
            'AI replaces the generic parts of consulting: research summaries, first drafts, standard frameworks. It does not replace judgement earned from real engagements, which is what clients pay a consultant for. For marketing, that makes a firm’s specific point of view more valuable, because generic advice is now free.',
        },
      ],
    },
  },
  {
    slug: 'b2b-marketing-strategy-for-services',
    url: '/blog/b2b-marketing-strategy-for-services',
    type: 'spoke',
    title: 'B2B Marketing Strategy for Services Firms',
    metaDescription:
      'A B2B marketing strategy for a services firm is a short list of decisions: who you serve, what you are known for, your proof, two channels, and a way in.',
    primaryKeyword: 'b2b marketing strategy',
    secondaryKeywords: [
      'marketing strategy for b2b',
      'b2b content marketing strategy',
      'b2b marketing strategy example',
      'b2b marketing strategy framework',
      'how to create a b2b marketing strategy',
    ],
    clearLetter: 'C',
    parent: 'marketing-for-professional-services',
    siblings: ['how-to-market-a-consulting-firm', 'positioning-for-consulting-firms', 'thought-leadership-for-services-firms', 'lead-generation-for-professional-services'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-11-17 (Wave 6, page 6). DataForSEO topic list #2:
    // "b2b marketing strategy" 880/mo India. Briefed as "strategy" (what to
    // decide) so it does not cannibalise the pillar's "system" (what to run).
    status: 'live',
    brief: {
      angle:
        'The cricket captain setting the field: nine fielders, too much ground, so strategy is choosing where to stand and leaving gaps on purpose. For a services firm it is five decisions (who, known for, proof, two channels, a way in) plus one weekly routine.',
      outline: [
        'What is a B2B marketing strategy?',
        'Why a services firm needs a different strategy',
        'The five decisions in a B2B marketing strategy',
        'Positioning does most of the work',
        'A B2B content marketing strategy: one idea a week',
        'Which platform works best for B2B marketing?',
        'A B2B marketing strategy example',
        'How to create a B2B marketing strategy on one page',
        'How do you attract B2B customers?',
      ],
      handoffLine: 'Busy with activity, but the enquiries still come from the same three people?',
      faqs: [
        {
          question: 'What does B2B mean in marketing terms?',
          answer:
            'B2B means business to business: the buyer is a company, not a consumer. In marketing that means a decision made by several people, over weeks or months, with someone else’s money, so the buyer needs evidence they can defend to a boss or a board.',
        },
        {
          question: 'What should a B2B marketing strategy include?',
          answer:
            'For a services firm, five decisions: who you serve, what you want to be known for, the proof you can show, the two channels your buyers already use, and a small first step into working together. A content calendar and a budget are the plan that follows, not the strategy.',
        },
        {
          question: 'Which platform is best for B2B marketing in India?',
          answer:
            'For most B2B services firms in India, LinkedIn is where buyers already spend part of their working day, so it is usually one of the two channels. The other is often your own articles, or talks at industry associations. The right answer is whichever your chosen buyer uses when they have your problem.',
        },
        {
          question: 'How is a B2B marketing strategy for services different from one for software?',
          answer:
            'A software buyer can try the product before buying; a services buyer cannot try you. So a services firm’s strategy is almost entirely about building trust: a clear position, proof from past work, and a low-risk first step, rather than trials, demos, and paid campaigns.',
        },
        {
          question: 'How long does a B2B marketing strategy take to work?',
          answer:
            'Expect six to twelve months of steady work before it produces enquiries reliably. Earlier signs show up within a few months: prospects quoting your ideas back to you, and first calls that start from their problem rather than your credentials.',
        },
      ],
    },
  },
  {
    slug: 'ai-lead-generation',
    url: '/blog/ai-lead-generation',
    type: 'spoke',
    title: 'AI Lead Generation for B2B Services Firms',
    metaDescription:
      'AI lead generation tools find, research and draft faster than any person. For a services firm they only work once you know exactly who to look for and why.',
    primaryKeyword: 'ai lead generation',
    secondaryKeywords: [
      'ai for lead generation',
      'ai lead generation tools',
      'ai tools for lead generation',
      'ai agents for lead generation',
      'free ai tools for lead generation',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['ai-for-client-acquisition', 'ai-marketing-consultant', 'cold-outreach-for-consultants', 'lead-generation-for-professional-services', 'account-based-marketing-for-services', 'linkedin-lead-generation'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-11-27 (Wave 6, page 7). DataForSEO topic list #3:
    // "ai for lead generation" / "ai lead generation" 480/mo India each.
    // Briefed as tools + agents (which AI does which job) so it does not
    // compete with ai-for-client-acquisition, which owns the weekly routine.
    status: 'live',
    brief: {
      angle:
        'The Fort Kochi fishing net: AI tools haul up whatever swims past, but a services firm needs twenty right firms, not five thousand leads. AI does the volume; a person does the judgement, and the judgement is a marketing decision made first.',
      outline: [
        'What is AI lead generation?',
        'How to use AI for leads: the four jobs it does well',
        'AI lead generation tools, sorted by job',
        'Can ChatGPT do lead generation?',
        'AI agents for lead generation: what they do today',
        'Why AI lead generation fails for most services firms',
        'A simple AI lead generation setup for a small firm',
        'Which AI is best for lead generation?',
      ],
      handoffLine: 'Fast tools, but still no enquiries?',
      faqs: [
        {
          question: 'How do you use AI for lead generation?',
          answer:
            'Use it for four jobs: building a list of firms that fit your buyer, researching each account, drafting the first message, and sorting replies. Keep a person on the decisions: who is worth contacting, what to say, and when to stop.',
        },
        {
          question: 'Can ChatGPT do lead generation?',
          answer:
            'Partly. ChatGPT is very good at researching an account and drafting a first message. It is not a contact database, so ask it for a list of names and it may invent people. Get the list from your network or LinkedIn Sales Navigator, then use ChatGPT for research and drafts.',
        },
        {
          question: 'Which AI is best for lead generation?',
          answer:
            'For most small services firms, a general AI assistant such as ChatGPT, Claude or Gemini for research and drafting, plus one list source such as LinkedIn Sales Navigator. Specialist tools like Clay or Apollo earn their place only when you contact more accounts than one person can research by hand.',
        },
        {
          question: 'Are there free AI tools for lead generation?',
          answer:
            'Yes. A free AI assistant can research accounts and draft messages, LinkedIn’s free search can build a small list, and a spreadsheet can hold it. Most services firms contacting a few dozen accounts a month do not need a paid stack.',
        },
        {
          question: 'Do AI agents for lead generation work?',
          answer:
            'They work well for research: an agent that studies thirty accounts overnight and leaves a summary of each saves real time. Letting an agent write and send outreach unsupervised is risky for a services firm, because the first message is the buyer’s first evidence of how you think.',
        },
      ],
    },
  },
  {
    slug: 'account-based-marketing-for-services',
    url: '/blog/account-based-marketing-for-services',
    type: 'spoke',
    title: 'Account-Based Marketing for Small Services Firms',
    metaDescription:
      'Account-based marketing for a services firm with twenty target accounts and no marketing team: what ABM means, the steps, an example, and what to measure.',
    primaryKeyword: 'account based marketing',
    secondaryKeywords: [
      'what is account based marketing',
      'abm account based marketing',
      'account based marketing strategy',
      'b2b account based marketing',
      'account based marketing techniques',
      'account based marketing software',
    ],
    clearLetter: 'E',
    parent: PILLAR,
    siblings: ['cold-outreach-for-consultants', 'ai-lead-generation', 'positioning-for-consulting-firms', 'lead-generation-for-professional-services', 'linkedin-lead-generation', 'ideal-customer-profile'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-11-29 (Wave 6, page 8). DataForSEO topic list #5:
    // "account based marketing" 1,300/mo India. SERP is enterprise ABM
    // guides; the gap is ABM for a firm with ~20 accounts and no team.
    status: 'live',
    brief: {
      angle:
        'The Indian wedding invitation list: nobody advertises a wedding; you choose three hundred families, deliver each card by hand, and call the elder first. ABM is that, done for twenty accounts, and it only works once the position gives a stranger a reason to care.',
      outline: [
        'What is account-based marketing?',
        'Why ABM fits a small services firm',
        'ABM vs traditional lead generation',
        'An account-based marketing strategy in six steps',
        'ABM techniques that need no marketing team',
        'An example of account-based marketing',
        'Do you need account-based marketing software?',
        'How to measure account-based marketing',
        'When ABM is the wrong choice',
      ],
      handoffLine: 'Twenty accounts you want, and none of them knows you yet?',
      faqs: [
        {
          question: 'What does an ABM strategy mean?',
          answer:
            'An account-based marketing strategy means choosing the specific companies you want as clients first, then aiming your marketing at the people inside them. Instead of attracting a broad audience and sorting the enquiries, you decide who is worth winning and plan what each of them sees from you.',
        },
        {
          question: 'Can you give me an example of ABM marketing?',
          answer:
            'A compliance consulting firm lists twenty-two mid-sized auto component makers, finds the quality head and managing director at each, and writes one article on new export requirements. The founder sends it personally to each quality head, then invites the interested ones to a small breakfast discussion. A few of those become readiness reviews.',
        },
        {
          question: 'What are the steps in creating an account-based marketing strategy?',
          answer:
            'Six steps: choose the accounts from the pattern in your best past clients, map the two or three people who matter in each, find a reason the problem matters to them now, plan a few useful touches, start the conversation personally, and review the list monthly by account rather than by lead.',
        },
        {
          question: 'Is account-based marketing only for large companies?',
          answer:
            'No. A small services firm that needs ten to thirty new clients a year is well suited to it, because the list is short enough to research by hand and each client is worth the effort. Large companies need software to do at scale what a small firm can do with a spreadsheet.',
        },
        {
          question: 'How many accounts should a small firm target with ABM?',
          answer:
            'Start with twenty to fifty. That is enough to learn whether the list and the message are right, and few enough that one person can give each account real attention in two or three hours a week.',
        },
        {
          question: 'Do you need account-based marketing software?',
          answer:
            'Not at the start. A spreadsheet or simple CRM and LinkedIn Sales Navigator cover twenty to fifty accounts. Dedicated ABM platforms make sense when you are following more accounts than one person can track by hand and have a team to act on the data.',
        },
      ],
    },
  },
  {
    slug: 'personal-branding-for-consultants',
    url: '/blog/personal-branding-for-consultants',
    type: 'spoke',
    title: 'Personal Branding for Consultants: Be the Name People Say',
    metaDescription:
      'Personal branding for consultants without the photo shoot: what it is, how to build one on LinkedIn and offline, Indian examples, and where to start.',
    primaryKeyword: 'personal branding for consultants',
    secondaryKeywords: [
      'personal branding',
      'personal branding linkedin',
      'personal branding for consultants in india',
      'personal brand examples',
      'how to build a personal brand',
      'personal branding consultant',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['founder-brand-vs-company-brand', 'positioning-for-consulting-firms', 'thought-leadership-for-services-firms', 'brand-building-for-professional-services', 'how-to-market-a-consulting-firm', 'linkedin-lead-generation'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-12-04 (Wave 6, page 9). DataForSEO topic list #6:
    // "personal branding for consultants" 1,300/mo India. SERP is generic
    // personal-branding guides and branding agencies; the gap is a
    // consultant's brand as a positioning question, in an Indian context.
    // Distinct from founder-brand-vs-company-brand (building the brand vs
    // moving it into the firm); the two cross-link.
    status: 'live',
    brief: {
      angle:
        'The housing society WhatsApp group: someone asks for a good CA and two replies name the same person. A personal brand is a name attached to one problem, said by someone else when you are not in the room. It starts with positioning, not posting.',
      outline: [
        'What is personal branding?',
        'Why a consultant needs a personal brand more than most',
        'Personal branding starts with positioning, not posting',
        'How to build a personal brand in five steps',
        'Personal branding on LinkedIn',
        'Personal branding for consultants in India',
        'Personal brand examples from consulting',
        'What are the 7 pillars of personal branding?',
        'Personal brand or firm brand?',
        'Do you need a personal branding consultant?',
      ],
      handoffLine: 'Known by everyone who has worked with you, and nobody else?',
      faqs: [
        {
          question: 'What is personal branding for a consultant?',
          answer:
            'It is the reputation you hold for solving one particular problem, as other people describe it when you are not there. For a consultant it answers three questions a buyer has before contacting you: what you know, who you have done it for, and whether you are the kind of person they want in the room.',
        },
        {
          question: 'How do I build a personal brand as a consultant?',
          answer:
            'Choose the one problem you want to be known for, write down your point of view on it, build a body of work people can read and forward, show up on one main channel every week, and collect proof from clients. Start with the position; posting without one only spreads a vague message further.',
        },
        {
          question: 'How do you brand yourself professionally?',
          answer:
            'Be specific about who you work with and on what, and say it the same way everywhere: your LinkedIn headline, your bio, your introductions. Then teach rather than boast. Explaining clearly how you think about a problem builds more trust than any list of credentials.',
        },
        {
          question: 'What are the 7 pillars of personal branding?',
          answer:
            'Lists vary, but most include authenticity, consistency, visibility, expertise, value, relationships and storytelling. For a consultant they compress into three: a clear position, a body of work, and a steady presence. Without the first, the other six have nothing to carry.',
        },
        {
          question: 'Is LinkedIn enough for personal branding in India?',
          answer:
            'LinkedIn is where most Indian B2B buyers check you, so the profile and a weekly rhythm of useful posts matter. But much reputation in India travels through WhatsApp groups, alumni networks and industry associations, so a talk or a column in the right association often counts for more than online reach.',
        },
        {
          question: 'What does a personal branding consultant do?',
          answer:
            'Usually three things: help you decide what to be known for, package it with a profile, bio and photographs, and produce content such as ghostwritten posts. The first is the valuable part and the hardest to do alone. Ask whether they start with your positioning or with your photographs.',
        },
      ],
    },
  },
  {
    slug: 'linkedin-lead-generation',
    url: '/blog/linkedin-lead-generation',
    type: 'spoke',
    title: 'LinkedIn Lead Generation for B2B Services Firms',
    metaDescription:
      'LinkedIn lead generation for B2B services firms: the profile, posts and conversations that bring enquiries, Sales Navigator, lead gen forms and a routine.',
    primaryKeyword: 'linkedin lead generation',
    secondaryKeywords: [
      'linkedin for lead generation',
      'linkedin b2b lead generation',
      'linkedin sales navigator for lead generation',
      'lead generation form linkedin',
      'linkedin lead generation tools',
      'linkedin ads for lead generation',
      'linkedin lead generation services',
    ],
    clearLetter: 'L',
    parent: PILLAR,
    siblings: ['cold-outreach-for-consultants', 'personal-branding-for-consultants', 'lead-generation-for-service-business', 'account-based-marketing-for-services', 'ai-lead-generation', 'ideal-customer-profile'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-12-06 (Wave 6, page 10). DataForSEO topic list #7:
    // "linkedin lead generation" 590/mo India (+ six 590 variants). SERP is
    // agency service pages and strategy listicles. This page owns the whole
    // LinkedIn system (profile, posts, conversations, Sales Navigator, ads);
    // cold-outreach-for-consultants owns the message itself and the legacy
    // linkedin-content-system post owns the posting rhythm. Both linked down.
    status: 'live',
    brief: {
      angle:
        'The trade fair: one exhibitor presses brochures into every hand in the aisle, the other has a stall people stop at. LinkedIn is a trade fair that never closes; it works for services firms as a trust channel, not a volume channel.',
      outline: [
        'Is LinkedIn good for lead generation?',
        'Why most LinkedIn lead generation fails',
        'How to generate leads with LinkedIn: profile, posts, conversations',
        'Using LinkedIn Sales Navigator for lead generation',
        'LinkedIn lead gen forms and ads: when they make sense',
        'LinkedIn lead generation tools and automation',
        'A weekly LinkedIn routine for a services firm',
        'What is the 4-1-1 rule on LinkedIn?',
        'LinkedIn lead generation services: should you outsource it?',
      ],
      handoffLine: 'Busy on LinkedIn, quiet in the inbox?',
      faqs: [
        {
          question: 'How do I generate leads with LinkedIn?',
          answer:
            'Work in three parts, in order. Make your profile say who you help and with what problem. Post one or two useful pieces a week on that problem. Then start conversations: reply to people who engage, and send short personal messages to good-fit prospects with a clear reason to write now. Most enquiries come from the conversations.',
        },
        {
          question: 'Is LinkedIn good for lead generation for B2B services?',
          answer:
            'Yes. Buyers of B2B services check you on LinkedIn even when they heard your name elsewhere, so it is usually the best channel after referrals. It works as a trust channel rather than a volume channel: careful messages and useful posts build trust, mass automated outreach damages it.',
        },
        {
          question: 'What is a lead generation form on LinkedIn?',
          answer:
            'A form attached to a LinkedIn ad that opens inside LinkedIn already filled in with the person\'s name, email, company and job title from their profile. They submit it without leaving the app. Because it is so easy, it usually collects more leads than sending people to a website, though some are only mildly curious.',
        },
        {
          question: 'Are LinkedIn lead gen forms free?',
          answer:
            'Creating the form costs nothing, but it only runs with a paid ad campaign, so in practice you pay for it through ad spend. Organic lead generation on LinkedIn, through your profile, posts and messages, costs time rather than money.',
        },
        {
          question: 'How much does a lead cost on LinkedIn?',
          answer:
            'It varies widely with your audience, offer and targeting, so treat published averages with care. LinkedIn is one of the costlier ad platforms per click, and a services firm with a small, specific market usually pays more per useful lead than expected. Run ads only once your profile and offer are clear.',
        },
        {
          question: 'Is Sales Navigator worth it for lead generation?',
          answer:
            'For a services firm with a defined market, usually yes. It does not find more people so much as help you find the right few: saved searches by industry, size and role, alerts for job changes and company news, and account views that show everyone involved in a decision. It does not write the message for you.',
        },
        {
          question: 'What is the 4-1-1 rule on LinkedIn?',
          answer:
            'A content ratio: for every six posts, four are useful content for your audience, one shares someone else\'s work, and one promotes your own offer. It keeps a feed from becoming a stream of pitches. For a services firm, what matters more is that the useful posts all address the same problem.',
        },
      ],
    },
  },
  {
    slug: 'ideal-customer-profile',
    url: '/blog/ideal-customer-profile',
    type: 'spoke',
    title: 'Ideal Customer Profile for a B2B Services Firm',
    metaDescription:
      'What an ideal customer profile (ICP) is, why a services firm needs a different one, how to define yours from your best clients, plus a template, example.',
    primaryKeyword: 'ideal customer profile',
    secondaryKeywords: [
      'icp ideal customer profile',
      'ideal customer profile template',
      'what is an ideal customer profile',
      'ideal customer profile example',
      'ideal customer profile vs buyer persona',
      'how to define your ideal customer profile',
    ],
    clearLetter: 'C',
    parent: PILLAR,
    siblings: ['positioning-for-consulting-firms', 'how-to-differentiate-b2b-services-firm', 'b2b-messaging-framework', 'account-based-marketing-for-services', 'linkedin-lead-generation'],
    schema: ['BlogPosting', 'BreadcrumbList', 'FAQPage'],
    publishWave: 6,
    // Published 2026-12-09 (Wave 6, page 11). DataForSEO topic list #8:
    // "ideal customer profile" 480/mo India ("icp" 40,500 is mostly other
    // meanings). SERP is SaaS definitions and template pages. Angle: a services
    // ICP is problem + trigger + buyer + fit signals, not firmographics alone.
    // Carries a copyable template and an illustrative (composite) example.
    status: 'live',
    brief: {
      angle:
        'The matrimonial column: age, height, education, city. True and checkable, and silent on whether the marriage will work. Most services firms write their ICP the same way; the parts that decide fit (problem, trigger, buyer, fit signals) are the ones left out.',
      outline: [
        'What is an ideal customer profile (ICP)?',
        "Why a services firm's ICP looks different",
        'Ideal customer profile vs buyer persona',
        'How to define your ideal customer profile: start with your best clients',
        'The five parts of a services firm ICP',
        'Ideal customer profile template',
        'An ideal customer profile example',
        'What makes a good customer profile?',
        'Using your ICP: positioning, lead generation and saying no',
        'What is the rule of 7 in B2B?',
      ],
      handoffLine: 'Wrong clients, or just not enough of the right ones?',
      faqs: [
        {
          question: 'What is an ideal customer profile (ICP)?',
          answer:
            'A short description of the kind of organisation that gets the most value from your work and gives you the most value back. It describes a company, not a person: its size, sector and situation, the problem it has, what makes it ready to act, and who decides. It is the clients you would clone if you could.',
        },
        {
          question: 'How do I identify my ICP?',
          answer:
            'Start from your own client list, not from imagination. List your last 15 to 20 clients, mark the ones where you got a clear result, the work was valued and paid for, and you would happily take ten more like them. Then look at what those clients shared: the problem, the trigger, the buyer, how they found you. Do the same for your worst clients to find warning signs.',
        },
        {
          question: 'What is the difference between an ideal customer profile and a buyer persona?',
          answer:
            'An ideal customer profile describes the organisation you should spend time on. A buyer persona describes a person inside it: their role, worries and what they need to see before saying yes. For a services firm, define the ICP first, then write personas for the two or three people involved in a decision.',
        },
        {
          question: 'What should an ideal customer profile template include?',
          answer:
            'For a services firm, five parts: the firm (sector, size, location, stage), the problem in the client\'s own words, the trigger that makes them act now, the buyer (who feels the problem and who signs off), and fit signals, both good signs and warning signs. Add where these clients look for help, so the profile turns into a plan.',
        },
        {
          question: 'What makes a good customer profile?',
          answer:
            'It excludes most of the market, it is led by the problem rather than the sector, it is specific enough to build a list of real companies from, and everyone in the firm describes the ideal client the same way. If your profile would fit half the companies in India, it is a description of the market, not a choice.',
        },
        {
          question: 'What are the four customer profiles?',
          answer:
            'The phrase usually refers to four buyer personality types often taught in sales training, such as driver, analytical, amiable and expressive. They describe how a person likes to be sold to, which is useful in a meeting, but they are not an ideal customer profile. An ICP decides which companies you should meet in the first place.',
        },
        {
          question: 'What is the rule of 7 in B2B?',
          answer:
            'A marketing rule of thumb that a buyer needs to come across you around seven times before acting. In B2B services it is often more. The touches only add up if they land on the same people, which is why a narrow ideal customer profile makes the rest of your marketing work harder for the same effort.',
        },
      ],
    },
  },
];

// ============================================================================
// Lookup helpers — used by templates, sitemap, breadcrumbs, internal links,
// and the link-audit script.
// ============================================================================

export function getPageBySlug(slug: string): Page | undefined {
  return SEO_PAGES.find((p) => p.slug === slug);
}

export function getLivePages(): Page[] {
  return SEO_PAGES.filter((p) => p.status === 'live');
}

/** Resolved sibling pages (from the `siblings` slug list). */
export function getSiblings(slug: string): Page[] {
  const page = getPageBySlug(slug);
  if (!page?.siblings) return [];
  return page.siblings
    .map((s) => getPageBySlug(s))
    .filter((p): p is Page => Boolean(p));
}

/** The parent → … → page chain, root first, for breadcrumbs. */
export function getAncestors(slug: string): Page[] {
  const chain: Page[] = [];
  let current = getPageBySlug(slug);
  const seen = new Set<string>();
  while (current?.parent && !seen.has(current.parent)) {
    seen.add(current.parent);
    const parent = getPageBySlug(current.parent);
    if (!parent) break;
    chain.unshift(parent);
    current = parent;
  }
  return chain;
}
