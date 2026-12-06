import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist_Mono, Instrument_Serif, Outfit } from "next/font/google";
import { preload } from "react-dom";
import "./globals.css";
import Background from "@/components/background/background";
import CloudLayer from "@/components/background/cloud-layer";
import SharedCanvasHost from "@/components/canvas/shared-canvas-host";
import Cursor from "@/components/cursor/cursor";
import { FLAGS } from "@/lib/flags";
import { DEFAULT_MODE, PALETTES } from "@/lib/theme/palette";
import { SITE_META_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import JsonLd from "@/components/seo/json-ld";
import { siteGraph } from "@/lib/seo/structured-data";
import CalProvider from "@/components/providers/cal-provider";
import LenisProvider from "@/components/providers/lenis-provider";
import QualityController from "@/components/providers/quality-controller";
import ThemeDriver from "@/components/providers/theme-driver";
import ModeSwitcher from "@/components/ui/mode-switcher";
import { DEFAULT_ROCK_TREATMENT } from "@/lib/theme/rock-treatment";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Instrument Serif — used for the italic-feel "hiring" accent in the hero headline.
const instrumentSerif = Instrument_Serif({
  weight: "400",
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
});

// Outfit (SIL Open Font License) — the brand sans, replacing the unlicensed
// Product Sans (Awwwards review B4). A variable font, so the 300/400/500/700
// the site uses all come from one file; next/font self-hosts it at build time.
// Exposes --font-outfit, consumed by --font-product in globals.css (the token
// name is kept so the ~30 components using `font-product` don't change).
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Root metadata. `metadataBase` is what lets every route below express its
 * canonical/OG URLs as relative paths — without it, a relative URL in any
 * metadata field is a build error (Next metadata docs, "metadataBase").
 *
 * `title.template` means a child route sets only its own name ("pricing") and
 * gets "pricing | ascnd" for free; `title.default` covers routes that set none
 * (the homepage). Both strings live in lib/site.ts — see SITE_TITLE there for
 * why the homepage title leads with the search term, not the brand line.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_META_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_META_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_META_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/**
 * The sky is the brand — tint the mobile browser chrome to match it rather than
 * letting Safari/Chrome pick white and break the edge-to-edge sky.
 *
 * ONE static entry, deliberately. This used to be a prefers-color-scheme pair
 * (light → #62abff, dark → #1c3f6e), which keyed the chrome off the OS setting
 * while the sky itself is keyed off the visitor's chosen MODE (data-mode) — two
 * unrelated inputs. A phone in dark mode showing the DAY sky therefore got
 * night-navy chrome above a bright blue page: the dark band at the top of the
 * screen. The mode is only knowable on the client, so the real value is written
 * by the inline script below (before first paint) and kept in sync by
 * ThemeDriver; this is just the pre-JS default, and it matches DEFAULT_MODE.
 *
 * It's the sky's BOTTOM stop, not the mid: the chrome a visitor most often sees
 * is a bottom bar (Safari's default layout, and in-app/preview panes), and the
 * mid stop under a sky that ends at --sky-bottom read as a flat darker band.
 * Top-bar layouts (Chrome Android, Safari's top-bar option) trade that for a
 * lighter strip above --sky-top — the one value can't match both edges.
 *
 * themeColor lives on the `viewport` export, NOT `metadata` — Next moved it and
 * warns at build time if it's in the wrong one (generateViewport docs).
 */
export const viewport: Viewport = {
  themeColor: PALETTES[DEFAULT_MODE].sky.bottom,
};

/** Desktop with motion allowed — the only place the WebGL intro and the
 *  volumetric clouds mount (intro-state.ts SMALL_SCREEN/REDUCE_MOTION,
 *  cloud-layer.tsx). Keep in step with both. */
const DESKTOP_MOTION_OK =
  "(min-width: 769px) and (prefers-reduced-motion: no-preference)";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Resource hints via ReactDOM.preload() rather than hand-written <link> tags.
  // A <link rel="preload"> rendered in the body is hoisted by React 19 AND
  // emitted again with the metadata block, so each of these went out twice
  // (Awwwards review P1). preload() registers the hint once, deduped by href,
  // and still lands in the SSR <head> where the preload scanner sees it. The
  // `media` gates are unchanged — the reasoning for each is in the comments
  // where the tags used to be, in the body below.
  preload("/fonts/outfit-medium.typeface.json", {
    as: "fetch",
    crossOrigin: "anonymous",
    media: DESKTOP_MOTION_OK,
  });
  if (FLAGS.clouds) {
    preload("/textures/cloud-puff.png", {
      as: "image",
      crossOrigin: "anonymous",
      media: DESKTOP_MOTION_OK,
    });
  }

  return (
    <html
      lang="en"
      data-rock-treatment={DEFAULT_ROCK_TREATMENT}
      suppressHydrationWarning
      className={`${geistMono.variable} ${outfit.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Warm the WebGL intro's Text3D font during HTML parse so it isn't a
            serial wait after the (lazy) intro chunk downloads — it gates the
            scene's ready signal. React 19 hoists this preload into <head>.
            crossOrigin must match the consumer or the preload is WASTED (audit
            H2: "credentials mode does not match" → double download): drei's
            useFont → THREE FileLoader fetches with mode "cors" / credentials
            "same-origin", which is exactly what crossOrigin="anonymous" makes
            this preload request.

            `media` is what keeps this off phones. The welcome scene is gated by
            intro-state.ts on `(max-width: 768px)` and `prefers-reduced-motion`,
            so on a phone nothing ever consumes this file and the preload was a
            pure wasted download plus an unused-preload console warning.

            It has to be an ATTRIBUTE rather than a runtime check because this is
            a Server Component: it cannot know the viewport, and moving the tag
            into a client component would push it past hydration and lose the
            head start this preload exists to buy. A media query on a preload is
            evaluated by the PRELOAD SCANNER during HTML parse — the browser
            simply never issues the request when it doesn't match — so desktop
            keeps the identical early fetch and mobile pays nothing. Keep this
            query in lockstep with intro-state.ts's SMALL_SCREEN/REDUCE_MOTION.
            (Its hasWebGL() gate has no media-query equivalent; a desktop with
            WebGL disabled still fetches this, as it did before.) */}
        {/* (Emitted by the preload() call at the top of RootLayout — see there.) */}
        {/* The bare cliff cut-outs are NOT hand-preloaded here anymore: the DOM
            <Rock> (rock.tsx) is `priority`, so next/image already emits an
            identical image preload in the SSR <head> (which also warms the cache
            the WebGL <Rocks> useTexture then hits). A manual dup just doubled the
            <link> for the same href. See docs/performance-audit.md A3. */}
        {/* The volumetric clouds' sprite (cloud-canvas.tsx <Clouds texture>).
            Its ONLY consumer is THREE's ImageLoader, whose default is
            crossOrigin="anonymous" (a CORS image request) — so the preload
            must say so too, or it never matches (audit H2). Gated with the
            cloud layer itself (lib/flags.ts) — an unconsumed preload is a
            wasted download + console warning.

            …and gated by `media` on the SAME two conditions cloud-layer.tsx
            uses to decide whether to mount the canvas at all (SMALL_SCREEN +
            REDUCE_MOTION), for the same reason as the typeface above: on a
            phone the volumetric canvas never mounts, so this sprite had no
            consumer and was downloaded for nothing. Keep the query in step with
            cloud-layer.tsx. */}
        {/* (Emitted by the preload() call at the top of RootLayout — see there.) */}
        {/* Always open at the hero on a reload. Two separate browser behaviours
            can drop a homepage load below the fold, and both must be neutralised
            here — synchronously during HTML parse, before hydration, before
            <Intro> reads scrollY, and before the anchor target even exists:
            (1) The default `scrollRestoration: "auto"` restores the previous
                scroll offset on refresh, which drops the visitor mid-page and
                makes intro-state's `atHeroTop()` read a non-zero scrollY and
                SUPPRESS the welcome. "manual" makes every reload land at the
                top; the property persists on the history entry across
                subsequent refreshes.
            (2) A fragment in the URL (the in-page nav leaves /#work, /#plans …
                behind) makes the browser scroll to that anchor as soon as the
                element renders — scrollRestoration doesn't cover fragment
                navigation. On a homepage load that anchored mid-welcome: the
                loader/intro played at the hero while the page sat at the
                section (the "glitched loader, stuck at #work" refresh bug).
                Stripping the hash NOW (before the section is parsed, so the
                anchor lookup never matches) keeps the load at the hero and the
                welcome intact. Homepage only: interior deep links like
                /pricing#book have no welcome and must keep anchoring.
            Belt-and-suspenders: some engines/profiles still sneak a scroll in
            around load (late restoration, anchor timing) despite the two
            guards above — so on homepage loads the viewport is ALSO zeroed
            here and once more when `load` fires. Harmless when already at the
            top; during a welcome the scroll is Lenis-locked anyway, so this
            can never yank a real user interaction. intro.tsx re-zeroes a
            final time right before it measures the hero (the last write
            wins). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('scrollRestoration' in history)history.scrollRestoration='manual';" +
              "if(location.pathname==='/'){" +
              "if(location.hash)history.replaceState(null,'',location.pathname+location.search);" +
              "scrollTo(0,0);" +
              "addEventListener('load',function(){scrollTo(0,0)},{once:true});" +
              "}",
          }}
        />
        {/* Lock the viewport height before first paint (see the "LOCKED, NOT
            RAW svh" note in globals.css). --svh-lock is 1% of the viewport as
            loaded (the small viewport: the bar is showing at load), --lvh-lock
            1% of the large one, probed from `100lvh` with innerHeight as the
            floor. Both are re-measured only when the WIDTH changes (rotation,
            a real window resize) — a phone's bar only ever moves the height,
            and following it is exactly the reflow this exists to stop. A
            non-touch window re-measures on every resize, so a narrow desktop
            window still refits when it's made taller. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement,w=0;" +
              "function lock(){w=innerWidth;var p=document.createElement('div');" +
              "p.style.cssText='position:fixed;top:0;height:100lvh;width:0;visibility:hidden';" +
              "d.appendChild(p);var l=Math.max(p.getBoundingClientRect().height,innerHeight);p.remove();" +
              "d.style.setProperty('--svh-lock',innerHeight/100+'px');" +
              "d.style.setProperty('--lvh-lock',l/100+'px');}" +
              "lock();var fine=matchMedia('(pointer: fine)').matches;" +
              "addEventListener('resize',function(){if(fine||innerWidth!==w)lock();});})();",
          }}
        />
        {/* Stamp the persisted sky mode onto <html> before first paint, so the
            correct --sky-* gradient (globals.css [data-mode]) and cloud palette
            render immediately — no flash of day-blue before hydration. Same
            synchronous-during-parse trick as the scripts around it; falls back to
            'day' on any invalid/blocked storage. Must match MODE_STORAGE_KEY +
            THEME_MODES in lib/theme/palette.ts. */}
        {/* …and retint the browser chrome to that mode's sky in the same breath.
            theme-color can't come from the `viewport` export, which is rendered
            on the server and can't know the persisted mode; left to a static
            value the URL bar reads as a dark band above a bright sky (or vice
            versa) until the user changes mode. The chrome sits at the TOP edge
            on Safari's top-bar layout and the BOTTOM edge on its default
            bottom-bar layout, so one value can't match --sky-top and
            --sky-bottom at once; it follows the bottom stop, for the
            bottom-bar layout (see the `viewport` export above).
            Colours must match PALETTES[*].sky.bottom in lib/theme/palette.ts. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var m=localStorage.getItem('ascnd:mode');m=['sunrise','day','sunset','night'].indexOf(m)>-1?m:'day';}catch(e){m='day';}" +
              "document.documentElement.dataset.mode=m;" +
              // Update in place if Next's metadata tag is already parsed, else
              // create one — this script and the metadata tag are both in <head>
              // and their relative order isn't guaranteed. Either path leaves
              // exactly one EFFECTIVE tag: browsers honour the first matching
              // theme-color, and a created one lands ahead of anything Next
              // appends later.
              "var t=document.querySelector('meta[name=\"theme-color\"]');" +
              "if(!t){t=document.createElement('meta');t.setAttribute('name','theme-color');document.head.appendChild(t);}" +
              "t.setAttribute('content',{sunrise:'#ffe0b8',day:'#9cc9ff',sunset:'#ffbf9c',night:'#2d5688'}[m]);",
          }}
        />
        {/* Arm the on-load reveal before first paint. This runs synchronously
            during HTML parse (the same flash-prevention trick next-themes uses),
            so the `.reveal-armed` hidden state in globals.css applies the instant
            the hero renders — no flash of final-position text before hydration.
            JS-gated by design: no-JS visitors never get the class, so all text
            stays visible. The GSAP timeline (hero-reveal.tsx) then animates it in;
            the cliffs use the same armed state for their drift entrance
            (rock-reveal.tsx). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('reveal-armed');",
          }}
        />
        {/* Adaptive-quality boot: detects refresh rate + GPU strength, picks a
            starting tier, and arms the frame-time watchdog on the shared ticker
            (docs/performance-audit.md §6). Renders nothing. */}
        <QualityController />
        {/* Crossfades the DOM sky (--sky-* vars) when the mode changes; renders
            nothing. Pairs with ThemeRig inside the cloud canvas (same CROSSFADE). */}
        <ThemeDriver />
        {/* Warms the Cal.com embed + booking namespace behind every
            <BookCallButton>, at idle and only on routes that have one. Renders
            nothing. */}
        <CalProvider />
        {/* Skip link — the first thing a keyboard user tabs to on every route.
            Every route marks where its content starts with id="main". */}
        <a href="#main" className="skip-link">
          skip to content
        </a>
        <LenisProvider>
          {/* Two independent fixed layers at the root: the sky backdrop
              (-z-20) and the volumetric clouds (-z-10), with page content
              stacking above both. Both must stay at the root — a blurred
              ancestor would break their `position: fixed`. The cloud layer is
              flag-benched (lib/flags.ts): flipped off, neither cloud canvas
              mounts and no cloud chunk/texture is ever fetched. */}
          <Background />
          {FLAGS.clouds && <CloudLayer />}
          {/* Shared-canvas host (docs/canvas-consolidation-plan.md Phase 1): two
              fixed effect planes (FRONT z-61 / REAR -z-10) that mount a <Canvas>
              only while a feature has registered a view via useSharedView. A
              sibling of the fixed sky layers (never an ancestor with a
              filter/backdrop-filter), and inside LenisProvider so its ticker-end
              advance pump rides the one shared GSAP ticker. With no views
              registered it renders nothing and creates no GL context. */}
          <SharedCanvasHost />
          {children}
          {/* Custom cursor — last child so it paints on top (its glass lens
              samples everything behind it), and a sibling of the fixed sky
              layers so no filter/backdrop-filter ancestor breaks it. Gated to
              real-mouse desktops; renders nothing otherwise. */}
          <Cursor />
          {/* Sky-mode switcher — a fixed left-edge glass rail. Sibling of the
              fixed sky layers (no filter/backdrop-filter ancestor), so it never
              breaks their position:fixed. */}
          <ModeSwitcher />
        </LenisProvider>
        {/* Umami analytics, self-hosted on our VPS (analytics.thecodeman.cloud).
            Replaced Vercel Web Analytics: no monthly event cap, history kept as
            long as we choose, and custom events (data-umami-event) for CTAs.
            Still COOKIELESS (visitors are hashed with a rotating salt), so the
            site needs no consent banner.

            Served from our own origin via the /a/* rewrites in next.config.ts,
            so ad-blockers don't drop it. `data-domains` limits recording to
            production — local dev and Vercel previews send nothing.

            One small deferred script outside LenisProvider: no ticker, loop,
            or GL cost to account for. */}
        {/* Site-wide structured data: the Organization (founders, logo, contact,
            sameAs profiles) and the WebSite, on every route. Per-page nodes
            (Service + FAQPage) are rendered by the pages that show them. See
            lib/seo/structured-data.ts. */}
        <JsonLd data={siteGraph()} />
        <Script
          src="/a/insights.js"
          data-website-id="3c4c3f27-020b-4dac-908d-ebe9da9dc81a"
          data-domains="ascnd.design"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
