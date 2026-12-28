"use client";

// The top of the marketplace homepage (17.48): one wide banner whose slides
// change by themselves. They say what Dwadie is and what it does for vendors;
// products are for the rows under it (17.63). Each has a few words, a button
// and a photo.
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
import { ChevronLeft, ChevronRight } from "lucide-react";
import { marketplacePageHref, startSellingPageHref } from "@/lib/marketplace";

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
  text: string;
  action: string;
  href: string;
  photo: { src: string; alt: string };
  /** Which part of the photo stays in view. */
  photoPosition: string;
};

const slides: Slide[] = [
  {
    subject: "What Dwadie is",
    title: "Ghana's local shops,",
    titleEnd: "all in one place.",
    text: "Find a shop you like, order on WhatsApp and pay the seller directly.",
    action: "Shop now",
    href: marketplacePageHref,
    photo: {
      src: "/images/marketplace/ghana-marketplace-hero.webp",
      alt: "A smiling woman in a wax print top holding green shopping bags",
    },
    photoPosition: "object-[100%_30%]",
  },
  {
    subject: "Social media promotion",
    title: "We promote your products",
    titleEnd: "on social media.",
    text: "Every vendor on Dwadie gets this. You sell, and we help more people find you.",
    action: "Start selling",
    href: startSellingPageHref,
    photo: {
      src: "/images/templates/boutique/everyday-campaign.webp",
      alt: "Two friends in sunglasses posing on steps in the sun",
    },
    photoPosition: "object-[30%_50%]",
  },
  {
    subject: "Your own website",
    title: "Your own online store,",
    titleEnd: "ready to share.",
    text: "Pick a design for what you sell, add your products and send customers the link.",
    action: "See what you get",
    href: `${startSellingPageHref}#features`,
    photo: {
      src: "/images/templates/boutique/story-atelier.jpg",
      alt: "A smiling dressmaker at the sewing machine in her workshop",
    },
    photoPosition: "object-[60%_35%]",
  },
  {
    subject: "Orders on WhatsApp",
    title: "Orders come straight",
    titleEnd: "to your WhatsApp.",
    text: "You agree delivery and payment with the customer yourself.",
    action: "How it works",
    href: `${startSellingPageHref}#how-it-works`,
    photo: {
      src: "/images/marketplace/hero-sneaker-seller.jpg",
      alt: "A shoe seller showing a pair of sneakers to a customer",
    },
    photoPosition: "object-[70%_35%]",
  },
];

const slideCount = slides.length;

// ── Styles ───────────────────────────────────────────────────

// touch-pan-y: the page still scrolls up and down under a finger, and moving
// sideways is left to the banner. On phones the window reaches both edges of
// the screen (the negative margins undo PageContainer's padding), so the next
// slides show beside the card. overflow-clip, not hidden: a hidden overflow can
// still be scrolled by the browser, to reach something in a slide, and the
// banner would then stay shifted to one side.
const windowStyles =
  "grid touch-pan-y overflow-clip max-md:-mx-4 max-md:px-5 max-md:[--slide-gap:0.625rem] " +
  "max-md:sm:-mx-6 max-md:sm:px-8 md:rounded-lg md:[--slide-gap:0px]";

// Every slide is in the first grid cell, then moved to its place in the row:
// --slide-place is 0 for the current one, 1 for the next, -1 for the last.
const slideStyles =
  "relative isolate col-start-1 row-start-1 flex min-h-50 min-w-0 items-center overflow-clip bg-[#01442b] text-surface " +
  "translate-x-[calc(var(--slide-place)*(100%+var(--slide-gap))+var(--slide-drag))] " +
  "max-md:rounded-lg max-md:sm:min-h-64 md:min-h-80 lg:min-h-88";
const slideMoveStyles =
  "transition-[translate,visibility] duration-600 ease-[cubic-bezier(0.22,0.8,0.3,1)]";

// The photo is on the right. Its left side fades into the green, so the words
// never stand on a bright part of it.
const photoAreaStyles = "absolute inset-y-0 right-0 -z-10 w-[64%] md:w-[66%]";
const photoStyles = "object-cover mask-l-from-50% md:mask-l-from-55% md:mask-l-to-90%";

// The words keep clear of the photo's subject, and from 768px of the arrow.
const wordsStyles =
  "max-w-[58%] py-5 pl-5 max-md:sm:max-w-[46%] sm:pl-8 md:max-w-[50%] md:pt-8 md:pb-14 md:pl-12 lg:max-w-[48%] lg:pl-14";
const titleStyles =
  "font-heading text-[1.3125rem] leading-[1.16] font-extrabold tracking-[-0.025em] text-balance " +
  "sm:text-[1.75rem] md:text-[2rem] md:leading-[1.12] lg:text-[2.75rem]";
const titleEndStyles = "max-md:block max-md:text-gold";
const actionStyles =
  "mt-3.5 inline-flex min-h-11 items-center rounded-md bg-gold px-5 text-[15px] font-bold " +
  "whitespace-nowrap text-foreground transition-colors hover:bg-gold-hover focus-visible:outline-gold " +
  "md:mt-5 md:min-h-12 md:px-7";

// The line under the title, from 768px.
const textStyles =
  "mt-3 max-w-[36ch] text-[15px] leading-relaxed text-pretty text-surface/90 max-md:hidden " +
  "md:max-lg:max-w-[26ch] lg:text-base";

// The arrows, half over the banner's two edges. Phones have the swipe and the
// dots.
const arrowStyles =
  "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border " +
  "border-input bg-surface text-foreground transition-colors hover:border-forest " +
  "hover:text-forest max-md:hidden lg:size-11";
const previousPosition = "-left-5";
const nextPosition = "-right-5";

// The dots: under the card on phones. From 768px they are white, in line with
// the words, where every slide is dark. Each can be pressed in a 24px square
// around it.
const dotsStyles =
  "flex items-center justify-center max-md:mt-2.5 " +
  "md:absolute md:bottom-4 md:left-12 md:z-10 lg:left-14";
const dotButtonStyles = "grid h-6 min-w-6 place-items-center rounded-full";
const dotStyles =
  "block h-2 rounded-full border-2 border-foreground transition-[width] duration-300 md:border-surface";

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
    next, -1 the last. The row has no end, so four slides are -2 to 1. */
function placeBeside(index: number, current: number, slideCount: number): number {
  const slidesBefore = Math.floor(slideCount / 2);
  return ((index - current + slidesBefore + slideCount) % slideCount) - slidesBefore;
}

export function MarketplaceHeroSlides() {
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
  }, [current, lessMotion, isWaiting]);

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
              glides(index) ? slideMoveStyles : "",
              Math.abs(placeBeside(index, current, slideCount)) > 1 ? "invisible" : "",
            ].join(" ")}
          >
            <div className={wordsStyles}>
              <h2 className={titleStyles}>
                {slide.title} <span className={titleEndStyles}>{slide.titleEnd}</span>
              </h2>
              <p className={textStyles}>{slide.text}</p>
              <Link
                href={slide.href}
                onPointerEnter={(event) => setIsMouseOnButton(event.pointerType === "mouse")}
                onPointerLeave={() => setIsMouseOnButton(false)}
                className={actionStyles}
              >
                {slide.action}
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
            <span className={`${dotStyles} ${index === current ? "w-6 bg-foreground md:bg-surface" : "w-2"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
