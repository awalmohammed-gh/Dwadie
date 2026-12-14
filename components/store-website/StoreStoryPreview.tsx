import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  mutedBodyTextStyles,
  sectionHeadingStyles,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import type { StoreStory } from "@/lib/types";

// The start of the store's story on its homepage (16.19, 16.51): the
// photo on the left, then the serif heading, the first paragraph and a
// "Read our story" link with an arrow, which opens the About page (16.30).
// On the cream page; photo and words side by side from 1024px.
//
// Server Component: no state.

type StoreStoryPreviewProps = {
  story: StoreStory;
  /** The About page's address. */
  aboutHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// Stacked on phones; two columns from 1024px, 64px apart, centred.
const gridStyles = "grid items-center gap-8 lg:grid-cols-2 lg:gap-16";

// The photo: 4 to 3, 16px corners, deeper cream while it loads.
const photoStyles =
  "relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-store-band";

// The paragraph, 16px under the heading.
const textSpacing = "mt-4";

// The link: 24px under the paragraph, the store's colour, an arrow after
// it that moves 4px right on hover, in a 44px tall area.
const linkStyles =
  "group mt-6 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold " +
  "text-store-primary transition-colors duration-150 hover:text-store-primary-hover";
const arrowStyles =
  "size-4 transition-transform duration-150 group-hover:translate-x-1";

export function StoreStoryPreview({ story, aboutHref }: StoreStoryPreviewProps) {
  const firstParagraph = story.paragraphs[0];

  return (
    <section aria-labelledby="store-story-heading" className={sectionSpacing}>
      <StoreContainer>
        <div className={gridStyles}>
          {story.image !== undefined && (
            <div className={photoStyles}>
              <Image
                src={story.image.src}
                alt={story.image.alt}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div>
            <h2 id="store-story-heading" className={sectionHeadingStyles}>
              {story.heading}
            </h2>
            {firstParagraph !== undefined && (
              <p className={`${mutedBodyTextStyles} ${textSpacing}`}>{firstParagraph}</p>
            )}
            <Link href={aboutHref} className={linkStyles}>
              Read our story
              <ArrowRight aria-hidden="true" className={arrowStyles} />
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
