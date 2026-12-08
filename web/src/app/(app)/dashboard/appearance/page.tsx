"use client";

import Link from "next/link";
import { useState } from "react";
import { LayoutTemplate, Monitor, Smartphone, Tablet } from "lucide-react";
import { Card, ErrorState, LoadingState, NoPortfolio, PageHeader, buttonSecondary } from "@/components/dashboard-ui";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { usePortfolio } from "@/lib/portfolio-context";
import { useTemplate } from "@/lib/use-templates";
import { cn } from "@/lib/utils";

const devices = [
  { id: "desktop", label: "Desktop", Icon: Monitor, width: "max-w-none" },
  { id: "tablet", label: "Tablet", Icon: Tablet, width: "max-w-[768px]" },
  { id: "mobile", label: "Mobile", Icon: Smartphone, width: "max-w-[390px]" },
] as const;

export default function AppearancePage() {
  const { portfolio, loading, error } = usePortfolio();
  const template = useTemplate(portfolio?.templateId);
  const [device, setDevice] = useState<(typeof devices)[number]["id"]>("desktop");

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!portfolio) return <NoPortfolio />;

  const frame = devices.find((item) => item.id === device) ?? devices[0];
  const swatches = [
    ["Background", template.theme.bg],
    ["Surface", template.theme.surface],
    ["Text", template.theme.text],
    ["Accent", template.theme.accent],
  ] as const;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Appearance"
        description="Colors and fonts come from the selected template. Custom theming is not available yet."
        actions={
          <Link href="/dashboard/templates" className={buttonSecondary}>
            <LayoutTemplate className="h-4 w-4" aria-hidden /> Change template
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto]">
        <Card className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <div>
            <p className="text-xs font-medium text-muted">Template</p>
            <p className="mt-0.5 font-semibold">{template.name}</p>
            <p className="text-sm text-muted">{template.category}</p>
          </div>
          <ul className="flex flex-wrap gap-4" aria-label="Template colors">
            {swatches.map(([label, color]) => (
              <li key={label} className="flex items-center gap-2 text-sm">
                <span aria-hidden className="h-7 w-7 rounded-full border border-border shadow-inner" style={{ background: color }} />
                <span>
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="font-mono text-xs">{color}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <div role="group" aria-label="Preview size" className="flex h-fit gap-1 self-center rounded-xl border border-border bg-surface p-1">
          {devices.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={device === id}
              onClick={() => setDevice(id)}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors",
                device === id ? "bg-foreground text-background" : "text-muted hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-surface-raised/40 p-3 sm:p-5">
        <div className={cn("mx-auto overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-float)] transition-[max-width] duration-300", frame.width)}>
          <div className="flex items-center gap-2 border-b border-border bg-surface px-3 py-2" aria-hidden>
            <span className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-md bg-background px-2 py-1 font-mono text-[11px] text-muted">/p/{portfolio.slug}</span>
          </div>
          <div className="h-[70vh] overflow-y-auto" tabIndex={0} aria-label={`${frame.label} preview of your portfolio (scrollable)`}>
            <PortfolioRenderer portfolio={portfolio} template={template} compact idPrefix="appearance-" frameHeight="70vh" />
          </div>
        </div>
      </div>
    </div>
  );
}
