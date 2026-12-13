import Image from "next/image";
import { Menu } from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import { sampleProducts, sampleStore } from "@/lib/sample-store";

// "How it works", step 1's picture (3.39): a phone showing the example store,
// with "Add to Cart" buttons. Server Component, a drawing only: aria-hidden
// hides it from screen readers, and the step's heading and description carry
// the meaning. The products come from lib/sample-store.ts (3.35).

// ── Styles ───────────────────────────────────────────────────

// The phone: 196px wide, rounded, 4px near-black frame, white screen, soft
// shadow. Its height follows what's on screen.
const phoneStyles =
  "w-[196px] rounded-[28px] border-[4px] border-foreground bg-surface p-2.5 shadow-phone";

// Status bar: time, the camera cut-out, signal.
const statusBarStyles =
  "flex items-center justify-between px-1.5 text-[7.5px] font-semibold text-foreground";
const cameraStyles = "h-2.5 w-12 rounded-full bg-foreground";

// The store's top bar: its name and a menu icon, a line underneath.
const topBarStyles = "mt-2 flex items-center justify-between border-b border-border px-1 pb-1.5";
const storeNameStyles = "font-heading text-[10px] font-bold text-foreground";
const menuIconStyles = "size-3 text-foreground/70";

// Two product tiles side by side: photo, name, then a price or a button.
const gridStyles = "mt-2 grid grid-cols-2 gap-2 text-left";
const tilePhotoStyles = "relative aspect-square w-full overflow-hidden rounded-md bg-muted";
const tileNameStyles = "mt-1 truncate text-[7.5px] font-medium text-foreground";
const priceStyles = "text-[8px] font-bold text-foreground";

// The drawn "Add to Cart" button: full width, dark green.
const addToCartStyles =
  "mt-1 flex w-full items-center justify-center rounded-sm bg-primary py-0.5 " +
  "text-[7.5px] font-semibold text-surface";

// A third product underneath, as a row on a cream panel: photo on the left,
// name, price and button on the right.
const rowStyles = "mt-2 flex items-center gap-2 rounded-md bg-background p-1.5 text-left";
const rowPhotoStyles = "relative size-12 shrink-0 overflow-hidden rounded-sm bg-muted";
const rowTextStyles = "min-w-0 flex-1";
const rowNameStyles = "truncate text-[7.5px] font-medium text-foreground";

export function JourneyBrowsePhone() {
  const { ankaraDress, kenteTunic, kenteTop } = sampleProducts;

  return (
    <div aria-hidden="true" className={phoneStyles}>
      <div className={statusBarStyles}>
        <span>9:41</span>
        <span className={cameraStyles} />
        <span>5G</span>
      </div>

      <div className={topBarStyles}>
        <span className={storeNameStyles}>{sampleStore.name}</span>
        <Menu className={menuIconStyles} />
      </div>

      <div className={gridStyles}>
        {/* Left tile: shows the price */}
        <div>
          <div className={tilePhotoStyles}>
            <Image src={ankaraDress.imageSrc} alt="" fill sizes="80px" className="object-cover" />
          </div>
          <p className={tileNameStyles}>{ankaraDress.name}</p>
          <p className={priceStyles}>{formatCedis(ankaraDress.price)}</p>
        </div>

        {/* Right tile: shows the button */}
        <div>
          <div className={tilePhotoStyles}>
            <Image src={kenteTunic.imageSrc} alt="" fill sizes="80px" className="object-cover" />
          </div>
          <p className={tileNameStyles}>{kenteTunic.name}</p>
          <span className={addToCartStyles}>Add to Cart</span>
        </div>
      </div>

      <div className={rowStyles}>
        <div className={rowPhotoStyles}>
          <Image src={kenteTop.imageSrc} alt="" fill sizes="48px" className="object-cover" />
        </div>
        <div className={rowTextStyles}>
          <p className={rowNameStyles}>{kenteTop.name}</p>
          <p className={priceStyles}>{formatCedis(kenteTop.price)}</p>
          <span className={addToCartStyles}>Add to Cart</span>
        </div>
      </div>
    </div>
  );
}
