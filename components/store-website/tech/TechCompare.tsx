"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { TechBuyButton } from "@/components/store-website/tech/TechBuyButton";
import { TechProductPhoto } from "@/components/store-website/tech/TechProductPhoto";
import { techWhiteButtonStyles } from "@/components/store-website/tech/techStyles";
import { Modal } from "@/components/ui/Modal";
import { comparedDetails, notStated } from "@/lib/store-details";
import type { StoreProductCard } from "@/lib/types";

// Comparing products on a Tech shop (17.58): a bar at the bottom of the screen
// with the products ticked so far, and a window with them side by side. Shaded
// lines are the details that differ. Phones show two products at a time and
// slide to the third.
//
// What is ticked is not kept: it is gone after a refresh.
//
// Client Component: it opens the window.

export const mostCompared = 3;
const fewestCompared = 2;

type TechCompareProps = {
  /** The products ticked, in the order they were ticked. */
  cards: StoreProductCard[];
  storeSlug: string;
  onRemove: (slug: string) => void;
  onClear: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const barStyles =
  "sticky bottom-3 z-20 mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 rounded-xl " +
  "bg-store-primary px-3.5 py-3 text-surface shadow-[0_8px_28px_rgb(15_31_58/0.28)] sm:px-5";
const chosenStyles = "flex gap-2.5 max-sm:mr-auto";
const smallPhotoStyles =
  "relative block size-12 overflow-hidden rounded-lg bg-store-band text-foreground";
// The cross is small, with room to tap around it.
const removeStyles =
  "absolute -top-2 -right-2 grid size-6 place-items-center rounded-full border-2 " +
  "border-store-primary bg-surface text-foreground before:absolute before:-inset-2.5 " +
  "focus-visible:outline-surface";
// On phones the button is beside the photos, with the hint and "Clear" below.
const hintStyles = "mr-auto text-sm leading-5 max-sm:order-1";
const clearStyles =
  "min-h-11 px-1 text-sm font-semibold underline underline-offset-4 hover:decoration-2 " +
  "focus-visible:outline-surface max-sm:order-1";

// The names of the details stay in place while the products slide.
const tableStyles =
  "w-full table-fixed border-separate border-spacing-0 text-left text-[15px] leading-5.5";
const slidingTable = "max-sm:min-w-107";
const slideHintStyles = "mb-3 text-sm leading-5 text-muted-foreground sm:hidden";
const cornerStyles = "sticky left-0 z-10 w-18 bg-surface sm:w-36";
const productStyles = "px-1.5 pb-4 align-top font-normal sm:px-4";
const comparedPhotoStyles =
  "relative block aspect-4/3 w-full overflow-hidden rounded-lg bg-store-band";
const comparedNameStyles =
  "mt-3 block font-heading font-bold wrap-break-word hover:text-store-action hover:underline " +
  "sm:text-base";
const removeWordStyles =
  "mt-1 min-h-11 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground";

const lineStyles = "border-t border-border";
const detailNameStyles =
  "sticky left-0 z-10 py-3 pr-1 pl-1.5 align-top text-xs leading-5.5 font-medium " +
  "wrap-break-word text-muted-foreground sm:pl-3 sm:text-sm";
const detailValueStyles = "px-1.5 py-3 align-top wrap-break-word sm:px-4";

export function TechCompare({ cards, storeSlug, onRemove, onClear }: TechCompareProps) {
  const [isOpen, setIsOpen] = useState(false);
  const canCompare = cards.length >= fewestCompared;
  const shadeFor = (isDifferent: boolean) => (isDifferent ? "bg-store-band" : "bg-surface");
  const priceShade = shadeFor(new Set(cards.map(({ price }) => price)).size > 1);

  let hint = `${cards.length} products chosen`;
  if (cards.length < fewestCompared) {
    hint = "Choose one more to compare";
  } else if (cards.length === mostCompared) {
    hint = `${mostCompared} products chosen, the most at once`;
  }

  return (
    <>
      {cards.length > 0 && (
        <section aria-label="Compare products" className={barStyles}>
          <ul role="list" className={chosenStyles}>
            {cards.map((card) => (
              <li key={card.slug} className="relative">
                <span className={smallPhotoStyles}>
                  <TechProductPhoto card={card} imageSizes="48px" isSmall />
                </span>
                <button
                  type="button"
                  aria-label={`Stop comparing ${card.name}`}
                  onClick={() => onRemove(card.slug)}
                  className={removeStyles}
                >
                  <X aria-hidden="true" strokeWidth={2.5} className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <p role="status" className={hintStyles}>
            {hint}
          </p>
          <button type="button" onClick={onClear} className={clearStyles}>
            Clear
          </button>
          {canCompare && (
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setIsOpen(true)}
              className={techWhiteButtonStyles}
            >
              Compare
            </button>
          )}
        </section>
      )}

      <Modal
        open={isOpen && canCompare}
        onClose={() => setIsOpen(false)}
        title="Compare products"
        description="Shaded lines are where the products differ."
        maxWidth="960"
      >
        {cards.length > fewestCompared && (
          <p className={slideHintStyles}>Slide sideways to see the third product.</p>
        )}
        <table
          className={cards.length > fewestCompared ? `${tableStyles} ${slidingTable}` : tableStyles}
        >
          <thead>
            <tr>
              <td className={cornerStyles} />
              {cards.map((card) => (
                <th key={card.slug} scope="col" className={productStyles}>
                  <span className={comparedPhotoStyles}>
                    <TechProductPhoto card={card} imageSizes="(min-width: 640px) 260px, 45vw" />
                  </span>
                  <Link href={card.href} className={comparedNameStyles}>
                    {card.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className={`${detailNameStyles} ${lineStyles} ${priceShade}`}>
                Price
              </th>
              {cards.map((card) => (
                <td key={card.slug} className={`${detailValueStyles} ${lineStyles} ${priceShade}`}>
                  <ProductPrice currentPrice={card.price} originalPrice={card.originalPrice} />
                </td>
              ))}
            </tr>
            {comparedDetails(cards).map(({ name, values, isDifferent }) => {
              const shade = shadeFor(isDifferent);
              return (
                <tr key={name}>
                  <th scope="row" className={`${detailNameStyles} ${lineStyles} ${shade}`}>
                    {name}
                    {isDifferent && <span className="sr-only"> (different)</span>}
                  </th>
                  {cards.map((card, place) => {
                    const value = values[place] ?? notStated;
                    const quiet = value === notStated ? "text-muted-foreground" : "";
                    return (
                      <td
                        key={card.slug}
                        className={`${detailValueStyles} ${lineStyles} ${shade} ${quiet}`}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
            <tr>
              <td className={`${cornerStyles} ${lineStyles}`} />
              {cards.map((card) => (
                <td key={card.slug} className={`${detailValueStyles} ${lineStyles}`}>
                  <TechBuyButton card={card} storeSlug={storeSlug} look="solid" />
                  <button
                    type="button"
                    aria-label={`Remove ${card.name}`}
                    onClick={() => {
                      // With one left there is nothing to compare.
                      if (cards.length === fewestCompared) {
                        setIsOpen(false);
                      }
                      onRemove(card.slug);
                    }}
                    className={removeWordStyles}
                  >
                    Remove
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </Modal>
    </>
  );
}
