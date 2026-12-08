"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, FileUp, Loader2, ShieldCheck } from "lucide-react";
import { Card, ErrorState, LoadingState, NoPortfolio, PageHeader, buttonPrimary, buttonSecondary } from "@/components/dashboard-ui";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { api } from "@/lib/api";
import { usePortfolio } from "@/lib/portfolio-context";
import { useTemplate } from "@/lib/use-templates";
import { mergeResumeUpdate, hasResumeSection, resumeSections, sectionText, type ResumeSection } from "@/lib/resume-update";
import { hasIntroErrors, validateIntro, validateResumeFile } from "@/lib/validation";
import type { Portfolio, PortfolioContent } from "@/lib/types";

type ReviewDraft = { version: 1; fileName: string; extracted: PortfolioContent; warnings: string[]; selected: ResumeSection[]; baseline: string; createdAt: number };
const draftKey = (id: string) => `folio-resume-update-v1:${id}`;
const snapshot = (portfolio: Portfolio) => JSON.stringify({ content: portfolio.content, templateId: portfolio.templateId, status: portfolio.status, updatedAt: portfolio.updatedAt });

function readDraft(portfolio: Portfolio): ReviewDraft | null {
  try {
    const raw = sessionStorage.getItem(draftKey(portfolio.id));
    if (!raw) return null;
    const draft = JSON.parse(raw) as ReviewDraft;
    if (draft.version !== 1 || Date.now() - draft.createdAt > 86_400_000 || !Array.isArray(draft.selected) || !Array.isArray(draft.warnings)) return null;
    // Reject malformed browser storage before rendering it.
    for (const { key } of resumeSections) hasResumeSection(draft.extracted, key);
    if (typeof draft.fileName !== "string" || typeof draft.baseline !== "string") return null;
    return draft;
  } catch { return null; }
}

export default function ResumeUpdatePage() {
  const { portfolio, loading, error } = usePortfolio();
  if (loading) return <LoadingState label="Loading your portfolio…" />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) return <NoPortfolio />;
  return <ResumeUpdate key={portfolio.id} portfolio={portfolio} />;
}

