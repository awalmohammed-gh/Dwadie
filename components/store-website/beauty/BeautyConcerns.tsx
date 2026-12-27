import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautySectionHeader } from "@/components/store-website/beauty/BeautySectionHeader";
import {
  beautyArrowStyles,
  beautyContentSpacing,
} from "@/components/store-website/beauty/beautyStyles";
import type { StoreProductCard } from "@/lib/types";

// "Shop by concern" on a Beauty homepage (17.35): what a shopper wants help
// with, e.g. "Dry skin", each leading to the products the vendor chose for
// it. Quieter than the category tiles: words on blush, the first product's
// photo on the right.
//
// Server Component: no client state.

export type BeautyConcern = {
  id: string;
  title: string;
  href: string;
  cards: StoreProductCard[];
};

const mostConcerns = 4;

// ── Styles ───────────────────────────────────────────────────

// Columns from 1024px, by how many there are.
const columnsByCount: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const tileStyles =
  "group flex h-full min-h-28 overflow-hidden rounded-xl bg-store-band transition-colors " +
  "duration-150 hover:bg-store-primary-soft lg:min-h-36";
const wordsStyles = "flex min-w-0 flex-1 flex-col justify-between gap-3 p-4 lg:p-5";
const nameStyles =
  "font-heading text-lg leading-[1.2] font-semibold text-store-primary lg:text-xl lg:leading-[1.2]";
const countStyles = "flex items-center gap-1.5 text-sm leading-5 text-muted-foreground";
const photoFrameStyles = "relative w-[38%] shrink-0 bg-store-primary-soft";

type BeautyConcernsProps = {
  /** The section's heading (beautyWords). */
  heading: string;
  concerns: BeautyConcern[];
};

export function BeautyConcerns({ heading, concerns }: BeautyConcernsProps) {
  const shown = concerns.filter(({ cards }) => cards.length > 0).slice(0, mostConcerns);
  if (shown.length < 2) {
    return null;
  }

  return (
    <section aria-labelledby="beauty-concerns-heading">
      <StoreContainer>
        <BeautySectionHeader id="beauty-concerns-heading" heading={heading} />
        <ul
          role="list"
          className={`grid gap-3 lg:gap-5 ${columnsByCount[shown.length]} ${beautyContentSpacing}`}
        >
          {shown.map(({ id, title, href, cards }) => (
            <li key={id}>
              <Link href={href} className={tileStyles}>
                <span className={wordsStyles}>
                  <span className={nameStyles}>{title}</span>
                  <span className={countStyles}>
                    {cards.length} {cards.length === 1 ? "product" : "products"}
                    <ArrowRight
                      aria-hidden="true"
                      className={`${beautyArrowStyles} text-store-primary`}
                    />
                  </span>
                </span>
                {cards[0]?.imageSrc !== undefined && (
                  <span className={photoFrameStyles}>
                    <Image src={cards[0].imageSrc} alt="" fill sizes="160px" className="object-cover" />
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
