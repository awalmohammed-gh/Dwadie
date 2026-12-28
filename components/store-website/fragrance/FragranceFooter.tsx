import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { FragranceBrand } from "@/components/store-website/fragrance/FragranceBrand";
import {
  fragranceArrowStyles,
  fragranceButtonOnDark,
} from "@/components/store-website/fragrance/fragranceStyles";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { fragranceWords, scentFamilies } from "@/lib/fragrance";
import { storeProductCards } from "@/lib/store-catalog";
import { footerCategoryLinks } from "@/lib/store-kinds";
import { isPartOn, sectionHeadings } from "@/lib/store-sections";
import {
  dwadieMarketplaceLink,
  dwadieWebsiteCredit,
  storeAboutHref,
  storeContactHref,
  storeFaqHref,
  storePolicyHref,
  storeShopHref,
} from "@/lib/store-website";
import { storefrontHref, storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreMenuLink,
  StoreWebsite,
} from "@/lib/types";

// The compact dark bottom of every page of a Fragrance store, the checkout
// included: the name, three columns of links, then Dwadie's line.
//
// Server Component: only links and words.

type FragranceFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  /** The store's categories that have products. */
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const footerStyles = "bg-store-footer text-surface [&_a:focus-visible]:outline-surface";
const gridStyles =
  "grid grid-cols-2 gap-x-6 gap-y-9 py-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-10 lg:py-13";
const taglineStyles = "mt-2 max-w-72 text-[15px] leading-6 text-surface/80";

const columnHeadingStyles = "font-heading text-[17px] leading-6 font-medium";
const linkListStyles = "mt-2.5 flex flex-col";
const linkStyles =
  "inline-flex min-h-8.5 items-center text-sm text-surface/80 underline-offset-4 " +
  "transition-colors duration-150 hover:text-surface hover:underline";

const bottomStyles =
  "flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-surface/15 py-5";
const creditStyles =
  "inline-flex min-h-11 items-center gap-1 text-sm text-surface/80 underline-offset-4 " +
  "hover:text-surface hover:underline";

/** The homepage's sections that this store has, and the store's own pages. */
function storeLinks({
  store,
  website,
  categories,
  offersHref,
}: FragranceFooterProps): StoreMenuLink[] {
  const homeHref = storefrontHref(store);
  const headings = sectionHeadings(store, website, categories);
  const links: StoreMenuLink[] = [];

  if (isPartOn(website, "newArrivals") && (website.newArrivalSlugs ?? []).length > 0) {
    links.push({ label: headings.newArrivals, href: `${homeHref}#new-arrivals` });
  }
  if (isPartOn(website, "featuredProducts") && website.featuredProductSlugs.length > 0) {
    links.push({ label: headings.featuredProducts, href: `${homeHref}#bestsellers` });
  }
  if (offersHref !== undefined) {
    links.push({ label: fragranceWords(store).offers, href: offersHref });
  }
  if (
    isPartOn(website, "categories") &&
    scentFamilies(storeProductCards(store)).length > 1
  ) {
    links.push({ label: "Shop by scent", href: `${homeHref}#shop-by-scent` });
  }
  links.push({ label: "About us", href: storeAboutHref(store) });
  return links;
}

export function FragranceFooter(props: FragranceFooterProps) {
  const { store, website, categories } = props;
  const words = fragranceWords(store);
  const hasOwnColour = website.brandColours?.primary !== undefined;
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  const shopLinks: StoreMenuLink[] = [
    { label: words.all, href: storeShopHref(store) },
    ...footerCategoryLinks(store, categories),
  ];
  const supportLinks: StoreMenuLink[] = [
    { label: words.guidance, href: storeContactHref(store) },
    ...website.policies.map((policy) => ({
      label: policy.title,
      href: storePolicyHref(store, policy.key),
    })),
    { label: "FAQs", href: storeFaqHref(store) },
  ];

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={gridStyles}>
          <div className="max-lg:col-span-full">
            <FragranceBrand store={store} />
            <p className={taglineStyles}>{website.tagline}</p>

            {store.socialLinks.length > 0 && (
              <ul
                role="list"
                aria-label={`${store.name} on social media`}
                className="mt-4 flex flex-wrap gap-2"
              >
                {store.socialLinks.map((link) => (
                  <li key={link.platform}>
                    <StoreSocialLink link={link} storeName={store.name} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <LinkColumn heading={words.categories} links={shopLinks} isLong />
          <LinkColumn heading="Store" links={storeLinks(props)} />
          <LinkColumn heading="Support" links={supportLinks} whatsAppHref={whatsAppHref} />
        </div>

        <div className={bottomStyles}>
          <Link href={dwadieWebsiteCredit.href} className={creditStyles}>
            Powered by <span className="font-bold text-surface">Dwadie</span>
          </Link>
          <Link
            href={dwadieMarketplaceLink.href}
            className={`${fragranceButtonOnDark(hasOwnColour)} min-h-11! px-5! text-sm!`}
          >
            Browse marketplace
            <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
          </Link>
        </div>
      </StoreContainer>
    </footer>
  );
}

type LinkColumnProps = {
  heading: string;
  links: StoreMenuLink[];
  /** Adds "Order on WhatsApp" at the top. */
  whatsAppHref?: string;
  /** On phones the other two columns stand beside it, one under the other. */
  isLong?: boolean;
};

function LinkColumn({ heading, links, whatsAppHref, isLong = false }: LinkColumnProps) {
  return (
    <div className={isLong ? "max-lg:row-span-2" : undefined}>
      <h2 className={columnHeadingStyles}>{heading}</h2>
      <ul role="list" className={linkListStyles}>
        {whatsAppHref !== undefined && (
          <li>
            <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
              Order on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        )}
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkStyles}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
