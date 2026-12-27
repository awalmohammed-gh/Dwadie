import Image from "next/image";
import Link from "next/link";
import { marketplaceCategoryHref } from "@/lib/marketplace";

// The two wide banners between Best Sellers and Trending Products: fashion
// on cream, electronics on dark green. One under the other on phones, side by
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
  "relative isolate flex min-h-56 items-center overflow-hidden rounded-xl px-5 py-7 lg:min-h-64 lg:px-8 lg:py-8";

const headingStyles =
  "font-heading text-[1.625rem] leading-[1.15] font-extrabold tracking-[-0.025em] " +
  "whitespace-nowrap max-[359px]:text-xl xl:text-[1.875rem]";

const textStyles = "mt-2.5 max-w-[20ch] text-sm leading-snug";

const actionStyles =
  "mt-5 inline-flex min-h-11 items-center rounded-lg px-5 text-sm font-bold whitespace-nowrap";

export function MarketplacePromoBanners() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
      <section aria-labelledby="fashion-banner-heading" className={`${bannerStyles} bg-cream`}>
        <div className="absolute inset-y-0 right-0 -z-10 flex w-[56%]">
          {fashionPhotos.map(({ src, alt }) => (
            <div key={src} className="relative flex-1">
              <Image src={src} alt={alt} fill sizes="(min-width: 768px) 180px, 30vw" className="object-cover object-top" />
            </div>
          ))}
          {/* The cream fades out over the first photo, so there is no hard edge. */}
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[15%] bg-linear-to-r from-cream to-transparent" />
        </div>
        <div className="max-w-[48%]">
          <h2 id="fashion-banner-heading" className={`${headingStyles} text-foreground`}>Your Style.<br />Your Rules.</h2>
          <p className={`${textStyles} text-foreground`}>Expressive Ghanaian apparel and fabrics.</p>
          <Link href={marketplaceCategoryHref("Fashion")} className={`${actionStyles} bg-forest text-surface hover:bg-primary-hover`}>
            Shop Fashion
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
            Top Electronics<br />for Everyday Life
          </h2>
          <p className={`${textStyles} text-surface/90`}>Laptops, phones and audio gear.</p>
          <Link href={marketplaceCategoryHref("Electronics")} className={`${actionStyles} bg-gold text-foreground hover:bg-gold-hover focus-visible:outline-gold`}>
            Shop Tech
          </Link>
        </div>
      </section>
    </div>
  );
}
