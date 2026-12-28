import Image from "next/image";
import { homeTowns } from "@/lib/marketplace";
import type { HomeBusinessCard } from "@/lib/types";

// "Shop by town": a photo, name and number of stores for each place with
// stores on Dwadie (17.30, 17.63). Choosing one shows its stores and products, the same as
// choosing it in the header.

type MarketplaceTownsProps = {
  stores: HomeBusinessCard[];
  onChoose: (town: string) => void;
};

// ── Styles ───────────────────────────────────────────────────

// Two to a row on phones, all four from 768px.
const gridStyles = "mt-4 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4 lg:mt-5 lg:gap-x-5";

const photoStyles = "relative block aspect-[16/9] overflow-hidden rounded-md bg-cream";
const nameStyles =
  "mt-2.5 block text-[15px] leading-snug font-semibold text-foreground group-hover:underline group-hover:underline-offset-4";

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
          <button type="button" onClick={() => onChoose(name)} className="group block w-full rounded-md text-left">
            <span className={photoStyles}>
              <Image src={photo} alt="" fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover" />
            </span>
            <span className={nameStyles}>{name}</span>{" "}
            <span className="block text-[13px] text-muted-foreground">{storeCountText(storeCount)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
