import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProsePage } from "@/components/sections/legal/legal-page";
import {
  ContentClose,
  ContentFaqs,
  ContentSections,
} from "@/components/sections/content/content-blocks";
import { SERVICE_PAGES } from "@/components/sections/content/content-pages";
import JsonLd from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { faqPage, servicePageNode } from "@/lib/seo/structured-data";

/**
 * /services/[slug] — one page per service (SEO/GEO roadmap Phase 2). Copy and
 * the rules for it live in components/sections/content/content-pages.ts.
 *
 * Fully static: every slug is generated at build time, and anything else 404s
 * (dynamicParams = false) rather than rendering on demand.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

function findPage(slug: string) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/services/${page.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const page = findPage((await params).slug);
  if (!page) notFound();
  const path = `/services/${page.slug}`;

  return (
    <>
      <ProsePage title={page.title} subline={page.summary}>
        <ContentSections sections={page.sections} />
        <ContentFaqs faqs={page.faqs} />
        <ContentClose currentPath={path} />
      </ProsePage>

      <JsonLd
        data={[
          servicePageNode({
            path,
            name: page.title,
            serviceType: page.serviceType,
            description: page.summary,
          }),
          faqPage(page.faqs, path),
        ]}
      />
    </>
  );
}
