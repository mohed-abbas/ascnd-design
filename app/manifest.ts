import type { MetadataRoute } from "next";
import { SITE_META_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { DEFAULT_MODE, PALETTES } from "@/lib/theme/palette";

/**
 * Web app manifest (/manifest.webmanifest). A marketing site, not an installable
 * app, so `display: "browser"` — this exists for the share/bookmark/home-screen
 * name and colours, not to fake an app shell.
 *
 * The colours are the same sky the `viewport` themeColor uses (layout.tsx), so
 * the browser chrome matches the page before any JS runs. Icons reuse the
 * existing file-convention icons (app/icon.svg, app/apple-icon.png) rather than
 * a second copy of the mark; regenerate them when the wordmark changes.
 */
export default function manifest(): MetadataRoute.Manifest {
  const sky = PALETTES[DEFAULT_MODE].sky.bottom;
  return {
    name: `${SITE_NAME} — ${SITE_TAGLINE}`,
    short_name: SITE_NAME,
    description: SITE_META_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: sky,
    theme_color: sky,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
