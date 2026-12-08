"use client";

import { useEffect } from "react";
import { api } from "@/lib/api";

export function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    void api.recordView(slug).catch(() => undefined);
  }, [slug]);
  return null;
}
