"use client";

// A product's page on the Dwadie marketplace, for example
// /marketplace/amasfashion/ankara-dress (16.39, rebuilt to the owner's design
// image in 17.25). The page file finds the store and product on the server
// and passes them in; this component runs in the browser because it keeps
// the shopper's choices: colour and size, the quantity and the bag.
// "Buy now" opens the checkout with this product only (17.26).
//
// Layout, top to bottom:
//   header        the marketplace header and category bar
//   photos        on the left, with the details tabs under them
//   buying        on the right: name, price, options, quantity, "Add to cart"
//                 and "Buy now", then delivery and the vendor
//   shelves       "More from" the store and "You may also like"
//   phone bar     below 768px a bar fixed to the bottom of the screen keeps
//                 the price, "Add to cart" and "Buy now" in reach
//
// Phones have one column: photos, buying, tabs, shelves.

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Ruler, ShoppingBag, X } from "lucide-react";
import { MarketplaceCartWindow } from "@/app/_components/MarketplaceCartWindow";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { SearchCategoryMenu } from "@/app/_components/SearchCategoryMenu";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { useMarketplaceBag } from "@/app/_components/useMarketplaceBag";
import { PageContainer } from "@/components/layout/PageContainer";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { cartItemId, itemName } from "@/lib/cart";
import { mostToChoose, stockLeft, stockNote } from "@/lib/product-stock";
import { buyNowHref } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import { allOfGhana } from "@/lib/locations";
import {
  cartPageHref,
  checkoutPageHref,
  ghanaLocations,
  marketplaceCategoryHref,
  marketplacePageHref,
} from "@/lib/marketplace";
import {
  descriptionParts,
  firstSelection,
  productPhotos,
  productPrice,
  storeGreetingMessage,
  variantForSelection,
  type OptionSelection,
} from "@/lib/storefront";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  CartItem,
  CartShop,
  HomeCategoryId,
  MarketplaceCardProduct,
  SearchSuggestion,
  StorefrontStore,
  SuggestionSource,
  VendorProduct,
} from "@/lib/types";
import { MarketplaceProductGallery } from "./MarketplaceProductGallery";
import { MarketplaceProductInformation, type ProductPolicyLink } from "./MarketplaceProductInformation";
import { MarketplaceProductOptions } from "./MarketplaceProductOptions";
import { MarketplaceDeliveryPanel, MarketplaceVendorPanel } from "./MarketplaceProductPanels";
import { MarketplaceProductShelf } from "./MarketplaceProductShelf";

type MarketplaceProductDetailsProps = {
  card: MarketplaceCardProduct;
  product: VendorProduct;
  store: StorefrontStore;
  /** Every store, to name and send the bag's orders (cartShops). */
  shops: CartShop[];
  category?: HomeCategoryId;
  moreFromStore: MarketplaceCardProduct[];
  /** Products of other stores, for "You may also like". */
  related: MarketplaceCardProduct[];
  policies: ProductPolicyLink[];
  suggestionSource: SuggestionSource;
};

// ── Styles ───────────────────────────────────────────────────

// The page: warm off-white. On phones, room at the bottom (80px plus the
// phone's home bar) so the phone bar never covers the footer.
const pageStyles =
  "flex min-h-full flex-1 flex-col bg-[#fbfbf8] " +
  "pb-17.5 md:pb-0";

// From 768px two columns: the photos with the tabs under them, and the buying
// column beside both. The photos get more of the width as the page grows.
// The second row takes the spare height, so the tabs stay under the photos.
const layoutStyles =
  "grid grid-cols-1 gap-x-6 gap-y-6 " +
  "md:grid-cols-2 md:grid-rows-[auto_1fr] md:items-start " +
  "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-x-9 xl:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)]";
const buyingColumnStyles = "min-w-0 space-y-4 md:col-start-2 md:row-span-2 md:row-start-1";

// Every button: at least 48px tall, rounded, bold 15px words with an icon.
const buttonShape =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 " +
  "text-[15px] font-bold transition-colors";
