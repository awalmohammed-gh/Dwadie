import Image from "next/image";
import Link from "next/link";
import { marketplacePageHref } from "@/lib/marketplace";
import type { HomeCategoryId } from "@/lib/types";

type CategoryTile = {
  label: string;
  image: string;
} & ({ category: Exclude<HomeCategoryId, "All"> } | { href: string });

const tiles: CategoryTile[] = [
  { label: "Fashion", category: "Fashion", image: "/images/landing/product-ankara-dress.jpg" },
  { label: "Beauty & Skincare", category: "Beauty", image: "/images/marketplace/prod-shea-butter.jpg" },
  { label: "Food & Drinks", category: "Food & Drinks", image: "/images/marketplace/prod-jollof-pack.jpg" },
  { label: "Electronics", category: "Electronics", image: "/images/templates/tech/prod-laptop.jpg" },
  { label: "Home & Living", category: "Home & Living", image: "/images/marketplace/interest-home.jpg" },
  { label: "Arts & Crafts", category: "Arts & Crafts", image: "/images/marketplace/prod-woven-basket.jpg" },
  { label: "Gadgets", href: `${marketplacePageHref}?q=gadgets`, image: "/images/marketplace/prod-wireless-earbuds.jpg" },
  { label: "Groceries", category: "Groceries", image: "/images/templates/fresh/cat-fruits.jpg" },
];

type MarketplaceInterestGridProps = {
  onSelectInterest: (category: Exclude<HomeCategoryId, "All">) => void;
};

const tileStyles = "group flex h-full flex-col overflow-hidden rounded-xl border border-[#f3eadb] bg-[#f8efe1] text-center hover:border-primary/40";

export function MarketplaceInterestGrid({ onSelectInterest }: MarketplaceInterestGridProps) {
  return (
    <ul className="mt-3 grid grid-cols-2 gap-2.5 min-[420px]:grid-cols-4 lg:grid-cols-8 lg:gap-3">
      {tiles.map((tile) => {
        const content = (
          <>
            <span className="relative block aspect-[1.8] w-full overflow-hidden">
              <Image src={tile.image} alt="" fill sizes="(min-width: 1280px) 144px, (min-width: 1024px) 12vw, (min-width: 420px) 24vw, 48vw" className="object-cover transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none" />
            </span>
            <span className="flex min-h-8 w-full flex-1 items-center justify-center px-1.5 py-1.5 text-xs leading-tight font-bold text-primary">
              {tile.label}
            </span>
          </>
        );

        return (
          <li key={tile.label}>
            {"category" in tile ? (
              <button type="button" className={`${tileStyles} w-full`} onClick={() => onSelectInterest(tile.category)}>{content}</button>
            ) : (
              <Link href={tile.href} className={tileStyles}>{content}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
