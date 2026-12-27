"use client";

import { useState, type KeyboardEvent } from "react";
import { Check, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { checkNewCategory, chosenKinds, type KindsChoice } from "@/lib/product-kinds";
import type { StoreCategoryChoice } from "@/lib/types";

// The first categories of a new store (17.36): suggestions for each kind of
// product the vendor sells, already ticked, and a box to add their own.
//
// Client Component: it keeps what is typed until it is added.

type StarterCategoryPickerProps = {
  kinds: KindsChoice;
  categories: StoreCategoryChoice[];
  onChange: (categories: StoreCategoryChoice[]) => void;
};

// ── Styles ───────────────────────────────────────────────────

const chipsStyles = "flex flex-wrap gap-2";
const chipBase =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium " +
  "transition-colors duration-150";
const suggestionStyles =
  `${chipBase} group cursor-pointer border-input bg-surface text-foreground hover:border-primary ` +
  "has-checked:border-primary has-checked:bg-primary-soft has-checked:text-primary " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary";
const ownCategoryStyles =
  `${chipBase} border-primary bg-primary-soft text-primary hover:bg-surface`;

// The box, what kind it is, and the button: on one line when there is room.
const addRowStyles = "mt-5 grid items-start gap-3 @min-[27rem]:grid-cols-[minmax(0,1fr)_auto]";
const addRowWithKindStyles =
  "mt-5 grid items-start gap-3 @min-[27rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]";
// 28px down, so the button lines up with the boxes under their labels.
const addButtonStyles = "@min-[27rem]:mt-7";

export function StarterCategoryPicker({ kinds, categories, onChange }: StarterCategoryPickerProps) {
  const [newName, setNewName] = useState("");
  const [newKind, setNewKind] = useState("");
  const [error, setError] = useState<string>();

  const groups = chosenKinds(kinds);
  const hasSeveralKinds = groups.length > 1;
  // The kind last chosen in the list may have been taken away since.
  const kindForNew = kinds.sells.includes(newKind) ? newKind : kinds.category;

  function remove(name: string) {
    onChange(categories.filter((category) => category.name !== name));
  }

  function addNew() {
    const message = checkNewCategory(categories, newName);
    setError(message);
    if (message === undefined) {
      onChange([...categories, { name: newName.trim(), kind: kindForNew }]);
      setNewName("");
    }
  }

  // Enter adds the category. Without this it would press Continue.
  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      addNew();
    }
  }

  return (
    <section aria-labelledby="starter-categories-heading" className="@container">
      <h2
        id="starter-categories-heading"
        className="font-heading text-base font-bold text-foreground"
      >
        Your store categories
      </h2>
      <p className="mt-0.5 text-sm text-muted-foreground">
        Untick what you don&apos;t need. Customers see a category once it has a product.
      </p>

      <div className="mt-4 space-y-4">
        {groups.map(({ name: kind, starterCategories }) => {
          const ownCategories = categories.filter(
            (category) => category.kind === kind && !starterCategories.includes(category.name),
          );
          if (starterCategories.length === 0 && ownCategories.length === 0) {
            return null;
          }
          return (
            <fieldset key={kind}>
              <legend className={hasSeveralKinds ? "mb-2 text-sm font-medium" : "sr-only"}>
                {kind}
              </legend>
              <div className={chipsStyles}>
                {starterCategories.map((name) => {
                  const isChosen = categories.some((category) => category.name === name);
                  return (
                    <label key={name} className={suggestionStyles}>
                      <input
                        type="checkbox"
                        checked={isChosen}
                        onChange={() =>
                          isChosen ? remove(name) : onChange([...categories, { name, kind }])
                        }
                        className="sr-only"
                      />
                      {isChosen ? (
                        <Check aria-hidden="true" className="size-4" />
                      ) : (
                        <Plus aria-hidden="true" className="size-4 text-muted-foreground" />
                      )}
                      {name}
                    </label>
                  );
                })}
                {ownCategories.map(({ name }) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => remove(name)}
                    aria-label={`Remove ${name}`}
                    className={ownCategoryStyles}
                  >
                    {name}
                    <X aria-hidden="true" className="size-4" />
                  </button>
                ))}
              </div>
            </fieldset>
          );
        })}
      </div>

      <div className={hasSeveralKinds ? addRowWithKindStyles : addRowStyles}>
        <Input
          label="Add your own (optional)"
          name="newCategory"
          maxLength={40}
          placeholder="e.g. Gift Sets"
          value={newName}
          onChange={(event) => {
            setNewName(event.target.value);
            setError(undefined);
          }}
          onKeyDown={handleKeyDown}
          error={error}
        />
        {hasSeveralKinds && (
          <Select
            label="Kind of product"
            name="newCategoryKind"
            value={kindForNew}
            onChange={(event) => setNewKind(event.target.value)}
          >
            {groups.map(({ name }) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </Select>
        )}
        <Button variant="outline" onClick={addNew} className={addButtonStyles}>
          Add
        </Button>
      </div>
    </section>
  );
}
