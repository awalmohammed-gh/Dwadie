import { Logo } from "@/components/layout/Logo";

// Server Component (3.28): no state or browser code.
// The footer's first block: the white Dwadie logo and a one-sentence
// description, at most 280px wide. Reuses the approved Logo (3.1) in its
// "white" colour, unchanged.

type FooterBrandProps = {
  /** For layout only (outer spacing), e.g. from the footer (3.32). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
// At most 280px wide, so the sentence wraps into a short, tidy block.
const brandStyles = "max-w-70";

//   mt-4                  → 16px under the logo
//   text-sm leading-relaxed → 14px, 1.625 line height
//   text-primary-soft/80  → muted light green: #E5EFE9 at 80%, which shows
//                           as about #BBCCC5 on #113F36 (7.02 : 1)
const descriptionStyles = "mt-4 text-sm leading-relaxed text-primary-soft/80";

export function FooterBrand({ className }: FooterBrandProps) {
  const brandClasses = [brandStyles, className].filter(Boolean).join(" ");

  // PLACEHOLDER COPY: the description, for the project owner to confirm.
  return (
    <div className={brandClasses}>
      <Logo colour="white" />
      <p className={descriptionStyles}>
        Dwadie helps Ghanaian small businesses sell online with their own
        storefront and orders on WhatsApp.
      </p>
    </div>
  );
}
