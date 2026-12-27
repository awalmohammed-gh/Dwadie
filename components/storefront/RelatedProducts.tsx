import Link from "next/link";
import { StoreProductGrid } from "@/components/store-website/StoreProductGrid";
import type { StoreLayoutStyle, StoreProductCard, StoreTemplateId } from "@/lib/types";

// "More from Ama's Fashion" under a product (10.25, SV17): other products
// from the same store, on the cards of the store's own template (17.32). A
// product with sizes to choose therefore says so on its button, the same as
// everywhere else in the store.
//
// With none to show, the whole section is left out rather than showing an
// empty state.
//
// No "use client" of its own: the cards inside run in the browser.

type RelatedProductsProps = {
  cards: StoreProductCard[];
  storeSlug: string;
  /** The store's name, for the heading. */
  storeName: string;
  /** The store's shop page, for "Shop all". */
  shopHref: string;
  templateId: StoreTemplateId;
  layoutStyle: StoreLayoutStyle;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const headerRow = "flex items-baseline justify-between gap-4";
const headingStyles =
  "font-heading text-xl font-bold tracking-[-0.01em] text-foreground sm:text-2xl";
// Boutique's headings are lighter and larger.
const editorialHeadingStyles =
  "font-heading text-[1.75rem] leading-tight font-normal tracking-[-0.02em] text-foreground " +
  "lg:text-[2.25rem]";
const linkStyles =
  "inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-store-action " +
  "underline underline-offset-[6px] hover:text-store-action-hover";
const gridSpacing = "mt-4";

export function RelatedProducts({
  cards,
  storeSlug,
  storeName,
  shopHref,
  templateId,
  layoutStyle,
  className,
}: RelatedProductsProps) {
  if (cards.length === 0) {
    return null;
  }

  const heading = `More from ${storeName}`;

  let headingClasses = headingStyles;
  if (templateId === "boutique") {
    headingClasses = editorialHeadingStyles;
  }

  return (
    <section aria-label={heading} className={className}>
      <div className={headerRow}>
        <h2 className={headingClasses}>{heading}</h2>
        <Link href={shopHref} className={linkStyles}>
          Shop all
        </Link>
      </div>
      <StoreProductGrid
        cards={cards}
        storeSlug={storeSlug}
        templateId={templateId}
        layoutStyle={layoutStyle}
        label={heading}
        oneRow
        className={gridSpacing}
      />
    </section>
  );
}
