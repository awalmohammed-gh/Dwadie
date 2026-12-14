import { FooterBrand } from "@/components/layout/FooterBrand";
import { FooterCopyright } from "@/components/layout/FooterCopyright";
import { FooterLinkGroup } from "@/components/layout/FooterLinkGroup";
import { FooterSocialLinks } from "@/components/layout/FooterSocialLinks";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  footerLinkGroups,
  legalLinks,
  officialSocialLinks,
} from "@/lib/footer";

// Server Component (3.32): no state or browser code.
// The site footer. Combines only the approved footer parts: FooterBrand
// (3.28), FooterLinkGroup (3.29), FooterSocialLinks (3.30) and
// FooterCopyright (3.31), inside PageContainer. Its contents come from
// lib/footer.ts. No props: every page shows the same footer.

// ── Styles ───────────────────────────────────────────────────
// Forest green #113F36 across the full width.
const footerStyles = "bg-primary";

// 48px above and below, 64px from 1024px.
const containerSpacing = "py-12 lg:py-16";

//   grid grid-cols-1 gap-10 → phones: brand, then each link group, stacked,
//                             40px apart
//   sm:grid-cols-2          → from 640px: two columns
//   lg:grid-cols-4          → from 1024px: four columns (brand + 3 groups)
const columnStyles = "grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4";

// 24px between the brand text and the social icons (when there are any).
const socialSpacing = "mt-6";

// 48px between the columns and the copyright row.
const copyrightSpacing = "mt-12";

export function Footer() {
  // A <footer> outside <main>, so screen readers list it as the page's
  // "content information" area.
  return (
    <footer className={footerStyles}>
      <PageContainer className={containerSpacing}>
        <div className={columnStyles}>
          {/* Column 1: brand, plus social links once official accounts exist */}
          <div>
            <FooterBrand />
            <FooterSocialLinks links={officialSocialLinks} className={socialSpacing} />
          </div>

          {/* Columns 2 to 4: one per link group. Titles are unique, so they're keys. */}
          {footerLinkGroups.map((group) => (
            <FooterLinkGroup key={group.title} title={group.title} links={group.links} />
          ))}
        </div>

        <FooterCopyright links={legalLinks} className={copyrightSpacing} />
      </PageContainer>
    </footer>
  );
}
