import { Bell } from "lucide-react";

// The bell in the dashboard header (7.10), with a red dot when something
// hasn't been read.
// Server Component: no state.
//
// The notifications list isn't part of this phase, so pressing it does
// nothing yet (DH4).

type NotificationButtonProps = {
  /** How many notifications haven't been read. 0 hides the dot. */
  unreadCount: number;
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

export function NotificationButton({ unreadCount }: NotificationButtonProps) {
  const hasUnread = unreadCount > 0;

  // The dot is only seen, so the number is said in the button's name.
  let label = "Notifications";
  if (hasUnread) {
    label = `Notifications, ${unreadCount} unread`;
  }

  return (
    <button type="button" aria-label={label} className={buttonStyles}>
      <Bell aria-hidden="true" className={iconStyles} />
      {hasUnread && <span aria-hidden="true" className={unreadDot} />}
    </button>
  );
}
