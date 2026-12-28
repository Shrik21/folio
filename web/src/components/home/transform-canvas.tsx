"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { FileText, Lock, Sparkles } from "lucide-react";
import { MiniPortfolio } from "@/components/marketing/mini-portfolio";
import { samplePersonas, sampleTemplates } from "@/components/marketing/sample-data";
import { cn } from "@/lib/utils";

type Phase = "reading" | "built";

const READ_MS = 900;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function TransformCanvas() {
  const [personaIndex, setPersonaIndex] = useState(0);
  const [templateIndex, setTemplateIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("reading");
  const [run, setRun] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const frame = useRef<HTMLDivElement>(null);

  const persona = samplePersonas[personaIndex];
  const template = sampleTemplates[templateIndex];

  const read = useCallback(() => {
    window.clearTimeout(timer.current);
    setRun((value) => value + 1);
    if (prefersReducedMotion()) {
      setPhase("built");
      return;
    }
    setPhase("reading");
    timer.current = window.setTimeout(() => setPhase("built"), READ_MS);
  }, []);

  // Play the transformation once on first view (initial phase is "reading").
  useEffect(() => {
    timer.current = window.setTimeout(() => setPhase("built"), prefersReducedMotion() ? 0 : READ_MS);
    return () => window.clearTimeout(timer.current);
  }, []);

  const choosePersona = (index: number) => {
    if (index === personaIndex) return;
    setPersonaIndex(index);
    read();
  };

  const chooseTemplate = (index: number) => {
    if (index === templateIndex) return;
    setTemplateIndex(index);
    // Same resume, new design: rebuild the output without re-reading.
    setRun((value) => value + 1);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = frame.current;
    if (!el || event.pointerType !== "mouse" || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${(x * 4).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 3).toFixed(2)}deg`);
  };

  const onPointerLeave = () => {
    frame.current?.style.setProperty("--ry", "0deg");
    frame.current?.style.setProperty("--rx", "0deg");
  };

  const resumeLines: { label: string; value: string; strong?: boolean }[] = [
    { label: "Name", value: persona.name, strong: true },
    { label: "Summary", value: persona.headline },
    ...persona.experience.map((item) => ({ label: item.period, value: `${item.role}, ${item.company}` })),
    ...persona.projects.map((project) => ({ label: "Project", value: `${project.name}: ${project.blurb}` })),
    { label: "Skills", value: persona.skills.join(", ") },
  ];

  return (
    <div className="tc-root @container relative" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      {/* Controls */}
      <div className="relative z-10 flex flex-col gap-3 @min-[440px]:flex-row @min-[440px]:items-center @min-[440px]:justify-between">
        <fieldset className="min-w-0">
          <legend className="sr-only">Sample profession</legend>
          <div className="seg">
            {samplePersonas.map((item, index) => (
              <label key={item.id} className="seg-item">
                <input
                  type="radio"
                  name="tc-persona"
                  className="sr-only"
                  checked={personaIndex === index}
                  onChange={() => choosePersona(index)}
                />
                <span>{item.profession}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="sr-only">Template</legend>
          <div className="flex items-center gap-1.5">
            {sampleTemplates.map((item, index) => (
              <label key={item.id} className="tpl-dot" title={item.name}>
                <input
                  type="radio"
                  name="tc-template"
                  className="sr-only"
                  checked={templateIndex === index}
                  onChange={() => chooseTemplate(index)}
                />
                <span className={cn("tpl-swatch", `tpl-swatch-${item.kind}`)} aria-hidden />
                <span className="sr-only">{item.name}</span>
              </label>
            ))}
            <span className="ml-1 hidden text-xs whitespace-nowrap text-muted @min-[620px]:inline">{template.name}</span>
          </div>
        </fieldset>
      </div>

      <div
        ref={frame}
        className="tc-stage mt-4 grid grid-cols-1 items-stretch gap-3 md:grid-cols-[minmax(0,0.78fr)_auto_minmax(0,1.22fr)]"
        data-phase={phase}
      >
        {/* Source: resume */}
        <div className="tc-resume relative overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2.5 border-b border-border pb-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-muted text-accent">
              <FileText className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold">{persona.name.split(" ")[0]}-resume.pdf</p>
              <p className="text-[11px] text-muted">Sample file · 1 page</p>
            </div>
          </div>
          <ul key={`resume-${run}-${personaIndex}`} className="mt-3 space-y-2" aria-label="Sample resume contents">
            {resumeLines.map((line, index) => (
              <li
                key={`${line.label}-${index}`}
                className={cn("rs-line text-[11.5px] leading-snug", index > 4 && "max-md:hidden")}
                style={{ "--i": index } as CSSProperties}
              >
                <span className="block text-[10px] text-muted">{line.label}</span>
                <span className={cn("line-clamp-2", line.strong ? "text-[13px] font-semibold" : "text-foreground/85")}>{line.value}</span>
              </li>
            ))}
          </ul>
          <div className="tc-scan" aria-hidden />
        </div>

        {/* Connector */}
        <div className="tc-connector flex items-center justify-center" aria-hidden>
          <span className="tc-chip">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="tc-chip-label">{phase === "reading" ? "Reading" : "Drafted"}</span>
          </span>
        </div>

        {/* Output: live portfolio */}
        <div className="tc-output flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-float)] ring-1 ring-black/5">
          <div className="flex items-center gap-2 border-b border-border px-3 py-2">
            <span className="flex gap-1" aria-hidden>
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-background px-2 py-1 text-[11px] text-muted">
              <Lock className="h-3 w-3 shrink-0" aria-hidden />
              <span className="truncate">/p/{persona.slug}</span>
            </span>
            <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted">Sample</span>
          </div>
          {/* Grows with its content; min-heights cover the tallest sample so switching never jumps. */}
          <div className="flex min-h-[410px] flex-1 sm:min-h-[400px] lg:min-h-[430px] xl:min-h-[400px]">
            {phase === "reading" ? (
              <div className="tc-skeleton w-full p-5" aria-hidden>
                <div className="h-3 w-1/3 rounded" />
                <div className="mt-6 h-5 w-2/3 rounded" />
                <div className="mt-2 h-3 w-1/2 rounded" />
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <div className="h-20 rounded-lg" />
                  <div className="h-20 rounded-lg" />
                </div>
                <div className="mt-4 h-3 w-3/4 rounded" />
                <div className="mt-2 h-3 w-2/3 rounded" />
              </div>
            ) : (
              <MiniPortfolio key={`out-${run}`} persona={persona} kind={template.kind} animate className="w-full" />
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-muted" aria-live="polite">
        {phase === "reading"
          ? `Reading ${persona.name}'s sample resume…`
          : `${persona.name}'s sample resume, drafted into ${template.name}${template.premium ? " (premium preview)" : ""}. Your resume replaces the sample.`}
      </p>
    </div>
  );
}
