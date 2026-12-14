import { useId, type ReactNode } from "react";

// One group of settings (12.4): a white panel with a light edge, 12px
// corners and 24px inside, an 18px heading and an optional grey line
// under it, then its fields.
//
// A <section> named by its heading, so screen reader users can jump
// between groups.
//
// Server Component: no state.

type SettingsSectionProps = {
  /** The heading, e.g. "Business profile". */
  title: string;
  /** An optional grey line under the heading. */
  description?: string;
  children: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// White, light edge, 12px corners, 24px inside.
const panelStyles = "rounded-xl border border-border bg-surface p-6";

// 18px semibold heading font.
const titleStyles = "font-heading text-lg font-semibold text-foreground";

// 14px grey, 4px under the heading.
const descriptionStyles = "mt-1 text-sm text-muted-foreground";

// 24px between the heading and the fields.
const bodyStyles = "mt-6";

export function SettingsSection({
  title,
  description,
  children,
  className,
}: SettingsSectionProps) {
  const headingId = useId();

  let panelClasses = panelStyles;
  if (className !== undefined) {
    panelClasses = `${panelStyles} ${className}`;
  }

  return (
    <section aria-labelledby={headingId} className={panelClasses}>
      <h2 id={headingId} className={titleStyles}>
        {title}
      </h2>
      {description !== undefined && <p className={descriptionStyles}>{description}</p>}
      <div className={bodyStyles}>{children}</div>
    </section>
  );
}
