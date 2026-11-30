// Capability pills for the "everything that gets you up there" section —
// Figma frame "SectionPills" (node 371:8260), pills group 371:8378.
//
// Plain data, no JSX: kept separate so the section component (and the
// pills-flow driver) can map over it without duplicating the list.
//
// `left`/`top` are the pill's absolute position IN PIXELS within the 1258×876
// "Pills" box (which itself sits at 13,17 inside the 1319×977 "capabilities"
// frame). We render at design scale (fixed px, center-anchored) exactly like
// the hero and cards sections, so these map 1:1 to the mockup.
//
// `mobileLeft`/`mobileTop` are the field re-fitted for phones (switched in below
// md via CSS vars in pills.tsx). The design scatter is ~3× the phone's width, so
// most pills fall off-screen and it reads empty. Rather than re-grid them into a
// list, this KEEPS the designer's scattered cloud and just compresses each x ~50%
// toward the field centre (629px) — same irregular vertical gaps, same varied x,
// so it still reads as a cloud, just narrower (edges dissolve via the mask). A
// few `mobileTop`s are then nudged off their design row (brand identity, webflow,
// user-experience, email) so that where compression pushed two pills together
// horizontally they no longer share a row — so no two overlap.
//
// Labels are authored lowercase here, the brand's casing, rather than relying
// on a CSS text-transform: the Figma nodes mixed both ("brand Identity" shipped
// half-capitalised), and the source string is also the accessible name.
//
// Scope: "print design" and "packaging design" were removed — pitch decks are
// digital only, and print, packaging and merch are out of scope (see the
// "what don't you do?" answer in faq-data.ts).

export type PillSpec = {
  /** Figma node id, for cross-referencing the design. */
  id: string;
  label: string;
  /** px from the left of the 1258×876 Pills box (design scale, ≥ md). */
  left: number;
  /** px from the top of the 1258×876 Pills box (design scale, ≥ md). */
  top: number;
  /** px left in the compact mobile cloud (< md) — design x compressed ~50%. */
  mobileLeft: number;
  /** px top in the compact mobile cloud (< md) — design top, a few nudged. */
  mobileTop: number;
};

export const PILLS: PillSpec[] = [
  { id: "371:8385", label: "pitch decks", left: 265, top: 0, mobileLeft: 447, mobileTop: 0 },
  { id: "371:8383", label: "e-commerce solutions", left: 879, top: 56, mobileLeft: 754, mobileTop: 56 },
  { id: "371:8417", label: "brand identity", left: 644, top: 88, mobileLeft: 637, mobileTop: 130 },
  { id: "371:8395", label: "typography selection", left: 8, top: 137, mobileLeft: 319, mobileTop: 137 },
  { id: "371:8379", label: "webflow", left: 433, top: 178, mobileLeft: 531, mobileTop: 196 },
  { id: "371:8409", label: "framer", left: 695, top: 198, mobileLeft: 662, mobileTop: 198 },
  { id: "371:8407", label: "website design", left: 962, top: 265, mobileLeft: 796, mobileTop: 265 },
  { id: "371:8381", label: "website development", left: 23, top: 322, mobileLeft: 326, mobileTop: 322 },
  { id: "371:8415", label: "maintenance and support", left: 997, top: 387, mobileLeft: 813, mobileTop: 387 },
  { id: "371:8387", label: "mobile app design", left: 170, top: 461, mobileLeft: 400, mobileTop: 461 },
  { id: "371:8397", label: "content creation", left: 1035, top: 529, mobileLeft: 832, mobileTop: 529 },
  { id: "371:8389", label: "brand guidelines", left: 0, top: 557, mobileLeft: 315, mobileTop: 557 },
  { id: "371:8403", label: "user interface design", left: 367, top: 613, mobileLeft: 498, mobileTop: 613 },
  { id: "371:8401", label: "user experience design", left: 740, top: 613, mobileLeft: 685, mobileTop: 660 },
  { id: "371:8399", label: "analytics and reporting", left: 318, top: 731, mobileLeft: 474, mobileTop: 731 },
  { id: "371:8391", label: "color palette development", left: 670, top: 795, mobileLeft: 650, mobileTop: 795 },
  { id: "371:8413", label: "email", left: 1000, top: 806, mobileLeft: 815, mobileTop: 850 },
  { id: "371:8393", label: "landing pages", left: 277, top: 834, mobileLeft: 453, mobileTop: 834 },
];
