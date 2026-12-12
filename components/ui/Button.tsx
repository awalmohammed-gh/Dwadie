import type { ComponentProps, ReactNode } from "react";
import type { ButtonVariant } from "@/lib/types";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const baseClasses =
  "inline-flex min-h-12 items-center justify-center rounded-control border px-5 py-3 " +
  "text-center text-sm font-semibold transition-colors duration-150 disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-primary text-surface enabled:hover:bg-primary-hover enabled:active:bg-primary-hover",
  secondary:
    "border-transparent bg-accent text-primary enabled:hover:bg-accent-hover enabled:active:bg-accent-hover",
  outline:
    "border-primary bg-transparent text-primary enabled:hover:bg-muted enabled:active:bg-muted",
  ghost:
    "border-transparent bg-transparent text-primary enabled:hover:bg-muted enabled:active:bg-muted",
  destructive:
    "border-transparent bg-error text-surface enabled:hover:bg-error-hover enabled:active:bg-error-hover",
};

export function Button({
  variant = "primary",
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = [baseClasses, variantClasses[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
