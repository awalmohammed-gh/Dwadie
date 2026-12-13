import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { formatCedis } from "@/lib/format-price";
import { sampleProducts } from "@/lib/sample-store";

// The brand side of the sign in and sign up pages (5.1, redesigned in RD1):
// a photo filling the whole panel under a dark green fade, the white logo at
// the top, a small frosted "New order" card, and the headline at the bottom.
// The authentication layout (5.16) puts it beside the form.
//
// Server Component (BP8): no state, nothing to click except the logo.
//
// Hidden below 1024px (BP6): on narrower screens the form needs the whole
// width, and nothing here is needed to sign in (BP7).

type AuthBrandPanelProps = {
  /** The headline before the lime words, e.g. "Your shop,". */
  title?: string;
  /** The lime words, e.g. "one link". */
  highlight?: string;
  /** The headline after the lime words, e.g. "away.". */
  titleEnd?: string;
  /** The line under the headline. */
  description?: string;
  /** Photo address, e.g. a file in public/images. */
  imageSrc?: string;
  /** Describe the photo only if it carries meaning. Defaults to "": the
      photo is decorative (BP7). */
  imageAlt?: string;
  /** For layout only (outer spacing, height). */
  className?: string;
};

// The copy agreed in BP3 and BP4. Sign up can pass different words.
const defaultTitle = "Your shop,";
const defaultHighlight = "one link";
const defaultTitleEnd = "away.";
const defaultDescription =
  "Share your products, take orders and get paid, all in one place.";

// The Ankara Dress photo for now (BP5): replace it with a licensed photo of a
// business owner when one is chosen (R10).
const sampleProduct = sampleProducts.ankaraDress;
const defaultImageSrc = sampleProduct.imageSrc;

// ── Styles ───────────────────────────────────────────────────

// The panel (RD1): forest green under everything, as tall as its column.
// relative (or the layout's sticky) and overflow-hidden hold the photo
// inside it. 48px padding (64px from 1280px). Logo at the top, the order
// card and the text at the bottom.
// hidden lg:flex: not shown below 1024px (BP6).
const panelStyles =
  "relative hidden flex-col justify-between overflow-hidden bg-primary p-12 " +
  "text-surface lg:flex xl:p-16";

// The layer behind the logo and text: covers the whole panel.
const backLayerStyles = "absolute inset-0";

// The photo (RD1): fills the whole panel, cropped to fill, its top kept in
// view.
const photoStyles = "object-cover object-top";

// The dark green fade over the photo (RD1): strong at the top behind the
// logo, light in the middle so the photo shows, and solid green at the
// bottom behind the headline, so the white text stays at least 7:1.
const fadeStyles =
  "absolute inset-0 bg-linear-to-b from-primary/80 via-primary/30 via-40% to-primary to-85%";

// Everything in front of the photo and fade.
const frontStyles = "relative";

// The frosted order card (RD2): see-through white with a blur, a fine white
// edge, 16px corners. A drawing of what sellers get, not a real order, so
// screen readers skip it.
const orderCardStyles =
  "flex w-fit items-center gap-3 rounded-2xl border border-surface/25 bg-surface/15 " +
  "py-3 pr-5 pl-3 backdrop-blur-md";

// The lime circle with a dark green bag.
const orderIconStyles =
  "flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary";

// "New order" in white at 80%, the product and price in white.
const orderLabelStyles = "text-xs font-medium text-surface/80";
const orderDetailStyles = "text-sm font-semibold text-surface";

// The headline (BP3): white, semibold heading font, 36px at 1024px and 44px
// from 1280px, lines close together, at most 448px wide (max-w-md). 24px
// under the order card.
const titleStyles =
  "mt-6 max-w-md font-heading text-4xl font-semibold leading-tight tracking-tight " +
  "xl:text-[2.75rem]";

// The lime words (BP3): #d6f36b, about 9.4:1 on the green. whitespace-nowrap
// keeps them on one line, so "one" and "link" are never split.
const highlightStyles = "whitespace-nowrap text-accent";

// The line under the headline (BP4): 16px white at 80% (about 8.5:1), 16px
// below the headline.
const descriptionStyles = "mt-4 max-w-md text-base leading-relaxed text-surface/80";

// What width the photo is shown at, so the browser picks a small enough file:
// half the screen from 1024px (5.16). Below 1024px the panel is hidden, and a
// hidden photo that loads lazily is never downloaded (AU6).
const photoSizes = "(min-width: 1024px) 50vw, 100vw";

export function AuthBrandPanel({
  title = defaultTitle,
  highlight = defaultHighlight,
  titleEnd = defaultTitleEnd,
  description = defaultDescription,
  imageSrc = defaultImageSrc,
  imageAlt = "",
  className,
}: AuthBrandPanelProps) {
  const panelClasses = [panelStyles, className].filter(Boolean).join(" ");

  return (
    <div className={panelClasses}>
      {/* Behind everything: the photo and the fade over it, in their own
          layer. The layer is absolute, so the photo always has a positioned
          box to fill, even when the layout makes the panel sticky. */}
      <div className={backLayerStyles}>
        <Image src={imageSrc} alt={imageAlt} fill sizes={photoSizes} className={photoStyles} />
        <div aria-hidden="true" className={fadeStyles} />
      </div>

      {/* The white logo, linking home (BP2). */}
      <div className={frontStyles}>
        <Logo colour="white" />
      </div>

      <div className={frontStyles}>
        {/* The order card (RD2), hidden from screen readers. */}
        <div aria-hidden="true" className={orderCardStyles}>
          <span className={orderIconStyles}>
            <ShoppingBag className="size-5" />
          </span>
          <span>
            <span className={`block ${orderLabelStyles}`}>New order</span>
            <span className={`block ${orderDetailStyles}`}>
              {sampleProduct.name}, {formatCedis(sampleProduct.price)}
            </span>
          </span>
        </div>

        {/* A paragraph, not a heading (BP7): the form's heading (5.3) is the
            page's first heading. The three parts sit on one line, so the
            spaces between them are kept. */}
        <p className={titleStyles}>
          {title} <span className={highlightStyles}>{highlight}</span> {titleEnd}
        </p>
        <p className={descriptionStyles}>{description}</p>
      </div>
    </div>
  );
}
