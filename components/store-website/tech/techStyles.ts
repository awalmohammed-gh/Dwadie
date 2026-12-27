// Class lists the Tech homepage sections share (17.33), so their headings,
// links and spacing stay the same.

/** Around the sections after the hero: the space above the first one. */
export const techSectionsStyles = "pt-12 lg:pt-18";

/** Below each section: 48px on phones, 72px from 1024px. Only below, so the
    spaces stay equal whichever sections a store shows. */
export const techSectionSpacing = "pb-12 lg:pb-18";

/** The heading on the left, a link on the right, on one line. */
export const techHeaderRow = "flex items-baseline justify-between gap-4";

/** A section's heading. */
export const techHeadingStyles =
  "font-heading text-[1.375rem] leading-tight font-bold tracking-[-0.02em] " +
  "text-foreground lg:text-[1.75rem]";

/** A link beside a heading, e.g. "Shop all". */
export const techTextLinkStyles =
  "group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover";

/** The small arrow after a link's or a button's words. */
export const techArrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";
