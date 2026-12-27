// Class lists the Fresh checkout (17.45) and order page (18.4) share.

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
