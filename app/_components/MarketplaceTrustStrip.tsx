import type { ReactNode } from "react";
import { Store, Truck, Wallet } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

// The cream strip under the hero (17.42): four short points about how buying
// on Dwadie works. Two by two on phones, one row from 1024px.

const iconStyles = "size-5 shrink-0 text-order";

const points: { icon: ReactNode; text: string }[] = [
  { icon: <Truck aria-hidden="true" className={iconStyles} />, text: "Delivery agreed with the seller" },
  { icon: <WhatsAppIcon className={iconStyles} />, text: "Order on WhatsApp, no account" },
  { icon: <Wallet aria-hidden="true" className={iconStyles} />, text: "Pay the seller directly" },
  { icon: <Store aria-hidden="true" className={iconStyles} />, text: "Independent Ghanaian stores" },
];

const listStyles =
  "grid gap-x-4 gap-y-3 rounded-xl bg-cream px-5 py-4 sm:grid-cols-2 " +
  "lg:flex lg:min-h-13 lg:items-center lg:justify-between lg:px-6 lg:py-3 xl:px-10";

export function MarketplaceTrustStrip() {
  return (
    <ul aria-label="How buying works" className={listStyles}>
      {points.map(({ icon, text }) => (
        <li key={text} className="flex items-center gap-2.5 text-sm font-semibold text-foreground lg:whitespace-nowrap lg:max-xl:text-[13px]">
          {icon} {text}
        </li>
      ))}
    </ul>
  );
}
