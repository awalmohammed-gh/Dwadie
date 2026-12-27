import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import { footerCategoryLinks } from "@/lib/store-kinds";
import {
  dwadieMarketplaceLink,
  dwadieWebsiteCredit,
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

// A store website's footer (16.12, 16.53): the store's colour at the
// bottom of every page, with white words.
//
//   the store   serif name, tagline, its own social accounts
//   Shop        Shop all and each category
//   Help        questions and answers and the four policies (About and
//               Contact are in the header's links)
//   Contact     WhatsApp, email, area, opening hours
//   last line   "Powered by Dwadie" on the left, "Browse the Dwadie
//               marketplace" on the right
//
// The two Dwadie links are the only Dwadie mentions on the website, small
// (VS9). The WhatsApp number is never printed: the WhatsApp line is a link
// that opens a chat (SV12).
//
// All text is solid white: the store's colour passed its check against
// white (lib/store-colours.ts), and faded white might not.
//
// Server Component: no state.

type StoreSiteFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

// The store's colour, white text, 48px inside (64px from 1024px). The
// white focus ring shows on the colour (the usual ring is the colour).
const footerStyles =
  "bg-store-primary pt-12 pb-8 text-surface lg:pt-16 " +
  "[&_a:focus-visible]:outline-surface";

// The four columns: stacked on phones, two across from 640px, four from
// 1024px (the store's column twice as wide), 40px apart.
const columnsStyles =
  "grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] lg:gap-12";

// The store's name, 24px semibold serif, and its tagline under it.
const nameStyles = "font-heading text-2xl font-semibold";
const taglineStyles = "mt-2 max-w-80 text-sm leading-6";

// A column's heading: 15px semibold serif.
const headingStyles = "font-heading text-[15px] font-semibold";

// A column's links, under its heading.
const linkListStyles = "mt-3 flex flex-col";

// Each link: 14px white, underlined on hover, in a 40px tall row so it is
// easy to tap.
const linkStyles =
  "inline-flex min-h-10 items-center text-sm underline-offset-4 hover:underline";

// The contact lines: an 18px icon 8px before 14px text.
const contactListStyles = "mt-3 flex flex-col gap-3";
const contactRowStyles = "flex items-start gap-2 text-sm leading-6";
const contactIconStyles = "mt-0.5 size-4.5 shrink-0";
const contactLinkStyles = "font-medium underline underline-offset-4";

// The social links in a row, 16px under the area line.
const socialRowStyles = "mt-4 flex flex-wrap gap-2";

// The last line: a faint white line above, 13px, the credit on the left
// and the marketplace link on the right, stacked on phones.
const bottomRowStyles =
  "mt-12 flex flex-col gap-1 border-t border-surface/20 pt-4 text-[13px] " +
  "sm:flex-row sm:items-center sm:justify-between";
const dwadieLinkStyles =
  "inline-flex min-h-10 items-center gap-1.5 underline-offset-4 hover:underline";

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
    ...footerCategoryLinks(store, categories),
  ];

  const helpLinks: StoreMenuLink[] = [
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
                    Order on WhatsApp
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
              <li className={contactRowStyles}>
                <MapPin aria-hidden="true" className={contactIconStyles} />
                {contact.address}
              </li>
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
          <Link href={dwadieWebsiteCredit.href} className={dwadieLinkStyles}>
            {dwadieWebsiteCredit.label}
          </Link>
          <Link href={dwadieMarketplaceLink.href} className={dwadieLinkStyles}>
            {dwadieMarketplaceLink.label}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </StoreContainer>
    </footer>
  );
}
