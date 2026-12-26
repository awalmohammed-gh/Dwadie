"use client";

// A product's page on the Dwadie marketplace, for example
// /marketplace/amasfashion/ankara-dress (16.39). The page file finds the
// store and product on the server and passes them in; this component runs
// in the browser because it keeps the shopper's choices: the option (size,
// colour), the quantity, the delivery location and the bag.
//
// Layout, top to bottom:
//   header           the marketplace header and category bar
//   gallery | buy    photos on the left (above on phones); name, price,
//                    options, quantity, "Add to bag" and "Buy via WhatsApp",
//                    delivery and the vendor on the right
//   details          tabs: description, specifications, reviews, shipping
//   shelves          "You May Also Like" and "More from" the store
//   phone bar        below 1024px a bar fixed to the bottom of the screen
//                    keeps the price and "Add to bag" in reach

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BadgeCheck, Check, MapPin, MessageCircle, Ruler, ShoppingBag, Truck, X } from "lucide-react";
import { MarketplaceBagDrawer } from "@/app/_components/MarketplaceBagDrawer";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { MarketplaceProductCard } from "@/app/_components/MarketplaceProductCard";
import { useMarketplaceBag } from "@/app/_components/useMarketplaceBag";
import { PageContainer } from "@/components/layout/PageContainer";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";
import { ProductGallery } from "@/components/storefront/ProductGallery";
import { QuantityControl } from "@/components/storefront/QuantityControl";
import { VariantSelector } from "@/components/storefront/VariantSelector";
import { StoreWishlistButton } from "@/components/store-website/StoreWishlistButton";
import { Avatar } from "@/components/ui/Avatar";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { cartItemId, itemName, largestQuantity } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import { allOfGhana } from "@/lib/locations";
import { ghanaLocations, marketplaceCategoryHref, marketplacePageHref } from "@/lib/marketplace";
import { firstSelection, productPhotos, productPrice, storeGreetingMessage, variantForSelection, type OptionSelection } from "@/lib/storefront";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CartItem, HomeCategoryId, MarketplaceCardProduct, SearchSuggestion, StorefrontStore, StorePolicyKey, SuggestionSource, VendorProduct } from "@/lib/types";
import { MarketplaceProductInformation, type ProductPolicyLink } from "./MarketplaceProductInformation";

type MarketplaceProductDetailsProps = {
  card: MarketplaceCardProduct;
  product: VendorProduct;
  store: StorefrontStore;
  category?: HomeCategoryId;
  related: MarketplaceCardProduct[];
  moreFromStore: MarketplaceCardProduct[];
  storeProductCount: number;
  policies: (ProductPolicyLink & { key: StorePolicyKey })[];
  suggestionSource: SuggestionSource;
};

// ── Styles ───────────────────────────────────────────────────

// Both buttons share one shape: at least 44px tall (an easy tap target),
// rounded, bold 14px text centred with its icon.
const buttonShape =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-2 " +
  "text-center text-sm font-bold transition-colors";

// "Add to bag": solid green, grey when the product can't be bought.
const primaryButtonStyles =
  `${buttonShape} bg-primary text-surface ` +
  "enabled:hover:bg-primary-hover disabled:bg-muted disabled:text-muted-foreground";

// "Buy via WhatsApp" and "View store": white with a green edge and text.
const secondaryButtonStyles =
  `${buttonShape} border border-primary/25 bg-surface text-primary hover:bg-primary-soft ` +
  "disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

// Headings of the shelves and the size guide.
const sectionTitleStyles = "font-heading text-lg font-extrabold tracking-tight text-primary sm:text-xl";

// Underlined green text links (policies, "Contact vendor", "View bag").
const textLinkStyles = "rounded-sm font-semibold text-primary underline underline-offset-4 hover:text-primary-hover";

// The white boxes on the right: delivery and the vendor.
const panelStyles = "min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-5";

// A shelf of product cards.
// Below 768px: one row that scrolls sideways, each card 70% of the width
// (at least 144px), so the next card peeks in and shows there is more;
// 45% from 450px. overscroll-x-contain stops a sideways swipe at the end
// of the row from moving the page.
// From 768px: a plain grid of 4 columns that doesn't scroll.
const shelfStyles =
  "mt-3 grid auto-cols-[minmax(9rem,70%)] grid-flow-col gap-3 p-1 " +
  "overflow-x-auto overscroll-x-contain [scrollbar-width:thin] motion-safe:scroll-smooth " +
  "min-[450px]:auto-cols-[45%] " +
  "md:grid-flow-row md:grid-cols-4 md:gap-4 md:overflow-visible";

