// Server Component (3.23): no state or browser code.
// The "Recommended" pill on the recommended pricing plan. Only a label: not
// a link or a button. Where it sits is decided by the pricing card (3.22),
// through `className`.
// A separate component from Badge (2.9), which uses weight 500; the brief
// asks for 600 here. Badge stays unchanged.

type RecommendedPlanBadgeProps = {
  /** For position only, e.g. from the pricing card. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   inline-flex h-6 items-center → 24px tall, text centred
//   whitespace-nowrap            → one line ("Recommended" is short)
//   rounded-full                 → pill shape
//   bg-accent text-primary       → lime #D6F36B with #113F36 text (9.45 : 1)
//   px-3                         → 12px left and right
//   text-xs font-semibold        → 12px, weight 600
//   outline outline-transparent  → an invisible outline that Windows high
//                                  contrast shows as the pill's edge
const badgeStyles =
  "inline-flex h-6 items-center whitespace-nowrap rounded-full " +
  "bg-accent px-3 text-xs font-semibold text-primary " +
  "outline outline-transparent";

export function RecommendedPlanBadge({ className }: RecommendedPlanBadgeProps) {
  const badgeClasses = [badgeStyles, className].filter(Boolean).join(" ");

  return <span className={badgeClasses}>Recommended</span>;
}
