import { useId, type ReactElement } from "react";
import { Eye, MessageCircle, Package, Tags } from "lucide-react";
import { ActivityItem } from "@/components/dashboard/ActivityItem";
import { sampleActivity, type ActivityKind } from "@/lib/dashboard";

// "Recent activity" on the overview (7.25): a white card listing the latest
// things that happened in the store, newest first.
// Server Component: no state.

// One icon per kind of activity (RA1).
const activityIcons: Record<ActivityKind, ReactElement> = {
  whatsapp: <MessageCircle />,
  product: <Package />,
  views: <Eye />,
  category: <Tags />,
};

// ── Styles ───────────────────────────────────────────────────

// The same white card as the others.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

const titleStyles = "font-heading text-base font-semibold text-foreground";

// A thin grey line between rows (RA2).
const listStyles = "mt-2 divide-y divide-border";

export function RecentActivityPanel() {
  // A unique id, so the heading can name the section even if the card
  // appears twice on one page (as on the components page).
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <h2 id={headingId} className={titleStyles}>
        Recent activity
      </h2>

      <ul className={listStyles}>
        {sampleActivity.map((activity) => (
          <li key={activity.id}>
            <ActivityItem
              icon={activityIcons[activity.kind]}
              description={activity.description}
              time={activity.time}
              timeLabel={activity.timeLabel}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
