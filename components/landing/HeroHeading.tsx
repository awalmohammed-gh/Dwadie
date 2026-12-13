// Server Component (HHT1): no state, events or browser code, so it adds no
// JavaScript to the page.
// The landing page's main heading, shown below the hero badge (3.8).
// It renders the page's only <h1> (HH1).
// A separate component from SectionHeading (2.18), which stays unchanged.

type HeroHeadingProps = {
  /** For layout only (outer spacing), e.g. from the hero section (3.13). */
  className?: string;
};

// ── Styles (HHT2) ────────────────────────────────────────────
//   font-heading font-bold → Plus Jakarta Sans, weight 700
//   text-primary           → #113F36 (11.00 : 1 on the hero's #F7F8F2)
//
//   Size (HH2). Written in rem instead of text-5xl / text-6xl, because those
//   bring their own line height of 1:
//     text-[2.25rem]       → 36px on mobile
//     md:text-[3rem]       → 48px from 768px (tablet)
//     lg:text-[3.75rem]    → 60px from 1024px (desktop)
//
//   leading-[1.12]         → line height 1.12 at every size (HH3); set
//                            explicitly so it doesn't change with the size
//   tracking-[-0.01em]     → slightly tighter letters, matching SectionHeading (HH4)
//   max-w-150              → at most 600px wide (HH5). At 60px this gives three
//                            lines: Your business / deserves to be / discovered.
//   text-balance           → lines of similar length, so no word is left alone
//                            on the last line (HH5). The base heading style in
//                            globals.css also sets this; repeated so it reads
//                            here on its own.
//   wrap-break-word        → breaks inside a word only when one word can't fit
//                            on a line, e.g. at 200% text size on a phone (HH6).
//                            Without it, the word would stick out sideways.
const headingStyles =
  "font-heading font-bold text-primary " +
  "text-[2.25rem] md:text-[3rem] lg:text-[3.75rem] " +
  "leading-[1.12] tracking-[-0.01em] " +
  "max-w-150 text-balance wrap-break-word";

export function HeroHeading({ className }: HeroHeadingProps) {
  const headingClasses = [headingStyles, className].filter(Boolean).join(" ");

  // No forced line breaks: they come from the width and the balancing (HHT3).
  // Placeholder copy (HH7): wording from the Phase 3 brief; may change later.
  return <h1 className={headingClasses}>Your business deserves to be discovered.</h1>;
}
