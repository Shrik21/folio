"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { resolveTemplate, templateCatalog, withCatalogData, type CatalogTemplate } from "@/lib/template-catalog";

// One shared request per minute, however many components ask.
let shared: { at: number; promise: Promise<CatalogTemplate[]> } | undefined;
const MAX_AGE = 60_000;

function loadShared() {
  if (!shared || Date.now() - shared.at > MAX_AGE) {
    const promise = api.templates().then(withCatalogData);
    shared = { at: Date.now(), promise };
    promise.catch(() => {
      if (shared?.promise === promise) shared = undefined;
    });
  }
  return shared.promise;
}

/** Forget the cached list, e.g. after an admin changes templates. */
export function refreshTemplates() {
  shared = undefined;
}

/**
 * Templates the server accepts (so a choice can always be saved), including
 * ones uploaded in the admin panel. Falls back to the built-in catalog offline.
 */
export function useTemplates() {
  const [templates, setTemplates] = useState<CatalogTemplate[]>(templateCatalog);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let cancelled = false;
    loadShared()
      .then((list) => {
        if (!cancelled) setTemplates(list);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return { templates, loaded };
}

/** The entry for one template id, including uploaded templates once the list has loaded. */
export function useTemplate(id?: string | null) {
  const { templates } = useTemplates();
  return resolveTemplate(id, templates);
}

const technicalProfessions = [
  "software",
  "developer",
  "engineer",
  "data",
  "ai ",
  "machine learning",
  "devops",
  "cloud",
  "security",
  "sre",
];

/** Templates that fit a profession: explicit "best for" matches first, then the matching group. */
export function recommendTemplates(templates: CatalogTemplate[], profession?: string) {
  const value = (profession || "").toLowerCase();
  if (!value) return templates.slice(0, 6);
  const direct = templates.filter((template) => template.recommendedFor?.some((role) => role.toLowerCase() === value));
  const technical = technicalProfessions.some((word) => `${value} `.includes(word));
  const group = technical ? "technical" : "non-technical";
  const rest = templates.filter((template) => !direct.includes(template) && template.groups.includes(group));
  return [...direct, ...rest].slice(0, 6);
}
