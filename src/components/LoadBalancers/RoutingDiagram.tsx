import { useRef } from "react";
import { Globe2, Cloud } from "lucide-react";
import RoutingLine from "./RoutingLine";
import NodeIcon from "./NodeIcon";
import useSize from "@/hooks/useSize";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type RoutingDiagramProps = {
  westActive: boolean;
  eastActive: boolean;
};

export default function RoutingDiagram({ westActive, eastActive }: RoutingDiagramProps) {
  const vbW = 420;
  const vbH = 220;

  const baseNodes = {
    source: { x: 210, y: 28, label: "Client" },
    destA: { x: 50, y: 170, label: "West" },
    destB: { x: 370, y: 170, label: "East" },
  };

  const dashPattern = "6 6";

  const containerRef = useRef<HTMLDivElement | null>(null);
  const size = useSize(containerRef.current, vbW, vbH);

  const scaleX = size.width / vbW;
  const scaleY = size.height / vbH;

  const nodes = {
    source: { x: baseNodes.source.x * scaleX, y: baseNodes.source.y * scaleY, label: baseNodes.source.label },
    destA: { x: baseNodes.destA.x * scaleX, y: baseNodes.destA.y * scaleY, label: baseNodes.destA.label },
    destB: { x: baseNodes.destB.x * scaleX, y: baseNodes.destB.y * scaleY, label: baseNodes.destB.label },
  };

  return (
    <Card className="w-full border-slate-800 bg-slate-950/70">
      <CardHeader className="pb-2">
        <CardTitle>DNS Routing</CardTitle>
        <CardDescription>Traffic paths for the active regions.</CardDescription>
      </CardHeader>
      <CardContent className="px-3 py-2">
        <div className="relative w-full" ref={containerRef}>
          <svg width={size.width} height={size.height} style={{ display: "block" }}>
            <line x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destA.x} y2={nodes.destA.y} stroke="#475569" strokeWidth={1.5} />
            <line x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destB.x} y2={nodes.destB.y} stroke="#475569" strokeWidth={1.5} />

            <RoutingLine x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destA.x} y2={nodes.destA.y} dash={dashPattern} active={westActive} />
            <RoutingLine x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destB.x} y2={nodes.destB.y} dash={dashPattern} active={eastActive} />
          </svg>

          <NodeIcon x={nodes.source.x} y={nodes.source.y} icon={<Globe2 className="h-8 w-8" />} label={nodes.source.label} size={36} offsetY={-45} />
          <NodeIcon x={nodes.destA.x} y={nodes.destA.y} icon={<Cloud className={westActive ? "h-7 w-7 text-blue-400" : "h-7 w-7 text-slate-500"} />} label={nodes.destA.label} size={34} offsetY={-45} />
          <NodeIcon x={nodes.destB.x} y={nodes.destB.y} icon={<Cloud className={eastActive ? "h-7 w-7 text-blue-400" : "h-7 w-7 text-slate-500"} />} label={nodes.destB.label} size={34} offsetY={-45} />
        </div>
      </CardContent>
    </Card>
  );
}
