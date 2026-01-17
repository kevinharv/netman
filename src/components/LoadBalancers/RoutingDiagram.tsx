import { useRef } from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import PublicIcon from "@mui/icons-material/Public";
import CloudIcon from "@mui/icons-material/Cloud";
import RoutingLine from "./RoutingLine";
import NodeIcon from "./NodeIcon";
import useSize from "@/hooks/useSize";

type RoutingDiagramProps = {
  westActive: boolean;
  eastActive: boolean;
};

export default function RoutingDiagram({ westActive, eastActive }: RoutingDiagramProps) {
  const vbW = 420;
  const vbH = 220; // reduced height to tighten vertical spacing

  const baseNodes = {
    source: { x: 210, y: 28, label: "Client" },
    // push destinations closer to the left/right edges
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
    <Card variant="outlined" sx={{ width: "100%", p: 1 }}>
      <CardContent sx={{ py: 1, px: 1 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          DNS Routing
        </Typography>

        <Box sx={{ position: "relative", width: "100%" }} ref={containerRef}>
          <svg width={size.width} height={size.height} style={{ display: "block" }}>
            {/* base static links (thin, neutral) */}
            <line x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destA.x} y2={nodes.destA.y} stroke="#cfd8dc" strokeWidth={1.5} />
            <line x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destB.x} y2={nodes.destB.y} stroke="#cfd8dc" strokeWidth={1.5} />

            {/* animated dashed lines (encapsulated component) */}
            <RoutingLine x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destA.x} y2={nodes.destA.y} dash={dashPattern} active={westActive} />
            <RoutingLine x1={nodes.source.x} y1={nodes.source.y} x2={nodes.destB.x} y2={nodes.destB.y} dash={dashPattern} active={eastActive} />
          </svg>

          {/* overlay icons positioned using computed pixel coords */}
          <NodeIcon x={nodes.source.x} y={nodes.source.y} icon={<PublicIcon />} label={nodes.source.label} size={36} offsetY={-45} />
          <NodeIcon x={nodes.destA.x} y={nodes.destA.y} icon={<CloudIcon color={westActive ? "primary" : "action"} />} label={nodes.destA.label} size={34} offsetY={-45} />
          <NodeIcon x={nodes.destB.x} y={nodes.destB.y} icon={<CloudIcon color={eastActive ? "primary" : "action"} />} label={nodes.destB.label} size={34} offsetY={-45} />
        </Box>
      </CardContent>
    </Card>
  );
}
