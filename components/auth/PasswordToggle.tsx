import { Eye, EyeOff } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

// The eye button inside the password box (5.6): shows or hides what was
// typed. Built on the approved IconButton: 44px to tap, 20px icon.
//
// Server-compatible (PT3): the password field (5.5) keeps whether the
// password is shown and passes onToggle.

type PasswordToggleProps = {
  /** Whether the password is shown now. */
  isShown: boolean;
  /** Runs when the button is pressed. */
  onToggle: () => void;
  /** The id of the password box, so screen readers know what it changes. */
  controls: string;
  /** For layout only (placing it inside the box). */
  className?: string;
};

export function PasswordToggle({
  isShown,
  onToggle,
  controls,
  className,
}: PasswordToggleProps) {
  // The icon shows what pressing will do (PT1): an eye to show, a crossed
  // eye to hide again.
  let icon = <Eye />;
  if (isShown) {
    icon = <EyeOff />;
  }

  return (
    <IconButton
      // One fixed name with a pressed state (PT2): screen readers hear
      // "Show password, toggle button, pressed" or "not pressed".
      label="Show password"
      icon={icon}
      aria-pressed={isShown}
      aria-controls={controls}
      onClick={onToggle}
      className={className}
    />
  );
}
