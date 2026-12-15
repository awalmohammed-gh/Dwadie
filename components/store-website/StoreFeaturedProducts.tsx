import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreProductGrid } from "@/components/store-website/StoreProductGrid";
import { StoreSectionHeader } from "@/components/store-website/StoreSectionHeader";
import {
  sectionContentSpacing,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import type {
  StoreLayoutStyle,
  StoreProductCard,
  StoreTemplateId,
} from "@/lib/types";

// The store's featured products section on its homepage (16.18):
// renders the template-appropriate section header and a single responsive
// row of 4 to 5 desktop product cards (2 columns on mobile) using the
// active template's card design.
//
// Server Component: individual cards run in the browser.

type StoreFeaturedProductsProps = {
  cards: StoreProductCard[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  /** Active website template ID so heading and card design match. */
  templateId?: StoreTemplateId;
  /** Full shop URL for the "Shop all" link. */
  shopHref: string;
};

// Tech template header styles matching TechCategoryGrid.
const techSectionStyles = "py-12 lg:py-16";

const techHeaderRowStyles =
  "flex flex-wrap items-baseline justify-between gap-4";

const techHeadingStyles =
  "font-heading text-2xl leading-tight font-extrabold tracking-tight " +
  "text-store-primary lg:text-[30px]";

const techShopAllStyles =
  "group inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover";

export function StoreFeaturedProducts({
  cards,
  storeSlug,
  layoutStyle,
  templateId = "artisan",
  shopHref,
}: StoreFeaturedProductsProps) {
  if (cards.length === 0) {
    return null;
  }

  const isTech = templateId === "tech";

  return (
    <section
      aria-labelledby="store-featured-heading"
      className={isTech ? techSectionStyles : sectionSpacing}
    >
      <StoreContainer>
        {isTech ? (
          <div className={techHeaderRowStyles}>
            <h2 id="store-featured-heading" className={techHeadingStyles}>
              Featured Products
            </h2>
            <Link href={shopHref} className={techShopAllStyles}>
              <span>Shop all</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        ) : (
          <StoreSectionHeader
            id="store-featured-heading"
            title="Featured products"
            link={{ label: "Shop all", href: shopHref }}
          />
        )}

        <StoreProductGrid
          cards={cards}
          storeSlug={storeSlug}
          layoutStyle={layoutStyle}
          templateId={templateId}
          label="Featured products"
          oneRow
          className={sectionContentSpacing}
        />
      </StoreContainer>
    </section>
  );
}
