import Link from "next/link";
import { Clock, Mail, MapPin } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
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

// A store website's footer (16.12): a light grey band at the bottom of
// every page.
//
//   the store   name, tagline, area, its own social accounts
//   Shop        Shop all and each category
//   Help        About, Contact, questions and answers, the four policies
//   Contact     WhatsApp, email, opening hours
//   last line   "Browse the Dwadie marketplace" and "Powered by Dwadie"
//
// The two Dwadie links are the only Dwadie mentions on the website, small
// and grey (VS9). The WhatsApp number is never printed: the WhatsApp line
// is a link that opens a chat (SV12).
//
// Server Component: no state.

type StoreSiteFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

// Light grey band with a line above, 48px inside (64px from 1024px).
const footerStyles = "border-t border-border bg-background pt-12 pb-8 lg:pt-16";

// The four columns: stacked on phones, two across from 640px, four from
// 1024px (the store's column twice as wide), 40px apart.
const columnsStyles =
  "grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] lg:gap-12";

// The store's name, 20px bold, and its tagline under it.
const nameStyles = "font-heading text-xl font-bold text-foreground";
const taglineStyles = "mt-2 max-w-80 text-sm leading-6 text-muted-foreground";

// A column's heading: 14px semibold.
const headingStyles = "text-sm font-semibold text-foreground";

// A column's links, under its heading.
const linkListStyles = "mt-3 flex flex-col";

// Each link: 14px grey, the store's colour on hover, in a 40px tall row
// so it is easy to tap.
const linkStyles =
  "inline-flex min-h-10 items-center text-sm text-muted-foreground " +
  "transition-colors duration-150 hover:text-store-primary";

// The contact lines: an 18px grey icon 8px before 14px text.
const contactListStyles = "mt-3 flex flex-col gap-3";
const contactRowStyles = "flex items-start gap-2 text-sm leading-6 text-foreground";
const contactIconStyles = "mt-0.5 size-4.5 shrink-0 text-muted-foreground";
const contactLinkStyles =
  "font-medium text-store-primary underline underline-offset-4 " +
  "hover:text-store-primary-hover";

// The social links in a row, 16px under the area line.
const socialRowStyles = "mt-4 flex flex-wrap gap-2";

// The last line: a light line above, 13px grey, the store's name on the
// left and the two Dwadie links on the right, stacked on phones.
const bottomRowStyles =
  "mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[13px] " +
  "text-muted-foreground sm:flex-row sm:items-center sm:justify-between";
const dwadieLinksStyles = "flex flex-wrap items-center gap-x-5 gap-y-2";
const dwadieLinkStyles =
  "inline-flex min-h-10 items-center underline-offset-4 hover:text-foreground " +
  "hover:underline";

/** One column of links under its heading. */
function FooterLinkColumn({ heading, links }: { heading: string; links: StoreMenuLink[] }) {
  return (
    <div>
      <h2 className={headingStyles}>{heading}</h2>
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

export function StoreSiteFooter({ store, website, categories }: StoreSiteFooterProps) {
  const shopLinks: StoreMenuLink[] = [
    { label: "Shop all", href: storeShopHref(store) },
    ...categories.map((category) => ({ label: category.name, href: category.href })),
  ];

  const helpLinks: StoreMenuLink[] = [
    { label: "About us", href: storeAboutHref(store) },
    { label: "Contact", href: storeContactHref(store) },
    { label: "Questions and answers", href: storeFaqHref(store) },
    ...website.policies.map((policy) => ({
      label: policy.title,
      href: storePolicyHref(store, policy.key),
    })),
  ];

  // No WhatsApp line when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));
  const contact = website.contact;

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={columnsStyles}>
          <div>
            <p className={nameStyles}>{store.name}</p>
            <p className={taglineStyles}>{website.tagline}</p>
            <p className={`${contactRowStyles} mt-4`}>
              <MapPin aria-hidden="true" className={contactIconStyles} />
              {store.location}
            </p>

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

          <FooterLinkColumn heading="Shop" links={shopLinks} />
          <FooterLinkColumn heading="Help" links={helpLinks} />

          <div>
            <h2 className={headingStyles}>Contact</h2>
            <ul role="list" className={contactListStyles}>
              {whatsAppHref !== undefined && (
                <li className={contactRowStyles}>
                  <SocialPlatformIcon platform="whatsapp" className={contactIconStyles} />
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkStyles}
                  >
                    Chat on WhatsApp
                    <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                  </a>
                </li>
              )}
              {contact.email !== undefined && (
                <li className={contactRowStyles}>
                  <Mail aria-hidden="true" className={contactIconStyles} />
                  <a href={`mailto:${contact.email}`} className={contactLinkStyles}>
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.openingHours.length > 0 && (
                <li className={contactRowStyles}>
                  <Clock aria-hidden="true" className={contactIconStyles} />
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
          </div>
        </div>

        <div className={bottomRowStyles}>
          <p>{store.name}</p>
          <div className={dwadieLinksStyles}>
            <Link href={dwadieMarketplaceLink.href} className={dwadieLinkStyles}>
              {dwadieMarketplaceLink.label}
            </Link>
            <Link href={dwadieWebsiteCredit.href} className={dwadieLinkStyles}>
              {dwadieWebsiteCredit.label}
            </Link>
          </div>
        </div>
      </StoreContainer>
    </footer>
  );
}
