// Class lists the Fresh pages share: the checkout (17.45), the order page (18.4),
// the homepage (17.61) and the shop (17.62).

/** A page's heading. */
export const freshPageHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-extrabold tracking-tight text-foreground lg:text-4xl";

const buttonBase =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl px-6 text-base font-bold " +
  "whitespace-nowrap transition-colors duration-150";

/** The main button, in the store's colour. */
export const freshButtonStyles =
  `${buttonBase} bg-store-primary text-surface hover:bg-store-primary-hover`;

/** The second button beside it. */
export const freshOutlineStyles =
  `${buttonBase} border border-store-primary text-store-primary hover:bg-store-band`;

// ── The homepage (17.61) and the shop (17.62) ────────────────

/** The homepage's sections, one under the other with the same space between
    them. */
export const freshSectionsStyles =
  "flex flex-col gap-13 pt-9 pb-14 lg:gap-20 lg:pt-14 lg:pb-24";

/** A section's heading. */
export const freshSectionHeadingStyles =
  "font-heading text-2xl leading-tight font-extrabold tracking-tight text-foreground lg:text-[1.875rem]";

/** A link beside a heading, e.g. "See all 17". */
export const freshLinkStyles =
  "inline-flex min-h-11 shrink-0 items-center text-[15px] font-bold text-store-accent underline " +
  "decoration-1 underline-offset-4 hover:decoration-2";

// Products stand on shelves: nothing between one card and the next, so the
// labels under them join into one long shelf edge (FreshProductCard). The space
// at the sides of a card is taken back here, so photos line up with the page.

/** A list of products. The number of columns is added to it. */
export const freshShelvesStyles = "-mx-1.5 grid grid-cols-2 gap-y-8 sm:-mx-2 lg:gap-y-10";
