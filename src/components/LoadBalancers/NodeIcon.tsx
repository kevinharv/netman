import React from "react";

type NodeIconProps = {
  x: number;
  y: number;
  label?: string;
  icon: React.ReactElement;
  size?: number;
  offsetY?: number;
};

export default function NodeIcon({ x, y, label, icon, size = 34, offsetY = -45 }: NodeIconProps) {
  const iconWithSize = React.isValidElement(icon)
    ? React.cloneElement(icon as React.ReactElement<{ className?: string }>, {
        className: `h-${size / 4} w-${size / 4}`,
      })
    : icon;

  return (
    <div
      className="pointer-events-none absolute flex flex-col items-center"
      style={{ left: x, top: y, transform: `translate(-50%, ${offsetY}%)` }}
    >
      {iconWithSize}
      {label ? <span className="mt-1 text-[10px] text-slate-400">{label}</span> : null}
    </div>
  );
}
