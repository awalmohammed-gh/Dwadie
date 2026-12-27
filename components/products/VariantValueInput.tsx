"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";

// 8.27 VariantValueInput: Input with removable option-value chips. Several
// values can be typed or pasted at once, with commas between them (18.2).

type VariantValueInputProps = {
  values: string[];
  onChange: (values: string[]) => void;
  label?: string;
  placeholder?: string;
  className?: string;
};

export function VariantValueInput({
  values,
  onChange,
  label = "Option values",
  placeholder = "Type a value (e.g. Small) and press Enter",
  className,
}: VariantValueInputProps) {
  const inputId = useId();
  const [draft, setDraft] = useState("");

  function commitValue(raw: string) {
    const nextValues = [...values];
    for (const typed of raw.split(",")) {
      const value = typed.trim();
      const isNew = nextValues.every((other) => other.toLowerCase() !== value.toLowerCase());
      if (value !== "" && isNew) {
        nextValues.push(value);
      }
    }
    if (nextValues.length > values.length) {
      onChange(nextValues);
    }
    setDraft("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commitValue(draft);
    } else if (
      event.key === "Backspace" &&
      draft === "" &&
      values.length > 0
    ) {
      onChange(values.slice(0, -1));
    }
  }

  function removeValue(target: string) {
    onChange(values.filter((val) => val !== target));
  }

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>

      <div className="flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-control border border-input bg-surface px-2.5 py-1.5 transition-colors duration-150 hover:border-muted-foreground has-[:focus-visible]:border-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-0 has-[:focus-visible]:outline-primary">
        {values.map((val) => (
          <span
            key={val}
            className="inline-flex h-7 items-center gap-1 rounded-full bg-primary-soft pr-1.5 pl-2.5 text-xs font-semibold text-primary"
          >
            <span>{val}</span>
            <button
              type="button"
              onClick={() => removeValue(val)}
              aria-label={`Remove ${val}`}
              className="inline-flex size-4.5 items-center justify-center rounded-full text-primary/80 transition-colors hover:bg-primary hover:text-surface"
            >
              <X aria-hidden="true" className="size-3" />
            </button>
          </span>
        ))}

        <input
          id={inputId}
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => commitValue(draft)}
          placeholder={values.length === 0 ? placeholder : "Add another…"}
          className="h-7 min-w-36 flex-1 bg-transparent px-1 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
        />
      </div>
    </div>
  );
}
