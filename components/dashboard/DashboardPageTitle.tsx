type DashboardPageTitleProps = {
  /** The page's name or greeting. The page's only <h1>. */
  title: string;
  /** Optional grey line under the heading. */
  description?: string;
};

export function DashboardPageTitle({
  title,
  description,
}: DashboardPageTitleProps) {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-[1.65rem] sm:leading-8">
        {title}
      </h1>
      {description && (
        <p className="mt-1 text-[13.5px] leading-5 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
