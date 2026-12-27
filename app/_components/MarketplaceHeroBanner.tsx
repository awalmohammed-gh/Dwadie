import Image from "next/image";
import Link from "next/link";
import { MapPin, Store } from "lucide-react";
import {
  marketplaceCategoryHref,
  marketplaceDealsHref,
  marketplacePageHref,
  startSellingPageHref,
} from "@/lib/marketplace";
import { WhatsAppIcon } from "./WhatsAppIcon";

// The top of the marketplace homepage, as in the owner's design (17.42): one
// large cream banner with the marketplace's promise, and two smaller ones
// beside it that lead to the tech deals and to fashion.
//
// Phones: one under another. From 640px the two small ones sit side by side,
// and from 1280px they stack to the right of the large one.

type MarketplaceHeroBannerProps = {
  /** The biggest discount on electronics, in percent. Without one the banner
      talks about the products and leads to all of them. */
  techDiscount?: number;
};

// ── Styles ───────────────────────────────────────────────────

const layoutStyles = "grid gap-4 lg:gap-6 xl:grid-cols-[minmax(0,2.05fr)_minmax(0,1fr)]";

// The large banner. From 768px the photo fills the right side, and the cream
// fades out over it. On phones it sits under the words.
const mainBannerStyles =
  "relative isolate flex flex-col overflow-hidden rounded-xl bg-cream md:min-h-108 md:flex-row md:items-center";
const mainPhotoAreaStyles =
  "relative aspect-[1.7] w-full md:absolute md:inset-y-0 md:right-0 md:-z-10 md:aspect-auto md:w-[56%]";
const mainFadeStyles =
  "absolute inset-0 bg-linear-to-b from-cream to-transparent to-25% md:bg-linear-to-r md:to-22%";
const mainWordsStyles = "px-5 pt-8 pb-5 sm:px-8 md:max-w-[74%] md:py-9 md:pr-0 lg:pl-11";
const mainHeadingStyles =
  "font-heading text-[2rem] leading-[1.14] font-extrabold tracking-[-0.025em] text-foreground " +
  "sm:text-[2.375rem] lg:text-[2.5rem]";

const pillStyles =
  "inline-flex min-h-8 items-center gap-1.5 rounded-full bg-surface px-2.5 text-xs font-semibold text-foreground shadow-xs";
const pillIconStyles = "size-3.5 shrink-0 text-order";

const buttonStyles =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-sm font-bold whitespace-nowrap max-[479px]:w-full sm:px-6 sm:text-[15px]";

// The small banners: the whole banner is the link.
const smallBannerStyles =
  "group relative isolate flex min-h-46 flex-col overflow-hidden rounded-xl p-5 sm:min-h-52 lg:p-6 xl:min-h-0";
const smallHeadingStyles =
  "font-heading text-xl leading-tight font-extrabold tracking-[-0.02em] text-foreground max-[359px]:text-lg";
const smallTextStyles = "mt-2 max-w-[18ch] text-[13px] leading-snug text-foreground/80";
const smallActionStyles = "mt-auto pt-3 text-[13px] font-bold text-forest group-hover:underline";

// The three gadgets on the blue banner. Their photos have a near white
// background: made a touch brighter it turns pure white, and "multiply" lets
// the blue show through it, so only the gadget is seen.
const gadgetStyles = "absolute -z-10 mix-blend-multiply brightness-[1.12]";

export function MarketplaceHeroBanner({ techDiscount }: MarketplaceHeroBannerProps) {
  let techHeading = <>New Tech<br />for Every Day</>;
  let techText = "Phones, laptops, audio and watches.";
  let techHref = marketplaceCategoryHref("Electronics");
  if (techDiscount !== undefined) {
    techHeading = <>Flash Sale:<br />Up to {techDiscount}% Off Tech</>;
    techText = "Reduced prices on phones, audio and watches.";
    techHref = `${marketplaceDealsHref}&category=Electronics`;
  }

  return (
    <div className={layoutStyles}>
      <section aria-labelledby="marketplace-heading" className={mainBannerStyles}>
        <div className={mainWordsStyles}>
          <h1 id="marketplace-heading" className={mainHeadingStyles}>
            Ghana&apos;s Premier
            {" "}<br />
            Marketplace.
            {" "}<br />
            Shop Quality,
            {" "}<br />
            Buy Direct.
          </h1>
          <p className="mt-4 max-w-[32ch] text-[15px] leading-relaxed text-foreground/85">
            Products from independent local vendors. Order on WhatsApp and agree
            delivery with the seller.
          </p>
          <ul aria-label="Shopping on Dwadie" className="mt-5 flex flex-wrap gap-1.5">
            <li className={pillStyles}><WhatsAppIcon className={pillIconStyles} /> Direct WhatsApp ordering</li>
            <li className={pillStyles}><Store aria-hidden="true" className={pillIconStyles} /> Independent sellers</li>
            <li className={pillStyles}><MapPin aria-hidden="true" className={pillIconStyles} /> Stores across Ghana</li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={marketplacePageHref} className={`${buttonStyles} bg-gold text-foreground hover:bg-gold-hover`}>
              Explore Marketplace
            </Link>
            <Link href={startSellingPageHref} className={`${buttonStyles} bg-order text-surface hover:bg-order-hover`}>
              Sell on WhatsApp
            </Link>
          </div>
        </div>
        <div className={mainPhotoAreaStyles}>
          <Image
            src="/images/marketplace/hero-sneaker-seller.jpg"
            alt="A shop owner showing a customer a pair of sneakers over the counter"
            fill
            preload
            sizes="(min-width: 1024px) 800px, (min-width: 768px) 75vw, 100vw"
            className="object-cover object-[74%_40%]"
          />
          <span aria-hidden="true" className={mainFadeStyles} />
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-1">
        <Link href={techHref} className={`${smallBannerStyles} bg-[#e9f0fa]`}>
          <h2 className={smallHeadingStyles}>{techHeading}</h2>
          <p className={smallTextStyles}>{techText}</p>
          <span className={smallActionStyles}>Shop tech</span>
          <Image
            src="/images/templates/tech/prod-smartphone.jpg"
            alt=""
            width={400}
            height={400}
            className={`${gadgetStyles} top-3 -right-5 w-[44%] mask-t-from-85% mask-l-from-70%`}
          />
          <Image
            src="/images/templates/tech/prod-laptop-large.jpg"
            alt=""
            width={400}
            height={400}
            className={`${gadgetStyles} right-[17%] -bottom-10 w-[48%]`}
          />
          <Image
            src="/images/templates/tech/prod-smartwatch.jpg"
            alt=""
            width={300}
            height={300}
            className={`${gadgetStyles} -right-3 -bottom-3 w-[30%]`}
          />
        </Link>

        <Link href={marketplaceCategoryHref("Fashion")} className={`${smallBannerStyles} bg-[#ead3be]`}>
          <h2 className={smallHeadingStyles}>Fashion &amp; Accessories<br />Curated for You</h2>
          <p className={smallTextStyles}>Everyday looks from local boutiques.</p>
          <span className={smallActionStyles}>Shop fashion</span>
          <Image
            src="/images/marketplace/fashion-edit.webp"
            alt=""
            width={768}
            height={354}
            sizes="(min-width: 1024px) 480px, 100vw"
            className="absolute inset-y-0 -right-8 -z-10 h-full w-[calc(100%+2rem)] max-w-none object-cover object-right"
          />
        </Link>
      </div>
    </div>
  );
}
