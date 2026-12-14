import Link from "next/link";
import { ProductDetailDescription } from "@/components/storefront/ProductDetailDescription";
import { ProductDetailPrice } from "@/components/storefront/ProductDetailPrice";
import { ProductDetailTitle } from "@/components/storefront/ProductDetailTitle";
import { ProductMainImage } from "@/components/storefront/ProductMainImage";
import { StoreCover } from "@/components/storefront/StoreCover";
import { StoreDescription } from "@/components/storefront/StoreDescription";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { StoreLocation } from "@/components/storefront/StoreLocation";
import { StoreLogo } from "@/components/storefront/StoreLogo";
import { StoreName } from "@/components/storefront/StoreName";
import { StoreNavigationLinks } from "@/components/storefront/StoreNavigationLinks";
import { StoreProfileAvatar } from "@/components/storefront/StoreProfileAvatar";
import { StoreProfileHeader } from "@/components/storefront/StoreProfileHeader";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { StoreVerificationBadge } from "@/components/storefront/StoreVerificationBadge";
import { StoreWhatsAppButton } from "@/components/storefront/StoreWhatsAppButton";
import {
  amasFashion,
  storeGreetingMessage,
  storefrontHref,
  storefrontProductHref,
} from "@/lib/storefront";
import type { SocialLink, StorefrontStore } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { StorefrontInteractivePreviews } from "./StorefrontInteractivePreviews";
import {
  caseLabelStyles,
  caseStrip,
  casesGrid,
  phaseHeadingStyles,
  sectionDescriptionStyles,
  sectionStyles,
  sectionTitleStyles,
  wideFrame,
} from "./storefront-preview-styles";

// The Phase 10 previews on /dev/components (SFT7): the public vendor
// storefront's parts, one section each. Kept in their own file so the
// preview page only gains one line per phase.
//
// Server Component: the parts here keep no state of their own. The parts
// that do (the navbar and its cart, search, categories, the gallery,
// options, quantity and the buttons) are in StorefrontInteractivePreviews.

// ── Styles ───────────────────────────────────────────────────

// A grey strip, so the profile avatar's white ring shows.
const greyStrip =
  "flex items-center gap-4 rounded-xl border border-border bg-muted px-4 py-4";

// Product photos at a phone-like width.
const photoCase = "w-full max-w-80";

// The social link circles in a row.
const socialRow = "mt-6 flex flex-wrap gap-3";

// The links to the real pages, as plain underlined text.
const pageLinkList = "mt-4 flex flex-col gap-2 text-sm";
const pageLinkStyles =
  "font-semibold text-primary underline underline-offset-4 hover:no-underline";

// ── Placeholder content (preview only) ───────────────────────

// Placeholder links (SFT7): the store logo cases point back at their own
// section, so clicking stays here.
const storeLogoHref = "#store-logo";

// The second store uses the marked placeholder logo (SFT6); the third
// points at a file that doesn't exist, so its logo fails and initials show
// instead (SF2).
const storeLogoCases = [
  { label: "No logo: initials", name: "Hood Hub", logoSrc: undefined },
  {
    label: "With a logo",
    name: "Ama's Fashion",
    logoSrc: "/placeholders/store-logo.svg",
  },
  {
    label: "Logo fails to load: initials",
    name: "Kofi's Snacks",
    logoSrc: "/placeholders/missing-store-logo.svg",
  },
  {
    label: "Long name: ends with dots",
    name: "Adjoa's Natural Hair & Beauty Studio, East Legon Branch",
    logoSrc: undefined,
  },
];

// Social accounts for the preview only. They point back at their own
// section: only real, official accounts belong on a real store (3.30).
const previewSocialLinks: SocialLink[] = [
  { platform: "whatsapp", href: "#store-social-link" },
  { platform: "instagram", href: "#store-social-link" },
  { platform: "facebook", href: "#store-social-link" },
  { platform: "tiktok", href: "#store-social-link" },
];

// Ama's Fashion as it would look once checked and with its accounts added,
// to show the verified mark and the footer's social links.
const verifiedStore: StorefrontStore = {
  ...amasFashion,
  verified: true,
  socialLinks: previewSocialLinks,
};

