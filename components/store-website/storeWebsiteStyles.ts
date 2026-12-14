// Shared class lists for store websites (Phase 16, 16.6, VS17 and VS18).
// Every page and section of a store's website uses these, so the text
// sizes and spacing stay the same everywhere and are changed in one place.
// Plain constants, no code: any component, on the server or in the
// browser, can use them.

// ── Spacing ──────────────────────────────────────────────────

/** Space above and below a page section: 56px on phones, 80px from
    1024px. */
export const sectionSpacing = "py-14 lg:py-20";

/** Space between a section's heading row and its content: 24px, 32px
    from 1024px. */
export const sectionContentSpacing = "mt-6 lg:mt-8";

// ── Text (VS17) ──────────────────────────────────────────────
// Headings use the heading font (Plus Jakarta Sans); the rest uses Inter.

/** The homepage hero's heading: 36px on phones, 56px from 1024px. Lines
    sit close together, as large headings read better that way. */
export const heroHeadingStyles =
  "font-heading text-4xl leading-[1.12] font-bold tracking-[-0.02em] " +
  "lg:text-[56px] lg:leading-[1.08]";

/** A page's main heading: 32px on phones, 40px from 1024px. */
export const pageHeadingStyles =
  "font-heading text-[32px] leading-[1.15] font-bold tracking-[-0.02em] " +
  "text-foreground lg:text-[40px]";

/** A section's heading: 24px on phones, 30px from 1024px. */
export const sectionHeadingStyles =
  "font-heading text-2xl leading-tight font-bold tracking-[-0.01em] " +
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

/** A light grey band behind a whole section, to set it apart. */
export const softBandStyles = "bg-background";
