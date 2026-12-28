// The rules of the product form (18.2): what it starts with, what is wrong
// with it, and the product it saves. The form itself only shows them.

import {
  detailValue,
  kindOfCategory,
  kindWithOwnDetails,
  questionsFor,
  typeOfCategory,
  type CategoryKinds,
  type DetailField,
} from "@/lib/product-details";
import { freeName, priceToPay } from "@/lib/product-list";
import { optionCombinations, slugifyProduct } from "@/lib/products";
import type {
  ProductDetail,
  ProductFormErrors,
  ProductFormOption,
  ProductFormOptionErrors,
  ProductFormValues,
  VendorProduct,
  VendorProductOptionGroup,
  VendorProductVariant,
} from "@/lib/types";

// ── Typing numbers ───────────────────────────────────────────

/** A price as it is typed: digits, one dot and two decimals. */
export function typedPrice(text: string): string {
  const [whole = "", ...decimals] = text.replace(/[^0-9.]/g, "").split(".");
  return decimals.length > 0 ? `${whole}.${decimals.join("").slice(0, 2)}` : whole;
}

/** A stock count as it is typed: up to six digits. */
export function typedCount(text: string): string {
  return text.replace(/[^0-9]/g, "").slice(0, 6);
}

// ── Starting the form ────────────────────────────────────────

export function createEmptyProductFormValues(shop: CategoryKinds): ProductFormValues {
  return {
    name: "",
    slug: "",
    description: "",
    category: "",
    kind: kindOfCategory(shop, ""),
    type: "",
    details: [],
    price: "",
    discountPrice: "",
    status: "draft",
    availability: "in_stock",
    countsStock: false,
    stock: "",
    sku: "",
    soldIn: "everywhere",
    images: [],
    optionGroups: [],
    variants: [],
  };
}

export function productToFormValues(
  shop: CategoryKinds,
  product: VendorProduct,
): ProductFormValues {
  const counts = [product, ...product.variants].map(({ stock }) => stock);

  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    category: product.category,
    kind: product.kind ?? kindOfCategory(shop, product.category),
    type: product.type ?? "",
    details: product.details ?? [],
    // A draft without a price has 0.
    price: product.price > 0 ? String(product.price) : "",
    discountPrice: product.discountPrice === undefined ? "" : String(product.discountPrice),
    status: product.status,
    availability: product.availability,
    countsStock: counts.some((count) => count !== undefined),
    stock: product.stock === undefined ? "" : String(product.stock),
    sku: product.sku ?? "",
    soldIn: product.soldIn,
    images: product.images,
    optionGroups: product.optionGroups,
    variants: product.variants.map((variant) => ({
      id: variant.id,
      name: variant.name,
      // The product's own price is left empty, so it follows when that changes.
      price: variant.price === priceToPay(product) ? "" : String(variant.price),
      available: variant.available,
      stock: variant.stock === undefined ? "" : String(variant.stock),
    })),
  };
}

// ── Changing the form ────────────────────────────────────────

/** Chooses a store category, and the kind and type that go with it unless
    the vendor chose others. */
export function chooseCategory(
  shop: CategoryKinds,
  values: ProductFormValues,
  category: string,
): Pick<ProductFormValues, "category" | "kind" | "type"> {
  const keptSuggestion =
    values.kind === kindOfCategory(shop, values.category) &&
    (values.type === "" || values.type === typeOfCategory(shop, values.category));
  if (!keptSuggestion) {
    return { category, kind: values.kind, type: values.type };
  }
  return {
    category,
    kind: kindOfCategory(shop, category),
    type: typeOfCategory(shop, category),
  };
}

/** Changes the option groups. Every combination that is still there keeps
    its price and stock. */
export function changeOptionGroups(
  values: ProductFormValues,
  optionGroups: VendorProductOptionGroup[],
): Pick<ProductFormValues, "optionGroups" | "variants"> {
  const variants = optionCombinations(optionGroups).map((name): ProductFormOption => {
    const previous = values.variants.find((variant) => variant.name === name);
    return (
      previous ?? {
        id: `var-${slugifyProduct(name)}`,
        name,
        price: "",
        available: true,
        stock: "",
      }
    );
  });
  return { optionGroups, variants };
}

/** The details to ask for. One that is already an option, such as the bottle
    size, isn't asked twice. */
export function detailsToAsk({ kind, type, optionGroups }: ProductFormValues): DetailField[] {
  const optionNames = optionGroups.map(({ name }) => name.trim().toLowerCase());
  return questionsFor(kind, type).fields.filter(
    ({ label }) => !optionNames.includes(label.toLowerCase()),
  );
}

// ── Checking the form ────────────────────────────────────────

const webAddress = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** What is wrong with the form. A draft may leave out the category, the price
    and the stock; what is filled in has to be right. */
export function validateProductForm(
  values: ProductFormValues,
  otherProducts: VendorProduct[],
  isPublishing: boolean,
): ProductFormErrors {
  return {
    ...checkName(values),
    ...checkSlug(values, otherProducts),
    ...(isPublishing && values.category === ""
      ? { category: "Select a category for this product." }
      : {}),
    ...checkPrices(values, isPublishing),
    ...checkOptions(values, isPublishing),
    ...checkStock(values, isPublishing),
    ...checkSku(values, otherProducts),
  };
}

function checkName({ name }: ProductFormValues): ProductFormErrors {
  return name.trim().length < 2
    ? { name: "Enter a product name of at least 2 characters." }
    : {};
}

