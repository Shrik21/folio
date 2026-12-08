import { useEffect, useState } from "react";
import { getPremiumTemplate, premiumTemplateCatalog } from "../catalog";
import { sampleDocument } from "../content";
import { PremiumTemplateView } from "../registry";
import { sampleContent } from "../sample";
import type { TemplateVariant } from "../types";
import "./preview.css";

interface RouteState {
  id: string;
  variant: TemplateVariant;
  chrome: boolean;
  accent?: string;
}

function readRoute(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const [id = "", variant = "premium"] = window.location.hash.replace(/^#\/?/, "").split("/");
  return {
    id,
    variant: variant === "free" ? "free" : "premium",
    chrome: params.get("chrome") !== "0",
    accent: params.get("accent") || undefined,
  };
}

function hrefFor(id: string, variant: TemplateVariant, accent?: string): string {
  const params = new URLSearchParams(window.location.search);
  if (accent) params.set("accent", accent);
  else params.delete("accent");
  const query = params.toString();
  return `${query ? `?${query}` : ""}#/${id}/${variant}`;
}

export function PreviewApp() {
  const [route, setRoute] = useState<RouteState>({ id: "", variant: "premium", chrome: true });

  useEffect(() => {
    const sync = () => setRoute(readRoute());
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const template = getPremiumTemplate(route.id);
  const stage = template ? (
    <PremiumTemplateView
      id={template.id}
      portfolio={sampleDocument(sampleContent, template.id)}
      variant={route.variant}
      accent={route.accent}
    />
  ) : (
    <main className="index">
      <p className="note">Drafts · not on the live picker yet</p>
      <h1>Five premium templates, each with a free preview.</h1>
      <p className="note">Sample content. Ananya Iyer is a fictional person. The same portfolio document is rendered by every design.</p>
      <ul className="cards">
        {premiumTemplateCatalog.map((item) => (
          <li key={item.id}>
            <article>
              <h2>{item.name}</h2>
              <p>{item.fonts.display} and {item.fonts.body}. {item.description}</p>
              <div className="actions">
                <a className="choice" href={hrefFor(item.id, "free")}>Free preview</a>
                <a className="choice" href={hrefFor(item.id, "premium")}>Premium</a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );

  if (!route.chrome || !template) {
    return <div className="stage">{stage}</div>;
  }

  return (
    <div className="stage">
      <div className="toolbar">
        <a href="#/">All drafts</a>
        <strong>{template.name}</strong>
        <a className="choice" href={hrefFor(template.id, "free", route.accent)} aria-current={route.variant === "free" ? "page" : undefined}>Free preview</a>
        <a className="choice" href={hrefFor(template.id, "premium", route.accent)} aria-current={route.variant === "premium" ? "page" : undefined}>Premium</a>
        <span className="note">{route.variant === "free" ? "Accent is locked on the free preview." : "Accent"}</span>
        {template.accentOptions.map((color) => (
          <button
            key={color}
            className="swatch"
            style={{ background: color }}
            aria-label={`Use accent ${color}`}
            aria-pressed={route.variant === "premium" && (route.accent ?? template.accent) === color}
            disabled={route.variant === "free"}
            onClick={() => {
              window.location.assign(hrefFor(template.id, "premium", color));
            }}
          />
        ))}
      </div>
      {stage}
    </div>
  );
}
