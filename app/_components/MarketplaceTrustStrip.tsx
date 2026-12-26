import { Headset, MessageCircle, Store, Truck } from "lucide-react";

const trustItems = [
  { icon: MessageCircle, title: "Order on WhatsApp", description: "Chat before you buy" },
  { icon: Truck, title: "Delivery Options", description: "Arrange with your vendor" },
  { icon: Headset, title: "Vendor Support", description: "Ask the shop directly" },
  { icon: Store, title: "Local Businesses", description: "Shop across Ghana" },
];

export function MarketplaceTrustStrip() {
  return (
    <ul aria-label="Shopping on Dwadie" className="grid grid-cols-2 gap-x-2 gap-y-3 rounded-2xl bg-[#faf2e6] px-3 py-4 sm:px-5 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#ece2d3]">
      {trustItems.map(({ icon: Icon, title, description }) => (
        <li key={title} className="flex items-center gap-2 md:justify-center md:px-2 lg:gap-3">
          <Icon aria-hidden="true" className="size-5 shrink-0 text-primary lg:size-7" />
          <div className="min-w-0">
            <p className="text-xs leading-tight font-extrabold text-foreground">{title}</p>
            <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
