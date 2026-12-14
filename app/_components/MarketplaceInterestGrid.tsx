import Image from "next/image";
import type {
  HomeCategoryId,
  HomeInterest,
} from "@/lib/types";

type MarketplaceInterestGridProps = {
  interests: HomeInterest[];
  onSelectInterest: (category: Exclude<HomeCategoryId, "All">) => void;
};

export function MarketplaceInterestGrid({
  interests,
  onSelectInterest,
}: MarketplaceInterestGridProps) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {interests.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelectInterest(item.category)}
          className="group relative aspect-[6/5] w-full overflow-hidden rounded-xl bg-muted text-left focus-visible:outline-primary"
        >
          <Image
            src={item.imageSrc}
            alt={`${item.titleLine1} ${item.titleLine2}`}
            fill
            sizes="(min-width: 1024px) 196px, (min-width: 640px) 31vw, 46vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,24,21,0)_35%,rgba(17,24,21,0.78)_100%)]"
          />
          <span className="absolute right-3 bottom-3 left-3 font-heading text-xs font-bold leading-snug text-surface sm:text-[13.5px]">
            <span className="block">{item.titleLine1}</span>
            <span className="block">{item.titleLine2}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
