"use client";

import GlassSurface from "@/components/ui/glass-surface";
import { PHONE_STAGE_SCALE, usePhoneStage } from "./use-phone-stage";

/** Refraction strength, in design px, tuned on desktop. */
const DISTORTION = -180;

/**
 * The clear liquid-glass pill (Figma 302:1457) that refracts the reel.
 *
 * Its own client component for one reason: on phones the whole 876×434 stage
 * is CSS-scaled to 0.4 (why-stay.tsx), but the SVG displacement inside the
 * backdrop filter is NOT scaled with it — it bends by the same pixel amount at
 * a 0.4 rendered size, i.e. 2.5× too hard. That over-bend pulled the phrases
 * above and below into the pill (Awwwards review S7: "senior only" and
 * "design and code" stacked on top of each other). Scaling the distortion by
 * the same 0.4 restores the desktop proportion of bend to glyph. Desktop
 * renders exactly as before.
 */
export default function WhyStayPill({
  width,
  height,
  borderRadius,
}: {
  width: number;
  height: number;
  borderRadius: number;
}) {
  const phone = usePhoneStage();
  return (
    <GlassSurface
      width={width}
      height={height}
      borderRadius={borderRadius}
      borderWidth={0.07}
      brightness={50}
      opacity={0.9}
      blur={12}
      // 0 drops the feGaussianBlur primitive entirely (a full-region
      // convolution per scrolled frame for a half-pixel soften — audit O4). The
      // map's own baked blur carries the softness.
      displace={0}
      backgroundOpacity={0}
      saturation={1}
      distortionScale={phone ? DISTORTION * PHONE_STAGE_SCALE : DISTORTION}
      redOffset={0}
      greenOffset={10}
      blueOffset={20}
      // Single-map variant on EVERY tier (was: 3-channel on high/medium,
      // single-map on low). One feDisplacementMap + a static chromatic ring at
      // ~⅓ the filter cost — retires the per-frame chromatic chain that kept the
      // pinned scrub off max fps on all hardware. Look trade accepted: live rim
      // dispersion → static ring, already validated as close to the old high
      // look (Decision 6).
      chromatic={false}
      className="max-w-full"
    />
  );
}
