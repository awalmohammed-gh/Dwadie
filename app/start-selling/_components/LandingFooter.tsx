import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { PageContainer } from "@/components/layout/PageContainer";
import { copyrightYear, legalLinks } from "@/lib/footer";
import { landingSectionLinks } from "@/lib/navigation";

// The homepage footer (3.43). On the page gradient, in three columns from 768px:
//   left    the logo and a one-line tagline
//   middle  links to the homepage sections (the same list as the navbar)
//   right   the legal links and the copyright line
// Stacked on phones. Server Component. Homepage only, so it stays in
// app/_components/ (rule S2, FTT5); other pages will use the approved Footer.
//
// No social links (FTT1): Dwadie has no official accounts yet, and the
// footer never links to accounts that don't exist (3.30). Once they exist,
// this light footer needs social icons coloured for a light background.
//
// Placeholder copy (R9): the tagline's "African small businesses".

// ── Styles ───────────────────────────────────────────────────

// The footer: no background of its own, so the page's one gradient ends
// behind it (3.48, PBG2). The faint line along the top marks where it
// starts. 40px above and below.
const footerStyles = "border-t border-border/80 py-10";

// Three columns from 768px: the outer two share the spare width, the middle
// one is as wide as its links. Stacked, 32px apart, on phones.
const columnsStyles = "grid grid-cols-1 items-start gap-8 md:grid-cols-[1fr_auto_1fr]";

// Left: the approved Logo (green, about 100px wide, in a 44px tall link),
// then the tagline. The logo's 44px link already leaves room under the
// letters, so the tagline needs no extra margin.
const taglineStyles = "max-w-52 text-xs leading-relaxed text-muted-foreground";

// The middle and right columns start 12px down from 768px, so their first
// line sits level with the middle of the 44px logo.
const sideColumnOffset = "md:pt-3";

// Middle: the section links in a row, wrapping if needed.
const sectionLinkListStyles =
  "flex flex-wrap items-center gap-6 text-xs font-medium text-foreground/80 sm:gap-8 sm:text-sm";

// Right: legal links, then the copyright line, 12px apart; lined up on the
// right from 768px.
const rightColumnStyles = `flex flex-col gap-3 md:items-end ${sideColumnOffset}`;
const legalLinkListStyles =
  "flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-foreground/80";
const copyrightStyles = "text-xs text-muted-foreground";

// Every link: dark grey text (7.71:1 on the pale green), green on hover.
// rounded-sm shapes the focus outline.
const linkStyles = "rounded-sm transition-colors hover:text-primary";

export function LandingFooter() {
  return (
    <footer className={footerStyles}>
      <PageContainer>
        <div className={columnsStyles}>
          <div>
            <Logo colour="green" size="sm" />
            <p className={taglineStyles}>
              The simple storefront for African small businesses.
            </p>
          </div>

          {/* The same section links as the navbar (FTT3). */}
          <nav aria-label="Footer" className={sideColumnOffset}>
            {/* role="list" keeps the list for Safari's screen reader, which
                drops it from lists styled without bullets. */}
            <ul role="list" className={sectionLinkListStyles}>
              {landingSectionLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal links and copyright from lib/footer.ts (FTT4). */}
          <div className={rightColumnStyles}>
            <ul role="list" className={legalLinkListStyles}>
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className={copyrightStyles}>© {copyrightYear} Dwadie. All rights reserved.</p>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}
