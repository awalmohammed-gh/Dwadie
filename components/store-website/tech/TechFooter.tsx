import Link from "next/link";
import { ArrowRight, Clock, Headphones, Mail, MapPin } from "lucide-react";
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

// Template 1 (Tech) Phase 7: Footer.
//
// Completes the Tech e-commerce website template across the homepage and
// all internal pages:
//   - Deep Navy (`bg-store-footer`, #14253B by default) or vendor-selected
//     primary background with high-contrast white text.
//   - Four structured columns:
//       1. Brand: vendor logo (or clean tech headphone icon), bold
//          Plus Jakarta Sans store name, tagline and real social links.
//       2. Shop: "All Products" and only the current vendor's active
//          populated categories.
//       3. Help: FAQs, Contact Support and the store's four policy pages.
//       4. Contact: direct WhatsApp chat link (never printing raw test phone
//          numbers), business email when configured, location and opening
//          hours when configured.
//   - Bottom attribution bar separated by a subtle rule: subtle
//     "Powered by Dwadie" credit on the left and an outlined
//     "Browse marketplace ->" pill link on the right.
//
// Server Component: renders pure links and markup with zero client state.

type TechFooterProps = {
  store: StorefrontStore;
  website: StoreWebsite;
  /** Active populated categories belonging to the current vendor. */
  categories: StoreCategoryLink[];
};

// ── Styles ───────────────────────────────────────────────────

// Deep navy or vendor-selected dark footer surface with white focus outlines.
const footerStyles =
  "bg-store-footer pt-14 pb-9 text-surface lg:pt-16 " +
  "[&_a:focus-visible]:outline-surface";

// Four columns: stacked on mobile, 2 across on tablets, 4 across from 1024px.
// On phones, Shop and Help stand side by side (17.33); the store and its
// contact details have the whole width.
const gridStyles =
  "grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.8fr_1fr_1fr_1.4fr] lg:gap-12";
const wholeWidthOnPhones = "col-span-2 lg:col-span-1";

// Brand mark link in the left column.
const brandLinkStyles =
  "inline-flex min-h-10 items-center gap-2.5 rounded-control";

const fallbackMarkStyles =
  "flex size-9 shrink-0 items-center justify-center rounded-lg " +
  "bg-surface/10 text-[#60A5FA] ring-1 ring-surface/20";

const brandNameStyles =
  "font-heading text-xl font-extrabold tracking-tight text-surface lg:text-[22px]";

const taglineStyles = "mt-3 max-w-72 text-sm leading-6 text-surface/85";

const socialListStyles = "mt-4 flex flex-wrap gap-2";

// Column headings and vertical link lists.
const columnHeadingStyles =
  "font-heading text-[15px] font-bold tracking-tight text-surface";

const linkListStyles = "mt-3.5 flex flex-col gap-0.5";

const navLinkStyles =
  "inline-flex min-h-9 items-center text-sm text-surface/85 " +
  "underline-offset-4 transition-colors duration-150 hover:text-surface hover:underline";

// Contact column items with crisp 18px icons.
const contactListStyles = "mt-3.5 flex flex-col gap-3";
const contactRowStyles = "flex items-start gap-2.5 text-sm leading-6 text-surface/90";
const contactIconStyles = "mt-0.5 size-4.5 shrink-0 text-[#60A5FA]";
const contactLinkStyles =
  "font-medium text-surface underline-offset-4 hover:underline";

// Bottom attribution bar matching the Tech mockup.
const bottomBarStyles =
  "mt-12 flex flex-col gap-3 border-t border-surface/15 pt-6 text-[13px] " +
  "sm:flex-row sm:items-center sm:justify-between";

const creditLinkStyles =
  "inline-flex min-h-10 items-center gap-1 text-surface/80 " +
  "underline-offset-4 transition-colors duration-150 hover:text-surface hover:underline";

const marketplaceButtonStyles =
  "group inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border " +
  "border-surface/30 bg-surface/5 px-4 py-2 text-xs font-semibold text-surface " +
  "transition-colors duration-150 hover:border-surface/55 hover:bg-surface/12";

/** Renders the store name in crisp white with a sky-blue final-word accent
    on the default navy footer, keeping contrast above 7 to 1. */
function TechFooterWordmark({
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
  const leadingWords = words.slice(0, -1).join(" ");

  return (
    <span className={brandNameStyles}>
      {leadingWords}{" "}
      <span className="text-[#60A5FA]">{lastWord}</span>
    </span>
  );
}

/** Reusable link column for Shop and Help sections. */
function FooterLinkColumn({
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
            <Link href={link.href} className={navLinkStyles}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TechFooter({ store, website, categories }: TechFooterProps) {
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
  const hasCustomPrimary = website.brandColours?.primary !== undefined;

  return (
    <footer className={footerStyles}>
      <StoreContainer>
        <div className={gridStyles}>
          {/* Column 1: Vendor brand mark, tagline and real social accounts */}
          <div className={wholeWidthOnPhones}>
            <Link href={storefrontHref(store)} className={brandLinkStyles}>
              {store.logoSrc !== undefined ? (
                <Avatar
                  name={store.name}
                  src={store.logoSrc}
                  size="md"
                  decorative
                />
              ) : (
                <span aria-hidden="true" className={fallbackMarkStyles}>
                  <Headphones className="size-5" />
                </span>
              )}
              <TechFooterWordmark
                name={store.name}
                hasCustomPrimary={hasCustomPrimary}
              />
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

          {/* Column 2: Shop links */}
          <FooterLinkColumn heading="Shop" links={shopLinks} />

          {/* Column 3: Help, FAQs and store policies */}
          <FooterLinkColumn heading="Help" links={helpLinks} />

          {/* Column 4: Actual business contact details */}
          <div className={wholeWidthOnPhones}>
            <h2 className={columnHeadingStyles}>Contact</h2>
            <ul role="list" className={contactListStyles}>
              {whatsAppHref !== undefined && (
                <li className={contactRowStyles}>
                  <SocialPlatformIcon
                    platform="whatsapp"
                    className="mt-0.5 size-4.5 shrink-0"
                  />
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkStyles}
                  >
                    Order on WhatsApp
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
                    className={contactLinkStyles}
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
        </div>

        {/* Bottom bar: subtle Powered by Dwadie attribution + Browse marketplace pill */}
        <div className={bottomBarStyles}>
          <Link href={dwadieWebsiteCredit.href} className={creditLinkStyles}>
            <span>Powered by</span>
            <span className="font-bold text-[#60A5FA]">Dwadie</span>
          </Link>

          <Link
            href={dwadieMarketplaceLink.href}
            className={marketplaceButtonStyles}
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
