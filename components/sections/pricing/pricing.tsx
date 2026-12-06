import type { CSSProperties, ReactNode } from "react";
import AnchorLink from "@/components/ui/anchor-link";
import BookCallButton from "@/components/ui/book-call-button";
import BookCallLink from "@/components/ui/book-call-link";
import Button, { type ButtonVariant } from "@/components/ui/button";
import PricingReveal from "./pricing-reveal";
import { CheckMark, ConnectorArrow } from "./pricing-icons";
import { FIXED_SPRINT, SUBSCRIPTION, type Plan } from "./pricing-data";
import { PRICES, formatPrice } from "@/lib/site";

/** Label for the under-CTA link. Both cards share it — one destination, one
 *  promise, so it reads as the same offer wherever you are in the section. */
const DETAILS_CTA = "see exactly what you're paying for";

/**
 * "simple pricing, pause anytime" — the two-tier pricing section (Figma node
 * 469:680). Two frosted-glass plan cards over the shared sky: an anchored
 * `subscription` card (left, with a "most founders start here" badge) and an
 * offset `fixed sprint` card (right, lower), joined by a dashed connector arrow
 * that traces from the badge down into the sprint card.
 *
 * Like the comparison section it sits TRANSPARENT over the global fixed
 * <Background/> (fill → grain → clouds) — the Figma mock's own #62abff fill +
 * grain are intentionally not reproduced here. Layout mirrors comparison's
 * house convention: one centre-anchored block at the Figma frame's px metrics,
 * children pinned by explicit offsets so the badge overlap, card stagger and
 * arrow all land where the design places them.
 *
 * Glass recipe (rounded-[20px] · border-white/30 · from-black/10→to-black/5 ·
 * white inset veil) is the site standard (card-shell.tsx / comparison.tsx).
 * Frost-swept 2026-07-18: the cards' backdrop-blur (2.9px / the heavier 9.6px)
 * re-rastered ~340k px² each per scrolled frame over a sky-only backdrop
 * (docs/backdrop-filter-sweep.md). CTAs reuse the shared <Button> (solid =
 * white gradient + rainbow hover aura; clear = liquid glass).
 *
 * BOTH plan CTAs book an intro call (nobody subscribes at $5,995/mo without
 * talking first; a Stripe Payment Link joins later as a secondary route). THIS
 * SECTION RENDERS ON BOTH ROUTES, so those CTAs can't hard-code one behaviour —
 * hence `bookingHref`:
 *   • omitted (the homepage) — the CTA opens the Cal.com booking MODAL, because
 *     the homepage has no calendar of its own to send anyone to.
 *   • "#book" (/pricing) — it glides to that page's inline calendar
 *     (book-a-call.tsx). A modal over a page already showing the full calendar
 *     is just a second copy of the same booker.
 * It's an explicit prop from the composing route rather than a usePathname()
 * check so this stays a Server Component with no client boundary of its own.
 *
 * `detailsHref` is the same idea for the small under-CTA link in each card:
 *   • "/pricing" (the homepage) — a quiet "see exactly what you're paying for"
 *     under both plan buttons, sending anyone who wants the full breakdown
 *     (costs, plan comparison, first-month timeline) to that route.
 *   • omitted (/pricing) — no link at all, since you're already standing on the
 *     page it would point to.
 */
