import { Plus, Trash2 } from "lucide-react";
import { VariantNameField } from "@/components/products/VariantNameField";
import { VariantRow } from "@/components/products/VariantRow";
import { VariantValueInput } from "@/components/products/VariantValueInput";
import { questionsFor } from "@/lib/product-details";
import { changeOptionGroups } from "@/lib/product-form";
import { freeName } from "@/lib/product-list";
import type {
  ProductFormErrors,
  ProductFormOption,
  ProductFormValues,
  VendorProductOptionGroup,
} from "@/lib/types";

// The "Options" of the product form (8.26 to 8.28, 18.2): what a customer
// chooses, such as a size and a color, and the price and stock of each
// combination. The options that fit the product are one tap away.

type ProductOptionsEditorProps = {
  values: ProductFormValues;
  errors: ProductFormErrors;
  onChange: (changes: Partial<ProductFormValues>) => void;
};

/** More would make too many combinations to fill in. */
const mostGroups = 2;

const addButtonStyles =
  "inline-flex h-11 items-center gap-1.5 rounded-control border border-border bg-surface px-3.5 " +
  "text-sm font-semibold text-foreground transition-colors hover:bg-muted";

export function ProductOptionsEditor({ values, errors, onChange }: ProductOptionsEditorProps) {
  const { optionGroups, variants } = values;
  const suggestions = questionsFor(values.kind, values.type).options;
  const usedNames = optionGroups.map(({ name }) => name.trim().toLowerCase());
  const newSuggestions = suggestions.filter(({ name }) => !usedNames.includes(name.toLowerCase()));

  /** e.g. "S, M, L" for the option called "Size". */
  function exampleFor(name: string): string {
    const suggestion = suggestions.find((option) => option.name === name.trim());
    return suggestion?.example ?? "Small, Large";
  }

  function addGroup(name: string) {
    const id = freeName(
      "option",
      optionGroups.map((group) => group.id),
    );
    onChange(changeOptionGroups(values, [...optionGroups, { id, name, values: [] }]));
  }

  function changeGroup(id: string, changes: Partial<VendorProductOptionGroup>) {
    onChange(
      changeOptionGroups(
        values,
        optionGroups.map((group) => (group.id === id ? { ...group, ...changes } : group)),
      ),
    );
  }

  function removeGroup(id: string) {
    onChange(
      changeOptionGroups(
        values,
        optionGroups.filter((group) => group.id !== id),
      ),
    );
  }

  function changeOption(id: string, changes: Partial<ProductFormOption>) {
    onChange({
      variants: variants.map((option) => (option.id === id ? { ...option, ...changes } : option)),
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {optionGroups.map((group) => (
        <div
          key={group.id}
          className="flex flex-col gap-3.5 rounded-xl border border-border bg-background/60 p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <VariantNameField
              value={group.name}
              onChange={(name) => changeGroup(group.id, { name })}
              error={errors.optionGroups?.[group.id]}
              className="min-w-0 flex-1"
            />
            <button
              type="button"
              aria-label={`Remove ${group.name || "option"}`}
              onClick={() => removeGroup(group.id)}
              className="mt-6.5 inline-flex h-11 items-center gap-1.5 rounded-control px-3 text-xs font-semibold text-error-hover transition-colors hover:bg-error-soft"
            >
              <Trash2 aria-hidden="true" className="size-4" />
              Remove
            </button>
          </div>

          <VariantValueInput
            values={group.values}
            onChange={(optionValues) => changeGroup(group.id, { values: optionValues })}
            label={`Choices for ${group.name || "this option"}`}
            placeholder={`e.g. ${exampleFor(group.name)}`}
          />
        </div>
      ))}

      {optionGroups.length < mostGroups && (
        <div className="flex flex-wrap gap-2.5">
          {newSuggestions.map(({ name }) => (
            <button
              key={name}
              type="button"
              onClick={() => addGroup(name)}
              className={addButtonStyles}
            >
              <Plus aria-hidden="true" className="size-4" />
              {name}
            </button>
          ))}
          <button type="button" onClick={() => addGroup("")} className={addButtonStyles}>
            <Plus aria-hidden="true" className="size-4" />
            Another option
          </button>
        </div>
      )}

      {variants.length > 0 && (
        <div className="mt-1">
          <h3 className="text-sm font-semibold text-foreground">Price and stock of each option</h3>
          <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
            Leave a price empty to use the product&apos;s price.
          </p>
          <ul role="list" className="mt-3 flex flex-col gap-2.5">
            {variants.map((option) => (
              <VariantRow
                key={option.id}
                option={option}
                productPrice={values.discountPrice || values.price}
                countsStock={values.countsStock}
                errors={errors.variants?.[option.id]}
                onChange={(changes) => changeOption(option.id, changes)}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
