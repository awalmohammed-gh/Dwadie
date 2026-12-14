import { Input } from "@/components/ui/Input";

// Where the order should go (11.15): optional, the approved 48px Input,
// with a line of guidance under it saying what to type and that the
// vendor confirms delivery. Added to the WhatsApp message (11.17); not
// saved anywhere (CT6).
//
// No state of its own: the cart page, a Client Component, keeps what is
// typed and passes it back in.

type DeliveryAreaFieldProps = {
  /** What is typed. */
  value: string;
  /** Called with the new text on every change. */
  onChange: (value: string) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// Enough for an area and a town, e.g. "Spintex Road, near Palace Mall, Accra".
const longestArea = 80;

export function DeliveryAreaField({ value, onChange, className }: DeliveryAreaFieldProps) {
  return (
    <Input
      label="Delivery area (optional)"
      name="deliveryArea"
      autoComplete="address-level2"
      maxLength={longestArea}
      helperText="Your area and town, for example East Legon, Accra. The vendor confirms delivery and its cost with you."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={className}
    />
  );
}
