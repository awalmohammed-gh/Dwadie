import { useId, type ReactElement } from "react";
import { FolderPlus, Plus, Share2, Store } from "lucide-react";
import { QuickActionItem } from "@/components/dashboard/QuickActionItem";
import { quickActions, type QuickActionKey } from "@/lib/dashboard";

const actionIcons: Record<QuickActionKey, ReactElement> = {
  addProduct: <Plus />,
  addCategory: <FolderPlus />,
  editStorefront: <Store />,
  shareStore: <Share2 />,
};

export function QuickActionsPanel() {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-border bg-surface p-5"
    >
      <h2
        id={headingId}
        className="font-heading text-base font-bold text-foreground"
      >
        Quick actions
      </h2>

      <ul className="mt-2.5 divide-y divide-border/70">
        {quickActions.map((action) => (
          <li key={action.key}>
            <QuickActionItem
              label={action.label}
              href={action.href}
              icon={actionIcons[action.key]}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