export default function Pricing({
  bookingHref,
  detailsHref,
  headingLevel = "h2",
}: {
  bookingHref?: string;
  detailsHref?: string;
  /** "h1" where this section IS the page's hero (/pricing); the homepage keeps
   *  the default h2 under the hero's h1. Styling is class-based, so the tag
   *  change is invisible. */
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  return (
    <section
      // NAVIGATION target for every "see plans" / "choose a plan" CTA (pills,
      // final-cta). This section renders on BOTH routes, so #plans resolves
      // same-page on the homepage and on /pricing alike — no cross-route hop.
      // data-pricing stays the styling/query hook; ids are for anchors.
      id="plans"
      data-pricing
      // Desktop content-driven (no min-h-dvh) with the shared rhythm token
      // `py-section` (--gap-section in globals.css — see comparison.tsx), so
      // the sky above and below matches every other boundary on the page.
      // Mobile keeps its full-height layout; the token drops to 12dvh there.
      className="relative flex max-md:min-h-[calc(var(--svh-lock)*100)] w-full items-center justify-center overflow-hidden py-section"
    >
      <div className="flex w-[1146px] shrink-0 flex-col items-center gap-[20px] max-lap:w-full max-md:px-6">
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="flex w-[628px] flex-col items-center gap-[25px] text-center text-white max-md:w-full">
          <Heading
            data-pricing-head
            className="text-display font-light leading-[1.1] tracking-[-0.03em]"
          >
            <span>simple pricing, </span>
            <span className="font-instrument">pause</span>
            <span> anytime</span>
          </Heading>
          <p
            data-pricing-sub
            className="text-body leading-normal tracking-[0.02em]"
          >
            two ways to work with us. same senior team either way.
          </p>
        </div>

        {/* ── Cards ──────────────────────────────────────────────────────── */}
        {/* Both cards are absolutely positioned, so this box carries their
            height itself: it has to clear the LOWER (sprint) card — its 169.54px
            offset plus its own content-driven height, which 772.535px does with
            ~1px to spare. The under-CTA link adds 28.8px to a card (12px gap +
            a 16.8px line), so the box grows by the same amount when it's shown;
            without that the sprint card's bottom edge runs 28px past the box and
            into the footer line sitting 20px below it. Mobile stacks (h-auto),
            so neither number applies there. */}
        <div
          // ≥1100px the 1146px canvas scales to fit (globals.css "Design-frame
          // fit"); below 1100px (`lap`) the cards stack at their real 555px
          // width (phones: full width, max-md:w-full on the card).
          data-fit="top"
          style={{ "--fit-w": "1146px", "--fit-h": detailsHref ? "801.35px" : "772.535px" } as CSSProperties}
          className={`relative w-full max-lap:h-auto max-lap:flex max-lap:flex-col max-lap:items-center ${
            detailsHref ? "h-[801.35px]" : "h-[772.535px]"
          }`}
        >
          {/* Subscription — anchored plan (node 469:783) */}
          <PlanCard
            data-pricing-card
            plan={SUBSCRIPTION}
            cta="start with an intro call"
            ctaVariant="solid"
            ctaHref={bookingHref}
            detailsHref={detailsHref}
            className="left-0 top-[79px] max-lap:mb-[40px]"
            price={
              <p className="min-w-full">
                <span className="text-[61px] leading-[normal] tracking-[-3.05px] max-md:text-[52px]">
                  {formatPrice(PRICES.subscriptionMonthly)}
                </span>
                <span className="text-[20px] leading-[normal]"> /mo</span>
              </p>
            }
            priceNote="no contracts. billed monthly, pause whenever."
            priceNoteClassName="w-[264px]"
          />

          {/* "most founders start here" badge — overlaps the card's top edge
              (node 469:820). White gradient pill with the CTA's inset shadow. */}
          <div
            data-pricing-badge
            className="absolute left-[179.5px] top-[66px] flex items-center justify-center rounded-[32px] bg-gradient-to-b from-white to-[#efefef] px-[20px] py-[5px] shadow-[inset_0px_-2px_1px_0px_#f2f2f2,inset_0px_-2px_2px_0px_rgba(0,0,0,0.5)] max-lap:relative max-lap:order-first max-lap:left-auto max-lap:top-auto max-lap:z-10 max-lap:-mb-[13px]"
          >
            <span className="whitespace-nowrap text-[14px] font-light text-[#263138]">
              most founders start here
            </span>
          </div>

          {/* Fixed sprint — offset plan (node 469:822), heavier frost */}
          <PlanCard
            data-pricing-card
            plan={FIXED_SPRINT}
            cta="scope a sprint"
            ctaVariant="clear"
            // This plan is priced "from", so the scope is set on the call:
            // either the booking modal (homepage) or this page's own inline
            // calendar (/pricing) — see `bookingHref` in the header comment.
            ctaHref={bookingHref}
            detailsHref={detailsHref}
            className="left-[591px] top-[169.54px]"
            columnPadY="py-[48px]"
            price={
              <p className="text-center">
                <span className="text-[20px] leading-[normal]">from </span>
                <span className="text-[61px] leading-[normal] tracking-[-3.05px] max-md:text-[52px]">
                  {formatPrice(PRICES.sprintFrom)}
                </span>
              </p>
            }
            priceNote="scoped together on the call, quoted before we start."
            priceNoteClassName="w-[307px]"
          />

          {/* Dashed connector — traces from the badge down into the sprint card
              (node 469:855). Decorative; the gradient fades it in from the left. */}
          <ConnectorArrow
            data-pricing-arrow
            className="pointer-events-none absolute left-[539px] top-0 h-[156px] w-[329.5px] max-lap:hidden"
          />
        </div>

        {/* ── Footer ─────────────────────────────────────────────────────── */}
        <p
          data-pricing-foot
          className="w-full text-center text-body-lg leading-normal text-white"
        >
          <span className="font-light">
            every plan comes with the same people and the same standard. the only
            variable is how you want to{" "}
          </span>
          <span className="font-instrument">fly.</span>
        </p>

        {/* Custom-scope catch-all — for work that fits neither plan (node
            546:655). 615px, centred, with "book a call" as the underlined link.
            It goes through <BookCallLink>, exactly like the nav/footer entry it
            mirrors: glides to this page's calendar on /pricing, opens the modal
            on the homepage. It used to be a bare href="#book", so on the
            homepage — where no #book exists — it silently did nothing.
            A LINK, so it decides by route internally rather than through the
            `bookingHref` prop above: that prop exists to keep the plan cards'
            <Button> server-rendered, and this one has an href to fall back on. */}
        <p
          data-pricing-foot
          className="w-[615px] max-w-full text-center text-body-lg font-light leading-[normal] text-white"
        >
          got something that doesn&apos;t fit either of these? tell us what
          you&apos;re building and we&apos;ll scope it to you.{" "}
          <BookCallLink
            href="/pricing#book"
            className="font-medium underline decoration-solid [text-underline-position:from-font] transition-opacity hover:opacity-80"
          >
            book a call
          </BookCallLink>
        </p>
      </div>

      <PricingReveal />
    </section>
  );
}

/**
 * The frosted card + its shared inner column: title → price block → CTA →
 * divider → description + ticked features. Only the price render, CTA and
 * wrapper position/blur vary between the two plans, so those come in as props
 * while the column geometry (408px, centred, gap-30) lives here once.
 *
 * Card height is content-driven: the column's `columnPadY` (+1.5px border)
 * reproduces each Figma frame's breathing room above/below the centred column,
 * replacing the frames' fixed heights. Figma centres each plan's column in a
 * differently-sized card, so the padding differs per plan: subscription's 539px
 * column in a 626px card = 44px (default `py-[42.5px]`, node 458:413); fixed
 * sprint's shorter 504px column in a 603px card = 49.5px (`py-[48px]`, node
 * 458:582), so the shorter card doesn't read as stubby next to the taller one.
 *
 * Text sits at `leading-[normal]` (CSS auto line-height — what Figma renders),
 * NOT Tailwind's `leading-normal` (1.5): the 1.5 factor inflated every text
 * block (61px price 74→91.5, 16px rows 20→24) and threw the vertical rhythm off.
 */
function PlanCard({
  plan,
  price,
  priceNote,
  priceNoteClassName,
  cta,
  ctaVariant,
  ctaHref,
  detailsHref,
  className,
  columnPadY = "py-[42.5px]",
  ...rest
}: {
  plan: Plan;
  price: ReactNode;
  priceNote: string;
  priceNoteClassName?: string;
  cta: string;
  ctaVariant: ButtonVariant;
  /** Every plan CTA books an intro call — there is deliberately no "plain
   *  button" branch, so a CTA can't ship with nothing wired. When set the CTA
   *  LINKS here (/pricing → its own inline calendar); when omitted it opens the
   *  Cal.com modal. */
  ctaHref?: string;
  /** Where the small "see exactly what you're paying for" link under the CTA
   *  goes. Omitted → no link (see `detailsHref` on <Pricing>). */
  detailsHref?: string;
  className?: string;
  /** Column top/bottom padding — differs per plan to match each Figma card. */
  columnPadY?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`absolute w-[555px] overflow-clip rounded-[20px] border-[1.5px] border-solid border-white/30 bg-gradient-to-b from-black/10 to-black/5 shadow-[inset_0_0_0_999px_rgba(255,255,255,0.06)] max-lap:static max-md:w-full ${className ?? ""}`}
      {...rest}
    >
      <div className={`mx-auto flex w-[408px] flex-col items-center gap-[30px] max-md:w-full max-md:gap-[24px] max-md:px-6 max-md:py-[36px] ${columnPadY}`}>
        <h3 className="font-instrument text-[31px] leading-[normal] text-white">
          {plan.title}
        </h3>

        <div className="flex w-[307px] flex-col items-center gap-[10px] text-center text-white max-md:w-full">
          {price}
          <p className={`text-body font-light leading-[normal] max-md:w-full ${priceNoteClassName ?? ""}`}>
            {priceNote}
          </p>
        </div>

        {/* CTA + its optional under-link, in their own tight column: as siblings
            in the outer column they'd take its 30px gap, and the link is meant
            to read as an appendix to the button, not the next block down. */}
        <div className="flex flex-col items-center gap-[12px]">
          {/* Booking CTA → either an anchor to a calendar on this page, or the
              modal. */}
          {ctaHref ? (
            <Button variant={ctaVariant} href={ctaHref}>
              {cta}
            </Button>
          ) : (
            <BookCallButton variant={ctaVariant}>{cta}</BookCallButton>
          )}

          {/* Quiet secondary route to the full breakdown. Same underline
              treatment as the section's "book a call" link, one size down and
              light, so it stays subordinate to the button above it. */}
          {detailsHref && (
            <AnchorLink
              href={detailsHref}
              className="text-[14px] font-light leading-[normal] text-white underline decoration-solid [text-underline-position:from-font] transition-opacity hover:opacity-80"
            >
              {DETAILS_CTA}
            </AnchorLink>
          )}
        </div>

        <div aria-hidden className="h-px w-full bg-white/20" />

        <div className="flex w-[384px] flex-col items-start gap-[20px] max-md:w-full">
          <p className="w-full text-body leading-[normal] text-white">
            {plan.description}
          </p>
          <ul className="flex w-[276px] flex-col items-start gap-[15px] max-md:w-full">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-[7px] max-md:items-start">
                <CheckMark className="size-[20px] shrink-0" />
                <span className="whitespace-nowrap text-body font-light leading-[normal] text-white max-md:whitespace-normal">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
