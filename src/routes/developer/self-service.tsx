import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/developer/self-service")({
  component: DeveloperSelfServicePage,
});

function DeveloperSelfServicePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Developer</p>
        <h1 className="text-3xl font-semibold tracking-tight">Self-service</h1>
      </div>

      <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <CardHeader>
          <CardTitle>Application-team enablement</CardTitle>
          <CardDescription>Provide guided access to shared platform tasks for application teams.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-[hsl(var(--muted-foreground))]">
          This experience can host service requests, environment provisioning, and developer-safe workflows.
        </CardContent>
      </Card>
    </div>
  );
}
