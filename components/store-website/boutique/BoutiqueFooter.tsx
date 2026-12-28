import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { boutiqueArrowStyles } from "@/components/store-website/boutique/boutiqueStyles";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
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
import { storefrontHref, storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreMenuLink,
  StoreWebsite,
} from "@/lib/types";

// The dark footer of a Boutique store, in one row of columns from 1024px with
// thin lines between them:
//
//   the store's name, tagline and social accounts
//   Shop      every product, the offers and the main categories
//   Help      the store's policies and questions
//   About     the store's story and how to reach it
//   Contact   WhatsApp, email, address and opening hours
//
// Under them: "Powered by Dwadie" and the way to the marketplace.
//
// Server Component: no client state.

type BoutiqueFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
};

/** The footer stays short: the rest of the categories are in the menu. */
const mostCategories = 4;

// ── Styles ───────────────────────────────────────────────────

const footerStyles =
  "bg-store-footer pt-10 pb-5 text-surface lg:pt-11 [&_a:focus-visible]:outline-surface";

// Phones: the store, two columns of links, then the contact details.
const columnsStyles =
  "grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 " +
  "lg:grid-cols-[1.35fr_1fr_1.25fr_0.75fr_1.75fr] lg:gap-x-0 xl:grid-cols-[1.8fr_1.1fr_1.2fr_0.8fr_1.6fr]";
const wideColumnStyles = "col-span-full lg:col-span-1";
const dividedColumnStyles = "lg:border-l lg:border-surface/20 lg:pl-6 xl:pl-10";

const brandNameStyles =
  "inline-flex min-h-11 items-center font-heading text-[1.75rem] leading-tight font-medium " +
  "tracking-[-0.03em] text-surface lg:min-h-0";
const taglineStyles = "mt-1 max-w-72 text-sm leading-6 text-surface/80 lg:mt-2 lg:pr-6";
const socialRowStyles = "mt-3 flex flex-wrap gap-2";

const columnHeadingStyles = "font-sans text-sm font-semibold text-surface";
const linkListStyles = "mt-1 flex flex-col lg:mt-2";
// 44px to press on phones.
const linkStyles =
  "inline-flex min-h-11 items-center text-sm text-surface/80 underline-offset-4 " +
  "transition-colors duration-150 hover:text-surface hover:underline lg:min-h-8";

const contactRowStyles =
  "flex min-h-11 items-center gap-2.5 text-sm leading-5 text-surface/80 lg:min-h-8";
const contactIconStyles = "size-4 shrink-0 text-surface/70";
const contactLinkStyles =
  "inline-flex min-h-11 min-w-0 items-center wrap-anywhere underline-offset-4 " +
  "transition-colors duration-150 hover:text-surface hover:underline lg:min-h-8";

const bottomRowStyles =
  "mt-7 flex flex-wrap items-center justify-between gap-x-6 border-t border-surface/20 pt-3 " +
  "text-[13px] lg:mt-8";
const dwadieLinkStyles =
  "group inline-flex min-h-11 items-center gap-1.5 text-surface/80 underline-offset-4 " +
  "transition-colors duration-150 hover:text-surface hover:underline";

export function BoutiqueFooter({ store, website, categories, offersHref }: BoutiqueFooterProps) {
  const { contact, policies, tagline } = website;
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  const shopLinks: StoreMenuLink[] = [{ label: "All products", href: storeShopHref(store) }];
  if (offersHref !== undefined) {
    shopLinks.push({ label: "Offers", href: offersHref });
  }
  shopLinks.push(...footerCategoryLinks(store, categories).slice(0, mostCategories));

  const helpLinks: StoreMenuLink[] = [
    ...policies.map(({ key, title }) => ({ label: title, href: storePolicyHref(store, key) })),
    { label: "FAQs", href: storeFaqHref(store) },
  ];

  const aboutLinks: StoreMenuLink[] = [
    { label: "About us", href: storeAboutHref(store) },
    { label: "Contact", href: storeContactHref(store) },
  ];

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={columnsStyles}>
          <div className={wideColumnStyles}>
            <Link href={storefrontHref(store)} className={brandNameStyles}>
              {store.name}
            </Link>
            <p className={taglineStyles}>{tagline}</p>
            {store.socialLinks.length > 0 && (
              <ul
                role="list"
                aria-label={`${store.name} on social media`}
                className={socialRowStyles}
              >
                {store.socialLinks.map((link) => (
                  <li key={link.platform}>
                    <StoreSocialLink link={link} storeName={store.name} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <LinkColumn heading="Shop" links={shopLinks} />
          <LinkColumn heading="Help" links={helpLinks} />
          <LinkColumn heading="About" links={aboutLinks} />

          <div className={`${wideColumnStyles} ${dividedColumnStyles}`}>
            <h2 className={columnHeadingStyles}>Contact</h2>
            <ul role="list" className={linkListStyles}>
              {whatsAppHref !== undefined && (
                <ContactRow
                  icon={<WhatsAppIcon className={contactIconStyles} />}
                >
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkStyles}
                  >
                    Order on WhatsApp
                    <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                  </a>
                </ContactRow>
              )}

              {contact.email !== undefined && (
                <ContactRow
                  icon={<Mail aria-hidden="true" strokeWidth={1.5} className={contactIconStyles} />}
                >
                  <a href={`mailto:${contact.email}`} className={contactLinkStyles}>
                    {contact.email}
                  </a>
                </ContactRow>
              )}

              <ContactRow
                icon={<MapPin aria-hidden="true" strokeWidth={1.5} className={contactIconStyles} />}
              >
                {contact.address}
              </ContactRow>

              {contact.openingHours.length > 0 && (
                <ContactRow
                  icon={
                    <Clock aria-hidden="true" strokeWidth={1.5} className={contactIconStyles} />
                  }
                >
                  <span>
                    <span className="sr-only">Opening hours: </span>
                    {contact.openingHours.map(({ days, hours }) => (
                      <span key={days} className="block">
                        {days}: {hours}
                      </span>
                    ))}
                  </span>
                </ContactRow>
              )}
            </ul>
          </div>
        </div>

        <div className={bottomRowStyles}>
          <Link href={dwadieWebsiteCredit.href} className={dwadieLinkStyles}>
            <span>Powered by</span>
            <span className="font-semibold text-surface">Dwadie</span>
          </Link>
          <Link href={dwadieMarketplaceLink.href} className={dwadieLinkStyles}>
            <span>Browse Dwadie Marketplace</span>
            <ArrowRight aria-hidden="true" strokeWidth={1.75} className={boutiqueArrowStyles} />
          </Link>
        </div>
      </StoreContainer>
    </footer>
  );
}

function LinkColumn({ heading, links }: { heading: string; links: StoreMenuLink[] }) {
  return (
    <div className={dividedColumnStyles}>
      <h2 className={columnHeadingStyles}>{heading}</h2>
      <ul role="list" className={linkListStyles}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={linkStyles}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className={contactRowStyles}>
      {icon}
      {children}
    </li>
  );
}
