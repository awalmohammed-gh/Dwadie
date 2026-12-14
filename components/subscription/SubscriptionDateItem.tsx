import { formatLongDate } from "@/lib/subscription";

// One date on the current plan card (13.2): a 13px grey label over the
// date in 15px, written out in full ("12 January 2027") so it can't be
// misread as a month first or day first number.
//
// Used inside a description list (<dl>): the label is the term, the date
// its description, and the date carries its machine form for browsers.
//
// Server Component: no state.

type SubscriptionDateItemProps = {
  /** e.g. "Renews on". */
  label: string;
  /** As YYYY-MM-DD. */
  date: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 13px grey label.
const labelStyles = "text-[13px] text-muted-foreground";

// 15px dark date, semibold so it reads first, 2px under the label.
const dateStyles = "mt-0.5 text-[15px] font-semibold text-foreground";

export function SubscriptionDateItem({ label, date, className }: SubscriptionDateItemProps) {
  return (
    <div className={className}>
      <dt className={labelStyles}>{label}</dt>
      <dd className={dateStyles}>
        <time dateTime={date}>{formatLongDate(date)}</time>
      </dd>
    </div>
  );
}
