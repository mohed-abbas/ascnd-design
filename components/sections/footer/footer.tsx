import Image from "next/image";
import RockArt from "@/components/ui/rock-art";
import AnchorLink from "@/components/ui/anchor-link";
import BookCallLink from "@/components/ui/book-call-link";
import { InstagramSocial, XSocial } from "@/components/ui/icons";
import { CONTENT_PAGES } from "@/components/sections/content/content-pages";
import { NAV_LINKS, SOCIAL_URLS, withHref } from "@/lib/nav-links";
import FooterReveal from "./footer-reveal";
import WordmarkTexture from "./wordmark-texture";
import { WORDMARK_FX_ID, WORDMARK_LETTERS } from "./wordmark-fx";

/**
 * Footer — Figma frame "FooterV4" (746:4738, 1512×797).
 *
 * The closing band of the page: a top utility bar (nav links + social icons over
 * a hairline, then a legal row) sitting high in the frame, a giant "ascnd"
 * wordmark filling the lower half, and two grass-topped rock cutouts overflowing
 * the bottom corners. Like every other section it renders TRANSPARENT over the
 * shared fixed <Background/> (sky fill → grain → clouds) — the Figma mock's own
 * #62abff fill + grain are intentionally NOT reproduced here.
 *
 * SIZING CONTRACT (V4 — supersedes the gutter-tracking FooterFinal layout):
 * everything caps at its Figma size. The content column tracks the viewport
 * with the design's 157px gutters BELOW the 1512 frame width and stops growing
 * at the Figma 1197px above it, so the utility text (fixed 16px) and the
 * wordmark never expand past the design on wide screens. The V4 rocks make
 * this work: they reach ~790px in from each screen edge (vs. the old cropped
 * 476px boxes), so the capped wordmark's ends stay tucked behind the cliffs up
 * to ~2780px-wide viewports.
 *
 * Vertical rhythm is the Figma frame's: the content column is centre-anchored
 * in the 797px band (utility bar ~22% down, wordmark bottom ~78% down), which
 * is why FinalCta above runs a tight bottom padding — it leans on this
 * section's top sky for its closing headroom (see final-cta.tsx).
 *
 * ROCKS (747:438 left / 746:4748 right) — ONE shared 2838×3523 RGBA cutout
 * (footer-rock.avif, the exact V4 asset) placed twice at its NATURAL aspect
 * (the Figma boxes match the source ratio — no stretch, unlike the old
 * FooterFinal crops). Each box is pixel-mapped to the frame and pinned to its
 * screen edge, overflowing the band (clipped by overflow-hidden) so only the
 * designed crop shows:
 *   • left  — 1248×1549 at frame x−457, y308 (pinned left edge)
 *   • right — 1318×1635 at frame x989,  y45  (x989+w1318 → 795px past the
 *             1512 frame edge, so: right:−795px, pinned right edge)
 * The same source shows different-looking cliffs purely through the clipping.
 * Like the hero cliffs they drop below md (a phone screen can't hold two
 * full-height rocks + the giant wordmark).
 *
 * The wordmark is LIVE TEXT (Outfit BOLD), not the old SVG export — the
 * vector rendered subtly stretched, and real text stays crisp at any size.
 * Weight verified against the V4 vector's per-letter ink widths: they match
 * our Bold cut within 2–3% (Medium is 5–6% too narrow) — the residual is the
 * design vector being a slightly expanded cut, invisible at this scale.
 * Sizing is metric-derived (re-measured 2026-11-30 for Outfit Bold, which
 * replaced Product Sans — canvas measureText at 1000px) to keep the Figma
 * 1197.04×338 box's proportions:
 *   • "ascnd" Bold ink at tracking 0 is 2.6375em wide × 0.7385em tall; the box
 *     ratio (3.542) needs 2.6158em, so tracking −0.0054em closes the gap
 *     (NOT the navbar Wordmark's −0.03em — too narrow for this box — which is
 *     why ui/wordmark.tsx isn't reused here).
 *   • The column is a CSS container (@container); font-size 100cqw/2.6158 =
 *     38.229cqw makes the ink span the column at every width.
 *   • leading-none's line box still overhangs the ink (ascent 1.0 / descent
 *     −0.26 → baseline at 0.87em): 0.144em above the "d", 0.1175em below the
 *     baseline overshoot. Negative em margins trim it so the column's 43px gap
 *     meters to the INK, like the Figma box did.
 * Decorative (aria-hidden): the brand is already named in the page above.
 *
 * The nav entries come from lib/nav-links.ts — the SAME array the floating glass
 * menu renders (ui/navbar.tsx). This bar and that menu are the site's one nav
 * shown twice; as separate literals they drifted (the footer sat on a different
 * order), so they share the list. Each routes through <AnchorLink> (client-side
 * next/link that keeps the shared sky/cloud canvas alive and smooth-scrolls
 * in-page anchors via Lenis) — see nav-links.ts for the per-href behaviour.
 * The LEGAL links below stay LOCAL — they're document links, not navigation, so
 * they don't belong in the nav list the glass menu also renders. The social
 * icons are the shared currentColor glyphs (ui/icons.tsx — same glyphs as the
 * V4 node's 20px frames).
 */

