// The top of every settings tab (12.1): the page's heading and one grey
// line under it saying what is here.
//
//   Settings                                       24px, 28px from 640px
//   Manage your store's details, branding, ...     14px grey
//
// The same on every tab, so the tab's name isn't in the heading (SH2). No
// buttons here: each tab saves at its bottom (12.16, SH3).
//
// Server Component: no state.

type SettingsHeaderProps = {
  /** Defaults to "Settings". The page's only main heading. */
  title?: string;
  /** Defaults to the line about what the settings cover. */
  description?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 24px bold on phones, 28px from 640px, in the heading font, letters
// slightly closer together like the other dashboard headings (SH1).
const titleStyles =
  "font-heading text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-[1.75rem]";

// 14px grey, 4px under the heading.
const descriptionStyles = "mt-1 text-sm text-muted-foreground";

export function SettingsHeader({
  title = "Settings",
  description = "Manage your store's details, branding, social links and account.",
  className,
}: SettingsHeaderProps) {
  return (
    <div className={className}>
      <h1 className={titleStyles}>{title}</h1>
      <p className={descriptionStyles}>{description}</p>
    </div>
  );
}