const solidButtonStyles =
  `${buttonShape} bg-forest text-surface hover:bg-primary-hover ` +
  "disabled:bg-muted disabled:text-muted-foreground";
const outlineButtonStyles =
  `${buttonShape} border-[1.5px] border-forest bg-surface text-forest hover:bg-primary-soft ` +
  "disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

const textLinkStyles =
  "rounded-sm font-bold text-forest underline underline-offset-4 hover:no-underline";

// Discounts: rust on peach, on the photo and beside the price.
const discountStyles = "rounded-full bg-[#ffeee4] font-extrabold text-[#a43c10]";

const stockStyles = "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold";
const inStockColours = "bg-[#dcefdc] text-forest";
const unavailableColours = "bg-warning-soft text-warning-strong";

// The buying bar on phones, white with a soft shadow above it. It stands on the
// 60px navigation bar at the bottom of the screen.
const phoneBarStyles =
  "fixed inset-x-0 bottom-[calc(3.75rem+env(safe-area-inset-bottom))] z-40 border-t border-border " +
  "bg-surface shadow-[0_-2px_12px_rgb(0_0_0/0.06)] md:hidden";

// Its two buttons are narrower, so the price fits beside them.
const phoneBarButtonStyles = "px-3 text-sm whitespace-nowrap max-[359px]:grow";

const sizeGuideStyles =
  "m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-surface p-5 " +
  "text-foreground backdrop:bg-foreground/55";

