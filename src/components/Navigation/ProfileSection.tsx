import { Bell, LogOut, MoonStar, Sun } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type ThemeMode = "dark" | "light";
type RoleMode = "Engineer" | "Operations" | "Developer";

interface ProfileSectionProps {
  role: RoleMode;
  theme: ThemeMode;
  onThemeToggle: () => void;
}

export default function ProfileSection({ role, theme, onThemeToggle }: ProfileSectionProps) {
  return (
    <footer className="mt-4 space-y-3 border-t border-[hsl(var(--border))] pt-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 border border-[hsl(var(--border))]">
            <AvatarFallback>KV</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-[hsl(var(--foreground))]">Kevin</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">{role}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Notifications" className="h-8 w-8">
            <Bell className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            className="h-8 w-8"
            type="button"
            onClick={onThemeToggle}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" aria-label="Log out" className="h-8 w-8">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>

    </footer>
  );
}
