"use client";

// The large panel at the top of the marketplace homepage: three slides that
// change by themselves on a timer (17.30, 17.31). Each has a few words, a
// button and a photo.
//
//   it moves on    every 7 seconds. The arrows start the 7 seconds again
//   it waits       while the mouse is on a slide's button, so it can't change
//                  under a click; while the keyboard is in it; and while the
//                  browser tab is hidden
//
// On a device that asks for less motion only the arrows move it. All the
// slides are in the same grid cell, so the panel keeps the height of the
// tallest one. Hidden slides are inert: no link in them can be reached.

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { marketplaceCategoryHref, marketplacePageHref } from "@/lib/marketplace";

const secondsPerSlide = 7;

type Slide = {
  id: string;
  title: ReactNode;
  text: string;
  action: string;
  href: string;
  photo: { src: string; alt: string };
  /** The slide's colours, and where its photo sits. */
  panel: string;
  photoArea: string;
  photoPosition: string;
  /** Fades the photo into the panel, so it has no hard edge. */
  fade?: string;
  button: string;
};

// ── Styles ───────────────────────────────────────────────────

// Lime on the dark slides, dark green on the sand one. A dark slide's
// keyboard outline is lime too, so it shows.
const limeButton = "bg-accent text-forest hover:bg-accent-hover focus-visible:outline-accent";
const greenButton = "bg-forest text-surface hover:bg-primary-hover";

const slides: Slide[] = [
  {
    id: "favourites",
    title: <>Discover your next <span className="text-accent">favourite.</span></>,
    text: "Shop fashion, electronics, beauty and more from independent sellers.",
    action: "Shop now",
    href: marketplacePageHref,
    photo: {
      src: "/images/marketplace/discovery.webp",
      alt: "Headphones, a laptop, a brown leather handbag, folded jeans and a smartwatch on a round stone table",
    },
    // The photo's own background colour, so its edges can't be seen.
    panel: "bg-[#022518] text-surface",
    photoArea: "md:inset-0 lg:max-xl:left-[20%]",
    photoPosition: "object-right",
    button: limeButton,
  },
  {
    id: "fashion",
    title: <>Style that gets <span className="text-accent">noticed.</span></>,
    text: "Dresses, tops, bags and sneakers from Ghanaian boutiques.",
    action: "Shop fashion",
    href: marketplaceCategoryHref("Fashion"),
    photo: {
      src: "/images/templates/boutique/campaign-banner.jpg",
      alt: "A woman in sunglasses, gold earrings and a burgundy satin top",
    },
    panel: "bg-[#3e1823] text-surface",
    photoArea: "md:inset-0",
    photoPosition: "object-[100%_14%]",
    button: limeButton,
  },
  {
    id: "made-in-ghana",
    title: "Made by Ghanaian hands.",
    text: "Baskets, beads and homeware from local makers.",
    action: "Shop arts & crafts",
    href: marketplaceCategoryHref("Arts & Crafts"),
    photo: {
      src: "/images/marketplace/hero-banner.jpg",
      alt: "A woven Bolga basket beside shea butter, shea nuts and folded wax print cloth",
    },
    panel: "bg-sand text-forest",
    photoArea: "md:inset-y-0 md:right-0 md:left-[36%]",
    photoPosition: "object-[50%_52%]",
    fade: "from-sand to-transparent md:from-2% md:to-32%",
    button: greenButton,
  },
];

// Every slide in the first grid cell. The one showing fades in on top.
const slideStyles =
  "relative isolate col-start-1 row-start-1 flex flex-col transition-opacity duration-700 " +
  "md:flex-row md:items-center";
const shownStyles = "z-10 opacity-100";
const hiddenStyles = "z-0 opacity-0";

// Phones: the photo sits under the words and fills what is left of the slide.
// From 768px it is behind them.
const photoAreaStyles =
  "relative min-h-52 flex-1 sm:min-h-64 md:absolute md:-z-10 md:min-h-0";

// From 768px the words keep to the photo's empty left side, and end above the
// controls.
const wordsStyles =
  "px-5 pt-6 pb-5 sm:px-7 md:max-w-[42%] md:pr-0 md:py-9 xl:max-w-[46%] xl:py-11 xl:pl-12";
