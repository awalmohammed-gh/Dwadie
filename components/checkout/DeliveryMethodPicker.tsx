import { Store, Truck, type LucideIcon } from "lucide-react";
import type { DeliveryMethod } from "@/lib/checkout";

// The two ways to receive an order (17.26), as two choices side by side:
// doorstep delivery or self pickup.
//
// Used inside the checkout's Client Component, which keeps the choice.

type DeliveryMethodPickerProps = {
  value: DeliveryMethod;
  onChange: (method: DeliveryMethod) => void;
};

type DeliveryChoice = {
  method: DeliveryMethod;
  name: string;
  explanation: string;
  Icon: LucideIcon;
};

/** Both ways, for any checkout's design. */
export const deliveryChoices: DeliveryChoice[] = [
  {
    method: "delivery",
    name: "Doorstep delivery",
    explanation: "Delivered to your address",
    Icon: Truck,
  },
  {
    method: "pickup",
    name: "Self pickup",
    explanation: "Collect from the seller",
    Icon: Store,
  },
];

// ── Styles ───────────────────────────────────────────────────

// One choice: the whole box can be tapped. The chosen one has a green edge
// (drawn twice, as border and ring, so nothing moves).
const choiceStyles =
  "flex cursor-pointer items-start gap-3 rounded-md border border-input/70 px-4 py-3.5 " +
  "transition-colors hover:border-forest " +
  "has-checked:border-forest has-checked:ring-1 has-checked:ring-forest " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary";

// The round button: a ring, with a green dot when chosen.
const radioStyles =
  "mt-0.5 grid size-5 shrink-0 appearance-none place-items-center rounded-full border-2 border-input " +
  "before:size-2.5 before:rounded-full checked:border-forest checked:before:bg-forest " +
  "focus-visible:outline-none";

export function DeliveryMethodPicker({ value, onChange }: DeliveryMethodPickerProps) {
  return (
    <div role="radiogroup" aria-label="Delivery or pickup" className="grid gap-3 sm:grid-cols-2 sm:gap-6">
      {deliveryChoices.map(({ method, name, explanation }) => (
        <label key={method} className={choiceStyles}>
          <input
            type="radio"
            name="deliveryMethod"
            value={method}
            checked={value === method}
            onChange={() => onChange(method)}
            className={radioStyles}
          />
          <span className="min-w-0">
            <span className="block text-[15px] leading-6 font-medium text-foreground">{name}</span>
            <span className="block text-sm font-normal text-muted-foreground">{explanation}</span>
          </span>
        </label>
      ))}
    </div>
  );
}
