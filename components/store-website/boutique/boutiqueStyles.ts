// Class lists the Boutique template's parts share (17.32), so their headings,
// links, buttons, fields and spacing stay the same.

/** Above and below a section of the homepage. Two sections share the space
    between them. */
export const boutiqueSectionSpacing = "py-4 lg:py-5";

/** A section's heading on the homepage, in the serif font. */
export const boutiqueSectionHeadingStyles =
  "font-heading text-[1.625rem] leading-[1.1] font-medium tracking-[-0.025em] text-balance " +
  "wrap-break-word text-foreground xl:text-[2.125rem]";

/** The heading of a page: large and light, in the serif font. */
export const boutiqueHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-normal tracking-[-0.02em] " +
  "text-foreground lg:text-[2.75rem]";

/** A link beside a heading, e.g. "Shop all". */
export const boutiqueTextLinkStyles =
  "inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-store-action " +
  "underline underline-offset-[6px] transition-colors duration-150 " +
  "hover:text-store-action-hover hover:decoration-2";

/** A small light button, on the store's colour or on a photo. */
export const boutiqueLightButtonStyles =
  "inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-sm bg-store-page px-4.5 text-sm " +
  "font-semibold text-store-action transition-colors duration-150 hover:bg-surface";

/** An arrow after a link's words. It moves with the "group" around it. */
export const boutiqueArrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

/** The main button, in the store's colour. */
export const boutiqueButtonStyles =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-store-action px-7 " +
  "text-[15px] font-semibold whitespace-nowrap text-surface transition-colors duration-150 " +
  "hover:bg-store-action-hover";

// ── The spread ───────────────────────────────────────────────
//
// The checkout (17.54) and the order page (18.4) are laid out like an open
// lookbook: photos on the left page, words on the right one. Their outer edges
// line up with the rest of the website (StoreContainer: --store-width wide,
// 48px inside it). The element around the spread is a "@container".

export const boutiqueSpreadStyles = "grid grid-cols-1 lg:grid-cols-2";

export const boutiquePhotoPageStyles =
  "min-w-0 bg-store-band px-4 pt-3 pb-6 sm:px-5 " +
  "lg:pt-0 lg:pb-0 lg:pr-10 lg:pl-8 xl:pr-14 xl:pl-[max(3rem,calc((100cqw-var(--store-width,82.5rem))/2+3rem))]";

export const boutiqueFormPageStyles =
  "min-w-0 px-4 pt-9 sm:px-5 " +
  "lg:pt-12 lg:pb-20 lg:pr-8 lg:pl-10 " +
  "xl:pr-[max(3rem,calc((100cqw-var(--store-width,82.5rem))/2+3rem))] xl:pl-14";

/** The boxes to fill in, each on a thin line in place of a box (17.54). It is
    set once, on the form, and restyles the shared fields (data-field):
      at rest     a thin warm grey line
      mouse over  a dark line
      in use      a thicker line in the store's colour
      a mistake   a red line
    The phone number's country code starts at the line's edge too. Boxes the
    keyboard moves to stop above the bar at the bottom of a phone. The last
    line keeps the browser's blue off the boxes it fills in itself. */
export const boutiqueFieldStyles =
  "[--color-input:#857a70] [&_label]:mb-0 " +
  "[&_[data-field]]:rounded-none [&_[data-field]]:border-0 [&_[data-field]]:border-b " +
  "[&_[data-field]]:bg-transparent [&_[data-field]]:transition-[border-color,box-shadow] " +
  "[&_:is(input,select,textarea)[data-field]]:px-0 [&_select[data-field]+svg]:right-0 " +
  "[&_textarea]:block [&_textarea]:min-h-12 " +
  "[&_div[data-field]>div]:pl-0 " +
  "[&_[data-field]:hover:not(:focus-within,.border-error)]:border-foreground " +
  "[&_[data-field]:focus-within]:border-store-action [&_[data-field]:focus-within]:outline-hidden " +
  "[&_[data-field]:focus-within]:shadow-[0_1px_0_0_var(--color-store-action)] " +
  "[&_[data-field].border-error:focus-within]:border-error " +
  "[&_[data-field].border-error:focus-within]:shadow-[0_1px_0_0_var(--color-error)] " +
  "max-lg:[&_:is(input,select,textarea,button)]:scroll-mb-32 " +
  "[&_input:autofill]:[transition:background-color_0s_99999s]";
