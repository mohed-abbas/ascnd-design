import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

/**
 * Metadata for an interior page: leaf title (the root layout's template adds
 * " | ascnd"), description, canonical, and the Open Graph / Twitter copies.
 *
 * Next merges metadata SHALLOWLY, so a page that sets `openGraph` replaces the
 * layout's object wholesale — which is why siteName/type are restated here and
 * why the OG/Twitter titles carry the full " | ascnd" string themselves (the
 * template only applies to `title`). The OG image is inherited from
 * app/opengraph-image.tsx.
 *
 * Used by the SEO content pages (/services/*, /compare/*). The older routes
 * spell the same object out inline.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: { title: fullTitle, description },
  };
}
