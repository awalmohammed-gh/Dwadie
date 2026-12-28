import Image from "next/image";
import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { freshSectionHeadingStyles } from "@/components/store-website/fresh/freshStyles";
import type { StorePromotion } from "@/lib/types";

// A Fresh store's promotion on its homepage (17.61): the words on the store's
// colour, with the photo clear beside them. Without a photo the words stand
// alone.
//
// Server Component: no state.

type FreshBannerProps = {
  promotion: StorePromotion;
  /** The button's address (destinationHref). */
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const panelStyles = "overflow-hidden rounded-md bg-store-primary text-surface md:flex";
const photoStyles =
  "relative aspect-2/1 md:order-last md:aspect-auto md:min-h-72 md:w-[55%] lg:min-h-88";
const wordsStyles = "p-6 sm:p-8 md:flex-1 md:self-center lg:p-12 xl:p-14";
const buttonStyles =
  "mt-6 inline-flex min-h-12 items-center rounded-xl bg-surface px-6 text-base font-bold " +
  "text-store-primary transition-colors duration-150 hover:bg-store-primary-soft " +
  "focus-visible:outline-surface lg:mt-7";

export function FreshBanner({ promotion, actionHref }: FreshBannerProps) {
  const { heading, text, image, action } = promotion;
  return (
    <section aria-labelledby="fresh-promo-heading">
      <StoreContainer>
        <div className={panelStyles}>
          {image !== undefined && (
            <div className={photoStyles}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 680px, 100vw"
                className="object-cover object-right"
              />
            </div>
          )}
          <div className={wordsStyles}>
            <h2
              id="fresh-promo-heading"
              className={`${freshSectionHeadingStyles} text-balance text-surface! lg:text-4xl!`}
            >
              {heading}
            </h2>
            {text !== undefined && (
              <p className="mt-3 max-w-110 text-base leading-7 lg:text-lg">{text}</p>
            )}
            <Link href={actionHref} className={buttonStyles}>
              {action.label}
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
