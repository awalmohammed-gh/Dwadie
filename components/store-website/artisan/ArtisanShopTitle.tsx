import Image from "next/image";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { artisanPageHeadingStyles } from "@/components/store-website/artisan/artisanStyles";
import { ArtisanWeave } from "@/components/store-website/artisan/ArtisanWeave";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { StoreMenuLink } from "@/lib/types";

// The top of an Artisan store's shop pages (17.60): the page's name on the
// deeper cream, with the woven band under it. A category's page has its photo
// too, standing on the band.
//
// Server Component: no state.

type ArtisanShopTitleProps = {
  title: string;
  description?: string;
  /** The category's photo. Left out on the shop page. */
  photoSrc?: string;
  breadcrumbItems: StoreMenuLink[];
};

// ── Styles ───────────────────────────────────────────────────

const layoutStyles = "md:flex md:items-stretch md:gap-10 lg:gap-16";
const wordsStyles = "pt-4 pb-8 md:flex-1 lg:pt-5 lg:pb-12";
const descriptionStyles = "mt-3 max-w-150 text-base leading-7 text-foreground/80 lg:text-lg";
// Phones: the photo reaches both edges of the screen.
const photoStyles =
  "relative h-44 max-md:-mx-4 sm:max-md:-mx-5 md:h-auto md:min-h-56 md:w-[44%] lg:min-h-68";

export function ArtisanShopTitle({
  title,
  description,
  photoSrc,
  breadcrumbItems,
}: ArtisanShopTitleProps) {
  return (
    <div className="bg-store-band">
      <StoreContainer>
        <div className={layoutStyles}>
          <div className={wordsStyles}>
            <Breadcrumbs items={breadcrumbItems} current={title} />
            <h1 className={`${artisanPageHeadingStyles} mt-5 lg:mt-7`}>{title}</h1>
            {description !== undefined && <p className={descriptionStyles}>{description}</p>}
          </div>
          {photoSrc !== undefined && (
            <div className={photoStyles}>
              <Image
                src={photoSrc}
                alt=""
                fill
                preload
                sizes="(min-width: 768px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </StoreContainer>
      <ArtisanWeave />
    </div>
  );
}
