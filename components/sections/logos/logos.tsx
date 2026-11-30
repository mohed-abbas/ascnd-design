/**
 * "Logos" trusted-by row — Figma node 103:6.
 * A caption ("trusted by founders shipping fast", with an Instrument Serif
 * "founders" accent) above an infinite marquee of client logos at 50%
 * opacity, scrolling slowly leftward.
 *
 * The design fades both ends of the row with an alpha mask (exported as a PNG
 * in Figma) — here it's reproduced with an equivalent CSS linear-gradient mask,
 * so there's no asset to ship; it doubles as the marquee's edge feather, hiding
 * logos as they enter/leave.
 *
 * Markup is a single brand "group" inside a `[data-logos-track]`; the marquee
 * orchestrator (logos-marquee.tsx) clones the group to fill the viewport and
 * drives the seamless scroll. With no JS / reduced motion the one group stays
 * put, centred under the edge-fade mask.
 */

/**
 * Client logos, carried over from co-founder Hamail's previous studio site
 * (devtrox.com) — same set, same order. The files in public/logos/ are those
 * SVGs recoloured from grey to white (the row's 50% opacity does the dimming);
 * ravenaro and defi-swaps are PNGs wrapped in SVG, recoloured per pixel, and
 * luuped's inner glyph became a knockout mask so it stays see-through on white.
 *
 * `h` is a per-logo OPTICAL height, not a uniform one: the marks have very
 * different proportions (a two-line stack, wide wordmarks, icon + word), and
 * equal heights made the wide ones shout. `w` is h × the file's viewBox aspect;
 * both go on the <img> so the row has its final width before the files load —
 * logos-marquee.tsx measures it to set up the seamless loop.
 */
const BRANDS = [
  { name: "Proxy Papers", file: "proxy-papers", w: 107, h: 46 },
  { name: "EmberFlow", file: "emberflow", w: 139, h: 32 },
  { name: "Defi Swaps", file: "defi-swaps", w: 124, h: 34 },
  { name: "Nexora", file: "nexora", w: 124, h: 34 },
  { name: "Velara", file: "velara", w: 116, h: 32 },
  { name: "Lumios", file: "lumios", w: 113, h: 34 },
  { name: "Contra", file: "contra", w: 157, h: 28 },
  { name: "Ravenaro", file: "ravenaro", w: 173, h: 26 },
  { name: "Zentryx", file: "zentryx", w: 113, h: 34 },
  { name: "Luuped", file: "luuped", w: 124, h: 34 },
  { name: "Synkrio", file: "synkrio", w: 142, h: 32 },
  { name: "Clystric", file: "clystric", w: 128, h: 32 },
  { name: "Ivologist", file: "ivologist", w: 147, h: 34 },
];

// Symmetric edge fade — matches the Figma mask that dissolves the row toward
// both horizontal edges of the 1351px frame.
const EDGE_FADE =
  "linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%)";

export default function Logos() {
  return (
    <div className="font-product flex flex-col items-center gap-[20px] text-white">
      {/* Reveal #6 — fade + lift, not a clip: the oversized Instrument-Serif
          "founders" accent overflows the line-box, which a mask would shave. */}
      <p
        data-reveal-fade
        data-reveal-order={6}
        className="whitespace-nowrap text-[16px] tracking-[-0.32px]"
      >
        trusted by{" "}
        <span className="font-instrument text-[25px] tracking-[-0.5px]">
          founders
        </span>{" "}
        shipping fast
      </p>
      {/* The marquee below is aria-hidden (its clones would read every name
          several times over), so screen readers get the client list once,
          here. */}
      <ul className="sr-only">
        {BRANDS.map((brand) => (
          <li key={brand.file}>{brand.name}</li>
        ))}
      </ul>

      {/* Reveal #7 — fade the wrapper (not the row) so the row keeps its
          opacity-50 brand look and its own mask-image edge fade. */}
      <div
        data-reveal-fade
        data-reveal-order={7}
        className="flex w-full justify-center"
      >
        {/* Marquee viewport: clips the scrolling track and feathers both ends
            with the edge-fade mask. justify-center keeps the single group
            centred in the static (no-JS / reduced-motion) fallback; the
            orchestrator switches to left-anchored before it animates. */}
        {/* Height lock: the row's LAYOUT height stays the design's 30px (the
            old 25px × 1.2 wordmark line). The block is bottom-anchored in the
            hero (hero.tsx), so a taller row would push the caption up into the
            CTAs. Logos taller than 30px (proxy-papers, 46px) overflow the track
            by up to 8px a side into this viewport's py-2, which the -my-2 hands
            back to the layout — the overflow-hidden and the edge-fade mask both
            cover the padding box, so nothing is clipped. */}
        <div
          aria-hidden
          className="-my-2 flex w-full max-w-[1351px] justify-center overflow-hidden py-2 opacity-50"
          style={{
            maskImage: EDGE_FADE,
            WebkitMaskImage: EDGE_FADE,
          }}
        >
          <div
            data-logos-track
            className="flex h-[30px] w-max items-center gap-[43px]"
          >
            <div
              data-logos-group
              className="flex shrink-0 items-center gap-[43px]"
            >
              {BRANDS.map((brand) => (
                // Plain <img>: these are small static SVGs that next/image
                // would pass through unoptimised anyway.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={brand.file}
                  src={`/logos/${brand.file}.svg`}
                  alt=""
                  width={brand.w}
                  height={brand.h}
                  decoding="async"
                  draggable={false}
                  className="shrink-0"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
