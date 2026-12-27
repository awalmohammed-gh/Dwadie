import type { ChangeCheckoutValue } from "@/components/checkout/useCheckout";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { confirmWords, type CheckoutValues, type ConfirmChoice } from "@/lib/checkout";

// What a shopper can ask a Boutique store before paying (17.54), such as which
// size to take. The choices go into the WhatsApp message as questions, so the
// website promises nothing for the vendor.
//
// Used inside BoutiqueCheckout, a Client Component.

type BoutiqueQuestionsProps = {
  choices: ConfirmChoice[];
  values: CheckoutValues;
  change: ChangeCheckoutValue;
};

export function BoutiqueQuestions({ choices, values, change }: BoutiqueQuestionsProps) {
  const { toConfirm, usualSize } = values;

  function toggle(choice: ConfirmChoice) {
    const isChosen = toConfirm.includes(choice);
    // In the order they are shown, whichever was ticked first.
    change(
      "toConfirm",
      choices.filter((each) => (each === choice ? !isChosen : toConfirm.includes(each))),
    );
  }

  return (
    <div role="group" aria-labelledby="checkout-questions" className="border-t border-foreground/20">
      {choices.map((choice) => (
        <div key={choice} className="border-b border-foreground/20 py-1.5">
          <Checkbox
            label={confirmWords[choice]}
            checked={toConfirm.includes(choice)}
            onChange={() => toggle(choice)}
          />
          {choice === "mySize" && toConfirm.includes("mySize") && (
            <Input
              label={
                <>
                  The size you usually wear{" "}
                  <span className="font-normal text-muted-foreground">(optional)</span>
                </>
              }
              name="usualSize"
              autoComplete="off"
              placeholder="e.g. UK 12, or EU 42 for shoes"
              value={usualSize}
              onChange={(event) => change("usualSize", event.target.value)}
              className="mt-1 mb-4 ml-8"
            />
          )}
        </div>
      ))}
    </div>
  );
}
