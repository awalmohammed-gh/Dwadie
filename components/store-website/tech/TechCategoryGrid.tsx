import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreCategoryLink } from "@/lib/types";

// Template 1 (Tech) Phase 3: Product categories ("Shop by Category").
//
// Displays a compact, structured horizontal card grid of ONLY the active,
// populated categories belonging to the current vendor:
//   - Bold Plus Jakarta Sans section heading ("Shop by Category") with an
//     optional "View all" link to the store's full shop catalogue.
//   - Structured rectangular horizontal tiles (up to 6 categories; 4 across
//     on desktop when the vendor has 4 or more categories) matching the
//     Tech mockup: alternating deep royal-navy, crisp light-grey (#F4F6F9),
//     navy-blue and charcoal-slate tech surfaces.
//   - Left column of each card: bold category label, short factual category
//     description (or product count when the vendor left no description),
//     and a circular arrow badge at the bottom-left.
//   - Right side of each card: realistic product photography positioned
//     cleanly beside the text under a directional left fade so labels stay
//     readable over any photo.
//
// Server Component: renders pure links and images with zero client state.

type TechCategoryGridProps = {
  /** Active, populated categories configured by the current vendor. */
  categories: StoreCategoryLink[];
  /** URL of the vendor's full shop page for the "View all" link. */
  shopHref: string;
};

// ── Card surface tones ───────────────────────────────────────
// Alternating tech tones mirroring the Tech template mockup while keeping
// at least 7 to 1 contrast between text and the left directional fade.

type CategoryCardTone = {
  cardSurface: string;
  overlayGradient: string;
  titleColour: string;
  subtitleColour: string;
  arrowBadgeStyles: string;
};

const cardTones: CategoryCardTone[] = [
  // Tone 0: Royal-to-deep-navy tech card (e.g. Phones)
  {
    cardSurface: "border-transparent bg-[#0B2342]",
    overlayGradient:
      "bg-linear-to-r from-[#0B2A52] from-32% via-[#0B2A52]/80 via-48% to-transparent to-72%",
    titleColour: "text-surface",
    subtitleColour: "text-surface/85",
    arrowBadgeStyles:
      "bg-surface text-store-primary group-hover:bg-store-action group-hover:text-surface",
  },
  // Tone 1: Crisp cool light-grey studio card (#F4F6F9, e.g. Accessories)
  {
    cardSurface: "border-border bg-store-band",
    overlayGradient:
      "bg-linear-to-r from-store-band from-32% via-store-band/82 via-48% to-transparent to-72%",
    titleColour: "text-store-primary",
    subtitleColour: "text-muted-foreground",
    arrowBadgeStyles:
      "bg-store-primary text-surface group-hover:bg-store-action",
  },
  // Tone 2: Deep electric-navy card (e.g. Computers)
  {
    cardSurface: "border-transparent bg-[#0C1D36]",
    overlayGradient:
      "bg-linear-to-r from-[#0C1F3B] from-32% via-[#0C1F3B]/80 via-48% to-transparent to-72%",
    titleColour: "text-surface",
    subtitleColour: "text-surface/85",
    arrowBadgeStyles:
      "bg-surface text-store-primary group-hover:bg-store-action group-hover:text-surface",
  },
  // Tone 3: Dark charcoal-navy studio card (e.g. Audio)
  {
    cardSurface: "border-transparent bg-[#121A26]",
    overlayGradient:
      "bg-linear-to-r from-[#121A26] from-32% via-[#121A26]/80 via-48% to-transparent to-72%",
    titleColour: "text-surface",
    subtitleColour: "text-surface/85",
    arrowBadgeStyles:
      "bg-surface text-store-primary group-hover:bg-store-action group-hover:text-surface",
  },
];

// ── Styles ───────────────────────────────────────────────────

// Generous vertical rhythm below the highlights strip and above products.
const sectionStyles = "pt-14 pb-10 lg:pt-20 lg:pb-14";

