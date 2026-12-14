// The heading at the top of each dashboard page (7.8), e.g.
// "Good morning, Ama" with "Here's how your storefront is performing." under it.
// Server Component: no state.

type DashboardPageTitleProps = {
  /** The page's name or greeting. The page's only <h1>. */
  title: string;
  /** Optional grey line under the heading. */
  description?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 24px bold heading on phones, 26.4px from 640px, letters drawn slightly
// closer together (DH1).
const titleStyles =
  "font-heading text-2xl font-bold tracking-[-0.02em] text-foreground " +
  "sm:text-[1.65rem] sm:leading-8";

// 13.5px grey description, 4px below the heading.
const descriptionStyles = "mt-1 text-[13.5px] leading-5 text-muted-foreground";

export function DashboardPageTitle({
  title,
  description,
}: DashboardPageTitleProps) {
  return (
    <div>
      <h1 className={titleStyles}>{title}</h1>
      {description && <p className={descriptionStyles}>{description}</p>}
    </div>
  );
}
