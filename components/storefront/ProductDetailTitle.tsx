// The product's name, the product page's only main heading (10.18, SV14):
// 24px on phones, 28px from 640px and 32px from 1024px, bold heading font
// in near black.
//
// Server Component: no state.

type ProductDetailTitleProps = {
  children: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 24px, 28px from 640px, 32px from 1024px; slightly tight letters.
const titleStyles =
  "font-heading text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground " +
  "sm:text-[1.75rem] lg:text-[2rem]";

export function ProductDetailTitle({ children, className }: ProductDetailTitleProps) {
  let titleClasses = titleStyles;
  if (className) {
    titleClasses = `${titleStyles} ${className}`;
  }

  return <h1 className={titleClasses}>{children}</h1>;
}
