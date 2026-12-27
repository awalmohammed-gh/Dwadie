import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { marketplaceCategoryHref } from "@/lib/marketplace";
import { MarketplaceHeroSlides } from "./MarketplaceHeroSlides";

// The top of the marketplace homepage: one large panel of slides
// (MarketplaceHeroSlides) and two smaller tiles that lead to a category.
//
// Phones: the slides, then the tiles side by side. From 1024px the tiles
// stack to the right of the slides.

// ── Styles ───────────────────────────────────────────────────

const layoutStyles = "grid gap-3 xl:gap-4 lg:grid-cols-[minmax(0,3.15fr)_minmax(0,1fr)]";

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
    <section aria-labelledby="marketplace-heading" className={layoutStyles}>
      {/* The slides change, so the page's own heading is read out instead. */}
      <h1 id="marketplace-heading" className="sr-only">Shop from Ghanaian businesses on Dwadie</h1>
      <MarketplaceHeroSlides />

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
