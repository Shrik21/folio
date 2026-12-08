"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import type { PortfolioContent } from "@/lib/types";

/**
 * Shows an HTML template (one uploaded as a ZIP) filled with a person's
 * portfolio, inside a sandboxed iframe.
 *
 * Scripts do not run: there is no `allow-scripts` and no `allow-same-origin`.
 * The document's Content-Security-Policy is `script-src 'none'`. Mail and phone
 * links still open, and http(s) links are marked to open in a new tab by the
 * renderer, which is why popups are allowed. The frame cannot reach Folio's
 * cookies, pages, or API.
 */
const SANDBOX = "allow-popups allow-popups-to-escape-sandbox allow-top-navigation-to-custom-protocols";

// Rendered documents by template + content, so previews don't refetch.
const rendered = new Map<string, string>();
const MAX_CACHED = 12;
const MAX_CACHE_BYTES = 20 * 1024 * 1024;
const remember = (key: string, html: string) => {
  rendered.delete(key);
  rendered.set(key, html);
  let bytes = [...rendered].reduce((total, [cacheKey, value]) => total + 2 * (cacheKey.length + value.length), 0);
  while (rendered.size > MAX_CACHED || bytes > MAX_CACHE_BYTES) {
    const oldest = rendered.keys().next().value as string;
    bytes -= 2 * (oldest.length + rendered.get(oldest)!.length);
    rendered.delete(oldest);
  }
};

export function BundleFrame({
  templateId,
  version,
  content,
  profession,
  html: given,
  height,
  title = "Portfolio",
}: {
  templateId: string;
  version?: number;
  content?: PortfolioContent;
  profession?: string;
  /** A finished document, when the page already has one (public pages, admin previews). */
  html?: string;
  height: number | string;
  title?: string;
}) {
  const key = given ? "" : `${templateId}:${version ?? 0}:${profession ?? ""}:${JSON.stringify(content ?? null)}`;
  const [fetched, setFetched] = useState<{ key: string; html?: string; failed?: boolean }>({ key: "" });
  const latest = useRef({ content, profession });

  useEffect(() => {
    latest.current = { content, profession };
  });

  // Fetch (debounced, so typing in an editor doesn't send a request per keystroke).
  useEffect(() => {
    if (given || rendered.has(key)) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      api
        .renderTemplate(templateId, latest.current)
        .then(({ html }) => {
          if (!cancelled) {
            remember(key, html);
            setFetched({ key, html });
          }
        })
        .catch(() => {
          if (!cancelled) setFetched({ key, failed: true });
        });
    }, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [given, key, templateId]);

  const html = given ?? rendered.get(key) ?? (fetched.key === key ? fetched.html : undefined);
  const failed = !html && fetched.key === key && fetched.failed;

  return (
    <div className="relative w-full bg-white" style={{ height }}>
      {html ? (
        <iframe
          title={title}
          sandbox={SANDBOX}
          srcDoc={html}
          referrerPolicy="no-referrer"
          // Fixed-height previews show only the top of the page, so a scrollbar would just be noise.
          scrolling={typeof height === "number" ? "no" : undefined}
          className="block h-full w-full border-0 bg-white"
        />
      ) : failed ? (
        <p className="grid h-full place-items-center p-6 text-center text-sm text-neutral-500" role="status">
          This design couldn&apos;t be loaded right now.
        </p>
      ) : (
        <div className="h-full animate-pulse bg-neutral-100" role="status" aria-label="Loading design" />
      )}
    </div>
  );
}
