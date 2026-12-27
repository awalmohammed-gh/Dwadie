"use client";

// The top of the marketplace homepage (17.48): one wide banner with five
// slides that change by themselves. Each has a few words, a button and a
// photo.
//
//   it moves on    every 6 seconds, sideways, and starts again after the
//                  last. The arrows, the dots and a swipe start the 6 seconds
//                  again
//   it waits       while the mouse is on a slide's button, so it can't change
//                  under a click; while the keyboard is in it; and while the
//                  browser tab is hidden
//
// On a device that asks for less motion only the customer moves it. All the
// slides are in the same grid cell, so the banner keeps the height of the
// tallest one. Hidden slides are inert: no link in them can be reached.
//
// The slides are samples. The backend can replace their words and photos.

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  marketplaceCategoryHref,
  marketplaceDealsHref,
  marketplacePageHref,
  startSellingPageHref,
} from "@/lib/marketplace";

const secondsPerSlide = 6;

/** How far a finger has to move sideways to change the slide, in pixels. */
const swipeDistance = 40;

type Slide = {
  /** What it is about, for the dots' names. */
  subject: string;
  title: string;
  /** A large white label under the title, e.g. "Up to 19% off". */
  label?: string;
  text: string;
  action: string;
  href: string;
  photo: { src: string; alt: string };
  /** The colour behind the words: the photo's own left edge, so the two
      join without a line. */
  panel: string;
  /** Which part of the photo stays in view. */
  photoPosition: string;
};

/** Tech is a deal only while something electronic is reduced. The number is
    the biggest real discount, in percent. */
function buildSlides(techDiscount: number | undefined): Slide[] {
  const hasTechDeal = techDiscount !== undefined;

  return [
    {
      subject: "Local sellers",
      title: "Shop Ghana's local sellers in one place.",
      text: "Order on WhatsApp and agree delivery with the seller.",
      action: "Shop now",
      href: marketplacePageHref,
      photo: {
        src: "/images/marketplace/ghana-marketplace-hero.webp",
        alt: "A smiling woman in a wax print top holding green shopping bags",
      },
      panel: "bg-[#01442b]",
      photoPosition: "object-[100%_30%]",
    },
    {
      subject: "Tech",
      title: hasTechDeal ? "Tech deals worth switching on for." : "New tech for every day.",
      label: hasTechDeal ? `Up to ${techDiscount}% off` : undefined,
      text: hasTechDeal
        ? "Reduced prices on phones, audio and watches."
        : "Phones, laptops, audio and watches.",
      action: "Shop tech",
      href: hasTechDeal
        ? `${marketplaceDealsHref}&category=Electronics`
        : marketplaceCategoryHref("Electronics"),
      photo: {
        src: "/images/templates/tech/hero-banner.jpg",
        alt: "A phone, headphones and a laptop on a wooden desk",
      },
      panel: "bg-[#0c1a27]",
      photoPosition: "object-[100%_55%]",
    },
    {
      subject: "Fashion",
      title: "Style from Ghanaian boutiques.",
      text: "Dresses, tops, bags and sneakers from independent stores.",
      action: "Shop fashion",
      href: marketplaceCategoryHref("Fashion"),
      photo: {
        src: "/images/templates/boutique/hero-banner.jpg",
        alt: "A woman in a wax print dress seated beside a man in black",
      },
      panel: "bg-[#1c1212]",
      photoPosition: "object-[100%_12%]",
    },
    {
      subject: "Beauty",
      title: "Everyday beauty and skincare.",
      text: "Shea butter, oils and creams from local makers.",
      action: "Shop beauty",
      href: marketplaceCategoryHref("Beauty"),
      photo: {
        src: "/images/templates/beauty/hero-banner.jpg",
        alt: "A woman resting her chin on her hand beside bottles of skincare",
      },
      panel: "bg-[#3f1f2c]",
      photoPosition: "object-[100%_25%]",
    },
    {
      subject: "Selling on Dwadie",
      title: "Sell your products on Dwadie.",
      text: "Open your store and take orders on WhatsApp.",
      action: "Start selling",
      href: startSellingPageHref,
      photo: {
        src: "/images/marketplace/shop-local-seller.webp",
        alt: "A smiling shop owner in a green apron with his arms folded",
      },
      panel: "bg-[#0f2917]",
      photoPosition: "object-[100%_20%]",
    },
  ];
}

