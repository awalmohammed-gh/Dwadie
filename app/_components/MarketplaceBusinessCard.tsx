"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";
import type { HomeBusinessCard } from "@/lib/types";
import { categoryIcons } from "./categoryIcons";

// A store on the marketplace homepage (17.42): its logo, name and what it
// sells, over a photo of the shop. The name is the card's link, stretched
// over the whole card (after:absolute after:inset-0), so a tap anywhere opens
// the store's website.
//
// Client Component: it shows the cover and logo the vendor saved in this
// browser (17.18). Without a logo, an icon shows what the store sells.

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "relative flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface hover:shadow-md";
const iconStyles = "grid size-10 shrink-0 place-items-center rounded-full bg-cream text-forest";
const nameLinkStyles =
  "truncate rounded-xs after:absolute after:inset-0 hover:underline hover:underline-offset-2";
const coverStyles = "relative aspect-[2.3] flex-1 bg-cream";

export function MarketplaceBusinessCard({ business }: { business: HomeBusinessCard }) {
  const pictures = useStorePictures(business.storeSlug, { cover: business.coverImage });
  const CategoryIcon = categoryIcons[business.category];

  return (
    <article className={cardStyles}>
      <div className="flex items-center gap-2.5 p-3">
        {pictures.logo !== undefined && (
          <Avatar name={business.name} src={pictures.logo} size="md" decorative className="size-10 shrink-0" />
        )}
        {pictures.logo === undefined && (
          <span className={iconStyles}><CategoryIcon aria-hidden="true" className="size-5" /></span>
        )}
        <div className="min-w-0">
          <h3 className="flex items-center gap-1 text-[15px] leading-snug font-bold text-foreground">
            <Link href={business.storeHref} className={nameLinkStyles}>{business.name}</Link>
            {business.verified && (
              <>
                <BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-order" />
                <span className="sr-only">Verified</span>
              </>
            )}
          </h3>
          <p className="truncate text-xs text-muted-foreground">{business.tagline}, {business.location}</p>
        </div>
      </div>
      <div className={coverStyles}>
        {pictures.cover !== undefined && (
          <Image
            src={pictures.cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 43vw, 78vw"
            className="object-cover"
          />
        )}
      </div>
    </article>
  );
}
