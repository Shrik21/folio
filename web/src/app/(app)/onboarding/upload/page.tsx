"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, FileText, Loader2, ShieldCheck, Sparkles, Upload, X } from "lucide-react";
import { OnboardingShell } from "@/components/onboarding-shell";
import { saveDraft } from "@/lib/onboarding-draft";
import { blankContent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { validateResumeFile } from "@/lib/validation";
import { UploadArt } from "@/components/graphics";

type Phase = "idle" | "uploading" | "processing" | "done" | "error";

const reading = ["Your introduction", "Experience", "Projects", "Skills and links"];

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [dragOver, setDragOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const select = (next?: File) => {
    setError("");
    setPhase("idle");
    if (!next) return;
    const message = validateResumeFile(next);
    if (message) {
      setFile(null);
      setError(message);
      return;
    }
    setFile(next);
  };

  const continueWithFile = async () => {
    if (!file) return;
    setPhase("uploading");
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);

      setPhase("processing");

      const response = await fetch("/api/resume/parse", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || body?.message || "Upload failed.");
      }

      const result: { fileName: string; extracted: ReturnType<typeof blankContent>; warnings: string[] } = await response.json();

      setPhase("done");

      saveDraft({
        fileName: result.fileName,
        content: result.extracted || blankContent(),
        warnings: result.warnings?.length ? result.warnings : ["Review every field before publishing."],
      });
      router.push("/onboarding/details");
    } catch (err) {
      setPhase("error");
      setError(err instanceof Error ? err.message : "We could not process this file. Try again or enter details manually.");
    }
  };

  const busy = phase === "uploading" || phase === "processing";

  return (
    <OnboardingShell title="Let's start with your story." eyebrow="Upload your resume and Folio's AI drafts your portfolio from it. Prefer to type? You can start without a file.">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <label
            htmlFor="resume-file"
            className={cn(
              "relative grid min-h-72 cursor-pointer place-items-center overflow-hidden rounded-[1.6rem] border-2 border-dashed p-6 text-center shadow-[var(--shadow-card)] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent)] sm:min-h-80 sm:p-8",
              dragOver ? "border-accent bg-accent-muted" : file ? "border-accent/60 bg-accent-muted/40" : "border-border bg-surface hover:border-foreground/30",
              busy && "pointer-events-none",
            )}
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragOver(false);
              select(event.dataTransfer.files?.[0]);
            }}
          >
            <input ref={input} id="resume-file" className="sr-only" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => select(event.target.files?.[0])} disabled={busy} />
            {busy ? (
              <span className="flex w-full max-w-xs flex-col items-center gap-4" role="status">
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-accent text-background">
                  <Sparkles className="h-6 w-6 animate-pulse" aria-hidden />
                </span>
                <span className="font-semibold">{phase === "processing" ? "AI is reading your resume…" : "Uploading your file…"}</span>
                <span className="grid w-full gap-2 text-left text-sm">
                  {reading.map((item, index) => (
                    <span key={item} className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-muted" style={{ animation: `enter-up 0.5s ${index * 0.25}s both` }}>
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" aria-hidden /> {item}
                    </span>
                  ))}
                </span>
              </span>
            ) : file ? (
              <span className="flex flex-col items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-muted text-accent">
                  <FileText className="h-6 w-6" aria-hidden />
                </span>
                <span className="font-semibold">{file.name}</span>
                <span className="text-sm text-muted">{(file.size / 1024 / 1024).toFixed(1)} MB · ready to read</span>
                <span className="text-sm font-medium text-accent">Choose a different file</span>
              </span>
            ) : (
              <span className="flex flex-col items-center gap-3">
                <span className="h-28 w-48 sm:h-32 sm:w-56">
                  <UploadArt />
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-muted text-accent">
                  <Upload className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-lg font-semibold">Drop your resume here</span>
                <span className="text-sm text-muted">
                  or <span className="font-medium text-accent underline underline-offset-2">browse your files</span>
                </span>
                <span className="text-xs text-muted">PDF, DOC, or DOCX, up to 10 MB</span>
              </span>
            )}
          </label>

          {file && !busy ? (
            <button
              type="button"
              onClick={() => {
                setFile(null);
                setError("");
                setPhase("idle");
                if (input.current) input.current.value = "";
              }}
              className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden /> Remove file
            </button>
          ) : null}

          {error ? (
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-error-bg p-3.5" role="alert" id="resume-error">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-error-text" aria-hidden />
              <p className="text-sm text-error-text">{error}</p>
            </div>
          ) : null}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={!file || busy}
              onClick={() => void continueWithFile()}
              className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-foreground px-6 text-[15px] font-semibold text-background disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  {phase === "processing" ? "Reading…" : "Uploading…"}
                </>
              ) : (
                <>
                  Read my resume <ArrowRight className="h-4 w-4" aria-hidden />
                </>
              )}
            </button>
            <button
              type="button"
              disabled={busy}
              className="btn-ghost inline-flex min-h-12 items-center justify-center rounded-xl border border-border px-6 text-[15px] font-medium disabled:opacity-50"
              onClick={() => {
                saveDraft({ content: blankContent(), warnings: [] });
                router.push("/onboarding/details");
              }}
            >
              Start without a resume
            </button>
          </div>
        </div>

        <aside className="rounded-[1.6rem] border border-border bg-surface p-6 shadow-[var(--shadow-card)]" aria-label="What happens next">
          <p className="font-semibold">What happens next</p>
          <ol className="mt-4 space-y-4 text-sm leading-6">
            {[
              "The AI pulls out your name, headline, experience, projects, and skills.",
              "It only uses facts written in your file and flags anything it couldn't verify.",
              "You review the draft. Nothing is published until you say so.",
            ].map((item, index) => (
              <li key={item} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-muted text-xs font-semibold text-accent">{index + 1}</span>
                <span className="text-muted">{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-start gap-2 rounded-xl bg-background px-3.5 py-3 text-xs leading-5 text-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            Your file is processed in memory and isn&apos;t saved.
          </p>
        </aside>
      </div>
    </OnboardingShell>
  );
}
