import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/lb/pools")({
  component: LBPools,
});

function LBPools() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-400">Load balancing</p>
        <h1 className="text-3xl font-semibold tracking-tight">Pools</h1>
      </div>

      <Card className="border-slate-800 bg-slate-900/70">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Pool overview
            <Badge variant="secondary">8 active</Badge>
          </CardTitle>
          <CardDescription>Pool memberships and availability are now styled to match the new shell.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-slate-400">
          Pool configuration, balancing policies, and backend health summaries can be expanded here.
        </CardContent>
      </Card>
    </div>
  );
}