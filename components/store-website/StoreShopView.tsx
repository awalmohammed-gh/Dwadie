import { ArtisanShop } from "@/components/store-website/artisan/ArtisanShop";
import { BeautyShop } from "@/components/store-website/beauty/BeautyShop";
import { BoutiqueShop } from "@/components/store-website/boutique/BoutiqueShop";
import { FragranceShop } from "@/components/store-website/fragrance/FragranceShop";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreDesignSwitch } from "@/components/store-website/StoreDesignSwitch";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { TechShop } from "@/components/store-website/tech/TechShop";
import { layoutStyleFor } from "@/lib/store-business-types";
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
// ("Electronics") or one category ("Speakers"). They have the same title,
// links and list, so they are one view.
//
// A Beauty store has its own, with filters, banners and pages (17.35), and so
// has a Fragrance store, with a filter for scents, a Boutique store, with
// filters for sizes and colours (17.57), a Tech store, where products can be
// compared (17.58), and an Artisan store, with a filter for materials (17.60).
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

  let title = "Shop";
  let description: string | undefined =
    `Everything from ${store.name}. Order on WhatsApp in a few taps.`;
  let cards: StoreProductCard[] = allCards;
  const breadcrumbItems: StoreMenuLink[] = [{ label: "Home", href: storefrontHref(store) }];

  if (category !== undefined) {
    title = category.name;
    description = category.description;
    cards = allCards.filter((card) => card.category === category.name);
    breadcrumbItems.push({ label: "Shop", href: storeShopHref(store) });
    if (shownKind !== undefined) {
      breadcrumbItems.push({ label: shownKind.name, href: shownKind.href });
    }
  } else if (kind !== undefined) {
    title = kind.name;
    description = undefined;
    cards = cardsOfKind(kind, allCards);
    breadcrumbItems.push({ label: "Shop", href: storeShopHref(store) });
  }

  const shop = {
    store,
    website,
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
      artisan={
        <ArtisanShop
          store={store}
          cards={cards}
          categories={categories}
          shopCount={shop.shopCount}
          kind={kind}
          category={category}
          breadcrumbItems={breadcrumbItems}
        />
      }
      boutique={
        <BoutiqueShop
          store={store}
          cards={cards}
          categories={categories}
          shopCount={shop.shopCount}
          kind={kind}
          category={category}
          breadcrumbItems={breadcrumbItems}
        />
      }
      beauty={<BeautyShop {...shop} />}
      fragrance={<FragranceShop {...shop} />}
      tech={
        <TechShop
          store={store}
          cards={cards}
          categories={categories}
          shopCount={shop.shopCount}
          kind={kind}
          category={category}
          breadcrumbItems={breadcrumbItems}
        />
      }
    >
      <StorePageTitle
        title={title}
        breadcrumbItems={breadcrumbItems}
        description={description}
      />

      <StoreContainer className={sectionSpacing}>
        <StoreCategoryLinks
          store={store}
          categories={categories}
          currentKind={shownKind}
          currentSlug={category?.slug}
          className="mb-6"
        />
        <StoreProductListing
          cards={cards}
          storeSlug={store.slug}
          layoutStyle={layoutStyleFor(website.businessType)}
          templateId={website.templateId}
          label={title === "Shop" ? `${store.name} products` : title}
        />
      </StoreContainer>
    </StoreDesignSwitch>
  );
}
