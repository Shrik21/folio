import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { SpotlightTracker } from "@/components/marketing/motion";
import "@/components/marketing/marketing.css";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <SpotlightTracker />
      {children}
      <Footer />
    </>
  );
}
