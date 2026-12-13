import { PageContainer } from "@/components/layout/PageContainer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { authLinks } from "@/lib/navigation";

// Server Component (3.27): no state or browser code.
// The last push before the footer: a dark green panel with a short heading,
// one sentence and a lime "Start selling" button. Centred, little text.
// It's a rounded panel on the cream page rather than a full-width band, so
// it doesn't run into the dark green footer right below it.

type FinalCtaSectionProps = {
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   bg-background   → cream #F7F8F2 around the panel
//   py-16 lg:py-24  → 64px above and below, 96px from 1024px
const sectionStyles = "bg-background py-16 lg:py-24";

//   rounded-3xl     → 24px corners
//   bg-primary      → #113F36
//   px-6 md:px-12   → 24px side padding, 48px from 768px
//   py-8 lg:py-16   → 32px top and bottom on phones and tablets, 64px from
//                     1024px (the brief's mobile and desktop padding)
//   text-center     → everything centred
const panelStyles =
  "rounded-3xl bg-primary px-6 py-8 text-center md:px-12 lg:py-16";

//   mx-auto max-w-160   → at most 640px wide, centred
//   font-heading font-bold
//   text-[2.25rem] lg:text-[2.75rem] → 36px, 44px from 1024px
//   leading-tight       → 1.25 line height
//   text-surface        → white (11.74 : 1 on #113F36)
//   text-balance        → lines of even length
const headingStyles =
  "mx-auto max-w-160 font-heading font-bold " +
  "text-[2.25rem] lg:text-[2.75rem] leading-tight text-surface text-balance";

//   mx-auto mt-4 max-w-120 → 16px below, at most 480px wide, centred
//   text-base md:text-lg   → 16px, 18px from 768px
//   text-primary-soft      → light green #E5EFE9 (9.99 : 1 on #113F36)
const textStyles = "mx-auto mt-4 max-w-120 text-base md:text-lg text-primary-soft";

//   mt-8                     → 32px above the button
//   focus-visible:outline-accent → lime focus outline, which shows on dark
//                              green (the usual green one wouldn't)
const buttonStyles = "mt-8 focus-visible:outline-accent";

export function FinalCtaSection({ className }: FinalCtaSectionProps) {
  const sectionClasses = [sectionStyles, className].filter(Boolean).join(" ");

  // PLACEHOLDER COPY: heading and sentence for the project owner to confirm.
  // The button is the approved ButtonLink, "secondary" variant: lime #D6F36B
  // with #113F36 text.
  return (
    <section aria-labelledby="final-cta-heading" className={sectionClasses}>
      <PageContainer>
        <div className={panelStyles}>
          <h2 id="final-cta-heading" className={headingStyles}>
            Ready to grow your business?
          </h2>
          <p className={textStyles}>
            Create your free storefront in minutes.
          </p>
          <ButtonLink
            href={authLinks.startSelling.href}
            variant="secondary"
            className={buttonStyles}
          >
            {authLinks.startSelling.label}
          </ButtonLink>
        </div>
      </PageContainer>
    </section>
  );
}
