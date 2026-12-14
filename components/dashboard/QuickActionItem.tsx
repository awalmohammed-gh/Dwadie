import type { ReactElement } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// One shortcut in the quick actions card (7.20), e.g. "Add product":
// an icon tile, a short label and an arrow.
// Server Component: no state. The whole row is one link.

type QuickActionItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Plus />. Drawn at 16px. */
  icon: ReactElement;
};

// ── Styles ───────────────────────────────────────────────────

// The whole row is the link: 10px above and below, 6px at the sides, 8px
// corners, light grey on hover (QA2), 13.5px text.
// Keyboard focus: the global green outline, drawn inside the row.
const rowStyles =
  "flex items-center gap-3 rounded-lg px-1.5 py-2.5 text-[13.5px] font-medium text-foreground " +
  "transition-colors duration-150 hover:bg-muted/70 focus-visible:-outline-offset-2";

// 32px pale green tile (#EDF4EF) with a 16px dark green icon.
const iconTileStyles =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-lg " +
  "bg-[#edf4ef] text-primary [&_svg]:size-4";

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
