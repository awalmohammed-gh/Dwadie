import {
  chosenKinds,
  sampleProductPhotos,
  type KindsChoice,
} from "@/lib/product-kinds";
import type { StoreBanner } from "@/lib/store-home";
import type { StoreCategoryChoice, StoreTemplateId } from "@/lib/types";

// What store setup's preview shows until the vendor has their own (17.36):
// a cover photo for each template, and products and categories that match
// what they said they sell.

/** Before anything is chosen, the preview shows one kind of product. */
const firstKindFor: Record<StoreTemplateId, string> = {
  tech: "Electronics",
  boutique: "Fashion",
  fresh: "Groceries",
  beauty: "Beauty",
  fragrance: "Beauty",
  artisan: "Arts & Crafts",
};

export const sampleCovers: Record<StoreTemplateId, string> = {
  tech: "/images/templates/tech/hero-banner.jpg",
  boutique: "/images/templates/boutique/hero-banner.jpg",
  fresh: "/images/templates/fresh/hero-banner.jpg",
  beauty: "/images/templates/beauty/hero-banner.jpg",
  fragrance: "/images/templates/fragrance/hero.webp",
  artisan: "/images/marketplace/interest-crafts.jpg",
};

/** The vendor's kinds, or one that suits the template while none is chosen. */
function kindsToShow(choice: KindsChoice, templateId: StoreTemplateId): KindsChoice {
  if (choice.sells.length > 0) {
    return choice;
  }
  const kind = firstKindFor[templateId];
  return { category: kind, sells: [kind] };
}

export function samplePhotosFor(
  choice: KindsChoice,
  templateId: StoreTemplateId,
  count: number,
): string[] {
  return sampleProductPhotos(kindsToShow(choice, templateId), count);
}

/** The first store categories, as the two smaller banners beside a hero. */
export function sampleBannersFor(
  choice: KindsChoice,
  categories: StoreCategoryChoice[],
  templateId: StoreTemplateId,
): StoreBanner[] {
  const kinds = chosenKinds(kindsToShow(choice, templateId));
  const suggested = kinds.flatMap(({ name: kind, starterCategories }) =>
    starterCategories.map((name) => ({ name, kind })),
  );
  const shown = [...categories, ...suggested].slice(0, 2);

  return shown.map(({ name, kind }, index) => {
    const photo = kinds.find((one) => one.name === kind)?.sampleProducts[index];
    return {
      heading: name,
      actionLabel: "Shop now",
      href: "#storefront-preview",
      image: photo === undefined ? undefined : { src: photo, alt: "" },
    };
  });
}
