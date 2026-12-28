import Image from "next/image";
import { MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";

// A small, read-only picture of the store (12.10, 17.18) in two parts: the
// website's header (logo and name) with two of its product cards whose
// price and button use the chosen colours, then its marketplace card (the
// cover, logo, name and place). It changes as the vendor edits the Branding
// tab, before anything is saved.
//
// Nothing in it can be clicked or reached with the keyboard: it is a
// picture of the page, not the page. Screen readers hear one sentence
// describing it instead of its parts.
//
// Server Component: no state.

type PreviewProduct = {
  name: string;
  /** As shown, e.g. "GH₵248.00". */
  price: string;
  /** Leave out for a plain square. */
  imageSrc?: string;
};

type StorePreviewProps = {
  storeName: string;
  /** e.g. "Fashion · Accra". */
  storeDetails: string;
  /** The shop's products. The first two show; without any, "Your product". */
  products?: PreviewProduct[];
  /** The logo's address. Leave out to show initials. */
  logoSrc?: string;
  /** The cover's address. Leave out for the plain pale green band. */
  coverSrc?: string;
  /** The accent colour, e.g. "#113F36". */
  accentColor: string;
  /** The price's colour. Defaults to the accent colour. */
  priceColor?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The frame: a light edge, 12px corners, the page's background inside.
const frameStyles = "overflow-hidden rounded-xl border border-border bg-background";

// A thin bar above each part, with its caption.
const captionStyles =
  "border-b border-border bg-surface px-4 py-2 text-xs font-medium text-muted-foreground";

// The website's header: the logo, when there is one, and the name in the
// main colour.
const headerStyles = "flex items-center gap-2.5 px-4 py-3";
const wordmarkStyles = "truncate font-heading text-base font-semibold";

// The cover: 96px tall, pale green when there is no picture.
const coverStyles = "relative h-24 bg-primary-soft";

// The store's details, the logo lifted over the cover's edge.
const profileStyles = "px-4 pb-4";
const avatarStyles = "-mt-6 inline-flex rounded-full bg-surface p-0.5 shadow-sm";
const nameStyles = "mt-2 truncate font-heading text-base font-bold text-foreground";
const detailsStyles = "mt-0.5 flex items-center gap-1 text-xs text-muted-foreground";

// Two products side by side.
const productsStyles = "grid grid-cols-2 gap-3 px-4 pb-4";

// The second part's caption also has a line above it.
const secondCaptionStyles = `border-t ${captionStyles}`;
const cardStyles = "rounded-lg border border-border bg-surface p-2";
const photoStyles = "relative aspect-square overflow-hidden rounded-md bg-muted";
const productNameStyles = "mt-2 truncate text-xs font-medium text-foreground";
const priceStyles = "mt-0.5 text-sm font-bold";

// A pretend button: the accent colour with white text.
const buttonStyles =
  "mt-2 flex h-7 items-center justify-center rounded-md text-[11px] font-semibold text-surface";

/** For a shop without products, so the colours still show on a price and a
    button. */
const exampleProducts: PreviewProduct[] = [
  { name: "Your product", price: "GH₵100.00" },
  { name: "Another product", price: "GH₵60.00" },
];

export function StorePreview({
  storeName,
  storeDetails,
  products = [],
  logoSrc,
  coverSrc,
  accentColor,
  priceColor = accentColor,
  className,
}: StorePreviewProps) {
  const shownProducts = products.length > 0 ? products.slice(0, 2) : exampleProducts;

  return (
    <figure className={className}>
      <div className={frameStyles}>
        <p aria-hidden="true" className={captionStyles}>
          Your website
        </p>

        {/* inert: nothing inside can be clicked or focused. aria-hidden: the
            caption below describes it instead. */}
        <div inert aria-hidden="true">
          <div className={headerStyles}>
            {logoSrc !== undefined && (
              <Avatar name={storeName} src={logoSrc} size="sm" decorative />
            )}
            <span className={wordmarkStyles} style={{ color: accentColor }}>
              {storeName}
            </span>
          </div>

          <div className={productsStyles}>
            {shownProducts.map((product) => (
              <div key={product.name} className={cardStyles}>
                <div className={photoStyles}>
                  {product.imageSrc !== undefined && (
                    <Image
                      src={product.imageSrc}
                      alt=""
                      fill
                      unoptimized
                      sizes="140px"
                      className="object-cover"
                    />
                  )}
                </div>
                <p className={productNameStyles}>{product.name}</p>
                <p className={priceStyles} style={{ color: priceColor }}>
                  {product.price}
                </p>
                <span className={buttonStyles} style={{ backgroundColor: accentColor }}>
                  Add to cart
                </span>
              </div>
            ))}
          </div>

          <p className={secondCaptionStyles}>In the marketplace</p>
          <div className={coverStyles}>
            {coverSrc !== undefined && (
              <Image src={coverSrc} alt="" fill unoptimized sizes="400px" className="object-cover" />
            )}
          </div>

          <div className={profileStyles}>
            <span className={avatarStyles}>
              <Avatar name={storeName} src={logoSrc} size="lg" decorative />
            </span>
            <p className={nameStyles}>{storeName}</p>
            <p className={detailsStyles}>
              <MapPin className="size-3" />
              {storeDetails}
            </p>
          </div>
        </div>
      </div>

      <figcaption className="sr-only">
        A preview of {storeName}&apos;s website and marketplace card with the chosen
        logo, cover, button colour {accentColor} and price colour {priceColor}.
      </figcaption>
    </figure>
  );
}
