import BookCallButton from "@/components/ui/book-call-button";
import Button from "@/components/ui/button";
import {
  LegalItem,
  LegalLink,
  LegalList,
  LegalP,
  LegalSection,
} from "@/components/sections/legal/legal-page";
import { INTRO_CALL_LABEL } from "@/lib/cal/embed";
import {
  CONTENT_PAGES,
  type ContentBlock,
  type ContentFaq,
  type ContentSection,
} from "./content-pages";

/**
 * Renderers for the SEO content pages, built on the legal prose primitives so
 * they read as the same family of document (see ProsePage in
 * components/sections/legal/legal-page.tsx). No design source: these use the
 * existing tokens only, like the legal pages.
 */

function Block({ block }: { block: ContentBlock }) {
  if (typeof block === "string") return <LegalP>{block}</LegalP>;
  return (
    <LegalList>
      {block.list.map((item) => (
        <LegalItem key={item}>{item}</LegalItem>
      ))}
    </LegalList>
  );
}

export function ContentSections({
  sections,
}: {
  sections: readonly ContentSection[];
}) {
  return sections.map(({ heading, body }) => (
    <LegalSection key={heading} heading={heading}>
      {body.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </LegalSection>
  ));
}

/**
 * The page's questions. Visible Q&A, mirrored one-for-one by the FAQPage
 * JSON-LD the route emits from the same array.
 */
export function ContentFaqs({ faqs }: { faqs: readonly ContentFaq[] }) {
  return (
    <LegalSection heading="questions">
      <dl className="flex flex-col gap-[24px]">
        {faqs.map(({ question, answer }) => (
          <div key={question} className="flex flex-col gap-[8px]">
            <dt className="text-body font-medium leading-[1.5] tracking-[0.02em] text-white">
              {question}
            </dt>
            <dd className="text-body font-light leading-[1.7] tracking-[0.02em] text-white/90">
              {answer}
            </dd>
          </div>
        ))}
      </dl>
    </LegalSection>
  );
}

/**
 * The close of every content page: the two CTAs the rest of the site uses
 * (pricing + the Cal.com intro-call modal), then links to the other content
 * pages so each one is reachable from the others.
 */
export function ContentClose({ currentPath }: { currentPath: string }) {
  const related = CONTENT_PAGES.filter(({ path }) => path !== currentPath);
  return (
    <>
      <LegalSection heading="work with ascnd">
        <LegalP>
          See both plans in detail, or book a 15-minute intro call and tell us
          what you&rsquo;re working on.
        </LegalP>
        <div className="mt-[8px] flex items-center gap-[16px] max-md:flex-col max-md:items-stretch max-md:gap-[12px]">
          <Button variant="solid" href="/pricing">
            see pricing
          </Button>
          <BookCallButton>{INTRO_CALL_LABEL}</BookCallButton>
        </div>
      </LegalSection>

      <LegalSection heading="related">
        <LegalList>
          {related.map(({ path, label }) => (
            <LegalItem key={path}>
              <LegalLink href={path}>{label}</LegalLink>
            </LegalItem>
          ))}
        </LegalList>
      </LegalSection>
    </>
  );
}
