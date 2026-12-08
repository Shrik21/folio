"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "motion/react";

/**
 * Soft moving wash plus a one-time slide on each section.
 * `useReducedMotion` is null during server render and hydration, so the first
 * paint stays still. Motion starts only after that, and stays off when reduced.
 */
export function TemplateStage({ style, className, children }: { style?: CSSProperties; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useReducedMotion() === false;

  useEffect(() => {
    const root = ref.current;
    if (!root || !live) return;
    const stops: Array<() => void> = [];
    for (const section of root.querySelectorAll<HTMLElement>("section")) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          observer.disconnect();
          const controls = animate(section, { transform: ["translateY(18px)", "translateY(0px)"] }, { duration: 0.55, ease: [0.22, 1, 0.36, 1] });
          stops.push(() => controls.stop());
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(section);
      stops.push(() => observer.disconnect());
    }
    return () => stops.forEach((stop) => stop());
  }, [live]);

  return (
    <div ref={ref} style={style} className={className}>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-24 -left-16 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: "color-mix(in oklab, var(--t-accent) 30%, transparent)" }}
          animate={live ? { x: [0, 36, 0], y: [0, 22, 0] } : undefined}
          transition={live ? { duration: 16, repeat: Infinity, ease: "easeInOut" } : undefined}
        />
        <motion.div
          className="absolute top-8 -right-24 h-[22rem] w-[22rem] rounded-full blur-3xl"
          style={{ background: "color-mix(in oklab, var(--t-highlight) 26%, transparent)" }}
          animate={live ? { x: [0, -28, 0], y: [0, 32, 0] } : undefined}
          transition={live ? { duration: 20, repeat: Infinity, ease: "easeInOut" } : undefined}
        />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
