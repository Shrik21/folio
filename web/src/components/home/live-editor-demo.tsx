"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, RotateCcw, Sparkles, Wand2 } from "lucide-react";
import { MiniPortfolio } from "@/components/marketing/mini-portfolio";
import { samplePersonas, type TemplateKind } from "@/components/marketing/sample-data";
import { cn } from "@/lib/utils";

const base = samplePersonas[1];
const suggestion = "Product designer turning complex tools into calm, fast workflows.";
const accents = [
  { name: "Blue", value: "#2f6fed" },
  { name: "Green", value: "#0f8a6a" },
  { name: "Coral", value: "#d8573a" },
  { name: "Violet", value: "#6d4ae0" },
];
const layouts: { kind: TemplateKind; label: string }[] = [
  { kind: "clean", label: "Clean" },
  { kind: "bento", label: "Bento" },
];

export function LiveEditorDemo() {
  const id = useId();
  const [name, setName] = useState(base.name);
  const [headline, setHeadline] = useState("Designer. I do UX and UI and research for apps.");
  const [accent, setAccent] = useState(accents[0].value);
  const [kind, setKind] = useState<TemplateKind>("clean");
  const [typing, setTyping] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const typer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(typer.current), []);

  const acceptSuggestion = () => {
    window.clearInterval(typer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHeadline(suggestion);
      setAccepted(true);
      return;
    }
    setTyping(true);
    let index = 0;
    typer.current = window.setInterval(() => {
      index += 2;
      setHeadline(suggestion.slice(0, index));
      if (index >= suggestion.length) {
        window.clearInterval(typer.current);
        setTyping(false);
        setAccepted(true);
      }
    }, 18);
  };

  const reset = () => {
    window.clearInterval(typer.current);
    setTyping(false);
    setAccepted(false);
    setName(base.name);
    setHeadline("Designer. I do UX and UI and research for apps.");
    setAccent(accents[0].value);
    setKind("clean");
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <form
        className="rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
        onSubmit={(event) => event.preventDefault()}
        aria-label="Try the editor with sample content"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold">Edit your draft</p>
          <button type="button" onClick={reset} className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2 text-xs text-muted transition-colors hover:bg-surface-raised hover:text-foreground">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
          </button>
        </div>

        <label htmlFor={`${id}-name`} className="mt-5 block text-xs font-medium text-muted">
          Name
        </label>
        <input
          id={`${id}-name`}
          value={name}
          maxLength={40}
          onChange={(event) => setName(event.target.value)}
          className="field mt-1.5"
          autoComplete="off"
        />

        <label htmlFor={`${id}-headline`} className="mt-4 block text-xs font-medium text-muted">
          Headline
        </label>
        <textarea
          id={`${id}-headline`}
          value={headline}
          rows={2}
          maxLength={90}
          onChange={(event) => {
            setHeadline(event.target.value);
            setAccepted(false);
          }}
          className="field mt-1.5 resize-none"
        />

        <div
          className={cn(
            "mt-3 rounded-xl border p-3 transition-colors duration-200",
            accepted ? "border-success-text/30 bg-success-bg" : "border-dashed border-accent/40 bg-accent-muted/60",
          )}
        >
          <p className="flex items-center gap-1.5 text-xs font-semibold text-accent">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> Suggested rewrite
          </p>
          <p className="mt-1 text-sm leading-6">{suggestion}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={acceptSuggestion}
              disabled={typing || accepted}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-foreground px-3 text-xs font-medium text-background transition-[transform,opacity] duration-150 hover:-translate-y-px active:translate-y-0 disabled:opacity-60"
            >
              {accepted ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Wand2 className="h-3.5 w-3.5" aria-hidden />}
              {accepted ? "Applied" : typing ? "Applying…" : "Use suggestion"}
            </button>
            <span className="self-center text-xs text-muted">Or keep your own words. Nothing is applied without you.</span>
          </div>
        </div>

        <fieldset className="mt-5">
          <legend className="text-xs font-medium text-muted">Accent</legend>
          <div className="mt-2 flex gap-2">
            {accents.map((item) => (
              <label key={item.value} className="swatch" title={item.name}>
                <input
                  type="radio"
                  name={`${id}-accent`}
                  className="sr-only"
                  checked={accent === item.value}
                  onChange={() => setAccent(item.value)}
                />
                <span style={{ background: item.value }} aria-hidden />
                <span className="sr-only">{item.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5">
          <legend className="text-xs font-medium text-muted">Layout</legend>
          <div className="seg mt-2">
            {layouts.map((item) => (
              <label key={item.kind} className="seg-item">
                <input
                  type="radio"
                  name={`${id}-layout`}
                  className="sr-only"
                  checked={kind === item.kind}
                  onChange={() => setKind(item.kind)}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <div
        className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-float)]"
        role="region"
        aria-label="Live preview of the sample portfolio"
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="live-dot" aria-hidden /> Live preview
          </span>
          <span>Sample content</span>
        </div>
        <div className="flex min-h-[380px] flex-1">
          <MiniPortfolio persona={{ ...base, name, headline }} kind={kind} accent={accent} className="w-full" />
        </div>
      </div>
    </div>
  );
}
