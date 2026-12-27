import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { startSellingPageHref } from "@/lib/marketplace";
import { WhatsAppIcon } from "./WhatsAppIcon";

// "dwadie Direct" on the marketplace homepage (17.42): what a vendor gets,
// beside a drawn phone with a store website on it and a shop owner.
//
// The phone and the message are drawings, so they are hidden from screen
// readers. Below 640px only the words and the button show.

// The products on the drawn phone.
const phoneProducts = [
  { src: "/images/marketplace/prod-kente-handbag.jpg", price: "GH₵275" },
  { src: "/images/marketplace/prod-leather-sandals.jpg", price: "GH₵195" },
  { src: "/images/landing/product-ankara-dress.jpg", price: "GH₵248" },
  { src: "/images/landing/product-kente-tunic.jpg", price: "GH₵310" },
];

// ── Styles ───────────────────────────────────────────────────

const bannerStyles =
  "relative isolate overflow-hidden rounded-xl border border-forest/12 " +
  "bg-linear-to-r from-[#fbf9ef] to-[#d9f0e2] sm:min-h-72 lg:min-h-80";
const wordsStyles = "px-5 py-8 sm:max-w-[46%] sm:pr-0 lg:max-w-[54%] sm:pl-8 lg:py-12 lg:pl-11";
const headingStyles =
  "mt-5 font-heading text-[1.625rem] leading-[1.15] font-extrabold tracking-[-0.025em] text-foreground lg:text-[2.125rem]";
const buttonStyles =
  "mt-6 inline-flex min-h-12 items-center rounded-lg bg-gold px-6 text-[15px] font-bold text-foreground hover:bg-gold-hover";

// The shop owner fills the right end and fades out to the left, so the photo
// has no edge.
const ownerStyles =
  "absolute inset-y-0 right-0 -z-10 w-[40%] mask-l-from-50% mask-l-to-100% lg:w-[34%]";

// The phone: cut off by the bottom of the banner.
const phoneStyles =
  "absolute top-8 right-[29%] hidden h-120 w-44 rounded-[1.75rem] border-[6px] border-foreground bg-surface p-2.5 shadow-phone sm:block lg:w-50";

// The message beside the phone, over its left edge.
const messageStyles =
  "absolute right-[49%] bottom-8 hidden items-center gap-2.5 rounded-xl bg-surface px-3.5 py-2.5 shadow-phone lg:flex xl:right-[45%]";

function StorePhone() {
  return (
    <div className={phoneStyles}>
      <p className="flex items-center justify-between text-[11px] font-extrabold text-forest">
        Ama&apos;s Fashion <ShoppingBag className="size-3.5" />
      </p>
      <p className="mt-2 flex items-center gap-1.5 rounded-md bg-muted px-2 py-1.5 text-[9px] text-muted-foreground">
        <Search className="size-3" /> Search this store
      </p>
      <div className="relative mt-2 h-20 overflow-hidden rounded-md">
        <Image src="/images/marketplace/biz-amas-fashion.jpg" alt="" fill sizes="200px" className="object-cover object-[50%_60%]" />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {phoneProducts.map(({ src, price }) => (
          <div key={src}>
            <div className="relative aspect-square overflow-hidden rounded-md bg-cream">
              <Image src={src} alt="" fill sizes="90px" className="object-cover" />
            </div>
            <p className="mt-1 text-[9px] font-extrabold text-foreground">{price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MarketplaceDirectBanner() {
  return (
    <section aria-labelledby="direct-banner-heading" className={bannerStyles}>
      <div className={wordsStyles}>
        <p className="flex items-center gap-2 font-heading text-xl text-forest lg:text-2xl">
          <ShoppingBag aria-hidden="true" className="size-6 lg:size-7" />
          <span><strong className="font-extrabold">dwadie</strong> Direct</span>
        </p>
        <h2 id="direct-banner-heading" className={headingStyles}>Order Instantly from Ghana&apos;s Sellers</h2>
        <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-foreground/85">
          Build your online storefront and receive orders directly on WhatsApp.
          Your website comes with it.
        </p>
        <Link href={startSellingPageHref} className={buttonStyles}>Get Started Free</Link>
      </div>

      <div aria-hidden="true" className="max-sm:hidden">
        <div className={ownerStyles}>
          <Image
            src="/images/templates/boutique/story-atelier.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 640px, 60vw"
            className="object-cover object-[62%_30%]"
          />
        </div>
        <StorePhone />
        <div className={messageStyles}>
          <span className="grid size-8 place-items-center rounded-full bg-order text-surface">
            <WhatsAppIcon className="size-4.5" />
          </span>
          <p className="text-[11px] leading-snug text-muted-foreground">
            <strong className="block text-xs text-foreground">New order</strong>
            1 x Kente Handbag
          </p>
        </div>
      </div>
    </section>
  );
}
