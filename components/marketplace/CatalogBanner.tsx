// The featured product at the top of /marketplace (17.44): cream words on the
// left, and photos of the product and one more from the same store on the
// right. What it shows comes from featuredCollection() in
// lib/marketplace-listings.ts, so the price is always the product's own.

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeaturedCollection } from "@/lib/types";

// ── Styles ───────────────────────────────────────────────────

// The colour under the photos is the photos' own background, so they join up.
const bannerStyles =
  "grid overflow-hidden rounded-xl border border-[#f0e0c0] bg-[#fef9ec] " +
  "sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:min-h-80";
const wordsStyles = "flex flex-col items-start justify-center px-5 py-5 sm:py-8 sm:pr-2 lg:px-9";
const labelStyles =
  "rounded-md bg-[#fbe6bd] px-2.5 py-1 text-xs font-bold tracking-wide text-[#7a4a10] uppercase";
const headingStyles =
  "mt-3 max-w-[14ch] font-heading text-[1.75rem] leading-[1.12] font-extrabold tracking-tight text-[#5f3810] uppercase " +
  "lg:text-[2.5rem]";
const buttonStyles =
  "mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-gold px-5 text-sm font-bold text-foreground hover:bg-gold-hover";

// Two square photos side by side. The first fades into the cream on its left,
// the second fades into the first. The fade (15%) is narrower than the part
// that lies over the first photo (18%), so the first photo's edge never shows.
const photosStyles =
  "relative grid h-40 grid-cols-2 bg-[#e6d9c8] sm:h-auto sm:mask-l-from-80%";
const secondPhotoStyles = "relative -ml-[18%] mask-l-from-85%";

export function CatalogBanner({ collection }: { collection: FeaturedCollection }) {
  return (
    <section aria-labelledby="featured-collection" className={bannerStyles}>
      <div className={wordsStyles}>
        <span className={labelStyles}>Featured product</span>
        <h2 id="featured-collection" className={headingStyles}>{collection.title}</h2>
        <p className="mt-2.5 max-w-[40ch] text-sm leading-relaxed text-foreground/85 max-sm:hidden lg:text-[15px]">
          {collection.description}
        </p>
        <p className="mt-2.5 text-sm text-foreground">
          From <strong className="text-lg font-extrabold">{collection.price}</strong>
        </p>
        <Link href={collection.href} className={buttonStyles}>
          Explore collection <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <div className={photosStyles}>
        <div className="relative">
          <Image src={collection.photos[0]} alt="" fill preload sizes="(min-width: 640px) 32vw, 50vw" className="object-cover" />
        </div>
        <div className={secondPhotoStyles}>
          <Image src={collection.photos[1]} alt="" fill sizes="(min-width: 640px) 36vw, 60vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
