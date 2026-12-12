import type { ReactElement } from "react";

// Server Component (EST1): no state and no browser features.
// It still works inside Client Components, e.g. a future search results list.

type EmptyStateProps = {
  /** A lucide icon, e.g. <ShoppingBag />. EmptyState sets its size and colour (ES1). */
  icon: ReactElement;
  /** Required heading (ES2). */
  title: string;
  /** Optional grey sentence under the heading (ES2). */
  description?: string;
  /** Optional single next step: one <Button> or <ButtonLink> (ES3).
      TypeScript can't tell a Button from other elements, so keep to one button or link. */
  action?: ReactElement;
  /** Heading level to fit the page's heading order. Defaults to 2 (ES5). */
  headingLevel?: 2 | 3;
  /** Extra classes from the page, e.g. to change the spacing. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Centred column (ES4). No border or background of its own: it sits in a page or a card.
//   sides           → 24px
//   above and below → 48px, and 64px from 768px (md:)
const wrapperStyles = "flex flex-col items-center px-6 py-12 text-center md:py-16";

// 80px #EEF2ED circle with a 48px #113F36 icon (ES1).
// [&_svg]:size-12 makes any icon inside 48px, whatever size it was given.
// stroke-width 1.5 draws 3px lines at 48px; lucide's default 2 would draw 4px, which looks heavy.
const iconCircleStyles =
  "flex size-20 items-center justify-center rounded-full bg-muted text-primary " +
  "[&_svg]:size-12 [&_svg]:[stroke-width:1.5]";

// Shared by the heading and the description (ES2):
//   max-w-90        → at most 360px wide, so lines stay short
//   wrap-break-word → a very long word (e.g. a search term with no spaces) wraps
//                     instead of running out of the box
const textColumn = "max-w-90 wrap-break-word";

// 18px semibold heading, 16px below the circle.
const titleStyles = `mt-4 font-heading text-lg font-semibold text-foreground ${textColumn}`;

// 14px grey sentence, 4px below the heading.
const descriptionStyles = `mt-1 text-sm text-muted-foreground ${textColumn}`;

// 24px above the action (ES3).
const actionStyles = "mt-6";

export function EmptyState({
  icon,
  title,
  description,
  action,
  headingLevel = 2,
  className,
}: EmptyStateProps) {
  // The page picks h2 or h3 to fit its own heading order (ES5).
  let HeadingTag: "h2" | "h3" = "h2";
  if (headingLevel === 3) {
    HeadingTag = "h3";
  }

  const wrapperClasses = [wrapperStyles, className].filter(Boolean).join(" ");

  return (
    <div className={wrapperClasses}>
      {/* Decorative: the heading already says what the icon means (EST4). */}
      <div aria-hidden="true" className={iconCircleStyles}>
        {icon}
      </div>

      <HeadingTag className={titleStyles}>{title}</HeadingTag>

      {description && <p className={descriptionStyles}>{description}</p>}

      {action && <div className={actionStyles}>{action}</div>}
    </div>
  );
}