/**
 * The legal row. Real routes since the pages landed (app/terms, app/privacy) —
 * these were dead "#privacy"/"#terms" placeholder <a>s while the pages didn't
 * exist. Two changes came with wiring them up:
 *   • <AnchorLink>, not a bare <a>: a full page load here would tear down and
 *     rebuild the shared fixed sky + WebGL cloud canvas, which is the whole
 *     reason every other internal link on the site routes through it.
 *   • "terms of service", not the V4 mock's "terms of payment" — the document
 *     these point at covers the entire engagement (scope, IP, liability), not
 *     just payment, so the mock's label would have misdescribed it.
 * The Refund & Cancellation Policy is deliberately NOT here: it's reached from
 * the cancellation section of the terms (components/sections/legal/terms.tsx
 * §6), keeping this row to the two documents a visitor expects to find.
 */
const LEGAL = [
  { label: "terms of service", href: "/terms" },
  { label: "privacy policy", href: "/privacy" },
];

// Destinations come from lib/nav-links.ts (shared with the glass menu's row);
// the order and the icon binding are this row's own — the footer leads with
// Instagram.
const SOCIALS = withHref([
  { label: "Instagram", href: SOCIAL_URLS.instagram, Icon: InstagramSocial },
  { label: "X (Twitter)", href: SOCIAL_URLS.x, Icon: XSocial },
]);

// The V4 cutout, re-exported from the Figma master (node 746:4748's fill) at
// its native 2838x3523. First encoded at AVIF q80 (1.1 MB, PSNR 44.3dB RGB /
// 58.0dB alpha vs the master); re-encoded 2026-11-30 at q42 / alpha q70, 4:4:4
// (avifenc -s 4) to 369 KB for the Awwwards page-weight pass — no visible
// difference at 1:1 on the grass and rock detail, and the footer shows it at
// ≤0.9x on retina. The hero cliffs (/rocks/*.avif) keep their q80 encode.
//
// It replaces an 825x1024 PNG that had been exported at 0.29x of the master.
// That file was SMALLER than the boxes below (1248x1549 and 1318x1635), so the
// browser was upscaling it 1.5-1.6x at 1x DPR and ~3x on retina — the reason
// the footer rocks read blurry while the hero cliffs (1428x3928 shown at 357px,
// a 4x DOWNscale) read crisp. At 2838 wide it now covers the larger box 2.15x,
// so retina finally samples down instead of up.
//
// `unoptimized` on both placements below is load-bearing, for the same reason
// it is on the hero cliffs: Next's optimizer re-encodes at q75 and softens a
// color-keyed cut-out's edges. It also never upscales past the source, so while
// the 825px file was in place it served that same 825px image for every
// requested width — the optimizer could not have rescued this even in principle.
//
// ⚠️ NOT SIZED FOR A CROP. Both placements are pixel-mapped to the 1512x797
// Figma frame and clipped by the band's overflow-hidden, which leaves only ~20%
// (left) and ~18% (right) of this image's area on screen — the union of the two
// visible regions is the TOP ~46%, full width. Trimming the unused bottom would
// roughly halve the bytes, but it changes the aspect the container heights are
// derived from, so the offsets above must be re-derived with it.
const ROCK_SRC = "/footer/footer-rock.avif";

