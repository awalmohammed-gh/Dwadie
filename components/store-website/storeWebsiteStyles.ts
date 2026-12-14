// Shared class lists for store websites (Phase 16, 16.6, VS17 and VS18).
// Every page and section of a store's website uses these, so the text
// sizes and spacing stay the same everywhere and are changed in one place.
// Plain constants, no code: any component, on the server or in the
// browser, can use them.

// ── Spacing ──────────────────────────────────────────────────

/** Vertical breathing room above and below a major website section:
    64px on mobile and 96px from 1024px, giving every template a spacious,
    professional e-commerce rhythm. */
export const sectionSpacing = "py-16 lg:py-24";

/** Space between a section's heading row and its card grid:
    32px on mobile and 40px from 1024px. */
export const sectionContentSpacing = "mt-8 lg:mt-10";

// ── Text (VS17) ──────────────────────────────────────────────
// Headings use the heading font; the rest uses Inter. On a store website
// the heading font is the serif Fraunces (16.42), set by StoreTheme. A
// serif reads best a little lighter and with normal letter spacing, so
// headings are semibold rather than bold.

/** The homepage hero's heading: 36px on phones, 56px from 1024px. Lines
    sit close together, as large headings read better that way. */
export const heroHeadingStyles =
  "font-heading text-4xl leading-[1.12] font-semibold tracking-[-0.01em] " +
  "lg:text-[56px] lg:leading-[1.08]";

/** A page's main heading: 32px on phones, 40px from 1024px. */
export const pageHeadingStyles =
  "font-heading text-[32px] leading-[1.15] font-semibold tracking-[-0.01em] " +
  "text-foreground lg:text-[40px]";

/** A section's heading: 24px on phones, 30px from 1024px. */
export const sectionHeadingStyles =
  "font-heading text-2xl leading-tight font-semibold " +
  "text-foreground lg:text-[30px]";

/** Body text: 16px with roomy lines, near black. */
export const bodyTextStyles = "text-base leading-7 text-foreground";

/** Body text in grey, for introductions under headings. */
export const mutedBodyTextStyles = "text-base leading-7 text-muted-foreground";

/** Supporting text: 13px grey, for small notes and labels. */
export const supportingTextStyles = "text-[13px] leading-5 text-muted-foreground";

/** A link inside text: the store's primary colour, underlined, darker on
    hover. */
export const textLinkStyles =
  "font-semibold text-store-primary underline underline-offset-4 " +
  "hover:text-store-primary-hover";

// ── Surfaces (VS18) ──────────────────────────────────────────

/** A white card: 1px light border and 12px corners, no shadow. */
export const cardStyles = "rounded-xl border border-border bg-surface";

/** A deeper cream band behind a whole section, to set it apart from the
    cream page (16.42). */
export const softBandStyles = "bg-store-band";

// ── Buttons on the store's colour or a dark photo (16.46, 16.50) ─────
// Plain links styled as buttons, the same size and shape as the approved
// ButtonLink (48px tall, the control corners), in white so they show on
// a dark background. ButtonLink's own colours cannot be swapped for white
// without two background classes fighting, so these are separate.
// The white outline shows keyboard focus on the dark background.

const darkBackgroundButtonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control border " +
  "px-5 py-3 text-center text-sm font-semibold transition-colors duration-150 " +
  "focus-visible:outline-surface";

/** The main button on a dark background: white, the store's colour as
    text, a pale tint of it on hover. */
export const lightButtonStyles =
  `${darkBackgroundButtonBase} border-transparent bg-surface text-store-primary ` +
  "hover:bg-store-primary-soft";

/** The quieter button beside it: a white outline and white text, a faint
    white wash on hover. */
export const lightOutlineButtonStyles =
  `${darkBackgroundButtonBase} border-surface bg-transparent text-surface ` +
  "hover:bg-surface/10";
