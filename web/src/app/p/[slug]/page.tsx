import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PortfolioRenderer } from "@/components/portfolio-renderer";
import { ViewTracker } from "@/components/view-tracker";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import { pageMetadata } from "@/lib/metadata";
import { profilePageSchema } from "@/lib/structured-data";
import { resolveTemplate, withCatalogData } from "@/lib/template-catalog";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const portfolio = await api.publicPortfolio(slug);
    const name = portfolio.content.personalInfo.name || "Portfolio";
    const description = portfolio.content.personalInfo.summary || portfolio.content.personalInfo.headline || "A public Folio portfolio.";
    return pageMetadata({
      title: `${name} — Portfolio`,
      description,
      path: `/p/${slug}`,
    });
  } catch {
    return pageMetadata({ title: "Portfolio not available", path: `/p/${slug}`, index: false });
  }
}

export default async function PublicPortfolioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let portfolio;
  try {
    portfolio = await api.publicPortfolio(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
  // Uploaded templates' looks come from the API; built-ins fall back to the local catalog.
  const templates = await api.templates().then(withCatalogData).catch(() => undefined);
  const template = resolveTemplate(portfolio.templateId, templates);
  // Uploaded HTML templates are rendered here, so the page arrives complete.
  const bundleHtml = template.bundle
    ? await api.renderTemplate(template.id, { content: portfolio.content, profession: portfolio.profession }).then((result) => result.html).catch(() => undefined)
    : undefined;
  const url = absoluteUrl(`/p/${slug}`);
  return (
    <>
      <ViewTracker slug={slug} />
      <JsonLd data={profilePageSchema(portfolio, url)} />
      <main id="main-content">
        <PortfolioRenderer portfolio={portfolio} template={template} bundleHtml={bundleHtml} />
      </main>
    </>
  );
}
