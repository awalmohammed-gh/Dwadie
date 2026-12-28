import Image from "next/image";
import Link from "next/link";
import { startSellingPageHref } from "@/lib/marketplace";

// The dark green banner for vendors at the end of the marketplace homepage:
// what they get, a yellow button and a photo of a shop owner.
//
// Phones: one part under another, without the photo. From 768px the photo
// fills the right end. From 1024px everything is in one row.

const bannerStyles =
  "relative isolate grid gap-6 overflow-hidden rounded-lg bg-forest px-5 py-8 text-surface sm:px-8 " +
  "md:pr-[36%] " +
  "lg:min-h-46 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10 lg:pr-[33%]";

const headingStyles =
  "font-heading text-[1.375rem] leading-tight font-bold tracking-[-0.02em] xl:text-[1.75rem]";

const actionStyles =
  "inline-flex min-h-12 items-center justify-self-start rounded-md bg-gold px-6 " +
  "text-[15px] font-bold whitespace-nowrap text-foreground hover:bg-gold-hover focus-visible:outline-gold";

export function MarketplaceSellerBanner() {
  return (
    <section aria-labelledby="seller-banner-heading" className={bannerStyles}>
      <div>
        <h2 id="seller-banner-heading" className={headingStyles}>Open your own store on Dwadie</h2>
        <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-surface/90">
          You get your own website, orders come to you on WhatsApp, and we promote your products on social media.
        </p>
      </div>
      <Link href={startSellingPageHref} className={actionStyles}>
        Start selling
      </Link>

      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[36%] md:block lg:w-[30%]">
        <Image
          src="/images/marketplace/shop-local-seller.webp"
          alt="A smiling shop owner in a green apron"
          fill
          sizes="(min-width: 1024px) 700px, 60vw"
          className="object-cover object-[88%_12%]"
        />
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-forest to-transparent" />
      </div>
    </section>
  );
}
