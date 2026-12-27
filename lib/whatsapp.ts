// WhatsApp messages and links (11.17, 11.18). Reviewed on their own, apart
// from the screens that use them.
//
// Plain functions: text in, text out. They don't open WhatsApp and don't
// send anything. Opening the link they build only puts the message in
// WhatsApp, ready for the shopper to send or change. It is not an order:
// the order exists only once the vendor replies and agrees (CA5).

import { cartSubtotal, itemName, itemTotal } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import type { CartItem, CheckoutDetails } from "@/lib/types";

// ── 11.17 The order message ──────────────────────────────────

/** What an order message is made from. */
export type OrderMessageInput = {
  /** The store's name, for the greeting, e.g. "Ama's Fashion". */
  storeName: string;
  /** The items to order, in the cart's order. */
  items: CartItem[];
  /** The shopper's optional details. Leave out when there are none. */
  details?: CheckoutDetails;
};

/** One item as a line of the message: "• 2 x Ankara Dress (M): GH₵496.00".

    •                 a bullet, so each item starts its own line clearly
    2 x               the quantity, then "x" for "times"
    Ankara Dress (M)  the product, with its option in brackets (itemName)
    : GH₵496.00          what this line costs: price of one times quantity */
function itemLine(item: CartItem): string {
  return `• ${item.quantity} x ${itemName(item)}: ${formatCedis(itemTotal(item))}`;
}

/** The shopper's details as lines, skipping any left empty, e.g.
    ["Name: Kofi", "Delivery area: East Legon, Accra"].

    Each answer is trimmed, so spaces typed before or after don't show,
    and an answer of only spaces counts as empty. Notes keep the line
    breaks the shopper typed. */
function detailLines(details: CheckoutDetails): string[] {
  const lines: string[] = [];

  const customerName = details.customerName.trim();
  if (customerName !== "") {
    lines.push(`Name: ${customerName}`);
  }

  const deliveryArea = details.deliveryArea.trim();
  if (deliveryArea !== "") {
    lines.push(`Delivery area: ${deliveryArea}`);
  }

  const notes = details.notes.trim();
  if (notes !== "") {
    lines.push(`Notes: ${notes}`);
  }

  return lines;
}

/** The order as a WhatsApp message (11.17). For two items, a name and an
    area it reads:

      Hello Ama's Fashion! I'd like to order from your store on Dwadie:
      (blank line)
      • 2 x Ankara Dress (M): GH₵496.00
      • 1 x Adinkra Earrings: GH₵140.00
      (blank line)
      Total: GH₵636.00
      (blank line)
      Name: Kofi
      Delivery area: East Legon, Accra
      (blank line)
      Please confirm the items are available, and how I can pay and
      receive them.

    How it is put together: the message is a list of parts, joined with a
    blank line between them ("\n\n"); inside a part, lines are joined with
    one line break ("\n"). The details part is left out when every detail
    is empty, so no empty heading or extra blank lines appear. The total is
    the items before delivery: delivery is agreed with the vendor, so the
    last line asks about it instead of guessing a price. */
export function buildOrderMessage(order: OrderMessageInput): string {
  let details: string[] = [];
  if (order.details !== undefined) {
    details = detailLines(order.details);
  }

  return composeOrderMessage({
    greeting: storeOrderGreeting(order.storeName),
    itemGroups: [{ items: order.items }],
    totalLabel: "Total",
    details: [details],
    closing: "Please confirm the items are available, and how I can pay and receive them.",
  });
}

/** The first line of an order to one store. */
export function storeOrderGreeting(storeName: string): string {
  return `Hello ${storeName}! I'd like to order from your store on Dwadie:`;
}

/** Items listed together, under a heading when there is one. */
export type ItemGroup = {
  heading?: string;
  items: CartItem[];
};

function itemGroupText({ heading, items }: ItemGroup): string {
  const lines = items.map(itemLine);
  if (heading !== undefined) {
    lines.unshift(heading);
  }
  return lines.join("\n");
}