// ── Styles ───────────────────────────────────────────────────

// touch-pan-y: the page still scrolls up and down under a finger, and moving
// sideways is left to the banner.
const windowStyles = "grid touch-pan-y overflow-hidden rounded-xl lg:rounded-2xl";

// Every slide in the first grid cell. Phones: the photo under the words. From
// 768px it is behind them, on the right.
const slideStyles =
  "relative isolate col-start-1 row-start-1 flex min-w-0 flex-col text-surface " +
  "md:min-h-80 md:flex-row md:items-center lg:min-h-88";
const photoAreaStyles =
  "relative min-h-56 flex-1 sm:min-h-72 md:absolute md:inset-y-0 md:right-0 md:-z-10 md:min-h-0 md:w-[72%]";
// The photo's near edge fades into the panel: its top on phones, then its
// left side.
const photoStyles = "object-cover max-md:mask-t-from-80% md:mask-l-from-70%";

// From 768px the words keep clear of the arrow, and of the photo's subject.
const wordsStyles = "px-5 pt-7 sm:px-8 md:max-w-[52%] md:py-10 md:pr-0 md:pl-12 lg:max-w-[50%] lg:pl-14";
const titleStyles =
  "font-heading text-[1.75rem] leading-[1.12] font-extrabold tracking-[-0.025em] text-balance " +
  "sm:text-[2rem] lg:text-[2.75rem]";
const labelStyles =
  "mt-4 inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-lg font-extrabold text-foreground " +
  "lg:min-h-12 lg:px-6 lg:text-xl";
const textStyles =
  "mt-3 max-w-[36ch] text-[15px] leading-relaxed text-pretty text-surface/90 md:max-lg:max-w-[26ch] lg:text-base";
const actionStyles =
  "mt-5 inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-gold px-6 text-[15px] font-bold text-foreground " +
  "transition-colors hover:bg-gold-hover focus-visible:outline-gold";

// The arrows: over the photo's lower corners on phones, and half over the
// banner's two edges from 640px.
const arrowStyles =
  "absolute bottom-3 z-10 grid size-10 place-items-center rounded-full border border-foreground/60 bg-surface " +
  "text-foreground shadow-sm transition-colors hover:bg-primary-soft hover:text-forest " +
  "sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 lg:size-11";
const previousPosition = "left-3 sm:-left-5";
const nextPosition = "right-3 sm:-right-5";

// The dots, on a see-through strip. Each can be pressed in a 24px square
// around it.
const dotsStyles =
  "absolute bottom-4.5 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full bg-surface/75 px-1 sm:bottom-4";
const dotButtonStyles = "grid h-6 min-w-6 place-items-center rounded-full";
const dotStyles = "block h-2 rounded-full border-2 border-foreground transition-[width] duration-300";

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

// ── The banner ───────────────────────────────────────────────

type Position = {
  current: number;
  /** The slide on its way out. Undefined before the first move. */
  leaving?: number;
  /** 1: the new slide comes in from the right. -1: from the left. */
  direction: 1 | -1;
};

type MarketplaceHeroSlidesProps = {
  /** The biggest discount on electronics, in percent. Left out when nothing
      is reduced. */
  techDiscount?: number;
};

