import type { Metadata } from "next";
import AnchorLink from "@/components/ui/anchor-link";
import ChromeReveal from "@/components/ui/chrome-reveal";
import BookACall from "@/components/sections/book-a-call/book-a-call";
import Costs from "@/components/sections/costs/costs";
import Faq from "@/components/sections/faq/faq";
import { PRICING_FAQS } from "@/components/sections/faq/faq-data";
import Footer from "@/components/sections/footer/footer";
import Navbar from "@/components/ui/navbar";
import PlanCompare from "@/components/sections/plan-compare/plan-compare";
import Pricing from "@/components/sections/pricing/pricing";
import Timeline from "@/components/sections/timeline/timeline";
import Wordmark from "@/components/ui/wordmark";
import JsonLd from "@/components/seo/json-ld";
import { faqPage, serviceNode } from "@/lib/seo/structured-data";
import { PRICES, SITE_NAME, formatPrice } from "@/lib/site";

const PRICING_TITLE = `pricing: design subscription from ${formatPrice(PRICES.subscriptionMonthly)}/mo`;

const PRICING_DESCRIPTION = `two ways to work with us: a design and front-end subscription at ${formatPrice(PRICES.subscriptionMonthly)}/mo, pause anytime, or a fixed sprint from ${formatPrice(PRICES.sprintFrom)} for launches and rebrands.`;

// `title` is just the leaf — the root layout's title.template wraps it into
// "pricing: design subscription from $5,995/mo | ascnd". It leads with the
// search term and the price, like the homepage title (lib/site.ts SITE_TITLE).
// Canonical/OG URLs are relative, resolved against the layout's metadataBase.
// openGraph/twitter replace the layout's objects wholesale (Next merges
// metadata shallowly), so siteName/type are restated here.
export const metadata: Metadata = {
  title: PRICING_TITLE,
  description: PRICING_DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${PRICING_TITLE} | ${SITE_NAME}`,
    description: PRICING_DESCRIPTION,
    url: "/pricing",
  },
  twitter: {
    title: `${PRICING_TITLE} | ${SITE_NAME}`,
    description: PRICING_DESCRIPTION,
  },
};

/**
 * /pricing — the standalone pricing route.
 *
 * Reuses the site's shared chrome and the homepage Pricing section as its hero:
 *   • Sky, grain, volumetric clouds, custom cursor and the sky-mode switcher all
 *     come from the global fixed layers in layout.tsx — this route inherits them
 *     with no extra wiring (like every other page, it renders transparent over
 *     the shared <Background/>).
 *   • <Navbar> — the same floating glass nav (fixed, shared across routes).
 *   • The top-center <Wordmark> — the hero's brand mark, lifted out to the page
 *     top here (there's no hero on this route). NB: no `data-wordmark-slot` — the
 *     WebGL welcome intro only ever docks on the homepage hero.
 *   • <Pricing> — the homepage pricing section verbatim, standing in as this
 *     page's hero. It carries its own <PricingReveal> (a ScrollTrigger `once`
 *     timeline that fires immediately when it's the in-view first section).
 *   • <Footer> — the shared closing footer (with its own <FooterReveal>).
 *
 * <ChromeReveal> plays the wordmark + navbar on-load entrance: the shared layout
 * arms `.reveal-armed` on <html> for EVERY route, and globals.css then hides the
 * armed chrome — on the homepage HeroReveal clears it, so interior pages need
 * this counterpart or the navbar never fades in (see chrome-reveal.tsx).
 *
 * The next sections (below the Pricing hero, above the footer) land here as their
 * Figma frames are provided.
 */
export default function PricingPage() {
  return (
    <>
      {/* Fades the navbar in + slides the wordmark up on load. Renders nothing. */}
      <ChromeReveal />

      <Navbar />

      {/* ascnd wordmark — top-center brand mark over the plain sky, matching the
          hero's placement (glyph top ~40px, ~38px Outfit Medium). Absolute
          to the page top (scrolls away with content). Masked slide-up reveal via
          [data-reveal], driven by ChromeReveal. Links home (cross-route here, so
          AnchorLink hands off to next/link — the shared fixed sky/cloud canvas
          survives the navigation). */}
      <div className="absolute left-1/2 top-[40px] z-10 -translate-x-1/2 text-[38px] max-md:top-[24px]">
        <span className="block overflow-hidden">
          <span className="block" data-reveal>
            <AnchorLink href="/" aria-label="ascnd — home" className="block">
              <Wordmark />
            </AnchorLink>
          </span>
        </span>
      </div>

      {/* Hero — the homepage pricing section, reused. `bookingHref` is the one
          difference: this page carries the calendar itself (<BookACall/>, below),
          so the fixed-sprint CTA glides down to it instead of opening the modal
          the homepage uses. */}
      {/* Skip-link target (layout.tsx). A marker rather than an id on <Pricing>,
          which also renders on the homepage and would duplicate the id. */}
      <div id="main" tabIndex={-1} />
      {/* headingLevel="h1": the section's "simple pricing, pause anytime" is
          this route's page heading (on the homepage it stays an h2 under the
          hero's h1). */}
      <Pricing bookingHref="#book" headingLevel="h1" />

      {/* Supersize statement ("looking cheap costs more.") — same format and
          reveal as the hero tagline, different copy (Figma 792:438). */}
      <Costs />

      {/* Accordion plan comparison ("compare plan details") — Figma 678:2856. */}
      <PlanCompare />

      {/* Timeline ("your first month, plotted") — the winding dotted journey of
          the first month, day 1 → day 23 (Figma 746:4125). */}
      <Timeline />

      {/* Booking ("not sure which fits? talk to us.") — heading + subhead over
          the Cal.com inline embed (Figma 746:4592). */}
      <BookACall />

      {/* FAQ ("questions, answered straight") — the shared glass-pill accordion
          with the pricing-specific question set (Figma 746:4593). */}
      <Faq faqs={PRICING_FAQS} />

      {/* ── Future sections land here (Figma frames pending) ─────────────── */}

      {/* Closing footer — shared across routes. */}
      <Footer />

      {/* Structured data for this route: the two plans as Offers, and the FAQ
          above as an FAQPage (it must mirror the visible questions — Google
          treats mismatched FAQ markup as spam). Site-wide Organization +
          WebSite come from the root layout. */}
      <JsonLd data={[serviceNode(), faqPage(PRICING_FAQS, "/pricing")]} />
    </>
  );
}
