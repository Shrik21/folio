import { AuthGate } from "@/components/auth-gate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Create your portfolio",
  path: "/onboarding",
  index: false,
});

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <AuthGate><main id="main-content">{children}</main></AuthGate>;
}
