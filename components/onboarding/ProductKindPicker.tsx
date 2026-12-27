import Image from "next/image";
import { Check, Store } from "lucide-react";
import { productKinds, toggleKind, type KindsChoice } from "@/lib/product-kinds";

// What a vendor sells (17.36): one picture card for each kind of product, to
// tick as many as they like. With two or more ticked, a second question asks
// which is the main one.
//
// Store setup and the Business settings use it. No state: each passes the
// choice and is told of each change.

type ProductKindPickerProps = {
  value: KindsChoice;
  onChange: (value: KindsChoice) => void;
  /** Shown above the cards. Leave out when the page's heading asks already;
      screen readers still hear it. */
  legend?: string;
  /** The message to show, e.g. "Choose at least one thing you sell." */
  error?: string;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const legendStyles = "mb-2 text-sm font-medium text-foreground";

// Two cards to a row, three once there is room.
const cardsStyles = "grid grid-cols-2 gap-2.5 @min-[25rem]:grid-cols-3 @min-[25rem]:gap-3";

const cardStyles =
  "group relative block cursor-pointer overflow-hidden rounded-xl border border-border " +
  "bg-surface transition-colors duration-150 hover:border-input " +
  "has-checked:border-primary has-checked:bg-primary-soft/45 has-checked:ring-1 " +
  "has-checked:ring-primary " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary";
// The tick box covers its whole card, unseen: the card shows its state.
const boxStyles = "absolute inset-0 z-10 size-full cursor-pointer opacity-0";
// The last card is alone on its row when there are two to a row.
const lastCardStyles = "col-span-2 @min-[25rem]:col-span-1";

const photoFrameStyles = "relative block overflow-hidden bg-muted";
const photoShape = "aspect-[4/3]";
const lastPhotoShape = "aspect-[5/1] @min-[25rem]:aspect-[4/3]";
const iconStyles = "absolute inset-0 m-auto size-7 text-muted-foreground";

// The tick, in the photo's corner.
const tickStyles =
  "absolute top-2 right-2 grid size-6 place-items-center rounded-full border border-input " +
  "bg-surface text-transparent " +
  "group-has-checked:border-primary group-has-checked:bg-primary group-has-checked:text-surface";

const nameStyles = "block px-2.5 py-2.5 text-[13px] leading-4.5 font-semibold text-foreground";

const mainOptionsStyles = "mt-3 flex flex-wrap gap-2";
const mainOptionStyles =
  "inline-flex min-h-11 cursor-pointer items-center rounded-full border border-input " +
  "bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-150 " +
  "hover:border-primary " +
  "has-checked:border-primary has-checked:bg-primary has-checked:text-surface " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary";

export function ProductKindPicker({
  value,
  onChange,
  legend,
  error,
  className,
}: ProductKindPickerProps) {
  const lastIndex = productKinds.length - 1;

  return (
    <div className={["@container", className].filter(Boolean).join(" ")}>
      <fieldset aria-describedby={error === undefined ? undefined : "product-kinds-error"}>
        <legend className={legend === undefined ? "sr-only" : legendStyles}>
          {legend ?? "What do you sell?"}
        </legend>

        <div className={cardsStyles}>
          {productKinds.map(({ name, imageSrc }, index) => {
            const isLast = index === lastIndex;
            return (
              <label key={name} className={isLast ? `${cardStyles} ${lastCardStyles}` : cardStyles}>
                <input
                  type="checkbox"
                  name="sells"
                  value={name}
                  checked={value.sells.includes(name)}
                  onChange={() => onChange(toggleKind(value, name))}
                  className={boxStyles}
                />
                <span
                  className={`${photoFrameStyles} ${isLast ? lastPhotoShape : photoShape}`}
                >
                  {imageSrc === undefined ? (
                    <Store aria-hidden="true" className={iconStyles} />
                  ) : (
                    <Image src={imageSrc} alt="" fill sizes="220px" className="object-cover" />
                  )}
                  <span aria-hidden="true" className={tickStyles}>
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                </span>
                <span className={nameStyles}>{name}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {error !== undefined && (
        <p id="product-kinds-error" className="mt-2 text-sm text-error">
          {error}
        </p>
      )}

      {value.sells.length > 1 && (
        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-foreground">Which do you sell most?</legend>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Customers find your store under this one first.
          </p>
          <div className={mainOptionsStyles}>
            {value.sells.map((name) => (
              <label key={name} className={mainOptionStyles}>
                <input
                  type="radio"
                  name="mainKind"
                  value={name}
                  checked={value.category === name}
                  onChange={() => onChange({ ...value, category: name })}
                  className="sr-only"
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
