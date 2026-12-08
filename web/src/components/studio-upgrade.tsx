import Link from "next/link";
import { Lock } from "lucide-react";

/** Shown when a Studio template can be previewed but not published. */
export function StudioUpgrade({ templateName }: { templateName: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm leading-6" role="status">
      <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
      <div>
        <p>
          <strong>{templateName}</strong> is a Studio template. You can preview it with your own details. Publishing stays locked until Studio is purchased.
        </p>
        <p className="mt-1 text-muted">Free templates publish today. Studio checkout is not connected yet.</p>
        <Link href="/pricing" className="mt-2 inline-flex font-semibold text-accent underline underline-offset-2">
          See what Studio includes
        </Link>
      </div>
    </div>
  );
}
