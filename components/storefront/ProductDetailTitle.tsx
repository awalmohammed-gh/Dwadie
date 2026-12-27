// The product's name, the product page's only main heading (10.18, SV14):
// 24px on phones, 28px from 640px and 32px from 1024px, bold heading font
// in near black.
//
// Server Component: no state.

type ProductDetailTitleProps = {
  children: string;
  /** Lighter and larger, for the Boutique design (17.32). */
  isEditorial?: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 24px, 28px from 640px, 32px from 1024px; slightly tight letters.
const titleStyles =
  "font-heading text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground " +
  "sm:text-[1.75rem] lg:text-[2rem]";
const editorialTitleStyles =
  "font-heading text-[2rem] font-normal leading-[1.1] tracking-[-0.02em] text-foreground " +
  "lg:text-[2.75rem]";

export function ProductDetailTitle({
  children,
  isEditorial = false,
  className,
}: ProductDetailTitleProps) {
  let titleClasses = titleStyles;
  if (isEditorial) {
    titleClasses = editorialTitleStyles;
  }
  if (className) {
    titleClasses = `${titleClasses} ${className}`;
  }

  return <h1 className={titleClasses}>{children}</h1>;
}