export function MarketplaceHeroSlides({ techDiscount }: MarketplaceHeroSlidesProps) {
  const slides = buildSlides(techDiscount);
  const slideCount = slides.length;

  const [{ current, leaving, direction }, setPosition] = useState<Position>({
    current: 0,
    direction: 1,
  });
  const lessMotion = useSyncExternalStore(subscribeToLessMotion, readLessMotion, readServerLessMotion);
  const [isMouseOnButton, setIsMouseOnButton] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isWaiting = isMouseOnButton || hasFocus;
  const swipeStart = useRef<number>(undefined);

  // The timer. "current" is in the list below so that every change of slide,
  // the customer's too, starts the 6 seconds again.
  useEffect(() => {
    if (lessMotion || isWaiting) {
      return;
    }
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setPosition((position) => ({
          current: (position.current + 1) % slideCount,
          leaving: position.current,
          direction: 1,
        }));
      }
    }, secondsPerSlide * 1000);
    return () => window.clearInterval(timer);
  }, [current, lessMotion, isWaiting, slideCount]);

  // Next.js keeps this page, hidden, after the shopper opens a slide's link.
  // Forget the mouse, the keyboard and the last move then, so the slides move
  // again, from where they were, when the shopper comes back.
  useEffect(() => {
    return () => {
      setIsMouseOnButton(false);
      setHasFocus(false);
      setPosition((position) => ({ ...position, leaving: undefined }));
    };
  }, []);

  function show(index: number, newDirection: 1 | -1) {
    if (index === current) {
      return;
    }
    setPosition({ current: index, leaving: current, direction: newDirection });
    setIsMouseOnButton(false);
  }

  function showNext() {
    show((current + 1) % slideCount, 1);
  }

  function showPrevious() {
    show((current - 1 + slideCount) % slideCount, -1);
  }

  function startSwipe(event: PointerEvent) {
    swipeStart.current = event.pointerType === "mouse" ? undefined : event.clientX;
  }

  function endSwipe(event: PointerEvent) {
    if (swipeStart.current === undefined) {
      return;
    }
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = undefined;
    if (distance <= -swipeDistance) {
      showNext();
    }
    if (distance >= swipeDistance) {
      showPrevious();
    }
  }

  /** The current slide comes in while the last one leaves. The others are
      not drawn. */
  function movementOf(index: number): string {
    if (index === current) {
      return leaving === undefined ? "" : "animate-slide-in";
    }
    return index === leaving ? "animate-slide-out" : "invisible";
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onFocus={(event) => setHasFocus(event.target.matches(":focus-visible"))}
      onBlur={() => setHasFocus(false)}
      className="relative"
    >
      {/* Read out when the keyboard changes the slide, not when it moves on
          by itself. */}
      <div
        aria-live={hasFocus ? "polite" : "off"}
        onPointerDown={startSwipe}
        onPointerUp={endSwipe}
        onPointerCancel={() => {
          swipeStart.current = undefined;
        }}
        className={windowStyles}
        style={{ "--slide-direction": direction } as CSSProperties}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.subject}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slideCount}`}
            inert={index !== current}
            className={`${slideStyles} ${slide.panel} ${movementOf(index)}`}
          >
            <div className={wordsStyles}>
              <h2 className={titleStyles}>{slide.title}</h2>
              {slide.label !== undefined && <p className={labelStyles}>{slide.label}</p>}
              <p className={textStyles}>{slide.text}</p>
              <Link
                href={slide.href}
                onPointerEnter={(event) => setIsMouseOnButton(event.pointerType === "mouse")}
                onPointerLeave={() => setIsMouseOnButton(false)}
                className={actionStyles}
              >
                {slide.action} <ArrowRight aria-hidden="true" className="size-4.5" />
              </Link>
            </div>
            <div className={photoAreaStyles}>
              <Image
                src={slide.photo.src}
                alt={slide.photo.alt}
                fill
                preload={index === 0}
                sizes="(min-width: 1280px) 880px, (min-width: 768px) 75vw, 170vw"
                className={`${photoStyles} ${slide.photoPosition}`}
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={showPrevious}
        className={`${arrowStyles} ${previousPosition}`}
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={showNext}
        className={`${arrowStyles} ${nextPosition}`}
      >
        <ChevronRight aria-hidden="true" className="size-5" />
      </button>

      <div className={dotsStyles}>
        {slides.map(({ subject }, index) => (
          <button
            key={subject}
            type="button"
            aria-label={`Slide ${index + 1}: ${subject}`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => show(index, index > current ? 1 : -1)}
            className={dotButtonStyles}
          >
            <span className={`${dotStyles} ${index === current ? "w-6 bg-foreground" : "w-2"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
