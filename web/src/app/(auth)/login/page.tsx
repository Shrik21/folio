import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Sign in",
  description: "Sign in to your Folio workspace.",
  path: "/login",
  index: false,
});

export default function LoginPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <p role="status" className="flex items-center gap-2 text-muted">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading sign-in…
          </p>
        }
      >
        <AuthForm />
      </Suspense>
    </AuthShell>
  );
}
