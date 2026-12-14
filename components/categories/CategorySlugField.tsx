import { useId } from "react";
import {
  FieldGroup,
  fieldGroupInputStyles,
} from "@/components/onboarding/FieldGroup";
import {
  buildCategoryPublicUrl,
  categoryStorePrefix,
} from "@/lib/vendor-categories";

// 9.3 CategorySlugField: 48px input with URL-friendly preview.

type CategorySlugFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function CategorySlugField({
  value,
  onChange,
  error,
  className,
}: CategorySlugFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const previewId = `${inputId}-preview`;

  return (
    <div className={className}>
      <FieldGroup
        label="Category slug *"
        inputId={inputId}
        messageId={messageId}
        helperText="Lowercase letters, numbers, and hyphens."
        error={error}
      >
        <span
          aria-hidden="true"
          className="hidden shrink-0 items-center border-r border-border bg-muted px-3 text-sm text-muted-foreground sm:flex"
        >
          {categoryStorePrefix}
        </span>
        <input
          id={inputId}
          name="categorySlug"
          type="text"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={56}
          placeholder="dresses"
          value={value}
          onChange={(event) =>
            onChange(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
          }
          aria-invalid={error ? true : undefined}
          aria-describedby={`${messageId} ${previewId}`}
          className={`${fieldGroupInputStyles} sm:pl-3`}
        />
      </FieldGroup>

      <p id={previewId} className="mt-1.5 text-[0.8125rem] text-muted-foreground">
        Public URL:{" "}
        <span className="break-words font-semibold text-foreground">
          https://{buildCategoryPublicUrl(value)}
        </span>
      </p>
    </div>
  );
}
