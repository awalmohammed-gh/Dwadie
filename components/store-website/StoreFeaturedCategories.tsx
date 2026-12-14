import Image from "next/image";
import Link from "next/link";
import { ImageOff } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreSectionHeader } from "@/components/store-website/StoreSectionHeader";
import {
  sectionContentSpacing,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import type { StoreCategoryLink } from "@/lib/types";

// The store's chosen categories on its homepage (16.17): a tile for each,
// with a photo, the category's name and how many products it has. Each
// tile opens its category page. "Shop all" leads to the shop.
//
// Server Component: no state.

type StoreFeaturedCategoriesProps = {
  categories: StoreCategoryLink[];
  /** The shop's address, for "Shop all". */
  shopHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// Two across on phones, four from 1024px; 16px gaps, 24px from 1024px.
const gridStyles = "grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6";

// Each tile: the whole tile is the link. 12px corners, a darker border on
// hover, the focus ring round the tile.
const tileStyles =
  "group flex h-full flex-col overflow-hidden rounded-xl border border-border " +
  "bg-surface transition-colors duration-150 hover:border-input";

// The photo: square, pale grey while it loads.
const photoStyles = "relative aspect-square w-full overflow-hidden bg-muted";

// The stand-in when a category has no photo.
const fallbackStyles =
  "absolute inset-0 flex items-center justify-center text-muted-foreground";

// The words under the photo: 12px padding, 16px from 1024px.
const wordsStyles = "p-3 lg:p-4";
const nameStyles =
  "text-[15px] leading-6 font-semibold text-foreground group-hover:text-store-primary";
const countStyles = "text-[13px] leading-5 text-muted-foreground";

/** "1 product" or "4 products". */
function productCountText(count: number): string {
  if (count === 1) {
    return "1 product";
  }
  return `${count} products`;
}

export function StoreFeaturedCategories({ categories, shopHref }: StoreFeaturedCategoriesProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="store-categories-heading" className={sectionSpacing}>
      <StoreContainer>
        <StoreSectionHeader
          id="store-categories-heading"
          title="Shop by category"
          link={{ label: "Shop all", href: shopHref }}
        />

        <ul role="list" className={`${gridStyles} ${sectionContentSpacing}`}>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link href={category.href} className={tileStyles}>
                <div className={photoStyles}>
                  {category.imageSrc !== undefined && (
                    <Image
                      src={category.imageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 1320px) 300px, (min-width: 1024px) 25vw, 50vw"
                      className="object-cover"
                    />
                  )}
                  {category.imageSrc === undefined && (
                    <div aria-hidden="true" className={fallbackStyles}>
                      <ImageOff className="size-8" />
                    </div>
                  )}
                </div>
                <div className={wordsStyles}>
                  <p className={nameStyles}>{category.name}</p>
                  <p className={countStyles}>{productCountText(category.productCount)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
