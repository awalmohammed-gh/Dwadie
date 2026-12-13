// Server Component (HBT1): no state, events or browser code, so it adds no
// JavaScript to the page.
// A small pill above the hero heading. It's only a label: not a link or a
// button, and it has no hover or click behaviour (HB5).
// A separate component from Badge (2.9), which stays unchanged (HB1).

type HeroBadgeProps = {
  /** For layout only (outer spacing), e.g. from the hero section (3.13). */
  className?: string;
};

// ── Styles (HBT3) ────────────────────────────────────────────
//   w-fit                        → only as wide as its text, even inside a
//                                  column layout that would stretch it
//   rounded-full                 → pill shape
//   bg-primary-soft text-primary → #E5EFE9 background, #113F36 text (9.99 : 1)
//   px-3 py-2                    → 12px left/right, 8px top/bottom padding
//   text-xs font-semibold        → 12px text, 16px line height, weight 600;
//                                  8 + 16 + 8 = 32px tall
//   max-w-full                   → never wider than the space it's in (HB7).
//                                  The text stays on one line at normal sizes
//                                  (about 189px wide), and only wraps onto a
//                                  second line when it can't fit, e.g. a phone
//                                  set to very large text. Without this it
//                                  would stick out and make the page scroll
//                                  sideways.
//   outline outline-transparent  → an invisible 1px outline that Windows high
//                                  contrast shows as the pill's edge. Unlike a
//                                  border, it doesn't add to the 32px height.
//                                  The pill is never focusable, so it can't be
//                                  mixed up with the focus ring.
const badgeStyles =
  "w-fit max-w-full rounded-full bg-primary-soft px-3 py-2 " +
  "text-xs font-semibold text-primary " +
  "outline outline-transparent";

export function HeroBadge({ className }: HeroBadgeProps) {
  const badgeClasses = [badgeStyles, className].filter(Boolean).join(" ");

  // A plain paragraph, not a heading, so the page's heading outline stays clean (HB5).
  // Placeholder copy (HB6): marketing wording from the Phase 3 brief; may change later.
  return <p className={badgeClasses}>Built for growing businesses</p>;
}
