import { ExternalLink } from "lucide-react";

// "View storefront" in the dashboard header (7.9): opens the vendor's public
// store in a new tab, so the dashboard stays open.
// Server Component: no state.
//
// A link, not a button, because it goes somewhere. A light outline style that
// sits quietly next to the other header controls, so it has its own styles
// (DH2).

type ViewStorefrontButtonProps = {
  /** The public store address, e.g. https://dwadie.co/amasfashion. */
  href: string;
};

// ── Styles ───────────────────────────────────────────────────

// 38px tall with 8px corners. On phones it's a 38px square with only the
// icon; from 640px the label shows too (DH3).
const shape =
  "inline-flex h-9.5 w-9.5 shrink-0 items-center justify-center gap-2 rounded-lg " +
  "sm:w-auto sm:px-3.5";

// Light outline: white with a grey border and dark 13px text, grey on hover.
const colours =
  "border border-border bg-surface text-[13px] font-medium text-foreground " +
  "transition-colors duration-150 hover:bg-muted";

// 14px grey icon.
const iconStyles = "size-3.5 shrink-0 text-muted-foreground";

// On phones the label is read by screen readers only.
const labelStyles = "sr-only sm:not-sr-only";

export function ViewStorefrontButton({ href }: ViewStorefrontButtonProps) {
  const classes = [shape, colours].join(" ");

  return (
    // noopener: the store tab can't reach back into the dashboard tab.
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      <ExternalLink aria-hidden="true" className={iconStyles} />
      <span className={labelStyles}>View storefront</span>
      {/* Warns screen reader users that a new tab opens. */}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
