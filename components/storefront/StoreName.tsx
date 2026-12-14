import type { ReactNode } from "react";

// The store's name, the store page's only main heading (10.6, SV5): 24px
// on phones, 28px from 640px and 32px from 1024px, bold heading font in
// near black.
//
// Server Component: no state.

type StoreNameProps = {
  /** The store's name, e.g. "Ama's Fashion". */
  children: string;
  /** Shown right after the name, on the same line: the verified mark
      (10.7) when the store has one. */
  after?: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The name and the mark in a row, 8px apart, wrapping on a narrow screen.
const rowStyles = "flex flex-wrap items-center gap-2";

// 24px, 28px from 640px, 32px from 1024px; slightly tight letters.
const nameStyles =
  "font-heading text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground " +
  "sm:text-[1.75rem] lg:text-[2rem]";

export function StoreName({ children, after, className }: StoreNameProps) {
  let rowClasses = rowStyles;
  if (className) {
    rowClasses = `${rowStyles} ${className}`;
  }

  return (
    <div className={rowClasses}>
      <h1 className={nameStyles}>{children}</h1>
      {after}
    </div>
  );
}
