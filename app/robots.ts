import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * /robots.txt — generated, so the sitemap URL can never drift from the origin
 * the rest of the metadata uses (both read lib/site.ts).
 *
 * Everything is crawlable: a marketing site with no private routes (the /lab
 * sandboxes live on branch `dev` only). Next's own /_next/static assets are
 * hashed and harmless to crawl.
 *
 * AI crawlers are named explicitly (SEO/GEO roadmap Phase 1). The `*` group
 * already lets them in, so this changes nothing for them today; it records a
 * DECISION: ascnd wants to appear in AI answers and AI search, so both the
 * search/answer bots (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-*)
 * and the training crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-
 * Extended, CCBot) are allowed. To opt out of training only, move the training
 * names into a `disallow: "/"` group — the search bots are separate agents.
 *
 * A bot that matches a named group ignores the `*` group, so every group here
 * must carry the full rule set (it's just `allow: "/"` for now).
 *
 * Checked 2026-12-06: the live site returns 200 to these user agents, so
 * nothing in front of it (Vercel firewall / bot protection) blocks them.
 */
const AI_CRAWLERS = [
  // OpenAI
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google (Gemini / AI training — separate from Googlebot search)
  "Google-Extended",
  // Apple Intelligence
  "Applebot-Extended",
  // Common Crawl (a source for many models)
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
