import { Menu, X, type LucideIcon } from "lucide-react";

// No "use client" and no state (MBT1): the mobile navbar (3.7) owns "is the menu open?"
// and passes it in (MB4). Because it receives an onClick function, it must always
// be used inside a Client Component, such as the mobile navbar.
//
// A tap works like this:
//   1. The button calls onClick.
//   2. The navbar flips its own state (open → closed, or closed → open).
//   3. The navbar passes the new `open` value back, and the button shows
//      the matching icon and label.

type MobileMenuButtonProps = {
  /** Whether the menu is open. Owned by the mobile navbar, not this button (MB4). */
  open: boolean;
  /** Called when the button is pressed. The navbar then flips its own state (MB4). */
  onClick: () => void;
  /** The id of the menu panel this button opens and closes (aria-controls, MB3). */
  controls: string;
  className?: string;
};

// ── Styles (MBT4) ────────────────────────────────────────────

// 44 × 44px with 10px corners; #113F36 icon; #EEF2ED on hover and press (MB2).
// Plain hover: (not enabled:hover: as in IconButton): this button is never disabled.
const buttonStyles =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control " +
  "text-primary transition-colors duration-150 hover:bg-muted active:bg-muted";

// 24px icon (MB2).
const iconStyles = "size-6";

export function MobileMenuButton({
  open,
  onClick,
  controls,
  className,
}: MobileMenuButtonProps) {
  // Closed: ☰ and "Open menu". Open: ✕ and "Close menu" (MB3).
  let Icon: LucideIcon = Menu;
  let label = "Open menu";
  if (open) {
    Icon = X;
    label = "Close menu";
  }

  const classes = [buttonStyles, className].filter(Boolean).join(" ");

  return (
    // type="button" stops it ever submitting a form by accident.
    <button
      type="button"
      aria-label={label}
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
      className={classes}
    >
      {/* The label names the button, so the icon is hidden from screen readers. */}
      <Icon aria-hidden="true" className={iconStyles} />
    </button>
  );
}
