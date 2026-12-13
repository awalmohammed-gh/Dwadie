import { ExternalLink } from "lucide-react";

// "View storefront" in the dashboard header (7.9): opens the vendor's public
// store in a new tab, so the dashboard stays open.
// Server Component: no state.
//
// A link, not a button, because it goes somewhere. It looks like the approved
// outline button but is 40px tall instead of 48px, as the brief asks, so it
// has its own styles (DH2).

type ViewStorefrontButtonProps = {
  /** The public store address, e.g. https://dwadie.co/amasfashion. */
  href: string;
};

// ── Styles ───────────────────────────────────────────────────

// 40px tall with 10px corners. On phones it's a 40px square with only the
// icon; from 640px the label shows too (DH3).
const shape =
  "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-control " +
  "w-10 sm:w-auto sm:px-4";

// Outline style: dark green border and text, grey on hover and press.
// Same colours as the approved outline button.
const colours =
  "border border-primary bg-transparent text-sm font-semibold text-primary " +
  "transition-colors duration-150 hover:bg-muted active:bg-muted";

// 16px icon.
const iconStyles = "size-4 shrink-0";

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
