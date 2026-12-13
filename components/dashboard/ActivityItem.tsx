import type { ReactElement } from "react";

// One row of recent activity (7.24), e.g. "You added Kente Top, 4 hours ago":
// a small round icon, what happened, and when.
// Server Component: no state.

type ActivityItemProps = {
  /** A lucide icon for the kind of activity, e.g. <Package />. Drawn at 16px. */
  icon: ReactElement;
  /** What happened, as a short sentence. */
  description: string;
  /** When it happened, as an ISO time for the <time> element. */
  time: string;
  /** When it happened, as shown, e.g. "2 hours ago". */
  timeLabel: string;
};

// ── Styles ───────────────────────────────────────────────────

// Icon on the left, text beside it, 12px apart; 12px above and below.
const rowStyles = "flex items-start gap-3 py-3";

// 32px grey circle with a 16px dark green icon, as the brief asks.
const iconCircleStyles =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-full " +
  "bg-muted text-primary [&_svg]:size-4";

// min-w-0 lets long sentences wrap inside the row.
const textColumn = "min-w-0";
const descriptionStyles = "text-sm text-foreground";

// 12px grey time, as the brief asks.
const timeStyles = "mt-0.5 block text-xs text-muted-foreground";

export function ActivityItem({ icon, description, time, timeLabel }: ActivityItemProps) {
  return (
    <div className={rowStyles}>
      {/* The sentence says what happened, so the icon is hidden from screen readers. */}
      <span aria-hidden="true" className={iconCircleStyles}>
        {icon}
      </span>

      <div className={textColumn}>
        <p className={descriptionStyles}>{description}</p>
        <time dateTime={time} className={timeStyles}>
          {timeLabel}
        </time>
      </div>
    </div>
  );
}
