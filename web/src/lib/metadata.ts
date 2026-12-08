import type { Metadata } from "next";
import { absoluteUrl, originUrl, siteConfig } from "./utils";

export function pageMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  index = true,
}: {
  title: string;
  description?: string;
  path?: string;
  index?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    metadataBase: new URL(originUrl()),
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title: `${title} · Folio`,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Folio`,
      description,
    },
  };
}

export function sitemapUrls(origin: string, extra: { path: string; lastModified?: string }[] = []) {
  const base = origin.replace(/\/$/, "");
  const marketing = [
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
  ];
  return [
    ...marketing.map((path) => ({
      url: path === "/" ? `${base}/` : `${base}${path}`,
    })),
    ...extra
      .filter((item) => item.path.startsWith("/p/"))
      .map((item) => ({
        url: `${base}${item.path}`,
        lastModified: item.lastModified,
      })),
  ];
}
