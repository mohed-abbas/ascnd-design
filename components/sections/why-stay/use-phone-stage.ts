"use client";

import { useSyncExternalStore } from "react";

// Same breakpoint as every other phone gate (intro-state.ts, cloud-layer.tsx):
// below it the why-stay stage renders at scale 0.4 (why-stay.tsx).
const PHONE = "(max-width: 768px)";

/** The scale the why-stay stage renders at on phones (why-stay.tsx max-md:scale-[0.4]). */
export const PHONE_STAGE_SCALE = 0.4;

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Is the why-stay stage at its phone scale? SSR-stable: the server snapshot is
 * false (the desktop value), so the first paint matches the server and the
 * phone value lands right after hydration — never a hydration mismatch.
 */
export function usePhoneStage(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE).matches,
    () => false,
  );
}
