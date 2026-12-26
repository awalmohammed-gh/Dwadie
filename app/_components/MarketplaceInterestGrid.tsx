import Image from "next/image";
import Link from "next/link";
import { gadgetsSearchHref, marketplaceCategoryHref } from "@/lib/marketplace";

// The five category tiles: a photo with the name underneath, each a link to
// the marketplace showing that category.
//
// Phones: five equal tiles, three in the first row and two centred under
// them. From 640px: all five in one row.

const tiles = [
  { label: "Fashion", href: marketplaceCategoryHref("Fashion"), photo: "/images/marketplace/fashion.webp" },
  { label: "Beauty & Skincare", href: marketplaceCategoryHref("Beauty"), photo: "/images/marketplace/beauty.webp" },
  { label: "Electronics", href: marketplaceCategoryHref("Electronics"), photo: "/images/marketplace/electronics-desk.webp" },
  { label: "Gadgets & Accessories", href: gadgetsSearchHref, photo: "/images/marketplace/accessories.webp" },
  { label: "Home & Living", href: marketplaceCategoryHref("Home & Living"), photo: "/images/marketplace/home-edit.webp" },
];

// ── Styles ───────────────────────────────────────────────────

// Phones: six narrow columns, two for each tile. The fourth tile starts at
// the second column, which centres the last two. auto-rows-fr keeps both rows
// the same height. From 640px: five columns, one for each tile.
const gridStyles =
  "grid auto-rows-fr grid-cols-6 gap-2.5 sm:gap-3 xl:gap-4 *:col-span-2 *:nth-4:col-start-2 " +
  "sm:grid-cols-5 sm:*:col-span-1 sm:*:nth-4:col-start-auto";

const tileStyles =
  "group flex h-full flex-col overflow-hidden rounded-xl bg-sand hover:shadow-sm";

const photoAreaStyles = "relative block aspect-[1.6] w-full overflow-hidden sm:aspect-[1.85]";

// The photo zooms in a little on hover, unless the device asks for less motion.
const photoStyles =
  "object-cover object-right transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none";

const labelStyles =
  "flex min-h-12 flex-1 items-center justify-center px-1.5 py-2 text-center lg:min-h-13 " +
  "text-[13px] leading-tight font-bold text-foreground group-hover:text-primary lg:text-[15px]";

export function MarketplaceInterestGrid() {
  return (
    <ul className={gridStyles}>
      {tiles.map(({ label, href, photo }) => (
        <li key={label}>
          <Link href={href} className={tileStyles}>
            <span className={photoAreaStyles}>
              <Image src={photo} alt="" fill sizes="(min-width: 1280px) 240px, (min-width: 640px) 28vw, 50vw" className={photoStyles} />
            </span>
            <span className={labelStyles}>{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
