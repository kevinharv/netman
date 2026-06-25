import { createFileRoute } from "@tanstack/react-router";
import { faker } from "@faker-js/faker";
import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/dns/records")({
  component: RouteComponent,
});

type RecordEntry = {
  id: number;
  type: string;
  entry: string;
  destination: string;
  zone: string;
};

function RouteComponent() {
  const [entries, setEntries] = useState<RecordEntry[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 24 }, (_, index) => ({
      id: faker.number.int({ min: 1000, max: 9999 }) + index,
      type: index % 3 === 0 ? "A" : index % 3 === 1 ? "CNAME" : "MX",
      entry: faker.internet.domainWord(),
      destination: faker.internet.ipv4(),
      zone: faker.internet.domainName(),
    }));

    setEntries(generated);
  }, []);

  const stats = useMemo(() => ({
    total: entries.length,
    active: entries.filter((entry) => entry.type === "A").length,
  }), [entries]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-400">DNS</p>
          <h1 className="text-3xl font-semibold tracking-tight">Records</h1>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary">{stats.total} entries</Badge>
          <Badge>{stats.active} A records</Badge>
        </div>
      </div>

      <Card className="border-slate-800 bg-slate-900/70">
        <CardHeader>
          <CardTitle>DNS record inventory</CardTitle>
          <CardDescription>Recent record data surfaced with the new shadcn-inspired table.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Entry</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Zone</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.type}</TableCell>
                  <TableCell>{entry.entry}</TableCell>
                  <TableCell>{entry.destination}</TableCell>
                  <TableCell>{entry.zone}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
