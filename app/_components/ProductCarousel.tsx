"use client";

// One row of cards that scrolls sideways, on the marketplace homepage
// (17.42). From 1024px an arrow shows at the edge while there are more cards. Phones and tablets swipe, with part of the next card showing. It
// only moves when the customer moves it: there is no timer.

import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ProductCarouselProps = {
  /** What the row holds, for the arrows' names, e.g. "best sellers". */
  subject: string;
  /** "product" (default): 6 across from 1024px, with arrows. "store": wider
      cards that slide on phones and tablets only. From 1024px it is a still
      row of 4 without arrows; the page hides the stores after the fourth. */
  cards?: "product" | "store";
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// Up to the edges of the screen below 1024px. py-1 and -my-1 leave room for
// the keyboard outline round a card, which scrolling would cut off. relative
// keeps the cards' hidden words inside the row, so they can't widen the page.
const rowStyles =
  "relative -mx-4 -my-1 grid snap-x grid-flow-col gap-3 overflow-x-auto scroll-px-4 px-4 py-1 " +
  "overscroll-x-contain [scrollbar-width:none] *:snap-start motion-safe:scroll-smooth " +
  "sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-1 lg:gap-5 lg:scroll-px-1 lg:px-1";

// How wide each card is. From 1024px: the row's width, less the 20px gaps
// between the cards, by the number of cards across.
const cardWidths = {
  product: "auto-cols-[46%] sm:auto-cols-[29%] lg:auto-cols-[calc((100%-6.25rem)/6)]",
  store: "auto-cols-[78%] sm:auto-cols-[43%] lg:auto-cols-[calc((100%-3.75rem)/4)]",
};

// At the middle of the photos, which are as tall as a card is wide.
const arrowStyles =
  "absolute top-18 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-input " +
  "bg-surface text-foreground hover:border-forest hover:text-forest lg:grid xl:top-24";

export function ProductCarousel({ subject, cards = "product", children }: ProductCarouselProps) {
  const row = useRef<HTMLUListElement>(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const hasArrows = cards === "product";

  function handleScroll() {
    const list = row.current;
    if (list === null) {
      return;
    }
    // 4px of room: browsers round the position differently.
    setIsAtStart(list.scrollLeft <= 4);
    setIsAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 4);
  }

  /** Moves by the cards that fit: 1 for the next ones, -1 for the ones before. */
  function move(direction: 1 | -1) {
    const list = row.current;
    list?.scrollBy({ left: direction * list.clientWidth * 0.95 });
  }

  return (
    <div className="relative mt-4 lg:mt-5">
      <ul ref={row} onScroll={handleScroll} className={`${rowStyles} ${cardWidths[cards]}`}>
        {children}
      </ul>
      {hasArrows && !isAtStart && (
        <button type="button" onClick={() => move(-1)} aria-label={`Previous ${subject}`} className={`${arrowStyles} -left-5`}>
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
      )}
      {hasArrows && !isAtEnd && (
        <button type="button" onClick={() => move(1)} aria-label={`More ${subject}`} className={`${arrowStyles} -right-5`}>
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      )}
    </div>
  );
}
