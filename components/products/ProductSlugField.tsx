import { useId } from "react";
import {
  FieldGroup,
  fieldGroupInputStyles,
} from "@/components/onboarding/FieldGroup";
import { buildProductPublicUrl, productStorePrefix } from "@/lib/products";

// 8.16 ProductSlugField: Editable slug and public product URL preview.

type ProductSlugFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function ProductSlugField({
  value,
  onChange,
  error,
  className,
}: ProductSlugFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const previewId = `${inputId}-preview`;

  return (
    <div className={className}>
      <FieldGroup
        label="Product URL slug"
        inputId={inputId}
        messageId={messageId}
        helperText="Lowercase letters, numbers, and hyphens."
        error={error}
      >
        <span
          aria-hidden="true"
          className="hidden shrink-0 items-center border-r border-border bg-muted px-3 text-sm text-muted-foreground sm:flex"
        >
          {productStorePrefix}
        </span>
        <input
          id={inputId}
          name="productSlug"
          type="text"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={64}
          placeholder="ankara-wrap-dress"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${messageId} ${previewId}`}
          className={`${fieldGroupInputStyles} sm:pl-3`}
        />
      </FieldGroup>

      <p id={previewId} className="mt-1.5 text-[0.8125rem] text-muted-foreground">
        Public product URL:{" "}
        <span className="break-words font-semibold text-foreground">
          https://{buildProductPublicUrl(value)}
        </span>
      </p>
    </div>
  );
}
