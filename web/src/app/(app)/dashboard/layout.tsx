import { AuthGate } from "@/components/auth-gate";
import { DashboardShell } from "@/components/dashboard-shell";
import { PortfolioProvider } from "@/lib/portfolio-context";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Workspace",
  path: "/dashboard",
  index: false,
});

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      <PortfolioProvider>
        <DashboardShell>
          <main id="main-content">{children}</main>
        </DashboardShell>
      </PortfolioProvider>
    </AuthGate>
  );
}
