import { expect, test } from "@playwright/test";
import { unitPriceText } from "@/lib/unit-price";

// What a price works out to per kilo or litre, on a Fresh store's shelf labels
// (17.61). A wrong one is worse than none.

function unitPrice(name: string, answer?: string, isGrocery = true, price = 60) {
  const details = answer === undefined ? [] : [{ name: "Weight or amount", value: answer }];
  return unitPriceText({ name, details, optionGroups: [] }, price, isGrocery);
}

test("it is worked out from the size in the vendor's answer or the name", () => {
  expect(unitPrice("Gari", "5kg")).toBe("GH₵12.00 per kg");
  expect(unitPrice("Gari (5kg)")).toBe("GH₵12.00 per kg");
  expect(unitPrice("Gari (5kg)", "5 kg")).toBe("GH₵12.00 per kg");
  expect(unitPrice("Plantain Chips", "250 grams")).toBe("GH₵240.00 per kg");
  expect(unitPrice("Palm Oil", "1.5 litres")).toBe("GH₵40.00 per litre");
  expect(unitPrice("Sobolo 500ml")).toBe("GH₵120.00 per litre");
  expect(unitPrice("Fresh Fruit Pack (2kg)", "2kg")).toBe("GH₵30.00 per kg");
});

test("one kilo or one litre is the price itself", () => {
  expect(unitPrice("Fresh Vine Tomatoes (1kg)", "1kg")).toBeUndefined();
  expect(unitPrice("Palm Oil", "1000ml")).toBeUndefined();
});

test("nothing shows when the size is not clear", () => {
  for (const answer of ["500ml x 6", "1/2kg", "1,5kg", "About 5 kg", "6 pieces", "0kg"]) {
    expect(unitPrice("Water", answer), answer).toBeUndefined();
  }
  for (const name of ["Eggs", "Milk 6 x 500ml", "Milk case 500ml", "7UP 500ml", "Rice 1/2kg"]) {
    expect(unitPrice(name), name).toBeUndefined();
  }
  // The name and the answer say different things.
  expect(unitPrice("Gari (5kg)", "2kg")).toBeUndefined();
  expect(unitPrice("Water, pack of 6", "500ml")).toBeUndefined();
});

test("a size in the name counts only for groceries", () => {
  expect(unitPrice("Blender 1.5L", undefined, false)).toBeUndefined();
});

test("a size the shopper chooses has no price per kilo", () => {
  const optionGroups = [{ id: "size", name: "Size", values: ["1kg", "5kg"] }];
  expect(unitPriceText({ name: "Rice (5kg)", details: [], optionGroups }, 60, true)).toBeUndefined();
});
