import { StoreCartProvider } from "@/components/storefront/StoreCartProvider";

// The layout for every store page, /[storeSlug] and its product pages (SV10).
// It keeps one cart for the store, so the cart stays filled when a shopper
// moves between the store page and a product page. The cart lives in the
// browser only, so a reload empties it.
//
// It does not read the store's address (params): the cart does not need it,
// and reading it here would stop this layout from being built ahead of time.
export default function StoreLayout({ children }: LayoutProps<"/[storeSlug]">) {
  return <StoreCartProvider>{children}</StoreCartProvider>;
}
