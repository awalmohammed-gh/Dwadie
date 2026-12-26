import type { ReactNode } from "react";
import { Store, Users } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

// The sand strip under the hero: three points about how Dwadie works. One
// under another on phones, side by side with thin lines between from 768px.

const iconStyles = "size-7 shrink-0 text-forest";

const points: { icon: ReactNode; title: string; description: string }[] = [
  {
    icon: <WhatsAppIcon className={iconStyles} />,
    title: "Order on WhatsApp",
    description: "Chat with sellers to buy easily",
  },
  {
    icon: <Store aria-hidden="true" className={iconStyles} />,
    title: "Shop local sellers",
    description: "Discover unique products from Ghanaian businesses",
  },
  {
    icon: <Users aria-hidden="true" className={iconStyles} />,
    title: "Contact sellers directly",
    description: "Ask questions, confirm details, and order on WhatsApp",
  },
];

const listStyles =
  "grid gap-5 rounded-xl bg-sand px-5 py-6 " +
  "md:grid-cols-[0.8fr_1fr_1fr] md:gap-0 md:divide-x md:divide-primary/20 md:px-0 md:py-6";

export function MarketplaceTrustStrip() {
  return (
    <ul aria-label="Shopping on Dwadie" className={listStyles}>
      {points.map(({ icon, title, description }) => (
        <li key={title} className="flex items-center gap-3.5 md:justify-center md:px-4">
          {icon}
          <div>
            <p className="text-sm leading-tight font-bold text-foreground">{title}</p>
            <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
