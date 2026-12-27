"use client";

import { Check, Handshake, MessageCircle, PackageSearch } from "lucide-react";
import { ReceiptDetails } from "@/components/checkout/ReceiptDetails";
import {
  NoSentOrder,
  SentOrderMessage,
  type SentOrderMessageStyles,
} from "@/components/checkout/SentOrderMessage";
import { useSentOrder } from "@/components/checkout/useSentOrder";
import { ProductImage } from "@/components/marketplace/ProductImage";
import {
  freshButtonStyles,
  freshOutlineStyles,
  freshPageHeadingStyles,
} from "@/components/store-website/fresh/freshStyles";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { cartSubtotal, itemTotal } from "@/lib/cart";
import { itemOptionText } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { orderTime, type OrderStep, type ReceiptDetail } from "@/lib/order-receipt";
import type { OrderRequest } from "@/lib/order-request-store";
import type { CartShop, ShopOrder } from "@/lib/types";

// The page after a Fresh store's checkout, at /kofissnacks/order (18.4): what
// happens next, beside the paper slip that goes in the basket, with its torn
// edge.
//
// Client Component: it reads the order that was just sent (useSentOrder).

// ── Styles ───────────────────────────────────────────────────

const messageStyles: SentOrderMessageStyles = {
  heading: `${freshPageHeadingStyles} text-balance`,
  text: "mt-3 max-w-[34rem] text-base leading-7 text-foreground/85 lg:text-lg lg:leading-8",
  buttons: "mt-6 grid gap-3 sm:flex sm:flex-wrap",
  mainButton: freshButtonStyles,
  secondButton: freshOutlineStyles,
  note: "mt-4 max-w-[34rem] text-[15px] leading-6 text-foreground/80",
  link: "font-bold text-store-primary underline underline-offset-4",
};

const layoutStyles =
  "grid gap-9 py-8 lg:grid-cols-[minmax(0,1fr)_27rem] lg:items-start lg:gap-14 lg:py-14 xl:gap-20";

// The steps: a round-cornered tile with an icon for each.
const stepIcons = [MessageCircle, PackageSearch, Handshake];
const stepStyles = "flex items-center gap-4 rounded-2xl px-4 py-4 sm:px-5";
const stepTileStyles = "grid size-12 shrink-0 place-items-center rounded-xl";
const stepColours = {
  done: { row: "", tile: "bg-store-primary text-surface" },
  now: { row: "bg-store-band", tile: "bg-surface text-store-primary" },
  later: { row: "", tile: "bg-store-band/60 text-store-primary" },
};

// The basket's colour, with the white slip on it. The slip's lower edge is
// cut into small points.
const basketStyles = "rounded-2xl bg-store-band p-4 sm:p-6";
const slipStyles =
  "bg-surface px-4 pt-6 pb-9 sm:px-6 rounded-t-xl " +
  "[mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%/16px_100%]";
const slipPartStyles = "mt-5 border-t-2 border-dashed border-store-primary/20 pt-5";
const rowStyles = "flex items-baseline justify-between gap-4";

export function FreshOrder({ shop }: { shop: CartShop }) {
  const sent = useSentOrder(shop.slug);
  const [order] = sent?.request.orders ?? [];
  const shopHref = `${shop.href}/shop`;

  if (sent === undefined || order === undefined) {
    return (
      <StoreContainer className="py-16 lg:py-24">
        <NoSentOrder shopName={shop.name} shopHref={shopHref} styles={messageStyles} />
      </StoreContainer>
    );
  }

  return (
    <StoreContainer className={layoutStyles}>
      <div>
        <SentOrderMessage sent={sent} shopHref={shopHref} cartName="basket" styles={messageStyles} />
        <Steps steps={sent.steps} />
      </div>
      <Slip order={order} request={sent.request} details={sent.details} />
    </StoreContainer>
  );
}

function Steps({ steps }: { steps: OrderStep[] }) {
  return (
    <ol role="list" className="mt-8 grid max-w-[38rem] gap-1 max-sm:-mx-4 sm:-mx-5 lg:mt-10">
      {steps.map(({ title, text, state }, index) => {
        const Icon = stepIcons[index] ?? MessageCircle;
        return (
          <li
            key={title}
            aria-current={state === "now" ? "step" : undefined}
            className={`${stepStyles} ${stepColours[state].row}`}
          >
            <span className={`${stepTileStyles} ${stepColours[state].tile}`}>
              {state === "done" && <Check aria-label="Done" strokeWidth={3} className="size-6" />}
              {state !== "done" && <Icon aria-hidden="true" className="size-6" />}
            </span>
            <div>
              <p className="font-heading text-base leading-6 font-bold">{title}</p>
              <p className="text-[15px] leading-6 text-foreground/80">{text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

type SlipProps = {
  order: ShopOrder;
  request: OrderRequest;
  details: ReceiptDetail[];
};

function Slip({ order, request, details }: SlipProps) {
  const { shop, items } = order;

  return (
    <section aria-labelledby="slip-heading" className={basketStyles}>
      <div className={slipStyles}>
        <div className={rowStyles}>
          <h2 id="slip-heading" className="font-heading text-xl font-extrabold">
            Your order
          </h2>
          <p className="font-bold text-store-primary tabular-nums">
            <span className="sr-only">Order number: </span>
            {request.reference}
          </p>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">{orderTime(request.writtenAt)}</p>

        <ul role="list" className={`${slipPartStyles} space-y-3.5`}>
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <ProductImage
                src={item.imageSrc}
                alt=""
                sizes="44px"
                className="size-11! shrink-0 rounded-lg"
              />
              <p className="min-w-0 flex-1 text-[15px] leading-5 font-semibold">
                {item.quantity} x {item.productName}
                <span className="block text-sm font-normal text-muted-foreground">
                  {itemOptionText(request.productOptions, shop.slug, item)}
                </span>
              </p>
              <p className="shrink-0 text-[15px] tabular-nums">{formatCedis(itemTotal(item))}</p>
            </li>
          ))}
        </ul>
        <p className={`${slipPartStyles} ${rowStyles} font-heading text-lg font-extrabold`}>
          <span>Items total</span>
          <span className="tabular-nums">{formatCedis(cartSubtotal(items))}</span>
        </p>

        <ReceiptDetails
          details={details}
          className={`${slipPartStyles} space-y-3.5 text-[15px] leading-6`}
          nameClassName="text-sm font-bold text-store-primary"
        />
      </div>
    </section>
  );
}
