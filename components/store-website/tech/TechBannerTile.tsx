import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  techArrowStyles,
  techFadeStyles,
  techTextLinkStyles,
  techTileColours,
  techWhiteButtonStyles,
  type TechTileColour,
} from "@/components/store-website/tech/techStyles";
import type { StoreBanner } from "@/lib/store-home";

// One banner on a Tech homepage (17.34): words on the left, a photo on the
// right that melts into the tile's colour. Light tiles stand beside the hero
// and have a link; dark ones are the campaign banners and have a white
// button.
//
// Server Component: no client state.

type TechBannerTileProps = {
  banner: StoreBanner;
  colour: TechTileColour;
};

// ── Styles ───────────────────────────────────────────────────

const tileStyles = "relative isolate flex items-center overflow-hidden rounded-xl";
const photoFrameStyles = "absolute inset-y-0 right-0 -z-10";
const photoStyles = "object-cover object-[92%_center]";

const lightStyles = {
  tile: "min-h-36 @lg:min-h-44",
  photo: "w-[62%]",
  words: "w-[58%] py-5 pl-5 lg:pl-6",
  heading:
    "font-heading text-xl leading-tight font-bold tracking-[-0.02em] wrap-break-word " +
    "xl:text-[1.5rem]",
  text: "mt-1 text-sm leading-5 text-foreground/80",
  action: `mt-1.5 ${techTextLinkStyles}`,
};
const darkStyles = {
  tile: "min-h-52 lg:min-h-64",
  photo: "w-[72%]",
  words: "w-[60%] py-6 pl-5 sm:pl-7 lg:pl-9",
  heading:
    "max-w-[12ch] font-heading text-[1.5rem] leading-[1.08] font-bold tracking-[-0.03em] " +
    "wrap-break-word lg:text-[2rem]",
  text: "mt-2 max-w-64 text-sm leading-5 text-surface/90 lg:text-[15px] lg:leading-6",
  action: `mt-4 ${techWhiteButtonStyles}`,
};

export function TechBannerTile({ banner, colour }: TechBannerTileProps) {
  const isDark = colour === "main" || colour === "charcoal";
  const styles = isDark ? darkStyles : lightStyles;
  const colours = techTileColours[colour];

  return (
    <div className={`${tileStyles} ${styles.tile} ${colours.tile}`}>
      {banner.image !== undefined && (
        <div className={`${photoFrameStyles} ${styles.photo}`}>
          <Image
            src={banner.image.src}
            alt={banner.image.alt}
            fill
            sizes="(min-width: 1024px) 440px, 72vw"
            className={photoStyles}
          />
          <span aria-hidden="true" className={`${techFadeStyles} ${colours.fade}`} />
        </div>
      )}

      <div className={styles.words}>
        <h2 className={styles.heading}>{banner.heading}</h2>
        {banner.text !== undefined && <p className={styles.text}>{banner.text}</p>}
        <Link href={banner.href} className={styles.action}>
          {banner.actionLabel}
          <ArrowRight aria-hidden="true" className={techArrowStyles} />
        </Link>
      </div>
    </div>
  );
}