// Header row: bold title on the left, subtle electric-blue link on the right.
const headerRowStyles =
  "flex flex-wrap items-baseline justify-between gap-4";

const headingStyles =
  "font-heading text-2xl leading-tight font-extrabold tracking-tight " +
  "text-store-primary lg:text-[30px]";

const viewAllLinkStyles =
  "group inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover";

const viewAllArrowStyles =
  "size-4 transition-transform duration-150 group-hover:translate-x-0.5";

// Responsive grid columns adapted to how many categories the vendor has,
// so 1, 2, 3 or 4+ categories always fill the row cleanly.
const baseGridStyles = "mt-7 grid grid-cols-1 gap-4 lg:mt-8 lg:gap-5";

const columnsByCount: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

// Maximum categories displayed on the homepage grid.
const maxCategoriesShown = 6;

// Individual horizontal category card (~180px tall, rounded-2xl).
const cardBaseStyles =
  "group relative isolate flex min-h-[172px] flex-col justify-between " +
  "overflow-hidden rounded-2xl border p-5 transition-transform duration-200 " +
  "hover:-translate-y-0.5 lg:min-h-[184px] lg:p-6";

// Product photograph layer anchored cleanly to the right side of the card.
const photoStyles =
  "-z-20 object-cover object-right transition-transform duration-300 " +
  "group-hover:scale-105";

// Directional overlay keeping left text crisp over any photograph.
const overlayBaseStyles = "absolute inset-0 -z-10";

// Left text column capped to ~58% width so the right product image stays clear.
const textWrapStyles = "max-w-[60%]";

const categoryTitleStyles =
  "font-heading text-xl leading-6 font-extrabold tracking-tight lg:text-[21px]";

const categorySubtitleStyles =
  "mt-1.5 line-clamp-2 text-[13px] leading-4.5";

// Circular bottom-left arrow indicator matching the Tech mockup.
const arrowBadgeBaseStyles =
  "mt-4 inline-flex size-8 items-center justify-center rounded-full " +
  "transition-colors duration-150";

export function TechCategoryGrid({
  categories,
  shopHref,
}: TechCategoryGridProps) {
  // Never display empty or placeholder categories if the vendor has none.
  if (categories.length === 0) {
    return null;
  }

  const shown = categories.slice(0, maxCategoriesShown);
  const columnClasses =
    shown.length >= 4
      ? columnsByCount[4]
      : (columnsByCount[shown.length] ?? "sm:grid-cols-2 lg:grid-cols-3");

  return (
    <section
      aria-labelledby="tech-categories-heading"
      className={sectionStyles}
    >
      <StoreContainer>
        <div className={headerRowStyles}>
          <h2 id="tech-categories-heading" className={headingStyles}>
            Shop by Category
          </h2>
          <Link href={shopHref} className={viewAllLinkStyles}>
            <span>All categories</span>
            <ArrowRight aria-hidden="true" className={viewAllArrowStyles} />
          </Link>
        </div>

        <ul
          role="list"
          className={`${baseGridStyles} ${columnClasses}`}
        >
          {shown.map((category, index) => {
            const tone = cardTones[index % cardTones.length] ?? cardTones[0]!;
            const fallbackCountText =
              category.productCount === 1
                ? "1 product available"
                : `${category.productCount} products available`;
            const subtitle = category.description ?? fallbackCountText;

            return (
              <li key={category.slug}>
                <Link
                  href={category.href}
                  className={`${cardBaseStyles} ${tone.cardSurface}`}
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

                  <div
                    aria-hidden="true"
                    className={`${overlayBaseStyles} ${tone.overlayGradient}`}
                  />

                  <div className={textWrapStyles}>
                    <h3 className={`${categoryTitleStyles} ${tone.titleColour}`}>
                      {category.name}
                    </h3>
                    <p
                      className={`${categorySubtitleStyles} ${tone.subtitleColour}`}
                    >
                      {subtitle}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`${arrowBadgeBaseStyles} ${tone.arrowBadgeStyles}`}
                  >
                    <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </StoreContainer>
    </section>
  );
}
