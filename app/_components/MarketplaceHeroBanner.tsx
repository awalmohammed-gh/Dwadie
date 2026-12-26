import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { marketplaceCategoryHref, marketplacePageHref } from "@/lib/marketplace";

// The top of the marketplace homepage: one large panel, "Discover your next
// favourite.", and two smaller tiles that lead to a category.
//
// Phones: the panel's words sit above its photo, then the tiles side by side.
// From 768px: the photo fills the panel, with the words over its empty side.
// From 1024px: the tiles stack to the right of the panel.

// ── Styles ───────────────────────────────────────────────────

const layoutStyles = "grid gap-3 xl:gap-4 lg:grid-cols-[minmax(0,3.15fr)_minmax(0,1fr)]";

// The panel. #022518 is the photo's own background, so the photo's edges
// can't be seen against it.
const panelStyles =
  "relative isolate overflow-hidden rounded-2xl bg-[#022518] text-surface " +
  "md:flex md:items-center";

// The photo: under the words on phones, behind them from 768px. From 1024px
// to 1279px it starts further right, because the panel is narrower there.
const panelPhotoStyles =
  "relative aspect-[1.75] sm:aspect-[2.2] " +
  "md:absolute md:inset-0 md:-z-10 md:aspect-auto lg:max-xl:left-[20%]";

// From 768px the words keep to the photo's empty left side.
const panelWordsStyles = "px-5 pt-6 sm:px-7 md:max-w-[42%] md:pr-0 md:py-6 xl:max-w-[46%] xl:py-8 xl:pl-12";

const headingStyles =
  "mt-1 font-heading text-[2.25rem] leading-[1.04] font-extrabold tracking-[-0.03em] [word-spacing:0.06em] " +
  "md:text-[2rem] xl:text-[3rem]";

const panelTextStyles =
  "mt-2.5 max-w-[34ch] text-base leading-snug text-surface/90 " +
  "md:max-w-[22ch] xl:max-w-[29ch] xl:text-lg xl:leading-snug";

// "Shop now": a lime pill, 48px tall. Its keyboard outline is lime, with a
// gap, so it shows on the green.
const shopNowStyles =
  "mt-5 inline-flex min-h-12 items-center gap-4 rounded-full bg-accent px-6 " +
  "text-base font-extrabold text-forest hover:bg-accent-hover focus-visible:outline-accent";

// A tile: the whole tile is the link. Its photo fills the right side, and
// the tile's colour fades out over it, so the words stay readable.
const tileStyles =
  "group relative isolate flex min-h-36 flex-col justify-center overflow-hidden rounded-2xl p-4 lg:px-5";
const tileHeadingStyles = "font-heading text-lg leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[1.375rem]";
const tileTextStyles = "mt-1.5 hidden text-[13px] leading-snug sm:block";
const tileActionStyles =
  "mt-2.5 inline-flex items-center gap-1.5 self-start border-b border-current pb-0.5 text-[13px] font-bold";
const tilePhotoStyles = "absolute inset-y-0 right-0 -z-20 h-full w-[62%] object-cover lg:max-xl:w-[52%]";
const tileFadeStyles = "absolute inset-0 -z-10 bg-linear-to-r to-transparent";
const tileArrowStyles = "size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none";

export function MarketplaceHeroBanner() {
  return (
    <section aria-labelledby="marketplace-hero-heading" className={layoutStyles}>
      <div id="marketplace-hero" className={panelStyles}>
        <div className={panelWordsStyles}>
          {/* The logo is a picture here: the header's logo is the link home. */}
          <p aria-hidden="true" className="font-heading text-2xl font-extrabold tracking-[-0.02em]">dwadie.</p>
          <h1 id="marketplace-hero-heading" className={headingStyles}>
            Discover your next <span className="text-accent">favourite.</span>
          </h1>
          <p className={panelTextStyles}>
            Shop fashion, electronics, beauty and more from independent sellers.
          </p>
          <Link href={marketplacePageHref} className={shopNowStyles}>
            Shop now <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </div>
        <div className={panelPhotoStyles}>
          <Image
            src="/images/marketplace/discovery.webp"
            alt="Headphones, a laptop, a brown leather handbag, folded jeans and a smartwatch on a round stone table"
            fill
            preload
            sizes="(min-width: 1280px) 920px, (min-width: 1024px) 85vw, (min-width: 768px) 115vw, 170vw"
            className="object-cover object-right"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 xl:gap-4">
        <Link href={marketplaceCategoryHref("Fashion")} className={`${tileStyles} bg-[#ead3be] text-forest`}>
          <Image
            src="/images/marketplace/fashion-edit.webp"
            alt=""
            width={768}
            height={354}
            sizes="(min-width: 1024px) 400px, 80vw"
            className={`${tilePhotoStyles} object-[88%_50%] lg:object-right`}
          />
          <span aria-hidden="true" className={`${tileFadeStyles} from-[#ead3be] from-52% to-80% lg:from-48% lg:to-72% xl:from-38% xl:to-62%`} />
          <h2 className={tileHeadingStyles}>Fashion<br />Finds</h2>
          <p className={`${tileTextStyles} max-w-[17ch] text-foreground`}>Everyday looks from boutique sellers.</p>
          <span className={tileActionStyles}>
            Shop fashion <ArrowRight aria-hidden="true" className={tileArrowStyles} />
          </span>
        </Link>

        <Link
          href={marketplaceCategoryHref("Home & Living")}
          className={`${tileStyles} bg-forest text-surface focus-visible:outline-primary`}
        >
          <Image
            src="/images/marketplace/interest-home.jpg"
            alt=""
            width={480}
            height={480}
            className={`${tilePhotoStyles} object-[60%_45%]`}
          />
          <span aria-hidden="true" className={`${tileFadeStyles} from-forest from-42% to-85%`} />
          <h2 className={tileHeadingStyles}>Home &amp; Living<br />Essentials</h2>
          <p className={`${tileTextStyles} max-w-[17ch] text-surface/90`}>Make your space more comfortable.</p>
          <span className={tileActionStyles}>
            Shop home <ArrowRight aria-hidden="true" className={tileArrowStyles} />
          </span>
        </Link>
      </div>
    </section>
  );
}
