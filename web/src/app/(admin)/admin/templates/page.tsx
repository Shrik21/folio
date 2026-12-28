"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Check, Download, Eye, EyeOff, FileArchive, Loader2, RotateCcw, Search, Trash2, Upload, X } from "lucide-react";
import { AdminHeader } from "@/components/admin-header";
import { Card, PageHeader, buttonPrimary, buttonSecondary } from "@/components/dashboard-ui";
import { BundleFrame } from "@/components/bundle-frame";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ScaledPreview } from "@/components/marketing/scaled-preview";
import { samplePersonas, toSamplePortfolio } from "@/components/marketing/sample-data";
import { adminSession, adminTemplates, TemplateFileError, type AdminTemplate, type AdminTemplateList, type ZipCheck } from "@/lib/admin-api";
import {
  contrastRatio,
  definitionFromTemplate,
  findTemplate,
  groupLabels,
  templateFonts,
  templateFromDefinition,
  withCatalogData,
  type CatalogTemplate,
  type TemplateDefinition,
} from "@/lib/template-catalog";
import { refreshTemplates } from "@/lib/use-templates";
import { cn } from "@/lib/utils";
import "@/components/marketing/marketing.css";

const MAX_FILE_BYTES = 64 * 1024;
const MAX_ZIP_BYTES = 4 * 1024 * 1024;

