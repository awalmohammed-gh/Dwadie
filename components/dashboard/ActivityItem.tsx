import type { ReactElement } from "react";

// One row of recent activity (7.24), e.g. "Added a new product: Kente Tunic"
// with "4 days ago" on the right: a small round icon, what happened, and when.
// Server Component: no state.

type ActivityItemProps = {
  /** A lucide icon for the kind of activity, e.g. <Pencil />. Drawn at 14px. */
  icon: ReactElement;
  /** What happened, as a short sentence. */
  description: string;
  /** When it happened, as an ISO time for the <time> element. */
  time: string;
  /** When it happened, as shown, e.g. "3 days ago". */
  timeLabel: string;
  /** Let a long sentence take more lines instead of ending with "…", for
      narrow places such as the notifications. */
  wrap?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// One line: icon and sentence on the left, the time on the right;
// 12px above and below.
const rowStyles = "flex items-center justify-between gap-3 py-3";

// Icon and sentence, 12px apart. min-w-0 lets the sentence shrink, so
// truncate can end a long one with "…".
const leftGroup = "flex min-w-0 items-center gap-3";

// 28px pale green circle (#EDF4EF) with a 14px dark green icon.
const iconCircleStyles =
  "inline-flex size-7 shrink-0 items-center justify-center rounded-full " +
  "bg-[#edf4ef] text-primary [&_svg]:size-3.5";

// 13.5px sentence, on one line unless `wrap` is set.
const descriptionStyles = "text-[13.5px] text-foreground";

// 12px grey time. shrink-0 keeps it whole when the sentence is long;
// tabular-nums lines the digits up between rows.
const timeStyles = "shrink-0 text-xs text-muted-foreground tabular-nums";

export function ActivityItem({
  icon,
  description,
  time,
  timeLabel,
  wrap = false,
}: ActivityItemProps) {
  let descriptionClasses = `truncate ${descriptionStyles}`;
  if (wrap) {
    descriptionClasses = descriptionStyles;
  }

  return (
    <div className={rowStyles}>
      <div className={leftGroup}>
        {/* The sentence says what happened, so the icon is hidden from screen readers. */}
        <span aria-hidden="true" className={iconCircleStyles}>
          {icon}
        </span>
        <p className={descriptionClasses}>{description}</p>
      </div>

      <time dateTime={time} className={timeStyles}>
        {timeLabel}
      </time>
    </div>
  );
}