type OrderMessageParts = {
  greeting: string;
  /** What is ordered: one group, or one for each shop. */
  itemGroups: ItemGroup[];
  /** The word before the items' price, e.g. "Total". */
  totalLabel: string;
  /** Groups of lines about the shopper. An empty group is left out. */
  details: string[][];
  /** What the store is asked to reply with. */
  closing: string;
};

/** Puts an order message together, as described above. Shared by a store's
    own cart and the marketplace's checkout (lib/checkout.ts, 17.26). */
export function composeOrderMessage(order: OrderMessageParts): string {
  const allItems = order.itemGroups.flatMap(({ items }) => items);
  const parts = [
    order.greeting,
    ...order.itemGroups.map(itemGroupText),
    `${order.totalLabel}: ${formatCedis(cartSubtotal(allItems))}`,
    ...order.details.map((lines) => lines.join("\n")),
    order.closing,
  ];
  return parts.filter((part) => part !== "").join("\n\n");
}

// ── 11.18 The phone number and the link ──────────────────────

/** Ghana's country code. Local numbers starting with 0 get this instead. */
const ghanaCountryCode = "233";

/** The longest a full international number can be (the E.164 standard),
    and the shortest real number with its country code we accept. */
const longestNumberDigits = 15;
const shortestNumberDigits = 8;

/** A phone number as WhatsApp's links want it: digits only, starting with
    the country code, no "+" and no leading 0 (11.18). Undefined when it
    can't be a phone number, so nothing links to a wrong chat.

      "+233 20 125 9784"   → "233201259784"   spaces and "+" removed
      "0201259784"         → "233201259784"   Ghana's local 0 becomes 233
      "00233 20 125 9784"  → "233201259784"   the 00 dialling prefix removed
      "(020) 125-9784"     → "233201259784"   brackets and hyphens removed
      "12345"              → undefined        too short

    The steps, in order:
      1. keep only the digits 0 to 9
      2. a number starting with "00" (the international dialling prefix)
         loses those two zeros
      3. a 10 digit number starting with one "0" is a Ghanaian local
         number: the 0 is swapped for 233
      4. what is left must be 8 to 15 digits and must not start with 0 */
export function formatWhatsAppNumber(phoneNumber: string): string | undefined {
  let digits = phoneNumber.replace(/\D/g, "");

  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  }

  const isGhanaLocalNumber = digits.length === 10 && digits.startsWith("0");
  if (isGhanaLocalNumber) {
    digits = ghanaCountryCode + digits.slice(1);
  }

  const isRightLength =
    digits.length >= shortestNumberDigits && digits.length <= longestNumberDigits;
  if (!isRightLength || digits.startsWith("0")) {
    return undefined;
  }
  return digits;
}

/** A link that opens a WhatsApp chat with the number, the message already
    typed in (11.18). Undefined when the number can't be used.

      https://wa.me/233201259784?text=Hello%20Ama's%20Fashion!...

    wa.me is WhatsApp's own link address: it opens the app on phones and
    WhatsApp Web on computers. The message goes after "?text=", encoded
    with encodeURIComponent so every character arrives as typed:
      a space       → %20
      a line break  → %0A   (keeps the message's lines)
      &             → %26   (would otherwise end the message early)
      ₵             → %E2%82%B5
    Letters, numbers and a few marks such as ! ' ( ) stay as they are.
    An empty message opens the chat with nothing typed. */
export function buildWhatsAppUrl(
  phoneNumber: string,
  message: string,
): string | undefined {
  const number = formatWhatsAppNumber(phoneNumber);
  if (number === undefined) {
    return undefined;
  }

  const chatUrl = `https://wa.me/${number}`;
  if (message === "") {
    return chatUrl;
  }
  return `${chatUrl}?text=${encodeURIComponent(message)}`;
}
