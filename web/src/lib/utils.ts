export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export const siteConfig = {
  name: "Folio",
  description:
    "Turn a resume into a shareable portfolio, with templates for technical and non-technical careers. Start free with one published site.",
  get url() {
    return (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");
  },
};

export function originUrl() {
  return siteConfig.url;
}

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return suffix === "/" ? `${originUrl()}/` : `${originUrl()}${suffix}`;
}

export const publicIndexablePaths = [
  "/",
  "/templates",
  "/features",
  "/pricing",
  "/examples",
  "/guides",
  "/guides/resume-to-portfolio",
  "/guides/developers",
  "/guides/designers",
  "/guides/freelancers",
  "/resume-to-portfolio",
  "/portfolio-for-developers",
  "/portfolio-for-designers",
  "/portfolio-for-freelancers",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
] as const;

export const privatePathPrefixes = [
  "/login",
  "/signup",
  "/onboarding",
  "/dashboard",
  "/admin",
] as const;
