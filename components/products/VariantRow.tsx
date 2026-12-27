import { useId } from "react";
import { Switch } from "@/components/ui/Switch";
import { typedCount, typedPrice } from "@/lib/product-form";
import type { ProductFormOption, ProductFormOptionErrors } from "@/lib/types";

// 8.28 VariantRow: one option's name and price, and its stock (18.2): a number
// when the vendor counts it, otherwise a switch.

type VariantRowProps = {
  option: ProductFormOption;
  /** What the option costs while its own price is empty. */
  productPrice: string;
  countsStock: boolean;
  errors?: ProductFormOptionErrors;
  onChange: (changes: Partial<ProductFormOption>) => void;
};

// ── Styles ───────────────────────────────────────────────────

// The name above the two controls on a phone, and beside them from 640px.
const rowStyles =
  "flex flex-col gap-3 rounded-xl border border-border bg-surface px-4 py-3 " +
  "sm:flex-row sm:items-start sm:justify-between";
const nameStyles =
  "min-w-0 flex-1 text-sm font-semibold wrap-anywhere text-foreground sm:pt-3";

const boxStyles =
  "flex h-11 overflow-hidden rounded-control border bg-surface transition-colors " +
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-0";
const normalBox =
  "border-input hover:border-muted-foreground has-[:focus-visible]:border-primary " +
  "has-[:focus-visible]:outline-primary";
const errorBox = "border-error has-[:focus-visible]:outline-error";

const unitStyles =
  "flex items-center border-r border-border bg-muted px-2.5 text-xs font-semibold text-muted-foreground";

// 16px on phones, so the browser doesn't zoom in on the field.
const inputStyles =
  "h-full min-w-0 flex-1 bg-transparent px-2.5 text-base text-foreground tabular-nums " +
  "placeholder:text-muted-foreground focus-visible:outline-none sm:text-sm";

export function VariantRow({
  option,
  productPrice,
  countsStock,
  errors,
  onChange,
}: VariantRowProps) {
  return (
    <li className={rowStyles}>
      <p className={nameStyles}>{option.name}</p>

      <div className="flex items-start gap-3">
        <SmallField
          label={`Price of ${option.name} in GHS`}
          unit="GHS"
          inputMode="decimal"
          placeholder={productPrice || "0.00"}
          value={option.price}
          error={errors?.price}
          onChange={(text) => onChange({ price: typedPrice(text) })}
          className="min-w-0 flex-1 sm:w-36 sm:flex-none"
        />

        {countsStock ? (
          <SmallField
            label={`Stock of ${option.name}`}
            unit="Stock"
            inputMode="numeric"
            placeholder="0"
            value={option.stock}
            error={errors?.stock}
            onChange={(text) => onChange({ stock: typedCount(text) })}
            className="min-w-0 flex-1 sm:w-32 sm:flex-none"
          />
        ) : (
          <Switch
            label={
              <span className="text-xs font-medium text-muted-foreground">
                <span className="sr-only">{option.name} is </span>
                In stock
              </span>
            }
            checked={option.available}
            onChange={(event) => onChange({ available: event.target.checked })}
            className="shrink-0 [&_label]:min-h-11 [&_label]:gap-2.5 [&_label]:py-1"
          />
        )}
      </div>
    </li>
  );
}

type SmallFieldProps = {
  /** For screen readers: the option's name is printed beside the field. */
  label: string;
  unit: string;
  inputMode: "decimal" | "numeric";
  placeholder: string;
  value: string;
  error?: string;
  onChange: (text: string) => void;
  className: string;
};

/** A narrow box with its unit in front. */
function SmallField({
  label,
  unit,
  inputMode,
  placeholder,
  value,
  error,
  onChange,
  className,
}: SmallFieldProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;

  return (
    <div className={className}>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <div className={`${boxStyles} ${error ? errorBox : normalBox}`}>
        <span aria-hidden="true" className={unitStyles}>
          {unit}
        </span>
        <input
          id={inputId}
          type="text"
          inputMode={inputMode}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={inputStyles}
        />
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
