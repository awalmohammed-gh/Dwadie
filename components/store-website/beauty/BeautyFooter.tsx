import Link from "next/link";
import { ArrowRight, Clock, Flower2, Mail, MapPin } from "lucide-react";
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

// Template 4 (Beauty) Phase 8: Elegant Deep Plum footer.
//
// Uses Deep Plum (`bg-store-footer`, #633849 by default, or vendor-selected
// brand colour) with vertical column dividers matching the Beauty mockup:
//   - Brand column with petal emblem or vendor logo, Fraunces serif store
//     name, tagline and social accounts.
//   - Shop / Collections column listing only active vendor collections.
//   - Assistance & Policies column (FAQs, store policies, Contact Support).
//   - Contact column (WhatsApp consultation/order link, email, address, hours).
//   - Bottom attribution bar ("Powered by Dwadie" + outlined "Browse marketplace ->").
//
// Server Component: no client state.

type BeautyFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

const footerStyles =
  "bg-store-footer pt-14 pb-9 text-surface lg:pt-16 " +
  "[&_a:focus-visible]:outline-surface";

const gridStyles =
  "grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.1fr_1.4fr] lg:gap-10";

const colDividerStyles = "lg:border-l lg:border-surface/15 lg:pl-8";

const brandLinkStyles = "inline-flex items-center gap-2.5";

const petalCircleStyles =
  "flex size-9 shrink-0 items-center justify-center rounded-full " +
  "bg-surface/15 text-[#E8B6B0]";

const brandNameStyles =
  "font-heading text-2xl font-semibold tracking-[-0.01em] text-surface";

const taglineStyles = "mt-3 max-w-68 text-sm leading-6 text-surface/85";

const socialListStyles = "mt-4 flex flex-wrap gap-2";

const headingStyles =
  "font-heading text-[15px] font-semibold tracking-wide text-surface";

const linkListStyles = "mt-3.5 flex flex-col gap-0.5";

const linkStyles =
  "inline-flex min-h-9 items-center text-sm text-surface/85 " +
  "underline-offset-4 transition-colors duration-150 hover:text-surface hover:underline";

const contactListStyles = "mt-3.5 flex flex-col gap-3";
const contactRowStyles =
  "flex items-start gap-2.5 text-sm leading-6 text-surface/90";
const contactIconStyles = "mt-1 size-4 shrink-0 text-[#E8B6B0]";

const bottomBarStyles =
  "mt-12 flex flex-col gap-3 border-t border-surface/15 pt-6 text-xs " +
  "text-surface/80 sm:flex-row sm:items-center sm:justify-between";

const marketplacePillStyles =
  "group inline-flex min-h-9 w-fit items-center gap-2 rounded-full border " +
  "border-surface/35 px-4 py-1.5 text-xs font-medium text-surface " +
  "transition-colors duration-150 hover:border-surface/60 hover:bg-surface/10";

export function BeautyFooter({
  store,
  website,
  categories,
}: BeautyFooterProps) {
  const shopLinks: StoreMenuLink[] = [
    { label: "All Products", href: storeShopHref(store) },
    ...categories.map((category) => ({
      label: category.name,
      href: category.href,
    })),
  ];

  const helpLinks: StoreMenuLink[] = [
    { label: "FAQs", href: storeFaqHref(store) },
    ...website.policies.map((policy) => ({
      label: policy.title,
      href: storePolicyHref(store, policy.key),
    })),
    { label: "Contact Support", href: storeContactHref(store) },
  ];

  const whatsAppHref = buildWhatsAppUrl(
    store.whatsAppNumber,
    storeGreetingMessage(store),
  );
  const { contact } = website;

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={gridStyles}>
          {/* Column 1: Beauty brand */}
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
                <span aria-hidden="true" className={petalCircleStyles}>
                  <Flower2 strokeWidth={1.75} className="size-5" />
                </span>
              )}
              <span className={brandNameStyles}>{store.name}</span>
            </Link>

            <p className={taglineStyles}>{website.tagline}</p>

            {store.socialLinks.length > 0 && (
              <ul
                role="list"
                aria-label={`${store.name} on social media`}
                className={socialListStyles}
              >
                {store.socialLinks.map((link) => (
                  <li key={link.platform}>
                    <StoreSocialLink link={link} storeName={store.name} />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Column 2: Collections */}
          <div className={colDividerStyles}>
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

          {/* Column 3: Assistance & policies */}
          <div className={colDividerStyles}>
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

          {/* Column 4: Contact */}
          <div className={colDividerStyles}>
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
                    strokeWidth={1.6}
                    className={contactIconStyles}
                  />
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-surface underline-offset-4 hover:underline"
                  >
                    {contact.email}
                  </a>
                </li>
              )}

              <li className={contactRowStyles}>
                <MapPin
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className={contactIconStyles}
                />
                <span>{contact.address}</span>
              </li>

              {contact.openingHours.length > 0 && (
                <li className={contactRowStyles}>
                  <Clock
                    aria-hidden="true"
                    strokeWidth={1.6}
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

        <div className={bottomBarStyles}>
          <Link
            href={dwadieWebsiteCredit.href}
            className="inline-flex min-h-9 items-center gap-1 hover:text-surface hover:underline"
          >
            <span>Powered by</span>
            <span className="font-bold text-surface">Dwadie</span>
          </Link>

          <Link
            href={dwadieMarketplaceLink.href}
            className={marketplacePillStyles}
          >
            <span>Browse marketplace</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </StoreContainer>
    </footer>
  );
}
