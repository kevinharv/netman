import { useEffect, useState } from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import NavigationDrawer from "@/components/Navigation/NavigationDrawer";

type ThemeMode = "dark" | "light";
type RoleMode = "Engineer" | "Operations" | "Developer";

function RootComponent() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "dark";
    return (window.localStorage.getItem("netman-theme") as ThemeMode | null) ?? "dark";
  });
  const [role, setRole] = useState<RoleMode>(() => {
    if (typeof window === "undefined") return "Engineer";
    return (window.localStorage.getItem("netman-role") as RoleMode | null) ?? "Engineer";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    window.localStorage.setItem("netman-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("netman-role", role);
  }, [role]);

  return (
    <div className="flex h-screen min-h-screen w-full overflow-hidden bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <NavigationDrawer
        role={role}
        onRoleChange={setRole}
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />

      <main className="flex-1 overflow-auto bg-[hsl(var(--background))] p-6">
        <Outlet />
      </main>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
