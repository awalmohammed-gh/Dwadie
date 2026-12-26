import { ActivityItem } from "@/components/dashboard/ActivityItem";
import { activityIcons } from "@/components/dashboard/activityIcons";
import { sampleActivity } from "@/lib/dashboard";

// The rows inside the notifications panel: the store's latest activity,
// newest first. SAMPLE DATA, the same as "Recent activity" (RA1).
// Server Component: no state.

export function NotificationList() {
  return (
    <ul role="list" className="divide-y divide-border/75">
      {sampleActivity.map((activity) => (
        <li key={activity.id}>
          <ActivityItem
            icon={activityIcons[activity.kind]}
            description={activity.description}
            time={activity.time}
            timeLabel={activity.timeLabel}
            wrap
          />
        </li>
      ))}
    </ul>
  );
}
