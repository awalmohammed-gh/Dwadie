import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechBrand } from "@/components/store-website/tech/TechBrand";
import {
  techArrowStyles,
  techOutlineOnDarkStyles,
} from "@/components/store-website/tech/techStyles";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { footerCategoryLinks } from "@/lib/store-kinds";
import {
  dwadieMarketplaceLink,
  dwadieWebsiteCredit,
  storeAboutHref,
  storeContactHref,
  storeFaqHref,
  storePolicyHref,
  storeShopHref,
} from "@/lib/store-website";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreMenuLink,
  StoreWebsite,
} from "@/lib/types";

// The bottom of every page of a Tech store (17.34), on the store's darkest
// colour: the store and how to find it, its shop links, its own pages, its
// help pages, and the way back to the Dwadie marketplace.
//
// Server Component: only links and words.

type TechFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  /** The store's categories that have products. */
  categories: StoreCategoryLink[];
  /** The deals page. Left out when nothing is discounted. */
  dealsHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const footerStyles =
  "bg-store-footer py-10 text-surface lg:py-12 [&_a:focus-visible]:outline-surface";

// Phones: Shop on the left, Store and Support on the right. From 1024px, one row
// with a line after the store and before the marketplace.
const gridStyles =
  "grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 " +
  "lg:grid-cols-[1.9fr_1fr_1.1fr_1.3fr_1.4fr] lg:gap-x-8 xl:gap-x-12";
const brandColumnStyles =
  "col-span-full lg:col-span-1 lg:border-r lg:border-surface/20 lg:pr-8";
const marketplaceColumnStyles =
  "col-span-full flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t " +
  "border-surface/20 pt-6 lg:col-span-1 lg:flex-col lg:items-stretch lg:justify-start " +
  "lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8";

const taglineStyles = "mt-2 max-w-72 text-sm leading-6 text-surface/85";
const detailsStyles = "mt-4 flex flex-col gap-2 text-sm leading-6 text-surface/85";
const detailStyles = "flex items-start gap-2.5";
const detailIconStyles = "mt-1 size-4 shrink-0";

const columnHeadingStyles = "font-heading text-[15px] font-bold text-surface";
const linkListStyles = "mt-2.5 flex flex-col";
const linkStyles =
  "inline-flex min-h-8.5 items-center text-sm text-surface/85 underline-offset-4 " +
  "transition-colors duration-150 hover:text-surface hover:underline";

const creditStyles =
  "inline-flex min-h-10 items-center gap-1 text-[13px] text-surface/80 underline-offset-4 " +
  "hover:text-surface hover:underline lg:justify-center";

type LinkColumnProps = {
  heading: string;
  links: StoreMenuLink[];
  /** For layout only. */
  className?: string;
};

function LinkColumn({ heading, links, className }: LinkColumnProps) {
  return (
    <div className={className}>
      <h2 className={columnHeadingStyles}>{heading}</h2>
      <ul role="list" className={linkListStyles}>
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

export function TechFooter({ store, website, categories, dealsHref }: TechFooterProps) {
  const { contact } = website;

  const shopLinks: StoreMenuLink[] = [
    { label: "All products", href: storeShopHref(store) },
    ...footerCategoryLinks(store, categories),
  ];
  if (dealsHref !== undefined) {
    shopLinks.push({ label: "Deals", href: dealsHref });
  }

  const storeLinks: StoreMenuLink[] = [
    { label: "About the store", href: storeAboutHref(store) },
    { label: "Contact", href: storeContactHref(store) },
  ];

  const supportLinks: StoreMenuLink[] = [
    { label: "FAQs", href: storeFaqHref(store) },
    ...website.policies.map((policy) => ({
      label: policy.title,
      href: storePolicyHref(store, policy.key),
    })),
  ];

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={gridStyles}>
          <div className={brandColumnStyles}>
            <TechBrand store={store} place="footer" />
            <p className={taglineStyles}>{website.tagline}</p>

            <ul role="list" className={detailsStyles}>
              <li className={detailStyles}>
                <MapPin aria-hidden="true" className={detailIconStyles} />
                {contact.address}
              </li>
              {contact.email !== undefined && (
                <li className={detailStyles}>
                  <Mail aria-hidden="true" className={detailIconStyles} />
                  <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.openingHours.length > 0 && (
                <li className={detailStyles}>
                  <Clock aria-hidden="true" className={detailIconStyles} />
                  <span>
                    <span className="sr-only">Opening hours: </span>
                    {contact.openingHours.map((line) => (
                      <span key={line.days} className="block">
                        {line.days}: {line.hours}
                      </span>
                    ))}
                  </span>
                </li>
              )}
            </ul>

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

          <LinkColumn heading="Shop" links={shopLinks} className="max-sm:row-span-2" />
          <LinkColumn heading="Store" links={storeLinks} />
          <LinkColumn heading="Support" links={supportLinks} />

          <div className={marketplaceColumnStyles}>
            <Link
              href={dwadieMarketplaceLink.href}
              className={`${techOutlineOnDarkStyles} whitespace-nowrap`}
            >
              Browse marketplace
              <ArrowRight aria-hidden="true" className={techArrowStyles} />
            </Link>
            <Link href={dwadieWebsiteCredit.href} className={creditStyles}>
              Powered by <span className="font-bold text-surface">Dwadie</span>
            </Link>
          </div>
        </div>
      </StoreContainer>
    </footer>
  );
}
