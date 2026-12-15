import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StorePromotion } from "@/lib/types";

// Template 4 (Beauty) Phase 5: Beauty routine promotional banner.
//
// Contained rounded (`rounded-2xl`) marketing banner promoting a collection
// or complementary daily essentials (such as "Your Beauty Routine, Simplified"):
//   - Warm muted plum-mauve directional overlay over lifestyle/product
//     photography on the right.
//   - Displays strictly what the vendor configured, with zero unsupported
//     medical claims or fabricated benefits.
//
// Server Component: no client state.

type BeautyRoutineBannerProps = {
  promotion: StorePromotion;
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "py-10 lg:py-14";

const cardStyles =
  "relative isolate flex min-h-[268px] items-center overflow-hidden " +
  "rounded-2xl bg-[#6E4552] px-6 py-10 text-surface sm:px-10 " +
  "lg:min-h-[316px] lg:px-14 lg:py-12";

const imageStyles = "-z-20 object-cover object-right lg:object-center";

const overlayStyles =
  "absolute inset-0 -z-10 bg-[#633849]/86 " +
  "md:bg-transparent md:bg-linear-to-r md:from-[#6A404F] md:from-36% " +
  "md:via-[#7E525F]/80 md:via-56% md:to-transparent md:to-80%";

const contentStyles = "max-w-md lg:max-w-[440px]";

const headingStyles =
  "font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.01em] " +
  "text-surface sm:text-4xl lg:text-[42px]";

const textStyles =
  "mt-3 max-w-[380px] text-base leading-6.5 text-surface/92";

// Dusty rose button with dark plum-charcoal text (contrast >= 6.5 to 1).
const buttonStyles =
  "group mt-6 inline-flex min-h-11 items-center justify-center gap-2 " +
  "rounded-xl bg-[#E8B6B0] px-5 py-2.5 text-sm font-bold text-[#3B1E2A] " +
  "transition-colors duration-150 hover:bg-[#DFA59E] " +
  "focus-visible:outline-surface lg:mt-7";

export function BeautyRoutineBanner({
  promotion,
  actionHref,
}: BeautyRoutineBannerProps) {
  return (
    <section
      aria-labelledby="beauty-routine-heading"
      className={sectionStyles}
    >
      <StoreContainer>
        <div className={cardStyles}>
          {promotion.image !== undefined && (
            <>
              <Image
                src={promotion.image.src}
                alt={promotion.image.alt}
                fill
                sizes="(min-width: 1320px) 1224px, 100vw"
                className={imageStyles}
              />
              <div aria-hidden="true" className={overlayStyles} />
            </>
          )}

          <div className={contentStyles}>
            <h2 id="beauty-routine-heading" className={headingStyles}>
              {promotion.heading}
            </h2>

            {promotion.text !== undefined && (
              <p className={textStyles}>{promotion.text}</p>
            )}

            <Link href={actionHref} className={buttonStyles}>
              <span>{promotion.action.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
