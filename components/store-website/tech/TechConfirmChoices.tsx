import type { ChangeCheckoutValue } from "@/components/checkout/useCheckout";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { confirmWords, type CheckoutValues, type ConfirmChoice } from "@/lib/checkout";

// What a shopper can ask a Tech store to confirm before paying (17.46), such
// as the warranty. The choices go into the WhatsApp message as questions, so
// the website promises nothing for the vendor.
//
// Used inside TechCheckout, a Client Component.

type TechConfirmChoicesProps = {
  choices: ConfirmChoice[];
  values: CheckoutValues;
  change: ChangeCheckoutValue;
};

// The label fills the box, so a tap anywhere in it ticks the choice.
const choiceStyles =
  "rounded-control border border-input transition-colors duration-150 hover:border-store-action " +
  "has-checked:border-store-action has-checked:bg-store-action-soft [&_label]:px-4 [&_label]:py-3.5";

export function TechConfirmChoices({ choices, values, change }: TechConfirmChoicesProps) {
  const { toConfirm, device } = values;

  function toggle(choice: ConfirmChoice) {
    const isChosen = toConfirm.includes(choice);
    // In the order they are shown, whichever was ticked first.
    change(
      "toConfirm",
      choices.filter((each) => (each === choice ? !isChosen : toConfirm.includes(each))),
    );
  }

  return (
    <fieldset>
      <legend className="text-[15px] font-semibold text-foreground">
        Ask the shop to confirm <span className="font-normal text-muted-foreground">(optional)</span>
      </legend>
      <div className="mt-3 grid gap-2.5">
        {choices.map((choice) => (
          <Checkbox
            key={choice}
            label={confirmWords[choice]}
            checked={toConfirm.includes(choice)}
            onChange={() => toggle(choice)}
            className={choiceStyles}
          />
        ))}
      </div>
      {toConfirm.includes("fitsDevice") && (
        <Input
          label="Which device do you have?"
          name="device"
          autoComplete="off"
          placeholder="e.g. iPhone 13"
          value={device}
          onChange={(event) => change("device", event.target.value)}
          className="mt-4 [&_label]:text-sm"
        />
      )}
    </fieldset>
  );
}
