// The heading at the top of each dashboard page (7.8), e.g. "Overview" with
// "Here's how your business is performing." under it.
// Server Component: no state.

type DashboardPageTitleProps = {
  /** The page's name. The page's only <h1>. */
  title: string;
  /** Optional grey line under the heading. */
  description?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 24px heading on phones, 28px from 640px, as the brief asks (DH1).
const titleStyles =
  "font-heading text-2xl font-semibold text-foreground sm:text-[1.75rem] sm:leading-9";

// 13px grey description, 4px below the heading.
const descriptionStyles = "mt-1 text-[0.8125rem] leading-5 text-muted-foreground";

export function DashboardPageTitle({ title, description }: DashboardPageTitleProps) {
  return (
    <div>
      <h1 className={titleStyles}>{title}</h1>
      {description && <p className={descriptionStyles}>{description}</p>}
    </div>
  );
}
