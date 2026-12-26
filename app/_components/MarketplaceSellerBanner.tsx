import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { startSellingPageHref } from "@/lib/marketplace";
import { WhatsAppIcon } from "./WhatsAppIcon";

// The "Become a vendor" banner at the end of the marketplace homepage: the
// offer, a few words, a lime button and a photo of a shop owner.
//
// Phones: one part under another, without the photo. From 768px the photo
// fills the right end. From 1024px everything is in one row.

const bannerStyles =
  "relative isolate grid gap-5 overflow-hidden rounded-2xl bg-forest px-5 py-8 text-surface md:px-7 " +
  "md:pr-[34%] " +
  "lg:min-h-44 lg:grid-cols-[1.35fr_1fr_auto] lg:items-center lg:gap-6 lg:py-8 lg:pr-[21%] lg:pl-8";

const headingStyles =
  "font-heading text-xl leading-tight font-extrabold tracking-[-0.02em] text-wrap " +
  "[word-spacing:0.06em] xl:text-[1.5rem] xl:leading-[1.15]";

const actionStyles =
  "inline-flex min-h-11 items-center gap-2.5 justify-self-start rounded-full bg-accent px-5 " +
  "text-sm font-bold whitespace-nowrap text-forest hover:bg-accent-hover focus-visible:outline-accent";

export function MarketplaceSellerBanner() {
  return (
    <section aria-labelledby="seller-banner-heading" className={bannerStyles}>
      <div className="flex items-center gap-4">
        <WhatsAppIcon className="size-9 shrink-0 text-accent" />
        <h2 id="seller-banner-heading" className={headingStyles}>
          Turn your WhatsApp business into an online store.
        </h2>
      </div>
      <p className="text-sm leading-relaxed text-surface/90 lg:border-l lg:border-surface/30 lg:pl-6">
        Reach more customers across Ghana, showcase your products on Dwadie, and grow your sales.
      </p>
      <Link href={startSellingPageHref} className={actionStyles}>
        Become a vendor <ArrowRight aria-hidden="true" className="size-4" />
      </Link>

      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[32%] md:block lg:w-[22%]">
        <Image
          src="/images/marketplace/shop-local-seller.webp"
          alt="A smiling shop owner in a green apron"
          fill
          sizes="(min-width: 1280px) 600px, 48vw"
          className="object-cover object-[88%_12%]"
        />
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-forest to-transparent" />
      </div>
    </section>
  );
}
