"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { citeText, QUOTE_CYCLE_SECS, TESTIMONIALS } from "./testimonials-data";
import { onQuoteAdvance } from "./testimonials-quote-advance";

gsap.registerPlugin(ScrollTrigger, SplitText);

// useLayoutEffect on the client (park the split before paint if the quote is
// already in view on load); falls back to useEffect during SSR.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";

// Word-by-word blur-rise — the same recipe the section headings use
// (comparison-reveal.tsx). One constant so the initial reveal and every cycle
// swap read identically.
const WORD_IN = {
  from: { yPercent: 40, autoAlpha: 0, filter: "blur(8px)" },
  to: {
    yPercent: 0,
    autoAlpha: 1,
    filter: "blur(0px)",
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.06,
    clearProps: "filter",
  },
} as const;

// The exit: current words lift away with a quick fade + blur, then the next
// quote plays WORD_IN. Faster and tighter-staggered than the entrance so the
// swap reads as one gesture, not two equal animations.
const WORD_OUT = {
  yPercent: -30,
  autoAlpha: 0,
  filter: "blur(6px)",
  duration: 0.35,
  ease: "power2.in",
  stagger: 0.02,
} as const;

/** Rebuild the quote markup for testimonial i (mirrors testimonials.tsx). */
function quoteMarkup(i: number) {
  return TESTIMONIALS[i].quote
    .map(
      (seg) =>
        `<span${seg.serif ? ' class="font-instrument"' : ""}>${seg.text}</span>`,
    )
    .join("");
}

/**
 * Testimonials pull-quote reveal + rotation. The initial scroll-in plays the
 * same word-by-word blur-rise the section headings use (see
 * comparison-reveal.tsx); after it lands, the quote CYCLES through
 * TESTIMONIALS every QUOTE_CYCLE_SECS — current words lift out (WORD_OUT), the
 * next quote swaps in and plays the same entrance (WORD_IN), looping forever.
 *
 * Renders nothing — drives [data-testimonials-quote], whose SSR content is
 * TESTIMONIALS[0]; the driver re-renders the same segment markup for the rest.
 *
 * Anchored to the QUOTE element, not the section: the section is min-h-dvh with
 * the quote centred in it, so a section-top trigger would run the reveal while
 * the quote is still below the fold. "top 80%" plays it as the quote actually
 * enters view — a beat ahead of the rocks flying in.
 *
 * HOVER ADVANCE: hovering any rock (testimonial-rocks-canvas.tsx) fires
 * requestQuoteAdvance() → we swap right away, same exit/entrance as the clock.
 * Guarded: ignored before the initial reveal and while an exit is already in
 * flight (natural ~1s cooldown, so a waggling cursor can't shred the words);
 * a hover DURING the entrance kills it and swaps — responsiveness wins.
 *
 * House-rules compliance: the 5s clock is a gsap.delayedCall (shared ticker —
 * no setInterval/private rAF) and is PAUSED while the section is off-screen
 * (ScrollTrigger toggle), so the cycle idles to zero out of view; an in-flight
 * swap tween (~1s) is allowed to finish. SSR / no-JS / reduced-motion render
 * the finished first quote — glyphs are hidden only once we know we'll animate.
 */
