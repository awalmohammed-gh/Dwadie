import type { ReactNode } from "react";
import { Store, Truck, Wallet } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

// Under the hero (17.42): four short points about how buying on Dwadie works.
//   phones       a row to swipe through (17.51): a round icon, its words under it
//   from 640px   a cream strip, two by two
//   from 1024px  the strip, all on one line

const iconStyles = "size-6.5 shrink-0 text-order sm:size-5";

const points: { icon: ReactNode; text: string }[] = [
  { icon: <Truck aria-hidden="true" className={iconStyles} />, text: "Delivery agreed with the seller" },
  { icon: <WhatsAppIcon className={iconStyles} />, text: "Order on WhatsApp, no account" },
  { icon: <Wallet aria-hidden="true" className={iconStyles} />, text: "Pay the seller directly" },
  { icon: <Store aria-hidden="true" className={iconStyles} />, text: "Independent Ghanaian stores" },
];

// On phones the row reaches both edges of the screen, so the next point shows
// at the side. A swipe always stops at a point, one at a time (snap), and one
// at the end doesn't move the page (overscroll-x-none). On a wide phone the
// points share the width, and there is nothing to swipe.
const phoneRowStyles =
  "max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-4 max-sm:gap-1.5 max-sm:overflow-x-auto " +
  "max-sm:overscroll-x-none max-sm:px-4 max-sm:[scrollbar-width:none]";
const stripStyles =
  "sm:grid sm:grid-cols-2 sm:gap-x-4 sm:gap-y-3 sm:rounded-xl sm:bg-cream sm:px-5 sm:py-4 " +
  "lg:flex lg:min-h-13 lg:items-center lg:justify-between lg:px-6 lg:py-3 xl:px-10";

const pointStyles =
  "flex font-semibold text-foreground " +
  "max-sm:min-w-31 max-sm:flex-1 max-sm:snap-start max-sm:snap-always max-sm:flex-col max-sm:items-center max-sm:text-center " +
  "max-sm:text-[13px] max-sm:leading-4.5 max-sm:text-balance " +
  "sm:items-center sm:gap-2.5 sm:text-sm lg:whitespace-nowrap lg:max-xl:text-[13px]";
// The circle, on phones only. From 640px its box is not drawn (contents).
const circleStyles =
  "mb-2.5 grid size-16 place-items-center rounded-full border border-order/20 bg-cream sm:contents";

export function MarketplaceTrustStrip() {
  return (
    <ul aria-label="How buying works" className={`${phoneRowStyles} ${stripStyles}`}>
      {points.map(({ icon, text }) => (
        <li key={text} className={pointStyles}>
          <span className={circleStyles}>{icon}</span>
          {text}
        </li>
      ))}
    </ul>
  );
}
