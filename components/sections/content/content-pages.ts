/**
 * SEO content pages — SEO/GEO roadmap Phase 2. Copy for the three service pages
 * (/services/[slug]) plus the index every content page uses for its "related"
 * links, llms.txt and the sitemap check.
 *
 * WHY THESE PAGES EXIST: the homepage ranks for one topic ("design
 * subscription"). A founder searching "pitch deck design for startups" never
 * lands on it, because pitch decks are one pill on that page. Each page here
 * makes one service the main subject of one URL, so search engines and AI
 * answers have something to match and quote.
 *
 * FACTS ONLY FROM THE SITE. Every claim below is already made elsewhere on the
 * site — plan-compare-data.ts (what's included, ownership, what we don't do),
 * pricing-data.ts, faq-data.ts (turnaround, process), pills-data.ts (services).
 * Don't add a deliverable, format, timeline or result here that the rest of the
 * site doesn't stand behind; if the offer changes, change it in both places.
 * Prices come from PRICES so they can't drift from the pricing cards.
 *
 * Voice: lowercase headings like the legal documents that share this shell;
 * body copy in sentence case, because these are read as documents (and quoted
 * by AI answers) rather than scanned as display text.
 */

import { PRICES, formatPrice } from "@/lib/site";

const MONTHLY = formatPrice(PRICES.subscriptionMonthly);
const SPRINT = formatPrice(PRICES.sprintFrom);

/** A paragraph, or a bulleted list. */
export type ContentBlock = string | { readonly list: readonly string[] };

export type ContentSection = {
  readonly heading: string;
  readonly body: readonly ContentBlock[];
};

export type ContentFaq = { readonly question: string; readonly answer: string };

export type ServicePage = {
  readonly slug: string;
  /** The h1, and the leaf of the <title>. */
  readonly title: string;
  /** Short name for the footer's link row. */
  readonly shortLabel: string;
  /** ≤ 155 characters — the meta/OG description. */
  readonly description: string;
  /** One quotable sentence under the h1: what, for whom, how, what it costs. */
  readonly summary: string;
  /** schema.org serviceType. */
  readonly serviceType: string;
  readonly sections: readonly ContentSection[];
  /** Rendered on the page AND emitted as FAQPage — they must stay identical. */
  readonly faqs: readonly ContentFaq[];
};

/** The process paragraph every service shares (faq-data.ts, timeline-data.ts). */
const HOW_IT_WORKS =
  "Subscribe and your request board is live in about an hour. Brief us in text, a doc or a Loom, and we start on the top of your queue the same day. We work one request at a time, and most come back in a few business days; bigger pieces of work get a clear timeline up front. You get unlimited revisions, from the same senior team every time.";

