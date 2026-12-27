import { Store, Truck, type LucideIcon } from "lucide-react";
import type { DeliveryMethod } from "@/lib/checkout";

// The two ways to receive an order (17.26), as two large choices side by
// side: doorstep delivery or self pickup.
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
// (drawn twice, as border and ring, so nothing moves) on a pale green.
// Tighter from 1024 to 1279px, where the summary leaves less room.
const choiceStyles =
  "flex min-h-20 cursor-pointer items-center gap-4 rounded-xl border border-input/70 px-4.5 py-3.5 " +
  "max-[359px]:gap-3 max-[359px]:px-3.5 lg:max-xl:gap-3 lg:max-xl:px-3 " +
  "transition-colors hover:border-forest " +
  "has-checked:border-forest has-checked:bg-[#f3fbe9] has-checked:ring-1 has-checked:ring-forest " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary";

// The round button: a ring, with a green dot when chosen.
const radioStyles =
  "grid size-5.5 shrink-0 appearance-none place-items-center rounded-full border-2 border-input " +
  "before:size-2.5 before:rounded-full checked:border-forest checked:before:bg-forest " +
  "focus-visible:outline-none";

export function DeliveryMethodPicker({ value, onChange }: DeliveryMethodPickerProps) {
  return (
    <div role="radiogroup" aria-labelledby="delivery-method-title" className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      {deliveryChoices.map(({ method, name, explanation, Icon }) => (
        <label key={method} className={choiceStyles}>
          <input
            type="radio"
            name="deliveryMethod"
            value={method}
            checked={value === method}
            onChange={() => onChange(method)}
            className={radioStyles}
          />
          <Icon aria-hidden="true" strokeWidth={1.75} className="size-9 shrink-0 text-forest max-[359px]:size-7 lg:max-xl:size-7" />
          <span className="min-w-0">
            <span className="block text-[15px] font-bold text-foreground">{name}</span>
            <span className="mt-0.5 block text-sm font-normal text-muted-foreground">{explanation}</span>
          </span>
        </label>
      ))}
    </div>
  );
}
