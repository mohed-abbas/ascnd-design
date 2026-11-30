/**
 * "why teams stay" reel copy + geometry. Shared by the markup (why-stay.tsx) and
 * the scrubbed driver (why-stay-reveal.tsx) so the phrase count and the per-step
 * distance can never drift apart.
 *
 * The reel is a vertical stack of these phrases; only the one framed by the glass
 * pill reads bright (a magnified "lens" copy sits over it). REEL_STEP is the
 * centre-to-centre distance between consecutive phrases: the Outfit line box
 * (~91px at 95px/0.961) plus the design's 27px gap (Figma 302:1452).
 */
export const PHRASES = [
  "one flat rate",
  "fast turnarounds",
  "senior only",
  "design and code",
  "flexible",
  "100% yours",
] as const;

export const REEL_STEP = 118; // px between phrase centres (91px line + 27px gap)

// Phones (≤768px): taller than the 133px pill, so during a hand-over the
// outgoing and incoming phrases never both crowd the glass (Awwwards review
// S7). Design px, before the stage's 0.4 phone scale. The markup reads it via
// the --reel-step CSS var (globals.css), the driver via this constant.
export const REEL_STEP_MOBILE = 150;

// Scroll consumed per phrase while the section is PINNED (slower = softer
// glide). Lives here (not in why-stay-reveal.tsx) because the pin's total
// length is also consumed by the static cloud layer's why-stay conveyor
// (static-cloud-specs.ts) — one source, so reel and clouds can't drift apart.
export const PER_PHRASE = 420;

// Phones (≤768px). The whole stage renders at scale 0.4 there, so the desktop
// 420px per phrase made the pin ~3.6 screens of mostly empty sky (Awwwards
// review S7). 150px keeps roughly the same scroll-per-visual-step as desktop
// (420 × 0.4 ≈ 170) and brings the pin to under one screen.
export const PER_PHRASE_MOBILE = 150;

// Total extra scroll the pin adds to the section's crossing (desktop; phones
// use PER_PHRASE_MOBILE — see why-stay-reveal.tsx).
export const WHYSTAY_PIN_EXTRA = PER_PHRASE * (PHRASES.length - 1);
