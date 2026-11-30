import type { CSSProperties } from "react";
import TestimonialRocks from "./testimonial-rocks";
import TestimonialsDrift from "./testimonials-drift";
import TestimonialsQuoteReveal from "./testimonials-quote-reveal";
import { citeText, TESTIMONIALS, UNITS } from "./testimonials-data";

/**
 * Testimonials (Figma node 482:418). A single centred pull-quote floating in
 * open sky, framed by four grey rocks — two large in opposite corners, two
 * small — each encircled by a thin white "orbit" outline with an accent dot.
 *
 * Like every other section it renders at DESIGN SCALE (fixed px, centre-
 * anchored) and stays TRANSPARENT over the global fixed <Background/> (fill →
 * grain → clouds) mounted in layout.tsx. The Figma frame's own #62abff fill,
 * grain and the decorative bottom-left cloud are intentionally NOT reproduced —
 * the shared sky + global cloud layer already provide that atmosphere.
 *
 * The one centre-anchored block is the Figma `TestimonialRocks` group
 * (1239.771 × 595.775, itself centred in the 1512×982 frame). Layers, back→front:
 *   1. <TestimonialRocks/> — the rocks: a 3D GLB canvas on capable devices, a
 *      flat PNG still otherwise.
 *   2. rings + dots (DOM, per unit) — painted ABOVE the rocks so the outline
 *      hoop passes in front of the rock (its z-axis position), not behind it;
 *      the dot revolves via TestimonialsDrift.
 *   3. the quote (on top, always legible)
 *
 * Geometry (UNITS) lives in testimonials-data.ts so the rings here and the rocks
 * in the canvas share one source of truth.
 */
export default function Testimonials() {
  const { quote, author } = TESTIMONIALS[0];

  return (
    <section
      data-testimonials
      // Desktop content-driven (no min-h-dvh): the rock/quote block is a fixed
      // 595px. `py-section` is the shared rhythm token (--gap-section in
      // globals.css — see comparison.tsx), so this section's boundaries match
      // every other one. Mobile keeps min-h-dvh so the rocks re-anchor to the
      // real viewport corners (max-md:inset-0 below); the block is absolute
      // there, so the padding doesn't affect the mobile height.
      className="relative flex max-md:min-h-[calc(var(--svh-lock)*100)] w-full items-center justify-center overflow-hidden py-section"
    >
      {/* Centre-anchored design block = the Figma TestimonialRocks group. Below
          md it fills the section (absolute inset-0) so the four rocks re-anchor
          to the REAL viewport corners around the reflowed quote, instead of the
          1239px group's off-screen corners. */}
      <div
        data-testimonials-group
        className="relative h-[595.775px] w-[1239.771px] shrink-0 max-md:absolute max-md:inset-0 max-md:h-auto max-md:w-auto"
      >
        {/* Rocks — 3D GLB canvas (capable devices) or flat PNG fallback.
            Rendered FIRST so the rings below paint on top of it. */}
        <TestimonialRocks />

        {/* Ring outlines + dots — one point-anchored unit each; the dot revolves
            about the centre (TestimonialsDrift). Painted after the rocks so the
            hoop crosses IN FRONT of the rock (its z-position), not behind it. */}
        {UNITS.map((u, i) => (
          <div
            key={i}
            data-tm-unit
            aria-hidden
            // Desktop centre (--x/--y) → mobile corner (--mx/--my), switched by
            // the max-md variants; the mobile scale rides this wrapper (about its
            // top-left = the shared centre), so the ring's revolve/reveal scale on
            // [data-tm-ring] inside stays free (same wrapper-vs-inner split cards
            // uses). The rock in testimonial-rocks.tsx reads the same trio, so
            // rock + ring stay concentric.
            className="pointer-events-none absolute left-[var(--x)] top-[var(--y)] max-md:left-[var(--mx)] max-md:top-[var(--my)] max-md:origin-top-left max-md:[transform:scale(var(--ms))]"
            style={
              {
                "--x": `${u.cx}px`,
                "--y": `${u.cy}px`,
                "--mx": u.mx,
                "--my": u.my,
                "--ms": u.ms,
              } as CSSProperties
            }
          >
            <div data-tm-ring className="absolute left-0 top-0 h-0 w-0">
              <span
                className="absolute rounded-full border border-solid border-white"
                style={{
                  left: -u.ring.r,
                  top: -u.ring.r,
                  width: u.ring.r * 2,
                  height: u.ring.r * 2,
                  borderWidth: u.ring.stroke,
                }}
              />
              <span
                className="absolute rounded-full bg-white"
                style={{
                  left: u.dot.dx - u.dot.r,
                  top: u.dot.dy - u.dot.r,
                  width: u.dot.r * 2,
                  height: u.dot.r * 2,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* The pull-quote. A SIBLING of the rock group, not inside it, so when
          the group scales to fit a narrower window (globals.css "Testimonials
          fit") the quote keeps its full reading size. On desktop it sits where
          it did inside the group (left 120 / top 244 of the 1239×595 group →
          centred, 53.9px above the group's middle, that offset scaled with the
          group). Same 49px mixed-font heading treatment as the sibling
          sections; below md it centres in the viewport at the fluid token size
          (the group scale would shrink it to ~14px — unreadable). */}
      {/* figure / blockquote / figcaption: the quote and WHO said it travel
          together, for screen readers as well as on screen. The cycling
          driver swaps both (testimonials-quote-reveal.tsx). */}
      <figure
        data-testimonials-figure
        className="absolute left-1/2 top-1/2 z-10 m-0 w-[1000px] max-w-[calc(100vw-48px)] -translate-x-1/2 text-center max-md:left-0 max-md:right-0 max-md:w-auto max-md:max-w-none max-md:translate-x-0 max-md:-translate-y-1/2 max-md:px-6"
      >
        <blockquote className="m-0">
          <p
            data-testimonials-quote
            className="relative z-10 text-display font-light leading-[1.1] tracking-[-0.03em] text-white [word-break:break-word]"
          >
            {quote.map((seg, i) => (
              <span key={i} className={seg.serif ? "font-instrument" : undefined}>
                {seg.text}
              </span>
            ))}
          </p>
        </blockquote>
        <figcaption
          data-testimonials-cite
          className="relative z-10 mt-[28px] text-body font-light leading-normal tracking-[0.02em] text-white/80 max-md:mt-[20px]"
        >
          {citeText(author)}
        </figcaption>
      </figure>

      <TestimonialsDrift />
      <TestimonialsQuoteReveal />
    </section>
  );
}
