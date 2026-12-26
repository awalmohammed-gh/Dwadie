"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";
import type { HomeBusinessCard } from "@/lib/types";
import { categoryIcons } from "./categoryIcons";

// A store on the marketplace homepage: its cover photo, a round icon for
// what it sells, its name, category and town. The name is the card's link,
// stretched over the whole card (after:absolute after:inset-0), so a tap
// anywhere opens the store's website. "Visit store" only looks like a
// button: it is hidden from screen readers because the name already says
// where the card goes.
//
// Client Component: it shows the cover and logo the vendor saved in this
// browser (17.18). A saved logo takes the place of the icon.

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "relative flex h-full min-w-0 flex-col rounded-xl border border-border bg-surface shadow-xs hover:shadow-md";

const coverStyles = "relative aspect-[2] overflow-hidden rounded-t-xl bg-sand lg:aspect-[2.2]";

// "Verified" on the photo's top left corner, solid green.
const verifiedBadgeStyles =
  "absolute top-2 left-2 inline-flex items-center gap-1 rounded-full " +
  "bg-[#087241] px-2 py-0.5 text-xs font-bold text-surface";

// The round icon or logo: 44px with a white ring, half over the photo.
const roundStyles = "-mt-5.5 size-11 shrink-0 rounded-full ring-3 ring-surface";
const iconStyles = `${roundStyles} relative grid place-items-center bg-forest text-surface`;

const nameLinkStyles =
  "rounded-xs after:absolute after:inset-0 hover:underline hover:underline-offset-2";

// The town and "Visit store": side by side, or one above the other where the
// cards are narrow (phones, and five in a row from 1024px to 1279px).
const bottomRowStyles =
  "flex flex-col items-start gap-2.5 px-3 pb-4 " +
  "sm:flex-row sm:items-center sm:justify-between " +
  "lg:max-xl:flex-col lg:max-xl:items-start";

const visitStyles =
  "inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 " +
  "text-xs font-bold whitespace-nowrap text-forest";

export function MarketplaceBusinessCard({ business }: { business: HomeBusinessCard }) {
  const pictures = useStorePictures(business.storeSlug, { cover: business.coverImage });
  const CategoryIcon = categoryIcons[business.category];

  return (
    <article className={cardStyles}>
      <div className={coverStyles}>
        {pictures.cover !== undefined && (
          <Image src={pictures.cover} alt="" fill sizes="(min-width: 1280px) 240px, (min-width: 1024px) 19vw, 48vw" className="object-cover" />
        )}
        {business.verified && (
          <span className={verifiedBadgeStyles}>
            <BadgeCheck aria-hidden="true" className="size-3" /> Verified
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-3 pb-4 sm:flex-row sm:gap-2.5">
        {pictures.logo !== undefined && (
          <Avatar name={business.name} src={pictures.logo} size="md" decorative className={`${roundStyles} relative`} />
        )}
        {pictures.logo === undefined && (
          <span className={iconStyles}>
            <CategoryIcon aria-hidden="true" className="size-5.5" />
          </span>
        )}

        <div className="min-w-0 sm:pt-2">
          <h3 className="text-sm leading-snug font-bold text-foreground">
            <Link href={business.storeHref} className={nameLinkStyles}>{business.name}</Link>
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{business.category}</p>
        </div>
      </div>

      <div className={bottomRowStyles}>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
          {business.location}
        </p>
        <span aria-hidden="true" className={visitStyles}>
          Visit store <ArrowRight className="size-3" />
        </span>
      </div>
    </article>
  );
}
