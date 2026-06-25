import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Code2, Network, ServerCog, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">Control center</p>
          <h1 className="text-3xl font-semibold tracking-tight">Network operations at a glance</h1>
        </div>
        <Badge variant="secondary">Live workspace</Badge>
      </div>

      <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
        <CardHeader>
          <CardTitle>Three clear workstreams</CardTitle>
          <CardDescription>Platform for infrastructure, Operations for status and troubleshooting, and Developer for self-service access.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Platform",
              description: "Configure infrastructure, network services, and top-level DNS zones.",
              icon: <ServerCog className="h-5 w-5" />,
              href: "/platform/infrastructure",
            },
            {
              title: "Operations",
              description: "Monitor health, review incident context, and triage issues quickly.",
              icon: <Activity className="h-5 w-5" />,
              href: "/operations/status",
            },
            {
              title: "Developer",
              description: "Give application teams self-service access to common platform tasks.",
              icon: <Code2 className="h-5 w-5" />,
              href: "/developer/self-service",
            },
          ].map((item) => (
            <Link key={item.title} to={item.href} className="rounded-lg border border-[hsl(var(--border))] p-4 transition-colors hover:bg-[hsl(var(--accent))]">
              <div className="flex items-center gap-2 text-sm font-medium text-[hsl(var(--foreground))]">
                {item.icon}
                {item.title}
              </div>
              <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">{item.description}</p>
            </Link>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="h-4 w-4" />
              Platform ready
            </CardTitle>
            <CardDescription>Infrastructure inventory, DNS control, and shared services are grouped together.</CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Modern workflow
            </CardTitle>
            <CardDescription>Operations and developer workflows are separated to keep the experience focused.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
