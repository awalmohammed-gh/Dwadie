import { formatCedis } from "@/lib/format-price";
import type { VendorProduct } from "@/lib/types";

// What a product's price works out to per kilo or per litre (17.61), as on a
// supermarket's shelf label: Gari (5kg) at GH₵75.00 is "GH₵15.00 per kg".
//
// It comes only from the size the vendor gave: the "Weight or amount" box, or
// else a grocery's name. Anything unclear, such as "500ml x 6", "1/2kg" or
// "About 5 kg", has no price per kilo rather than a wrong one.

type Amount = { quantity: number; per: "kg" | "litre" };

const unitWords = "kg|kilos?|g|grams?|l|litres?|liters?|ml";
const wholeAnswer = new RegExp(`^(\\d+(?:\\.\\d+)?)\\s*(${unitWords})$`, "i");
const amountInName = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(${unitWords})\\b`, "i");

// Written together, "1/2", "1,5" and "2.5" are each one number.
const everyNumber = /\d+(?:[.,/]\d+)*/g;
// These may be several of the same size.
const packWords = /\b(pack|packs|pcs|pieces|dozen|crate|carton|case|box|set|bundle)\b/i;

function toAmount([, number = "", unit = ""]: RegExpMatchArray): Amount | undefined {
  const isSmallUnit = /^(g|gram|ml)/i.test(unit);
  const quantity = isSmallUnit ? Number(number) / 1000 : Number(number);
  if (quantity <= 0) {
    return undefined;
  }
  return { quantity, per: /^(k|g)/i.test(unit) ? "kg" : "litre" };
}

/** The size in a name, when it is the only number in it: "Gari (5kg)". */
function amountFromName(name: string): Amount | undefined {
  const numbers = name.match(everyNumber) ?? [];
  const match = name.match(amountInName);
  const isClear = numbers.length === 1 && match?.[1] === numbers[0];
  return isClear && match !== null ? toAmount(match) : undefined;
}

function packAmount(
  { name, details }: Pick<VendorProduct, "name" | "details">,
  isGrocery: boolean,
): Amount | undefined {
  const inName = amountFromName(name);
  const answer = details?.find((detail) => detail.name === "Weight or amount")?.value.trim();
  if (answer === undefined || answer === "") {
    // "Blender (1.5L)" is how much it holds, not how much is sold.
    return isGrocery && !packWords.test(name) ? inName : undefined;
  }

  const match = answer.match(wholeAnswer);
  const inAnswer = match === null ? undefined : toAmount(match);
  // The name may say something else, such as "Pack of 6".
  const nameSaysNothing = name.match(everyNumber) === null && !packWords.test(name);
  const nameAgrees = inName?.quantity === inAnswer?.quantity && inName?.per === inAnswer?.per;
  return nameSaysNothing || nameAgrees ? inAnswer : undefined;
}

/** "GH₵15.00 per kg", or undefined when the size is unclear, is exactly one kilo
    or litre, or is the shopper's to choose. */
export function unitPriceText(
  product: Pick<VendorProduct, "name" | "details" | "optionGroups">,
  price: number,
  isGrocery: boolean,
): string | undefined {
  const amount = product.optionGroups.length === 0 ? packAmount(product, isGrocery) : undefined;
  if (amount === undefined || amount.quantity === 1) {
    return undefined;
  }
  return `${formatCedis(price / amount.quantity)} per ${amount.per}`;
}
