import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type MarketplaceSectionHeaderProps = {
  id?: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
};

// The action at the right of the heading ("View all" and the like): small
// green words with an arrow, underlined on hover. Shared by the link and
// the button versions so they look the same.
const actionStyles =
  "inline-flex shrink-0 items-center gap-1.5 rounded-sm " +
  "text-xs font-semibold text-primary sm:text-[13px] " +
  "transition-colors hover:text-primary-hover hover:underline";

export function MarketplaceSectionHeader({
  id,
  title,
  description,
  icon,
  actionLabel,
  actionHref,
  onActionClick,
}: MarketplaceSectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
      <div className="flex items-start gap-2">
        {icon}
        <div>
          <h2 id={id} className="font-heading text-lg leading-tight font-extrabold tracking-[-0.04em] text-primary sm:text-[1.35rem]">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{description}</p>}
        </div>
      </div>

      {actionLabel && onActionClick && (
        <button
          type="button"
          onClick={onActionClick}
          className={actionStyles}
        >
          <span>{actionLabel}</span>
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </button>
      )}

      {actionLabel && actionHref && !onActionClick && (
        <Link
          href={actionHref}
          className={actionStyles}
        >
          <span>{actionLabel}</span>
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
