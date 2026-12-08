/** Keep browser rewrites and server-side template/portfolio reads in sync. */
export const templateApiPaths = [
  "/api/templates",
  "/api/templates/:path*", // e.g. /api/templates/:id/render, which fills an uploaded HTML template
  "/api/admin/templates/:path*",
  "/api/portfolios/:path*",
  "/api/public/portfolios/:path*",
] as const;

export function apiOriginFor(path: string, env: { API_URL?: string; TEMPLATE_API_URL?: string } = {
  API_URL: process.env.API_URL, TEMPLATE_API_URL: process.env.TEMPLATE_API_URL,
}) {
  const updated = ["/api/templates", "/api/admin/templates", "/api/portfolios", "/api/public/portfolios"]
    .some(prefix => path === prefix || path.startsWith(`${prefix}/`));
  return ((updated && env.TEMPLATE_API_URL) || env.API_URL || "http://localhost:3001").replace(/\/$/, "");
}
