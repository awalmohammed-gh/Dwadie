import { Input } from "@/components/ui/Input";

// The shopper's name for the order (11.14): optional, so the label says
// so. The approved 48px Input (IN5). Whatever is typed is added to the
// WhatsApp message (11.17), so the vendor knows who is ordering; it is not
// saved anywhere (CT6).
//
// No state of its own: the cart page, a Client Component, keeps what is
// typed and passes it back in.

type CustomerNameFieldProps = {
  /** What is typed. */
  value: string;
  /** Called with the new text on every change. */
  onChange: (value: string) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// Long enough for any name, short enough to keep the message tidy.
const longestName = 60;

export function CustomerNameField({ value, onChange, className }: CustomerNameFieldProps) {
  return (
    <Input
      label="Your name (optional)"
      name="customerName"
      autoComplete="name"
      maxLength={longestName}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={className}
    />
  );
}
