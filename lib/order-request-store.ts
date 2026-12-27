import type { CheckoutValues, OptionsByProduct } from "@/lib/checkout";
import type { ShopOrder } from "@/lib/types";

// The last order a shopper sent from a checkout, for the page they see
// afterwards: /scentatelier/order for a store's own checkout, /order for the
// marketplace's (18.4). It is kept only while the website is open: nothing is
// saved, so a refresh forgets it.
//
// TEMPORARY until the backend, which will keep every order and say where it
// has got to.

export type OrderRequest = {
  /** Written in the WhatsApp message too, so both sides mean the same order. */
  reference: string;
  /** When it was written out in WhatsApp, as an ISO date. */
  writtenAt: string;
  /** When the shopper said they had pressed send there, as an ISO date. The
      website can't see it, so it asks. Undefined until then. */
  sentAt?: string;
  /** One order for each shop. A store's own checkout has only one. */
  orders: ShopOrder[];
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  customer: CheckoutValues;
  /** False for "Buy now", which never touched the bag. */
  isFromBag: boolean;
};

let lastRequest: OrderRequest | undefined;

/** The parts showing the order, told when there is a new one. */
const listeners = new Set<() => void>();

export function readOrderRequest(): OrderRequest | undefined {
  return lastRequest;
}

/** The server never has one. */
export function readServerOrderRequest(): undefined {
  return undefined;
}

/** Starts telling a part about new orders, and returns how to stop. */
export function subscribeToOrderRequest(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function keepOrderRequest(request: OrderRequest): void {
  lastRequest = request;
  for (const listener of listeners) {
    listener();
  }
}

/** The shopper says they have pressed send in WhatsApp. */
export function markOrderSent(sentAt: string): void {
  if (lastRequest !== undefined) {
    keepOrderRequest({ ...lastRequest, sentAt });
  }
}

/** Letters and digits that can't be mistaken for each other: no 0, O, 1 or I. */
const referenceCharacters = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const referenceLength = 6;

function newReference(): string {
  const numbers = crypto.getRandomValues(new Uint8Array(referenceLength));
  const characters = [...numbers].map(
    (number) => referenceCharacters[number % referenceCharacters.length],
  );
  return `DW-${characters.join("")}`;
}

/** A short name for an order, e.g. "DW-7K3MQ9". Sending the same order again
    keeps its name, so the store can see it is not a second one. */
export function orderReferenceFor(orders: ShopOrder[], customer: CheckoutValues): string {
  const lastWritten = JSON.stringify([lastRequest?.orders, lastRequest?.customer]);
  const isSameOrder = lastWritten === JSON.stringify([orders, customer]);
  return isSameOrder && lastRequest !== undefined ? lastRequest.reference : newReference();
}
