import {
  formatGpsAddress,
  questionsAsked,
  runsOutNames,
  type CheckoutValues,
} from "@/lib/checkout";
import { formatWhatsAppNumber } from "@/lib/onboarding";
import type { OrderRequest } from "@/lib/order-request-store";
import type { ShopOrder } from "@/lib/types";

// The words on the page after checkout (18.4): who the order is for, what
// happens next, and the details on the receipt. Every template shows the same
// words in its own design.
//
// Plain functions with no React.

/** Who the shopper waits for: "Ama's Fashion", or "2 vendors". */
export function vendorsName(orders: ShopOrder[]): string {
  const [firstOrder] = orders;
  if (firstOrder !== undefined && orders.length === 1) {
    return firstOrder.shop.name;
  }
  return `${orders.length} vendors`;
}

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

/** "27 December 2026 at 22:21", in the shopper's own time. */
export function orderTime(isoDate: string): string {
  return timeFormat.format(new Date(isoDate));
}

// ── What happens next ────────────────────────────────────────

export type OrderStep = {
  title: string;
  text: string;
  state: "done" | "now" | "later";
};

/** The three steps of every order. The website only knows what the shopper
    says, so the second step stays open: the shop confirms in the chat. */
export function orderSteps({ orders, customer, sentAt }: OrderRequest): OrderStep[] {
  const isDelivery = customer.deliveryMethod === "delivery";
  const isOneShop = orders.length === 1;
  const isSent = sentAt !== undefined;

  let reply = isDelivery ? "the delivery fee and how to pay" : "how to pay, and where to collect";
  reply = isOneShop ? `It replies with ${reply}.` : `You get a reply with ${reply}.`;

  return [
    {
      title: isSent ? "You sent the order" : "You press send in WhatsApp",
      text: isSent ? orderTime(sentAt) : "The order is already written out.",
      state: isSent ? "done" : "now",
    },
    {
      title: isOneShop ? "The shop checks the items" : "The vendors check the items",
      text: reply,
      state: isSent ? "now" : "later",
    },
    {
      title: isOneShop ? "You pay the shop directly" : "You pay each vendor directly",
      text: `Nothing is paid here. You agree the ${isDelivery ? "delivery" : "pickup"} in the chat.`,
      state: "later",
    },
  ];
}

// ── The receipt ──────────────────────────────────────────────

export type ReceiptDetail = { name: string; lines: string[] };

function deliveryDetail(orders: ShopOrder[], customer: CheckoutValues): ReceiptDetail {
  if (customer.deliveryMethod === "pickup") {
    return {
      name: "Self pickup",
      lines: orders.map(({ shop }) => `${shop.name}, ${shop.location}`),
    };
  }

  const { streetAddress, city, region, landmark } = customer;
  const lines = [[streetAddress, city, region].map((part) => part.trim()).join(", ")];
  const gpsAddress = formatGpsAddress(customer.gpsAddress);
  if (gpsAddress !== undefined) {
    lines.push(`GhanaPost GPS: ${gpsAddress}`);
  }
  lines.push(landmark.trim());
  return { name: "Delivery to", lines };
}

function giftDetail(customer: CheckoutValues): ReceiptDetail {
  if (!customer.isGift) {
    return { name: "A gift for", lines: [] };
  }
  const { giftFor, giftPhone, giftMessage, hidePrice } = customer;
  const lines = [giftFor.trim(), giftPhone.trim()];
  if (giftMessage.trim() !== "") {
    lines.push(`Your message: ${giftMessage.trim()}`);
  }
  if (hidePrice) {
    lines.push("You asked to leave the price out of the parcel");
  }
  return { name: "A gift for", lines };
}

/** Everything the shopper filled in, in the message's order. Whatever they
    left empty is left out. */
export function receiptDetails({ orders, customer }: OrderRequest): ReceiptDetail[] {
  const details: ReceiptDetail[] = [
    {
      name: "Ordered by",
      lines: [
        customer.fullName.trim(),
        formatWhatsAppNumber(customer.dialCode, customer.whatsAppNumber),
      ],
    },
    giftDetail(customer),
    deliveryDetail(orders, customer),
    { name: "You asked about", lines: questionsAsked(customer) },
    {
      name: "If an item runs out",
      lines: customer.ifRunsOut === "" ? [] : [runsOutNames[customer.ifRunsOut]],
    },
    { name: "Your note", lines: [customer.notes.trim()] },
  ];

  return details
    .map(({ name, lines }) => ({ name, lines: lines.filter((line) => line !== "") }))
    .filter(({ lines }) => lines.length > 0);
}
