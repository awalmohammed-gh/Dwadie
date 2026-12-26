import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { marketplaceCategoryHref } from "@/lib/marketplace";

// The two wide banners between Today's deals and Trending products: fashion
// on sand, electronics on dark green. One under the other on phones, side by
// side from 768px.

// The fashion banner's three photos, shown edge to edge. All three are
// pieces sold on Dwadie, photographed on a similar cream background.
const fashionPhotos = [
  { src: "/images/landing/product-ankara-dress.jpg", alt: "Ankara wrap dress" },
  { src: "/images/landing/product-kente-top.jpg", alt: "Kente top" },
  { src: "/images/landing/product-kente-tunic.jpg", alt: "Green tunic with a Kente trim" },
];

// ── Styles ───────────────────────────────────────────────────

const bannerStyles =
  "relative isolate flex min-h-52 items-center overflow-hidden rounded-2xl px-5 py-7 lg:min-h-60 lg:px-8 lg:py-8";

const headingStyles =
  "font-heading text-[1.625rem] leading-[1.06] font-extrabold tracking-[-0.025em] " +
  "whitespace-nowrap [word-spacing:0.06em] max-[359px]:text-xl xl:text-[1.875rem]";

const textStyles = "mt-2.5 max-w-[24ch] text-[13px] leading-snug";

// The lime pill, 44px tall.
const actionStyles =
  "mt-5 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-accent px-4.5 " +
  "text-sm font-bold whitespace-nowrap text-forest hover:bg-accent-hover";

export function MarketplacePromoBanners() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:gap-4">
      <section aria-labelledby="fashion-banner-heading" className={`${bannerStyles} bg-sand`}>
        <div className="absolute inset-y-0 right-0 -z-10 flex w-[56%]">
          {fashionPhotos.map(({ src, alt }) => (
            <div key={src} className="relative flex-1">
              <Image src={src} alt={alt} fill sizes="(min-width: 768px) 180px, 30vw" className="object-cover object-top" />
            </div>
          ))}
          {/* The sand fades out over the first photo, so there is no hard edge. */}
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[15%] bg-linear-to-r from-sand to-transparent" />
        </div>
        <div className="max-w-[48%]">
          <h2 id="fashion-banner-heading" className={`${headingStyles} text-forest`}>Your style.<br />Your rules.</h2>
          <p className={`${textStyles} text-foreground`}>Shop everyday fits, sneakers and more.</p>
          <Link href={marketplaceCategoryHref("Fashion")} className={actionStyles}>
            Shop fashion <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="electronics-banner-heading" className={`${bannerStyles} bg-forest text-surface`}>
        <div className="absolute inset-y-0 right-0 -z-10 w-[68%]">
          <Image
            src="/images/templates/tech/hero-banner.jpg"
            alt="A phone, headphones and a laptop on a wooden desk"
            fill
            sizes="(min-width: 768px) 420px, 70vw"
            className="object-cover object-[85%_60%]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-forest from-8% to-transparent to-65%" />
        </div>
        <div>
          <h2 id="electronics-banner-heading" className={headingStyles}>
            Top electronics<br />for everyday life.
          </h2>
          <p className={`${textStyles} text-surface/90`}>Laptops, phones, accessories and more from local sellers.</p>
          <Link href={marketplaceCategoryHref("Electronics")} className={`${actionStyles} focus-visible:outline-accent`}>
            Shop electronics <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
