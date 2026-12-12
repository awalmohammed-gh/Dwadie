import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import type { ButtonLinkVariant } from "@/lib/types";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonLinkVariant;
  children: ReactNode;
};

// Same size and shape as Button (components/ui/Button.tsx). Keep the two in step.
// No disabled styles: links cannot be disabled (decision BL2).
const baseClasses =
  "inline-flex min-h-12 items-center justify-center rounded-control border px-5 py-3 " +
  "text-center text-sm font-semibold transition-colors duration-150";

// Same colours as Button. Uses hover: and active: instead of enabled:hover:,
// because the :enabled selector never matches an <a> element.
const variantClasses: Record<ButtonLinkVariant, string> = {
  primary:
    "border-transparent bg-primary text-surface hover:bg-primary-hover active:bg-primary-hover",
  secondary:
    "border-transparent bg-accent text-primary hover:bg-accent-hover active:bg-accent-hover",
  outline:
    "border-primary bg-transparent text-primary hover:bg-muted active:bg-muted",
  ghost:
    "border-transparent bg-transparent text-primary hover:bg-muted active:bg-muted",
};

export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = [baseClasses, variantClasses[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <Link className={classes} {...rest}>
      {children}
    </Link>
  );
}
