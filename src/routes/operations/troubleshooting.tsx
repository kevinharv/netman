import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/operations/troubleshooting")({
  component: OperationsTroubleshootingPage,
});

function OperationsTroubleshootingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Operations</p>
        <h1 className="text-3xl font-semibold tracking-tight">Troubleshooting</h1>
      </div>

      <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <CardHeader>
          <CardTitle>Common issue triage</CardTitle>
          <CardDescription>Support quick investigation with diagnostics, recent logs, and guided recovery actions.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-[hsl(var(--muted-foreground))]">
          Use this area for health checks, link-level diagnostics, and step-by-step remediation flows.
        </CardContent>
      </Card>
    </div>
  );
}
