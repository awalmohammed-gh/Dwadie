import Image from "next/image";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { storeShopHref } from "@/lib/store-website";
import type { StoreCategoryLink, StorefrontStore } from "@/lib/types";

// The shop's categories on phones and tablets (17.58), where the menu bar is
// hidden: one row to swipe, each with its photo. Wide screens have them in the
// menu bar.
//
// No state: plain links.

type TechShopCategoriesProps = {
  store: StorefrontStore;
  categories: StoreCategoryLink[];
  /** The category being shown, or undefined on the whole shop. */
  currentSlug?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The row reaches the screen's edges while it is swiped. The padding above
// leaves room for the ring around the current one.
const rowStyles =
  "-mx-4 flex gap-1 overflow-x-auto overscroll-x-none px-4 pt-1 pb-1 [scrollbar-width:none] " +
  "sm:-mx-5 sm:px-5 lg:hidden";
const linkStyles = "group flex w-23 flex-col items-center gap-2 text-center text-[13px] leading-4.5";
const photoStyles =
  "relative grid size-16 place-items-center overflow-hidden rounded-xl bg-store-band " +
  "text-store-action outline-offset-2 outline-store-action group-aria-[current=page]:outline-2";
const nameStyles = "w-full wrap-break-word group-aria-[current=page]:font-bold";

export function TechShopCategories({ store, categories, currentSlug }: TechShopCategoriesProps) {
  // One category alone would only repeat the whole shop.
  if (categories.length < 2) {
    return null;
  }
  return (
    <nav aria-label="Categories" className="mb-5 lg:hidden">
      <ul role="list" className={rowStyles}>
        <li className="shrink-0">
          <Link
            href={storeShopHref(store)}
            aria-current={currentSlug === undefined ? "page" : undefined}
            className={linkStyles}
          >
            <span className={photoStyles}>
              <LayoutGrid aria-hidden="true" className="size-6" />
            </span>
            <span className={nameStyles}>All</span>
          </Link>
        </li>
        {categories.map(({ slug, name, href, imageSrc }) => (
          <li key={slug} className="shrink-0">
            <Link
              href={href}
              aria-current={slug === currentSlug ? "page" : undefined}
              className={linkStyles}
            >
              <span className={photoStyles}>
                {imageSrc !== undefined && (
                  <Image
                    src={imageSrc}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover object-[86%_center]"
                  />
                )}
              </span>
              <span className={nameStyles}>{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
