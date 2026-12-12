import type { SpinnerSize } from "@/lib/types";

type SpinnerProps = {
  /** Defaults to "md" (24px). */
  size?: SpinnerSize;
  /** What is loading, for screen readers. Defaults to "Loading". */
  label?: string;
  /** Also show the label as text beside the spinner. */
  showLabel?: boolean;
  /** Use the surrounding text colour (e.g. white inside a green button) instead of green. */
  inheritColour?: boolean;
  /** Hide from screen readers, when a parent already announces loading. No label is drawn. */
  decorative?: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// One turn per second (SP3). data-spinner (on the <svg>) lets globals.css keep it
// turning slowly for people who ask for reduced motion (SP5).
const circleMotion = "animate-spin";

// Green by default (SP2). With inheritColour no colour is set, so the
// circles use the surrounding text colour through currentColor.
const defaultColour = "text-primary";

// Visible label (SP4): 14px grey text.
const visibleLabelStyles = "text-sm text-muted-foreground";

// One entry per size (SP1). The SVG is drawn on a 24-unit grid, so the
// line thickness in grid units is chosen to give 2px, 2.5px and 3px on screen.
const sizeStyles: Record<SpinnerSize, { box: string; lineWidth: number }> = {
  sm: { box: "size-4", lineWidth: 3 }, // 16px circle, 2px line
  md: { box: "size-6", lineWidth: 2.5 }, // 24px circle, 2.5px line
  lg: { box: "size-8", lineWidth: 2.25 }, // 32px circle, 3px line
};

export function Spinner({
  size = "md",
  label = "Loading",
  showLabel = false,
  inheritColour = false,
  decorative = false,
  className,
}: SpinnerProps) {
  const sizing = sizeStyles[size];

  const colourStyles = inheritColour ? "" : defaultColour;
  const circleClasses = [circleMotion, sizing.box, "shrink-0", colourStyles]
    .filter(Boolean)
    .join(" ");

  const circle = (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      data-spinner=""
      className={circleClasses}
    >
      {/* Track: the full circle, faint (20%). */}
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth={sizing.lineWidth}
        opacity="0.2"
      />
      {/* Arc: the same circle drawn for a quarter of its length (25 out of 100). */}
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth={sizing.lineWidth}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="25 100"
      />
    </svg>
  );

  // Decorative (SP4): a parent announces loading, so hide everything and draw no label.
  if (decorative) {
    const decorativeClasses = ["inline-flex", className].filter(Boolean).join(" ");
    return (
      <span aria-hidden="true" className={decorativeClasses}>
        {circle}
      </span>
    );
  }

  // Normal (SP4): a polite status area that contains the label exactly once,
  // either as visible text or as text only screen readers get (sr-only).
  let labelElement;
  if (showLabel) {
    labelElement = <span className={visibleLabelStyles}>{label}</span>;
  } else {
    labelElement = <span className="sr-only">{label}</span>;
  }

  const statusClasses = ["inline-flex items-center gap-2", className]
    .filter(Boolean)
    .join(" ");

  return (
    <span role="status" className={statusClasses}>
      {circle}
      {labelElement}
    </span>
  );
}
