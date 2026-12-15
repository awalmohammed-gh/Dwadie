import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  ShoppingBasket,
  ShoppingCart,
} from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { Avatar } from "@/components/ui/Avatar";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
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

// Template 3 (Fresh) Phase 8: Grocery footer.
//
// Fresh Green (`bg-store-footer`, #17643B by default, or vendor-selected
// brand colour) footer matching the Fresh mockup:
//   - Brand column with basket badge or vendor logo, store name, tagline
//     and configured social accounts.
//   - Shop column listing only the vendor's active grocery categories.
//   - Help column with delivery/pickup policy, FAQs and store policies.
//   - Contact column with WhatsApp support link, email, address and hours.
//   - Dedicated Dwadie attribution column / bottom row with a warm Orange
//     "Browse Dwadie Marketplace >" pill button.
//
// Server Component: no client state.

type FreshFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

const footerStyles =
  "bg-store-footer pt-14 pb-10 text-surface lg:pt-16 " +
  "[&_a:focus-visible]:outline-surface";

const columnsStyles =
  "grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr_1.3fr] lg:gap-8";

const columnDividerStyles = "lg:border-l lg:border-surface/15 lg:pl-7";

const brandLinkStyles = "inline-flex items-center gap-2.5";

const basketIconBoxStyles =
  "flex size-10 shrink-0 items-center justify-center rounded-xl " +
  "bg-surface/12 text-[#F59E42]";

const brandNameStyles =
  "font-heading text-xl font-extrabold tracking-tight text-surface lg:text-[22px]";

const taglineStyles = "mt-3 max-w-64 text-sm leading-6 text-surface/85";

const socialRowStyles = "mt-4 flex flex-wrap gap-2";

const headingStyles =
  "font-heading text-[15px] font-bold tracking-tight text-surface";

const linkListStyles = "mt-3 flex flex-col gap-0.5";

const linkStyles =
  "inline-flex min-h-9 items-center text-sm text-surface/85 " +
  "underline-offset-4 transition-colors duration-150 hover:text-surface hover:underline";

const contactListStyles = "mt-3 flex flex-col gap-2.5";
const contactRowStyles =
  "flex items-start gap-2 text-sm leading-6 text-surface/90";
const contactIconStyles = "mt-1 size-4 shrink-0 text-[#F59E42]";

const creditLabelStyles = "text-xs font-medium text-surface/80";

const creditBrandLinkStyles =
  "mt-1 inline-flex min-h-9 items-center gap-2 font-heading text-xl " +
  "font-extrabold text-surface hover:underline";

const marketplacePillStyles =
  "group mt-4 inline-flex min-h-10 w-fit items-center gap-1.5 rounded-full " +
  "bg-[#CE5F14] px-4 py-2 text-xs font-bold text-surface " +
  "transition-colors duration-150 hover:bg-[#B55210]";

function FreshFooterWordmark({
  name,
  hasCustomPrimary,
}: {
  name: string;
  hasCustomPrimary: boolean;
}) {
  const words = name.trim().split(/\s+/);
  if (words.length <= 1 || hasCustomPrimary) {
    return <span className={brandNameStyles}>{name}</span>;
  }
  const lastWord = words[words.length - 1];
  const leading = words.slice(0, -1).join(" ");
  return (
    <span className={brandNameStyles}>
      {leading} <span className="text-[#F59E42]">{lastWord}</span>
    </span>
  );
}

export function FreshFooter({ store, website, categories }: FreshFooterProps) {
  const shopLinks: StoreMenuLink[] = [
    { label: "All Products", href: storeShopHref(store) },
    ...categories.slice(0, 6).map((category) => ({
      label: category.name,
      href: category.href,
    })),
  ];

  const helpLinks: StoreMenuLink[] = [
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
  const hasCustomPrimary = website.brandColours?.primary !== undefined;

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={columnsStyles}>
          {/* Column 1: Grocery brand */}
          <div>
            <Link href={storefrontHref(store)} className={brandLinkStyles}>
              {store.logoSrc !== undefined ? (
                <Avatar
                  name={store.name}
                  src={store.logoSrc}
                  size="md"
                  decorative
                />
              ) : (
                <span aria-hidden="true" className={basketIconBoxStyles}>
                  <ShoppingBasket className="size-5.5" />
                </span>
              )}
              <FreshFooterWordmark
                name={store.name}
                hasCustomPrimary={hasCustomPrimary}
              />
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

          {/* Column 2: Grocery categories */}
          <div className={columnDividerStyles}>
            <h2 className={headingStyles}>Shop</h2>
            <ul role="list" className={linkListStyles}>
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Delivery, policies and FAQs */}
          <div className={columnDividerStyles}>
            <h2 className={headingStyles}>Help</h2>
            <ul role="list" className={linkListStyles}>
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkStyles}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & WhatsApp support */}
          <div className={columnDividerStyles}>
            <h2 className={headingStyles}>Contact</h2>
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
                    className="font-medium text-surface underline-offset-4 hover:underline"
                  >
                    Chat on WhatsApp
                    <span className="sr-only">
                      {" "}
                      (opens WhatsApp in a new tab)
                    </span>
                  </a>
                </li>
              )}

              {contact.email !== undefined && (
                <li className={contactRowStyles}>
                  <Mail aria-hidden="true" className={contactIconStyles} />
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-surface underline-offset-4 hover:underline"
                  >
                    {contact.email}
                  </a>
                </li>
              )}

              <li className={contactRowStyles}>
                <MapPin aria-hidden="true" className={contactIconStyles} />
                <span>{contact.address}</span>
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

          {/* Column 5: Powered by Dwadie + Browse Marketplace CTA */}
          <div className={columnDividerStyles}>
            <p className={creditLabelStyles}>Powered by</p>
            <Link
              href={dwadieWebsiteCredit.href}
              className={creditBrandLinkStyles}
            >
              <ShoppingCart aria-hidden="true" className="size-5 text-[#F59E42]" />
              <span>Dwadie</span>
            </Link>

            <div>
              <Link
                href={dwadieMarketplaceLink.href}
                className={marketplacePillStyles}
              >
                <span>Browse Dwadie Marketplace</span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </StoreContainer>
    </footer>
  );
}
