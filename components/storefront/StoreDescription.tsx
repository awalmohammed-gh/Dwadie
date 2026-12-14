// A few sentences about the store under its name (10.9, SV5): 14px on
// phones and 16px from 640px, grey, with relaxed line spacing. At most
// about 65 characters a line, so long text stays easy to read.
//
// Server Component: no state.

type StoreDescriptionProps = {
  children: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 14px, 16px from 640px; 1.65 line height; at most 65 characters wide.
const textStyles =
  "max-w-[65ch] text-sm leading-[1.65] text-muted-foreground sm:text-base";

export function StoreDescription({ children, className }: StoreDescriptionProps) {
  let textClasses = textStyles;
  if (className) {
    textClasses = `${textStyles} ${className}`;
  }

  return <p className={textClasses}>{children}</p>;
}
