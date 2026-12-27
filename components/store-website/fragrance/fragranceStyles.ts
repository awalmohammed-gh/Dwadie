// Class lists the Fragrance template's parts share, so their headings, links,
// buttons and spacing stay the same on every page.

// ── Spacing ──────────────────────────────────────────────────

/** Above each part of the homepage: 48px on phones, 72px from 1024px. */
export const fragranceSectionSpacing = "pt-12 lg:pt-18";

/** Under the last part, before the strip or the footer. */
export const fragranceLastSpacing = "pb-12 lg:pb-18";

/** From a section's heading to what is under it. */
export const fragranceContentSpacing = "mt-5 lg:mt-7";

// ── Headings and links ───────────────────────────────────────

/** The heading on the left, a link on the right, on one line. */
export const fragranceHeaderRow = "flex items-baseline justify-between gap-4";

/** A page's heading. */
export const fragrancePageHeadingStyles =
  "font-heading text-[2.125rem] leading-[1.08] font-medium tracking-[-0.02em] text-foreground " +
  "lg:text-[2.75rem]";

/** A section's heading. Its colour is the page's, light on the dark bands. */
export const fragranceHeadingStyles =
  "font-heading text-[1.625rem] leading-tight font-medium tracking-[-0.015em] lg:text-[2rem]";

/** A link beside a heading, e.g. "View all". */
export const fragranceTextLinkStyles =
  "group inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm text-[15px] font-medium " +
  "underline-offset-[6px] hover:underline";

/** The small arrow after a link's or a button's words. */
export const fragranceArrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 " +
  "motion-reduce:transition-none";

// ── Buttons ──────────────────────────────────────────────────

const buttonBase =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 " +
  "text-[15px] font-semibold whitespace-nowrap transition-colors duration-150";

/** The main button: bronze, or the vendor's colour. */
export const fragranceButtonStyles =
  `${buttonBase} bg-store-action text-surface hover:bg-store-action-hover ` +
  "disabled:bg-muted disabled:text-muted-foreground";

/** A dark button, for the second most important thing. */
export const fragranceDarkButtonStyles =
  `${buttonBase} bg-store-primary text-surface hover:bg-store-primary-hover`;

/** An outlined button on a light page. */
export const fragranceOutlineStyles =
  `${buttonBase} border border-store-primary/50 text-store-primary hover:border-store-primary ` +
  "hover:bg-store-primary-soft";

/** The main button on a dark part. A vendor's own colour is also the dark
    part's colour, so the button is cream there. */
export function fragranceButtonOnDark(hasOwnColour: boolean): string {
  const colours = hasOwnColour
    ? "bg-store-band text-store-primary hover:bg-surface"
    : "bg-store-action text-surface hover:bg-store-action-hover";
  return `${buttonBase} ${colours} focus-visible:outline-surface`;
}
