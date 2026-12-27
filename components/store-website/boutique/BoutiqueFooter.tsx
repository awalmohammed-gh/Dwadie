import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import { footerCategoryLinks } from "@/lib/store-kinds";
import {
  dwadieMarketplaceLink,
  dwadieWebsiteCredit,
  storeContactHref,
  storeFaqHref,
  storePolicyHref,
  storeShopHref,
} from "@/lib/store-website";
import { storeGreetingMessage, storefrontHref } from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreMenuLink,
  StoreWebsite,
} from "@/lib/types";

// Template 2 (Boutique) Phase 7: Sophisticated editorial dark footer.
//
// Charcoal (`bg-store-footer`, #202020 by default, or vendor primary colour)
// footer containing:
//   - Left editorial brand column with Fraunces serif store name, tagline,
//     social accounts and a subtle vertical divider on desktop.
//   - Collections / Shop column listing only the vendor's active collections.
//   - Customer Support & Store Policies column.
//   - Contact column with WhatsApp chat link, email, location and hours.
//   - Bottom attribution bar ("Powered by Dwadie" and "Browse Dwadie Marketplace ->").
//
// Server Component: no client state.

type BoutiqueFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

const footerStyles =
  "bg-store-footer pt-16 pb-10 text-surface [&_a:focus-visible]:outline-surface";

// On phones, Shop and Help stand side by side (17.32); the store and its
// contact details have the whole width.
const columnsStyles =
  "grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.8fr_1fr_1.1fr_1.4fr] lg:gap-12";

const brandColumnStyles =
  "col-span-2 lg:col-span-1 lg:border-r lg:border-surface/15 lg:pr-10";
const contactColumnStyles = "col-span-2 lg:col-span-1";

const brandNameStyles =
  "font-heading text-2xl font-semibold tracking-[-0.01em] text-surface " +
  "lg:text-[26px]";

const taglineStyles = "mt-3 max-w-72 text-sm leading-6 text-surface/80";

const socialRowStyles = "mt-5 flex flex-wrap gap-2";

const columnHeadingStyles =
  "text-sm font-semibold tracking-wider text-surface uppercase";

const linkListStyles = "mt-4 flex flex-col gap-1";

const linkStyles =
  "inline-flex min-h-9 items-center text-sm text-surface/80 " +
  "underline-offset-4 transition-colors duration-150 hover:text-surface hover:underline";

const contactListStyles = "mt-4 flex flex-col gap-3";
const contactRowStyles =
  "flex items-start gap-2.5 text-sm leading-6 text-surface/85";
const contactIconStyles = "mt-1 size-4 shrink-0 text-surface/70";
const contactLinkStyles =
  "text-surface underline-offset-4 hover:underline";

const bottomRowStyles =
  "mt-14 flex flex-col gap-2 border-t border-surface/15 pt-6 text-xs " +
  "text-surface/75 sm:flex-row sm:items-center sm:justify-between";

const dwadieLinkStyles =
  "group inline-flex min-h-9 items-center gap-1.5 text-surface/80 " +
  "underline-offset-4 transition-colors duration-150 hover:text-surface hover:underline";

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: StoreMenuLink[];
}) {
  return (
    <div>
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

export function BoutiqueFooter({
  store,
  website,
  categories,
}: BoutiqueFooterProps) {
  const shopLinks: StoreMenuLink[] = [
    { label: "All Products", href: storeShopHref(store) },
    ...footerCategoryLinks(store, categories),
  ];

  const supportLinks: StoreMenuLink[] = [
    ...website.policies.map((policy) => ({
      label: policy.title,
      href: storePolicyHref(store, policy.key),
    })),
    { label: "FAQs", href: storeFaqHref(store) },
    { label: "Contact", href: storeContactHref(store) },
  ];

  const whatsAppHref = buildWhatsAppUrl(
    store.whatsAppNumber,
    storeGreetingMessage(store),
  );
  const { contact } = website;

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={columnsStyles}>
          <div className={brandColumnStyles}>
            <Link href={storefrontHref(store)} className={brandNameStyles}>
              {store.name}
            </Link>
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

          <FooterColumn heading="Shop" links={shopLinks} />
          <FooterColumn heading="Help" links={supportLinks} />

          <div className={contactColumnStyles}>
            <h2 className={columnHeadingStyles}>Contact</h2>
            <ul role="list" className={contactListStyles}>
              {whatsAppHref !== undefined && (
                <li className={contactRowStyles}>
                  <SocialPlatformIcon
                    platform="whatsapp"
                    className="mt-1 size-4 shrink-0"
                  />
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkStyles}
                  >
                    Order via WhatsApp
                    <span className="sr-only">
                      {" "}
                      (opens WhatsApp in a new tab)
                    </span>
                  </a>
                </li>
              )}

              {contact.email !== undefined && (
                <li className={contactRowStyles}>
                  <Mail
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className={contactIconStyles}
                  />
                  <a
                    href={`mailto:${contact.email}`}
                    className={contactLinkStyles}
                  >
                    {contact.email}
                  </a>
                </li>
              )}

              <li className={contactRowStyles}>
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className={contactIconStyles}
                />
                <span>{contact.address}</span>
              </li>

              {contact.openingHours.length > 0 && (
                <li className={contactRowStyles}>
                  <Clock
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className={contactIconStyles}
                  />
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
            <span>Powered by</span>
            <span className="font-semibold text-surface">Dwadie</span>
          </Link>

          <Link href={dwadieMarketplaceLink.href} className={dwadieLinkStyles}>
            <span>Browse Dwadie Marketplace</span>
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </StoreContainer>
    </footer>
  );
}
