"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";
import type {
  HomeBusinessCard,
  HomeBusinessIconKind,
} from "@/lib/types";

// A business on the marketplace homepage. Phase 16 (16.38): the card opens
// the business's own website. Its name is the card's link, stretched over
// the whole card, so the photo and the empty space open it too; "Visit
// store" is a second link to the same place, for people who look for a
// button.
//
// Client Component: it shows the logo and cover the vendor saved in this
// browser (17.18). With a logo, it takes the place of the coloured icon.

type MarketplaceBusinessCardProps = {
  business: HomeBusinessCard;
};

function BusinessAvatarIcon({
  kind,
  color,
}: {
  kind: HomeBusinessIconKind;
  color: string;
}) {
  switch (kind) {
    case "monogram-a":
      return (
        <span
          style={{ color }}
          className="font-heading text-base font-extrabold leading-none"
        >
          A
        </span>
      );
    case "monogram-k":
      return (
        <span
          style={{ color }}
          className="font-heading text-base font-extrabold leading-none"
        >
          K
        </span>
      );
    case "bowl":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ color }}
          className="size-5 fill-current"
        >
          <path d="M9 4c0 1.2-.8 1.8-.8 2.8S9 8.2 9 9h1.5c0-1.2-.8-1.8-.8-2.8S10.5 4.8 10.5 4H9zm4 0c0 1.2-.8 1.8-.8 2.8S13 8.2 13 9h1.5c0-1.2-.8-1.8-.8-2.8S14.5 4.8 14.5 4H13zM4 11h16a8 8 0 0 1-16 0zm3 9h10v1.5H7V20z" />
        </svg>
      );
    case "weave":
    case "beads":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ color }}
          className="size-5 fill-none stroke-current stroke-[1.8]"
        >
          <path d="M12 3 21 12 12 21 3 12 12 3Z" />
          <path d="M7.5 7.5 16.5 16.5M16.5 7.5 7.5 16.5" />
        </svg>
      );
    case "leaf":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ color }}
          className="size-5 fill-current"
        >
          <path d="M17 4C11 4 6 8.5 6 14.5c0 1.6.4 3.1 1.1 4.4l-2.1 2.1 1.4 1.4 2.2-2.2c1.2.5 2.5.8 3.9.8 6 0 10.5-5 10.5-11V4h-6zm1 8c-3.5 0-6.5 2-8.2 5-.3-.8-.5-1.6-.5-2.5C9.3 10.5 12.8 7 18 6.3V12z" />
        </svg>
      );
    case "cocoa":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ color }}
          className="size-5 fill-none stroke-current stroke-[1.8]"
        >
          <path d="M19 5c-5.5 0-11 2.5-13.5 8-.8 1.8-.8 4.2 0 6 1.8.8 4.2.8 6 0 5.5-2.5 8-8 7.5-14Z" />
          <path d="M6 18 18 6" />
        </svg>
      );
    case "plantain":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          style={{ color }}
          className="size-5 fill-current"
        >
          <path d="M18.8 5.2c-.6-.4-1.4-.1-1.7.6-1.5 3.6-4.7 6.8-8.9 8.1-1.3.4-2.6.5-3.7.3-.7-.1-1.3.5-1.1 1.2.6 2 2.8 3.6 5.8 3.6 5.5 0 10.3-4.6 10.8-11.8.1-.9-.5-1.6-1.2-2z" />
        </svg>
      );
  }
}

export function MarketplaceBusinessCard({ business }: MarketplaceBusinessCardProps) {
  const pictures = useStorePictures(business.storeSlug, { cover: business.coverImage });

  let avatarPosition = "";
  if (business.overlayAvatar) {
    avatarPosition = "relative z-10 -mt-7 ring-2 ring-surface";
  }

  // relative: the name's stretched link covers the card.
  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-sm">
      {/* Storefront Cover Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {pictures.cover !== undefined && (
          <Image
            src={pictures.cover}
            alt={`${business.name} storefront`}
            fill
            sizes="(min-width: 1024px) 290px, (min-width: 640px) 46vw, 94vw"
            className="object-cover"
          />
        )}
      </div>

      {/* Store Identity */}
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div className="flex items-start gap-3">
          {pictures.logo !== undefined && (
            <Avatar
              name={business.name}
              src={pictures.logo}
              size="md"
              decorative
              className={avatarPosition}
            />
          )}
          {pictures.logo === undefined && (
            <div
              aria-hidden="true"
              style={{ backgroundColor: business.avatarBg }}
              className={`flex shrink-0 items-center justify-center rounded-full ${
                business.overlayAvatar ? "size-10.5" : "size-10"
              } ${avatarPosition}`}
            >
              <BusinessAvatarIcon
                kind={business.iconKind}
                color={business.avatarText}
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 className="truncate font-heading text-sm font-bold text-foreground">
              {/* after:absolute after:inset-0 stretches the link over the card. */}
              <Link
                href={business.storeHref}
                className="rounded-xs after:absolute after:inset-0 after:content-[''] hover:underline hover:underline-offset-2"
              >
                {business.name}
              </Link>
            </h3>
            <p className="truncate text-xs text-muted-foreground">
              {business.tagline}
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin aria-hidden="true" className="size-3 shrink-0" />
              <span className="truncate">{business.location}</span>
            </p>
          </div>
        </div>

        {/* relative z-10: above the name's stretched link. Left out of the
            keyboard order and hidden from screen readers, because the name
            is already a link to the same page. */}
        <Link
          href={business.storeHref}
          tabIndex={-1}
          aria-hidden="true"
          className="relative z-10 mt-3.5 inline-flex h-8.5 w-full items-center justify-center rounded-lg border border-primary/45 bg-surface px-3 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-surface"
        >
          Visit store
        </Link>
      </div>
    </article>
  );
}
