"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import type { HomeStoreFeature } from "@/lib/types";
import { HomeProductTile } from "./HomeProductTile";

// "Made in Ghana": one store with a large photo, its own words and four of
// its pieces, on dark green (17.30).
//
// Client Component: it shows the cover the vendor saved in this browser
// (17.18).

// ── Styles ───────────────────────────────────────────────────

// Phones: the photo on top. From 1024px: the photo on the left, as tall as
// everything beside it.
const panelStyles =
  "grid overflow-hidden rounded-2xl bg-forest text-surface lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]";
const photoAreaStyles = "relative aspect-[1.6] sm:aspect-[2.2] lg:aspect-auto";

const wordsStyles = "p-5 sm:p-7 xl:p-9";

// The words, then the button: side by side from 768px.
const introStyles = "md:flex md:items-end md:justify-between md:gap-8";
const headingStyles =
  "font-heading text-[2rem] leading-[1.04] font-extrabold tracking-[-0.03em] [word-spacing:0.06em] xl:text-[2.75rem]";

const buttonStyles =
  "mt-4 inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full bg-accent px-5 md:mt-0 " +
  "text-sm font-bold text-forest hover:bg-accent-hover focus-visible:outline-accent";

const piecesStyles = "mt-6 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 xl:mt-7 xl:gap-x-4";

export function MarketplaceMadeInGhana({ feature }: { feature: HomeStoreFeature }) {
  const { store, description, products } = feature;
  const { cover } = useStorePictures(store.storeSlug, { cover: store.coverImage });

  return (
    <section id="made-in-ghana" aria-labelledby="made-in-ghana-heading" className={panelStyles}>
      <div className={photoAreaStyles}>
        {cover !== undefined && (
          <Image src={cover} alt={`${store.name}'s shop`} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
        )}
      </div>

      <div className={wordsStyles}>
        <div className={introStyles}>
          <div>
            <h2 id="made-in-ghana-heading" className={headingStyles}>Made in Ghana</h2>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-surface/90">{description}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-accent">
              <MapPin aria-hidden="true" className="size-4 shrink-0" /> {store.name}, {store.location}
            </p>
          </div>
          <Link href={store.storeHref} className={buttonStyles}>
            Visit the store <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <ul className={piecesStyles}>
          {products.map((product) => (
            <li key={product.id} className="min-w-0 [&_a]:focus-visible:outline-accent">
              <HomeProductTile product={product} sizes="(min-width: 1024px) 180px, (min-width: 640px) 22vw, 42vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
