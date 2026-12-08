import { api } from "@/lib/api";
import { findTemplate, templateCatalog, withCatalogData, type CatalogTemplate } from "@/lib/template-catalog";
import { samplePersonas, showcasePersona, type SamplePersona } from "./sample-data";

export type ShowcaseTemplate = CatalogTemplate & {
  /** The fictional sample person who best shows off this template. */
  persona: SamplePersona;
};

function personaFor(template: CatalogTemplate) {
  if (findTemplate(template.id)) return showcasePersona(template.id);
  // Uploaded templates: a developer for technical designs, a product manager otherwise.
  return template.groups.includes("technical") ? samplePersonas[0] : samplePersonas[2];
}

/**
 * Every template people can choose, for marketing pages: the API's list
 * (built-ins plus templates uploaded in the admin panel, minus hidden ones),
 * in the API's order. Falls back to the built-in catalog if the API is down.
 */
export async function loadTemplates(): Promise<ShowcaseTemplate[]> {
  let templates: CatalogTemplate[];
  try {
    templates = withCatalogData(await api.templates());
  } catch {
    templates = templateCatalog;
  }
  return templates.filter((template) => !template.hidden).map((template) => ({ ...template, persona: personaFor(template) }));
}
