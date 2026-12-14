import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { authLinks } from "@/lib/navigation";

// Landing page section 7 (3.42): the final call to action. A dark green
// rounded panel: the question and one sentence on the left, the lime
// "Start selling" button and a small note on the right. Stacked on phones,
// side by side from 768px. Server Component.
//
// Placeholder copy (CTT4, R9): "in 5 minutes", "No credit card required" and
// "Free forever starter plan" stay until the project owner confirms them
// (see R9 in DEVELOPMENT_PROGRESS.md).

// ── Styles ───────────────────────────────────────────────────

// The section: 48px above and below (56px from 640px).
const sectionStyles = "py-12 sm:py-14";

// The panel: dark green, 16px corners, medium shadow. Stacked and lined up
// on the left on phones; from 768px a row, both sides vertically centred.
const panelStyles =
  "flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary px-6 py-7 " +
  "shadow-md sm:px-10 sm:py-8 md:flex-row md:items-center";

// White heading; pale green sentence under it (8.41:1 on the dark green).
const headingStyles =
  "font-heading text-xl font-extrabold tracking-[-0.015em] text-surface sm:text-2xl";
const sentenceStyles = "mt-1.5 text-sm text-primary-soft/90";

// The button and its note: lined up on the left on phones, on the right
// from 768px.
const actionSideStyles = "flex flex-col items-start md:items-end";

// The approved ButtonLink, lime (secondary), with these additions (CTT1):
//   gap-2                         → 8px between the text and the arrow
//   shadow-xs                     → a small shadow, as before
//   focus-visible:outline-accent  → lime focus outline, which shows on the
//                                   dark green (as in FinalCtaSection, 3.27)
const buttonStyles = "gap-2 shadow-xs focus-visible:outline-accent";
const arrowStyles = "size-4";

// The small note under the button (6.36:1 on the dark green).
const noteStyles = "mt-2 text-[11px] text-primary-soft/75";

export function LandingCtaBanner() {
  return (
    <section aria-labelledby="final-cta-heading" className={sectionStyles}>
      <PageContainer>
        <div className={panelStyles}>
          <div>
            <h2 id="final-cta-heading" className={headingStyles}>
              Ready to launch your online store today?
            </h2>
            <p className={sentenceStyles}>
              Set up your store in 5 minutes and start receiving orders on WhatsApp.
            </p>
          </div>

          <div className={actionSideStyles}>
            {/* Label and address from lib/navigation.ts, like the hero (CTT2). */}
            <ButtonLink
              href={authLinks.startSelling.href}
              variant="secondary"
              className={buttonStyles}
            >
              {authLinks.startSelling.label}
              <ArrowRight aria-hidden="true" className={arrowStyles} />
            </ButtonLink>
            <p className={noteStyles}>No credit card required · Free forever starter plan</p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
