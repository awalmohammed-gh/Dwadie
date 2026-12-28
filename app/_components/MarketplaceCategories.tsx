import Image from "next/image";
import Link from "next/link";
import { homeCategories, marketplaceCategoryHref } from "@/lib/marketplace";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";

// "Shop by category" on the marketplace homepage (17.63): a photo and a name
// for each of the main categories. Three to a row on phones and tablets, all
// six in one row from 1024px. Every category is under "All Categories".

const gridStyles =
  "mt-4 grid grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-4 lg:mt-5 lg:grid-cols-6 lg:gap-x-5";

const photoStyles = "relative block aspect-[4/3] overflow-hidden rounded-md bg-cream";

// 44px tall with its photo, and two lines where a name needs them.
const nameStyles =
  "mt-2 block text-[13px] leading-snug font-semibold text-foreground sm:text-[15px] " +
  "group-hover:underline group-hover:underline-offset-4";

export function MarketplaceCategories() {
  return (
    <>
      <MarketplaceSectionHeader id="categories-heading" title="Shop by category" />
      <ul className={gridStyles}>
        {homeCategories.map(({ category, photo }) => (
          <li key={category}>
            <Link href={marketplaceCategoryHref(category)} className="group block rounded-md">
              <span className={photoStyles}>
                <Image src={photo} alt="" fill sizes="(min-width: 1024px) 200px, 33vw" className="object-cover" />
              </span>
              <span className={nameStyles}>{category}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
