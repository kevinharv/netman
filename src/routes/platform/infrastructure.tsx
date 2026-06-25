import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/platform/infrastructure")({
  component: PlatformInfrastructurePage,
});

function PlatformInfrastructurePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Platform</p>
        <h1 className="text-3xl font-semibold tracking-tight">Infrastructure</h1>
      </div>

      <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <CardHeader>
          <CardTitle>Router, switch, firewall, and wireless inventory</CardTitle>
          <CardDescription>Use this space to manage core infrastructure resources and shared network services.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-[hsl(var(--muted-foreground))]">
          This section is intended for the foundational platform layer: routers, switches, firewalls, wireless access points, and related configuration state.
        </CardContent>
      </Card>
    </div>
  );
}
