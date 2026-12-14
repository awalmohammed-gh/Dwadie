import type { ReactElement } from "react";

type ActivityItemProps = {
  /** A lucide icon for the kind of activity, e.g. <Pencil />. */
  icon: ReactElement;
  /** What happened, as a short sentence. */
  description: string;
  /** When it happened, as an ISO time for the <time> element. */
  time: string;
  /** When it happened, as shown, e.g. "3 days ago". */
  timeLabel: string;
};

export function ActivityItem({
  icon,
  description,
  time,
  timeLabel,
}: ActivityItemProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#edf4ef] text-primary [&_svg]:size-3.5"
        >
          {icon}
        </span>
        <p className="truncate text-[13.5px] text-foreground">{description}</p>
      </div>

      <time
        dateTime={time}
        className="shrink-0 text-xs text-muted-foreground tabular-nums"
      >
        {timeLabel}
      </time>
    </div>
  );
}