function ResumeUpdate({ portfolio }: { portfolio: Portfolio }) {
  const { setPortfolio } = usePortfolio();
  const template = useTemplate(portfolio.templateId);
  const [draft, setDraft] = useState<ReviewDraft | null>(() => readDraft(portfolio));
  const [file, setFile] = useState<File | null>(null);
  const [phase, setPhase] = useState<"idle" | "reading" | "saving">("idle");
  const [error, setError] = useState("");
  const [storageWarning, setStorageWarning] = useState("");
  const [approved, setApproved] = useState(false);
  const [done, setDone] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const request = useRef<AbortController | null>(null);
  const busy = phase !== "idle";
  const live = portfolio.status === "published";
  useEffect(() => () => request.current?.abort(), []);

  function keepDraft(next: ReviewDraft | null) {
    setDraft(next);
    setApproved(false);
    setStorageWarning("");
    try {
      if (next) sessionStorage.setItem(draftKey(portfolio.id), JSON.stringify(next));
      else sessionStorage.removeItem(draftKey(portfolio.id));
    } catch { setStorageWarning("This browser could not retain your review draft. Keep this page open until you finish."); }
  }

  async function readResume() {
    if (!file || busy) return;
    const validation = validateResumeFile(file);
    if (validation) { setError(validation); return; }
    setPhase("reading"); setError(""); setDone(false);
    request.current = new AbortController();
    try {
      const result = await api.parseResume(file, request.current.signal);
      keepDraft({ version: 1, ...result,
        selected: resumeSections.filter(({ key }) => hasResumeSection(result.extracted, key)).map(({ key }) => key),
        baseline: snapshot(portfolio), createdAt: Date.now(),
      });
      setFile(null);
      if (input.current) input.current.value = "";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Your resume could not be read. Try again.");
    } finally { setPhase("idle"); }
  }

  const proposed = draft ? mergeResumeUpdate(portfolio.content, draft.extracted, draft.selected) : portfolio.content;
  const changed = JSON.stringify(proposed) !== JSON.stringify(portfolio.content);
  const stale = Boolean(draft && draft.baseline !== snapshot(portfolio));
  const introErrors = validateIntro(proposed.personalInfo);

  async function applyChanges() {
    if (!draft || !approved || busy || stale || !changed || hasIntroErrors(introErrors)) return;
    setPhase("saving"); setError("");
    try {
      // Recheck the existing record before replacing content: never knowingly
      // apply an old review over a newer edit from another tab or device.
      const latest = await api.currentPortfolio();
      if (latest.id !== portfolio.id || snapshot(latest) !== draft.baseline) {
        setPortfolio(latest);
        throw new Error("Your portfolio changed since this review started. Discard this import and upload again against the latest version.");
      }
      const updated = await api.updatePortfolio(portfolio.id, { content: proposed });
      setPortfolio(updated);
      keepDraft(null);
      setDone(true);
    } catch (err) { setError(err instanceof Error ? err.message : "Your changes could not be saved. Your review is still here; try again."); }
    finally { setPhase("idle"); }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Update from resume" description="Bring your latest work into your portfolio. Choose what changes, then review before applying it." actions={<Link href="/dashboard/content" className={buttonSecondary}><ArrowLeft className="h-4 w-4" aria-hidden />Edit manually</Link>} />
      <p className="flex items-start gap-3 rounded-xl border border-border px-4 py-3 text-sm leading-6 text-muted"><ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />{live ? "Your live portfolio stays unchanged until you choose Publish changes. Your URL, template, and view count stay the same." : "Your portfolio stays unchanged until you choose Save changes. Saving a draft does not publish it."}</p>
      {error ? <ErrorState message={error} /> : null}
      {storageWarning ? <ErrorState message={storageWarning} /> : null}
      {done ? <Card><div role="status" className="flex gap-3"><Check aria-hidden className="h-5 w-5 text-success-text" /><div><h2 className="font-semibold">{live ? "Your portfolio is updated and live." : "Your draft is updated."}</h2><p className="mt-2 text-sm text-muted">Your existing portfolio address and design are unchanged.</p><Link href={live ? `/p/${portfolio.slug}` : "/dashboard/appearance"} className="mt-4 inline-block text-sm font-medium text-accent underline">{live ? "View your portfolio" : "Preview your draft"}</Link></div></div></Card> : null}
      <Card>
        <div className="flex items-start gap-3"><FileUp className="mt-1 h-5 w-5 text-accent" aria-hidden /><div><h2 className="font-display text-xl font-semibold">{draft ? "Upload a different resume" : "Start with your latest resume"}</h2><p className="mt-2 text-sm leading-6 text-muted">PDF or DOCX, up to 10 MB. The file is processed in memory, not stored. Importing does not save or publish changes.</p></div></div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="min-w-0 flex-1 text-sm font-medium">Resume file<input ref={input} type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" disabled={busy} className="mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-border p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-foreground/5 file:px-3 file:py-1 file:text-foreground" onChange={event => { const next = event.target.files?.[0]; setError(""); if (!next) { setFile(null); return; } const message = validateResumeFile(next); setFile(message ? null : next); setError(message); }} /></label>
          <button className={`${buttonPrimary} sm:mt-7`} disabled={!file || busy} onClick={() => void readResume()}>{phase === "reading" ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> : <FileUp className="h-4 w-4" aria-hidden />}{phase === "reading" ? "Reading your resume…" : "Read new resume"}</button>
        </div>
        {phase === "reading" ? <p role="status" className="mt-3 text-sm text-muted">AI is extracting your profile, roles, projects, education, skills, and links. This may take up to a minute.</p> : null}
      </Card>
      {draft ? <>
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-display text-2xl font-semibold">Choose what to update</h2><p className="mt-2 break-all text-sm text-muted">Read from {draft.fileName}. Review text side by side; unchecked sections stay as they are.</p><p className="mt-1 text-sm text-muted">This review draft stays in this browser tab for up to 24 hours. Closing the tab discards it.</p></div><button className={buttonSecondary} disabled={busy} onClick={() => { keepDraft(null); setError(""); }}>Discard import</button></div>
        {draft.warnings.length ? <details className="rounded-xl border border-border bg-surface p-4" open><summary className="cursor-pointer text-sm font-semibold">Import notes — review before applying</summary><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{draft.warnings.map((warning, index) => <li key={index}>{warning}</li>)}</ul></details> : null}
        {stale ? <ErrorState message="This import is based on an older version of your portfolio. Discard it and upload again to avoid replacing newer edits." /> : null}
        <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <fieldset disabled={busy} className="min-w-0 space-y-3"><legend className="sr-only">Sections to replace from the new resume</legend>
            {resumeSections.map(({ key, label, description }) => {
              const available = hasResumeSection(draft.extracted, key);
              const selected = draft.selected.includes(key);
              return <section key={key} className={`min-w-0 overflow-hidden rounded-xl border bg-surface ${selected ? "border-accent/50" : "border-border"}`}>
                <label className="flex min-h-14 cursor-pointer items-start gap-3 p-4"><input type="checkbox" checked={selected} disabled={!available} className="mt-1 h-4 w-4 accent-[var(--accent)]" onChange={event => keepDraft({ ...draft, selected: event.target.checked ? [...draft.selected, key] : draft.selected.filter(item => item !== key) })} /><span><span className="block font-semibold">{label}</span><span className="mt-1 block text-xs leading-5 text-muted">{available ? description : "Not found in this resume. Existing content will be kept."}</span></span></label>
                {available ? <details className="border-t border-border p-4"><summary className="cursor-pointer text-sm font-medium text-accent">Compare {label.toLowerCase()}</summary><div className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2"><div className="min-w-0"><h3 className="text-xs font-semibold text-muted">Current portfolio</h3><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6">{sectionText(portfolio.content, key) || "No content yet."}</p></div><div className="min-w-0 border-t border-border pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4"><h3 className="text-xs font-semibold text-accent">New resume</h3><p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6">{sectionText(draft.extracted, key)}</p></div></div></details> : null}
              </section>;
            })}
          </fieldset>
          <aside className="min-w-0 xl:sticky xl:top-24 xl:self-start"><h2 className="mb-3 text-sm font-medium text-muted">Preview of selected updates</h2><div className="overflow-hidden rounded-xl border border-border"><ScaledPreview className="h-[420px] sm:h-[540px]"><PortfolioRenderer portfolio={{ ...portfolio, content: proposed }} template={template} compact idPrefix="resume-update-" /></ScaledPreview></div><p className="mt-3 text-xs leading-5 text-muted">Same template and address. Compare each section for the complete text. Empty profile fields and links won&apos;t erase existing values; your avatar is kept.</p></aside>
        </div>
        <Card className="sticky bottom-3 z-10">
          {hasIntroErrors(introErrors) ? <p role="alert" className="mb-3 text-sm text-error-text">{Object.values(introErrors).join(" ")} Uncheck Profile to keep your existing introduction, or discard and edit manually.</p> : null}
          {!changed ? <p className="mb-3 text-sm text-muted">Select a section with new content to apply an update.</p> : null}
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-6"><input type="checkbox" checked={approved} disabled={busy || stale} onChange={event => setApproved(event.target.checked)} className="mt-1 h-4 w-4 accent-[var(--accent)]" /><span>I reviewed the selected sections. {live ? "I understand these changes will replace my live content." : "I understand these changes will replace my saved draft content."}</span></label>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs leading-5 text-muted">{draft.selected.length} sections selected. List sections are replaced, not appended.</p><button className={buttonPrimary} onClick={() => void applyChanges()} disabled={!approved || !changed || stale || busy || hasIntroErrors(introErrors)}>{phase === "saving" ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> : <Check className="h-4 w-4" aria-hidden />}{phase === "saving" ? "Applying changes…" : live ? "Publish changes" : "Save changes"}</button></div>
        </Card>
      </> : null}
    </div>
  );
}
