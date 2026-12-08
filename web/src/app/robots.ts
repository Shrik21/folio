import type { MetadataRoute } from "next";
import { originUrl } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  const base = originUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/login", "/signup", "/onboarding", "/dashboard", "/admin"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/login", "/signup", "/onboarding", "/dashboard", "/admin"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/login", "/signup", "/onboarding", "/dashboard", "/admin"],
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/login", "/signup", "/onboarding", "/dashboard", "/admin"],
      },
      {
        userAgent: "GPTBot",
        disallow: "/",
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
