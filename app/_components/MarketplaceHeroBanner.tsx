"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PageContainer } from "@/components/layout/PageContainer";

const slideIntervalMs = 4500;

const heroSlides = [
  {
    src: "/images/marketplace/hero-banner.jpg",
    alt: "Handwoven Ghanaian Bolga basket, raw shea butter, shea body lotion, and folded Ankara fabric",
  },
  {
    src: "/images/marketplace/hero-makola-market.jpg",
    alt: "Bustling Makola and Kejetia market stalls with colorful Ghanaian fabrics and baskets",
  },
  {
    src: "/images/marketplace/hero-black-star-square.jpg",
    alt: "Iconic Black Star Gate monument at Black Star Square in Accra, Ghana",
  },
  {
    src: "/images/marketplace/hero-sneaker-seller.jpg",
    alt: "Ghanaian sneaker vendor showing a fresh pair of sneakers to a customer",
  },
];

export function MarketplaceHeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  // True while the pointer is over the banner or keyboard focus is inside it,
  // so nobody has a slide change under them while reading or clicking.
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // No autoplay when paused, or when the device asks for reduced motion.
    // The dots still change slides by hand.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (paused || prefersReducedMotion) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, slideIntervalMs);

    return () => window.clearTimeout(timer);
  }, [activeIndex, paused]);

  return (
    <section
      aria-labelledby="marketplace-hero-heading"
      className="bg-surface pt-2 pb-6"
    >
      <PageContainer>
        <div
          className="relative overflow-hidden rounded-2xl bg-primary"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Right-aligned Auto-Sliding 4-Image Track */}
          <div className="relative h-54 w-full overflow-hidden sm:h-64 md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[62%]">
            <div
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              className="flex h-full w-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            >
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.src}
                  aria-hidden={index !== activeIndex}
                  className="relative h-full w-full shrink-0"
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1280px) 760px, (min-width: 768px) 62vw, 100vw"
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>

            {/* Smooth blend from deep forest green into the sliding photos */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:absolute md:inset-0 md:block md:bg-[linear-gradient(90deg,#113f36_0%,rgba(17,63,54,0.86)_18%,rgba(17,63,54,0)_46%)]"
            />

            {/* Slide Indicator Dots (no pause/play button) */}
            <div
              role="group"
              aria-label="Banner slides"
              className="absolute right-4 bottom-3.5 z-20 flex items-center gap-1.5 rounded-full bg-foreground/35 px-2.5 py-1.5 backdrop-blur-xs"
            >
              {heroSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`Show slide ${index + 1} of ${heroSlides.length}`}
                    onClick={() => setActiveIndex(index)}
                    className={
                      isActive
                        ? "h-2 w-5 rounded-full bg-accent transition-all duration-300 focus-visible:outline-accent"
                        : "size-2 rounded-full bg-surface/65 transition-all duration-300 hover:bg-surface focus-visible:outline-accent"
                    }
                  />
                );
              })}
            </div>
          </div>

          {/* Left Hero Copy */}
          <div className="relative z-10 bg-primary p-6 sm:p-8 md:max-w-[50%] md:bg-transparent lg:p-11">
            <h1
              id="marketplace-hero-heading"
              className="font-heading text-2xl font-extrabold leading-[1.14] tracking-[-0.02em] text-surface sm:text-3xl lg:text-[2.2rem]"
            >
              <span className="block">Discover Ghanaian shops</span>
              <span className="block">on Dwadie.</span>
            </h1>

            <p className="mt-3 max-w-md text-xs leading-relaxed text-primary-soft/90 sm:text-sm">
              Shop fashion, food, crafts, beauty and more from trusted local
              businesses across Ghana.
            </p>

            <div className="mt-5">
              <a
                href="#discover-businesses"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-5 text-xs font-bold text-primary transition-colors hover:bg-accent-hover focus-visible:outline-accent sm:text-sm"
              >
                Explore shops
              </a>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
