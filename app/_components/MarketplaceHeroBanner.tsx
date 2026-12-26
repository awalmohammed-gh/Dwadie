"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { marketplacePageHref, startSellingPageHref } from "@/lib/marketplace";

// The big green banner at the top of the marketplace homepage: a headline,
// two actions and a photo that changes with the arrow buttons. No autoplay,
// so nothing moves while someone is reading.
//
// Phones: the photo on top, fading into green, with the words under it.
// From 768px: the photo fills the banner behind the words, with a green
// fade from the left so the white words stay readable.

const slides = [
  { src: "/images/marketplace/ghana-marketplace-hero.webp", alt: "Ghanaian shopper with green bags beside an Accra-inspired landmark illustration" },
  { src: "/images/marketplace/hero-makola-market.jpg", alt: "Colorful stalls at a Ghanaian market" },
  { src: "/images/marketplace/hero-sneaker-seller.jpg", alt: "A seller helping a customer choose sneakers" },
] as const;

// ── Styles ───────────────────────────────────────────────────

// The green fade over the photo. Phones: from the bottom up, into the words
// below. From 768px: from the left, solid green behind the words, clear by
// 60% across for the first slide (an illustration that needs its right side
// seen) and by 85% for the photos.
const fadeBase =
  "absolute inset-0 bg-linear-to-t from-[#074330] to-transparent " +
  "md:bg-linear-to-r md:from-[#074330] md:from-13% md:via-[#074330]/80 md:via-34% md:to-transparent";
const firstSlideFade = `${fadeBase} md:to-60%`;
const otherSlidesFade = `${fadeBase} md:to-85%`;

// Both actions: rounded pills, 40px tall. Their keyboard outline is yellow
// (accent) so it shows on the green.
const pillShape =
  "inline-flex min-h-10 items-center rounded-full px-4 sm:px-5 " +
  "text-xs sm:text-sm focus-visible:outline-accent";
// "Explore Marketplace": solid yellow with green words.
const primaryActionStyles = `${pillShape} gap-2 bg-accent font-extrabold text-primary hover:bg-accent-hover`;
// "Become a Vendor": a white outline.
const secondaryActionStyles = `${pillShape} border border-surface/80 font-bold text-surface hover:bg-surface/10`;

// The round white arrow buttons.
const arrowButtonStyles =
  "grid size-9 place-items-center rounded-full bg-surface text-primary shadow-sm " +
  "hover:bg-primary-soft focus-visible:outline-accent";

export function MarketplaceHeroBanner() {
  const [active, setActive] = useState(0);
  const slide = slides[active] ?? slides[0];

  let fadeStyles = otherSlidesFade;
  if (active === 0) {
    fadeStyles = firstSlideFade;
  }

  function moveSlide(direction: number) {
    setActive((index) => (index + direction + slides.length) % slides.length);
  }

  return (
    <section id="marketplace-hero" aria-labelledby="marketplace-hero-heading" className="relative isolate overflow-hidden rounded-2xl bg-[#074330] text-surface shadow-sm">
      <div className="relative aspect-[16/8] sm:aspect-[16/6] md:absolute md:inset-0">
        <Image
          src={slide.src}
          alt={slide.alt}
          fill
          preload={active === 0}
          sizes="(min-width: 1280px) 1216px, 95vw"
          className="object-cover object-[76%_35%] md:object-[center_26%]"
        />
        <div
          aria-hidden="true"
          className={fadeStyles}
        />
      </div>

      <div className="relative z-10 px-5 pt-1 pb-6 sm:px-8 md:py-9 lg:px-11 lg:py-10">
        <div className="md:max-w-[59%]">
          <p className="mb-2.5 inline-flex rounded-full bg-[#15813e] px-3 py-1.5 text-xs font-extrabold text-surface">
            Ghana’s Marketplace
          </p>
          <h1 id="marketplace-hero-heading" className="font-heading text-[clamp(2rem,4.2vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.055em]">
            <span className="block">Discover. Shop.</span>
            <span className="block text-accent">Support Local.</span>
          </h1>
          <p className="mt-3 max-w-[34ch] text-sm leading-snug text-surface/95 sm:text-base lg:text-lg">
            Explore amazing products from Ghanaian businesses.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-6">
            <Link href={marketplacePageHref} className={primaryActionStyles}>
              Explore Marketplace <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href={startSellingPageHref} className={secondaryActionStyles}>
              Become a Vendor
            </Link>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2 md:absolute md:right-4 md:bottom-4 md:mt-0" aria-label="Banner slides" role="group">
          <button type="button" aria-label="Previous slide" onClick={() => moveSlide(-1)} className={arrowButtonStyles}>
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => moveSlide(1)} className={arrowButtonStyles}>
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
