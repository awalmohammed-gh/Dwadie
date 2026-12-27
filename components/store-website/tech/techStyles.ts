// Class lists the Tech template's parts share (17.33, 17.34), so their
// headings, links, buttons and spacing stay the same.

/** Between the homepage's sections, the opening included: 28px on phones,
    40px from 1024px. */
export const techSectionsStyles = "flex flex-col gap-7 pt-7 pb-14 lg:gap-10 lg:pt-10 lg:pb-20";

/** The heading on the left, a link on the right, on one line. */
export const techHeaderRow = "flex items-baseline justify-between gap-4";

/** A section's heading. */
export const techHeadingStyles =
  "font-heading text-[1.375rem] leading-tight font-bold tracking-[-0.02em] " +
  "text-foreground lg:text-[1.625rem]";

/** A link beside a heading, e.g. "Shop all". */
export const techTextLinkStyles =
  "group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover";

/** The small arrow after a link's or a button's words. */
export const techArrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

/** The shape of a banner's button: 44px tall. */
export const techButtonBase =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-5 " +
  "text-[15px] font-semibold whitespace-nowrap transition-colors duration-150";

/** A white button, for the store's main colour and other dark tiles. It
    shows on any colour a vendor chooses. */
export const techWhiteButtonStyles =
  `${techButtonBase} bg-surface text-store-action hover:bg-store-band ` +
  "focus-visible:outline-surface";

/** An outlined button on a dark tile. */
export const techOutlineOnDarkStyles =
  `${techButtonBase} border border-surface/45 text-surface hover:border-surface ` +
  "hover:bg-surface/10 focus-visible:outline-surface";

// ── The checkout and the order page ──────────────────────────

/** A page's heading. */
export const techPageHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-extrabold tracking-[-0.02em] text-foreground lg:text-4xl";

/** The steps or details on the left, the dark order panel on the right. */
export const techCheckoutLayoutStyles =
  "flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start lg:gap-8 " +
  "xl:grid-cols-[minmax(0,1fr)_27rem]";

const techTallButtonBase =
  "inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-control px-7 text-base " +
  "font-bold transition-colors duration-150 sm:w-auto";

/** The main button, 52px tall and as wide as a phone. */
export const techCheckoutButtonStyles =
  `${techTallButtonBase} bg-store-action text-surface hover:bg-store-action-hover`;

/** The second button beside it. */
export const techCheckoutOutlineStyles =
  `${techTallButtonBase} border border-store-action text-store-action hover:bg-store-action-soft`;

// ── Words beside a photo ─────────────────────────────────────

/** Laid over a photo's left side, so the photo melts into its tile and the
    words stay easy to read whichever photo a vendor uploads. The tile's
    colour comes from techTileColours. */
export const techFadeStyles =
  "pointer-events-none absolute inset-0 bg-linear-to-r via-30% to-transparent to-70%";

export type TechTileColour = "main" | "charcoal" | "grey" | "tint";

/** The colours a banner tile can have: its background and words, and the
    same colour for the fade. */
export const techTileColours: Record<TechTileColour, { tile: string; fade: string }> = {
  main: {
    tile: "bg-store-primary text-surface",
    fade: "from-store-primary via-store-primary/90",
  },
  charcoal: {
    tile: "bg-[#3d342d] text-surface",
    fade: "from-[#3d342d] via-[#3d342d]/90",
  },
  grey: {
    tile: "bg-store-band text-foreground",
    fade: "from-store-band via-store-band/90",
  },
  tint: {
    tile: "bg-store-action-soft text-foreground",
    fade: "from-store-action-soft via-store-action-soft/90",
  },
};
