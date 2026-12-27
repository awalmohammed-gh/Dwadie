import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautyBrand } from "@/components/store-website/beauty/BeautyBrand";
import {
  beautyArrowStyles,
  beautyOutlineOnDarkStyles,
} from "@/components/store-website/beauty/beautyStyles";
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
import { storeGreetingMessage } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreMenuLink,
  StoreWebsite,
} from "@/lib/types";

// The bottom of every page of a Beauty store (17.35), the checkout included,
// on the store's darkest colour: the store, its shop links, its help pages and
// how to reach it, then Dwadie's line.
//
// Server Component: only links and words.

type BeautyFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  /** The store's categories that have products. */
  categories: StoreCategoryLink[];
  /** The offers page. Left out when nothing is discounted. */
  offersHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const footerStyles = "bg-store-footer text-surface [&_a:focus-visible]:outline-surface";

// Phones: the store, then Shop and Help side by side, then Contact. From
// 1024px one row, with a line before each column.
const gridStyles =
  "grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-[1.7fr_1fr_1.15fr_1.45fr] lg:gap-x-0 lg:py-16";
const brandColumnStyles = "col-span-full lg:col-span-1 lg:pr-12";
const columnStyles = "lg:border-l lg:border-surface/20 lg:pr-6 lg:pl-10 xl:pl-12";

const taglineStyles = "mt-4 max-w-72 text-[15px] leading-6 text-surface/85";

const columnHeadingStyles = "font-heading text-lg leading-6 font-semibold text-surface";
const linkListStyles = "mt-3 flex flex-col";
const linkStyles =
  "inline-flex min-h-9 items-center text-[15px] text-surface/85 underline-offset-4 " +
  "transition-colors duration-150 hover:text-surface hover:underline";

const contactListStyles = "mt-4 flex flex-col gap-3 text-[15px] leading-6 text-surface/85";
const contactRowStyles = "flex items-start gap-3 [&>svg]:mt-0.5 [&>svg]:size-5 [&>svg]:shrink-0";
const contactLinkStyles = "min-w-0 break-words underline-offset-4 hover:text-surface hover:underline";

const bottomStyles =
  "flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-surface/20 py-6";
const creditStyles =
  "inline-flex min-h-11 items-center gap-1 text-sm text-surface/85 underline-offset-4 " +
  "hover:text-surface hover:underline";

export function BeautyFooter({ store, website, categories, offersHref }: BeautyFooterProps) {
  const { contact } = website;
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  const shopLinks: StoreMenuLink[] = [
    { label: "All products", href: storeShopHref(store) },
    ...footerCategoryLinks(store, categories),
  ];
  if (offersHref !== undefined) {
    shopLinks.push({ label: "Offers", href: offersHref });
  }

  const helpLinks: StoreMenuLink[] = [
    { label: "About us", href: storeAboutHref(store) },
    { label: "FAQs", href: storeFaqHref(store) },
    ...website.policies.map((policy) => ({
      label: policy.title,
      href: storePolicyHref(store, policy.key),
    })),
    { label: "Contact support", href: storeContactHref(store) },
  ];

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={gridStyles}>
          <div className={brandColumnStyles}>
            <BeautyBrand store={store} place="footer" />
            <p className={taglineStyles}>{website.tagline}</p>

            {store.socialLinks.length > 0 && (
              <ul
                role="list"
                aria-label={`${store.name} on social media`}
                className="mt-5 flex flex-wrap gap-2"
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

          <div className={`${columnStyles} max-lg:col-span-full lg:pr-0`}>
            <h2 className={columnHeadingStyles}>Contact</h2>
            <ul role="list" className={contactListStyles}>
              {whatsAppHref !== undefined && (
                <ContactRow icon={<WhatsAppIcon className="" />}>
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkStyles}
                  >
                    Order on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </ContactRow>
              )}
              {contact.email !== undefined && (
                <ContactRow icon={<Mail aria-hidden="true" strokeWidth={1.6} />}>
                  <a href={`mailto:${contact.email}`} className={contactLinkStyles}>
                    {contact.email}
                  </a>
                </ContactRow>
              )}
              <ContactRow icon={<MapPin aria-hidden="true" strokeWidth={1.6} />}>
                {contact.address}
              </ContactRow>
              {contact.openingHours.length > 0 && (
                <ContactRow icon={<Clock aria-hidden="true" strokeWidth={1.6} />}>
                  <span>
                    <span className="sr-only">Opening hours: </span>
                    {contact.openingHours.map((line) => (
                      <span key={line.days} className="block">
                        {line.days}: <span className="whitespace-nowrap">{line.hours}</span>
                      </span>
                    ))}
                  </span>
                </ContactRow>
              )}
            </ul>
          </div>
        </div>

        <div className={bottomStyles}>
          <Link href={dwadieWebsiteCredit.href} className={creditStyles}>
            Powered by <span className="font-bold text-surface">Dwadie</span>
          </Link>
          <Link
            href={dwadieMarketplaceLink.href}
            className={`${beautyOutlineOnDarkStyles} min-h-11! px-5! text-sm!`}
          >
            Browse marketplace
            <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
          </Link>
        </div>
      </StoreContainer>
    </footer>
  );
}

function LinkColumn({ heading, links }: { heading: string; links: StoreMenuLink[] }) {
  return (
    <div className={columnStyles}>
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

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className={contactRowStyles}>
      {icon}
      {children}
    </li>
  );
}