export default function TestimonialsQuoteReveal() {
  useIsomorphicLayoutEffect(() => {
    const section = document.querySelector<HTMLElement>("[data-testimonials]");
    if (!section) return;
    if (window.matchMedia(REDUCE_MOTION).matches) return;

    const quote = section.querySelector<HTMLElement>(
      "[data-testimonials-quote]",
    );
    if (!quote) return;

    // The attribution line under the quote: fades out with the outgoing words
    // and back in with the incoming ones, so a name never sits under the
    // wrong quote.
    const cite = section.querySelector<HTMLElement>("[data-testimonials-cite]");
    const originalCite = cite?.textContent ?? "";

    const originalHTML = quote.innerHTML; // restored on teardown
    let split: SplitText | undefined;
    let inTween: gsap.core.Tween | undefined;
    let outTween: gsap.core.Tween | undefined;
    let timer: gsap.core.Tween | undefined; // the 5s delayedCall
    let st: ScrollTrigger | undefined;
    let viewST: ScrollTrigger | undefined;
    let cancelled = false;
    let inView = false;
    let revealed = false; // initial scroll-in reveal has played
    let idx = 0;

    // Hide the quote synchronously, before fonts resolve, so no finished-state
    // flash shows if the page loads already scrolled here.
    gsap.set(quote, { autoAlpha: 0 });
    if (cite) gsap.set(cite, { autoAlpha: 0 });

    // Hold the current quote for 5s (only while the section is on screen —
    // the clock pauses off-screen and resumes where it left off), then swap.
    const armTimer = () => {
      timer?.kill();
      timer = gsap.delayedCall(QUOTE_CYCLE_SECS, swap);
      if (!inView) timer.pause();
    };

    const playIn = () => {
      if (cancelled) return;
      revealed = true;
      split?.revert();
      split = new SplitText(quote, { type: "words" });
      inTween = gsap.fromTo(split.words, WORD_IN.from, {
        ...WORD_IN.to,
        onComplete: armTimer,
      });
      // The name follows the quote's last words in.
      if (cite)
        gsap.to(cite, {
          autoAlpha: 1,
          duration: 0.5,
          ease: "power2.out",
          delay: Math.min(split.words.length * WORD_IN.to.stagger, 1.2),
        });
    };

    const swap = () => {
      if (cancelled || !split) return;
      // A hover-advance can land mid-entrance or ahead of the clock — clear
      // both so the exit owns the words and no stale timer double-swaps.
      inTween?.kill();
      timer?.kill();
      if (cite) gsap.to(cite, { autoAlpha: 0, duration: 0.3, ease: "power2.in" });
      outTween = gsap.to(split.words, {
        ...WORD_OUT,
        onComplete: () => {
          if (cancelled) return;
          idx = (idx + 1) % TESTIMONIALS.length;
          split?.revert();
          quote.innerHTML = quoteMarkup(idx);
          if (cite) cite.textContent = citeText(TESTIMONIALS[idx].author);
          playIn();
        },
      });
    };

    // Hover on a rock → advance now. Ignored until the initial reveal has
    // played, and while an exit is already running (the ~1s swap is the
    // cooldown — repeated hovers can't stack exits on the same words).
    const unAdvance = onQuoteAdvance(() => {
      if (cancelled || !revealed) return;
      if (outTween?.isActive()) return;
      swap();
    });

    const build = () => {
      if (cancelled) return;
      gsap.set(quote, { autoAlpha: 1 }); // container shown; words park below
      // Initial reveal on scroll-in (once); the cycle starts when it lands.
      st = ScrollTrigger.create({
        trigger: quote,
        start: "top 80%",
        once: true,
        onEnter: playIn,
      });
      // Pause/resume the hold clock with section visibility (idle to zero).
      viewST = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          inView = self.isActive;
          if (!timer) return;
          if (inView) timer.play();
          else timer.pause();
        },
      });
      // Words are parked hidden until the trigger fires.
      split = new SplitText(quote, { type: "words" });
      gsap.set(split.words, WORD_IN.from);
    };

    // Defer until fonts are ready so SplitText measures the real glyph metrics
    // (Product Sans + Instrument Serif) — otherwise words mis-measure on swap.
    if (!document.fonts || document.fonts.status === "loaded") build();
    else document.fonts.ready.then(build);

    return () => {
      cancelled = true;
      unAdvance();
      st?.kill();
      viewST?.kill();
      timer?.kill();
      inTween?.kill();
      outTween?.kill();
      split?.revert();
      quote.innerHTML = originalHTML; // back to the SSR quote
      if (cite) {
        gsap.killTweensOf(cite);
        cite.textContent = originalCite;
        gsap.set(cite, { clearProps: "opacity,visibility" });
      }
      gsap.set(quote, { clearProps: "opacity,visibility" });
    };
  }, []);

  return null;
}
