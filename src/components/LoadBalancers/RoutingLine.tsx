import { motion } from "framer-motion";
import React from "react";

type RoutingLineProps = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  strokeWidth?: number;
  dash?: string;
  active?: boolean;
  speed?: number;
};

export default function RoutingLine({
  x1,
  y1,
  x2,
  y2,
  color = "#2e7d32",
  strokeWidth = 2,
  dash = "6 6",
  active = true,
  speed = 1.2,
}: RoutingLineProps) {
  if (!active) return null;

  const dashLen = dash.split(" ").reduce((a, b) => a + parseInt(b || "0", 10), 0) || 12;

  return (
    <motion.line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeDasharray={dash}
      strokeLinecap="round"
      initial={{ strokeDashoffset: 0 }}
      animate={{ strokeDashoffset: -dashLen }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    />
  );
}
