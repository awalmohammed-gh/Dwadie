import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { StoreBuyButton } from "@/components/store-website/StoreBuyButton";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreProductPhoto } from "@/components/store-website/StoreProductPhoto";
import {
  artisanDots,
  artisanTextLinkStyles,
} from "@/components/store-website/artisan/artisanStyles";
import { pieceFacts } from "@/lib/store-details";
import type { StoreProductCard } from "@/lib/types";

// One of an Artisan store's featured products shown large on its homepage
// (17.59, closeUpProduct), with its material, size and care in the vendor's own
// words.
//
// Server Component: the photo and the button run in the browser.

type ArtisanCloseUpProps = {
  heading: string;
  card: StoreProductCard;
  storeSlug: string;
};

// ── Styles ───────────────────────────────────────────────────

const bandStyles = "bg-store-band";
const layoutStyles =
  "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 xl:gap-24";
// Phones: the photo reaches both edges of the screen.
const photoStyles =
  "relative aspect-square overflow-hidden bg-store-page max-lg:-mx-4 sm:max-lg:-mx-5 " +
  "sm:max-lg:aspect-3/2";
const wordsStyles = "py-9 lg:py-14";

const headingStyles = "text-base leading-6 font-semibold text-store-accent";
const nameStyles =
  "mt-1.5 font-heading text-[2rem] leading-[1.1] font-semibold tracking-[-0.015em] text-balance " +
  "lg:text-[2.75rem]";

const factsStyles = `mt-6 border-t-2 ${artisanDots} lg:mt-8`;
const factStyles = `grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b-2 ${artisanDots} py-3.5 text-base leading-6`;

const actionsStyles = "mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-9";

export function ArtisanCloseUp({ heading, card, storeSlug }: ArtisanCloseUpProps) {
  return (
    <section aria-labelledby="store-close-up-heading" className={bandStyles}>
      <StoreContainer>
        <div className={layoutStyles}>
          <div className={photoStyles}>
            <StoreProductPhoto card={card} imageSizes="(min-width: 1024px) 590px, 100vw" />
          </div>

          <div className={wordsStyles}>
            <h2 id="store-close-up-heading" className={headingStyles}>
              {heading}
            </h2>
            <h3 className={nameStyles}>{card.name}</h3>
            <ProductPrice
              currentPrice={card.price}
              originalPrice={card.originalPrice}
              className="mt-3"
            />

            <dl className={factsStyles}>
              {pieceFacts(card).map(({ name, value }) => (
                <div key={name} className={factStyles}>
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className={actionsStyles}>
              <div className="w-48">
                <StoreBuyButton card={card} storeSlug={storeSlug} look="solid" />
              </div>
              <Link href={card.href} className={`${artisanTextLinkStyles} gap-2`}>
                See it in full
                <span className="sr-only">, {card.name}</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
