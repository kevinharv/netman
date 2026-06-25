import React from "react";

export default function NavigationSection({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <h3 className="px-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[hsl(var(--muted-foreground))]">
        {title}
      </h3>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
