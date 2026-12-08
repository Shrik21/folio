import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ title: "Update from resume", path: "/dashboard/import", index: false });

export default function ResumeUpdateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
