// Class lists the Artisan checkout's parts share (17.55).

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
