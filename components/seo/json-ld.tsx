import type { JsonLdNode } from "@/lib/seo/structured-data";

/**
 * Renders schema.org nodes as one `<script type="application/ld+json">` graph.
 *
 * A native <script>, not next/script: JSON-LD is data, not code to load (Next's
 * JSON-LD guide, node_modules/next/dist/docs/01-app/02-guides/json-ld.md). `<`
 * is escaped to < so no string in the payload can close the script tag —
 * all of it is our own constants today, but the escape costs nothing.
 *
 * Server Component: it renders static markup and ships no JS.
 */
export default function JsonLd({ data }: { data: JsonLdNode[] }) {
  const graph = { "@context": "https://schema.org", "@graph": data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
