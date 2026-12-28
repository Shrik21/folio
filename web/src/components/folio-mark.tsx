import { cn } from "@/lib/utils";

/** Overlapping paper sheets: Folio's mark. */
export function FolioMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <rect x="3" y="6" width="18" height="22" rx="3.2" fill="currentColor" opacity="0.18" />
      <rect x="7" y="4" width="18" height="22" rx="3.2" fill="currentColor" opacity="0.38" />
      <rect x="11" y="2" width="18" height="22" rx="3.2" fill="currentColor" />
      <path d="M16.2 8.2h8.2M16.2 12.2h6.4M16.2 16.2h7.4" stroke="var(--background)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
