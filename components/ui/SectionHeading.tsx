import type { ReactElement } from "react";

// Server Component (SHT1): no state and no browser features.

type SectionHeadingProps = {
  /** Required heading (SH1). */
  title: string;
  /** Optional grey sentence under the heading (SH2). */
  description?: string;
  /** Optional single action: one <Button> or <ButtonLink> (SH3).
      TypeScript can't tell a Button from other elements, so keep to one button or link. */
  action?: ReactElement;
  /** Heading level. The look is the same at every level. Defaults to 2 (SH6). */
  headingLevel?: 1 | 2 | 3;
  /** Optional id for the heading, so a section can be named after it
      with aria-labelledby (SH6). */
  headingId?: string;
  /** Extra classes from the page, e.g. a bottom margin. */
  className?: string;
};

// ── Styles (SHT4) ────────────────────────────────────────────

// Layout (SH5):
//   phones   → stacked; the action 16px below the text, on the left
//   ≥ 640px  → side by side, lined up along the bottom (items-end),
//              text on the left, action on the right, at least 24px apart
const wrapperStyles =
  "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6";

// min-w-0 lets the text column give way and wrap, so the action is never squeezed.
const textColumnStyles = "min-w-0";

// Heading (SH1): Plus Jakarta Sans bold, #17221E.
//   text-[1.75rem]     → 28px (Tailwind has no 28px size; text-3xl is 30px)
//   lg:text-[2.25rem]  → 36px from 1024px
//   leading-tight      → line height 1.25, set explicitly so it doesn't change with the size
//   tracking-[-0.01em] → slightly tighter letters, as large headings need
//   wrap-break-word    → a very long word wraps instead of running off the screen
const titleStyles =
  "font-heading text-[1.75rem] leading-tight font-bold tracking-[-0.01em] " +
  "text-foreground wrap-break-word lg:text-[2.25rem]";

// Description (SH2): #64756C, 8px below the heading,
// 14px (16px from 768px), lines at most 640px long.
const descriptionStyles =
  "mt-2 max-w-160 text-sm text-muted-foreground wrap-break-word md:text-base";

// The action keeps its natural size (SH5).
const actionStyles = "shrink-0";

export function SectionHeading({
  title,
  description,
  action,
  headingLevel = 2,
  headingId,
  className,
}: SectionHeadingProps) {
  // The page picks the level to fit its heading order (SH6).
  let HeadingTag: "h1" | "h2" | "h3" = "h2";
  if (headingLevel === 1) {
    HeadingTag = "h1";
  }
  if (headingLevel === 3) {
    HeadingTag = "h3";
  }

  const wrapperClasses = [wrapperStyles, className].filter(Boolean).join(" ");

  return (
    <div className={wrapperClasses}>
      <div className={textColumnStyles}>
        <HeadingTag id={headingId} className={titleStyles}>
          {title}
        </HeadingTag>

        {description && <p className={descriptionStyles}>{description}</p>}
      </div>

      {action && <div className={actionStyles}>{action}</div>}
    </div>
  );
}
