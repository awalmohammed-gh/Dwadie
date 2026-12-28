"use client";

import { useId, useState } from "react";
import { Bell } from "lucide-react";
import { NotificationList } from "@/components/dashboard/NotificationList";
import type { Activity } from "@/lib/dashboard";

// The bell in the dashboard header (7.10), with a red dot when something
// hasn't been read. Pressing it opens a small panel with the latest
// notifications, and marks them as read.
//
// The panel uses the browser's Popover API, like Dropdown (DDT1): it sits
// above the page, and a press outside or Esc closes it.
//
// Client Component: it remembers that the notifications have been read. That
// lasts until the page is reloaded; the backend will keep it for good.

type NotificationButtonProps = {
  /** Whose notifications they are. */
  storeSlug: string;
  /** How many notifications haven't been read. 0 hides the dot. */
  unreadCount: number;
  /** Newest first. Empty shows that nothing has happened yet. */
  activity: Activity[];
};

// ── Styles ───────────────────────────────────────────────────

// 44px touch area with 10px corners, grey on hover and press. Same look as
// the approved IconButton, but with a 22px bell, as the brief asks (DH4).
// relative: the dot is placed against this box.
const buttonStyles =
  "relative inline-flex size-11 shrink-0 items-center justify-center rounded-control " +
  "text-muted-foreground transition-colors duration-150 " +
  "hover:bg-muted hover:text-foreground active:bg-muted active:text-foreground";

// 22px bell.
const iconStyles = "size-5.5";

// 8px red dot on the bell's top-right, with a 2px white ring so it stands
// apart from the bell's outline (DH5).
const unreadDot =
  "absolute top-2.5 right-2.5 size-2 rounded-full bg-error ring-2 ring-surface";

// The panel: white, 12px corners, soft shadow, 360px wide but never wider
// than the screen. Fixed under the 68px header, at its right edge.
const panelStyles =
  "fixed inset-auto top-17 right-4 m-0 w-90 max-w-[calc(100vw-2rem)] rounded-xl " +
  "border border-border bg-surface px-4 pt-4 pb-2 text-foreground " +
  "shadow-[0_8px_24px_rgb(23_34_30/0.12)] sm:right-6 lg:right-8";

const panelTitleStyles = "font-heading text-sm font-bold text-foreground";

// The stores whose notifications were read on this visit. Kept outside the
// component because every dashboard page draws its own header, and the dot
// shouldn't come back on each one.
const readOnThisVisit = new Set<string>();

export function NotificationButton({
  storeSlug,
  unreadCount,
  activity,
}: NotificationButtonProps) {
  const panelId = useId();
  const titleId = `${panelId}-title`;
  const [isRead, setIsRead] = useState(() => readOnThisVisit.has(storeSlug));
  const hasUnread = unreadCount > 0 && !isRead;

  function markAsRead() {
    readOnThisVisit.add(storeSlug);
    setIsRead(true);
  }

  // The dot is only seen, so the number is said in the button's name.
  let label = "Notifications";
  if (hasUnread) {
    label = `Notifications, ${unreadCount} unread`;
  }

  return (
    <>
      <button
        type="button"
        aria-label={label}
        popoverTarget={panelId}
        className={buttonStyles}
      >
        <Bell aria-hidden="true" className={iconStyles} />
        {hasUnread && <span aria-hidden="true" className={unreadDot} />}
      </button>

      {/* Marked as read when it closes, so the bell's name doesn't change
          while the panel is being read. */}
      <div
        id={panelId}
        popover="auto"
        role="dialog"
        aria-labelledby={titleId}
        onToggle={(event) => {
          if (event.newState === "closed") {
            markAsRead();
          }
        }}
        className={panelStyles}
      >
        <h2 id={titleId} className={panelTitleStyles}>
          Notifications
        </h2>
        {activity.length > 0 ? (
          <NotificationList activity={activity} />
        ) : (
          <p className="pt-2 pb-3 text-[13.5px] text-muted-foreground">Nothing new yet.</p>
        )}
      </div>
    </>
  );
}
