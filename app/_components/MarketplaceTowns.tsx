import Image from "next/image";
import { homeTowns } from "@/lib/marketplace";
import type { HomeBusinessCard } from "@/lib/types";

// "Shop by Region / Town": a photo for each place with stores on Dwadie
// (17.30, 17.42). Choosing one shows its stores and products, the same as
// choosing it in the header.

type MarketplaceTownsProps = {
  stores: HomeBusinessCard[];
  onChoose: (town: string) => void;
};

// ── Styles ───────────────────────────────────────────────────

// Two to a row on phones, all four from 768px.
const gridStyles = "mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-6";

const tileStyles =
  "group relative isolate flex h-full min-h-34 w-full flex-col justify-end overflow-hidden rounded-xl " +
  "bg-foreground p-4 text-left text-surface focus-visible:outline-primary lg:min-h-42";
const photoStyles =
  "-z-20 object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none";

// Near black rising from the bottom, so the white words are easy to read.
const shadeStyles =
  "absolute inset-0 -z-10 bg-linear-to-t from-foreground from-5% via-foreground/65 via-40% to-transparent to-85%";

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
            <Image src={photo} alt="" fill sizes="(min-width: 768px) 340px, 60vw" className={photoStyles} />
            <span aria-hidden="true" className={shadeStyles} />
            <span className="font-heading text-lg leading-tight font-bold lg:text-xl">{name}</span>{" "}
            <span className="mt-0.5 text-[13px] text-surface/90">{storeCountText(storeCount)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
