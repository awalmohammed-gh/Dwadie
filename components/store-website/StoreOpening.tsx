import { StoreHero } from "@/components/store-website/StoreHero";
import {
  StoreShowcaseHero,
  type ShowcaseProduct,
} from "@/components/store-website/StoreShowcaseHero";
import { BeautyHero } from "@/components/store-website/beauty/BeautyHero";
import { BoutiqueHero } from "@/components/store-website/boutique/BoutiqueHero";
import { FragranceHero } from "@/components/store-website/fragrance/FragranceHero";
import { FreshHero } from "@/components/store-website/fresh/FreshHero";
import { TechHero } from "@/components/store-website/tech/TechHero";
import { templateHeroStyle } from "@/lib/store-heroes";
import type { StoreBanner } from "@/lib/store-home";
import type {
  StoreBusinessType,
  StoreHeroContent,
  StoreHeroStyle,
  StoreTemplateId,
} from "@/lib/types";

// The opening of a store's homepage, in the design the vendor chose (17.36),
// or else the one its template was made with.
//
// Each design is drawn once and works in every template, because it takes
// the store's own colours and fonts (StoreTheme). Fresh, Fragrance and Artisan
// have their own big photo, and Artisan its own side by side.
//
// Server Component: no client state.

type StoreOpeningProps = {
  templateId: StoreTemplateId;
  businessType: StoreBusinessType;
  /** Leave out for the template's own. */
  heroStyle?: StoreHeroStyle;
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
  /** For "banners": the two smaller ones (storeHeroBanners). */
  sideBanners: StoreBanner[];
  /** For "products": the store's products that have a photo. */
  products: ShowcaseProduct[];
  /** The vendor chose a main colour (TechHero, FragranceHero). */
  hasOwnColour: boolean;
};

const fewestShowcaseProducts = 2;

// The banners are tiles, not a photo from edge to edge, so they have space
// above and below. In Tech, the next section brings the space below.
const spaceAboveBanners = "pt-4 lg:pt-6";
const spaceAroundBanners = `${spaceAboveBanners} pb-7 lg:pb-10`;

export function StoreOpening({
  templateId,
  businessType,
  heroStyle,
  hero,
  actionHref,
  secondaryActionHref,
  sideBanners,
  products,
  hasOwnColour,
}: StoreOpeningProps) {
  const common = { hero, actionHref, secondaryActionHref };

  let style = heroStyle ?? templateHeroStyle(templateId, businessType);
  // A showcase needs products to show. Until there are, the photo stands in.
  if (style === "products" && products.length < fewestShowcaseProducts) {
    style = "split";
  }

  if (style === "products") {
    return <StoreShowcaseHero {...common} products={products} />;
  }

  if (style === "banners") {
    return (
      <TechHero
        {...common}
        sideBanners={sideBanners}
        // Only Tech's own colours keep a coloured button readable on the tile.
        hasOwnColour={hasOwnColour || templateId !== "tech"}
        className={templateId === "tech" ? spaceAboveBanners : spaceAroundBanners}
      />
    );
  }

  if (templateId === "artisan") {
    return <StoreHero {...common} layout={style === "photo" ? "full-width" : "beside"} />;
  }
  if (style === "split") {
    return <BoutiqueHero {...common} />;
  }
  if (templateId === "fresh") {
    return <FreshHero {...common} />;
  }
  if (templateId === "fragrance") {
    return <FragranceHero {...common} hasOwnColour={hasOwnColour} />;
  }
  return <BeautyHero {...common} />;
}
