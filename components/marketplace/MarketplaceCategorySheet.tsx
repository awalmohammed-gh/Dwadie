import Link from "next/link";
import { ChevronRight, LayoutGrid } from "lucide-react";
import { categoryIcons } from "@/app/_components/categoryIcons";
import { Modal } from "@/components/ui/Modal";
import { marketplaceCategories, marketplaceDealsHref, startSellingPageHref } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";

// "Categories" on phones (17.52): a sheet from the bottom of the screen with
// every category as a round icon, then the links that the menu row under the
// header has on wider screens.
//
// Used inside MobileBottomNavigation, a Client Component.

type MarketplaceCategorySheetProps = {
  open: boolean;
  onClose: () => void;
  /** The category the page shows, if any. */
  selectedCategory?: HomeCategoryId;
  onSelectCategory: (category: HomeCategoryId) => void;
};

const links = [
  { label: "Today's Deals", href: marketplaceDealsHref },
  { label: "Best Sellers", href: "/#best-sellers" },
  { label: "New Arrivals", href: "/#new-arrivals" },
  { label: "Sell on Dwadie", href: startSellingPageHref },
];

// ── Styles ───────────────────────────────────────────────────

const categoryGridStyles = "grid grid-cols-4 gap-x-1 gap-y-4 pt-1";
const categoryStyles =
  "group flex w-full flex-col items-center gap-2 rounded-lg px-0.5 py-1 text-center text-[13px] leading-4 " +
  "font-semibold text-balance text-foreground focus-visible:-outline-offset-2";
// The circle. The chosen category's is filled with dark green.
const circleStyles =
  "grid size-15 place-items-center rounded-full border border-order/20 bg-cream text-order " +
  "group-aria-pressed:border-forest group-aria-pressed:bg-forest group-aria-pressed:text-surface";

const linkListStyles = "mt-5 border-t border-border";
const linkStyles =
  "flex min-h-12 items-center justify-between border-b border-border px-1 text-[15px] font-semibold " +
  "text-foreground hover:text-forest focus-visible:-outline-offset-2";

export function MarketplaceCategorySheet({
  open,
  onClose,
  selectedCategory,
  onSelectCategory,
}: MarketplaceCategorySheetProps) {
  function choose(category: HomeCategoryId) {
    onClose();
    onSelectCategory(category);
  }

  return (
    <Modal open={open} onClose={onClose} title="Shop by category" placement="bottom">
      <ul role="list" aria-label="All categories" className={categoryGridStyles}>
        {marketplaceCategories.map((category) => {
          const Icon = category === "All" ? LayoutGrid : categoryIcons[category];
          return (
            <li key={category}>
              <button
                type="button"
                aria-pressed={category === selectedCategory}
                onClick={() => choose(category)}
                className={categoryStyles}
              >
                <span className={circleStyles}>
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                {category === "All" ? "All products" : category}
              </button>
            </li>
          );
        })}
      </ul>

      <ul role="list" aria-label="More ways to shop" className={linkListStyles}>
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} onClick={onClose} className={linkStyles}>
              {label} <ChevronRight aria-hidden="true" className="size-4.5 text-muted-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
