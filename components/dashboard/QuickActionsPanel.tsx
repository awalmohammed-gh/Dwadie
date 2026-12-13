import { useId, type ReactElement } from "react";
import { FolderPlus, Palette, Plus, Share2 } from "lucide-react";
import { QuickActionItem } from "@/components/dashboard/QuickActionItem";
import { quickActions, type QuickActionKey } from "@/lib/dashboard";

// "Quick actions" on the overview (7.21): a white card of shortcuts to the
// things a vendor does most.
// Server Component: no state.

// One icon per shortcut (QA1).
const actionIcons: Record<QuickActionKey, ReactElement> = {
  addProduct: <Plus />,
  addCategory: <FolderPlus />,
  editStorefront: <Palette />,
  shareStore: <Share2 />,
};

// ── Styles ───────────────────────────────────────────────────

// The same white card as the chart and statistics.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

const titleStyles = "font-heading text-base font-semibold text-foreground";

// 12px under the heading; 4px between rows. -mx-2 lets each row's grey hover
// reach out to the card's padding while the icons stay lined up with the title.
const listStyles = "-mx-2 mt-3 flex flex-col gap-1";

export function QuickActionsPanel() {
  // A unique id, so the heading can name the section even if the card
  // appears twice on one page (as on the components page).
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <h2 id={headingId} className={titleStyles}>
        Quick actions
      </h2>

      <ul className={listStyles}>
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
