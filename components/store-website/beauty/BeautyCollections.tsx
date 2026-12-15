import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreCategoryLink } from "@/lib/types";

// Template 4 (Beauty) Phase 3: Beauty collections.
//
// Warm, consistently styled rounded photographic collection tiles
// (Skincare, Haircare, Body Care, Makeup, Fragrances, etc.) displaying
// ONLY active populated collections belonging to the current vendor.
//
// Server Component: no client state.

type BeautyCollectionsProps = {
  categories: StoreCategoryLink[];
  shopHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "pt-14 pb-10 lg:pt-20 lg:pb-14";

const baseGridStyles = "grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6";

const columnsByCount: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const tileStyles =
  "group relative isolate flex aspect-[4/3.3] items-end overflow-hidden " +
  "rounded-2xl bg-store-band";

const photoStyles =
  "-z-20 object-cover transition-transform duration-500 group-hover:scale-105";

const fadeStyles =
  "absolute inset-0 -z-10 bg-linear-to-t from-[#291820]/85 via-[#291820]/40 " +
  "via-32% to-transparent to-72%";

const labelStyles =
  "flex w-full items-center gap-2 p-5 font-heading text-xl font-semibold " +
  "text-surface lg:text-[22px]";

const maxShown = 6;

export function BeautyCollections({
  categories,
}: BeautyCollectionsProps) {
  if (categories.length === 0) {
    return null;
  }

  const shown = categories.slice(0, maxShown);
  const columnClasses =
    shown.length >= 4
      ? columnsByCount[4]
      : (columnsByCount[shown.length] ?? "sm:grid-cols-2 lg:grid-cols-3");

  return (
    <section
      aria-label="Beauty collections"
      className={sectionStyles}
    >
      <StoreContainer>
        <ul role="list" className={`${baseGridStyles} ${columnClasses}`}>
          {shown.map((category) => (
            <li key={category.slug}>
              <Link
                href={category.href}
                className={
                  shown.length === 1
                    ? `${tileStyles} sm:aspect-[21/8]`
                    : tileStyles
                }
              >
                {category.imageSrc !== undefined && (
                  <Image
                    src={category.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw"
                    className={photoStyles}
                  />
                )}
                <div aria-hidden="true" className={fadeStyles} />
                <span className={labelStyles}>
                  <span>{category.name}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4.5 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
