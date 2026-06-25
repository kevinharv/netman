import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/lb/healthchecks")({
  component: LBRouting,
});

function LBRouting() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-400">Load balancing</p>
        <h1 className="text-3xl font-semibold tracking-tight">Healthchecks</h1>
      </div>

      <Card className="border-slate-800 bg-slate-900/70">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Health check service
            <Badge variant="secondary">Healthy</Badge>
          </CardTitle>
          <CardDescription>Monitoring and probe status are now presented with shadcn/ui-inspired cards.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-400">
          Endpoint probes, latency thresholds, and recovery policies can be surfaced here in the same visual language.
        </CardContent>
      </Card>
    </div>
  );
}