import type { LucideIcon } from "lucide-react";

// Server Component (3.18): no state or browser code.
// One benefit in the platform benefits section (3.19): an outline icon in a
// soft-green box, with a short heading and description beside it.

type FeatureItemProps = {
  /** A lucide-react outline icon, e.g. `Store`. Passed as the component itself. */
  icon: LucideIcon;
  /** Short heading, e.g. "Your own storefront". */
  title: string;
  /** One or two sentences. */
  description: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   flex items-start gap-4 → icon beside the text, both starting at the top,
//                            16px apart. Top-aligned, so a long description
//                            doesn't push the icon down to its middle
const itemStyles = "flex items-start gap-4";

//   flex size-11 shrink-0 items-center justify-center
//                     → 44 × 44px box that never squeezes, icon centred
//   rounded-xl        → 12px corners
//   bg-primary-soft   → soft green #E5EFE9
//   text-primary      → the icon is drawn in #113F36 (9.99 : 1 on #E5EFE9)
const iconBoxStyles =
  "flex size-11 shrink-0 items-center justify-center " +
  "rounded-xl bg-primary-soft text-primary";

// 24px outline icon (lucide's default 2px line).
const iconStyles = "size-6";

// min-w-0 lets long words wrap instead of pushing the item wider.
const textColumnStyles = "min-w-0";

//   text-base font-semibold → 16px, weight 600
//   text-foreground         → #17221E
const titleStyles = "text-base font-semibold text-foreground";

//   mt-1                   → 4px under the heading
//   text-sm leading-relaxed → 14px with a 1.625 line height, easy to read
//   text-muted-foreground  → #5B6C63 (5.57 : 1 on white)
const descriptionStyles = "mt-1 text-sm leading-relaxed text-muted-foreground";

export function FeatureItem({
  icon: Icon,
  title,
  description,
  className,
}: FeatureItemProps) {
  const itemClasses = [itemStyles, className].filter(Boolean).join(" ");

  // The icon is decoration: the heading says the same thing in words.
  // The heading is an <h3>, because it sits under the section's <h2>.
  return (
    <div className={itemClasses}>
      <span className={iconBoxStyles}>
        <Icon aria-hidden="true" className={iconStyles} />
      </span>
      <div className={textColumnStyles}>
        <h3 className={titleStyles}>{title}</h3>
        <p className={descriptionStyles}>{description}</p>
      </div>
    </div>
  );
}
