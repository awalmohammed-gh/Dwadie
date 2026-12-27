import { useId } from "react";
import { Search, X } from "lucide-react";

// 8.2 ProductSearchInput: 44px height, search icon and clear action.

type ProductSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

export function ProductSearchInput({
  value,
  onChange,
  placeholder = "Search products…",
  className,
}: ProductSearchInputProps) {
  const inputId = useId();

  return (
    <div className={["relative min-w-0", className].filter(Boolean).join(" ")}>
      <label htmlFor={inputId} className="sr-only">
        Search products
      </label>

      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
      />

      <input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-control border border-input bg-surface pr-10 pl-10 text-base text-foreground sm:text-sm transition-colors duration-150 placeholder:text-muted-foreground hover:border-muted-foreground focus-visible:border-primary focus-visible:outline-offset-0 [&::-webkit-search-cancel-button]:hidden"
      />

      {value !== "" && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute top-1/2 right-2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}
