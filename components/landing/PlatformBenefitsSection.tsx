import Image from "next/image";
import { MessageCircle, Search, Share2, Store } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FeatureItem } from "@/components/landing/FeatureItem";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Server Component (3.19): no state or browser code.
// The "why Dwadie" section: a business-owner photo on one side and the
// approved FeatureItems (3.18) on the other. Combines approved parts only:
// FeatureItem, SectionHeading (2.18) and PageContainer.

type PlatformBenefitsSectionProps = {
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

// One benefit: the icon component and its words.
type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

/** PLACEHOLDER COPY: benefit wording for the project owner to confirm. */
const benefits: Benefit[] = [
  {
    icon: Store,
    title: "Your own storefront",
    description:
      "Show your products, prices and photos on one page that's easy to share.",
  },
  {
    icon: MessageCircle,
    title: "Orders straight to WhatsApp",
    description:
      "Customers send their order to your WhatsApp, so you talk to them directly.",
  },
  {
    icon: Share2,
    title: "One link for everywhere",
    description:
      "Put your store link on Instagram, TikTok or your WhatsApp status.",
  },
  {
    icon: Search,
    title: "Get discovered",
    description:
      "Customers browsing Dwadie can find your business by category and location.",
  },
];

/** PLACEHOLDER IMAGE: replace `src` and `alt` when the licensed photo is supplied. */
const benefitsPhoto = {
  src: "/placeholders/benefits-photo.svg",
  alt: "Placeholder image: a Ghanaian business owner using their phone",
};

// Same column widths as the hero (two equal columns, 48px gap), so the same
// `sizes`: 584px from 1280px, half the space between 1024 and 1279px
// (100vw − 64px padding − 48px gap, ÷ 2), full width when stacked.
const benefitsImageSizes =
  "(min-width: 1280px) 584px, (min-width: 1024px) calc((100vw - 112px) / 2), 100vw";

// ── Styles ───────────────────────────────────────────────────
//   bg-surface        → white, so it stands apart from the cream sections
//                       around it (the brief allows white or cream)
//   py-16 lg:py-24    → 64px top and bottom, 96px from 1024px
const sectionStyles = "bg-surface py-16 lg:py-24";

//   grid grid-cols-1 gap-10 → stacked below 1024px: photo, then the text,
//                             40px apart. Columns are minmax(0, 1fr), so
//                             nothing can push them wider than the screen
//   lg:grid-cols-2 lg:gap-12 lg:items-center
//                           → from 1024px: two equal columns, 48px apart,
//                             centred against each other
const gridStyles =
  "grid grid-cols-1 gap-10 " +
  "lg:grid-cols-2 lg:gap-12 lg:items-center";

//   relative aspect-4/3 → holds the photo, 4:3 at any width
//   overflow-hidden rounded-[1.25rem] → 20px corners, like the hero photo
//   bg-primary-soft     → #E5EFE9 while the photo loads
const photoFrameStyles =
  "relative aspect-4/3 overflow-hidden rounded-[1.25rem] bg-primary-soft";

const photoStyles = "object-cover";

//   mt-8 → 32px under the heading
//   space-y-6 → 24px between benefits
const benefitListStyles = "mt-8 space-y-6";

export function PlatformBenefitsSection({
  className,
}: PlatformBenefitsSectionProps) {
  const sectionClasses = [sectionStyles, className].filter(Boolean).join(" ");

  // aria-labelledby names the section after its heading, so screen readers
  // list it as "Why businesses choose Dwadie, region".
  // The photo comes first in the code: on the left on desktop, on top when
  // stacked. Nothing is reordered with CSS.
  return (
    <section aria-labelledby="benefits-heading" className={sectionClasses}>
      <PageContainer>
        <div className={gridStyles}>
          <div className={photoFrameStyles}>
            {/* Loads lazily (the default): this section is below the fold. */}
            <Image
              src={benefitsPhoto.src}
              alt={benefitsPhoto.alt}
              fill
              sizes={benefitsImageSizes}
              className={photoStyles}
            />
          </div>

          <div>
            <SectionHeading
              title="Why businesses choose Dwadie"
              description="Everything you need to start selling online, without a website or an app."
              headingId="benefits-heading"
            />
            <ul role="list" className={benefitListStyles}>
              {benefits.map((benefit) => (
                <li key={benefit.title}>
                  <FeatureItem
                    icon={benefit.icon}
                    title={benefit.title}
                    description={benefit.description}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
