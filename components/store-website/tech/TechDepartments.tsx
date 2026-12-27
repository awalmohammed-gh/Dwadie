import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechProductLine } from "@/components/store-website/tech/TechProductLine";
import {
  techArrowStyles,
  techHeadingStyles,
  techSectionSpacing,
} from "@/components/store-website/tech/techStyles";
import type { StoreDepartment } from "@/lib/store-home";

// The store's departments on a Tech homepage (17.33): each a box with the
// category's photo, a few of its products with prices, and a link to all of
// them. A department with a single product shows its specifications too, so
// its box is as full as the others.
//
// Phones: one row to swipe, with the next box showing at the edge. Two across
// from 640px, one row or threes from 1024px.
//
// Server Component: no client state.

type TechDepartmentsProps = {
  departments: StoreDepartment[];
};

// ── Styles ───────────────────────────────────────────────────

// relative keeps the prices' hidden words ("was") inside the row, so they
// can't widen the page.
const rowStyles =
  "relative mt-4 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 " +
  "sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-7";

// Columns from 1024px, by how many there are. Five or six stand in threes.
const columnsByCount: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-3",
  6: "lg:grid-cols-3",
};
const mostDepartments = 6;

const boxStyles =
  "flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-border " +
  "bg-surface sm:w-auto";

// Cropped towards the right side, where the product stands in most wide
// photos.
const photoLinkStyles = "group relative block aspect-[16/9] overflow-hidden bg-store-band";
const photoStyles =
  "object-cover object-[92%_center] transition-transform duration-300 " +
  "group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

const wordsStyles = "flex flex-1 flex-col p-4";
const nameStyles = "font-heading text-lg leading-6 font-bold tracking-[-0.01em] text-foreground";
const productsStyles = "mt-3 flex flex-col gap-3";
const allLinkStyles =
  "group mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-2 text-sm " +
  "font-semibold text-store-action transition-colors duration-150 hover:text-store-action-hover";

export function TechDepartments({ departments }: TechDepartmentsProps) {
  // One department alone would only repeat the products below it.
  if (departments.length < 2) {
    return null;
  }

  const shown = departments.slice(0, mostDepartments);

  return (
    <section aria-labelledby="tech-departments-heading" className={techSectionSpacing}>
      <StoreContainer>
        <h2 id="tech-departments-heading" className={techHeadingStyles}>
          Shop by category
        </h2>

        <ul role="list" className={`${rowStyles} ${columnsByCount[shown.length]}`}>
          {shown.map(({ category, cards }) => (
            <li key={category.slug} className={boxStyles}>
              {/* Left out of the Tab order: the link at the bottom goes to
                  the same page. */}
              <Link
                href={category.href}
                tabIndex={-1}
                aria-hidden="true"
                className={photoLinkStyles}
              >
                {category.imageSrc !== undefined && (
                  <Image
                    src={category.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 78vw"
                    className={photoStyles}
                  />
                )}
              </Link>

              <div className={wordsStyles}>
                <h3 className={nameStyles}>{category.name}</h3>

                <ul role="list" className={productsStyles}>
                  {cards.map((card) => (
                    <li key={card.slug}>
                      <TechProductLine card={card} showSpecs={cards.length === 1} />
                    </li>
                  ))}
                </ul>

                <Link href={category.href} className={allLinkStyles}>
                  Shop all {category.name}
                  <ArrowRight aria-hidden="true" className={techArrowStyles} />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
