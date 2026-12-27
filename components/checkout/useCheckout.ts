import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAllCarts, useCartRestored } from "@/components/cart/useCart";
import {
  checkCheckout,
  checkoutOrderUrl,
  emptyCheckout,
  hasErrors,
  type CheckoutErrors,
  type CheckoutValues,
  type OptionsByProduct,
} from "@/lib/checkout";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { keepOrderRequest, orderReferenceFor } from "@/lib/order-request-store";
import type { CartItem, CartShop, ShopOrder } from "@/lib/types";

// What a checkout does, without how it looks (17.26, 17.28): the shopper's
// details, the checks on them, and the order's WhatsApp link. The marketplace's
// checkout (CheckoutForm) and the stores' own (BeautyCheckout, 17.35,
// FragranceCheckout, FreshCheckout, 17.45, TechCheckout, 17.46,
// BoutiqueCheckout, 17.54, and ArtisanCheckout, 17.55) share it.
//
// Sending opens WhatsApp with the order written out, then shows the order's own
// page (18.4). That doesn't place the order or empty the bag (CA5): the order
// exists once the shop replies. What the shopper types is never saved (CT6).
//
// A React hook, used by Client Components.

type CheckoutInput = {
  /** The shops that can be ordered from. */
  shops: CartShop[];
  /** What the products' options are called, for the receipt. */
  productOptions: OptionsByProduct;
  /** The page shown after sending. */
  orderPageHref: string;
  /** "Buy now": order only this. Left out, everything in the bag is
      ordered. */
  buyNow?: CartItem;
  /** Choices already made when the page opens. */
  startValues?: Partial<CheckoutValues>;
  /** The address comes before the name and number on the page, so the
      keyboard goes to it first when something is missing. */
  asksAddressFirst?: boolean;
};

/** What a store's own checkout is given (17.35), in every design. */
export type StoreCheckoutProps = {
  shop: CartShop;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  /** Which of the store's products are electronics, by slug. Only Tech asks
      questions about them. */
  electronics: string[];
  /** "Buy now": order only this. Left out, the store's bag is ordered. */
  buyNow?: CartItem;
  /** Where the shopper came from: the bag, or the product. */
  back: { label: string; href: string };
};

export type ChangeCheckoutValue = <Field extends keyof CheckoutValues>(
  field: Field,
  value: CheckoutValues[Field],
) => void;

export type Checkout = {
  /** False until the saved bag has been read. */
  isReady: boolean;
  orders: ShopOrder[];
  values: CheckoutValues;
  /** Empty until the first try to send, then follows the typing. */
  errors: CheckoutErrors;
  change: ChangeCheckoutValue;
  submit: (event: FormEvent<HTMLFormElement>) => void;
  /** False when the shop has no usable WhatsApp number. */
  canBeSent: boolean;
};

export function useCheckout({
  shops,
  productOptions,
  orderPageHref,
  buyNow,
  startValues,
  asksAddressFirst = false,
}: CheckoutInput): Checkout {
  const router = useRouter();
  const cart = useAllCarts(shops);
  const bagIsRead = useCartRestored();
  const [values, setValues] = useState<CheckoutValues>({ ...emptyCheckout, ...startValues });
  const [triedToSend, setTriedToSend] = useState(false);

  let orders: ShopOrder[] = cart.orders;
  if (buyNow !== undefined) {
    orders = shops.map((shop) => ({ shop, items: [buyNow] }));
  }

  const currentErrors = checkCheckout(values);
  const isComplete = !hasErrors(currentErrors);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTriedToSend(true);
    if (!isComplete) {
      let errorsInOrder = currentErrors;
      if (asksAddressFirst) {
        const { fullName, whatsAppNumber, ...addressErrors } = currentErrors;
        errorsInOrder = { ...addressErrors, fullName, whatsAppNumber };
      }
      focusFirstFieldWithError(event.currentTarget, errorsInOrder);
      return;
    }

    const reference = orderReferenceFor(orders, values);
    window.open(checkoutOrderUrl(orders, values, reference), "_blank", "noopener,noreferrer");
    keepOrderRequest({
      reference,
      writtenAt: new Date().toISOString(),
      orders,
      productOptions,
      customer: values,
      isFromBag: buyNow === undefined,
    });
    router.push(orderPageHref);
  }

  return {
    isReady: buyNow !== undefined || bagIsRead,
    orders,
    values,
    errors: triedToSend ? currentErrors : {},
    change: (field, value) => setValues({ ...values, [field]: value }),
    submit,
    canBeSent: checkoutOrderUrl(orders, values) !== undefined,
  };
}