function checkSlug({ slug }: ProductFormValues, otherProducts: VendorProduct[]): ProductFormErrors {
  if (slug === "") {
    return { slug: "Enter a web address for this product." };
  }
  if (!webAddress.test(slug)) {
    return { slug: "Use only lowercase letters, numbers, and single hyphens." };
  }

  const owner = otherProducts.find((product) => product.slug === slug);
  if (owner === undefined) {
    return {};
  }
  return {
    slug: `“${owner.name}” already uses this address.`,
    freeSlug: freeName(
      slug,
      otherProducts.map((product) => product.slug),
    ),
  };
}

function checkPrices(
  { price, discountPrice }: ProductFormValues,
  isPublishing: boolean,
): ProductFormErrors {
  const errors: ProductFormErrors = {};
  if ((price !== "" || isPublishing) && !(Number(price) > 0)) {
    errors.price = "Enter a price above 0.";
  }
  if (discountPrice !== "" && !(Number(discountPrice) > 0)) {
    errors.discountPrice = "Enter a discount price above 0.";
  } else if (discountPrice !== "" && price !== "" && Number(discountPrice) >= Number(price)) {
    errors.discountPrice = "Discount price must be lower than the regular price.";
  }
  return errors;
}

function checkOptions(
  { optionGroups, variants, countsStock }: ProductFormValues,
  isPublishing: boolean,
): ProductFormErrors {
  const groupErrors: Record<string, string> = {};
  const usedNames: string[] = [];
  for (const { id, name, values } of optionGroups) {
    const typedName = name.trim().toLowerCase();
    if (typedName === "" && values.length > 0) {
      groupErrors[id] = "Name this option, e.g. Size.";
    } else if (typedName !== "" && usedNames.includes(typedName)) {
      groupErrors[id] = "You already have an option with this name.";
    }
    usedNames.push(typedName);
  }

  const variantErrors: Record<string, ProductFormOptionErrors> = {};
  for (const { id, price, stock } of variants) {
    const errors: ProductFormOptionErrors = {};
    if (price !== "" && !(Number(price) > 0)) {
      errors.price = "Enter a price above 0, or leave it empty.";
    }
    if (countsStock && isPublishing && stock === "") {
      errors.stock = "Enter 0 or more.";
    }
    if (errors.price !== undefined || errors.stock !== undefined) {
      variantErrors[id] = errors;
    }
  }

  return {
    ...(Object.keys(groupErrors).length > 0 ? { optionGroups: groupErrors } : {}),
    ...(Object.keys(variantErrors).length > 0 ? { variants: variantErrors } : {}),
  };
}

function checkStock(
  { countsStock, stock, variants }: ProductFormValues,
  isPublishing: boolean,
): ProductFormErrors {
  // With options, each one has its own stock.
  const isMissing = countsStock && variants.length === 0 && stock === "";
  return isPublishing && isMissing ? { stock: "Enter how many you have, or 0." } : {};
}

function checkSku({ sku }: ProductFormValues, otherProducts: VendorProduct[]): ProductFormErrors {
  const typedSku = sku.trim().toLowerCase();
  const owner = otherProducts.find((product) => product.sku?.toLowerCase() === typedSku);
  if (typedSku === "" || owner === undefined) {
    return {};
  }
  return { sku: `“${owner.name}” already has this code.` };
}

// ── Saving the form ──────────────────────────────────────────

/** An empty count is unknown, not 0. */
function countFrom(countsStock: boolean, stock: string): number | undefined {
  return countsStock && stock !== "" ? Number(stock) : undefined;
}

/** The answers worth keeping: filled in, and asked for this kind of product.
    With "Other", whatever the vendor wrote. */
function detailsFrom(values: ProductFormValues): ProductDetail[] {
  const details =
    values.kind === kindWithOwnDetails
      ? values.details
      : detailsToAsk(values).map(({ label }) => ({
          name: label,
          value: detailValue(values.details, label),
        }));

  return details
    .map(({ name, value }) => ({ name: name.trim(), value: value.trim() }))
    .filter(({ name, value }) => name !== "" && value !== "");
}

/** What the form holds as a product, saved at `updatedAt`. */
export function productFromForm(
  values: ProductFormValues,
  id: string,
  updatedAt: string,
): VendorProduct {
  // A draft may not have a price yet: 0.
  const price = Number(values.price) || 0;
  const discountPrice = values.discountPrice === "" ? undefined : Number(values.discountPrice);

  const variants = values.variants.map((option): VendorProductVariant => {
    const stock = countFrom(values.countsStock, option.stock);
    return {
      id: option.id,
      name: option.name,
      price: option.price === "" ? (discountPrice ?? price) : Number(option.price),
      // Counted: it can be bought until there are 0 left.
      available: values.countsStock ? stock !== 0 : option.available,
      stock,
    };
  });

  const stock = variants.length === 0 ? countFrom(values.countsStock, values.stock) : undefined;

  let isSoldOut = values.availability === "out_of_stock";
  if (values.countsStock) {
    isSoldOut = stock === 0;
  }
  if (variants.length > 0 && variants.every(({ available }) => !available)) {
    isSoldOut = true;
  }

  return {
    id,
    name: values.name.trim(),
    slug: values.slug,
    description: values.description.trim(),
    category: values.category,
    kind: values.kind,
    type: values.type === "" ? undefined : values.type,
    details: detailsFrom(values),
    price,
    discountPrice,
    status: values.status,
    availability: isSoldOut ? "out_of_stock" : "in_stock",
    stock,
    sku: values.sku.trim() === "" ? undefined : values.sku.trim(),
    soldIn: values.soldIn,
    images: values.images,
    // An option without values can't be chosen.
    optionGroups: values.optionGroups
      .filter((group) => group.values.length > 0)
      .map((group) => ({ ...group, name: group.name.trim() })),
    variants,
    updatedAt,
  };
}
