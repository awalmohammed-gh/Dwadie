import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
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
// renders the template-matched section heading and one responsive row of
// 4 to 5 desktop product cards (2 columns on mobile) using the active
// template's card design.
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

const headerRowStyles =
  "flex flex-wrap items-baseline justify-between gap-4";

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

  const compactSpacing = "py-12 lg:py-18";

  return (
    <section
      aria-labelledby="store-featured-heading"
      className={templateId === "artisan" ? sectionSpacing : compactSpacing}
    >
      <StoreContainer>
        {templateId === "tech" && (
          <div className={headerRowStyles}>
            <h2
              id="store-featured-heading"
              className="font-heading text-2xl leading-tight font-extrabold tracking-tight text-store-primary lg:text-[30px]"
            >
              Featured Products
            </h2>
            <Link
              href={shopHref}
              className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-store-action hover:text-store-action-hover"
            >
              <span>Shop all</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        )}

        {templateId === "boutique" && (
          <div className={headerRowStyles}>
            <h2
              id="store-featured-heading"
              className="font-heading text-3xl leading-tight font-semibold tracking-[-0.01em] text-foreground lg:text-[34px]"
            >
              Featured Picks
            </h2>
            <Link
              href={shopHref}
              className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-store-action hover:text-store-action-hover"
            >
              <span>View All Products</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        )}

        {templateId === "fresh" && (
          <div className={headerRowStyles}>
            <h2
              id="store-featured-heading"
              className="font-heading text-2xl leading-tight font-extrabold tracking-tight text-foreground lg:text-[30px]"
            >
              Fresh Picks for Your Home
            </h2>
            <Link
              href={shopHref}
              className="group inline-flex min-h-10 items-center gap-1 text-sm font-bold text-[#CE5F14] hover:text-[#A84B0E]"
            >
              <span>View More Products</span>
              <ChevronRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        )}

        {templateId === "beauty" && (
          <div className={headerRowStyles}>
            <h2
              id="store-featured-heading"
              className="font-heading text-2xl leading-tight font-semibold text-store-primary lg:text-[32px]"
            >
              Featured Products
            </h2>
            <Link
              href={shopHref}
              className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-store-primary underline decoration-[#B06D74]/60 underline-offset-4 hover:text-store-primary-hover"
            >
              <span>Shop All Products</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        )}

        {templateId === "artisan" && (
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
