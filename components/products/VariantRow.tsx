import { useId } from "react";
import { Switch } from "@/components/ui/Switch";
import type { VendorProductVariant } from "@/lib/types";

// 8.28 VariantRow: Variant name, price and availability controls.

type VariantRowProps = {
  variant: VendorProductVariant;
  onPriceChange: (price: number) => void;
  onAvailabilityChange: (available: boolean) => void;
};

export function VariantRow({
  variant,
  onPriceChange,
  onAvailabilityChange,
}: VariantRowProps) {
  const priceId = useId();

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Variant Name */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {variant.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {variant.available ? "Available for WhatsApp orders" : "Unavailable"}
        </p>
      </div>

      {/* Price + Availability Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
        <div className="flex h-10 w-34 overflow-hidden rounded-control border border-input bg-surface transition-colors hover:border-muted-foreground has-[:focus-visible]:border-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-0 has-[:focus-visible]:outline-primary">
          <label htmlFor={priceId} className="sr-only">
            Price for {variant.name} in GHS
          </label>
          <span
            aria-hidden="true"
            className="flex items-center border-r border-border bg-muted px-2.5 text-xs font-semibold text-muted-foreground"
          >
            GHS
          </span>
          <input
            id={priceId}
            type="text"
            inputMode="decimal"
            value={variant.price > 0 ? String(variant.price) : ""}
            placeholder="0"
            onChange={(event) => {
              const cleaned = event.target.value.replace(/[^0-9.]/g, "");
              onPriceChange(cleaned === "" ? 0 : Number(cleaned));
            }}
            className="h-full min-w-0 flex-1 bg-transparent px-2.5 text-sm text-foreground tabular-nums focus-visible:outline-none"
          />
        </div>

        <Switch
          label={
            <span className="text-xs font-medium text-muted-foreground">
              In stock
            </span>
          }
          checked={variant.available}
          onChange={(event) => onAvailabilityChange(event.target.checked)}
          className="[&_label]:min-h-9 [&_label]:gap-2.5 [&_label]:py-1"
        />
      </div>
    </div>
  );
}
