import { useId } from "react";

// 8.26 VariantNameField: 44px input for option names such as Size or Color.

type VariantNameFieldProps = {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  className?: string;
};

export function VariantNameField({
  value,
  onChange,
  label = "Option name",
  placeholder = "e.g. Size or Color",
  error,
  className,
}: VariantNameFieldProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <input
        id={inputId}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={40}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 w-full rounded-control border bg-surface px-3.5 text-sm text-foreground transition-colors duration-150 placeholder:text-muted-foreground focus-visible:outline-offset-0 ${
          error
            ? "border-error focus-visible:outline-error"
            : "border-input hover:border-muted-foreground focus-visible:border-primary"
        }`}
      />
      {error && (
        <p id={errorId} className="mt-1 text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}
