import type { ComponentProps, ReactElement } from "react";

type IconButtonProps = Omit<
  ComponentProps<"button">,
  "children" | "aria-label"
> & {
  label: string;
  icon: ReactElement;
  // Omit alone cannot block aria-label: TypeScript accepts any hyphenated JSX attribute.
  // Typing it as never makes passing it an error, so label stays the only name.
  "aria-label"?: never;
};

// 44 × 44px button with a 20px icon (decisions IB2, IB3, IB5).
// [&_svg]:size-5 makes any icon inside 20px, whatever size it was given.
const baseClasses =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control " +
  "text-muted-foreground transition-colors duration-150 " +
  "enabled:hover:bg-muted enabled:hover:text-foreground " +
  "enabled:active:bg-muted enabled:active:text-foreground " +
  "disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0";

export function IconButton({
  label,
  icon,
  type = "button",
  className,
  ...rest
}: IconButtonProps) {
  const classes = [baseClasses, className].filter(Boolean).join(" ");

  return (
    <button type={type} aria-label={label} className={classes} {...rest}>
      {/* The label names the button, so the icon is hidden from screen readers (IB4). */}
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}
