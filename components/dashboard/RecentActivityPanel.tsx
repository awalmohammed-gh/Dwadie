import { useId, type ReactElement } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  Tag,
} from "lucide-react";
import { ActivityItem } from "@/components/dashboard/ActivityItem";
import { sampleActivity, type ActivityKind } from "@/lib/dashboard";

const activityIcons: Record<ActivityKind, ReactElement> = {
  edit: <Pencil />,
  add: <Plus />,
  category: <Tag />,
  views: <Eye />,
  whatsapp: <MessageCircle />,
  product: <Package />,
};

export function RecentActivityPanel() {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-border bg-surface p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id={headingId}
          className="font-heading text-base font-bold text-foreground"
        >
          Recent activity
        </h2>

        <Link
          href="/dashboard/analytics"
          className="inline-flex items-center gap-1 rounded-xs text-xs font-semibold text-primary underline-offset-4 hover:underline"
        >
          View all
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <ul className="mt-2.5 divide-y divide-border/75">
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
