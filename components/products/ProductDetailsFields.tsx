import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import {
  detailValue,
  kindWithOwnDetails,
  setDetail,
  typesOfKind,
  type DetailField,
} from "@/lib/product-details";
import { detailsToAsk } from "@/lib/product-form";
import { productKinds } from "@/lib/product-kinds";
import type { ProductDetail, ProductFormValues } from "@/lib/types";

// The "Details" of the product form (18.2): the kind of product, its type,
// and the questions that fit them. For "Other", the vendor names the details
// themself.

type ProductDetailsFieldsProps = {
  values: ProductFormValues;
  onChange: (changes: Partial<ProductFormValues>) => void;
};

// Two fields side by side from 640px; long answers take the whole width.
const fieldGrid = "grid grid-cols-1 gap-5 sm:grid-cols-2";

export function ProductDetailsFields({ values, onChange }: ProductDetailsFieldsProps) {
  const types = typesOfKind(values.kind);

  return (
    <div className="flex flex-col gap-5">
      <div className={fieldGrid}>
        <Select
          label="Kind of product"
          name="productKind"
          value={values.kind}
          onChange={(event) => onChange({ kind: event.target.value, type: "" })}
        >
          {productKinds.map(({ name }) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Select>

        {types.length > 0 && (
          <Select
            label="Type"
            name="productType"
            placeholder="Choose a type"
            value={values.type}
            onChange={(event) => onChange({ type: event.target.value })}
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        )}
      </div>

      {values.kind === kindWithOwnDetails ? (
        <OwnDetails
          details={values.details}
          onChange={(details) => onChange({ details })}
        />
      ) : (
        <div className={fieldGrid}>
          {detailsToAsk(values).map((field) => (
            <DetailInput
              key={field.label}
              field={field}
              value={detailValue(values.details, field.label)}
              onChange={(value) =>
                onChange({ details: setDetail(values.details, field.label, value) })
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

type DetailInputProps = {
  field: DetailField;
  value: string;
  onChange: (value: string) => void;
};

/** One question: a list of choices, a long answer or a short one. */
function DetailInput({ field, value, onChange }: DetailInputProps) {
  const { label, example, choices, isLong } = field;

  if (choices !== undefined) {
    return (
      <Select
        label={label}
        placeholder="Choose one"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {choices.map((choice) => (
          <option key={choice} value={choice}>
            {choice}
          </option>
        ))}
      </Select>
    );
  }

  if (isLong) {
    return (
      <Textarea
        label={label}
        placeholder={example}
        maxLength={500}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="sm:col-span-2 [&_textarea]:min-h-24"
      />
    );
  }

  return (
    <Input
      label={label}
      placeholder={example}
      maxLength={120}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

type OwnDetailsProps = {
  details: ProductDetail[];
  onChange: (details: ProductDetail[]) => void;
};

/** Details the vendor names, e.g. "Pages" and "240". */
function OwnDetails({ details, onChange }: OwnDetailsProps) {
  function change(index: number, changes: Partial<ProductDetail>) {
    onChange(
      details.map((detail, place) => (place === index ? { ...detail, ...changes } : detail)),
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {details.map(({ name, value }, index) => (
        <div
          // The rows have nothing else that stays the same while typing.
          key={index}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto]"
        >
          <Input
            label="Detail"
            placeholder="e.g. Pages"
            maxLength={40}
            value={name}
            onChange={(event) => change(index, { name: event.target.value })}
            className="col-span-2 sm:col-span-1"
          />
          <Input
            label="Answer"
            placeholder="e.g. 240"
            maxLength={120}
            value={value}
            onChange={(event) => change(index, { value: event.target.value })}
          />
          <button
            type="button"
            aria-label={`Remove ${name || "this detail"}`}
            onClick={() => onChange(details.filter((_, place) => place !== index))}
            className="grid size-12 place-items-center rounded-control text-error-hover transition-colors hover:bg-error-soft"
          >
            <Trash2 aria-hidden="true" className="size-4" />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...details, { name: "", value: "" }])}
        className="inline-flex h-11 items-center gap-1.5 self-start rounded-control border border-border bg-surface px-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
      >
        <Plus aria-hidden="true" className="size-4" />
        Add a detail
      </button>
    </div>
  );
}
