import type { ReactElement } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type QuickActionItemProps = {
  label: string;
  href: string;
  /** A lucide icon, e.g. <Plus />. */
  icon: ReactElement;
};

export function QuickActionItem({ label, href, icon }: QuickActionItemProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg px-1.5 py-2.5 text-[13.5px] font-medium text-foreground transition-colors duration-150 hover:bg-muted/70 focus-visible:-outline-offset-2"
    >
      <span
        aria-hidden="true"
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4ef] text-primary [&_svg]:size-4"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">{label}</span>
      <ChevronRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground"
      />
    </Link>
  );
}
