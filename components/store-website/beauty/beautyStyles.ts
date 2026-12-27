// Class lists the Beauty template's parts share (17.35), so their headings,
// links, buttons and spacing stay the same on every page.

// ── Spacing ──────────────────────────────────────────────────

/** Between the homepage's sections: 56px on phones, 80px from 1024px. */
export const beautySectionsStyles = "flex flex-col gap-14 lg:gap-20";

/** From a section's heading to what is under it: 20px, 28px from 1024px. */
export const beautyContentSpacing = "mt-5 lg:mt-7";

// ── Headings and links ───────────────────────────────────────

/** The heading on the left, a link on the right, on one line. */
export const beautyHeaderRow = "flex items-baseline justify-between gap-4";

/** A page's heading. */
export const beautyPageHeadingStyles =
  "font-heading text-[2rem] leading-[1.1] font-semibold tracking-[-0.02em] text-foreground " +
  "lg:text-[2.5rem]";

/** A section's heading. */
export const beautyHeadingStyles =
  "font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-store-primary " +
  "lg:text-[1.875rem]";

/** A link beside a heading, e.g. "Shop all". */
export const beautyTextLinkStyles =
  "group inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm text-[15px] font-medium " +
  "text-store-primary underline-offset-[6px] hover:underline";

/** The small arrow after a link's or a button's words. */
export const beautyArrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 " +
  "motion-reduce:transition-none";

// ── Buttons ──────────────────────────────────────────────────

const buttonBase =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 " +
  "text-[15px] font-semibold whitespace-nowrap transition-colors duration-150";

/** The main button, in the store's colour. */
export const beautyButtonStyles =
  `${buttonBase} bg-store-primary text-surface hover:bg-store-primary-hover ` +
  "disabled:bg-muted disabled:text-muted-foreground";

/** An outlined button on a light page. */
export const beautyOutlineStyles =
  `${buttonBase} border border-store-primary text-store-primary hover:bg-store-primary-soft ` +
  "disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent";

/** A blush button on the store's colour. It shows on any colour a vendor
    chooses. */
export const beautyBlushButtonStyles =
  `${buttonBase} bg-store-band text-store-primary hover:bg-surface focus-visible:outline-surface`;

/** An outlined button on the store's colour. */
export const beautyOutlineOnDarkStyles =
  `${buttonBase} border border-surface/45 text-surface hover:border-surface hover:bg-surface/10 ` +
  "focus-visible:outline-surface";
