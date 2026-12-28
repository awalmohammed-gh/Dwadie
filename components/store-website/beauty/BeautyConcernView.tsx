"use client";

import { SearchX } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { useIsInBrowser } from "@/components/store-website/useIsInBrowser";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { layoutStyleFor } from "@/lib/store-business-types";
import { pickBySlug } from "@/lib/store-catalog";
import { storeShopHref } from "@/lib/store-website";
import { storefrontHref } from "@/lib/storefront";
import type { StorefrontStore, StoreProductCard, StoreWebsite } from "@/lib/types";

// The products of one of the vendor's groups (17.35, 18.9): the ones chosen,
// in their order.
//
// A group the vendor added in the dashboard is only in their browser, so the
// server can't know whether a name it doesn't recognise is wrong. The page
// decides that once it can read what the browser saved.
//
// Client Component: it shows the vendor's edited website when this browser
// has one (useStoreWebsite).

type BeautyConcernViewProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  /** Every product the store shows. */
  cards: StoreProductCard[];
  concernId: string;
};

// The message in the middle of the page, with room around it.
const missingStyles = "flex min-h-96 flex-col items-center justify-center py-20 text-center";
const missingIconStyles =
  "flex size-20 items-center justify-center rounded-full bg-muted text-store-primary";

export function BeautyConcernView({
  store,
  builtWebsite,
  cards,
  concernId,
}: BeautyConcernViewProps) {
  const website = useStoreWebsite(builtWebsite);
  const isInBrowser = useIsInBrowser();
  const concern = website.promotionalCollections?.find(({ id }) => id === concernId);

  if (concern === undefined && !isInBrowser) {
    return <div className="min-h-96" />;
  }

  if (concern === undefined) {
    return (
      <StoreContainer className={missingStyles}>
        <div aria-hidden="true" className={missingIconStyles}>
          <SearchX className="size-10" />
        </div>
        <h1 className="mt-5 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
          We can&apos;t find that page
        </h1>
        <p className="mt-2 max-w-100 text-base text-muted-foreground">
          The link may be wrong, or {store.name} may have changed this page.
        </p>
        <ButtonLink href={storeShopHref(store)} className="mt-6">
          See all products
        </ButtonLink>
      </StoreContainer>
    );
  }

  return (
    <>
      <StorePageTitle
        title={concern.title}
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
        description={`Chosen by ${store.name}.`}
      />

      <StoreContainer className={sectionSpacing}>
        <StoreProductListing
          cards={pickBySlug(cards, concern.productSlugs)}
          storeSlug={store.slug}
          layoutStyle={layoutStyleFor(website.businessType)}
          templateId={website.templateId}
          label={concern.title}
        />
      </StoreContainer>
    </>
  );
}
