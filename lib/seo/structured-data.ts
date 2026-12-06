/**
 * JSON-LD (schema.org) builders — SEO roadmap Phase 1.
 *
 * Structured data is how search engines and AI answer engines read the facts
 * about ascnd without guessing from layout: who runs it, what it sells, what it
 * costs, and which profiles elsewhere are the same entity. Every value here is
 * derived from the same constants the visible page renders (lib/site.ts,
 * lib/legal.ts, faq-data.ts), so the markup can't drift from the page.
 *
 * Nodes reference each other by `@id` (stable fragment URLs on the origin), so
 * the Organization is described once and the per-page Service/FAQ nodes point
 * back at it:
 *   • root layout  → siteGraph(): Organization + WebSite, on every route
 *   • homepage     → serviceNode() + faqPage(FAQS, "/")
 *   • /pricing     → serviceNode() + faqPage(PRICING_FAQS, "/pricing")
 *   • /services/*  → servicePageNode() + faqPage(page faqs, path)
 *   • /compare/*   → articleNode() + faqPage(page faqs, path)
 *
 * Validate after any change: https://search.google.com/test/rich-results and
 * https://validator.schema.org/ (paste the page URL or the rendered HTML).
 *
 * Server-safe: pure data, no browser APIs.
 */

import { LEGAL_DETAILS } from "@/lib/legal";
import {
  FOUNDERS,
  ORG_PROFILES,
  PRICES,
  SITE_META_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";

/** A schema.org node. Loose on purpose — schema-dts would be a dependency for
 *  type-checking a handful of literals. */
export type JsonLdNode = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SERVICE_ID = `${SITE_URL}/#service`;

/** The organization and the website — rendered on every route by the root
 *  layout. */
export function siteGraph(): JsonLdNode[] {
  return [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      // The square mark (app/apple-icon.png, 180×180). Google wants a raster
      // logo ≥ 112×112; swap in a larger PNG export when one exists.
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/apple-icon.png`,
        width: 180,
        height: 180,
      },
      slogan: SITE_TAGLINE,
      description: SITE_META_DESCRIPTION,
      email: LEGAL_DETAILS.contactEmail,
      foundingDate: "2026",
      founder: FOUNDERS.map(({ name, role }) => ({
        "@type": "Person",
        name,
        jobTitle: role,
      })),
      areaServed: "Worldwide",
      knowsAbout: [
        "brand identity design",
        "website design",
        "product design",
        "UI/UX design",
        "front-end development",
        "Next.js",
        "pitch deck design",
      ],
      ...(ORG_PROFILES.length > 0 && { sameAs: [...ORG_PROFILES] }),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SITE_META_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ];
}

/** The monthly subscription as an Offer — shared by the site-wide Service and
 *  the per-service pages (every service is delivered through it). */
function subscriptionOffer(): JsonLdNode {
  return {
    "@type": "Offer",
    name: "subscription",
    description:
      "your ongoing design and front-end team. unlimited requests and revisions, one request at a time, pause or cancel anytime.",
    url: `${SITE_URL}/pricing`,
    price: PRICES.subscriptionMonthly,
    priceCurrency: PRICES.currency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: PRICES.subscriptionMonthly,
      priceCurrency: PRICES.currency,
      unitCode: "MON",
      unitText: "month",
    },
  };
}

/** The service and its two plans as Offers. Prices come from PRICES — the same
 *  numbers the pricing cards render. */
export function serviceNode(): JsonLdNode {
  return {
    "@type": "Service",
    "@id": SERVICE_ID,
    name: `${SITE_NAME} design & front-end subscription`,
    serviceType: "Design and front-end development subscription",
    description: SITE_META_DESCRIPTION,
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
    url: `${SITE_URL}/pricing`,
    offers: [
      subscriptionOffer(),
      {
        "@type": "Offer",
        name: "fixed sprint",
        description:
          "a defined scope shipped in a set window, for launches and rebrands. design and build included.",
        url: `${SITE_URL}/pricing`,
        priceCurrency: PRICES.currency,
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: PRICES.sprintFrom,
          priceCurrency: PRICES.currency,
        },
      },
    ],
  };
}

/**
 * FAQPage for the question set a route actually renders. Must mirror the
 * visible FAQ exactly: Google treats FAQ markup that isn't on the page as
 * spammy structured data. (Google no longer shows FAQ rich results for most
 * sites, but Bing and AI answer engines still read the Q&A pairs.)
 */
export function faqPage(
  faqs: readonly { question: string; answer: string }[],
  path: string,
): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path === "/" ? "/" : path}#faq`,
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/**
 * One service page (/services/[slug]): a Service of its own, offered by the
 * Organization through the subscription. `isRelatedTo` ties it back to the
 * site-wide subscription Service so the two read as one offering.
 */
export function servicePageNode({
  path,
  name,
  serviceType,
  description,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
}): JsonLdNode {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
    isRelatedTo: { "@id": SERVICE_ID },
    offers: subscriptionOffer(),
  };
}

/**
 * An editorial page (/compare/*) as an Article written and published by the
 * Organization. Dates are ISO days; bump `dateModified` when the copy changes.
 */
export function articleNode({
  path,
  headline,
  description,
  datePublished,
  dateModified,
}: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
}): JsonLdNode {
  return {
    "@type": "Article",
    "@id": `${SITE_URL}${path}#article`,
    headline,
    description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    inLanguage: "en",
    datePublished,
    dateModified,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}
