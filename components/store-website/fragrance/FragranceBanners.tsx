import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  fragranceArrowStyles,
  fragranceSectionSpacing,
} from "@/components/store-website/fragrance/fragranceStyles";
import type { StoreBanner } from "@/lib/store-home";

// The vendor's one or two promotions on a Fragrance homepage: their photo with
// their words on its left, over the store's colour. One alone has the full
// width. The whole banner opens the link.
//
// Server Component: no client state.

type FragranceBannersProps = {
  first: StoreBanner;
  second?: StoreBanner;
};

// ── Styles ───────────────────────────────────────────────────

const bannerStyles =
  "group relative isolate flex min-h-60 items-center overflow-hidden rounded-control " +
  "bg-store-primary text-surface has-[a:focus-visible]:outline-2 " +
  "has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-store-accent lg:min-h-76";
const photoFrameStyles = "absolute inset-y-0 right-0 -z-10 w-[58%] sm:w-[62%]";
const photoStyles =
  "object-cover object-[50%_45%] transition-transform duration-500 group-hover:scale-[1.03] " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const fadeStyles =
  "absolute -inset-px bg-linear-to-r from-store-primary via-store-primary/55 via-35% " +
  "to-transparent to-80%";

const wordsStyles = "w-[66%] px-5 py-8 sm:w-[56%] sm:px-8 lg:px-10";
const headingStyles =
  "font-heading text-[1.75rem] leading-[1.1] font-medium tracking-[-0.02em] wrap-break-word " +
  "lg:text-[2.25rem]";
const textStyles =
  "mt-3 max-w-72 text-[15px] leading-6 text-surface/90 lg:text-base lg:leading-7";
const linkStyles =
  "mt-5 inline-flex items-center gap-2 text-[15px] font-semibold underline-offset-[6px] " +
  "after:absolute after:inset-0 group-hover:underline focus-visible:outline-none";

export function FragranceBanners({ first, second }: FragranceBannersProps) {
  const banners = second === undefined ? [first] : [first, second];
  const columns = second === undefined ? "" : "md:grid-cols-2";

  return (
    <section aria-label="Promotions" className={fragranceSectionSpacing}>
      <StoreContainer>
        <div className={`grid gap-3 lg:gap-4 ${columns}`}>
          {banners.map(({ heading, text, actionLabel, href, image }) => (
            <div key={heading} data-photo-beside className={bannerStyles}>
              {image !== undefined && (
                <div className={photoFrameStyles}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 58vw"
                    className={photoStyles}
                  />
                  <span aria-hidden="true" className={fadeStyles} />
                </div>
              )}
              <div className={wordsStyles}>
                <h2 className={headingStyles}>{heading}</h2>
                {text !== undefined && <p className={textStyles}>{text}</p>}
                <Link href={href} className={linkStyles}>
                  {actionLabel}
                  <span className="sr-only">, {heading}</span>
                  <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </StoreContainer>
    </section>
  );
}
