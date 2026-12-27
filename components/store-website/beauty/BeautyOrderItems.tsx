import { ProductImage } from "@/components/marketplace/ProductImage";
import { itemTotal } from "@/lib/cart";
import { itemOptionText, type OptionsByProduct } from "@/lib/checkout";
import { formatCedis } from "@/lib/format-price";
import type { ShopOrder } from "@/lib/types";

// The products ordered from a Beauty store: a photo with the quantity on its
// corner, the name and what it costs. Shared by the checkout (17.35) and the
// page after it (18.4).

type BeautyOrderItemsProps = {
  order: ShopOrder;
  /** What the products' options are called. */
  productOptions: OptionsByProduct;
  /** For layout only (its spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const quantityStyles =
  "absolute -top-2 -right-2 grid h-6 min-w-6 place-items-center rounded-full bg-store-primary px-1.5 " +
  "text-xs leading-none font-semibold text-surface tabular-nums ring-2 ring-surface";

export function BeautyOrderItems({ order, productOptions, className }: BeautyOrderItemsProps) {
  return (
    <ul role="list" className={className}>
      {order.items.map((item) => {
        const optionText = itemOptionText(productOptions, order.shop.slug, item);
        return (
          <li key={item.id} className="flex items-center gap-4">
            <div className="relative shrink-0">
              <ProductImage
                src={item.imageSrc}
                alt=""
                sizes="64px"
                className="size-16! rounded-control border border-store-primary/12"
              />
              <span className={quantityStyles}>
                <span className="sr-only">Quantity </span>
                {item.quantity}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base leading-6 font-medium">{item.productName}</p>
              {optionText !== "" && (
                <p className="text-sm leading-5 text-muted-foreground">{optionText}</p>
              )}
            </div>
            <p className="shrink-0 text-base font-medium tabular-nums">{formatCedis(itemTotal(item))}</p>
          </li>
        );
      })}
    </ul>
  );
}
