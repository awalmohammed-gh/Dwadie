import Image from "next/image";
import { MessageCircle, Search, Store } from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import { sampleProducts, sampleStore } from "@/lib/sample-store";

// The hero's front-left picture (3.37): the example store on a phone.
// Server Component, a drawing only: the hero mockup hides the whole drawing
// from screen readers (aria-hidden), so nothing here is read out.
// Where it sits and how wide it is come from HeroProductMockup through className.

type HeroPhoneMockupProps = {
  /** For layout only (position and width), from HeroProductMockup. */
  className?: string;
};

// The four products in the 2 × 2 grid (3.35: the products themselves live in
// lib/sample-store.ts).
const gridProducts = [
  sampleProducts.ankaraDress,
  sampleProducts.kenteTop,
  sampleProducts.kenteTunic,
  sampleProducts.adinkraEarrings,
];

// ── Styles ───────────────────────────────────────────────────

// The phone: very rounded, a 4px near-black frame, white screen, phone shadow.
const phoneStyles =
  "rounded-[28px] border-[4px] border-foreground bg-surface p-2 shadow-phone";

// Status bar: time, the camera cut-out, signal.
const statusBarStyles =
  "flex items-center justify-between px-2 pt-0.5 text-[8px] font-semibold text-foreground";
const cameraStyles = "h-2.5 w-11 rounded-full bg-foreground";

// The browser's address pill, with the store link.
const addressPillStyles =
  "mt-1.5 flex items-center justify-center gap-1 rounded-full bg-muted " +
  "px-2 py-0.5 text-[8px] text-muted-foreground";

// Store header: round green icon, name, description, all centred.
const storeHeaderStyles = "mt-2 flex flex-col items-center text-center";
const storeIconStyles =
  "flex size-7 items-center justify-center rounded-full bg-primary text-surface shadow-2xs";
const storeNameStyles = "mt-1 font-heading text-[11px] font-bold text-foreground";
const storeDescriptionStyles = "text-[7.5px] leading-tight text-muted-foreground";

// Tabs: "Products" is the current one, underlined in green.
const tabsStyles =
  "mt-2 flex items-center justify-around border-b border-border text-[8px] font-semibold";
const currentTabStyles = "border-b-2 border-primary pb-1 text-primary";
const otherTabStyles = "pb-1 text-muted-foreground";

// Product grid: 2 × 2 tiles, each a photo, name and price.
const gridStyles = "mt-2 grid grid-cols-2 gap-1.5";
const tileStyles = "rounded-md bg-background p-1";
const tilePhotoStyles = "relative aspect-square w-full overflow-hidden rounded-xs bg-muted";
const tileNameStyles = "mt-1 truncate text-[7.5px] font-medium text-foreground/85";
const tilePriceStyles = "text-[8px] font-bold text-foreground";

// The green "Order on WhatsApp" bar at the bottom.
const orderButtonStyles =
  "mt-2 flex items-center justify-center gap-1 rounded-full bg-primary py-1.5 " +
  "text-[8.5px] font-bold text-surface";

export function HeroPhoneMockup({ className }: HeroPhoneMockupProps) {
  const phoneClasses = [phoneStyles, className].filter(Boolean).join(" ");

  return (
    <div className={phoneClasses}>
      <div className={statusBarStyles}>
        <span>9:41</span>
        <span className={cameraStyles} />
        <span>5G</span>
      </div>

      <div className={addressPillStyles}>
        <Search className="size-2" />
        <span className="truncate">{sampleStore.link}</span>
      </div>

      <div className={storeHeaderStyles}>
        <div className={storeIconStyles}>
          <Store className="size-3.5" />
        </div>
        <p className={storeNameStyles}>{sampleStore.name}</p>
        <p className={storeDescriptionStyles}>{sampleStore.description}</p>
      </div>

      <div className={tabsStyles}>
        <span className={currentTabStyles}>Products</span>
        <span className={otherTabStyles}>About</span>
        <span className={otherTabStyles}>Reviews</span>
      </div>

      <div className={gridStyles}>
        {gridProducts.map((product) => (
          <div key={product.name} className={tileStyles}>
            <div className={tilePhotoStyles}>
              <Image
                src={product.imageSrc}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <p className={tileNameStyles}>{product.name}</p>
            <p className={tilePriceStyles}>{formatCedis(product.price)}</p>
          </div>
        ))}
      </div>

      <div className={orderButtonStyles}>
        <MessageCircle className="size-2.5" />
        Order on WhatsApp
      </div>
    </div>
  );
}
