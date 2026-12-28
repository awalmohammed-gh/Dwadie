"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";
import type { HomeBusinessCard } from "@/lib/types";

// A store on the marketplace homepage (17.63): a photo of the shop, its name,
// what it sells and where, and three of its products with their prices. The
// photo and name open the store's website; each product opens its own page.
//
// Client Component: it shows the cover and logo the vendor saved in this
// browser (17.18). Without a logo, the name stands alone.

// ── Styles ───────────────────────────────────────────────────

const coverStyles = "group relative block aspect-[2.1] overflow-hidden rounded-md bg-cream";
const nameLinkStyles = "truncate rounded-xs hover:underline hover:underline-offset-2";

// Three to a row, also when a store has fewer products.
const productsStyles = "mt-3 grid grid-cols-3 gap-2";
const productPhotoStyles = "relative block aspect-square overflow-hidden rounded-sm bg-[#f7f7f5]";
const priceStyles =
  "mt-1.5 block truncate text-xs font-semibold text-foreground group-hover:underline lg:max-xl:text-[11px]";

export function MarketplaceBusinessCard({ business }: { business: HomeBusinessCard }) {
  const pictures = useStorePictures(business.storeSlug, { cover: business.coverImage });

  return (
    <article className="min-w-0">
      {/* Hidden from screen readers and the keyboard: the name below is the
          same link. */}
      <Link href={business.storeHref} tabIndex={-1} aria-hidden="true" className={coverStyles}>
        {pictures.cover !== undefined && (
          <Image
            src={pictures.cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 43vw, 78vw"
            className="object-cover transition-opacity duration-150 group-hover:opacity-90"
          />
        )}
      </Link>

      <div className="mt-3 flex items-center gap-2.5">
        {pictures.logo !== undefined && (
          <Avatar name={business.name} src={pictures.logo} size="md" decorative className="size-10 shrink-0" />
        )}
        <div className="min-w-0">
          <h3 className="flex items-center gap-1 text-[15px] leading-snug font-semibold text-foreground">
            <Link href={business.storeHref} className={nameLinkStyles}>{business.name}</Link>
            {business.verified && (
              <>
                <BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-order" />
                <span className="sr-only">Verified</span>
              </>
            )}
          </h3>
          <p className="truncate text-[13px] text-muted-foreground">{business.tagline}, {business.location}</p>
        </div>
      </div>

      {business.products.length > 0 && (
        <ul aria-label={`Products from ${business.name}`} className={productsStyles}>
          {business.products.map(({ id, name, price, imageSrc, productHref }) => (
            <li key={id} className="min-w-0">
              <Link href={productHref} title={name} className="group relative block rounded-sm">
                <span className={productPhotoStyles}>
                  <Image src={imageSrc} alt="" fill sizes="100px" className="object-cover" />
                </span>
                <span className="sr-only">{name}</span>{" "}
                <span className={priceStyles}>{price}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
