import type { ReactNode, Ref } from "react";

// The heading at the top of every authentication form (5.3): the page's one
// h1, e.g. "Welcome back", with a 14px line under it.
//
// Server Component (AH4): no state.

type AuthHeadingProps = {
  /** The page's heading, e.g. "Welcome back". */
  title: string;
  /** The line under it, e.g. "Sign in to manage your business." It can hold
      bold text, e.g. the email address on the verification page. */
  description?: ReactNode;
  /** "left" (default) for forms, "center" for the verification panel. */
  align?: "left" | "center";
  /** Lets a form move focus to the heading when its content changes, e.g.
      after "Send reset link" (AH3). */
  headingRef?: Ref<HTMLHeadingElement>;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The heading (AH1, RD6): heading font, semibold, 28px on phones and 36px
// from 1024px, lines close together.
// focus:outline-none: the heading only takes focus so screen readers read
// it; it isn't something to click, so it shows no outline (AH3).
const titleStyles =
  "font-heading text-[1.75rem] font-semibold leading-tight tracking-tight text-foreground " +
  "lg:text-[2.25rem] focus:outline-none";

// The line under it (AH2): 14px grey, 8px below.
const descriptionStyles = "mt-2 text-sm leading-relaxed text-muted-foreground";

const alignStyles = {
  left: "text-left",
  center: "text-center",
};

export function AuthHeading({
  title,
  description,
  align = "left",
  headingRef,
  className,
}: AuthHeadingProps) {
  const wrapperClasses = [alignStyles[align], className].filter(Boolean).join(" ");

  return (
    <div className={wrapperClasses}>
      {/* tabIndex -1: focusable by code only, never by Tab (AH3). */}
      <h1 ref={headingRef} tabIndex={-1} className={titleStyles}>
        {title}
      </h1>
      {description && <p className={descriptionStyles}>{description}</p>}
    </div>
  );
}
