import { useId } from "react";
import {
  FieldGroup,
  fieldGroupInputStyles,
} from "@/components/onboarding/FieldGroup";

// 8.19 ProductPriceField: 48px numeric input with GHS prefix.

type ProductPriceFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function ProductPriceField({
  value,
  onChange,
  error,
  className,
}: ProductPriceFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;

  return (
    <FieldGroup
      label="Regular price *"
      inputId={inputId}
      messageId={messageId}
      helperText="Price in Ghana cedis (GHS)."
      error={error}
      className={className}
    >
      <span
        aria-hidden="true"
        className="flex shrink-0 items-center border-r border-border bg-muted px-3.5 text-sm font-semibold text-muted-foreground"
      >
        GHS
      </span>
      <input
        id={inputId}
        name="price"
        type="text"
        inputMode="decimal"
        placeholder="0.00"
        value={value}
        onChange={(event) => {
          const cleaned = event.target.value.replace(/[^0-9.]/g, "");
          const [whole, ...decimals] = cleaned.split(".");
          const normalized =
            decimals.length > 0
              ? `${whole ?? ""}.${decimals.join("").slice(0, 2)}`
              : (whole ?? "");
          onChange(normalized);
        }}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        className={`${fieldGroupInputStyles} pl-3.5 tabular-nums`}
      />
    </FieldGroup>
  );
}