const sampleDescription =
  "Tailored flared wrap dress in 100% cotton Ghanaian wax print.\n\n" +
  "Adjustable waist tie and side pockets. Hand wash cold and dry in the " +
  "shade to keep the colours bright.";

// The WhatsApp button's link, with the store's greeting.
const greetingHref = buildWhatsAppUrl(
  amasFashion.whatsAppNumber,
  storeGreetingMessage(amasFashion),
);

export function StorefrontPreviews() {
  return (
    <>
      {/* ── Phase 10: Public storefront ─────────────────────── */}
      <p className={phaseHeadingStyles}>Phase 10: Public storefront</p>

      <section className={sectionStyles}>
        <h2 className={sectionTitleStyles}>The pages</h2>
        <p className={sectionDescriptionStyles}>
          The finished pages, built from the parts below with the sample
          store&apos;s data (10.28 and 10.29).
        </p>
        <div className={pageLinkList}>
          <Link href={storefrontHref(amasFashion)} className={pageLinkStyles}>
            Open the store page ({storefrontHref(amasFashion)})
          </Link>
          <Link
            href={storefrontProductHref(amasFashion, "ankara-dress")}
            className={pageLinkStyles}
          >
            Open a product page (Ankara Dress, with sizes)
          </Link>
          <Link
            href={storefrontProductHref(amasFashion, "cross-strap-leather-sandals")}
            className={pageLinkStyles}
          >
            Open an out of stock product (Leather Sandals)
          </Link>
        </div>
      </section>

      <section id="store-logo" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store logo</h2>
        <p className={sectionDescriptionStyles}>
          The store&apos;s 40px logo with its name beside it, one link to the
          store&apos;s home page. Initials show when there is no logo, while it
          loads and if it fails. A long name ends with dots past 180px on
          phones and 320px from 640px.
        </p>

        <div className={casesGrid}>
          {storeLogoCases.map((storeCase) => (
            <div key={storeCase.label} className={caseStrip}>
              <span className={caseLabelStyles}>{storeCase.label}</span>
              <StoreLogo
                name={storeCase.name}
                logoSrc={storeCase.logoSrc}
                href={storeLogoHref}
              />
            </div>
          ))}
        </div>
      </section>

      <section id="store-navigation-links" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store navigation links</h2>
        <p className={sectionDescriptionStyles}>
          Products, About and Contact: 14px links that jump to those parts of
          the store page. The navbar shows them from 768px. These open the
          real store page.
        </p>
        <div className={`${caseStrip} mt-6`}>
          <StoreNavigationLinks storeHref={storefrontHref(amasFashion)} />
        </div>
      </section>

      {/* The navbar (10.3) is with the interactive previews below. */}

      <section id="store-cover" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store cover</h2>
        <p className={sectionDescriptionStyles}>
          The store&apos;s cover photo across the page: 180px tall on phones,
          240px from 640px and 300px from 1024px. With no photo, a plain pale
          green band.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>With a photo</span>
            <StoreCover src={amasFashion.coverSrc} className="rounded-lg" />
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>No photo</span>
            <StoreCover className="rounded-lg" />
          </div>
        </div>
      </section>

      <section id="store-profile-avatar" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store profile avatar</h2>
        <p className={sectionDescriptionStyles}>
          The store&apos;s logo in a white ring: 64px on phones and 88px from
          640px. Initials show when there is no logo.
        </p>
        <div className={`${greyStrip} mt-6`}>
          <StoreProfileAvatar name="Ama's Fashion" />
          <StoreProfileAvatar
            name="Ama's Fashion"
            logoSrc="/placeholders/store-logo.svg"
          />
        </div>
      </section>

      <section id="store-name" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store name and verified mark</h2>
        <p className={sectionDescriptionStyles}>
          The page&apos;s main heading: 24px on phones, 28px from 640px and
          32px from 1024px. The verified mark shows only when Dwadie has
          checked the store; with no check it shows nothing.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>Not verified (no mark)</span>
            <StoreName
              after={<StoreVerificationBadge verified={false} />}
            >
              Ama&apos;s Fashion
            </StoreName>
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>Verified</span>
            <StoreName after={<StoreVerificationBadge verified />}>
              Ama&apos;s Fashion
            </StoreName>
          </div>
        </div>
      </section>

      <section id="store-location" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store location and description</h2>
        <p className={sectionDescriptionStyles}>
          The location in 13px beside a small pin, with the store&apos;s kind
          of business first. The description is 14px on phones and 16px from
          640px, no wider than an easy line to read.
        </p>
        <div className={`${caseStrip} mt-6`}>
          <StoreLocation
            category={amasFashion.category}
            location={amasFashion.location}
          />
          <StoreDescription>{amasFashion.description}</StoreDescription>
        </div>
      </section>

      <section id="store-whatsapp-button" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store WhatsApp button</h2>
        <p className={sectionDescriptionStyles}>
          WhatsApp green with dark text (5.92 to 1), 48px tall. Opens a chat
          with the store in a new tab, with a greeting already typed. The
          sample store uses the test number.
        </p>
        {greetingHref !== undefined && (
          <div className="mt-6">
            <StoreWhatsAppButton href={greetingHref} />
          </div>
        )}
      </section>

      <section id="store-profile-header" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store profile header</h2>
        <p className={sectionDescriptionStyles}>
          The cover, then the avatar lifted over its edge, the name, location,
          WhatsApp button and description. The button spans the width on
          phones. Shown here as verified.
        </p>
        <div className={wideFrame}>
          <StoreCover src={verifiedStore.coverSrc} />
          <StoreProfileHeader store={verifiedStore} className="px-4 pb-6 sm:px-6" />
        </div>
      </section>

      {/* Categories, search and the product grid (10.12 to 10.14) are
          with the interactive previews below. */}

      <section id="product-main-image" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Product main image</h2>
        <p className={sectionDescriptionStyles}>
          A large square photo with 16px corners. With no photo, the approved
          &quot;No photo&quot; stand-in.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>With a photo</span>
            <ProductMainImage
              src="/images/landing/product-ankara-dress.jpg"
              alt="Ankara Dress, photo 1 of 1"
              className={photoCase}
            />
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>No photo</span>
            <ProductMainImage alt="Ankara Dress" className={photoCase} />
          </div>
        </div>
      </section>

      <section id="product-detail-text" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Product title, price and description</h2>
        <p className={sectionDescriptionStyles}>
          The title is 24px on phones, 28px from 640px and 32px from 1024px.
          The price is 28px green; a discount shows the old price crossed out
          beside it. The description is 15px with roomy lines, a blank line
          between paragraphs.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>No discount</span>
            <ProductDetailTitle>Ankara Dress</ProductDetailTitle>
            <ProductDetailPrice currentPrice={248} />
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>With a discount</span>
            <ProductDetailTitle>Adinkra Earrings</ProductDetailTitle>
            <ProductDetailPrice currentPrice={140} originalPrice={160} />
          </div>
        </div>
        <div className={`${caseStrip} mt-4`}>
          <span className={caseLabelStyles}>Description</span>
          <ProductDetailDescription>{sampleDescription}</ProductDetailDescription>
        </div>
      </section>

      {/* Thumbnails, the gallery, options, quantity, the buttons and
          related products (10.16, 10.17, 10.21 to 10.25) are with the
          interactive previews. */}
      <StorefrontInteractivePreviews />

      <section id="store-social-link" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store social link</h2>
        <p className={sectionDescriptionStyles}>
          A 40px circle for each of the store&apos;s accounts, named for
          screen readers (&quot;Ama&apos;s Fashion on Instagram&quot;). Opens
          in a new tab. The sample store has no accounts yet, so these point
          back here.
        </p>
        <div className={socialRow}>
          {previewSocialLinks.map((link) => (
            <StoreSocialLink
              key={link.platform}
              link={link}
              storeName={amasFashion.name}
            />
          ))}
        </div>
      </section>

      <section className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Store footer</h2>
        <p className={sectionDescriptionStyles}>
          A grey band: the store&apos;s name, a WhatsApp link (the number is
          not printed), the location, the social links when there are any,
          and a small Dwadie line. Shown here with the preview accounts.
        </p>
        <div className={wideFrame}>
          <StoreFooter store={verifiedStore} />
        </div>
      </section>
    </>
  );
}
