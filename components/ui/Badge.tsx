import type { BadgeVariant } from "@/lib/types";

type BadgeProps = {
  /** Colour meaning. Defaults to "neutral". */
  variant?: BadgeVariant;
  /** The label, 1 to 3 words, e.g. "Active". Text only, so nothing clickable can go inside (BA1). */
  children: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// 24px pill, 10px side padding, 12px medium text on one line (BA1, BA5).
// text-xs is 12px with a 16px line height.
// align-middle keeps the badge level with the text around it when used inline.
const badgeShape =
  "inline-flex h-6 items-center whitespace-nowrap rounded-full px-2.5 align-middle " +
  "text-xs font-medium";

// Windows high contrast: backgrounds are removed there, and this invisible border
// becomes the badge's outline (BA4). Normally the background shows through it.
const highContrastOutline = "border border-transparent";

// One background and text colour pair per variant (BA2, BA3). Every pair is at least 5.3:1.
const variantStyles: Record<BadgeVariant, string> = {
  neutral: "bg-muted text-foreground",
  success: "bg-success-soft text-success-strong",
  warning: "bg-warning-soft text-warning-strong",
  // Uses the existing error-hover token (#B91C1C) as the darker red text.
  error: "bg-error-soft text-error-hover",
  info: "bg-info-soft text-info-strong",
  brand: "bg-accent text-primary",
};

export function Badge({ variant = "neutral", children, className }: BadgeProps) {
  const badgeClasses = [
    badgeShape,
    highContrastOutline,
    variantStyles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={badgeClasses}>{children}</span>;
}
