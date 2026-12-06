/**
 * Site-wide constants for anything that needs to name or locate the site:
 * metadata in app/layout.tsx, app/robots.ts, app/sitemap.ts and the OG card.
 *
 * These lived as three separate literals before and drifted — a canonical URL
 * that disagreed with the sitemap's `loc` is the kind of thing nobody notices
 * until a crawler does. One module, imported by all of them.
 *
 * SITE_URL is the ORIGIN ONLY (no trailing slash) — `new URL()` in metadataBase
 * and the sitemap both append their own paths. It reads from
 * NEXT_PUBLIC_SITE_URL when set so preview deployments describe themselves
 * honestly, and falls back to production.
 *
 * Server-safe: pure data, no browser APIs.
 *
 * SEO roadmap: docs/seo-phase-0-setup.md (accounts, profiles) — the values
 * below that search engines read are the titles/descriptions, PRICES,
 * FOUNDERS and ORG_PROFILES.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ascnd.design"
).replace(/\/$/, "");

export const SITE_NAME = "ascnd";

export const SITE_TAGLINE =
  "your design and front-end team without the hiring";

/** The short brand line drawn on the OG card (app/opengraph-image.tsx). Kept
 *  brief because it's laid out as display text there — the search-facing copy
 *  is SITE_META_DESCRIPTION below. */
export const SITE_DESCRIPTION =
  "subscribe and request unlimited brand, web, and product design. delivered in days, shipped as real code.";

/**
 * The two plan prices. One source for the pricing cards, the page descriptions,
 * the JSON-LD Offers and llms.txt — a price that differs between the page and
 * the structured data is exactly what search engines and AI answers end up
 * quoting wrong. Whole US dollars.
 */
export const PRICES = {
  subscriptionMonthly: 5995,
  sprintFrom: 10995,
  currency: "USD",
} as const;

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: PRICES.currency,
  maximumFractionDigits: 0,
});

/** 5995 → "$5,995". Same output on server and client (fixed locale). */
export function formatPrice(amount: number): string {
  return usd.format(amount);
}

/**
 * Search-facing title and description for the homepage (SEO roadmap Phase 1).
 *
 * The title leads with what people actually search for ("design subscription")
 * rather than the brand line — nobody searches for "ascnd" yet. The root
 * layout's title template appends " | ascnd" to every other route's leaf title;
 * the homepage sets the whole string itself.
 *
 * Keep the description ≲ 155 characters so Google doesn't cut it, and keep it
 * in the site's lowercase voice.
 */
export const SITE_TITLE = `design & front-end subscription for startups | ${SITE_NAME}`;

export const SITE_META_DESCRIPTION = `${SITE_NAME} is a design and front-end subscription for startups. unlimited brand, web and product design, shipped as real code. ${formatPrice(PRICES.subscriptionMonthly)}/mo, pause anytime.`;

/** Founders, for the Organization JSON-LD and llms.txt. */
export const FOUNDERS = [
  { name: "Mohed Abbas", role: "co-founder, engineering" },
  { name: "Hamail Khan", role: "co-founder, design" },
] as const;

/**
 * ascnd's own profiles on other sites — the Organization JSON-LD `sameAs`.
 * Search engines and AI models use these to tie the profiles to this site as
 * one entity, so list ONLY accounts that belong to ascnd itself (not a
 * founder's personal profile — that's why Instagram, which currently points at
 * Hamail's own account in lib/nav-links.ts, isn't here).
 *
 * Add each profile from docs/seo-phase-0-setup.md §6 as it goes live
 * (LinkedIn company page, Clutch, DesignRush, Dribbble, Behance, Crunchbase…).
 */
export const ORG_PROFILES: readonly string[] = ["https://x.com/ascnddd"];

/**
 * Every indexable route, in nav order. The sitemap maps over this; adding a
 * route here is the ONLY step needed to get it crawled.
 *
 * The three legal routes sit at the bottom on a low priority and a yearly
 * change frequency: they're indexable (a policy nobody can find is a problem),
 * but they should never outrank the pages that do the selling. /refunds isn't
 * in the footer — it's linked from the cancellation section of /terms — which
 * is exactly why it needs to be here, or nothing would point a crawler at it.
 */
export const SITE_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
  // SEO content pages (components/sections/content/content-pages.ts — keep the
  // two lists in step; the llms.txt page list reads that file).
  {
    path: "/compare/design-subscription-vs-agency-vs-freelancer",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  { path: "/services/saas-landing-page-design", priority: 0.6, changeFrequency: "monthly" },
  { path: "/services/brand-identity-design", priority: 0.6, changeFrequency: "monthly" },
  { path: "/services/pitch-deck-design", priority: 0.6, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/refunds", priority: 0.2, changeFrequency: "yearly" },
] as const;
