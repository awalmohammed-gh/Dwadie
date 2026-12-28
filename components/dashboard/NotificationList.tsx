import { ActivityItem } from "@/components/dashboard/ActivityItem";
import { activityIcons } from "@/components/dashboard/activityIcons";
import type { Activity } from "@/lib/dashboard";

// The rows inside the notifications panel: the store's latest activity,
// newest first, the same as "Recent activity" (RA1).
// Server Component: no state.

export function NotificationList({ activity }: { activity: Activity[] }) {
  return (
    <ul role="list" className="divide-y divide-border/75">
      {activity.map(({ id, kind, description, time, timeLabel }) => (
        <li key={id}>
          <ActivityItem
            icon={activityIcons[kind]}
            description={description}
            time={time}
            timeLabel={timeLabel}
            wrap
          />
        </li>
      ))}
    </ul>
  );
}
