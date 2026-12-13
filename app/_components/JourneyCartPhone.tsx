import Image from "next/image";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import { sampleOrder, sampleOrderTotal } from "@/lib/sample-store";

// "How it works", step 2's picture (3.39): a phone showing the cart, its
// total and the "Order on WhatsApp" button. Server Component, a drawing only:
// aria-hidden hides it from screen readers, and the step's heading and
// description carry the meaning. The cart is the example order from
// lib/sample-store.ts (3.35).

// ── Styles ───────────────────────────────────────────────────

// The phone: 196 × 260px, rounded, 4px near-black frame, white screen, soft
// shadow. A column with space between, so the total and button sit at the
// bottom. 260px tall like the browsing phone, so the three step titles sit
// level (3.50, HWR1).
const phoneStyles =
  "flex h-[260px] w-[196px] flex-col justify-between rounded-[28px] border-[4px] " +
  "border-foreground bg-surface p-2.5 shadow-phone";

// Status bar: time, the camera cut-out, signal.
const statusBarStyles =
  "flex items-center justify-between px-1.5 text-[7.5px] font-semibold text-foreground";
const cameraStyles = "h-2.5 w-12 rounded-full bg-foreground";

// Cart header: a back arrow and "Your Cart", a line underneath.
const headerStyles = "mt-2 flex items-center gap-4 border-b border-border px-1 pb-1.5";
const backIconStyles = "size-3 text-foreground/70";
const headerTitleStyles = "font-heading text-[10px] font-bold text-foreground";

// One row per item in the cart: photo, then name and price.
const itemListStyles = "mt-2.5 space-y-2.5 text-left";
const itemStyles = "flex items-center gap-2";
const itemPhotoStyles = "relative size-9 shrink-0 overflow-hidden rounded-md bg-muted";
const itemTextStyles = "min-w-0";
const itemNameStyles = "truncate text-[8px] font-medium text-foreground";
const itemPriceStyles = "text-[8.5px] font-bold text-foreground";

// Bottom: a line, the total, then the WhatsApp button.
const footerStyles = "border-t border-border pt-2";
const totalRowStyles = "flex items-center justify-between px-0.5 text-[9px]";
const totalLabelStyles = "text-muted-foreground";
const totalAmountStyles = "font-heading text-[11px] font-extrabold text-foreground";
// The drawn "Order on WhatsApp" button: round ends, dark green.
const orderButtonStyles =
  "mt-2 flex items-center justify-center gap-1 rounded-full bg-primary py-1.5 " +
  "text-[8.5px] font-bold text-surface";

export function JourneyCartPhone() {
  return (
    <div aria-hidden="true" className={phoneStyles}>
      {/* Top: status bar, header and the items */}
      <div>
        <div className={statusBarStyles}>
          <span>9:41</span>
          <span className={cameraStyles} />
          <span>5G</span>
        </div>

        <div className={headerStyles}>
          <ArrowLeft className={backIconStyles} />
          <span className={headerTitleStyles}>Your Cart</span>
        </div>

        <div className={itemListStyles}>
          {sampleOrder.lines.map((line) => (
            <div key={line.product.name} className={itemStyles}>
              <div className={itemPhotoStyles}>
                <Image
                  src={line.product.imageSrc}
                  alt=""
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div className={itemTextStyles}>
                <p className={itemNameStyles}>{line.product.name}</p>
                <p className={itemPriceStyles}>{formatCedis(line.product.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: the total and the button */}
      <div className={footerStyles}>
        <div className={totalRowStyles}>
          <span className={totalLabelStyles}>Total</span>
          <span className={totalAmountStyles}>{formatCedis(sampleOrderTotal)}</span>
        </div>
        <div className={orderButtonStyles}>
          <MessageCircle className="size-2.5" />
          Order on WhatsApp
        </div>
      </div>
    </div>
  );
}
