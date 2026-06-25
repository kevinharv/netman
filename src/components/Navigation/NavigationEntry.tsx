import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export default function NavigationEntry({
  icon,
  name,
  to,
}: {
  icon: React.ReactNode;
  name: string;
  to: string;
}) {
  const location = useLocation();
  const isActive = location.pathname.includes(to);

  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]",
        isActive && "bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]"
      )}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))]">
        {icon}
      </span>
      <span>{name}</span>
    </Link>
  );
}
