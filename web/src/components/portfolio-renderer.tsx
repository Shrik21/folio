import type { ComponentType, ReactNode } from "react";
import { mapPortfolioForRenderer } from "@/lib/portfolio-map";
import { canPublishTemplate } from "@/lib/studio-entitlement";
import { catalogEntry, type CatalogTemplate, type TemplateLayout } from "@/lib/template-catalog";
import { blankContent, type Portfolio } from "@/lib/types";
import { BundleFrame } from "@/components/bundle-frame";
import { AcademicTemplate } from "@/components/portfolio-templates/academic";
import { BentoTemplate } from "@/components/portfolio-templates/bento";
import { CleanTemplate } from "@/components/portfolio-templates/clean";
import { CreativeTemplate } from "@/components/portfolio-templates/creative";
import { DeveloperTemplate } from "@/components/portfolio-templates/developer";
import { EditorialTemplate } from "@/components/portfolio-templates/editorial";
import { ExecutiveTemplate } from "@/components/portfolio-templates/executive";
import { GalleryTemplate } from "@/components/portfolio-templates/gallery";
import { LumenTemplate } from "@/components/portfolio-templates/lumen";
import { MeridianTemplate } from "@/components/portfolio-templates/meridian";
import { MinimalTemplate } from "@/components/portfolio-templates/minimal";
import { NocturneTemplate } from "@/components/portfolio-templates/nocturne";
import type { TemplateProps } from "@/components/portfolio-templates/shared";
import { SidebarTemplate } from "@/components/portfolio-templates/sidebar";
import { SplitTemplate } from "@/components/portfolio-templates/split";
import { TimelineTemplate } from "@/components/portfolio-templates/timeline";
import { VanguardTemplate } from "@/components/portfolio-templates/vanguard";
import { AtelierTemplate } from "@/components/portfolio-templates/atelier";

const layouts: Record<TemplateLayout, ComponentType<TemplateProps>> = {
  clean: CleanTemplate,
  developer: DeveloperTemplate,
  bento: BentoTemplate,
  sidebar: SidebarTemplate,
  editorial: EditorialTemplate,
  minimal: MinimalTemplate,
  split: SplitTemplate,
  gallery: GalleryTemplate,
  timeline: TimelineTemplate,
  academic: AcademicTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  meridian: MeridianTemplate,
  atelier: AtelierTemplate,
  nocturne: NocturneTemplate,
  vanguard: VanguardTemplate,
  lumen: LumenTemplate,
};

/**
 * Renders a portfolio with its selected template: one of the built-in layouts dressed in
 * that template's palette and typography (see lib/template-catalog). Templates
 * keep their own colours regardless of Folio's theme, and adapt to their
 * container's width (container queries), so embedded previews lay out correctly.
 */
export function PortfolioRenderer({
  portfolio,
  compact = false,
  idPrefix = "",
  template,
  bundleHtml,
  frameHeight,
}: {
  portfolio: Partial<Portfolio> & { content?: Portfolio["content"]; templateId?: string };
  compact?: boolean;
  idPrefix?: string;
  /** The resolved template; needed for templates uploaded in the admin panel. Defaults to the built-in catalog. */
  template?: CatalogTemplate;
  /** For HTML templates: a document the page already rendered on the server, so the frame shows at once. */
  bundleHtml?: string;
  /** For HTML templates: the frame's height. Defaults to 900px in previews and the full window on a page. */
  frameHeight?: number | string;
}) {
  const view = mapPortfolioForRenderer(portfolio);
  const entry = template && template.id === portfolio.templateId ? template : catalogEntry(portfolio.templateId);
  const page = entry.bundle ? (
    // An uploaded HTML template: shown in a sandboxed frame.
    <BundleFrame
      templateId={entry.id}
      version={entry.bundle.version}
      content={portfolio.content ?? blankContent()}
      profession={portfolio.profession}
      html={bundleHtml}
      height={frameHeight ?? (compact ? 900 : "100dvh")}
      title={portfolio.content?.personalInfo?.name ? `${portfolio.content.personalInfo.name}'s portfolio` : "Portfolio"}
    />
  ) : (
    <BuiltInLayout entry={entry} view={view} compact={compact} idPrefix={idPrefix} />
  );
  if (!entry.premium || canPublishTemplate(entry).allowed) return page;
  return <StudioMark>{page}</StudioMark>;
}

function BuiltInLayout({
  entry,
  view,
  compact,
  idPrefix,
}: {
  entry: CatalogTemplate;
  view: ReturnType<typeof mapPortfolioForRenderer>;
  compact: boolean;
  idPrefix: string;
}) {
  const Layout = layouts[entry.layoutKind];
  return <Layout view={view} compact={compact} idPrefix={idPrefix} theme={entry.theme} />;
}

function StudioMark({ children }: { children: ReactNode }) {
  return (
    <div>
      <p className="border-b border-black/10 bg-white/90 px-4 py-2 text-center text-xs font-semibold tracking-wide text-neutral-800">
        Studio preview
      </p>
      {children}
    </div>
  );
}
