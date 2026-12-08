import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Create an account",
  description: "Create a Folio account with Google or GitHub.",
  path: "/signup",
  index: false,
});

export default function SignupPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <p role="status" className="flex items-center gap-2 text-muted">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Loading…
          </p>
        }
      >
        <AuthForm signup />
      </Suspense>
    </AuthShell>
  );
}
