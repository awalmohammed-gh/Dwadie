import { expect, test } from "@playwright/test";
import type { CartItem } from "@/lib/types";
import { buildOrderMessage, buildWhatsAppUrl, formatWhatsAppNumber } from "@/lib/whatsapp";

// The order message and the WhatsApp link (lib/whatsapp.ts): the part that
// turns a cart into a sale.

const items: CartItem[] = [
  {
    id: "ankara-dress:M",
    productSlug: "ankara-dress",
    productName: "Ankara Dress",
    variantName: "M",
    unitPrice: 248,
    quantity: 5,
  },
  {
    id: "beads:",
    productSlug: "beads",
    productName: "Beads & Charms",
    variantName: "",
    unitPrice: 24.5,
    quantity: 1,
  },
];

test("the order message lists the items, the total and the shopper's details", () => {
  const message = buildOrderMessage({
    storeName: "Ama's Fashion",
    items,
    details: { customerName: " Kofi ", deliveryArea: "East Legon", notes: "  " },
  });

  expect(message).toBe(
    [
      "Hello Ama's Fashion! I'd like to order from your store on Dwadie:",
      "",
      "• 5 x Ankara Dress (M): GH₵1,240.00",
      "• 1 x Beads & Charms: GH₵24.50",
      "",
      "Total: GH₵1,264.50",
      "",
      "Name: Kofi",
      "Delivery area: East Legon",
      "",
      "Please confirm the items are available, and how I can pay and receive them.",
    ].join("\n"),
  );
});

test("empty details leave no gap", () => {
  const withEmpty = buildOrderMessage({
    storeName: "Ama's Fashion",
    items,
    details: { customerName: "", deliveryArea: " ", notes: "" },
  });
  expect(withEmpty).toBe(buildOrderMessage({ storeName: "Ama's Fashion", items }));
});

test("the link carries the message exactly as written", () => {
  const message = "Beads & Charms?\n100% cotton + GH₵24.50 #1";
  const link = new URL(buildWhatsAppUrl("024 123 4567", message) ?? "");

  expect(link.origin + link.pathname).toBe("https://wa.me/233241234567");
  expect(link.searchParams.get("text")).toBe(message);
});

const numbers: [typed: string, used: string | undefined][] = [
  ["+233 24 123 4567", "233241234567"],
  ["0241234567", "233241234567"],
  ["00233 24 123 4567", "233241234567"],
  ["(024) 123-4567", "233241234567"],
  ["+44 7700 900123", "447700900123"],
  ["12345", undefined],
  ["", undefined],
];

for (const [typed, used] of numbers) {
  test(`the number "${typed}" becomes ${used ?? "no link"}`, () => {
    expect(formatWhatsAppNumber(typed)).toBe(used);
    if (used === undefined) {
      expect(buildWhatsAppUrl(typed, "Hello")).toBeUndefined();
    }
  });
}
