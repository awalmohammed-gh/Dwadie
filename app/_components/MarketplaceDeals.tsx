"use client";

// "Today's Deals | Flash Sales" (17.42): a clock to midnight, then a card for
// each category with four of its products and its biggest discount.
//
// At midnight each card moves on to the next four products of its category,
// which is what the clock counts down to.
//
// Phones and tablets: one row to swipe, with the next card showing at the
// edge. From 1024px: all five.

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { marketplaceCategoryHref, marketplaceDealsHref } from "@/lib/marketplace";
import type { HomeCategoryBox, HomeProduct } from "@/lib/types";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";
import { useDay, useSecondsToMidnight } from "./useMidnight";

const productsPerCard = 4;

// ── Styles ───────────────────────────────────────────────────

const clockBoxStyles =
  "inline-block min-w-10 rounded-md border border-border bg-surface px-1.5 py-1 text-center " +
  "text-sm font-extrabold sm:min-w-12 sm:text-base tabular-nums text-foreground";

// The row runs to the edges of the screen (the page's own side space), so
// cards slide away under the edge and not before it.
const rowStyles =
  "-mx-4 mt-5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] " +
  "sm:-mx-6 sm:scroll-px-6 sm:px-6 " +
  "lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0";

const cardStyles =
  "group relative flex w-[68%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-border " +
  "bg-surface hover:shadow-md sm:w-[36%] lg:w-auto";

// Four photos, two by two, on a pale panel.
const collageStyles = "relative grid grid-cols-2 gap-2 p-2.5";
const photoStyles = "relative aspect-square overflow-hidden rounded-md";

const badgeStyles =
  "absolute top-3.5 left-3.5 z-10 rounded-md bg-sale px-2 py-1 text-xs leading-none font-bold text-surface";

/** The four products a card shows on this day. */
function picksForDay(products: HomeProduct[], day: number): HomeProduct[] {
  const fours = Math.floor(products.length / productsPerCard);
  const start = (day % fours) * productsPerCard;
  return products.slice(start, start + productsPerCard);
}

/** Two figures, e.g. "07". */
function twoFigures(value: number): string {
  return String(value).padStart(2, "0");
}

/** "New picks in 02h : 45m : 12s", counting down to midnight. */
function MidnightClock() {
  const seconds = useSecondsToMidnight();
  let parts = ["--h", "--m", "--s"];
  if (seconds !== undefined) {
    parts = [
      `${twoFigures(Math.floor(seconds / 3600))}h`,
      `${twoFigures(Math.floor(seconds / 60) % 60)}m`,
      `${twoFigures(seconds % 60)}s`,
    ];
  }

  return (
    <div className="mt-3 flex items-center gap-2 text-[13px] whitespace-nowrap text-muted-foreground sm:text-sm">
      <span>
        New picks in<span className="sr-only"> a few hours, at midnight</span>
      </span>
      {/* Not read out: it changes every second. */}
      <span aria-hidden="true" className="flex items-center gap-1.5">
        <span className={clockBoxStyles}>{parts[0]}</span>:
        <span className={clockBoxStyles}>{parts[1]}</span>:
        <span className={clockBoxStyles}>{parts[2]}</span>
      </span>
    </div>
  );
}

export function MarketplaceDeals({ boxes }: { boxes: HomeCategoryBox[] }) {
  const day = useDay();

  return (
    <>
      <MarketplaceSectionHeader
        id="deals-heading"
        icon={<Zap aria-hidden="true" className="size-6 fill-gold text-gold" />}
        title={<>Today&apos;s Deals <span className="max-sm:sr-only">| Flash Sales</span></>}
        below={<MidnightClock />}
        actionLabel="See all"
        actionSubject="deals"
        actionHref={marketplaceDealsHref}
      />
      <ul className={rowStyles}>
        {boxes.map(({ category, title, description, biggestDiscount, products }) => (
          <li key={category} className={cardStyles}>
            <div className={`${collageStyles} ${category === "Electronics" ? "bg-[#eef3fa]" : "bg-cream"}`}>
              {biggestDiscount !== undefined && <span className={badgeStyles}>Up to {biggestDiscount}% off</span>}
              {picksForDay(products, day).map((product) => (
                <div key={product.id} className={photoStyles}>
                  <Image
                    src={product.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 110px, (min-width: 640px) 18vw, 34vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-heading text-base leading-tight font-extrabold text-foreground">
                {/* The link covers the whole card (after:). */}
                <Link href={marketplaceCategoryHref(category)} className="after:absolute after:inset-0">{title}</Link>
              </h3>
              <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground">{description}</p>
              <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-bold text-forest group-hover:underline">
                Shop now <ArrowRight className="size-3.5" />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
