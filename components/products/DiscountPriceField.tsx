import { useId } from "react";
import {
  FieldGroup,
  fieldGroupInputStyles,
} from "@/components/onboarding/FieldGroup";

// 8.20 DiscountPriceField: Optional price field and appropriate validation.

type DiscountPriceFieldProps = {
  value: string;
  regularPrice?: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function DiscountPriceField({
  value,
  regularPrice,
  onChange,
  error,
  className,
}: DiscountPriceFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;

  let liveError = error;
  if (!liveError && value.trim() !== "" && regularPrice && regularPrice.trim() !== "") {
    const reg = Number(regularPrice);
    const disc = Number(value);
    if (!Number.isNaN(reg) && !Number.isNaN(disc) && disc >= reg) {
      liveError = "Discount price must be lower than the regular price.";
    }
  }

  return (
    <FieldGroup
      label="Discount price (optional)"
      inputId={inputId}
      messageId={messageId}
      helperText="Leave empty when not on sale."
      error={liveError}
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
        name="discountPrice"
        type="text"
        inputMode="decimal"
        placeholder="Optional"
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
        aria-invalid={liveError ? true : undefined}
        aria-describedby={messageId}
        className={`${fieldGroupInputStyles} pl-3.5 tabular-nums`}
      />
    </FieldGroup>
  );
}
