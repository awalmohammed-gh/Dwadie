import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreCategoryLink } from "@/lib/types";

// Template 2 (Boutique) Phase 3: Featured collections ("Shop by Collection").
//
// Large editorial photographic collection tiles instead of small generic
// category cards:
//   - Displays ONLY collections configured and populated by the vendor.
//   - Spacious vertical breathing room (`pt-16 pb-12 lg:pt-24 lg:pb-16`).
//   - Crisp minimal fashion corners (`rounded-sm`), generous 4 to 4.3
//     portrait-leaning editorial aspect ratio, subtle hover zoom, and a
//     smooth bottom dark gradient with Fraunces serif title + thin arrow.
//
// Server Component: no client state.

type BoutiqueCollectionsProps = {
  /** Active populated collections belonging to the current vendor. */
  categories: StoreCategoryLink[];
  shopHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "pt-16 pb-12 lg:pt-24 lg:pb-16";

const headerRowStyles =
  "flex flex-wrap items-end justify-between gap-4";

const headingStyles =
  "font-heading text-3xl leading-tight font-semibold tracking-[-0.01em] " +
  "text-foreground lg:text-[34px]";

const subheadingStyles = "mt-1.5 text-sm text-muted-foreground lg:text-[15px]";

const viewAllStyles =
  "group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover";

const baseGridStyles = "mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:gap-6";

const columnsByCount: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

const maxTiles = 6;

const tileStyles =
  "group relative isolate flex aspect-[4/3.6] items-end overflow-hidden " +
  "rounded-sm bg-store-band sm:aspect-[4/4.2]";

const imageStyles =
  "-z-20 object-cover transition-transform duration-500 group-hover:scale-105";

const gradientOverlayStyles =
  "absolute inset-0 -z-10 bg-linear-to-t from-[#171214]/88 via-[#171214]/45 " +
  "via-32% to-transparent to-72%";

const labelRowStyles =
  "flex w-full items-center gap-2 p-5 font-heading text-xl font-medium " +
  "text-surface lg:p-6 lg:text-[22px]";

export function BoutiqueCollections({
  categories,
  shopHref,
}: BoutiqueCollectionsProps) {
  if (categories.length === 0) {
    return null;
  }

  const shown = categories.slice(0, maxTiles);
  const columnClasses =
    shown.length >= 4
      ? columnsByCount[4]
      : (columnsByCount[shown.length] ?? "sm:grid-cols-2 lg:grid-cols-3");

  return (
    <section
      aria-labelledby="boutique-collections-heading"
      className={sectionStyles}
    >
      <StoreContainer>
        <div className={headerRowStyles}>
          <div>
            <h2 id="boutique-collections-heading" className={headingStyles}>
              Shop by Collection
            </h2>
            <p className={subheadingStyles}>
              Explore our curated collections.
            </p>
          </div>

          <Link href={shopHref} className={viewAllStyles}>
            <span>All collections</span>
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <ul role="list" className={`${baseGridStyles} ${columnClasses}`}>
          {shown.map((category) => (
            <li key={category.slug}>
              <Link
                href={category.href}
                className={
                  shown.length === 1
                    ? `${tileStyles} sm:aspect-[21/9]`
                    : tileStyles
                }
              >
                {category.imageSrc !== undefined && (
                  <Image
                    src={category.imageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 310px, (min-width: 640px) 50vw, 100vw"
                    className={imageStyles}
                  />
                )}
                <div aria-hidden="true" className={gradientOverlayStyles} />
                <span className={labelRowStyles}>
                  <span>{category.name}</span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.75}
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
