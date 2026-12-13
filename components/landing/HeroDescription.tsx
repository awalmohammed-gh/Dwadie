// Server Component (HDT1): no state, events or browser code, so it adds no
// JavaScript to the page.
// The short paragraph under the hero heading (3.9). It explains what Dwadie
// does for a business: a storefront, and orders that come in on WhatsApp.
// It's plain text, not interactive.

type HeroDescriptionProps = {
  /** For layout only (outer spacing), e.g. from the hero section (3.13). */
  className?: string;
};

// ── Styles (HDT2) ────────────────────────────────────────────
// Font: Inter at weight 400 is already the site's default, so no font classes.
//
//   Size (HD3):
//     text-base            → 16px on mobile
//     md:text-lg           → 18px from 768px
//
//   leading-[1.65]         → line height 1.65 at both sizes; set explicitly,
//                            because text-base and text-lg bring their own
//   text-muted-foreground  → #64756C. 4.57 : 1 on the hero's #F7F8F2, which
//                            passes AA (4.5 : 1) but only just. Don't use this
//                            colour on a darker background than #F7F8F2.
//   max-w-125              → at most 500px wide (HD4)
//   text-pretty            → avoids a single word alone on the last line, in
//                            browsers that support it; others wrap normally (HD4)
//
// No word-breaking class: the longest word, "storefront", is about 150px even
// at 200% text size, so it always fits.
const descriptionStyles =
  "text-base md:text-lg leading-[1.65] text-muted-foreground " +
  "max-w-125 text-pretty";

export function HeroDescription({ className }: HeroDescriptionProps) {
  const descriptionClasses = [descriptionStyles, className]
    .filter(Boolean)
    .join(" ");

  // Placeholder copy (HD2): marketing wording; may change later.
  return (
    <p className={descriptionClasses}>
      Create your storefront and connect directly with customers. Share one link
      and receive orders straight on WhatsApp.
    </p>
  );
}
