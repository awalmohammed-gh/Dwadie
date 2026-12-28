"use client";

import { useId } from "react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import {
  FieldGroup,
  fieldGroupInputStyles,
} from "@/components/onboarding/FieldGroup";
import { productAddress, productAddressStart } from "@/lib/products";

// 8.16 ProductSlugField: Editable slug and public product URL preview. When
// another product has the address, a free one can be taken instead (18.2).

type ProductSlugFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** An address that is free, when the typed one is taken. */
  freeSlug?: string;
  className?: string;
};

export function ProductSlugField({
  value,
  onChange,
  error,
  freeSlug,
  className,
}: ProductSlugFieldProps) {
  const { storeLink } = useVendorDashboard();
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
          {productAddressStart(storeLink)}
        </span>
        <input
          id={inputId}
          name="productSlug"
          type="text"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={64}
          placeholder="your-product"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${messageId} ${previewId}`}
          className={`${fieldGroupInputStyles} sm:pl-3`}
        />
      </FieldGroup>

      {freeSlug !== undefined && (
        <button
          type="button"
          onClick={() => onChange(freeSlug)}
          className="mt-2 inline-flex min-h-11 items-center rounded-control border border-border bg-surface px-3.5 text-left text-sm font-semibold wrap-anywhere text-primary transition-colors hover:bg-muted"
        >
          Use {freeSlug} instead
        </button>
      )}

      <p id={previewId} className="mt-1.5 text-[0.8125rem] text-muted-foreground">
        Public product URL:{" "}
        <span className="break-words font-semibold text-foreground">
          https://{productAddress(storeLink, value)}
        </span>
      </p>
    </div>
  );
}
