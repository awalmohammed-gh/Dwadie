import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  beautyArrowStyles,
  beautyBlushButtonStyles,
} from "@/components/store-website/beauty/beautyStyles";
import type { StorePromotion } from "@/lib/types";

// The vendor's promotion on a Beauty homepage (17.35): their words on the
// store's colour, with the photo melting in from the right. On phones the
// photo stands above the words.
//
// Server Component: no client state.

type BeautyRoutineBannerProps = {
  promotion: StorePromotion;
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const tileStyles =
  "relative isolate flex flex-col overflow-hidden rounded-xl bg-store-primary text-surface " +
  "md:min-h-80 md:justify-center lg:min-h-96";
const photoFrameStyles =
  "relative aspect-[16/10] md:absolute md:inset-y-0 md:right-0 md:-z-10 md:aspect-auto md:w-[66%]";
const photoStyles = "object-cover object-[88%_70%]";
const fadeStyles =
  "absolute inset-0 hidden bg-linear-to-r from-store-primary via-store-primary/70 via-25% " +
  "to-transparent to-60% md:block";

const wordsStyles = "px-5 pt-7 pb-8 md:w-[52%] md:px-10 md:py-10 lg:px-14";
const headingStyles =
  "max-w-[14ch] font-heading text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] " +
  "wrap-break-word lg:text-[2.75rem]";
const textStyles = "mt-4 max-w-100 text-base leading-7 text-surface/90";

export function BeautyRoutineBanner({ promotion, actionHref }: BeautyRoutineBannerProps) {
  return (
    <section aria-labelledby="beauty-routine-heading">
      <StoreContainer>
        <div data-photo-beside className={tileStyles}>
          {promotion.image !== undefined && (
            <div className={photoFrameStyles}>
              <Image
                src={promotion.image.src}
                alt={promotion.image.alt}
                fill
                sizes="(min-width: 768px) 66vw, 100vw"
                className={photoStyles}
              />
              <span aria-hidden="true" className={fadeStyles} />
            </div>
          )}

          <div className={wordsStyles}>
            <h2 id="beauty-routine-heading" className={headingStyles}>
              {promotion.heading}
            </h2>
            {promotion.text !== undefined && <p className={textStyles}>{promotion.text}</p>}
            <Link href={actionHref} className={`${beautyBlushButtonStyles} mt-7`}>
              {promotion.action.label}
              <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
