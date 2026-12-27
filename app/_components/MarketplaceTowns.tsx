import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { homeTowns } from "@/lib/marketplace";
import type { HomeBusinessCard } from "@/lib/types";

// "Shop by town": a photo for each town with stores on Dwadie (17.30).
// Choosing one shows that town's stores and products, the same as choosing it
// in the header.

type MarketplaceTownsProps = {
  stores: HomeBusinessCard[];
  onChoose: (town: string) => void;
};

// ── Styles ───────────────────────────────────────────────────

// Two to a row on phones. In one row from 768px, the first town twice as wide.
const gridStyles = "mt-4 grid grid-cols-2 gap-3 md:grid-cols-[2fr_1fr_1fr_1fr] lg:mt-5 xl:gap-4";

const tileStyles =
  "group relative isolate flex h-full min-h-40 w-full flex-col justify-end overflow-hidden rounded-2xl " +
  "bg-forest p-4 text-left text-surface focus-visible:outline-primary lg:min-h-56 lg:p-5";
const photoStyles =
  "-z-20 object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none";

// Dark green rising from the bottom, so the white words are easy to read.
const shadeStyles = "absolute inset-0 -z-10 bg-linear-to-t from-[#022518] from-5% via-[#022518]/60 via-35% to-transparent to-75%";

function storeCountText(count: number): string {
  return count === 1 ? "1 store" : `${count} stores`;
}

export function MarketplaceTowns({ stores, onChoose }: MarketplaceTownsProps) {
  const towns = homeTowns
    .map((town) => ({
      ...town,
      storeCount: stores.filter(({ location }) => location === town.name).length,
    }))
    .filter(({ storeCount }) => storeCount > 0);

  return (
    <ul className={gridStyles}>
      {towns.map(({ name, photo, storeCount }) => (
        <li key={name}>
          <button type="button" onClick={() => onChoose(name)} className={tileStyles}>
            <Image src={photo} alt="" fill sizes="(min-width: 768px) 480px, 100vw" className={photoStyles} />
            <span aria-hidden="true" className={shadeStyles} />
            <span className="font-heading text-xl leading-tight font-extrabold tracking-[-0.02em] lg:text-2xl">{name}</span>{" "}
            <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold">
              {storeCountText(storeCount)} <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
