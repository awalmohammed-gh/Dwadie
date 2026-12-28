import Image from "next/image";
import { formatCount } from "@/lib/dashboard";
import type { PopularProduct } from "@/lib/analytics";

// One product in the popular products table (14.7): a 40px square photo
// and the product's name, then its views and its WhatsApp checkout
// attempts, the numbers lined up on the right (14.8).
//
// Server Component: no state. Used inside PopularProductsTable.

type PopularProductRowProps = {
  product: PopularProduct;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "border-t border-border";

// The product cell: the photo and the name, 12px apart, 10px above and
// below.
const productCellStyles = "py-2.5 pr-4";
const productContentStyles = "flex items-center gap-3";

// 40px square photo, 8px corners, grey while loading.
const thumbnailStyles = "relative size-10 shrink-0 overflow-hidden rounded-lg bg-muted";

// 14px medium name, cut with "..." if it can't fit on one line.
const nameStyles = "min-w-0 truncate text-sm font-medium text-foreground";

// The numbers: right aligned, every digit the same width, so they line up
// down the column.
const numberCellStyles = "py-2.5 pl-4 text-right text-sm text-foreground tabular-nums";

export function PopularProductRow({ product }: PopularProductRowProps) {
  return (
    <tr className={rowStyles}>
      <th scope="row" className={`${productCellStyles} font-normal`}>
        <div className={productContentStyles}>
          <span className={thumbnailStyles}>
            {/* Decorative: the name beside it says what it is. */}
            {product.imageSrc !== undefined && (
              <Image src={product.imageSrc} alt="" fill sizes="40px" className="object-cover" />
            )}
          </span>
          <span className={nameStyles}>{product.name}</span>
        </div>
      </th>
      <td className={numberCellStyles}>{formatCount(product.views)}</td>
      <td className={numberCellStyles}>{formatCount(product.clicks)}</td>
    </tr>
  );
}
