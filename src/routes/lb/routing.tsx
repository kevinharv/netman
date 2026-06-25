import RoutingDiagram from "@/components/LoadBalancers/RoutingDiagram";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/lb/routing")({
  component: LBRouting,
});

function LBRouting() {
  const [activeRegion, setActiveRegion] = useState<string>("east");

  function handleToggleRegion() {
    setActiveRegion((current) => (current === "east" ? "west" : "east"));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-400">Load balancing</p>
          <h1 className="text-3xl font-semibold tracking-tight">Routing control</h1>
        </div>
        <Badge>{activeRegion === "east" ? "Primary east" : "Primary west"}</Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="border-slate-800 bg-slate-900/70">
          <CardHeader>
            <CardTitle>Active region</CardTitle>
            <CardDescription>Switch routing priority between regions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-400">Current target: {activeRegion}</p>
            <Button onClick={handleToggleRegion}>Toggle region</Button>
          </CardContent>
        </Card>

        <Card className="border-slate-800 bg-slate-900/70">
          <CardHeader>
            <CardTitle>Traffic flow</CardTitle>
            <CardDescription>Visual routing state for the active region.</CardDescription>
          </CardHeader>
          <CardContent>
            <RoutingDiagram eastActive={activeRegion === "east"} westActive={activeRegion === "west"} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
