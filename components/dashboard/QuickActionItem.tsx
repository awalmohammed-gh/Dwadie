import type { ReactElement } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  arrowStyles,
  iconTileStyles,
  labelStyles,
  rowStyles,
} from "@/components/dashboard/quickActionStyles";

// One shortcut in the quick actions card (7.20), e.g. "Add product":
// an icon tile, a short label and an arrow.
// Server Component: no state. The whole row is one link.

type QuickActionItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Plus />. Drawn at 16px. */
  icon: ReactElement;
};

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
