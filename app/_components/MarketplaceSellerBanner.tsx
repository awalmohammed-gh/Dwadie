import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { startSellingPageHref } from "@/lib/marketplace";
import { WhatsAppIcon } from "./WhatsAppIcon";

// The dark green banner for vendors at the end of the marketplace homepage:
// the offer, a yellow button and a photo of a shop owner.
//
// Phones: one part under another, without the photo. From 768px the photo
// fills the right end. From 1024px everything is in one row.

const bannerStyles =
  "relative isolate grid gap-6 overflow-hidden rounded-xl bg-forest px-5 py-8 text-surface sm:px-8 " +
  "md:pr-[36%] " +
  "lg:min-h-46 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10 lg:pr-[33%]";

const headingStyles =
  "font-heading text-[1.375rem] leading-tight font-bold tracking-[-0.02em] xl:text-[1.75rem]";

const actionStyles =
  "inline-flex min-h-12 items-center gap-2 justify-self-start rounded-lg bg-gold px-6 " +
  "text-[15px] font-bold whitespace-nowrap text-foreground hover:bg-gold-hover focus-visible:outline-gold";

export function MarketplaceSellerBanner() {
  return (
    <section aria-labelledby="seller-banner-heading" className={bannerStyles}>
      <div className="flex items-start gap-4 sm:items-center sm:gap-6">
        <span className="grid size-13 shrink-0 place-items-center rounded-xl bg-[#25d366] text-surface lg:size-16">
          <WhatsAppIcon className="size-8 lg:size-10" />
        </span>
        <div>
          <h2 id="seller-banner-heading" className={headingStyles}>
            Turn your WhatsApp business into an online store with dwadie
          </h2>
          <p className="mt-2 text-[15px] text-surface/90">Start selling to buyers across Ghana today.</p>
        </div>
      </div>
      <Link href={startSellingPageHref} className={actionStyles}>
        Start Selling <ArrowRight aria-hidden="true" className="size-4" />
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