export default function Footer() {
  return (
    <footer
      data-footer
      // The Figma frame is a fixed 797px band; content is centre-anchored in it
      // (see header). Below md it collapses to padded flow (rocks drop, wordmark
      // scales), so the height goes auto.
      className="relative w-full overflow-hidden h-[797px] max-md:h-auto max-md:py-[80px]"
    >
      {/* Scrubs the wordmark's blur-rise as it scrolls into view; renders
          nothing. */}
      <FooterReveal />
      <WordmarkTexture />

      {/* Content column (746:4749) — centre-anchored in the band. Tracks the
          viewport with the Figma 157px gutters below 1512, CAPS at the Figma
          1197px above it (the V4 sizing contract — see header). Below md it
          drops to static, gutter-padded flow. */}
      <div className="@container absolute left-1/2 top-1/2 flex w-[calc(100%-314px)] max-w-[1197px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[43px] max-md:static max-md:w-[calc(100%-48px)] max-md:translate-x-0 max-md:translate-y-0 max-md:mx-auto max-md:gap-[40px]">
        {/* Utility block (746:4744) — nav row, hairline, legal row. The Figma
            block is 1178px inside the 1197px column, centred. */}
        <div className="flex w-full max-w-[1178px] flex-col gap-[12px] max-md:gap-[20px]">
          {/* Row 1 (746:4721) — nav links (left) + social icons (right). */}
          <div className="flex w-full items-center justify-between max-md:flex-col max-md:gap-[16px]">
            <ul className="flex items-start gap-[13px] whitespace-nowrap text-[16px] text-[#f7f4f0] max-md:flex-wrap max-md:justify-center max-md:gap-x-[18px] max-md:gap-y-[8px]">
              {NAV_LINKS.map(({ label, href, booking }) => {
                // The booking entry routes through <BookCallLink> — same link,
                // but it opens the Cal.com modal off /pricing (lib/nav-links.ts).
                const Link = booking ? BookCallLink : AnchorLink;
                return (
                  <li key={label}>
                    <Link
                      href={href}
                      className="inline-block transition-opacity hover:opacity-70"
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-[7px] text-[#f7f4f0]">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-70"
                >
                  <Icon className="size-[20px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Hairline (746:4720) — the full-width 0.5px rule between the rows. */}
          <div aria-hidden className="h-px w-full bg-white/50" />

          {/* Row 2 (746:4733) — legal links (left) + copyright (right), Product
              Sans Light. */}
          <div className="flex w-full items-center justify-between whitespace-nowrap text-[16px] font-light max-md:flex-col max-md:gap-[8px]">
            <div className="flex items-start gap-[13px] text-[#f7f4f0]">
              {LEGAL.map(({ label, href }) => (
                <AnchorLink
                  key={label}
                  href={href}
                  className="inline-block transition-opacity hover:opacity-70"
                >
                  {label}
                </AnchorLink>
              ))}
            </div>
            {/* Brand name corrected from the mock's "asnd." typo. */}
            <p className="text-white">ascnd. © 2026 all rights reserved</p>
          </div>

          {/* Links to the SEO content pages (components/sections/content/
              content-pages.ts), in the markup on every route so crawlers find
              them from the whole site, not only the sitemap. HIDDEN from
              visitors by the founders' decision (2026-12-06): `invisible`
              (visibility:hidden) so it renders nothing and takes no focus, and
              `absolute` so it adds no height or gap to the centred V4 footer.
              Known trade-off: Google's spam policies list hidden links, and
              visibility:hidden also drops them from the accessibility tree, so
              agents that read that tree won't see them. To show them instead,
              remove `invisible absolute`. */}
          <nav
            aria-label="services and comparisons"
            className="invisible absolute flex w-full flex-wrap items-start gap-x-[13px] gap-y-[4px] text-[14px] font-light text-white/80 max-md:justify-center max-md:gap-x-[16px]"
          >
            {CONTENT_PAGES.map(({ path, shortLabel }) => (
              <AnchorLink
                key={path}
                href={path}
                className="inline-block whitespace-nowrap transition-colors hover:text-white"
              >
                {shortLabel}
              </AnchorLink>
            ))}
          </nav>
        </div>

        {/* Giant wordmark (746:4717) — live text sized to the Figma 1197×338
            box via font metrics (see header for the derivation of the cqw
            font-size and the ink-trimming margins). text-center: the line box
            is the ADVANCE width (side bearings included), slightly
            wider than the ink — centring leaves the ink spanning the column
            with a ~6px optical shift, invisible at this scale.
            FooterReveal drives its blur-rise via [data-footer-wordmark].

            pointer-events-none is LOAD-BEARING, not tidiness. At 38.229cqw
            (~458px) with leading-none this <p>'s box is ~461px tall, while the
            ink-trimming margins (mt -0.144em ≈ -66px) only pull it UP — a
            negative margin moves the box, it doesn't shrink it. So the box
            overlaps the nav row and the legal row stacked above it and, being
            later in DOM order at the same z, took every click on them. Hovers
            still landed wherever a link's own glyphs won the hit test, which is
            why this read as "sometimes hoverable, never clickable". The element
            is aria-hidden + select-none decoration; it should never take input.
            (Same reason the cliff cutouts below carry it.) */}
        <p
          data-footer-wordmark
          aria-hidden
          className="pointer-events-none w-full whitespace-nowrap text-center font-product font-bold leading-none tracking-[-0.0054em] text-white select-none text-[38.229cqw] mt-[-0.144em] mb-[-0.1175em]"
        >
          {/* One span per letter so each can be filtered on its own. Splitting
              text this way normally costs the kerning across the boundaries, so
              it was measured rather than assumed: split vs unsplit, in the
              identical computed style, differ by 0.01px over a 1156px word
              (Outfit Bold, re-measured 2026-11-30), so the metric-derived fit
              above is untouched. */}
          {WORDMARK_LETTERS.map((letter, i) => (
            <span key={i} data-fx-letter={i}>
              {letter}
            </span>
          ))}
        </p>

        {/* One texture filter PER LETTER, transcribed from Figma node 918:438:
            fractal noise displacing the glyph edges, which is what gives them
            their ragged, cloud-eaten outline. Figma applies it to the whole
            word; we scope it to the letter under the pointer.

            They start at scale=0 — a no-op — so the filter is inert until
            wordmark-texture.tsx drives it, and the letters render crisp before
            JS and with JS off. Seeds are spaced per letter because each CSS
            filter samples the noise from its OWN element box: at one shared
            seed all five would get the identical patch of noise and the
            raggedness would visibly repeat letter to letter.

            The region is widened to -20%/140% (the default -10%/120% leaves
            only ~24px of horizontal bleed on a letter this size) so ±25.5px of
            displacement can't clip against the filter box. */}
        <svg aria-hidden focusable="false" className="absolute h-0 w-0">
          <defs>
            {WORDMARK_LETTERS.map((_, i) => (
              <filter
                key={i}
                id={`${WORDMARK_FX_ID}-${i}`}
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
                colorInterpolationFilters="sRGB"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.028901735320687294 0.028901735320687294"
                  numOctaves={3}
                  seed={8268 + i * 1009}
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale={0}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            ))}
          </defs>
        </svg>
      </div>

      {/* Rocks (747:438 left / 746:4748 right) — the shared V4 cutout placed
          twice at natural aspect, pixel-mapped to the frame, pinned to the
          screen edges, and clipped by the band's overflow-hidden (see header).
          Rendered AFTER the content so they PAINT ON TOP of the wordmark: the
          giant "ascnd"'s ends tuck behind the cliffs, and as the logo rises
          (FooterReveal) it emerges from behind them (the immersion effect).
          pointer-events-none so they never intercept the nav; dropped below md. */}
      <RockArt
        src={ROCK_SRC}
        sizes="1248px"
        fit="cover"
        // Grass-topped cut-out: "split" tints it like the hero grass.
        kind="grass"
        className="pointer-events-none absolute left-[-457px] top-[308px] h-[1549px] w-[1248px] select-none max-md:hidden"
      >
        <Image
          src={ROCK_SRC}
          alt=""
          fill
          sizes="1248px"
          unoptimized
          className="object-cover"
        />
      </RockArt>
      <RockArt
        src={ROCK_SRC}
        sizes="1318px"
        fit="cover"
        // Grass-topped cut-out: "split" tints it like the hero grass.
        kind="grass"
        className="pointer-events-none absolute right-[-795px] top-[45px] h-[1635px] w-[1318px] select-none max-md:hidden"
      >
        <Image
          src={ROCK_SRC}
          alt=""
          fill
          sizes="1318px"
          unoptimized
          className="object-cover"
        />
      </RockArt>
    </footer>
  );
}
