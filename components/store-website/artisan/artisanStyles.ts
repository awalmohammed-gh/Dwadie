// Class lists the Artisan pages share: the checkout (17.55), the order page (18.4),
// the homepage (17.59) and the shop (17.60).

/** Around the card. Phones: it reaches the screen's edges. Wider: it stands on
    the page's cream. */
export const artisanPageStyles = "sm:px-5 sm:py-10 lg:py-16";

/** The white order card, 760px wide at most. */
export const artisanCardStyles =
  "mx-auto max-w-[47.5rem] bg-surface " +
  "sm:shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_18px_40px_-28px_rgb(0_0_0/0.35)]";

export const artisanPageHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-semibold tracking-[-0.01em] text-foreground " +
  "lg:text-[2.5rem]";

/** The main button, in the store's colour. */
export const artisanButtonStyles =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-lg bg-store-action px-7 " +
  "text-base font-semibold whitespace-nowrap text-surface transition-colors duration-150 " +
  "hover:bg-store-action-hover";

/** A link in the store's colour, e.g. "Edit cart". */
export const artisanTextLinkStyles =
  "inline-flex min-h-11 shrink-0 items-center text-[15px] font-semibold text-store-action " +
  "underline underline-offset-4 transition-colors duration-150 " +
  "hover:text-store-action-hover hover:decoration-2";

/** The card's space at its sides: 16px on phones, 32px, then 56px. */
export const artisanCardSides = "px-4 sm:px-8 lg:px-14";

/** The line of dots that a handwritten order has, in the store's own band
    colour made darker. */
export const artisanDots = "border-dotted border-foreground/30";

/** The boxes to fill in, in the page's cream on the white card. It is set
    once, on the form, and restyles the shared fields (data-field):
      at rest     a thin warm line
      mouse over  a dark line
      in use      a line in the store's colour, twice as thick
      a mistake   a red line
    Boxes the keyboard moves to stop above the bar at the bottom of a phone.
    The last line keeps the browser's blue off the boxes it fills in itself. */
export const artisanFieldStyles =
  "[--color-input:#8b8371] " +
  "[&_[data-field]]:rounded-lg [&_[data-field]]:bg-store-page " +
  "[&_[data-field]]:transition-[border-color,box-shadow] " +
  "[&_[data-field]:hover:not(:focus-within,.border-error)]:border-foreground/70 " +
  "[&_[data-field]:focus-within]:border-store-action [&_[data-field]:focus-within]:outline-hidden " +
  "[&_[data-field]:focus-within]:shadow-[inset_0_0_0_1px_var(--color-store-action)] " +
  "[&_[data-field].border-error:focus-within]:border-error " +
  "[&_[data-field].border-error:focus-within]:shadow-[inset_0_0_0_1px_var(--color-error)] " +
  "max-lg:[&_:is(input,select,textarea,button)]:scroll-mb-32 " +
  "[&_input:autofill]:[transition:background-color_0s_99999s]";

// ── The homepage (17.59) and the shop (17.60) ────────────────

/** The homepage's sections, one under the other with the same space between
    them. */
export const artisanSectionsStyles = "flex flex-col gap-13 py-11 lg:gap-20 lg:py-16";

/** A section's heading, in the serif font. */
export const artisanSectionHeadingStyles =
  "font-heading text-[1.625rem] leading-tight font-semibold tracking-[-0.01em] lg:text-[2.125rem]";
