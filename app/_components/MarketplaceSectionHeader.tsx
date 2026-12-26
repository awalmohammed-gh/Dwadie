import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

// The heading above a row on the marketplace homepage: an icon, the title, a
// few words beside it and an action on the right.
//
// "plain" is dark green words on the page. "bar" is the dark green band with
// white and lime words, for Today's deals.

type MarketplaceSectionHeaderProps = {
  id?: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  look?: "plain" | "bar";
  actionLabel?: string;
  /** The end of the action's words, as in "View all" + "trending". Phones only
      read it out, to leave room for the title. */
  actionSubject?: string;
  /** Where the action leads. Without it, onActionClick makes it a button. */
  actionHref?: string;
  onActionClick?: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "flex items-center justify-between gap-x-4";

// The title and description: one above the other on phones, side by side
// and lined up along the bottom of the letters from 768px.
const wordsStyles = "min-w-0 md:flex md:items-baseline md:gap-4";
const titleStyles =
  "font-heading text-xl leading-tight font-extrabold tracking-[-0.02em] " +
  "[word-spacing:0.06em] lg:text-2xl";
const descriptionStyles = "mt-1 text-xs sm:text-[13px] md:mt-0 lg:text-sm";

// At least 44px tall for an easy tap; the negative margin keeps the row from
// growing with it.
const actionStyles =
  "-my-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm " +
  "text-[13px] font-bold hover:underline hover:underline-offset-4";

const looks = {
  plain: {
    row: rowStyles,
    title: "text-forest",
    icon: "text-forest",
    description: "text-muted-foreground",
    action: "text-forest",
  },
  bar: {
    row: `${rowStyles} rounded-xl bg-forest px-4 py-3.5 lg:px-6 lg:py-4`,
    title: "text-surface",
    icon: "text-accent",
    description: "text-surface/90",
    action: "text-accent focus-visible:outline-accent",
  },
};

export function MarketplaceSectionHeader({
  id,
  title,
  description,
  icon,
  look = "plain",
  actionLabel,
  actionSubject,
  actionHref,
  onActionClick,
}: MarketplaceSectionHeaderProps) {
  const colours = looks[look];
  const actionClasses = `${actionStyles} ${colours.action}`;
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
    action = <Link href={actionHref} className={actionClasses}>{actionContent}</Link>;
  } else if (actionLabel && onActionClick) {
    action = <button type="button" onClick={onActionClick} className={actionClasses}>{actionContent}</button>;
  }

  return (
    <div className={colours.row}>
      <div className="flex min-w-0 items-center gap-2.5">
        {icon && <span className={`shrink-0 ${colours.icon}`}>{icon}</span>}
        <div className={wordsStyles}>
          <h2 id={id} className={`${titleStyles} ${colours.title}`}>{title}</h2>
          {description && <p className={`${descriptionStyles} ${colours.description}`}>{description}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}
