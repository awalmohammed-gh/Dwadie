import Image from "next/image";
import { Search, Store } from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import { sampleProducts, sampleStore } from "@/lib/sample-store";

// Pillar 1's picture (3.38): the top of a phone showing the example store,
// cut off at the card's bottom edge (no bottom frame). Server Component, a
// drawing only: aria-hidden hides it from screen readers, and the pillar's
// heading and feature list carry the meaning.
// Its width comes from TwoCorePillarsSection through className.

type PillarStorefrontMockupProps = {
  /** For layout only (width, shrinking), from TwoCorePillarsSection. */
  className?: string;
};

// The two products on screen (3.35: the products themselves live in
// lib/sample-store.ts).
const screenProducts = [sampleProducts.ankaraDress, sampleProducts.kenteTop];

// ── Styles ───────────────────────────────────────────────────

// The phone, cut off at the bottom: rounded top corners, a 4px near-black
// frame on the top and sides only, white screen, medium shadow.
const phoneStyles =
  "rounded-t-[28px] border-x-[4px] border-t-[4px] border-foreground bg-surface " +
  "px-2.5 pt-2 pb-3 shadow-md";

// Status bar: time, the camera cut-out, signal.
const statusBarStyles =
  "flex items-center justify-between px-1.5 text-[8px] font-semibold text-foreground";
const cameraStyles = "h-2.5 w-11 rounded-full bg-foreground";

// The browser's address pill, with the store link.
const addressPillStyles =
  "mt-1.5 flex items-center justify-center gap-1 rounded-full bg-muted " +
  "px-2 py-0.5 text-[8px] text-muted-foreground";

// Store header: round green icon, name, description and town, all centred.
const storeHeaderStyles = "mt-2.5 flex flex-col items-center text-center";
const storeIconStyles =
  "flex size-8 items-center justify-center rounded-full bg-primary text-surface";
const storeNameStyles = "mt-1 font-heading text-xs font-bold text-foreground";
const storeDetailsStyles = "text-[8px] leading-tight text-muted-foreground";

// Tabs: "Shop" is the current one, underlined in green.
const tabsStyles =
  "mt-2.5 flex items-center justify-around border-b border-border text-[8.5px] font-semibold";
const currentTabStyles = "border-b-2 border-primary pb-1 text-primary";
const otherTabStyles = "pb-1 text-muted-foreground";

// Two product tiles side by side: photo, name, price.
const gridStyles = "mt-2 grid grid-cols-2 gap-2";
const tilePhotoStyles = "relative aspect-square w-full overflow-hidden rounded-md bg-muted";
const tileNameStyles = "mt-1 truncate text-[8px] text-foreground/85";
const tilePriceStyles = "text-[8.5px] font-bold text-foreground";

export function PillarStorefrontMockup({ className }: PillarStorefrontMockupProps) {
  const phoneClasses = [phoneStyles, className].filter(Boolean).join(" ");

  return (
    <div aria-hidden="true" className={phoneClasses}>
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
          <Store className="size-4" />
        </div>
        <p className={storeNameStyles}>{sampleStore.name}</p>
        <p className={storeDetailsStyles}>
          {sampleStore.description}
          <br />
          {sampleStore.location}
        </p>
      </div>

      <div className={tabsStyles}>
        <span className={currentTabStyles}>Shop</span>
        <span className={otherTabStyles}>About</span>
        <span className={otherTabStyles}>Orders</span>
      </div>

      <div className={gridStyles}>
        {screenProducts.map((product) => (
          <div key={product.name}>
            <div className={tilePhotoStyles}>
              <Image
                src={product.imageSrc}
                alt=""
                fill
                sizes="84px"
                className="object-cover"
              />
            </div>
            <p className={tileNameStyles}>{product.name}</p>
            <p className={tilePriceStyles}>{formatCedis(product.price)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
