import { ArrowLeft, CheckCheck, MoreVertical, Phone, Plus, Smile, Store } from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import { sampleOrder, sampleOrderTotal, sampleStore } from "@/lib/sample-store";

// "How it works", step 3's picture (3.39): a phone showing the WhatsApp chat
// with the order message the seller receives. Server Component, a drawing
// only: aria-hidden hides it from screen readers, and the step's heading and
// description carry the meaning. The order is the example order from
// lib/sample-store.ts (3.35).

// ── Styles ───────────────────────────────────────────────────

// The phone: 196 × 260px, rounded, 4px near-black frame, soft shadow. The
// screen is light grey, like a chat background. A column with space between,
// so the message box sits at the bottom. 260px tall like the browsing phone,
// so the three step titles sit level (3.50, HWR1).
const phoneStyles =
  "flex h-[260px] w-[196px] flex-col justify-between rounded-[28px] border-[4px] " +
  "border-foreground bg-muted p-2.5 shadow-phone";

// Status bar: time, the camera cut-out, signal. White, with rounded top
// corners, so it joins the white chat header below it.
const statusBarStyles =
  "flex items-center justify-between rounded-t-xl bg-surface px-1.5 pt-0.5 " +
  "text-[7.5px] font-semibold text-foreground";
const cameraStyles = "h-2.5 w-12 rounded-full bg-foreground";

// Chat header: back arrow, the store's round icon and name on the left; call
// and menu icons on the right.
const headerStyles =
  "flex items-center justify-between border-b border-border bg-surface px-1 py-1.5";
const headerLeftStyles = "flex items-center gap-1.5";
const headerIconStyles = "size-2.5 text-foreground/70";
const storeIconStyles =
  "flex size-5 items-center justify-center rounded-full bg-primary text-surface";
const storeNameStyles = "font-heading text-[9px] font-bold text-foreground";
const headerRightStyles = "flex items-center gap-1.5 text-foreground/70";

// The order message: a pale green WhatsApp bubble.
const bubbleStyles =
  "mt-2.5 rounded-xl bg-whatsapp-bubble p-2.5 text-left text-[8.5px] leading-snug " +
  "text-foreground shadow-2xs";
const greetingStyles = "font-medium";
// The order lines, with 6px above them.
const orderLinesStyles = "mt-1.5";
const orderLineStyles = "font-semibold";
const totalStyles = "mt-1.5 font-extrabold";
const noteStyles = "mt-1.5 text-foreground/85";
// Sent time and the two ticks, bottom right.
const sentStyles = "mt-1 flex items-center justify-end gap-0.5 text-[7px] text-primary";
const sentTimeStyles = "text-muted-foreground";

// The message box: a white pill with "Message", then a round green button.
const messageRowStyles = "mt-2 flex items-center gap-1.5";
const messageBoxStyles =
  "flex flex-1 items-center gap-1 rounded-full border border-border bg-surface " +
  "px-2 py-1 text-[8px] text-muted-foreground";
const plusButtonStyles =
  "flex size-5.5 shrink-0 items-center justify-center rounded-full bg-primary text-surface";

export function JourneyChatPhone() {
  return (
    <div aria-hidden="true" className={phoneStyles}>
      {/* Top: status bar, chat header and the order message */}
      <div>
        <div className={statusBarStyles}>
          <span>9:41</span>
          <span className={cameraStyles} />
          <span>5G</span>
        </div>

        <div className={headerStyles}>
          <div className={headerLeftStyles}>
            <ArrowLeft className={headerIconStyles} />
            <span className={storeIconStyles}>
              <Store className="size-2.5" />
            </span>
            <span className={storeNameStyles}>{sampleStore.name}</span>
          </div>
          <div className={headerRightStyles}>
            <Phone className="size-2.5" />
            <MoreVertical className="size-2.5" />
          </div>
        </div>

        <div className={bubbleStyles}>
          <p className={greetingStyles}>Hello! I&apos;d like to order:</p>
          <div className={orderLinesStyles}>
            {sampleOrder.lines.map((line) => (
              <p key={line.product.name} className={orderLineStyles}>
                {line.quantity}x {line.product.name}
              </p>
            ))}
          </div>
          <p className={totalStyles}>Total: {formatCedis(sampleOrderTotal)}</p>
          <p className={noteStyles}>&ldquo;{sampleOrder.message}&rdquo;</p>
          <div className={sentStyles}>
            <span className={sentTimeStyles}>10:42 AM</span>
            <CheckCheck className="size-2.5" />
          </div>
        </div>
      </div>

      {/* Bottom: the message box */}
      <div className={messageRowStyles}>
        <div className={messageBoxStyles}>
          <Smile className="size-2.5" />
          <span>Message</span>
        </div>
        <span className={plusButtonStyles}>
          <Plus className="size-3" />
        </span>
      </div>
    </div>
  );
}
