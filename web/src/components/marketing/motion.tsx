"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Reveals its children once when they scroll into view.
 * Content is server-rendered and visible without JavaScript (see home.css).
 */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Sets --mx/--my on the nearest `.spotlight` element so cards glow toward the cursor. */
export function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const onMove = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest?.(".spotlight") as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      target.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

type Step = { title: string; body: string; detail: string; art?: ReactNode };

/** How-it-works list whose rail fills as the reader scrolls through the steps. */
export function StepsRail({ steps }: { steps: Step[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const anchor = window.innerHeight * 0.55;
      const value = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
      setProgress(value);
      let current = 0;
      items.forEach((item, index) => {
        if (item.getBoundingClientRect().top < anchor) current = index;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={listRef} className="relative space-y-4 pl-10 sm:pl-14">
      <span className="absolute top-2 bottom-2 left-[15px] w-px bg-border sm:left-[23px]" aria-hidden />
      <span
        className="absolute top-2 left-[15px] w-px origin-top bg-accent transition-transform duration-150 sm:left-[23px]"
        style={{ bottom: "0.5rem", transform: `scaleY(${progress})` }}
        aria-hidden
      />
      {steps.map((step, index) => (
        <li key={step.title} data-step className="step relative" data-active={index <= active}>
          <span className="step-num absolute top-5 -left-10 grid h-8 w-8 place-items-center rounded-full border text-xs font-semibold sm:-left-14 sm:h-12 sm:w-12 sm:text-sm">
            {index + 1}
          </span>
          <div className="spotlight overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,transform] duration-200">
            {step.art ? <div className="h-28 border-b border-border bg-background/70 px-4 py-2 sm:h-32">{step.art}</div> : null}
            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 max-w-prose text-[15px] leading-7 text-muted">{step.body}</p>
              <p className="mt-3 inline-flex rounded-md bg-background px-2.5 py-1 text-xs text-muted">{step.detail}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
