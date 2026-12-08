import type { ComponentType } from "react";
import { mapPortfolioForRenderer } from "@/lib/portfolio-map";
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
import { MinimalTemplate } from "@/components/portfolio-templates/minimal";
import type { TemplateProps } from "@/components/portfolio-templates/shared";
import { SidebarTemplate } from "@/components/portfolio-templates/sidebar";
import { SplitTemplate } from "@/components/portfolio-templates/split";
import { TimelineTemplate } from "@/components/portfolio-templates/timeline";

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
};

/**
 * Renders a portfolio with its selected template: one of 12 layouts dressed in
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
  if (entry.bundle) {
    // An uploaded HTML template: shown in a sandboxed frame.
    return (
      <BundleFrame
        templateId={entry.id}
        version={entry.bundle.version}
        content={portfolio.content ?? blankContent()}
        profession={portfolio.profession}
        html={bundleHtml}
        height={frameHeight ?? (compact ? 900 : "100dvh")}
        title={portfolio.content?.personalInfo?.name ? `${portfolio.content.personalInfo.name}'s portfolio` : "Portfolio"}
      />
    );
  }
  const Layout = layouts[entry.layoutKind];
  return <Layout view={view} compact={compact} idPrefix={idPrefix} theme={entry.theme} />;
}
