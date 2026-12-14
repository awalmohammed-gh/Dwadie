import { Avatar } from "@/components/ui/Avatar";

type BusinessWorkspaceProps = {
  /** e.g. "Ama's Fashion". */
  name: string;
  /** e.g. "Fashion". */
  category: string;
  /** The business logo. Leave out to show its initials. */
  logoSrc?: string;
};

function getInitials(name: string): string {
  const [first, second] = name
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!first) return "S";
  if (!second) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${second.charAt(0)}`.toUpperCase();
}

export function BusinessWorkspace({
  name,
  category,
  logoSrc,
}: BusinessWorkspaceProps) {
  return (
    <div className="mx-3.5 mt-4 flex items-center gap-3 rounded-xl bg-[#f2f5f2] p-2.5">
      {logoSrc ? (
        <Avatar name={name} src={logoSrc} size="md" decorative />
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex size-9.5 shrink-0 items-center justify-center rounded-full bg-[#e0ece4] font-heading text-xs font-bold text-primary"
        >
          {getInitials(name)}
        </span>
      )}

      <div className="min-w-0">
        <p className="truncate text-[13px] font-bold text-foreground">{name}</p>
        <p className="truncate text-xs text-muted-foreground">{category}</p>
      </div>
    </div>
  );
}
