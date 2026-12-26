"use client";

// A search icon for a navbar that opens a search field in a dropdown under
// the header. Used by the store website headers and the old marketplace
// header. Submitting, or choosing a suggestion, goes to searchHref?q=... .
//
// The dropdown closes on Escape (focus goes back to the icon), on a press
// outside, or when focus moves out of it.

import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";
import type { SuggestionSource } from "@/lib/types";

type NavbarSearchProps = {
  /** Search results path, without a query string. */
  searchHref: string;
  label: string;
  placeholder?: string;
  defaultQuery?: string;
  suggestionSource?: SuggestionSource;
  className?: string;
  iconClassName?: string;
  strokeWidth?: number;
};

const triggerStyles =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control text-foreground hover:bg-muted";

export function NavbarSearch({
  searchHref,
  label,
  placeholder = "Search products",
  defaultQuery,
  suggestionSource,
  className = triggerStyles,
  iconClassName = "size-5",
  strokeWidth,
}: NavbarSearchProps) {
  const router = useRouter();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (open && event.key === "Escape" && !event.defaultPrevented) {
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
      setOpen(false);
    }
  }

  function search(query: string) {
    setOpen(false);
    trigger.current?.focus();
    router.push(`${searchHref}?${new URLSearchParams({ q: query })}`);
  }

  return (
    <div
      ref={wrapper}
      className="flex shrink-0"
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={trigger}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen(!open)}
        className={className}
      >
        <Search aria-hidden="true" className={iconClassName} strokeWidth={strokeWidth} />
      </button>

      {open && (
        // Anchor to the positioned header so the dropdown fits narrow screens.
        <div
          id={panelId}
          className="absolute inset-x-3 top-full z-50 mx-auto mt-2 max-w-xl rounded-2xl border border-border bg-surface p-3 shadow-lg sm:inset-x-6"
        >
          <MarketplaceSearch
            placeholder={placeholder}
            inputLabel={label}
            defaultQuery={defaultQuery}
            suggestionSource={suggestionSource}
            onSearch={search}
            onSuggestionSelect={(suggestion) => search(suggestion.name)}
            focusOnMount
            showSubmit
          />
        </div>
      )}
    </div>
  );
}
