import Link from "next/link";
import { ArrowRight } from "lucide-react";

type MarketplaceSectionHeaderProps = {
  id?: string;
  title: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
};

export function MarketplaceSectionHeader({
  id,
  title,
  actionLabel,
  actionHref,
  onActionClick,
}: MarketplaceSectionHeaderProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2
        id={id}
        className="font-heading text-xl font-extrabold tracking-[-0.02em] text-primary sm:text-[1.45rem]"
      >
        {title}
      </h2>

      {actionLabel && onActionClick && (
        <button
          type="button"
          onClick={onActionClick}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm text-xs font-semibold text-primary transition-colors hover:text-primary-hover hover:underline sm:text-[13px]"
        >
          <span>{actionLabel}</span>
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </button>
      )}

      {actionLabel && actionHref && !onActionClick && (
        <Link
          href={actionHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm text-xs font-semibold text-primary transition-colors hover:text-primary-hover hover:underline sm:text-[13px]"
        >
          <span>{actionLabel}</span>
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
