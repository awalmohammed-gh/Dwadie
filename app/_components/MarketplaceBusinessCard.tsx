"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";
import type { HomeBusinessCard } from "@/lib/types";

// A business on the marketplace homepage: its cover photo, name, category
// and town. The name is the card's link, stretched over the whole card
// (after:absolute after:inset-0), so a tap anywhere opens the store's
// website. "Visit Store" only looks like a button: it is hidden from screen
// readers because the name already says where the card goes.
//
// Client Component: it shows the cover and logo the vendor saved in this
// browser (17.18). The logo sits over the photo's bottom right corner.

// "Verified" on the photo's top left corner, solid green.
const verifiedBadgeStyles =
  "absolute top-2 left-2 inline-flex items-center gap-1 rounded-full " +
  "bg-[#087241] px-2 py-0.5 text-[11px] font-bold text-surface";

// "Visit Store" across the bottom of the card. -mx-2.5 pulls it out over
// the text area's side padding so it runs edge to edge; mt-auto keeps it at
// the bottom when cards in a row have different heights.
const visitStoreStyles =
  "-mx-2.5 mt-auto flex min-h-8 items-center justify-center gap-1.5 px-2 " +
  "rounded-b-xl border-t border-border bg-[#fbfaf7] " +
  "text-xs font-bold text-primary";

// The logo: over the photo's bottom right corner, with a white ring.
const logoStyles = "absolute right-2 bottom-2 ring-2 ring-surface";

export function MarketplaceBusinessCard({ business }: { business: HomeBusinessCard }) {
  const pictures = useStorePictures(business.storeSlug, { cover: business.coverImage });

  return (
    <article className="relative flex min-w-0 flex-col rounded-xl border border-border bg-surface shadow-xs hover:shadow-sm">
      <div className="relative aspect-[2.75] overflow-hidden rounded-t-xl bg-muted">
        {pictures.cover !== undefined && (
          <Image src={pictures.cover} alt="" fill sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 360px) 48vw, 94vw" className="object-cover" />
        )}
        {pictures.logo !== undefined && (
          <Avatar name={business.name} src={pictures.logo} size="md" decorative className={logoStyles} />
        )}
        {business.verified && (
          <span className={verifiedBadgeStyles}>
            <BadgeCheck aria-hidden="true" className="size-3" /> Verified
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-2.5">
        <h3 className="font-heading text-sm leading-snug font-extrabold text-primary">
          <Link href={business.storeHref} className="rounded-xs after:absolute after:inset-0 hover:underline hover:underline-offset-2">{business.name}</Link>
        </h3>
        <p className="text-xs text-muted-foreground">{business.category}</p>
        <p className="mt-0.5 mb-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <MapPin aria-hidden="true" className="size-3 shrink-0 text-primary" />
          {business.location}
        </p>
        <span aria-hidden="true" className={visitStoreStyles}>
          Visit Store <ArrowRight className="size-3.5" />
        </span>
      </div>
    </article>
  );
}
