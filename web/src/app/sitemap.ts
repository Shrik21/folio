import type { MetadataRoute } from "next";
import { api } from "@/lib/api";
import { sitemapUrls } from "@/lib/metadata";
import { originUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = originUrl();
  let extra: { path: string; lastModified?: string }[] = [];
  try {
    const published = await api.publishedIndex();
    extra = published.map((item) => ({
      path: `/p/${item.slug}`,
      lastModified: item.updatedAt,
    }));
  } catch {
    extra = [];
  }
  return sitemapUrls(origin, extra);
}
