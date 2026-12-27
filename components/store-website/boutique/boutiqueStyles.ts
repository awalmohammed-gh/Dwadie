// Class lists the Boutique homepage sections share (17.32), so their
// headings, links and spacing stay the same.

/** 56px above and below a section on phones, 88px from 1024px. */
export const boutiqueSectionSpacing = "py-14 lg:py-22";

/** The heading on the left, a link on the right, on one line. */
export const boutiqueHeaderRow = "flex items-baseline justify-between gap-4";

/** A section's heading: large and light, in the serif font. */
export const boutiqueHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-normal tracking-[-0.02em] " +
  "text-foreground lg:text-[2.75rem]";

/** A link beside a heading, e.g. "Shop all". */
export const boutiqueTextLinkStyles =
  "inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-store-action " +
  "underline underline-offset-[6px] transition-colors duration-150 " +
  "hover:text-store-action-hover hover:decoration-2";
