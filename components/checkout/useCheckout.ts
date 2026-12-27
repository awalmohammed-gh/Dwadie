import { useState, type FormEvent } from "react";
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
import type { CartItem, CartShop, ShopOrder } from "@/lib/types";

// What a checkout does, without how it looks (17.26, 17.28): the shopper's
// details, the checks on them, and the order's WhatsApp link. The marketplace's
// checkout (CheckoutForm) and the stores' own (BeautyCheckout, 17.35,
// FragranceCheckout, FreshCheckout, 17.45, TechCheckout, 17.46, and
// BoutiqueCheckout, 17.54) share it.
//
// Opening WhatsApp doesn't place the order or empty the bag (CA5): the order
// exists once the shop replies. What the shopper types is never saved (CT6).
//
// A React hook, used by Client Components.

type CheckoutInput = {
  /** The shops that can be ordered from. */
  shops: CartShop[];
  /** "Buy now": order only this. Left out, everything in the bag is
      ordered. */
  buyNow?: CartItem;
  /** Sends an order whose details are complete, for a checkout with a page of
      its own to show afterwards. Left out, WhatsApp opens and the checkout
      stays as it is. */
  onSend?: (orders: ShopOrder[], values: CheckoutValues) => void;
  /** Choices already made when the page opens. */
  startValues?: Partial<CheckoutValues>;
  /** The address comes before the name and number on the page, so the
      keyboard goes to it first when something is missing. */
  asksAddressFirst?: boolean;
};

/** What a store's own checkout is given (17.35): BeautyCheckout,
    BoutiqueCheckout, FragranceCheckout, FreshCheckout and TechCheckout. */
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
  /** The order's WhatsApp link, once the shopper has pressed send. */
  sentHref?: string;
  /** Empties the bag after sending. Left out for "Buy now", which never
      touched it. */
  clearCart?: () => void;
  /** The bag was emptied on this page. */
  clearedHere: boolean;
};

export function useCheckout({
  shops,
  buyNow,
  onSend,
  startValues,
  asksAddressFirst = false,
}: CheckoutInput): Checkout {
  const cart = useAllCarts(shops);
  const bagIsRead = useCartRestored();
  const [values, setValues] = useState<CheckoutValues>({ ...emptyCheckout, ...startValues });
  const [triedToSend, setTriedToSend] = useState(false);
  const [clearedHere, setClearedHere] = useState(false);

  // The order last written out in WhatsApp. Once the cart or the details
  // change, the order on the page is a new one that has not been sent (17.29).
  const [sentOrderHref, setSentOrderHref] = useState<string>();

  let orders: ShopOrder[] = cart.orders;
  if (buyNow !== undefined) {
    orders = shops.map((shop) => ({ shop, items: [buyNow] }));
  }

  const currentErrors = checkCheckout(values);
  const isComplete = !hasErrors(currentErrors);
  const orderHref = checkoutOrderUrl(orders, values);
  const orderIsSent = isComplete && orderHref === sentOrderHref;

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
    if (onSend !== undefined) {
      onSend(orders, values);
      return;
    }
    window.open(orderHref, "_blank", "noopener,noreferrer");
    setSentOrderHref(orderHref);
  }

  function clearCart() {
    cart.clearAll();
    setClearedHere(true);
  }

  return {
    isReady: buyNow !== undefined || bagIsRead,
    orders,
    values,
    errors: triedToSend ? currentErrors : {},
    change: (field, value) => setValues({ ...values, [field]: value }),
    submit,
    canBeSent: orderHref !== undefined,
    sentHref: orderIsSent ? orderHref : undefined,
    clearCart: buyNow === undefined ? clearCart : undefined,
    clearedHere,
  };
}
