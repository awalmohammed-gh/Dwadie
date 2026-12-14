import { Logo } from "@/components/layout/Logo";

export function SidebarBrand() {
  return (
    <div className="flex h-17 shrink-0 items-center border-b border-border/70 px-6">
      <Logo size="md" />
    </div>
  );
}
