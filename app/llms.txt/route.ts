import { CONTENT_PAGES } from "@/components/sections/content/content-pages";
import { FAQS, PRICING_FAQS } from "@/components/sections/faq/faq-data";
import {
  FIXED_SPRINT,
  SUBSCRIPTION,
} from "@/components/sections/pricing/pricing-data";
import { LEGAL_DETAILS } from "@/lib/legal";
import {
  FOUNDERS,
  ORG_PROFILES,
  PRICES,
  SITE_META_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  formatPrice,
} from "@/lib/site";

/**
 * /llms.txt — a plain-markdown summary of ascnd for AI assistants and answer
 * engines (the llmstxt.org convention: H1 name, blockquote summary, then
 * sections of facts and links). SEO/GEO roadmap Phase 1.
 *
 * Honest expectation: it's cheap and harmless, but no major AI engine has
 * confirmed it reads these files. The work that moves AI answers is the
 * on-page facts, the JSON-LD (lib/seo/structured-data.ts) and mentions on
 * other sites.
 *
 * Generated from the same constants the pages render — prices, plan features,
 * FAQ answers — so it can't drift from the site. Built once at deploy time
 * (`force-static`); it reads nothing per-request.
 */
export const dynamic = "force-static";

const bullets = (items: readonly string[]) =>
  items.map((item) => `- ${item}`).join("\n");

/** Both FAQ sets, de-duplicated by question (they share "what don't you do?"). */
function faqSection(): string {
  const seen = new Set<string>();
  return [...FAQS, ...PRICING_FAQS]
    .filter(({ question }) => !seen.has(question) && seen.add(question))
    .map(({ question, answer }) => `### ${question}\n\n${answer}`)
    .join("\n\n");
}

function body(): string {
  const monthly = formatPrice(PRICES.subscriptionMonthly);
  const sprint = formatPrice(PRICES.sprintFrom);

  return `# ${SITE_NAME}

> ${SITE_META_DESCRIPTION}

${SITE_NAME} — "${SITE_TAGLINE}". A productized design and front-end engineering studio for startup founders who need a senior team but aren't ready to hire one. Every design can ship as real, hand-coded front-end (Next.js + GSAP), not just Figma files. Remote, working with founders worldwide.

## Plans

### ${SUBSCRIPTION.title}: ${monthly}/month

${SUBSCRIPTION.description}

${bullets(SUBSCRIPTION.features)}

### ${FIXED_SPRINT.title}: from ${sprint}

${FIXED_SPRINT.description}

${bullets(FIXED_SPRINT.features)}

## How it works

1. subscribe: pick a plan and get your own request board in about an hour.
2. request: add as many requests as you like (text, a doc or a Loom). we work one at a time.
3. receive: work comes back in a few business days on average. revise until it's right.

## What we do

brand identity, websites and landing pages, product and app UI, pitch decks (digital), front-end development (Next.js), Webflow and Framer sites, maintenance and support. Not offered: print, packaging, merch, or throwaway spec work.

## Team

${bullets(FOUNDERS.map(({ name, role }) => `${name}, ${role}`))}

## Pages

- [Home](${SITE_URL}/): what ${SITE_NAME} is, how it works, work samples, comparison with hiring, agencies and freelancers, FAQ
- [Pricing](${SITE_URL}/pricing): both plans in detail, plan comparison, the first month timeline, booking, pricing FAQ
${CONTENT_PAGES.map(({ path, label }) => `- [${label}](${SITE_URL}${path})`).join("\n")}
- [Terms](${SITE_URL}/terms), [Privacy](${SITE_URL}/privacy), [Refunds](${SITE_URL}/refunds)

## Contact

- Email: ${LEGAL_DETAILS.contactEmail}
- Book an intro call: ${SITE_URL}/pricing#book
${ORG_PROFILES.map((url) => `- ${url}`).join("\n")}

## FAQ

${faqSection()}
`;
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
