import { ArtisanShop } from "@/components/store-website/artisan/ArtisanShop";
import { BeautyShop } from "@/components/store-website/beauty/BeautyShop";
import { BoutiqueShop } from "@/components/store-website/boutique/BoutiqueShop";
import { FragranceShop } from "@/components/store-website/fragrance/FragranceShop";
import { FreshShop } from "@/components/store-website/fresh/FreshShop";
import { StoreDesignSwitch } from "@/components/store-website/StoreDesignSwitch";
import { TechShop } from "@/components/store-website/tech/TechShop";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { cardsOfKind, kindOfCategory, severalKinds } from "@/lib/store-kinds";
import { storeShopHref, websiteFor } from "@/lib/store-website";
import { storefrontHref } from "@/lib/storefront";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreKind,
  StoreMenuLink,
  StoreProductCard,
} from "@/lib/types";

// A store's product pages (17.38): the whole shop, one kind of product
// ("Electronics") or one category ("Speakers"). Each template has its own shop,
// used for all three:
//
//   Beauty     filters, banners and pages (17.35)
//   Fragrance  a filter for scents
//   Boutique   filters for sizes and colours (17.57)
//   Tech       products can be compared (17.58)
//   Artisan    a filter for materials (17.60)
//   Fresh      the basket stays in view (17.62)
//
// Server Component: it reads the store's products.

type StoreShopViewProps = {
  store: StorefrontStore;
  /** Show one kind only. */
  kind?: StoreKind;
  /** Show one category only. */
  category?: StoreCategoryLink;
};

export function StoreShopView({ store, kind, category }: StoreShopViewProps) {
  const website = websiteFor(store);
  const allCards = storeProductCards(store);
  const categories = storeCategoryLinks(store);
  const kinds = severalKinds(store, categories);
  // On a category's page, the kind it belongs to.
  const shownKind = kind ?? kindOfCategory(kinds, category?.slug);

  let cards: StoreProductCard[] = allCards;
  const breadcrumbItems: StoreMenuLink[] = [{ label: "Home", href: storefrontHref(store) }];

  if (category !== undefined) {
    cards = allCards.filter((card) => card.category === category.name);
    breadcrumbItems.push({ label: "Shop", href: storeShopHref(store) });
    if (shownKind !== undefined) {
      breadcrumbItems.push({ label: shownKind.name, href: shownKind.href });
    }
  } else if (kind !== undefined) {
    cards = cardsOfKind(kind, allCards);
    breadcrumbItems.push({ label: "Shop", href: storeShopHref(store) });
  }

  const shop = {
    store,
    cards,
    categories,
    shopCount: allCards.length,
    kind,
    category,
    breadcrumbItems,
  };

  return (
    <StoreDesignSwitch
      storeSlug={store.slug}
      builtTemplateId={website.templateId}
      artisan={<ArtisanShop {...shop} />}
      beauty={<BeautyShop {...shop} website={website} />}
      boutique={<BoutiqueShop {...shop} />}
      fragrance={<FragranceShop {...shop} />}
      fresh={<FreshShop {...shop} />}
      tech={<TechShop {...shop} />}
    />
  );
}
