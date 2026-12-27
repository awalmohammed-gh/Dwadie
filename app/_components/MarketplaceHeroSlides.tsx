"use client";

// The top of the marketplace homepage (17.48): one wide banner with five
// slides that change by themselves. Each has a few words, a button and a
// photo.
//
//   it moves on    every 6 seconds, sideways, and starts again after the
//                  last. The arrows, the dots and a swipe start the 6 seconds
//                  again
//   it waits       while the mouse is on a slide's button, so it can't change
//                  under a click; while a finger or the keyboard is on it; and
//                  while the browser tab is hidden
//
// Phones show the slides as cards (17.49): the edges of the last and the next
// one peek in at the sides, the card follows a sideways finger by one card at
// most, and the dots are under it. A finger that scrolls the page, even at a
// slant, doesn't move the card. From 768px one slide fills the banner, with arrows on its edges.
//
// On a device that asks for less motion only the customer moves it. All the
// slides are in the same grid cell, so the banner keeps the height of the
// tallest one. Only the current slide can be used: the others are inert.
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

/** How far a finger moves before it is clear which way it is going. */
const decideDistance = 8;

type Slide = {
  /** What it is about, for the dots' names. */
  subject: string;
  title: string;
  /** The title's last words, gold on phones. */
  titleEnd: string;
  /** A real offer, e.g. "Up to 19% off": a large white label under the title.
      On phones it is the small green one above it, in place of the subject. */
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
      title: "Shop Ghana's local sellers",
      titleEnd: "in one place.",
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
      title: hasTechDeal ? "Tech deals worth" : "New tech for",
      titleEnd: hasTechDeal ? "switching on for." : "every day.",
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
      title: "Style from Ghanaian",
      titleEnd: "boutiques.",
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
      title: "Everyday beauty",
      titleEnd: "and skincare.",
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
      title: "Sell your products",
      titleEnd: "on Dwadie.",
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
// sideways is left to the banner. On phones the window reaches both edges of
// the screen (the negative margins undo PageContainer's padding), so the next
// slides show beside the card. overflow-clip, not hidden: a hidden overflow can
// still be scrolled by the browser, to reach something in a slide, and the
// banner would then stay shifted to one side.
const windowStyles =
  "grid touch-pan-y overflow-clip max-md:-mx-4 max-md:px-5 max-md:[--slide-gap:0.625rem] " +
  "max-md:sm:-mx-6 max-md:sm:px-8 md:rounded-xl md:[--slide-gap:0px] lg:rounded-2xl";

// Every slide is in the first grid cell, then moved to its place in the row:
// --slide-place is 0 for the current one, 1 for the next, -1 for the last.
const slideStyles =
  "relative isolate col-start-1 row-start-1 flex min-h-50 min-w-0 items-center overflow-clip text-surface " +
  "translate-x-[calc(var(--slide-place)*(100%+var(--slide-gap))+var(--slide-drag))] " +
  "max-md:rounded-2xl max-md:sm:min-h-64 md:min-h-80 lg:min-h-88";
const slideMoveStyles =
  "transition-[translate,visibility] duration-600 ease-[cubic-bezier(0.22,0.8,0.3,1)]";

// The photo is behind the words, on the right. Its left side fades into the
// panel.
const photoAreaStyles = "absolute inset-y-0 right-0 -z-10 w-[64%] md:w-[72%]";
const photoStyles = "object-cover mask-l-from-50% md:mask-l-from-70%";

// The words keep clear of the photo's subject, and from 768px of the arrow.
const wordsStyles =
  "max-w-[58%] py-5 pl-5 max-md:sm:max-w-[46%] sm:pl-8 md:max-w-[52%] md:py-10 md:pl-12 lg:max-w-[50%] lg:pl-14";
const titleStyles =
  "font-heading text-[1.3125rem] leading-[1.16] font-extrabold tracking-[-0.025em] text-balance " +
  "sm:text-[1.75rem] md:text-[2rem] md:leading-[1.12] lg:text-[2.75rem]";
const titleEndStyles = "max-md:block max-md:text-gold";
const actionStyles =
  "mt-3.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 text-[15px] font-bold " +
  "whitespace-nowrap text-foreground transition-colors hover:bg-gold-hover focus-visible:outline-gold " +
  "md:mt-5 md:min-h-12 md:gap-2.5 md:rounded-lg md:px-6";

// Phones only: the small green label above the title.
const phoneLabelStyles =
  "mb-2.5 inline-flex min-h-6.5 items-center rounded-full bg-[#0a8040] px-3 text-xs font-bold md:hidden";
// From 768px only: the offer's large label, and the line under the title.
const labelStyles =
  "mt-4 inline-flex min-h-11 items-center rounded-full bg-surface px-5 text-lg font-extrabold text-foreground " +
  "max-md:hidden lg:min-h-12 lg:px-6 lg:text-xl";
const textStyles =
  "mt-3 max-w-[36ch] text-[15px] leading-relaxed text-pretty text-surface/90 max-md:hidden " +
  "md:max-lg:max-w-[26ch] lg:text-base";

// The arrows, half over the banner's two edges. Phones have the swipe and the
// dots.
const arrowStyles =
  "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border " +
  "border-foreground/60 bg-surface text-foreground shadow-sm transition-colors hover:bg-primary-soft " +
  "hover:text-forest max-md:hidden lg:size-11";
const previousPosition = "-left-5";
const nextPosition = "-right-5";

// The dots: under the card on phones, on a see-through strip over the banner
// from 768px. Each can be pressed in a 24px square around it.
const dotsStyles =
  "flex items-center justify-center max-md:mt-2.5 md:absolute md:bottom-4 md:left-1/2 md:z-10 " +
  "md:-translate-x-1/2 md:rounded-full md:bg-surface/75 md:px-1";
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

/** A finger on the banner. */
type Swipe = {
  startX: number;
  startY: number;
  /** Where it was when it proved to go sideways. Undefined until then. */
  sidewaysFrom?: number;
};

type Position = {
  current: number;
  /** The slide that was current before. */
  previous: number;
};

/** Where a slide stands beside the current one: 0 is the current one, 1 the
    next, -1 the last. The row has no end, so five slides are -2 to 2. */
function placeBeside(index: number, current: number, slideCount: number): number {
  const slidesBefore = Math.floor(slideCount / 2);
  return ((index - current + slidesBefore + slideCount) % slideCount) - slidesBefore;
}

type MarketplaceHeroSlidesProps = {
  /** The biggest discount on electronics, in percent. Left out when nothing
      is reduced. */
  techDiscount?: number;
};

export function MarketplaceHeroSlides({ techDiscount }: MarketplaceHeroSlidesProps) {
  const slides = buildSlides(techDiscount);
  const slideCount = slides.length;

  const [{ current, previous }, setPosition] = useState<Position>({ current: 0, previous: 0 });
  const lessMotion = useSyncExternalStore(subscribeToLessMotion, readLessMotion, readServerLessMotion);
  const [isMouseOnButton, setIsMouseOnButton] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const swipe = useRef<Swipe>(undefined);
  /** How far a sideways finger has moved the card. Undefined without one. */
  const [dragged, setDragged] = useState<number>();
  const isDragged = dragged !== undefined;
  const isWaiting = isMouseOnButton || hasFocus || isDragged;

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
          previous: position.current,
        }));
      }
    }, secondsPerSlide * 1000);
    return () => window.clearInterval(timer);
  }, [current, lessMotion, isWaiting, slideCount]);

  // Next.js keeps this page, hidden, after the shopper opens a slide's link.
  // Forget the mouse, the keyboard and the finger then, so the slides move
  // again when the shopper comes back.
  useEffect(() => {
    return () => {
      setIsMouseOnButton(false);
      setHasFocus(false);
      setDragged(undefined);
    };
  }, []);

  function show(index: number) {
    setPosition({ current: index, previous: current });
    setIsMouseOnButton(false);
  }

  function showNext() {
    show((current + 1) % slideCount);
  }

  function showPrevious() {
    show((current - 1 + slideCount) % slideCount);
  }

  function startSwipe(event: PointerEvent) {
    if (event.pointerType !== "mouse") {
      swipe.current = { startX: event.clientX, startY: event.clientY };
    }
  }

  function moveSwipe(event: PointerEvent) {
    const finger = swipe.current;
    if (finger === undefined) {
      return;
    }

    if (finger.sidewaysFrom === undefined) {
      const sideways = Math.abs(event.clientX - finger.startX);
      const upOrDown = Math.abs(event.clientY - finger.startY);
      if (Math.max(sideways, upOrDown) < decideDistance) {
        return;
      }
      if (upOrDown >= sideways) {
        // The shopper is scrolling the page: leave this finger alone.
        swipe.current = undefined;
        return;
      }
      finger.sidewaysFrom = event.clientX;
    }

    const cardWidth = event.currentTarget.clientWidth;
    const distance = event.clientX - finger.sidewaysFrom;
    setDragged(Math.max(-cardWidth, Math.min(cardWidth, distance)));
  }

  function cancelSwipe() {
    swipe.current = undefined;
    setDragged(undefined);
  }

  function endSwipe(event: PointerEvent) {
    const finger = swipe.current;
    cancelSwipe();
    if (finger?.sidewaysFrom === undefined) {
      return;
    }
    const distance = event.clientX - finger.startX;
    if (distance <= -swipeDistance) {
      showNext();
    }
    if (distance >= swipeDistance) {
      showPrevious();
    }
  }

  /** A slide that goes round from one end of the row to the other jumps there,
      so it never crosses the banner. Under a finger nothing glides. */
  function glides(index: number): boolean {
    const oldPlace = placeBeside(index, previous, slideCount);
    const moved = placeBeside(current, previous, slideCount);
    return !isDragged && oldPlace - moved === placeBeside(index, current, slideCount);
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
        onPointerMove={moveSwipe}
        onPointerUp={endSwipe}
        onPointerCancel={cancelSwipe}
        className={windowStyles}
        style={{ "--slide-drag": `${dragged ?? 0}px` } as CSSProperties}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.subject}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slideCount}`}
            inert={index !== current}
            style={{ "--slide-place": placeBeside(index, current, slideCount) } as CSSProperties}
            className={[
              slideStyles,
              slide.panel,
              glides(index) ? slideMoveStyles : "",
              Math.abs(placeBeside(index, current, slideCount)) > 1 ? "invisible" : "",
            ].join(" ")}
          >
            <div className={wordsStyles}>
              <p className={phoneLabelStyles}>{slide.label ?? slide.subject}</p>
              <h2 className={titleStyles}>
                {slide.title} <span className={titleEndStyles}>{slide.titleEnd}</span>
              </h2>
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
                sizes="(min-width: 1280px) 880px, (min-width: 768px) 75vw, 110vw"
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
            onClick={() => show(index)}
            className={dotButtonStyles}
          >
            <span className={`${dotStyles} ${index === current ? "w-6 bg-foreground" : "w-2"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
