import { ProductAvailabilityControl } from "@/components/products/ProductAvailabilityControl";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import { typedCount } from "@/lib/product-form";
import type { ProductFormErrors, ProductFormValues } from "@/lib/types";

// The "Stock" of the product form (18.2). A vendor who counts gives a number,
// here or for each option; one who doesn't says whether it is in stock. The
// product code is optional.

type ProductStockFieldsProps = {
  values: ProductFormValues;
  errors: ProductFormErrors;
  onChange: (changes: Partial<ProductFormValues>) => void;
};

export function ProductStockFields({ values, errors, onChange }: ProductStockFieldsProps) {
  const hasOptions = values.variants.length > 0;

  return (
    <div className="flex flex-col gap-5">
      <Switch
        label="I count my stock"
        description="It becomes out of stock when you reach 0."
        checked={values.countsStock}
        onChange={(event) => onChange({ countsStock: event.target.checked })}
      />

      {values.countsStock && hasOptions && (
        <p className="rounded-lg bg-muted px-3.5 py-2.5 text-sm text-foreground">
          Enter the stock of each option under Options.
        </p>
      )}

      {!values.countsStock && (
        <ProductAvailabilityControl
          value={values.availability}
          onChange={(availability) => onChange({ availability })}
        />
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {values.countsStock && !hasOptions && (
          <Input
            label="How many you have"
            name="productStock"
            inputMode="numeric"
            placeholder="e.g. 12"
            value={values.stock}
            onChange={(event) => onChange({ stock: typedCount(event.target.value) })}
            error={errors.stock}
          />
        )}
        <Input
          label="Product code, SKU (optional)"
          name="productSku"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          maxLength={40}
          placeholder="e.g. AF-DRS-002"
          value={values.sku}
          onChange={(event) => onChange({ sku: event.target.value })}
          helperText="Your own code for finding it. Customers don't see it."
          error={errors.sku}
        />
      </div>
    </div>
  );
}
