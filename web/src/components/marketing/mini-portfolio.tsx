import type { CSSProperties } from "react";
import type { SamplePersona, TemplateKind } from "./sample-data";
import { cn } from "@/lib/utils";

type Props = {
  persona: Pick<SamplePersona, "name" | "headline" | "summary" | "location" | "profession" | "experience" | "projects" | "skills">;
  kind: TemplateKind;
  /** Animate sections in with a stagger (used by the hero canvas). */
  animate?: boolean;
  /** Optional accent override (used by the live editor demo). */
  accent?: string;
  className?: string;
};

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "Y"
  );
}

/**
 * A compact, theme-independent rendering of each real Folio template.
 * Each template keeps its own palette, as it would on a published page.
 */
export function MiniPortfolio({ persona, kind, animate = false, accent, className }: Props) {
  const part = animate ? "mp-part" : "";

  if (kind === "developer") {
    const green = accent ?? "#77e6c0";
    return (
      <div className={cn("h-full bg-[#0b1020] p-4 font-mono text-[11px] leading-relaxed text-slate-300 sm:p-5", className)}>
        <div className={cn("flex items-center justify-between text-slate-500", part)} style={stagger(0)}>
          <span>~/{persona.name.split(" ")[0]?.toLowerCase() || "you"}</span>
          <span className="flex gap-3">
            <span>work</span>
            <span>log</span>
            <span>contact</span>
          </span>
        </div>
        <div className={cn("mt-5", part)} style={stagger(1)}>
          <p style={{ color: green }}>$ whoami</p>
          <p className="mt-1 font-sans text-lg font-semibold tracking-tight text-white sm:text-xl">{persona.name || "Your name"}</p>
          <p className="font-sans text-[12px] text-slate-400">{persona.headline}</p>
        </div>
        <div className={cn("mt-4 grid grid-cols-2 gap-2", part)} style={stagger(2)}>
          {persona.projects.map((project) => (
            <div key={project.name} className="rounded-md border border-slate-800 bg-slate-900/70 p-2.5">
              <p className="font-semibold text-slate-100">{project.name}</p>
              <p className="mt-1 line-clamp-2 font-sans text-[10.5px] text-slate-400">{project.blurb}</p>
              <p className="mt-1.5" style={{ color: green }}>
                {project.tags.join(" · ")}
              </p>
            </div>
          ))}
        </div>
        <div className={cn("mt-3", part)} style={stagger(3)}>
          <p style={{ color: green }}>$ git log --career</p>
          {persona.experience.map((item) => (
            <p key={item.role} className="truncate">
              <span className="text-amber-300">{item.period.split(" ")[0]}</span> {item.role} @ {item.company}
            </p>
          ))}
        </div>
        <div className={cn("mt-3 flex flex-wrap gap-1.5", part)} style={stagger(4)}>
          {persona.skills.map((skill) => (
            <span key={skill} className="rounded border border-slate-700 px-1.5 py-0.5 text-slate-300">
              {skill}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "bento") {
    const coral = accent ?? "#d87852";
    return (
      <div className={cn("flex h-full flex-col bg-[#f4efe8] p-3 text-[#2a211b] sm:p-4", className)}>
        <div className="grid flex-1 grid-cols-6 gap-2">
          <div className={cn("col-span-4 rounded-xl bg-white p-3", part)} style={stagger(0)}>
            <p className="text-[10px] font-medium" style={{ color: coral }}>
              {persona.profession} · {persona.location}
            </p>
            <p className="mt-1 text-lg font-semibold leading-tight tracking-tight sm:text-xl">{persona.name || "Your name"}</p>
            <p className="mt-1 text-[11px] leading-snug text-[#6b5d52]">{persona.headline}</p>
          </div>
          <div
            className={cn("col-span-2 grid place-items-center rounded-xl text-2xl font-semibold text-white", part)}
            style={{ ...stagger(1), background: coral }}
          >
            {initials(persona.name)}
          </div>
          {persona.projects.map((project, index) => (
            <div
              key={project.name}
              className={cn("col-span-3 rounded-xl p-3", index === 0 ? "bg-[#2a211b] text-[#f4efe8]" : "bg-white", part)}
              style={stagger(2 + index)}
            >
              <p className="text-[12px] font-semibold">{project.name}</p>
              <p className={cn("mt-1 line-clamp-2 text-[10.5px]", index === 0 ? "text-[#d8cabd]" : "text-[#6b5d52]")}>{project.blurb}</p>
            </div>
          ))}
          <div className={cn("col-span-6 flex flex-wrap gap-1.5 rounded-xl bg-white p-2.5", part)} style={stagger(4)}>
            {persona.skills.map((skill) => (
              <span key={skill} className="rounded-full bg-[#f4efe8] px-2 py-0.5 text-[10px]">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const blue = accent ?? "#2f6fed";
  return (
    <div className={cn("h-full bg-white p-4 text-[#16203a] sm:p-5", className)}>
      <div className={cn("flex items-center justify-between text-[10.5px] text-[#6b7594]", part)} style={stagger(0)}>
        <span className="font-semibold text-[#16203a]">{persona.name || "Your name"}</span>
        <span className="flex gap-3">
          <span>Work</span>
          <span>Experience</span>
          <span>Contact</span>
        </span>
      </div>
      <div className={cn("mt-5 flex items-start gap-3", part)} style={stagger(1)}>
        <div className="min-w-0 flex-1">
          <p className="text-[10.5px] font-medium" style={{ color: blue }}>
            {persona.profession}
          </p>
          <p className="mt-0.5 text-xl font-semibold leading-tight tracking-tight">{persona.name || "Your name"}</p>
          <p className="mt-1 text-[12px] leading-snug text-[#4a5572]">{persona.headline}</p>
        </div>
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: blue }}>
          {initials(persona.name)}
        </div>
      </div>
      <div className={cn("mt-4 grid grid-cols-2 gap-2", part)} style={stagger(2)}>
        {persona.projects.map((project) => (
          <div key={project.name} className="rounded-lg border border-[#e6e9f0] p-2.5">
            <div className="mb-2 h-8 rounded" style={{ background: `linear-gradient(135deg, ${blue}22, ${blue}08)` }} />
            <p className="text-[11.5px] font-semibold">{project.name}</p>
            <p className="mt-0.5 line-clamp-2 text-[10.5px] text-[#6b7594]">{project.blurb}</p>
          </div>
        ))}
      </div>
      <div className={cn("mt-3 space-y-1.5 border-l-2 pl-3", part)} style={{ ...stagger(3), borderColor: `${blue}55` }}>
        {persona.experience.map((item) => (
          <div key={item.role} className="flex items-baseline justify-between gap-2 text-[10.5px]">
            <span className="truncate">
              <strong className="font-semibold">{item.role}</strong> · {item.company}
            </span>
            <span className="shrink-0 text-[#6b7594]">{item.period}</span>
          </div>
        ))}
      </div>
      <div className={cn("mt-3 flex flex-wrap gap-1.5", part)} style={stagger(4)}>
        {persona.skills.map((skill) => (
          <span key={skill} className="rounded-full px-2 py-0.5 text-[10px]" style={{ background: `${blue}12`, color: blue }}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
