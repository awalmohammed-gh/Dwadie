import { ExternalLink } from "lucide-react";

type ViewStorefrontButtonProps = {
  /** The public store address, e.g. https://dwadie.co/amasfashion. */
  href: string;
};

export function ViewStorefrontButton({ href }: ViewStorefrontButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-9.5 w-9.5 shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-surface text-[13px] font-medium text-foreground transition-colors duration-150 hover:bg-muted sm:w-auto sm:px-3.5"
    >
      <ExternalLink aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
      <span className="sr-only sm:not-sr-only">View storefront</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
