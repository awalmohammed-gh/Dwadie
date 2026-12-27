import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreHeroContent } from "@/lib/types";

// The "Product showcase" opening (17.36): the vendor's words over a row of
// their own products, standing on one line like items on a shelf.
//
//   phones  the words, then two products side by side
//   wider   the heading on the left with the sentence and buttons on the
//           right, then up to four products of two heights
//
// The sizes follow the width of the section itself (@container), because
// store setup shows this hero in a small preview (OnboardingStorePreview).
//
// Server Component: no client state.

export type ShowcaseProduct = {
  name: string;
  href: string;
  imageSrc: string;
};

type StoreShowcaseHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
  /** Two to four products with photos. */
  products: ShowcaseProduct[];
};

export const mostShowcaseProducts = 4;

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "@container bg-store-band";

// The same width and edges as the rest of the page (StoreContainer).
const contentStyles =
  "mx-auto w-full max-w-330 px-4 pt-9 pb-8 sm:px-5 @3xl:pt-14 @3xl:pb-12 lg:px-8 " +
  "@5xl:pt-18 @5xl:pb-16 xl:px-12";

const wordsStyles =
  "grid gap-5 @3xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] @3xl:items-end @3xl:gap-12";
const eyebrowStyles = "mb-3 text-[15px] font-medium text-store-accent";
const headingStyles =
  "max-w-[15ch] font-heading text-[2.5rem] leading-[1.03] font-semibold tracking-[-0.03em] " +
  "wrap-break-word text-foreground @3xl:text-[3.25rem] @5xl:text-[4.25rem]";
const textStyles = "max-w-[28rem] text-base leading-7 text-foreground/80 @5xl:text-[17px]";
const actionsStyles = "mt-5 flex flex-wrap items-center gap-3 @5xl:mt-6";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control border px-6 py-3 " +
  "text-sm font-semibold transition-colors duration-150";
const mainButtonStyles =
  `${buttonBase} group border-transparent bg-store-action text-surface ` +
  "hover:bg-store-action-hover";
const secondButtonStyles = `${buttonBase} border-foreground/35 text-foreground hover:border-foreground`;
const arrowStyles = "size-4 transition-transform duration-150 group-hover:translate-x-0.5";

// The products stand on one line, so their names line up.
const shelfStyles = "mt-8 grid grid-cols-2 items-end gap-3 @3xl:mt-10 @3xl:gap-5 @5xl:mt-14";
const columnsFor: Record<number, string> = {
  2: "",
  3: "@lg:grid-cols-3",
  4: "@lg:grid-cols-4",
};

const productLinkStyles = "group block";
// Every other photo is taller, once there is room for a row.
const photoFrameStyles = "relative block aspect-square overflow-hidden rounded-xl bg-surface";
const shortPhotoStyles = "@lg:aspect-[1/1]";
const tallPhotoStyles = "@lg:aspect-[4/5]";
const widePhotoStyles = "@lg:aspect-[16/10]";
const photoStyles =
  "object-cover transition-transform duration-300 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none";
const nameStyles =
  "mt-2.5 line-clamp-1 text-sm font-medium text-foreground group-hover:underline " +
  "@3xl:text-[15px]";

export function StoreShowcaseHero({
  hero,
  actionHref,
  secondaryActionHref,
  products,
}: StoreShowcaseHeroProps) {
  const shown = products.slice(0, mostShowcaseProducts);

  function photoShape(index: number): string {
    if (shown.length === 2) {
      return widePhotoStyles;
    }
    return index % 2 === 0 ? tallPhotoStyles : shortPhotoStyles;
  }

  return (
    <section aria-label="Welcome" className={sectionStyles}>
      <div data-photo-beside className="w-full">
        <div className={contentStyles}>
          <div className={wordsStyles}>
            <div>
              {hero.eyebrow !== undefined && <p className={eyebrowStyles}>{hero.eyebrow}</p>}
              <h1 className={headingStyles}>{hero.heading}</h1>
            </div>

            <div>
              <p className={textStyles}>{hero.text}</p>
              <div className={actionsStyles}>
                <Link href={actionHref} className={mainButtonStyles}>
                  {hero.action.label}
                  <ArrowRight aria-hidden="true" className={arrowStyles} />
                </Link>
                {hero.secondaryAction !== undefined && secondaryActionHref !== undefined && (
                  <Link href={secondaryActionHref} className={secondButtonStyles}>
                    {hero.secondaryAction.label}
                  </Link>
                )}
              </div>
            </div>
          </div>

          <ul role="list" className={`${shelfStyles} ${columnsFor[shown.length] ?? ""}`}>
            {shown.map((product, index) => (
              <li key={product.href + product.imageSrc}>
                <Link href={product.href} className={productLinkStyles}>
                  <span className={`${photoFrameStyles} ${photoShape(index)}`}>
                    <Image
                      src={product.imageSrc}
                      alt=""
                      fill
                      preload={index < 2}
                      sizes="(min-width: 1024px) 320px, 50vw"
                      className={photoStyles}
                    />
                  </span>
                  <span className={nameStyles}>{product.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