const titleStyles =
  "font-heading text-[2.25rem] leading-[1.04] font-extrabold tracking-[-0.03em] [word-spacing:0.06em] " +
  "md:text-[2rem] xl:text-[3.25rem]";
const textStyles =
  "mt-3 max-w-[34ch] text-base leading-snug opacity-90 " +
  "md:max-w-[24ch] xl:max-w-[29ch] xl:text-lg xl:leading-snug";
const actionStyles =
  "mt-5 inline-flex min-h-12 items-center gap-3.5 rounded-full px-6 text-base font-extrabold";

// The controls: a dark pill in the bottom right corner, over every slide.
const controlsStyles =
  "absolute right-3 bottom-3 z-20 flex items-center rounded-full bg-[#022518]/85 px-1 text-surface lg:right-4 lg:bottom-4";
const controlStyles =
  "grid size-11 place-items-center rounded-full hover:text-accent focus-visible:outline-accent";
const counterStyles = "min-w-9 text-center text-[13px] font-bold tabular-nums";

// ── Less motion ──────────────────────────────────────────────

const lessMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToLessMotion(onChange: () => void) {
  const query = window.matchMedia(lessMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function readLessMotion() {
  return window.matchMedia(lessMotionQuery).matches;
}

function readServerLessMotion() {
  return false;
}

export function MarketplaceHeroSlides() {
  const [current, setCurrent] = useState(0);
  const lessMotion = useSyncExternalStore(subscribeToLessMotion, readLessMotion, readServerLessMotion);
  const [isMouseOnButton, setIsMouseOnButton] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isWaiting = isMouseOnButton || hasFocus;

  // The timer. "current" is in the list below so that every change of slide,
  // the arrows' too, starts the 7 seconds again.
  useEffect(() => {
    if (lessMotion || isWaiting) {
      return;
    }
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setCurrent((index) => (index + 1) % slides.length);
      }
    }, secondsPerSlide * 1000);
    return () => window.clearInterval(timer);
  }, [current, lessMotion, isWaiting]);

  // Next.js keeps this page, hidden, after the shopper opens a slide's link.
  // Forget the mouse and keyboard then, so the slides move again when the
  // shopper comes back.
  useEffect(() => {
    return () => {
      setIsMouseOnButton(false);
      setHasFocus(false);
    };
  }, []);

  function show(index: number) {
    setCurrent((index + slides.length) % slides.length);
    setIsMouseOnButton(false);
  }

  return (
    <div
      id="marketplace-hero"
      role="group"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onFocus={(event) => setHasFocus(event.target.matches(":focus-visible"))}
      onBlur={() => setHasFocus(false)}
      className="relative overflow-hidden rounded-2xl"
    >
      {/* Read out when the keyboard changes the slide, not when it moves on
          by itself. */}
      <div aria-live={hasFocus ? "polite" : "off"} className="grid h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            inert={index !== current}
            className={`${slideStyles} ${slide.panel} ${index === current ? shownStyles : hiddenStyles}`}
          >
            <div className={wordsStyles}>
              <h2 className={titleStyles}>{slide.title}</h2>
              <p className={textStyles}>{slide.text}</p>
              <Link
                href={slide.href}
                onPointerEnter={(event) => setIsMouseOnButton(event.pointerType === "mouse")}
                onPointerLeave={() => setIsMouseOnButton(false)}
                className={`${actionStyles} ${slide.button}`}
              >
                {slide.action} <ArrowRight aria-hidden="true" className="size-5" />
              </Link>
            </div>
            <div className={`${photoAreaStyles} ${slide.photoArea}`}>
              <Image
                src={slide.photo.src}
                alt={slide.photo.alt}
                fill
                preload={index === 0}
                sizes="(min-width: 1280px) 920px, (min-width: 1024px) 85vw, (min-width: 768px) 115vw, 170vw"
                className={`object-cover ${slide.photoPosition}`}
              />
              {slide.fade !== undefined && (
                <span aria-hidden="true" className={`absolute inset-0 hidden bg-linear-to-r md:block ${slide.fade}`} />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={controlsStyles}>
        <button type="button" onClick={() => show(current - 1)} aria-label="Previous slide" className={controlStyles}>
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <span aria-hidden="true" className={counterStyles}>{current + 1} / {slides.length}</span>
        <button type="button" onClick={() => show(current + 1)} aria-label="Next slide" className={controlStyles}>
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
