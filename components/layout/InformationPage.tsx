import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { MarketplaceTopBar } from "@/components/marketplace/MarketplaceTopBar";
import type { SitePage } from "@/lib/types";

// One of Dwadie's information pages (about, contact, help and the legal
// pages): the plain Dwadie bar, a title and summary, the titled parts, and
// the site footer. The words come from lib/site-pages.ts.
//
// Server Component: no state.

type InformationPageProps = {
  page: SitePage;
};

// ── Styles ───────────────────────────────────────────────────

const pageSpacing = "py-10 lg:py-16";

// At most about 70 letters wide, so lines stay easy to read.
const articleStyles = "max-w-180";
const titleStyles = "font-heading text-3xl font-bold text-foreground lg:text-4xl";
const summaryStyles = "mt-4 text-lg leading-8 text-foreground";
const sectionStyles = "mt-10";
const sectionHeadingStyles = "font-heading text-xl font-semibold text-foreground";
const paragraphStyles = "mt-3 text-base leading-7 text-muted-foreground";

// "Browse the marketplace": green, 44px tall so it is easy to tap.
const linkStyles =
  "mt-2 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-primary " +
  "underline underline-offset-4 hover:no-underline";

export function InformationPage({ page }: InformationPageProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface">
      <MarketplaceTopBar />

      <main className="flex-1">
        <PageContainer className={pageSpacing}>
          <article className={articleStyles}>
            <h1 className={titleStyles}>{page.title}</h1>
            <p className={summaryStyles}>{page.summary}</p>

            {page.sections.map((section) => (
              <section key={section.heading} className={sectionStyles}>
                <h2 className={sectionHeadingStyles}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={paragraphStyles}>
                    {paragraph}
                  </p>
                ))}
                {section.link !== undefined && (
                  <Link href={section.link.href} className={linkStyles}>
                    {section.link.label}
                  </Link>
                )}
              </section>
            ))}
          </article>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
