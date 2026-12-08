import { ApiError, readError } from "./api-error";
import type { ApiTemplate, TemplateDefinition } from "./template-catalog";

export async function adminLogin(username: string, password: string) {
  const response = await fetch("/api/admin/login", {
    signal: AbortSignal.timeout(65000),
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new ApiError(await readError(response, "Login failed"), response.status);
  }

  return response.json();
}

export async function adminLogout() {
  const response = await fetch("/api/admin/logout", {
    method: "POST",
  });

  if (!response.ok) {
    throw new ApiError(await readError(response, "Logout failed"), response.status);
  }

  return response.json();
}

export async function adminSession() {
  const response = await fetch("/api/admin/session", {
    method: "GET",
  });

  if (!response.ok) {
    throw new ApiError(await readError(response, "Failed to fetch session"), response.status);
  }

  return response.json();
}

export async function adminStats() {
  const response = await fetch("/api/admin/stats", {
    method: "GET",
  });

  if (!response.ok) {
    throw new ApiError(await readError(response, "Failed to fetch stats"), response.status);
  }

  return response.json();
}

/* ---------- Templates ------------------------------------------------------ */

export type AdminTemplate = ApiTemplate & {
  source: "built-in" | "custom" | "modified";
  hidden: boolean;
  updatedAt?: string;
  usage: { total: number; published: number };
};

export type AdminTemplateList = {
  templates: AdminTemplate[];
  usageAvailable: boolean;
  options: {
    layouts: string[];
    fonts: string[];
    groups: string[];
    categories: string[];
    zip?: { manifest: string; maxBytes: number; maxFiles: number; categoryHelp: string };
  };
};

/** What the server found in an uploaded ZIP of HTML, CSS and JavaScript. */
export type ZipCheck = {
  kind: "bundle";
  definition: {
    id: string;
    name: string;
    description: string;
    category: string;
    groups: string[];
    premium: boolean;
    recommendedFor: string[];
    accent?: string;
    entry: string;
    files: number;
    bytes: number;
  };
  builtIn: boolean;
  warnings: string[];
  /** The template filled with sample content, ready for a sandboxed iframe. */
  previewHtml: string;
  files: { path: string; size: number }[];
};

/** An API error that may carry a list of problems found in a template file. */
export class TemplateFileError extends ApiError {
  constructor(message: string, status: number, readonly issues: string[] = []) {
    super(message, status);
  }
}

async function adminJson<T>(path: string, init: RequestInit = {}, fallback = "The request could not be completed."): Promise<T> {
  const response = await fetch(path, {
    ...init,
    // A FormData body (a ZIP upload) sets its own multipart Content-Type.
    headers: { Accept: "application/json", ...(typeof init.body === "string" ? { "Content-Type": "application/json" } : {}), ...init.headers },
  });
  if (!response.ok) {
    const text = await response.text();
    let body: { message?: string; issues?: string[] } = {};
    try {
      body = JSON.parse(text);
    } catch {
      body = {};
    }
    throw new TemplateFileError(body.message || fallback, response.status, Array.isArray(body.issues) ? body.issues : []);
  }
  return response.json() as Promise<T>;
}

export const adminTemplates = {
  list: () => adminJson<AdminTemplateList>("/api/admin/templates", {}, "Templates could not be loaded."),
  validate: (definition: unknown) =>
    adminJson<{ kind?: "layout"; definition: TemplateDefinition; builtIn: boolean }>("/api/admin/templates/validate", { method: "POST", body: JSON.stringify(definition) }, "The file could not be checked."),
  validateZip: (file: File) => {
    const body = new FormData();
    body.append("file", file);
    return adminJson<ZipCheck>("/api/admin/templates/validate", { method: "POST", body }, "The ZIP could not be checked.");
  },
  saveZip: (id: string, file: File) => {
    const body = new FormData();
    body.append("file", file);
    return adminJson<{ template: AdminTemplate; warnings: string[] }>(`/api/admin/templates/${encodeURIComponent(id)}`, { method: "PUT", body }, "The template could not be saved.");
  },
  bundleUrl: (id: string) => `/api/admin/templates/${encodeURIComponent(id)}/bundle`,
  save: (definition: TemplateDefinition) =>
    adminJson<{ template: AdminTemplate }>(`/api/admin/templates/${encodeURIComponent(definition.id)}`, { method: "PUT", body: JSON.stringify(definition) }, "The template could not be saved."),
  setHidden: (id: string, hidden: boolean) =>
    adminJson<{ template: AdminTemplate }>(`/api/admin/templates/${encodeURIComponent(id)}/visibility`, { method: "PATCH", body: JSON.stringify({ hidden }) }, "Visibility could not be changed."),
  remove: (id: string) => adminJson<{ removed: boolean }>(`/api/admin/templates/${encodeURIComponent(id)}`, { method: "DELETE" }, "The template could not be removed."),
};