const formatBytes = (bytes: number) => (bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1048576).toFixed(1)} MB`);

const layoutNotes: Record<string, string> = {
  clean: "Light and editorial; suits any role",
  developer: "Terminal-style; best with a dark base",
  bento: "Modular tiles of different sizes",
  sidebar: "Profile sidebar beside the content",
  editorial: "Magazine typography with a masthead",
  minimal: "Quiet, text-first page",
  split: "Bold colour panel beside the content",
  gallery: "Grid of project covers",
  timeline: "Career told as a timeline",
  academic: "Classic CV structure",
  creative: "Oversized type on a dark stage",
  executive: "Formal masthead, leadership-first",
  meridian: "Ivory magazine page with a copper feature story",
  atelier: "Dark studio rail beside a mosaic of project plates",
  nocturne: "Night reading room with serif headlines and dossier rows",
  vanguard: "Navy masthead and a career-first executive page",
  lumen: "Warm paper bento tiles for product designers",
};

const colorRoles: [string, string][] = [
  ["bg", "Page background"],
  ["surface", "Cards and panels"],
  ["surfaceAlt", "Subtle alternate panels"],
  ["text", "Main text"],
  ["muted", "Secondary text (dates, captions)"],
  ["border", "Lines and card borders"],
  ["accent", "Buttons and highlights"],
  ["accentText", "Links and accent-coloured text"],
  ["onAccent", "Text on accent buttons"],
  ["highlight", "Second accent (dates, cover art)"],
  ["ink", "Strong dark panels"],
  ["onInk", "Text on ink panels"],
];

/** A complete, valid file to start from. */
const starterFile: TemplateDefinition = {
  version: 1,
  id: "my-template",
  name: "My Template",
  description: "A short sentence about who this design is for.",
  groups: ["non-technical"],
  category: "Marketing & Sales",
  premium: false,
  layout: "split",
  recommendedFor: ["Marketing Professional"],
  theme: {
    base: "light",
    bg: "#fff7ed",
    surface: "#ffffff",
    surfaceAlt: "#ffedd5",
    text: "#1c1917",
    muted: "#57534e",
    border: "#fed7aa",
    accent: "#c2410c",
    accentText: "#9a3412",
    onAccent: "#ffffff",
    highlight: "#f59e0b",
    ink: "#1c1917",
    onInk: "#fff7ed",
    headingFont: "playfair",
    bodyFont: "inter",
    monoFont: "mono",
    radius: 12,
  },
};

function downloadJson(fileName: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

/** The file to download for a template: its stored definition, or a built-in's look spelled out. */
function definitionFor(item: AdminTemplate): TemplateDefinition {
  if (item.theme) {
    return {
      version: 1,
      id: item.id,
      name: item.name,
      description: item.description,
      groups: item.groups ?? [],
      category: item.category,
      premium: item.premium,
      layout: item.layout as TemplateDefinition["layout"],
      recommendedFor: item.recommendedFor ?? [],
      theme: item.theme,
    };
  }
  return definitionFromTemplate({ ...(findTemplate(item.id) ?? withCatalogData([item])[0]), name: item.name, description: item.description, premium: item.premium });
}

const personaFor = (template: CatalogTemplate) => (template.groups.includes("technical") ? samplePersonas[0] : samplePersonas[2]);

/** Pairs that must stay readable, checked against WCAG AA (4.5:1). Only plain hex colours can be checked. */
function contrastWarnings(template: CatalogTemplate) {
  const t = template.theme;
  const pairs: [string, string, string][] = [
    ["Main text on the page background", t.text, t.bg],
    ["Main text on cards", t.text, t.surface],
    ["Secondary text on the page background", t.muted, t.bg],
    ["Accent text on the page background", t.accentText, t.bg],
    ["Button text on the accent colour", t.onAccent, t.accent],
    ["Text on ink panels", t.onInk, t.ink],
  ];
  return pairs.flatMap(([label, fg, bg]) => {
    const ratio = contrastRatio(fg, bg);
    return ratio !== null && ratio < 4.5 ? [`${label}: ${ratio.toFixed(1)}:1 (needs at least 4.5:1)`] : [];
  });
}

const sourceLabel = (item: AdminTemplate) =>
  item.kind === "bundle"
    ? item.source === "modified"
      ? "Built-in, replaced by uploaded HTML"
      : "Uploaded HTML template"
    : ({ "built-in": "Built-in", custom: "Uploaded colours", modified: "Built-in, restyled" } as const)[item.source];

type Filter = "all" | "custom" | "modified" | "hidden";
type Draft =
  | { kind: "layout"; definition: TemplateDefinition; fileName: string }
  | { kind: "bundle"; check: ZipCheck; file: File; fileName: string };
type Notice = { tone: "ok" | "error"; text: string };
type LoadResult = { status: "login" } | { status: "ok"; data: AdminTemplateList } | { status: "error"; message: string };

async function fetchTemplates(): Promise<LoadResult> {
  try {
    const session = await adminSession();
    if (!session.authenticated) return { status: "login" };
    return { status: "ok", data: await adminTemplates.list() };
  } catch (error) {
    if (error instanceof TemplateFileError && error.status === 401) return { status: "login" };
    return { status: "error", message: error instanceof Error ? error.message : "Templates could not be loaded." };
  }
}

export default function AdminTemplatesPage() {
  const router = useRouter();
  const [data, setData] = useState<AdminTemplateList | null>(null);
  const [loadError, setLoadError] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [fileError, setFileError] = useState<{ message: string; issues: string[] } | null>(null);
  const [checking, setChecking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<{ id: string; action: "delete" | "reset" } | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const draftPanel = useRef<HTMLDivElement>(null);

  // State is only set inside promise callbacks (see react-hooks/set-state-in-effect).
  const apply = useCallback(
    (result: LoadResult) => {
      if (result.status === "login") router.push("/admin/login");
      else if (result.status === "ok") {
        setData(result.data);
        setLoadError("");
      } else setLoadError(result.message);
    },
    [router],
  );
  const load = useCallback(() => fetchTemplates().then(apply), [apply]);

  useEffect(() => {
    let cancelled = false;
    void fetchTemplates().then((result) => {
      if (!cancelled) apply(result);
    });
    return () => {
      cancelled = true;
    };
  }, [apply]);

  const afterChange = async (text: string) => {
    refreshTemplates();
    await load();
    setNotice({ tone: "ok", text });
  };

  const readFile = async (file: File) => {
    setFileError(null);
    setDraft(null);
    setNotice(null);
    const isZip = /\.zip$/i.test(file.name);
    if (!isZip && !/\.json$/i.test(file.name)) {
      setFileError({ message: "Choose a .zip file (an HTML template) or a .json file (a colours file).", issues: [] });
      return;
    }
    if (isZip ? file.size > MAX_ZIP_BYTES : file.size > MAX_FILE_BYTES) {
      setFileError({
        message: isZip ? `That ZIP is larger than ${MAX_ZIP_BYTES / 1024 / 1024} MB. Optimise images and fonts and try again.` : "That file is too large. A colours file is usually under 2 KB.",
        issues: [],
      });
      return;
    }
    const fail = (error: unknown, fallback: string) => {
      if (error instanceof TemplateFileError) {
        if (error.status === 401) router.push("/admin/login");
        else setFileError({ message: error.message, issues: error.issues });
      } else setFileError({ message: fallback, issues: [] });
    };
    const reveal = () => requestAnimationFrame(() => draftPanel.current?.scrollIntoView({ behavior: "smooth", block: "start" }));

    if (isZip) {
      setChecking(true);
      try {
        const check = await adminTemplates.validateZip(file);
        setDraft({ kind: "bundle", check, file, fileName: file.name });
        reveal();
      } catch (error) {
        fail(error, "The ZIP could not be checked. Is the backend running?");
      } finally {
        setChecking(false);
        if (fileInput.current) fileInput.current.value = "";
      }
      return;
    }

    let json: unknown;
    try {
      json = JSON.parse(await file.text());
    } catch {
      setFileError({ message: "This file isn't valid JSON. Check for a missing comma or quote, or start from the starter file.", issues: [] });
      return;
    }
    setChecking(true);
    try {
      const result = await adminTemplates.validate(json);
      setDraft({ kind: "layout", definition: result.definition, fileName: file.name });
      reveal();
    } catch (error) {
      fail(error, "The file could not be checked. Is the backend running?");
    } finally {
      setChecking(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void readFile(file);
  };

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const { name, premium } = draft.kind === "bundle" ? draft.check.definition : draft.definition;
      if (draft.kind === "bundle") await adminTemplates.saveZip(draft.check.definition.id, draft.file);
      else await adminTemplates.save(draft.definition);
      setDraft(null);
      await afterChange(`“${name}” is saved. People can choose it straight away${premium ? " (as a Studio template, preview only)" : ""}.`);
    } catch (error) {
      setNotice({ tone: "error", text: error instanceof Error ? error.message : "The template could not be saved." });
    } finally {
      setSaving(false);
    }
  };

  const act = async (item: AdminTemplate, action: "hide" | "show" | "delete" | "reset") => {
    setBusyId(item.id);
    setConfirming(null);
    try {
      if (action === "hide" || action === "show") {
        await adminTemplates.setHidden(item.id, action === "hide");
        await afterChange(
          action === "hide"
            ? `“${item.name}” is hidden. Nobody new can choose it${item.usage.total ? `; the ${item.usage.total} portfolio${item.usage.total === 1 ? "" : "s"} already using it keep their look` : ""}.`
            : `“${item.name}” is visible again.`,
        );
      } else {
        await adminTemplates.remove(item.id);
        await afterChange(action === "delete" ? `“${item.name}” was deleted.` : `“${item.name}” is back to its original look.`);
      }
    } catch (error) {
      setNotice({ tone: "error", text: error instanceof Error ? error.message : "That didn't work." });
    } finally {
      setBusyId(null);
    }
  };

  const templates = useMemo(() => data?.templates ?? [], [data]);
  const counts = {
    all: templates.length,
    custom: templates.filter((item) => item.source === "custom").length,
    modified: templates.filter((item) => item.source === "modified").length,
    hidden: templates.filter((item) => item.hidden).length,
  };
  const visible = templates.filter((item) => {
    if (filter === "custom" && item.source !== "custom") return false;
    if (filter === "modified" && item.source !== "modified") return false;
    if (filter === "hidden" && !item.hidden) return false;
    const q = query.trim().toLowerCase();
    return !q || [item.name, item.id, item.category].some((value) => value.toLowerCase().includes(q));
  });

  const draftTemplate = draft?.kind === "layout" ? templateFromDefinition(draft.definition) : null;
  const draftInfo = draft
    ? draft.kind === "bundle"
      ? { ...draft.check.definition, detail: `HTML template · ${draft.check.definition.files} files · ${formatBytes(draft.check.definition.bytes)}` }
      : draftTemplate && { ...draftTemplate, detail: `${draftTemplate.layoutKind} layout` }
    : null;
  const existing = draftInfo ? templates.find((item) => item.id === draftInfo.id) : undefined;
  const warnings = draft?.kind === "bundle" ? draft.check.warnings : draftTemplate ? contrastWarnings(draftTemplate) : [];
  const groupText = (groups: string[]) => groups.map((group) => groupLabels[group as keyof typeof groupLabels] ?? group).join(" + ");

  return (
    <>
      <AdminHeader />
      <main id="main-content" className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:py-10">
        <PageHeader
          title="Templates"
          description="Add a template by uploading a ZIP of HTML, CSS, images, and fonts with a small manifest that names its category, or a small JSON file that restyles one of the 12 built-in layouts. Script and executable files are rejected. You can also hide, restyle or reset the built-in templates. Changes reach everyone within a minute."
          actions={
            <>
              <a href="/samples/folio-template-sample.zip" download className={buttonSecondary}>
                <FileArchive className="h-4 w-4" aria-hidden /> Sample ZIP
              </a>
              <button type="button" onClick={() => downloadJson("folio-template-starter.json", starterFile)} className={buttonSecondary}>
                <Download className="h-4 w-4" aria-hidden /> Colours starter
              </button>
            </>
          }
        />

        {notice ? (
          <p
            className={cn("flex items-start gap-2 rounded-xl p-3.5 text-sm", notice.tone === "ok" ? "bg-success-bg text-success-text" : "bg-error-bg text-error-text")}
            role={notice.tone === "ok" ? "status" : "alert"}
          >
            {notice.tone === "ok" ? <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
            <span className="flex-1">{notice.text}</span>
            <button type="button" onClick={() => setNotice(null)} className="shrink-0 rounded p-0.5 hover:bg-black/5" aria-label="Dismiss message">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </p>
        ) : null}

        {/* ------------------------------ Upload ------------------------------ */}
        <Card className="p-0 sm:p-0">
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={cn(
              "m-3 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors",
              dragging ? "border-accent bg-accent-muted" : "border-border",
            )}
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-muted text-accent">
              {checking ? <Loader2 className="h-6 w-6 animate-spin" aria-hidden /> : <FileArchive className="h-6 w-6" aria-hidden />}
            </span>
            <div>
              <p className="font-semibold">{checking ? "Checking the file…" : "Drop a template here"}</p>
              <p className="mt-1 text-sm text-muted">A .zip of HTML, CSS, images, and fonts (up to 4 MB), or a .json colours file. Script files are rejected. You&apos;ll see a preview before anything is saved.</p>
            </div>
            <label className={cn(buttonPrimary, "cursor-pointer")}>
              <Upload className="h-4 w-4" aria-hidden /> Choose file
              <input
                ref={fileInput}
                type="file"
                accept=".zip,.json,application/zip,application/json"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void readFile(file);
                }}
              />
            </label>
            <p className="text-xs text-muted">
              Tip: colour templates can be downloaded as JSON and edited. Uploaded HTML stays in the database and is only rendered inside Folio. Keep the same id to update a template, or change the id to create a new one.
            </p>
          </div>

          {fileError ? (
            <div className="mx-3 mb-3 rounded-xl bg-error-bg p-4 text-sm text-error-text" role="alert">
              <p className="flex items-center gap-2 font-semibold">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden /> {fileError.message}
              </p>
              {fileError.issues.length ? (
                <ul className="mt-2 list-disc space-y-1 pl-9 font-mono text-[13px]">
                  {fileError.issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}

          <details className="border-t border-border px-5 py-4 text-sm sm:px-6">
            <summary className="cursor-pointer font-medium">How do I make a template?</summary>
            <div className="mt-4 space-y-8">
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-3">
                  <p className="font-semibold">Option 1: a ZIP of HTML and CSS</p>
                  <ol className="list-decimal space-y-1.5 pl-5 text-muted">
                    <li>
                      Build the page as <span className="font-mono">index.html</span>, with <span className="font-mono">style.css</span> and any images or fonts. Do not include <span className="font-mono">.js</span> or other script files.
                    </li>
                    <li>
                      Write <span className="font-mono">{"{{name}}"}</span>, <span className="font-mono">{"{{headline}}"}</span> and similar where a person&apos;s details go, and{" "}
                      <span className="font-mono">{"{{#experience}}…{{/experience}}"}</span> around anything that repeats.
                    </li>
                    <li>
                      Add <span className="font-mono">{data?.options.zip?.manifest ?? "folio-template.json"}</span> at the top of the ZIP with the template&apos;s id, name, description and category (below).
                    </li>
                    <li>Zip the files and drop the ZIP above. Folio reads the manifest, files the template in that category, and shows a preview.</li>
                  </ol>
                  <pre className="overflow-x-auto rounded-xl bg-background p-3 font-mono text-xs leading-5">{`{
  "id": "aurora-dev",
  "name": "Aurora Dev",
  "description": "A dark developer portfolio.",
  "category": "developers",
  "premium": false
}`}</pre>
                  <p className="text-muted">
                    <span className="font-mono">category</span> can be a friendly name (developers, designers, writers, marketers, teachers, nurses, lawyers…) or any exact category below. Folio works out whether it&apos;s Technical or Non-technical.
                    Open the <strong className="font-semibold">Sample ZIP</strong> to see a working example with a full list of placeholders.
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="font-semibold">What templates can and can&apos;t do</p>
                  <ul className="list-disc space-y-1.5 pl-5 text-muted">
                    <li>
                      <strong className="font-semibold text-foreground">No scripts at all.</strong> Script files are rejected, and HTML cannot contain a &lt;script&gt; tag, an event handler, a javascript: link, a frame, or a meta refresh. SVG cannot contain those, or a foreignObject. The page is shown with scripts disabled.
                    </li>
                    <li>Forms and iframes are blocked. Images can load from https://. Styles and fonts in the ZIP are inlined; Google Fonts can still load. Other CDNs cannot.</li>
                    <li>Images and fonts go in the ZIP (png, jpg, svg, webp, woff2…), or load from https:// addresses. Up to {data?.options.zip ? data.options.zip.maxFiles : 80} files; the unpacked files must stay under 3 MB.</li>
                    <li>Links open in a new tab. A portfolio is one page, so links to other pages in the ZIP don&apos;t work.</li>
                    <li>Every person&apos;s text is escaped, so it can&apos;t break the page.</li>
                  </ul>
                  <p className="font-semibold">Categories</p>
                  <p className="text-muted">{(data?.options.categories ?? []).join(", ")}</p>
                </div>
              </div>

              <div className="grid gap-6 border-t border-border pt-6 lg:grid-cols-2">
                <div className="space-y-3">
                  <p className="font-semibold">Option 2: a .json colours file</p>
                  <p className="text-muted">Restyles one of the 12 built-in layouts with your own colours and fonts. No code needed.</p>
                  <dl className="space-y-2">
                    {[
                      ["id", "Unique, lowercase with dashes (sunset-pro). Same id as an existing template = update it."],
                      ["name, description", "Shown in the gallery and pickers."],
                      ["groups", `"technical", "non-technical", or both.`],
                      ["category", "One of the categories listed above."],
                      ["premium", "true = Studio (preview only, can't be published yet). false = free."],
                      ["layout", "One of the layouts on the right."],
                      ["recommendedFor", `Professions it suits, e.g. ["Nurse", "Physician"]. Used for "Recommended".`],
                      ["theme", `base ("light" or "dark") fills any colour you leave out. Colours are hex (#1f2937) or rgba(). Fonts: ${Object.keys(templateFonts).join(", ")}. radius: 0–40.`],
                    ].map(([term, detail]) => (
                      <div key={term} className="grid gap-1 sm:grid-cols-[130px_1fr]">
                        <dt className="font-mono text-[13px] font-semibold">{term}</dt>
                        <dd className="text-muted">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold">Layouts</p>
                    <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                      {Object.entries(layoutNotes).map(([layout, note]) => (
                        <li key={layout}>
                          <span className="font-mono text-[13px] font-semibold">{layout}</span> <span className="text-muted">· {note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold">Colour roles</p>
                    <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                      {colorRoles.map(([key, role]) => (
                        <li key={key}>
                          <span className="font-mono text-[13px] font-semibold">{key}</span> <span className="text-muted">· {role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </details>
        </Card>

        {/* ------------------------------ Preview ----------------------------- */}
        {draft && draftInfo ? (
          <div ref={draftPanel} className="scroll-mt-24">
            <Card className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-muted">Preview of {draft.fileName}</p>
                  <h2 className="mt-1 text-xl font-semibold">{draftInfo.name}</h2>
                  <p className="mt-1 text-sm text-muted">
                    <span className="font-mono">{draftInfo.id}</span> · {draftInfo.category} · {groupText(draftInfo.groups)} · {draftInfo.detail} · {draftInfo.premium ? "Studio" : "Free"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setDraft(null)} className={buttonSecondary}>
                    Cancel
                  </button>
                  <button type="button" disabled={saving} onClick={() => void save()} className={buttonPrimary}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Check className="h-4 w-4" aria-hidden />}
                    {existing ? "Save changes" : "Add template"}
                  </button>
                </div>
              </div>

              {existing ? (
                <p className="rounded-xl border border-border bg-background p-3.5 text-sm">
                  {existing.source === "custom" ? (
                    <>This replaces the uploaded template “{existing.name}”.</>
                  ) : (
                    <>This replaces the built-in template “{existing.name}”. You can reset it to the original at any time.</>
                  )}
                  {existing.usage.total ? (
                    <strong className="font-semibold">
                      {" "}
                      {existing.usage.total} portfolio{existing.usage.total === 1 ? " uses" : "s use"} it and will change straight away.
                    </strong>
                  ) : null}
                </p>
              ) : null}

              {warnings.length ? (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm" role="status">
                  <p className="flex items-center gap-2 font-semibold">
                    <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden /> {draft.kind === "bundle" ? "Things to check" : "Some text may be hard to read"}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-9 text-muted">
                    {warnings.map((warning) => (
                      <li key={warning}>{warning}</li>
                    ))}
                  </ul>
                  <p className="mt-1.5 text-muted">
                    {draft.kind === "bundle" ? "You can still save it, but these parts won't work as written." : "You can still save it, but darker text or lighter backgrounds will read better."}
                  </p>
                </div>
              ) : (
                <p className="flex items-center gap-2 text-sm text-success-text">
                  <Check className="h-4 w-4" aria-hidden /> {draft.kind === "bundle" ? "No problems found." : "Text colours pass the WCAG AA contrast check."}
                </p>
              )}

              <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div>
                  <p className="mb-2 text-xs font-medium text-muted">Desktop, with sample content</p>
                  <div className="overflow-hidden rounded-xl border border-border">
                    <ScaledPreview className="h-[360px] sm:h-[460px]">
                      {draft.kind === "bundle" ? (
                        <BundleFrame templateId={draftInfo.id} html={draft.check.previewHtml} height={900} title={`Preview of ${draftInfo.name}`} />
                      ) : draftTemplate ? (
                        <PortfolioRenderer portfolio={toSamplePortfolio(personaFor(draftTemplate), draftTemplate.id)} template={draftTemplate} compact idPrefix="draft-" />
                      ) : null}
                    </ScaledPreview>
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-medium text-muted">Phone{draft.kind === "bundle" ? " (scroll inside it)" : ""}</p>
                  {draft.kind === "bundle" ? (
                    <div className="mx-auto h-[460px] max-w-[340px] overflow-hidden rounded-[28px] border-4 border-foreground/80">
                      <BundleFrame templateId={draftInfo.id} html={draft.check.previewHtml} height="100%" title={`Phone preview of ${draftInfo.name}`} />
                    </div>
                  ) : draftTemplate ? (
                    <div className="mx-auto h-[460px] max-w-[340px] overflow-y-auto rounded-[28px] border-4 border-foreground/80" tabIndex={0} aria-label="Phone preview (scrollable)">
                      <PortfolioRenderer portfolio={toSamplePortfolio(personaFor(draftTemplate), draftTemplate.id)} template={draftTemplate} compact idPrefix="draft-phone-" />
                    </div>
                  ) : null}
                </div>
              </div>

              {draft.kind === "bundle" ? (
                <details className="text-sm">
                  <summary className="cursor-pointer font-medium">Files in this ZIP ({draft.check.files.length})</summary>
                  <ul className="mt-2 grid gap-x-6 gap-y-1 font-mono text-xs sm:grid-cols-2">
                    {draft.check.files.map((file) => (
                      <li key={file.path} className="flex justify-between gap-3">
                        <span className="truncate">{file.path}</span>
                        <span className="shrink-0 text-muted">{formatBytes(file.size)}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </Card>
          </div>
        ) : null}

        {/* ------------------------------- List ------------------------------- */}
        <section aria-labelledby="all-templates" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="all-templates" className="text-lg font-semibold">
              All templates
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Show" className="flex flex-wrap gap-1 rounded-xl border border-border bg-surface p-1">
                {(
                  [
                    ["all", "All"],
                    ["custom", "Uploaded"],
                    ["modified", "Restyled"],
                    ["hidden", "Hidden"],
                  ] as [Filter, string][]
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={filter === value}
                    onClick={() => setFilter(value)}
                    className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-lg px-3 text-sm font-medium", filter === value ? "bg-foreground text-background" : "text-muted hover:text-foreground")}
                  >
                    {label} <span className="opacity-60">{counts[value]}</span>
                  </button>
                ))}
              </div>
              <label className="relative">
                <span className="sr-only">Search templates</span>
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" className="min-h-9 w-48 rounded-[10px] border border-[var(--input-border)] bg-[var(--input-bg)] py-1.5 pr-3 pl-9 text-sm outline-none focus:border-[var(--accent)]" />
              </label>
            </div>
          </div>

          {loadError ? (
            <p className="rounded-xl bg-error-bg p-4 text-sm text-error-text" role="alert">
              {loadError}{" "}
              <button type="button" onClick={() => void load()} className="font-semibold underline">
                Try again
              </button>
            </p>
          ) : !data ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading templates">
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-72 animate-pulse rounded-2xl bg-border/40" />
              ))}
            </div>
          ) : visible.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted">
              {filter === "custom" ? "No uploaded templates yet. Drop a ZIP or JSON file above to add one." : "No templates match."}
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((item) => {
                const entry = withCatalogData([item])[0];
                const busy = busyId === item.id;
                const asking = confirming?.id === item.id ? confirming.action : null;
                return (
                  <li key={item.id} className={cn("flex flex-col overflow-hidden rounded-2xl border border-border bg-surface", item.hidden && "opacity-70")}>
                    <div className="relative border-b border-border bg-background p-2">
                      <div className="overflow-hidden rounded-lg border border-border">
                        <ScaledPreview className="h-36">
                          <PortfolioRenderer portfolio={toSamplePortfolio(personaFor(entry), item.id)} template={entry} compact idPrefix={`adm-${item.id}-`} />
                        </ScaledPreview>
                      </div>
                      {item.hidden ? (
                        <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-foreground px-2.5 py-1 text-[11px] font-semibold text-background">
                          <EyeOff className="h-3 w-3" aria-hidden /> Hidden
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold">{item.name}</p>
                          <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium", item.premium ? "border border-border text-muted" : "bg-success-bg text-success-text")}>
                            {item.premium ? "Studio" : "Free"}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-muted">
                          <span className="font-mono">{item.id}</span> · {item.category} · {item.kind === "bundle" ? "HTML" : entry.layoutKind}
                        </p>
                        <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                          <span className={cn("font-medium", item.source === "built-in" ? "text-muted" : "text-accent")}>{sourceLabel(item)}</span>
                          {data.usageAvailable ? (
                            <span className="text-muted">
                              {item.usage.total ? `Used by ${item.usage.total} portfolio${item.usage.total === 1 ? "" : "s"} (${item.usage.published} published)` : "Not used yet"}
                            </span>
                          ) : null}
                        </p>
                      </div>

                      {asking ? (
                        <div className="mt-auto rounded-xl border border-error-text/30 bg-error-bg p-3 text-sm text-error-text" role="alert">
                          <p>
                            {asking === "delete"
                              ? `Delete “${item.name}”?${item.usage.total ? ` ${item.usage.total} portfolio${item.usage.total === 1 ? " uses" : "s use"} it; ${item.usage.total === 1 ? "it" : "they"} will fall back to the Clean Professional look and must choose another template to publish again.` : ""}`
                              : `Reset “${item.name}” to its original look${item.usage.total ? ` for the ${item.usage.total} portfolio${item.usage.total === 1 ? "" : "s"} using it` : ""}?`}
                          </p>
                          <div className="mt-2 flex gap-2">
                            <button type="button" onClick={() => void act(item, asking)} className="inline-flex min-h-8 items-center rounded-lg bg-error-text px-3 text-xs font-semibold text-error-bg">
                              {asking === "delete" ? "Delete" : "Reset"}
                            </button>
                            <button type="button" onClick={() => setConfirming(null)} className="inline-flex min-h-8 items-center rounded-lg px-3 text-xs font-medium hover:bg-black/5">
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-auto flex flex-wrap gap-1.5">
                          {item.kind === "bundle" ? (
                            <span className="inline-flex min-h-8 items-center rounded-lg px-2.5 text-xs text-muted">Stored privately. Rendered only in Folio.</span>
                          ) : (
                            <button type="button" onClick={() => downloadJson(`${item.id}.json`, definitionFor(item))} className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-medium hover:border-foreground/30" aria-label={`Download ${item.name} as a template file`}>
                              <Download className="h-3.5 w-3.5" aria-hidden /> Download
                            </button>
                          )}
                          <button type="button" disabled={busy} onClick={() => void act(item, item.hidden ? "show" : "hide")} className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-medium hover:border-foreground/30 disabled:opacity-50" aria-label={`${item.hidden ? "Show" : "Hide"} ${item.name}`}>
                            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : item.hidden ? <Eye className="h-3.5 w-3.5" aria-hidden /> : <EyeOff className="h-3.5 w-3.5" aria-hidden />}
                            {item.hidden ? "Show" : "Hide"}
                          </button>
                          {item.source === "custom" ? (
                            <button type="button" disabled={busy} onClick={() => setConfirming({ id: item.id, action: "delete" })} className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-medium text-error-text hover:bg-error-bg disabled:opacity-50" aria-label={`Delete ${item.name}`}>
                              <Trash2 className="h-3.5 w-3.5" aria-hidden /> Delete
                            </button>
                          ) : item.source === "modified" ? (
                            <button type="button" disabled={busy} onClick={() => setConfirming({ id: item.id, action: "reset" })} className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-medium hover:border-foreground/30 disabled:opacity-50" aria-label={`Reset ${item.name} to its original look`}>
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset
                            </button>
                          ) : null}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
