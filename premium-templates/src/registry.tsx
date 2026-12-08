import type { ComponentType } from "react";
import { premiumTemplateCatalog } from "./catalog";
import { AtelierTemplate } from "./templates/atelier/Atelier";
import { LumenTemplate } from "./templates/lumen/Lumen";
import { MeridianTemplate } from "./templates/meridian/Meridian";
import { NocturneTemplate } from "./templates/nocturne/Nocturne";
import { VanguardTemplate } from "./templates/vanguard/Vanguard";
import type { PremiumTemplateMeta, TemplateRenderProps } from "./types";

const views: Record<string, ComponentType<TemplateRenderProps>> = {
  meridian: MeridianTemplate,
  atelier: AtelierTemplate,
  nocturne: NocturneTemplate,
  vanguard: VanguardTemplate,
  lumen: LumenTemplate,
};

export interface PremiumTemplateEntry extends PremiumTemplateMeta {
  Component: ComponentType<TemplateRenderProps>;
}

export const premiumTemplateViews: PremiumTemplateEntry[] = premiumTemplateCatalog.map((template) => {
  const Component = views[template.id];
  if (!Component) throw new Error(`Missing premium template view for ${template.id}`);
  return { ...template, Component };
});

export function PremiumTemplateView({ id, ...props }: TemplateRenderProps & { id: string }) {
  const entry = premiumTemplateViews.find((template) => template.id === id);
  if (!entry) return null;
  const View = entry.Component;
  return <View {...props} />;
}
