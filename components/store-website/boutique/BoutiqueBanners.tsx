import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  boutiqueArrowStyles,
  boutiqueLightButtonStyles,
  boutiqueSectionHeadingStyles,
  boutiqueSectionSpacing,
} from "@/components/store-website/boutique/boutiqueStyles";
import { destinationHref } from "@/lib/store-website";
import type { StorefrontStore, StorePromotion } from "@/lib/types";

// The vendor's promotions on a Boutique homepage: a light banner, and a second
// one in the store's colour beside it. With one promotion, the banner has the
// whole row.
//
// The words stand on the left. The photo fades into the banner's colour behind
// them, so any photo fits and the words can always be read.
//
// Server Component: no client state.

type BoutiqueBannersProps = {
  store: StorefrontStore;
  /** One or two. */
  promotions: StorePromotion[];
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "grid gap-3 xl:gap-4";
const twoColumns = "lg:grid-cols-2";

const bannerStyles =
  "group relative isolate flex min-h-52 items-center overflow-hidden rounded-md " +
  "focus-within:outline-offset-2 sm:min-h-56 xl:min-h-60";
const looks = [
  {
    banner: "bg-store-band text-foreground",
    eyebrow: "text-store-action",
  },
  {
    banner: "bg-store-action text-surface [&_a:focus-visible]:outline-surface",
    eyebrow: "text-surface/85",
  },
];

const photoFrameStyles =
  "absolute inset-y-0 right-0 -z-10 w-3/4 " +
  "mask-[linear-gradient(to_right,transparent_5%,black_55%)]";
const photoStyles = "object-cover object-[85%_25%]";

const wordsStyles = "w-[62%] py-6 pl-5 sm:w-[56%] sm:pl-8 xl:pl-10";
const wordsAloneStyles = "px-5 py-6 sm:px-8 xl:px-10";
const eyebrowStyles = "mb-2 text-[11px] leading-4 font-semibold tracking-[0.12em] uppercase";
const textStyles = "mt-2 max-w-72 text-sm leading-5 xl:text-[15px] xl:leading-6";

export function BoutiqueBanners({ store, promotions }: BoutiqueBannersProps) {
  if (promotions.length === 0) {
    return null;
  }

  return (
    <div className={boutiqueSectionSpacing}>
      <StoreContainer>
        <div className={promotions.length === 1 ? rowStyles : `${rowStyles} ${twoColumns}`}>
          {promotions.map(({ eyebrow, heading, text, image, action }, index) => {
            const look = looks[index % looks.length];
            return (
              <article key={index} className={`${bannerStyles} ${look?.banner}`}>
                {image !== undefined && (
                  <div className={photoFrameStyles}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 38vw, 75vw"
                      className={photoStyles}
                    />
                  </div>
                )}

                <div className={image === undefined ? wordsAloneStyles : wordsStyles}>
                  {eyebrow !== undefined && (
                    <p className={`${eyebrowStyles} ${look?.eyebrow}`}>{eyebrow}</p>
                  )}
                  <h2 className={`${boutiqueSectionHeadingStyles} text-inherit`}>{heading}</h2>
                  {text !== undefined && <p className={textStyles}>{text}</p>}
                  <Link
                    href={destinationHref(store, action.to)}
                    className={`mt-4 ${boutiqueLightButtonStyles}`}
                  >
                    {action.label}
                    <ArrowRight aria-hidden="true" strokeWidth={1.75} className={boutiqueArrowStyles} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </StoreContainer>
    </div>
  );
}
