import {
  LegalSection,
  ProsePage,
} from "@/components/sections/legal/legal-page";
import {
  ContentClose,
  ContentFaqs,
  ContentSections,
} from "@/components/sections/content/content-blocks";
import {
  COMPARE_PAGE,
  COMPARE_PATH,
} from "@/components/sections/content/content-pages";
import CompareTable from "@/components/sections/content/compare-table";
import JsonLd from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { articleNode, faqPage } from "@/lib/seo/structured-data";

export const metadata = pageMetadata({
  title: COMPARE_PAGE.metaTitle,
  description: COMPARE_PAGE.description,
  path: COMPARE_PATH,
});

/**
 * The comparison page (SEO/GEO roadmap Phase 2): the homepage comparison
 * table, explained. Copy and the reasoning behind it are in
 * components/sections/content/content-pages.ts (COMPARE_PAGE); the table is
 * the homepage's own data (comparison-data.ts).
 */
export default function ComparePage() {
  return (
    <>
      <ProsePage title={COMPARE_PAGE.title} subline={COMPARE_PAGE.summary}>
        <ContentSections sections={COMPARE_PAGE.lead} />
        <LegalSection heading="side by side">
          <CompareTable />
        </LegalSection>
        <ContentSections sections={COMPARE_PAGE.sections} />
        <ContentFaqs faqs={COMPARE_PAGE.faqs} />
        <ContentClose currentPath={COMPARE_PATH} />
      </ProsePage>

      <JsonLd
        data={[
          articleNode({
            path: COMPARE_PATH,
            headline: COMPARE_PAGE.title,
            description: COMPARE_PAGE.summary,
            datePublished: COMPARE_PAGE.published,
            dateModified: COMPARE_PAGE.modified,
          }),
          faqPage(COMPARE_PAGE.faqs, COMPARE_PATH),
        ]}
      />
    </>
  );
}
