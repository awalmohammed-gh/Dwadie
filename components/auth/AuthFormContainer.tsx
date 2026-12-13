import type { ReactNode } from "react";

// The column that holds every authentication form (5.2): at most 420px wide
// and centred. Since the redesign (RD4) it has no card border or corners:
// the form sits straight on the white page, and the layout (5.16) gives the
// padding.
//
// Server Component (AF4): it only frames what it is given.

type AuthFormContainerProps = {
  /** The form or panel, e.g. <LoginForm />. */
  children: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The column (AF1, RD4): full width up to 420px (max-w-105), centred with
// mx-auto.
const columnStyles = "mx-auto w-full max-w-105";

export function AuthFormContainer({ children, className }: AuthFormContainerProps) {
  const columnClasses = [columnStyles, className].filter(Boolean).join(" ");

  return <div className={columnClasses}>{children}</div>;
}
