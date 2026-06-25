import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/platform/dns")({
  component: PlatformDnsPage,
});

function PlatformDnsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Platform</p>
        <h1 className="text-3xl font-semibold tracking-tight">DNS zones</h1>
      </div>

      <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <CardHeader>
          <CardTitle>Top-level DNS zones and delegation</CardTitle>
          <CardDescription>Manage authoritative zones, forwarding policies, and naming hierarchy here.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-[hsl(var(--muted-foreground))]">
          This workspace is where platform teams can define zone ownership, zone transfers, and shared DNS policy.
        </CardContent>
      </Card>
    </div>
  );
}
