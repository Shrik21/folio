"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shows children laid out at a desktop width (baseWidth) and scaled down to fit
 * the frame, like a live screenshot. Purely visual: hidden from assistive tech
 * and not interactive. The frame's height is fixed by className, so scaling
 * never shifts the page layout.
 */
export function ScaledPreview({ children, baseWidth = 1280, className }: { children: ReactNode; baseWidth?: number; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / baseWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, [baseWidth]);

  return (
    <div ref={frame} className={cn("relative overflow-hidden", className)} aria-hidden inert>
      <div className="pointer-events-none origin-top-left select-none" style={{ width: baseWidth, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
