import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

// The heading above a row on the marketplace homepage and the product page:
// the title with an icon, a few words under it, and an action on the right.

type MarketplaceSectionHeaderProps = {
  id?: string;
  title: ReactNode;
  /** A line under the title. */
  description?: string;
  /** Anything else under the title, such as the clock on Today's Deals. */
  below?: ReactNode;
  /** Before the title, in its own colour. */
  icon?: ReactNode;
  actionLabel?: string;
  /** The end of the action's words, as in "See all" + "deals". Phones only
      read it out, to leave room for the title. */
  actionSubject?: string;
  /** Where the action leads. Without it, onActionClick makes it a button. */
  actionHref?: string;
  onActionClick?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "flex items-end justify-between gap-x-4";
const titleStyles =
  "font-heading text-xl leading-tight font-extrabold tracking-[-0.02em] text-foreground lg:text-[1.625rem]";

// At least 44px tall for an easy tap; the negative margin keeps the row from
// growing with it.
const actionStyles =
  "-my-2.5 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm " +
  "text-sm font-bold text-forest hover:underline hover:underline-offset-4";

export function MarketplaceSectionHeader({
  id,
  title,
  description,
  below,
  icon,
  actionLabel,
  actionSubject,
  actionHref,
  onActionClick,
}: MarketplaceSectionHeaderProps) {
  const actionContent = (
    <>
      <span>
        {actionLabel}
        {actionSubject && <span className="max-sm:sr-only"> {actionSubject}</span>}
      </span>
      <ArrowRight aria-hidden="true" className="size-4" />
    </>
  );

  let action: ReactNode = null;
  if (actionLabel && actionHref) {
    action = <Link href={actionHref} className={actionStyles}>{actionContent}</Link>;
  } else if (actionLabel && onActionClick) {
    action = <button type="button" onClick={onActionClick} className={actionStyles}>{actionContent}</button>;
  }

  return (
    <div className={rowStyles}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {icon && <span className="shrink-0">{icon}</span>}
          <h2 id={id} className={titleStyles}>{title}</h2>
        </div>
        {description && <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>}
        {below}
      </div>
      {action}
    </div>
  );
}
