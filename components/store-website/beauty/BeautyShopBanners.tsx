import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { beautyArrowStyles } from "@/components/store-website/beauty/beautyStyles";
import type {
  StoreCategoryLink,
  StorePromotion,
  StoreProductCard,
  StoreWebsiteImage,
} from "@/lib/types";

// The banners of a Beauty shop page (17.35), made from what the vendor already
// has:
//
//   the offers      above the products, with the largest discount
//   the promotion   beside it, the one from the homepage
//   a category      between the rows of products
//
// A banner with nothing to show is left out. The whole banner is one link.
//
// Server Component: only words, photos and links.

// ── Styles ───────────────────────────────────────────────────

// Phones swipe between the two; from 768px they stand side by side.
const pairStyles =
  "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 " +
  "[scrollbar-width:none] sm:-mx-5 sm:scroll-px-5 sm:px-5 md:mx-0 md:grid md:overflow-visible " +
  "md:px-0 lg:gap-5";
const pairColumns = "md:grid-cols-2 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]";
const pairItemStyles = "flex shrink-0 snap-start md:w-auto";

const bannerStyles =
  "group relative isolate flex min-h-52 w-full flex-col justify-center overflow-hidden " +
  "rounded-xl p-5 sm:p-7 lg:min-h-60 lg:p-9";
const photoStyles =
  "object-cover transition-transform duration-500 group-hover:scale-[1.02] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";

const headingStyles =
  "font-heading text-2xl leading-[1.12] font-semibold tracking-[-0.02em] wrap-break-word " +
  "lg:text-[2rem]";
const textStyles = "mt-2 text-[15px] leading-6";
const linkWordsStyles =
  "mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold underline-offset-[6px] " +
  "group-hover:underline lg:mt-5";

/** The words that say where a banner goes, with the arrow. */
function LinkWords({ children }: { children: ReactNode }) {
  return (
    <span className={linkWordsStyles}>
      {children}
      <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
    </span>
  );
}

// ── Above the products ───────────────────────────────────────

type BeautyShopBannersProps = {
  /** The largest discount first (storeDeals). */
  offers: StoreProductCard[];
  offersHref: string;
  offersPhoto?: StoreWebsiteImage;
  promotion?: StorePromotion;
  promotionHref?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

export function BeautyShopBanners({
  offers,
  offersHref,
  offersPhoto,
  promotion,
  promotionHref,
  className = "",
}: BeautyShopBannersProps) {
  const [largest] = offers;
  const hasOffers = largest !== undefined;
  const hasPromotion = promotion !== undefined && promotionHref !== undefined;
  if (!hasOffers && !hasPromotion) {
    return null;
  }

  const hasBoth = hasOffers && hasPromotion;
  const itemWidth = hasBoth ? "w-[88%]" : "w-full";

  return (
    <ul
      role="list"
      aria-label="Offers and sets"
      className={`${pairStyles} ${hasBoth ? pairColumns : ""} ${className}`}
    >
      {hasOffers && (
        <li className={`${pairItemStyles} ${itemWidth}`}>
          <Link href={offersHref} className={`${bannerStyles} bg-store-band text-store-primary`}>
            {offersPhoto !== undefined && (
              <span className="absolute inset-y-0 right-0 -z-10 w-[40%] overflow-hidden sm:w-[46%]">
                <Image
                  src={offersPhoto.src}
                  alt=""
                  fill
                  preload
                  sizes="(min-width: 768px) 340px, 45vw"
                  className={`${photoStyles} object-[62%_60%]`}
                />
              </span>
            )}
            <span className={offersPhoto === undefined ? undefined : "block w-[60%] sm:w-[52%] sm:pr-3"}>
              <span className={`${headingStyles} block`}>
                Up to {discountPercentage(largest.originalPrice, largest.price)}% off
              </span>
              <span className={`${textStyles} block text-foreground/80`}>
                {offers.length} {offers.length === 1 ? "product is" : "products are"} on offer now.
              </span>
              <LinkWords>View all offers</LinkWords>
            </span>
          </Link>
        </li>
      )}

      {hasPromotion && (
        <li className={`${pairItemStyles} ${itemWidth}`}>
          <Link href={promotionHref} className={`${bannerStyles} bg-store-primary text-surface`}>
            {promotion.image !== undefined && (
              <>
                <Image
                  src={promotion.image.src}
                  alt=""
                  fill
                  preload
                  sizes="(min-width: 768px) 500px, 88vw"
                  className={`${photoStyles} -z-10 object-[100%_72%]`}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-r from-store-primary from-25% to-transparent to-70%"
                />
              </>
            )}
            <span className="block max-w-[58%]">
              <span className={`${headingStyles} block lg:text-[1.75rem]`}>
                {promotion.heading}
              </span>
              <LinkWords>{promotion.action.label}</LinkWords>
            </span>
          </Link>
        </li>
      )}
    </ul>
  );
}

// ── Between the products ─────────────────────────────────────

export function BeautyCategoryBanner({ category }: { category: StoreCategoryLink }) {
  return (
    <Link href={category.href} className={`${bannerStyles} bg-store-primary text-surface`}>
      {category.imageSrc !== undefined && (
        <span className="absolute inset-y-0 right-0 -z-10 w-[48%] overflow-hidden">
          <Image
            src={category.imageSrc}
            alt=""
            fill
            sizes="(min-width: 1280px) 460px, 50vw"
            className={`${photoStyles} object-[50%_28%]`}
          />
        </span>
      )}
      <span className="block w-[50%] pr-4">
        <span className={`${headingStyles} block`}>{category.name}</span>
        {category.description !== undefined && (
          <span className={`${textStyles} block text-surface/90`}>{category.description}</span>
        )}
        <LinkWords>Shop {category.name}</LinkWords>
      </span>
    </Link>
  );
}
