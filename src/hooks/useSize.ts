import { useEffect, useState } from "react";

export type Size = { width: number; height: number };

export default function useSize(element: HTMLElement | null, aspectW = 420, aspectH = 220) {
  const [size, setSize] = useState<Size>({ width: aspectW, height: aspectH });

  useEffect(() => {
    if (!element) return;

    const update = (w: number) => setSize({ width: w, height: Math.max(0, (w * aspectH) / aspectW) });

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        update(entry.contentRect.width);
      }
    });

    ro.observe(element);
    // initial
    const rect = element.getBoundingClientRect();
    if (rect.width) update(rect.width);

    return () => ro.disconnect();
  }, [element, aspectW, aspectH]);

  return size;
}