export function MarketplaceProductDetails({
  card,
  product,
  store,
  shops,
  category,
  moreFromStore,
  related,
  policies,
  suggestionSource,
}: MarketplaceProductDetailsProps) {
  const router = useRouter();
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);
  const [location, setLocation] = useState<string>(allOfGhana);
  const [selection, setSelection] = useState<OptionSelection>(() => firstSelection(product));
  const [chosenQuantity, setChosenQuantity] = useState(1);
  const [added, setAdded] = useState<{ id: string; quantity: number; label: string }>();
  const sizeGuide = useRef<HTMLDialogElement>(null);

  const photos = productPhotos(product);
  const description = descriptionParts(product.description);
  const hasOptions = product.optionGroups.length > 0;
  const variant = hasOptions ? variantForSelection(product, selection) : undefined;
  const price = productPrice(product, variant);
  const discount = discountPercentage(price.original, price.current);
  // Why the product can't be bought right now, or undefined when it can.
  let unavailable: string | undefined = undefined;
  if (product.availability === "out_of_stock") {
    unavailable = "Out of stock";
  } else if (hasOptions && !variant?.available) {
    unavailable = "Selected option unavailable";
  }
  // Another size can have fewer left than the shopper already chose (18.3).
  const left = stockLeft(product, variant);
  const mostAvailable = unavailable ? 1 : mostToChoose(left);
  const quantity = Math.min(chosenQuantity, mostAvailable);
  const stock = stockNote(product, left, quantity);
  const line: CartItem = {
    id: cartItemId(product.slug, variant?.name ?? ""),
    productSlug: product.slug,
    productName: product.name,
    variantName: variant?.name ?? "",
    unitPrice: price.current,
    quantity,
    imageSrc: photos[0],
  };
  // How many of this option the bag already holds.
  const storeCart = bag.orders.find(({ shop }) => shop.slug === store.slug);
  const quantityInBag = storeCart?.items.find((item) => item.id === line.id)?.quantity ?? 0;
  // "Added to cart" shows only while it is still true: the same option and
  // quantity as the last add, and the bag still holds at least that many.
  // Changing the option or quantity, or emptying the bag, puts the button back.
  const addedCurrentSelection = added?.id === line.id && added.quantity === quantity && quantityInBag >= quantity;
  // The size guide shows for fashion products that have a "Size" option.
  const sizeGroup = category === "Fashion" && product.optionGroups.find(({ name }) => /^size$/i.test(name.trim()));

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Marketplace", href: marketplacePageHref },
  ];
  if (category) {
    breadcrumbs.push({ label: category, href: marketplaceCategoryHref(category) });
  }

  // The delivery menu: the usual places plus the store's own town (the part
  // of its address before the first comma), each listed once.
  const storeTown = store.location.split(",")[0]?.trim();
  const deliveryLocations: string[] = [...ghanaLocations];
  if (storeTown && !deliveryLocations.includes(storeTown)) {
    deliveryLocations.push(storeTown);
  }

  // Undefined when the store has no WhatsApp number.
  const contactHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  // "Buy now", beside the options and in the phone bar: a disabled button when
  // the product can't be bought, a link to the checkout when the order can be
  // sent, and nothing when the store has no number to send it to.
  function buyNowAction(sizeStyles = ""): ReactNode {
    const styles = `${solidButtonStyles} ${sizeStyles}`;
    if (unavailable) {
      return <button type="button" disabled className={styles}>Buy now</button>;
    }
    if (contactHref) {
      return <Link href={buyNowHref(store.slug, line)} className={styles}>Buy now</Link>;
    }
    return null;
  }

  // "In stock", "Only 4 left in this size" or why it can't be bought.
  const isPlentiful = !unavailable && !stock?.isLow;
  const stockText = unavailable ?? stock?.text ?? "In stock";
  const stockColours = isPlentiful ? inStockColours : unavailableColours;

  // The words and icon on "Add to cart". The phone bar has the words only.
  let addButtonContent = (
    <>
      <ShoppingBag aria-hidden="true" className="size-5" /> Add to cart
    </>
  );
  if (addedCurrentSelection) {
    addButtonContent = (
      <>
        <Check aria-hidden="true" className="size-5" /> Added to cart
      </>
    );
  }

  // The small line under the price in the phone bar.
  let phoneBarNote: ReactNode = null;
  if (unavailable) {
    phoneBarNote = <p className="text-xs text-muted-foreground">{unavailable}</p>;
  } else if (quantity > 1) {
    phoneBarNote = <p className="text-xs text-muted-foreground">per item</p>;
  }

  function search(query: string) {
    router.push(`${marketplacePageHref}?${new URLSearchParams({ q: query })}`);
  }

  // A business suggestion opens that store; a product suggestion searches for it.
  function chooseSuggestion(suggestion: SearchSuggestion) {
    if (suggestion.kind === "business") {
      router.push(suggestion.href);
    } else {
      search(suggestion.name);
    }
  }

  // The variants that can be bought with this value in this option group.
  // A variant's name lists its values in group order, for example
  // "Medium / Red", so the value for group 1 is the part after " / ".
  function availableOptions(groupIndex: number, value: string) {
    return product.variants.filter((option) => option.available && option.name.split(" / ")[groupIndex] === value);
  }

  // Picks a value. If the new combination can't be bought (for example
  // Large is sold out in Red), it switches to the first combination with
  // this value that can, so the shopper never lands on a dead end.
  function chooseOption(groupName: string, value: string) {
    const next = { ...selection, [groupName]: value };
    if (variantForSelection(product, next)?.available) {
      setSelection(next);
      return;
    }
    const groupIndex = product.optionGroups.findIndex(({ name }) => name === groupName);
    const matching = availableOptions(groupIndex, value);
    if (matching.length > 0) {
      setSelection(firstSelection({ ...product, variants: matching }));
    }
  }

  function openCategory(next: HomeCategoryId) {
    router.push(marketplaceCategoryHref(next));
  }

  // Adds the chosen option and quantity to the bag as one line, named with
  // its option (for example "Ankara Dress (Medium)").
  function addCurrentProduct() {
    if (unavailable) {
      return;
    }
    bag.addItem({ storeSlug: store.slug, item: line });
    setAdded({ id: line.id, quantity, label: `${quantity} × ${itemName(line)} added to your bag.` });
  }

  return (
    <div className={pageStyles}>
      <MarketplaceHeader
        selectedLocation={location}
        onLocationChange={setLocation}
        locations={deliveryLocations}
        bagCount={bag.itemCount}
        onOpenBag={openBag}
        search={
          <MarketplaceSearch
            placeholder="Search for products, brands and stores…"
            inputLabel="Search marketplace"
            suggestionSource={suggestionSource}
            appearance="marketplace"
            showSubmit
            beforeField={
              <SearchCategoryMenu
                value={category ?? "All"}
                onChange={openCategory}
              />
            }
            onSearch={search}
            onSuggestionSelect={chooseSuggestion}
          />
        }
      >
        <MarketplaceCategoryBar selectedCategory={category ?? "All"} onSelectCategory={openCategory} />
      </MarketplaceHeader>

      <main className="flex-1">
        <PageContainer className="pb-14 lg:pb-20">
          <Breadcrumbs items={breadcrumbs} current={product.name} className="py-4 lg:py-5" />

          <div className={layoutStyles}>
            <MarketplaceProductGallery
              photos={photos}
              productName={product.name}
              className="min-w-0"
              overlay={
                <>
                  {discount > 0 && (
                    <span className={`absolute top-4 left-4 px-3.5 py-1.5 text-[13px] ${discountStyles}`}>{discount}% off</span>
                  )}
                  <div className="absolute top-3.5 right-3.5">
                    {/* The ! overrides the heart button's own smaller size. */}
                    <StoreWishlistButton
                      storeSlug={store.slug}
                      productSlug={product.slug}
                      productName={product.name}
                      className="size-11!"
                    />
                  </div>
                </>
              }
            />

            <div className={buyingColumnStyles}>
              <section aria-labelledby="product-title">
                <p className="text-sm text-muted-foreground">
                  Sold by <Link href={card.vendorHref} className={textLinkStyles}>{store.name}</Link>
                </p>
                <h1 id="product-title" className="mt-1.5 font-heading text-[1.7rem] leading-tight font-extrabold tracking-tight text-foreground lg:text-[2.1rem]">
                  {product.name}
                </h1>

                <div aria-live="polite">
                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 lg:gap-x-3.5">
                    <span className="font-heading text-[1.75rem] leading-tight font-extrabold tracking-tight whitespace-nowrap text-forest lg:text-[2rem]">
                      {formatCedis(price.current)}
                    </span>
                    {discount > 0 && price.original !== undefined && (
                      <>
                        <del className="text-sm whitespace-nowrap text-muted-foreground lg:text-base">
                          <span className="sr-only">Original price </span>{formatCedis(price.original)}
                        </del>
                        <span className={`px-2.5 py-1 text-[13px] max-sm:hidden ${discountStyles}`}>Save {discount}%</span>
                      </>
                    )}
                  </div>
                  <p className={`mt-2.5 ${stockStyles} ${stockColours}`}>
                    {isPlentiful && <Check aria-hidden="true" className="size-4" />}
                    {stockText}
                  </p>
                </div>

                {description.summary && (
                  <p className="mt-3.5 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{description.summary}</p>
                )}

                {hasOptions && (
                  <div className="mt-5">
                    <MarketplaceProductOptions
                      groups={product.optionGroups}
                      selection={selection}
                      onSelect={chooseOption}
                      isValueAvailable={(name, value) => availableOptions(product.optionGroups.findIndex((group) => group.name === name), value).length > 0}
                      sizeHelp={sizeGroup && (
                        <button type="button" onClick={() => sizeGuide.current?.showModal()} className={`inline-flex min-h-11 items-center gap-1.5 text-[13px] ${textLinkStyles}`}>
                          <Ruler aria-hidden="true" className="size-4" /> Size guide
                        </button>
                      )}
                    />
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span aria-hidden="true" className="text-sm font-bold">Quantity</span>
                  <QuantityControl value={quantity} onChange={setChosenQuantity} max={mostAvailable} />
                </div>

                {/* Alone (the store has no WhatsApp number), "Add to cart" is full width. */}
                <div className="mt-4 grid grid-cols-2 gap-3 *:only:col-span-2">
                  <button type="button" onClick={addCurrentProduct} disabled={Boolean(unavailable)} className={outlineButtonStyles}>
                    {addButtonContent}
                  </button>
                  {buyNowAction()}
                </div>

                {/* role="status" stays on the page even when empty, so screen
                    readers announce "added to your bag" when it fills in. */}
                <div role="status">
                  {addedCurrentSelection && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-primary-soft px-4 py-2.5 text-sm text-forest">
                      <span>{added.label}</span>
                      <span className="flex gap-5">
                        {/* The cart window on phones and tablets, the cart page from 1024px. */}
                        <button type="button" className={`${textLinkStyles} lg:hidden`} onClick={openBag}>View cart</button>
                        <Link href={cartPageHref} className={`${textLinkStyles} max-lg:hidden`}>View cart</Link>
                        <Link href={checkoutPageHref} className={textLinkStyles}>Checkout</Link>
                      </span>
                    </div>
                  )}
                </div>
              </section>

              <MarketplaceDeliveryPanel />
              <MarketplaceVendorPanel store={store} storeHref={card.vendorHref} contactHref={contactHref} />
            </div>

            <MarketplaceProductInformation
              product={product}
              details={description.details}
              storeName={store.name}
              policies={policies}
            />
          </div>

          <div className="mt-10 space-y-10 md:mt-12 md:space-y-12 lg:mt-14 lg:space-y-14">
            <MarketplaceProductShelf
              id="more-from-store"
              title={`More from ${store.name}`}
              action={{ label: "View all", subject: `from ${store.name}`, href: card.vendorHref }}
              products={moreFromStore}
              onAddToBag={bag.addItem}
              store={store}
            />
            <MarketplaceProductShelf
              id="you-may-also-like"
              title="You may also like"
              action={{ label: "View all", subject: "products", href: marketplacePageHref }}
              products={related}
              onAddToBag={bag.addItem}
            />
          </div>
        </PageContainer>
      </main>

      <MarketplaceFooter />
      <MobileBottomNavigation
        cartCount={bag.itemCount}
        onOpenCart={openBag}
        selectedCategory={category}
        onSelectCategory={openCategory}
      />
      <section aria-label="Buy this product" className={phoneBarStyles}>
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-4 py-2.5">
          {/* The smallest phones have room for the buttons only. */}
          <div className="min-w-0 max-[359px]:hidden">
            <p className="font-heading text-lg font-extrabold whitespace-nowrap text-forest">{formatCedis(price.current)}</p>
            {phoneBarNote}
          </div>
          <div className="flex gap-2 max-[359px]:w-full">
            {/* min-w-27: 108px, so the button keeps its width when its words change. */}
            <button type="button" onClick={addCurrentProduct} disabled={Boolean(unavailable)} className={`min-w-27 ${outlineButtonStyles} ${phoneBarButtonStyles}`}>
              {addedCurrentSelection ? "Added" : "Add to cart"}
            </button>
            {buyNowAction(phoneBarButtonStyles)}
          </div>
        </div>
      </section>
      <MarketplaceCartWindow {...cartWindow} />

      {sizeGroup && (
        <dialog ref={sizeGuide} aria-labelledby="size-guide-title" className={sizeGuideStyles}>
          <div className="flex items-center justify-between gap-3">
            <h2 id="size-guide-title" className="font-heading text-xl font-extrabold tracking-tight text-forest">Size guide</h2>
            <button type="button" aria-label="Close size guide" onClick={() => sizeGuide.current?.close()} className="grid size-10 place-items-center rounded-lg text-primary hover:bg-primary-soft"><X aria-hidden="true" className="size-5" /></button>
          </div>
          <p className="mt-2 text-sm">Listed sizes: {sizeGroup.values.join(", ")}.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Measure a similar garment that fits you, then ask the vendor for this item’s measurements before choosing a size.
          </p>
          {contactHref && <a href={contactHref} target="_blank" rel="noreferrer" className={`mt-3 inline-block text-sm ${textLinkStyles}`}>Ask the vendor about fit</a>}
        </dialog>
      )}
    </div>
  );
}
