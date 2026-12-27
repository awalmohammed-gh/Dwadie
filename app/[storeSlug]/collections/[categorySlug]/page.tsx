import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BeautyShop } from "@/components/store-website/beauty/BeautyShop";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreDesignSwitch } from "@/components/store-website/StoreDesignSwitch";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { layoutStyleFor } from "@/lib/store-business-types";
import {
  categoryProductCards,
  findStoreCategory,
  storeCategoryLinks,
  storeProductCards,
} from "@/lib/store-catalog";
import { storeShopHref, websiteFor } from "@/lib/store-website";
import {
  findStorefront,
  sampleStorefronts,
  storefrontCategoryDetails,
  storefrontHref,
} from "@/lib/storefront";

// One category of a store, for example /amasfashion/collections/dresses
// (16.23, VS1): the category's name and description, the category links
// with this one marked, and its products with the count and order.
// The address matches the dashboard's category links
// (buildCategoryPublicUrl). A hidden or empty category has no page.
//
// A Beauty store shows it in its shop's design (17.35).
//
// Server Component: it reads the store's data.

// Builds a page for every listed category of every sample store ahead
// of time.
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    storefrontCategoryDetails(store).map((category) => ({
      storeSlug: store.slug,
      categorySlug: category.slug,
    })),
  );
}

// The browser tab reads "Dresses | Ama's Fashion".
export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/collections/[categorySlug]">): Promise<Metadata> {
  const { storeSlug, categorySlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Category not found" };
  }

  const category = findStoreCategory(store, categorySlug);
  if (category === undefined) {
    return { title: "Category not found" };
  }

  return { title: category.name, description: category.description };
}

export default async function StoreCategoryPage({
  params,
}: PageProps<"/[storeSlug]/collections/[categorySlug]">) {
  const { storeSlug, categorySlug } = await params;

  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const category = findStoreCategory(store, categorySlug);
  if (category === undefined) {
    notFound();
  }

  const website = websiteFor(store);
  const shopHref = storeShopHref(store);
  const cards = categoryProductCards(store, category);
  const categories = storeCategoryLinks(store);

  return (
    <StoreDesignSwitch
      storeSlug={store.slug}
      builtTemplateId={website.templateId}
      beauty={
        <BeautyShop
          store={store}
          website={website}
          cards={cards}
          categories={categories}
          shopCount={storeProductCards(store).length}
          category={category}
        />
      }
    >
      <StorePageTitle
        title={category.name}
        breadcrumbItems={[
          { label: "Home", href: storefrontHref(store) },
          { label: "Shop", href: shopHref },
        ]}
        description={category.description}
      />

      <StoreContainer className={sectionSpacing}>
        <StoreCategoryLinks
          categories={categories}
          shopHref={shopHref}
          currentSlug={category.slug}
          className="mb-6"
        />
        <StoreProductListing
          cards={cards}
          storeSlug={store.slug}
          layoutStyle={layoutStyleFor(website.businessType)}
          templateId={website.templateId}
          label={category.name}
        />
      </StoreContainer>
    </StoreDesignSwitch>
  );
}
