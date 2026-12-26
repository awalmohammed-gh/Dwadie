import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { startSellingPageHref } from "@/lib/marketplace";

// The "Become a vendor" banner near the end of the marketplace homepage.
// From 768px a photo sits in the middle, faded into the green on both sides;
// on phones it is left out and the words and list stack.

// "Start Selling Today": a yellow pill with green words. Its keyboard
// outline is yellow (accent) so it shows on the green.
const actionStyles =
  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 lg:px-5 " +
  "bg-accent text-xs font-extrabold text-primary hover:bg-accent-hover " +
  "focus-visible:outline-accent";

const benefits = ["Create your online store", "Showcase your products", "Grow your business"];

export function MarketplaceSellerBanner() {
  return (
    <section aria-labelledby="seller-banner-heading" className="relative isolate overflow-hidden rounded-2xl bg-[#074330] text-surface shadow-sm">
      <div className="absolute inset-y-0 left-[38%] -z-10 hidden w-[44%] md:block">
        <Image src="/images/marketplace/shop-local-seller.webp" alt="" fill sizes="(min-width: 1280px) 536px, 43vw" className="object-cover object-[70%_36%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-[#074330] via-transparent via-60% to-[#074330]" />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6 md:gap-5">
        <div className="max-w-[21rem] md:w-[36%]">
          <h2 id="seller-banner-heading" className="font-heading text-2xl leading-[1.02] font-extrabold tracking-[-0.04em] lg:text-[1.85rem]">
            Your Business Deserves <span className="block text-accent">Greater Visibility</span>
          </h2>
          <p className="mt-2 text-sm leading-snug text-surface/95">Create your store on Dwadie and reach customers across Ghana.</p>
        </div>
        <Link href={startSellingPageHref} className={actionStyles}>
          Start Selling Today <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
        <ul className="grid w-full gap-2 text-xs font-semibold sm:grid-cols-3 md:ml-auto md:w-auto md:grid-cols-1 md:self-center md:pl-3">
          {benefits.map((label, index) => (
            <li key={label} className="flex items-center gap-2">
              <span className={`grid size-4.5 shrink-0 place-items-center rounded-full text-primary ${index === benefits.length - 1 ? "bg-accent" : "bg-surface"}`}>
                <Check aria-hidden="true" className="size-3" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
