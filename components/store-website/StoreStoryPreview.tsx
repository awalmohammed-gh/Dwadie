import Image from "next/image";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  mutedBodyTextStyles,
  sectionHeadingStyles,
  sectionSpacing,
  softBandStyles,
} from "@/components/store-website/storeWebsiteStyles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { StoreStory } from "@/lib/types";

// The start of the store's story on its homepage (16.19): the photo, the
// heading, the first paragraph and "Read our story", which opens the
// About page (16.30). On the light grey background; photo and words side
// by side from 1024px.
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

// The photo: 4 to 3, 16px corners.
const photoStyles = "relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted";

// The paragraph, 16px under the heading; the button 32px under it.
const textSpacing = "mt-4";
const actionSpacing = "mt-8";

export function StoreStoryPreview({ story, aboutHref }: StoreStoryPreviewProps) {
  const firstParagraph = story.paragraphs[0];

  return (
    <section
      aria-labelledby="store-story-heading"
      className={`${softBandStyles} ${sectionSpacing}`}
    >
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
            <ButtonLink href={aboutHref} variant="outline" className={actionSpacing}>
              Read our story
            </ButtonLink>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
