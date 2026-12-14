import type { ReactElement } from "react";
import Link from "next/link";

type SidebarNavigationItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Package />. */
  icon: ReactElement;
  /** True for the page being shown: green, and announced as the current page. */
  selected?: boolean;
};

const itemShape =
  "flex h-10.5 items-center gap-3 rounded-xl px-3.5 text-sm " +
  "transition-colors duration-150 focus-visible:-outline-offset-2 [&_svg]:size-4.5 [&_svg]:shrink-0";

const selectedStyles = "bg-[#e7f0e9] font-semibold text-primary";

const normalStyles =
  "font-medium text-foreground/80 hover:bg-muted hover:text-foreground";

export function SidebarNavigationItem({
  label,
  href,
  icon,
  selected = false,
}: SidebarNavigationItemProps) {
  const stateStyles = selected ? selectedStyles : normalStyles;

  return (
    <Link
      href={href}
      aria-current={selected ? "page" : undefined}
      className={`${itemShape} ${stateStyles}`}
    >
      <span aria-hidden="true">{icon}</span>
      {label}
    </Link>
  );
}
