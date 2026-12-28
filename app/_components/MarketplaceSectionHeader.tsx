import Link from "next/link";
import type { ReactNode } from "react";

// The heading above a row on the marketplace homepage and the product page,
// with an action on the right.

type MarketplaceSectionHeaderProps = {
  id?: string;
  title: string;
  actionLabel?: string;
  /** The end of the action's words, as in "See all" + "deals". Phones only
      read it out, to leave room for the title. */
  actionSubject?: string;
  /** Where the action leads. Without it, onActionClick makes it a button. */
  actionHref?: string;
  onActionClick?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "flex items-baseline justify-between gap-x-4";
const titleStyles =
  "min-w-0 font-heading text-xl leading-tight font-bold tracking-[-0.015em] text-foreground lg:text-2xl";

// At least 44px tall for an easy tap; the negative margin keeps the row from
// growing with it.
const actionStyles =
  "-my-2.5 inline-flex min-h-11 shrink-0 items-center rounded-sm " +
  "text-sm font-semibold text-forest hover:underline hover:underline-offset-4";

export function MarketplaceSectionHeader({
  id,
  title,
  actionLabel,
  actionSubject,
  actionHref,
  onActionClick,
}: MarketplaceSectionHeaderProps) {
  const actionContent = (
    <span>
      {actionLabel}
      {actionSubject && <span className="max-sm:sr-only"> {actionSubject}</span>}
    </span>
  );

  let action: ReactNode = null;
  if (actionLabel && actionHref) {
    action = <Link href={actionHref} className={actionStyles}>{actionContent}</Link>;
  } else if (actionLabel && onActionClick) {
    action = <button type="button" onClick={onActionClick} className={actionStyles}>{actionContent}</button>;
  }

  return (
    <div className={rowStyles}>
      <h2 id={id} className={titleStyles}>{title}</h2>
      {action}
    </div>
  );
}
