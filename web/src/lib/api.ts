import { ApiError, readError } from "./api-error";
import type { Portfolio, PortfolioContent } from "./types";
import type { ApiTemplate } from "./template-catalog";
import { apiOriginFor } from "./api-routing";


type FetchOptions = RequestInit & { cacheMode?: RequestCache };

async function request<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const isServer = typeof window === "undefined";
  const url = isServer ? `${apiOriginFor(path)}${path}` : path;
  const { cacheMode, headers, cache, ...rest } = options;
  const response = await fetch(url, {
    ...rest,
    cache: cacheMode ?? cache ?? "no-store",
    credentials: isServer ? "omit" : "include",
    headers: {
      Accept: "application/json",
      ...(rest.body && !(rest.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
  });
  if (response.status === 204) return undefined as T;
  if (!response.ok) {
    throw new ApiError(await readError(response, "The request could not be completed."), response.status);
  }
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new ApiError("The service returned an unexpected response.", response.status);
  }
  return response.json() as Promise<T>;
}

export const api = {
  templates: () => request<ApiTemplate[]>("/api/templates"),
  /** Fills an uploaded HTML template with a portfolio's content; returns a document for a sandboxed iframe. */
  renderTemplate: (id: string, body: { content?: PortfolioContent; profession?: string }) =>
    request<{ html: string }>(`/api/templates/${encodeURIComponent(id)}/render`, { method: "POST", body: JSON.stringify(body) }),
  publicPortfolio: (slug: string) => request<Portfolio>(`/api/public/portfolios/${encodeURIComponent(slug)}`),
  publishedIndex: () =>
    request<{ slug: string; updatedAt: string; publishedAt: string | null }[]>("/api/public/portfolios"),
  recordView: (slug: string) =>
    request<void>(`/api/public/portfolios/${encodeURIComponent(slug)}/views`, { method: "POST" }),
  currentPortfolio: () => request<Portfolio>("/api/portfolios"),
  createPortfolio: (data: { profession: string; purpose: string; templateId: string; content: PortfolioContent }) =>
    request<Portfolio>("/api/portfolios", { method: "POST", body: JSON.stringify(data) }),
  updatePortfolio: (
    id: string,
    data: Partial<{ profession: string; purpose: string; templateId: string; content: PortfolioContent }>,
  ) => request<Portfolio>(`/api/portfolios/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  publish: (id: string) => request<Portfolio>(`/api/portfolios/${id}/publish`, { method: "POST" }),
  unpublish: (id: string) => request<Portfolio>(`/api/portfolios/${id}/unpublish`, { method: "POST" }),
  parseResume: (file: File, signal?: AbortSignal) => {
    const body = new FormData();
    body.append("file", file);
    return request<{ fileName: string; extracted: PortfolioContent; warnings: string[] }>("/api/resume/parse", {
      method: "POST",
      body,
      signal,
    });
  },
  session: () => request<{ authenticated: boolean; user: { id: string; name: string; email: string | null; avatarUrl: string | null; provider: "google" | "github" } | null }>("/api/auth/session"),
  providers: () =>
    request<{
      configured: boolean;
      providers: { id: "google" | "github"; name: string; available: boolean; startUrl: string }[];
    }>("/api/auth/providers"),
  logout: () => request<{ ok?: boolean }>("/api/auth/logout", { method: "POST" }),
};

export const returnPaths = new Set([
  "/dashboard",
  "/dashboard/portfolio",
  "/dashboard/content",
  "/dashboard/import",
  "/dashboard/templates",
  "/dashboard/appearance",
  "/dashboard/domain",
  "/dashboard/analytics",
  "/dashboard/billing",
  "/dashboard/settings",
  "/onboarding",
  "/onboarding/upload",
  "/onboarding/details",
  "/onboarding/profession",
  "/onboarding/templates",
  "/onboarding/preview",
]);

export function safeReturnTo(value: string | null | undefined, fallback = "/dashboard") {
  return value && returnPaths.has(value) ? value : returnPaths.has(fallback) ? fallback : "/dashboard";
}
