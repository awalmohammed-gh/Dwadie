import type { ReactElement } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// One shortcut in the quick actions card (7.20), e.g. "Add a product":
// an icon tile, a short label and an arrow.
// Server Component: no state. The whole row is one link.

type QuickActionItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Plus />. Drawn at 20px. */
  icon: ReactElement;
};

// ── Styles ───────────────────────────────────────────────────

// The whole row is the link: 8px padding, 8px corners, grey on hover (QA2).
// Keyboard focus: the global green outline, drawn inside the row.
const rowStyles =
  "flex items-center gap-3 rounded-lg p-2 text-sm font-medium text-foreground " +
  "transition-colors duration-150 hover:bg-muted focus-visible:-outline-offset-2";

// 44px soft-green tile with a 20px dark green icon, as the brief asks.
const iconTileStyles =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-lg " +
  "bg-primary-soft text-primary [&_svg]:size-5";

// The label takes the free space, pushing the arrow to the right edge.
const labelStyles = "min-w-0 flex-1";

// 16px grey arrow.
const arrowStyles = "size-4 shrink-0 text-muted-foreground";

export function QuickActionItem({ label, href, icon }: QuickActionItemProps) {
  return (
    <Link href={href} className={rowStyles}>
      {/* The label names the link, so the icons are hidden from screen readers. */}
      <span aria-hidden="true" className={iconTileStyles}>
        {icon}
      </span>
      <span className={labelStyles}>{label}</span>
      <ChevronRight aria-hidden="true" className={arrowStyles} />
    </Link>
  );
}