export const SERVICE_PAGES: readonly ServicePage[] = [
  {
    slug: "saas-landing-page-design",
    shortLabel: "landing page design",
    title: "saas landing page design and development",
    description: `landing pages for saas startups, designed and hand-coded in next.js by one senior team. part of the ascnd subscription: ${MONTHLY}/mo, pause anytime.`,
    summary: `ascnd designs and builds landing pages for SaaS startups: designed by a senior team and shipped as real, hand-coded Next.js, on a ${MONTHLY}/month subscription you can pause anytime.`,
    serviceType: "Landing page design and front-end development",
    sections: [
      {
        heading: "what you get",
        body: [
          {
            list: [
              "The page designed in Figma, with the source files handed over.",
              "A responsive build in hand-coded Next.js, with GSAP motion and interactions where they help. Framer or Webflow instead, when that fits your team better.",
              "Basic CMS wiring, so your team can change the copy without a developer.",
              "Deployment to Vercel, and the repository handed over. Every design file and every line of code is yours.",
              "Unlimited revisions until it's right.",
            ],
          },
        ],
      },
      {
        heading: "how it works",
        body: [
          HOW_IT_WORKS,
          "Because the queue is unlimited, the landing page doesn't have to be the end of it. The next request on your board, whether that's a pricing page, a new section or a product screen, starts the moment this one ships.",
        ],
      },
      {
        heading: "why real code matters",
        body: [
          "A lot of design services stop at Figma files and leave the build to someone else. That handoff is where landing pages lose their polish: spacing drifts, motion gets dropped, and the page you approved isn't quite the page that ships.",
          "The same team designs and builds yours, so what you approved is what goes live.",
        ],
      },
      {
        heading: "what it costs",
        body: [
          `Landing pages are part of the subscription at ${MONTHLY} a month, alongside everything else on your board: brand, product UI, pitch decks. There's no per-page fee and no hourly billing. Pause when your queue is empty and the unused days are kept for when you're back.`,
          `If you need a whole launch site shipped in a fixed window instead, a fixed sprint starts at ${SPRINT}.`,
        ],
      },
      {
        heading: "what isn't included",
        body: [
          "We design around your words rather than writing long-form copy, and we don't run SEO campaigns or paid ads. Technical SEO hygiene is built into every build; campaigns aren't.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you redesign the landing page we already have?",
        answer:
          "Yes. Send us the live page and what isn't working, and we'll redesign and rebuild it as a request on your board.",
      },
      {
        question: "Do you build in Framer or Webflow?",
        answer:
          "Yes, when it fits. We hand-code in Next.js by default, but if your team wants to edit the site in Framer or Webflow, we build it there.",
      },
      {
        question: "How long does a landing page take?",
        answer:
          "Most requests come back in a few business days. A full landing page with a build gets a clear timeline up front, so you know when it ships before we start.",
      },
      {
        question: "Who owns the design and the code?",
        answer:
          "You do. Every design file, the source Figma files and the repository are handed over to you.",
      },
    ],
  },
  {
    slug: "brand-identity-design",
    shortLabel: "brand identity design",
    title: "brand identity design for startups",
    description: `brand identity for startups: logo, type, color and guidelines, carried into your site and product by one senior team. ${MONTHLY}/mo, pause anytime.`,
    summary: `ascnd designs brand identities for startups, from logo, type and color to guidelines, and carries them straight into your website and product, on a ${MONTHLY}/month subscription you can pause anytime.`,
    serviceType: "Brand identity design",
    sections: [
      {
        heading: "what you get",
        body: [
          {
            list: [
              "A logo and the marks around it.",
              "Typography selection and a color palette.",
              "Brand guidelines your team and anyone you work with can follow.",
              "The brand applied where people actually see it: your website, product UI, pitch deck, social and email.",
              "The source Figma files, handed over. Every design file is yours.",
            ],
          },
        ],
      },
      {
        heading: "how it works",
        body: [
          HOW_IT_WORKS,
          "A full identity is bigger than a single screen, so it gets its timeline agreed before we start. You review every round and revise until it's right.",
        ],
      },
      {
        heading: "a brand that gets used",
        body: [
          "An identity only pays off once it shows up everywhere. Because the same team also designs and builds your website, product UI and pitch deck, the brand doesn't stop at a guidelines file. It's applied to the things your customers actually see, by the people who made it.",
        ],
      },
      {
        heading: "what it costs",
        body: [
          `Brand work is part of the subscription at ${MONTHLY} a month, with no per-deliverable fees and no hourly billing. Pause between projects and the unused days are kept for when you're back.`,
          `For a rebrand you want shipped in one go, with a fixed scope and a set window, a fixed sprint starts at ${SPRINT}.`,
        ],
      },
      {
        heading: "what isn't included",
        body: [
          "We design digital. Print, packaging and merch aren't part of the service.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I get the source files?",
        answer:
          "Yes. Every design file is yours, including the source Figma files.",
      },
      {
        question: "Should a rebrand be a subscription or a fixed sprint?",
        answer:
          "A fixed sprint if you want the whole rebrand shipped in a set window with a fixed scope. The subscription if you'd rather roll it out request by request, alongside your site and product work.",
      },
      {
        question: "Do you design print or packaging?",
        answer:
          "No. We design digital: brand, web, product and pitch decks. Print, packaging and merch aren't part of the service.",
      },
    ],
  },
  {
    slug: "pitch-deck-design",
    shortLabel: "pitch deck design",
    title: "pitch deck design for startups",
    description: `investor pitch deck design for startup founders, by the senior team behind your brand and site. part of the ascnd subscription: ${MONTHLY}/mo.`,
    summary: `ascnd designs investor pitch decks for startup founders, on a ${MONTHLY}/month subscription that also covers your brand, website and product design, and that you can pause anytime.`,
    serviceType: "Pitch deck design",
    sections: [
      {
        heading: "what you get",
        body: [
          {
            list: [
              "Your deck designed slide by slide, around your story and your numbers.",
              "Charts and diagrams that make the numbers easy to read at a glance.",
              "A deck that matches your brand. If the brand needs work too, that's on the same board.",
              "Delivered as digital files, with the source Figma file handed over.",
              "Unlimited revisions until it's right.",
            ],
          },
        ],
      },
      {
        heading: "how it works",
        body: [
          HOW_IT_WORKS,
          "Send the deck you have now, a doc with the narrative, or a Loom walking through the story. Tell us your raise date when you brief it, and the timeline is agreed before we start.",
        ],
      },
      {
        heading: "your story, our design",
        body: [
          "We design around your words. You bring the story, the numbers and the ask; we make every slide clear, consistent and on-brand. We don't write long-form content, so the narrative stays yours.",
        ],
      },
      {
        heading: "what it costs",
        body: [
          `Pitch decks are part of the subscription at ${MONTHLY} a month, alongside brand, web and product work, with no per-slide fees and no hourly billing. A deck can also be scoped into a fixed sprint, from ${SPRINT}, alongside a launch or rebrand.`,
        ],
      },
      {
        heading: "what isn't included",
        body: [
          "We design decks as digital files. Printed decks and other print work aren't part of the service.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you redesign the deck we already have?",
        answer:
          "Yes. Send it over as it is. We keep your story and rebuild the design around it.",
      },
      {
        question: "Do you write the pitch?",
        answer:
          "No. We design around your words: you bring the story, the numbers and the ask, and we make it clear and on-brand.",
      },
      {
        question: "What do I get at the end?",
        answer:
          "The deck as digital files, plus the source Figma file. Everything we design is yours.",
      },
    ],
  },
];

export const COMPARE_PATH = "/compare/design-subscription-vs-agency-vs-freelancer";

/**
 * /compare/design-subscription-vs-agency-vs-freelancer — the long version of
 * the homepage comparison table, aimed at people who haven't found ascnd yet
 * and are searching "design subscription vs agency" or "hire a designer or…".
 *
 * Fair by design: each option gets its real strengths and the situation where
 * it's the better call, ascnd included. That's what makes the page worth citing.
 * No figures for the other options (salaries, agency rates): they vary too much
 * to state honestly without a source, and a wrong number is what gets quoted.
 */
export const COMPARE_PAGE = {
  title: "design subscription vs agency vs freelancer vs in-house hire",
  /** Shorter leaf for the <title>; the h1 above carries the full phrase. */
  metaTitle: "design subscription vs agency vs freelancer vs hiring",
  description:
    "an honest comparison of a design subscription, an agency, a freelancer and an in-house hire: speed, quality, cost, code, and when each is the right call.",
  summary:
    "Four ways for a startup to get design and front-end work done, compared on speed, quality, cost and whether you end up with real code, including when ascnd isn't the right choice.",
  /** ISO dates for the Article JSON-LD. Bump `modified` when the copy changes. */
  published: "2026-12-06",
  modified: "2026-12-06",
  /** Before the table. */
  lead: [
    {
      heading: "the short answer",
      body: [
        "Hire in-house when design is a full-time, every-day need and you've raised for headcount. Use an agency for a large campaign that needs many people working in parallel. Use a freelancer for one small, well-defined task. Use a design subscription like ascnd when you need senior design and front-end work continuously, at a fixed monthly cost, without hiring.",
      ],
    },
  ] satisfies readonly ContentSection[],
  /** After the table: one section per option, then cost. */
  sections: [
    {
      heading: "hiring in-house",
      body: [
        "A full-time designer knows your product better than anyone outside the company can, and is in every meeting. The cost is time and commitment: recruiting takes months before anyone starts, and the salary and benefits are paid whether or not there's design work that month.",
        "One hire also rarely covers everything a startup needs at a senior level: brand, product UI and production front-end code are usually different people.",
        "The right call when design is core to the product every day and there's enough work to keep a person, or a team, fully busy.",
      ],
    },
    {
      heading: "an agency",
      body: [
        "An agency can put many people with different skills on a project at once, and manages the project for you. Agencies typically take weeks to scope and start, and price work per project, so anything outside the agreed scope becomes a change request and the cost creeps. The senior people who pitch the work aren't always the people who do it.",
        "The right call for a large, one-off launch or campaign that needs many disciplines in parallel, or for work like print, packaging and ad campaigns.",
      ],
    },
    {
      heading: "a freelancer",
      body: [
        "A good freelancer can start quickly, stays flexible, and is often the cheapest way to get one small thing done. Quality varies a lot from person to person, hourly billing drifts upward as revisions add up, and you depend on one person's skills and availability. Some freelancers ship code; many hand over design files only.",
        "The right call for a single, well-defined task with a clear brief.",
      ],
    },
    {
      heading: "a \u201cmatch-me\u201d design subscription",
      body: [
        "Many design subscriptions charge a flat monthly fee and match you with whichever designer in their pool is free. The price is predictable and you can usually pause, but quality depends on who you get, you re-explain your brand when the designer changes, and the work usually stops at design files, with the build left to someone else.",
      ],
    },
    {
      heading: "a design subscription with ascnd",
      body: [
        `ascnd is a design and front-end subscription at ${MONTHLY} a month. The same senior team, the two founders, works on every request. You add as many requests as you like; we work one at a time, and most come back in a few business days. Revisions are unlimited, and you can pause anytime with your unused days kept. Every design can ship as hand-coded Next.js, so you get the build, not just the files.`,
        "Where it isn't the right fit: we work one request at a time, so a team that needs several design streams running in parallel is better served by an agency or an in-house team. We don't do print, packaging, merch, paid ads or long-form copywriting. And if you only need one small thing a year, a freelancer will cost less.",
      ],
    },
    {
      heading: "what each one costs",
      body: [
        {
          list: [
            `ascnd: ${MONTHLY} a month, flat, paused whenever your queue is empty. A fixed sprint for a defined launch or rebrand starts at ${SPRINT}.`,
            "In-house: a salary plus benefits, recruiting and equipment, paid every month whether or not there's work.",
            "Agency: priced per project. Changes outside the agreed scope cost extra.",
            "Freelancer: hourly or per project. Hours drift as revisions add up.",
          ],
        },
      ],
    },
  ] satisfies readonly ContentSection[],
  faqs: [
    {
      question: "Is a design subscription cheaper than hiring a designer?",
      answer: `It depends on how much work you have. A subscription is a fixed ${MONTHLY} a month with no recruiting, benefits or notice period, and you can pause it when there's no work. A full-time hire costs a salary and benefits every month regardless, and one hire rarely covers brand, product UI and front-end code.`,
    },
    {
      question: "What's the difference between a design subscription and an agency?",
      answer:
        "An agency scopes and prices each project, and changes outside the scope cost extra. A subscription is a flat monthly fee for an ongoing queue of requests, worked one at a time, with unlimited revisions and no change requests.",
    },
    {
      question: "When shouldn't I use a design subscription?",
      answer:
        "When you need several workstreams running at once, or print, packaging or ads managed. A subscription works one request at a time, so if parallel volume matters more than speed per request, an agency or an in-house team fits better.",
    },
  ] satisfies readonly ContentFaq[],
};

/**
 * Every content page, for the "related" links at the foot of each one, the
 * footer's link row (so every route links to them) and the page list in
 * llms.txt. Add new content pages here AND to SITE_ROUTES in
 * lib/site.ts (the sitemap).
 */
export const CONTENT_PAGES: readonly {
  path: string;
  /** Full name: the "related" links and llms.txt. */
  label: string;
  /** Short name: the footer's link row (components/sections/footer). */
  shortLabel: string;
}[] = [
  ...SERVICE_PAGES.map(({ slug, title, shortLabel }) => ({
    path: `/services/${slug}`,
    label: title,
    shortLabel,
  })),
  {
    path: COMPARE_PATH,
    label: COMPARE_PAGE.title,
    shortLabel: "subscription vs agency vs freelancer",
  },
];
