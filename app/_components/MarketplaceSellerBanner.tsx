import Image from "next/image";
import Link from "next/link";
import { startSellingPageHref } from "@/lib/marketplace";

export function MarketplaceSellerBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-primary">
      {/* Right-side woven basket & soap photograph */}
      <div className="relative h-48 w-full sm:h-56 md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[56%]">
        <Image
          src="/images/marketplace/seller-cta-banner.jpg"
          alt="Handwoven Ghanaian Bolga basket and artisanal shea soap on a wooden pedestal"
          fill
          sizes="(min-width: 1280px) 680px, (min-width: 768px) 56vw, 100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="hidden md:block md:absolute md:inset-0 md:bg-[linear-gradient(90deg,#113f36_0%,rgba(17,63,54,0.85)_18%,rgba(17,63,54,0)_45%)]"
        />
      </div>

      {/* Left-side Seller Call to Action */}
      <div className="relative z-10 bg-primary p-6 sm:p-8 md:max-w-[54%] md:bg-transparent lg:px-10 lg:py-9">
        <h2 className="font-heading text-2xl font-extrabold tracking-[-0.02em] text-surface sm:text-[1.75rem]">
          Grow your business on dwadie.
        </h2>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-primary-soft/90 sm:text-sm">
          Reach more customers across Ghana, showcase your products and grow
          your sales.
        </p>
        <div className="mt-5">
          <Link
            href={startSellingPageHref}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-6 text-xs font-bold text-primary transition-colors hover:bg-accent-hover focus-visible:outline-accent sm:text-sm"
          >
            Start selling
          </Link>
        </div>
      </div>
    </div>
  );
}