// The phone bar fixed to the bottom of the screen: white, a soft shadow
// above it, and room for the phone's home bar. Hidden from 1024px, where
// the buy box is always in view beside the photos.
const phoneBarStyles =
  "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface " +
  "pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgb(0_0_0/0.06)] lg:hidden";

// The page: warm off-white. Below 1024px, room at the bottom (80px plus the
// phone's home bar) so the phone bar never covers the footer.
const pageStyles =
  "flex min-h-full flex-col bg-[#f8f8f4] " +
  "pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-0";

export function MarketplaceProductDetails({
  card, product, store, category, related, moreFromStore, storeProductCount, policies, suggestionSource,
}: MarketplaceProductDetailsProps) {
  const router = useRouter();
  const { addToBag, bagCount, openBag, drawer } = useMarketplaceBag();
  const [location, setLocation] = useState<string>(allOfGhana);
  const [selection, setSelection] = useState<OptionSelection>(() => firstSelection(product));
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState<{ id: string; quantity: number; label: string }>();
  const guide = useRef<HTMLDialogElement>(null);

  const photos = productPhotos(product);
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
  const line: CartItem = {
    id: cartItemId(product.slug, variant?.name ?? ""),
    productSlug: product.slug,
    productName: product.name,
    variantName: variant?.name ?? "",
    unitPrice: price.current,
    quantity,
    imageSrc: photos[0],
  };
  // Each option is its own line in the bag, so its id includes the variant.
  let bagProductId = card.id;
  if (variant) {
    bagProductId = `${card.id}:${variant.id}`;
  }
  const quantityInBag = drawer.items.find((entry) => entry.product.id === bagProductId)?.quantity ?? 0;
  // "Added to bag" shows only while it is still true: the same option and
  // quantity as the last add, and the bag still holds at least that many.
  // Changing the option or quantity, or emptying the bag, puts the button back.
  const addedCurrentSelection = added?.id === line.id && added.quantity === quantity && quantityInBag >= quantity;
  const categoryLabel = category ?? product.category;
  // The size guide shows for fashion products that have a "Size" option.
  const sizeGroup = category === "Fashion" && product.optionGroups.find(({ name }) => /^size$/i.test(name.trim()));
  const deliveryPolicy = policies.find(({ key }) => key === "delivery");
  const returnsPolicy = policies.find(({ key }) => key === "returns");

  // The delivery menu: the usual places plus the store's own town (the part
  // of its address before the first comma), each listed once.
  const storeTown = store.location.split(",")[0]?.trim();
  const deliveryLocations: string[] = [...ghanaLocations];
  if (storeTown && !deliveryLocations.includes(storeTown)) {
    deliveryLocations.push(storeTown);
  }

  // "All of Ghana" is not a delivery area, so the order message leaves it blank.
  let deliveryArea = location;
  if (location === allOfGhana) {
    deliveryArea = "";
  }

  // Both are undefined when the store has no WhatsApp number.
  const contactHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));
  let orderHref: string | undefined = undefined;
  if (!unavailable) {
    orderHref = buildWhatsAppUrl(store.whatsAppNumber, buildOrderMessage({
      storeName: store.name,
      items: [line],
      details: { customerName: "", deliveryArea, notes: "" },
    }));
  }

  // "Buy via WhatsApp": a link when the order can be sent; a disabled button
  // when the product can't be bought; nothing when the store has no number.
  let whatsAppAction: ReactNode = null;
  if (orderHref) {
    whatsAppAction = (
      <a href={orderHref} target="_blank" rel="noreferrer" className={secondaryButtonStyles}>
        <MessageCircle aria-hidden="true" className="size-4" /> Buy via WhatsApp
      </a>
    );
  } else if (unavailable) {
    whatsAppAction = <button type="button" disabled className={secondaryButtonStyles}>Buy via WhatsApp</button>;
  }

  // The words and icon on both "Add to bag" buttons.
  let addButtonContent = (
    <>
      <ShoppingBag aria-hidden="true" className="size-4" /> Add to bag
    </>
  );
  if (addedCurrentSelection) {
    addButtonContent = (
      <>
        <Check aria-hidden="true" className="size-4" /> Added to bag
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

  // Adds the chosen option and quantity to the bag as one line, named with
  // its option (for example "Ankara Dress (Medium)").
  function addCurrentProduct() {
    if (unavailable) {
      return;
    }
    addToBag({
      ...card,
      id: bagProductId,
      name: itemName(line),
      price: formatCedis(price.current),
      numericPrice: price.current,
      inStock: true,
    }, quantity);
    setAdded({ id: line.id, quantity, label: `${quantity} × ${itemName(line)} added to your bag.` });
  }

  function renderShelf(id: string, title: string, cards: MarketplaceCardProduct[], storeLink?: string) {
    if (!cards.length) return null;
    return (
      <section aria-labelledby={id}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 id={id} className={sectionTitleStyles}>{title}</h2>
          {storeLink && <Link href={storeLink} className="inline-flex items-center gap-1.5 rounded-sm text-sm font-bold text-primary hover:underline">View all products <ArrowRight aria-hidden="true" className="size-4" /></Link>}
        </div>
        <ul role="list" className={shelfStyles}>
          {cards.map((item) => (
            <li key={item.id} className="min-w-0">
              <MarketplaceProductCard product={item} onAddToBag={addToBag} catalog showCartLabel />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <div className={pageStyles}>
      <MarketplaceHeader
        selectedLocation={location}
        onLocationChange={setLocation}
        locations={deliveryLocations}
        bagCount={bagCount}
        onOpenBag={openBag}
        search={
          <MarketplaceSearch
            placeholder="Search for products, brands and stores…"
            inputLabel="Search marketplace"
            suggestionSource={suggestionSource}
            appearance="marketplace"
            showSubmit
            onSearch={search}
            onSuggestionSelect={chooseSuggestion}
          />
        }
      >
        <MarketplaceCategoryBar selectedCategory={category ?? "All"} onSelectCategory={(next) => router.push(marketplaceCategoryHref(next))} />
      </MarketplaceHeader>

      <main className="flex-1">
        <PageContainer className="pb-10 sm:pb-14">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Marketplace", href: marketplacePageHref }, ...(category ? [{ label: category, href: marketplaceCategoryHref(category) }] : [])]}
            current={product.name}
            className="py-3 sm:py-4"
          />

          <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:items-start lg:gap-7">
            <ProductGallery
              photos={photos}
              productName={product.name}
              marketplace
              className="min-w-0"
              overlay={
                <>
                  {discount > 0 && <span className="absolute top-3 left-3 rounded-full bg-[#fff1e8] px-3 py-1 text-xs font-extrabold text-[#923812]">{discount}% off</span>}
                  <div className="absolute top-3 right-3">
                    <StoreWishlistButton storeSlug={store.slug} productSlug={product.slug} productName={product.name} />
                  </div>
                </>
              }
            />

            <div className="min-w-0 space-y-3">
              <section aria-labelledby="product-title" className="rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-6">
                {categoryLabel && <p className="text-xs font-bold text-primary">{categoryLabel}</p>}
                <h1 id="product-title" className="mt-1 font-heading text-2xl leading-tight font-extrabold tracking-tight text-foreground sm:text-[2rem]">{product.name}</h1>
                <p className="mt-1 text-sm text-muted-foreground">Sold by <Link href={card.vendorHref} className={textLinkStyles}>{store.name}</Link></p>

                <div aria-live="polite" className="mt-4 space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-heading text-2xl font-extrabold tracking-tight text-primary sm:text-[1.8rem]">{formatCedis(price.current)}</span>
                    {discount > 0 && price.original !== undefined && (
                      <>
                        <del className="text-sm text-muted-foreground"><span className="sr-only">Original price </span>{formatCedis(price.original)}</del>
                        <span className="rounded-full bg-[#fff1e8] px-2 py-0.5 text-xs font-bold text-[#923812]">Save {discount}%</span>
                      </>
                    )}
                  </div>
                  <p className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${unavailable ? "bg-warning-soft text-warning-strong" : "bg-primary-soft text-primary"}`}>
                    {!unavailable && <Check aria-hidden="true" className="size-3.5" />}{unavailable ?? "In stock"}
                  </p>
                </div>

                {product.description && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>}

                {hasOptions && (
                  <div className="mt-4 border-t border-border pt-4">
                    <VariantSelector
                      groups={product.optionGroups}
                      selection={selection}
                      onSelect={chooseOption}
                      isValueAvailable={(name, value) => availableOptions(product.optionGroups.findIndex((group) => group.name === name), value).length > 0}
                      showSwatches
                    />
                    {sizeGroup && (
                      <button type="button" onClick={() => guide.current?.showModal()} className={`mt-2 inline-flex min-h-9 items-center gap-1.5 text-xs ${textLinkStyles}`}>
                        <Ruler aria-hidden="true" className="size-4" /> Size guide
                      </button>
                    )}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span aria-hidden="true" className="text-sm font-semibold">Quantity</span>
                  <QuantityControl value={quantity} onChange={setQuantity} max={unavailable ? 1 : largestQuantity} />
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <button type="button" onClick={addCurrentProduct} disabled={Boolean(unavailable)} className={primaryButtonStyles}>
                    {addButtonContent}
                  </button>
                  {whatsAppAction}
                </div>
                {/* role="status" stays on the page even when empty, so screen
                    readers announce "added to your bag" when it fills in. */}
                <div role="status" className={addedCurrentSelection ? "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-primary-soft px-3 py-2 text-sm text-primary" : undefined}>
                  {addedCurrentSelection && (
                    <>
                      <span>{added.label}</span>
                      <button type="button" className={textLinkStyles} onClick={openBag}>View bag</button>
                    </>
                  )}
                </div>
              </section>

              <section aria-labelledby="delivery-heading" className={panelStyles}>
                <h2 id="delivery-heading" className="flex items-center gap-2 font-heading text-base font-extrabold text-primary">
                  <Truck aria-hidden="true" className="size-5" /> Delivery and pickup
                </h2>
                <label className="mt-3 block text-xs font-semibold text-foreground" htmlFor="product-delivery-location">Delivery location</label>
                <select id="product-delivery-location" value={location} onChange={(event) => setLocation(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-input bg-surface px-2 text-base text-foreground sm:text-sm">
                  {deliveryLocations.map((place) => <option key={place}>{place}</option>)}
                </select>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Confirm delivery availability, timing, and fees with the vendor for your location.</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                  {deliveryPolicy && <Link href={deliveryPolicy.href} className={textLinkStyles}>Delivery and pickup policy</Link>}
                  {returnsPolicy && <Link href={returnsPolicy.href} className={textLinkStyles}>Return policy</Link>}
                </div>
              </section>

              <section aria-labelledby="vendor-heading" className={panelStyles}>
                <div className="flex items-center gap-3">
                  <Avatar name={store.name} src={store.logoSrc} size="lg" decorative />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Sold by</p>
                    <h2 id="vendor-heading" className="font-heading text-base font-extrabold text-primary">{store.name}</h2>
                    {store.verified && (
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-primary"><BadgeCheck aria-hidden="true" className="size-4" /> Verified vendor</p>
                    )}
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                      {store.location && <span className="inline-flex items-center gap-1"><MapPin aria-hidden="true" className="size-3.5" />{store.location}</span>}
                      <span>{storeProductCount} {storeProductCount === 1 ? "product" : "products"}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Link href={card.vendorHref} className={secondaryButtonStyles}>View store <ArrowRight aria-hidden="true" className="size-4" /></Link>
                  {contactHref && <a href={contactHref} target="_blank" rel="noreferrer" className={`text-sm ${textLinkStyles}`}>Contact vendor</a>}
                </div>
              </section>
            </div>
          </div>

          <div className="mt-6 space-y-7 sm:mt-9 sm:space-y-9">
            <MarketplaceProductInformation product={product} policies={policies} />
            {renderShelf("you-may-also-like", "You May Also Like", related)}
            {renderShelf("more-from-store", `More from ${store.name}`, moreFromStore, card.vendorHref)}
          </div>
        </PageContainer>
      </main>

      <MarketplaceFooter />
      <div className={phoneBarStyles}>
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-4 py-2.5">
          <div className="min-w-0">
            <p className="font-heading text-lg font-extrabold text-primary">{formatCedis(price.current)}</p>
            {phoneBarNote}
          </div>
          {/* min-w-34: 136px, so the button keeps its width when its words change. */}
          <button type="button" onClick={addCurrentProduct} disabled={Boolean(unavailable)} className={`min-w-34 ${primaryButtonStyles}`}>
            {addButtonContent}
          </button>
        </div>
      </div>
      <MarketplaceBagDrawer {...drawer} />

      {sizeGroup && (
        <dialog ref={guide} aria-labelledby="size-guide-title" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-surface p-5 text-foreground backdrop:bg-foreground/55">
          <div className="flex items-center justify-between gap-3">
            <h2 id="size-guide-title" className={sectionTitleStyles}>Size guide</h2>
            <button type="button" aria-label="Close size guide" onClick={() => guide.current?.close()} className="grid size-10 place-items-center rounded-lg text-primary hover:bg-primary-soft"><X aria-hidden="true" className="size-5" /></button>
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
