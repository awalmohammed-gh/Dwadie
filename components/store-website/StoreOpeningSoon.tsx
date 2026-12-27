import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreTheme } from "@/components/store-website/StoreTheme";
import { StoreWordmark } from "@/components/store-website/StoreWordmark";
import {
  bodyTextStyles,
  sectionHeadingStyles,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import { StoreSocialLink } from "@/components/storefront/StoreSocialLink";
import { StoreWhatsAppButton } from "@/components/storefront/StoreWhatsAppButton";
import type { StoreBrandColours, StorefrontStore, StoreTemplateId } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// The whole website of a store with no products yet (17.37): "Efua's Corner
// is opening soon", in the vendor's own design.
//
//   header   the logo and name, and the town
//   opening  the name in large letters, the description and the WhatsApp
//            button, beside the store's sign: what it will sell, on its own
//            colour. With a main photo, the photo takes the sign's place and
//            the sign becomes a band underneath.
//   story    once the vendor has written one
//   footer   social links and the small Dwadie links
//
// Only what the vendor gave shows here. No sample photos, and no search, bag
// or menu, because there is nothing to buy yet.
//
// Server Component: no state.

type StoreOpeningSoonProps = {
  store: StorefrontStore;
  templateId: StoreTemplateId;
  /** The vendor's own colours, if chosen. */
  brandColours?: StoreBrandColours;
  /** What the store will sell, e.g. ["Skincare", "Hair Care"]. */
  willSell: string[];
  /** The vendor's own story. Leave out until there is one. */
  story?: { heading: string; paragraphs: string[] };
  /** Where the store's name leads: this page. */
  homeHref: string;
  /** The small links under the page (lib/store-website.ts). */
  dwadieLinks: { label: string; href: string }[];
  /** The serif heading font's class (StoreTheme). */
  headingFontClassName: string;
  /** Shown above the website, for the vendor only. */
  notice?: ReactNode;
};

/** As many names as fit on the sign. */
const mostNames = 8;

/** Up to this many names, the sign has room for large letters. */
const mostLargeNames = 4;

// ── Styles ───────────────────────────────────────────────────

// The header: 64px tall, 72px from 1024px, with a thin line under it.
const headerStyles = "border-b border-store-primary/12";
const headerRowStyles = "flex min-h-16 items-center justify-between gap-6 lg:min-h-18";
const townStyles = "hidden shrink-0 items-center gap-1.5 text-sm text-foreground sm:inline-flex";

// The opening: one column on phones, two halves from 1024px that reach the
// edges of the screen and fill most of its height.
const openingStyles = "grid flex-1 lg:min-h-150 lg:grid-cols-2";

// Each half's content stays inside the website's 1320px, like StoreContainer.
const halfStyles = "w-full max-w-165 px-4 sm:px-5 lg:px-8 xl:px-12";
const wordsStyles = "flex flex-col justify-center py-14 sm:py-20 lg:py-24";

// With nothing beside them, the words have the whole width.
const wordsAloneStyles = "flex flex-1 items-center";

// The name in the store's colour, and "is opening soon" under it. A long
// name breaks between words, or inside one that is wider than the screen.
const headingStyles =
  "font-heading font-semibold tracking-[-0.02em] text-balance wrap-break-word " +
  "text-[2.75rem] leading-[1.05] sm:text-6xl xl:text-7xl";
const headingNameStyles = "block text-store-primary";

const descriptionStyles = "mt-6 max-w-130 text-lg leading-8 text-foreground";
const askStyles = "mt-3 text-sm leading-6 text-pretty text-muted-foreground";

// The sign: the store's colour, white letters.
const signStyles = "flex bg-store-primary text-surface";
const signContentStyles = `${halfStyles} flex flex-col gap-10 py-12 sm:py-16 lg:justify-between lg:py-24`;
const signTitleStyles = "text-[15px] font-medium";
const signListStyles = "divide-y divide-surface/25 border-y border-surface/25";
const signNameStyles = "py-4 font-heading font-semibold text-balance wrap-break-word";
const largeNameStyles = "text-3xl leading-tight xl:text-[2.75rem]";
const smallNameStyles = "text-xl leading-snug xl:text-2xl";

// The sign as a band under a main photo: the names run on, side by side.
const bandStyles = "bg-store-primary py-10 text-surface lg:py-12";
const bandRowStyles = "flex flex-col gap-4 lg:flex-row lg:items-baseline lg:gap-12";
const bandListStyles =
  "flex flex-wrap gap-x-8 gap-y-2 font-heading text-2xl font-semibold lg:text-3xl";

// The main photo: 4:3 on phones, its whole half from 1024px.
const photoStyles = "relative aspect-[4/3] bg-store-band lg:aspect-auto";

// The story: its heading beside the words from 1024px.
const storyStyles = "grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16";

const footerStyles = "border-t border-store-primary/12 py-6";
const footerRowStyles = "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between";
const footerLinkStyles =
  "inline-flex min-h-10 items-center gap-1.5 text-[13px] text-foreground " +
  "underline-offset-4 hover:underline";

/** The words of the opening: the left half, or the whole width. */
function OpeningWords({ isHalf, children }: { isHalf: boolean; children: ReactNode }) {
  if (isHalf) {
    return <div className={`${halfStyles} ${wordsStyles} lg:ml-auto`}>{children}</div>;
  }
  return <StoreContainer className={wordsStyles}>{children}</StoreContainer>;
}

export function StoreOpeningSoon({
  store,
  templateId,
  brandColours,
  willSell,
  story,
  homeHref,
  dwadieLinks,
  headingFontClassName,
  notice,
}: StoreOpeningSoonProps) {
  const names = willSell.slice(0, mostNames);
  const hasPhoto = store.coverSrc !== undefined;
  const hasSign = names.length > 0 && !hasPhoto;
  const hasBand = names.length > 0 && hasPhoto;
  const hasTwoHalves = hasPhoto || hasSign;
  const nameSize = names.length > mostLargeNames ? smallNameStyles : largeNameStyles;

  // Undefined when the store's number can't be used (11.18).
  const whatsAppHref = buildWhatsAppUrl(
    store.whatsAppNumber,
    `Hello ${store.name}! I saw on Dwadie that you are opening soon. What will you have?`,
  );

  return (
    <StoreTheme
      templateId={templateId}
      brandColours={brandColours}
      headingFontClassName={headingFontClassName}
    >
      {notice}

      <header className={headerStyles}>
        <StoreContainer className={headerRowStyles}>
          <StoreWordmark name={store.name} logoSrc={store.logoSrc} href={homeHref} />
          <span className={townStyles}>
            <MapPin aria-hidden="true" className="size-4" />
            {store.location}
          </span>
        </StoreContainer>
      </header>

      <main className="flex flex-1 flex-col">
        <div className={hasTwoHalves ? openingStyles : wordsAloneStyles}>
          <OpeningWords isHalf={hasTwoHalves}>
            <h1 className={headingStyles}>
              <span className={headingNameStyles}>{store.name}</span> is opening soon
            </h1>
            {store.description !== "" && (
              <p className={descriptionStyles}>{store.description}</p>
            )}
            {whatsAppHref !== undefined && (
              <div className="mt-8">
                <StoreWhatsAppButton href={whatsAppHref} className="w-full sm:w-auto">
                  Message us on WhatsApp
                </StoreWhatsAppButton>
                <p className={askStyles}>
                  We&apos;re adding our products now. Ask us what we have.
                </p>
              </div>
            )}
          </OpeningWords>

          {store.coverSrc !== undefined && (
            <div className={photoStyles}>
              <Image
                src={store.coverSrc}
                alt=""
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}

          {hasSign && (
            <section aria-labelledby="will-sell-heading" className={signStyles}>
              <div className={signContentStyles}>
                <h2 id="will-sell-heading" className={signTitleStyles}>
                  What we&apos;ll sell
                </h2>
                <ul role="list" className={signListStyles}>
                  {names.map((name) => (
                    <li key={name} className={`${signNameStyles} ${nameSize}`}>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>

        {hasBand && (
          <section aria-labelledby="will-sell-heading" className={bandStyles}>
            <StoreContainer className={bandRowStyles}>
              <h2 id="will-sell-heading" className={`${signTitleStyles} shrink-0`}>
                What we&apos;ll sell
              </h2>
              <ul role="list" className={bandListStyles}>
                {names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </StoreContainer>
          </section>
        )}

        {story !== undefined && (
          <section aria-labelledby="story-heading" className={sectionSpacing}>
            <StoreContainer className={storyStyles}>
              <h2 id="story-heading" className={sectionHeadingStyles}>
                {story.heading}
              </h2>
              <div className="flex max-w-160 flex-col gap-5">
                {story.paragraphs.map((paragraph, index) => (
                  <p key={index} className={bodyTextStyles}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </StoreContainer>
          </section>
        )}
      </main>

      <footer className={footerStyles}>
        <StoreContainer className={footerRowStyles}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="inline-flex items-center gap-1.5 text-sm text-foreground sm:hidden">
              <MapPin aria-hidden="true" className="size-4" />
              {store.location}
            </span>
            {store.socialLinks.map((link) => (
              <StoreSocialLink key={link.platform} link={link} storeName={store.name} />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-6">
            {dwadieLinks.map(({ label, href }) => (
              <Link key={href} href={href} className={footerLinkStyles}>
                {label}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            ))}
          </div>
        </StoreContainer>
      </footer>
    </StoreTheme>
  );
}
