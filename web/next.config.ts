import type { NextConfig } from "next";
import { templateApiPaths } from "./src/lib/api-routing";

const API_URL = process.env.API_URL || "http://localhost:3001";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      ...(process.env.TEMPLATE_API_URL ? templateApiPaths.map(source => ({
        source,
        destination: `${process.env.TEMPLATE_API_URL!.replace(/\/$/, "")}${source}`,
      })) : []),
      {
        source: "/api/:path*",
        destination: `${API_URL}/api/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
