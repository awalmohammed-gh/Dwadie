import { useSyncExternalStore } from "react";
import { takeOutOrdered } from "@/lib/cart-store";
import { checkoutOrderUrl, orderChatUrl } from "@/lib/checkout";
import { orderSteps, receiptDetails, type OrderStep, type ReceiptDetail } from "@/lib/order-receipt";
import {
  markOrderSent,
  readOrderRequest,
  readServerOrderRequest,
  subscribeToOrderRequest,
  type OrderRequest,
} from "@/lib/order-request-store";

// The order a shopper has just written out in WhatsApp, for the page after
// checkout (18.4): the marketplace's and every template's own.
//
// The website can't see whether the message was sent, so the shopper says so
// (confirmSent). Only then do the ordered items leave the cart.
//
// A React hook, used by Client Components.

export type SentOrder = {
  request: OrderRequest;
  /** The shopper says they have pressed send in WhatsApp. */
  isSent: boolean;
  steps: OrderStep[];
  details: ReceiptDetail[];
  /** WhatsApp with the whole order written out. */
  orderHref?: string;
  /** The chat about the order, once it is sent. */
  chatHref?: string;
  confirmSent: () => void;
};

/** The order, or undefined when there is none to show. A store's own page only
    shows an order to that store. */
export function useSentOrder(storeSlug?: string): SentOrder | undefined {
  const request = useSyncExternalStore(
    subscribeToOrderRequest,
    readOrderRequest,
    readServerOrderRequest,
  );
  if (request === undefined) {
    return undefined;
  }

  const { orders, customer, reference, isFromBag, sentAt } = request;
  const isForStore = orders.every(({ shop }) => shop.slug === storeSlug);
  if (storeSlug !== undefined && !isForStore) {
    return undefined;
  }

  return {
    request,
    isSent: sentAt !== undefined,
    steps: orderSteps(request),
    details: receiptDetails(request),
    orderHref: checkoutOrderUrl(orders, customer, reference),
    chatHref: orderChatUrl(orders, reference),
    confirmSent: () => {
      if (isFromBag) {
        takeOutOrdered(orders);
      }
      markOrderSent(new Date().toISOString());
    },
  };
}
